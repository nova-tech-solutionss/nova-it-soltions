import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InsightsIndexView } from "../components/InsightsIndexView";
import { completeDrafts } from "@/lib/insights";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Editorial Preview | Insights & Resources", robots: { index: false, follow: false } };

export default function InsightsEditorialPreviewIndex() {
  if (process.env.NODE_ENV !== "development") notFound();
  return <InsightsIndexView articles={completeDrafts} preview />;
}
