'use client'
import {motion} from 'motion/react';
import { useRouter } from 'next/navigation';
import { getAssessmentHref } from '@/lib/attribution';
import { Target, Shield, Heart, Lightbulb, Eye} from "lucide-react";
import { CTASection } from '../components/CTASection';
import { ParticleField } from '../components/ParticleField';

export default function AboutPage(){

    const router = useRouter();

    const values = [
            {
            icon: <Target size={28} />,
            title: 'Results-Driven',
            description: 'We define success with each organization around the operational outcome the work should support.',
            },
            {
            icon: <Lightbulb size={28} />,
            title: 'Innovation First',
            description: 'We select tools and approaches to fit the requirements, systems, and constraints of each project.',
            },
            {
            icon: <Shield size={28} />,
            title: 'Security & Trust',
            description: 'Security requirements and clear communication inform how we plan and deliver technology work.',
            },
            {
            icon: <Heart size={28} />,
            title: 'Client Partnership',
            description: 'We build long-term relationships, not transactions. Your success is our mission.',
            },
        ];

  return (
    <>
        <main id="main-content" className="min-h-screen">
      {/* Hero */}
      <section className="relative pt-20 flex items-center justify-center overflow-hidden">
        
        <ParticleField />
        <div className="flex-1 flex flex-col items-center mx-auto justify-center text-center px-6 lg:px-20 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <span className="inline-block px-4 py-2 bg-[#4E7BFF]/10 border border-[#4E7BFF]/20 rounded-full text-[#4E7BFF] text-sm">
              About Us
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl mb-8 max-w-5xl mx-auto leading-tight"
          >
            Transforming Businesses Through Technology
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-700 max-w-3xl mx-auto mb-12"
          >
            We&apos;re a team of engineers, designers, and strategists passionate about building technology solutions that drive real business value.
          </motion.p>

        </div>
      </section>

      {/* Mission & Vision */}
      <section className="relative py-16 px-5 sm:py-20 sm:px-8 lg:py-32 lg:px-20 bg-white">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              initial={false}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative p-10 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-gray-200 shadow-md"
            >
              <div className="inline-flex p-4 rounded-xl bg-[#4E7BFF]/10 text-[#4E7BFF] mb-6">
                <Target size={32} />
              </div>
              <h2 className="mb-6 text-xl font-semibold">Our Mission</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                To empower businesses with cutting-edge technology solutions that drive growth, efficiency, and innovation. We believe every organization deserves access to enterprise-grade software and AI capabilities, regardless of size.
              </p>
            </motion.div>

            <motion.div
              initial={false}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative p-10 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-gray-200 shadow-lg"
            >
              <div className="inline-flex p-4 rounded-xl bg-[#4E7BFF]/10 text-[#4E7BFF] mb-6">
                <Eye size={32} />
              </div>
              <h2 className="mb-6 text-xl font-semibold">Our Vision</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                To be the most trusted technology partner for businesses across America, recognized for excellence in AI innovation, software craftsmanship, and client success. We envision a future where technology seamlessly amplifies human potential.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Approach / Values */}
      <section className="relative py-16 px-5 sm:py-20 sm:px-8 lg:py-32 lg:px-20 bg-white">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-2 bg-[#4E7BFF]/10 border border-[#4E7BFF]/20 rounded-full text-[#4E7BFF] text-sm mb-8">
              <h3>Our Values</h3>
            </span>
            
            <p className="text-xl text-gray-500 max-w-3xl mx-auto">
              These principles guide every decision we make and every solution we build.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="relative p-8 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-[#4E7BFF]/10 hover:border-[#4E7BFF]/30 transition-all"
              >
                <motion.div
                  className="inline-flex p-3 rounded-lg bg-[#4E7BFF]/10 text-[#4E7BFF] mb-6"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  {value.icon}
                </motion.div>
                <h3 className="mb-3 font-semibold">{value.title}</h3>
                <p className="text-gray-500 text-sm">{value.description}</p>

              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Spotlight */}
      <section className="relative py-16 px-5 sm:py-20 sm:px-8 lg:py-32 lg:px-20">
        <div className="max-w-[1200px] mx-auto">
          <motion.div
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden"
          >
            <div className="absolute inset-0 bg-blue-800" />
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSg3OCwgMTIzLCAyNTUsIDAuMSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30" />
            
            <div className="relative p-12 lg:p-16">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-[#4E7BFF] to-[#6B8FFF] flex items-center justify-center text-4xl mb-6">
                    EF
                  </div>
                  <h2 className="mb-2 text-white font-semibold text-lg">Eduardo Fajardo</h2>
                  <p className="text-[#4E7BFF] mb-6">Founder & CEO</p>
                </div>

                <div className="space-y-6">
                  <p className="text-lg text-[#DCE1EB] leading-relaxed">
                    &quot;Technology should empower, not complicate. That&apos;s why we focus on building solutions that are powerful yet intuitive, cutting-edge yet reliable.&quot;
                  </p>
                  <p className="text-gray-300 leading-relaxed">
                    Nova&apos;s work starts by listening to understand an organization&apos;s business, constraints, users, and workflows. Eduardo founded Nova IT Solutions to connect technology decisions with operational needs, aligning software, IT operations, staffing, and compliance considerations around how teams work.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-5 sm:py-20 sm:px-8 lg:py-32 lg:px-20">
        <div className="max-w-[1200px] mx-auto">
          <CTASection
            title="Discuss the needs behind your next project"
            description="Tell us about your systems, workflows, or delivery constraints. Start with the assessment or request a strategy call."
            primaryButton={{
              text: 'Start Free Assessment',
              onClick: () => router.push(getAssessmentHref('', window.location.search)),
            }}
            secondaryButton={{
              text: 'Request a Strategy Call',
              onClick: () => { window.gtag?.('event', 'strategy_call_clicked'); window.location.href = 'mailto:info@novateam.team?subject=Strategy%20call%20with%20Nova'; },
            }}
          />
        </div>
      </section>
    </main>
    </>
  )

}
