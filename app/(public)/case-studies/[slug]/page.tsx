import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AssessmentLink from "@/app/components/AssessmentLink";
import { caseStudies, caseStudyBySlug } from "@/lib/case-studies";
import { CaseStudyLink, Diagram, Disclosure, TechnologyMarks } from "../components/CaseStudyParts";

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudyBySlug(slug);
  if (!study) return { title: "Case study not found" };
  return {
    title: { absolute: study.metadata.title },
    description: study.metadata.description,
    alternates: { canonical: `/case-studies/${study.slug}` },
    openGraph: { title: study.metadata.title, description: study.metadata.description, url: `/case-studies/${study.slug}`, type: "article" },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = caseStudyBySlug(slug);
  if (!study) notFound();
  const related = caseStudies.filter(({ slug: otherSlug }) => otherSlug !== study.slug).slice(0, 2);

  return <main id="main-content" className="min-h-screen bg-white text-slate-900">
    <header className="border-b border-slate-200 bg-slate-50 px-5 py-10 sm:px-8 sm:py-14 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-600"><Link href="/" className="underline decoration-slate-300 underline-offset-4 hover:text-blue-800">Home</Link><span aria-hidden="true" className="px-2">/</span><Link href="/case-studies" className="underline decoration-slate-300 underline-offset-4 hover:text-blue-800">Technology in Practice</Link><span aria-hidden="true" className="px-2">/</span><span aria-current="page">{study.organization}</span></nav>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-end lg:gap-14">
          <div><p className="mb-3 font-mono text-xs font-semibold tracking-wide text-blue-800">{study.id} / {study.category.toUpperCase()}</p><h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-slate-950 text-pretty sm:text-5xl">{study.title}</h1><p className="mt-5 max-w-3xl text-lg leading-8 text-slate-700">{study.summary}</p><p className="mt-5 text-sm text-slate-600">{study.organization} <span aria-hidden="true">/</span> {study.industry} <span aria-hidden="true">/</span> Published by {study.publisher}</p></div>
          <div className="border-l-2 border-blue-700 py-1 pl-5"><p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-600">Publisher-reported outcome</p><p className="text-4xl font-semibold tracking-tight text-slate-950">{study.metrics[0].value}</p><p className="mt-2 text-sm font-medium leading-5 text-slate-800">{study.metrics[0].label}</p><p className="mt-2 text-xs leading-5 text-slate-600">{study.metrics[0].qualifier}</p></div>
        </div>
        <div className="mt-8"><Disclosure /></div>
      </div>
    </header>

    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
      <section aria-labelledby="reported-outcomes-heading" className="border-b border-slate-300 py-8 sm:py-10">
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between"><h2 id="reported-outcomes-heading" className="text-xl font-semibold text-slate-950">Reported outcomes</h2><p className="text-xs text-slate-500">Attribution: {study.publisher} customer story</p></div>
        <ul className="grid gap-x-8 divide-y divide-slate-200 border-y border-slate-200 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-3">
          {study.metrics.map((metric) => <li key={`${metric.value}-${metric.label}`} className="min-w-0 py-5 sm:border-b sm:border-slate-200">
            <p className="text-2xl font-semibold tracking-tight text-slate-950">{metric.value}</p><p className="mt-1 text-sm font-medium leading-5 text-slate-800">{metric.label}</p><p className="mt-2 text-xs leading-5 text-slate-600">{metric.qualifier}</p>
          </li>)}
        </ul>
        <p className="mt-5 text-sm leading-6 text-slate-600">These figures are reported by the original publisher and have not been independently audited by Nova.</p>
      </section>

      <div className="grid gap-12 py-10 md:grid-cols-[minmax(0,1fr)_17rem] md:gap-16 md:py-14">
        <div className="min-w-0 space-y-10">
          <section aria-labelledby="challenge-heading"><p className="mb-2 font-mono text-xs text-slate-500">01 / CONTEXT</p><h2 id="challenge-heading" className="text-2xl font-semibold tracking-tight text-slate-950">The challenge</h2><p className="mt-4 max-w-3xl text-base leading-7 text-slate-700">{study.challenge}</p></section>
          <section aria-labelledby="solution-heading"><p className="mb-2 font-mono text-xs text-slate-500">02 / APPROACH</p><h2 id="solution-heading" className="text-2xl font-semibold tracking-tight text-slate-950">The documented solution</h2><p className="mt-4 max-w-3xl text-base leading-7 text-slate-700">{study.solution}</p></section>
          <Diagram study={study} />
          <section aria-labelledby="technology-heading"><p className="mb-2 font-mono text-xs text-slate-500">03 / DOCUMENTED STACK</p><h2 id="technology-heading" className="text-2xl font-semibold tracking-tight text-slate-950">Technologies named by the publisher</h2><p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">Marks appear only where the existing Nova technology registry has a documented logo reference. Names remain visible for every technology listed.</p><div className="mt-5"><TechnologyMarks technologies={study.technologies} /></div></section>
          <section aria-labelledby="nova-perspective-heading" className="border-t border-slate-300 pt-8"><p className="mb-2 font-mono text-xs text-blue-800">NOVA ENGINEERING PERSPECTIVE</p><h2 id="nova-perspective-heading" className="text-2xl font-semibold tracking-tight text-slate-950">Questions to carry into your own work</h2><p className="mt-4 max-w-3xl text-base leading-7 text-slate-700">{study.perspective}</p><h3 className="mt-6 text-sm font-semibold text-slate-950">Discovery questions</h3><ul className="mt-3 divide-y divide-slate-200 border-y border-slate-200">{study.discoveryQuestions.map((question, index) => <li key={question} className="flex gap-4 py-3 text-sm leading-6 text-slate-700"><span className="font-mono text-xs text-slate-500">{String(index + 1).padStart(2, "0")}</span>{question}</li>)}</ul></section>
          <section aria-labelledby="source-heading" className="border-t border-slate-300 pt-6"><h2 id="source-heading" className="text-sm font-semibold text-slate-950">Original publisher source</h2><p className="mt-2 text-sm leading-6 text-slate-600">Publisher: {study.publisher}.{study.publishedDate ? ` Published ${study.publishedDate}.` : ""} Research checked {study.researchDate}. The source is a vendor-published customer account; outcomes above are attributed to that publisher.</p><a href={study.sourceUrl} target="_blank" rel="noreferrer" className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-blue-800 underline decoration-slate-300 underline-offset-4 hover:text-blue-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">Read the original {study.publisher} account <span aria-hidden="true">↗</span></a></section>
        </div>
        <aside aria-label="Related case studies" className="min-w-0 md:border-l md:border-slate-200 md:pl-7">
          <h2 className="text-sm font-semibold text-slate-950">More industry examples</h2><ul className="mt-3 divide-y divide-slate-200 border-y border-slate-200">{related.map((item) => <li key={item.slug} className="py-3"><CaseStudyLink study={item} /></li>)}</ul><Link href="/case-studies" className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-blue-800 underline decoration-slate-300 underline-offset-4 hover:text-blue-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">View the full library</Link>
        </aside>
      </div>
    </div>

    <section aria-labelledby="case-study-assessment-title" className="border-y border-slate-200 bg-slate-50 px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
      <div className="mx-auto grid max-w-7xl gap-7 md:grid-cols-[minmax(0,1fr)_19rem] md:items-center md:gap-12">
        <div><p className="mb-2 font-mono text-xs text-blue-800">A STARTING POINT FOR YOUR TEAM</p><h2 id="case-study-assessment-title" className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">Facing a similar technology challenge?</h2><p className="mt-3 max-w-3xl text-base leading-7 text-slate-700">Every organization has different requirements. Nova starts by understanding your existing systems, operational challenges and business objectives before recommending an approach.</p></div>
        <div><AssessmentLink href={`service=${study.assessmentService}`} className="inline-flex min-h-12 w-full items-center justify-center rounded-sm bg-slate-950 px-5 py-3 text-center text-sm font-semibold leading-5 text-white hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-blue-700">Start your free IT readiness assessment</AssessmentLink><p className="mt-3 text-xs leading-5 text-slate-600">Your assessment opens with a related service area; you can change your answers.</p></div>
      </div>
    </section>
  </main>;
}
