import { ArrowRight } from "lucide-react";
import TechnologyLogo from "./TechnologyLogo";
import { cicdStages } from "@/lib/technology-ecosystem";

const stages = [
  { title: "Listen & Understand", detail: "Start with the client's business, challenges, objectives, users, workflows, budget, requirements, and operational needs." },
  { title: "Discover & Evaluate", detail: "Review existing software, infrastructure, workflows, technical constraints, integration opportunities, and modernization needs." },
  { title: "Architect & Design", detail: "Select appropriate technologies, establish system architecture, define integrations, and shape an implementation approach." },
  { title: "Engineer & Integrate", detail: "Develop software, implement infrastructure, connect existing systems, and automate agreed workflows." },
  { title: "Validate & Deploy", detail: "Test against requirements, review quality and security needs, and plan controlled delivery and release." },
  { title: "Monitor & Evolve", detail: "Monitor, maintain, optimize, and evolve the solution according to requirements and engagement scope." },
];

export default function ClientFirstMethodology({ showPipeline = true }: { showPipeline?: boolean }) {
  return (
    <section aria-labelledby="methodology-title" className="border-y border-slate-200 bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-end lg:gap-14">
          <div>
            <p className="mb-3 font-mono text-xs tracking-[0.12em] text-blue-800">CLIENT-FIRST DELIVERY</p>
            <h2 id="methodology-title" className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-slate-950 text-pretty sm:text-4xl">Start by understanding the work. Then shape how technology supports it.</h2>
          </div>
          <p className="border-l-2 border-blue-700 pl-5 text-sm leading-6 text-slate-700">The sequence, tools, and support model depend on the organization’s requirements and the agreed engagement.</p>
        </div>

        <ol className="mt-10 grid border-y border-slate-300 sm:grid-cols-2 lg:grid-cols-3">
          {stages.map((stage, index) => <li key={stage.title} className={`relative min-h-40 py-5 pr-4 sm:px-5 sm:py-6 ${index > 0 ? "border-t border-slate-200" : ""} ${index % 2 === 1 ? "sm:border-l" : ""} ${index >= 2 ? "sm:border-t" : "sm:border-t-0"} ${index % 3 !== 0 ? "lg:border-l" : ""} ${index >= 3 ? "lg:border-t" : "lg:border-t-0"}`}>
            <div className="flex items-center gap-3"><span className={`font-mono text-xs tracking-wide ${index < 2 ? "text-blue-800" : "text-slate-500"}`}>0{index + 1} / {index === 0 ? "LISTEN" : index === 1 ? "DISCOVER" : "DELIVER"}</span>{index < stages.length - 1 && <span aria-hidden="true" className="hidden h-px flex-1 bg-slate-200 lg:block" />}</div>
            <h3 className="mt-3 text-lg font-semibold tracking-tight text-slate-950">{stage.title}</h3>
            <p className="mt-2 max-w-sm text-sm leading-6 text-slate-600">{stage.detail}</p>
          </li>)}
        </ol>

        {showPipeline && <div className="mt-12 border-t border-slate-300 pt-8" aria-labelledby="cicd-title">
          <div className="grid gap-5 md:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] md:items-end md:gap-12">
            <div><p className="font-mono text-[11px] tracking-wide text-blue-800">SOFTWARE DELIVERY / CI·CD</p><h3 id="cicd-title" className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">A repeatable path from source to operation.</h3></div>
            <p className="max-w-2xl text-sm leading-6 text-slate-600">Version control, automated checks, tests, builds, controlled deployment, and monitoring can support maintainable releases. The specific tools follow the repository, hosting, and governance requirements.</p>
          </div>
          <ol aria-label="Illustrative continuous integration and delivery stages" className="mt-7 grid grid-cols-1 border-y border-slate-300 sm:grid-cols-2 lg:grid-cols-6">
            {cicdStages.map((stage, index) => <li key={stage.label} className={`relative min-w-0 py-4 pr-3 ${index > 0 ? "border-t border-slate-200" : ""} ${index % 2 === 1 ? "sm:border-l sm:pl-4" : "sm:pr-4"} ${index >= 2 ? "sm:border-t" : "sm:border-t-0"} ${index > 0 ? "lg:border-l lg:border-t-0 lg:pl-4" : ""}`}>
              <div className="flex items-center gap-2"><span className="font-mono text-[10px] text-blue-800">0{index + 1}</span>{index < cicdStages.length - 1 && <span aria-hidden="true" className="hidden h-px flex-1 bg-blue-200 lg:block" />}<ArrowRight aria-hidden="true" className="h-3.5 w-3.5 text-blue-700 lg:hidden" /></div>
              <h4 className="mt-2 font-mono text-[11px] font-semibold tracking-wide text-slate-950">{stage.label}</h4>
              <p className="mt-1 min-h-10 text-xs leading-5 text-slate-600">{stage.detail}</p>
              <ul aria-label={`${stage.label} illustrative technologies`} className="mt-2 space-y-1">{stage.technologies.map((id) => <li key={id}><TechnologyLogo id={id} compact /></li>)}</ul>
            </li>)}
          </ol>
          <p className="mt-3 text-xs leading-5 text-slate-500">Illustrative delivery flow. It does not represent live deployment activity or a required toolchain.</p>
        </div>}
      </div>
    </section>
  );
}
