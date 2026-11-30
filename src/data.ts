// Single source of truth for all portfolio content (sourced from the resume).

export const profile = {
  name: "Poreddy Sri Charitha Reddy",
  short: "Charitha",
  title: "AI & ML Engineer",
  location: "Visakhapatnam, India",
  email: "poreddysricharithareddy11@gmail.com",
  linkedin: "https://www.linkedin.com/in/poreddy-sri-charitha-reddy-249653280/",
  github: "https://github.com/poreddysricharithareddy11",
  githubUser: "poreddysricharithareddy11",
  // Mirrors the repos pinned on the GitHub profile, in display order.
  // The public REST API can't read pins, so keep this in sync by hand.
  pinnedRepos: [
    "AI-Job-Portal",
    "PayWise-MERN-Application",
    "EDA-on-Retail-Sales-Data",
    "image-classification-for-food-processing",
    "JRA_Exam_Portal",
    "tfi-heroes",
  ],
  resume: "Charitha_Reddy_Resume.pdf",
  roles: [
    "AI Solutions Engineer",
    "RAG Chatbot Builder",
    "Workflow Automation Builder",
    "Data Analyst & Reporter",
    "AI-Assisted App Builder",
  ],
  pitch:
    "I build AI systems that do real work, like resume-matching engines, RAG chatbots and workflow automation. I turn data into analysis and reports, and I use AI tools like Claude, GPT and Antigravity IDE to build and ship applications fast.",
} as const;

export interface Stat {
  value: number;
  decimals: number;
  suffix: string;
  label: string;
}

export const stats: Stat[] = [
  { value: 9.13, decimals: 2, suffix: "", label: "B.Tech CGPA" },
  { value: 92.41, decimals: 2, suffix: "%", label: "Shortlisting accuracy" },
  { value: 3, decimals: 0, suffix: "", label: "Industry roles" },
  { value: 10, decimals: 1, suffix: "", label: "SSC CGPA" },
];

export interface Education {
  degree: string;
  school: string;
  period: string;
  score: string;
}

export const education: Education[] = [
  {
    degree: "B.Tech, CSE (AI & ML)",
    school: "GVP College of Engineering for Women",
    period: "2022 – 2026",
    score: "9.13",
  },
  {
    degree: "Intermediate (MPC), BIEAP",
    school: "Oxford VIT Jr College",
    period: "2020 – 2022",
    score: "9.6",
  },
  { degree: "SSC, AP", school: "Oxford School", period: "2019 – 2020", score: "10.0" },
];

export interface Experience {
  role: string;
  org: string;
  orgNote?: string;
  period: string;
  current?: boolean;
  points: string[];
  tags: string[];
}

export const experience: Experience[] = [
  {
    role: "Freelance AI Solutions Engineer",
    org: "Jayarama Associates",
    orgNote: "Civil Valuation Company",
    period: "Aug 2026 — Present",
    current: true,
    points: [
      "Designed and built application workflows that streamline civil valuation operations, automate repetitive tasks and make employees more productive.",
      "Built a RAG chatbot, an end-to-end secure messaging app, and location intelligence that retrieves addresses and PIN codes and analyses nearby civic amenities from geo-coordinates.",
    ],
    tags: ["RAG", "LLMs", "Workflow Automation", "Process Design", "Geo-Intelligence"],
  },
  {
    role: "System Engineer",
    org: "Lumora Systems",
    period: "Jun — Aug 2025",
    points: [
      "Built a web application for dental aligner solutions with a 4-member team, using AI tools to speed up development of the responsive interfaces.",
      "Hands-on with deployment, database management and team delivery workflows.",
    ],
    tags: ["AI-Assisted Dev", "Team of 4", "Deployment", "Databases"],
  },
  {
    role: "Data Analyst Intern",
    org: "Oasis Infobyte",
    period: "May — Jun 2024",
    points: [
      "Did data preprocessing, EDA and modelling (regression, classification, NLP, clustering) on the Play Store, Retail Sales and Twitter Sentiment datasets.",
      "Received a Letter of Recommendation for quality work delivered on deadline.",
    ],
    tags: ["Data Analysis", "Reporting", "Pandas", "SQL", "Seaborn"],
  },
];

