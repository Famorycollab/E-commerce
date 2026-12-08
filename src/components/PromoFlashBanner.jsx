// Composant PromoFlashBanner : bannière promotionnelle avec compte à rebours
import React, { useState, useEffect } from 'react';
import { Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { Zap, ArrowRight } from 'lucide-react';
import { ProductCard } from './ProductCard.jsx';

export function PromoFlashBanner({
  flashProducts,
  wishlistIds,
  compareIds = [],
  ratings = {},
  isAdmin,
  onAddToCart,
  onToggleWishlist,
  onToggleCompare,
  onRateProduct,
  onViewDetail,
  onDeleteProduct,
}) {
  const [secondsLeft, setSecondsLeft] = useState(5 * 3600 + 42 * 60 + 18);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 6 * 3600));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const hours = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const seconds = String(secondsLeft % 60).padStart(2, '0');

  if (flashProducts.length === 0) return null;

  return (
    <section className="tv-flash-section p-3 p-md-4 my-4">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 pb-3 mb-3 border-bottom border-slate-200">
        <div className="d-flex flex-wrap align-items-center gap-3">
          <div className="d-flex align-items-center gap-2">
            <Zap size={20} className="tv-accent-text" aria-hidden="true" />
            <h2 className="h4 fw-bold m-0 text-slate-900">Offres Flash ToureVape</h2>
          </div>

          <div className="d-flex align-items-center gap-1" aria-label="Compte à rebours offre flash">
            <span className="small text-slate-600 me-1">Expire dans :</span>
            <span className="tv-countdown-box">{hours}</span>
            <span className="fw-bold text-slate-700">:</span>
            <span className="tv-countdown-box">{minutes}</span>
            <span className="fw-bold text-slate-700">:</span>
            <span className="tv-countdown-box">{seconds}</span>
          </div>
        </div>

        <Link
          to="/catalogue?promo=1"
          className="btn btn-light btn-sm btn-tv-outline d-inline-flex align-items-center gap-1"
        >
          <span>Tout voir</span>
          <ArrowRight size={15} />
        </Link>
      </div>

      <Row xs={1} sm={2} lg={4} className="g-3">
        {flashProducts.slice(0, 4).map((product) => (
          <Col key={product.id}>
            <ProductCard
              product={product}
              isWishlisted={wishlistIds.includes(product.id)}
              isCompared={compareIds.includes(product.id)}
              rating={ratings[product.id] || 0}
              isAdmin={isAdmin}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
              onToggleCompare={onToggleCompare}
              onRateProduct={onRateProduct}
              onViewDetail={onViewDetail}
              onDeleteProduct={onDeleteProduct}
            />
          </Col>
        ))}
      </Row>
    </section>
  );
}
