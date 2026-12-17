import type { Metadata } from "next";
import { LEGAL_UPDATED, privacy } from "@/content/legal";
import { LegalPage } from "@/components/layout/legal-page";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "What the Saicom Technologies website does with the details you type, and what it does not collect.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      lede="This website stores nothing you type. Enquiries leave your device only when you send them."
      updated={LEGAL_UPDATED}
      sections={privacy}
    />
  );
}
