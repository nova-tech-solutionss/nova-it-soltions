"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import AssessmentLink from "@/app/components/AssessmentLink";
import TechnicalConnector from "../components/TechnicalConnector";
import TechnologyLogo from "../components/TechnologyLogo";
import { type TechnologyId } from "@/lib/technology-ecosystem";

type ServiceOption = {
  id: string;
  title: string;
  service: string;
  description: string;
  challenges: string[];
  approach: string[];
  input: string[];
  work: string[];
  outcome: string[];
  technologies: TechnologyId[];
};

const options: ServiceOption[] = [
  {
    id: "modernization", title: "IT modernization", service: "modernization",
    description: "Make a practical plan for legacy tools, disconnected systems, and the work teams depend on every day.",
    challenges: ["Systems are difficult to maintain", "People repeat the same data entry", "Teams need clearer handoffs"],
    approach: ["Identify the systems and users involved", "Map dependencies and information flow", "Set a sequence that fits operating constraints"],
    input: ["Current applications", "Records and files", "Team workflows"],
    work: ["System review", "Integration planning", "Phased changes"],
    outcome: ["Connected information", "Clearer ownership", "Manageable next steps"], technologies: ["python", "django", "rest-api", "postgresql", "aws"],
  },
  {
    id: "automation", title: "Workflow automation", service: "automation",
    description: "Review repetitive work and determine where automation can support a process with appropriate rules and human review.",
    challenges: ["Approvals move through email", "Staff re-key information", "Exceptions are hard to track"],
    approach: ["Choose one recurring workflow", "Document rules, handoffs, and exceptions", "Plan review, access, and audit needs"],
    input: ["Requests", "Approval rules", "Existing tools"],
    work: ["Workflow mapping", "Automation design", "Human review"],
    outcome: ["Consistent handoffs", "Traceable decisions", "Less repeat entry"], technologies: ["python", "n8n", "openai", "slack", "twilio"],
  },
  {
    id: "software", title: "Custom software", service: "software",
    description: "Turn a defined operational need into a scoped application or integration that fits existing users and systems.",
    challenges: ["Off-the-shelf tools do not fit", "Teams use workarounds", "A new initiative needs clear scope"],
    approach: ["Describe users and intended tasks", "Separate required from later features", "Review data, integration, and delivery constraints"],
    input: ["User needs", "Process requirements", "Existing systems"],
    work: ["Application design", "Interfaces", "Validation"],
    outcome: ["Purpose-built tools", "Connected workflows", "Defined scope"], technologies: ["react", "typescript", "python", "django", "djangorest", "postgresql"],
  },
  {
    id: "staffing", title: "Technical staffing", service: "staffing",
    description: "Clarify the technical roles and capacity needed to support an initiative or ongoing operations.",
    challenges: ["A project has a skills gap", "Support capacity is stretched", "Role requirements are unclear"],
    approach: ["Define delivery outcomes", "Identify skills and responsibilities", "Align timing with the work plan"],
    input: ["Delivery goals", "Current team", "Role requirements"],
    work: ["Skills alignment", "Role definition", "Team coordination"],
    outcome: ["Clear responsibilities", "Relevant capacity", "Delivery support"], technologies: ["react", "python", "aws", "docker", "github-actions"],
  },
];

function DiagramNode({ title, items, center = false }: { title: string; items: string[]; center?: boolean }) {
  return <div className={`min-w-0 border p-3 sm:p-4 ${center ? "border-slate-900 bg-slate-900 text-white" : "border-slate-300 bg-white text-slate-950"}`}>
    <h4 className="text-xs font-semibold leading-5 sm:text-sm">{title}</h4>
    <ul className={`mt-2 space-y-1.5 text-xs leading-5 ${center ? "text-slate-200" : "text-slate-600"}`}>
      {items.map((item) => <li key={item} className="flex gap-2"><span aria-hidden="true" className={`mt-2 h-1.5 w-1.5 shrink-0 ${center ? "bg-cyan-300" : "bg-blue-600"}`} />{item}</li>)}
    </ul>
  </div>;
}

