import type { Metadata } from "next";
import { privacy, LEGAL_UPDATED } from "@/content/legal";
import { LegalPage } from "@/components/layout/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Saicom Technologies handles the information you provide through this website and when you contact us.",
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      lines={["Privacy", "Policy."]}
      lede="What this website collects, what we do with it, and what we do not do with it."
      current="Privacy Policy"
      updated={LEGAL_UPDATED}
      sections={privacy}
    />
  );
}
