import { useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import './Experience.css';

const ICON_CARDS = [
  {
    id: 'dine-in',
    icon: '🪑',
    title: 'Dine-In',
    front: 'Restaurante',
    back: 'Un lugar para quedarte. Mesas cómodas, Wi-Fi, y el mejor café de Lince.'
  },
  {
    id: 'takeaway',
    icon: '🥡',
    title: 'Para Llevar',
    front: 'Takeaway',
    back: 'Todo el sabor, sin esperas. Ordena por teléfono y recoge cuando quieras.'
  },
  {
    id: 'inclusive',
    icon: '🏳️‍🌈',
    title: 'LGBTQ+ Friendly',
    front: 'Para todos',
    back: 'Un espacio donde todos pertenecen. Sin excepciones. Sin condiciones.'
  },
];

const QUOTES = [
  { id: 1, text: '"Best coffee in Lima, period. The atmosphere is incredibly welcoming."', author: 'Marcel T.' },
  { id: 2, text: '"Super relaxed atmosphere, staff is so friendly. Felt very comfortable from the moment I walked in."', author: 'Andreas A.' },
  { id: 3, text: '"Real deal specialty café. House-made sweets and smooth, smooth coffee."', author: 'Erik I.' },
  { id: 4, text: '"This place has soul. You can feel it the moment you walk in."', author: 'Valentina R.' },
];

function FlipCard({ card }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <motion.div
      className="exp-card"
      onHoverStart={() => setFlipped(true)}
      onHoverEnd={() => setFlipped(false)}
      onTap={() => setFlipped(f => !f)}
      whileHover={{ y: -8 }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-15%' }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className={`exp-card__inner ${flipped ? 'exp-card__inner--flipped' : ''}`}>
        {/* Front */}
        <div className="exp-card__face exp-card__face--front">
          <span className="exp-card__icon">{card.icon}</span>
          <h4 className="exp-card__title">{card.front}</h4>
          <span className="exp-card__hint">Hover para saber más</span>
        </div>
        {/* Back */}
        <div className="exp-card__face exp-card__face--back">
          <span className="exp-card__icon">{card.icon}</span>
          <p className="exp-card__back-text">{card.back}</p>
        </div>
      </div>
    </motion.div>
  );
}

function DriftingQuotes() {
  const [currentQuote, setCurrentQuote] = useState(0);

  return (
    <div className="exp-quotes">
      <AnimatePresence mode="wait">
        <motion.blockquote
          key={currentQuote}
          className="exp-quote"
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.97 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="exp-quote__text">{QUOTES[currentQuote].text}</p>
          <footer className="exp-quote__author">— {QUOTES[currentQuote].author} · ★★★★★</footer>
        </motion.blockquote>
      </AnimatePresence>
      <div className="exp-quotes__dots">
        {QUOTES.map((_, i) => (
          <button
            key={i}
            className={`exp-quotes__dot ${i === currentQuote ? 'exp-quotes__dot--active' : ''}`}
            onClick={() => setCurrentQuote(i)}
            aria-label={`Ver reseña ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-15%' });

  return (
    <section id="experience" className="experience" aria-label="La experiencia Colibrí" ref={ref}>
      {/* Decorative SVG motif */}
      <div className="experience__motif" aria-hidden="true">
        <svg viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <motion.path
            d="M20 100 Q75 20 150 100 Q225 180 280 100"
            stroke="rgba(200,151,58,0.2)"
            strokeWidth="1.5"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={isInView ? { pathLength: 1 } : {}}
            transition={{ duration: 2, ease: 'easeInOut', delay: 0.5 }}
          />
          <motion.path
            d="M20 120 Q75 40 150 120 Q225 200 280 120"
            stroke="rgba(200,151,58,0.1)"
            strokeWidth="1"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={isInView ? { pathLength: 1 } : {}}
            transition={{ duration: 2, ease: 'easeInOut', delay: 0.7 }}
          />
        </svg>
      </div>

      <div className="container">
        {/* Header */}
        <motion.div
          className="experience__header"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-label">05 — La experiencia</span>
          <h2 className="experience__title">
            Un lugar<br />
            <em className="experience__title-em">para todos</em>
          </h2>
          <p className="experience__desc">
            Super relaxed atmosphere. Staff friendly. Felt very comfortable. 
            — Lo dicen nuestros huéspedes. Lo creemos todos los días.
          </p>
        </motion.div>

        {/* Icon cards */}
        <div className="experience__cards">
          {ICON_CARDS.map((card) => (
            <FlipCard key={card.id} card={card} />
          ))}
        </div>

        {/* Review quotes */}
        <DriftingQuotes />
      </div>
    </section>
  );
}
