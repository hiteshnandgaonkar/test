import CosmicBackground from '@/components/CosmicBackground';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import OriginsSection from '@/components/OriginsSection';
import Encyclopedia from '@/components/Encyclopedia';
import BlackHolesSection from '@/components/BlackHolesSection';
import ResearchSection from '@/components/ResearchSection';
import TimelineSection from '@/components/TimelineSection';
import MissionsSection from '@/components/MissionsSection';
import ApodSection from '@/components/ApodSection';
import LearningCentre from '@/components/LearningCentre';
import PortfolioSection from '@/components/PortfolioSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import GalaxyExplorer from '@/components/GalaxyExplorer';

export default function Home() {
  return (
    <main className="relative">
      <CosmicBackground />
      <div className="nebula" />
      <Navbar />
      <Hero />
      <OriginsSection />
      <Encyclopedia />
      <BlackHolesSection />
      <ResearchSection />
      <TimelineSection />
      <MissionsSection />
      <GalaxyExplorer />
      <ApodSection />
      <LearningCentre />
      <PortfolioSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
