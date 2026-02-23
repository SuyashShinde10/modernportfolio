import React, { useEffect, useRef } from 'react';
import Lenis from '@studio-freight/lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Cover from './pages/Cover';
import MasterIndex from './pages/MasterIndex';
import EditorsNote from './pages/EditorsNote';
import Arsenal from './pages/Arsenal';
import IndustryFeatures from './pages/IndustryFeatures';
import ProjectExhibit from './pages/ProjectExhibit';
import Feature01 from './pages/Feature01';
import Feature02 from './pages/Feature02';
import Feature03 from './pages/Feature03';
import BackCover from './pages/BackCover';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const lenisRef = useRef(null);

  useEffect(() => {
    // Initialize Lenis for smooth scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // smooth easeOut
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    };
  }, []);

  return (
    <div className="bg-paper min-h-screen text-ink overflow-hidden selection:bg-ink selection:text-paper font-sans">
      <Cover />
      <MasterIndex lenisRef={lenisRef} />
      <EditorsNote />
      <Arsenal />
      <IndustryFeatures />
      <ProjectExhibit />
      <Feature01 />
      <Feature02 />
      <Feature03 />
      <BackCover />
    </div>
  );
}

export default App;
