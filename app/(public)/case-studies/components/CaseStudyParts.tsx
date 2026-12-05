import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CaseStudy } from "@/lib/case-studies";
import { caseStudyDisclosure } from "@/lib/case-studies";
import { technologyById } from "@/lib/technology-ecosystem";

export function Disclosure({ compact = false }: { compact?: boolean }) {
  return <p className={`border-l-2 border-blue-700 pl-4 text-sm leading-6 text-slate-700 ${compact ? "max-w-4xl" : "max-w-3xl"}`}>{caseStudyDisclosure}</p>;
}

export function TechnologyMarks({ technologies, compact = false }: { technologies: readonly CaseStudy["technologies"][number][]; compact?: boolean }) {
  return <ul className={`flex min-w-0 flex-wrap gap-x-4 gap-y-2 ${compact ? "text-xs" : "text-sm"}`} aria-label="Documented technologies">
    {technologies.map((item) => {
      const logo = item.logoId ? technologyById[item.logoId]?.logo : null;
      return <li key={item.name} className="inline-flex min-w-0 items-center gap-2 text-slate-700">
        {logo ? <Image src={logo} width={20} height={20} alt="" aria-hidden="true" unoptimized className="h-5 w-5 shrink-0 object-contain" /> : null}
        <span>{item.name}</span>
      </li>;
    })}
  </ul>;
}

export function Diagram({ study }: { study: CaseStudy }) {
  return <figure className="border-y border-slate-300 py-6 sm:py-8">
    <figcaption className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
      <span className="text-sm font-semibold text-slate-950">Architecture, simplified</span>
      <span className="font-mono text-xs text-slate-500">EXPLANATORY ABSTRACTION</span>
    </figcaption>
    <p className="mb-5 max-w-3xl text-sm leading-6 text-slate-600">{study.diagram.description}</p>
    <div className="space-y-4">
      {study.diagram.lanes.map((lane) => <div key={lane.title} className="grid gap-2 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-5">
        <h3 className="pt-2 text-xs font-semibold text-slate-600">{lane.title}</h3>
        <ol className="grid min-w-0 gap-2 sm:grid-flow-col sm:auto-cols-fr">
          {lane.steps.map((step, index) => <li key={step} className="flex min-w-0 items-stretch gap-2 sm:flex-col">
            <span className="flex min-h-12 flex-1 items-center border-l-2 border-blue-700 bg-slate-50 px-3 py-2 text-sm leading-5 text-slate-800">{step}</span>
            {index < lane.steps.length - 1 && <span aria-hidden="true" className="hidden self-center font-mono text-slate-400 sm:block">→</span>}
            {index < lane.steps.length - 1 && <span aria-hidden="true" className="self-center font-mono text-slate-400 sm:hidden">↓</span>}
          </li>)}
        </ol>
      </div>)}
    </div>
    <p className="mt-5 border-t border-slate-200 pt-4 text-xs leading-5 text-slate-600">{study.diagram.note}</p>
  </figure>;
}

export function CaseStudyLink({ study, number }: { study: CaseStudy; number?: string }) {
  return <Link href={`/case-studies/${study.slug}`} className="group flex min-h-11 items-center gap-3 text-sm font-semibold text-blue-800 underline decoration-slate-300 underline-offset-4 hover:text-blue-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">
    {number ? <span className="font-mono text-xs text-slate-500">{number}</span> : null}
    <span>{study.organization} case study</span><ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" />
  </Link>;
}
