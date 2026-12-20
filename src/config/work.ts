import { PORTFOLIO_LINKS } from "@/config/links";

export type WorkFilterId = "all" | "college" | "freelancing" | "research";
export type WorkCategoryId = Exclude<WorkFilterId, "all">;
export type ThumbnailKind = "official-logo" | "actual-screenshot" | "illustrative";

export interface WorkFilterOption {
  id: WorkFilterId;
  label: string;
  icon: "none" | "graduation" | "briefcase" | "flask";
}

export interface ResearchAcceptanceBadge {
  status: string;
  venue: string;
  paperId: string;
}

export interface WorkProjectItem {
  id: string;
  category: WorkCategoryId;
  categoryLabel: string;
  title: string;
  subtitle: string;
  description: string;
  tags: readonly string[];
  thumbnail: {
    src: string;
    alt: string;
    width: number;
    height: number;
    kind: ThumbnailKind;
    fit?: "cover" | "contain";
    caption: string;
  };
  /** Strictly confirmed details only — never invent unverified features, frameworks, or metrics. */
  confirmedFeatures: readonly string[];
  confirmedTechnologies: readonly string[];
  statusLabel: string;
  scopeNote?: string;
  externalUrl: string | null;
  externalLabel?: string;
  acceptanceBadge?: ResearchAcceptanceBadge;
}

