import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { recommend, scoreLead, validateAssessmentAnswers } from "@/lib/assessment-rules";
import { createAssessmentEmails, type LeadDetails } from "@/lib/assessment-email";
import { deliverAssessmentEmails } from "@/lib/assessment-delivery";
import type { CampaignAttribution } from "@/lib/attribution";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 12_000;
const RATE_WINDOW_MS = 60_000;
const RATE_LIMIT = 8;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();
const submissionTimestamps = new Map<string, string>();
const campaignKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

type AssessmentRequest = {
  submissionId: string;
  lead: LeadDetails;
  answers: Record<string, string>;
  context: { industry?: string; service?: string; entryPage?: string; campaign?: CampaignAttribution };
  website?: string;
};

function jsonError(message: string, status: number) {
  return NextResponse.json({ accepted: false, error: message }, { status, headers: { "Cache-Control": "no-store" } });
}

async function readBody(request: Request) {
  const declaredLength = Number(request.headers.get("content-length") || 0);
  if (declaredLength > MAX_BODY_BYTES) throw new Error("too-large");
  if (!request.body) throw new Error("invalid");
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > MAX_BODY_BYTES) { await reader.cancel(); throw new Error("too-large"); }
    chunks.push(value);
  }
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
  return JSON.parse(new TextDecoder().decode(bytes)) as unknown;
}

function boundedText(value: unknown, max: number, required = false): value is string {
  return typeof value === "string" && value.length <= max && !/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(value) && (!required || value.trim().length > 0);
}

function validEmail(value: unknown): value is string {
  return typeof value === "string" && value.length <= 254 && !/[\r\n<>]/.test(value) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function validateLead(input: unknown): input is LeadDetails {
  if (!input || typeof input !== "object") return false;
  const lead = input as Record<string, unknown>;
  return Object.keys(lead).every((key) => ["name", "email", "organization", "title", "phone"].includes(key)) && boundedText(lead.name, 120, true) && validEmail(lead.email) && boundedText(lead.organization, 160, true) && (lead.title === undefined || boundedText(lead.title, 120)) && (lead.phone === undefined || boundedText(lead.phone, 40));
}

function validateContext(input: unknown): input is AssessmentRequest["context"] {
  if (!input || typeof input !== "object") return false;
  const context = input as Record<string, unknown>;
  if (Object.keys(context).some((key) => !["industry", "service", "entryPage", "campaign"].includes(key))) return false;
  const industries = ["government", "healthcare", "legal", "aec", "contractor"];
  const services = ["automation", "staffing", "modernization", "software", "cloud", "integration"];
  if (context.industry !== undefined && !industries.includes(context.industry as string)) return false;
  if (context.service !== undefined && !services.includes(context.service as string)) return false;
  if (context.entryPage !== undefined && (typeof context.entryPage !== "string" || !/^\/(?!\/)[A-Za-z0-9/_-]{0,150}$/.test(context.entryPage))) return false;
  if (context.campaign !== undefined) {
    if (!context.campaign || typeof context.campaign !== "object" || Array.isArray(context.campaign)) return false;
    const campaign = context.campaign as Record<string, unknown>;
    if (Object.keys(campaign).some((key) => !campaignKeys.includes(key as (typeof campaignKeys)[number]))) return false;
    if (Object.values(campaign).some((value) => !boundedText(value, 120) || !/^[\p{L}\p{N} ._~-]*$/u.test(value))) return false;
  }
  return true;
}

function allowedOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try { return new URL(origin).origin === new URL(request.url).origin; } catch { return false; }
}

function rateLimited(request: Request) {
  const trustedIp = request.headers.get("x-real-ip");
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const realIp = trustedIp || forwarded || "unknown";
  const key = createHash("sha256").update(realIp).digest("hex");
  const now = Date.now();
  for (const [bucketKey, bucket] of rateBuckets) if (bucket.resetAt <= now) rateBuckets.delete(bucketKey);
  const bucket = rateBuckets.get(key);
  if (!bucket || bucket.resetAt <= now) { rateBuckets.set(key, { count: 1, resetAt: now + RATE_WINDOW_MS }); return false; }
  bucket.count += 1;
  return bucket.count > RATE_LIMIT;
}

