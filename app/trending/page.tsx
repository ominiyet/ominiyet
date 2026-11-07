import type { Metadata } from "next";
import TrendingClient from "./TrendingClient";

export const metadata: Metadata = {
  title: "Trending Sri Lanka Travel Spots & Hidden Gems 2026 | Ominiyet",
  description:
    "Discover the most trending travel destinations, secret viewpoints, photography spots, and unmissable highlights across Sri Lanka this season.",
  alternates: {
    canonical: "/trending",
  },
  openGraph: {
    title: "Trending Destinations & Photo Spots in Sri Lanka | Ominiyet",
    description:
      "Curated viral viewpoints, iconic locations, and off-the-beaten-track gems in Sri Lanka.",
    url: "https://ominiyet.com/trending",
    type: "website",
  },
};

export default function TrendingPage() {
  return <TrendingClient />;
}
