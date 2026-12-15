// Everything Lavanya-specific lives here, so updating the site means editing
// this one file. Components only read from it.

export const profile = {
  firstName: "Lavanya",
  lastName: "Thakre",
  role: "Health Data Analyst",
  location: "Melbourne, VIC — Australia",
  timezone: "Australia/Melbourne",
  email: "lavanyathakre0218@gmail.com",
  // Web3Forms access key for the contact form (get one free at web3forms.com
  // with the email above). It is meant to be public, so it is safe here.
  contactFormKey: "2eeb51e4-3df2-425b-a7ea-e16e7bd56e66",
  linkedin: "https://www.linkedin.com/in/lavanya-thakre/",
  status: "Open to health data roles",
  intro:
    "Health data analyst. I turn messy, high-governance data into dashboards people can actually trust. Biotech roots, a Master of Data Science from Monash, and a soft spot for cats and long books.",
  summary:
    "Health Data Analyst combining a Master of Data Science from Monash University with a foundational B.Sc. in Biotechnology. Hands-on experience across data collection, automated ETL pipelines and executive BI reporting, alongside high-governance data auditing and Agile business analysis. Proven record of turning fragmented datasets into decision-ready Power BI dashboards, and of bridging technical data infrastructure with clinical, research and operational workflows.",
};

export type Stop = { kind: "Study" | "Work" | "Award"; title: string; meta: string };

export type Chapter = {
  id: string;
  number: string;
  coords: string;
  place: string;
  kicker: string;
  body: string;
  stops: Stop[];
};

export const chapters: Chapter[] = [
  {
    id: "chapter-1",
    number: "01",
    coords: "21.15°N 79.09°E",
    place: "Nagpur",
    kicker: "Roots",
    body: "Where the curiosity started: cells, sequences, lab notebooks, and the first hint that biology is really a data problem in a lab coat.",
    stops: [
      {
        kind: "Study",
        title: "Bachelor of Science in Biotechnology",
        meta: "RTM Nagpur University · India",
      },
    ],
  },
  {
    id: "chapter-2",
    number: "02",
    coords: "37.91°S 145.13°E",
    place: "Monash",
    kicker: "The plot thickens",
    body: "A Master of Data Science, where the biology met Python, SQL and R: SARS-CoV-2 proteomes, RNA-seq pipelines, and a Best Project Award along the way.",
    stops: [
      {
        kind: "Study",
        title: "Master of Data Science",
        meta: "Monash University · Melbourne",
      },
      {
        kind: "Award",
        title: "Best Project Award: Sustainapet",
        meta: "Monash University · 2024 – 2025",
      },
    ],
  },
  {
    id: "chapter-3",
    number: "03",
    coords: "37.81°S 144.96°E",
    place: "Melbourne",
    kicker: "2025 – Now",
    body: "Freelance business and data analysis, then Polynize: first building the reporting, now shaping the data strategy behind it.",
    stops: [
      {
        kind: "Work",
        title: "Data Strategy Consultant",
        meta: "Polynize · Sep 2026 – Present",
      },
      {
        kind: "Work",
        title: "Business Data Analyst",
        meta: "Polynize · Jul 2026 – Sep 2026",
      },
      {
        kind: "Work",
        title: "Freelance Business & Data Analyst",
        meta: "Project-based · Dec 2025 – Present",
      },
    ],
  },
];

export type Role = {
  company: string;
  title: string;
  dates: string;
  place: string;
  bullets: string[];
};

export const experience: Role[] = [
  {
    company: "Polynize",
    title: "Data Strategy Consultant",
    dates: "Sep 2026 – Present",
    place: "Melbourne",
    bullets: [
      "Partner with senior leadership to design and execute enterprise data strategy across 3 core business units, defining reporting priorities, governance rules and analytical use cases.",
      "Evaluate end-to-end data ingestion pipelines, establishing validation protocols that improved data integrity by 25% and reduced pipeline processing errors by 40%.",
      "Shape the organisational data roadmap by prioritising 12 key analytics initiatives on business value, feasibility and technical readiness.",
    ],
  },
  {
    company: "Polynize",
    title: "Business Data Analyst",
    dates: "Jul 2026 – Sep 2026",
    place: "Melbourne",
    bullets: [
      "Engineered automated reporting workflows on proprietary platform data, cutting executive query response times by 20%.",
      "Built and maintained end-to-end Power BI reporting pipelines, automating daily refresh schedules for 50+ key performance indicators.",
      "Led 15+ stakeholder discovery sessions to turn organisational goals into Jira user stories, delivering 100% of planned features across 6 Agile sprints.",
      "Benchmarked internal operational metrics against industry standards, identifying the top 3 performance bottlenecks to guide resource allocation.",
    ],
  },
  {
    company: "Freelance",
    title: "Business & Data Analyst",
    dates: "Dec 2025 – Present",
    place: "Melbourne",
    bullets: [
      "Clinical and operational workflow restructuring: AS-IS vs. TO-BE process mapping and root-cause analysis that reduced process latency by 30% and eliminated data discrepancies across 4 departments.",
      "Data modelling and margin analysis: cleaned, structured and queried 50,000+ transactional records in SQL and Excel, helping leadership optimise pricing and lift gross margins by 12%.",
      "Systems evaluation and UAT: documented business requirements and acceptance criteria for platform upgrades, running UAT across 3 release cycles with a 98% first-pass defect resolution rate.",
    ],
  },
];

