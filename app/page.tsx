import HeroSlider from "@/app/home/HeroSlider";
import QuickBookingBar from "@/app/home/QuickBookingBar";
import DestinationsSection from "@/app/home/DestinationsSection";
import UnmissableSpotsCarousel from "@/app/home/UnmissableSpotsCarousel";
import ExperiencesSection from "@/app/home/ExperiencesSection";
import RegionGuide from "@/app/home/RegionGuide";
import ChauffeurVehicles from "@/app/home/ChauffeurVehicles";
import TravellerReviews from "@/app/home/TravellerReviews";
import PlanAdventureCTA from "@/app/home/PlanAdventureCTA";

export default function Home() {
  return (
    <>
      <HeroSlider />
      <QuickBookingBar />
      <UnmissableSpotsCarousel />
      <DestinationsSection />
      <ExperiencesSection />
      <RegionGuide />
      <ChauffeurVehicles />
      <TravellerReviews />
      <PlanAdventureCTA />
    </>
  );
}
