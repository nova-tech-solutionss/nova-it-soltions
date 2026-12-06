import test from "node:test";
import assert from "node:assert/strict";
import { completeDrafts, estimateReadingMinutes, getCompleteInsight, getPublishedInsight, insights, publishedInsights } from "../lib/insights.ts";
import { caseStudies } from "../lib/case-studies.ts";

test("approved articles are public while unfinished briefs stay out of public lookup", () => {
  assert.deepEqual(publishedInsights.map(({ slug }) => slug), ["government-it-modernization", "can-chatgpt-build-an-app"]);
  assert.equal(completeDrafts.length, 0);
  assert.ok(insights.filter(({ sections }) => sections.length === 0).every((article) => article.status === "draft"));
  assert.equal(getPublishedInsight("government-it-modernization")?.publicationDate, "2026-12-06");
  assert.equal(getPublishedInsight("can-chatgpt-build-an-app")?.publicationDate, "2026-12-06");
  assert.ok(getCompleteInsight("government-it-modernization"));
  assert.equal(getCompleteInsight("legacy-system-modernization"), undefined);
});

test("the government modernization article is complete and cites authoritative sources", () => {
  const article = insights.find(({ slug }) => slug === "government-it-modernization");
  assert.ok(article);
  assert.ok(article.sections.length >= 8);
  assert.ok(article.sections.some(({ heading }) => heading === "An illustrative phased roadmap"));
  assert.ok(article.sections.some(({ heading }) => heading === "Frequently asked questions"));
  assert.ok(article.sources.some(({ url }) => url.includes("gao.gov")));
  assert.ok(article.sources.some(({ url }) => url.includes("nist.gov")));
  assert.ok(article.sources.some(({ url }) => url.includes("whitehouse.gov")));
  assert.deepEqual(article.keywordResearch && [article.keywordResearch.provider, article.keywordResearch.monthlySearches, article.keywordResearch.secondaryMetric], ["AnswerThePublic", "35", "N/A"]);
  assert.match(article.keywordResearch?.geography || "", /Unverified/);
  assert.ok(estimateReadingMinutes(article) >= 1);
  assert.ok(article.image?.src.endsWith("government-modernization-roadmap.svg"));
});

test("the ChatGPT app guide answers the AlsoAsked questions and covers production concerns", () => {
  const article = insights.find(({ slug }) => slug === "can-chatgpt-build-an-app");
  assert.ok(article);
  assert.equal(article.status, "published");
  assert.equal(article.questionResearch?.provider, "AlsoAsked");
  assert.match(article.questionResearch?.metrics || "", /No search volume/);
  assert.ok(article.sections.length >= 10);
  for (const question of article.relatedQueries) assert.ok(article.sections.some(({ heading }) => heading === question), `Missing answer section for: ${question}`);
  for (const topic of ["Prototype readiness", "Security and privacy", "scale", "Deployment and maintenance", "cost", "professional software development"]) {
    assert.ok(article.sections.some(({ heading }) => heading.toLowerCase().includes(topic.toLowerCase())), `Missing coverage for: ${topic}`);
  }
  assert.ok(article.sources.some(({ url }) => url.includes("openai.com/policies/terms-of-use")));
  assert.ok(article.sources.some(({ url }) => url.includes("copyright.gov/ai")));
  assert.ok(article.sources.some(({ url }) => url.includes("csrc.nist.gov/pubs/sp/800/218")));
  assert.ok(article.caseStudyRoutes.every((route) => caseStudies.some(({ slug }) => route === `/case-studies/${slug}`)));
  assert.equal(article.cta.assessmentContext, "service=software");
  assert.ok(estimateReadingMinutes(article) >= 5);
  assert.ok(article.image?.src.endsWith("ai-assisted-app-lifecycle.svg"));
});

test("editorial relationships only point to known draft or published slugs", () => {
  const slugs = new Set(insights.map(({ slug }) => slug));
  for (const article of insights) {
    for (const relatedSlug of article.relatedSlugs) assert.ok(slugs.has(relatedSlug), `${article.slug} references unknown ${relatedSlug}`);
    assert.equal(article.serviceRoute, "/services");
    assert.ok(article.caseStudyRoutes.every((route) => route.startsWith("/case-studies/")));
  }
});
