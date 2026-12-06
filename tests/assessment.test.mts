import test from "node:test";
import assert from "node:assert/strict";
import { assessmentQuestions } from "../lib/assessment-config.ts";
import { getContextAnswer } from "../lib/assessment-rules.ts";
import { recommend, scoreLead, validateAssessmentAnswers } from "../lib/assessment-rules.ts";
import { createAssessmentEmails } from "../lib/assessment-email.ts";
import { deliverAssessmentEmails } from "../lib/assessment-delivery.ts";
import { getAssessmentHref } from "../lib/attribution.ts";

const answers = (overrides: Record<string, string> = {}) => ({
  organizationType: "private-enterprise",
  primaryChallenge: "manual-workflows",
  technologyMaturity: "limited-integration",
  organizationSize: "101-500",
  timeline: "90-days",
  investmentReadiness: "evaluating",
  ...overrides,
});

test("validates all standard questions and rejects unknown values or keys", () => {
  assert.equal(validateAssessmentAnswers(answers()), true);
  assert.equal(validateAssessmentAnswers(answers({ primaryChallenge: "made-up" })), false);
  assert.equal(validateAssessmentAnswers({ ...answers(), secret: "unexpected" }), false);
  assert.equal(validateAssessmentAnswers({ ...answers(), organizationSize: undefined as unknown as string }), false);
});

test("requires a procurement follow-up only for government organizations", () => {
  const government = answers({ organizationType: "government-agency", procurementPlanning: "exploring" });
  assert.equal(validateAssessmentAnswers(government), true);
  assert.equal(validateAssessmentAnswers(answers({ procurementPlanning: "exploring" })), false);
  assert.equal(validateAssessmentAnswers(answers({ organizationType: "government-agency" })), false);
  assert.equal(assessmentQuestions.at(-1)?.id, "procurementPlanning");
});

test("preselects a relevant industry answer while preserving organization context", () => {
  assert.deepEqual(getContextAnswer({ industry: "government" }), { organizationType: "government-agency", primaryChallenge: "legacy-systems" });
  assert.deepEqual(getContextAnswer({ industry: "government", service: "staffing" }), { organizationType: "government-agency", primaryChallenge: "technical-talent" });
  assert.deepEqual(getContextAnswer({ industry: "unsupported" }), {});
});

test("assessment entry URLs retain allowlisted campaign attribution and context", () => {
  assert.equal(getAssessmentHref("industry=healthcare", "?utm_source=linkedin&utm_medium=organic&utm_campaign=it_readiness&unsafe=ignore"), "/assessment?industry=healthcare&utm_source=linkedin&utm_medium=organic&utm_campaign=it_readiness");
  assert.equal(getAssessmentHref("service=modernization&industry=government"), "/assessment?service=modernization&industry=government");
});

test("recommendations respond to the selected challenge and technology maturity", () => {
  assert.equal(recommend(answers({ primaryChallenge: "technical-talent" }))[0]?.id, "staffing");
  assert.ok(recommend(answers({ primaryChallenge: "disconnected-systems" }))[0]?.title.includes("integration"));
  assert.ok(recommend(answers({ technologyMaturity: "manual" })).some((item) => item.id === "automation"));
  assert.equal(recommend(answers({ primaryChallenge: "other" }))[0]?.id, "planning");
  assert.ok(recommend(answers({ organizationType: "government-agency" })).some((item) => item.id === "security"));
});

test("does not force a contextual service recommendation after the visitor changes their answer", () => {
  const selected = recommend(answers({ primaryChallenge: "technical-talent", technologyMaturity: "optimization" }), { service: "automation" });
  assert.equal(selected[0]?.id, "staffing");
  assert.ok(!selected.some((item) => item.id === "automation"));
});

test("lead scoring classifies representative high, medium, and nurture cases", () => {
  assert.equal(scoreLead(answers({ timeline: "90-days", investmentReadiness: "evaluating" })).priority, "high-priority");
  assert.equal(scoreLead(answers({ timeline: "6-months", investmentReadiness: "none" })).priority, "medium-priority");
  assert.equal(scoreLead(answers({ timeline: "exploring", investmentReadiness: "none" })).priority, "nurture");
  assert.equal(scoreLead(answers({ timeline: "30-days", investmentReadiness: "approved" })).score, 9);
});

test("organization size does not change lead priority", () => {
  const small = scoreLead(answers({ organizationSize: "1-10" }));
  const large = scoreLead(answers({ organizationSize: "500-plus" }));
  assert.deepEqual(small, large);
});

test("assessment emails include plain text and safely escape user-supplied HTML", () => {
  const recommendations = recommend(answers());
  const emails = createAssessmentEmails({
    lead: { name: "<img src=x onerror=alert(1)>", email: "person@example.com", organization: "Example <script>" },
    answers: answers(), recommendations,
    context: { campaign: { utm_source: "linkedin" }, entryPage: "/services", submittedAt: "2026-12-04T00:00:00.000Z", submissionId: "server-id", priority: "medium-priority" },
    siteUrl: "https://nova-it-solutions.vercel.app", notificationEmail: "leads@example.com",
  });
  assert.equal(emails.internal.to, "leads@example.com");
  assert.match(emails.internal.html, /&lt;img/);
  assert.doesNotMatch(emails.internal.html, /<script>/);
  assert.match(emails.prospect.text, /Useful next steps/);
  assert.match(emails.prospect.html, /Request a strategy call/);
});

test("delivers lead notice and prospect summary independently with stable idempotency keys", async () => {
  const received: string[] = [];
  const delivery = await deliverAssessmentEmails(async (_email, key) => {
    received.push(key);
    return { accepted: key.endsWith("internal"), status: key.endsWith("internal") ? 200 : 503 };
  }, { internal: {} as never, prospect: {} as never, idempotencyKey: "12345678-1234-4234-8234-123456789abc" });
  assert.deepEqual(delivery, { internalAccepted: true, prospectAccepted: false });
  assert.deepEqual(received.sort(), ["12345678-1234-4234-8234-123456789abc-internal", "12345678-1234-4234-8234-123456789abc-prospect"].sort());
});

test("reports internal notification failure even if the prospect email is accepted", async () => {
  const delivery = await deliverAssessmentEmails(async (_email, key) => {
    if (key.endsWith("internal")) throw new Error("provider unavailable");
    return { accepted: true, status: 200 };
  }, { internal: {} as never, prospect: {} as never, idempotencyKey: "submission" });
  assert.deepEqual(delivery, { internalAccepted: false, prospectAccepted: true });
});
