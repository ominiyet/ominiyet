import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getAllBlogPosts } from "@/lib/blogData";
import { Compass, Clock, Calendar, ArrowRight, ShieldCheck, MessageCircle, Star } from "lucide-react";

export const metadata: Metadata = {
  title: "Sri Lanka Travel Blog & Chauffeur Guides | Ominiyet Tours",
  description:
    "Expert travel advice, private driver cost breakdowns, 7-day itineraries, and destination guides for Sri Lanka by licensed local chauffeur guide Soneth.",
  keywords: [
    "Sri Lanka travel blog",
    "private driver Sri Lanka cost",
    "7 day Sri Lanka itinerary",
    "Sigiriya day tour from Colombo",
    "Yala safari guide",
    "Ella Sri Lanka guide",
    "Sri Lanka chauffeur advice",
    "Ominiyet Tours blog",
  ],
  alternates: {
    canonical: "https://ominiyet.com/blog",
  },
  openGraph: {
    title: "Sri Lanka Travel Blog & Chauffeur Guides | Ominiyet Tours",
    description:
      "Handcrafted travel guides, itineraries, and transport advice for international tourists visiting Sri Lanka.",
    url: "https://ominiyet.com/blog",
    siteName: "Ominiyet Tours",
    images: [
      {
        url: "https://images.unsplash.com/photo-1546708973-b339540b5162?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Ominiyet Tours Sri Lanka Travel Blog",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sri Lanka Travel Blog & Chauffeur Guides | Ominiyet Tours",
    description:
      "Essential guides, itineraries, and chauffeur advice for traveling through Sri Lanka.",
    images: ["https://images.unsplash.com/photo-1546708973-b339540b5162?auto=format&fit=crop&w=1200&q=80"],
  },
};

export default function BlogIndexPage() {
  const posts = getAllBlogPosts();

  const jsonLdBlog = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Ominiyet Tours Sri Lanka Travel Blog",
    description:
      "Expert travel advice, itineraries, wildlife safari tips, and chauffeur pricing for tourists visiting Sri Lanka.",
    url: "https://ominiyet.com/blog",
    publisher: {
      "@type": "TravelAgency",
      name: "Ominiyet Tours",
      url: "https://ominiyet.com",
      telephone: "+94706459413",
    },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.metaDescription,
      url: `https://ominiyet.com/blog/${post.slug}`,
      datePublished: post.publishedAt,
      image: post.heroImage,
      author: {
        "@type": "Person",
        name: post.author.name,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-20 font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBlog) }}
      />

      {/* Hero Header */}
      <section className="relative overflow-hidden bg-[#1A1A2E] text-white py-16 sm:py-20">
        <div className="absolute inset-0 opacity-15">
          <div className="absolute inset-0 bg-[radial-gradient(#FF6500_1px,transparent_1px)] [background-size:16px_16px]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-[#FF6500] text-xs font-semibold uppercase tracking-wider mb-4 border border-white/10 backdrop-blur-sm">
            <Compass className="w-3.5 h-3.5" />
            <span>Sri Lanka Travel Insights & Guides</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white max-w-3xl mx-auto leading-tight">
            Plan Your Journey with <span className="text-[#FF6500]">Local Wisdom</span>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Honest transport advice, hand-crafted itineraries, wildlife safari tips, and cultural guides written by
            experienced local chauffeur guide <strong>Soneth</strong>.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm text-gray-400">
            <span className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-lg border border-white/5">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" /> 4.7★ Verified Chauffeur
            </span>
            <span className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-lg border border-white/5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> 100% Unbiased Local Tips
            </span>
            <span className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-lg border border-white/5">
              <MessageCircle className="w-4 h-4 text-emerald-400" /> WhatsApp Direct Support
            </span>
          </div>
        </div>
      </section>

      {/* Main Blog Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col group"
            >
              {/* Image & Category Pill */}
              <div className="relative h-56 w-full overflow-hidden bg-gray-100">
                <Image
                  src={post.heroImage}
                  alt={post.heroImageAlt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm text-xs font-bold text-gray-800 px-3 py-1 rounded-full shadow-sm">
                  {post.category}
                </span>
                <span className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-sm text-[11px] font-medium text-white px-2.5 py-1 rounded-md flex items-center gap-1">
                  <Clock className="w-3 h-3 text-[#FF6500]" /> {post.readingTime}
                </span>
              </div>

              {/* Card Content */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-gray-400 mb-2.5">
                    <Calendar className="w-3.5 h-3.5" />
                    <time dateTime={post.publishedAt}>{post.publishedAt}</time>
                    <span>•</span>
                    <span>By {post.author.name}</span>
                  </div>

                  <h2 className="text-xl font-bold text-gray-900 group-hover:text-[#FF6500] transition-colors leading-snug mb-3">
                    <Link href={`/blog/${post.slug}`}>
                      {post.title}
                    </Link>
                  </h2>

                  <p className="text-sm text-gray-600 line-clamp-3 leading-relaxed mb-4">
                    {post.intro}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    {post.primaryKeyword}
                  </span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FF6500] hover:text-[#e05900] group-hover:translate-x-0.5 transition-all"
                  >
                    Read Guide <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Direct WhatsApp Callout Banner */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="bg-gradient-to-r from-[#1A1A2E] to-[#24243e] rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden border border-white/10">
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <span className="inline-block px-3 py-1 rounded-full bg-[#FF6500]/20 text-[#FF6500] text-xs font-bold uppercase tracking-wider mb-2">
                Have Trip Questions?
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                Chat Directly with Guide Soneth on WhatsApp
              </h3>
              <p className="text-gray-300 text-sm sm:text-base mt-2 max-w-xl">
                Get real-time weather advice, route recommendations, and a fixed, transparent private driver quote with
                zero obligation.
              </p>
            </div>

            <a
              href="https://wa.me/94706459413?text=Hi%20Soneth,%20I%20was%20reading%20your%20blog%20and%20would%20love%20some%20advice%20for%20my%20Sri%20Lanka%20trip!"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-base shadow-lg shadow-[#25D366]/30 transition-all hover:scale-105 shrink-0"
            >
              <i className="fa-brands fa-whatsapp text-xl" />
              <span>Message on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
