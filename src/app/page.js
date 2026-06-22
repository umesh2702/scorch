'use client';

import { useState, useCallback } from 'react';
import SmoothScroll from '@/components/SmoothScroll';
import Preloader from '@/components/Preloader';
import Hero from '@/components/Hero';
import Ecosystem from '@/components/Ecosystem';
import SplitScreen from '@/components/SplitScreen';
import Community from '@/components/Community';
import EnergyTransition from '@/components/EnergyTransition';
import FinalCTA from '@/components/FinalCTA';

export default function Home() {
  const [preloaderDone, setPreloaderDone] = useState(false);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  return (
    <>
      <Preloader onComplete={handlePreloaderComplete} />

      <SmoothScroll>
        <main>
          <Hero />
          <Ecosystem />
          <SplitScreen />
          <Community />
          <EnergyTransition />
          <FinalCTA />
        </main>
      </SmoothScroll>
    </>
  );
}
