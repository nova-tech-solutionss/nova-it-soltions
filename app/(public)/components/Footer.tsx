"use client";

import Image from "next/image";
import {
  Mail,
  Phone,
  MapPin,
  Clock3,
} from "lucide-react";
import Link from "next/link";
import AssessmentLink from "@/app/components/AssessmentLink";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-slate-200 bg-[#f7f8fb] text-slate-700">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.08),transparent_55%)] pointer-events-none" />

      {/* Responsive Skyline Images */}
      {/* Desktop Skyline */}
      <div className="absolute bottom-0 left-1/2 w-full -translate-x-1/2 pointer-events-none select-none hidden lg:block">
        <Image
          src="/images/footer_desktop.png"
          alt=""
          width={1600}
          height={260}
          className="w-full h-auto object-contain"
          priority={false}
        />
      </div>

      {/* Mobile Skyline */}
      <div className="absolute bottom-0 left-1/2 w-full -translate-x-1/2 pointer-events-none select-none lg:hidden">
        <Image
          src="/images/footer_mobile.png"
          alt=""
          width={400}
          height={150}
          className="w-full h-auto object-contain"
          priority={false}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-5 md:grid-cols-2">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3">
              <Image
                src="/images/nova_logo.png"
                alt="Nova IT Solutions Logo"
                width={48}
                height={48}
                className="h-12 w-12 object-contain"
              />

              <div>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                  NOVA
                </h2>
                <p className="text-xs tracking-[0.25em] text-slate-500 uppercase">
                  IT Solutions
                </p>
              </div>
            </div>

            <p className="mt-6 text-sm leading-7 text-slate-600">Technology consulting, software, automation, and technical staffing for government and enterprise operations.</p>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900">
              Company
            </h3>

            <ul className="mt-5 space-y-3 text-sm">
              <li><Link href="/about" className="transition hover:text-blue-600">About us</Link></li>
              <li><Link href="/services" className="transition hover:text-blue-600">Services</Link></li>
              <li><Link href="/case-studies" className="transition hover:text-blue-600">Case Studies</Link></li>
              <li><Link href="/insights" className="transition hover:text-blue-600">Insights &amp; Resources</Link></li>
              <li><AssessmentLink className="transition hover:text-blue-600">Free IT readiness assessment</AssessmentLink></li>
              <li><a href="mailto:info@novateam.team" className="transition hover:text-blue-600">Email Nova</a></li>
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900">
              Solutions
            </h3>

            <ul className="mt-5 space-y-3 text-sm">
              <li><AssessmentLink href="service=modernization" className="transition hover:text-blue-600">IT modernization</AssessmentLink></li>
              <li><AssessmentLink href="service=automation" className="transition hover:text-blue-600">Workflow automation</AssessmentLink></li>
              <li><AssessmentLink href="service=software" className="transition hover:text-blue-600">Custom software</AssessmentLink></li>
              <li><AssessmentLink href="service=staffing" className="transition hover:text-blue-600">Technical staffing</AssessmentLink></li>
            </ul>
          </div>

          {/* Direct contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900">
              Talk to Nova
            </h3>

            <div className="mt-5 space-y-4 text-sm">
              <p className="leading-6 text-slate-600">Prefer a conversation? Contact the team directly.</p>
              <AssessmentLink href="industry=government" className="inline-flex min-h-11 items-center font-semibold text-blue-800 underline underline-offset-4">Government readiness assessment</AssessmentLink>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900">
              Contact
            </h3>

            <div className="mt-5 space-y-5 text-sm">
              <div className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 text-blue-600" />
                <a href="tel:+19193515040" className="hover:text-blue-700">(919) 351-5040</a>
              </div>

              <div className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 text-blue-600" />
                <a href="mailto:info@novateam.team" className="break-all hover:text-blue-700">info@novateam.team</a>
              </div>

              <div className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 text-blue-600" />
                <a href="mailto:proposals@novateam.team" className="break-all hover:text-blue-700">proposals@novateam.team</a>
              </div>

              <div className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 text-blue-600" />
                <span>
                  301 S McDowell St, Suite 125
                  <br />
                  Charlotte NC 28204
                </span>
              </div>

              <div className="flex gap-3">
                <Clock3 className="mt-0.5 h-4 w-4 text-blue-600" />
                <span>Mon - Fri: 9AM - 5PM EST</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 flex flex-col items-center justify-between gap-5 border-t border-slate-200 pt-6 text-sm text-slate-500 md:flex-row">
          <p>© 2026 Nova IT Solutions. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy" className="hover:text-blue-600">Assessment privacy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
