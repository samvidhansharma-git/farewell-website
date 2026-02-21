'use client';

import { motion } from 'framer-motion';

export default function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Vignette overlay */}
      <div className="absolute inset-0 bg-radial-gradient pointer-events-none" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center px-4"
      >
        <motion.h1
          variants={itemVariants}
          className="text-6xl md:text-7xl font-playfair mb-6 bg-gradient-to-r from-soft-rose via-slate-100 to-gold-accent bg-clip-text text-transparent"
        >
          For My Akka 🤍
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-xl md:text-2xl text-slate-300 max-w-2xl mx-auto font-light tracking-wide"
        >
          Some bonds are built through respect, not just relation.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="mt-12"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-4xl"
          >
            ↓
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Soft glow background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-midnight/40 pointer-events-none" />
    </section>
  );
}
