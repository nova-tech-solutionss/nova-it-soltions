import Link from "next/link";

const services = [
  {
    title: "IT Services & Automation",
    description: "Improve operations with secure automation, managed IT support, and practical process modernization.",
    details: ["Workflow automation", "Managed IT support", "Reporting and visibility", "Secure process improvement"],
  },
  {
    title: "Custom Software & IT Systems",
    description: "Compliance-aware applications and internal systems tailored to your policies, teams, and workflows.",
    details: ["Custom web applications", "API development & integration", "Database architecture", "Cloud and infrastructure support"],
  },
  {
    title: "IT Staffing & Compliance",
    description: "Technical talent and advisory support for organizations that need secure delivery and audit-ready operations.",
    details: ["Technical staffing support", "Compliance documentation", "Security process alignment", "Operational continuity"],
  },
] as const;

export default function ServiceSection() {
  return (
    <section aria-labelledby="services-overview-title" className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-9 lg:grid-cols-[minmax(16rem,0.78fr)_minmax(0,1.22fr)] lg:gap-16">
        <header className="max-w-xl">
          <p className="mb-3 font-mono text-xs tracking-[0.12em] text-blue-800">SERVICES / 06</p>
          <h2 id="services-overview-title" className="text-3xl font-semibold leading-tight tracking-tight text-slate-950 text-pretty sm:text-4xl">
            IT services built for regulated work
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-700">
            We help government teams, contractors, and regulated organizations modernize systems, strengthen compliance, and fill technical gaps without adding unnecessary complexity.
          </p>
        </header>

        <ol aria-label="Nova IT services" className="divide-y divide-slate-200 border-y border-slate-300">
          {services.map((service, index) => (
            <li key={service.title} className="grid min-w-0 grid-cols-[2rem_minmax(0,1fr)] gap-x-3 gap-y-3 py-6 first:border-t-0 md:grid-cols-[2rem_minmax(0,1fr)_minmax(12rem,0.82fr)] md:gap-x-5">
              <span aria-hidden="true" className="pt-0.5 font-mono text-xs tabular-nums text-blue-800">0{index + 1}</span>
              <div className="min-w-0">
                <h3 className="text-lg font-semibold leading-6 tracking-tight text-slate-950">{service.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{service.description}</p>
                <Link
                  href="/services"
                  aria-label={`Learn more about ${service.title}`}
                  className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-blue-800 underline-offset-4 transition-colors hover:text-blue-950 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  Learn more <span aria-hidden="true">→</span>
                </Link>
              </div>
              <ul aria-label={`${service.title} capabilities`} className="col-start-2 grid grid-cols-2 gap-x-3 gap-y-2 text-xs leading-5 text-slate-600 md:col-start-3 md:grid-cols-1 md:content-center">
                {service.details.map((detail) => <li key={detail} className="min-w-0">{detail}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
