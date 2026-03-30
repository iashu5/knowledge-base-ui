import { Article, Category } from "../types";

const AUTHORS = [
  { name: "Alex Morgan",   avatar: "", initials: "AM" },
  { name: "Sarah Chen",    avatar: "", initials: "SC" },
  { name: "James Okafor",  avatar: "", initials: "JO" },
  { name: "Priya Sharma",  avatar: "", initials: "PS" },
  { name: "Lena Müller",   avatar: "", initials: "LM" },
];

export const MOCK_ARTICLES: Article[] = [
  {
    id: "1",
    title: "Getting Started with the Developer Portal",
    description:
      "A complete onboarding guide for new engineers. Covers environment setup, repo access, CI/CD pipelines, and coding standards.",
    category: "Engineering",
    author: AUTHORS[0],
    tags: ["onboarding", "setup", "ci-cd"],
    views: 1420,
    updatedAt: "2025-03-20",
    pinned: true,
  },
  {
    id: "2",
    title: "Design System: Colors & Typography",
    description:
      "Official token reference for our Figma design system. Includes primary palette, spacing scale, and type ramp guidelines.",
    category: "Design",
    author: AUTHORS[1],
    tags: ["design-system", "tokens", "figma"],
    views: 980,
    updatedAt: "2025-03-18",
    pinned: true,
  },
  {
    id: "3",
    title: "Product Roadmap Q2 2025",
    description:
      "Strategic priorities and key milestones for Q2. Covers growth initiatives, platform stability work, and new feature launches.",
    category: "Product",
    author: AUTHORS[2],
    tags: ["roadmap", "strategy", "q2"],
    views: 763,
    updatedAt: "2025-03-15",
  },
  {
    id: "4",
    title: "How We Run Engineering Sprints",
    description:
      "Sprint ceremony runbook: planning, daily stand-ups, reviews, and retrospectives. Includes templates for Jira tickets.",
    category: "Engineering",
    author: AUTHORS[0],
    tags: ["agile", "sprint", "process"],
    views: 612,
    updatedAt: "2025-03-10",
  },
  {
    id: "5",
    title: "Brand Voice & Messaging Guide",
    description:
      "How we talk to customers. Writing principles, tone examples, words to avoid, and approved messaging for key personas.",
    category: "Marketing",
    author: AUTHORS[3],
    tags: ["brand", "copy", "tone"],
    views: 541,
    updatedAt: "2025-03-08",
  },
  {
    id: "6",
    title: "Employee Benefits Overview 2025",
    description:
      "A summary of health, dental, vision, 401(k) matching, parental leave, and other perks available to full-time employees.",
    category: "HR",
    author: AUTHORS[4],
    tags: ["benefits", "hr", "perks"],
    views: 489,
    updatedAt: "2025-03-01",
  },
  {
    id: "7",
    title: "API Rate Limiting & Best Practices",
    description:
      "How our API gateway enforces limits, how to implement retry logic with exponential back-off, and how to request quota increases.",
    category: "Engineering",
    author: AUTHORS[0],
    tags: ["api", "rate-limit", "backend"],
    views: 447,
    updatedAt: "2025-02-28",
  },
  {
    id: "8",
    title: "Budget Planning for Team Leads",
    description:
      "Step-by-step guide for submitting annual budget requests, headcount justification templates, and approval workflows.",
    category: "Finance",
    author: AUTHORS[2],
    tags: ["budget", "finance", "planning"],
    views: 312,
    updatedAt: "2025-02-20",
  },
  {
    id: "9",
    title: "Figma to Code: Handoff Checklist",
    description:
      "Ensure every design is developer-ready. Covers naming conventions, component variants, spacing annotations, and export settings.",
    category: "Design",
    author: AUTHORS[1],
    tags: ["figma", "handoff", "components"],
    views: 298,
    updatedAt: "2025-02-15",
  },
];

export const CATEGORIES: Category[] = [
  "Engineering",
  "Design",
  "Product",
  "Marketing",
  "HR",
  "Finance",
  "General",
];

export const CATEGORY_COLORS: Record<Category, { bg: string; text: string }> = {
  Engineering: { bg: "bg-blue-100",   text: "text-blue-700" },
  Design:      { bg: "bg-pink-100",   text: "text-pink-700" },
  Product:     { bg: "bg-purple-100", text: "text-purple-700" },
  Marketing:   { bg: "bg-amber-100",  text: "text-amber-700" },
  HR:          { bg: "bg-green-100",  text: "text-green-700" },
  Finance:     { bg: "bg-teal-100",   text: "text-teal-700" },
  General:     { bg: "bg-gray-100",   text: "text-gray-700" },
};
