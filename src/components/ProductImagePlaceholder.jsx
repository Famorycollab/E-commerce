// Composant ProductImagePlaceholder : affichage de l'image produit avec icône de secours
import React, { useState } from 'react';
import { Package } from 'lucide-react';

// Déclaration du composant fonctionnel avec ses props
export function ProductImagePlaceholder({
  label = 'Produit',
  src,
  objectFit = 'contain',
  className = '',
  iconSize = 28,
  style,
}) {
  // État local React (useState)
  const [imageError, setImageError] = useState(false);

  if (src && !imageError) {
  // Rendu JSX du composant
    return (
      <img
        src={src}
        alt={label}
        className={className}
        style={{ objectFit, ...style }}
        loading="lazy"
        onError={() => setImageError(true)}
      />
    );
  }

  // Rendu JSX du composant
  return (
    <div
      role="img"
      aria-label={`${label} — visuel indisponible`}
      className={`d-flex align-items-center justify-content-center bg-slate-100 text-slate-400 ${className}`}
      style={style}
    >
      <Package size={iconSize} strokeWidth={1.5} aria-hidden="true" />
    </div>
  );
}
