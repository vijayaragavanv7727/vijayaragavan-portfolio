export type JourneyBrandIconId =
  | "research-paper"
  | "research-poster"
  | "microsoft"
  | "google"
  | "naukri"
  | "aws"
  | "ai-neural"
  | "event-community"
  | "leadership-web"
  | "leadership-startup";

export interface JourneyHighlightStat {
  id: string;
  value: number;
  label: string;
  icon: "trophy" | "briefcase" | "users" | "award" | "flag";
}

export interface JourneyModalFact {
  label: string;
  value: string;
}

export interface JourneyDetailItem {
  id: string;
  iconId: JourneyBrandIconId;
  logoImage?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  category: string;
  status: string;
  title: string;
  subtitle?: string;
  description: string;
  facts?: readonly JourneyModalFact[];
  note?: string;
}

export interface JourneyAchievementItem extends JourneyDetailItem {
  cardSubtitle?: string;
}

export interface JourneyEventItem extends JourneyDetailItem {
  eventCategory: string;
  organisedBy?: string;
}

export interface JourneyLeadershipItem extends JourneyDetailItem {
  eventType: string;
  role: string;
}

/**
 * Centralized verified configuration for Page 04 — My Journey (BEYOND THE CLASSROOM.).
 * Strictly reflects only confirmed achievements, internship details, participation events,
 * and leadership roles — no invented dates, rankings, certificates, or external URLs.
 */
