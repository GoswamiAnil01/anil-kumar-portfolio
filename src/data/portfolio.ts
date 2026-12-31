export type SkillCategory = "frontend" | "backend" | "db" | "ai" | "devops";

export interface ArchLayer {
  id: string;
  label: string;
  short: string;
  full: string;
  desc: string;
  lat: number;
  lon: number;
  accent: "cyan" | "amber";
}

export interface ProjectItem {
  id: "taskflow" | "saas-admin" | "fullstack-saas" | "portfolio-site";
  indexLabel: string;
  categoryLabel: string;
  title: string;
  summary: string;
  modalKicker: string;
  modalDescription: string;
  highlights: string[];
  tags: string[];
  accent: "cyan" | "amber";
  repoUrl?: string;
}

export interface SkillItem {
  name: string;
  category: SkillCategory;
}

export const PROFILE = {
  name: "Anil Kumar",
  shortRole: "Full Stack & AI/ML",
  initials: "AK",
  location: "India",
  hourlyRate: "$20.00/hr",
  hourlyShort: "$20",
  availability: "30+ hrs/week",
  starterPrice: "$300",
  starterDelivery: "3-day delivery",
  headline: "Full-stack web apps engineered with Python, Next.js & AI/ML.",
  bio: "building scalable, high-performance applications from responsive UI/UX and backend APIs to applied AI/ML integrations, CI/CD pipelines, and cloud deployments.",
  upworkUrl: "https://www.upwork.com/freelancers/~0112b2f359df9f5c1d",
  catalogUrl:
    "https://www.upwork.com/services/product/development-it-a-high-performance-next-js-and-python-web-app-2114300950256148943",
  githubUrl: "https://github.com/GoswamiAnil01",
};

export const ARCH_LAYERS: ArchLayer[] = [
  {
    id: "frontend",
    label: "Next.js / React",
    short: "UI",
    full: "Next.js & React Frontend",
    desc: "TypeScript, responsive UI/UX, dashboards, and high-performance SSR/SPA apps.",
    lat: 0.42,
    lon: 0.35,
    accent: "cyan",
  },
  {
    id: "backend",
    label: "FastAPI / Django",
    short: "API",
    full: "Python Backend & APIs",
    desc: "FastAPI, Django, Node.js, and structured REST / GraphQL API services.",
    lat: -0.18,
    lon: 1.62,
    accent: "amber",
  },
  {
    id: "ai",
    label: "AI / ML",
    short: "AI",
    full: "Applied AI & ML Integration",
    desc: "TensorFlow, PyTorch, Hugging Face models, and OpenAI API workflows.",
    lat: 0.56,
    lon: 2.88,
    accent: "cyan",
  },
  {
    id: "db",
    label: "Databases",
    short: "Data",
    full: "Relational & NoSQL Data",
    desc: "PostgreSQL, MySQL, and MongoDB schema design and query optimization.",
    lat: -0.46,
    lon: 4.18,
    accent: "amber",
  },
  {
    id: "devops",
    label: "Cloud / CI/CD",
    short: "Cloud",
    full: "Docker, AWS/GCP & Cypress",
    desc: "Containerized deployments, CI/CD pipelines, Agile delivery, and E2E testing.",
    lat: 0.08,
    lon: 5.38,
    accent: "cyan",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "taskflow",
    indexLabel: "01",
    categoryLabel: "Productivity SaaS",
    title: "TaskFlow",
    summary:
      "Project management dashboard combining interactive Kanban task boards with synchronized schedule and calendar views.",
    modalKicker: "01 · Productivity Dashboard",
    modalDescription:
      "Project management dashboard featuring organized task boards and integrated calendar scheduling for clear day-to-day execution.",
    highlights: [
      "Kanban task board workflows with status columns and clean card hierarchy",
      "Synchronized calendar view for deadlines, milestones, and sprint planning",
      "Built for responsive desktop and mobile usability with clean UI/UX",
    ],
    tags: ["React / Next.js", "TypeScript", "REST API"],
    accent: "cyan",
    repoUrl: "https://github.com/GoswamiAnil01/taskflow-board",
  },
  {
    id: "saas-admin",
    indexLabel: "02",
    categoryLabel: "Analytics & Billing",
    title: "SaaS Admin Dashboard",
    summary:
      "Centralized operations interface covering usage analytics, user & role management, and subscription billing workflows.",
    modalKicker: "02 · Admin & Operations",
    modalDescription:
      "Operational control interface bringing analytics views, user management, and subscription billing into one cohesive admin workspace.",
    highlights: [
      "Structured KPI and analytics overview for tracking SaaS product metrics",
      "User management panels designed for clear roles, states, and quick lookup",
      "Billing management layout ready to connect with payment provider APIs",
    ],
    tags: ["Analytics", "User Management", "Billing"],
    accent: "amber",
  },
  {
    id: "fullstack-saas",
    indexLabel: "03",
    categoryLabel: "End-to-End Build",
    title: "Full-Stack SaaS Web App",
    summary:
      "Production-structured SaaS application pairing a type-safe Next.js frontend with scalable Python backend APIs and cloud-ready deployment.",
    modalKicker: "03 · End-to-End Architecture",
    modalDescription:
      "Full-stack SaaS web application combining Next.js and TypeScript on the frontend with scalable Python backend APIs.",
    highlights: [
      "Type-safe React / Next.js frontend paired with modular Python services (FastAPI / Django)",
      "Database-backed API architecture supporting PostgreSQL, MySQL, or MongoDB",
      "Dockerized deployment path aligned with CI/CD, AWS/GCP, and Cypress testing",
    ],
    tags: ["Next.js", "TypeScript", "Python"],
    accent: "cyan",
  },
  {
    id: "portfolio-site",
    indexLabel: "04",
    categoryLabel: "Responsive Showcase",
    title: "Modern Personal Portfolio Website",
    summary:
      "High-contrast, responsive portfolio crafted for developers and freelancers to convert visitors into qualified client inquiries.",
    modalKicker: "04 · Personal Branding",
    modalDescription:
      "Responsive, high-contrast personal portfolio template engineered for developers and freelancers to showcase projects and drive client inquiries.",
    highlights: [
      "Mobile-first layout with clean visual hierarchy and smooth micro-interactions",
      "Structured project showcase, skills breakdown, and direct contact CTA flow",
      "Fast-loading architecture suited for Next.js deployment and SEO clarity",
    ],
    tags: ["Responsive UI/UX", "Next.js / React", "Performance"],
    accent: "amber",
  },
];

