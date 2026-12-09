// Composant StoreNavbar : barre de navigation principale, recherche, panier et menu mobile
import React, { useState } from 'react';
import { Container, Button, Badge } from 'react-bootstrap';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  Heart,
  ShieldCheck,
  LogOut,
  UserCheck,
  Moon,
  Sun,
  ClipboardList,
  GitCompareArrows,
  Sparkles,
  HelpCircle,
  GraduationCap,
  Search,
  Phone,
  MapPin,
  Truck,
  MessageCircle,
  Menu,
  ChevronDown,
  Layers,
  Laptop,
  Smartphone,
  Gamepad2,
  Tv,
  Tablet,
  Headphones,
  Keyboard,
  BarChart3,
} from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../data/initialProducts.js';

/**
 * COMPOSANT : StoreNavbar (Architecture Fidèle MyTek Tunisie / Biwex Store)
 * Reproduction officielle :
 * 1. Top-Bar MyTek (Téléphone commercial, Showrooms, Livraison, WhatsApp, ISG Soutenance)
 * 2. Header Principal (Logo, Mega-Search avec sélecteur de rayon & mots-clés, Compte, Panier)
 * 3. Barre de Rayons (Bouton Mega Menu, Liens rapides, Onglet Ventes Flash animé)
 */
export function StoreNavbar({
  cartCount = 0,
  cartTotal = 0,
  wishlistCount = 0,
  compareCount = 0,
  adminUser,
  darkMode = false,
  onToggleDarkMode,
  onOpenCart,
  onOpenWishlist,
  onOpenCompare,
  onOpenAdminLogin,
  onOpenPromoWheel,
  onOpenQuiz,
  onOpenStudentGuide,
  onLogoutAdmin,
}) {
  const location = useLocation();
  const navigate = useNavigate();
  // État local React (useState)
  const [searchTerm, setSearchTerm] = useState('');
  // État local React (useState)
  const [searchCategory, setSearchCategory] = useState('');
  // État local React (useState)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  // État local React (useState)
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);

  // Gestionnaire d'événement (handleSearchSubmit)
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const queryParams = new URLSearchParams();
    if (searchTerm.trim()) queryParams.set('q', searchTerm.trim());
    if (searchCategory) queryParams.set('cat', searchCategory);
    navigate(`/catalogue?${queryParams.toString()}`);
  };

  // Gestionnaire d'événement (handlePopularKeyword)
  const handlePopularKeyword = (kw) => {
    navigate(`/catalogue?q=${encodeURIComponent(kw)}`);
  };

  // Rendu JSX du composant
  return (
    <header className="mytek-header-wrapper w-100 shadow-sm" style={{ zIndex: 1030 }}>
      {/* ── 1. TOP BAR MYTEK OFFICIELLE ── */}
      <div
        className="top-bar-mytek py-1.5 text-white"
        style={{
          background: '#161d24',
          fontSize: '11.5px',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        <Container fluid="xl" className="d-flex flex-wrap align-items-center justify-content-between gap-2">
          {/* Infos gauche */}
          <div className="d-flex flex-wrap align-items-center gap-3 text-slate-300">
            <span className="d-inline-flex align-items-center gap-1.5">
              <Phone size={13} className="text-danger" />
              Service Commercial : <strong className="text-white"></strong> / <strong>54 360 846</strong>
            </span>
            <span className="d-none d-md-inline opacity-30">|</span>
            <span className="d-none d-md-inline-flex align-items-center gap-1.5">
              <MapPin size={13} className="text-danger" />
              Showrooms : <em>Tunis · Ariana · Sousse · Sfax · Nabeul</em>
            </span>
            <span className="d-none d-lg-inline opacity-30">|</span>
            <span className="d-none d-lg-inline-flex align-items-center gap-1.5">
              <Truck size={13} className="text-success" />
              Livraison express 24/48H partout en Tunisie
            </span>
          </div>

          {/* Raccourcis droite */}
          <div className="d-flex align-items-center gap-3 ms-auto">
            <Link to="/commandes" className="text-slate-300 hover:text-white text-decoration-none small d-none d-sm-inline">
              <ClipboardList size={13} className="me-1" />
              Suivi commande
            </Link>

            <a
              href="https://wa.me/21654360846?text=Bonjour%20Biwex%20Store,%20j'ai%20besoin%20d'aide"
              target="_blank"
              rel="noopener noreferrer"
              className="text-success fw-semibold text-decoration-none small d-inline-flex align-items-center gap-1"
            >
              <MessageCircle size={13} />
              Aide WhatsApp
            </a>
          </div>
        </Container>
      </div>

      {/* ── 2. HEADER PRINCIPAL STYLE MYTEK ── */}
      <div className="header-main bg-white py-2.5 border-bottom">
        <Container fluid="xl" className="d-flex align-items-center justify-content-between gap-3">
          {/* Logo officiel Biwex */}
          <Link to="/" className="mytek-logo text-decoration-none d-flex align-items-center shrink-0">
            <img
              src="/src/assets/images/logo.svg"
              alt="Biwex Store Tunisie"
              height="48"
              className="d-inline-block"
              style={{ maxHeight: '48px', objectFit: 'contain' }}
            />
          </Link>

          {/* Mega Search Bar avec Sélecteur de Catégorie MyTek */}
          <div className="search-container flex-grow-1 mx-2 mx-lg-4 d-none d-md-block" style={{ maxWidth: '640px' }}>
            <form onSubmit={handleSearchSubmit} className="mytek-search-form d-flex align-items-center border rounded-2 overflow-hidden shadow-xs">
              <div className="search-category-select bg-light border-end px-2" style={{ width: '150px' }}>
                <select
                  value={searchCategory}
                  onChange={(e) => setSearchCategory(e.target.value)}
                  className="form-select form-select-sm border-0 bg-transparent py-2 shadow-none small fw-semibold text-slate-700"
                  style={{ fontSize: '0.8rem', cursor: 'pointer' }}
                >
                  <option value="">Tous les rayons</option>
                  {PRODUCT_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="search-input-wrapper flex-grow-1 position-relative">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Rechercher un produit, une marque, une référence..."
                  className="form-control border-0 py-2 px-3 shadow-none small"
                  style={{ fontSize: '0.85rem' }}
                />
              </div>

              <button
                type="submit"
                aria-label="Rechercher"
                className="btn d-flex align-items-center justify-content-center px-3 py-2 text-white border-0"
                style={{ background: 'var(--mytek-red, #e01e22)', borderRadius: 0, minWidth: '48px' }}
              >
                <Search size={18} />
              </button>
            </form>

            {/* Mots-clés populaires sous la barre */}
            <div className="search-keywords d-flex align-items-center gap-2 mt-1 small" style={{ fontSize: '0.72rem' }}>
              <span className="text-muted fw-bold">Populaires :</span>
              {['iPhone 15', 'Galaxy S24', 'MacBook', 'PC Gamer', 'PS5', 'TV 4K'].map((kw) => (
                <button
                  key={kw}
                  type="button"
                  onClick={() => handlePopularKeyword(kw)}
                  className="btn btn-link p-0 text-muted text-decoration-none small hover:text-danger"
                  style={{ fontSize: '0.72rem' }}
                >
                  {kw}
                </button>
              ))}
            </div>
          </div>

          {/* Actions Droite (Compte, Favoris, Panier) */}
          <div className="header-actions d-flex align-items-center gap-2 gap-lg-3 shrink-0">
            {/* Bouton Direct Statistiques / Tableau de Bord */}
            <Link
              to="/statistiques"
              className="btn btn-outline-dark btn-sm py-1.5 px-2.5 rounded-2 d-inline-flex align-items-center gap-1.5 fw-semibold shadow-xs text-decoration-none"
              title="Voir le Tableau de Bord & Statistiques"
              style={{ fontSize: '0.8rem' }}
            >
              <BarChart3 size={16} className="text-danger" />
              <span className="d-none d-sm-inline">Statistiques</span>
            </Link>

            {/* Mode Sombre Toggle */}
            <button
              type="button"
              onClick={onToggleDarkMode}
              className="btn btn-light rounded-circle p-2 d-none d-sm-flex align-items-center justify-content-center border shadow-xs"
              style={{ width: '36px', height: '36px' }}
              title={darkMode ? 'Passer en mode clair' : 'Passer en mode sombre'}
            >
              {darkMode ? <Sun size={17} className="text-warning" /> : <Moon size={17} className="text-slate-600" />}
            </button>

            {/* Comparateur */}
            {onOpenCompare && (
              <button
                type="button"
                onClick={onOpenCompare}
                className="btn btn-light rounded-circle p-2 d-none d-sm-flex align-items-center justify-content-center border position-relative shadow-xs"
                style={{ width: '36px', height: '36px' }}
                title="Comparateur de produits"
              >
                <GitCompareArrows size={17} className="text-slate-700" />
                {compareCount > 0 && (
                  <Badge bg="danger" pill className="position-absolute top-0 start-100 translate-middle" style={{ fontSize: '0.62rem' }}>
                    {compareCount}
                  </Badge>
                )}
              </button>
            )}

            {/* Favoris */}
            <button
              type="button"
              onClick={onOpenWishlist}
              className="btn btn-light rounded-circle p-2 d-flex align-items-center justify-content-center border position-relative shadow-xs"
              style={{ width: '36px', height: '36px' }}
              title="Mes Favoris"
            >
              <Heart size={17} className="text-slate-700" />
              {wishlistCount > 0 && (
                <Badge bg="danger" pill className="position-absolute top-0 start-100 translate-middle" style={{ fontSize: '0.62rem' }}>
                  {wishlistCount}
                </Badge>
              )}
            </button>

            {/* Espace Compte / Admin */}
            {adminUser ? (
              <button
                type="button"
                onClick={onLogoutAdmin}
                className="btn btn-light border py-1.5 px-2.5 rounded-2 d-flex align-items-center gap-1.5 shadow-xs"
                title={`Connecté : ${adminUser.email} (Cliquez pour déconnecter)`}
              >
                <UserCheck size={18} className="text-success" />
                <div className="text-start d-none d-xl-block" style={{ lineHeight: 1.15 }}>
                  <div className="small text-muted" style={{ fontSize: '0.68rem' }}>Admin</div>
                  <div className="fw-bold text-slate-900" style={{ fontSize: '0.8rem' }}>Connecté</div>
                </div>
                <LogOut size={14} className="text-danger ms-1" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenAdminLogin}
                className="btn btn-light border py-1.5 px-2.5 rounded-2 d-flex align-items-center gap-1.5 shadow-xs"
                title="Connexion Administrateur"
              >
                <ShieldCheck size={18} className="text-slate-700" />
                <div className="text-start d-none d-xl-block" style={{ lineHeight: 1.15 }}>
                  <div className="small text-muted" style={{ fontSize: '0.68rem' }}>Bonjour,</div>
                  <div className="fw-bold text-slate-900" style={{ fontSize: '0.8rem' }}>Connexion</div>
                </div>
              </button>
            )}

            {/* Panier Officiel Style MyTek avec Montant Total */}
            <button
              type="button"
              onClick={onOpenCart}
              className="btn d-flex align-items-center gap-2 px-3 py-1.5 rounded-2 text-white shadow-xs border-0"
              style={{ background: 'var(--mytek-red, #e01e22)', cursor: 'pointer' }}
              title="Ouvrir le Panier"
            >
              <div className="position-relative d-flex align-items-center">
                <ShoppingBag size={20} />
                <span
                  className="badge bg-white text-danger fw-bold rounded-pill position-absolute"
                  style={{ top: '-8px', right: '-12px', fontSize: '0.65rem', padding: '2px 5px' }}
                >
                  {cartCount}
                </span>
              </div>
              <div className="text-start d-none d-sm-block ms-1" style={{ lineHeight: 1.15 }}>
                <div style={{ fontSize: '0.68rem', opacity: 0.9 }}>Mon Panier</div>
                <div className="fw-bold" style={{ fontSize: '0.85rem' }}>
                  {typeof cartTotal === 'number' ? cartTotal.toFixed(2) : '0.00'} DT
                </div>
              </div>
            </button>

            {/* Bouton Menu Mobile */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="btn btn-light border d-md-none p-2"
              aria-label="Menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </Container>
      </div>

      {/* ── 3. BARRE DE NAVIGATION RAYONS (Style MyTek Dark Charcoal & Red) ── */}
      <nav
        className="nav-mytek py-0 text-white"
        style={{
          background: 'var(--mytek-dark, #1d252c)',
          borderBottom: '2px solid var(--mytek-red, #e01e22)',
        }}
      >
        <Container fluid="xl" className="d-flex align-items-center justify-content-between">
          {/* Bouton "TOUS NOS RAYONS" Mega Menu */}
          <div className="position-relative">
            <button
              type="button"
              onClick={() => setMegaMenuOpen(!megaMenuOpen)}
              className="btn fw-bold d-inline-flex align-items-center gap-2 text-white py-2.5 px-3 rounded-0 border-0"
              style={{ background: 'var(--mytek-red, #e01e22)', fontSize: '0.85rem', letterSpacing: '0.5px' }}
            >
              <Layers size={17} />
              <span>TOUS NOS RAYONS</span>
              <ChevronDown size={15} />
            </button>

            {/* Dropdown Mega Menu */}
            {megaMenuOpen && (
              <div
                className="position-absolute start-0 top-100 bg-white text-dark shadow-lg border rounded-bottom-2 py-2"
                style={{ width: '260px', zIndex: 1050 }}
              >
                <Link
                  to="/catalogue"
                  onClick={() => setMegaMenuOpen(false)}
                  className="d-flex align-items-center gap-2 px-3 py-2 text-decoration-none text-slate-800 hover:bg-light small fw-bold border-bottom"
                >
                  <Layers size={16} className="text-danger" />
                  <span>Tous nos produits High-Tech</span>
                </Link>
                {PRODUCT_CATEGORIES.map((cat) => (
                  <Link
                    key={cat}
                    to={`/catalogue?cat=${encodeURIComponent(cat)}`}
                    onClick={() => setMegaMenuOpen(false)}
                    className="d-flex align-items-center justify-content-between px-3 py-2 text-decoration-none text-slate-700 hover:bg-light small"
                  >
                    <span>{cat}</span>
                    <span className="text-muted" style={{ fontSize: '0.7rem' }}>→</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Liens Rayons Principaux Horizontaux */}
          <ul className="nav d-none d-lg-flex align-items-center gap-1 m-0 list-unstyled small fw-semibold">
            <li>
              <Link to="/catalogue?cat=Laptops" className="nav-link text-white py-2.5 px-2.5 hover:text-danger d-inline-flex align-items-center gap-1">
                <Laptop size={15} /> Informatique
              </Link>
            </li>
            <li>
              <Link to="/catalogue?cat=Smartphones" className="nav-link text-white py-2.5 px-2.5 hover:text-danger d-inline-flex align-items-center gap-1">
                <Smartphone size={15} /> Smartphones
              </Link>
            </li>
            <li>
              <Link to="/catalogue?cat=Gaming" className="nav-link text-white py-2.5 px-2.5 hover:text-danger d-inline-flex align-items-center gap-1">
                <Gamepad2 size={15} /> Gaming
              </Link>
            </li>
            <li>
              <Link to="/catalogue?cat=TV" className="nav-link text-white py-2.5 px-2.5 hover:text-danger d-inline-flex align-items-center gap-1">
                <Tv size={15} /> TV & Écrans
              </Link>
            </li>
            <li>
              <Link to="/catalogue?cat=Tablettes" className="nav-link text-white py-2.5 px-2.5 hover:text-danger d-inline-flex align-items-center gap-1">
                <Tablet size={15} /> Tablettes
              </Link>
            </li>
            <li>
              <Link to="/catalogue?cat=Audio" className="nav-link text-white py-2.5 px-2.5 hover:text-danger d-inline-flex align-items-center gap-1">
                <Headphones size={15} /> Audio & Son
              </Link>
            </li>
            <li>
              <Link to="/catalogue?cat=Accessoires" className="nav-link text-white py-2.5 px-2.5 hover:text-danger d-inline-flex align-items-center gap-1">
                <Keyboard size={15} /> Accessoires
              </Link>
            </li>
            <li>
              <Link to="/statistiques" className="nav-link text-white py-2.5 px-2.5 hover:text-danger">
                Statistiques
              </Link>
              <Link to="/profil" className="nav-link text-white py-2.5 px-2.5 hover:text-danger">
                Mon Profil
              </Link>
            </li>
            {adminUser && (
              <li>
                <Link to="/ajouter" className="nav-link text-warning py-2.5 px-2.5 fw-bold">
                  + Ajouter Produit
                </Link>
              </li>
            )}
          </ul>

          {/* Onglet Ventes Flash Clignotant Rouge */}
          <div>
            <a
              href="/#ventes-flash"
              className="btn btn-sm fw-bold d-inline-flex align-items-center gap-1.5 text-white py-1.5 px-3 rounded-pill"
              style={{ background: '#dc2626', fontSize: '0.78rem', animation: 'pulse 2s infinite' }}
            >
              <span>🔥 VENTES FLASH & PROMOS</span>
              <span className="badge bg-warning text-dark py-0.5 px-1.5" style={{ fontSize: '0.62rem' }}>PROMO</span>
            </a>
          </div>
        </Container>
      </nav>

      {/* Menu Mobile déroulant */}
      {mobileMenuOpen && (
        <div className="d-md-none bg-dark text-white p-3 border-top">
          <form onSubmit={handleSearchSubmit} className="mb-3">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Rechercher..."
              className="form-control form-control-sm mb-2"
            />
            <button type="submit" className="btn btn-danger btn-sm w-100">
              Rechercher
            </button>
          </form>
          <div className="d-flex flex-column gap-2 small">
            <Link to="/catalogue" onClick={() => setMobileMenuOpen(false)} className="text-white text-decoration-none py-1">
              Tous les produits
            </Link>
            {PRODUCT_CATEGORIES.map((cat) => (
              <Link
                key={cat}
                to={`/catalogue?cat=${encodeURIComponent(cat)}`}
                onClick={() => setMobileMenuOpen(false)}
                className="text-slate-300 text-decoration-none py-1"
              >
                {cat}
              </Link>
            ))}
            <Link to="/statistiques" onClick={() => setMobileMenuOpen(false)} className="text-white text-decoration-none py-1 border-top pt-2">
              Statistiques & KPIs
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
