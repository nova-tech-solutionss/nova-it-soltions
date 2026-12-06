import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InsightArticleView } from "../components/InsightArticleView";
import { getPublishedInsight, publishedInsights } from "@/lib/insights";

export const dynamicParams = false;
export function generateStaticParams() { return publishedInsights.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getPublishedInsight(slug);
  if (!article) return { title: "Insight not found", robots: { index: false, follow: false } };
  return { title: article.title, description: article.description, alternates: { canonical: `/insights/${article.slug}` }, openGraph: { title: article.title, description: article.description, url: `/insights/${article.slug}`, type: "article" } };
}

export default async function InsightArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getPublishedInsight(slug);
  if (!article) notFound();
  return <InsightArticleView article={article} />;
}
