import type { Metadata } from "next";
import Link from "next/link";
import {
  Compass,
  Calendar,
  ShieldCheck,
  CheckCircle2,
  DollarSign,
  Sun,
  MapPin,
  Car,
  Plane,
  HeartHandshake,
  ArrowRight,
  Sparkles,
  Luggage,
} from "lucide-react";
import SEOContent from "@/components/SEOContent";
import { CLUSTER_15_INTERNATIONAL_TARGETING, CLUSTER_12_QUESTIONS_LONGTAIL } from "@/data/seo-keywords";

export const metadata: Metadata = {
  title: "Sri Lanka Travel Guide 2026 | Essential Tips for UK, German & Australian Tourists",
  description:
    "The ultimate 2026 Sri Lanka travel guide. Discover the best time to visit, visa requirements (ETA), temple dress codes, currency tips, and private chauffeur transport advice.",
  keywords: [
    ...CLUSTER_15_INTERNATIONAL_TARGETING.slice(0, 15),
    ...CLUSTER_12_QUESTIONS_LONGTAIL.slice(0, 10),
  ],
  alternates: {
    canonical: "https://ominiyet.com/sri-lanka-travel-guide",
  },
  openGraph: {
    title: "Sri Lanka Travel Guide 2026 | Essential Tips for International Tourists",
    description:
      "Expert local travel guide for visiting Sri Lanka: weather, visas, cultural etiquette, transport, and itineraries.",
    url: "https://ominiyet.com/sri-lanka-travel-guide",
    siteName: "Ominiyet Tours",
    images: [
      {
        url: "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Sri Lanka Travel Guide Sigiriya",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sri Lanka Travel Guide 2026 | Essential Tourist Tips",
    description:
      "Everything you need to know before visiting Sri Lanka: visas, weather, temple rules, and chauffeur travel.",
    images: [
      "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1200&q=80",
    ],
  },
};

export default function SriLankaTravelGuidePage() {
  const jsonLdArticle = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Sri Lanka Travel Guide 2026: Essential Tips for International Tourists",
    description:
      "A complete guide for travelers from the UK, Germany, Australia, and USA planning a trip to Sri Lanka. Covers visas, seasons, safety, temple etiquette, and private chauffeur travel.",
    author: {
      "@type": "Organization",
      name: "Ominiyet Tours Sri Lanka",
      url: "https://ominiyet.com",
    },
    publisher: {
      "@type": "Organization",
      name: "Ominiyet Tours",
      logo: {
        "@type": "ImageObject",
        url: "https://ominiyet.com/logo.png",
      },
    },
    datePublished: "2026-01-15",
    dateModified: "2026-03-01",
    mainEntityOfPage: "https://ominiyet.com/sri-lanka-travel-guide",
  };

  const jsonLdFaq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "When is the best time to visit Sri Lanka?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Sri Lanka has two distinct monsoon seasons. For the south and west coasts (Galle, Mirissa, Bentota, Colombo) and the central hill country (Kandy, Ella), December to April is ideal. For the east coast (Trincomalee, Pasikuda, Arugam Bay), May to September offers sunny, dry weather.",
        },
      },
      {
        "@type": "Question",
        name: "Do tourists need a visa to enter Sri Lanka?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, travelers from the UK, European Union, Australia, and the USA require an Electronic Travel Authorization (ETA) or tourist visa prior to arrival. Applications can be submitted easily online at the official portal (srilankaevisa.lk).",
        },
      },
      {
        "@type": "Question",
        name: "What should tourists wear when visiting Sri Lankan temples?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "When entering sacred Buddhist and Hindu temples, both men and women must cover their shoulders and wear attire that extends well below the knees. White clothing is traditional and appreciated. Shoes and hats must be removed at temple entrances.",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdArticle) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
      />

      <div className="min-h-screen bg-[#FDFBF7] text-[#1A1A2E] font-sans pb-28 pt-20 sm:pt-24 lg:pt-28">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#5C6B7A]">
            <Link href="/" className="hover:text-[#1A7A6E] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#1A1A2E] font-semibold">Sri Lanka Travel Guide</span>
          </nav>

          {/* Article Header */}
          <header className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1A7A6E]/10 border border-[#1A7A6E]/20 text-[#1A7A6E] text-xs font-bold uppercase tracking-wider">
              <Compass className="w-3.5 h-3.5" />
              <span>Official 2026 Travel Advisory</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-[#1A1A2E] tracking-tight leading-tight">
              Sri Lanka Travel Guide 2026: Essential Tips for International Tourists
            </h1>

            <p className="text-sm sm:text-base text-[#5C6B7A] leading-relaxed">
              Everything you need to know before visiting the Pearl of the Indian Ocean. Compiled by local tour coordinators and professional private chauffeurs at Ominiyet Tours.
            </p>

            <div className="flex items-center gap-4 text-xs text-[#5C6B7A] pt-2 border-t border-stone-200">
              <span>Published: Updated for 2026</span>
              <span>•</span>
              <span>Reading time: 8 mins</span>
              <span>•</span>
              <span className="font-semibold text-[#1A7A6E]">By Ominiyet Editorial Team</span>
            </div>
          </header>

          {/* Hero Image */}
          <div className="relative rounded-3xl overflow-hidden aspect-[16/9] sm:aspect-[21/9] shadow-lg border border-[#E2DDD5]">
            <img
              src="https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1600&q=80"
              alt="Sigiriya Lion Rock Sri Lanka"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-6 sm:p-10 text-white">
              <p className="text-xs sm:text-sm font-medium text-stone-200">
                Ancient Sky Citadel of Sigiriya — One of Sri Lanka&apos;s 8 UNESCO World Heritage Sites
              </p>
            </div>
          </div>

          {/* Table of Contents Pill Bar */}
          <div className="bg-white rounded-2xl p-4 sm:p-6 border border-[#E2DDD5] shadow-xs space-y-2">
            <span className="text-xs font-bold text-[#FF6500] uppercase tracking-wider block">
              Quick Guide Navigation:
            </span>
            <div className="flex flex-wrap gap-2 text-xs font-semibold text-[#1A1A2E]">
              <a href="#weather" className="px-3 py-1.5 rounded-full bg-[#FAF8F5] hover:bg-[#1A7A6E] hover:text-white transition-colors border border-stone-200">
                1. Best Time to Visit
              </a>
              <a href="#visa" className="px-3 py-1.5 rounded-full bg-[#FAF8F5] hover:bg-[#1A7A6E] hover:text-white transition-colors border border-stone-200">
                2. Visas &amp; Entry
              </a>
              <a href="#currency" className="px-3 py-1.5 rounded-full bg-[#FAF8F5] hover:bg-[#1A7A6E] hover:text-white transition-colors border border-stone-200">
                3. Money &amp; Tipping
              </a>
              <a href="#etiquette" className="px-3 py-1.5 rounded-full bg-[#FAF8F5] hover:bg-[#1A7A6E] hover:text-white transition-colors border border-stone-200">
                4. Temple Dress Code
              </a>
              <a href="#transport" className="px-3 py-1.5 rounded-full bg-[#FAF8F5] hover:bg-[#1A7A6E] hover:text-white transition-colors border border-stone-200">
                5. Getting Around
              </a>
              <a href="#destinations" className="px-3 py-1.5 rounded-full bg-[#FAF8F5] hover:bg-[#1A7A6E] hover:text-white transition-colors border border-stone-200">
                6. Top Destinations
              </a>
            </div>
          </div>

          {/* Guide Sections */}
          <div className="space-y-10 sm:space-y-12">
            {/* 1. Best Time to Visit */}
            <section id="weather" className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E2DDD5] shadow-xs space-y-4">
              <div className="flex items-center gap-2">
                <Sun className="w-5 h-5 text-amber-500" />
                <h2 className="text-xl sm:text-2xl font-black text-[#1A1A2E]">
                  1. Best Time to Visit Sri Lanka (Monsoon Guide)
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#5C6B7A] leading-relaxed">
                Sri Lanka enjoys a tropical climate with year-round warmth, but its unique geography means it experiences two separate monsoon cycles. When one coast is rainy, the other is basked in glorious sunshine:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="bg-[#FAF8F5] p-5 rounded-2xl border border-stone-200 space-y-2">
                  <h3 className="font-bold text-sm text-[#1A7A6E]">South &amp; West Coasts + Central Hills</h3>
                  <div className="text-xs font-semibold text-[#FF6500]">Peak Season: December to April</div>
                  <p className="text-xs text-[#5C6B7A] leading-relaxed">
                    Ideal for Galle, Unawatuna, Mirissa whale watching, Bentota beaches, Kandy, and Ella hikes. Calm blue oceans and clear mountain skies.
                  </p>
                </div>
                <div className="bg-[#FAF8F5] p-5 rounded-2xl border border-stone-200 space-y-2">
                  <h3 className="font-bold text-sm text-[#1A7A6E]">East &amp; North Coast</h3>
                  <div className="text-xs font-semibold text-[#FF6500]">Peak Season: May to September</div>
                  <p className="text-xs text-[#5C6B7A] leading-relaxed">
                    Ideal for Trincomalee beach snorkeling, Pigeon Island diving, Pasikuda shallows, and world-class surfing at Arugam Bay.
                  </p>
                </div>
              </div>
            </section>

            {/* 2. Visas & Entry */}
            <section id="visa" className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E2DDD5] shadow-xs space-y-4">
              <div className="flex items-center gap-2">
                <Plane className="w-5 h-5 text-[#1A7A6E]" />
                <h2 className="text-xl sm:text-2xl font-black text-[#1A1A2E]">
                  2. Visas &amp; Entry Requirements (ETA / e-Visa)
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#5C6B7A] leading-relaxed">
                Tourists from the United Kingdom, European Union (Germany, France, Netherlands), Australia, and the United States require an approved electronic visa before boarding their flight to Colombo (CMB):
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-[#5C6B7A]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Passport Validity:</strong> Your passport must be valid for at least 6 months from your scheduled date of entry.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Official Portal:</strong> Apply only through the official Sri Lanka eVisa portal. Avoid third-party marked-up agencies.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Return Ticket:</strong> Keep a copy of your return international air ticket and hotel confirmation ready for immigration officials.</span>
                </li>
              </ul>
            </section>

            {/* 3. Currency & Tipping */}
            <section id="currency" className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E2DDD5] shadow-xs space-y-4">
              <div className="flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-emerald-600" />
                <h2 className="text-xl sm:text-2xl font-black text-[#1A1A2E]">
                  3. Currency, ATMs &amp; Tipping Etiquette
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#5C6B7A] leading-relaxed">
                The local currency is the <strong>Sri Lankan Rupee (LKR)</strong>. Credit cards (Visa and Mastercard) are widely accepted in star hotels, supermarkets, and tourist restaurants, but cash is essential for street vendors, tuk-tuks, and village stalls:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                <div className="bg-[#FAF8F5] p-4 rounded-2xl border border-stone-200 space-y-1">
                  <h4 className="font-bold text-xs text-[#1A1A2E]">ATMs Everywhere</h4>
                  <p className="text-xs text-[#5C6B7A]">Commercial Bank, Bank of Ceylon, and Sampath Bank ATMs accept international Visa/Mastercard debit cards.</p>
                </div>
                <div className="bg-[#FAF8F5] p-4 rounded-2xl border border-stone-200 space-y-1">
                  <h4 className="font-bold text-xs text-[#1A1A2E]">Restaurant Tipping</h4>
                  <p className="text-xs text-[#5C6B7A]">A 10% service charge is usually included on your bill. An additional 5-10% tip for attentive table service is customary.</p>
                </div>
                <div className="bg-[#FAF8F5] p-4 rounded-2xl border border-stone-200 space-y-1">
                  <h4 className="font-bold text-xs text-[#1A1A2E]">Driver Chauffeur Tipping</h4>
                  <p className="text-xs text-[#5C6B7A]">For multi-day tours, international guests typically tip around $10 - $15 USD per day for exceptional safe driving and guidance.</p>
                </div>
              </div>
            </section>

            {/* 4. Temple Etiquette */}
            <section id="etiquette" className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E2DDD5] shadow-xs space-y-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#FF6500]" />
                <h2 className="text-xl sm:text-2xl font-black text-[#1A1A2E]">
                  4. Cultural Etiquette &amp; Sacred Temple Dress Codes
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#5C6B7A] leading-relaxed">
                Sri Lanka is home to ancient religious traditions. Respecting sacred sites ensures a welcoming and fulfilling cultural experience:
              </p>
              <div className="space-y-2 text-xs sm:text-sm text-[#5C6B7A]">
                <div className="p-3 bg-[#FAF8F5] rounded-xl border border-stone-200">
                  <strong>Dress Modestly:</strong> Shoulders and knees must be covered. Avoid sleeveless tops, tank tops, or short shorts when visiting temples like Kandy&apos;s Temple of the Tooth, Dambulla Cave Temples, or Gangaramaya.
                </div>
                <div className="p-3 bg-[#FAF8F5] rounded-xl border border-stone-200">
                  <strong>Remove Footwear &amp; Headwear:</strong> Shoes and caps must be removed before entering temple compounds. Pro-tip: Bring an extra pair of thick socks to walk comfortably on sun-baked stone courtyards!
                </div>
                <div className="p-3 bg-[#FAF8F5] rounded-xl border border-stone-200">
                  <strong>Never Turn Your Back on a Buddha Statue:</strong> Do not pose with your back turned directly to a Buddha statue for selfies or group photos.
                </div>
              </div>
            </section>

            {/* 5. Transport: Why Private Chauffeur */}
            <section id="transport" className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E2DDD5] shadow-xs space-y-4">
              <div className="flex items-center gap-2">
                <Car className="w-5 h-5 text-[#1A7A6E]" />
                <h2 className="text-xl sm:text-2xl font-black text-[#1A1A2E]">
                  5. Getting Around: The Smartest Way to Travel
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#5C6B7A] leading-relaxed">
                While public buses and tuk-tuks are common for short hops, traveling across provinces by public bus can be slow and self-driving is hazardous due to unpredictable traffic. By far, the most comfortable and time-efficient choice for international tourists is hiring a licensed private chauffeur guide.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/private-chauffeur"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#1A7A6E] text-white text-xs font-bold shadow-2xs hover:bg-[#156359] transition-all"
                >
                  <span>Learn About Private Chauffeurs</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/airport-transfers"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white text-[#1A1A2E] text-xs font-bold border border-[#E2DDD5] hover:bg-stone-50 transition-all"
                >
                  <span>Airport Transfers (CMB)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </section>

            {/* 6. Top Destinations */}
            <section id="destinations" className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E2DDD5] shadow-xs space-y-4">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#FF6500]" />
                <h2 className="text-xl sm:text-2xl font-black text-[#1A1A2E]">
                  6. Top 6 Must-Visit Sri Lanka Destinations
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
                <Link href="/destinations/sigiriya" className="group bg-[#FAF8F5] p-4 rounded-2xl border border-stone-200 hover:border-[#FF6500] transition-colors">
                  <h3 className="font-bold text-sm text-[#1A1A2E] group-hover:text-[#FF6500] transition-colors">1. Sigiriya &amp; Cultural Triangle</h3>
                  <p className="text-xs text-[#5C6B7A] mt-1">Ancient Lion Rock fortress, Dambulla caves, and Minneriya elephant gatherings.</p>
                </Link>
                <Link href="/destinations/kandy" className="group bg-[#FAF8F5] p-4 rounded-2xl border border-stone-200 hover:border-[#FF6500] transition-colors">
                  <h3 className="font-bold text-sm text-[#1A1A2E] group-hover:text-[#FF6500] transition-colors">2. Kandy Sacred City</h3>
                  <p className="text-xs text-[#5C6B7A] mt-1">Temple of the Sacred Tooth Relic, Peradeniya Botanical Gardens, and tea hills.</p>
                </Link>
                <Link href="/destinations/ella" className="group bg-[#FAF8F5] p-4 rounded-2xl border border-stone-200 hover:border-[#FF6500] transition-colors">
                  <h3 className="font-bold text-sm text-[#1A1A2E] group-hover:text-[#FF6500] transition-colors">3. Ella Mountain Village</h3>
                  <p className="text-xs text-[#5C6B7A] mt-1">Nine Arches Bridge, Little Adam&apos;s Peak, blue scenic train, and waterfalls.</p>
                </Link>
                <Link href="/destinations/galle" className="group bg-[#FAF8F5] p-4 rounded-2xl border border-stone-200 hover:border-[#FF6500] transition-colors">
                  <h3 className="font-bold text-sm text-[#1A1A2E] group-hover:text-[#FF6500] transition-colors">4. Galle Dutch Fort &amp; Unawatuna</h3>
                  <p className="text-xs text-[#5C6B7A] mt-1">Colonial ramparts, boutique dining, lighthouses, and calm swimming beaches.</p>
                </Link>
                <Link href="/destinations/yala" className="group bg-[#FAF8F5] p-4 rounded-2xl border border-stone-200 hover:border-[#FF6500] transition-colors">
                  <h3 className="font-bold text-sm text-[#1A1A2E] group-hover:text-[#FF6500] transition-colors">5. Yala National Park Safari</h3>
                  <p className="text-xs text-[#5C6B7A] mt-1">World&apos;s highest leopard concentration, wild elephant herds, and coastal lagoons.</p>
                </Link>
                <Link href="/destinations/colombo" className="group bg-[#FAF8F5] p-4 rounded-2xl border border-stone-200 hover:border-[#FF6500] transition-colors">
                  <h3 className="font-bold text-sm text-[#1A1A2E] group-hover:text-[#FF6500] transition-colors">6. Colombo City &amp; Airport</h3>
                  <p className="text-xs text-[#5C6B7A] mt-1">Galle Face Green, Colombo Lotus Tower, Pettah street markets, and CMB gateway.</p>
                </Link>
              </div>
            </section>
          </div>

          {/* Bottom CTA Card */}
          <div className="bg-[#1A7A6E] rounded-3xl p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="space-y-2 text-center md:text-left">
              <h3 className="text-2xl sm:text-3xl font-black">
                Plan Your Tailor-Made Sri Lanka Tour
              </h3>
              <p className="text-xs sm:text-sm text-white/85 max-w-xl">
                Ready to explore Sri Lanka with an expert local chauffeur guide? Browse our multi-day packages or get a customized itinerary quote on WhatsApp.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/packages"
                className="px-6 py-3.5 rounded-full bg-white text-[#1A1A2E] font-bold text-xs sm:text-sm hover:bg-stone-100 transition-all shadow-md"
              >
                Browse Tour Packages
              </Link>
              <a
                href="https://wa.me/94706459413?text=Hi%20Ominiyet%20Tours!%20I%20read%20your%20Sri%20Lanka%20Travel%20Guide%20and%20would%20like%20help%20planning%20my%20trip."
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-full bg-[#FF6500] hover:bg-[#e05800] text-white font-bold text-xs sm:text-sm shadow-md transition-all"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>

          <SEOContent
            cluster="internationalTargeting"
            title="Sri Lanka Travel Guide & Essential Information for Global Tourists"
          />
        </div>
      </div>
    </>
  );
}
