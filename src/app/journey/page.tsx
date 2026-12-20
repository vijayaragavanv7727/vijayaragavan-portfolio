import type { Metadata } from "next";
import { JourneyPageClient } from "@/components/journey/JourneyPageClient";
import { PORTFOLIO_CONFIG } from "@/config/portfolio";

export const metadata: Metadata = {
  title: `My Journey — Beyond the Classroom | ${PORTFOLIO_CONFIG.personal.fullName}`,
  description:
    "Beyond the Classroom — Research acceptances, student ambassador roles, InternsForge AI internship, events, and leadership milestones of Vijayaragavan V.",
};

export default function JourneyPage() {
  return <JourneyPageClient />;
}
