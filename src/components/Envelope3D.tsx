'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

interface Envelope3DProps {
  onOpen: () => void;
}

export default function Envelope3D({ onOpen }: Envelope3DProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = () => {
    setIsOpen(true);
    onOpen();
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="relative"
        style={{ perspective: '1000px' }}
      >
        {/* Envelope Container */}
        <motion.div
          onClick={handleClick}
          animate={isOpen ? { rotateX: 180 } : { rotateX: 0 }}
          transition={{ duration: 0.8 }}
          className="cursor-pointer"
          style={{
            transformStyle: 'preserve-3d',
            width: '300px',
            height: '200px',
          }}
        >
          {/* Front (Closed) */}
          <motion.div
            animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 glass rounded-lg p-8 flex items-center justify-center glow-soft"
            style={{
              backfaceVisibility: 'hidden',
              background: 'linear-gradient(135deg, rgba(252, 231, 243, 0.1) 0%, rgba(251, 191, 36, 0.05) 100%)',
            }}
          >
            <div className="text-center">
              <div className="text-5xl mb-4">💌</div>
              <p className="text-lg font-playfair text-soft-rose">Click to open</p>
            </div>
          </motion.div>

          {/* Back (Open) */}
          <motion.div
            animate={isOpen ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 glass rounded-lg p-8 flex items-center justify-center glow-medium"
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
              background: 'linear-gradient(135deg, rgba(252, 231, 243, 0.15) 0%, rgba(251, 191, 36, 0.1) 100%)',
            }}
          >
            <div className="text-center">
              <p className="text-2xl font-playfair text-soft-rose">To: Harshuu 🤍</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Letter Rising Animation */}
        {isOpen && (
          <motion.div
            initial={{ y: 0, opacity: 0 }}
            animate={{ y: -100, opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            <div className="text-6xl">📄</div>
          </motion.div>
        )}
      </motion.div>

      {/* Instruction text */}
      {!isOpen && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="absolute bottom-10 text-slate-400 text-sm"
        >
          Click the envelope to reveal the letter
        </motion.p>
      )}
    </section>
  );
}
