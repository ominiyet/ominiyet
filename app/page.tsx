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

export const metadata: Metadata = {
  title: "Sri Lanka Tour Packages & Private Chauffeur Holidays | Ominiyet Tours",
  description:
    "Tailor-made Sri Lanka private chauffeur holidays and tour packages for UK, German, Australian, and US travelers. Explore Sigiriya, Kandy, Ella, Yala & scenic coasts with licensed English-speaking driver guides.",
  keywords: [
    "Sri Lanka tour packages",
    "Sri Lanka private chauffeur",
    "Sri Lanka private driver hire",
    "Sri Lanka tour package UK tourists",
    "Sri Lanka tour package German tourists",
    "Sri Lanka tour package Australian tourists",
    "Sigiriya day tour from Colombo",
    "Ella Kandy tour package",
    "Yala safari private tour",
    "Sri Lanka airport transfer",
    "Sri Lanka private chauffeur 7 days",
    "Sri Lanka private chauffeur 10 days",
    "Sri Lanka private chauffeur 14 days",
    "Ominiyet Tours",
  ],
  alternates: {
    canonical: "https://ominiyet.com",
  },
  openGraph: {
    title: "Sri Lanka Tour Packages & Private Chauffeur Holidays | Ominiyet Tours",
    description:
      "Book tailor-made Sri Lanka private chauffeur tours, cultural triangle journeys, wildlife safaris, and luxury airport transfers with Ominiyet Tours.",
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
    title: "Sri Lanka Tour Packages & Private Chauffeur Holidays | Ominiyet Tours",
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
    </>
  );
}
