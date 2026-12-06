import Link from "next/link";
import AssessmentLink from "@/app/components/AssessmentLink";
import TrackedStrategyLink from "@/app/components/TrackedStrategyLink";
import { FAQ } from "./components/FAQ";
import ServiceShowcase from "./ServiceShowcase";
import ClientFirstMethodology from "../components/ClientFirstMethodology";
import { capabilities } from "@/lib/capabilities";

export default function ServicesPage() {
  return (
    <main id="main-content">
      <section className="border-b border-slate-200 bg-white px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[minmax(0,1fr)_19rem] lg:items-end lg:gap-16">
          <div className="max-w-4xl">
            <p className="mb-4 text-sm font-semibold text-blue-800">Services</p>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight text-slate-950 text-pretty sm:text-5xl lg:text-6xl">Technology shaped around the work it needs to support.</h1>
            <p className="mt-5 max-w-3xl text-base leading-7 text-slate-700 sm:text-lg">Explore how software, automation, systems integration, and technical staffing can address different operational needs.</p>
          </div>
          <p className="border-l-2 border-blue-700 pl-5 text-sm leading-6 text-slate-700">The right solution starts with your users, existing environment, and delivery constraints.</p>
        </div>
      </section>

      <ServiceShowcase />

      <section aria-labelledby="service-capabilities-title" className="border-b border-slate-200 bg-white px-5 py-10 sm:px-8 sm:py-12 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:items-start md:gap-12">
          <div><p className="mb-2 text-sm font-semibold text-blue-800">Technical capabilities</p><h2 id="service-capabilities-title" className="text-2xl font-semibold tracking-tight text-slate-950">Explore the engineering disciplines behind our services.</h2><p className="mt-3 text-sm leading-6 text-slate-700">See the technical practices and delivery areas that can support your project.</p></div>
          <ul className="grid gap-x-6 divide-y divide-slate-200 border-y border-slate-200 sm:grid-cols-2 sm:divide-y-0">{capabilities.map((capability) => <li key={capability.slug} className="border-b border-slate-200 py-3 last:border-b-0"><Link href={`/capabilities/${capability.slug}`} className="inline-flex min-h-11 items-center text-sm font-semibold text-blue-800 underline decoration-slate-300 underline-offset-4 hover:text-blue-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">{capability.name}</Link></li>)}</ul>
        </div>
      </section>

      <section aria-labelledby="services-insights-title" className="border-y border-slate-200 bg-slate-50 px-5 py-10 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
          <div><p className="mb-2 text-sm font-semibold text-blue-800">Insights &amp; Resources</p><h2 id="services-insights-title" className="text-xl font-semibold tracking-tight text-slate-950">Planning a modernization effort?</h2><p className="mt-2 max-w-3xl text-sm leading-6 text-slate-700">Explore practical guidance for government modernization, automation, integration and secure software delivery.</p></div>
          <Link href="/insights" className="inline-flex min-h-11 items-center font-semibold text-blue-800 underline decoration-slate-300 underline-offset-4 hover:text-blue-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">Visit Insights</Link>
        </div>
      </section>

      <ClientFirstMethodology />

      <section id="engagements" aria-labelledby="engagements-title" className="border-y border-slate-200 bg-slate-50 px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-12">
          <div><h2 id="engagements-title" className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">Scope starts with the operating need.</h2><p className="mt-3 max-w-3xl text-base leading-7 text-slate-700">A short assessment can help identify a useful next step. You can also contact Nova directly to discuss a project.</p></div>
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <AssessmentLink className="inline-flex min-h-12 items-center justify-center bg-slate-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-blue-700">Start Free Assessment</AssessmentLink>
            <TrackedStrategyLink href="mailto:info@novateam.team?subject=Project%20scope%20and%20delivery" className="inline-flex min-h-12 items-center px-4 text-sm font-semibold text-slate-800 underline decoration-slate-400 underline-offset-4 hover:text-blue-800 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-blue-700">Ask about project scope</TrackedStrategyLink>
          </div>
        </div>
      </section>

      <section aria-labelledby="services-faq-title" className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 border-b border-slate-200 pb-6">
            <p className="mb-3 text-sm font-semibold text-blue-800">Questions</p>
            <h2 id="services-faq-title" className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">Before you get started</h2>
          </div>
          <FAQ />
        </div>
      </section>
    </main>
  );
}
