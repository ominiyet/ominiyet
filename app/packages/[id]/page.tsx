import type { Metadata } from "next";
import { fetchPackageById, fetchActivePackages, fetchOneDayTours } from "@/lib/packageData";
import PackageDetailClient from "./PackageDetailClient";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  try {
    const [packages, oneDayTours] = await Promise.allSettled([
      fetchActivePackages(),
      fetchOneDayTours(),
    ]);

    const allTours = [
      ...(packages.status === "fulfilled" && Array.isArray(packages.value) ? packages.value : []),
      ...(oneDayTours.status === "fulfilled" && Array.isArray(oneDayTours.value) ? oneDayTours.value : []),
    ];

    const params: { id: string }[] = [];
    const seen = new Set<string>();

    for (const tour of allTours) {
      if (tour.id && !seen.has(String(tour.id))) {
        seen.add(String(tour.id));
        params.push({ id: String(tour.id) });
      }
      if (tour.slug && !seen.has(tour.slug)) {
        seen.add(tour.slug);
        params.push({ id: tour.slug });
      }
    }

    return params;
  } catch (err) {
    console.warn("generateStaticParams for packages fallback:", err);
    return [];
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const tour = await fetchPackageById(id);

  if (!tour) {
    return {
      title: "Sri Lanka Tour Package | Ominiyet Tours",
      description:
        "Experience curated private chauffeur tours across Sri Lanka with Ominiyet Tours.",
      alternates: {
        canonical: `https://ominiyet.com/packages/${id}`,
      },
    };
  }

  const locationContext = tour.locationName || "Colombo & Airport (CMB)";
  const pageTitle = `${tour.title} | Sri Lanka Tour Package from ${locationContext}`;
  const pageDescription = tour.description
    ? `${tour.description.slice(0, 155).trim()}... Private AC vehicle, fuel & licensed English-speaking chauffeur included. Free cancellation.`
    : `Book the ${tour.title} with Ominiyet Tours Sri Lanka. Dedicated private chauffeur, fuel, highway tolls & tailor-made photo stops included.`;

  return {
    title: pageTitle,
    description: pageDescription,
    keywords: [
      tour.title,
      `${tour.title} Sri Lanka`,
      "Sri Lanka tour package",
      "Sri Lanka private chauffeur",
      "Sri Lanka private driver",
      "Sri Lanka tour package UK tourists",
      "Sri Lanka tour package German tourists",
      "Sri Lanka tour package Australian tourists",
      tour.days ? `${tour.days} tour Sri Lanka` : "Sri Lanka itinerary",
      tour.locationName || "Sri Lanka travel",
      "Ominiyet Tours",
    ],
    alternates: {
      canonical: `https://ominiyet.com/packages/${tour.slug || id}`,
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: `https://ominiyet.com/packages/${tour.slug || id}`,
      siteName: "Ominiyet Tours",
      images: [
        {
          url: tour.image || "/logo.png",
          width: 1200,
          height: 630,
          alt: `${tour.title} - Sri Lanka Tour Package`,
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images: [tour.image || "/logo.png"],
    },
  };
}

export default async function PackageDetailPage({ params }: PageProps) {
  const { id } = await params;
  const tour = await fetchPackageById(id);

  // Structured Data (Schema.org TouristTrip, FAQPage, BreadcrumbList)
  const schemas: any[] = [];

  if (tour) {
    // 1. TouristTrip Schema
    schemas.push({
      "@context": "https://schema.org",
      "@type": "TouristTrip",
      name: `${tour.title} | Sri Lanka Tour Package`,
      description: tour.description,
      touristType: ["International Travelers", "Couples", "Families", "Adventure Travelers"],
      provider: {
        "@type": "TravelAgency",
        name: "Ominiyet Tours",
        url: "https://ominiyet.com",
        telephone: "+94706459413",
        priceRange: "$$",
      },
      offers: {
        "@type": "Offer",
        price: tour.price ? tour.price.replace(/[^0-9.]/g, "") || "150" : "150",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        url: `https://ominiyet.com/packages/${tour.slug || id}`,
      },
      ...(tour.itinerary && tour.itinerary.length > 0
        ? {
            itinerary: tour.itinerary.map((item, idx) => ({
              "@type": "Day",
              name: `Day ${item.day || idx + 1}: ${item.title}`,
              description: item.desc,
            })),
          }
        : {}),
    });

    // 2. FAQ Schema
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: `What is included in the ${tour.title} package?`,
          acceptedAnswer: {
            "@type": "Answer",
            text: "This package includes a 100% private air-conditioned vehicle exclusively for your group, an experienced English-speaking chauffeur guide, fuel, express highway tolls, and flexible photo and refreshment stops along the route.",
          },
        },
        {
          "@type": "Question",
          name: "Where does tour pickup and drop-off take place?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Door-to-door pickup is available anywhere in Sri Lanka: Bandaranaike International Airport (CMB), Colombo hotels, Ominiyet Villa in Unawatuna, or any coastal resort in Galle, Bentota, Mirissa, Weligama, or Tangalle.",
          },
        },
        {
          "@type": "Question",
          name: "Can the tour itinerary and stops be customized?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, all Ominiyet tour itineraries are completely flexible. You can add stops (such as tea factories, waterfalls, temples, or spice gardens), extend your stay in specific towns, or adjust departure times to suit your flight timings.",
          },
        },
        {
          "@type": "Question",
          name: "What is the cancellation and booking confirmation policy?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can reserve directly via WhatsApp or telephone with our tour manager. We offer flexible cancellation and free date modifications up to 48 hours before your journey begins.",
          },
        },
      ],
    });

    // 3. BreadcrumbList Schema
    schemas.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://ominiyet.com",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Tour Packages",
          item: "https://ominiyet.com/packages",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: tour.title,
          item: `https://ominiyet.com/packages/${tour.slug || id}`,
        },
      ],
    });
  }

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={`schema-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <PackageDetailClient params={params} />
    </>
  );
}
