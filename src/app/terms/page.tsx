import type { Metadata } from "next";
import { terms, LEGAL_UPDATED } from "@/content/legal";
import { LegalPage } from "@/components/layout/legal-page";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "The terms governing use of the Saicom Technologies website, and how they relate to quotations and contracts.",
  alternates: { canonical: "/terms" },
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      lines={["Terms", "of Use."]}
      lede="These terms cover this website. The supply of goods and services is governed by the quotation and contract agreed for each engagement."
      current="Terms of Use"
      updated={LEGAL_UPDATED}
      sections={terms}
    />
  );
}
