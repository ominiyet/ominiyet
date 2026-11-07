import type { Metadata } from "next";
import RoomsClient from "./RoomsClient";

export const metadata: Metadata = {
  title: "Luxury Rooms & Suites | Boutique Villa Stay in Sri Lanka | Ominiyet",
  description:
    "Book luxury rooms and ocean suites at Ominiyet Villa in southern Sri Lanka. Enjoy king-size beds, high-speed WiFi, private balconies, and complimentary chauffeur pickup for extended stays.",
  alternates: {
    canonical: "/rooms",
  },
  openGraph: {
    title: "Luxury Rooms & Suites | Ominiyet Villa Sri Lanka",
    description:
      "Serene sanctuary with handcrafted teak furnishings, modern amenities, and warm Sri Lankan hospitality. Book directly for best rates and airport transfers.",
    url: "https://ominiyet.com/rooms",
    type: "website",
  },
};

export default function RoomsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: "Ominiyet Villa Sri Lanka",
    url: "https://ominiyet.com/rooms",
    description:
      "Boutique luxury villa accommodation and private chauffeur holiday stays in southern Sri Lanka.",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressCountry: "LK",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <RoomsClient />
    </>
  );
}
