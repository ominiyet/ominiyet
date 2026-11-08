import type { Metadata } from "next";
import EventsClient from "./EventsClient";

export const metadata: Metadata = {
  title: "Sri Lanka Cultural Events & Festivals Calendar 2026 | Ominiyet Tours",
  description:
    "Explore Sri Lanka's vibrant calendar of cultural events, Esala Perahera in Kandy, Duruthu Poya, surf festivals, and wildlife gatherings. Book chauffeur transport with Ominiyet Tours.",
  keywords: [
    "Sri Lanka cultural festivals 2026",
    "Kandy Esala Perahera tour",
    "Vesak festival Sri Lanka",
    "Sri Lanka events calendar",
    "Sinhala and Tamil New Year Sri Lanka",
    "Kataragama festival tour",
    "Sri Lanka festival driver guide",
    "cultural tours Sri Lanka",
    "Ominiyet Tours events",
    "festival transport Sri Lanka",
  ],
  alternates: {
    canonical: "https://ominiyet.com/events",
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
