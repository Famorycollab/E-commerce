// Fichier HomePage.jsx : module de l'application E-Commerce React (3LIG ISG-Sousse)
import React, { useState, useMemo } from 'react';
import { Modal, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import {
  Truck,
  Banknote,
  RotateCcw,
  Headphones,
  Sliders,
  CheckCircle2,
  ShieldCheck,
  Building2,
  ShoppingBag,
  PackageCheck,
  ChevronRight,
} from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../data/initialProducts.js';
import { MyTekHeroSlider } from '../components/MyTekHeroSlider.jsx';
import { MyTekFlashDeals } from '../components/MyTekFlashDeals.jsx';
import { MyTekCategories } from '../components/MyTekCategories.jsx';
import { ProductCard } from '../components/ProductCard.jsx';

/**
 * ============================================================================
 * PAGE : HomePage (Structure Native 100% Fidèle à http://127.0.0.1:5000)
 * ============================================================================
 * Utilise directement la grille CSS `.main-shop-layout` (260px 1fr) et
 * `.mytek-products-grid` (auto-fill 230px) de MyTek Tunisie sans conflits de grille.
 */
export function HomePage({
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
  onDeleteProduct,
  onOpenStudentGuide,
}) {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState('');
  const [quickFilter, setQuickFilter] = useState('');
  const [productToDelete, setProductToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Filtrage et Tri optimisés (useMemo)
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Catégorie
    if (selectedCategory) {
      result = result.filter((p) => p.categorie === selectedCategory);
    }

    // Disponibilité Stock
    if (onlyInStock) {
      result = result.filter((p) => p.stock > 0);
    }

    // Prix Min
    if (minPrice !== '') {
      result = result.filter((p) => p.prixTnd >= Number(minPrice));
    }

    // Prix Max
    if (maxPrice !== '') {
      result = result.filter((p) => p.prixTnd <= Number(maxPrice));
    }

    // Filtres Rapides en 1 Clic
    if (quickFilter === 'new') {
      result = result.filter((p) => p.estNouveau);
    } else if (quickFilter === 'rating') {
      result = result.filter((p) => (ratings[p.id] || p.note || 4) >= 4.5);
    } else if (quickFilter === 'stock') {
      result = result.filter((p) => p.stock > 0);
    } else if (quickFilter === 'price_asc') {
      result.sort((a, b) => a.prixTnd - b.prixTnd);
    }

    // Tri sélectionné
    if (sortBy === 'price_asc') {
      result.sort((a, b) => a.prixTnd - b.prixTnd);
    } else if (sortBy === 'price_desc') {
      result.sort((a, b) => b.prixTnd - a.prixTnd);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => (ratings[b.id] || b.note || 0) - (ratings[a.id] || a.note || 0));
    } else if (sortBy === 'new') {
      result.sort((a, b) => (b.estNouveau ? 1 : 0) - (a.estNouveau ? 1 : 0));
    }

    return result;
  }, [products, selectedCategory, onlyInStock, minPrice, maxPrice, sortBy, quickFilter, ratings]);

  const confirmDelete = async () => {
    if (!productToDelete) return;
    setDeleting(true);
    try {
      await onDeleteProduct(productToDelete.id);
    } finally {
      setDeleting(false);
      setProductToDelete(null);
    }
  };

  return (
    <div className="wrapper">
      {/* ── 1. SECTION HERO MYTEK (Slider 70% + 2 Bannières 30%) ── */}
      <MyTekHeroSlider onSelectCategory={(cat) => setSelectedCategory(cat)} />

      {/* ── 2. SECTION VENTES FLASH AVEC COMPTE À REBOURS ── */}
      <MyTekFlashDeals
        products={products}
        wishlistIds={wishlistIds}
        compareIds={compareIds}
        ratings={ratings}
        isAdmin={isAdmin}
        onAddToCart={onAddToCart}
        onToggleWishlist={onToggleWishlist}
        onToggleCompare={onToggleCompare}
        onRateProduct={onRateProduct}
        onViewDetail={onViewDetail}
      />

      {/* ── 3. NOS RAYONS PRINCIPAUX (PILULES RONDES) ── */}
      <MyTekCategories products={products} />

      {/* ── 4. DISPOSITION PRINCIPALE EN 2 COLONNES (Style MyTek Officiel) ── */}
      <div className="main-shop-layout">
        {/* ── Sidebar Filtres MyTek (260px fixe) ── */}
        <aside className="mytek-sidebar">
          {/* Bloc Rayons */}
          <div className="sidebar-block">
            <div className="sidebar-block-title">
              <span style={{ fontSize: '15px' }}>📁</span>
              <span>RAYONS</span>
            </div>
            <ul className="sidebar-cat-list">
              <li>
                <button
                  type="button"
                  onClick={() => setSelectedCategory('')}
                  className={`sidebar-cat-link w-100 text-start border-0 bg-transparent cursor-pointer ${
                    !selectedCategory ? 'active' : ''
                  }`}
                >
                  <span className="d-flex align-items-center gap-1.5">
                    <ChevronRight size={13} /> Tous les produits
                  </span>
                  <span className="count-pill">{products.length}</span>
                </button>
              </li>
              {PRODUCT_CATEGORIES.map((cat) => {
                const count = products.filter((p) => p.categorie === cat).length;
                const isSelected = selectedCategory === cat;
                return (
                  <li key={cat}>
                    <button
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`sidebar-cat-link w-100 text-start border-0 bg-transparent cursor-pointer ${
                        isSelected ? 'active' : ''
                      }`}
                    >
                      <span className="d-flex align-items-center gap-1.5">
                        <ChevronRight size={13} /> {cat}
                      </span>
                      <span className="count-pill">{count}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Bloc Filtres Dynamiques (Disponibilité & Prix Min/Max) */}
          <div className="sidebar-block">
            <div className="sidebar-block-title">
              <Sliders size={15} />
              <span>AFFINER VOTRE CHOIX</span>
            </div>

            <div className="sidebar-filters-form">
              {/* Disponibilité Stock */}
              <div className="filter-group">
                <label className="filter-group-label">Disponibilité</label>
                <label className="custom-checkbox-wrap">
                  <input
                    type="checkbox"
                    checked={onlyInStock}
                    onChange={(e) => setOnlyInStock(e.target.checked)}
                    className="form-check-input mt-0"
                  />
                  <span>En stock uniquement</span>
                </label>
              </div>

              {/* Filtre Prix (DT) */}
              <div className="filter-group">
                <label className="filter-group-label">Prix (en Dinars DT)</label>
                <div className="price-inputs-row">
                  <div className="price-input-col">
                    <span className="price-input-prefix small text-muted">Min</span>
                    <input
                      type="number"
                      placeholder="0"
                      min="0"
                      value={minPrice}
                      onChange={(e) => setMinPrice(e.target.value)}
                      className="form-control form-control-sm"
                    />
                  </div>
                  <span className="price-sep text-muted">-</span>
                  <div className="price-input-col">
                    <span className="price-input-prefix small text-muted">Max</span>
                    <input
                      type="number"
                      placeholder="7000"
                      min="0"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      className="form-control form-control-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Bouton Réinitialiser si filtre actif */}
              {(selectedCategory || onlyInStock || minPrice || maxPrice || quickFilter) && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('');
                    setOnlyInStock(false);
                    setMinPrice('');
                    setMaxPrice('');
                    setQuickFilter('');
                  }}
                  className="btn btn-outline-secondary btn-sm w-100 small mt-2"
                  style={{ fontSize: '11px', borderRadius: '4px' }}
                >
                  ↺ Réinitialiser les filtres
                </button>
              )}
            </div>
          </div>

          {/* Bannière Publicitaire Sidebar MyTek */}
          <div className="sidebar-promo-banner text-center p-3 text-white rounded-2 shadow-xs" style={{ background: 'linear-gradient(135deg, #1d252c 0%, #334155 100%)' }}>
            <ShieldCheck size={36} className="text-warning mb-2" />
            <h4 className="fw-bold fs-6 text-white m-0">100% GARANTIE OFFICIELLE</h4>
            <p className="small text-slate-300 m-0 mt-1" style={{ fontSize: '11.5px', lineHeight: 1.4 }}>
              Tous nos équipements sont neufs, scellés et garantis constructeur de 1 à 2 ans.
            </p>
            <div className="badge bg-warning text-dark mt-2.5 py-1 px-2 fw-bold" style={{ fontSize: '11px' }}>
              Assistance : 54 360 846
            </div>
          </div>

          {/* Showrooms Rapides de Retrait */}
          <div className="sidebar-block showrooms-mini-block p-3">
            <div className="fw-bold small text-slate-900 mb-1 d-flex align-items-center gap-1.5 border-bottom pb-2">
              <Building2 size={16} className="text-danger" />
              <span>RETRAIT EN MAGASIN</span>
            </div>
            <p className="text-muted small mb-2" style={{ fontSize: '11px' }}>
              Commandez en ligne et retirez votre colis dans nos boutiques :
            </p>
            <ul className="list-unstyled m-0 small" style={{ fontSize: '11.5px', lineHeight: 1.8 }}>
              <li>🏢 <strong>Tunis Charguia 2</strong> (Siège)</li>
              <li>🏢 <strong>Ariana Ennasr 2</strong></li>
              <li>🏢 <strong>Sousse Khezama</strong></li>
              <li>🏢 <strong>Sfax Route Téniour</strong></li>
            </ul>
          </div>

          {/* ── NOUVEAU BLOC 1 : TOP VENTES & COUPS DE CŒUR (Comble l'espace vide) ── */}
          <div className="sidebar-block">
            <div className="sidebar-block-title d-flex align-items-center justify-content-between">
              <span className="d-flex align-items-center gap-1.5">
                <span>🔥</span>
                <span>TOP VENTES DU MOIS</span>
              </span>
              <span className="badge bg-danger" style={{ fontSize: '9px' }}>HOT</span>
            </div>
            <div className="p-2 d-flex flex-column gap-2">
              {products
                .filter((p) => p.note >= 4.7)
                .slice(0, 4)
                .map((p) => (
                  <div
                    key={`top-${p.id}`}
                    className="d-flex align-items-center gap-2 p-2 rounded-2 border bg-light position-relative"
                    style={{ transition: 'all 0.2s ease', cursor: 'pointer' }}
                    onClick={() => onViewDetail(p)}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = 'var(--mytek-red, #e01e22)';
                      e.currentTarget.style.background = '#ffffff';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = '#e2e8f0';
                      e.currentTarget.style.background = '#f8fafc';
                    }}
                  >
                    <div
                      className="bg-white rounded p-1 border shrink-0 d-flex align-items-center justify-content-center"
                      style={{ width: '52px', height: '52px' }}
                    >
                      <img
                        src={p.image}
                        alt={p.nom}
                        style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                      />
                    </div>
                    <div className="flex-grow-1 min-w-0" style={{ lineHeight: 1.25 }}>
                      <div className="fw-bold small text-truncate text-slate-900" title={p.nom} style={{ fontSize: '11.5px' }}>
                        {p.nom}
                      </div>
                      <div className="d-flex align-items-center gap-1 my-0.5" style={{ fontSize: '10px', color: '#f59e0b' }}>
                        <span>★ {p.note || 4.8}</span>
                        <span className="text-muted">({p.nbAvis || 42})</span>
                      </div>
                      <div className="d-flex align-items-baseline gap-1.5">
                        <span className="fw-bold text-danger" style={{ fontSize: '12px' }}>
                          {p.prixTnd.toFixed(2)} DT
                        </span>
                        {p.ancienPrixTnd && (
                          <span className="text-muted text-decoration-line-through" style={{ fontSize: '10px' }}>
                            {p.ancienPrixTnd.toFixed(0)} DT
                          </span>
                        )}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart(p);
                      }}
                      className="btn btn-sm btn-danger p-1 d-flex align-items-center justify-content-center rounded shrink-0 shadow-xs"
                      style={{ width: '28px', height: '28px', background: 'var(--mytek-red, #e01e22)' }}
                      title="Ajouter au panier"
                    >
                      <ShoppingBag size={13} />
                    </button>
                  </div>
                ))}
            </div>
          </div>

          {/* ── NOUVEAU BLOC 2 : ACCESSOIRES & PACKS CONSEILLÉS ── */}
          <div className="sidebar-block">
            <div className="sidebar-block-title d-flex align-items-center justify-content-between">
              <span className="d-flex align-items-center gap-1.5">
                <span>⚡</span>
                <span>PACKS & ACCESSOIRES</span>
              </span>
              <span className="badge bg-warning text-dark" style={{ fontSize: '9px' }}>PROMO</span>
            </div>
            <div className="p-2 d-flex flex-column gap-2">
              {products
                .filter((p) => p.categorie === 'Accessoires' || p.estFlash)
                .slice(0, 4)
                .map((p) => (
                  <div
                    key={`acc-${p.id}`}
                    className="d-flex align-items-center gap-2 p-2 rounded-2 border bg-light position-relative"
                    style={{ transition: 'all 0.2s ease', cursor: 'pointer' }}
                    onClick={() => onViewDetail(p)}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = 'var(--mytek-red, #e01e22)';
                      e.currentTarget.style.background = '#ffffff';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = '#e2e8f0';
                      e.currentTarget.style.background = '#f8fafc';
                    }}
                  >
                    <div
                      className="bg-white rounded p-1 border shrink-0 d-flex align-items-center justify-content-center"
                      style={{ width: '52px', height: '52px' }}
                    >
                      <img
                        src={p.image}
                        alt={p.nom}
                        style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                      />
                    </div>
                    <div className="flex-grow-1 min-w-0" style={{ lineHeight: 1.25 }}>
                      <div className="fw-bold small text-truncate text-slate-900" title={p.nom} style={{ fontSize: '11.5px' }}>
                        {p.nom}
                      </div>
                      <div className="text-success fw-bold" style={{ fontSize: '10px' }}>
                        ✓ En Stock
                      </div>
                      <div className="fw-bold text-danger" style={{ fontSize: '12px' }}>
                        {p.prixTnd.toFixed(2)} DT
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart(p);
                      }}
                      className="btn btn-sm btn-outline-danger p-1 d-flex align-items-center justify-content-center rounded shrink-0"
                      style={{ width: '28px', height: '28px' }}
                      title="Ajouter au panier"
                    >
                      <ShoppingBag size={13} />
                    </button>
                  </div>
                ))}
            </div>
          </div>

          {/* ── NOUVEAU BLOC 3 (STICKY) : SÉLECTION VIP TOUJOURS VISIBLE AU DÉFILEMENT ── */}
          <div
            className="sidebar-block shadow-sm"
            style={{
              position: 'sticky',
              top: '90px',
              zIndex: 20,
              border: '2px solid var(--mytek-red, #e01e22)',
            }}
          >
            <div
              className="sidebar-block-title text-white d-flex align-items-center justify-content-between"
              style={{ background: 'var(--mytek-red, #e01e22)' }}
            >
              <span className="d-flex align-items-center gap-1.5">
                <span>⭐</span>
                <span>SÉLECTION VIP 2026</span>
              </span>
              <span className="badge bg-white text-danger fw-bold" style={{ fontSize: '9px' }}>TOP</span>
            </div>
            <div className="p-2 d-flex flex-column gap-2 bg-white">
              {products
                .filter((p) => p.prixTnd > 1500)
                .slice(0, 3)
                .map((p) => (
                  <div
                    key={`vip-${p.id}`}
                    className="p-2 rounded-2 border bg-light cursor-pointer position-relative"
                    onClick={() => onViewDetail(p)}
                    style={{ transition: 'all 0.2s ease' }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = 'var(--mytek-red, #e01e22)';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = '#e2e8f0';
                      e.currentTarget.style.transform = 'none';
                    }}
                  >
                    <div className="d-flex align-items-center gap-2">
                      <img
                        src={p.image}
                        alt={p.nom}
                        style={{ width: '46px', height: '46px', objectFit: 'contain' }}
                        className="bg-white rounded p-1 border shrink-0"
                      />
                      <div className="flex-grow-1 min-w-0" style={{ lineHeight: 1.2 }}>
                        <div className="fw-bold small text-truncate text-slate-900" style={{ fontSize: '11px' }}>
                          {p.nom}
                        </div>
                        <div className="fw-bold text-danger mt-0.5" style={{ fontSize: '12px' }}>
                          {p.prixTnd.toFixed(2)} DT
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              {/* Bouton d'action direct WhatsApp */}
              <a
                href="https://wa.me/21654360846?text=Bonjour%20Biwex%20Store,%20je%20souhaite%20un%20conseil%20personnalisé"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm btn-success w-100 fw-bold d-flex align-items-center justify-content-center gap-1 mt-1 py-1.5"
                style={{ fontSize: '11px', background: '#22c55e', border: 'none' }}
              >
                <span>💬 Conseil Expert WhatsApp</span>
              </a>
            </div>
          </div>
        </aside>

        {/* ── Contenu Principal : Grille Produits MyTek ── */}
        <main className="mytek-catalog-content">
          {/* Barre d'En-tête Catalogue (Titre + Tri + Compteur) */}
          <div className="catalog-header-bar">
            <div>
              <h1 className="catalog-title m-0">
                {selectedCategory ? `${selectedCategory} en Tunisie` : 'Tous nos produits High-Tech'}
              </h1>
              <span className="catalog-count-info small text-muted">
                <strong>{filteredProducts.length}</strong> produit(s) disponible(s)
              </span>

              {/* Filtres Rapides en 1 Clic (Feature Famory) */}
              <div className="quick-filter-chips">
                <button
                  type="button"
                  onClick={() => setQuickFilter(quickFilter === 'new' ? '' : 'new')}
                  className={`btn btn-sm ${quickFilter === 'new' ? 'btn-danger text-white' : 'btn-light border'}`}
                  style={{ fontSize: '11.5px', padding: '4px 10px', borderRadius: '15px' }}
                >
                  ✨ Nouveautés
                </button>
                <button
                  type="button"
                  onClick={() => setQuickFilter(quickFilter === 'rating' ? '' : 'rating')}
                  className={`btn btn-sm ${quickFilter === 'rating' ? 'btn-danger text-white' : 'btn-light border'}`}
                  style={{ fontSize: '11.5px', padding: '4px 10px', borderRadius: '15px' }}
                >
                  ⭐ Les Mieux Notés
                </button>
                <button
                  type="button"
                  onClick={() => setQuickFilter(quickFilter === 'stock' ? '' : 'stock')}
                  className={`btn btn-sm ${quickFilter === 'stock' ? 'btn-success text-white' : 'btn-light border'}`}
                  style={{ fontSize: '11.5px', padding: '4px 10px', borderRadius: '15px' }}
                >
                  🟢 En Stock Immédiat
                </button>
                <button
                  type="button"
                  onClick={() => setQuickFilter(quickFilter === 'price_asc' ? '' : 'price_asc')}
                  className={`btn btn-sm ${quickFilter === 'price_asc' ? 'btn-primary text-white' : 'btn-light border'}`}
                  style={{ fontSize: '11.5px', padding: '4px 10px', borderRadius: '15px' }}
                >
                  🏷️ Petits Prix
                </button>
              </div>
            </div>

            {/* Formulaire de Tri Style MyTek */}
            <div className="d-flex align-items-center gap-2">
              <label htmlFor="sortSelect" className="small text-muted text-nowrap m-0 d-none d-sm-inline">
                Trier par :
              </label>
              <div className="select-sort-wrapper">
                <select
                  id="sortSelect"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="form-select form-select-sm border shadow-none small fw-semibold"
                  style={{ minWidth: '190px' }}
                >
                  <option value="">Sélection Biwex (Pertinence)</option>
                  <option value="new">Nouveautés</option>
                  <option value="price_asc">Prix : du - cher au + cher</option>
                  <option value="price_desc">Prix : du + cher au - cher</option>
                  <option value="rating">Meilleures Évaluations</option>
                </select>
              </div>
            </div>
          </div>

          {/* Grille Principale des Produits Style MyTek */}
          {filteredProducts.length === 0 ? (
            <div className="no-products-box text-center py-5 p-4">
              <ShoppingBag size={48} className="text-muted mb-2" />
              <h3 className="h6 fw-bold text-slate-800">Aucun produit ne correspond à vos critères</h3>
              <p className="small text-muted mb-3">Essayez de réinitialiser vos filtres ou votre prix maximum.</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('');
                  setOnlyInStock(false);
                  setMinPrice('');
                  setMaxPrice('');
                  setQuickFilter('');
                }}
                className="btn btn-sm btn-danger px-4"
              >
                Réinitialiser les filtres
              </button>
            </div>
          ) : (
            <div className="mytek-products-grid">
              {filteredProducts.map((p) => (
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
                  onDeleteProduct={(prod) => setProductToDelete(prod)}
                />
              ))}
            </div>
          )}
        </main>
      </div>

      {/* ── 5. REASSURANCE BAR MYTEK (LES AVANTAGES MYTEK) ── */}
      <section className="reassurance-bar my-5 rounded-2">
        <div className="reassurance-inner">
          <div className="reassurance-item">
            <div className="r-icon">
              <Truck size={22} className="text-danger" />
            </div>
            <div className="r-text">
              <strong>Livraison Express 24/48H</strong>
              <span>Partout en Tunisie dès 300 DT</span>
            </div>
          </div>

          <div className="reassurance-item">
            <div className="r-icon">
              <Banknote size={22} className="text-success" />
            </div>
            <div className="r-text">
              <strong>Paiement à la livraison</strong>
              <span>Espèces ou chèque à réception</span>
            </div>
          </div>

          <div className="reassurance-item">
            <div className="r-icon">
              <ShieldCheck size={22} className="text-primary" />
            </div>
            <div className="r-text">
              <strong>100% Produits Garantis</strong>
              <span>Garanties officielles constructeur</span>
            </div>
          </div>

          <div className="reassurance-item">
            <div className="r-icon">
              <Building2 size={22} className="text-warning" />
            </div>
            <div className="r-text">
              <strong>Retrait en Showrooms</strong>
              <span>Gratuit à Tunis, Sousse, Sfax</span>
            </div>
          </div>

          <div className="reassurance-item">
            <div className="r-icon">
              <Headphones size={22} className="text-danger" />
            </div>
            <div className="r-text">
              <strong>Service Client Dédié</strong>
              <span>36 360 000 / 54 360 846</span>
            </div>
          </div>
        </div>
      </section>

      {/* Modale de confirmation de suppression admin */}
      <Modal show={Boolean(productToDelete)} onHide={() => setProductToDelete(null)} centered>
        <Modal.Header closeButton>
          <Modal.Title className="h5 fw-bold">Confirmer la suppression</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Voulez-vous vraiment supprimer définitivement <strong>{productToDelete?.nom}</strong> du catalogue ?
        </Modal.Body>
        <Modal.Footer>
          <Button variant="light" onClick={() => setProductToDelete(null)}>
            Annuler
          </Button>
          <Button variant="danger" disabled={deleting} onClick={confirmDelete}>
            {deleting ? 'Suppression...' : 'Supprimer'}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}
