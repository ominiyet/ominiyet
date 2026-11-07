import type { Metadata } from "next";
import VehiclesClient from "./VehiclesClient";

export const metadata: Metadata = {
  title: "Sri Lanka Private Chauffeur Fleet | Luxury Sedans, Vans & Coaches | Ominiyet",
  description:
    "Explore our modern fleet of private air-conditioned vehicles in Sri Lanka. Sedans (Toyota Prius, Honda Insight), KDH luxury vans, and coaches with licensed English-speaking drivers.",
  keywords: [
    "Sri Lanka vehicle fleet",
    "Sri Lanka private chauffeur car",
    "Toyota KDH van rental Sri Lanka",
    "Toyota Prius chauffeur Sri Lanka",
    "Sri Lanka luxury transport",
    "car with driver Sri Lanka",
    "Ominiyet Tours vehicles",
  ],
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
  return <VehiclesClient />;
}
