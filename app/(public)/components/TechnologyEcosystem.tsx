"use client";

import { useState } from "react";
import { Network } from "lucide-react";
import { ecosystemScenarios, technologyCategories, technologyInventory, type TechnologyId } from "@/lib/technology-ecosystem";
import TechnologyLogo from "./TechnologyLogo";

export default function TechnologyEcosystem() {
  const [activeId, setActiveId] = useState(ecosystemScenarios[0].id);
  const scenario = ecosystemScenarios.find((item) => item.id === activeId) ?? ecosystemScenarios[0];
  const highlighted = new Set<TechnologyId>(scenario.stages.flatMap((stage) => stage.technologies).concat(scenario.support ?? []));

  return (
    <section id="technology-ecosystem" aria-labelledby="technology-ecosystem-title" className="border-y border-slate-200 bg-slate-50 px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-7 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:items-end lg:gap-16">
          <div><p className="mb-3 font-mono text-xs tracking-[0.12em] text-blue-800">TECHNOLOGY ECOSYSTEM / 01</p><h2 id="technology-ecosystem-title" className="max-w-xl text-3xl font-semibold leading-tight tracking-tight text-slate-950 text-pretty sm:text-4xl">Technology expertise. Connected by design.</h2></div>
          <p className="max-w-2xl text-base leading-7 text-slate-700">From application development and cloud infrastructure to artificial intelligence, DevOps, and enterprise integrations, Nova understands how technologies can work together. We select and connect appropriate tools around your organization&apos;s needs instead of forcing a predetermined stack.</p>
        </div>

        <div className="mt-9 border-y border-slate-300 py-4">
          <p className="mb-3 font-mono text-[10px] tracking-wide text-slate-500">SELECT A BUSINESS SCENARIO / ILLUSTRATIVE ARCHITECTURES</p>
          <div role="group" aria-label="Choose an illustrative technology architecture" className="flex flex-wrap gap-x-5 gap-y-1">
            {ecosystemScenarios.map((item, index) => <button key={item.id} type="button" aria-pressed={scenario.id === item.id} aria-controls="ecosystem-architecture" onClick={() => setActiveId(item.id)} className={`inline-flex min-h-11 items-center gap-2 border-b-2 px-1 py-2 text-left text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${scenario.id === item.id ? "border-blue-700 text-slate-950" : "border-transparent text-slate-600 hover:border-slate-300 hover:text-slate-950"}`}>
              <span className="font-mono text-[10px] text-blue-800">0{index + 1}</span>{item.label}
            </button>)}
          </div>
        </div>

        <p className="sr-only" role="status" aria-live="polite">{scenario.label} selected. {scenario.explanation}</p>
        <div id="ecosystem-architecture" className="grid gap-7 pt-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(16rem,0.5fr)] lg:gap-10">
          <figure aria-labelledby="ecosystem-diagram-title" className="technical-diagram min-w-0 border border-slate-300 bg-white p-4 sm:p-6">
            <figcaption className="mb-5 border-b border-slate-200 pb-4">
              <div className="flex flex-wrap items-center justify-between gap-2"><p className="font-mono text-[10px] tracking-wide text-blue-800">CLIENT REQUIREMENTS → ARCHITECTURE → TECHNOLOGY</p><span className="font-mono text-[10px] text-slate-500">ILLUSTRATIVE ONLY</span></div>
              <h3 id="ecosystem-diagram-title" className="mt-2 text-xl font-semibold leading-6 tracking-tight text-slate-950">{scenario.title}</h3>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">{scenario.businessNeed}</p>
            </figcaption>

            <ol aria-label={`${scenario.label} conceptual architecture`} className="grid gap-1 xl:grid-cols-[repeat(auto-fit,minmax(10rem,1fr))]">
              {scenario.stages.map((stage, index) => <li key={`${scenario.id}-${stage.title}`} className="relative grid min-w-0 grid-cols-[2rem_minmax(0,1fr)] gap-3 border-y border-slate-200 py-3 first:border-t-0 last:border-b-0 xl:grid-cols-1 xl:border-y-0 xl:border-l xl:pl-3 xl:first:border-l-0 xl:first:pl-0">
                <span aria-hidden="true" className="mt-0.5 font-mono text-[10px] text-blue-800">0{index + 1}</span>
                <div className="min-w-0"><h4 className="text-sm font-semibold text-slate-950">{stage.title}</h4><p className="mt-1 text-xs leading-5 text-slate-600">{stage.detail}</p><ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5" aria-label={`${stage.title} technologies`}>{stage.technologies.map((id) => <li key={id} className={`transition-opacity duration-200 ${highlighted.has(id) ? "opacity-100" : "opacity-55"}`}><TechnologyLogo id={id} /></li>)}</ul></div>
                {index < scenario.stages.length - 1 && <span aria-hidden="true" className="absolute -bottom-[5px] left-[13px] h-2 w-px bg-blue-500 xl:hidden" />}
              </li>)}
            </ol>
            {scenario.support?.length ? <div className="mt-4 border-t border-slate-200 pt-3"><p className="font-mono text-[10px] tracking-wide text-slate-500">HOSTING / INFRASTRUCTURE OPTIONS — SEPARATE SUPPORTING LAYER</p><ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2">{scenario.support.map((id) => <li key={id}><TechnologyLogo id={id} /></li>)}</ul></div> : null}
          </figure>

          <aside className="flex min-w-0 flex-col justify-between border-l-2 border-blue-700 pl-5 sm:pl-6">
            <div><p className="font-mono text-[10px] tracking-wide text-blue-800">WHY THESE PIECES WORK TOGETHER</p><p className="mt-3 text-sm leading-7 text-slate-800">{scenario.explanation}</p></div>
            <div className="mt-6 border-t border-slate-300 pt-4"><p className="font-mono text-[10px] tracking-wide text-slate-500">ARCHITECTURAL JUDGMENT</p><p className="mt-2 text-sm leading-6 text-slate-700">Choose tools to fit the requirements, current infrastructure, operating model, and people who will use the solution. No single stack is right for every project.</p></div>
          </aside>
        </div>

        <div className="mt-12 border-t border-slate-300 pt-7">
          <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(17rem,0.6fr)] sm:items-end">
            <div><p className="font-mono text-[10px] tracking-wide text-blue-800">TECHNOLOGY REFERENCE / OPTIONS</p><h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">A connected view of the tools.</h3></div>
            <p className="text-xs leading-5 text-slate-600">Core technologies were specifically requested for this ecosystem. Other products are illustrative options; experience and support are confirmed against each engagement. Logos identify third-party technologies and do not imply partnership or endorsement.</p>
          </div>
          <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-y border-slate-200 py-3 text-[10px] leading-4 text-slate-600"><span><i aria-hidden="true" className="mr-2 inline-block h-2 w-2 bg-blue-700" />Core requested technologies</span><span><i aria-hidden="true" className="mr-2 inline-block h-2 w-2 bg-slate-500" />Evidenced in this website</span><span><i aria-hidden="true" className="mr-2 inline-block h-2 w-2 border border-slate-300" />Illustrative option</span><span>Expand a technology for its role</span></p>
          <div className="mt-6 grid gap-x-10 gap-y-8 md:grid-cols-2 xl:grid-cols-3">
            {technologyCategories.map((category, categoryIndex) => {
              const items = technologyInventory.filter((technology) => technology.category === category);
              return <section key={category} aria-labelledby={`technology-category-${categoryIndex}`} className="min-w-0 border-t border-slate-300 pt-3">
                <h4 id={`technology-category-${categoryIndex}`} className="flex items-baseline gap-2 text-sm font-semibold text-slate-950"><span className="font-mono text-[10px] font-normal text-blue-800">0{categoryIndex + 1}</span>{category}</h4>
                <ul className="mt-3 grid grid-cols-1 gap-x-3 gap-y-1.5 sm:grid-cols-2">{items.map((technology) => <li key={technology.id} className={`min-w-0 border-l-2 pl-2 transition-colors ${technology.status === "owner-required" ? "border-blue-700" : technology.status === "repository-evidenced" ? "border-slate-500" : "border-slate-200"}`}><details><summary className="flex min-h-11 cursor-pointer list-none items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 [&::-webkit-details-marker]:hidden"><TechnologyLogo id={technology.id} /></summary><p className="pb-2 pr-2 text-xs leading-5 text-slate-600">{technology.description} <span className="block text-slate-500">Role: {technology.role}.{technology.status === "owner-confirmation" ? " Confirm with Nova before presenting as a supported capability." : ""}</span></p></details></li>)}</ul>
              </section>;
            })}
          </div>
          <p className="mt-6 flex items-start gap-2 border-t border-slate-200 pt-4 text-xs leading-5 text-slate-600"><Network aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" /><span>Core: owner-required technology inventory. Other named products are options for discussion, not a promise that every product is used, needed, or supported in every engagement.</span></p>
        </div>
      </div>
    </section>
  );
}
