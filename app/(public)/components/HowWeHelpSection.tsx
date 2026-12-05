import { ArrowUpRight, Workflow, Layers, Users } from "lucide-react";
import SystemMap from "./SystemMap";

const disciplines = [
  { title: "Systems", text: "Applications, data, and infrastructure that need to work together.", icon: Layers },
  { title: "Workflows", text: "Approvals, records, and handoffs shaped around how teams operate.", icon: Workflow },
  { title: "People", text: "Technical staffing and support aligned with delivery needs.", icon: Users },
];

export default function HowWeHelpSection() {
  return (
    <section aria-labelledby="how-nova-helps" className="bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:items-center lg:gap-14">
          <div>
            <p className="mb-3 text-sm font-semibold text-blue-800">How Nova helps</p>
            <h2 id="how-nova-helps" className="max-w-xl text-3xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-4xl">Make the systems and the work fit together.</h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-700">Modernization can start with a connection between tools, a clearer workflow, or technical capacity for a project. The right starting point depends on the operating need.</p>
            <ul className="mt-7 space-y-4">
              {[
                "Connect information across existing systems.",
                "Find repeat handoffs that may be simplified.",
                "Plan software and support around the people who use it.",
              ].map((item) => <li key={item} className="flex items-start gap-3 text-sm leading-6 text-slate-800"><ArrowUpRight aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-blue-700" />{item}</li>)}
            </ul>
          </div>

          <SystemMap />
        </div>

        <div className="mt-12 grid border-y border-slate-200 sm:grid-cols-3">
          {disciplines.map(({ title, text, icon: Icon }, index) => <div key={title} className={`flex gap-4 py-5 sm:px-5 ${index > 0 ? "border-t border-slate-200 sm:border-l sm:border-t-0" : ""}`}>
            <Icon aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" />
            <div><h3 className="text-sm font-semibold text-slate-950">{title}</h3><p className="mt-1 text-sm leading-6 text-slate-600">{text}</p></div>
          </div>)}
        </div>
      </div>
    </section>
  );
}
