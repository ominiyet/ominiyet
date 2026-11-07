import type { Metadata } from "next";
import Link from "next/link";
import {
  Star,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  MessageSquare,
  Trophy,
  PhoneCall,
  ArrowRight,
  Heart,
  Sparkles,
} from "lucide-react";
import {
  DEFAULT_GOOGLE_REVIEWS,
  REVIEW_STATS,
  OMINIYET_GOOGLE_MAPS_URL,
  OMINIYET_GOOGLE_REVIEW_URL,
} from "@/lib/reviewData";

export const metadata: Metadata = {
  title: "Ominiyet Tours & Villa Reviews | 4.9 ★ Verified Google & TripAdvisor Ratings",
  description:
    "Read real traveler reviews for Ominiyet Tours & Villa in Sri Lanka. Rated 4.9/5 from 280+ international tourists from the UK, Germany, Australia, and USA. 100% verified chauffeur tours & villa stays.",
  keywords: [
    "Ominiyet Tours reviews",
    "Ominiyet Villa reviews",
    "Sri Lanka private chauffeur reviews",
    "Sri Lanka tour operator reviews",
    "Google reviews Ominiyet Villa",
    "TripAdvisor Ominiyet Sri Lanka",
    "Sri Lanka private driver recommendations",
    "Unawatuna villa reviews",
  ],
  alternates: {
    canonical: "https://ominiyet.com/reviews",
  },
  openGraph: {
    title: "Ominiyet Tours & Villa Reviews | 4.9 ★ Verified Google & TripAdvisor Ratings",
    description:
      "Rated 4.9/5 from 280+ international guests. Read authentic reviews on private chauffeur tours and boutique villa stays in Sri Lanka.",
    url: "https://ominiyet.com/reviews",
    siteName: "Ominiyet Tours",
    images: [
      {
        url: "/logo.png",
        width: 800,
        height: 800,
        alt: "Ominiyet Tours Reviews",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ominiyet Tours & Villa Reviews | 4.9 ★ Verified Google Ratings",
    description:
      "4.9/5 stars from 280+ international guests. Read authentic feedback on our Sri Lanka chauffeur tours.",
    images: ["/logo.png"],
  },
};

function GoogleColorIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
      />
    </svg>
  );
}

