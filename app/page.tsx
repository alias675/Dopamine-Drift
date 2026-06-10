import FinalSection from "@/components/FinalSection";
import Hero from "@/components/Hero";
import NoiseOverlay from "@/components/NoiseOverlay";
import OverloadSection from "@/components/OverloadSection";
import RewardLoop from "@/components/RewardLoop";
import StimulusGrid from "@/components/StimulusGrid";

export default function Home() {
  return (
    <main className="poster-page">
      <NoiseOverlay />
      <div className="poster-frame">
        <Hero />
        <StimulusGrid />
        <RewardLoop />
        <OverloadSection />
        <FinalSection />
      </div>
    </main>
  );
}