function getSubmissionTimestamp(submissionId: string) {
  const existing = submissionTimestamps.get(submissionId);
  if (existing) return existing;
  const timestamp = new Date().toISOString();
  if (submissionTimestamps.size >= 500) submissionTimestamps.delete(submissionTimestamps.keys().next().value!);
  submissionTimestamps.set(submissionId, timestamp);
  return timestamp;
}

async function sendResendEmail(input: { from: string; to: string; subject: string; html: string; text: string }, idempotencyKey: string, apiKey: string) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json", "Idempotency-Key": idempotencyKey },
    body: JSON.stringify(input),
    signal: AbortSignal.timeout(12_000),
  });
  return { accepted: response.ok, status: response.status };
}

export async function POST(request: Request) {
  if (!allowedOrigin(request)) return jsonError("This request could not be verified. Reload the page and try again.", 403);
  if (rateLimited(request)) return jsonError("Too many assessment requests were submitted. Please wait a minute, then try again.", 429);
  if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) return jsonError("Send a valid assessment request.", 415);

  let body: unknown;
  try { body = await readBody(request); }
  catch (error) { return jsonError(error instanceof Error && error.message === "too-large" ? "This request is too large." : "The assessment request could not be read. Please try again.", error instanceof Error && error.message === "too-large" ? 413 : 400); }

  if (!body || typeof body !== "object") return jsonError("Send a valid assessment request.", 400);
  const input = body as Partial<AssessmentRequest>;
  if (Object.keys(input).some((key) => !["submissionId", "lead", "answers", "context", "website"].includes(key))) return jsonError("Send only the requested assessment details.", 400);
  if (input.website) return jsonError("The assessment request could not be accepted.", 400);
  if (typeof input.submissionId !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(input.submissionId)) return jsonError("Refresh the assessment page and try again.", 400);
  if (!validateLead(input.lead) || !validateAssessmentAnswers(input.answers) || !validateContext(input.context)) return jsonError("Check the assessment answers and contact details, then try again.", 400);

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.ASSESSMENT_FROM_EMAIL;
  const notificationEmail = process.env.ASSESSMENT_NOTIFICATION_EMAIL;
  if (!apiKey || !from || !notificationEmail || /[\r\n]/.test(from) || !validEmail(notificationEmail)) return jsonError("Assessment email is not configured yet. Please contact Nova directly at info@novateam.team or call (919) 351-5040.", 503);

  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://nova-it-solutions.vercel.app").replace(/\/$/, "");
  try { if (!["https:", "http:"].includes(new URL(siteUrl).protocol)) throw new Error("invalid"); }
  catch { return jsonError("Assessment email is not configured yet. Please contact Nova directly at info@novateam.team or call (919) 351-5040.", 503); }
  const answers = input.answers;
  const context = input.context;
  const result = recommend(answers, { industry: context.industry, service: context.service });
  const qualification = scoreLead(answers);
  const submissionId = input.submissionId;
  const submittedAt = getSubmissionTimestamp(submissionId);
  const campaign = context.campaign || {};
  const emailContent = createAssessmentEmails({
    lead: { ...input.lead, name: input.lead.name.trim(), email: input.lead.email.trim(), organization: input.lead.organization.trim() },
    answers,
    recommendations: result,
    context: { campaign, entryPage: context.entryPage || "/assessment", submittedAt, submissionId, priority: qualification.priority, serviceContext: context.service, industryContext: context.industry },
    siteUrl,
    notificationEmail,
  });
  const delivery = await deliverAssessmentEmails((email, key) => sendResendEmail(email, key, apiKey), {
    internal: { from, to: emailContent.internal.to, subject: emailContent.internal.subject, html: emailContent.internal.html, text: emailContent.internal.text },
    prospect: { from, to: input.lead.email.trim(), subject: emailContent.prospect.subject, html: emailContent.prospect.html, text: emailContent.prospect.text },
    idempotencyKey: input.submissionId,
  });
  if (!delivery.internalAccepted) return jsonError("Nova could not confirm receipt of your assessment. Your recommendations are still shown here. Please email info@novateam.team or call (919) 351-5040 before resubmitting.", 502);
  return NextResponse.json({ accepted: true, submissionId, prospectEmailAccepted: delivery.prospectAccepted }, { status: 200, headers: { "Cache-Control": "no-store" } });
}
