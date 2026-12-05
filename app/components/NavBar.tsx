'use client'

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { getAssessmentHref, saveCampaignAttribution } from "@/lib/attribution";
import { Menu, X } from "lucide-react";

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    saveCampaignAttribution(window.location.search);
  }, [pathname]);

  function startAssessment() {
    setMenuOpen(false);
    router.push(getAssessmentHref("", window.location.search));
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white">
      <nav aria-label="Main navigation" className="mx-auto flex min-h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="inline-flex min-h-11 items-center gap-3 rounded-sm" aria-label="Nova IT Solutions home">
          <Image src="/images/nova_logo.png" alt="" width={36} height={36} priority />
          <span className="text-xl font-semibold tracking-tight text-slate-950">Nova <span className="font-normal text-slate-600">IT Solutions</span></span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <Link href="/services" className="py-3 text-sm font-medium text-slate-700 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">Services</Link>
          <Link href="/case-studies" className="py-3 text-sm font-medium text-slate-700 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">Case Studies</Link>
          <Link href="/about" className="py-3 text-sm font-medium text-slate-700 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">About</Link>
          <Link href="mailto:info@novateam.team?subject=Strategy%20call%20with%20Nova" onClick={() => { if (typeof window !== "undefined") window.gtag?.("event", "strategy_call_clicked"); }} className="py-3 text-sm font-medium text-slate-700 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">Talk to Nova</Link>
          <button type="button" onClick={startAssessment} className="min-h-11 rounded-sm bg-slate-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-blue-700">Get Started</button>
        </div>

        <button type="button" className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation">
          {menuOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
        </button>
      </nav>

      <div id="mobile-navigation" hidden={!menuOpen} className="border-t border-slate-200 bg-white px-5 py-4 md:hidden">
        <nav aria-label="Mobile navigation" className="mx-auto flex max-w-7xl flex-col items-stretch">
          {[["Services", "/services"], ["Case Studies", "/case-studies"], ["About", "/about"]].map(([label, href]) => <Link key={href} href={href} onClick={() => setMenuOpen(false)} aria-current={pathname === href ? "page" : undefined} className="flex min-h-12 items-center border-b border-slate-100 text-base font-medium text-slate-800 focus-visible:outline-2 focus-visible:outline-blue-700">{label}</Link>)}
          <Link href="mailto:info@novateam.team?subject=Strategy%20call%20with%20Nova" onClick={() => { setMenuOpen(false); if (typeof window !== "undefined") window.gtag?.("event", "strategy_call_clicked"); }} className="flex min-h-12 items-center border-b border-slate-100 text-base font-medium text-slate-800 focus-visible:outline-2 focus-visible:outline-blue-700">Talk to Nova</Link>
          <button type="button" onClick={startAssessment} className="mt-4 min-h-12 rounded-sm bg-slate-950 px-5 text-left text-base font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">Get Started</button>
        </nav>
      </div>
    </header>
  );
}
