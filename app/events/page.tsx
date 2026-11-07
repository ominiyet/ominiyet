import type { Metadata } from "next";
import EventsClient from "./EventsClient";

export const metadata: Metadata = {
  title: "Sri Lanka Cultural Events & Festivals Calendar 2026 | Ominiyet",
  description:
    "Explore Sri Lanka's vibrant calendar of cultural events, Esala Perahera in Kandy, Duruthu Poya, surf festivals, and wildlife gatherings. Book chauffeur transport with Ominiyet.",
  alternates: {
    canonical: "/events",
  },
  openGraph: {
    title: "Sri Lanka Cultural Events Calendar | Ominiyet Tours",
    description:
      "Plan your vacation around Sri Lanka's most breathtaking festivals, sacred processions, and seasonal celebrations.",
    url: "https://ominiyet.com/events",
    type: "website",
  },
};

export default function EventsPage() {
  return <EventsClient />;
}
