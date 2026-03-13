import Hero from "@/components/Hero";
import ProfilesSection from "@/components/ProfilesSection";
import MemorableMoments from "@/components/MemorableMoments";
import MarqueeSlider from "@/components/MarqueeSlider";
import NewArrivals from "@/components/NewArrivals";

export default function Home() {
  return (
    <>
      {/* Preload both shared video files so the browser fetches them before JS hydrates */}
      <link rel="preload" as="video" href="/showcase1.mp4" type="video/mp4" />
      <link rel="preload" as="video" href="/showcase2.mp4" type="video/mp4" />
      <Hero />
      <MarqueeSlider />
      <ProfilesSection />
      <NewArrivals />
      <MemorableMoments />
      <MarqueeSlider />
    </>
  );
}

