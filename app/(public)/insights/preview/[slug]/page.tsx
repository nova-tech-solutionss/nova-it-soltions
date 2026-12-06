import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InsightArticleView } from "../../components/InsightArticleView";
import { completeDrafts, getCompleteInsight } from "@/lib/insights";

export const dynamic = "force-dynamic";
export const dynamicParams = false;

export function generateStaticParams() {
  return completeDrafts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  if (process.env.NODE_ENV !== "development") notFound();
  const { slug } = await params;
  const article = getCompleteInsight(slug);
  if (!article || article.status !== "draft") notFound();
  return { title: `${article.title} | Editorial Preview`, description: article.description, robots: { index: false, follow: false }, openGraph: { title: article.title, description: article.description, type: "article" } };
}

export default async function InsightsEditorialPreviewArticle({ params }: { params: Promise<{ slug: string }> }) {
  if (process.env.NODE_ENV !== "development") notFound();
  const { slug } = await params;
  const article = getCompleteInsight(slug);
  if (!article || article.status !== "draft") notFound();
  return <InsightArticleView article={article} preview />;
}
