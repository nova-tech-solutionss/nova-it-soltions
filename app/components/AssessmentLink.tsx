"use client";

import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";
import { getAssessmentHref } from "@/lib/attribution";

export default function AssessmentLink({ href = "", children, className }: { href?: string; children: ReactNode; className?: string }) {
  function preserveAttribution(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    window.location.assign(getAssessmentHref(href, window.location.search));
  }

  const target = href ? `/assessment?${href}` : "/assessment";
  return <Link href={target} onClick={preserveAttribution} className={className}>{children}</Link>;
}
