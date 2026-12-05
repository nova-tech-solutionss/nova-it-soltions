import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "IT Services, Software, and Automation",
  description: "Explore Nova IT Solutions services for workflow automation, custom software, IT systems, and operational modernization.",
  alternates: { canonical: "/services" },
  openGraph: { title: "IT Services, Software, and Automation | Nova IT Solutions", url: "/services", type: "website" },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) { return children; }
