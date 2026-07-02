import { CAFE_INFO } from '../../data/hours';
import './Footer.css';

const SOCIAL_LINKS = [
  {
    label: 'Instagram',
    href: CAFE_INFO.instagram,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: 'Google Maps',
    href: CAFE_INFO.googleMaps,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
        <circle cx="12" cy="9" r="2.5" />
      </svg>
    ),
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" aria-label="Pie de página">
      {/* Hummingbird sprite flitter */}
      <div className="footer__flitter" aria-hidden="true">
        <span className="footer__flitter-bird">🐦</span>
      </div>

      <div className="footer__inner container">
        {/* Logo + tagline */}
        <div className="footer__brand">
          <div className="footer__logo">
            <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="footer__logo-bird" aria-hidden="true">
              <ellipse cx="14" cy="14" rx="10" ry="4" fill="rgba(200,151,58,0.5)" />
              <ellipse cx="26" cy="14" rx="10" ry="4" fill="rgba(200,151,58,0.5)" />
              <ellipse cx="20" cy="22" rx="5" ry="9" fill="#c8973a" />
              <circle cx="20" cy="14" r="5" fill="#8b4513" />
              <path d="M20 10 L20 3" stroke="#c8973a" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span className="footer__logo-name">La Colibrí Café</span>
          </div>
          <p className="footer__tagline">
            Specialty coffee, dulces artesanales, y un lugar para todos.
          </p>
          <p className="footer__tagline footer__tagline--script">
            Fair winds, wherever you come from. 🌀
          </p>
        </div>

        {/* Contact */}
        <div className="footer__col">
          <h3 className="footer__col-title">Visítanos</h3>
          <address className="footer__address">
            {CAFE_INFO.address}
          </address>
          <a href={`tel:${CAFE_INFO.phone}`} className="footer__phone">
            {CAFE_INFO.phoneDisplay}
          </a>
          <a href={`mailto:${CAFE_INFO.email}`} className="footer__email">
            {CAFE_INFO.email}
          </a>
        </div>

        {/* Hours (brief) */}
        <div className="footer__col">
          <h3 className="footer__col-title">Horario</h3>
          <p className="footer__hours-line">Lunes – Viernes · 7:30 – 21:00</p>
          <p className="footer__hours-line">Sábados · 8:00 – 21:00</p>
          <p className="footer__hours-line">Domingos · 8:00 – 21:00</p>
          <p className="footer__hours-quiet">Los jueves somos más tranquilos 🤫</p>
        </div>

        {/* Links */}
        <div className="footer__col">
          <h3 className="footer__col-title">Síguenos</h3>
          <div className="footer__socials">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-link"
                aria-label={`Síguenos en ${link.label}`}
              >
                <span className="footer__social-icon">{link.icon}</span>
                <span className="footer__social-label">{link.label}</span>
              </a>
            ))}
          </div>
          <nav className="footer__legal-links" aria-label="Legal">
            <a href="#" className="footer__legal-link">Privacidad</a>
            <a href="#" className="footer__legal-link">Términos</a>
          </nav>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer__bottom">
        <p className="footer__credit">
          © {year} La Colibrí Café · Lince, Lima, Peru
        </p>
        <p className="footer__built">
          Sitio crafted with ☕ by <a target='_blank' href="https://www.kachakaran.me">Kacha Karan</a>
        </p>
      </div>
    </footer>
  );
}
