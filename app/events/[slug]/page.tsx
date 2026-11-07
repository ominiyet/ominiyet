import type { Metadata } from "next";
import { fetchEventBySlug } from "@/lib/eventData";
import EventDetailClient from "./EventDetailClient";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = await fetchEventBySlug(slug);

  if (!event) {
    return {
      title: "Cultural Event & Festival | Sri Lanka | Ominiyet",
      description: "Experience vibrant Sri Lankan festivals and seasonal events with private chauffeur transport.",
      alternates: {
        canonical: `/events/${slug}`,
      },
    };
  }

  const title = `${event.title} | Sri Lanka Cultural Events | Ominiyet`;
  const description =
    event.description ||
    `Experience ${event.title} in ${event.location || "Sri Lanka"}. Enjoy private chauffeur transport and insider access with Ominiyet Tours.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/events/${slug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://ominiyet.com/events/${slug}`,
      images: event.imageUrl
        ? [
            {
              url: event.imageUrl,
              width: 1200,
              height: 630,
              alt: event.title,
            },
          ]
        : undefined,
      type: "website",
    },
  };
}

export default async function EventPage({ params }: Props) {
  const { slug } = await params;
  const event = await fetchEventBySlug(slug);

  const jsonLd = event
    ? {
        "@context": "https://schema.org",
        "@type": "Event",
        name: event.title,
        description: event.description,
        startDate: event.eventDate || "2026-01-01",
        endDate: event.endDate || event.eventDate || "2026-01-02",
        location: {
          "@type": "Place",
          name: event.location || "Sri Lanka",
          address: {
            "@type": "PostalAddress",
            addressCountry: "LK",
          },
        },
        image: event.imageUrl,
        organizer: {
          "@type": "Organization",
          name: "Ominiyet Tours Sri Lanka",
          url: "https://ominiyet.com",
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
      <EventDetailClient slug={slug} />
    </>
  );
}
