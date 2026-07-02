import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

// Components
import Preloader from './components/Preloader/Preloader';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Story from './components/Story/Story';
import Menu from './components/Menu/Menu';
import Experience from './components/Experience/Experience';
import Gallery from './components/Gallery/Gallery';
import Reviews from './components/Reviews/Reviews';
import FindUs from './components/FindUs/FindUs';
import CTA from './components/CTA/CTA';
import Footer from './components/Footer/Footer';
import CustomCursor from './components/CustomCursor/CustomCursor';

// SEO — JSON-LD Schema
function SchemaOrg() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CafeOrCoffeeShop',
    name: 'La Colibrí Café',
    description: 'Specialty coffee shop in Lince, Lima. House-roasted coffee, hand-made empanadas, artisanal sweets. LGBTQ+ friendly.',
    url: 'https://lacolibricafe.pe',
    telephone: '+51908844385',
    email: 'hola@lacolibricafe.pe',
    priceRange: 'S/20–40',
    currenciesAccepted: 'PEN',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Av. Julio César Tello 799',
      addressLocality: 'Lince',
      addressRegion: 'Lima',
      postalCode: '15073',
      addressCountry: 'PE',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: -12.085,
      longitude: -77.036,
    },
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday'], opens: '07:30', closes: '21:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Saturday','Sunday'], opens: '08:00', closes: '21:00' },
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      reviewCount: '182',
      bestRating: '5',
    },
    servesCuisine: ['Specialty Coffee', 'Peruvian', 'Pastries'],
    hasMap: 'https://maps.google.com/?q=Av.+Julio+C%C3%A9sar+Tello+799,+Lince+15073,+Lima,+Peru',
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);

  // Lenis smooth scroll
  useEffect(() => {
    // Lazy-load Lenis only after preloader
    if (!preloaderDone) return;

    let lenis;
    import('lenis').then(({ default: Lenis }) => {
      lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smooth: true,
      });

      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    });

    return () => {
      if (lenis) lenis.destroy();
    };
  }, [preloaderDone]);

  return (
    <>
      <SchemaOrg />
      <a href="#hero" className="skip-link">Saltar al contenido principal</a>

      {/* Custom cursor (desktop only) */}
      <CustomCursor />

      {/* Preloader */}
      <AnimatePresence>
        {!preloaderDone && (
          <Preloader onComplete={() => setPreloaderDone(true)} />
        )}
      </AnimatePresence>

      {/* Main site — renders under preloader, fades in */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={preloaderDone ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Navigation */}
        <Navbar />

        {/* Main content */}
        <main id="main-content">
          {/* 01: Hero */}
          <Hero />

          {/* 03: Our Story */}
          <Story />

          {/* 04: Menu */}
          <Menu />

          {/* 05: Experience */}
          <Experience />

          {/* 06: Gallery */}
          <Gallery />

          {/* 07: Reviews */}
          <Reviews />

          {/* 08: Find Us */}
          <FindUs />

          {/* 09: CTA */}
          <CTA />
        </main>

        {/* 10: Footer */}
        <Footer />
      </motion.div>
    </>
  );
}
