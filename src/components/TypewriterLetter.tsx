'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const LETTER_TEXT = `My Dearest Akka 🤍

Tomorrow may officially be my last day in college, but you will never be my last memory from it.

When I first saw you, you were my lecturer — someone I respected, admired, and listened to carefully. But somewhere along the way, you became more than just a teacher to me. You became someone I felt safe learning from.

You are 25 — confident, composed, and experienced.
I am 18 — still learning life one step at a time.

Yet in that small space between us, you became the elder sister my heart chose.

You guided me not only in academics, but in discipline, confidence, and perspective.

Sometimes your small corrections meant protection.
Sometimes your simple advice meant strength.
Sometimes your presence alone made things easier.

You may see me as just another student.
But for me, you are not just a lecturer.
You are my Akka.

As I walk out of these college gates, I carry your guidance with me.

No matter how much I grow,
No matter how far life takes me,
I will always remain your little one.

Thank you for unknowingly becoming my Akka. 🤍`;

export default function TypewriterLetter() {
  const [displayedText, setDisplayedText] = useState('');
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < LETTER_TEXT.length) {
        setDisplayedText(LETTER_TEXT.substring(0, index + 1));
        index++;
      } else {
        setIsComplete(true);
        clearInterval(interval);
      }
    }, 30);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center py-20 px-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-3xl w-full"
      >
        {/* Letter Container */}
        <div className="glass rounded-xl p-12 glow-soft">
          {/* Decorative top */}
          <div className="flex justify-center mb-8">
            <div className="text-4xl">✨</div>
          </div>

          {/* Letter Content */}
          <div className="font-inter text-lg leading-relaxed text-slate-100 whitespace-pre-wrap">
            {displayedText}
            {!isComplete && (
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.7, repeat: Infinity }}
                className="inline-block w-2 h-6 bg-soft-rose ml-1"
              />
            )}
          </div>

          {/* Decorative bottom */}
          {isComplete && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="flex justify-center mt-8"
            >
              <div className="text-4xl">🤍</div>
            </motion.div>
          )}
        </div>

        {/* Scroll indicator */}
        {isComplete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center mt-12"
          >
            <motion.p
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-slate-400 text-sm"
            >
              Scroll to continue ↓
            </motion.p>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
