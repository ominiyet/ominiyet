import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Calendar,
  Clock,
  Compass,
  CheckCircle2,
  MapPin,
  MessageSquare,
  PhoneCall,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Luggage,
  Ticket,
  Shirt,
} from "lucide-react";
import { fetchDestinationById, fetchActiveDestinations } from "@/lib/destinationData";
import { fetchActivePackages } from "@/lib/packageData";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  try {
    const destinations = await fetchActiveDestinations();
    const params: { id: string }[] = [];
    const seen = new Set<string>();

    for (const dest of destinations) {
      if (dest.id && !seen.has(String(dest.id))) {
        seen.add(String(dest.id));
        params.push({ id: String(dest.id) });
      }
      if (dest.slug && !seen.has(dest.slug)) {
        seen.add(dest.slug);
        params.push({ id: dest.slug });
      }
    }

    return params;
  } catch (err) {
    console.warn("generateStaticParams for destinations fallback:", err);
    return [];
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const dest = await fetchDestinationById(id);

  if (!dest) {
    return {
      title: "Sri Lanka Destination Guide | Ominiyet Tours",
      description: "Explore Sri Lanka's finest travel destinations with Ominiyet Tours.",
    };
  }

  const title = `${dest.name} Travel Guide & Private Tours | Ominiyet Sri Lanka`;
  const description = `${dest.overview?.slice(0, 155) || dest.name}... Book tailor-made private chauffeur day tours and multi-day packages with Ominiyet Tours.`;

  return {
    title,
    description,
    keywords: [
      `${dest.name} Sri Lanka`,
      `${dest.name} tour from Colombo`,
      `${dest.name} day tour from Colombo`,
      `${dest.name} day trip`,
      `${dest.name} entrance fee and tour`,
      `${dest.name} best time to visit`,
      `${dest.name} private chauffeur`,
      `${dest.name} private driver Sri Lanka`,
      `${dest.name} day tour package`,
      `visit ${dest.name} Sri Lanka`,
      `things to do in ${dest.name}`,
      `${dest.name} travel guide 2026`,
      `${dest.name} sightseeing tour`,
      `${dest.name} holiday package`,
      `private tour guide ${dest.name}`,
      `how to get to ${dest.name} from Colombo`,
      `best tours in ${dest.name}`,
      `Ominiyet Tours ${dest.name}`,
      "Sri Lanka tour packages",
      "Sri Lanka private chauffeur tours",
      "Sri Lanka day tours",
    ],
    alternates: {
      canonical: `https://ominiyet.com/destinations/${dest.slug || id}`,
    },
    openGraph: {
      title,
      description,
      url: `https://ominiyet.com/destinations/${dest.slug || id}`,
      siteName: "Ominiyet Tours",
      images: [
        {
          url: dest.imageUrl || "/logo.png",
          width: 1200,
          height: 630,
          alt: `${dest.name} Sri Lanka - Private Chauffeur Day Tour | Ominiyet Tours`,
        },
      ],
      locale: "en_US",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [dest.imageUrl || "/logo.png"],
    },
  };
}