export const CAPABILITIES = [
  {
    kicker: "01 · Web & Full Stack",
    title: "Scalable Web Apps",
    desc: "High-performance frontends and backend services built with Python, JavaScript, TypeScript, React.js, Next.js, Django, and FastAPI.",
    stack: "Next.js · React · FastAPI · Django",
    accent: "cyan" as const,
  },
  {
    kicker: "02 · AI / ML Integration",
    title: "Intelligent Product Features",
    desc: "Data-driven capabilities embedded directly into web apps using TensorFlow, PyTorch, Hugging Face models, and the OpenAI API.",
    stack: "PyTorch · TensorFlow · Hugging Face",
    accent: "amber" as const,
  },
  {
    kicker: "03 · Infrastructure & QA",
    title: "Production Reliability",
    desc: "REST/GraphQL API design, relational & NoSQL databases, Docker containers, AWS/GCP hosting, CI/CD pipelines, and Cypress testing.",
    stack: "Docker · AWS/GCP · CI/CD · Cypress",
    accent: "cyan" as const,
  },
];

export const SKILLS: SkillItem[] = [
  { name: "React", category: "frontend" },
  { name: "Next.js", category: "frontend" },
  { name: "TypeScript", category: "frontend" },
  { name: "JavaScript", category: "frontend" },
  { name: "Python", category: "backend" },
  { name: "FastAPI", category: "backend" },
  { name: "Django", category: "backend" },
  { name: "Node.js", category: "backend" },
  { name: "REST / GraphQL", category: "backend" },
  { name: "PostgreSQL", category: "db" },
  { name: "MySQL", category: "db" },
  { name: "MongoDB", category: "db" },
  { name: "TensorFlow", category: "ai" },
  { name: "PyTorch", category: "ai" },
  { name: "Hugging Face", category: "ai" },
  { name: "OpenAI API", category: "ai" },
  { name: "Docker", category: "devops" },
  { name: "AWS / GCP", category: "devops" },
  { name: "CI / CD", category: "devops" },
  { name: "Cypress", category: "devops" },
];

export const SKILL_FILTERS: { id: "all" | SkillCategory; label: string }[] = [
  { id: "all", label: `All (${SKILLS.length})` },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend & APIs" },
  { id: "db", label: "Databases" },
  { id: "ai", label: "AI / ML" },
  { id: "devops", label: "DevOps & QA" },
];

export const EXPERIENCE = [
  {
    period: "Jan 2025 – Present",
    badge: "Current Role",
    role: "Software Engineer",
    company: "AI Code Craft",
    summary:
      "Developing modern full-stack software and applied AI-assisted workflows across Python backends, React/Next.js interfaces, and production cloud deployments.",
    accent: "cyan" as const,
  },
  {
    period: "Jan 2024 – Dec 2024",
    badge: "1 Year",
    role: "Full Stack Engineer",
    company: "Bangaree Infotech Solutions",
    summary:
      "Delivered end-to-end web application features spanning frontend UI, RESTful APIs, relational/NoSQL databases, and agile engineering sprints.",
    accent: "amber" as const,
  },
];

export const EDUCATION = [
  {
    level: "Postgraduate Degree",
    title: "MSc (IT) — Information Technology",
    school: "Lovely Professional University",
    accent: "cyan" as const,
  },
  {
    level: "Postgraduate Degree",
    title: "MCA — Master of Computer Applications",
    school: "Lovely Professional University",
    accent: "amber" as const,
  },
];

export const LANGUAGES = [
  { name: "English", level: "Fluent" },
  { name: "Hindi", level: "Native / Bilingual" },
  { name: "Punjabi (Panjabi)", level: "Native / Bilingual" },
];

export const ENGAGEMENT_OPTIONS = [
  {
    label: "$300 Starter App",
    value: "a Next.js & Python web app ($300 starter tier)",
  },
  {
    label: "Hourly · $20/hr",
    value: "an hourly full-stack build ($20/hr)",
  },
  {
    label: "AI / ML Integration",
    value: "AI/ML API & LLM integration",
  },
  {
    label: "Contract-to-Hire",
    value: "a contract-to-hire full-stack role",
  },
];
