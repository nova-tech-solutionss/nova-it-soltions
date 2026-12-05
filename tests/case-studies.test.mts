import test from "node:test";
import assert from "node:assert/strict";
import { caseStudies, caseStudyDisclosure, featuredCaseStudies } from "../lib/case-studies.ts";

test("case study registry contains six attributed publisher accounts", () => {
  assert.equal(caseStudies.length, 6);
  assert.equal(new Set(caseStudies.map(({ slug }) => slug)).size, 6);
  assert.ok(caseStudies.every(({ sourceUrl, publisher, metrics }) => sourceUrl.startsWith("https://") && publisher.length > 0 && metrics.length > 0));
});

test("homepage featured order is IDEMIA, UK Home Office, and Morgan Stanley", () => {
  assert.deepEqual(featuredCaseStudies.map(({ organization }) => organization), ["IDEMIA Civil Identity", "UK Home Office", "Morgan Stanley"]);
});

test("every reported metric has a visible qualifier and all intents are supported assessment services", () => {
  const supported = new Set(["modernization", "automation", "cloud", "software"]);
  for (const study of caseStudies) {
    assert.ok(supported.has(study.assessmentService), `${study.slug} has an unsupported assessment service`);
    assert.equal(study.researchDate, "December 5, 2026", `${study.slug} has an unexpected research-check date`);
    assert.ok(study.metrics.every(({ qualifier }) => qualifier.trim().length > 0), `${study.slug} has a metric without context`);
  }
});

test("disclosure clearly distinguishes external publisher-reported studies from Nova engagements", () => {
  assert.match(caseStudyDisclosure, /External industry case studies/);
  assert.match(caseStudyDisclosure, /not Nova client engagements/);
  assert.match(caseStudyDisclosure, /guarantees of future outcomes/);
});
