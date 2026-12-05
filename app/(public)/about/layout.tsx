import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Learn how Nova IT Solutions aligns software, IT operations, staffing, and compliance considerations around organizational needs.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About Nova IT Solutions", url: "/about", type: "website" },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) { return children; }
