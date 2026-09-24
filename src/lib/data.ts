/**
 * Single source of truth for every fact shown on the site.
 * Everything here comes from Pavan Kumar SG's résumé (eBay PM / ATS version).
 * Do not add projects, metrics, links or credentials that are not on the résumé.
 */

export const profile = {
  name: "Pavan Kumar SG",
  shortName: "Pavan",
  role: "Product Manager",
  positioning:
    "Product Manager who builds enterprise workflow and case-management systems, owns the business they serve, and works hands-on across product, data, CRM, automation, and AI.",
  themes: ["Product", "Systems", "Business"],
  location: "Bengaluru / India",
  email: "reachpavan02@gmail.com",
  phone: "+91-9739939912",
  phoneHref: "tel:+919739939912",
  linkedin: "linkedin.com/in/pavan-kumar-88b701b7",
  linkedinHref: "https://www.linkedin.com/in/pavan-kumar-88b701b7",
  taskora: "pavan-pm-portfolio.github.io/taskora",
  taskoraHref: "https://pavan-pm-portfolio.github.io/taskora",
  resumePath: "/resume/Pavan-Kumar-SG-Resume.pdf",
} as const;

export const navItems = [
  { id: "about", label: "About" },
  { id: "products", label: "Products" },
  { id: "experience", label: "Experience" },
  { id: "systems", label: "Systems" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

export type NavId = (typeof navItems)[number]["id"];

export const telemetry = [
  { code: "T-01", value: 8, prefix: "", suffix: "+", unit: "YRS", label: "Product + Business" },
  { code: "T-02", value: 1, prefix: "₹", suffix: "Cr+", unit: "MoM", label: "Monthly Category Revenue" },
  { code: "T-03", value: 40, prefix: "₹", suffix: "L+", unit: "MoM", label: "Reactivation / Month" },
  { code: "T-04", value: 196, prefix: "", suffix: "K", unit: "ROWS", label: "CRM Row Reconciliation" },
  { code: "T-05", value: 15, prefix: "", suffix: "+", unit: "PPL", label: "Team Members Led" },
] as const;

export const aboutPanel = [
  { key: "Role", value: "Product Manager" },
  { key: "Focus", value: "Workflow / Case Management / CRM" },
  { key: "Build Mode", value: "0 → 1" },
  { key: "Business", value: "P&L / GTM / Growth" },
] as const;

export const domains = ["Product", "Data", "CRM", "Workflow", "Business", "AI"] as const;

export const progression = [
  { step: "01", label: "Contact-centre floor", note: "Cases worked end to end" },
  { step: "02", label: "Business ownership", note: "Category P&L at Edureka" },
  { step: "03", label: "Product strategy", note: "Growth advisory" },
  { step: "04", label: "Product / system building", note: "Workflow, CRM, AI" },
] as const;

/** Section 34 — the core differentiator, oldest → newest. */
export const trajectory = [
  { name: "Concentrix", tag: "Case management from the agent's side" },
  { name: "Edureka", tag: "P&L + GTM + revenue ownership" },
  { name: "edBuddy Pro", tag: "Business digital transformation" },
  { name: "Chat IQ", tag: "Internal operations + CRM integration" },
  { name: "EHS Workforce", tag: "Enterprise workflow + case management" },
  { name: "Taskora", tag: "Solo product building" },
] as const;

export type Product = {
  index: string;
  name: string;
  category: string;
  thesis: string;
  capabilities: string[];
  meta?: { key: string; value: string }[];
  url?: { label: string; href: string };
};

export const products: Product[] = [
  {
    index: "01",
    name: "Taskora",
    category: "Operational Work Management",
    thesis: "Solo product building",
    capabilities: [
      "Boards",
      "Epics",
      "Sprints",
      "Tickets",
      "QA",
      "Test-case tracking",
      "Deployment logs",
      "Time logs",
      "Analytics",
      "Field-level permissions",
      "Database-enforced row-level security",
    ],
    meta: [
      { key: "Technology", value: "Supabase" },
      { key: "Built", value: "Solo" },
      { key: "Status", value: "Live" },
    ],
    url: { label: "pavan-pm-portfolio.github.io/taskora", href: "https://pavan-pm-portfolio.github.io/taskora" },
  },
  {
    index: "02",
    name: "EHS Workforce",
    category: "Enterprise Workflow / Case Management",
    thesis: "Enterprise workflow + case management",
    capabilities: [
      "Ticketing hub",
      "Lifecycle stages",
      "Routing",
      "SSO",
      "Role-based access",
      "Row-level security",
      "Supabase",
      "Operational workflows",
    ],
  },
  {
    index: "03",
    name: "Chat IQ",
    category: "Live Operations / Customer Support",
    thesis: "Internal operations + CRM integration",
    capabilities: [
      "In-house live-chat platform",
      "Replaced Tawk and Zoho SalesIQ",
      "Bot admin panel",
      "Visual flow builder",
      "Zoho CRM OAuth integration",
    ],
  },
  {
    index: "04",
    name: "edBuddy Pro",
    category: "Digital Education Platform",
    thesis: "Business digital transformation",
    capabilities: [
      "Premium website / course platform",
      "CRM",
      "Finance",
      "Operations boards",
      "Internal system of record",
      "AI-powered LMS in build",
    ],
  },
];

export const systemFlow = [
  { id: "user", label: "User", caps: ["Role-Based Access"] },
  { id: "workflow", label: "Workflow", caps: ["Routing", "Auditable States"] },
  { id: "case", label: "Case / Ticket", caps: ["Routing", "Auditable States", "Role-Based Access"] },
  { id: "lifecycle", label: "Lifecycle", caps: ["Auditable States"] },
  { id: "crm", label: "CRM", caps: ["CRM Integrations", "Data Models"] },
  { id: "data", label: "Data", caps: ["Data Models", "Row-Level Security"] },
  { id: "reporting", label: "Reporting", caps: ["Dashboards"] },
  { id: "ai", label: "AI", caps: ["AI"] },
] as const;

export const systemCapabilities = [
  "Role-Based Access",
  "Row-Level Security",
  "Auditable States",
  "Routing",
  "CRM Integrations",
  "Data Models",
  "Dashboards",
  "AI",
] as const;

export type ExpFilter = "all" | "product" | "business" | "operations";

export type Experience = {
  period: string;
  company: string;
  title: string;
  tags: Exclude<ExpFilter, "all">[];
  summary?: string;
  progression?: string[];
  metrics?: string[];
  highlights?: string[];
};

export const experience: Experience[] = [
  {
    period: "2018 — 2019",
    company: "Concentrix",
    title: "Technical Services Specialist",
    tags: ["operations"],
    summary:
      "Worked cases inside a contact centre and handled customer issues end to end through a case-management system.",
  },
  {
    period: "2019 — 2025",
    company: "Edureka",
    title: "Business Manager / Category, Operations & P&L",
    tags: ["business", "operations"],
    progression: ["Inside Sales Manager", "Senior Team Lead", "Associate Business Manager", "Business Manager"],
    metrics: [
      "₹1Cr+ MoM",
      "₹5Cr+ lifetime",
      "₹40L+ MoM reactivation",
      "85% net profit",
      "Zero marketing spend",
      "15+ team members",
    ],
  },
  {
    period: "2025",
    company: "Institute of Product Leadership",
    title: "Manager — Sr. Business Consultant",
    tags: ["product", "business"],
    summary: "Product strategy and growth advisory.",
  },
  {
    period: "2025 — Present",
    company: "EduHubSpot",
    title: "Product Manager",
    tags: ["product", "operations"],
    highlights: [
      "EHS Workforce",
      "Chat IQ",
      "Zoho CRM",
      "196K-row reconciliation",
      "73,920 deal links resolved",
      "Power BI",
      "Pulse",
      "Website replatform",
      "PRDs / PRFAQs",
      "Mobile LMS",
      "Microsoft 365 migration",
    ],
  },
];

export const impact = [
  { value: "₹1Cr+", label: "Monthly category revenue" },
  { value: "₹5Cr+", label: "Lifetime revenue" },
  { value: "₹40L+", label: "Monthly reactivation category" },
  { value: "85%", label: "Net profit" },
  { value: "₹0", label: "Marketing spend" },
  { value: "15+", label: "Team members" },
] as const;

export const education = [
  { code: "EDU-01", program: "PG Program in Product Management", school: "IIM Ranchi", detail: "May 2026 — May 2027" },
  { code: "EDU-02", program: "Bachelor of Computer Applications", school: "Amity University Online", detail: "Computer Science" },
] as const;

export type Certification = {
  name: string;
  short: string;
  issuer: string;
  credentialId: string;
  issued: string;
  validThrough: string;
};

export const certifications: Certification[] = [
  {
    name: "Certified ScrumMaster",
    short: "CSM",
    issuer: "Scrum Alliance",
    credentialId: "001677089",
    issued: "Aug 2024",
    validThrough: "Aug 2026",
  },
];

export const skills = [
  {
    group: "Product",
    items: ["PRDs", "PR/FAQs", "Roadmapping", "Requirements", "Product Discovery", "Success Metrics", "A/B Testing"],
  },
  { group: "Analytics", items: ["Power BI", "Funnel Analysis", "Cohort Analysis"] },
  {
    group: "Technical Build",
    items: ["Supabase", "Firebase", "REST APIs", "SSO", "Role-Based Access", "Row-Level Security"],
  },
  { group: "CRM", items: ["Zoho CRM", "CRM Integrations", "Lifecycle Management"] },
  { group: "Tools", items: ["GitHub", "Jira", "Notion", "Figma"] },
  {
    group: "AI",
    items: ["Claude", "ChatGPT", "LLMs", "Prompt Design", "AI-assisted Prototyping", "AI-assisted Delivery"],
  },
] as const;

export const aiLayer = [
  { code: "AI-01", title: "LLMs in production", body: "Language models used inside live operational products." },
  { code: "AI-02", title: "Prompt design", body: "Prompts specified, tested and iterated like any other product surface." },
  { code: "AI-03", title: "AI-assisted prototyping", body: "Moving from requirement to working prototype faster." },
  { code: "AI-04", title: "AI-assisted delivery", body: "AI in the build-and-ship loop, from spec to release." },
  { code: "AI-05", title: "AI in operational products", body: "AI applied where workflows, cases and CRM data already live." },
] as const;
