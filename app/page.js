import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProblemSection from "@/components/ProblemSection";
import OverviewSection from "@/components/OverviewSection";
import WhyPartnerSection from "@/components/WhyPartnerSection";
import CurriculumSection from "@/components/CurriculumSection";
import AudienceSection from "@/components/AudienceSection";
import PackagesSection from "@/components/PackagesSection";
import ReviewsSection from "@/components/ReviewsSection";
import ConversionFooter from "@/components/ConversionFooter";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-[#051408]">
      {/* Mint-Tinted Header + Hero Canvas */}
      <div className="mint-hero-gradient">
        <Navbar />
        <HeroSection />
      </div>

      {/* Main Content Rhythm: White -> Mint -> Deep Dark -> White -> Mint -> White -> Bento Reviews */}
      <main>
        <ProblemSection />
        <OverviewSection />
        <WhyPartnerSection />
        <CurriculumSection />
        <AudienceSection />
        <PackagesSection />
        <ReviewsSection />
      </main>

      {/* Overlapping Fresh Lime Inquiry Form + Deep Obsidian-Forest Footer */}
      <ConversionFooter />
    </div>
  );
}
