import type { Metadata } from "next";
import ForKidsClient from "./ForKidsClient";

export const metadata: Metadata = {
  title: "Sri Lanka Family & Kids Activities | Child-Friendly Excursions | Ominiyet",
  description:
    "Safe, fun, and educational family activities in Sri Lanka: sea turtle hatcheries, gentle river safaris, baby elephant sanctuaries, and kid-friendly chauffeur adventures.",
  alternates: {
    canonical: "/for-kids",
  },
  openGraph: {
    title: "Sri Lanka Family & Kids Excursions | Ominiyet Tours",
    description:
      "Handpicked child-safe tours, private child car seats, and flexible pacing designed for families visiting Sri Lanka.",
    url: "https://ominiyet.com/for-kids",
    type: "website",
  },
};

export default function ForKidsPage() {
  return <ForKidsClient />;
}
