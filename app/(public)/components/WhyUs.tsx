'use client'
import {motion} from 'motion/react';
import { Zap, Shield, Target, Users } from 'lucide-react';
import { FeatureCard } from './FeatureCard';

export default function WhySection() {
    

    return (
      <section className="relative px-6 py-20 md:py-24 lg:px-20">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            {/** About Us pill */}
            <div className="inline-block px-4 py-1 border border-black rounded-full text-small text-black">
              <h4>Why Choose Nova IT Solutions</h4>
            </div>
            {/* Section Heading */}
            <h2 className="mx-auto max-w-4xl text-3xl font-normal leading-tight text-gray-900 md:text-4xl lg:text-5xl">
              We bring technology, operations, and staffing together around your mission.
            </h2>
            
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard
              icon={<Zap size={28} />}
              title="Responsive Delivery"
              description="We move quickly while respecting procurement, security, and operational realities."
            />
            <FeatureCard
              icon={<Shield size={28} />}
              title="Compliance-Minded"
              description="We consider security, access controls, documentation, and applicable operating requirements during implementation."
            />
            <FeatureCard
              icon={<Target size={28} />}
              title="Mission-Focused"
              description="Focused on measurable outcomes that improve service delivery and operational control."
            />
            <FeatureCard
              icon={<Users size={28} />}
              title="Technical Talent"
              description="Software, IT, and staffing expertise to support both projects and ongoing operations."
            />
          </div>
        </div>
      </section>
    )
}
