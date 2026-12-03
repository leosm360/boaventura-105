import React from 'react';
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

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-porcelain-100 text-carbon-950 selection:bg-carbon-950 selection:text-white">
        <Navbar />
        <main>
          <BackhoeScrollShowcase />
          <EarthworksSection />
          <LakesSection />
          <MaterialsSection />
          <TrainingSection />
          <GallerySection />
        </main>
        <ContactFooter />
        <MobileDock />
      </div>
    </MotionConfig>
  );
}

export default App;