export default async function DestinationDetailPage({ params }: PageProps) {
  const { id } = await params;
  const dest = await fetchDestinationById(id);

  if (!dest) {
    notFound();
  }

  const [allDestinations, allPackages] = await Promise.all([
    fetchActiveDestinations(),
    fetchActivePackages(),
  ]);

  const otherDestinations = allDestinations
    .filter((d) => d.id !== dest.id && d.slug !== dest.slug)
    .slice(0, 3);

  // Find tours that visit this destination or match region
  const matchingTours = allPackages
    .filter(
      (p) =>
        (p.route && p.route.toLowerCase().includes(dest.name.toLowerCase().split(" ")[0])) ||
        (p.title && p.title.toLowerCase().includes(dest.name.toLowerCase().split(" ")[0])) ||
        (p.description && p.description.toLowerCase().includes(dest.name.toLowerCase().split(" ")[0]))
    )
    .slice(0, 3);

  const fallbackTours = matchingTours.length > 0 ? matchingTours : allPackages.slice(0, 3);

  const whatsappMessage = encodeURIComponent(
    `Hi Ominiyet Tours, I am interested in visiting "${dest.name}". Please share recommended private chauffeur day tours or holiday packages.`
  );
  const whatsappUrl = `https://wa.me/94706459413?text=${whatsappMessage}`;

  const jsonLdDestination = {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: dest.name,
    description: dest.overview,
    image: dest.imageUrl,
    url: `https://ominiyet.com/destinations/${dest.slug || id}`,
    ...(dest.latitude && dest.longitude
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: dest.latitude,
            longitude: dest.longitude,
          },
        }
      : {}),
    touristType: ["International Tourists", "Couples", "Families", "Culture Enthusiasts"],
  };

  const jsonLdBreadcrumbs = {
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
        name: "Destinations",
        item: "https://ominiyet.com/destinations",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: dest.name,
        item: `https://ominiyet.com/destinations/${dest.slug || id}`,
      },
    ],
  };

  const jsonLdFaq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `When is the best time of year to visit ${dest.name}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: dest.bestMonths || "Sri Lanka has year-round tropical warmth. Check our travel guide for detailed seasonal weather advice.",
        },
      },
      {
        "@type": "Question",
        name: `How do I travel to ${dest.name} from Colombo or the airport?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Ominiyet Tours provides private air-conditioned vehicles with English-speaking chauffeur guides directly from Colombo Airport (CMB) or your coastal hotel to ${dest.name}. All fuel, highway tolls, and parking are covered.`,
        },
      },
      {
        "@type": "Question",
        name: `What is the entrance fee or ticket price for ${dest.name}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: dest.ticketInfo || "Public access is free for scenic viewing; official archaeological sites require standard entry tickets purchased at the visitor gate.",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdDestination) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumbs) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
      />

      <div className="min-h-screen bg-[#FDFBF7] text-[#1A1A2E] font-sans pb-28 pt-20 sm:pt-24 lg:pt-28">
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#5C6B7A] pt-1">
            <Link href="/" className="hover:text-[#1A7A6E] transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/destinations" className="hover:text-[#1A7A6E] transition-colors">
              Destinations
            </Link>
            <span>/</span>
            <span className="text-[#1A1A2E] font-semibold truncate max-w-[220px] sm:max-w-none">
              {dest.name}
            </span>
          </nav>

          {/* Hero Banner */}
          <section className="relative rounded-3xl overflow-hidden bg-stone-900 border border-[#E2DDD5] min-h-[380px] sm:min-h-[460px] flex items-end p-6 sm:p-10 lg:p-12 shadow-xl">
            <img
              src={dest.imageUrl}
              alt={`${dest.name} Sri Lanka - Private Chauffeur Day Tour | Ominiyet Tours`}
              className="absolute inset-0 w-full h-full object-cover opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent pointer-events-none" />

            <div className="relative z-10 space-y-3 sm:space-y-4 max-w-3xl text-white">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#FF6500] text-white">
                  {dest.regionLabel || dest.region}
                </span>
                {dest.badge && (
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#1A7A6E] text-white">
                    {dest.badge.text}
                  </span>
                )}
                {dest.tag && (
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/20 backdrop-blur-md text-white border border-white/20">
                    {dest.tag}
                  </span>
                )}
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                {dest.name}
              </h1>

              {dest.sub && (
                <p className="text-xs sm:text-sm lg:text-base text-amber-200 font-medium">
                  {dest.sub}
                </p>
              )}

              <p className="text-xs sm:text-sm text-stone-200 leading-relaxed max-w-2xl line-clamp-3">
                {dest.overview}
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#20ba59] active:scale-95 text-white font-bold text-xs sm:text-sm shadow-lg transition-all cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Plan a Visit on WhatsApp (+94 70 645 9413)</span>
                </a>

                <Link
                  href="/packages"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-stone-100 text-[#1A1A2E] font-bold text-xs sm:text-sm shadow-md transition-all"
                >
                  <Compass className="w-4 h-4 text-[#1A7A6E]" />
                  <span>Browse Tour Packages</span>
                </Link>
              </div>
            </div>
          </section>

          {/* Quick Info Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {dest.bestMonths && (
              <div className="bg-white p-5 rounded-2xl border border-[#E2DDD5] shadow-xs space-y-1">
                <Calendar className="w-5 h-5 text-[#FF6500]" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#5C6B7A] block">
                  Best Time to Visit
                </span>
                <span className="text-xs sm:text-sm font-bold text-[#1A1A2E] block">
                  {dest.bestMonths.split("(")[0]}
                </span>
              </div>
            )}

            {dest.recommendedDuration && (
              <div className="bg-white p-5 rounded-2xl border border-[#E2DDD5] shadow-xs space-y-1">
                <Clock className="w-5 h-5 text-[#1A7A6E]" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#5C6B7A] block">
                  Recommended Time
                </span>
                <span className="text-xs sm:text-sm font-bold text-[#1A1A2E] block">
                  {dest.recommendedDuration}
                </span>
              </div>
            )}

            {dest.distanceFromVilla && (
              <div className="bg-white p-5 rounded-2xl border border-[#E2DDD5] shadow-xs space-y-1">
                <MapPin className="w-5 h-5 text-[#FF6500]" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#5C6B7A] block">
                  Travel Distance
                </span>
                <span className="text-xs sm:text-sm font-bold text-[#1A1A2E] block">
                  {dest.distanceFromVilla.split("(")[0]}
                </span>
              </div>
            )}

            <div className="bg-white p-5 rounded-2xl border border-[#E2DDD5] shadow-xs space-y-1">
              <ShieldCheck className="w-5 h-5 text-[#1A7A6E]" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#5C6B7A] block">
                Transport Mode
              </span>
              <span className="text-xs sm:text-sm font-bold text-[#1A1A2E] block">
                Private AC Chauffeur
              </span>
            </div>
          </div>

          {/* Main Content & Sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-8">
              {/* Detailed Overview */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2DDD5] shadow-xs space-y-4">
                <h2 className="text-xl sm:text-2xl font-black text-[#1A1A2E]">
                  About {dest.name}
                </h2>
                <p className="text-xs sm:text-sm text-[#5C6B7A] leading-relaxed">
                  {dest.overview}
                </p>

                {dest.highlights && (
                  <div className="pt-4 border-t border-stone-100 space-y-2">
                    <h3 className="text-sm font-bold text-[#1A1A2E]">Key Highlights &amp; Sights:</h3>
                    <p className="text-xs sm:text-sm text-[#5C6B7A] leading-relaxed">
                      {dest.highlights}
                    </p>
                  </div>
                )}
              </div>

              {/* Practical Travel Guide Details */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2DDD5] shadow-xs space-y-6">
                <h2 className="text-xl sm:text-2xl font-black text-[#1A1A2E]">
                  Practical Travel Advice
                </h2>

                <div className="space-y-4">
                  {dest.ticketInfo && (
                    <div className="bg-[#FAF8F5] p-4 rounded-2xl border border-stone-200 flex items-start gap-3">
                      <Ticket className="w-5 h-5 text-[#FF6500] shrink-0 mt-0.5" />
                      <div>
                        <strong className="block text-xs sm:text-sm text-[#1A1A2E] mb-0.5">
                          Tickets &amp; Entry Permits:
                        </strong>
                        <p className="text-xs sm:text-[13px] text-[#5C6B7A]">
                          {dest.ticketInfo}
                        </p>
                      </div>
                    </div>
                  )}

                  {dest.dressCode && (
                    <div className="bg-[#FAF8F5] p-4 rounded-2xl border border-stone-200 flex items-start gap-3">
                      <Shirt className="w-5 h-5 text-[#1A7A6E] shrink-0 mt-0.5" />
                      <div>
                        <strong className="block text-xs sm:text-sm text-[#1A1A2E] mb-0.5">
                          Dress Code Guidelines:
                        </strong>
                        <p className="text-xs sm:text-[13px] text-[#5C6B7A]">
                          {dest.dressCode}
                        </p>
                      </div>
                    </div>
                  )}

                  {dest.packingTips && (
                    <div className="bg-[#FAF8F5] p-4 rounded-2xl border border-stone-200 flex items-start gap-3">
                      <Luggage className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                      <div>
                        <strong className="block text-xs sm:text-sm text-[#1A1A2E] mb-0.5">
                          What to Pack:
                        </strong>
                        <p className="text-xs sm:text-[13px] text-[#5C6B7A]">
                          {dest.packingTips}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* FAQs */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2DDD5] shadow-xs space-y-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#FF6500]" />
                  <h2 className="text-xl sm:text-2xl font-black text-[#1A1A2E]">
                    Frequently Asked Questions
                  </h2>
                </div>
                <div className="space-y-3">
                  <details className="group bg-[#FAF8F5] rounded-2xl border border-[#E2DDD5] p-4 cursor-pointer" open>
                    <summary className="font-bold text-xs sm:text-sm text-[#1A1A2E] flex justify-between items-center">
                      <span>When is the best season to visit {dest.name}?</span>
                      <span className="text-[#FF6500] font-mono group-open:rotate-180 transition-transform">▼</span>
                    </summary>
                    <p className="text-xs sm:text-[13px] text-[#5C6B7A] mt-2 leading-relaxed">
                      {dest.bestMonths || "Sri Lanka has two pleasant travel seasons. Contact our concierge for exact monthly climate recommendations."}
                    </p>
                  </details>

                  <details className="group bg-[#FAF8F5] rounded-2xl border border-[#E2DDD5] p-4 cursor-pointer">
                    <summary className="font-bold text-xs sm:text-sm text-[#1A1A2E] flex justify-between items-center">
                      <span>Can we do a private day trip to {dest.name} from our beach hotel?</span>
                      <span className="text-[#FF6500] font-mono group-open:rotate-180 transition-transform">▼</span>
                    </summary>
                    <p className="text-xs sm:text-[13px] text-[#5C6B7A] mt-2 leading-relaxed">
                      Yes! Ominiyet Tours operates daily private chauffeur tours from Colombo, Bentota, Galle, Unawatuna, Mirissa, and Weligama to {dest.name} with early-morning departures to maximize sightseeing time.
                    </p>
                  </details>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2DDD5] shadow-lg space-y-5 sticky top-28">
                <div>
                  <span className="text-[11px] font-bold text-[#FF6500] uppercase tracking-wider block mb-1">
                    Private Tour Planning
                  </span>
                  <h3 className="text-xl font-black text-[#1A1A2E]">
                    Visit {dest.name.split(" ")[0]}
                  </h3>
                  <p className="text-xs text-[#5C6B7A] mt-1 leading-relaxed">
                    Custom day trip or multi-day itinerary with an English-speaking private chauffeur.
                  </p>
                </div>

                <div className="space-y-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 px-4 rounded-full bg-[#25D366] hover:bg-[#20ba59] active:scale-95 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Inquire on WhatsApp (+94 70 645 9413)</span>
                  </a>

                  <a
                    href="tel:+94706459413"
                    className="w-full py-3 px-4 rounded-full border border-[#1A1A2E] hover:bg-[#1A1A2E] hover:text-white text-[#1A1A2E] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>Call Concierge: +94 70 645 9413</span>
                  </a>

                  <Link
                    href="/packages"
                    className="w-full py-3 px-4 rounded-full bg-[#FAF8F5] hover:bg-[#EAE4D8] text-[#1A1A2E] font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Compass className="w-4 h-4 text-[#1A7A6E]" />
                    <span>Explore All Tour Packages</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Related Tours Section */}
          {fallbackTours.length > 0 && (
            <section className="pt-8 sm:pt-10 border-t border-[#E2DDD5] space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-[#FF6500] uppercase tracking-wider block">
                    Curated Itineraries
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-[#1A1A2E]">
                    Tour Packages Visiting {dest.name.split(" ")[0]}
                  </h3>
                </div>
                <Link
                  href="/packages"
                  className="text-xs sm:text-sm font-bold text-[#1A7A6E] hover:underline flex items-center gap-1"
                >
                  <span>All Packages</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {fallbackTours.map((t) => (
                  <Link
                    key={t.id}
                    href={`/packages/${t.slug || t.id}`}
                    className="group bg-white rounded-3xl overflow-hidden border border-[#E2DDD5] shadow-2xs hover:shadow-xl transition-all"
                  >
                    <div className="relative h-48 w-full overflow-hidden">
                      <img
                        src={t.image}
                        alt={t.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 bg-[#1A7A6E] text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                        {t.days || "Private Tour"}
                      </div>
                    </div>
                    <div className="p-5 space-y-2">
                      <h4 className="font-bold text-sm sm:text-base text-[#1A1A2E] group-hover:text-[#1A7A6E] transition-colors line-clamp-1">
                        {t.title}
                      </h4>
                      <p className="text-xs text-[#5C6B7A] line-clamp-2">
                        {t.description}
                      </p>
                      <div className="pt-2 text-xs font-bold text-[#FF6500] flex items-center gap-1">
                        <span>View Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Other Destinations */}
          {otherDestinations.length > 0 && (
            <section className="pt-8 sm:pt-10 border-t border-[#E2DDD5] space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-[#1A7A6E] uppercase tracking-wider block">
                    More Sri Lanka Highlights
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-[#1A1A2E]">
                    Explore Other Destinations
                  </h3>
                </div>
                <Link
                  href="/destinations"
                  className="text-xs sm:text-sm font-bold text-[#1A7A6E] hover:underline flex items-center gap-1"
                >
                  <span>All Destinations</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {otherDestinations.map((od) => (
                  <Link
                    key={od.id}
                    href={`/destinations/${od.slug || od.id}`}
                    className="group bg-white rounded-3xl overflow-hidden border border-[#E2DDD5] shadow-2xs hover:shadow-xl transition-all"
                  >
                    <div className="relative h-44 w-full overflow-hidden">
                      <img
                        src={od.imageUrl}
                        alt={`${od.name} Sri Lanka - Private Chauffeur Day Tour | Ominiyet Tours`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 bg-[#FF6500] text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                        {od.regionLabel || od.region}
                      </div>
                    </div>
                    <div className="p-5 space-y-1.5">
                      <h4 className="font-bold text-sm sm:text-base text-[#1A1A2E] group-hover:text-[#1A7A6E] transition-colors line-clamp-1">
                        {od.name}
                      </h4>
                      <p className="text-xs text-[#5C6B7A] line-clamp-2">
                        {od.overview}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
