// Fichier MyTekFlashDeals.jsx : module de l'application E-Commerce React (3LIG ISG-Sousse)
import React, { useState, useEffect } from 'react';
import { ProductCard } from './ProductCard.jsx';

/**
 * ============================================================================
 * COMPOSANT : MyTekFlashDeals (Ventes Flash avec Compte à Rebours Dynamique)
 * ============================================================================
 * Reproduction exacte du balisage CSS de http://127.0.0.1:5000 :
 * - .flash-deals-section
 * - .flash-deals-header
 * - .flash-deals-title & .flash-flame
 * - .flash-countdown-wrap, .countdown-label, .flash-timer, .timer-box
 * - .flash-products-grid (grille responsive auto-fill 220px)
 */
export function MyTekFlashDeals({
  products = [],
  wishlistIds = [],
  compareIds = [],
  ratings = {},
  isAdmin = false,
  onAddToCart,
  onToggleWishlist,
  onToggleCompare,
  onRateProduct,
  onViewDetail,
}) {
  // Sélectionner prioritairement les 4 produits flash avec les images mytek demandées
  const flashMytekImages = [
    '/src/assets/images/mytek11.jpg',
    '/src/assets/images/mytek8.jpg',
    '/src/assets/images/mytek3.jpg',
    '/src/assets/images/mytek1.jpg',
  ];

  const priorityFlash = flashMytekImages
    .map((img) => products.find((p) => p.image === img))
    .filter(Boolean);

  const otherFlash = products.filter(
    (p) =>
      (p.estFlash || (p.ancienPrixTnd && p.ancienPrixTnd > p.prixTnd)) &&
      !flashMytekImages.includes(p.image)
  );

  // Exactement les 4 produits flash demandés
  const flashProducts = priorityFlash.length >= 4 ? priorityFlash.slice(0, 4) : [...priorityFlash, ...otherFlash].slice(0, 4);

  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 14,
    minutes: 35,
    seconds: 48,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (flashProducts.length === 0) return null;

  const pad = (n) => String(n).padStart(2, '0');

  return (
    <section className="flash-deals-section" id="ventes-flash">
      <div className="flash-deals-header">
        <div className="flash-deals-title">
          <span className="flash-flame" style={{ fontSize: '24px' }}>⚡</span>
          <h2 style={{ margin: 0 }}>VENTES FLASH & BONS PLANS DU MOMENT</h2>
        </div>

        <div className="flash-countdown-wrap">
          <span className="countdown-label">FIN DE L'OFFRE DANS :</span>
          <div className="flash-timer" id="flashTimer">
            <div className="timer-box">
              <span id="days">{pad(timeLeft.days)}</span>
              <small>Jours</small>
            </div>
            <span className="timer-sep">:</span>
            <div className="timer-box">
              <span id="hours">{pad(timeLeft.hours)}</span>
              <small>Heures</small>
            </div>
            <span className="timer-sep">:</span>
            <div className="timer-box">
              <span id="mins">{pad(timeLeft.minutes)}</span>
              <small>Min</small>
            </div>
            <span className="timer-sep">:</span>
            <div className="timer-box" style={{ background: 'var(--mytek-red, #e01e22)' }}>
              <span id="secs">{pad(timeLeft.seconds)}</span>
              <small>Sec</small>
            </div>
          </div>
        </div>
      </div>

      <div className="flash-products-grid">
        {flashProducts.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            isWishlisted={wishlistIds.includes(p.id)}
            isCompared={compareIds.includes(p.id)}
            rating={ratings[p.id] || p.note || 0}
            isAdmin={isAdmin}
            onAddToCart={onAddToCart}
            onToggleWishlist={onToggleWishlist}
            onToggleCompare={onToggleCompare}
            onRateProduct={onRateProduct}
            onViewDetail={onViewDetail}
          />
        ))}
      </div>
    </section>
  );
}
