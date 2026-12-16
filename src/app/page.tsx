import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AgentShubhamStage from "@/components/AgentShubhamStage";
import FeaturedSystems from "@/components/FeaturedSystems";
import StorySection from "@/components/StorySection";
import ArticlesSection from "@/components/ArticlesSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import FloatingDock from "@/components/FloatingDock";

export default function Home() {
  return (
    <div className="studio-canvas min-h-screen flex flex-col bg-[#F8F7F4] text-[#0D0D0F] relative">
      <Navbar />
      <main id="main" className="flex-1">
        <Hero />
        <AgentShubhamStage />
        <FeaturedSystems />
        <StorySection />
        <ArticlesSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingDock />
    </div>
  );
}
