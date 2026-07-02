import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { useGesture } from '@use-gesture/react';
import { MENU_ITEMS, MENU_CATEGORIES, FEATURED_ITEMS } from '../../data/menu';
import coldBrewImg from '../../assets/cold_brew.png';
import empanadasImg from '../../assets/empanadas.png';
import chocolateCakeImg from '../../assets/chocolate_cake.png';
import avocadoImg from '../../assets/avocado.png';
import icedLatteImg from '../../assets/iced_latte.png';
import './Menu.css';

/* ── Sub-scene 04a: Coffee ───────────────────────────────────── */
function CoffeeScene() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-20%' });

  return (
    <div ref={ref} className="menu-scene menu-scene--coffee">
      <div className="menu-scene__visual">
        <motion.div
          className="menu-scene__img-wrap"
          initial={{ opacity: 0, scale: 0.85, rotateY: -15 }}
          animate={isInView ? { opacity: 1, scale: 1, rotateY: 0 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <img src={coldBrewImg} alt="Orange Cold Brew" className="menu-scene__img" />
          {/* Steam particles (CSS) */}
          <div className="menu-scene__steam" aria-hidden="true">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="menu-scene__steam-particle" style={{ '--delay': `${i * 0.4}s`, '--x': `${i * 15 - 30}%` }} />
            ))}
          </div>
        </motion.div>
      </div>
      <div className="menu-scene__text">
        <span className="section-label">Café de Especialidad</span>
        <h3 className="menu-scene__title">Orange Cold Brew</h3>
        <p className="menu-scene__desc">
          Granos de origen único · Tostados en casa · Servidos con cariño.
          18 horas de infusión, notas cítricas naturales, zero amargura.
        </p>
        <p className="menu-scene__ticker">
          Origen único · Tostado en casa · Servido frío · Solo S/18
        </p>
        <motion.a
          href="#menu-grid"
          className="menu-scene__cta"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
        >
          Ver todo el menú de café
        </motion.a>
      </div>
    </div>
  );
}

