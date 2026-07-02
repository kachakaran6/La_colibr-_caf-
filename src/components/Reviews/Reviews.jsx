import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { REVIEWS, REVIEW_KEYWORDS } from '../../data/reviews';
import { CAFE_INFO } from '../../data/hours';
import './Reviews.css';

/* ── 3D Constellation Node ───────────────────────────────────── */
function ReviewNode({ review, position, active, onHover, onLeave, onClick }) {
  const meshRef = useRef();
  const glowRef = useRef();
  const targetScale = active ? 1.5 : 1;
  const scaleRef = useRef(1);

  useFrame((state) => {
    if (!meshRef.current) return;
    // Gentle drift
    meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5 + position[0]) * 0.15;
    // Scale spring
    scaleRef.current += (targetScale - scaleRef.current) * 0.08;
    meshRef.current.scale.setScalar(scaleRef.current);
    if (glowRef.current) {
      glowRef.current.material.opacity = active ? 0.4 : 0.15;
    }
  });

  return (
    <group position={position}>
      {/* Glow sphere */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[0.25, 16, 16]} />
        <meshBasicMaterial color="#c8973a" transparent opacity={0.15} />
      </mesh>
      {/* Main sphere */}
      <mesh
        ref={meshRef}
        onPointerOver={() => onHover(review.id)}
        onPointerOut={onLeave}
        onClick={() => onClick(review.id)}
        style={{ cursor: 'pointer' }}
      >
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial
          color={active ? '#e8b96a' : '#c8973a'}
          emissive={active ? '#c8973a' : '#3d1c00'}
          emissiveIntensity={active ? 1.5 : 0.5}
        />
      </mesh>
      {/* Review card (HTML in 3D space) */}
      {active && (
        <Html center distanceFactor={8} zIndexRange={[10, 20]}>
          <div className="review-node-card">
            <div className="review-node-card__header">
              <div className="review-node-card__avatar">{review.avatar}</div>
              <div>
                <div className="review-node-card__name">{review.name}</div>
                <div className="review-node-card__stars">★★★★★</div>
              </div>
            </div>
            <p className="review-node-card__text">
              "{review.text.slice(0, 120)}..."
            </p>
          </div>
        </Html>
      )}
    </group>
  );
}

/* ── Central Star Sculpture ───────────────────────────────────── */
function StarSculpture() {
  const groupRef = useRef();
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });
  return (
    <group ref={groupRef}>
      <mesh>
        <icosahedronGeometry args={[0.5, 1]} />
        <meshStandardMaterial color="#c8973a" emissive="#8b4513" emissiveIntensity={0.6} wireframe={false} />
      </mesh>
      <pointLight color="#c8973a" intensity={3} distance={6} />
    </group>
  );
}

/* ── Full 3D Constellation Scene ─────────────────────────────── */
function Constellation({ activeId, onHover, onLeave, onClick }) {
  // Arrange reviews in a sphere around center
  const positions = REVIEWS.map((_, i) => {
    const phi = Math.acos(-1 + (2 * i) / REVIEWS.length);
    const theta = Math.sqrt(REVIEWS.length * Math.PI) * phi;
    return [
      3.5 * Math.cos(theta) * Math.sin(phi),
      3.5 * Math.sin(phi) * Math.sin(phi) - 1.5,
      3.5 * Math.cos(phi),
    ];
  });

  return (
    <>
      <ambientLight intensity={0.3} />
      <StarSculpture />
      {REVIEWS.map((review, i) => (
        <ReviewNode
          key={review.id}
          review={review}
          position={positions[i]}
          active={activeId === review.id}
          onHover={onHover}
          onLeave={onLeave}
          onClick={onClick}
        />
      ))}
      {/* Connecting lines */}
      {REVIEWS.map((_, i) => {
        const next = (i + 1) % REVIEWS.length;
        const points = [
          new THREE.Vector3(...positions[i]),
          new THREE.Vector3(0, 0, 0),
        ];
        const geo = new THREE.BufferGeometry().setFromPoints(points);
        return (
          <line key={i} geometry={geo}>
            <lineBasicMaterial color="#3d1c00" transparent opacity={0.3} />
          </line>
        );
      })}
    </>
  );
}

