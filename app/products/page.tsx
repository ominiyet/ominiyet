import type { Metadata } from "next";
import ProductsClient from "./ProductsClient";

export const metadata: Metadata = {
  title: "Authentic Sri Lankan Products & Souvenirs | Ceylon Tea & Spices | Ominiyet",
  description:
    "Discover authentic Ceylon tea, cinnamon, pure spices, handcrafted souvenirs, and natural wellness products curated by Ominiyet in Sri Lanka.",
  alternates: {
    canonical: "/products",
  },
  openGraph: {
    title: "Authentic Ceylon Products & Gifts | Ominiyet Sri Lanka",
    description:
      "Handpicked authentic island treasures: high-grown Ceylon tea, organic Ceylon cinnamon, and artisanal handicrafts.",
    url: "https://ominiyet.com/products",
    type: "website",
  },
};

export default function ProductsPage() {
  return <ProductsClient />;
}
