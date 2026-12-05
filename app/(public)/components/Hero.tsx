'use client'
import Image from 'next/image';
import { Button } from './Button';
import { useRouter } from 'next/navigation';
import { getAssessmentHref } from '@/lib/attribution';


export default function HeroSection() {


    const router = useRouter();

    const trustLogos = ['Government', 'Healthcare', 'Legal and finance', 'Operations'];

    return (
      <section className="relative min-h-[calc(100svh-4rem)] flex flex-col">
        

        {/* Existing Nova hero image is intentionally retained. */}
        <div className="absolute inset-0">
          <Image
            src="/images/second_hero_background.png"
            alt=""
            fill
            className="object-cover"
            priority={true}
          />
        </div>

        <div className="flex-1 flex flex-col items-center justify-center text-center px-6 lg:px-20 relative z-10">
          <div className="mb-6">
            <span className="inline-block px-4 py-2 bg-[#4E7BFF]/10 border border-[#4E7BFF]/20 rounded-full text-[#4E7BFF] text-sm mb-8">
              Modern IT consulting for regulated organizations
            </span>
          </div>

          {/* Split text animation on h1 */}
          <h1 className="mx-auto mb-8 max-w-5xl text-4xl leading-tight md:text-6xl lg:text-7xl">Secure IT, software, and staffing for mission-critical operations</h1>

          <p className="mx-auto mb-10 max-w-3xl text-xl text-gray-700 md:text-2xl">
            We design, build, and support <strong>technology systems for regulated organizations</strong>, including government teams and public-sector partners.
          </p>

          <p className="mx-auto mb-10 max-w-3xl text-lg text-gray-600 md:text-xl">
            From custom software and managed IT services to technical staffing and compliance support, we help teams modernize without losing control.
          </p>

          <div className="mb-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              variant="primary"
              size="lg"
              onClick={() => router.push(getAssessmentHref('', window.location.search))}
              className="group"
            >
              Start Free Assessment
            </Button>
            <a href="mailto:info@novateam.team?subject=Strategy%20call%20with%20Nova" onClick={() => window.gtag?.('event', 'strategy_call_clicked')} className="inline-flex min-h-12 items-center justify-center border border-slate-500 bg-white/70 px-5 text-base font-semibold text-slate-900 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-blue-800">Request a Strategy Call</a>
          </div>

          {/* Trust Logos */}
          <div className="relative">
            <p className="mb-4 text-sm text-slate-700">Supporting organizations across</p>
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
              {trustLogos.map((logo) => (
                <span key={logo} className="text-base text-slate-700">
                  {logo}
                </span>
              ))}
            </div>
          </div>
        </div>

      </section>
    )
}
