import { useRef, useEffect, useState, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import * as THREE from 'three';
import cafeInterior from '../../assets/cafe_interior.png';
import './Hero.css';

/* ── Particle System (Three.js floating orbs) ───────────────── */
function ParticleField({ count = 80 }) {
  const meshRef = useRef();
  const positionsRef = useRef();
  const velocitiesRef = useRef();

  useEffect(() => {
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
      velocities[i * 3]     = (Math.random() - 0.5) * 0.003;
      velocities[i * 3 + 1] = Math.random() * 0.005 + 0.002;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.002;
    }
    positionsRef.current = positions;
    velocitiesRef.current = velocities;
    if (meshRef.current) {
      meshRef.current.geometry.setAttribute(
        'position',
        new THREE.BufferAttribute(positions, 3)
      );
    }
  }, [count]);

  useFrame(() => {
    if (!meshRef.current || !positionsRef.current) return;
    const positions = positionsRef.current;
    const velocities = velocitiesRef.current;
    for (let i = 0; i < count; i++) {
      positions[i * 3]     += velocities[i * 3];
      positions[i * 3 + 1] += velocities[i * 3 + 1];
      positions[i * 3 + 2] += velocities[i * 3 + 2];
      // Wrap around
      if (positions[i * 3 + 1] > 5.5) {
        positions[i * 3 + 1] = -5.5;
        positions[i * 3]     = (Math.random() - 0.5) * 20;
      }
    }
    meshRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry />
      <pointsMaterial
        color="#c8973a"
        size={0.06}
        sizeAttenuation
        transparent
        opacity={0.55}
        depthWrite={false}
      />
    </points>
  );
}

/* ── Animated counter ───────────────────────────────────────── */
function AnimatedCounter({ target, duration = 2 }) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    const start = performance.now();
    const step = (now) => {
      const elapsed = (now - start) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [started, target, duration]);

  return <span ref={ref}>{value}</span>;
}

/* ── Star shimmer ─────────────────────────────────────────────── */
function StarRating({ rating }) {
  return (
    <span className="hero__stars" aria-label={`Calificación: ${rating} de 5 estrellas`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className="hero__star"
          style={{ animationDelay: `${i * 0.1}s` }}
        >
          ★
        </span>
      ))}
    </span>
  );
}

