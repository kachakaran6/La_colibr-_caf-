import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'framer-motion';
import baristaImg from '../../assets/barista.png';
import atmosphereImg from '../../assets/atmosphere.png';
import './Story.css';

const TEXT_BEATS = [
  {
    id: 1,
    eyebrow: 'El origen',
    headline: 'Every cup starts with a choice — to slow down.',
    body: 'We source our beans with intention and roast them in-house, because coffee is only as good as the care behind it. No shortcuts. No compromise.',
  },
  {
    id: 2,
    eyebrow: 'El craft',
    headline: 'Tostamos, horneamos, recibimos — porque el café sabe mejor compartido.',
    body: 'Our empanadas come from the same hands that greet you at the door. Our sweets are made before dawn. Every detail is deliberate.',
  },
  {
    id: 3,
    eyebrow: 'La bienvenida',
    headline: 'Esta es una casa para todos. Fair winds, whoever you are.',
    body: 'We are proudly LGBTQ+ friendly — a space where everyone finds their seat, their cup, their people. Come as you are. Stay as long as you like.',
    pride: true,
  },
];

function TextBeat({ beat, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-15%' });

  return (
    <motion.div
      ref={ref}
      className={`story__beat ${beat.pride ? 'story__beat--pride' : ''}`}
      initial={{ opacity: 0, x: -40 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <span className="section-label story__beat-eyebrow">{beat.eyebrow}</span>
      <h3 className="story__beat-headline">
        {beat.headline}
        {beat.pride && (
          <span className="story__pride-flag" aria-label="LGBTQ+ friendly">
            🏳️‍🌈
          </span>
        )}
      </h3>
      <p className="story__beat-body">{beat.body}</p>
    </motion.div>
  );
}

function ParallaxCaféScene() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y1 = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [30, -30]);

  return (
    <div ref={ref} className="story__scene" aria-hidden="true">
      {/* Background layer */}
      <motion.div className="story__scene-layer story__scene-bg" style={{ y: y1 }}>
        <img src={atmosphereImg} alt="" className="story__scene-img" />
      </motion.div>
      {/* Foreground layer */}
      <motion.div className="story__scene-layer story__scene-fg" style={{ y: y2 }}>
        <img src={baristaImg} alt="" className="story__scene-img story__scene-fg-img" />
      </motion.div>
      {/* Decorative hummingbird watermark */}
      <div className="story__scene-watermark">
        <svg viewBox="0 0 80 80" fill="none" className="story__watermark-bird" aria-hidden="true">
          <ellipse cx="32" cy="32" rx="22" ry="8" fill="rgba(200,151,58,0.15)" transform="rotate(-20 32 32)" />
          <ellipse cx="48" cy="32" rx="22" ry="8" fill="rgba(200,151,58,0.15)" transform="rotate(20 48 32)" />
          <ellipse cx="40" cy="50" rx="7" ry="14" fill="rgba(200,151,58,0.25)" />
          <circle cx="40" cy="34" r="8" fill="rgba(200,151,58,0.2)" />
          <path d="M40 28 L40 18" stroke="rgba(200,151,58,0.4)" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
}

function OwnerQuote() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });
  return (
    <motion.blockquote
      ref={ref}
      className="story__quote"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="story__quote-mark">"</div>
      <p className="story__quote-text">
        Fair winds, Andreas 💫🌀🦋
      </p>
      <footer className="story__quote-footer">
        <span className="story__quote-author">— La familia Colibrí</span>
        <span className="story__quote-context">Respuesta a una reseña de 5 estrellas</span>
      </footer>
    </motion.blockquote>
  );
}

export default function Story() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-10%' });

  return (
    <section id="story" className="story" ref={sectionRef} aria-label="Nuestra historia">
      <div className="story__inner container">

        {/* Left: Text content */}
        <div className="story__text-col">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="section-label">Nuestra historia</span>
            <h2 className="story__heading">
              Donde anida<br />
              <em className="story__heading-em">el colibrí</em>
            </h2>
          </motion.div>

          <div className="story__beats">
            {TEXT_BEATS.map((beat, i) => (
              <TextBeat key={beat.id} beat={beat} index={i} />
            ))}
          </div>

          <OwnerQuote />
        </div>

        {/* Right: Parallax scene */}
        <div className="story__visual-col">
          <ParallaxCaféScene />
        </div>
      </div>
    </section>
  );
}
