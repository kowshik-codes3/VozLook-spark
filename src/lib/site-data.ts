import {
  Code2,
  Smartphone,
  Sparkles,
  PenTool,
  Camera,
  Film,
  Layout,
  Megaphone,
  type LucideIcon,
} from "lucide-react";

export interface Service {
  title: string;
  description: string;
  long: string;
  Icon: LucideIcon;
}

export const services: Service[] = [
  {
    title: "Web Development",
    description:
      "High-performance websites engineered for speed, scale and conversion.",
    long:
      "From marketing sites to complex platforms — we build with React, TypeScript and modern tooling so your product feels fast, stays stable and ranks well.",
    Icon: Code2,
  },
  {
    title: "App Development",
    description:
      "Native-feeling mobile and web apps with elegant interaction design.",
    long:
      "Cross-platform apps with thoughtful UX, robust state, and shipping pipelines tuned for iteration speed.",
    Icon: Smartphone,
  },
  {
    title: "Brand Identity",
    description:
      "Distinct visual systems that make ambitious brands unforgettable.",
    long:
      "Strategy, naming direction, logo, type, color and a full toolkit so your brand stays consistent everywhere it shows up.",
    Icon: Sparkles,
  },
  {
    title: "Graphic Design",
    description:
      "Editorial-grade graphics for campaigns, social and print collateral.",
    long:
      "Posters, decks, packaging, social systems and launch assets — designed with craft, shipped on time.",
    Icon: PenTool,
  },
  {
    title: "Photography",
    description:
      "Cinematic photography for products, people and spaces with intent.",
    long:
      "Direction, set, light and post — a complete service that protects your brand and produces assets you'll use for years.",
    Icon: Camera,
  },
  {
    title: "Video Editing",
    description:
      "Story-led edits for brand films, campaigns, reels and product launches.",
    long:
      "From a single hero film to a year-long content engine — paced, colored and sound-designed to land.",
    Icon: Film,
  },
  {
    title: "UI/UX Design",
    description:
      "Interface design that turns complex products into delightful experiences.",
    long:
      "Research, IA, flows, prototypes and component systems — handed off in design tokens your engineers will love.",
    Icon: Layout,
  },
  {
    title: "Digital Marketing",
    description:
      "Performance and brand marketing that compounds month over month.",
    long:
      "SEO foundations, paid acquisition, lifecycle and content — connected so every channel pulls in the same direction.",
    Icon: Megaphone,
  },
];

export interface Project {
  title: string;
  category: string;
  description: string;
  gradient: string;
  accent: string;
  tags: string[];
}

export const projects: Project[] = [
  {
    title: "VozMediQ AI",
    category: "Product · Healthcare",
    description:
      "An AI assistant that translates dense medical reports into clear, patient-friendly summaries — designed with clinicians for trust.",
    gradient: "linear-gradient(135deg,#7b2ff7,#00d9ff)",
    accent: "rgba(123,47,247,0.45)",
    tags: ["Web App", "AI", "Healthcare"],
  },
  {
    title: "Maison Noir — Luxury Restaurant",
    category: "Brand Identity · Hospitality",
    description:
      "A complete identity, menu system and digital presence for a fine-dining concept rooted in modern French cuisine.",
    gradient: "linear-gradient(135deg,#1a0e2a,#7b2ff7 60%,#ffd700)",
    accent: "rgba(255,215,0,0.35)",
    tags: ["Identity", "Print", "Web"],
  },
  {
    title: "Northwind Capital — Corporate Site",
    category: "Web Development · Finance",
    description:
      "A confident, conversion-focused website for a boutique investment firm — built on a fast, accessible foundation.",
    gradient: "linear-gradient(135deg,#0c2340,#2d8a9e)",
    accent: "rgba(0,217,255,0.35)",
    tags: ["Website", "Finance", "CMS"],
  },
  {
    title: "Ada Reyes — Photography Portfolio",
    category: "Portfolio · Creator",
    description:
      "An editorial portfolio that puts the work first — quiet typography, generous whitespace, immersive case studies.",
    gradient: "linear-gradient(135deg,#171717,#3a3a3a,#7b2ff7)",
    accent: "rgba(176,123,255,0.35)",
    tags: ["Portfolio", "Editorial"],
  },
  {
    title: "Helix — Business Dashboard",
    category: "Product · SaaS",
    description:
      "A real-time operations dashboard for a logistics SaaS — clean data viz, fast filters, calm dark interface.",
    gradient: "linear-gradient(135deg,#00d9ff,#7b2ff7)",
    accent: "rgba(0,217,255,0.4)",
    tags: ["Dashboard", "SaaS", "Data Viz"],
  },
];

export interface Post {
  title: string;
  category: string;
  excerpt: string;
  date: string;
  read: string;
  gradient: string;
}

export const posts: Post[] = [
  {
    title: "What separates a brand from a logo in 2026",
    category: "Brand Strategy",
    excerpt:
      "Why most identity work fails before it starts — and the seven decisions that make a brand actually stick.",
    date: "Jun 18, 2026",
    read: "6 min read",
    gradient: "linear-gradient(135deg,#7b2ff7,#00d9ff)",
  },
  {
    title: "The case for slower, more deliberate websites",
    category: "Design",
    excerpt:
      "Performance budgets, motion intent, and why restraint converts better than effects-stacked hero sections.",
    date: "May 30, 2026",
    read: "8 min read",
    gradient: "linear-gradient(135deg,#1a0e2a,#7b2ff7 60%,#ffd700)",
  },
  {
    title: "How we ship AI features without breaking trust",
    category: "Engineering",
    excerpt:
      "Patterns we use for transparent, source-cited, human-in-the-loop AI in regulated industries like healthcare.",
    date: "May 12, 2026",
    read: "10 min read",
    gradient: "linear-gradient(135deg,#0c2340,#00d9ff)",
  },
];
