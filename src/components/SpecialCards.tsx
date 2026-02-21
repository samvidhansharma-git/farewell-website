'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

const CARDS = [
  {
    id: 1,
    title: 'Guidance',
    emoji: '🌸',
    description:
      'You showed me the path when I was lost, not just in academics but in life. Your wisdom became my compass.',
  },
  {
    id: 2,
    title: 'Discipline',
    emoji: '📘',
    description:
      'Through your corrections and expectations, you taught me the value of discipline. It was protection, not punishment.',
  },
  {
    id: 3,
    title: 'Care',
    emoji: '🤍',
    description:
      'Your presence made me feel safe. In a world of uncertainty, you were the constant reminder that someone cares.',
  },
  {
    id: 4,
    title: 'Inspiration',
    emoji: '✨',
    description:
      'You inspired me to be better, to think deeper, and to value the small moments. You showed me what maturity looks like.',
  },
];

export default function SpecialCards() {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  return (
    <section className="relative min-h-screen flex items-center justify-center py-20 px-4">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="w-full max-w-6xl"
      >
        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-5xl font-playfair text-center mb-16 bg-gradient-to-r from-soft-rose to-gold-accent bg-clip-text text-transparent"
        >
          Why You Are Special
        </motion.h2>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {CARDS.map((card, index) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              onClick={() => setExpandedId(expandedId === card.id ? null : card.id)}
              className="cursor-pointer group"
            >
              <motion.div
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="glass rounded-xl p-8 h-full glow-soft group-hover:glow-medium transition-all"
              >
                {/* Card Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="text-5xl">{card.emoji}</div>
                  <h3 className="text-2xl font-playfair text-soft-rose">{card.title}</h3>
                </div>

                {/* Card Description */}
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{
                    opacity: expandedId === card.id ? 1 : 0.7,
                    height: 'auto',
                  }}
                  transition={{ duration: 0.3 }}
                  className="text-slate-300 leading-relaxed"
                >
                  <p>{card.description}</p>
                </motion.div>

                {/* Expand indicator */}
                <motion.div
                  animate={{ rotate: expandedId === card.id ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="mt-4 text-soft-rose text-sm"
                >
                  {expandedId === card.id ? '▲ Click to collapse' : '▼ Click to expand'}
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
