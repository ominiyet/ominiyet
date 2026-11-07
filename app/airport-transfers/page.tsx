import type { Metadata } from "next";
import Link from "next/link";
import {
  Plane,
  Car,
  Clock,
  ShieldCheck,
  CheckCircle2,
  MapPin,
  MessageSquare,
  PhoneCall,
  Sparkles,
  ArrowRight,
  Luggage,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Sri Lanka Airport Transfers (CMB) | Bandaranaike Airport to Hotel Private Chauffeur",
  description:
    "Fixed-price private airport transfers from Colombo Bandaranaike International Airport (CMB) to Galle, Bentota, Kandy, Mirissa, Ella & Colombo hotels. 24/7 flight monitoring, highway tolls included.",
  keywords: [
    "Sri Lanka airport transfer",
    "Bandaranaike airport transfer",
    "Colombo airport taxi to Galle",
    "Colombo airport transfer to Bentota",
    "Colombo airport transfer to Kandy",
    "Colombo airport transfer to Mirissa",
    "Colombo airport transfer to Ella",
    "Sri Lanka airport transfer to hotel",
    "CMB airport private chauffeur",
    "Bandaranaike international airport taxi",
  ],
  alternates: {
    canonical: "https://ominiyet.com/airport-transfers",
  },
  openGraph: {
    title: "Sri Lanka Airport Transfers (CMB) | Bandaranaike Airport to Hotel Private Chauffeur",
    description:
      "24/7 private Colombo airport transfers (CMB) to all Sri Lanka hotels. Flight tracking, express highway tolls & meet-and-greet included.",
    url: "https://ominiyet.com/airport-transfers",
    siteName: "Ominiyet Tours",
    images: [
      {
        url: "/logo.png",
        width: 800,
        height: 800,
        alt: "Sri Lanka Airport Transfers Ominiyet",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sri Lanka Airport Transfers (CMB) | Private Chauffeur Service",
    description:
      "24/7 private transfers from CMB Airport to Galle, Bentota, Kandy & Colombo. Book on WhatsApp.",
    images: ["/logo.png"],
  },
};

interface TransferRoute {
  destination: string;
  region: string;
  distance: string;
  travelTime: string;
  sedanPrice: string;
  vanPrice: string;
  highlight: string;
}

const POPULAR_TRANSFER_ROUTES: TransferRoute[] = [
  {
    destination: "Colombo City Center",
    region: "Western Province",
    distance: "35 km",
    travelTime: "40 - 50 mins",
    sedanPrice: "$35 - $40",
    vanPrice: "$45 - $50",
    highlight: "Direct expressway transfer to all 5-star Colombo hotels",
  },
  {
    destination: "Negombo Beach & Lagoon",
    region: "Western Province",
    distance: "12 km",
    travelTime: "15 - 20 mins",
    sedanPrice: "$20 - $25",
    vanPrice: "$30 - $35",
    highlight: "Closest coastal beach town to CMB airport for arrival nights",
  },
  {
    destination: "Bentota, Beruwala & Aluthgama",
    region: "South-West Coast",
    distance: "110 km",
    travelTime: "1 hr 40 mins",
    sedanPrice: "$60 - $70",
    vanPrice: "$75 - $85",
    highlight: "Via Southern Expressway right to your beach resort door",
  },
  {
    destination: "Galle Fort, Unawatuna & Ominiyet Villa",
    region: "Southern Coast",
    distance: "150 km",
    travelTime: "2 hrs 15 mins",
    sedanPrice: "$75 - $85",
    vanPrice: "$95 - $105",
    highlight: "Expressway link to UNESCO Galle Fort & coastal surf bays",
  },
  {
    destination: "Mirissa, Weligama & Ahangama",
    region: "Deep South Coast",
    distance: "175 km",
    travelTime: "2 hrs 30 mins",
    sedanPrice: "$85 - $95",
    vanPrice: "$105 - $115",
    highlight: "Seamless transfer for whale watching & surf camps",
  },
  {
    destination: "Kandy (Sacred Cultural Capital)",
    region: "Central Hills",
    distance: "115 km",
    travelTime: "2 hrs 45 mins",
    sedanPrice: "$65 - $75",
    vanPrice: "$80 - $90",
    highlight: "Scenic route passing coconut valleys and spice hills",
  },
  {
    destination: "Ella Mountain Village",
    region: "Highlands",
    distance: "215 km",
    travelTime: "4 hrs 30 mins",
    sedanPrice: "$120 - $135",
    vanPrice: "$145 - $160",
    highlight: "Direct comfortable private transfer avoiding crowded trains",
  },
  {
    destination: "Sigiriya & Dambulla",
    region: "Cultural Triangle",
    distance: "145 km",
    travelTime: "3 hrs 15 mins",
    sedanPrice: "$75 - $85",
    vanPrice: "$95 - $105",
    highlight: "Direct transfer to Lion Rock hotels & resorts",
  },
];

export default function AirportTransfersPage() {
  const jsonLdService = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Sri Lanka Airport Transfer Service (CMB)",
    serviceType: "Airport Shuttle & Private Chauffeur Transfer",
    provider: {
      "@type": "TravelAgency",
      name: "Ominiyet Tours",
      url: "https://ominiyet.com",
      telephone: "+94706459413",
    },
    areaServed: {
      "@type": "Country",
      name: "Sri Lanka",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Colombo Airport Transfers",
      itemListElement: POPULAR_TRANSFER_ROUTES.map((route, idx) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: `CMB Airport to ${route.destination}`,
          description: `Private chauffeur transfer from Bandaranaike Airport to ${route.destination}. Travel time: ${route.travelTime}.`,
        },
        price: route.sedanPrice.replace(/[^0-9]/g, "").slice(0, 2),
        priceCurrency: "USD",
      })),
    },
  };

  const jsonLdFaq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How will I meet my chauffeur at Bandaranaike Airport (CMB)?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Your English-speaking chauffeur will wait for you inside the terminal arrival hall holding a clear personalized sign with your name. You receive the driver's direct WhatsApp contact before landing.",
        },
      },
      {
        "@type": "Question",
        name: "What happens if my international flight is delayed?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We track all flights in real-time. If your flight is delayed or arrives early, your chauffeur automatically adjusts pickup time. There are zero extra waiting charges.",
        },
      },
      {
        "@type": "Question",
        name: "Are express highway tolls and parking charges included?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, 100% of Southern Expressway tolls, airport parking, driver fees, and fuel are included in our transparent fixed quotation.",
        },
      },
      {
        "@type": "Question",
        name: "How much luggage can your vehicles carry?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Our sedans easily accommodate 2-3 large suitcases plus hand luggage. For families or groups with surfboards or 4+ large suitcases, we provide high-roof Toyota KDH luxury vans.",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdService) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
      />

      <div className="min-h-screen bg-[#FDFBF7] text-[#1A1A2E] font-sans pb-28 pt-20 sm:pt-24 lg:pt-28">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#5C6B7A]">
            <Link href="/" className="hover:text-[#1A7A6E] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#1A1A2E] font-semibold">Airport Transfers</span>
          </nav>

          {/* Hero Banner */}
          <section className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#0F2C4A] via-[#1A7A6E] to-[#146B62] text-white p-8 sm:p-12 lg:p-16 shadow-xl">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-xs font-bold uppercase tracking-wider">
                <Plane className="w-4 h-4 text-amber-300" />
                <span>Bandaranaike International Airport (CMB)</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
                Sri Lanka Airport Transfers
              </h1>

              <p className="text-xs sm:text-base lg:text-lg text-white/90 leading-relaxed">
                24/7 private air-conditioned airport chauffeur transfers between Colombo Airport (CMB) and all hotels, villas &amp; holiday destinations in Sri Lanka. 100% fixed transparent pricing with highway tolls included.
              </p>

              {/* Quick WhatsApp CTA */}
              <div className="flex flex-wrap items-center gap-3 pt-3">
                <a
                  href="https://wa.me/94706459413?text=Hi%20Ominiyet%20Tours!%20I%20would%20like%20to%20book%20an%20airport%20transfer%20from%20CMB%20Airport.%20Flight%20details:"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#FF6500] hover:bg-[#e05800] active:scale-95 text-white font-bold text-xs sm:text-sm shadow-lg transition-all cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Book Transfer on WhatsApp (+94 70 645 9413)</span>
                </a>

                <a
                  href="tel:+94706459413"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-bold text-xs sm:text-sm border border-white/30 transition-all cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Call 24/7 Concierge</span>
                </a>
              </div>
            </div>
          </section>

          {/* 4 Guarantees */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div className="bg-white p-5 rounded-2xl border border-[#E2DDD5] shadow-xs space-y-2">
              <Clock className="w-6 h-6 text-[#FF6500]" />
              <h3 className="text-sm font-bold text-[#1A1A2E]">Flight Delay Guarantee</h3>
              <p className="text-xs text-[#5C6B7A] leading-relaxed">
                We monitor your flight live. No extra charges if your flight lands late or gate customs take longer.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-[#E2DDD5] shadow-xs space-y-2">
              <Users className="w-6 h-6 text-[#1A7A6E]" />
              <h3 className="text-sm font-bold text-[#1A1A2E]">Terminal Meet &amp; Greet</h3>
              <p className="text-xs text-[#5C6B7A] leading-relaxed">
                Your driver greets you inside arrivals with a clear nameboard and assists with all heavy luggage.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-[#E2DDD5] shadow-xs space-y-2">
              <Car className="w-6 h-6 text-[#FF6500]" />
              <h3 className="text-sm font-bold text-[#1A1A2E]">Expressway Tolls Included</h3>
              <p className="text-xs text-[#5C6B7A] leading-relaxed">
                Fast, smooth highway journeys. All expressway toll tickets, parking, and vehicle fuel are 100% covered.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-[#E2DDD5] shadow-xs space-y-2">
              <ShieldCheck className="w-6 h-6 text-[#1A7A6E]" />
              <h3 className="text-sm font-bold text-[#1A1A2E]">Licensed &amp; Insured</h3>
              <p className="text-xs text-[#5C6B7A] leading-relaxed">
                Comprehensively insured luxury fleet driven by licensed, English-speaking professional chauffeurs.
              </p>
            </div>
          </div>

          {/* Transfer Pricing Table */}
          <section className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E2DDD5] shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold text-[#FF6500] uppercase tracking-wider block">
                  Fixed Transparent Fares
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-[#1A1A2E]">
                  Popular Airport Transfer Routes &amp; Rates
                </h2>
              </div>
              <span className="text-xs text-[#5C6B7A]">
                Rates include private vehicle, driver, fuel &amp; expressway tolls
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-stone-200 text-[#5C6B7A] font-bold text-[11px] uppercase tracking-wider">
                    <th className="py-3 px-4">Destination</th>
                    <th className="py-3 px-4">Distance &amp; Time</th>
                    <th className="py-3 px-4">Sedan / Hybrid (1-3 Pax)</th>
                    <th className="py-3 px-4">Luxury Van (4-8 Pax)</th>
                    <th className="py-3 px-4 text-right">Instant Booking</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {POPULAR_TRANSFER_ROUTES.map((route, idx) => (
                    <tr key={idx} className="hover:bg-stone-50/70 transition-colors">
                      <td className="py-4 px-4 font-bold text-[#1A1A2E]">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-[#FF6500] shrink-0" />
                          <div>
                            <span className="block">{route.destination}</span>
                            <span className="text-[11px] text-stone-400 font-normal">
                              {route.highlight}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-[#5C6B7A]">
                        <div>{route.distance}</div>
                        <div className="text-[11px] text-stone-400">{route.travelTime}</div>
                      </td>
                      <td className="py-4 px-4 font-extrabold text-[#1A7A6E]">
                        {route.sedanPrice}
                      </td>
                      <td className="py-4 px-4 font-extrabold text-[#FF6500]">
                        {route.vanPrice}
                      </td>
                      <td className="py-4 px-4 text-right">
                        <a
                          href={`https://wa.me/94706459413?text=Hi%20Ominiyet!%20I%20need%20a%20transfer%20from%20CMB%20Airport%20to%20${encodeURIComponent(
                            route.destination
                          )}.`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#1A7A6E] hover:bg-[#156359] text-white font-bold text-xs transition-all shadow-2xs"
                        >
                          <span>Reserve</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Vehicle Options for Airport Transfers */}
          <section className="space-y-6">
            <div>
              <span className="text-xs font-bold text-[#1A7A6E] uppercase tracking-wider block">
                Your Private Airport Fleet
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#1A1A2E]">
                Select the Ideal Vehicle for Your Arrival
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-3xl p-6 border border-[#E2DDD5] shadow-xs space-y-3">
                <div className="text-xs font-bold text-[#1A7A6E] uppercase tracking-wider">
                  Sedan / Economy Hybrid
                </div>
                <h3 className="text-lg font-bold text-[#1A1A2E]">
                  Toyota Prius / Honda Insight
                </h3>
                <p className="text-xs text-[#5C6B7A] leading-relaxed">
                  Perfect for solo travelers, couples, or business travelers with up to 2-3 standard suitcases. Whisper-quiet hybrid ride with climate control.
                </p>
                <div className="flex items-center gap-4 text-xs font-semibold text-[#1A1A2E] pt-2 border-t border-stone-100">
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-[#1A7A6E]" /> Up to 3 Pax
                  </span>
                  <span className="flex items-center gap-1">
                    <Luggage className="w-3.5 h-3.5 text-[#FF6500]" /> 2-3 Bags
                  </span>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-6 border border-[#FF6500]/40 shadow-xs space-y-3 relative">
                <span className="absolute top-4 right-4 bg-[#FF6500] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                  Most Popular
                </span>
                <div className="text-xs font-bold text-[#FF6500] uppercase tracking-wider">
                  Family &amp; Group Van
                </div>
                <h3 className="text-lg font-bold text-[#1A1A2E]">
                  Toyota Hi-Roof KDH Luxury Van
                </h3>
                <p className="text-xs text-[#5C6B7A] leading-relaxed">
                  Spacious luxury van with high roof clearance, reclining velvet seating, dual AC vents, and generous luggage capacity for large bags and surfboards.
                </p>
                <div className="flex items-center gap-4 text-xs font-semibold text-[#1A1A2E] pt-2 border-t border-stone-100">
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-[#1A7A6E]" /> Up to 7-9 Pax
                  </span>
                  <span className="flex items-center gap-1">
                    <Luggage className="w-3.5 h-3.5 text-[#FF6500]" /> 6-8 Bags
                  </span>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-6 border border-[#E2DDD5] shadow-xs space-y-3">
                <div className="text-xs font-bold text-[#1A7A6E] uppercase tracking-wider">
                  Mini-Coach / Delegation
                </div>
                <h3 className="text-lg font-bold text-[#1A1A2E]">
                  Toyota Coaster Luxury Coach
                </h3>
                <p className="text-xs text-[#5C6B7A] leading-relaxed">
                  Engineered for wedding parties, corporate delegations, or extended family groups. Dedicated luggage compartment, PA system, and panoramic windows.
                </p>
                <div className="flex items-center gap-4 text-xs font-semibold text-[#1A1A2E] pt-2 border-t border-stone-100">
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-[#1A7A6E]" /> Up to 15-20 Pax
                  </span>
                  <span className="flex items-center gap-1">
                    <Luggage className="w-3.5 h-3.5 text-[#FF6500]" /> 15+ Bags
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* FAQs */}
          <section className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E2DDD5] shadow-xs space-y-5">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#FF6500]" />
              <h2 className="text-2xl font-black text-[#1A1A2E]">
                Airport Transfer Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              <details className="group bg-[#FAF8F5] rounded-2xl border border-[#E2DDD5] p-4 cursor-pointer" open>
                <summary className="font-bold text-xs sm:text-sm text-[#1A1A2E] flex justify-between items-center">
                  <span>How will I meet my chauffeur at Bandaranaike Airport (CMB)?</span>
                  <span className="text-[#FF6500] font-mono group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="text-xs sm:text-[13px] text-[#5C6B7A] mt-2 leading-relaxed">
                  Your English-speaking chauffeur will wait for you inside the terminal arrival hall holding a clear personalized sign with your name. You receive the driver&apos;s direct WhatsApp contact before landing.
                </p>
              </details>

              <details className="group bg-[#FAF8F5] rounded-2xl border border-[#E2DDD5] p-4 cursor-pointer">
                <summary className="font-bold text-xs sm:text-sm text-[#1A1A2E] flex justify-between items-center">
                  <span>What happens if my international flight is delayed?</span>
                  <span className="text-[#FF6500] font-mono group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="text-xs sm:text-[13px] text-[#5C6B7A] mt-2 leading-relaxed">
                  We track all flights in real-time. If your flight is delayed or arrives early, your chauffeur automatically adjusts pickup time. There are zero extra waiting charges.
                </p>
              </details>

              <details className="group bg-[#FAF8F5] rounded-2xl border border-[#E2DDD5] p-4 cursor-pointer">
                <summary className="font-bold text-xs sm:text-sm text-[#1A1A2E] flex justify-between items-center">
                  <span>Are express highway tolls and parking charges included?</span>
                  <span className="text-[#FF6500] font-mono group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="text-xs sm:text-[13px] text-[#5C6B7A] mt-2 leading-relaxed">
                  Yes, 100% of Southern Expressway tolls, airport parking, driver fees, and fuel are included in our transparent fixed quotation.
                </p>
              </details>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
