import type { Metadata } from "next";
import { LEGAL_UPDATED, terms } from "@/content/legal";
import { LegalPage } from "@/components/layout/legal-page";

export const metadata: Metadata = {
  title: "Terms of use",
  description:
    "The terms for using the Saicom Technologies website, and how they relate to quotations and contracts.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of use"
      lede="These terms cover this website. Goods and services are covered by the quotation and contract for each job."
      updated={LEGAL_UPDATED}
      sections={terms}
    />
  );
}
