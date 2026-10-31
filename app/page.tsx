import HeroSlider from "@/app/home/HeroSlider";
import QuickBookingBar from "@/app/home/QuickBookingBar";
import TourPackagesSlider from "@/app/home/TourPackagesSlider";
import UnmissableSpotsCarousel from "@/app/home/UnmissableSpotsCarousel";
import ExperiencesSection from "@/app/home/ExperiencesSection";
import MeetYourGuide from "@/app/home/MeetYourGuide";
import ChauffeurVehicles from "@/app/home/ChauffeurVehicles";
import TravellerReviews from "@/app/home/TravellerReviews";
import PlanAdventureCTA from "@/app/home/PlanAdventureCTA";

export default function Home() {
  return (
    <>
      <HeroSlider />
      <QuickBookingBar />
      <UnmissableSpotsCarousel />
      <TourPackagesSlider />
      <ExperiencesSection />
      <MeetYourGuide />
      <ChauffeurVehicles />
      <TravellerReviews />
      <PlanAdventureCTA />
    </>
  );
}
