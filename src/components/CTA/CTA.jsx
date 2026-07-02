import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { CAFE_INFO } from '../../data/hours';
import exteriorImg from '../../assets/cafe_exterior.png';
import './CTA.css';

function EmailCapture() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    // In production: wire to Mailchimp/serverless endpoint
    setSubmitted(true);
  };

  return (
    <div className="cta__email">
      <AnimatePresence mode="wait">
        {!submitted ? (
          <motion.form
            key="form"
            className="cta__email-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <label htmlFor="email-capture" className="cta__email-label">
              🪶 Únete al nido · Novedades y promos
            </label>
            <div className="cta__email-row">
              <input
                id="email-capture"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@email.com"
                className="cta__email-input"
                required
                aria-label="Ingresa tu correo electrónico"
              />
              <motion.button
                type="submit"
                className="cta__email-submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
              >
                Volar →
              </motion.button>
            </div>
          </motion.form>
        ) : (
          <motion.div
            key="success"
            className="cta__email-success"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <span className="cta__email-success-bird" aria-hidden="true">🐦</span>
            <p>¡Bienvenido al nido! Te escribiremos pronto. 💫</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function CTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-15%' });

  return (
    <section id="cta" className="cta" aria-label="Visítanos" ref={ref}>
      {/* Background: café exterior */}
      <div className="cta__bg" aria-hidden="true">
        <img src={exteriorImg} alt="" className="cta__bg-img" />
        <div className="cta__bg-overlay" />
      </div>

      {/* Floating hummingbird (bookend callback from Hero) */}
      <motion.div
        className="cta__bird"
        initial={{ opacity: 0, x: -200, y: -50 }}
        animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 160 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="cta__hummingbird">
          <ellipse className="cta-wing cta-wing-l" cx="55" cy="55" rx="38" ry="12" fill="rgba(200,151,58,0.5)" />
          <ellipse className="cta-wing cta-wing-r" cx="105" cy="55" rx="38" ry="12" fill="rgba(200,151,58,0.5)" />
          <ellipse cx="80" cy="88" rx="14" ry="25" fill="#8b4513" />
          <ellipse cx="80" cy="94" rx="9" ry="16" fill="#c8973a" />
          <circle cx="80" cy="62" r="14" fill="#5c2a00" />
          <path d="M80 50 L80 30" stroke="#c8973a" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="85" cy="60" r="3" fill="#0d0500" />
          <circle cx="86" cy="59" r="1" fill="white" />
          <path d="M80 110 L68 134 M80 110 L80 138 M80 110 L92 134" stroke="#6b3310" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </motion.div>

      <div className="container">
        <div className="cta__content">
          {/* Headline */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="section-label cta__eyebrow">09 — Ven a volar con nosotros</span>
            <h2 className="cta__title">
              Come Fly<br />
              <em className="cta__title-em">With Us</em>
            </h2>
            <p className="cta__subtitle">
              Av. Julio César Tello 799, Lince · Abiertos todos los días hasta las 9 PM
            </p>
          </motion.div>

          {/* Three CTA buttons */}
          <motion.div
            className="cta__buttons"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.a
              href={CAFE_INFO.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="cta__btn cta__btn--primary"
              id="cta-directions"
              whileHover={{ scale: 1.04, y: -3 }}
              whileTap={{ scale: 0.97 }}
            >
              <span className="cta__btn-icon">📍</span>
              <span>Cómo Llegar</span>
            </motion.a>
            <motion.a
              href={`tel:${CAFE_INFO.phone}`}
              className="cta__btn cta__btn--secondary"
              id="cta-call"
              whileHover={{ scale: 1.04, y: -3 }}
              whileTap={{ scale: 0.97 }}
            >
              <span className="cta__btn-icon">📞</span>
              <span>Llámanos</span>
            </motion.a>
            <motion.a
              href={CAFE_INFO.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="cta__btn cta__btn--secondary"
              id="cta-instagram"
              whileHover={{ scale: 1.04, y: -3 }}
              whileTap={{ scale: 0.97 }}
            >
              <span className="cta__btn-icon">📸</span>
              <span>Instagram</span>
            </motion.a>
          </motion.div>

          {/* Email capture */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <EmailCapture />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
