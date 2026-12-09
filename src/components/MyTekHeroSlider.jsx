// Fichier MyTekHeroSlider.jsx : module de l'application E-Commerce React (3LIG ISG-Sousse)
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight, Zap, Laptop, Headphones, Gamepad2, Tablet } from 'lucide-react';

/**
 * COMPOSANT : MyTekHeroSlider (Slider 70% + 2 Bannières Promo 30%)
 * Reproduction fidèle à 100% de la section Hero de MyTek Tunisie & Biwex Store.
 * Notions TP démontrées :
 * - useState pour la gestion de l'index du slide actif
 * - useEffect pour la transition automatique (autoplay toutes les 5s)
 * - Gestion du cleanup interval au démontage du composant
 */
export function MyTekHeroSlider({ onSelectCategory }) {
  // État local React (useState)
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      badge: '🔥 EXCLUSIVITÉ & PROMOS 2026',
      title: 'Spécial Smartphones Flagships',
      subtitle: 'iPhone 15 Pro, Samsung Galaxy S24 Ultra & Xiaomi 14 Pro avec garantie officielle 1 an.',
      priceTag: 'À partir de 1 199,000 DT',
      btnText: 'DÉCOUVRIR LES OFFRES',
      category: 'Smartphones',
      image: '/src/assets/images/iphone_15_pro.jpg',
      bgGradient: 'linear-gradient(135deg, #1d252c 0%, #2b3844 60%, #1a2228 100%)',
    },
    {
      id: 2,
      badge: '💻 ESPACE INFORMATIQUE & GAMER',
      title: 'PC Portables & Ultrabooks',
      subtitle: 'MacBook Pro M3, Dell XPS 15, HP Omen & Asus ROG. Puissance professionnelle et gaming sans limite.',
      priceTag: 'Jusqu’à -500 DT de remise',
      btnText: 'VOIR LES PC PORTABLES',
      category: 'Laptops',
      image: '/src/assets/images/macbook_pro_m3.jpg',
      bgGradient: 'linear-gradient(135deg, #0f172a 0%, #1e293b 60%, #090d16 100%)',
    },
    {
      id: 3,
      badge: '🎧 SON & IMAGE ULTRA HD',
      title: 'TV 4K & Casques Sans Fil',
      subtitle: 'Sony WH-1000XM5, AirPods Pro 2, TV Samsung QLED & LG OLED au meilleur prix de Tunisie.',
      priceTag: 'Livraison GRATUITE 24/48H',
      btnText: 'PROFITER DES BONS PLANS',
      category: 'Audio',
      image: '/src/assets/images/sony_wh1000xm5.jpg',
      bgGradient: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 60%, #17153b 100%)',
    },
  ];

  // Transition automatique toutes les 5 secondes
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
  // Rendu JSX du composant
    return () => clearInterval(timer);
  }, [slides.length]);

  // Gestionnaire d'événement (handlePrev)
  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // Gestionnaire d'événement (handleNext)
  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const activeSlide = slides[currentSlide];

  // Rendu JSX du composant
  return (
    <section className="mytek-hero-grid my-4">
      {/* ── Grand Slider Principal 70% ── */}
      <div
        className="mytek-hero-slider position-relative overflow-hidden rounded-3 shadow-md"
        style={{ background: activeSlide.bgGradient, minHeight: '360px', color: '#ffffff' }}
      >
        <div className="p-4 p-md-5 d-flex flex-column justify-content-between h-100" style={{ maxWidth: '64%' }}>
          <div>
            <div className="slide-badge-mytek mb-2 d-inline-block px-3 py-1 rounded-pill small fw-bold"
              style={{ background: 'var(--mytek-red, #e01e22)', color: '#fff', fontSize: '0.78rem' }}>
              {activeSlide.badge}
            </div>
            <h2 className="slide-title fw-bold text-white mb-2" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', lineHeight: 1.2 }}>
              {activeSlide.title}
            </h2>
            <p className="slide-subtitle text-slate-300 mb-3 small d-none d-sm-block" style={{ maxWidth: '48ch', lineHeight: 1.6 }}>
              {activeSlide.subtitle}
            </p>
            <div className="slide-price-tag fw-bold mb-4" style={{ color: '#fbbf24', fontSize: '1.1rem' }}>
              {activeSlide.priceTag}
            </div>
          </div>

          <div>
            <Link
              to={`/catalogue?cat=${encodeURIComponent(activeSlide.category)}`}
              className="btn fw-bold px-4 py-2.5 rounded-2 d-inline-flex align-items-center gap-2 shadow-sm text-white"
              style={{ background: 'var(--mytek-red, #e01e22)', fontSize: '0.88rem', letterSpacing: '0.5px' }}
            >
              <span>{activeSlide.btnText}</span>
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>

        {/* Image Flottante du Produit dans le Slide */}
        <div
          className="position-absolute end-0 top-50 translate-middle-y me-3 me-md-5 d-none d-md-block"
          style={{ maxWidth: '300px', pointerEvents: 'none' }}
        >
          <img
            src={activeSlide.image}
            alt={activeSlide.title}
            style={{
              maxHeight: '290px',
              maxWidth: '100%',
              objectFit: 'contain',
              filter: 'drop-shadow(0 15px 25px rgba(0,0,0,0.5))',
              transition: 'transform 0.4s ease',
            }}
          />
        </div>

        {/* Flèches de Contrôle */}
        <button
          onClick={handlePrev}
          aria-label="Slide Précédent"
          className="position-absolute top-50 start-0 translate-middle-y ms-2 btn btn-dark rounded-circle p-2 d-flex align-items-center justify-content-center shadow"
          style={{ width: '38px', height: '38px', opacity: 0.8, zIndex: 10 }}
        >
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={handleNext}
          aria-label="Slide Suivant"
          className="position-absolute top-50 end-0 translate-middle-y me-2 btn btn-dark rounded-circle p-2 d-flex align-items-center justify-content-center shadow"
          style={{ width: '38px', height: '38px', opacity: 0.8, zIndex: 10 }}
        >
          <ChevronRight size={20} />
        </button>

        {/* Points de pagination (Dots) */}
        <div className="position-absolute bottom-0 start-50 translate-middle-x pb-3 d-flex gap-2" style={{ zIndex: 10 }}>
          {slides.map((s, index) => (
            <button
              key={s.id}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Slide ${index + 1}`}
              style={{
                width: currentSlide === index ? '24px' : '9px',
                height: '9px',
                borderRadius: '99px',
                border: 'none',
                background: currentSlide === index ? 'var(--mytek-red, #e01e22)' : 'rgba(255,255,255,0.4)',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
            />
          ))}
        </div>
      </div>

      {/* ── 2 Bannières Promo Latérales 30% Style MyTek ── */}
      <div className="mytek-side-banners d-flex flex-column gap-3">
        <Link
          to="/catalogue?cat=Gaming"
          className="side-banner side-banner-gaming p-4 rounded-3 text-white text-decoration-none d-flex flex-column justify-content-between position-relative overflow-hidden shadow-sm"
          style={{
            background: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
            minHeight: '172px',
            borderLeft: '4px solid var(--mytek-red, #e01e22)',
          }}
        >
          <div>
            <span className="badge bg-danger mb-2 px-2 py-1" style={{ fontSize: '0.7rem' }}>ZONE GAMER</span>
            <h3 className="fw-bold fs-6 text-white m-0">Pack Gaming Next-Gen</h3>
            <p className="small text-slate-300 m-0 mt-1">PS5, Xbox & Accessoires Pro</p>
          </div>
          <span className="small fw-bold text-warning d-inline-flex align-items-center gap-1 mt-2">
            Voir les promos →
          </span>
          <Gamepad2 size={70} className="position-absolute end-0 bottom-0 text-white opacity-10 me-2 mb-2" />
        </Link>

        <Link
          to="/catalogue?cat=Tablettes"
          className="side-banner side-banner-tech p-4 rounded-3 text-white text-decoration-none d-flex flex-column justify-content-between position-relative overflow-hidden shadow-sm"
          style={{
            background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)',
            minHeight: '172px',
            borderLeft: '4px solid #3b82f6',
          }}
        >
          <div>
            <span className="badge bg-primary mb-2 px-2 py-1" style={{ fontSize: '0.7rem' }}>ARRIVAGE OFFICIEL</span>
            <h3 className="fw-bold fs-6 text-white m-0">iPad & Tablettes Samsung</h3>
            <p className="small text-slate-300 m-0 mt-1">Productivité & divertissement</p>
          </div>
          <span className="small fw-bold text-info d-inline-flex align-items-center gap-1 mt-2">
            Découvrir →
          </span>
          <Tablet size={70} className="position-absolute end-0 bottom-0 text-white opacity-10 me-2 mb-2" />
        </Link>
      </div>
    </section>
  );
}
