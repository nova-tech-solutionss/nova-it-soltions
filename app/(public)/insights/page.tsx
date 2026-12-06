import type { Metadata } from "next";
import { InsightsIndexView } from "./components/InsightsIndexView";
import { publishedInsights } from "@/lib/insights";

export const metadata: Metadata = {
  title: "Insights & Resources",
  description: "Practical guidance for government IT modernization, enterprise technology consulting, workflow automation and secure software delivery.",
  alternates: { canonical: "/insights" },
  openGraph: { title: "Insights & Resources | Nova IT Solutions", description: "Practical guidance for government and enterprise technology teams.", url: "/insights", type: "website" },
};

export default function InsightsIndex() {
  return <InsightsIndexView articles={publishedInsights} />;
}
