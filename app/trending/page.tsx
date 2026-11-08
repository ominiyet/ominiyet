import type { Metadata } from "next";
import TrendingClient from "./TrendingClient";

export const metadata: Metadata = {
  title: "Trending Sri Lanka Travel Spots & Hidden Gems 2026 | Ominiyet Tours",
  description:
    "Discover the most trending travel destinations, secret viewpoints, photography spots, and unmissable highlights across Sri Lanka this season with private chauffeur guides.",
  keywords: [
    "trending Sri Lanka spots",
    "Sri Lanka hidden gems",
    "Sri Lanka photography spots",
    "best places to visit in Sri Lanka 2026",
    "Sri Lanka Instagram spots",
    "secret viewpoints Sri Lanka",
    "Sri Lanka private chauffeur tours",
    "Ominiyet Tours trending",
    "Sri Lanka off the beaten path",
    "Sri Lanka bucket list destinations",
  ],
  alternates: {
    canonical: "https://ominiyet.com/trending",
  },
  openGraph: {
    title: "Trending Destinations & Photo Spots in Sri Lanka | Ominiyet Tours",
    description:
      "Curated viral viewpoints, iconic locations, and off-the-beaten-track gems in Sri Lanka.",
    url: "https://ominiyet.com/trending",
    type: "website",
  },
};

export default function TrendingPage() {
  return <TrendingClient />;
}
