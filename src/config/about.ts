export type AboutToolkitIconId =
  | "python"
  | "colab"
  | "antigravity"
  | "cursor"
  | "gemini"
  | "chatgpt"
  | "ai-studio"
  | "claude-code"
  | "microsoft-office"
  | "canva";

export interface AboutInfoRow {
  id: string;
  icon: "graduation" | "university" | "calendar" | "code" | "target";
  label: string;
  value: string;
}

export interface AboutProfileCard {
  id: string;
  icon: "graduation" | "layers" | "chart" | "calendar";
  primaryText: string;
  supportingText: string;
}

export interface AboutToolkitColumn {
  id: string;
  categoryTitle: string;
  items: {
    id: AboutToolkitIconId;
    name: string;
  }[];
}

export interface AboutLanguageBadge {
  id: string;
  label: string;
  tone: "green" | "amber";
}

export const ABOUT_CONFIG = {
  background: {
    src: "/images/about/about-office-sunset.webp",
    alt: "Modern executive office at golden sunset with floor-to-ceiling windows, dark wooden desk, laptop, amber V monogram coffee mug, books, plants, and warm amber-lit shelves",
    width: 1344,
    height: 756,
  },
  leftColumn: {
    eyebrow: "ABOUT ME",
    headingLine1: "BEHIND THE",
    headingLine2: "VISION.",
    introLead: "I'm ",
    introNameHighlight: "Vijayaragavan V.",
    introBody:
      ", a second-year B.Tech. Artificial Intelligence and Data Science student, passionate about building intelligent solutions, exploring real-world applications of Artificial Intelligence and Machine Learning, and growing into a successful Machine Learning Engineer.",
    infoRows: [
      {
        id: "education",
        icon: "graduation",
        label: "Education",
        value: "B.Tech. Artificial Intelligence and Data Science",
      },
      {
        id: "college",
        icon: "university",
        label: "College",
        value: "Saranathan College of Engineering",
      },
      {
        id: "current-year",
        icon: "calendar",
        label: "Current Year",
        value: "2nd Year",
      },
      {
        id: "programming",
        icon: "code",
        label: "Programming",
        value: "Python",
      },
      {
        id: "career-goal",
        icon: "target",
        label: "Career Goal",
        value: "Aspiring Machine Learning Engineer",
      },
    ] satisfies AboutInfoRow[],
  },
  profile: {
    eyebrow: "MY PROFILE",
    cards: [
      {
        id: "degree",
        icon: "graduation",
        primaryText: "B.Tech.",
        /** Always displayed in full — never abbreviated. */
        supportingText: "Artificial Intelligence and Data Science",
      },
      {
        id: "year",
        icon: "layers",
        primaryText: "2nd Year",
        supportingText: "Currently Pursuing",
      },
      {
        id: "cgpa",
        icon: "chart",
        primaryText: "7.48",
        supportingText: "CGPA",
      },
      {
        id: "graduation",
        icon: "calendar",
        primaryText: "2029",
        supportingText: "Graduation",
      },
    ] satisfies AboutProfileCard[],
  },
  toolkit: {
    eyebrow: "MY TOOLKIT",
    columns: [
      {
        id: "programming-dev",
        categoryTitle: "Programming & Development",
        items: [
          { id: "python", name: "Python" },
          { id: "colab", name: "Google Colab" },
          { id: "antigravity", name: "Google Antigravity" },
          { id: "cursor", name: "Cursor" },
        ],
      },
      {
        id: "ai-tools",
        categoryTitle: "AI Tools",
        items: [
          { id: "gemini", name: "Google Gemini" },
          { id: "chatgpt", name: "ChatGPT" },
          { id: "ai-studio", name: "Google AI Studio" },
          { id: "claude-code", name: "Claude Code" },
        ],
      },
      {
        id: "productivity-creative",
        categoryTitle: "Productivity & Creative",
        items: [
          { id: "microsoft-office", name: "Microsoft Office" },
          { id: "canva", name: "Canva" },
        ],
      },
    ] satisfies AboutToolkitColumn[],
  },
  languages: {
    title: "Languages",
    items: [
      { id: "tamil", label: "Tamil", tone: "green" },
      { id: "english", label: "English", tone: "green" },
      { id: "malayalam", label: "Malayalam — Learning", tone: "amber" },
      { id: "japanese", label: "Japanese — Beginner", tone: "amber" },
    ] satisfies AboutLanguageBadge[],
  },
  hobbies: {
    title: "Hobbies",
    items: [
      { id: "music", line1: "Listening to", line2: "Music" },
      { id: "painting", line1: "Painting", line2: "" },
    ],
  },
} as const;
