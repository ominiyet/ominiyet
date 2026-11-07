import type { Metadata } from "next";
import GalleryClient from "./GalleryClient";

export const metadata: Metadata = {
  title: "Sri Lanka Tour Photos & Villa Gallery | Ominiyet",
  description:
    "Explore our authentic photo gallery of Sri Lanka tours, luxury chauffeur vehicles, pristine southern beaches, wildlife safaris, and Ominiyet Villa hospitality.",
  alternates: {
    canonical: "/gallery",
  },
  openGraph: {
    title: "Sri Lanka Photo Gallery | Ominiyet Tours & Villa",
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
