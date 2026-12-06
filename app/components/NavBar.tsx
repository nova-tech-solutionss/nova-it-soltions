'use client'

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { getAssessmentHref, saveCampaignAttribution } from "@/lib/attribution";
import { Menu, X } from "lucide-react";
import { getCalApi } from "@calcom/embed-react";

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const capabilityDisclosureRef = useRef<HTMLDetailsElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    saveCampaignAttribution(window.location.search);
    if (capabilityDisclosureRef.current) capabilityDisclosureRef.current.open = false;
  }, [pathname]);

  function startAssessment() {
    setMenuOpen(false);
    router.push(getAssessmentHref("", window.location.search));
  }

  async function OpenCalFrame() {
    setMenuOpen(false);
    const cal = await getCalApi({ "namespace": "30min" });
    cal("ui", { "hideEventTypeDetails": false, "layout": "month_view" });
    cal("modal", { "calLink": "eduardofajardo/30min" });
  }

  useEffect(() => {
    (async () => {
      const cal = await getCalApi({ "namespace": "30min" });
      cal("ui", { "hideEventTypeDetails": false, "layout": "month_view" });
    })();
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white">
      <nav aria-label="Main navigation" className="mx-auto flex min-h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="inline-flex min-h-11 items-center gap-3 rounded-sm" aria-label="Nova IT Solutions home">
          <Image src="/images/nova_logo.png" alt="" width={36} height={36} priority />
          <span className="text-xl font-semibold tracking-tight text-slate-950">Nova <span className="font-normal text-slate-600">IT Solutions</span></span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <Link href="/services" className="py-3 text-sm font-medium text-slate-700 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">Services</Link>
          <details ref={capabilityDisclosureRef} className="group relative py-3" onKeyDown={(event) => { if (event.key === "Escape") { event.currentTarget.open = false; event.currentTarget.querySelector("summary")?.focus(); } }}>
            <summary className="cursor-pointer list-none text-sm font-medium text-slate-700 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 [&::-webkit-details-marker]:hidden">Capabilities <span aria-hidden="true" className="ml-1 text-xs">⌄</span></summary>
            <div className="absolute left-0 top-full z-50 mt-1 w-72 border border-slate-200 bg-white py-2 shadow-lg" role="group" aria-label="Technical capabilities">
              <Link href="/capabilities" className="flex min-h-11 items-center px-4 text-sm font-semibold text-blue-800 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-blue-700">Explore all capabilities</Link>
              {[["Software Engineering", "software-engineering"], ["Cloud & Infrastructure", "cloud-infrastructure"], ["AI & Intelligent Automation", "ai-automation"], ["Cybersecurity & Compliance", "cybersecurity-compliance"], ["Data & Analytics", "data-analytics"], ["IT Staffing & Consulting", "it-staffing-consulting"], ["Digital Modernization", "digital-modernization"], ["Managed IT Services", "managed-it-services"]].map(([label, slug]) => <Link key={slug} href={`/capabilities/${slug}`} className="flex min-h-10 items-center px-4 text-sm text-slate-700 hover:bg-slate-50 hover:text-blue-800 focus-visible:outline-2 focus-visible:outline-blue-700">{label}</Link>)}
            </div>
          </details>
          <Link href="/case-studies" className="py-3 text-sm font-medium text-slate-700 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">Case Studies</Link>
          <Link href="/insights" className="py-3 text-sm font-medium text-slate-700 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">Insights</Link>
          <Link href="/about" className="py-3 text-sm font-medium text-slate-700 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">About</Link>
          <button data-cal-namespace="30min"
                  data-cal-link="eduardo-mw8tjf/30min" 
                  data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'
                  onClick={OpenCalFrame} className="py-3 text-sm font-medium text-slate-700 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">Talk to Nova</button>
          <button type="button" onClick={startAssessment} className="min-h-11 rounded-sm bg-slate-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-blue-700">Get Started</button>
        </div>

        <button type="button" className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation">
          {menuOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
        </button>
      </nav>

      <div id="mobile-navigation" hidden={!menuOpen} className="border-t border-slate-200 bg-white px-5 py-4 md:hidden">
        <nav aria-label="Mobile navigation" className="mx-auto flex max-w-7xl flex-col items-stretch">
          <Link href="/insights" onClick={() => setMenuOpen(false)} aria-current={pathname === "/insights" ? "page" : undefined} className="flex min-h-12 items-center border-b border-slate-100 text-base font-medium text-slate-800 focus-visible:outline-2 focus-visible:outline-blue-700">Insights &amp; Resources</Link>
          {[["Services", "/services"], ["Capabilities", "/capabilities"], ["Case Studies", "/case-studies"], ["About", "/about"]].map(([label, href]) => <Link key={href} href={href} onClick={() => setMenuOpen(false)} aria-current={pathname === href ? "page" : undefined} className="flex min-h-12 items-center border-b border-slate-100 text-base font-medium text-slate-800 focus-visible:outline-2 focus-visible:outline-blue-700">{label}</Link>)}
          <div className="border-b border-slate-100 py-2">
            <p className="py-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Technical capabilities</p>
            {[["Software Engineering", "software-engineering"], ["Cloud & Infrastructure", "cloud-infrastructure"], ["AI & Intelligent Automation", "ai-automation"], ["Cybersecurity & Compliance", "cybersecurity-compliance"], ["Data & Analytics", "data-analytics"], ["IT Staffing & Consulting", "it-staffing-consulting"], ["Digital Modernization", "digital-modernization"], ["Managed IT Services", "managed-it-services"]].map(([label, slug]) => <Link key={slug} href={`/capabilities/${slug}`} onClick={() => setMenuOpen(false)} aria-current={pathname === `/capabilities/${slug}` ? "page" : undefined} className="flex min-h-11 items-center pl-3 text-sm text-slate-700 focus-visible:outline-2 focus-visible:outline-blue-700">{label}</Link>)}
          </div>
          <button data-cal-namespace="30min"
                  data-cal-link="eduardo-mw8tjf/30min"
                  data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'
                  onClick={OpenCalFrame} className="flex min-h-12 items-center border-b border-slate-100 text-base font-medium text-slate-800 focus-visible:outline-2 focus-visible:outline-blue-700">Talk to Nova</button>
          <button type="button" onClick={startAssessment} className="mt-4 min-h-12 rounded-sm bg-slate-950 px-5 text-left text-base font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">Get Started</button>
        </nav>
      </div>
    </header>
  );
}
