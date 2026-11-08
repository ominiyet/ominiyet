import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Calendar,
  Car,
  Clock,
  Compass,
  CheckCircle2,
  MapPin,
  MessageSquare,
  PhoneCall,
  Sparkles,
  Users,
  ShieldCheck,
  ArrowRight,
  Star,
} from "lucide-react";
import { fetchPackageById, fetchActivePackages } from "@/lib/packageData";
import SEOContent from "@/components/SEOContent";
import { getKeywordsForPage } from "@/data/seo-keywords";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const tour = await fetchPackageById(slug);

  if (!tour) {
    return {
      title: "Sri Lanka Private Chauffeur Tour | Ominiyet Tours",
      description:
        "Book private chauffeur tours and custom holiday packages across Sri Lanka.",
    };
  }

  const durationStr = tour.days || "Multi-Day";
  const title = `${tour.title} | Sri Lanka Private Chauffeur Tour (${durationStr})`;
  const description = `Book the ${tour.title} private chauffeur holiday in Sri Lanka. Tailor-made for UK, German, Australian & US tourists with licensed English-speaking driver, luxury AC vehicle & all fuel included.`;

  return {
    title,
    description,
    keywords: [
      `Sri Lanka private chauffeur ${durationStr}`,
      `${tour.title} Sri Lanka`,
      ...getKeywordsForPage("packages"),
      "Sigiriya day tour from Colombo",
      "Ella Kandy tour package",
      "Yala safari private tour",
      "Sri Lanka airport transfer to hotel",
      "Sri Lanka private driver hire",
      "Ominiyet Tours",
    ],
    alternates: {
      canonical: `https://ominiyet.com/packages/${tour.slug || slug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://ominiyet.com/tours/${tour.slug || slug}`,
      siteName: "Ominiyet Tours",
      images: [
        {
          url: tour.image || "/logo.png",
          width: 1200,
          height: 630,
          alt: `${tour.title} Sri Lanka Private Chauffeur Tour`,
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [tour.image || "/logo.png"],
    },
  };
}

export default async function TourSlugPage({ params }: PageProps) {
  const { slug } = await params;
  const tour = await fetchPackageById(slug);

  if (!tour) {
    notFound();
  }

  const allPackages = await fetchActivePackages();
  const relatedTours = allPackages
    .filter((p) => p.id !== tour.id && p.slug !== tour.slug)
    .slice(0, 3);

  const whatsappMessage = encodeURIComponent(
    `Hi Ominiyet Tours, I am interested in booking the "${tour.title}" private chauffeur tour (${tour.days}). Please share dates, availability, and a customized itinerary quote.`
  );
  const whatsappUrl = `https://wa.me/94706459413?text=${whatsappMessage}`;

  // Structured Data (TouristTrip, FAQPage, BreadcrumbList)
  const jsonLdTrip = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: `${tour.title} | Sri Lanka Private Chauffeur Tour`,
    description: tour.description,
    touristType: ["UK Tourists", "German Tourists", "Australian Tourists", "US Tourists", "Couples", "Families"],
    provider: {
      "@type": "TravelAgency",
      name: "Ominiyet Tours",
      url: "https://ominiyet.com",
      telephone: "+94706459413",
      priceRange: "$$",
    },
    offers: {
      "@type": "Offer",
      price: tour.price ? tour.price.replace(/[^0-9.]/g, "") || "180" : "180",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: `https://ominiyet.com/tours/${tour.slug || slug}`,
    },
  };

  const jsonLdFaq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `How does the ${tour.title} private chauffeur tour work?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: "Your dedicated private English-speaking chauffeur guide meets you at Bandaranaike International Airport (CMB) or your hotel. You travel in a modern, air-conditioned vehicle exclusively reserved for your party with full flexibility to adjust daily departure times and photography stops.",
        },
      },
      {
        "@type": "Question",
        name: "Are fuel, parking, and express highway tolls included?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, 100% of fuel, highway tolls, parking fees, and driver accommodation/allowances are included in our transparent upfront rates with zero surprise charges.",
        },
      },
      {
        "@type": "Question",
        name: "Is this tour suitable for international tourists from the UK, Germany, and Australia?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Absolutely. Over 85% of our guests arrive from the UK, Germany, Australia, and the USA. Our guides speak fluent English, drive with European safety standards, and are trained in medical and cultural travel protocols.",
        },
      },
    ],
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
        name: "Tours",
        item: "https://ominiyet.com/packages",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: tour.title,
        item: `https://ominiyet.com/tours/${tour.slug || slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdTrip) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumbs) }}
      />

      <div className="min-h-screen bg-[#FDFBF7] text-[#1A1A2E] font-sans pb-28 pt-20 sm:pt-24 lg:pt-28">
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#5C6B7A] pt-1">
            <Link href="/" className="hover:text-[#1A7A6E] transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/packages" className="hover:text-[#1A7A6E] transition-colors">
              Tour Packages
            </Link>
            <span>/</span>
            <span className="text-[#1A1A2E] font-semibold truncate max-w-[220px] sm:max-w-none">
              {tour.title}
            </span>
          </nav>

          {/* Hero Banner */}
          <section className="relative rounded-3xl overflow-hidden bg-stone-900 border border-[#E2DDD5] min-h-[360px] sm:min-h-[440px] flex items-end p-6 sm:p-10 lg:p-12 shadow-xl">
            <img
              src={tour.image}
              alt={`${tour.title} - Sri Lanka Private Chauffeur Tour`}
              className="absolute inset-0 w-full h-full object-cover opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent pointer-events-none" />

            <div className="relative z-10 space-y-3 sm:space-y-4 max-w-3xl text-white">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#FF6500] text-white">
                  Private Chauffeur Tour
                </span>
                {tour.days && (
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#1A7A6E] text-white flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{tour.days}</span>
                  </span>
                )}
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/20 backdrop-blur-md text-white flex items-center gap-1 border border-white/20">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>4.9 / 5 Guest Rating</span>
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                {tour.title} | Sri Lanka Private Chauffeur Tour
              </h1>

              <p className="text-xs sm:text-sm lg:text-base text-stone-200 leading-relaxed max-w-2xl">
                {tour.description}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#20ba59] active:scale-95 text-white font-bold text-xs sm:text-sm shadow-lg transition-all"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Book on WhatsApp (+94 70 645 9413)</span>
                </a>

                <Link
                  href={`/packages/${tour.slug || tour.id}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-stone-100 text-[#1A1A2E] font-bold text-xs sm:text-sm shadow-md transition-all"
                >
                  <Compass className="w-4 h-4 text-[#1A7A6E]" />
                  <span>Interactive Route &amp; Map</span>
                </Link>
              </div>
            </div>
          </section>

          {/* Value Pillars */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            <div className="bg-white p-4 rounded-2xl border border-[#E2DDD5] shadow-2xs space-y-1">
              <ShieldCheck className="w-5 h-5 text-[#1A7A6E]" />
              <div className="text-xs font-bold text-[#1A1A2E]">100% Private Vehicle</div>
              <div className="text-[11px] text-[#5C6B7A]">Exclusive for your travel group</div>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-[#E2DDD5] shadow-2xs space-y-1">
              <Users className="w-5 h-5 text-[#FF6500]" />
              <div className="text-xs font-bold text-[#1A1A2E]">English-Speaking Guide</div>
              <div className="text-[11px] text-[#5C6B7A]">Experienced local chauffeur</div>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-[#E2DDD5] shadow-2xs space-y-1">
              <Car className="w-5 h-5 text-[#1A7A6E]" />
              <div className="text-xs font-bold text-[#1A1A2E]">All Tolls &amp; Fuel Included</div>
              <div className="text-[11px] text-[#5C6B7A]">Zero hidden expenses</div>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-[#E2DDD5] shadow-2xs space-y-1">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <div className="text-xs font-bold text-[#1A1A2E]">Free Date Changes</div>
              <div className="text-[11px] text-[#5C6B7A]">Flexible cancellation policy</div>
            </div>
          </div>

          {/* Two-Column Tour Details */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-8">
              {/* Overview & Key Highlights */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2DDD5] shadow-xs space-y-4">
                <h2 className="text-xl sm:text-2xl font-black text-[#1A1A2E]">
                  Tour Circuit Overview
                </h2>
                <p className="text-xs sm:text-sm text-[#5C6B7A] leading-relaxed">
                  Experience Sri Lanka without the stress of public transport or self-driving. Your licensed private chauffeur guide manages all navigation, mountain passes, parking, and logistics while you enjoy breathtaking views and cultural landmarks.
                </p>

                {tour.route && (
                  <div className="bg-[#FAF8F5] p-4 rounded-2xl border border-[#EFECE6] flex items-start gap-3 text-xs sm:text-sm">
                    <MapPin className="w-4 h-4 text-[#FF6500] shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-[#1A1A2E] mb-0.5">Route Circuit:</strong>
                      <span className="text-[#5C6B7A]">{tour.route}</span>
                    </div>
                  </div>
                )}

                {tour.inclusions && tour.inclusions.length > 0 && (
                  <div className="pt-4 border-t border-stone-100">
                    <h3 className="text-sm font-bold text-[#1A1A2E] mb-3">
                      Included in this Package:
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {tour.inclusions.map((inc, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-[#1A1A2E]">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span>{inc}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Day-by-Day Itinerary if available */}
              {tour.itinerary && tour.itinerary.length > 0 && (
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2DDD5] shadow-xs space-y-4">
                  <h2 className="text-xl sm:text-2xl font-black text-[#1A1A2E]">
                    Detailed Daily Itinerary
                  </h2>
                  <div className="space-y-4">
                    {tour.itinerary.map((item, idx) => (
                      <div
                        key={idx}
                        className="bg-[#FAF8F5] p-4 rounded-2xl border border-[#E2DDD5] space-y-1"
                      >
                        <div className="text-xs font-bold text-[#FF6500]">
                          Day {item.day || idx + 1}
                        </div>
                        <h3 className="text-sm sm:text-base font-bold text-[#1A1A2E]">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#5C6B7A] leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* FAQ Section */}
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
                      <span>How do I reserve this tour package?</span>
                      <span className="text-[#FF6500] font-mono group-open:rotate-180 transition-transform">▼</span>
                    </summary>
                    <p className="text-xs sm:text-[13px] text-[#5C6B7A] mt-2 leading-relaxed">
                      Simply message our team on WhatsApp or phone. We will confirm dates, vehicle type, and send a customized quote. No upfront booking fee is required to initiate your reservation.
                    </p>
                  </details>

                  <details className="group bg-[#FAF8F5] rounded-2xl border border-[#E2DDD5] p-4 cursor-pointer">
                    <summary className="font-bold text-xs sm:text-sm text-[#1A1A2E] flex justify-between items-center">
                      <span>Where can pickup take place?</span>
                      <summary className="text-[#FF6500] font-mono group-open:rotate-180 transition-transform">▼</summary>
                    </summary>
                    <p className="text-xs sm:text-[13px] text-[#5C6B7A] mt-2 leading-relaxed">
                      Anywhere in Sri Lanka! We can pick you up directly at Colombo Bandaranaike Airport (CMB) terminal arrivals, any Colombo hotel, or coastal resorts (Bentota, Galle, Mirissa, Weligama).
                    </p>
                  </details>

                  <details className="group bg-[#FAF8F5] rounded-2xl border border-[#E2DDD5] p-4 cursor-pointer">
                    <summary className="font-bold text-xs sm:text-sm text-[#1A1A2E] flex justify-between items-center">
                      <span>Can we modify the pace and add special stops?</span>
                      <span className="text-[#FF6500] font-mono group-open:rotate-180 transition-transform">▼</span>
                    </summary>
                    <p className="text-xs sm:text-[13px] text-[#5C6B7A] mt-2 leading-relaxed">
                      Yes. Since you have a private vehicle and chauffeur guide, you decide the pace. Feel free to stop for fresh king coconuts, roadside photography, scenic viewpoints, or local dining.
                    </p>
                  </details>
                </div>
              </div>
            </div>

            {/* Sidebar Sticky Card */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2DDD5] shadow-lg space-y-5 sticky top-28">
                <div>
                  <span className="text-[11px] font-bold text-[#FF6500] uppercase tracking-wider block mb-1">
                    Direct Concierge Reservation
                  </span>
                  <h3 className="text-xl font-black text-[#1A1A2E]">
                    Book Your Journey
                  </h3>
                  <p className="text-xs text-[#5C6B7A] mt-1 leading-relaxed">
                    Instant confirmation directly with our tour coordinators.
                  </p>
                </div>

                {tour.price && (
                  <div className="bg-[#FAF8F5] p-4 rounded-2xl border border-[#E2DDD5]">
                    <span className="text-xs text-[#5C6B7A] block">Starting Rate</span>
                    <div className="flex items-baseline gap-1 mt-0.5">
                      <span className="text-3xl font-black text-[#FF6500]">
                        {tour.price}
                      </span>
                      {tour.pricePer && (
                        <span className="text-xs font-semibold text-[#5C6B7A]">
                          / {tour.pricePer}
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-emerald-700 font-semibold block mt-1">
                      Private AC vehicle, driver &amp; fuel included
                    </span>
                  </div>
                )}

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
                    href={`/packages/${tour.slug || tour.id}`}
                    className="w-full py-3 px-4 rounded-full bg-[#FAF8F5] hover:bg-[#EAE4D8] text-[#1A1A2E] font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Compass className="w-4 h-4 text-[#1A7A6E]" />
                    <span>View Interactive Route Map</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Related Tours */}
          {relatedTours.length > 0 && (
            <section className="pt-8 sm:pt-10 border-t border-[#E2DDD5] space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-[#FF6500] uppercase tracking-wider block">
                    More Sri Lanka Adventures
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-[#1A1A2E]">
                    Other Popular Tour Packages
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
                {relatedTours.map((r) => (
                  <Link
                    key={r.id}
                    href={`/packages/${r.slug || r.id}`}
                    className="group bg-white rounded-3xl overflow-hidden border border-[#E2DDD5] shadow-2xs hover:shadow-xl transition-all"
                  >
                    <div className="relative h-48 w-full overflow-hidden">
                      <img
                        src={r.image}
                        alt={r.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 bg-[#1A7A6E] text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                        {r.days || "Private Tour"}
                      </div>
                    </div>
                    <div className="p-5 space-y-2">
                      <h4 className="font-bold text-sm sm:text-base text-[#1A1A2E] group-hover:text-[#1A7A6E] transition-colors line-clamp-1">
                        {r.title}
                      </h4>
                      <p className="text-xs text-[#5C6B7A] line-clamp-2">
                        {r.description}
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

          <SEOContent
            cluster="itinerariesPlanning"
            title={`Explore More Sri Lanka Private Tours Related to ${tour.title}`}
          />
        </div>
      </div>
    </>
  );
}
