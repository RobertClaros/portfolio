import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ProjectGrid from "./components/ProjectGrid";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import ChatWrapper from "./components/ChatWrapper";

export default function Home() {
  return (
    <>
      {/* Chat wrapper for client-side only loading */}
      <ChatWrapper />

      {/* Header Navigation */}
      <Header />

      {/* Main Content */}
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectGrid />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}
