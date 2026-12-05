"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Mail, Phone } from "lucide-react";
import { assessmentQuestions, industryContext, serviceContext, type AssessmentAnswers } from "@/lib/assessment-config";
import { getContextAnswer, recommend } from "@/lib/assessment-rules";
import type { LeadDetails } from "@/lib/assessment-email";
import type { CampaignAttribution } from "@/lib/attribution";

type Context = { industry?: string; service?: string; entryPage?: string; campaign: CampaignAttribution };
type Stage = "intro" | "questions" | "recommendations" | "contact" | "submitted";
type SubmissionResult = { submissionId: string; prospectEmailAccepted: boolean };

function track(event: string, detail?: Record<string, string>) {
  if (typeof window !== "undefined") window.gtag?.("event", event, detail);
}

export default function AssessmentFlow({ context }: { context: Context }) {
  const [answers, setAnswers] = useState<AssessmentAnswers>(() => ({ ...getContextAnswer(context) }) as AssessmentAnswers);
  const [stage, setStage] = useState<Stage>("intro");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [lead, setLead] = useState<LeadDetails>({ name: "", email: "", organization: "", title: "", phone: "" });
  const [submissionId, setSubmissionId] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [result, setResult] = useState<SubmissionResult | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const visibleQuestions = useMemo(() => assessmentQuestions.filter((question) => !question.showWhen || question.showWhen(answers)), [answers]);
  const currentQuestion = visibleQuestions[questionIndex];
  const recommendations = useMemo(() => recommend(answers, context), [answers, context]);

  useEffect(() => {
    track("assessment_viewed", { industry_context: context.industry || "none", service_context: context.service || "none" });
  }, [context.industry, context.service]);

  useEffect(() => {
    if (stage !== "intro") headingRef.current?.focus();
  }, [questionIndex, stage]);

  function start() {
    track("assessment_started", { industry_context: context.industry || "none", service_context: context.service || "none" });
    setStage("questions");
  }

  function updateAnswer(value: string) {
    if (!currentQuestion) return;
    setSubmissionId("");
    setAnswers((previous) => {
      const next = { ...previous, [currentQuestion.id]: value };
      if (currentQuestion.id === "organizationType" && !["government-agency", "government-contractor"].includes(value)) delete next.procurementPlanning;
      return next;
    });
  }

  function goBack() {
    if (questionIndex > 0) setQuestionIndex((index) => index - 1);
    else setStage("intro");
  }

  function goForward() {
    if (!currentQuestion || !answers[currentQuestion.id]) return;
    track("assessment_question_completed", { question_id: currentQuestion.id });
    if (questionIndex < visibleQuestions.length - 1) setQuestionIndex((index) => index + 1);
    else {
      setStage("recommendations");
      track("assessment_completed");
    }
  }

  function updateLead(event: React.ChangeEvent<HTMLInputElement>) {
    setSubmissionId("");
    setLead((previous) => ({ ...previous, [event.target.name]: event.target.value }));
  }

  async function submitLead(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");
    setSubmitting(true);
    const activeSubmissionId = submissionId || crypto.randomUUID();
    setSubmissionId(activeSubmissionId);

    try {
      const response = await fetch("/api/assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(15_000),
        body: JSON.stringify({
          submissionId: activeSubmissionId,
          lead: { name: lead.name, email: lead.email, organization: lead.organization, title: lead.title || "", phone: lead.phone || "" },
          answers,
          context,
          website: "",
        }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok || payload.accepted !== true) throw new Error(payload.error || "Nova could not confirm that your request was received.");
      setResult({ submissionId: payload.submissionId, prospectEmailAccepted: payload.prospectEmailAccepted === true });
      setStage("submitted");
      track("lead_submitted");
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "Nova could not confirm that your request was received. Please try again or contact Nova directly.");
      track("assessment_submission_failed");
    } finally {
      setSubmitting(false);
    }
  }

  const isGovernmentContext = context.industry === "government" || context.industry === "contractor";
  const estimatedMinutes = isGovernmentContext ? "About 90 seconds" : "About 60 seconds";

  return (
    <div id="assessment" className="scroll-mt-24">
      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 sm:pb-20">
        {stage === "intro" && <div className="grid gap-8 border-y border-slate-200 py-10 sm:py-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(18rem,0.95fr)] lg:items-center lg:gap-14">
          <div>
            <p className="mb-4 text-sm font-semibold text-blue-800">Free IT readiness assessment</p>
            <h2 className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-4xl">Is your organization ready for its next stage of modernization?</h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-700 sm:text-lg">Identify technology gaps, operational bottlenecks, and opportunities for secure automation. Your answers shape practical recommendations for your organization.</p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-700">
              {[estimatedMinutes, "Personalized recommendations", "No obligation"].map((item) => <li key={item} className="inline-flex items-center gap-2"><Check aria-hidden="true" className="h-4 w-4 text-blue-800" />{item}</li>)}
            </ul>
          </div>
          <div>
            {context.industry && context.industry in industryContext && <p className="mb-3 text-sm leading-6 text-slate-600">Starting with context for {context.industry === "aec" ? "architecture, engineering, and construction" : context.industry} organizations. You can change any answer.</p>}
            {context.service && context.service in serviceContext && <p className="mb-3 text-sm leading-6 text-slate-600">Starting with a question related to {context.service.replaceAll("-", " ")}. You can change any answer.</p>}
            <figure aria-labelledby="assessment-preview-title" className="relative border border-slate-300 bg-white p-4 shadow-[0_12px_32px_rgba(15,23,42,0.07)] sm:p-5">
              <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-blue-700" />
              <figcaption className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
                <div><p className="text-xs font-semibold tracking-wide text-blue-800">NOVA · IT READINESS</p><h3 id="assessment-preview-title" className="mt-1 text-lg font-semibold text-slate-950">A clear starting point</h3></div>
                <span className="border border-slate-300 px-2 py-1 text-[11px] font-medium text-slate-600">Illustrative preview</span>
              </figcaption>
              <p className="mt-4 text-xs font-semibold text-slate-500">EXAMPLE RECOMMENDATION</p>
              <p className="mt-1 text-base font-semibold text-slate-950">Workflow automation</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">For a team looking to reduce repeated approvals and handoffs.</p>
              <div className="mt-4 grid gap-2 border-t border-slate-200 pt-4 sm:grid-cols-2">
                <div><p className="text-xs font-semibold text-slate-700">Why it fits</p><p className="mt-1 text-xs leading-5 text-slate-600">Connect the steps and rules that shape a recurring workflow.</p></div>
                <div><p className="text-xs font-semibold text-slate-700">A practical next step</p><p className="mt-1 text-xs leading-5 text-slate-600">Map one process, including approvals and exceptions.</p></div>
              </div>
              <p className="mt-4 border-t border-slate-200 pt-3 text-xs leading-5 text-slate-500">Example only. Your recommendations change with your answers.</p>
            </figure>
            <button type="button" onClick={start} className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-sm bg-slate-950 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-blue-700">Start my free assessment <ArrowRight aria-hidden="true" className="h-4 w-4" /></button>
            <p className="mt-3 text-sm leading-6 text-slate-600">No confidential, patient, classified, credential, or sensitive infrastructure information is requested.</p>
          </div>
        </div>}

        {stage === "questions" && currentQuestion && <section aria-labelledby="question-heading" className="mx-auto max-w-3xl py-8 sm:py-12">
          <div className="mb-8">
            <div className="mb-3 flex items-baseline justify-between gap-4 text-sm text-slate-700"><span>IT readiness assessment</span><span>Question {questionIndex + 1} of {visibleQuestions.length}</span></div>
            <div role="progressbar" aria-label="Assessment progress" aria-valuemin={0} aria-valuemax={visibleQuestions.length} aria-valuenow={questionIndex + 1} aria-valuetext={`Question ${questionIndex + 1} of ${visibleQuestions.length}`} className="h-1.5 overflow-hidden bg-slate-200"><div className="h-full bg-blue-700 transition-[width] duration-300 motion-reduce:transition-none" style={{ width: `${((questionIndex + 1) / visibleQuestions.length) * 100}%` }} /></div>
          </div>
          <h2 id="question-heading" ref={headingRef} tabIndex={-1} className="mb-6 text-2xl font-semibold leading-tight tracking-tight text-slate-950 focus:outline-none sm:text-3xl">{currentQuestion.label}</h2>
          <fieldset>
            <legend className="sr-only">Choose one answer</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {currentQuestion.answers.map((answer) => <label key={answer.value} className={`flex min-h-14 cursor-pointer items-center gap-3 border px-4 py-3 text-base text-slate-800 transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-blue-700 ${answers[currentQuestion.id] === answer.value ? "border-blue-700 bg-blue-50" : "border-slate-300 bg-white hover:border-slate-500"}`}>
                <input type="radio" name={currentQuestion.id} value={answer.value} checked={answers[currentQuestion.id] === answer.value} onChange={() => updateAnswer(answer.value)} className="h-4 w-4 accent-blue-800" />
                <span>{answer.label}</span>
              </label>)}
            </div>
          </fieldset>
          <div className="mt-8 flex items-center justify-between gap-4 border-t border-slate-200 pt-5">
            <button type="button" onClick={goBack} className="inline-flex min-h-11 items-center gap-2 px-2 text-sm font-semibold text-slate-700 hover:text-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"><ArrowLeft aria-hidden="true" className="h-4 w-4" />Back</button>
            <button type="button" onClick={goForward} disabled={!answers[currentQuestion.id]} className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-slate-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-blue-700 disabled:cursor-not-allowed disabled:bg-slate-400">{questionIndex === visibleQuestions.length - 1 ? "See recommendations" : "Continue"}<ArrowRight aria-hidden="true" className="h-4 w-4" /></button>
          </div>
        </section>}

        {(stage === "recommendations" || stage === "contact" || stage === "submitted") && <div className="mx-auto max-w-4xl py-8 sm:py-12">
          <p className="mb-3 text-sm font-semibold text-blue-800">Your preliminary assessment</p>
          <h2 ref={headingRef} tabIndex={-1} className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-slate-950 focus:outline-none sm:text-4xl">A practical place to start</h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-700">Based on your responses, these Nova capabilities are most relevant to the challenge you described.</p>
          <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
            {recommendations.map((item, index) => <article key={item.id} className="py-6">
              <p className="mb-2 text-sm font-semibold text-blue-800">{index === 0 ? "Recommended starting point" : "Also relevant"}</p>
              <h3 className="text-xl font-semibold text-slate-950">{item.title}</h3>
              <p className="mt-2 max-w-3xl leading-7 text-slate-700">{item.why}</p>
              <ul className="mt-3 space-y-1 text-sm leading-6 text-slate-700">{item.nextSteps.map((step) => <li key={step} className="flex gap-2"><span aria-hidden="true" className="text-blue-800">—</span><span>{step}</span></li>)}</ul>
            </article>)}
          </div>

          {stage === "recommendations" && <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button type="button" onClick={() => setStage("contact")} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-slate-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-blue-700">Email me the complete assessment <ArrowRight aria-hidden="true" className="h-4 w-4" /></button>
            <button type="button" onClick={() => { setStage("questions"); setQuestionIndex(0); }} className="inline-flex min-h-12 items-center justify-center px-4 text-sm font-semibold text-slate-700 underline decoration-slate-400 underline-offset-4 hover:text-blue-800 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-blue-700">Change an answer</button>
          </div>}

          {stage === "contact" && <form onSubmit={submitLead} className="mt-10 max-w-2xl border-t border-slate-200 pt-8">
            <h3 ref={headingRef} tabIndex={-1} className="text-2xl font-semibold tracking-tight text-slate-950 focus:outline-none">Receive your complete assessment</h3>
            <p className="mt-3 leading-7 text-slate-700">Share your contact details and Nova will email this summary and may contact you about the needs you described. You will not be added to unrelated marketing emails.</p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div><label htmlFor="lead-name" className="mb-1.5 block text-sm font-semibold text-slate-800">Full name <span aria-hidden="true">*</span></label><input id="lead-name" name="name" autoComplete="name" maxLength={120} required disabled={submitting} value={lead.name} onChange={updateLead} className="min-h-12 w-full rounded-sm border border-slate-400 bg-white px-3 text-base text-slate-950 outline-none focus:border-blue-800 focus:ring-2 focus:ring-blue-800/30 disabled:bg-slate-100" /></div>
              <div><label htmlFor="lead-email" className="mb-1.5 block text-sm font-semibold text-slate-800">Work email <span aria-hidden="true">*</span></label><input id="lead-email" name="email" type="email" autoComplete="email" maxLength={254} required disabled={submitting} value={lead.email} onChange={updateLead} className="min-h-12 w-full rounded-sm border border-slate-400 bg-white px-3 text-base text-slate-950 outline-none focus:border-blue-800 focus:ring-2 focus:ring-blue-800/30 disabled:bg-slate-100" /></div>
              <div><label htmlFor="lead-organization" className="mb-1.5 block text-sm font-semibold text-slate-800">Organization <span aria-hidden="true">*</span></label><input id="lead-organization" name="organization" autoComplete="organization" maxLength={160} required disabled={submitting} value={lead.organization} onChange={updateLead} className="min-h-12 w-full rounded-sm border border-slate-400 bg-white px-3 text-base text-slate-950 outline-none focus:border-blue-800 focus:ring-2 focus:ring-blue-800/30 disabled:bg-slate-100" /></div>
              <div><label htmlFor="lead-title" className="mb-1.5 block text-sm font-semibold text-slate-800">Job title <span className="font-normal text-slate-600">(optional)</span></label><input id="lead-title" name="title" autoComplete="organization-title" maxLength={120} disabled={submitting} value={lead.title} onChange={updateLead} className="min-h-12 w-full rounded-sm border border-slate-400 bg-white px-3 text-base text-slate-950 outline-none focus:border-blue-800 focus:ring-2 focus:ring-blue-800/30 disabled:bg-slate-100" /></div>
              <div className="sm:col-span-2"><label htmlFor="lead-phone" className="mb-1.5 block text-sm font-semibold text-slate-800">Phone number <span className="font-normal text-slate-600">(optional)</span></label><input id="lead-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} disabled={submitting} value={lead.phone} onChange={updateLead} className="min-h-12 w-full rounded-sm border border-slate-400 bg-white px-3 text-base text-slate-950 outline-none focus:border-blue-800 focus:ring-2 focus:ring-blue-800/30 disabled:bg-slate-100" /></div>
            </div>
            <p className="mt-5 text-sm leading-6 text-slate-600">Nova uses these details and your answers to prepare this assessment and respond to the needs you described. Email delivery is handled by Resend. See the <Link href="/privacy" className="font-medium text-blue-800 underline underline-offset-2">assessment privacy information</Link>. Do not include confidential or sensitive information.</p>
            <div className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true"><label htmlFor="lead-website">Leave this field blank</label><input id="lead-website" name="website" tabIndex={-1} autoComplete="off" value="" readOnly /></div>
            {formError && <p role="alert" className="mt-5 border-l-4 border-red-700 bg-red-50 px-4 py-3 text-sm leading-6 text-red-900">{formError} You can retry without re-entering your details, or email <a className="font-semibold underline" href="mailto:info@novateam.team">info@novateam.team</a>.</p>}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center"><button type="submit" disabled={submitting} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-slate-950 px-6 text-sm font-semibold text-white hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-blue-700 disabled:cursor-wait disabled:opacity-60">{submitting ? "Sending assessment…" : "Email my assessment"}<ArrowRight aria-hidden="true" className="h-4 w-4" /></button><button type="button" onClick={() => { setStage("recommendations"); setFormError(""); }} className="min-h-11 px-3 text-sm font-semibold text-slate-700 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-blue-700">Back to recommendations</button></div>
          </form>}

          {stage === "submitted" && <div className="mt-10 border-t border-slate-200 pt-8" role="status" aria-live="polite">
            <p className="inline-flex items-center gap-2 text-lg font-semibold text-slate-950"><Check aria-hidden="true" className="h-5 w-5 text-blue-800" />Your assessment request was accepted by Nova&apos;s email provider.</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">Reference: {result?.submissionId}</p>
            {!result?.prospectEmailAccepted && <p className="mt-4 max-w-2xl border-l-4 border-amber-600 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-950">Nova received your request, but the provider did not accept the summary email to you. Your recommendations are shown above; contact <a href="mailto:info@novateam.team" className="font-semibold underline">info@novateam.team</a> if you need a copy.</p>}
            <p className="mt-4 max-w-2xl leading-7 text-slate-700">Provider acceptance confirms that the email was submitted for processing. It does not confirm inbox delivery.</p>
            <section aria-labelledby="answer-summary-title" className="mt-8 max-w-3xl border-t border-slate-200 pt-6">
              <h3 id="answer-summary-title" className="text-lg font-semibold text-slate-950">Your assessment answers</h3>
              <dl className="mt-4 divide-y divide-slate-200">
                {visibleQuestions.map((question) => <div key={question.id} className="grid gap-1 py-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:gap-6"><dt className="text-sm font-medium text-slate-700">{question.label}</dt><dd className="text-sm text-slate-950">{question.answers.find((answer) => answer.value === answers[question.id])?.label}</dd></div>)}
              </dl>
            </section>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href="mailto:info@novateam.team?subject=Strategy%20call%20about%20my%20IT%20readiness%20assessment" onClick={() => track("strategy_call_clicked")} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-slate-950 px-5 text-sm font-semibold text-white hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-blue-700"><Mail aria-hidden="true" className="h-4 w-4" />Request a strategy call</a>
              <a href="tel:+19193515040" className="inline-flex min-h-12 items-center justify-center gap-2 border border-slate-400 px-5 text-sm font-semibold text-slate-800 hover:border-slate-700 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-blue-700"><Phone aria-hidden="true" className="h-4 w-4" />(919) 351-5040</a>
            </div>
          </div>}
        </div>}
      </section>
    </div>
  );
}
