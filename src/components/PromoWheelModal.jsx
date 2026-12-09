// Composant PromoWheelModal : roue de la fortune interactive pour gagner un code promo
import React, { useState } from 'react';
import { Card, Button, Badge } from 'react-bootstrap';
import { Sparkles, Check, Gift } from 'lucide-react';

const COUPONS = [
  { code: 'ISG20', reduction: 20, description: '-20% Réduction Spéciale Étudiant ISG-Sousse' },
  { code: 'TOUREVAPE10', reduction: 10, description: '-10% sur tout le catalogue ToureVape' },
  { code: 'LIVRAISON_FREE', reduction: 8, description: 'Frais de livraison offerts (Valeur 8 DT)' },
];

// Déclaration du composant fonctionnel avec ses props
export function PromoWheelModal({ show, onClose, onApplyCoupon }) {
  // État local React (useState)
  const [spinning, setSpinning] = useState(false);
  // État local React (useState)
  const [wonCoupon, setWonCoupon] = useState(null);
  // État local React (useState)
  const [copied, setCopied] = useState(false);

  if (!show) return null;

  // Gestionnaire d'événement (handleSpin)
  const handleSpin = () => {
    if (spinning) return;
    setSpinning(true);
    setWonCoupon(null);
    setCopied(false);

    setTimeout(() => {
      const selected = COUPONS[Math.floor(Math.random() * COUPONS.length)];
      setWonCoupon(selected);
      setSpinning(false);
    }, 1800);
  };

  // Gestionnaire d'événement (handleCopyAndApply)
  const handleCopyAndApply = () => {
    if (!wonCoupon) return;
    if (onApplyCoupon) onApplyCoupon(wonCoupon);
    setCopied(true);
    setTimeout(() => {
      onClose();
    }, 1200);
  };

  // Rendu JSX du composant
  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
      style={{ backgroundColor: 'rgba(15, 23, 42, 0.75)', zIndex: 1090, backdropFilter: 'blur(4px)' }}
    >
      <Card className="border-0 rounded-4 shadow-2xl p-4 text-center bg-white" style={{ maxWidth: '420px', width: '92%' }}>
        <div
          className="rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center text-white"
          style={{
            width: '64px',
            height: '64px',
            backgroundColor: 'var(--tv-accent)',
            animation: spinning ? 'tv-spin 0.6s linear infinite' : 'none',
          }}
        >
          <Gift size={32} />
        </div>

        <h3 className="h5 fw-bold text-slate-900 mb-1">Roue des Remises ToureVape</h3>
        <p className="small text-slate-500 mb-4">
          Tentez votre chance pour remporter un code promo exclusif applicable à votre panier !
        </p>

        {wonCoupon ? (
          <div className="bg-orange-50 border border-orange-200 rounded-3 p-3 mb-4">
            <Badge bg="success" className="mb-2">Gagné !</Badge>
            <div className="fs-4 fw-bold tv-mono tv-accent-text mb-1">{wonCoupon.code}</div>
            <div className="small fw-semibold text-slate-800">{wonCoupon.description}</div>
          </div>
        ) : (
          <div className="bg-slate-100 rounded-3 p-4 mb-4">
            <span className="small text-slate-600 fw-medium">
              {spinning ? 'Tirage au sort en cours...' : 'Prêt à tenter votre chance ?'}
            </span>
          </div>
        )}

        <div className="d-flex flex-column gap-2">
          {!wonCoupon ? (
            <Button
              className="btn-tv-primary py-2.5 d-inline-flex align-items-center justify-content-center gap-2"
              disabled={spinning}
              onClick={handleSpin}
            >
              <Sparkles size={16} />
              <span>{spinning ? 'Tirage en cours...' : 'Tourner la roue'}</span>
            </Button>
          ) : (
            <Button
              className="btn-tv-primary py-2.5 d-inline-flex align-items-center justify-content-center gap-2"
              onClick={handleCopyAndApply}
            >
              {copied ? <Check size={16} /> : <Gift size={16} />}
              <span>{copied ? 'Code appliqué au panier !' : 'Appliquer ce code au panier'}</span>
            </Button>
          )}

          <Button variant="light" className="btn-tv-outline py-2" onClick={onClose} disabled={spinning}>
            Fermer
          </Button>
        </div>
      </Card>
    </div>
  );
}
