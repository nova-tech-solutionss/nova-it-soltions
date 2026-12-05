const disciplines = ["Architecture", "Engineering", "Integration", "DevOps", "Automation"] as const;

export default function NovaApproach() {
  return (
    <section aria-labelledby="nova-approach-statement" className="relative overflow-hidden border-y border-slate-200 bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <p id="nova-approach-title" className="font-mono text-xs tracking-[0.12em] text-blue-800">THE NOVA APPROACH</p>
        <div className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(18rem,0.9fr)] lg:items-end lg:gap-16">
          <div className="relative border-l-2 border-blue-700 pl-5 sm:pl-8">
            <span aria-hidden="true" className="absolute -left-[5px] top-2 h-2 w-2 bg-blue-700" />
            <h2 id="nova-approach-statement" className="text-4xl font-semibold leading-[1.04] tracking-tight text-slate-950 text-pretty sm:text-6xl lg:text-7xl">We listen first.</h2>
            <p className="mt-4 text-3xl font-medium leading-tight tracking-tight text-slate-700 text-pretty sm:text-5xl">We engineer with purpose.</p>
            <p className="mt-2 text-3xl font-medium leading-tight tracking-tight text-blue-800 text-pretty sm:text-5xl">We connect technology.</p>
          </div>
          <p className="max-w-xl text-base leading-7 text-slate-700 sm:text-lg sm:leading-8">Technology is not one-size-fits-all. From software architecture and cloud infrastructure to intelligent automation and continuous delivery, we bring the right technologies together around your business.</p>
        </div>

        <div className="relative mt-12 border-y border-slate-300 py-5 sm:mt-16 sm:py-7">
          <div aria-hidden="true" className="absolute left-0 right-0 top-1/2 hidden h-px bg-blue-200 sm:block" />
          <ol aria-label="Interconnected engineering disciplines" className="relative grid grid-cols-1 sm:grid-cols-5">
            {disciplines.map((discipline, index) => <li key={discipline} className={`relative flex min-h-12 items-center gap-3 bg-white py-2 pr-3 sm:min-h-10 sm:justify-center sm:px-3 ${index > 0 ? "border-t border-slate-200 sm:border-t-0" : ""}`}>
              <span aria-hidden="true" className="h-2 w-2 shrink-0 border border-blue-700 bg-white" />
              <span className="font-mono text-[11px] text-slate-500">0{index + 1}</span>
              <span className="text-sm font-semibold text-slate-950 sm:text-center sm:text-sm">{discipline}</span>
              {index < disciplines.length - 1 && <span aria-hidden="true" className="absolute bottom-[-5px] left-[3px] h-2 w-px bg-blue-300 sm:hidden" />}
            </li>)}
          </ol>
          <span aria-hidden="true" className="absolute left-0 top-0 h-2 w-2 border-l border-t border-blue-700" />
          <span aria-hidden="true" className="absolute bottom-0 right-0 h-2 w-2 border-b border-r border-blue-700" />
        </div>
        <p className="mt-4 max-w-3xl font-mono text-[10px] leading-5 tracking-wide text-slate-500">CLIENT REQUIREMENTS → ARCHITECTURAL JUDGMENT → CONNECTED DELIVERY</p>
      </div>
    </section>
  );
}
