import type { Metadata } from "next";
import GalleryClient from "./GalleryClient";

export const metadata: Metadata = {
  title: "Sri Lanka Tour Photos & Chauffeur Vehicle Gallery | Ominiyet Tours",
  description:
    "Explore our authentic photo gallery of Sri Lanka tours, luxury chauffeur vehicles, pristine southern beaches, wildlife safaris, and Ominiyet Tours hospitality.",
  keywords: [
    "Sri Lanka tour photos",
    "Ominiyet Tours gallery",
    "Sri Lanka chauffeur vehicles photos",
    "Sigiriya photo gallery",
    "Kandy tour pictures",
    "Ella Sri Lanka scenery photos",
    "Yala safari photos",
    "Sri Lanka private driver fleet",
    "Sri Lanka vacation photography",
    "Sri Lanka travel album",
  ],
  alternates: {
    canonical: "https://ominiyet.com/gallery",
  },
  openGraph: {
    title: "Sri Lanka Photo Gallery | Ominiyet Tours",
    description:
      "Real photos captured during private tours across Sigiriya, Kandy, Ella, Yala, and southern Sri Lankan coastlines.",
    url: "https://ominiyet.com/gallery",
    type: "website",
  },
};

export default function GalleryPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: "Ominiyet Sri Lanka Tour & Villa Photo Gallery",
    description: "Visual journey through Sri Lanka's destinations, chauffeur fleet, and guest experiences.",
    url: "https://ominiyet.com/gallery",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <GalleryClient />
    </>
  );
}