/* ── Main Hero Component ─────────────────────────────────────── */
export default function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });
  const birdRotateY = useTransform(springX, [-1, 1], [-12, 12]);
  const birdRotateX = useTransform(springY, [-1, 1], [8, -8]);

  const handleMouseMove = (e) => {
    const { clientX, clientY, currentTarget } = e;
    const { width, height, left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(((clientX - left) / width - 0.5) * 2);
    mouseY.set(((clientY - top) / height - 0.5) * 2);
  };

  // Letter animation for title
  const titleLetters = 'La Colibrí Café'.split('');

  return (
    <section id="hero" className="hero" onMouseMove={handleMouseMove} aria-label="Hero — La Colibrí Café">
      {/* Background image */}
      <div className="hero__bg" aria-hidden="true">
        <img src={cafeInterior} alt="" className="hero__bg-img" loading="eager" />
        <div className="hero__bg-overlay" />
        <div className="hero__bg-gradient" />
      </div>

      {/* Three.js Canvas: particle field */}
      <div className="hero__canvas" aria-hidden="true">
        <Canvas
          camera={{ position: [0, 0, 8], fov: 60 }}
          gl={{ alpha: true, antialias: false, powerPreference: 'high-performance' }}
          dpr={[1, 1.5]}
        >
          <ParticleField count={100} />
        </Canvas>
      </div>

      {/* Content */}
      <div className="hero__content">

        {/* Animated hummingbird */}
        <motion.div
          className="hero__bird-wrap"
          style={{ rotateY: birdRotateY, rotateX: birdRotateX }}
          initial={{ opacity: 0, scale: 0.7, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden="true"
        >
          <HeroHummingbird />
        </motion.div>

        {/* Title with staggered letter reveal */}
        <h1 className="hero__title" aria-label="La Colibrí Café">
          {titleLetters.map((letter, i) => (
            <motion.span
              key={i}
              className="hero__letter"
              initial={{ opacity: 0, y: 40, rotateX: -60 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{
                delay: 0.4 + i * 0.04,
                duration: 0.7,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {letter === ' ' ? '\u00A0' : letter}
            </motion.span>
          ))}
        </h1>

        {/* Subtitle */}
        <motion.p
          className="hero__subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          Café de especialidad, dulces artesanales y un lugar que se siente como casa —
          en el corazón de Lince.
        </motion.p>

        {/* Trust badge */}
        <motion.div
          className="hero__trust"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <StarRating rating={4.8} />
          <span className="hero__trust-text">
            <strong>4.8</strong> · <AnimatedCounter target={182} duration={2.5} /> vuelos felices
          </span>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          className="hero__ctas"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <MagneticButton href="#menu" variant="primary" id="hero-cta-menu">
            Ver el Menú
          </MagneticButton>
          <MagneticButton href="#find-us" variant="secondary" id="hero-cta-directions">
            Cómo Llegar
          </MagneticButton>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          className="hero__scroll-cue"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 1 }}
          aria-hidden="true"
        >
          <div className="hero__scroll-bird">
            <span className="hero__scroll-arrow">↓</span>
          </div>
          <span className="hero__scroll-label">Descubre más</span>
        </motion.div>
      </div>
    </section>
  );
}

/* ── Magnetic Button ─────────────────────────────────────────── */
function MagneticButton({ href, children, variant = 'primary', id }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springConfig = { stiffness: 200, damping: 15 };
  const springMX = useSpring(x, springConfig);
  const springMY = useSpring(y, springConfig);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * 0.35);
    y.set((e.clientY - centerY) * 0.35);
  };

  const handleMouseLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.a
      ref={ref}
      href={href}
      id={id}
      className={`hero__btn hero__btn--${variant}`}
      style={{ x: springMX, y: springMY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.97 }}
    >
      {children}
    </motion.a>
  );
}

/* ── Hero Hummingbird (larger, detailed) ─────────────────────── */
function HeroHummingbird() {
  return (
    <svg
      viewBox="0 0 200 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="hero__hummingbird"
      aria-hidden="true"
    >
      {/* Glow behind bird */}
      <ellipse cx="100" cy="100" rx="60" ry="50" fill="rgba(200,151,58,0.06)" />
      {/* Wings */}
      <ellipse className="h-wing h-wing-l" cx="65" cy="68" rx="48" ry="16" fill="rgba(200,151,58,0.4)" />
      <ellipse className="h-wing h-wing-r" cx="135" cy="68" rx="48" ry="16" fill="rgba(200,151,58,0.4)" />
      {/* Body */}
      <ellipse cx="100" cy="110" rx="18" ry="32" fill="#8b4513" />
      {/* Chest — iridescent green-gold */}
      <ellipse cx="100" cy="116" rx="12" ry="20" fill="#c8973a" />
      <ellipse cx="100" cy="118" rx="8" ry="14" fill="#d4a843" opacity="0.7" />
      {/* Head */}
      <circle cx="100" cy="78" r="18" fill="#5c2a00" />
      {/* Crown shimmer */}
      <ellipse cx="100" cy="62" rx="10" ry="4" fill="rgba(200,151,58,0.5)" />
      {/* Beak — long elegant */}
      <path d="M100 64 L100 38" stroke="#c8973a" strokeWidth="3" strokeLinecap="round" />
      {/* Eye */}
      <circle cx="106" cy="76" r="3.5" fill="#0d0500" />
      <circle cx="107.2" cy="74.8" r="1.2" fill="white" />
      {/* Tail feathers */}
      <path d="M100 138 L86 168 M100 138 L100 172 M100 138 L114 168" stroke="#6b3310" strokeWidth="3.5" strokeLinecap="round" />
      {/* Wing detail lines */}
      <path className="h-wing h-wing-l" d="M40 68 Q65 60 88 68" stroke="rgba(200,151,58,0.6)" strokeWidth="1" fill="none" />
      <path className="h-wing h-wing-r" d="M112 68 Q135 60 160 68" stroke="rgba(200,151,58,0.6)" strokeWidth="1" fill="none" />
    </svg>
  );
}
