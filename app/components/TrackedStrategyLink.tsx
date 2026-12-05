"use client";

import type { ReactNode } from "react";

export default function TrackedStrategyLink({ href, className, children }: { href: string; className: string; children: ReactNode }) {
  return <a href={href} className={className} onClick={() => window.gtag?.("event", "strategy_call_clicked")}>{children}</a>;
}
