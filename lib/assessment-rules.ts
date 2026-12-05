import { assessmentQuestions, industryContext, serviceContext, type AssessmentAnswers } from "./assessment-config.ts";

export type Recommendation = { id: string; title: string; why: string; nextSteps: string[] };
export type LeadPriority = "high-priority" | "medium-priority" | "nurture";

const recommendations: Record<string, Recommendation> = {
  planning: { id: "planning", title: "Technology planning and discovery", why: "You selected Other, so your specific need deserves a closer look before a solution is chosen. A short discovery conversation can use your maturity, size, and timing responses to identify the right Nova capability.", nextSteps: ["Describe the outcome your team needs", "Identify the users and operating constraints involved", "Agree on the best next planning step"] },
  modernization: { id: "modernization", title: "IT modernization", why: "Your organization identified legacy systems as a constraint. A focused modernization review can help define a practical sequence for improving core systems and operational continuity.", nextSteps: ["Map the systems that are hardest to maintain", "Identify dependencies and operational constraints", "Prioritize a phased modernization plan"] },
  automation: { id: "automation", title: "Workflow automation", why: "Manual, repetitive work is taking capacity from higher-value operations. Nova can review the workflow and identify suitable automation opportunities.", nextSteps: ["Choose one recurring workflow to examine", "Document handoffs, approvals, and exceptions", "Confirm access, audit, and review requirements"] },
  staffing: { id: "staffing", title: "Technical staffing", why: "You named technical capacity as a challenge. A role and delivery review can clarify the skills needed and how they fit the work ahead.", nextSteps: ["Define the outcomes and skills needed", "Identify gaps in the current delivery team", "Align staffing timing with the project plan"] },
  integration: { id: "integration", title: "Systems integration", why: "Disconnected software and data create friction across teams. An integration review can clarify where information should move and which systems need to stay in place.", nextSteps: ["List the systems involved in a key process", "Map where teams re-enter or reconcile information", "Review interface and data-access constraints"] },
  security: { id: "security", title: "Security-focused technology consulting", why: "Security and compliance requirements shape the design and delivery of technology. Nova can help document operational requirements and incorporate them into a project plan.", nextSteps: ["Identify the applicable internal requirements", "Review access, data handling, and documentation needs", "Include security stakeholders in early planning"] },
  software: { id: "software", title: "Custom software development", why: "You are planning a software initiative. A discovery and feasibility review can turn the operational need into a clear scope before implementation begins.", nextSteps: ["Describe the user and the work the software should support", "Separate essential requirements from later enhancements", "Review integrations, ownership, and delivery constraints"] },
  digital: { id: "digital", title: "Digital customer experience", why: "You identified customer acquisition and engagement as a challenge. A digital experience review can clarify where customer journeys and internal follow-up need support.", nextSteps: ["Map a current customer journey", "Identify the points where people disengage or repeat information", "Align digital tools with how the team follows up"] },
};

const primaryByChallenge: Record<string, string> = {
  "legacy-systems": "modernization", "manual-workflows": "automation", "technical-talent": "staffing",
  "disconnected-systems": "integration", "security-compliance": "security", "customer-engagement": "digital", "software-initiative": "software", other: "planning",
};

function addUnique(target: string[], value: string) { if (!target.includes(value) && recommendations[value]) target.push(value); }

export function recommend(answers: AssessmentAnswers, context?: { industry?: string; service?: string }) {
  const ids: string[] = [];
  addUnique(ids, primaryByChallenge[answers.primaryChallenge] || "modernization");
  if (["manual", "basic-tools", "limited-integration"].includes(answers.technologyMaturity)) addUnique(ids, "automation");
  if (answers.organizationType === "government-agency" || answers.organizationType === "government-contractor" || answers.procurementPlanning === "yes") addUnique(ids, "security");
  if (answers.primaryChallenge === "legacy-systems") addUnique(ids, "integration");
  if (answers.primaryChallenge === "software-initiative") addUnique(ids, "integration");
  if (context?.service && context.service in serviceContext) {
    const contextChallenge = serviceContext[context.service as keyof typeof serviceContext].primaryChallenge;
    const contextRecommendation = primaryByChallenge[contextChallenge];
    if (answers.primaryChallenge === contextChallenge) addUnique(ids, contextRecommendation);
  }
  return ids.slice(0, 3).map((id) => recommendations[id]);
}

const timelinePoints: Record<string, number> = { immediate: 3, "30-days": 3, "90-days": 2, "6-months": 1, exploring: 0 };
const investmentPoints: Record<string, number> = { approved: 3, evaluating: 2, estimating: 2, exploring: 1, none: 0 };

export function scoreLead(answers: AssessmentAnswers): { priority: LeadPriority; score: number; reasons: string[] } {
  let score = 0;
  const reasons: string[] = [];
  if (primaryByChallenge[answers.primaryChallenge] && answers.primaryChallenge !== "other") { score += 2; reasons.push("need aligns with a documented Nova service"); }
  if (["government-agency", "government-contractor", "healthcare", "legal-financial", "aec", "private-enterprise", "small-business", "other"].includes(answers.organizationType)) { score += 1; reasons.push("organization context captured"); }
  score += timelinePoints[answers.timeline] ?? 0;
  if ((timelinePoints[answers.timeline] ?? 0) >= 2) reasons.push("near-term timeline");
  score += investmentPoints[answers.investmentReadiness] ?? 0;
  if ((investmentPoints[answers.investmentReadiness] ?? 0) >= 2) reasons.push("investment planning underway");
  const priority = score >= 7 ? "high-priority" : score >= 4 ? "medium-priority" : "nurture";
  return { priority, score, reasons };
}

export function validateAssessmentAnswers(input: unknown): input is AssessmentAnswers {
  if (!input || typeof input !== "object" || Array.isArray(input)) return false;
  const answers = input as Record<string, unknown>;
  const visibleQuestions = assessmentQuestions.filter((question) => !question.showWhen || question.showWhen(answers as Record<string, string>));
  const expected = new Set(visibleQuestions.map((question) => question.id));
  if (Object.keys(answers).some((key) => !expected.has(key))) return false;
  return visibleQuestions.every((question) => question.answers.some((answer) => answer.value === answers[question.id]));
}

export function getContextAnswer(context: { industry?: string; service?: string }): Partial<AssessmentAnswers> {
  const result: Partial<AssessmentAnswers> = {};
  if (context.industry && context.industry in industryContext) Object.assign(result, industryContext[context.industry as keyof typeof industryContext]);
  if (context.service && context.service in serviceContext) Object.assign(result, serviceContext[context.service as keyof typeof serviceContext]);
  return result;
}

