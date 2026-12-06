import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AssessmentLink from "@/app/components/AssessmentLink";
import { capabilities, getCapability } from "@/lib/capabilities";
import { caseStudyBySlug } from "@/lib/case-studies";
import { getPublishedInsight } from "@/lib/insights";

const base = "https://nova-it-solutions.vercel.app";
const safeJsonLd = (value: unknown) => JSON.stringify(value).replace(/</g, "\\u003c");

export function generateStaticParams() {
  return capabilities.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const capability = getCapability(slug);
  if (!capability) return { title: "Capability not found", robots: { index: false, follow: false } };
  const path = `/capabilities/${capability.slug}`;
  return {
    title: { absolute: capability.title },
    description: capability.description,
    alternates: { canonical: path },
    openGraph: { title: capability.title, description: capability.description, url: path, type: "website", images: ["/images/second_hero_background.png"] },
    twitter: { card: "summary_large_image", title: capability.title, description: capability.description, images: ["/images/second_hero_background.png"] },
  };
}

function EditorialList({ title, items }: { title: string; items: string[] }) {
  return <section aria-label={title}><h2 className="text-xl font-semibold tracking-tight text-slate-950">{title}</h2><ul className="mt-4 divide-y divide-slate-200 border-y border-slate-200">{items.map((item) => <li key={item} className="py-3 text-sm leading-6 text-slate-700"><span aria-hidden="true" className="mr-3 text-blue-800">—</span>{item}</li>)}</ul></section>;
}

