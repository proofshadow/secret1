import React, { useState, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CURL_MEMORIES, PORTRAIT_CONFIG } from '../config/memoriesConfig';

/**
 * Renders invisible, curl-shaped SVG hotspot regions mapped directly in the
 * photograph's native 552x960 coordinate system.
 *
 * - Default state: completely invisible.
 * - Hover / proximity / touch: reveals a soft, warm amber luminescence along
 *   the natural curve of the curl without altering the subject's face.
 * - Optional `?debug=curls` query param visualizes boundaries for alignment checks.
 */
export default function CurlHotspots({
  activeCurlId,
  hoveredCurlId,
  hintCurlId,
  onHoverChange,
  onSelectCurl,
  isRevealOpen,
  debugMode,
}) {
  const [cursorSvgPos, setCursorSvgPos] = useState(null);

  useEffect(() => {
    setCursorSvgPos(null);
  }, [isRevealOpen]);

  const handleSvgPointerMove = useCallback((e) => {
    if (e.pointerType !== 'mouse') return;
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = ((e.clientX - rect.left) / rect.width) * PORTRAIT_CONFIG.width;
    const y = ((e.clientY - rect.top) / rect.height) * PORTRAIT_CONFIG.height;
    setCursorSvgPos({ x, y });
  }, []);

  const handleSvgPointerLeave = useCallback(() => {
    setCursorSvgPos(null);
    onHoverChange(null);
  }, [onHoverChange]);

  return (
    <svg
      className="curl-svg-layer"
      viewBox={`0 0 ${PORTRAIT_CONFIG.width} ${PORTRAIT_CONFIG.height}`}
      preserveAspectRatio="none"
      aria-label="Interactive curls holding hidden memories"
      onPointerMove={handleSvgPointerMove}
      onPointerLeave={handleSvgPointerLeave}
    >
      <defs>
        {/* Soft optical bloom filter for glowing curl silhouettes */}
        <filter id="curl-soft-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="11" result="blurOuter" />
          <feGaussianBlur in="SourceGraphic" stdDeviation="3.5" result="blurInner" />
          <feMerge>
            <feMergeNode in="blurOuter" />
            <feMergeNode in="blurInner" />
          </feMerge>
        </filter>

        {/* Fine thread-like sheen filter for the curl spine */}
        <filter id="spine-sheen" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="2.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Proximity spotlight radial gradient centered at pointer */}
        {cursorSvgPos && (
          <radialGradient
            id="curl-proximity-mask-grad"
            gradientUnits="userSpaceOnUse"
            cx={cursorSvgPos.x}
            cy={cursorSvgPos.y}
            r="145"
          >
            <stop offset="0%" stopColor="white" stopOpacity="0.95" />
            <stop offset="55%" stopColor="white" stopOpacity="0.35" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
        )}
      </defs>

      {CURL_MEMORIES.map((curl) => {
        const isHovered = hoveredCurlId === curl.id && !isRevealOpen;
        const isActive = activeCurlId === curl.id;
        const isHinted = hintCurlId === curl.id && !isRevealOpen && !hoveredCurlId;

        // Subtle distance-based proximity warmth when pointer sweeps near a curl
        let proximityIntensity = 0;
        if (cursorSvgPos && !isRevealOpen) {
          const dx = cursorSvgPos.x - curl.origin.x;
          const dy = cursorSvgPos.y - curl.origin.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 140) {
            proximityIntensity = Math.max(0, 1 - dist / 140) * 0.32;
          }
        }

        const glowOpacity = isActive
          ? 0.45
          : isHovered
          ? 0.34
          : isHinted
          ? 0.22
          : proximityIntensity * 0.65;

        const spineOpacity = isActive
          ? 0.9
          : isHovered
          ? 0.78
          : isHinted
          ? 0.48
          : proximityIntensity * 0.7;

        return (
          <g
            key={curl.id}
            className="curl-hotspot-group"
            role="button"
            tabIndex={isRevealOpen ? -1 : 0}
            aria-label={`Reveal memory hidden in ${curl.label}`}
            onPointerEnter={(e) => {
              e.stopPropagation();
              if (e.pointerType === 'mouse' && !isRevealOpen) {
                onHoverChange(curl.id);
              }
            }}
            onPointerLeave={(e) => {
              e.stopPropagation();
              if (e.pointerType === 'mouse' && hoveredCurlId === curl.id) {
                onHoverChange(null);
              }
            }}
            onFocus={() => {
              if (!isRevealOpen) onHoverChange(curl.id);
            }}
            onBlur={() => {
              if (hoveredCurlId === curl.id) onHoverChange(null);
            }}
            onClick={(e) => {
              e.stopPropagation();
              if (!isRevealOpen) {
                onSelectCurl(curl);
              }
            }}
            onKeyDown={(e) => {
              if ((e.key === 'Enter' || e.key === ' ') && !isRevealOpen) {
                e.preventDefault();
                onSelectCurl(curl);
              }
            }}
          >
            {/* Soft diffused amber glow hugging the exact curl silhouette */}
            <motion.path
              d={curl.svgPath}
              fill={curl.warmTint}
              filter="url(#curl-soft-glow)"
              style={{ mixBlendMode: 'screen', pointerEvents: 'none' }}
              initial={false}
              animate={{
                opacity: glowOpacity,
                scale: isHovered || isActive ? 1.03 : 1,
              }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Delicate curved highlight thread tracing the curl's natural wave */}
            <motion.path
              d={curl.spinePath}
              fill="none"
              stroke="rgba(255, 222, 186, 0.88)"
              strokeWidth={isActive ? 2.4 : 1.65}
              strokeLinecap="round"
              filter="url(#spine-sheen)"
              style={{ pointerEvents: 'none' }}
              initial={false}
              animate={{
                opacity: spineOpacity,
                pathLength: isHovered || isActive || isHinted ? 1 : 0.72,
              }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Expanding ripple ring along curl center when selected */}
            {isActive && (
              <motion.circle
                cx={curl.origin.x}
                cy={curl.origin.y}
                r={12}
                fill="none"
                stroke="rgba(255, 214, 172, 0.85)"
                strokeWidth="1.5"
                style={{ pointerEvents: 'none' }}
                initial={{ r: 8, opacity: 0.9 }}
                animate={{ r: 58, opacity: 0 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              />
            )}

            {/* Debug visualization mode (?debug=curls) for verifying exact alignment */}
            {debugMode && (
              <>
                <path
                  d={curl.svgPath}
                  fill="rgba(255, 190, 120, 0.2)"
                  stroke="rgba(255, 210, 140, 0.9)"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                  style={{ pointerEvents: 'none' }}
                />
                <circle
                  cx={curl.origin.x}
                  cy={curl.origin.y}
                  r="5"
                  fill="#ffcf96"
                  style={{ pointerEvents: 'none' }}
                />
                <text
                  x={curl.origin.x}
                  y={curl.origin.y - 10}
                  textAnchor="middle"
                  fill="#fff3e0"
                  fontSize="14"
                  fontWeight="600"
                  style={{ pointerEvents: 'none' }}
                >
                  {curl.label}
                </text>
              </>
            )}

            {/* Invisible interactive hit area following the exact SVG curl path */}
            <path
              d={curl.svgPath}
              fill="transparent"
              stroke="transparent"
              strokeWidth="6"
              className="curl-hit-path"
            />
          </g>
        );
      })}
    </svg>
  );
}
