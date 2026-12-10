import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Floating memory photograph that emerges organically from the exact screen
 * position of the selected curl, and folds smoothly back into that curl on close.
 */
export default function MemoryReveal({ curl, originOffset, onClose }) {
  const [dimensions, setDimensions] = useState(null);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleImageLoad = (e) => {
    const { naturalWidth, naturalHeight } = e.currentTarget;
    if (naturalWidth && naturalHeight) {
      setDimensions({ width: naturalWidth, height: naturalHeight });
    }
  };

  // Offset from viewport center (where the floating card sits) to the clicked curl
  const startX = originOffset?.x ?? 0;
  const startY = originOffset?.y ?? 0;

  const isLandscape = dimensions ? dimensions.width > dimensions.height : false;
  const aspectRatio = dimensions ? dimensions.width / dimensions.height : 4 / 5;

  return (
    <motion.div
      className="memory-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`${curl.label}: ${curl.title}`}
      initial={{ opacity: 0, pointerEvents: 'auto' }}
      animate={{ opacity: 1, pointerEvents: 'auto' }}
      exit={{ opacity: 0, pointerEvents: 'none' }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      onClick={onClose}
    >
      {/* Subtle atmospheric radial glow behind the revealed memory */}
      <motion.div
        className="memory-ambient-aura"
        initial={{ opacity: 0, scale: 0.4, x: startX, y: startY }}
        animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
        exit={{ opacity: 0, scale: 0.3, x: startX, y: startY }}
        transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
        style={{ background: `radial-gradient(circle, ${curl.warmTint} 0%, transparent 70%)` }}
      />

      {/* Organic emerging memory frame */}
      <motion.figure
        className={`memory-card ${isLandscape ? 'memory-card--landscape' : ''}`}
        onClick={(e) => e.stopPropagation()}
        initial={{
          x: startX,
          y: startY,
          scale: 0.06,
          opacity: 0.15,
          borderRadius: '48%',
          filter: 'blur(12px) saturate(1.15)',
        }}
        animate={{
          x: 0,
          y: 0,
          scale: 1,
          opacity: 1,
          borderRadius: '10px',
          filter: 'blur(0px) saturate(1)',
        }}
        exit={{
          x: startX,
          y: startY,
          scale: 0.05,
          opacity: 0,
          borderRadius: '48%',
          filter: 'blur(10px) saturate(1.1)',
        }}
        transition={{
          type: 'spring',
          stiffness: 175,
          damping: 24,
          mass: 0.92,
          opacity: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
          filter: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
          borderRadius: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
        }}
      >
        <div
          className={`memory-image-frame ${
            isLandscape ? 'memory-image-frame--landscape' : 'memory-image-frame--portrait'
          }`}
          style={{ aspectRatio }}
        >
          {!dimensions && <div className="memory-image-shimmer" />}
          <motion.img
            src={curl.image}
            alt={curl.title}
            className="memory-image"
            onLoad={handleImageLoad}
            initial={{ scale: 1.12 }}
            animate={{ scale: 1 }}
            exit={{ scale: 1.06 }}
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
            draggable={false}
          />

          {/* Minimal floating close button tucked unobtrusively at top-right */}
          <motion.button
            type="button"
            className="memory-close-btn"
            onClick={onClose}
            aria-label="Close memory and return to photograph"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ delay: 0.18, duration: 0.3 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M3.5 3.5L12.5 12.5M12.5 3.5L3.5 12.5"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinecap="round"
              />
            </svg>
          </motion.button>
        </div>

        {/* Poetic gallery plaque beneath the revealed photograph */}
        <motion.figcaption
          className="memory-meta"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 6 }}
          transition={{ delay: 0.2, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="memory-index">{curl.memoryLabel}</span>
          <h2 className="memory-title">{curl.title}</h2>
          <p className="memory-caption">{curl.caption}</p>
        </motion.figcaption>
      </motion.figure>
    </motion.div>
  );
}