export default async function CapabilityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const capability = getCapability(slug);
  if (!capability) notFound();

  const path = `/capabilities/${capability.slug}`;
  const related = capability.related.map(getCapability).filter((item) => item !== undefined);
  const studies = capability.caseStudies.map(caseStudyBySlug).filter((item) => item !== undefined);
  const articles = capability.insights.map(getPublishedInsight).filter((item) => item !== undefined);
  const serviceSchema = { "@context": "https://schema.org", "@type": "Service", name: capability.name, serviceType: capability.name, description: capability.intro, url: `${base}${path}`, provider: { "@type": "Organization", name: "Nova IT Solutions", url: base }, areaServed: "Organizations" };
  const breadcrumbSchema = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: base }, { "@type": "ListItem", position: 2, name: "Capabilities", item: `${base}/capabilities` }, { "@type": "ListItem", position: 3, name: capability.name, item: `${base}${path}` }] };

  return <main id="main-content" className="min-h-screen bg-white text-slate-900">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(serviceSchema) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema) }} />
    <header className="border-b border-slate-200 bg-slate-50 px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
      <div className="mx-auto max-w-7xl"><nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-600"><Link href="/" className="underline decoration-slate-300 underline-offset-4 hover:text-blue-800">Home</Link><span aria-hidden="true" className="px-2">/</span><Link href="/capabilities" className="underline decoration-slate-300 underline-offset-4 hover:text-blue-800">Capabilities</Link><span aria-hidden="true" className="px-2">/</span><span aria-current="page">{capability.name}</span></nav>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_19rem] lg:items-end lg:gap-16"><div className="max-w-4xl"><p className="mb-4 text-sm font-semibold text-blue-800">{capability.name}</p><h1 className="text-4xl font-semibold leading-tight tracking-tight text-slate-950 text-pretty sm:text-5xl lg:text-6xl">{capability.h1}</h1><p className="mt-5 max-w-3xl text-base leading-7 text-slate-700 sm:text-lg">{capability.intro}</p></div><div className="border-l-2 border-blue-700 pl-5"><p className="text-sm leading-6 text-slate-700">Capabilities shaped around your operating environment, delivery constraints and business priorities.</p><AssessmentLink href={`service=${capability.assessmentService}`} className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-blue-800 underline decoration-slate-300 underline-offset-4 hover:text-blue-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">Request a Technology Assessment</AssessmentLink></div></div>
      </div>
    </header>

    <section className="px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20"><div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.55fr)] lg:gap-16">
      <div><section aria-labelledby="challenges-title"><p className="mb-2 font-mono text-xs tracking-[0.12em] text-blue-800">THE OPERATING CONTEXT</p><h2 id="challenges-title" className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">Challenges this capability can address</h2><ul className="mt-5 grid gap-x-8 sm:grid-cols-2">{capability.challenges.map((item) => <li key={item} className="border-t border-slate-200 py-4 text-sm leading-6 text-slate-700"><span aria-hidden="true" className="mr-3 font-mono text-xs text-blue-800">+</span>{item}</li>)}</ul></section>
        <section aria-labelledby="offerings-title" className="mt-12"><h2 id="offerings-title" className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">Technical offerings</h2><ul className="mt-5 divide-y divide-slate-200 border-y border-slate-300">{capability.offerings.map((item, index) => <li key={item} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-3 py-4"><span className="font-mono text-xs tabular-nums text-blue-800">{String(index + 1).padStart(2, "0")}</span><span className="text-sm leading-6 text-slate-700">{item}</span></li>)}</ul></section>
        <section aria-labelledby="delivery-title" className="mt-12"><h2 id="delivery-title" className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">A delivery approach built around the work</h2><ol className="mt-5 divide-y divide-slate-200 border-y border-slate-300">{capability.delivery.map((step, index) => <li key={step} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-3 py-4"><span className="font-mono text-xs tabular-nums text-slate-500">{String(index + 1).padStart(2, "0")}</span><span className="text-sm leading-6 text-slate-700">{step}</span></li>)}</ol></section>
      </div>
      <aside className="min-w-0 space-y-10 lg:border-l lg:border-slate-200 lg:pl-8"><EditorialList title="Illustrative deliverables" items={capability.deliverables} /><EditorialList title="Technology examples" items={capability.technologies} /><EditorialList title="Industry applications" items={capability.industries} /><p className="border-l-2 border-slate-300 pl-4 text-xs leading-5 text-slate-600">Technology choices depend on requirements, existing systems, security needs and delivery constraints. Examples are not a fixed stack or a claim of a specific deployment.</p></aside>
    </div></section>

    {studies.length > 0 || articles.length > 0 ? <section aria-labelledby="related-reading-title" className="border-y border-slate-200 bg-slate-50 px-5 py-12 sm:px-8 sm:py-16 lg:px-12"><div className="mx-auto max-w-7xl"><div className="mb-6"><p className="mb-2 font-mono text-xs tracking-[0.12em] text-blue-800">FURTHER READING</p><h2 id="related-reading-title" className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">Related industry examples and guidance</h2></div><ul className="divide-y divide-slate-200 border-y border-slate-300">{studies.map((study) => <li key={study.slug} className="grid gap-2 py-5 sm:grid-cols-[minmax(0,1fr)_minmax(13rem,0.45fr)] sm:gap-8"><div><p className="text-xs font-medium text-slate-600">Industry example · {study.organization} · Publisher: {study.publisher}</p><h3 className="mt-1 text-lg font-semibold tracking-tight text-slate-950"><Link href={`/case-studies/${study.slug}`} className="underline decoration-slate-300 underline-offset-4 hover:text-blue-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">{study.title}</Link></h3><p className="mt-2 max-w-3xl text-sm leading-6 text-slate-700">{study.summary}</p></div><p className="text-xs leading-5 text-slate-600">{study.publisher}-published account. This is an external industry example, not a Nova engagement or a guarantee of future outcomes.</p></li>)}{articles.map((article) => <li key={article.slug} className="py-5"><p className="text-xs font-medium text-slate-600">Nova insight</p><h3 className="mt-1 text-lg font-semibold tracking-tight text-slate-950"><Link href={`/insights/${article.slug}`} className="underline decoration-slate-300 underline-offset-4 hover:text-blue-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">{article.title}</Link></h3><p className="mt-2 max-w-3xl text-sm leading-6 text-slate-700">{article.description}</p></li>)}</ul></div></section> : null}

    <section aria-labelledby="faq-title" className="px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20"><div className="mx-auto max-w-5xl"><p className="mb-2 font-mono text-xs tracking-[0.12em] text-blue-800">QUESTIONS</p><h2 id="faq-title" className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">Frequently asked questions</h2><dl className="mt-6 divide-y divide-slate-200 border-y border-slate-300">{capability.faqs.map((faq) => <div key={faq.question} className="py-5"><dt className="text-base font-semibold leading-6 text-slate-950">{faq.question}</dt><dd className="mt-2 max-w-3xl text-sm leading-6 text-slate-700">{faq.answer}</dd></div>)}</dl></div></section>

    <section aria-labelledby="related-capabilities-title" className="border-y border-slate-200 bg-slate-50 px-5 py-10 sm:px-8 sm:py-12 lg:px-12"><div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-[minmax(0,1fr)_minmax(18rem,0.8fr)] md:items-center md:gap-12"><div><h2 id="related-capabilities-title" className="text-xl font-semibold tracking-tight text-slate-950">Related capabilities</h2><p className="mt-2 text-sm leading-6 text-slate-700">Explore connected areas of Nova&apos;s technical work.</p></div><ul className="flex flex-wrap gap-x-5 gap-y-2">{related.map((item) => <li key={item.slug}><Link href={`/capabilities/${item.slug}`} className="inline-flex min-h-11 items-center text-sm font-semibold text-blue-800 underline decoration-slate-300 underline-offset-4 hover:text-blue-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">{item.name}</Link></li>)}<li><Link href="/capabilities" className="inline-flex min-h-11 items-center text-sm font-semibold text-blue-800 underline decoration-slate-300 underline-offset-4 hover:text-blue-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">All capabilities</Link></li></ul></div></section>

    <section aria-labelledby="capability-cta-title" className="px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20"><div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-12"><div><h2 id="capability-cta-title" className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">Discuss your technology requirements.</h2><p className="mt-3 max-w-3xl text-base leading-7 text-slate-700">Tell us about your current environment, operational challenges and project goals.</p></div><AssessmentLink href={`service=${capability.assessmentService}`} className="inline-flex min-h-12 items-center justify-center bg-slate-950 px-5 text-sm font-semibold text-white hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-blue-700">Request a Technology Assessment</AssessmentLink></div></section>
  </main>;
}
