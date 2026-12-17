import type { Metadata } from "next";
import { productCount } from "@/content/catalogue";
import { Catalogue } from "@/components/products/catalogue";

export const metadata: Metadata = {
  title: "Products",
  description: `${productCount} security, fire, telecom, automation and IT products supplied by Saicom Technologies, Mumbai.`,
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return <Catalogue />;
}
