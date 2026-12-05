import type { Metadata } from "next";
import AssessmentFlow from "./AssessmentFlow";
import { readCampaignAttribution } from "@/lib/attribution";
import TrackedStrategyLink from "@/app/components/TrackedStrategyLink";

export const metadata: Metadata = {
  title: "Free IT Readiness Assessment",
  description: "Identify technology gaps and operational bottlenecks with a short, personalized IT readiness assessment for your organization.",
  alternates: { canonical: "/assessment" },
  openGraph: {
    title: "Free IT Readiness Assessment | Nova IT Solutions",
    description: "Identify technology gaps and operational bottlenecks with a short, personalized IT readiness assessment.",
    url: "/assessment",
    type: "website",
  },
};

type Search = Record<string, string | string[] | undefined>;
const first = (value: string | string[] | undefined) => Array.isArray(value) ? value[0] : value;

export default async function AssessmentPage({ searchParams }: { searchParams: Promise<Search> }) {
  const query = await searchParams;
  const industryValue = first(query.industry);
  const serviceValue = first(query.service);
  const industry = industryValue && ["government", "healthcare", "legal", "aec", "contractor"].includes(industryValue) ? industryValue : undefined;
  const service = serviceValue && ["automation", "staffing", "modernization", "software", "cloud", "integration"].includes(serviceValue) ? serviceValue : undefined;
  const entryValue = first(query.entry);
  const entryPage = entryValue && /^\/(?!\/)[A-Za-z0-9/_-]{0,150}$/.test(entryValue) ? entryValue : "/assessment";
  const search = new URLSearchParams();
  for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"]) {
    const value = first(query[key]);
    if (value && value.length <= 120 && /^[\p{L}\p{N} ._~-]+$/u.test(value)) search.set(key, value);
  }

  return <main id="main-content" className="min-h-[70vh] bg-white text-slate-900">
    <section className="border-b border-slate-200 bg-slate-50">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-12 sm:px-8 sm:py-16 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl"><p className="mb-3 text-sm font-semibold text-blue-800">Nova IT Solutions · Organization readiness</p><h1 className="text-4xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-5xl">Find a clear next step for your technology.</h1><p className="mt-5 max-w-2xl text-base leading-7 text-slate-700 sm:text-lg">Answer a few questions about your systems, operations, and priorities. You will see relevant recommendations before we ask for contact details.</p></div>
        <TrackedStrategyLink href="mailto:info@novateam.team?subject=Strategy%20call%20about%20technology%20modernization" className="inline-flex min-h-11 shrink-0 items-center text-sm font-semibold text-slate-800 underline decoration-slate-400 underline-offset-4 hover:text-blue-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">Prefer a conversation? Email Nova</TrackedStrategyLink>
      </div>
    </section>
    <AssessmentFlow context={{ industry, service, entryPage, campaign: readCampaignAttribution(search.toString()) }} />
  </main>;
}
