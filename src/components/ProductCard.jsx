// Fichier ProductCard.jsx : module de l'application E-Commerce React (3LIG ISG-Sousse)
import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Heart, CheckCircle2, XCircle, Eye, Pencil, Trash2 } from 'lucide-react';
import { StarRating } from './StarRating.jsx';

/**
 * COMPOSANT : ProductCard (Design Professionnel Officiel MyTek Tunisie / Biwex)
 * Reproduction exacte du balisage et des classes de http://127.0.0.1:5000 :
 * - .mytek-product-card
 * - .card-badge-top (promo / nouveau / en stock)
 * - .wishlist-btn-mytek (favoris)
 * - .card-img-link & .card-prod-img (zoom avec ombre douce)
 * - .card-body-mytek, .card-cat-brand, .card-prod-title
 * - .card-price-block, .price-current-mytek, .price-old-mytek, .price-save-mytek
 * - .btn-add-cart-mytek (rouge MyTek)
 * - .btn-wa-direct-mytek (vert WhatsApp)
 */
export function ProductCard({
  product,
  isWishlisted = false,
  isCompared = false,
  rating = 0,
  isAdmin = false,
  onAddToCart,
  onToggleWishlist,
  onToggleCompare,
  onRateProduct,
  onViewDetail,
  onDeleteProduct,
}) {
  const isOutOfStock = product.stock <= 0;
  const hasPromo =
    typeof product.ancienPrixTnd === 'number' && product.ancienPrixTnd > product.prixTnd;
  const discountPercent = hasPromo
    ? Math.round(((product.ancienPrixTnd - product.prixTnd) / product.ancienPrixTnd) * 100)
    : 0;
  const economy = hasPromo ? (product.ancienPrixTnd - product.prixTnd).toFixed(2) : null;

  const whatsappUrl = `https://wa.me/21654360846?text=${encodeURIComponent(
    `Bonjour Biwex Store, je souhaite commander immédiatement le produit suivant :\n- *${product.nom}*\n- Prix : ${product.prixTnd.toFixed(2)} DT\n- Réf : ${product.id}`
  )}`;

  // Rendu JSX du composant
  return (
    <div className="mytek-product-card" id={`product-card-${product.id}`}>
      {/* ── Badges Promo & Disponibilité en haut ── */}
      <div className="card-badge-top">
        {hasPromo ? (
          <span className="badge-promo-mytek">-{discountPercent}% PROMO</span>
        ) : product.estNouveau ? (
          <span className="badge-new-mytek">NOUVEAU</span>
        ) : (
          <span></span>
        )}

        {!isOutOfStock ? (
          <span className="badge-stock-mytek">
            <CheckCircle2 size={12} /> EN STOCK
          </span>
        ) : (
          <span className="badge-rupture-mytek">
            <XCircle size={12} /> RUPTURE
          </span>
        )}
      </div>

      {/* ── Bouton Favoris Wishlist ── */}
      <button
        type="button"
        className={`wishlist-btn-mytek ${isWishlisted ? 'active' : ''}`}
        onClick={(e) => {
          e.stopPropagation();
          onToggleWishlist(product.id);
        }}
        title={isWishlisted ? 'Retirer des favoris' : 'Ajouter aux favoris'}
        aria-label="Favoris"
      >
        <Heart size={15} fill={isWishlisted ? '#e01e22' : 'none'} color={isWishlisted ? '#e01e22' : 'currentColor'} />
      </button>

      {/* ── Image avec Zoom au Survol ── */}
      <div
        className="card-img-link cursor-pointer"
        onClick={() => onViewDetail(product)}
        title={product.nom}
      >
        <img
          src={product.image}
          alt={product.nom}
          loading="lazy"
          className="card-prod-img"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = '/src/assets/images/logo.svg';
          }}
        />
      </div>

      {/* ── Corps de Carte ── */}
      <div className="card-body-mytek">
        <div className="card-cat-brand">
          {product.categorie} • Réf: {product.id.slice(0, 10).toUpperCase()}
        </div>

        <h3 className="card-prod-title">
          <a
            href={`#prod-${product.id}`}
            onClick={(e) => {
              e.preventDefault();
              onViewDetail(product);
            }}
            title={product.nom}
          >
            {product.nom}
          </a>
        </h3>

        {/* Étoiles & Nombre d'avis */}
        <div className="card-rating-wrap" onClick={(e) => e.stopPropagation()}>
          <StarRating
            value={rating || product.note || 4.7}
            onChange={(val) => onRateProduct && onRateProduct(product.id, val)}
            size={13}
          />
          <span className="rating-number">
            ({product.nbAvis || 18})
          </span>
        </div>

        {/* Bloc Prix Style MyTek */}
        <div className="card-price-block">
          <div className="price-current-mytek">{product.prixTnd.toFixed(2)} DT</div>
          {hasPromo && (
            <div className="price-old-wrap">
              <span className="price-old-mytek">{product.ancienPrixTnd.toFixed(2)} DT</span>
              <span className="price-save-mytek">Économie: {economy} DT</span>
            </div>
          )}
        </div>
      </div>

      {/* ── Boutons d'Action MyTek ── */}
      <div className="card-actions-mytek">
        {!isOutOfStock ? (
          <>
            <button
              type="button"
              className="btn-add-cart-mytek"
              onClick={() => onAddToCart(product)}
            >
              <ShoppingBag size={15} /> AJOUTER AU PANIER
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-wa-direct-mytek"
              title="Commander par WhatsApp"
            >
              💬 Commander par WhatsApp
            </a>
          </>
        ) : (
          <button type="button" className="btn-rupture-mytek" disabled>
            PRODUIT INDISPONIBLE
          </button>
        )}

        {/* Action Voir Détail rapide */}
        <button
          type="button"
          onClick={() => onViewDetail(product)}
          className="btn btn-sm btn-light border py-1 w-100 text-muted small mt-1"
          style={{ fontSize: '0.72rem' }}
        >
          <Eye size={12} className="me-1" /> Fiche Technique Détaillée
        </button>

        {/* Actions Administrateur (Modifier / Supprimer) */}
        {isAdmin && (
          <div className="d-flex gap-1 mt-2 pt-2 border-top">
            <Link
              to={`/modifier/${product.id}`}
              className="btn btn-sm btn-outline-primary flex-fill d-flex align-items-center justify-content-center gap-1"
              style={{ fontSize: '0.72rem' }}
              title="Modifier ce produit"
            >
              <Pencil size={12} /> Modifier
            </Link>
            <button
              type="button"
              onClick={() => onDeleteProduct?.(product)}
              className="btn btn-sm btn-outline-danger flex-fill d-flex align-items-center justify-content-center gap-1"
              style={{ fontSize: '0.72rem' }}
              title="Supprimer ce produit"
            >
              <Trash2 size={12} /> Supprimer
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