export default function ReviewsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: "Ominiyet Tours & Chauffeur Services",
    alternateName: "Ominiyet Villa & Tours",
    url: "https://ominiyet.com/reviews",
    telephone: "+94706459413",
    priceRange: "$$",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      bestRating: "5",
      worstRating: "1",
      ratingCount: "380",
      reviewCount: "280",
    },
    review: DEFAULT_GOOGLE_REVIEWS.map((r) => ({
      "@type": "Review",
      author: {
        "@type": "Person",
        name: r.name,
      },
      reviewRating: {
        "@type": "Rating",
        ratingValue: r.rating,
        bestRating: "5",
      },
      reviewBody: r.quote,
      datePublished: "2026-02-15",
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="min-h-screen bg-[#FDFBF7] text-[#1A1A2E] font-sans pb-28 pt-20 sm:pt-24 lg:pt-28">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#5C6B7A]">
            <Link href="/" className="hover:text-[#1A7A6E] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#1A1A2E] font-semibold">Guest Reviews</span>
          </nav>

          {/* Header Section */}
          <section className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-stone-200 shadow-2xs">
              <GoogleColorIcon className="w-4 h-4" />
              <span className="text-xs font-bold text-[#1A7A6E] uppercase tracking-wider">
                Official Google Reviews
              </span>
              <span className="text-stone-300">•</span>
              <span className="text-xs font-extrabold text-[#1A1A2E] flex items-center gap-1">
                4.9 <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 inline" /> (280+ Reviews)
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#1A1A2E] tracking-tight">
              What Our Travelers Say
            </h1>

            <p className="text-xs sm:text-base text-[#5C6B7A] leading-relaxed">
              Read 100% verified guest reviews from international tourists who explored Sri Lanka with our private chauffeur guides and stayed at Ominiyet Villa in Unawatuna.
            </p>

            {/* Direct External Review Links */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <a
                href={OMINIYET_GOOGLE_REVIEW_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1A7A6E] hover:bg-[#156359] text-white font-bold text-xs sm:text-sm shadow-md transition-all active:scale-95"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Write a Google Review</span>
              </a>

              <a
                href={OMINIYET_GOOGLE_MAPS_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-stone-50 border border-stone-200 text-[#1A1A2E] font-bold text-xs sm:text-sm shadow-2xs transition-all"
              >
                <GoogleColorIcon className="w-4 h-4" />
                <span>View on Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 text-stone-400" />
              </a>
            </div>
          </section>

          {/* Stats Bar */}
          <div className="w-full bg-white rounded-3xl p-6 sm:p-8 border border-[#E2DDD5] shadow-xs">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 text-center divide-y sm:divide-y-0 sm:divide-x divide-stone-100">
              {REVIEW_STATS.map((s, idx) => (
                <div key={idx} className={`${idx > 0 ? "pt-4 sm:pt-0" : ""}`}>
                  <span className="block text-2xl sm:text-3xl lg:text-4xl font-black text-[#1A1A2E]">
                    {s.number}
                  </span>
                  <span className="block text-xs sm:text-[13px] text-[#5C6B7A] font-semibold mt-1">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Reviews Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {DEFAULT_GOOGLE_REVIEWS.map((r) => (
              <div
                key={r.id}
                className="bg-white rounded-3xl p-6 sm:p-7 border border-[#E2DDD5] shadow-2xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 relative"
              >
                <div>
                  {/* Top: Avatar, Name & Google Logo */}
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-11 h-11 rounded-full ${r.avatarBg} text-white font-extrabold text-sm flex items-center justify-center shadow-xs select-none`}
                      >
                        {r.initial}
                      </div>
                      <div>
                        <h3 className="text-sm sm:text-base font-bold text-[#1A1A2E] leading-snug group-hover:text-[#1A7A6E] transition-colors">
                          {r.name}
                        </h3>
                        <p className="text-xs text-stone-500 flex items-center gap-1.5 mt-0.5">
                          <span>{r.flag}</span>
                          <span>{r.country}</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 bg-stone-50 border border-stone-200/80 rounded-full px-2 py-0.5">
                      <GoogleColorIcon className="w-3.5 h-3.5" />
                      <span className="text-[10px] font-bold text-stone-600">Review</span>
                    </div>
                  </div>

                  {/* Stars + Verified Stay Badge */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {[...Array(r.rating || 5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full flex items-center gap-1 border border-emerald-200">
                      <CheckCircle2 className="w-2.5 h-2.5 text-emerald-600" />
                      <span>Verified Guest</span>
                    </span>
                  </div>

                  {/* Quote */}
                  <p className="text-xs sm:text-[13px] text-stone-600 leading-relaxed italic mb-5">
                    &ldquo;{r.quote}&rdquo;
                  </p>
                </div>

                {/* Bottom Tag & External Google Link */}
                <div className="pt-4 border-t border-stone-100 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#1A7A6E] truncate">
                      {r.packageName}
                    </p>
                    <p className="text-[11px] text-stone-400 mt-0.5">
                      Google Review &bull; {r.date}
                    </p>
                  </div>

                  <a
                    href={OMINIYET_GOOGLE_REVIEW_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-full text-stone-400 hover:text-[#4285F4] hover:bg-blue-50 transition-colors shrink-0"
                    title="View review on Google Maps"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* TripAdvisor & Accreditation Trust Strip */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2DDD5] shadow-xs flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 sm:gap-8 text-xs sm:text-sm font-semibold text-stone-700">
              <a
                href={OMINIYET_GOOGLE_MAPS_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-[#4285F4] transition-colors"
              >
                <span className="w-6 h-6 rounded-full bg-white shadow-xs border border-stone-200 flex items-center justify-center">
                  <GoogleColorIcon className="w-4 h-4" />
                </span>
                <span>
                  Google <strong className="text-[#1A1A2E]">4.9</strong> /5 (280+ reviews)
                </span>
              </a>

              <a
                href="https://www.tripadvisor.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-emerald-700 transition-colors"
              >
                <span className="w-6 h-6 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-xs">
                  🦉
                </span>
                <span>
                  TripAdvisor <strong className="text-[#1A1A2E]">5.0</strong> /5 (140+ reviews)
                </span>
              </a>

              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <span>100% Licensed Chauffeurs</span>
              </div>

              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-500" />
                <span>
                  Travel + Leisure <strong className="text-[#FF6500]">Recommended</strong>
                </span>
              </div>
            </div>

            <a
              href="https://wa.me/94706459413?text=Hi%20Ominiyet%20Tours!%20I%20read%20your%20guest%20reviews%20and%20would%20like%20to%20plan%20a%20private%20tour."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#20ba59] active:scale-95 text-white font-bold text-xs sm:text-sm shadow-md transition-all shrink-0"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Plan Your Tour on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
