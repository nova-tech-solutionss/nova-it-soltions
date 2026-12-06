'use client'
import HeroSection from "./components/Hero";
import ServiceSection from "./components/Services";
import WhySection from "./components/WhyUs";
import FeatureSection from "./components/FeatureSection";
import { CTASection } from "./components/CTASection";
import { useRouter } from "next/navigation";
import UnravelingFlow from './components/UravelingFlow'
import ProblemFraming from "./components/ProblemFacing";
import HowWeHelpSection from "./components/HowWeHelpSection";
import TechnologyEcosystem from "./components/TechnologyEcosystem";
import NovaApproach from "./components/NovaApproach";
import ClientFirstMethodology from "./components/ClientFirstMethodology";
import CaseStudiesFeature from "./components/CaseStudiesFeature";
import { getAssessmentHref } from "@/lib/attribution";
import TechnicalCapabilities from "./components/TechnicalCapabilities";


export default function Home() {

  const router = useRouter();

  return (
    <main id="main-content" className="min-h-screen">
        <HeroSection />
        <UnravelingFlow />
        <ProblemFraming />
        <NovaApproach />
        <HowWeHelpSection />
        <TechnologyEcosystem />
        <ClientFirstMethodology />
        <ServiceSection />
        <TechnicalCapabilities />
        <CaseStudiesFeature />
        <section aria-labelledby="assessment-promo-title" className="border-y border-slate-200 bg-slate-50 px-5 py-14 sm:px-8 sm:py-16">
          <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[minmax(0,1fr)_20rem] md:items-center md:gap-16">
            <div>
              <p className="mb-3 text-sm font-semibold text-blue-800">Free IT readiness assessment</p>
              <h2 id="assessment-promo-title" className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-4xl">Is your organization ready for its next stage of modernization?</h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-700">Identify technology gaps, operational bottlenecks, and opportunities for secure automation with a personalized assessment.</p>
              <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-700"><li>About 60 seconds</li><li>Personalized recommendations</li><li>No obligation</li></ul>
            </div>
            <div className="md:border-l md:border-slate-200 md:pl-8">
              <div className="mb-5 border-y border-slate-300 bg-white px-4 py-4" aria-label="Illustrative assessment summary preview">
                <div className="flex items-baseline justify-between gap-3 border-b border-slate-200 pb-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">Illustrative summary</p>
                  <span className="text-xs text-slate-500">Example only</span>
                </div>
                <dl className="mt-3 space-y-3 text-sm">
                  <div className="grid grid-cols-[5.5rem_1fr] gap-3"><dt className="text-slate-500">Focus</dt><dd className="font-medium text-slate-900">Workflow automation</dd></div>
                  <div className="grid grid-cols-[5.5rem_1fr] gap-3"><dt className="text-slate-500">Context</dt><dd className="leading-5 text-slate-700">Repeated manual handoffs</dd></div>
                  <div className="grid grid-cols-[5.5rem_1fr] gap-3"><dt className="text-slate-500">Next step</dt><dd className="leading-5 text-slate-700">Map one workflow</dd></div>
                </dl>
              </div>
              <button type="button" onClick={() => router.push(getAssessmentHref('', window.location.search))} className="inline-flex min-h-12 w-full items-center justify-center rounded-sm bg-slate-950 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-blue-700">Start My Free Assessment</button>
              <p className="mt-3 text-sm leading-6 text-slate-600">Get a practical starting point based on the challenges your team is facing.</p>
            </div>
          </div>
        </section>
        <FeatureSection />
        <WhySection />
        {/* CTA */}
        <section className="py-32 px-2 lg:px-10">
          <div className="max-w-[1200px] mx-auto">
            <CTASection
              title="Make your next technology decision with clarity"
              description="Start with a short readiness assessment, or contact Nova directly to discuss secure software, technical staffing, compliance, and regulated operations."
              primaryButton={{
                text: 'Start Free Assessment',
                onClick: () => router.push(getAssessmentHref('', window.location.search)),
              }}
              secondaryButton={{ text: 'Request a Strategy Call', onClick: () => { window.gtag?.('event', 'strategy_call_clicked'); window.location.href = 'mailto:info@novateam.team?subject=Strategy%20call%20with%20Nova'; } }}
              
            />
          </div>
        </section>
    </main>
  );
}
