import Hero from "@/components/Hero";
import ProfilesSection from "@/components/ProfilesSection";
import MemorableMoments from "@/components/MemorableMoments";
import MarqueeSlider from "@/components/MarqueeSlider";
import NewArrivals from "@/components/NewArrivals";

export default function Home() {
  return (
    <>
      <Hero />
      <MarqueeSlider />
      <ProfilesSection />
      <NewArrivals />
      <MemorableMoments />
      <MarqueeSlider />
    </>
  );
}

