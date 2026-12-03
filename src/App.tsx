import React, { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { BackhoeScrollShowcase } from './components/BackhoeScrollShowcase';
import { EarthworksSection } from './components/EarthworksSection';
import { LakesSection } from './components/LakesSection';
import { MaterialsSection } from './components/MaterialsSection';
import { TrainingSection } from './components/TrainingSection';
import { GallerySection } from './components/GallerySection';
import { ContactFooter } from './components/ContactFooter';
import { MobileDock } from './components/MobileDock';
import {
  CinematicPreloader,
  SectionTransitionOverlay,
} from './components/CinematicLoader';

export function App() {
  const [showPreloader, setShowPreloader] = useState(true);
  const [transitionLabel, setTransitionLabel] = useState<string | null>(null);

  const handleNavigate = useCallback((href: string, label: string) => {
    setTransitionLabel(label);
    setTimeout(() => {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setTimeout(() => {
        setTransitionLabel(null);
      }, 280);
    }, 180);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {showPreloader && (
        <CinematicPreloader onComplete={() => setShowPreloader(false)} />
      )}
      <SectionTransitionOverlay transitionLabel={transitionLabel} />

      <div className="min-h-screen bg-porcelain-100 text-carbon-950 selection:bg-carbon-950 selection:text-white">
        <Navbar onNavigate={handleNavigate} />
        <main>
          <BackhoeScrollShowcase />
          <EarthworksSection />
          <LakesSection />
          <MaterialsSection />
          <TrainingSection />
          <GallerySection />
        </main>
        <ContactFooter />
        <MobileDock onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  );
}

export default App;
