import Link from "next/link";
import { capabilities } from "@/lib/capabilities";

export default function TechnicalCapabilities() {
  return <section aria-labelledby="technical-capabilities-title" className="border-y border-slate-200 bg-slate-50 px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
    <div className="mx-auto grid max-w-7xl gap-9 lg:grid-cols-[minmax(16rem,0.78fr)_minmax(0,1.22fr)] lg:gap-16">
      <header className="max-w-xl">
        <p className="mb-3 font-mono text-xs tracking-[0.12em] text-blue-800">OUR TECHNICAL CAPABILITIES</p>
        <h2 id="technical-capabilities-title" className="text-3xl font-semibold leading-tight tracking-tight text-slate-950 text-pretty sm:text-4xl">Engineering expertise across the technology lifecycle.</h2>
        <p className="mt-4 text-base leading-7 text-slate-700">From architecture and development to security, integration and ongoing operations, our capabilities are built around the systems your organization depends on. Explore how Nova brings the right engineering disciplines together to address complex technology and business challenges.</p>
      </header>
      <ol aria-label="Nova technical capabilities" className="divide-y divide-slate-200 border-y border-slate-300">
        {capabilities.map((capability, index) => <li key={capability.slug} className="grid min-w-0 grid-cols-[2rem_minmax(0,1fr)] gap-x-3 gap-y-1 py-5 sm:gap-x-5 sm:py-6 md:grid-cols-[2rem_minmax(0,1fr)_minmax(11rem,0.72fr)] md:items-center">
          <span aria-hidden="true" className="pt-0.5 font-mono text-xs tabular-nums text-blue-800">{String(index + 1).padStart(2, "0")}</span>
          <h3 className="min-w-0 text-lg font-semibold leading-6 tracking-tight text-slate-950"><Link href={`/capabilities/${capability.slug}`} className="underline decoration-transparent underline-offset-4 transition-colors hover:text-blue-800 hover:decoration-blue-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">{capability.name}</Link></h3>
          <p className="col-start-2 text-sm leading-6 text-slate-600 md:col-start-3">{capability.descriptor}</p>
        </li>)}
      </ol>
      <Link href="/capabilities" className="inline-flex min-h-11 items-center gap-2 font-semibold text-blue-800 underline decoration-slate-300 underline-offset-4 hover:text-blue-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 lg:col-start-2">Explore all capabilities <span aria-hidden="true">→</span></Link>
    </div>
  </section>;
}
