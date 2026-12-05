export type AssessmentAnswer = { value: string; label: string };
export type AssessmentQuestion = {
  id: string;
  label: string;
  answers: AssessmentAnswer[];
  showWhen?: (answers: Record<string, string>) => boolean;
};

export const assessmentQuestions: AssessmentQuestion[] = [
  { id: "organizationType", label: "What type of organization do you represent?", answers: [
    { value: "government-agency", label: "Government agency" }, { value: "government-contractor", label: "Government contractor" },
    { value: "healthcare", label: "Healthcare organization" }, { value: "legal-financial", label: "Legal or financial services" },
    { value: "aec", label: "Architecture, engineering, or construction" }, { value: "private-enterprise", label: "Private enterprise" },
    { value: "small-business", label: "Small business" }, { value: "other", label: "Other" },
  ] },
  { id: "primaryChallenge", label: "What is your organization's biggest technology or operational challenge?", answers: [
    { value: "legacy-systems", label: "Outdated or legacy systems" }, { value: "manual-workflows", label: "Manual and repetitive workflows" },
    { value: "technical-talent", label: "Finding qualified technical talent" }, { value: "disconnected-systems", label: "Disconnected software and data" },
    { value: "security-compliance", label: "Security and compliance requirements" }, { value: "customer-engagement", label: "Customer acquisition and engagement" },
    { value: "software-initiative", label: "Planning a new software initiative" }, { value: "other", label: "Other" },
  ] },
  { id: "technologyMaturity", label: "How would you describe your current technology environment?", answers: [
    { value: "manual", label: "Primarily manual processes" }, { value: "basic-tools", label: "Basic digital tools" },
    { value: "limited-integration", label: "Established systems with limited integration" }, { value: "optimization", label: "Modern systems requiring optimization" },
    { value: "ai-automation", label: "Actively implementing AI and automation" }, { value: "unsure", label: "Not sure" },
  ] },
  { id: "organizationSize", label: "How many employees does your organization have?", answers: [
    { value: "1-10", label: "1–10" }, { value: "11-50", label: "11–50" }, { value: "51-100", label: "51–100" },
    { value: "101-500", label: "101–500" }, { value: "500-plus", label: "500+" },
  ] },
  { id: "timeline", label: "When are you looking to address these challenges?", answers: [
    { value: "immediate", label: "Immediately" }, { value: "30-days", label: "Within 30 days" }, { value: "90-days", label: "Within 90 days" },
    { value: "6-months", label: "Within 6 months" }, { value: "exploring", label: "Currently exploring options" },
  ] },
  { id: "investmentReadiness", label: "Where are you in the investment planning process?", answers: [
    { value: "approved", label: "Budget approved" }, { value: "evaluating", label: "Budget currently being evaluated" },
    { value: "estimating", label: "Need help estimating costs" }, { value: "exploring", label: "Exploring potential solutions" },
    { value: "none", label: "No budget allocated yet" },
  ] },
  { id: "procurementPlanning", label: "Are you planning or preparing for a public-sector procurement?", showWhen: (answers) => ["government-agency", "government-contractor"].includes(answers.organizationType), answers: [
    { value: "yes", label: "Yes, we are preparing now" }, { value: "exploring", label: "We are exploring a future need" },
    { value: "not-now", label: "Not at this time" },
  ] },
];

export const industryContext = {
  government: { organizationType: "government-agency", primaryChallenge: "legacy-systems" },
  healthcare: { organizationType: "healthcare", primaryChallenge: "manual-workflows" },
  legal: { organizationType: "legal-financial", primaryChallenge: "manual-workflows" },
  aec: { organizationType: "aec", primaryChallenge: "manual-workflows" },
  contractor: { organizationType: "government-contractor", primaryChallenge: "technical-talent" },
} as const;

export const serviceContext = {
  automation: { primaryChallenge: "manual-workflows" },
  staffing: { primaryChallenge: "technical-talent" },
  modernization: { primaryChallenge: "legacy-systems" },
  software: { primaryChallenge: "software-initiative" },
  cloud: { primaryChallenge: "disconnected-systems" },
  integration: { primaryChallenge: "disconnected-systems" },
} as const;

export type AssessmentAnswers = Record<string, string>;