export interface Project {
  id: string;
  name: string;
  tagline: string;
  kind: string;
  description: string;
  highlights: string[];
  stack: string[];
  repo?: string;
  live?: string;
  visual: "ats" | "payments" | "classifier" | "orbit" | "exam";
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: "jobportal",
    name: "AI Job Portal",
    tagline: "Hybrid resume analysis & job matching",
    kind: "NLP · FRM",
    description:
      "An AI-powered recruitment platform for recruiters and job seekers. It parses resumes with AI, matches candidates to jobs semantically, runs skill-gap analysis, and gives recruiters dashboards and application tracking.",
    highlights: [
      "Hybrid ATS engine: SBERT 50% + TF-IDF 30% + rule-based 20%",
      "Random Forest model: 92.41% shortlisting accuracy",
      "89.57% job recommendation accuracy",
    ],
    stack: ["Python", "SBERT", "TF-IDF", "Random Forest", "NLP", "MongoDB"],
    repo: "https://github.com/poreddysricharithareddy11/AI-Job-Portal",
    visual: "ats",
    featured: true,
  },
  {
    id: "paywise",
    name: "PayWise",
    tagline: "Online money transaction platform",
    kind: "Analysis · Reporting · Alerting",
    description:
      "A digital payment platform built with AI-assisted development. It handles UPI and phone transfers and live balances, and its analytics layer reports spending by category with interactive charts and alerts when limits are hit.",
    highlights: [
      "Category-wise spending analysis & charts",
      "Spending-limit alerts and transaction reports",
      "Deployed on Vercel · Render · MongoDB Atlas",
    ],
    stack: ["AI-Assisted Dev", "Analytics", "Reporting", "Alerts", "MongoDB Atlas", "Vercel"],
    repo: "https://github.com/poreddysricharithareddy11/PayWise-MERN-Application",
    live: "https://pay-wise-mern-application.vercel.app",
    visual: "payments",
  },
  {
    id: "diabetes",
    name: "Diabetes Prediction",
    tagline: "Early-stage risk screening with ML",
    kind: "ML Models · Algorithms",
    description:
      "A machine learning app that screens for early-stage diabetes, comparing Logistic Regression, SVM and Random Forest behind an interactive Streamlit UI to support healthcare decisions.",
    highlights: ["Logistic Regression vs SVM vs Random Forest", "Interactive Streamlit interface", "Built for accessible healthcare support"],
    stack: ["Python", "scikit-learn", "Streamlit", "Pandas"],
    repo: "https://github.com/poreddysricharithareddy11",
    visual: "classifier",
  },
  {
    id: "tfi",
    name: "TFI Heroes",
    tagline: "Animated hero reminder companion",
    kind: "Web · Desktop",
    description:
      "An animated reminder companion that ships as a web app and as a Windows desktop avatar that stays on top of other windows.",
    highlights: ["Web app + always-on-top desktop avatar", "Character animation", "Live on GitHub Pages"],
    stack: ["TypeScript", "Animation", "Desktop"],
    repo: "https://github.com/poreddysricharithareddy11/tfi-heroes",
    live: "https://poreddysricharithareddy11.github.io/tfi-heroes/",
    visual: "orbit",
  },
  {
    id: "jra",
    name: "JRA Exam Portal",
    tagline: "Proctored MCQ examination portal",
    kind: "Web App · Proctoring",
    description:
      "A proctored MCQ examination portal with separate admin and candidate logins, for running secure online assessments.",
    highlights: ["Admin & candidate roles", "Proctored test sessions", "MCQ authoring & scoring"],
    stack: ["Auth", "Proctoring", "Scoring"],
    repo: "https://github.com/poreddysricharithareddy11/JRA_Exam_Portal",
    visual: "exam",
  },
];