/* ── Sub-scene 04b: Empanadas ────────────────────────────────── */
function EmpanadaScene() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-20%' });
  const [hoveredCard, setHoveredCard] = useState(null);
  const [dragX, setDragX] = useState(0);

  const cards = [
    { id: 1, name: 'Empanada de Res', price: 'S/12', img: empanadasImg, filling: 'Carne de res especiada + papas + aceitunas' },
    { id: 2, name: 'Empanada de Pollo', price: 'S/12', img: empanadasImg, filling: 'Pollo desmenuzado + ají amarillo + queso fresco' },
    { id: 3, name: 'Empanada de Espinaca', price: 'S/12', img: empanadasImg, filling: 'Espinaca salteada + queso ricotta + nuez moscada' },
  ];

  const bind = useGesture({
    onDrag: ({ offset: [x] }) => setDragX(x),
  });

  return (
    <div ref={ref} className="menu-scene menu-scene--empanadas">
      <div className="menu-scene__text menu-scene__text--right">
        <span className="section-label">Hecho en casa</span>
        <h3 className="menu-scene__title">Las Empanadas</h3>
        <p className="menu-scene__desc">
          Masa artesanal, horneadas cada mañana. Relleno generoso. 
          La gente vuelve por ellas — eso lo dice todo.
        </p>
      </div>
      <div className="empanada-carousel" {...bind()} style={{ touchAction: 'none' }}>
        <motion.div
          className="empanada-carousel__track"
          style={{ x: dragX }}
          drag="x"
          dragConstraints={{ left: -200, right: 0 }}
          dragElastic={0.15}
        >
          {cards.map((card, i) => (
            <motion.div
              key={card.id}
              className="empanada-card"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => setHoveredCard(card.id)}
              onMouseLeave={() => setHoveredCard(null)}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              <div className="empanada-card__img-wrap">
                <img src={card.img} alt={card.name} className="empanada-card__img" />
                {/* Steam wisps on hover */}
                <AnimatePresence>
                  {hoveredCard === card.id && (
                    <motion.div
                      className="empanada-card__steam"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      {[...Array(3)].map((_, j) => (
                        <div key={j} className="menu-scene__steam-particle" style={{ '--delay': `${j * 0.3}s`, '--x': `${j * 20 - 20}%` }} />
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <div className="empanada-card__info">
                <h4 className="empanada-card__name">{card.name}</h4>
                <p className="empanada-card__filling">{card.filling}</p>
                <span className="empanada-card__price">{card.price}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
        <p className="empanada-carousel__hint" aria-hidden="true">← Desliza para ver todas →</p>
      </div>
    </div>
  );
}

/* ── Sub-scene 04c: Chocolate Cake ──────────────────────────── */
function CakeScene() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-20%' });

  return (
    <div ref={ref} className="menu-scene menu-scene--cake">
      <div className="menu-scene__visual">
        <motion.div
          className="menu-scene__img-wrap menu-scene__img-wrap--dark"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <img src={chocolateCakeImg} alt="Torta de Chocolate artesanal" className="menu-scene__img" />
          <div className="menu-scene__img-glow menu-scene__img-glow--chocolate" />
        </motion.div>
      </div>
      <div className="menu-scene__text">
        <span className="section-label">Dulces artesanales</span>
        <h3 className="menu-scene__title">Torta de Chocolate</h3>
        <p className="menu-scene__desc">
          Hecha en casa con cacao oscuro peruano. Capas de ganache, fudge suave,
          y el balance perfecto entre rico e irresistible. La gente vuela de regreso por esto.
        </p>
        <div className="menu-scene__price-badge">S/16 · Por porción</div>
      </div>
    </div>
  );
}

/* ── Sub-scene 04d: Avocado ──────────────────────────────────── */
function AvocadoScene() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-20%' });

  return (
    <div ref={ref} className="menu-scene menu-scene--avocado">
      <div className="menu-scene__text menu-scene__text--right">
        <span className="section-label">Platos ligeros</span>
        <h3 className="menu-scene__title">Palta Fresca</h3>
        <p className="menu-scene__desc">
          Palta de Junín, pan de masa madre local, aceite de oliva peruano,
          y ingredientes frescos del mercado. Para los que llegaron a quedarse un rato.
        </p>
        <div className="menu-scene__price-badge menu-scene__price-badge--green">Desde S/22</div>
      </div>
      <div className="menu-scene__visual">
        <motion.div
          className="menu-scene__img-wrap"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <img src={avocadoImg} alt="Tostada de palta fresca" className="menu-scene__img" />
          <div className="menu-scene__img-glow menu-scene__img-glow--green" />
        </motion.div>
      </div>
    </div>
  );
}

/* ── Full Menu Grid ──────────────────────────────────────────── */
function MenuGrid() {
  const [activeCategory, setActiveCategory] = useState('Todo');
  const filteredItems = activeCategory === 'Todo'
    ? MENU_ITEMS
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <div id="menu-grid" className="menu-grid-section">
      <div className="container">
        <div className="menu-grid__header">
          <span className="section-label">Menú completo</span>
          <h2 className="menu-grid__title">Tastes Worth Chasing</h2>
          <p className="menu-grid__subtitle">
            La mayoría de los vuelos aterrizan entre <strong>S/20–40</strong> por persona.
          </p>
        </div>

        {/* Filter pills */}
        <div className="menu-filter" role="tablist" aria-label="Filtrar menú por categoría">
          {MENU_CATEGORIES.map(cat => (
            <motion.button
              key={cat}
              role="tab"
              aria-selected={activeCategory === cat}
              className={`menu-filter__pill ${activeCategory === cat ? 'menu-filter__pill--active' : ''}`}
              onClick={() => setActiveCategory(cat)}
              whileTap={{ scale: 0.95 }}
              layout
            >
              {cat}
              {activeCategory === cat && (
                <motion.div className="menu-filter__indicator" layoutId="filterIndicator" />
              )}
            </motion.button>
          ))}
        </div>

        {/* Items grid */}
        <motion.div className="menu-grid" layout>
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, i) => (
              <motion.div
                key={item.id}
                className="menu-item-card"
                layout
                initial={{ opacity: 0, rotateY: -20, scale: 0.9 }}
                animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                exit={{ opacity: 0, rotateY: 20, scale: 0.9 }}
                transition={{ delay: i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6 }}
              >
                {item.image && (
                  <div className="menu-item-card__img-wrap">
                    <img src={item.image} alt={item.name} className="menu-item-card__img" loading="lazy" />
                    {item.tag && (
                      <span className="menu-item-card__tag">{item.tag}</span>
                    )}
                  </div>
                )}
                {!item.image && item.tag && (
                  <div className="menu-item-card__no-img">
                    <span className="menu-item-card__tag menu-item-card__tag--inline">{item.tag}</span>
                  </div>
                )}
                <div className="menu-item-card__content">
                  <div className="menu-item-card__top">
                    <h4 className="menu-item-card__name">{item.name}</h4>
                    <span className="menu-item-card__price">{item.price}</span>
                  </div>
                  <p className="menu-item-card__desc">{item.description}</p>
                  <span className="menu-item-card__category">{item.category}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}

/* ── Main Menu Component ─────────────────────────────────────── */
export default function Menu() {
  const sectionRef = useRef(null);
  const titleInView = useInView(sectionRef, { once: true, margin: '-10%' });

  return (
    <section id="menu" className="menu" aria-label="Menú de La Colibrí Café" ref={sectionRef}>
      <div className="menu__header container">
        <motion.span
          className="section-label"
          initial={{ opacity: 0 }}
          animate={titleInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          04 — El menú
        </motion.span>
        <motion.h2
          className="menu__main-title"
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          Sabores que vale la pena<br />
          <em>perseguir</em>
        </motion.h2>
      </div>

      <CoffeeScene />
      <EmpanadaScene />
      <CakeScene />
      <AvocadoScene />
      <MenuGrid />
    </section>
  );
}
