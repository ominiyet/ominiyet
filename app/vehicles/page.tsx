import type { Metadata } from "next";
import VehiclesClient from "./VehiclesClient";
import SEOContent from "@/components/SEOContent";
import { getKeywordsForPage } from "@/data/seo-keywords";

export const metadata: Metadata = {
  title: "Sri Lanka Private Chauffeur Fleet | Luxury Sedans, Vans & Coaches | Ominiyet",
  description:
    "Explore our modern fleet of private air-conditioned vehicles in Sri Lanka. Sedans (Toyota Prius, Honda Insight), KDH luxury vans, and coaches with licensed English-speaking drivers.",
  keywords: getKeywordsForPage("vehicles"),
  alternates: {
    canonical: "https://ominiyet.com/vehicles",
  },
  openGraph: {
    title: "Sri Lanka Private Chauffeur Fleet | Luxury Sedans, Vans & Coaches",
    description:
      "Fully air-conditioned, comprehensively insured vehicles with licensed English-speaking chauffeurs in Sri Lanka.",
    url: "https://ominiyet.com/vehicles",
    siteName: "Ominiyet Tours",
    images: [
      {
        url: "/logo.png",
        width: 800,
        height: 800,
        alt: "Ominiyet Tours Vehicle Fleet",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function VehiclesPage() {
  return (
    <>
      <VehiclesClient />
      <SEOContent
        cluster="transportation"
        title="Luxury Chauffeur Fleet & Vehicle Rental with Driver in Sri Lanka"
      />
    </>
  );
}
