import type { Metadata } from "next";
import { fetchVehicleBySlug } from "@/lib/vehicleData";
import VehicleDetailClient from "./VehicleDetailClient";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const vehicle = await fetchVehicleBySlug(slug);

  if (!vehicle) {
    return {
      title: "Chauffeur Vehicle | Ominiyet Tours",
      description: "Private chauffeur vehicle rental in Sri Lanka.",
    };
  }

  const title = `${vehicle.name} | Sri Lanka Private Chauffeur Vehicle`;
  const description = `${vehicle.description?.slice(0, 155) || vehicle.name}... Hire a private ${vehicle.name} with licensed English-speaking chauffeur in Sri Lanka. Fuel, tolls & driver stay included.`;

  return {
    title,
    description,
    keywords: [
      vehicle.name,
      `${vehicle.name} Sri Lanka hire`,
      "Sri Lanka private chauffeur car",
      "Sri Lanka van rental with driver",
      "Ominiyet Tours fleet",
    ],
    alternates: {
      canonical: `https://ominiyet.com/vehicles/${vehicle.slug || slug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://ominiyet.com/vehicles/${vehicle.slug || slug}`,
      siteName: "Ominiyet Tours",
      images: [
        {
          url: vehicle.image || vehicle.imageUrl || "/logo.png",
          width: 1200,
          height: 630,
          alt: `${vehicle.name} Sri Lanka`,
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [vehicle.image || vehicle.imageUrl || "/logo.png"],
    },
  };
}

export default async function VehicleDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const vehicle = await fetchVehicleBySlug(slug);

  const jsonLd = vehicle
    ? {
        "@context": "https://schema.org",
        "@type": "Product",
        name: `${vehicle.name} - Sri Lanka Chauffeur Vehicle`,
        description: vehicle.description,
        image: vehicle.image || vehicle.imageUrl,
        brand: {
          "@type": "Brand",
          name: "Ominiyet Tours",
        },
        offers: {
          "@type": "Offer",
          price: "75",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          url: `https://ominiyet.com/vehicles/${vehicle.slug || slug}`,
        },
      }
    : null;

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <VehicleDetailClient params={params} />
    </>
  );
}
