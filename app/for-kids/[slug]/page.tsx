import type { Metadata } from "next";
import { fetchKidActivityBySlug } from "@/lib/kidActivityData";
import ForKidsDetailClient from "./ForKidsDetailClient";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const activity = await fetchKidActivityBySlug(slug);

  if (!activity) {
    return {
      title: "Family & Kids Activity | Sri Lanka | Ominiyet",
      description: "Exciting and safe child-friendly experiences in Sri Lanka with private chauffeur transport.",
      alternates: {
        canonical: `/for-kids/${slug}`,
      },
    };
  }

  const title = `${activity.title} | Sri Lanka Family Activity | Ominiyet`;
  const description =
    activity.subTitle ||
    activity.overview ||
    `Join ${activity.title} in Sri Lanka. Tailored for families and children (${activity.ageGroup || "all ages"}). Safe, fully supervised private chauffeur experience.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/for-kids/${slug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://ominiyet.com/for-kids/${slug}`,
      images: activity.image
        ? [
            {
              url: activity.image,
              width: 1200,
              height: 630,
              alt: activity.title,
            },
          ]
        : undefined,
      type: "website",
    },
  };
}

export default async function KidActivityPage({ params }: Props) {
  const { slug } = await params;
  const activity = await fetchKidActivityBySlug(slug);

  const jsonLd = activity
    ? {
        "@context": "https://schema.org",
        "@type": "TouristAttraction",
        name: activity.title,
        description: activity.subTitle || activity.overview,
        image: activity.image,
        isAccessibleForFree: false,
        audience: {
          "@type": "Audience",
          audienceType: "Families with Children",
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
      <ForKidsDetailClient slug={slug} />
    </>
  );
}
