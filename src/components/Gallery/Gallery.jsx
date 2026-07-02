import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import cafeInterior from '../../assets/cafe_interior.png';
import coldBrew from '../../assets/cold_brew.png';
import empanadas from '../../assets/empanadas.png';
import chocolateCake from '../../assets/chocolate_cake.png';
import avocado from '../../assets/avocado.png';
import icedLatte from '../../assets/iced_latte.png';
import barista from '../../assets/barista.png';
import atmosphere from '../../assets/atmosphere.png';
import cappuccino from '../../assets/cappuccino.png';
import exterior from '../../assets/cafe_exterior.png';
import './Gallery.css';

const ALL_PHOTOS = [
  { id: 1, src: cafeInterior, alt: 'Interior acogedor de La Colibrí Café', category: 'Vibe', span: 'wide' },
  { id: 2, src: coldBrew, alt: 'Orange Cold Brew', category: 'Café' },
  { id: 3, src: empanadas, alt: 'Empanadas artesanales de la casa', category: 'Comida' },
  { id: 4, src: barista, alt: 'Barista preparando espresso', category: 'Staff Picks', span: 'tall' },
  { id: 5, src: chocolateCake, alt: 'Torta de chocolate artesanal', category: 'Comida' },
  { id: 6, src: atmosphere, alt: 'Ambiente del café', category: 'Vibe', span: 'wide' },
  { id: 7, src: icedLatte, alt: 'Iced Latte perfecto', category: 'Café' },
  { id: 8, src: avocado, alt: 'Tostada de palta fresca', category: 'Comida' },
  { id: 9, src: cappuccino, alt: 'Cappuccino con arte latte', category: 'Café' },
  { id: 10, src: exterior, alt: 'Exterior de La Colibrí Café', category: 'Vibe' },
];

const FILTER_TABS = ['Todo', 'Café', 'Comida', 'Vibe', 'Staff Picks'];

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('Todo');
  const [lightbox, setLightbox] = useState(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });

  const filteredPhotos = activeFilter === 'Todo'
    ? ALL_PHOTOS
    : ALL_PHOTOS.filter(p => p.category === activeFilter);

  return (
    <section id="gallery" className="gallery" aria-label="Galería de momentos" ref={ref}>
      <div className="container">
        {/* Header */}
        <motion.div
          className="gallery__header"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-label">06 — Galería</span>
          <h2 className="gallery__title">
            Momentos,<br />
            <em className="gallery__title-em">capturados</em>
          </h2>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          className="gallery__filters"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          role="tablist"
          aria-label="Filtrar galería"
        >
          {FILTER_TABS.map((tab) => (
            <motion.button
              key={tab}
              role="tab"
              aria-selected={activeFilter === tab}
              className={`gallery__filter-btn ${activeFilter === tab ? 'gallery__filter-btn--active' : ''}`}
              onClick={() => setActiveFilter(tab)}
              whileTap={{ scale: 0.95 }}
            >
              {tab}
            </motion.button>
          ))}
        </motion.div>

        {/* Masonry grid */}
        <motion.div className="gallery__grid" layout>
          <AnimatePresence mode="popLayout">
            {filteredPhotos.map((photo, i) => (
              <motion.div
                key={photo.id}
                className={`gallery__item ${photo.span ? `gallery__item--${photo.span}` : ''}`}
                layoutId={`photo-${photo.id}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: i * 0.05, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setLightbox(photo)}
                whileHover={{ scale: 1.02 }}
                style={{ cursor: 'pointer' }}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="gallery__img"
                  loading="lazy"
                />
                <div className="gallery__item-overlay">
                  <span className="gallery__item-category">{photo.category}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.alt}
          >
            <motion.div
              className="lightbox__content"
              layoutId={`photo-${lightbox.id}`}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={lightbox.src} alt={lightbox.alt} className="lightbox__img" />
              <p className="lightbox__caption">{lightbox.alt}</p>
            </motion.div>
            <button
              className="lightbox__close"
              onClick={() => setLightbox(null)}
              aria-label="Cerrar galería"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
