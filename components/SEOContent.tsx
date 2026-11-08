import React from "react";
import Link from "next/link";
import { getKeywordsByCluster, SEO_CLUSTERS } from "@/data/seo-keywords";

export interface SEOInternalLink {
  href: string;
  anchor: string;
}

export interface SEOContentProps {
  cluster?: keyof typeof SEO_CLUSTERS;
  keywords?: string[];
  title?: string;
  customParagraph?: string;
  internalLinks?: SEOInternalLink[];
  className?: string;
}

export const DEFAULT_INTERNAL_LINKS: SEOInternalLink[] = [
  { href: "/packages", anchor: "Sri Lanka tour packages" },
  { href: "/airport-transfers", anchor: "Colombo airport transfer" },
  { href: "/private-chauffeur", anchor: "private driver Sri Lanka" },
  { href: "/vehicles", anchor: "luxury van hire Sri Lanka" },
  { href: "/activities", anchor: "Sri Lanka day tours & safaris" },
  { href: "/blog/7-day-sri-lanka-itinerary-private-chauffeur", anchor: "7 day Sri Lanka itinerary" },
  { href: "/blog/how-much-does-private-driver-cost-sri-lanka", anchor: "private driver Sri Lanka cost" },
  { href: "/blog/sigiriya-day-tour-from-colombo-guide", anchor: "Sigiriya day tour from Colombo" },
  { href: "/blog/yala-safari-sri-lanka-complete-guide", anchor: "Yala safari Sri Lanka" },
  { href: "/blog/ella-sri-lanka-complete-travel-guide", anchor: "Ella tour package & scenic train" },
];

export default function SEOContent({
  cluster = "generalTours",
  keywords,
  title,
  customParagraph,
  internalLinks = DEFAULT_INTERNAL_LINKS,
  className = "",
}: SEOContentProps) {
  const selectedKeywords = keywords || getKeywordsByCluster(cluster);
  const keywordSample = selectedKeywords.slice(0, 18).join(", ");

  return (
    <aside
      aria-label="Also Explore Sri Lanka Tours"
      className={`my-12 py-8 px-6 sm:px-8 bg-[#FAF8F5] border border-[#E2DDD5] rounded-3xl shadow-xs ${className}`}
    >
      <div className="max-w-5xl mx-auto space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF6500]" />
          <h3 className="text-base sm:text-lg font-bold text-[#1A1A2E] tracking-tight">
            {title || "Also Explore: Sri Lanka Private Tours & Chauffeur Experiences"}
          </h3>
        </div>

        <p className="text-xs sm:text-sm text-[#5C6B7A] leading-relaxed">
          {customParagraph ||
            `Ominiyet Tours specializes in comprehensive travel experiences across Sri Lanka including ${keywordSample}. Whether you seek tailor-made multi-day island itineraries, luxury airport transfers from Colombo Bandaranaike International Airport, or private day excursions to Sigiriya Rock, Kandy Temple of the Tooth, and Yala National Park, our licensed English-speaking chauffeurs deliver 5-star personalized hospitality.`}
        </p>

        {internalLinks && internalLinks.length > 0 && (
          <nav aria-label="Related Tour Packages" className="pt-2">
            <p className="text-xs font-semibold text-[#8C9AA8] uppercase tracking-wider mb-2.5">
              Popular Related Links
            </p>
            <ul className="flex flex-wrap gap-2 list-none p-0 m-0">
              {internalLinks.map((link, idx) => (
                <li key={idx}>
                  <Link
                    href={link.href}
                    className="inline-block px-3 py-1.5 rounded-full text-xs font-medium bg-white border border-[#E2DDD5] text-[#1A1A2E] hover:border-[#FF6500] hover:text-[#FF6500] hover:bg-orange-50/50 transition-all shadow-2xs"
                  >
                    {link.anchor}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </aside>
  );
}
