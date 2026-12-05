import type { Metadata } from "next";
import Link from "next/link";
import { caseStudies, caseStudyDisclosure } from "@/lib/case-studies";
import { Disclosure, TechnologyMarks } from "./components/CaseStudyParts";

export const metadata: Metadata = {
  title: { absolute: "Technology in Practice | Case Studies | Nova" },
  description: "Explore six external industry case studies from AWS, Microsoft, OpenAI and Vercel, with documented technology choices and publisher-reported outcomes.",
  alternates: { canonical: "/case-studies" },
  openGraph: { title: "Technology in Practice | Nova IT Solutions", description: "External industry examples of modernization, automation, AI, cloud and software engineering.", url: "/case-studies", type: "website" },
};

export default function CaseStudiesIndex() {
  return <main id="main-content" className="min-h-screen bg-white text-slate-900">
    <header className="border-b border-slate-200 bg-slate-50 px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-600"><Link href="/" className="underline decoration-slate-300 underline-offset-4 hover:text-blue-800">Home</Link><span aria-hidden="true" className="px-2">/</span><span aria-current="page">Technology in Practice</span></nav>
        <div className="grid gap-7 md:grid-cols-[minmax(0,1fr)_minmax(17rem,0.58fr)] md:items-end md:gap-12">
          <div><p className="mb-3 font-mono text-xs font-semibold tracking-wide text-blue-800">TECHNOLOGY IN PRACTICE</p><h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-slate-950 text-pretty sm:text-5xl">Real challenges. Real technology. Measurable outcomes.</h1></div>
          <p className="max-w-2xl text-base leading-7 text-slate-700">Explore how organizations are modernizing infrastructure, connecting systems and improving operations through technology. These industry examples illustrate the engineering decisions behind practical transformation.</p>
        </div>
        <div className="mt-8"><Disclosure /></div>
      </div>
    </header>
    <section aria-labelledby="case-library-heading" className="px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-5 flex items-baseline justify-between gap-4"><h2 id="case-library-heading" className="text-lg font-semibold text-slate-950">Industry case study library</h2><span className="font-mono text-xs text-slate-500">06 PUBLISHER ACCOUNTS</span></div>
        <ol className="divide-y divide-slate-200 border-y border-slate-300">
          {caseStudies.map((study) => <li key={study.id} className="grid min-w-0 gap-5 py-7 md:grid-cols-[3rem_minmax(0,1fr)_minmax(12rem,0.38fr)] md:gap-7 md:py-8">
            <span className="font-mono text-xs text-slate-500">{study.id}</span>
            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-600">{study.category} <span aria-hidden="true">/</span> {study.organization} <span aria-hidden="true">/</span> Publisher: {study.publisher}</p>
              <h3 className="mt-2 text-xl font-semibold leading-7 tracking-tight text-slate-950 sm:text-2xl"><Link href={`/case-studies/${study.slug}`} className="decoration-slate-300 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">{study.title}</Link></h3>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-700">{study.summary}</p>
              <div className="mt-4"><TechnologyMarks technologies={study.technologies.filter((tech) => tech.logoId).slice(0, 5)} compact /></div>
            </div>
            <div className="flex items-center border-l-2 border-blue-700 pl-4 md:ml-2 md:pl-5">
              <div><p className="text-2xl font-semibold tracking-tight text-slate-950">{study.metrics[0].value}</p><p className="mt-1 text-sm font-medium leading-5 text-slate-800">{study.metrics[0].label}</p><p className="mt-1 text-xs leading-5 text-slate-600">{study.metrics[0].qualifier}</p><Link href={`/case-studies/${study.slug}`} aria-label={`Read ${study.organization} case study`} className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-blue-800 underline decoration-slate-300 underline-offset-4 hover:text-blue-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">Read case study</Link></div>
            </div>
          </li>)}
        </ol>
        <p className="mt-6 max-w-4xl text-xs leading-5 text-slate-600">{caseStudyDisclosure}</p>
        <p className="mt-3 text-xs text-slate-500">Entries are shown in editorial order{caseStudies.some((study) => "featuredOrder" in study) ? ", with three featured studies first" : ""}. Publisher reporting is linked on each study page.</p>
      </div>
    </section>
  </main>;
}
