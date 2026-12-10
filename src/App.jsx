import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { CURL_MEMORIES, PORTRAIT_CONFIG } from './config/memoriesConfig';
import CurlHotspots from './components/CurlHotspots';
import MemoryReveal from './components/MemoryReveal';
import BirthdayIntro from './components/BirthdayIntro';

export default function App() {
  const stageRef = useRef(null);

  const [selectedCurl, setSelectedCurl] = useState(null);
  const [originOffset, setOriginOffset] = useState({ x: 0, y: 0 });
  const [hoveredCurlId, setHoveredCurlId] = useState(null);
  const [hintCurlId, setHintCurlId] = useState(null);
  const [hasInteracted, setHasInteracted] = useState(false);

  const debugMode =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('debug') === 'curls';

  const [showIntro, setShowIntro] = useState(!debugMode);

  // Smooth spring-driven parallax values (-0.5 to 0.5 normalized)
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 75, damping: 24, mass: 0.8 });
  const smoothY = useSpring(pointerY, { stiffness: 75, damping: 24, mass: 0.8 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-1.8, 1.8]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [1.8, -1.8]);
  const backdropX = useTransform(smoothX, [-0.5, 0.5], [-28, 28]);
  const backdropY = useTransform(smoothY, [-0.5, 0.5], [-28, 28]);

  // Preload all memory images silently for zero-latency organic reveals
  useEffect(() => {
    CURL_MEMORIES.forEach((curl) => {
      const img = new Image();
      img.src = curl.image;
    });
  }, []);

  // Gentle ambient discovery pulse on a single curl if visitor hasn't interacted yet
  useEffect(() => {
    if (showIntro || hasInteracted || selectedCurl) {
      setHintCurlId(null);
      return;
    }

    let index = 2; // Start softly on the warm-lit cheek-frame coil (Curl 03)
    let clearTimer = null;

    const triggerHint = () => {
      const target = CURL_MEMORIES[index % CURL_MEMORIES.length];
      setHintCurlId(target.id);
      clearTimer = setTimeout(() => {
        setHintCurlId(null);
      }, 1700);
      index += 1;
    };

    const initialTimer = setTimeout(triggerHint, 3200);
    const interval = setInterval(triggerHint, 5200);

    return () => {
      clearTimeout(initialTimer);
      clearTimeout(clearTimer);
      clearInterval(interval);
    };
  }, [showIntro, hasInteracted, selectedCurl]);

  const handleStagePointerMove = useCallback(
    (e) => {
      if (e.pointerType !== 'mouse' || selectedCurl) return;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      pointerX.set(nx);
      pointerY.set(ny);
    },
    [pointerX, pointerY, selectedCurl]
  );

  const handleStagePointerLeave = useCallback(() => {
    pointerX.set(0);
    pointerY.set(0);
  }, [pointerX, pointerY]);

  const handleHoverChange = useCallback((curlId) => {
    setHoveredCurlId(curlId);
    if (curlId) {
      setHasInteracted(true);
    }
  }, []);

  const handleSelectCurl = useCallback((curl) => {
    setHasInteracted(true);

    if (stageRef.current) {
      const rect = stageRef.current.getBoundingClientRect();
      const curlScreenX =
        rect.left + (curl.origin.x / PORTRAIT_CONFIG.width) * rect.width;
      const curlScreenY =
        rect.top + (curl.origin.y / PORTRAIT_CONFIG.height) * rect.height;

      const vpCenterX = window.innerWidth / 2;
      const vpCenterY = window.innerHeight / 2;

      setOriginOffset({
        x: curlScreenX - vpCenterX,
        y: curlScreenY - vpCenterY,
      });
    } else {
      setOriginOffset({ x: 0, y: 0 });
    }

    setSelectedCurl(curl);
  }, []);

  const handleCloseMemory = useCallback(() => {
    setSelectedCurl(null);
    setHoveredCurlId(null);
  }, []);

  const handleCompleteIntro = useCallback(() => {
    setShowIntro(false);
  }, []);

  const isRevealOpen = Boolean(selectedCurl);
  const isBlurredBackdrop = showIntro || isRevealOpen;

  return (
    <main
      className="exhibition-viewport"
      onPointerMove={handleStagePointerMove}
      onPointerLeave={handleStagePointerLeave}
    >
      {/* Subtle shifting warm ambient backdrop matching the photograph's tungsten glow */}
      <motion.div
        className="ambient-stage-glow"
        style={{ x: backdropX, y: backdropY }}
        animate={{
          opacity: isRevealOpen ? 0.32 : hoveredCurlId ? 0.85 : 0.62,
          scale: isRevealOpen ? 1.08 : 1,
        }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
      />

      {/* Cinematic perspective wrapper */}
      <div className="portrait-perspective">
        <motion.div
          ref={stageRef}
          className="portrait-stage"
          style={{
            rotateX: isBlurredBackdrop ? 0 : rotateX,
            rotateY: isBlurredBackdrop ? 0 : rotateY,
          }}
          initial={
            showIntro
              ? { scale: 1.035, filter: 'blur(16px) brightness(0.3) saturate(0.9)' }
              : false
          }
          animate={{
            scale: isRevealOpen ? 0.955 : showIntro ? 1.03 : 1,
            filter: isRevealOpen
              ? 'blur(11px) brightness(0.46) saturate(0.92)'
              : showIntro
              ? 'blur(14px) brightness(0.32) saturate(0.92)'
              : 'blur(0px) brightness(1) saturate(1)',
          }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Original untouched photograph */}
          <img
            src={PORTRAIT_CONFIG.src}
            alt={PORTRAIT_CONFIG.alt}
            width={PORTRAIT_CONFIG.width}
            height={PORTRAIT_CONFIG.height}
            className="portrait-image"
            draggable={false}
          />

          {/* Subtle peripheral vignette framing the print into darkness */}
          <div className="portrait-edge-vignette" aria-hidden="true" />

          {/* Exact image-relative SVG curl hotspots */}
          <CurlHotspots
            activeCurlId={selectedCurl?.id ?? null}
            hoveredCurlId={hoveredCurlId}
            hintCurlId={hintCurlId}
            onHoverChange={handleHoverChange}
            onSelectCurl={handleSelectCurl}
            isRevealOpen={isRevealOpen}
            debugMode={debugMode}
          />
        </motion.div>
      </div>

      {/* Atmospheric Happy Birthday opening wish */}
      <AnimatePresence>
        {showIntro && <BirthdayIntro onComplete={handleCompleteIntro} />}
      </AnimatePresence>

      {/* Organic floating memory photograph reveal */}
      <AnimatePresence mode="wait">
        {selectedCurl && (
          <MemoryReveal
            key={selectedCurl.id}
            curl={selectedCurl}
            originOffset={originOffset}
            onClose={handleCloseMemory}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
