export type Capability = {
  slug: string;
  name: string;
  descriptor: string;
  h1: string;
  intro: string;
  title: string;
  description: string;
  assessmentService: "software" | "cloud" | "automation" | "integration" | "staffing" | "modernization";
  challenges: string[];
  offerings: string[];
  delivery: string[];
  deliverables: string[];
  technologies: string[];
  industries: string[];
  related: string[];
  caseStudies: string[];
  insights: string[];
  faqs: { question: string; answer: string }[];
};

export const capabilities: Capability[] = [
  {
    slug: "software-engineering", name: "Software Engineering", descriptor: "Applications · APIs · Architecture",
    h1: "Software engineering built around your operations.",
    intro: "Nova designs and develops custom software that connects people, processes and systems. We focus on maintainable architecture, reliable integrations and applications that can evolve as operational requirements change.",
    title: "Custom Software Engineering Services | Nova IT Solutions",
    description: "Explore custom software engineering, enterprise applications, API integration and scalable software architecture with Nova IT Solutions.",
    assessmentService: "software",
    challenges: ["Fragmented applications", "Manual data entry", "Brittle integrations", "Limited scalability", "Difficult-to-maintain codebases"],
    offerings: ["Custom enterprise applications", "Web and mobile development", "API design and integration", "Software architecture", "Application testing and maintenance"],
    delivery: ["Discover workflows and constraints", "Define architecture and interfaces", "Implement in increments", "Validate functionality, accessibility and security", "Document and hand over"],
    deliverables: ["Architecture diagrams", "Application source code", "API contracts", "Automated tests", "Deployment documentation"],
    technologies: ["React", "TypeScript", "Python", "Django", "PostgreSQL"],
    industries: ["Government workflow tools", "Healthcare administrative systems", "Professional-services portals", "Enterprise operations applications"],
    related: ["cloud-infrastructure", "digital-modernization", "ai-automation"], caseStudies: ["scalable-web-engineering"], insights: ["can-chatgpt-build-an-app"],
    faqs: [
      { question: "What is custom software engineering?", answer: "Designing and implementing software around specific organizational requirements rather than relying solely on off-the-shelf products." },
      { question: "Can Nova integrate existing systems?", answer: "Yes, subject to available interfaces, access permissions, data quality and technical assessment." },
      { question: "How is a project scoped?", answer: "Through discovery of workflows, integrations, security constraints, acceptance criteria and delivery priorities." },
    ],
  },
  {
    slug: "cloud-infrastructure", name: "Cloud & Infrastructure", descriptor: "Cloud · DevOps · Containers",
    h1: "Cloud infrastructure engineered for reliability and growth.",
    intro: "Nova helps organizations design, migrate and operate cloud environments with attention to reliability, security, maintainability and cost visibility. Infrastructure decisions are aligned with application and operational requirements.",
    title: "Cloud Infrastructure & Migration Consulting | Nova IT Solutions",
    description: "Design, migrate and improve cloud infrastructure with Nova's cloud architecture, DevOps, containerization and deployment services.",
    assessmentService: "cloud",
    challenges: ["Fragile deployments", "Manual releases", "Infrastructure drift", "Scaling constraints", "Unclear cloud costs"],
    offerings: ["Cloud architecture and migration", "AWS infrastructure", "Containerization and orchestration", "CI/CD", "Infrastructure automation and observability"],
    delivery: ["Assess workloads and dependencies", "Define target architecture", "Plan migration and rollback", "Automate environments and releases", "Validate reliability and document operations"],
    deliverables: ["Cloud architecture", "Migration plan", "Deployment pipelines", "Infrastructure definitions", "Operational runbooks"],
    technologies: ["AWS", "Docker", "Kubernetes when justified by workload complexity", "CI/CD tooling"],
    industries: ["Regulated application hosting", "Enterprise workload migration", "Scalable customer-facing platforms"],
    related: ["software-engineering", "cybersecurity-compliance", "managed-it-services"], caseStudies: ["cloud-infrastructure"], insights: [],
    faqs: [
      { question: "Does every application need Kubernetes?", answer: "No. Simpler managed services or container deployments may be more appropriate." },
      { question: "How do you reduce migration risk?", answer: "Assess dependencies, test in stages and define rollback and validation criteria before cutover." },
      { question: "Can existing cloud infrastructure be improved?", answer: "Yes, following a review of architecture, operational needs and access constraints." },
    ],
  },
  {
    slug: "ai-automation", name: "AI & Intelligent Automation", descriptor: "AI agents · Workflows · LLM integration",
    h1: "Intelligent automation built for real business workflows.",
    intro: "Nova integrates AI and automation into existing business processes to reduce repetitive work, improve information access and support decision-making. We prioritize measurable use cases, appropriate human oversight and secure integration.",
    title: "AI & Business Automation Consulting | Nova IT Solutions",
    description: "Explore AI assistants, workflow automation, intelligent document processing and LLM integration for enterprise operations.",
    assessmentService: "automation",
    challenges: ["Repetitive administrative work", "Disconnected tools", "Slow document processing", "Information spread across multiple systems"],
    offerings: ["AI assistants and agents", "Workflow automation", "Intelligent document processing", "LLM integration", "AI-enabled applications and system integrations"],
    delivery: ["Identify a bounded use case", "Map data and permissions", "Prototype", "Evaluate accuracy, failure modes and cost", "Introduce human review where needed", "Monitor production behavior"],
    deliverables: ["Workflow maps", "Integrated automation", "Evaluation criteria", "Fallback paths", "Monitoring documentation"],
    technologies: ["Python", "APIs", "Workflow orchestration", "LLM services", "Retrieval systems where appropriate"],
    industries: ["Administrative intake", "Internal knowledge retrieval", "Document classification", "Operational task routing"],
    related: ["software-engineering", "data-analytics", "digital-modernization"], caseStudies: ["ai-financial-services"], insights: [],
    faqs: [
      { question: "Which processes are good candidates for AI?", answer: "Repetitive, well-defined workflows with accessible data and measurable outcomes." },
      { question: "Can AI connect to existing tools?", answer: "Yes, when authorized APIs or integration mechanisms are available." },
      { question: "How do you manage AI errors?", answer: "Use evaluation, validation, access controls, fallback behavior and human approval for consequential actions." },
    ],
  },
  {
    slug: "cybersecurity-compliance", name: "Cybersecurity & Compliance", descriptor: "Security · Identity · Risk",
    h1: "Security engineering aligned with operational requirements.",
    intro: "Nova incorporates security into application architecture, infrastructure and system integration. We help organizations identify technical risks and implement controls aligned with applicable requirements and their operating environment.",
    title: "Cybersecurity & Compliance Consulting | Nova IT Solutions",
    description: "Explore security architecture, identity management, application security and technical compliance alignment with Nova IT Solutions.",
    assessmentService: "integration",
    challenges: ["Excessive access privileges", "Insecure integrations", "Inconsistent controls", "Limited visibility", "Gaps in technical documentation"],
    offerings: ["Security architecture", "Identity and access management", "Application and API security", "Security assessments and remediation", "Technical compliance alignment"],
    delivery: ["Identify assets, data flows and requirements", "Assess risks", "Prioritize controls", "Implement and validate remediation", "Document remaining risks and ownership"],
    deliverables: ["Threat models", "Access-control designs", "Remediation plans", "Technical control documentation"],
    technologies: ["Identity and access management", "Encryption", "Secrets management", "Secure CI/CD", "Logging", "Dependency scanning"],
    industries: ["Regulated workflows", "Secure enterprise applications", "Cloud environments with sensitive information"],
    related: ["cloud-infrastructure", "software-engineering", "managed-it-services"], caseStudies: ["government-modernization"], insights: ["government-it-modernization"],
    faqs: [
      { question: "Does compliance alignment guarantee certification?", answer: "No. Certification and legal compliance depend on applicable requirements, organizational controls and independent assessment where required." },
      { question: "Can Nova improve application security?", answer: "Yes, through scoped architecture and implementation reviews and remediation." },
      { question: "How are security priorities selected?", answer: "Based on asset sensitivity, exposure, operational impact and applicable requirements." },
    ],
  },
  {
    slug: "data-analytics", name: "Data & Analytics", descriptor: "Data engineering · BI · Reporting",
    h1: "Turn fragmented data into operational insight.",
    intro: "Nova helps organizations connect data sources, establish reliable reporting and build analytics systems that support informed decisions. We focus on data quality, traceability and useful business metrics.",
    title: "Data Engineering & Analytics Consulting | Nova IT Solutions",
    description: "Connect business data with data engineering, analytics, dashboards and operational reporting services from Nova IT Solutions.",
    assessmentService: "automation",
    challenges: ["Manual spreadsheets", "Inconsistent reporting", "Isolated data sources", "Limited visibility into operations"],
    offerings: ["Data engineering", "Data pipelines and integration", "Business intelligence", "Dashboards", "Operational reporting and data quality controls"],
    delivery: ["Define business questions and metric ownership", "Assess source systems", "Build validated pipelines and data models", "Deliver reporting", "Document definitions and refresh behavior"],
    deliverables: ["Data models", "Pipelines", "Dashboards", "Metric dictionaries", "Quality checks"],
    technologies: ["Python", "SQL", "PostgreSQL", "Power BI", "Suitable visualization tools"],
    industries: ["Operational performance reporting", "Resource planning", "Service delivery dashboards", "Administrative analytics"],
    related: ["ai-automation", "software-engineering", "digital-modernization"], caseStudies: ["cloud-infrastructure"], insights: [],
    faqs: [
      { question: "Can existing spreadsheets and systems be connected?", answer: "Often, depending on data access, format and quality." },
      { question: "What makes a dashboard useful?", answer: "Reliable data, agreed metric definitions and a clear connection to operational decisions." },
      { question: "Can reporting be automated?", answer: "Yes, when source access and refresh requirements support automated pipelines." },
    ],
  },
  {
    slug: "it-staffing-consulting", name: "IT Staffing & Consulting", descriptor: "Talent · Advisory · Delivery",
    h1: "Technical expertise aligned with your delivery needs.",
    intro: "Nova helps organizations address engineering capacity and technology planning needs through technical staffing and consulting. Engagements are shaped around required skills, project objectives and delivery responsibilities.",
    title: "IT Staffing & Technology Consulting | Nova IT Solutions",
    description: "Explore technical staff augmentation, engineering teams, architecture advisory and technology consulting from Nova IT Solutions.",
    assessmentService: "staffing",
    challenges: ["Skills gaps", "Constrained engineering capacity", "Unclear architecture decisions", "Delivery bottlenecks"],
    offerings: ["Technical staff augmentation", "Dedicated engineering teams", "Architecture advisory", "Technology consulting", "Technical project delivery"],
    delivery: ["Define roles and outcomes", "Agree engagement model and responsibilities", "Align technical standards", "Integrate with existing workflows", "Review progress and handover requirements"],
    deliverables: ["Role profiles", "Delivery plans", "Architecture recommendations", "Agreed project outputs"],
    technologies: ["Software engineering", "Cloud", "DevOps", "Data", "Automation disciplines selected for each engagement"],
    industries: ["Government contractors", "Enterprise delivery teams", "Organizations undertaking modernization"],
    related: ["software-engineering", "cloud-infrastructure", "digital-modernization"], caseStudies: [], insights: ["choose-it-consulting-firm"],
    faqs: [
      { question: "What is staff augmentation?", answer: "Adding technical capacity to an existing team while retaining the agreed management and delivery structure." },
      { question: "Can Nova support a defined project instead?", answer: "Yes, scope and delivery responsibilities can be agreed for a project-based engagement." },
      { question: "How are technical requirements established?", answer: "Through discussion of the existing environment, skills, deliverables and constraints." },
    ],
  },
  {
    slug: "digital-modernization", name: "Digital Modernization", descriptor: "Legacy systems · Transformation",
    h1: "Modernize critical systems without losing operational focus.",
    intro: "Nova helps organizations improve legacy technology and disconnected processes through practical, incremental modernization. We prioritize business continuity, integration and a clear path from current constraints to future capabilities.",
    title: "Legacy System & Digital Modernization | Nova IT Solutions",
    description: "Modernize legacy applications, integrate enterprise systems and improve business workflows with Nova's digital modernization services.",
    assessmentService: "modernization",
    challenges: ["Aging applications", "Unsupported dependencies", "Manual workflows", "Fragmented systems", "High-risk replacement projects"],
    offerings: ["Legacy application modernization", "Business process transformation", "Enterprise integration", "Technology assessments", "Modernization roadmaps"],
    delivery: ["Map current systems and dependencies", "Assess modernization options", "Prioritize incremental improvements", "Validate migration and coexistence", "Establish ongoing ownership"],
    deliverables: ["Current-state assessment", "Target architecture", "Prioritized roadmap", "Integration plan", "Migration acceptance criteria"],
    technologies: ["APIs", "Modern application frameworks", "Cloud services", "Data migration", "Automation tooling"],
    industries: ["Public-sector workflows", "Regulated business systems", "Enterprise back-office operations"],
    related: ["software-engineering", "cloud-infrastructure", "ai-automation"], caseStudies: ["government-modernization", "enterprise-modernization"], insights: ["government-it-modernization"],
    faqs: [
      { question: "Does modernization require replacing everything?", answer: "No. Integration, refactoring or incremental replacement may be more appropriate." },
      { question: "How is operational disruption reduced?", answer: "Through dependency assessment, staged delivery, testing and rollback planning." },
      { question: "Where should modernization begin?", answer: "With business-critical workflows, technical risks and a prioritized assessment of feasible improvements." },
    ],
  },
  {
    slug: "managed-it-services", name: "Managed IT Services", descriptor: "Monitoring · Maintenance · Support",
    h1: "Ongoing technology support for operational continuity.",
    intro: "Nova supports the ongoing maintenance and improvement of applications and infrastructure. We help organizations establish clear operational responsibilities, identify issues and maintain systems as business requirements evolve.",
    title: "Managed IT & Application Support Services | Nova IT Solutions",
    description: "Explore ongoing application maintenance, infrastructure monitoring, technical support and operational improvement with Nova IT Solutions.",
    assessmentService: "cloud",
    challenges: ["Unplanned maintenance", "Unclear system ownership", "Recurring issues", "Aging dependencies", "Limited operational visibility"],
    offerings: ["Application and infrastructure maintenance", "Monitoring", "Technical support", "Performance optimization", "Operational continuity planning"],
    delivery: ["Assess supported assets", "Agree scope, support hours and escalation procedures", "Establish monitoring and maintenance routines", "Track issues and improvements", "Review operational performance"],
    deliverables: ["Support scope", "Monitoring configuration", "Maintenance schedules", "Runbooks", "Operational reports"],
    technologies: ["Logging", "Monitoring", "Backup tooling", "CI/CD", "Infrastructure management appropriate to the environment"],
    industries: ["Enterprise applications", "Cloud workloads", "Business-critical digital platforms"],
    related: ["cloud-infrastructure", "cybersecurity-compliance", "software-engineering"], caseStudies: [], insights: [],
    faqs: [
      { question: "What is included in managed IT services?", answer: "The agreed scope may include monitoring, maintenance, technical support and ongoing improvements." },
      { question: "Is 24/7 support included?", answer: "Coverage and response commitments must be explicitly agreed; round-the-clock support is not implied by default." },
      { question: "Can Nova maintain existing applications?", answer: "Subject to assessment of the codebase, infrastructure, access and support requirements." },
    ],
  },
];

export const getCapability = (slug: string) => capabilities.find((capability) => capability.slug === slug);
