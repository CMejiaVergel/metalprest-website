import Hero from "@/components/sections/Hero";
import TrustStrip from "@/components/sections/TrustStrip";
import AboutPreview from "@/components/sections/AboutPreview";
import ServicesGrid from "@/components/sections/ServicesGrid";
import VideoSection from "@/components/sections/VideoSection";
import QualityBanner from "@/components/sections/QualityBanner";
import InstagramFeed from "@/components/sections/InstagramFeed";
import ContactPreview from "@/components/sections/ContactPreview";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <AboutPreview />
      <ServicesGrid />
      <VideoSection />
      <QualityBanner />
      <InstagramFeed />
      <ContactPreview />
    </>
  );
}
