import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useOpenStatus } from '../../hooks/useOpenStatus';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Nuestra Historia', href: '#story' },
  { label: 'Menú', href: '#menu' },
  { label: 'Galería', href: '#gallery' },
  { label: 'Reseñas', href: '#reviews' },
  { label: 'Encuéntranos', href: '#find-us' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const status = useOpenStatus();
  const { scrollY } = useScroll();

  useEffect(() => {
    const unsubscribe = scrollY.on('change', (y) => {
      setScrolled(y > 60);
    });
    return unsubscribe;
  }, [scrollY]);

  // Close menu on nav link click
  const handleNavClick = () => setMenuOpen(false);

  return (
    <motion.nav
      className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="navbar__inner">
        {/* Logo */}
        <a href="#hero" className="navbar__logo" aria-label="La Colibrí Café — ir al inicio">
          <HummingbirdLogoSVG />
          <span className="navbar__logo-text">La Colibrí</span>
        </a>

        {/* Desktop Links */}
        <ul className="navbar__links" role="list">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="navbar__link">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right side: status + CTA */}
        <div className="navbar__right">
          {/* Live status pill */}
          {status && (
            <div className={`status-pill ${status.isOpen ? 'status-pill--open' : 'status-pill--closed'}`}>
              <span className="status-pill__dot" />
              <span className="status-pill__text">
                {status.isOpen ? `Abierto · Cierra ${status.closeTime}` : 'Cerrado'}
              </span>
            </div>
          )}
          <a href="#cta" className="navbar__cta">
            Visítanos
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className={`navbar__hamburger ${menuOpen ? 'navbar__hamburger--open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile Drawer */}
      <motion.div
        className="navbar__drawer"
        initial={false}
        animate={menuOpen ? { opacity: 1, height: 'auto' } : { opacity: 0, height: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        aria-hidden={!menuOpen}
      >
        <ul className="navbar__drawer-links" role="list">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="navbar__drawer-link" onClick={handleNavClick}>
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#cta" className="navbar__drawer-link navbar__drawer-cta" onClick={handleNavClick}>
              Visítanos →
            </a>
          </li>
        </ul>
      </motion.div>
    </motion.nav>
  );
}

function HummingbirdLogoSVG() {
  return (
    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="navbar__logo-bird" aria-hidden="true">
      <ellipse className="logo-wing" cx="14" cy="14" rx="10" ry="4" fill="rgba(200,151,58,0.6)" />
      <ellipse className="logo-wing logo-wing-r" cx="26" cy="14" rx="10" ry="4" fill="rgba(200,151,58,0.6)" />
      <ellipse cx="20" cy="22" rx="5" ry="9" fill="#c8973a" />
      <circle cx="20" cy="14" r="5" fill="#8b4513" />
      <path d="M20 10 L20 3" stroke="#c8973a" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="22" cy="13" r="1.2" fill="#0d0500" />
    </svg>
  );
}