export const stats = [
  { value: "40%", label: "fewer pipeline processing errors" },
  { value: "25%", label: "lift in data integrity" },
  { value: "50+", label: "KPIs on automated daily refresh" },
  { value: "98%", label: "first-pass UAT defect resolution" },
];

export type Project = {
  id: string;
  title: string;
  role: string;
  when?: string;
  badge?: string;
  summary: string;
  points: string[];
  tags: string[];
  art: "leaf" | "volcano" | "dashboard";
};

export const projects: Project[] = [
  {
    id: "sustainapet",
    title: "Sustainapet",
    role: "Lead Data Analyst & Requirements Lead",
    when: "Monash University · 2024 – 2025",
    badge: "Best Project Award",
    summary:
      "An environmental health platform built on complex emissions data, where every number had to reconcile before it reached a screen.",
    points: [
      "Ingested, validated and reconciled complex environmental and emissions datasets in Python and SQL, with strict integrity constraints.",
      "Owned the Jira backlog: user stories, acceptance criteria and workflow diagrams for the dev team.",
      "Ran UAT cycles, logging defects and verifying features against benchmark data.",
    ],
    tags: ["Python", "SQL", "Jira", "UAT"],
    art: "leaf",
  },
  {
    id: "omics",
    title: "SARS-CoV-2 Proteome & Translatome",
    role: "Data Analyst",
    when: "Monash University",
    summary:
      "What does a virus change inside a cell, and when? A time-course look at 6,400+ proteins across four timepoints.",
    points: [
      "Quantified viral protein expression and host differential expression in R with volcano plots, heatmaps and fold-change / p-value thresholds.",
      "Compared proteome (6,400+ proteins) against translatome (2,700+ proteins) to separate what's made from what's kept.",
    ],
    tags: ["R", "Proteomics", "Differential expression"],
    art: "volcano",
  },
  {
    id: "aviation",
    title: "Aviation Incident & Risk Dashboard",
    role: "Risk & Performance BI Analyst",
    summary:
      "A high-reliability risk dashboard: aviation safety data modelled the way clinical safety metrics should be.",
    points: [
      "Cleaned and normalised 6 disparate datasets (10,000+ safety records) with Python and Power Query.",
      "Built a star-schema model in Power BI with DAX for KPI scorecards, trend aggregations and drill-throughs.",
      "Surfaced recurring operational root causes in an audit-ready executive view.",
    ],
    tags: ["Power BI", "DAX", "Star schema", "Python"],
    art: "dashboard",
  },
];

export const moreProjects = [
  {
    title: "NSP4 Host Interactome",
    summary: "AP-MS data processed in MSFragger, filtered against EGFP controls, then GO enrichment.",
    tags: "MSFRAGGER · GO ENRICHMENT",
  },
  {
    title: "RNA-seq Pipeline: C. elegans",
    summary: "Alignment to differential expression for gamma-irradiated worms, with tools benchmarked side by side.",
    tags: "R · RNA-SEQ",
  },
  {
    title: "Clinical Workflow Restructuring",
    summary: "AS-IS / TO-BE mapping and root-cause analysis across 4 departments: 30% less process latency.",
    tags: "PROCESS MAPPING · RCA",
  },
  {
    title: "Pricing & Margin Analysis",
    summary: "50,000+ transactional records in SQL and Excel behind a 12% gross-margin improvement.",
    tags: "SQL · EXCEL",
  },
];

export const toolkit = [
  {
    group: "Data & modelling",
    items: ["SQL", "Python (Pandas, NumPy)", "R", "Power BI", "DAX", "Power Query", "Star schema", "Advanced Excel", "EDA"],
  },
  {
    group: "Clinical data & governance",
    items: ["REDCap", "EMR", "Medical record review", "Clinical data collection", "Data integrity auditing", "Risk & quality reporting", "Root cause analysis"],
  },
  {
    group: "Delivery & BA",
    items: ["Agile / Scrum", "Requirements elicitation", "User stories & AC", "UAT", "AS-IS / TO-BE mapping", "Jira", "Confluence"],
  },
];

export const certifications = [
  "SQL for Data Science (Coursera)",
  "Jira Fundamentals (Atlassian)",
  "Business Analysis Foundations (LinkedIn)",
  "Microsoft AI Agents",
];

export const education = [
  { degree: "Master of Data Science", school: "Monash University, Melbourne" },
  { degree: "Bachelor of Science in Biotechnology", school: "RTM Nagpur University, India" },
];

// Add books here and an "On the nightstand" shelf appears in the
// Off the clock section. Leave it empty to hide the shelf.
export const currentlyReading: { title: string; author: string }[] = [];
