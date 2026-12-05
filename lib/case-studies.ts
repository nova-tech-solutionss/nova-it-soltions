import type { TechnologyId } from "./technology-ecosystem";

export type CaseMetric = { value: string; label: string; qualifier: string };
export type CaseTechnology = { name: string; logoId?: TechnologyId };
export type DiagramLane = { title: string; steps: string[] };
export type CaseStudy = {
  id: string;
  slug: string;
  organization: string;
  category: string;
  industry: string;
  publisher: string;
  featuredOrder?: number;
  title: string;
  summary: string;
  challenge: string;
  solution: string;
  metrics: CaseMetric[];
  technologies: CaseTechnology[];
  sourceUrl: string;
  researchDate: string;
  publishedDate?: string;
  perspective: string;
  discoveryQuestions: string[];
  diagram: { description: string; lanes: DiagramLane[]; note: string };
  assessmentService: "modernization" | "automation" | "cloud" | "software";
  metadata: { title: string; description: string };
};

export const caseStudies: readonly CaseStudy[] = [
  {
    id: "CS-01", slug: "government-modernization", organization: "IDEMIA Civil Identity", category: "Government modernization", industry: "Public-sector identity and driver licensing technology", publisher: "AWS", featuredOrder: 1,
    title: "Modernizing critical government infrastructure",
    summary: "A government technology provider moved aging application infrastructure toward cloud-native services while addressing operational costs and technical debt.",
    challenge: "IDEMIA Civil Identity supports driver licensing services across US motor vehicle agencies. Its older certification software faced reliability, security and maintenance challenges, compounded by Windows licensing expenses and a tightly coupled .NET architecture.",
    solution: "Following a cloud migration across 16 state and federal environments, IDEMIA worked with CloudHedge and AWS to upgrade .NET 3.5 to .NET 8, adopt Linux containers and microservices, and deploy on AWS GovCloud. It updated delivery pipelines and migrated a 48 TB SQL Server database to Aurora PostgreSQL.",
    metrics: [
      { value: "30%", label: "lower total cost of ownership", qualifier: "AWS-reported TCO reduction." },
      { value: "4×", label: "faster application transformation", qualifier: "Reported for .NET modernization using AWS Transform." },
      { value: "25%", label: "lower database operating costs", qualifier: "Reported savings after migration to Aurora PostgreSQL." },
      { value: "Up to 40%", label: "hosting cost savings", qualifier: "Linux containers compared with Windows hosting." },
      { value: "Hours → minutes", label: "outage recovery", qualifier: "AWS says recovery shifted from hours to minutes." },
    ],
    technologies: [
      { name: "AWS", logoId: "aws" }, { name: "AWS GovCloud (US)" }, { name: "AWS Transform for .NET" }, { name: "Amazon EKS" }, { name: "Kubernetes", logoId: "kubernetes" }, { name: "Amazon ECR" }, { name: "Amazon Aurora PostgreSQL", logoId: "postgresql" }, { name: ".NET" }, { name: "Linux", logoId: "linux" }, { name: "Microsoft SQL Server" },
    ],
    sourceUrl: "https://aws.amazon.com/solutions/case-studies/idemia-case-study/", researchDate: "December 5, 2026",
    perspective: "Modernization should begin with dependency mapping, operational requirements, data classification and a migration risk assessment. A staged approach may preserve existing interfaces while replacing fragile components. Define rollback, recovery and acceptance criteria before selecting cloud services. GovCloud alone does not establish compliance or authorization.",
    discoveryQuestions: ["Which applications are business-critical?", "What data residency and authorization requirements apply?", "What downtime is acceptable?"],
    diagram: { description: "An explanatory abstraction of the modernization described by AWS. It does not represent verified production network or security topology.", lanes: [
      { title: "Application path", steps: ["Legacy application", "Staged modernization", "Containerized services"] },
      { title: "Data path", steps: ["SQL Server · 48 TB", "Database migration", "Aurora PostgreSQL"] },
    ], note: "AWS GovCloud is the hosting boundary described by the publisher. CI/CD supports delivery; no network topology is implied." },
    assessmentService: "modernization",
    metadata: { title: "Government infrastructure modernization | IDEMIA industry case study | Nova", description: "Explore AWS-reported lessons from IDEMIA's legacy application modernization, container adoption and database migration." },
  },
  {
    id: "CS-02", slug: "government-automation", organization: "UK Home Office", category: "Government automation", industry: "Government operations", publisher: "Microsoft Customer Stories", featuredOrder: 2,
    title: "Transforming manual government operations",
    summary: "A major government department combined low-code development with governance to digitize workflows and expand its capacity to deliver internal software.",
    challenge: "Demand for digital services exceeded available developer capacity. Teams needed alternatives to manual and spreadsheet-based processes while operating under strict information protection and assurance requirements.",
    solution: "The Home Office adopted Microsoft Power Platform, including Power Apps and Power BI. A central automation team delivered operational applications, while a governed maker program enabled employees to develop lower-risk solutions. Working with ANS, the department established a center of excellence, data-loss prevention controls, registration and risk-tiered approvals. Training and mentoring supported wider adoption.",
    metrics: [
      { value: "£63.8M+", label: "benefits from centrally delivered solutions", qualifier: "Total benefits include £40.9M cost avoidance, £7.8M direct savings and £15.1M operational efficiency gains; not all are cash savings." },
      { value: "60,000+", label: "hours saved across Power Platform solutions", qualifier: "Publisher-reported hours; not annualized here." },
      { value: "1,590", label: "active makers", qualifier: "The same account reports 696 registered solutions." },
      { value: "£3M+", label: "efficiency savings from a frontline application", qualifier: "A border operations use case reported by Microsoft." },
      { value: "Nearly £1.9M", label: "operating costs saved", qualifier: "Reported for interpreter booking modernization." },
    ],
    technologies: [{ name: "Microsoft Power Platform", logoId: "microsoft-power-platform" }, { name: "Microsoft Power Apps", logoId: "microsoft-power-apps" }, { name: "Microsoft Power BI", logoId: "microsoft-power-bi" }, { name: "Microsoft Copilot Studio", }],
    sourceUrl: "https://www.microsoft.com/en/customers/story/26940-home-office-power-apps", researchDate: "December 5, 2026", publishedDate: "October 28, 2026",
    perspective: "Workflow automation works best when teams first document process ownership, exceptions, data access and approval requirements. Low-code tools can complement custom software when governed appropriately. A pilot with clear measurements can establish whether broader rollout is justified.",
    discoveryQuestions: ["Which processes consume the most staff time?", "Who owns approvals?", "Which data can be accessed by each role?"],
    diagram: { description: "An explanatory abstraction of the governed low-code lifecycle described by Microsoft, not a verified production deployment diagram.", lanes: [
      { title: "Solution lifecycle", steps: ["Business process", "Solution registration", "Risk review", "Application or workflow", "Operational reporting"] },
      { title: "Governance", steps: ["Defined controls and approvals span each stage"] },
    ], note: "Microsoft Copilot Studio is discussed as an emerging initiative, not as the cause of historical savings." },
    assessmentService: "automation",
    metadata: { title: "Government workflow automation | Home Office industry case study | Nova", description: "Explore Microsoft's reported Home Office results and lessons in governed low-code development and workflow automation." },
  },
  {
    id: "CS-03", slug: "ai-financial-services", organization: "Morgan Stanley", category: "AI and regulated industries", industry: "Financial services", publisher: "OpenAI", featuredOrder: 3,
    title: "Connecting AI with financial operations",
    summary: "Financial advisors gained access to internal knowledge and meeting follow-up assistance through AI tools supported by evaluation and human review.",
    challenge: "Advisors needed to retrieve internal information more efficiently and reduce repetitive administrative tasks without sacrificing accuracy or confidentiality.",
    solution: "Morgan Stanley and OpenAI developed an internal knowledge assistant using GPT-4. Expert-reviewed evaluations and recurring regression checks supported retrieval quality. A second tool, Debrief, uses Whisper and GPT-4 to process consented Zoom recordings into meeting notes and follow-up drafts. Notes connect to CRM workflows, and advisors review generated outputs.",
    metrics: [
      { value: "Over 98%", label: "adoption among wealth management advisor teams", qualifier: "Adoption is not an accuracy measure." },
      { value: "100,000", label: "documents in the retrieval corpus", qualifier: "The customer account describes answers across this corpus; it is not a search-time metric." },
      { value: "20% → 80%", label: "document access", qualifier: "OpenAI reports document access rose from 20% to 80%; this is not an 80% reduction in search time." },
      { value: "Days → hours", label: "follow-up turnaround", qualifier: "Customer-reported improvement for follow-ups." },
    ],
    technologies: [{ name: "OpenAI", logoId: "openai" }, { name: "GPT-4" }, { name: "Whisper" }, { name: "Zoom" }, { name: "CRM system (vendor unspecified)" }],
    sourceUrl: "https://openai.com/index/morgan-stanley/", researchDate: "December 5, 2026",
    perspective: "An AI initiative should start with a narrow business use case, authorized information sources, evaluation criteria and a clear human approval path. Establish privacy, retention and access policies for the specific deployment rather than assuming that vendor arrangements transfer to other customers.",
    discoveryQuestions: ["Which knowledge sources are approved?", "What outputs require human review?", "How will accuracy and privacy be evaluated?"],
    diagram: { description: "Two explanatory workflows based on the OpenAI customer story, not a verified production architecture.", lanes: [
      { title: "Knowledge assistant", steps: ["Authorized documents", "Retrieval", "AI assistant", "Advisor review"] },
      { title: "Meeting follow-up", steps: ["Consented Zoom recording", "Transcription", "Summary", "CRM and reviewed follow-up"] },
    ], note: "Evaluation and access controls span both workflows. The CRM vendor and retrieval framework are unspecified." },
    assessmentService: "automation",
    metadata: { title: "AI integration in financial services | Morgan Stanley industry case study | Nova", description: "Learn from OpenAI's reported Morgan Stanley deployment of AI knowledge retrieval, meeting assistance and evaluation controls." },
  },
  {
    id: "CS-04", slug: "cloud-infrastructure", organization: "CAFU", category: "Cloud and DevOps", industry: "On-demand vehicle services", publisher: "AWS",
    title: "Scaling applications through cloud-native infrastructure",
    summary: "A growing vehicle services platform restructured its application architecture to improve delivery speed and handle increasing demand.",
    challenge: "CAFU's tightly coupled application made changes difficult and contributed to slow endpoints. Expansion into additional markets required a migration strategy that could support continuous service.",
    solution: "The CAFU 2.0 initiative moved toward microservices using Amazon EKS and standardized container deployment. Amazon RDS supported individual service databases, while Amazon Redshift supported analytics. Managed infrastructure reduced maintenance demands on the engineering team.",
    metrics: [
      { value: "100%", label: "engineering productivity improvement", qualifier: "AWS headline; CAFU describes productivity as more than doubling." },
      { value: "50%+", label: "lower latency for some endpoints", qualifier: "The publisher reports over 50% for some endpoints." },
      { value: "About 30%", label: "lower infrastructure spending", qualifier: "CAFU customer statement; AWS headline also says 30%." },
      { value: "Up to 99.99%", label: "database availability", qualifier: "AWS-reported peak availability." },
    ],
    technologies: [{ name: "AWS", logoId: "aws" }, { name: "Amazon EKS" }, { name: "Kubernetes", logoId: "kubernetes" }, { name: "Amazon RDS" }, { name: "Amazon Redshift" }],
    sourceUrl: "https://aws.amazon.com/solutions/case-studies/cafu-case-study/", researchDate: "December 5, 2026",
    perspective: "Measure current latency, release friction, operating costs and availability before deciding whether to split a monolith. Managed containers can reduce operational work, but Kubernetes and microservices add complexity and should be justified by actual scale and team needs.",
    discoveryQuestions: ["Where are the performance bottlenecks?", "How often do deployments fail?", "What infrastructure does the team have capacity to operate?"],
    diagram: { description: "An explanatory view of the AWS-reported architecture; service counts and production topology are not specified.", lanes: [
      { title: "Application requests", steps: ["Application", "Independent services on managed Kubernetes"] },
      { title: "Supporting data", steps: ["Service data stores", "Analytics layer"] },
    ], note: "The publisher names Amazon RDS for service databases and Amazon Redshift for analytics." },
    assessmentService: "cloud",
    metadata: { title: "Cloud infrastructure and DevOps | CAFU industry case study | Nova", description: "Explore AWS-reported CAFU results from microservices, managed Kubernetes and standardized application delivery." },
  },
  {
    id: "CS-05", slug: "scalable-web-engineering", organization: "Ramp", category: "Web engineering", industry: "Financial technology", publisher: "Vercel",
    title: "Engineering a website for extreme traffic demand",
    summary: "A financial operations platform rebuilt its marketing website incrementally, testing performance while migrating important pages.",
    challenge: "Ramp needed a marketing site capable of handling campaign-driven traffic spikes while protecting performance on high-value pages.",
    solution: "The team migrated to Next.js on Vercel, moving high-traffic and high-conversion pages individually and A/B testing against Core Web Vitals. Separately, it adopted the Vercel AI SDK for semantic search across internal resources.",
    metrics: [
      { value: "100%", label: "uptime during reported marketing-event surges", qualifier: "Publisher-reported observation; duration is unspecified." },
      { value: "100×", label: "traffic spikes above normal levels", qualifier: "Described for marketing events; absolute traffic is unspecified." },
      { value: "0%", label: "error rate during those surges", qualifier: "Reported by Vercel for the same events." },
    ],
    technologies: [{ name: "Next.js", logoId: "nextjs" }, { name: "Vercel", logoId: "vercel" }, { name: "Vercel AI SDK" }],
    sourceUrl: "https://vercel.com/customers/how-ramp-kept-100-uptime-through-100x-traffic-surges-on-vercel", researchDate: "December 5, 2026", publishedDate: "February 17, 2026",
    perspective: "A phased website migration can reduce launch risk. Start by identifying high-value routes, establishing performance baselines, defining acceptance criteria and validating each migration increment. Plan load testing and rollback before major campaigns.",
    discoveryQuestions: ["Which pages generate leads?", "What traffic peaks are expected?", "What performance and availability targets matter?"],
    diagram: { description: "An explanatory abstraction of the incremental site migration and a separate search initiative described by Vercel.", lanes: [
      { title: "Website migration", steps: ["Existing pages", "Incremental migration and performance validation", "Next.js site on Vercel"] },
      { title: "Separate initiative", steps: ["Internal resources", "Vercel AI SDK semantic search"] },
    ], note: "Semantic search is shown separately and is not presented as a cause of uptime." },
    assessmentService: "software",
    metadata: { title: "Scalable web engineering | Ramp industry case study | Nova", description: "Explore Vercel's reported Ramp website migration and lessons in incremental delivery and traffic resilience." },
  },
  {
    id: "CS-06", slug: "enterprise-modernization", organization: "Altisource", category: "Enterprise modernization", industry: "Real estate and mortgage technology", publisher: "AWS",
    title: "Modernizing enterprise software with AI-assisted engineering",
    summary: "An enterprise software team incorporated AI-assisted development and connected project context to accelerate modernization of established applications.",
    challenge: "Altisource needed to meet growing demand while maintaining older enterprise applications. Feature delivery could take nine to twelve months, and maintenance and code scanning consumed engineering capacity.",
    solution: "The company adopted Amazon Q Developer with Claude Sonnet 4.5. AWS workshops supported adoption. Model Context Protocol servers connected development tools to Jira, Bitbucket, Figma and database resources. An AI-assisted development lifecycle gave engineers access to project context during analysis, refactoring and implementation.",
    metrics: [
      { value: "350,000+", label: "lines of legacy Java modernized", qualifier: "Reported by AWS; the source does not tie all lines to the four-month application delivery period." },
      { value: "Up to 25%", label: "productivity improvement", qualifier: "Reported for one modernization team, not company-wide." },
      { value: "4", label: "new applications delivered in four months", qualifier: "AWS-reported outcome." },
      { value: "54%", label: "reduction in code vulnerabilities", qualifier: "AWS-reported reduction." },
    ],
    technologies: [{ name: "AWS", logoId: "aws" }, { name: "Amazon Q Developer" }, { name: "Anthropic Claude Sonnet 4.5", logoId: "anthropic" }, { name: "Java" }, { name: "Jira" }, { name: "Bitbucket" }, { name: "Figma" }, { name: "Model Context Protocol (MCP)" }, { name: "Database servers (vendor unspecified)" }],
    sourceUrl: "https://aws.amazon.com/solutions/case-studies/altisource-case-study/", researchDate: "December 5, 2026",
    perspective: "AI-assisted engineering should be grounded in repository context, approved tool access, human review, automated tests and security checks. Measure delivery outcomes and defect rates rather than treating generated code volume as a success measure. Modernization still requires architectural decisions and controlled releases.",
    discoveryQuestions: ["Which legacy modules block delivery?", "What repository and data access is permitted?", "How will quality and productivity be measured?"],
    diagram: { description: "A Nova-recommended explanatory abstraction of context-aware assisted engineering, not a verified Altisource production pipeline.", lanes: [
      { title: "Engineering workflow", steps: ["Codebase + approved project and design context", "AI-assisted engineering", "Human review and validation", "Controlled release"] },
    ], note: "Review and release stages are Nova's recommended abstraction, not a verified Altisource pipeline." },
    assessmentService: "modernization",
    metadata: { title: "AI-assisted enterprise modernization | Altisource industry case study | Nova", description: "Explore AWS-reported Altisource modernization results and lessons in context-aware AI-assisted software engineering." },
  },
];

export const caseStudyDisclosure = "External industry case studies. Results are reported by the original publishers; these are not Nova client engagements or guarantees of future outcomes.";
export const featuredCaseStudies = caseStudies.filter((study): study is CaseStudy & { featuredOrder: number } => study.featuredOrder !== undefined).sort((a, b) => a.featuredOrder - b.featuredOrder);
export const caseStudyBySlug = (slug: string) => caseStudies.find((study) => study.slug === slug);
