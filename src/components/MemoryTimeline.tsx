'use client';

import { motion } from 'framer-motion';

const MEMORIES = [
  {
    id: 1,
    title: 'First Impression',
    description:
      'The day I walked into your class, I knew something was different. Your presence commanded respect without demanding it.',
    emoji: '👀',
  },
  {
    id: 2,
    title: 'First Guidance',
    description:
      'When I was struggling, you didn\'t just give me answers. You taught me how to think, how to question, how to grow.',
    emoji: '💡',
  },
  {
    id: 3,
    title: 'A Moment of Correction',
    description:
      'Your words were firm, but they came from a place of care. I realized then that you believed in me more than I believed in myself.',
    emoji: '🎯',
  },
  {
    id: 4,
    title: 'Last Day of College',
    description:
      'As I leave, I take with me not just knowledge, but the memory of someone who shaped who I am becoming.',
    emoji: '🌅',
  },
];

export default function MemoryTimeline() {
  return (
    <section className="relative min-h-screen flex items-center justify-center py-20 px-4">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="w-full max-w-4xl"
      >
        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-5xl font-playfair text-center mb-16 bg-gradient-to-r from-soft-rose to-gold-accent bg-clip-text text-transparent"
        >
          Our Journey
        </motion.h2>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-soft-rose/30 to-gold-accent/30" />

          {/* Timeline items */}
          <div className="space-y-12">
            {MEMORIES.map((memory, index) => (
              <motion.div
                key={memory.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`flex items-center gap-8 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
              >
                {/* Content */}
                <div className="flex-1">
                  <div className="glass rounded-lg p-6 glow-soft">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-3xl">{memory.emoji}</span>
                      <h3 className="text-xl font-playfair text-soft-rose">{memory.title}</h3>
                    </div>
                    <p className="text-slate-300 leading-relaxed">{memory.description}</p>
                  </div>
                </div>

                {/* Timeline dot */}
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                  className="w-6 h-6 rounded-full bg-gradient-to-r from-soft-rose to-gold-accent glow-medium flex-shrink-0 z-10"
                />

                {/* Spacer */}
                <div className="flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
