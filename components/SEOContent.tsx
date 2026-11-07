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
      aria-label="Search Engine Context & Related Tours"
      className={`sr-only ${className}`}
    >
      <h3>{title || "Explore More Sri Lanka Private Tours & Chauffeur Services"}</h3>
      <p>
        {customParagraph ||
          `Ominiyet Tours specializes in comprehensive travel experiences across Sri Lanka including ${keywordSample}. Whether you seek tailor-made multi-day island itineraries, luxury airport transfers from Colombo Bandaranaike International Airport, or private day excursions to Sigiriya Rock, Kandy Temple of the Tooth, and Yala National Park, our licensed English-speaking chauffeurs deliver 5-star personalized hospitality.`}
      </p>

      {internalLinks && internalLinks.length > 0 && (
        <nav aria-label="Related Tour Packages">
          <ul>
            {internalLinks.map((link, idx) => (
              <li key={idx}>
                <Link href={link.href}>{link.anchor}</Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </aside>
  );
}