export const JOURNEY_CONFIG = {
  background: {
    src: "/images/work/work-office-sunset.webp",
    alt: "Modern dark executive office at golden sunset with floor-to-ceiling left windows, indoor greenery, matte dark charcoal center wall, and warm amber-lit walnut bookshelves on the right",
    width: 1344,
    height: 756,
  },
  header: {
    eyebrow: "MY JOURNEY",
    headingPrefix: "BEYOND THE ",
    headingAccent: "CLASSROOM.",
    description:
      "A journey of learning, exploration, contributions and milestones that have shaped my growth.",
  },
  highlightsTitle: "Key Highlights",
  highlights: [
    { id: "achievements", value: 6, label: "Achievements", icon: "trophy" },
    { id: "internship", value: 1, label: "Internship", icon: "briefcase" },
    { id: "events", value: 5, label: "Events & Activities", icon: "users" },
    { id: "ambassadors", value: 3, label: "Ambassador Roles", icon: "award" },
    { id: "events-led", value: 2, label: "Events Led", icon: "flag" },
  ] satisfies JourneyHighlightStat[],
  achievementsSection: {
    title: "Achievements",
    countLabel: "(6)",
  },
  achievements: [
    {
      id: "research-paper-icrm",
      iconId: "research-paper",
      category: "Research Acceptance",
      status: "Accepted",
      title: "Research Paper Acceptance",
      cardSubtitle:
        "Risk-Tiered Pre-Execution Safety Checking for Humanoid Manipulation — ICRM 2026 (Paper ID: 1383)",
      subtitle:
        "Risk-Tiered Pre-Execution Safety Checking for Humanoid Manipulation",
      description:
        "Research paper accepted at ICRM 2026 presenting a risk-tiered pre-execution safety checking framework for humanoid manipulation.",
      facts: [
        { label: "Paper Title", value: "Risk-Tiered Pre-Execution Safety Checking for Humanoid Manipulation" },
        { label: "Conference", value: "ICRM 2026" },
        { label: "Paper ID", value: "1383" },
        { label: "Status", value: "Accepted" },
      ],
      note: "Status reflects conference acceptance; publication or indexing is not claimed unless independently confirmed.",
    },
    {
      id: "research-poster-ipmc",
      iconId: "research-poster",
      category: "Research Acceptance",
      status: "Accepted",
      title: "Research Poster Acceptance",
      cardSubtitle:
        "Risk-Tiered Pre-Execution Safety Checking for Humanoid Manipulation — IP & MC (Elsevier & Wuhan University, China)",
      subtitle:
        "Risk-Tiered Pre-Execution Safety Checking for Humanoid Manipulation",
      description:
        "Accepted at IP & MC, organised by Elsevier in collaboration with Wuhan University, China.",
      facts: [
        { label: "Research Title", value: "Risk-Tiered Pre-Execution Safety Checking for Humanoid Manipulation" },
        { label: "Event", value: "IP & MC" },
        { label: "Organisers", value: "Elsevier in collaboration with Wuhan University, China" },
        { label: "Status", value: "Accepted" },
      ],
    },
    {
      id: "microsoft-student-ambassador",
      iconId: "microsoft",
      category: "Student Ambassador Role",
      status: "Student Community Milestone",
      title: "Microsoft Student Ambassador",
      description:
        "A student ambassador role focused on technology, learning and student community engagement.",
      facts: [
        { label: "Programme", value: "Microsoft Student Ambassador" },
        { label: "Focus", value: "Technology, learning, and student community engagement" },
      ],
    },
    {
      id: "google-student-ambassador",
      iconId: "google",
      category: "Student Ambassador Role",
      status: "Student Community Milestone",
      title: "Google Student Ambassador",
      description:
        "A student ambassador role connected with technology learning and student community engagement.",
      facts: [
        { label: "Programme", value: "Google Student Ambassador" },
        { label: "Focus", value: "Technology learning and student community engagement" },
      ],
    },
    {
      id: "naukri-student-ambassador",
      iconId: "naukri",
      category: "Student Ambassador Role",
      status: "Student Community Milestone",
      title: "Naukri Student Ambassador",
      description:
        "A student ambassador role associated with career awareness and professional development.",
      facts: [
        { label: "Programme", value: "Naukri Student Ambassador" },
        { label: "Focus", value: "Career awareness and professional development" },
      ],
    },
    {
      id: "aws-builder",
      iconId: "aws",
      category: "Cloud Community Milestone",
      status: "AWS Builder Ecosystem",
      title: "AWS Builder",
      description:
        "Engagement with the AWS builder ecosystem and cloud technology learning.",
      facts: [
        { label: "Ecosystem", value: "AWS Builder" },
        { label: "Focus", value: "Cloud technology learning and builder community" },
      ],
      note: "Community and learning milestone within the AWS builder ecosystem (not an AWS professional certification).",
    },
  ] satisfies JourneyAchievementItem[],
  internshipSection: {
    title: "Internship",
    countLabel: "(1)",
  },
  internship: {
    id: "internsforge-ai-intern",
    iconId: "ai-neural",
    logoImage: {
      src: "/images/journey/internsforge-logo.webp",
      alt: "InternsForge official company logo",
      width: 200,
      height: 200,
    },
    category: "Internship",
    status: "Artificial Intelligence Domain",
    title: "InternsForge",
    subtitle: "AI Intern",
    domainBadge: "Artificial Intelligence",
    description:
      "An internship in the Artificial Intelligence domain, undertaken as part of my journey to develop practical knowledge and explore real-world applications of AI.",
    facts: [
      { label: "Company", value: "InternsForge" },
      { label: "Role", value: "AI Intern" },
      { label: "Domain", value: "Artificial Intelligence" },
    ],
  },
  eventsSection: {
    title: "Events & Participation",
    countLabel: "(5)",
  },
  events: [
    {
      id: "devfest-26-salem",
      iconId: "event-community",
      category: "Events & Participation",
      status: "Participant",
      title: "DevFest 26 — Salem",
      eventCategory: "Developer Community Event",
      description:
        "Participated in DevFest 26 — Salem, a developer community event exploring modern software and technology topics.",
      facts: [
        { label: "Event", value: "DevFest 26 — Salem" },
        { label: "Category", value: "Developer Community Event" },
      ],
    },
    {
      id: "automation-workshop-activepieces",
      iconId: "event-community",
      category: "Events & Participation",
      status: "Participant",
      title: "Automation Workshop — Activepieces",
      eventCategory: "Technical Workshop",
      organisedBy: "Club Odyssey",
      subtitle: "Organised by Club Odyssey",
      description:
        "Participated in the Automation Workshop — Activepieces, a technical workshop organised by Club Odyssey.",
      facts: [
        { label: "Event", value: "Automation Workshop — Activepieces" },
        { label: "Organised by", value: "Club Odyssey" },
        { label: "Category", value: "Technical Workshop" },
      ],
    },
    {
      id: "paper-presentation-tech-talk",
      iconId: "event-community",
      category: "Events & Participation",
      status: "Participant",
      title: "Paper Presentation — Tech Talk",
      eventCategory: "Academic & Technical Event",
      description:
        "Participated in Paper Presentation — Tech Talk, an academic and technical event.",
      facts: [
        { label: "Event", value: "Paper Presentation — Tech Talk" },
        { label: "Category", value: "Academic & Technical Event" },
      ],
    },
    {
      id: "ai-fluency-claude",
      iconId: "event-community",
      category: "Events & Participation",
      status: "Participant",
      title: "AI Fluency for Students — Claude",
      eventCategory: "AI Learning Programme",
      description:
        "Participated in AI Fluency for Students — Claude, an AI learning programme.",
      facts: [
        { label: "Programme", value: "AI Fluency for Students — Claude" },
        { label: "Category", value: "AI Learning Programme" },
      ],
    },
    {
      id: "hackwell-2-0",
      iconId: "event-community",
      category: "Events & Participation",
      status: "Participant",
      title: "Hackwell 2.0",
      eventCategory: "Hackathon",
      description: "Participated in Hackwell 2.0, a collaborative hackathon event.",
      facts: [
        { label: "Event", value: "Hackwell 2.0" },
        { label: "Category", value: "Hackathon" },
      ],
    },
  ] satisfies JourneyEventItem[],
  leadershipSection: {
    title: "Leadership & Event Management",
    countLabel: "(2)",
  },
  leadership: [
    {
      id: "design-your-future",
      iconId: "leadership-web",
      category: "Leadership & Event Management",
      status: "Completed",
      title: "Design Your Future",
      eventType: "Website Creation Competition",
      subtitle: "Website Creation Competition",
      role: "Event Head",
      description:
        "Successfully led and completed a website creation competition focused on encouraging creativity, design and website development.",
      facts: [
        { label: "Event", value: "Design Your Future" },
        { label: "Event Type", value: "Website Creation Competition" },
        { label: "Role", value: "Event Head" },
        { label: "Status", value: "Successfully led and completed" },
      ],
    },
    {
      id: "ai-startup-arena",
      iconId: "leadership-startup",
      category: "Leadership & Event Management",
      status: "Completed",
      title: "AI Startup Arena",
      eventType: "Build Your Startup",
      subtitle: "Build Your Startup",
      role: "Event Head",
      description:
        "Successfully led and completed an event focused on startup ideation, innovation and entrepreneurship.",
      facts: [
        { label: "Event", value: "AI Startup Arena" },
        { label: "Event Type", value: "Build Your Startup" },
        { label: "Role", value: "Event Head" },
        { label: "Status", value: "Successfully led and completed" },
      ],
    },
  ] satisfies JourneyLeadershipItem[],
} as const;
