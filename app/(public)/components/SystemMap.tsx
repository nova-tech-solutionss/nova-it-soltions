import TechnicalConnector from "./TechnicalConnector";

function SystemNode({ title, items, central = false }: { title: string; items: string[]; central?: boolean }) {
  return (
    <div className={`min-w-0 border p-4 sm:p-5 ${central ? "border-slate-900 bg-slate-900 text-white" : "border-slate-300 bg-white text-slate-900"}`}>
      <h3 className="text-sm font-semibold leading-5 sm:text-base">{title}</h3>
      <ul className={`mt-3 space-y-2 text-xs leading-5 sm:text-sm ${central ? "text-slate-200" : "text-slate-600"}`}>
        {items.map((item) => <li key={item} className="flex items-start gap-2"><span aria-hidden="true" className={`mt-2 h-1.5 w-1.5 shrink-0 ${central ? "bg-cyan-300" : "bg-blue-600"}`} />{item}</li>)}
      </ul>
    </div>
  );
}

export default function SystemMap() {
  const inputs = ["Records and documents", "Existing applications", "Requests and approvals"];
  const layer = ["System connections", "Workflow rules", "Human review"];
  const outcomes = ["Clearer handoffs", "Shared information", "Operational visibility"];

  return (
    <figure aria-labelledby="system-map-title" className="technical-diagram relative border border-slate-200 bg-slate-50 p-4 sm:p-6 lg:p-7">
      <figcaption className="mb-5 flex flex-col gap-1 border-b border-slate-200 pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs text-blue-800">Illustrative system map</p>
          <h2 id="system-map-title" className="mt-1 text-lg font-semibold tracking-tight text-slate-950 sm:text-xl">Connect the work around the systems you already have</h2>
        </div>
        <span className="text-xs text-slate-600">Concept only · not a project architecture</span>
      </figcaption>

      <div className="hidden items-center gap-2 md:grid md:grid-cols-[minmax(0,1fr)_2.5rem_minmax(0,1fr)_2.5rem_minmax(0,1fr)]">
        <SystemNode title="Existing environment" items={inputs} />
        <TechnicalConnector />
        <SystemNode title="Integration & workflow" items={layer} central />
        <TechnicalConnector />
        <SystemNode title="Coordinated operations" items={outcomes} />
      </div>

      <div className="grid gap-2 md:hidden">
        <SystemNode title="Existing environment" items={inputs} />
        <TechnicalConnector orientation="vertical" />
        <SystemNode title="Integration & workflow" items={layer} central />
        <TechnicalConnector orientation="vertical" />
        <SystemNode title="Coordinated operations" items={outcomes} />
      </div>
    </figure>
  );
}
