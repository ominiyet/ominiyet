import type { Metadata } from "next";
import HeroSlider from "@/app/home/HeroSlider";
import QuickBookingBar from "@/app/home/QuickBookingBar";
import TourPackagesSlider from "@/app/home/TourPackagesSlider";
import OneDayToursSlider from "@/app/home/OneDayToursSlider";
import ExperiencesSection from "@/app/home/ExperiencesSection";
import MeetYourGuide from "@/app/home/MeetYourGuide";
import ChauffeurVehicles from "@/app/home/ChauffeurVehicles";
import TravellerReviews from "@/app/home/TravellerReviews";
import PlanAdventureCTA from "@/app/home/PlanAdventureCTA";
import SEOContent from "@/components/SEOContent";
import { FAQPageSchema, DEFAULT_TOURIST_FAQS } from "@/components/SchemaMarkup";
import { getKeywordsForPage } from "@/data/seo-keywords";

export const metadata: Metadata = {
  title: "Best Tours in Sri Lanka | Ominiyet Travel & Private Chauffeur",
  description:
    "Discover Sri Lanka with Ominiyet Tours — trusted local tour operator offering cultural, wildlife, beach & adventure private chauffeur packages. Book your tour today.",
  keywords: getKeywordsForPage("home"),
  alternates: {
    canonical: "https://ominiyet.com",
  },
  openGraph: {
    title: "Best Tours in Sri Lanka | Ominiyet Travel & Private Chauffeur",
    description:
      "Discover Sri Lanka with Ominiyet Tours — trusted local tour operator offering cultural, wildlife, beach & adventure packages. Book your tour today.",
    url: "https://ominiyet.com",
    siteName: "Ominiyet Tours",
    images: [
      {
        url: "/logo.png",
        width: 800,
        height: 800,
        alt: "Ominiyet Tours Sri Lanka Chauffeur Holidays",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Tours in Sri Lanka | Ominiyet Travel",
    description:
      "Tailor-made Sri Lanka private chauffeur holidays. Explore Sigiriya, Kandy, Ella & Yala with licensed English-speaking drivers.",
    images: ["/logo.png"],
  },
};

export default function Home() {
  return (
    <>
      <HeroSlider />
      <QuickBookingBar />
      <TourPackagesSlider />
      <OneDayToursSlider />
      <ExperiencesSection />
      <MeetYourGuide />
      <ChauffeurVehicles />
      <TravellerReviews />
      <PlanAdventureCTA />

      {/* Global FAQ Schema for Google Rich Snippets */}
      <FAQPageSchema faqs={DEFAULT_TOURIST_FAQS} />

      {/* Crawlable SEO Content with Screen-Reader Accessible Internal Links */}
      <SEOContent
        cluster="generalTours"
        title="Best Private Tours & Chauffeur Services in Sri Lanka"
      />
    </>
  );
}
