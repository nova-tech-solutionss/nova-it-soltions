import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Assessment Privacy Information",
  description: "How Nova IT Solutions uses information submitted through the IT readiness assessment.",
  alternates: { canonical: "/privacy" },
};

export default function AssessmentPrivacyPage() {
  return <main id="main-content" className="mx-auto min-h-[70vh] max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
    <p className="mb-3 text-sm font-semibold text-blue-800">Nova IT Solutions</p>
    <h1 className="text-4xl font-semibold tracking-tight text-slate-950">Assessment privacy information</h1>
    <p className="mt-4 text-sm text-slate-600">Last updated: December 4, 2026</p>
    <div className="mt-8 space-y-7 text-base leading-7 text-slate-700">
      <section><h2 className="text-xl font-semibold text-slate-950">Information you provide</h2><p className="mt-2">The assessment asks about your organization type, technology challenges and maturity, organization size, timeline, and investment planning. If you request the full summary, we also ask for your name, work email, and organization. Job title and phone number are optional. Campaign source and the page where you entered the assessment may also be included.</p></section>
      <section><h2 className="text-xl font-semibold text-slate-950">How Nova uses it</h2><p className="mt-2">Nova uses your responses to prepare recommendations, assess whether the request aligns with its services, send the requested assessment summary, and respond about the needs you described. The assessment does not subscribe you to unrelated marketing messages.</p></section>
      <section><h2 className="text-xl font-semibold text-slate-950">Service providers and storage</h2><p className="mt-2">When you request the full summary, your contact details and answers are sent through Resend so Nova can receive the request and email the summary. This initial version does not save assessments to a Nova database. Email provider processing and message retention are governed by the provider&apos;s terms and the mailbox settings used by Nova. Submissions are not sent to the site&apos;s analytics provider.</p></section>
      <section><h2 className="text-xl font-semibold text-slate-950">Information to leave out</h2><p className="mt-2">Do not enter confidential government information, classified information, patient information, credentials, financial account information, or sensitive infrastructure details. The assessment does not request these details.</p></section>
      <section><h2 className="text-xl font-semibold text-slate-950">Contact</h2><p className="mt-2">For questions about an assessment request, email <a className="font-medium text-blue-800 underline underline-offset-2" href="mailto:info@novateam.team">info@novateam.team</a> or call <a className="font-medium text-blue-800 underline underline-offset-2" href="tel:+19193515040">(919) 351-5040</a>.</p></section>
      <p className="border-t border-slate-200 pt-5 text-sm text-slate-600">This page describes data handling for the IT readiness assessment and is not a complete privacy policy for other Nova services.</p>
    </div>
  </main>;
}
