import type { Metadata, Viewport } from "next";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import Header from "@/components/nav/Header";
import Footer from "@/components/Footer";
import VisitorTracker from "@/components/analytics/VisitorTracker";
import Script from "next/script";

import PageTransition from "@/components/common/PageTransition";
import InitialMapLoader from "@/components/common/InitialMapLoader";
import ScrollProgressIndicator from "@/components/common/ScrollProgressIndicator";

export const viewport: Viewport = {
  themeColor: "#FF6500",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://ominiyet.com"),
  title: {
    default: "Ominiyet Tours • Sri Lanka Tour Packages & Private Chauffeur Holidays",
    template: "%s | Ominiyet Tours Sri Lanka",
  },
  description:
    "Experience the wonders of Sri Lanka with Ominiyet Tours. Curated multi-day tour packages, 1-day tours, scenic hill-country journeys, wildlife safaris, and luxury private chauffeur services.",
  keywords: [
    "Ominiyet Tours",
    "Ominiyet Tours Sri Lanka",
    "Sri Lanka Tour Packages",
    "Sri Lanka Tours",
    "1 Day Tours Sri Lanka",
    "Sri Lanka Private Chauffeur",
    "Sri Lanka Holiday Packages",
    "Sigiriya Day Tour",
    "Kandy Tour Package",
    "Yala Safari Tour",
    "Ella Scenic Tours",
    "Sri Lanka Airport Transfers",
    "Sri Lanka Private Driver",
  ],
  authors: [{ name: "Ominiyet Tours", url: "https://ominiyet.com" }],
  creator: "Ominiyet Tours",
  publisher: "Ominiyet Tours",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ominiyet.com",
    siteName: "Ominiyet Tours",
    title: "Ominiyet Tours • Sri Lanka Tour Packages & Private Chauffeur Holidays",
    description:
      "Experience the wonders of Sri Lanka with Ominiyet Tours. Curated multi-day tour packages, 1-day tours, scenic hill-country journeys, wildlife safaris, and luxury private chauffeur services.",
    images: [
      {
        url: "/logo.png",
        width: 800,
        height: 800,
        alt: "Ominiyet Tours Sri Lanka",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ominiyet Tours • Sri Lanka Tour Packages & Private Chauffeur Holidays",
    description:
      "Discover Sri Lanka with Ominiyet Tours. Multi-day tour packages, 1-day tours, and luxury private chauffeur services.",
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://ominiyet.com",
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#FF6500" />
        <meta name="msapplication-navbutton-color" content="#FF6500" />
        <meta name="apple-mobile-web-app-status-bar-style" content="#FF6500" />
        <meta name="facebook-domain-verification" content="udj9uqpoj9kapnfkb98yevd75tu9ep" />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css"
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "TravelAgency",
              name: "Ominiyet Tours & Chauffeur Services",
              alternateName: "Ominiyet Villa & Tours Sri Lanka",
              url: "https://ominiyet.com",
              logo: "https://ominiyet.com/logo.png",
              image: "https://ominiyet.com/logo.png",
              telephone: "+94706459413",
              email: "hello@ominiyet.lk",
              priceRange: "$$",
              description:
                "Leading private chauffeur and tour operator in Sri Lanka offering tailor-made multi-day tour packages, 1-day tours, airport transfers, and luxury air-conditioned vehicle rentals with professional English-speaking driver guides.",
              address: {
                "@type": "PostalAddress",
                streetAddress: "222/2A Matara Rd",
                addressLocality: "Unawatuna, Galle",
                addressRegion: "Southern Province",
                postalCode: "80600",
                addressCountry: "LK",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 6.021,
                longitude: 80.241,
              },
              currenciesAccepted: "USD, EUR, GBP, AUD, LKR",
              paymentAccepted: "Cash, Bank Transfer, Visa, MasterCard",
              founder: {
                "@type": "Person",
                name: "Soneth",
                jobTitle: "Lead Chauffeur & Managing Director",
                knowsLanguage: ["English", "Sinhala"],
              },
              areaServed: [
                { "@type": "Country", name: "United Kingdom" },
                { "@type": "Country", name: "Germany" },
                { "@type": "Country", name: "France" },
                { "@type": "Country", name: "Australia" },
                { "@type": "Country", name: "United States" },
                { "@type": "Country", name: "Netherlands" },
                { "@type": "Country", name: "Canada" },
                { "@type": "Country", name: "Sri Lanka" },
              ],
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.7",
                bestRating: "5",
                worstRating: "1",
                ratingCount: "3",
                reviewCount: "3",
              },
              sameAs: [
                "https://www.google.com/maps/search/?api=1&query=Ominiyet+Tours+Unawatuna+Sri+Lanka",
                "https://www.tripadvisor.com",
                "https://facebook.com",
                "https://instagram.com",
              ],
            }),
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-white text-gray-900 antialiased">
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-QW4R9CCMSD"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-QW4R9CCMSD');
          `}
        </Script>

        <ScrollProgressIndicator />
        <LanguageProvider>
          <InitialMapLoader />
          <VisitorTracker />
          <Header />
          <main className="w-full flex-1 flex flex-col">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}