import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { Story } from "@/components/home/story";
import { Solutions } from "@/components/home/solutions";
import { FeaturedProducts } from "@/components/home/featured-products";
import { Brands } from "@/components/home/brands";
import { Clients } from "@/components/home/clients";
import { Industries } from "@/components/home/industries";
import { WhySaicom } from "@/components/home/why-saicom";
import { Process } from "@/components/home/process";
import { Testimonials } from "@/components/home/testimonials";
import { FinalCta } from "@/components/home/final-cta";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/**
 * Homepage order follows PRD §7. The background rhythm alternates
 * paper → tint → paper → ink so the page breathes instead of reading as one
 * continuous scroll.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Story />
      <Solutions />
      <FeaturedProducts />
      <Brands />
      <Clients />
      <Industries />
      <WhySaicom />
      <Process />
      <Testimonials />
      <FinalCta />
    </>
  );
}
