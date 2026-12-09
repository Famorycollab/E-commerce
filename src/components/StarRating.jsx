// Composant StarRating : affichage des étoiles de notation et du nombre d'avis
import React from 'react';
import { Star } from 'lucide-react';

// Déclaration du composant fonctionnel avec ses props
export function StarRating({ value = 0, onChange, size = 18, readOnly = false }) {
  const stars = [1, 2, 3, 4, 5];

  // Rendu JSX du composant
  return (
    <div className="d-inline-flex align-items-center gap-1" role="group" aria-label="Évaluation">
      {stars.map((star) => (
        <Star
          key={star}
          size={size}
          className={`${star <= value ? 'text-warning' : 'text-slate-300'} ${!readOnly ? 'cursor-pointer' : ''}`}
          fill={star <= value ? 'currentColor' : 'none'}
          onClick={() => {
            if (!readOnly && onChange) {
              onChange(star === value ? 0 : star);
            }
          }}
          style={{ cursor: readOnly ? 'default' : 'pointer', transition: 'color 150ms ease, transform 150ms ease' }}
          onMouseEnter={(e) => !readOnly && (e.currentTarget.style.transform = 'scale(1.2)')}
          onMouseLeave={(e) => !readOnly && (e.currentTarget.style.transform = 'scale(1)')}
          role={readOnly ? 'img' : 'button'}
          tabIndex={readOnly ? -1 : 0}
          onKeyDown={(e) => {
            if (!readOnly && onChange && (e.key === 'Enter' || e.key === ' ')) {
              e.preventDefault();
              onChange(star === value ? 0 : star);
            }
          }}
          aria-label={`${star} étoile${star > 1 ? 's' : ''}`}
        />
      ))}
      {value > 0 && (
        <span className="small text-slate-500 ms-1 tv-tabular">{value}/5</span>
      )}
    </div>
  );
}
