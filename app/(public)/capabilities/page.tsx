import type { Metadata } from "next";
import Link from "next/link";
import { capabilities } from "@/lib/capabilities";
import AssessmentLink from "@/app/components/AssessmentLink";

export const metadata: Metadata = {
  title: { absolute: "Technology Capabilities | Nova IT Solutions" },
  description: "Explore Nova IT Solutions capabilities across software engineering, cloud, AI automation, security, data, consulting, modernization and managed IT.",
  alternates: { canonical: "/capabilities" },
  openGraph: { title: "Technology Capabilities | Nova IT Solutions", description: "Engineering expertise across the technology lifecycle.", url: "/capabilities", type: "website" },
};

export default function CapabilitiesPage() {
  return <main id="main-content" className="min-h-screen bg-white text-slate-900">
    <header className="border-b border-slate-200 bg-slate-50 px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-600"><Link href="/" className="underline decoration-slate-300 underline-offset-4 hover:text-blue-800">Home</Link><span aria-hidden="true" className="px-2">/</span><span aria-current="page">Capabilities</span></nav>
        <div className="grid gap-7 md:grid-cols-[minmax(0,1fr)_minmax(17rem,0.58fr)] md:items-end md:gap-12">
          <div><p className="mb-3 font-mono text-xs font-semibold tracking-wide text-blue-800">TECHNICAL CAPABILITIES</p><h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-slate-950 text-pretty sm:text-5xl">Engineering expertise across the technology lifecycle.</h1></div>
          <p className="max-w-2xl text-base leading-7 text-slate-700">Nova IT Solutions brings software engineering, cloud infrastructure, intelligent automation, security, data and operational expertise together to help organizations build secure, scalable and resilient systems that support mission-critical operations.</p>
        </div>
      </div>
    </header>
    <section aria-labelledby="capability-index-title" className="px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <h2 id="capability-index-title" className="mb-6 text-xl font-semibold tracking-tight text-slate-950">Explore our capabilities</h2>
        <ol className="divide-y divide-slate-200 border-y border-slate-300">
          {capabilities.map((capability, index) => <li key={capability.slug} className="grid min-w-0 gap-3 py-6 sm:grid-cols-[2.5rem_minmax(0,1fr)_minmax(12rem,0.55fr)] sm:items-start sm:gap-6 sm:py-7">
            <span aria-hidden="true" className="font-mono text-xs tabular-nums text-blue-800">{String(index + 1).padStart(2, "0")}</span>
            <div className="min-w-0"><h3 className="text-xl font-semibold leading-7 tracking-tight text-slate-950"><Link href={`/capabilities/${capability.slug}`} className="underline decoration-slate-300 underline-offset-4 hover:text-blue-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">{capability.name}</Link></h3><p className="mt-2 max-w-3xl text-sm leading-6 text-slate-700">{capability.intro}</p><Link href={`/capabilities/${capability.slug}`} className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-blue-800 underline decoration-slate-300 underline-offset-4 hover:text-blue-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">Explore {capability.name} <span aria-hidden="true">→</span></Link></div>
            <p className="text-sm leading-6 text-slate-600 sm:pt-1">{capability.descriptor}</p>
          </li>)}
        </ol>
      </div>
    </section>
    <section aria-labelledby="capability-cta-title" className="border-y border-slate-200 bg-slate-50 px-5 py-10 sm:px-8 sm:py-12 lg:px-12">
      <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-12"><div><h2 id="capability-cta-title" className="text-2xl font-semibold tracking-tight text-slate-950">Discuss your technology requirements.</h2><p className="mt-2 max-w-3xl text-base leading-7 text-slate-700">Tell us about your current environment, operational challenges and project goals.</p></div><AssessmentLink className="inline-flex min-h-12 items-center justify-center bg-slate-950 px-5 text-sm font-semibold text-white hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-blue-700">Request a Technology Assessment</AssessmentLink></div>
    </section>
  </main>;
}
