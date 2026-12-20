import type { Metadata } from "next";
import { ContactPageClient } from "@/components/contact/ContactPageClient";
import { PORTFOLIO_CONFIG } from "@/config/portfolio";

export const metadata: Metadata = {
  title: `Contact — Let's Build Something Together | ${PORTFOLIO_CONFIG.personal.fullName}`,
  description:
    "Get in touch with Vijayaragavan V. for projects, collaborations, opportunities, or conversations about Artificial Intelligence, Machine Learning, and technology.",
};

export default function ContactPage() {
  return <ContactPageClient />;
}
