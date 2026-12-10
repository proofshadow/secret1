import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

const LIGHT_MOTES = [
  { id: 1, left: '14%', top: '68%', size: 6, delay: 0.1, duration: 4.2 },
  { id: 2, left: '28%', top: '78%', size: 10, delay: 0.35, duration: 4.6 },
  { id: 3, left: '48%', top: '64%', size: 5, delay: 0.2, duration: 3.9 },
  { id: 4, left: '68%', top: '74%', size: 9, delay: 0.45, duration: 4.4 },
  { id: 5, left: '84%', top: '62%', size: 6, delay: 0.15, duration: 4.1 },
  { id: 6, left: '22%', top: '32%', size: 7, delay: 0.5, duration: 4.5 },
  { id: 7, left: '78%', top: '28%', size: 8, delay: 0.3, duration: 4.0 },
];

const BIRTHDAY_PARAGRAPHS = [
  'HAPPIEST 21ST BIRTHDAY TO MERI JAANNNN!!! 🥹❤️',
  "7+ years of friendship and still my favourite human, my number one call, my forever person and my BESTEST FRIEND!!! I genuinely don't know what I'd do without you. Life is so much better with you in it, and I'm so grateful that I have you by my side through absolutely everything.",
  "I hope you know how incredibly special you are to me and how much I love you. I am SO proud of the person you're becoming, everything you've achieved and everything that's yet to come your way. You deserve all the happiness, love and success in this world and so much more.",
  "No matter how old we get, you'll always be my person and my first call for literally EVERYTHING. Here's to more years of gossip, laughter, crazy memories and being there for each other through every little thing.",
  'I LOVE YOU TONS AND TONS, MERI JAAN. Never stop being the beautiful soul that you are. So lucky to call you my best friend. HAPPY 21ST MY GIRLLLLL!!! 😭💗🫂',
];

/**
 * Atmospheric Happy Birthday opening wish + heartfelt letter that plays on landing
 * and dissolves organically into the living portrait photograph when dismissed.
 */
export default function BirthdayIntro({ onComplete }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter') {
        onComplete();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onComplete]);

  return (
    <motion.div
      className="birthday-intro"
      role="dialog"
      aria-modal="true"
      aria-label="Happy 21st Birthday"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        filter: 'blur(14px)',
        scale: 1.025,
        pointerEvents: 'none',
      }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Warm soft-focus bokeh glow expanding behind the wish */}
      <motion.div
        className="birthday-aura"
        initial={{ opacity: 0, scale: 0.55 }}
        animate={{ opacity: [0, 0.85, 0.72], scale: [0.55, 1.04, 1.1] }}
        transition={{ duration: 2.6, ease: [0.16, 1, 0.3, 1] }}
        aria-hidden="true"
      />

      {/* Rising candlelight-like soft bokeh motes */}
      <div className="birthday-motes" aria-hidden="true">
        {LIGHT_MOTES.map((mote) => (
          <motion.span
            key={mote.id}
            className="birthday-mote"
            style={{
              left: mote.left,
              top: mote.top,
              width: mote.size,
              height: mote.size,
            }}
            initial={{ opacity: 0, y: 18, scale: 0.4 }}
            animate={{
              opacity: [0, 0.7, 0],
              y: [18, -64],
              scale: [0.4, 1.15, 0.7],
            }}
            transition={{
              duration: mote.duration,
              delay: mote.delay,
              repeat: Infinity,
              repeatDelay: 1.2,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
        ))}
      </div>

      {/* Editorial typographic wish + full birthday message */}
      <div className="birthday-scroll-container">
        <div className="birthday-content">
          <motion.span
            className="birthday-eyebrow"
            initial={{ opacity: 0, y: 10, letterSpacing: '0.42em' }}
            animate={{ opacity: 0.78, y: 0, letterSpacing: '0.32em' }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            For You · 21
          </motion.span>

          <h1 className="birthday-headline">
            <span className="birthday-word-clip">
              <motion.span
                className="birthday-word"
                initial={{ y: '110%', opacity: 0, filter: 'blur(8px)' }}
                animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
                transition={{ duration: 0.9, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              >
                Happy
              </motion.span>
            </span>{' '}
            <span className="birthday-word-clip">
              <motion.span
                className="birthday-word birthday-word--accent"
                initial={{ y: '110%', opacity: 0, filter: 'blur(8px)' }}
                animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
                transition={{ duration: 0.95, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                Birthday
              </motion.span>
            </span>
          </h1>

          <motion.div
            className="birthday-hairline"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 0.55 }}
            transition={{ duration: 1.0, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          />

          <div className="birthday-letter">
            {BIRTHDAY_PARAGRAPHS.map((paragraph, idx) => (
              <motion.p
                key={idx}
                className={`birthday-paragraph ${
                  idx === 0 ? 'birthday-paragraph--lead' : ''
                }`}
                initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{
                  duration: 0.75,
                  delay: 0.82 + idx * 0.16,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          <motion.button
            type="button"
            className="birthday-enter-btn"
            onClick={onComplete}
            aria-label="Continue to photograph"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.68, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
          >
            <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M3.5 8H12.5M9 4.5L12.5 8L9 11.5"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
