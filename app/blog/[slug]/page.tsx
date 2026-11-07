import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getBlogPostBySlug, getAllBlogPosts, getRelatedBlogPosts } from "@/lib/blogData";
import SEOContent from "@/components/SEOContent";
import {
  Calendar,
  Clock,
  User,
  ArrowLeft,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  HelpCircle,
  Share2,
  PhoneCall,
  Sparkles,
} from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllBlogPosts();
  const slugs: { slug: string }[] = [];
  for (const post of posts) {
    slugs.push({ slug: post.slug });
    if (post.aliases) {
      for (const alias of post.aliases) {
        slugs.push({ slug: alias });
      }
    }
  }
  return slugs;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found | Ominiyet Tours",
    };
  }

  const url = `https://ominiyet.com/blog/${post.slug}`;

  return {
    title: post.metaTitle,
    description: post.metaDescription,
    keywords: [post.primaryKeyword, ...post.secondaryKeywords, "Ominiyet Tours", "Sri Lanka private driver"],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      url: url,
      siteName: "Ominiyet Tours",
      images: [
        {
          url: post.heroImage,
          width: 1200,
          height: 630,
          alt: post.heroImageAlt,
        },
      ],
      type: "article",
      publishedTime: post.publishedAt,
      authors: [post.author.name],
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle,
      description: post.metaDescription,
      images: [post.heroImage],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedBlogPosts(post.slug, post.category, 3);

  // Schema.org structured data
  const jsonLdArticle = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    image: [post.heroImage],
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    author: {
      "@type": "Person",
      name: post.author.name,
      jobTitle: post.author.role,
      url: "https://ominiyet.com/about",
    },
    publisher: {
      "@type": "TravelAgency",
      name: "Ominiyet Tours",
      logo: {
        "@type": "ImageObject",
        url: "https://ominiyet.com/logo.png",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://ominiyet.com/blog/${post.slug}`,
    },
  };

  const jsonLdFaq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: post.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const jsonLdBreadcrumb = {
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
        name: "Blog",
        item: "https://ominiyet.com/blog",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `https://ominiyet.com/blog/${post.slug}`,
      },
    ],
  };

  return (
    <article className="min-h-screen bg-white pt-24 pb-20 font-sans text-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdArticle) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />

      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumbs" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <ol className="flex items-center flex-wrap gap-2 text-xs sm:text-sm text-gray-500">
          <li>
            <Link href="/" className="hover:text-[#FF6500] transition-colors">
              Home
            </Link>
          </li>
          <li>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          </li>
          <li>
            <Link href="/blog" className="hover:text-[#FF6500] transition-colors">
              Blog
            </Link>
          </li>
          <li>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          </li>
          <li className="text-gray-900 font-semibold truncate max-w-[200px] sm:max-w-xs">
            {post.title}
          </li>
        </ol>
      </nav>

      {/* Article Header */}
      <header className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-2 mb-8">
        <div className="flex items-center gap-3 mb-4">
          <span className="bg-[#FF6500]/10 text-[#FF6500] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            {post.category}
          </span>
          <span className="text-xs text-gray-400 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" /> {post.readingTime}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 tracking-tight leading-tight">
          {post.title}
        </h1>

        {/* Author & Date Bar */}
        <div className="flex items-center justify-between flex-wrap gap-4 mt-6 pt-6 border-t border-gray-100">
          <div className="flex items-center gap-3">
            <div className="relative w-11 h-11 rounded-full overflow-hidden bg-gray-200">
              <Image
                src={post.author.avatar}
                alt={post.author.name}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <div className="text-sm font-bold text-gray-900">{post.author.name}</div>
              <div className="text-xs text-gray-500">{post.author.role}</div>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs sm:text-sm text-gray-500">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-gray-400" />
              <time dateTime={post.publishedAt}>{post.publishedAt}</time>
            </span>
          </div>
        </div>
      </header>

      {/* Featured Hero Image */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="relative w-full h-[360px] sm:h-[460px] rounded-3xl overflow-hidden shadow-lg bg-gray-100">
          <Image
            src={post.heroImage}
            alt={post.heroImageAlt}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 896px"
          />
        </div>
      </div>

      {/* Main Article Content Container */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Intro Paragraph */}
        <div className="text-lg sm:text-xl text-gray-700 leading-relaxed font-normal mb-8 pb-8 border-b border-gray-100 italic">
          &ldquo;{post.intro}&rdquo;
        </div>

        {/* Sections */}
        <div className="space-y-10 text-gray-800 leading-relaxed text-base sm:text-lg">
          {post.sections.map((section, idx) => (
            <section key={idx} className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
                {section.heading}
              </h2>
              {section.subheading && (
                <h3 className="text-xl font-bold text-gray-800">
                  {section.subheading}
                </h3>
              )}
              <div className="prose prose-lg max-w-none text-gray-700 whitespace-pre-line leading-relaxed">
                {section.content}
              </div>
            </section>
          ))}
        </div>

        {/* In-Article Tour Callout */}
        {post.relatedTours && post.relatedTours.length > 0 && (
          <div className="my-12 p-6 sm:p-8 bg-[#1A1A2E] text-white rounded-3xl shadow-xl border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF6500] uppercase tracking-wider mb-2">
                <Sparkles className="w-3.5 h-3.5" /> Recommended Ominiyet Tour
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                {post.relatedTours[0].title}
              </h3>
              <p className="text-sm text-gray-300 mt-1 max-w-lg">
                Explore this route with an English-speaking private chauffeur guide in a luxury air-conditioned vehicle.
              </p>
            </div>
            <Link
              href={post.relatedTours[0].href}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FF6500] hover:bg-[#e05900] text-white font-bold text-sm shadow-md transition-all shrink-0"
            >
              View Tour Details <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        )}

        {/* People Also Ask (FAQs) */}
        {post.faqs && post.faqs.length > 0 && (
          <section className="mt-14 pt-10 border-t border-gray-200">
            <div className="flex items-center gap-2 text-[#FF6500] text-xs font-bold uppercase tracking-wider mb-2">
              <HelpCircle className="w-4 h-4" />
              <span>Frequently Asked Questions</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight mb-6">
              People Also Ask: {post.primaryKeyword}
            </h2>

            <div className="space-y-4">
              {post.faqs.map((faq, i) => (
                <div
                  key={i}
                  className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:border-[#FF6500]/30 transition-colors"
                >
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-[#FF6500] shrink-0 mt-0.5" />
                    <span>{faq.question}</span>
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-gray-600 leading-relaxed pl-7">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Author Bio Box */}
        <div className="mt-14 p-6 sm:p-8 bg-gray-50 rounded-3xl border border-gray-200 flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <div className="relative w-20 h-20 rounded-2xl overflow-hidden bg-gray-200 shrink-0">
            <Image
              src={post.author.avatar}
              alt={post.author.name}
              fill
              className="object-cover"
            />
          </div>
          <div className="flex-1 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-between flex-wrap gap-2 mb-1">
              <h3 className="text-lg font-bold text-gray-900">Written by {post.author.name}</h3>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100">
                10+ Years Experience
              </span>
            </div>
            <p className="text-xs text-[#FF6500] font-semibold mb-2">{post.author.role}</p>
            <p className="text-sm text-gray-600 leading-relaxed">
              Soneth is an accredited Sri Lankan tour chauffeur guide with over a decade of hosting travelers from the UK,
              Germany, Australia, and the USA. Dedicated to safe driving, transparent pricing, and unforgettable island journeys.
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center sm:justify-start gap-3">
              <a
                href={`https://wa.me/94706459413?text=Hi%20Soneth,%20I%20just%20read%20your%20article%20'${encodeURIComponent(
                  post.title
                )}'%20and%20would%20love%20to%20ask%20a%20question!`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-bold shadow-sm transition-all"
              >
                <i className="fa-brands fa-whatsapp text-sm" /> Ask Soneth on WhatsApp
              </a>
              <Link
                href="/about"
                className="text-xs font-semibold text-gray-600 hover:text-[#FF6500] transition-colors"
              >
                Learn more about Ominiyet Tours &rarr;
              </Link>
            </div>
          </div>
        </div>

        {/* Related Articles */}
        {relatedPosts.length > 0 && (
          <section className="mt-16 pt-10 border-t border-gray-200">
            <h2 className="text-2xl font-black text-gray-900 mb-6">Related Travel Guides</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {relatedPosts.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/blog/${rel.slug}`}
                  className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col"
                >
                  <div className="relative h-36 w-full overflow-hidden bg-gray-100">
                    <Image
                      src={rel.heroImage}
                      alt={rel.heroImageAlt}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <h3 className="text-sm font-bold text-gray-900 group-hover:text-[#FF6500] transition-colors line-clamp-2">
                      {rel.title}
                    </h3>
                    <span className="text-xs font-bold text-[#FF6500] mt-3 inline-flex items-center gap-1">
                      Read Guide &rarr;
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Crawlable SEO Content Block with sr-only */}
        <SEOContent
          keywords={[post.primaryKeyword, ...post.secondaryKeywords]}
          title={`Related Sri Lanka Travel Keywords for ${post.title}`}
        />
      </div>
    </article>
  );
}
