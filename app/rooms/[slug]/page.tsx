import type { Metadata } from "next";
import { fetchRoomBySlug } from "@/lib/roomData";
import RoomDetailClient from "./RoomDetailClient";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const room = await fetchRoomBySlug(slug);

  if (!room) {
    return {
      title: "Luxury Room & Suite | Ominiyet Villa Sri Lanka",
      description: "Experience boutique luxury accommodation with private chauffeur services in Sri Lanka.",
      alternates: {
        canonical: `/rooms/${slug}`,
      },
    };
  }

  const title = `${room.title} | Luxury Suite Sri Lanka | Ominiyet Villa`;
  const description =
    room.subTitle ||
    room.overview ||
    `Stay in the ${room.title} at Ominiyet Villa, Sri Lanka. Features ${room.bedConfiguration || "plush bedding"}, ${room.size || "spacious area"}, and ocean breezes.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/rooms/${slug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://ominiyet.com/rooms/${slug}`,
      images: [
        {
          url: room.image || "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80",
          width: 1200,
          height: 630,
          alt: room.title,
        },
      ],
      type: "website",
    },
  };
}

export default async function RoomPage({ params }: Props) {
  const { slug } = await params;
  const room = await fetchRoomBySlug(slug);

  const jsonLd = room
    ? {
        "@context": "https://schema.org",
        "@type": "HotelRoom",
        name: room.title,
        description: room.subTitle || room.overview,
        occupancy: {
          "@type": "QuantitativeValue",
          value: room.maxAdults || 2,
        },
        bed: {
          "@type": "BedDetails",
          typeOfBed: room.bedConfiguration || "King Bed",
        },
        offers: {
          "@type": "Offer",
          price: room.price.replace(/[^0-9.]/g, "") || "150",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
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
      <RoomDetailClient slug={slug} />
    </>
  );
}
