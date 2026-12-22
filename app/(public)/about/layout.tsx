import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Nova IT Solutions | Practical Technology, Built Around Your Work",
  description: "Meet Nova IT Solutions and founder Eduardo Fajardo. Learn how we connect software, automation, and systems to the work organizations need to do.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Nova IT Solutions",
    description: "Meet founder Eduardo Fajardo and learn how Nova shapes technology around the people, systems, and work it needs to support.",
    url: "/about",
    type: "website",
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) { return children; }
