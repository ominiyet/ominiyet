"use client";

import Link from "next/link";
import { ArrowRight, Star, MessageSquare, Trophy, ShieldCheck, Globe, CheckCircle } from "lucide-react";

interface ReviewItem {
  id: string;
  initial: string;
  avatarBg: string;
  name: string;
  country: string;
  flag: string;
  quote: string;
  packageName: string;
  platform: string;
  date: string;
}

const reviews: ReviewItem[] = [];

const stats = [
  { number: "2,400+", label: "Travellers Hosted" },
  { number: "40+", label: "Countries Served" },
  { number: "4.9 ★", label: "Google Rating" },
  { number: "18+", label: "Tour Packages" },
  { number: "10 Yrs", label: "Island Expertise" },
];

export default function TravellerReviews() {
  if (!reviews || reviews.length === 0) {
    return (
      <section className="w-full bg-white py-14 sm:py-20 font-sans border-t border-stone-200/70">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 text-center py-12">
          <p className="text-sm font-medium text-gray-500">No data available</p>
        </div>
      </section>
    );
  }
  return (
    <section className="w-full font-sans">
      {/* Top Stats Banner */}
      <div className="w-full bg-gradient-to-r from-[#146b62] via-[#1A7A6E] to-[#0f2c4a] text-white py-10 sm:py-12 border-y border-white/10 shadow-inner">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8 text-center divide-y sm:divide-y-0 sm:divide-x divide-white/15">
            {stats.map((s, idx) => (
              <div key={idx} className={`${idx > 0 ? "pt-4 sm:pt-0" : ""}`}>
                <span className="block text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-none">
                  {s.number}
                </span>
                <span className="block text-xs sm:text-[13px] text-white/80 font-medium mt-2">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Reviews Container */}
      <div className="w-full bg-white py-16 sm:py-24">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <p className="text-[#1A7A6E] font-bold text-xs sm:text-[13px] uppercase tracking-wider mb-2">
                TRAVELLER REVIEWS
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-extrabold text-[#1A1A2E] tracking-tight">
                What Our Guests Say
              </h2>
            </div>

            <Link
              href="/reviews"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#1A7A6E] hover:text-[#FF6500] transition-colors shrink-0 group"
            >
              <span>All Reviews</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* 3 Review Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {reviews.map((r) => (
              <div
                key={r.id}
                className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-7 border border-stone-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
              >
                <div>
                  {/* Top Row: Initial Avatar & 5 Stars */}
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-11 h-11 rounded-full ${r.avatarBg} text-white font-extrabold text-base flex items-center justify-center shadow-md select-none`}
                    >
                      {r.initial}
                    </div>

                    <div className="flex items-center gap-0.5 text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  </div>

                  {/* Reviewer Name & Country */}
                  <div className="mb-4">
                    <h3 className="text-sm sm:text-base font-bold text-[#1A1A2E] leading-snug">
                      {r.name}
                    </h3>
                    <p className="text-xs text-stone-500 flex items-center gap-1.5 mt-0.5">
                      <span>{r.flag}</span>
                      <span>{r.country}</span>
                    </p>
                  </div>

                  {/* Review Quote */}
                  <p className="text-xs sm:text-[13px] text-stone-600 leading-relaxed italic mb-6">
                    &ldquo;{r.quote}&rdquo;
                  </p>
                </div>

                {/* Bottom Package Tag & Review Source */}
                <div className="pt-4 border-t border-stone-100">
                  <p className="text-xs font-bold text-[#1A7A6E] group-hover:text-[#FF6500] transition-colors flex items-center gap-1.5">
                    <span>📦</span>
                    <span>{r.packageName}</span>
                  </p>
                  <p className="text-[11px] text-stone-400 mt-1">
                    Reviewed on {r.platform} · {r.date}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Trust & Accreditation Badges */}
          <div className="mt-12 sm:mt-16 pt-8 border-t border-stone-200/70 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs sm:text-[13px] font-semibold text-stone-700">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xs">
                G
              </span>
              <span>
                Google <strong className="text-[#1A1A2E]">4.9</strong> /5 · 280+ reviews
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-xs">
                🦉
              </span>
              <span>
                TripAdvisor <strong className="text-[#1A1A2E]">5.0</strong> /5 · 140+ reviews
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-green-50 text-green-600 flex items-center justify-center font-bold text-xs">
                💬
              </span>
              <span>
                WhatsApp <strong className="text-[#FF6500]">&lt;2h</strong> avg. response
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Trophy className="w-4 h-4 text-amber-500" />
              <span>
                Travel + Leisure <strong className="text-[#FF6500]">Recommended</strong>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
