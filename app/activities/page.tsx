import type { Metadata } from "next";
import ActivitiesClient from "./ActivitiesClient";
import SEOContent from "@/components/SEOContent";
import { getKeywordsForPage } from "@/data/seo-keywords";

export const metadata: Metadata = {
  title: "Things to Do in Sri Lanka | Outdoor & Cultural Activities | Ominiyet",
  description:
    "Explore thrilling Sri Lanka activities: Yala safari game drives, Mirissa whale watching, Ella scenic train journeys, surfing, tea plantation visits, and cultural adventures.",
  keywords: getKeywordsForPage("activities"),
  alternates: {
    canonical: "https://ominiyet.com/activities",
  },
  openGraph: {
    title: "Unforgettable Sri Lanka Activities & Adventures | Ominiyet Tours",
    description:
      "Handpicked Sri Lankan experiences with private chauffeur guides. From ocean whale watching to misty hill country treks.",
    url: "https://ominiyet.com/activities",
    siteName: "Ominiyet Tours",
    images: [
      {
        url: "/logo.png",
        width: 800,
        height: 800,
        alt: "Sri Lanka Activities Ominiyet Tours",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function ActivitiesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Best Things to Do & Activities in Sri Lanka",
    description: "Curated outdoor adventures, wildlife safaris, and cultural excursions in Sri Lanka.",
    url: "https://ominiyet.com/activities",
    itemListElement: [
      {
        "@type": "TouristAttraction",
        position: 1,
        name: "Yala National Park Safari",
        description: "Private 4x4 leopard and elephant safari game drive in Yala.",
      },
      {
        "@type": "TouristAttraction",
        position: 2,
        name: "Mirissa Blue Whale Watching",
        description: "Ocean boat safari to spot the world's largest blue whales in Mirissa.",
      },
      {
        "@type": "TouristAttraction",
        position: 3,
        name: "Kandy to Ella Scenic Train Ride",
        description: "The world-famous scenic railway winding through misty tea plantations and Nine Arch Bridge.",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ActivitiesClient />
      <SEOContent
        cluster="safariWildlife"
        title="Best Outdoor Adventures, Safaris & Water Activities in Sri Lanka"
      />
    </>
  );
}
