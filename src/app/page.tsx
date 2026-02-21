'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import PasswordGate from '@/components/PasswordGate';
import GalaxyBackground from '@/components/GalaxyBackground';
import HeroSection from '@/components/HeroSection';
import Envelope3D from '@/components/Envelope3D';
import TypewriterLetter from '@/components/TypewriterLetter';
import SpecialCards from '@/components/SpecialCards';
import MemoryTimeline from '@/components/MemoryTimeline';
import FinalPromise from '@/components/FinalPromise';

export default function Home() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const unlocked = sessionStorage.getItem('unlocked') === 'true';
    if (unlocked) {
      setIsUnlocked(true);
    }
  }, []);

  if (!mounted) {
    return null;
  }

  if (!isUnlocked) {
    return <PasswordGate onUnlock={() => setIsUnlocked(true)} />;
  }

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="relative overflow-hidden"
    >
      <GalaxyBackground />

      {/* Main content */}
      <div className="relative z-10">
        <HeroSection />
        <Envelope3D onOpen={() => {}} />
        <TypewriterLetter />
        <SpecialCards />
        <MemoryTimeline />
        <FinalPromise />
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="relative z-10 py-12 text-center text-slate-400 text-sm border-t border-slate-700/30"
      >
        <p>Made with 🤍 and respect</p>
      </motion.footer>
    </motion.main>
  );
}
