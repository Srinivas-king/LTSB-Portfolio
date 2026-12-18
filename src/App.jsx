import { MotionConfig } from 'framer-motion';
import Preloader from './components/Preloader';
import AmbientParticles from './components/AmbientParticles';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import WhatIDo from './components/WhatIDo';
import TechStack from './components/TechStack';
import ProjectsCarousel from './components/ProjectsCarousel';
import FlipbookResume from './components/FlipbookResume';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-white text-[#0F172A]">
        <AmbientParticles />
        <Preloader />
        <Navbar />
        <main className="relative z-10">
          <Hero />
          <About />
          <WhatIDo />
          <TechStack />
          <ProjectsCarousel />
          <FlipbookResume />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
