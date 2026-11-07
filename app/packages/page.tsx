import type { Metadata } from "next";
import PackagesClient from "./PackagesClient";
import SEOContent from "@/components/SEOContent";
import { FAQPageSchema, DEFAULT_TOURIST_FAQS } from "@/components/SchemaMarkup";
import { getKeywordsForPage } from "@/data/seo-keywords";

export const metadata: Metadata = {
  title: "Sri Lanka Tour Packages 2026 | Private Chauffeur Holidays & Custom Circuits",
  description:
    "Explore tailor-made Sri Lanka tour packages with private air-conditioned vehicles and English-speaking chauffeur guides. Multi-day journeys, cultural triangle, tea country, Yala safari & coastal tours.",
  keywords: getKeywordsForPage("packages"),
  alternates: {
    canonical: "https://ominiyet.com/packages",
  },
  openGraph: {
    title: "Sri Lanka Tour Packages 2026 | Private Chauffeur Holidays & Custom Circuits",
    description:
      "Handpicked Sri Lanka multi-day tour packages with licensed private chauffeurs. Discover Sigiriya, Kandy, Ella, Yala & southern beaches.",
    url: "https://ominiyet.com/packages",
    siteName: "Ominiyet Tours",
    images: [
      {
        url: "/logo.png",
        width: 800,
        height: 800,
        alt: "Ominiyet Tours Sri Lanka Packages",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sri Lanka Tour Packages 2026 | Private Chauffeur Holidays & Custom Circuits",
    description:
      "Customizable Sri Lanka tour packages with licensed private chauffeur guides. Book on WhatsApp with flexible cancellation.",
    images: ["/logo.png"],
  },
};

export default function PackagesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Sri Lanka Tour Packages",
    description:
      "Curated private chauffeur tour packages and itineraries in Sri Lanka by Ominiyet Tours.",
    url: "https://ominiyet.com/packages",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "7-Day Sri Lanka Signature Discovery",
        url: "https://ominiyet.com/packages/7-day-signature-island-discovery",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Mirissa Whale Watching & Ocean Adventure",
        url: "https://ominiyet.com/packages/mirissa-whale-watching-ocean-adventure",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Yala National Park Wildlife Safari Tour",
        url: "https://ominiyet.com/packages/yala-wildlife-safari-expedition",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <FAQPageSchema faqs={DEFAULT_TOURIST_FAQS.slice(0, 5)} />
      <PackagesClient />
      <SEOContent
        cluster="itinerariesPlanning"
        title="Curated Sri Lanka Tour Packages & Chauffeur Circuits"
      />
    </>
  );
}