export type SkillGroup = "lang" | "ai" | "auto" | "tools" | "aitools";

export const skillGroups: Record<SkillGroup, { label: string; color: string }> = {
  ai: { label: "AI & Data", color: "#c8ff3d" },
  lang: { label: "Languages & DBs", color: "#a78bfa" },
  auto: { label: "Automation & Analytics", color: "#38bdf8" },
  tools: { label: "Tools & Platforms", color: "#fb7185" },
  aitools: { label: "AI Tools", color: "#fbbf24" },
};

export const skills: { name: string; group: SkillGroup; weight: number }[] = [
  { name: "Machine Learning", group: "ai", weight: 1 },
  { name: "NLP", group: "ai", weight: 0.95 },
  { name: "RAG Chatbots", group: "ai", weight: 0.95 },
  { name: "Statistics", group: "ai", weight: 0.8 },
  { name: "PySpark", group: "ai", weight: 0.6 },
  { name: "Hive", group: "ai", weight: 0.5 },
  { name: "SBERT", group: "ai", weight: 0.7 },
  { name: "Random Forest", group: "ai", weight: 0.65 },
  { name: "Python", group: "lang", weight: 1 },
  { name: "SQL", group: "lang", weight: 0.85 },
  { name: "MongoDB", group: "lang", weight: 0.8 },
  { name: "MySQL", group: "lang", weight: 0.65 },
  { name: "C", group: "lang", weight: 0.6 },
  { name: "R", group: "lang", weight: 0.55 },
  { name: "Workflow Automation", group: "auto", weight: 1 },
  { name: "Process Automation", group: "auto", weight: 0.85 },
  { name: "Data Analysis", group: "auto", weight: 0.95 },
  { name: "Reporting", group: "auto", weight: 0.85 },
  { name: "Dashboards", group: "auto", weight: 0.75 },
  { name: "Alerting", group: "auto", weight: 0.6 },
  { name: "EDA", group: "auto", weight: 0.8 },
  { name: "REST APIs", group: "auto", weight: 0.65 },
  { name: "GitHub", group: "tools", weight: 0.75 },
  { name: "Power BI", group: "tools", weight: 0.65 },
  { name: "Google Colab", group: "tools", weight: 0.6 },
  { name: "MongoDB Atlas", group: "tools", weight: 0.6 },
  { name: "VS Code", group: "tools", weight: 0.55 },
  { name: "Excel", group: "tools", weight: 0.5 },
  { name: "Claude", group: "aitools", weight: 0.95 },
  { name: "GPT", group: "aitools", weight: 0.9 },
  { name: "Antigravity IDE", group: "aitools", weight: 0.85 },
  { name: "AI-Assisted Dev", group: "aitools", weight: 0.9 },
];

export const aiTools: { name: string; use: string }[] = [
  { name: "Claude", use: "Coding, debugging, writing and RAG prototyping" },
  { name: "GPT", use: "Ideation, drafting and data tasks" },
  { name: "Antigravity IDE", use: "AI-first, agentic app development" },
];

export const leadership = [
  {
    title: "Class Representative",
    period: "2022 – 2026",
    text: "Coordinated between students and faculty, resolved academic issues and organised class activities.",
  },
  {
    title: "President, Mathematical Sciences Club",
    period: "2024 – 2025",
    text: "Led workshops, events and knowledge-sharing sessions.",
  },
  {
    title: "3rd Prize, Open Book Challenge",
    period: "College level",
    text: "Mathematics & Applications. Also attended the week-long “Statistics for ML” workshop at GVP-LIAS Club.",
  },
];

export const certifications = [
  "NPTEL · Problem Solving through C",
  "NPTEL · Applied Linear Algebra in AI-ML",
  "Forage · Data Analytics & Visualization",
  "HackerRank · Problem Solving",
  "LeetCode · Intro to Pandas",
  "LeetCode · SQL50",
  "Oasis Infobyte · Letter of Recommendation",
];
