// Composant ScrollToTop : remonte automatiquement en haut de la page lors du changement de route
import React, { useState, useEffect } from 'react';
import { Button } from 'react-bootstrap';
import { ArrowUp } from 'lucide-react';

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!visible) return null;

  return (
    <Button
      onClick={scrollToTop}
      className="btn-tv-primary position-fixed d-inline-flex align-items-center justify-content-center rounded-circle shadow-lg"
      style={{
        bottom: '24px',
        right: '24px',
        width: '44px',
        height: '44px',
        zIndex: 1050,
        opacity: 0.9,
        transition: 'opacity 200ms ease, transform 200ms ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.opacity = '1';
        e.currentTarget.style.transform = 'scale(1.1)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.opacity = '0.9';
        e.currentTarget.style.transform = 'scale(1)';
      }}
      aria-label="Remonter en haut de la page"
      title="Retour en haut"
    >
      <ArrowUp size={20} />
    </Button>
  );
}
