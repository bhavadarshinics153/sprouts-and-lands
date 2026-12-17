import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { AboutSection } from './sections/AboutSection';
import { CharactersSection } from './sections/CharactersSection';
import { FeaturesSection } from './sections/FeaturesSection';
import { Footer } from './sections/Footer';
import { GameplaySection } from './sections/GameplaySection';
import { HeroSection } from './sections/HeroSection';
import { PrebookSection } from './sections/PrebookSection';
import { ReleaseSection } from './sections/ReleaseSection';
import { WorldsSection } from './sections/WorldsSection';

const OBSERVED_SECTION_IDS = [
  'home',
  'about',
  'characters',
  'features',
  'worlds',
  'gameplay',
  'prebook',
  'release',
];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    const elements = OBSERVED_SECTION_IDS.map((id) =>
      document.getElementById(id)
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    setActiveSection(sectionId);
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#faf7eb] text-[#353738]">
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main className="flex-1">
        <HeroSection onNavigate={handleNavigate} />
        <AboutSection />
        <CharactersSection />
        <FeaturesSection />
        <WorldsSection />
        <GameplaySection />
        <PrebookSection />
        <ReleaseSection onNavigate={handleNavigate} />
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
