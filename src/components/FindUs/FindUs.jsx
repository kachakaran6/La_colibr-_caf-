import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { HOURS, CAFE_INFO, POPULAR_TIMES } from '../../data/hours';
import { useOpenStatus } from '../../hooks/useOpenStatus';
import './FindUs.css';

const DAY_LABELS = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

function HoursTable() {
  const today = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Lima' })).getDay();
  return (
    <table className="hours-table" aria-label="Horarios de atención">
      <tbody>
        {Object.entries(HOURS).map(([dayNum, info]) => {
          const isToday = parseInt(dayNum) === today;
          return (
            <tr key={dayNum} className={`hours-table__row ${isToday ? 'hours-table__row--today' : ''}`}>
              <td className="hours-table__day">
                {info.label}
                {isToday && <span className="hours-table__today-badge">Hoy</span>}
                {info.quieter && <span className="hours-table__quiet-badge">Más tranquilo</span>}
              </td>
              <td className="hours-table__time">{info.open} — {info.close}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

function PopularTimesChart() {
  const today = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Lima' })).getDay();
  const times = POPULAR_TIMES[today];
  const hourLabels = ['7am', '8', '9', '10', '11', '12pm', '1', '2', '3', '4', '5', '6', '7', '9pm'];
  const currentHour = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Lima' })).getHours();
  const currentBarIndex = Math.max(0, currentHour - 7);

  return (
    <div className="popular-times" aria-label="Horas más concurridas hoy">
      <h4 className="popular-times__title">Horas populares hoy</h4>
      <div className="popular-times__chart" role="img" aria-label="Gráfico de concurrencia por hora">
        {times.map((level, i) => (
          <div key={i} className="popular-times__bar-wrap" title={`${hourLabels[i]}: ${level}% concurrencia`}>
            <motion.div
              className={`popular-times__bar ${i === currentBarIndex ? 'popular-times__bar--now' : ''}`}
              initial={{ height: 0 }}
              whileInView={{ height: `${level}%` }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        ))}
      </div>
      <div className="popular-times__labels">
        {hourLabels.filter((_, i) => i % 3 === 0).map((l, i) => (
          <span key={i} className="popular-times__label">{l}</span>
        ))}
      </div>
    </div>
  );
}

function StyleizedMapSVG() {
  return (
    <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="map-svg" role="img" aria-label="Mapa estilizado de la ubicación de La Colibrí Café en Lince">
      {/* Background */}
      <rect width="400" height="300" fill="#0d1b2a" />
      {/* Street grid */}
      <line x1="0" y1="150" x2="400" y2="150" stroke="#1a2d3d" strokeWidth="20" />
      <line x1="200" y1="0" x2="200" y2="300" stroke="#1a2d3d" strokeWidth="14" />
      <line x1="0" y1="80" x2="400" y2="80" stroke="#152230" strokeWidth="10" />
      <line x1="0" y1="220" x2="400" y2="220" stroke="#152230" strokeWidth="10" />
      <line x1="100" y1="0" x2="100" y2="300" stroke="#152230" strokeWidth="10" />
      <line x1="300" y1="0" x2="300" y2="300" stroke="#152230" strokeWidth="10" />
      {/* Street labels */}
      <text x="40" y="143" fill="rgba(245,230,200,0.3)" fontSize="7" fontFamily="Inter, sans-serif">Av. Julio César Tello</text>
      <text x="202" y="50" fill="rgba(245,230,200,0.2)" fontSize="6" fontFamily="Inter, sans-serif" transform="rotate(90,202,50)">Av. Arenales</text>
      {/* Blocks */}
      <rect x="110" y="90" width="80" height="50" fill="#0f2a3d" rx="3" opacity="0.6" />
      <rect x="210" y="90" width="80" height="50" fill="#0f2a3d" rx="3" opacity="0.6" />
      <rect x="110" y="160" width="80" height="50" fill="#0f2a3d" rx="3" opacity="0.6" />
      <rect x="210" y="160" width="80" height="50" fill="#0f2a3d" rx="3" opacity="0.6" />
      {/* Café marker */}
      <circle cx="200" cy="150" r="20" fill="rgba(200,151,58,0.2)" />
      <circle cx="200" cy="150" r="10" fill="rgba(200,151,58,0.5)" />
      <circle cx="200" cy="150" r="5" fill="#c8973a" />
      {/* Pulsing rings */}
      <circle cx="200" cy="150" r="14" fill="none" stroke="rgba(200,151,58,0.4)" strokeWidth="1">
        <animate attributeName="r" from="14" to="28" dur="2s" repeatCount="indefinite" />
        <animate attributeName="opacity" from="0.6" to="0" dur="2s" repeatCount="indefinite" />
      </circle>
      {/* Label */}
      <rect x="150" y="108" width="100" height="22" rx="5" fill="rgba(200,151,58,0.9)" />
      <text x="200" y="123" fill="#0d0500" fontSize="7.5" fontFamily="Inter, sans-serif" textAnchor="middle" fontWeight="600">La Colibrí Café</text>
    </svg>
  );
}

export default function FindUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });
  const status = useOpenStatus();

  return (
    <section id="find-us" className="find-us" aria-label="Encuéntranos" ref={ref}>
      <div className="container">
        <motion.div
          className="find-us__header"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-label">08 — Encuéntranos</span>
          <h2 className="find-us__title">
            Tu viaje<br />
            <em className="find-us__title-em">hacia acá</em>
          </h2>
        </motion.div>

        <div className="find-us__grid">
          {/* Map */}
          <motion.div
            className="find-us__map-col"
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="find-us__map-wrap">
              <StyleizedMapSVG />
              <a
                href={CAFE_INFO.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="find-us__directions-btn"
                id="directions-btn"
              >
                📍 Cómo Llegar
              </a>
            </div>
            <PopularTimesChart />
          </motion.div>

          {/* Info */}
          <motion.div
            className="find-us__info-col"
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Live status */}
            {status && (
              <div className={`find-us__status ${status.isOpen ? 'find-us__status--open' : 'find-us__status--closed'}`}>
                <span className="find-us__status-dot" />
                <span>
                  {status.isOpen
                    ? `Abierto ahora · Cierra a las ${status.closeTime}`
                    : `Cerrado · Abre el ${status.nextOpenDay} a las ${status.nextOpenTime}`}
                  {status.isOpen && status.isQuieter && ' · Hoy es más tranquilo 🤫'}
                </span>
              </div>
            )}

            {/* Address */}
            <div className="find-us__detail">
              <span className="find-us__detail-icon">📍</span>
              <div>
                <div className="find-us__detail-label">Dirección</div>
                <address className="find-us__detail-value">
                  {CAFE_INFO.address}
                </address>
              </div>
            </div>

            {/* Phone */}
            <div className="find-us__detail">
              <span className="find-us__detail-icon">📞</span>
              <div>
                <div className="find-us__detail-label">Teléfono</div>
                <a href={`tel:${CAFE_INFO.phone}`} className="find-us__detail-value find-us__phone">
                  {CAFE_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            {/* Hours table */}
            <div className="find-us__hours">
              <h3 className="find-us__hours-title">Horarios</h3>
              <HoursTable />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
