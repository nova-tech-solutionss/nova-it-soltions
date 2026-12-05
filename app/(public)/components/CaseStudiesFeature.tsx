import Link from "next/link";
import { caseStudyDisclosure, featuredCaseStudies } from "@/lib/case-studies";
import { TechnologyMarks } from "../case-studies/components/CaseStudyParts";

export default function CaseStudiesFeature() {
  return <section aria-labelledby="technology-practice-title" className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
    <div className="mx-auto max-w-7xl">
      <div className="grid gap-6 border-b border-slate-300 pb-8 md:grid-cols-[minmax(0,1fr)_minmax(17rem,0.58fr)] md:items-end md:gap-12">
        <div><p className="mb-3 font-mono text-xs font-semibold tracking-wide text-blue-800">TECHNOLOGY IN PRACTICE</p><h2 id="technology-practice-title" className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-slate-950 text-pretty sm:text-4xl">Real challenges. Real technology. Measurable outcomes.</h2></div>
        <p className="max-w-2xl text-base leading-7 text-slate-700">Explore how organizations are modernizing infrastructure, connecting systems and improving operations through technology. These industry examples illustrate the engineering decisions behind practical transformation.</p>
      </div>
      <ol className="divide-y divide-slate-200 border-b border-slate-300">
        {featuredCaseStudies.map((study, index) => <li key={study.id} className="grid gap-5 py-7 md:grid-cols-[2.6rem_minmax(0,1fr)_minmax(12rem,0.42fr)] md:gap-6 md:py-8">
          <span aria-hidden="true" className="pt-1 font-mono text-xs text-slate-500">{String(index + 1).padStart(2, "0")}</span>
          <div className="min-w-0">
            <p className="text-xs font-medium text-slate-600">{study.category} <span aria-hidden="true">/</span> Publisher: {study.publisher}</p>
            <h3 className="mt-2 text-xl font-semibold leading-7 tracking-tight text-slate-950 sm:text-2xl">{study.title}</h3>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-700">{study.summary}</p>
            <div className="mt-4"><TechnologyMarks technologies={study.technologies.filter((tech) => tech.logoId).slice(0, 4)} compact /></div>
            <Link href={`/case-studies/${study.slug}`} className="mt-4 inline-flex min-h-11 items-center font-semibold text-blue-800 underline decoration-slate-300 underline-offset-4 hover:text-blue-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">Read the {study.organization} case study</Link>
          </div>
          <div className="flex min-w-0 items-center border-l-2 border-blue-700 pl-4 md:ml-3 md:pl-5">
            <div><p className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">{study.metrics[0].value}</p><p className="mt-1 text-sm font-medium leading-5 text-slate-800">{study.metrics[0].label}</p><p className="mt-1 max-w-xs text-xs leading-5 text-slate-600">{study.metrics[0].qualifier}</p></div>
          </div>
        </li>)}
      </ol>
      <div className="mt-6 flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
        <p className="max-w-4xl text-xs leading-5 text-slate-600">{caseStudyDisclosure}</p>
        <Link href="/case-studies" className="inline-flex min-h-11 shrink-0 items-center font-semibold text-blue-800 underline decoration-slate-300 underline-offset-4 hover:text-blue-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">Explore all six case studies</Link>
      </div>
    </div>
  </section>;
}
