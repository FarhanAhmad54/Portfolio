'use client';

import { motion, useScroll, useSpring } from 'framer-motion';
import Navbar from '@/components/portfolio/navbar';
import HeroSection from '@/components/portfolio/hero';
import WorkSection from '@/components/portfolio/work';
import ContactSection from '@/components/portfolio/contact';
import Footer from '@/components/portfolio/footer';

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Progress bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-primary origin-left z-[100]"
      />

      {/* Navigation */}
      <Navbar />

      {/* Main content */}
      <main>
        <HeroSection />
        <WorkSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
