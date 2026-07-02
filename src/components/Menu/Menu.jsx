import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { useGesture } from '@use-gesture/react';
import { MENU_ITEMS, MENU_CATEGORIES, FEATURED_ITEMS, FULL_MENU } from '../../data/menu';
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
          Origen único · Tostado en casa · Servido frío · Solo S/16
        </p>
        <motion.a
          href="#full-menu"
          className="menu-scene__cta"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
        >
          Ver todo el menú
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
    { id: 1, name: 'Empanada Capresse', price: 'S/12.50', img: empanadasImg, filling: 'Tomate, albahaca y queso Mozzarella' },
    { id: 2, name: 'Empanada de Aceituna', price: 'S/12.50', img: empanadasImg, filling: 'Aceituna Botija y queso Paria' },
    { id: 3, name: 'Empanada Carne de Soya', price: 'S/12.50', img: empanadasImg, filling: 'Carne de soya con aderezo criollo de ají amarillo' },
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
        <div className="menu-scene__price-badge">S/18 · Por porción</div>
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

/* ── Full Menu: individual item row ──────────────────────────── */
function MenuItem({ item, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-5%' });

  return (
    <motion.div
      ref={ref}
      className="fm-item"
      initial={{ opacity: 0, y: 16 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.04, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="fm-item__main">
        <span className="fm-item__name">{item.name}</span>
        {item.description && (
          <span className="fm-item__desc">{item.description}</span>
        )}
        {item.addon && (
          <span className="fm-item__addon">{item.addon}</span>
        )}
      </div>
      <span className="fm-item__dots" aria-hidden="true" />
      <span className="fm-item__price">{item.price}</span>
    </motion.div>
  );
}

/* ── Full Menu: one category section ─────────────────────────── */
function MenuSection({ section, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-5%' });

  return (
    <motion.div
      ref={ref}
      className={`fm-section fm-section--${section.columns === 2 ? 'two-col' : 'one-col'}`}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 0.6, delay: 0.1 }}
    >
      {/* Section header */}
      <div className="fm-section__header">
        <span className="fm-section__icon" aria-hidden="true">{section.icon}</span>
        <h3 className="fm-section__title">{section.category}</h3>
        <div className="fm-section__line" />
      </div>

      {/* Items */}
      <div className={`fm-items${section.columns === 2 ? ' fm-items--two-col' : ''}`}>
        {section.items.map((item, i) => (
          <MenuItem key={`${section.id}-${i}`} item={item} index={i} />
        ))}
      </div>

      {/* Add-ons note */}
      {section.addons && (
        <div className="fm-addons">
          <span className="fm-addons__label">Adicionales:</span>
          {section.addons.map((a, i) => (
            <span key={i} className="fm-addons__item">
              <span className="fm-addons__name">{a.label}</span>
              <span className="fm-addons__price">{a.price}</span>
            </span>
          ))}
        </div>
      )}

      {/* Fun fact callout */}
      {section.funFact && (
        <div className="fm-funfact">
          <span className="fm-funfact__icon">☁</span>
          <p className="fm-funfact__text">{section.funFact}</p>
        </div>
      )}
    </motion.div>
  );
}

/* ── Full Menu Layout ─────────────────────────────────────────── */
function FullMenu() {
  const [activeTab, setActiveTab] = useState('all');
  const tabsRef = useRef(null);

  const tabs = [
    { id: 'all', label: 'Todo el Menú' },
    { id: 'cafe-caliente', label: 'Café Caliente' },
    { id: 'cafe-helado', label: 'Café Helado' },
    { id: 'bebidas-calientes', label: 'Sin Café' },
    { id: 'bebidas-frias', label: 'Batidos & Fríos' },
    { id: 'infusiones', label: 'Infusiones' },
    { id: 'panaderia', label: 'Panadería' },
    { id: 'empanadas', label: 'Empanadas' },
    { id: 'bolleria', label: 'Bollería' },
    { id: 'postres', label: 'Postres' },
  ];

  const visibleSections = activeTab === 'all'
    ? FULL_MENU
    : FULL_MENU.filter(s => s.id === activeTab);

  return (
    <div id="full-menu" className="full-menu">
      <div className="container">

        {/* Header */}
        <div className="full-menu__header">
          <motion.span
            className="section-label"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Menú completo
          </motion.span>
          <motion.h2
            className="full-menu__title"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            Todos nuestros sabores
          </motion.h2>
          <motion.p
            className="full-menu__subtitle"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Precios incluyen IGV · Leche vegetal <strong>+S/3.00</strong>
          </motion.p>
        </div>

        {/* Tab bar */}
        <div className="full-menu__tabs" ref={tabsRef} role="tablist" aria-label="Categorías del menú">
          {tabs.map(tab => (
            <motion.button
              key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`full-menu__tab ${activeTab === tab.id ? 'full-menu__tab--active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
              whileTap={{ scale: 0.95 }}
            >
              {tab.label}
              {activeTab === tab.id && (
                <motion.div
                  className="full-menu__tab-indicator"
                  layoutId="tabIndicator"
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                />
              )}
            </motion.button>
          ))}
        </div>

        {/* Menu sections */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            className="full-menu__sections"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            {visibleSections.map((section, i) => (
              <MenuSection key={section.id} section={section} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Footer note */}
        <div className="full-menu__footer">
          <p className="full-menu__footer-text">
            <span className="full-menu__footer-brand">Gente Café · Gente Amigable.</span>
            <br />
            Horario: martes a sábado 9am – 9pm · domingo 9am – 5pm
          </p>
        </div>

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
      <FullMenu />
    </section>
  );
}
