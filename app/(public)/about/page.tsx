'use client';

import { motion } from 'motion/react';
import { ArrowDownRight, ArrowUpRight, Blocks, Compass, ShieldCheck, Sparkles } from 'lucide-react';
import { getAssessmentHref } from '@/lib/attribution';

const principles = [
  {
    number: '01',
    icon: Compass,
    title: 'Start with the real problem',
    description: 'Understand the people, process, and constraints around the request before choosing a tool or drawing a solution.',
  },
  {
    number: '02',
    icon: Blocks,
    title: 'Make the pieces work together',
    description: 'Connect software, data, and day-to-day operations so a new system fits the environment it is meant to improve.',
  },
  {
    number: '03',
    icon: ShieldCheck,
    title: 'Build for the long run',
    description: 'Keep security, maintainability, and a clear handoff in view from the first decision through delivery.',
  },
];

const founderAvatar = 'https://avatars.githubusercontent.com/u/206899588?v=4';

export default function AboutPage() {
  return (
    <main id="main-content" className="overflow-hidden bg-white text-slate-950">
      <section className="relative border-b border-slate-200 bg-slate-50 px-5 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-20 lg:px-12 lg:pb-28 lg:pt-24">
        <div aria-hidden="true" className="pointer-events-none absolute -right-36 -top-40 h-[34rem] w-[34rem] rounded-full border border-blue-200/70" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-20 h-[24rem] w-[24rem] rounded-full border border-blue-200/70" />
        <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(18rem,0.8fr)] lg:items-end lg:gap-20">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
            <p className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-800"><span className="h-px w-8 bg-blue-700" />About Nova</p>
            <h1 className="max-w-4xl text-4xl font-semibold leading-[1.05] tracking-[-0.045em] text-slate-950 sm:text-6xl lg:text-7xl">
              Technology should make the work <span className="text-blue-800">move forward.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700 sm:text-xl">
              Nova IT Solutions helps organizations turn complicated technology needs into practical software, connected systems, and better ways to work.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.12 }} className="relative max-w-lg border-l-2 border-blue-700 pl-6 lg:mb-2 lg:pl-8">
            <Sparkles aria-hidden="true" className="mb-5 text-blue-700" size={22} />
            <p className="text-2xl font-medium leading-snug tracking-tight text-slate-900 sm:text-3xl">Good technology feels clear to the people who rely on it.</p>
            <p className="mt-4 text-sm leading-6 text-slate-600">That idea shapes how we listen, plan, build, and support each engagement.</p>
          </motion.div>
        </div>
        <a href="#how-we-work" className="relative mx-auto mt-14 flex min-h-11 max-w-7xl items-center gap-2 text-sm font-semibold text-slate-700 hover:text-blue-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">
          See how we work <ArrowDownRight aria-hidden="true" size={17} />
        </a>
      </section>

      <section aria-labelledby="about-purpose-title" className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div>
            <p className="mb-3 text-sm font-semibold text-blue-800">Why Nova exists</p>
            <h2 id="about-purpose-title" className="max-w-md text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">Make the next technology decision a useful one.</h2>
          </div>
          <div className="grid gap-5 text-base leading-7 text-slate-700 sm:grid-cols-2 sm:gap-8">
            <p>Organizations rarely need technology for its own sake. They need a process to run more smoothly, information to move reliably, or a system that can keep up with the people using it.</p>
            <p>Nova brings software engineering, automation, integration, and technical support into the same conversation. We focus on the outcome first, then shape a sensible path from the current environment to what comes next.</p>
          </div>
        </div>
        <div className="mx-auto mt-14 grid max-w-7xl border-y border-slate-200 sm:grid-cols-3">
          {[
            ['Listen closely', 'Learn how the work happens today.'],
            ['Choose with care', 'Match the approach to the need and constraints.'],
            ['Leave it stronger', 'Deliver systems teams can understand and own.'],
          ].map(([title, description], index) => (
            <div key={title} className={`py-6 sm:px-6 sm:py-7 ${index > 0 ? 'border-t border-slate-200 sm:border-l sm:border-t-0' : ''}`}>
              <p className="text-sm font-semibold text-blue-800">0{index + 1}</p>
              <h3 className="mt-3 text-lg font-semibold tracking-tight">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="how-we-work" aria-labelledby="approach-title" className="scroll-mt-20 border-y border-slate-200 bg-slate-50 px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(16rem,0.55fr)] md:items-end md:gap-12">
            <div><p className="mb-3 text-sm font-semibold text-blue-800">How we work</p><h2 id="approach-title" className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">A thoughtful process. A solution with a purpose.</h2></div>
            <p className="text-sm leading-6 text-slate-600">Every engagement is different. These principles keep the work grounded, collaborative, and accountable.</p>
          </div>
          <div className="grid gap-px overflow-hidden border border-slate-200 bg-slate-200 md:grid-cols-3">
            {principles.map(({ number, icon: Icon, title, description }) => (
              <motion.article key={number} whileHover={{ y: -3 }} transition={{ duration: 0.2 }} className="bg-white p-6 sm:p-8">
                <div className="flex items-center justify-between"><span className="text-xs font-semibold tracking-[0.18em] text-blue-800">{number}</span><Icon aria-hidden="true" className="text-blue-800" size={22} /></div>
                <h3 className="mt-9 text-xl font-semibold tracking-tight">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="founder-title" className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-7xl overflow-hidden border border-slate-200 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="relative flex min-h-[26rem] flex-col justify-between overflow-hidden bg-[#0b1831] p-7 text-white sm:p-10 lg:p-12">
            <div aria-hidden="true" className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-blue-300/20" />
            <div aria-hidden="true" className="absolute -right-7 -top-7 h-48 w-48 rounded-full border border-blue-300/20" />
            <p className="relative text-sm font-semibold text-blue-200">A note from the founder</p>
            <div className="relative mt-12 flex items-center gap-4">
              <span role="img" aria-label="Eduardo Fajardo’s GitHub profile photo" className="h-16 w-16 shrink-0 rounded-full border border-white/25 bg-slate-700 bg-cover bg-center" style={{ backgroundImage: `url("${founderAvatar}")` }} />
              <div><h2 id="founder-title" className="text-xl font-semibold">Eduardo Fajardo</h2><p className="mt-1 text-sm text-blue-200">Founder, Nova IT Solutions</p></div>
            </div>
            <a href="https://github.com/efmarcial-dev" target="_blank" rel="noreferrer" className="relative mt-8 inline-flex min-h-11 w-fit items-center gap-2 text-sm font-semibold text-white underline decoration-blue-300/60 underline-offset-4 hover:text-blue-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              View Eduardo on GitHub <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </div>
          <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
            <p className="text-sm font-semibold text-blue-800">The idea behind the company</p>
            <p className="mt-5 text-2xl font-medium leading-snug tracking-tight text-slate-950 sm:text-3xl">Start with what people need to get done. Let the technology earn its place.</p>
            <div className="mt-7 space-y-4 text-sm leading-7 text-slate-700 sm:text-base">
              <p>I started Nova to bring a builder’s mindset to the technology challenges organizations face every day. My work is shaped by making digital products and systems that solve concrete problems and are useful beyond launch day.</p>
              <p>That is why Nova looks at the whole picture: the software, the existing tools, the people doing the work, and the support needed to keep moving. The right answer should fit the organization, not force the organization to fit the answer.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50 px-5 py-14 sm:px-8 sm:py-16 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div><p className="mb-2 text-sm font-semibold text-blue-800">Where should we begin?</p><h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Tell us what you need your technology to do.</h2><p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">Share the challenge, the systems involved, or the outcome you have in mind. We’ll help you find a clear next step.</p></div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <a href={getAssessmentHref('', '')} className="inline-flex min-h-12 items-center justify-center bg-slate-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-blue-700">Start the assessment <ArrowUpRight aria-hidden="true" className="ml-2" size={16} /></a>
            <a href="mailto:info@novateam.team?subject=Talk%20with%20Nova" className="inline-flex min-h-12 items-center justify-center border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 transition-colors hover:border-blue-700 hover:text-blue-800 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-blue-700">Contact Nova</a>
          </div>
        </div>
      </section>
    </main>
  );
}
