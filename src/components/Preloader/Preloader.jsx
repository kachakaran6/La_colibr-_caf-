import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Preloader.css';

export default function Preloader({ onComplete }) {
  const [fillLevel, setFillLevel] = useState(0);
  const [phase, setPhase] = useState('loading'); // loading | reveal | done
  const intervalRef = useRef(null);

  useEffect(() => {
    // Check if first visit this session
    const visited = sessionStorage.getItem('colibri-visited');
    if (visited) {
      // Skip preloader for returning visitors
      onComplete();
      return;
    }

    // Animate fill from 0 to 100
    let progress = 0;
    intervalRef.current = setInterval(() => {
      progress += Math.random() * 8 + 4;
      if (progress >= 100) {
        progress = 100;
        clearInterval(intervalRef.current);
        setFillLevel(100);
        setTimeout(() => setPhase('reveal'), 400);
        setTimeout(() => {
          sessionStorage.setItem('colibri-visited', 'true');
          onComplete();
        }, 2000);
      } else {
        setFillLevel(progress);
      }
    }, 80);

    return () => clearInterval(intervalRef.current);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          className="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Hummingbird SVG */}
          <motion.div
            className="preloader__bird"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={
              phase === 'reveal'
                ? { x: 300, opacity: 0, scale: 0.4 }
                : { opacity: 1, scale: 1 }
            }
            transition={
              phase === 'reveal'
                ? { duration: 0.6, ease: [0.7, 0, 0.3, 1] }
                : { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
            }
          >
            <HummingbirdSVG />
          </motion.div>

          {/* Coffee cup fill animation */}
          <motion.div
            className="preloader__cup-wrap"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <CoffeeCupSVG fillLevel={fillLevel} />
          </motion.div>

          {/* Brand name */}
          <motion.div
            className="preloader__brand"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            <span className="preloader__name">La Colibrí Café</span>
            <span className="preloader__tagline">Specialty Coffee · Lince, Lima</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ── Hummingbird SVG ───────────────────────────────────────── */
function HummingbirdSVG() {
  return (
    <svg
      viewBox="0 0 120 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="preloader__hummingbird"
      aria-hidden="true"
    >
      {/* Wings */}
      <ellipse className="wing wing-left" cx="42" cy="35" rx="28" ry="10" fill="rgba(200,151,58,0.5)" />
      <ellipse className="wing wing-right" cx="78" cy="35" rx="28" ry="10" fill="rgba(200,151,58,0.5)" />
      {/* Body */}
      <ellipse cx="60" cy="52" rx="12" ry="20" fill="#c8973a" />
      {/* Chest — iridescent */}
      <ellipse cx="60" cy="56" rx="8" ry="12" fill="#e8b96a" />
      {/* Head */}
      <circle cx="60" cy="34" r="10" fill="#8b4513" />
      {/* Beak */}
      <path d="M60 27 L60 14" stroke="#c8973a" strokeWidth="2.5" strokeLinecap="round" />
      {/* Eye */}
      <circle cx="63" cy="32" r="2" fill="#0d0500" />
      <circle cx="63.8" cy="31.2" r="0.6" fill="white" />
      {/* Tail */}
      <path d="M60 70 L52 88 M60 70 L60 90 M60 70 L68 88" stroke="#8b4513" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

/* ── Coffee Cup SVG with animated fill ─────────────────────── */
function CoffeeCupSVG({ fillLevel }) {
  const fillHeight = 50 * (fillLevel / 100);
  const fillY = 88 - fillHeight;

  return (
    <svg
      viewBox="0 0 100 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="preloader__cup"
      aria-label={`Loading: ${Math.round(fillLevel)}%`}
    >
      {/* Handle */}
      <path
        d="M72 50 Q88 50 88 65 Q88 80 72 80"
        stroke="#3d1c00"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
      {/* Cup body */}
      <path
        d="M20 40 L25 95 Q25 100 30 100 L70 100 Q75 100 75 95 L80 40 Z"
        fill="#2d1200"
        stroke="#3d1c00"
        strokeWidth="1.5"
      />
      {/* Liquid fill (animated clip) */}
      <clipPath id="cupClip">
        <path d="M22 40 L27 95 Q27 98 30 98 L70 98 Q73 98 73 95 L78 40 Z" />
      </clipPath>
      <rect
        x="0"
        y={fillY}
        width="100"
        height={fillHeight}
        fill="#c8973a"
        clipPath="url(#cupClip)"
        style={{ transition: 'y 0.15s ease, height 0.15s ease' }}
      />
      {/* Coffee surface sheen */}
      {fillLevel > 5 && (
        <ellipse
          cx="50"
          cy={fillY + 2}
          rx="22"
          ry="3"
          fill="#e8b96a"
          opacity="0.5"
          clipPath="url(#cupClip)"
        />
      )}
      {/* Rim */}
      <rect x="18" y="36" width="64" height="8" rx="4" fill="#3d1c00" />
      {/* Steam */}
      {fillLevel > 80 && (
        <>
          <path className="steam" d="M40 32 Q38 24 40 18 Q42 12 40 6" stroke="#c8973a" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" fill="none"/>
          <path className="steam steam-2" d="M50 30 Q48 22 50 16 Q52 10 50 4" stroke="#c8973a" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" fill="none"/>
          <path className="steam steam-3" d="M60 32 Q58 24 60 18 Q62 12 60 6" stroke="#c8973a" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" fill="none"/>
        </>
      )}
    </svg>
  );
}
