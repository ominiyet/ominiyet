import type { Metadata } from "next";
import Link from "next/link";
import {
  Car,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Compass,
  MessageSquare,
  PhoneCall,
  Sparkles,
  Users,
  Award,
  ArrowRight,
  Star,
  Fuel,
  Navigation,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Sri Lanka Private Chauffeur Guide Hire | Licensed English-Speaking Driver with Car",
  description:
    "Hire a licensed, English-speaking private chauffeur with luxury air-conditioned vehicle in Sri Lanka. Fixed daily rates including fuel, highway tolls & driver accommodation. Tailor-made multi-day island tours.",
  keywords: [
    "Sri Lanka private chauffeur",
    "Sri Lanka private driver hire",
    "hire car with driver in Sri Lanka",
    "Sri Lanka private driver cost per day",
    "Sri Lanka chauffeur guide",
    "Sri Lanka English speaking driver",
    "Sri Lanka private chauffeur 7 days",
    "Sri Lanka private chauffeur 10 days",
    "Sri Lanka private chauffeur 14 days",
    "Ominiyet Tours private driver",
  ],
  alternates: {
    canonical: "https://ominiyet.com/private-chauffeur",
  },
  openGraph: {
    title: "Sri Lanka Private Chauffeur Guide Hire | Licensed English-Speaking Driver with Car",
    description:
      "Explore Sri Lanka in comfort with a dedicated private chauffeur guide. Modern AC vehicle, fuel, tolls & driver stay included. Book on WhatsApp.",
    url: "https://ominiyet.com/private-chauffeur",
    siteName: "Ominiyet Tours",
    images: [
      {
        url: "/logo.png",
        width: 800,
        height: 800,
        alt: "Sri Lanka Private Chauffeur Ominiyet",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sri Lanka Private Chauffeur Guide Hire | English-Speaking Driver",
    description:
      "Licensed private driver hire in Sri Lanka. All fuel, tolls & driver stay included. Instant WhatsApp booking.",
    images: ["/logo.png"],
  },
};

export default function PrivateChauffeurPage() {
  const jsonLdService = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Sri Lanka Private Chauffeur Hire",
    serviceType: "Private Driver & Vehicle Hire",
    provider: {
      "@type": "TravelAgency",
      name: "Ominiyet Tours",
      url: "https://ominiyet.com",
      telephone: "+94706459413",
      priceRange: "$$",
    },
    areaServed: {
      "@type": "Country",
      name: "Sri Lanka",
    },
    description:
      "Licensed English-speaking private chauffeur guides with modern air-conditioned vehicles for multi-day tours, day trips, and custom circuits across Sri Lanka.",
  };

  const jsonLdFaq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How much does a private chauffeur cost per day in Sri Lanka?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Our all-inclusive private chauffeur rates start from $65 - $85 USD per day for a modern sedan or hybrid, and $90 - $115 USD per day for a high-roof luxury van. This covers the vehicle, driver salary, meals, accommodation, fuel, and expressway tolls.",
        },
      },
      {
        "@type": "Question",
        name: "Do I have to arrange accommodation or meals for the driver?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. You do not need to worry about driver food or lodging. In Sri Lanka, most tourist hotels provide complimentary driver quarters, and our package fee covers their independent meals and board when not provided.",
        },
      },
      {
        "@type": "Question",
        name: "Do your chauffeurs speak English?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, 100% of our chauffeurs speak fluent English and possess official Tourist Driver Guide licenses issued by the Sri Lanka Tourism Development Authority (SLTDA).",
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
            <span className="text-[#1A1A2E] font-semibold">Private Chauffeur Service</span>
          </nav>

          {/* Hero Banner */}
          <section className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#146B62] via-[#1A7A6E] to-[#0F2C4A] text-white p-8 sm:p-12 lg:p-16 shadow-xl">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-xs font-bold uppercase tracking-wider">
                <Car className="w-4 h-4 text-amber-300" />
                <span>Premier Chauffeur Guide Service</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
                Sri Lanka Private Chauffeur Hire
              </h1>

              <p className="text-xs sm:text-base lg:text-lg text-white/90 leading-relaxed">
                Discover the island at your own pace with a licensed English-speaking chauffeur guide and modern air-conditioned vehicle. Fully customizable itineraries, zero fuel worries, and transparent all-inclusive daily rates.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-3">
                <a
                  href="https://wa.me/94706459413?text=Hi%20Ominiyet%20Tours!%20I%20would%20like%20to%20hire%20a%20private%20chauffeur%20in%20Sri%20Lanka.%20My%20dates%20and%20group%20size%20are:"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#FF6500] hover:bg-[#e05800] active:scale-95 text-white font-bold text-xs sm:text-sm shadow-lg transition-all cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Get Instant Chauffeur Quote on WhatsApp</span>
                </a>

                <Link
                  href="/vehicles"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-bold text-xs sm:text-sm border border-white/30 transition-all"
                >
                  <Car className="w-4 h-4 text-amber-300" />
                  <span>Explore Our Fleet</span>
                </Link>
              </div>
            </div>
          </section>

          {/* 4 Pillars */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div className="bg-white p-5 rounded-2xl border border-[#E2DDD5] shadow-xs space-y-2">
              <Users className="w-6 h-6 text-[#1A7A6E]" />
              <h3 className="text-sm font-bold text-[#1A1A2E]">Licensed English Guides</h3>
              <p className="text-xs text-[#5C6B7A] leading-relaxed">
                Certified by Sri Lanka Tourism (SLTDA). Friendly, knowledgeable, and trustworthy navigators.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-[#E2DDD5] shadow-xs space-y-2">
              <Fuel className="w-6 h-6 text-[#FF6500]" />
              <h3 className="text-sm font-bold text-[#1A1A2E]">All Fuel &amp; Tolls Covered</h3>
              <p className="text-xs text-[#5C6B7A] leading-relaxed">
                Unlimited fuel for agreed itineraries, expressway tolls, parking fees, and driver meals included.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-[#E2DDD5] shadow-xs space-y-2">
              <Navigation className="w-6 h-6 text-[#1A7A6E]" />
              <h3 className="text-sm font-bold text-[#1A1A2E]">100% Flexible Pace</h3>
              <p className="text-xs text-[#5C6B7A] leading-relaxed">
                Stop whenever you see a panoramic view, fresh fruit stall, waterfall, or wildlife photo opportunity.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-[#E2DDD5] shadow-xs space-y-2">
              <ShieldCheck className="w-6 h-6 text-[#FF6500]" />
              <h3 className="text-sm font-bold text-[#1A1A2E]">Comprehensive Insurance</h3>
              <p className="text-xs text-[#5C6B7A] leading-relaxed">
                Full passenger and vehicle insurance coverage meeting European and international travel standards.
              </p>
            </div>
          </div>

          {/* Why Private Chauffeur vs Self-Drive or Public Trains */}
          <section className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E2DDD5] shadow-xs space-y-6">
            <div>
              <span className="text-xs font-bold text-[#FF6500] uppercase tracking-wider block">
                Travel Smart in Sri Lanka
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#1A1A2E]">
                Why Hire a Private Chauffeur Guide?
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#FAF8F5] p-5 rounded-2xl border border-[#E2DDD5] space-y-2">
                <span className="text-2xl">🚗</span>
                <h3 className="text-sm font-bold text-[#1A1A2E]">Zero Stress on Mountain Roads</h3>
                <p className="text-xs text-[#5C6B7A] leading-relaxed">
                  Driving on Sri Lankan roads with left-hand traffic, steep hill-country hairpin bends, and local buses can be exhausting. Your private driver navigates safely while you relax and enjoy the scenic views.
                </p>
              </div>

              <div className="bg-[#FAF8F5] p-5 rounded-2xl border border-[#E2DDD5] space-y-2">
                <span className="text-2xl">💡</span>
                <h3 className="text-sm font-bold text-[#1A1A2E]">Insider Local Knowledge</h3>
                <p className="text-xs text-[#5C6B7A] leading-relaxed">
                  Our chauffeurs know the cleanest restrooms, the most authentic local curry spots, hidden waterfalls without tourist crowds, and the optimal times to beat long queues at Sigiriya or Yala.
                </p>
              </div>

              <div className="bg-[#FAF8F5] p-5 rounded-2xl border border-[#E2DDD5] space-y-2">
                <span className="text-2xl">🎒</span>
                <h3 className="text-sm font-bold text-[#1A1A2E]">Luggage Safety &amp; Train Transfers</h3>
                <p className="text-xs text-[#5C6B7A] leading-relaxed">
                  Want to take the famous scenic blue train from Kandy to Ella? Your chauffeur drops you off at the station, takes your heavy bags in the car, and meets you with a smile when you disembark at your destination!
                </p>
              </div>
            </div>
          </section>

          {/* FAQs */}
          <section className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E2DDD5] shadow-xs space-y-5">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#FF6500]" />
              <h2 className="text-2xl font-black text-[#1A1A2E]">
                Private Chauffeur Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              <details className="group bg-[#FAF8F5] rounded-2xl border border-[#E2DDD5] p-4 cursor-pointer" open>
                <summary className="font-bold text-xs sm:text-sm text-[#1A1A2E] flex justify-between items-center">
                  <span>How much does a private chauffeur cost per day in Sri Lanka?</span>
                  <span className="text-[#FF6500] font-mono group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="text-xs sm:text-[13px] text-[#5C6B7A] mt-2 leading-relaxed">
                  Our all-inclusive private chauffeur rates start from $65 - $85 USD per day for a modern sedan or hybrid, and $90 - $115 USD per day for a high-roof luxury van. This covers the vehicle, driver salary, meals, accommodation, fuel, and expressway tolls.
                </p>
              </details>

              <details className="group bg-[#FAF8F5] rounded-2xl border border-[#E2DDD5] p-4 cursor-pointer">
                <summary className="font-bold text-xs sm:text-sm text-[#1A1A2E] flex justify-between items-center">
                  <span>Do I have to arrange accommodation or meals for the driver?</span>
                  <span className="text-[#FF6500] font-mono group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="text-xs sm:text-[13px] text-[#5C6B7A] mt-2 leading-relaxed">
                  No. You do not need to worry about driver food or lodging. In Sri Lanka, most tourist hotels provide complimentary driver quarters, and our package fee covers their independent meals and board when not provided.
                </p>
              </details>

              <details className="group bg-[#FAF8F5] rounded-2xl border border-[#E2DDD5] p-4 cursor-pointer">
                <summary className="font-bold text-xs sm:text-sm text-[#1A1A2E] flex justify-between items-center">
                  <span>Do your chauffeurs speak English?</span>
                  <span className="text-[#FF6500] font-mono group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="text-xs sm:text-[13px] text-[#5C6B7A] mt-2 leading-relaxed">
                  Yes, 100% of our chauffeurs speak fluent English and possess official Tourist Driver Guide licenses issued by the Sri Lanka Tourism Development Authority (SLTDA).
                </p>
              </details>
            </div>
          </section>

          {/* Bottom CTA */}
          <div className="bg-[#1A7A6E] rounded-3xl p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="space-y-2 text-center md:text-left">
              <h3 className="text-2xl sm:text-3xl font-black">
                Ready to Hire Your Private Chauffeur?
              </h3>
              <p className="text-xs sm:text-sm text-white/80 max-w-xl">
                Share your tentative travel dates and preferred destinations. Our travel concierge will craft a customized itinerary and transparent all-inclusive quote within hours.
              </p>
            </div>

            <a
              href="https://wa.me/94706459413?text=Hi%20Ominiyet!%20I'd%20like%20a%20custom%20private%20chauffeur%20quote%20for%20Sri%20Lanka."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#FF6500] hover:bg-[#e05800] text-white font-black text-sm shadow-lg transition-all shrink-0 active:scale-95"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Contact via WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