/* ── Mobile Review Card ──────────────────────────────────────── */
function MobileReviewCard({ review }) {
  return (
    <div className="review-mobile-card">
      <div className="review-mobile-card__header">
        <div className="review-mobile-card__avatar">{review.avatar}</div>
        <div>
          <div className="review-mobile-card__name">
            {review.name}
            {review.localGuide && <span className="review-mobile-card__guide">· Local Guide</span>}
          </div>
          <div className="review-mobile-card__stars">★★★★★</div>
        </div>
      </div>
      <p className="review-mobile-card__text">"{review.text}"</p>
      <div className="review-mobile-card__keywords">
        {review.keywords.map(kw => (
          <span key={kw} className="review-mobile-card__keyword">{kw}</span>
        ))}
      </div>
    </div>
  );
}

/* ── Main Reviews Component ──────────────────────────────────── */
export default function Reviews() {
  const [activeFilter, setActiveFilter] = useState(null);
  const [activeNodeId, setActiveNodeId] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [mobileIndex, setMobileIndex] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 900);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const filteredReviews = activeFilter
    ? REVIEWS.filter(r => r.keywords.includes(activeFilter))
    : REVIEWS;

  return (
    <section id="reviews" className="reviews" aria-label="Reseñas de clientes" ref={ref}>
      <div className="container">
        {/* Header */}
        <motion.div
          className="reviews__header"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-label">07 — Reseñas</span>
          <h2 className="reviews__title">
            <span className="reviews__number">182</span> razones<br />
            <em className="reviews__title-em">para visitarnos</em>
          </h2>
          <div className="reviews__rating">
            <span className="reviews__rating-stars">★★★★★</span>
            <span className="reviews__rating-num">{CAFE_INFO.rating}</span>
            <span className="reviews__rating-label">en Google</span>
          </div>
        </motion.div>

        {/* Keyword filter chips */}
        <motion.div
          className="reviews__filters"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <button
            className={`reviews__chip ${!activeFilter ? 'reviews__chip--active' : ''}`}
            onClick={() => setActiveFilter(null)}
          >
            Todas
          </button>
          {REVIEW_KEYWORDS.map(kw => (
            <motion.button
              key={kw.key}
              className={`reviews__chip ${activeFilter === kw.key ? 'reviews__chip--active' : ''}`}
              onClick={() => setActiveFilter(activeFilter === kw.key ? null : kw.key)}
              layout
            >
              {kw.label} <span className="reviews__chip-count">×{kw.count}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* Desktop: 3D Constellation / Mobile: Swipe Carousel */}
        {!isMobile ? (
          <div className="reviews__canvas-wrap" aria-hidden="true">
            <Canvas camera={{ position: [0, 0, 9], fov: 55 }} dpr={[1, 1.5]}>
              <Constellation
                activeId={activeNodeId}
                onHover={setActiveNodeId}
                onLeave={() => setActiveNodeId(null)}
                onClick={setActiveNodeId}
              />
            </Canvas>
            <p className="reviews__canvas-hint">Hover sobre las estrellas para leer las reseñas</p>
          </div>
        ) : (
          <div className="reviews__mobile">
            <AnimatePresence mode="wait">
              <motion.div
                key={mobileIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <MobileReviewCard review={filteredReviews[mobileIndex % filteredReviews.length]} />
              </motion.div>
            </AnimatePresence>
            <div className="reviews__mobile-nav">
              <button
                className="reviews__mobile-btn"
                onClick={() => setMobileIndex(i => Math.max(0, i - 1))}
                aria-label="Reseña anterior"
              >
                ←
              </button>
              <span className="reviews__mobile-count">
                {(mobileIndex % filteredReviews.length) + 1} / {filteredReviews.length}
              </span>
              <button
                className="reviews__mobile-btn"
                onClick={() => setMobileIndex(i => i + 1)}
                aria-label="Siguiente reseña"
              >
                →
              </button>
            </div>
          </div>
        )}

        {/* Leave a review CTA */}
        <motion.div
          className="reviews__cta"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <a
            href={CAFE_INFO.googleReview}
            target="_blank"
            rel="noopener noreferrer"
            className="reviews__cta-btn"
          >
            ⭐ Dejar una reseña en Google
          </a>
          <p className="reviews__cta-hint">Cada reseña llega directamente al equipo. Lo leemos todo con gratitud.</p>
        </motion.div>
      </div>
    </section>
  );
}