export default function ServiceShowcase() {
  const [selectedId, setSelectedId] = useState(options[0].id);
  const selected = options.find((option) => option.id === selectedId) ?? options[0];

  return (
    <section aria-labelledby="service-showcase-title" className="border-y border-slate-200 bg-slate-50 px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-9 max-w-3xl">
          <p className="mb-3 text-sm font-semibold text-blue-800">Service areas</p>
          <h2 id="service-showcase-title" className="text-3xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-4xl">Start with the challenge your team needs to solve.</h2>
          <p className="mt-4 text-base leading-7 text-slate-700">Choose an area to see common needs, a practical way to begin, and a conceptual view of the work.</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-12">
          <div role="group" aria-label="Choose a service area" className="grid grid-cols-2 gap-2 lg:flex lg:flex-col lg:gap-1">
            {options.map((option) => <button key={option.id} type="button" aria-pressed={selected.id === option.id} aria-controls="service-showcase-detail" onClick={() => setSelectedId(option.id)} className={`min-h-12 border-l-2 px-3 py-3 text-left text-sm font-semibold leading-5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${selected.id === option.id ? "border-blue-700 bg-white text-slate-950" : "border-transparent text-slate-600 hover:border-slate-400 hover:bg-white/70 hover:text-slate-950"}`}>
              {option.title}
            </button>)}
          </div>

          <div id="service-showcase-detail" aria-live="polite" aria-atomic="true" className="min-w-0 border-t border-slate-300 pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <div className="grid gap-8 xl:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] xl:gap-10">
              <div>
                <h3 className="text-2xl font-semibold tracking-tight text-slate-950">{selected.title}</h3>
                <p className="mt-3 text-base leading-7 text-slate-700">{selected.description}</p>
                <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-1">
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-600">Common challenges</h4>
                    <ul className="mt-2 space-y-2 text-sm leading-6 text-slate-800">{selected.challenges.map((item) => <li key={item} className="flex gap-2"><span aria-hidden="true" className="text-blue-700">—</span>{item}</li>)}</ul>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-600">A practical approach</h4>
                    <ol className="mt-2 space-y-2 text-sm leading-6 text-slate-800">{selected.approach.map((item, index) => <li key={item} className="flex gap-3"><span className="w-4 shrink-0 font-semibold tabular-nums text-blue-800">{index + 1}</span>{item}</li>)}</ol>
                  </div>
                </div>
                <div className="mt-6 border-t border-slate-200 pt-4">
                  <h4 className="font-mono text-[10px] tracking-wide text-slate-500">ILLUSTRATIVE TECHNOLOGY OPTIONS</h4>
                  <ul aria-label={`${selected.title} illustrative technology options`} className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
                    {selected.technologies.map((id) => <li key={id}><TechnologyLogo id={id} /></li>)}
                  </ul>
                  <p className="mt-2 text-xs leading-5 text-slate-600">Technology choices depend on requirements; examples do not define a required stack.</p>
                </div>
                <AssessmentLink href={`service=${selected.service}`} className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-blue-800 underline decoration-blue-300 underline-offset-4 hover:text-blue-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">Assess this need <ArrowRight aria-hidden="true" className="h-4 w-4" /></AssessmentLink>
              </div>

              <figure aria-label={`Conceptual ${selected.title.toLowerCase()} workflow. An illustrative example, not a project architecture.`} className="technical-diagram border border-slate-200 bg-white p-4 sm:p-5">
                <figcaption className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
                  <span className="text-sm font-semibold text-slate-950">How the pieces can connect</span>
                  <span className="font-mono text-xs text-slate-500">Illustrative workflow</span>
                </figcaption>
                <div className="hidden items-center gap-2 md:grid md:grid-cols-[minmax(0,1fr)_1.5rem_minmax(0,1fr)_1.5rem_minmax(0,1fr)]">
                  <DiagramNode title="Starting point" items={selected.input} />
                  <TechnicalConnector />
                  <DiagramNode title="Nova service" items={selected.work} center />
                  <TechnicalConnector />
                  <DiagramNode title="Intended direction" items={selected.outcome} />
                </div>
                <div className="grid gap-2 md:hidden">
                  <DiagramNode title="Starting point" items={selected.input} />
                  <TechnicalConnector orientation="vertical" />
                  <DiagramNode title="Nova service" items={selected.work} center />
                  <TechnicalConnector orientation="vertical" />
                  <DiagramNode title="Intended direction" items={selected.outcome} />
                </div>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