export const WORK_CONFIG = {
  background: {
    src: "/images/work/work-office-sunset.webp",
    alt: "Modern dark executive office at golden sunset with floor-to-ceiling left windows, indoor greenery, matte dark charcoal center wall, and warm amber-lit walnut bookshelves on the right",
    width: 1344,
    height: 756,
  },
  header: {
    eyebrow: "MY WORK",
    headingPrefix: "FROM IDEAS TO ",
    headingAccent: "IMPACT.",
    description:
      "A collection of projects that reflect my learning, problem-solving and passion for building real-world solutions.",
  },
  filters: [
    { id: "all", label: "All Work (5)", icon: "none" },
    { id: "college", label: "College Projects (2)", icon: "graduation" },
    { id: "freelancing", label: "Freelancing Projects (2)", icon: "briefcase" },
    { id: "research", label: "Research (1)", icon: "flask" },
  ] satisfies WorkFilterOption[],
  sections: {
    college: {
      id: "college" as const,
      title: "College Projects",
      countLabel: "(2)",
      supportingLabel: "Academic & Learning Projects",
    },
    freelancing: {
      id: "freelancing" as const,
      title: "Freelancing Projects",
      countLabel: "(2)",
      supportingLabel: "Real-World Client Projects",
    },
    research: {
      id: "research" as const,
      title: "Research Work",
      countLabel: "(1)",
      supportingLabel: "Research & Innovation",
    },
  },
  projects: [
    {
      id: "xpedition",
      category: "college",
      categoryLabel: "College Project",
      title: "Xpedition",
      subtitle: "Adaptive Learning Platform",
      description:
        "An adaptive learning platform designed to personalize the learning experience and explore intelligent approaches to student education.",
      tags: ["Artificial Intelligence", "Adaptive Learning", "EdTech"],
      thumbnail: {
        src: "/images/work/xpedition-preview.webp",
        alt: "Illustrative preview of Xpedition — a sleek dark laptop showing an adaptive learning platform concept beside stacked books",
        width: 1344,
        height: 756,
        kind: "illustrative",
        caption:
          "Illustrative preview — actual project screenshots will be added when available.",
      },
      confirmedFeatures: [],
      confirmedTechnologies: [],
      statusLabel: "Live College Project",
      externalUrl: PORTFOLIO_LINKS.projects.xpedition,
      externalLabel: "Live Demo",
    },
    {
      id: "bizguard",
      category: "college",
      categoryLabel: "College Project",
      title: "BizGuard",
      subtitle: "AI Financial Assistance",
      description:
        "An AI-powered financial assistance project designed to help users better understand financial information and support informed financial decisions.",
      tags: ["Artificial Intelligence", "FinTech", "Financial Assistance"],
      thumbnail: {
        src: "/images/work/bizguard-preview.webp",
        alt: "Illustrative preview of BizGuard — a modern dark financial assistance interface displayed on a sleek monitor",
        width: 1344,
        height: 756,
        kind: "illustrative",
        caption:
          "Illustrative preview — actual project screenshots will be added when available.",
      },
      confirmedFeatures: [],
      confirmedTechnologies: [],
      statusLabel: "College Project",
      externalUrl: PORTFOLIO_LINKS.projects.bizguard,
    },
    {
      id: "ashoka-power-looms",
      category: "freelancing",
      categoryLabel: "Freelancing Project",
      title: "Ashoka Power Looms",
      subtitle: "Business Website",
      description:
        "A professional business website developed for a textile machinery manufacturer in Salem, showcasing its products, manufacturing capabilities, company information and customer contact options.",
      tags: ["Web Development", "Responsive Design", "Vercel"],
      thumbnail: {
        src: "/images/work/ashoka-official-logo.svg",
        alt: "Ashoka Power Looms Official Company Logo — Salem",
        width: 1080,
        height: 1080,
        kind: "official-logo",
        fit: "contain",
        caption:
          "Official Ashoka Power Looms company logo used on ashokapowerlooms.com.",
      },
      confirmedFeatures: [
        "Responsive business website",
        "Product catalogue",
        "Shuttle Looms",
        "Rapier Looms",
        "Electronic Jacquard",
        "Company information",
        "Image gallery",
        "Career information",
        "Customer contact options",
        "Custom domain configuration",
      ],
      confirmedTechnologies: ["Web Development", "Responsive Design", "Vercel"],
      statusLabel: "Live Client Website",
      externalUrl: PORTFOLIO_LINKS.projects.ashokaPowerLooms,
      externalLabel: "Visit Website",
    },
    {
      id: "ashoka-worktrack",
      category: "freelancing",
      categoryLabel: "Freelancing Project",
      title: "Ashoka WorkTrack",
      subtitle: "Factory Work Management Application",
      description:
        "A factory work management application developed to digitize daily worker records, track job operations and improve the accuracy of production-related work documentation.",
      tags: ["Electron", "Supabase", "PostgreSQL"],
      thumbnail: {
        src: "/images/work/ashoka-worktrack-preview.webp",
        alt: "Illustrative preview of Ashoka WorkTrack — a dark desktop monitor showcasing the factory work management application concept",
        width: 1344,
        height: 756,
        kind: "illustrative",
        caption:
          "Illustrative preview — actual factory application screens and internal records remain private to the client.",
      },
      confirmedFeatures: [
        "Supervisor authentication",
        "Daily work entry",
        "Worker management",
        "Work category management",
        "Dynamic job operations",
        "Automatic job timing calculations",
        "Operation-specific minimum and maximum targets",
        "Work records",
        "Dashboard",
        "Reports",
        "Database-backed record management",
        "Desktop application support",
      ],
      confirmedTechnologies: ["Electron", "Supabase", "PostgreSQL", "Vercel"],
      statusLabel: "Protected Factory Management Application",
      scopeNote:
        "Supervisor authentication protects internal factory records; visitors are presented with the application's standard login screen and no private worker data or credentials are exposed.",
      externalUrl: PORTFOLIO_LINKS.projects.ashokaWorkTrack,
      externalLabel: "View Application",
    },
    {
      id: "humanoid-safety-research",
      category: "research",
      categoryLabel: "Research Paper",
      title: "Risk-Tiered Pre-Execution Safety Checking for Humanoid Manipulation",
      subtitle: "Research Paper",
      description:
        "A risk-aware safety framework that evaluates humanoid manipulation actions before execution using three risk factors — fragility, proximity and reversibility — with tiered verification to balance safety and computational efficiency.",
      tags: [
        "Humanoid Robotics",
        "Safety Checking",
        "Risk Assessment",
        "Simulation",
      ],
      thumbnail: {
        src: "/images/work/humanoid-research-preview.webp",
        alt: "Illustrative research visualization of a humanoid robot carefully handling an object in a controlled laboratory setting",
        width: 1344,
        height: 756,
        kind: "illustrative",
        caption:
          "Illustrative research visualization — this work is evaluated through controlled simulation and safety analysis rather than physical robot experiments.",
      },
      confirmedFeatures: [
        "Pre-execution risk evaluation using three factors: fragility, proximity, and reversibility",
        "Tiered verification mechanism balancing safety assurance and computational efficiency",
        "Controlled simulation-based safety evaluation",
      ],
      confirmedTechnologies: [
        "Humanoid Robotics",
        "Safety Checking",
        "Risk Assessment",
        "Simulation",
      ],
      statusLabel: "Accepted — ICRM 2026 (Paper ID: 1383)",
      scopeNote:
        "Research validation is conducted through controlled simulation and safety evaluation, not physical humanoid robot hardware trials.",
      externalUrl: null,
      acceptanceBadge: {
        status: "Accepted",
        venue: "ICRM 2026",
        paperId: "Paper ID: 1383",
      },
    },
  ] satisfies WorkProjectItem[],
} as const;
