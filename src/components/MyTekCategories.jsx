import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers } from 'lucide-react';

/**
 * ============================================================================
 * COMPOSANT : MyTekCategories (Rayons Principaux avec Vraies Images Produits)
 * ============================================================================
 * Remplace les icônes par les vraies images produits dans les pilules rondes.
 */
export function MyTekCategories({ products = [] }) {
  const categoriesConfig = [
    { name: 'Smartphones', image: '/src/assets/images/s24_ultra_real.jpg', label: 'Smartphones' },
    { name: 'Laptops', image: '/src/assets/images/macbook_real.jpg', label: 'PC Portables' },
    { name: 'Gaming', image: '/src/assets/images/msi_gaming_real.jpg', label: 'Gaming Zone' },
    { name: 'TV', image: '/src/assets/images/lg_oled_tv.jpg', label: 'TV & Écrans' },
    { name: 'Audio', image: '/src/assets/images/bose_real.jpg', label: 'Audio & Son' },
    { name: 'Tablettes', image: '/src/assets/images/ipad_air_real.jpg', label: 'Tablettes' },
    { name: 'Accessoires', image: '/src/assets/images/gopro_real.jpg', label: 'Accessoires' },
  ];

  return (
    <section className="popular-cats-section">
      <div className="section-heading-mytek">
        <h2 className="d-flex align-items-center gap-2 m-0 fs-5 fw-bold text-slate-900">
          <Layers size={22} style={{ color: 'var(--mytek-red, #e01e22)' }} />
          <span>NOS RAYONS PRINCIPAUX</span>
        </h2>
        <Link
          to="/catalogue"
          className="view-all-link text-decoration-none small fw-bold d-inline-flex align-items-center gap-1"
          style={{ color: 'var(--mytek-red, #e01e22)' }}
        >
          <span>Voir tous les rayons</span>
          <ArrowRight size={14} />
        </Link>
      </div>

      <div className="popular-cats-grid">
        {categoriesConfig.map((cat) => {
          const count = products.filter((p) => p.categorie === cat.name).length;

          return (
            <Link
              key={cat.name}
              to={`/catalogue?cat=${encodeURIComponent(cat.name)}`}
              className="cat-card-pill"
            >
              <div
                className="cat-pill-icon"
                style={{
                  background: '#ffffff',
                  border: '1px solid #e2e8f0',
                  padding: '6px',
                  overflow: 'hidden',
                }}
              >
                <img
                  src={cat.image}
                  alt={cat.label}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    borderRadius: '50%',
                  }}
                />
              </div>
              <span className="cat-pill-name">{cat.label}</span>
              <span className="cat-pill-count">
                {count} produit{count > 1 ? 's' : ''}
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
