// Fichier App.jsx : module de l'application E-Commerce React (3LIG ISG-Sousse)
/**
 *
 * 1. LIFTING STATE UP : Les états globaux (products, cart, adminToken) sont
 *    centralisés ici dans App.jsx et transmis aux pages/composants par props.
 * 2. ROUTAGE SPA (React Router v7) : BrowserRouter + Routes + Route (/catalogue,
 *    /ajouter, /modifier/:id, /commandes, /statistiques, /profil, et * pour 404).
 * 3. HOOKS UTILISÉS :
 *    - useState  : gérer l'état (panier, filtres, formulaires contrôlés).
 *    - useEffect : synchroniser avec localStorage et appeler l'API Express.
 *    - useMemo   : optimiser les calculs (filtres du catalogue, KPIs stats).
 *    - useNavigate : rediriger vers /catalogue après ajout/modification.
 *    - useParams : récupérer :id dans /modifier/:id.
 * 4. IMMUABILITÉ : On ne modifie jamais un tableau directement ; on utilise
 *    [...prev, item] pour ajouter, .filter() pour supprimer, .map() pour modifier.
 * 5. FULL-STACK OPTIONNEL : API REST Express (server.ts) + bcryptjs + JWT
 *    + schémas Mongoose (server/models.ts) avec repli automatique sur store.json.
 */
/**
 * ============================================================================
 * GUIDE RAPIDE POUR RÉPONDRE AUX QUESTIONS DE LA PROF (3LIG - ISG SOUSSE)
 * ============================================================================
 * 1. LIFTING STATE UP : Les états globaux (products, cart, adminToken) sont
 *    centralisés ici dans App.jsx et transmis aux pages/composants par props.
 * 2. ROUTAGE SPA (React Router v7) : BrowserRouter + Routes + Route (/catalogue,
 *    /ajouter, /modifier/:id, /commandes, /statistiques, /profil, et * pour 404).
 * 3. HOOKS UTILISÉS :
 *    - useState  : gérer l'état (panier, filtres, formulaires contrôlés).
 *    - useEffect : synchroniser avec localStorage et appeler l'API Express.
 *    - useMemo   : optimiser les calculs (filtres du catalogue, KPIs stats).
 *    - useNavigate : rediriger vers /catalogue après ajout/modification.
 *    - useParams : récupérer :id dans /modifier/:id.
 * 4. IMMUABILITÉ : On ne modifie jamais un tableau directement ; on utilise
 *    [...prev, item] pour ajouter, .filter() pour supprimer, .map() pour modifier.
 * 5. FULL-STACK OPTIONNEL : API REST Express (server.ts) + bcryptjs + JWT
 *    + schémas Mongoose (server/models.ts) avec repli automatique sur store.json.
 * ============================================================================
 */
import React, { useState, useEffect, useCallback } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toast, ToastContainer } from 'react-bootstrap';
import { INITIAL_PRODUCTS } from './data/initialProducts.js';

// COMPOSANTS DE PRÉSENTATION (src/components/)
// Découpage strict selon les consignes : composants réutilisables recevant
// leurs données et callbacks exclusivement via les props.
import { TopAnnouncementBar } from './components/TopAnnouncementBar.jsx';
import { StoreNavbar } from './components/StoreNavbar.jsx';
import { MyTekFooter } from './components/MyTekFooter.jsx';
import { ProductDetailModal } from './components/ProductDetailModal.jsx';
import { CartDrawer } from './components/CartDrawer.jsx';
import { WishlistModal } from './components/WishlistModal.jsx';
import { AdminLoginModal } from './components/AdminLoginModal.jsx';
import { CompareDrawer } from './components/CompareDrawer.jsx';
import { ScrollToTop } from './components/ScrollToTop.jsx';
import { PromoWheelModal } from './components/PromoWheelModal.jsx';
import { VapeQuizModal } from './components/VapeQuizModal.jsx';
import { InvoiceModal } from './components/InvoiceModal.jsx';
import { FloatingQuickActions } from './components/FloatingQuickActions.jsx';

// ============================================================================
// PAGES DU ROUTEUR (src/pages/)
// Chaque page correspond à une route déclarée avec React Router (v7).
// ============================================================================
import { HomePage } from './pages/HomePage.jsx';
import { CataloguePage } from './pages/CataloguePage.jsx';
import { AddProductPage } from './pages/AddProductPage.jsx';
import { EditProductPage } from './pages/EditProductPage.jsx';
import { StatisticsPage } from './pages/StatisticsPage.jsx';
import { OrderHistoryPage } from './pages/OrderHistoryPage.jsx';
import { ProfilePage } from './pages/ProfilePage.jsx';
import { NotFoundPage } from './pages/NotFoundPage.jsx';

// Clés pour la persistance locale dans le navigateur (localStorage)
const LS_PRODUCTS_KEY = 'tourevape_products';
const LS_CATALOG_VERSION_KEY = 'tourevape_catalog_version';
const LS_CART_KEY = 'tourevape_cart';
const LS_WISHLIST_KEY = 'tourevape_wishlist';
const LS_RATINGS_KEY = 'tourevape_ratings';
const LS_THEME_KEY = 'tourevape_theme';
const LS_TOKEN_KEY = 'tourevape_admin_token';
const LS_USER_KEY = 'tourevape_admin_user';
const LS_COUPON_KEY = 'tourevape_coupon';

/**
 * Fonctions utilitaires sécurisées pour manipuler le localStorage sans planter
 */
function safeStorageGet(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeStorageSet(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // ignore
  }
}

function safeStorageRemove(key) {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // ignore
  }
}

/**
 * Formate la date et l'heure actuelles au standard tunisien (fr-TN)
 */
function formatTimestamp(date) {
  return date.toLocaleString('fr-TN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

/**
 * ============================================================================
 * COMPOSANT RACINE : App
 * ============================================================================
 * Notions TP démontrées :
 * 1. Lifting State Up : Centralisation de tous les états partagés au plus haut
 *    de l'arbre (products, cart, wishlist, avis, admin...).
 * 2. Hooks React : useState, useEffect, useCallback.
 * 3. React Router : Configuration de BrowserRouter, Routes et Route multi-vues.
 * 4. Immuabilité : Toutes les mises à jour d'état créent de nouveaux tableaux/objets
 *    (ex : [...prev, item], filter, map).
 * 5. Synchronisation localStorage : Rémanence des données même après rechargement.
 */
export default function App() {
  // --------------------------------------------------------------------------
  // 1. ÉTATS PRINCIPAUX (Lifting State Up)
  // --------------------------------------------------------------------------

  // Catalogue des produits (initialisé depuis le localStorage ou la constante de base)
  const [products, setProducts] = useState(() => {
    const savedCatalogVersion = safeStorageGet(LS_CATALOG_VERSION_KEY);
    try {
      const saved = safeStorageGet(LS_PRODUCTS_KEY);
      if (saved && savedCatalogVersion === '9') {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length >= 25) return parsed;
      }
    } catch {
      // ignore
    }
    safeStorageSet(LS_CATALOG_VERSION_KEY, '9');
    safeStorageSet(LS_PRODUCTS_KEY, JSON.stringify(INITIAL_PRODUCTS));
    return INITIAL_PRODUCTS;
  });

  // Panier d'achat client
  const [cart, setCart] = useState(() => {
    try {
      const saved = safeStorageGet(LS_CART_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Liste des identifiants favoris (Wishlist)
  const [wishlistIds, setWishlistIds] = useState(() => {
    try {
      const saved = safeStorageGet(LS_WISHLIST_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Identifiants des produits sélectionnés pour le comparateur
  const [compareIds, setCompareIds] = useState([]);

  // Évaluations données par les clients (clé = productId, valeur = 1..5)
  const [ratings, setRatings] = useState(() => {
    try {
      const saved = safeStorageGet(LS_RATINGS_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Code coupon promo appliqué au panier
  const [appliedCoupon, setAppliedCoupon] = useState(() => {
    try {
      const saved = safeStorageGet(LS_COUPON_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Thème visuel : Mode Sombre / Mode Clair
  const [darkMode, setDarkMode] = useState(() => {
    return safeStorageGet(LS_THEME_KEY) === 'dark';
  });

  // Authentification administrateur (déconnecté par défaut, activé uniquement à la connexion)
  const [adminToken, setAdminToken] = useState(() => {
    return safeStorageGet(LS_TOKEN_KEY) || null;
  });
  const [adminUser, setAdminUser] = useState(() => {
    try {
      const savedUser = safeStorageGet(LS_USER_KEY);
      if (savedUser) return JSON.parse(savedUser);
    } catch {
      // ignore
    }
    return null;
  });

  // État de chargement et horodatage dynamique
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(() => formatTimestamp(new Date()));

  // Visibilité des éléments interactifs (Modales / Tiroirs Offcanvas / Toasts)
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [showCart, setShowCart] = useState(false);
  const [showWishlist, setShowWishlist] = useState(false);
  const [showCompare, setShowCompare] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [showPromoWheel, setShowPromoWheel] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [invoiceOrder, setInvoiceOrder] = useState(null);
  const [detailProduct, setDetailProduct] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  // --------------------------------------------------------------------------
  // 2. EFFETS DE BORD (useEffect)
  // --------------------------------------------------------------------------

  // useEffect #1 : Application dynamique de la classe de thème (Dark Mode)
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.setAttribute('data-bs-theme', 'dark');
      safeStorageSet(LS_THEME_KEY, 'dark');
    } else {
      root.removeAttribute('data-bs-theme');
      safeStorageSet(LS_THEME_KEY, 'light');
    }
  }, [darkMode]);

  // useEffect #2 : Synchronisation avec l'API Express si disponible
  useEffect(() => {
    let active = true;

    async function loadStoreData() {
      try {
        const res = await fetch('/api/products');
        if (res.ok) {
          const data = await res.json();
          if (active && Array.isArray(data.products) && data.products.length > 0) {
            setProducts(data.products);
          }
        }
      } catch {
        // En mode Vite standard sans serveur actif, on conserve les données locales
      } finally {
        if (active) setLoadingProducts(false);
      }
    }

    async function verifyAdminSession() {
      if (!adminToken) return;
      try {
        const res = await fetch('/api/auth/me', {
          headers: { Authorization: `Bearer ${adminToken}` },
        });
        if (res.ok) {
          const data = await res.json();
          if (active && data.user) {
            setAdminUser(data.user);
            safeStorageSet(LS_USER_KEY, JSON.stringify(data.user));
          }
        }
      } catch {
        // En mode frontend autonome, conserve l'adminUser existant
      }
    }

    loadStoreData();
    verifyAdminSession();

    return () => {
      active = false;
    };
  }, [adminToken]);

  // useEffect #3 : Sauvegarde immuable des produits dans le localStorage + horodatage
  useEffect(() => {
    safeStorageSet(LS_PRODUCTS_KEY, JSON.stringify(products));
    setLastUpdated(formatTimestamp(new Date()));
  }, [products]);

  // useEffect #4 : Sauvegarde du panier dans le localStorage
  useEffect(() => {
    safeStorageSet(LS_CART_KEY, JSON.stringify(cart));
  }, [cart]);

  // useEffect #5 : Sauvegarde des favoris dans le localStorage
  useEffect(() => {
    safeStorageSet(LS_WISHLIST_KEY, JSON.stringify(wishlistIds));
  }, [wishlistIds]);

  // useEffect #6 : Sauvegarde des notes / avis étoiles
  useEffect(() => {
    safeStorageSet(LS_RATINGS_KEY, JSON.stringify(ratings));
  }, [ratings]);

  // useEffect #7 : Sauvegarde du coupon promo
  useEffect(() => {
    if (appliedCoupon) {
      safeStorageSet(LS_COUPON_KEY, JSON.stringify(appliedCoupon));
    } else {
      safeStorageRemove(LS_COUPON_KEY);
    }
  }, [appliedCoupon]);

  // Affiche une notification toast temporaire
  const showToast = useCallback((msg) => {
    setToastMessage(msg);
  }, []);

  // --------------------------------------------------------------------------
  // 3. GESTIONNAIRES D'ÉVÉNEMENTS (Passés par Props aux pages / composants)
  // --------------------------------------------------------------------------

  // Authentification Admin
  const handleAdminLoginSuccess = (token, user) => {
    safeStorageSet(LS_TOKEN_KEY, token);
    safeStorageSet(LS_USER_KEY, JSON.stringify(user));
    setAdminToken(token);
    setAdminUser(user);
    showToast(`Connecté avec succès en tant que ${user.nom}`);
  };

  const handleLogoutAdmin = () => {
    safeStorageRemove(LS_TOKEN_KEY);
    safeStorageRemove(LS_USER_KEY);
    setAdminToken(null);
    setAdminUser(null);
    showToast('Session administrateur fermée.');
  };

  // Ajout de produit (Immuable)
  const handleAddProduct = async (input) => {
    try {
      if (adminToken) {
        const res = await fetch('/api/products', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${adminToken}`,
          },
          body: JSON.stringify(input),
        });
        if (res.ok) {
          const data = await res.json();
          setProducts((prev) => [data.product, ...prev]);
          showToast(`"${data.product.nom}" ajouté avec succès au catalogue.`);
          return;
        }
      }
    } catch {
      // Fallback local
    }

    const newProduct = {
      ...input,
      id: `tv-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      dateAjout: new Date().toISOString(),
    };
    setProducts((prev) => [newProduct, ...prev]);
    showToast(`"${newProduct.nom}" ajouté avec succès au catalogue.`);
  };

  // Modification de produit (Immuable)
  const handleUpdateProduct = async (productId, input) => {
    try {
      if (adminToken) {
        const res = await fetch(`/api/products/${productId}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${adminToken}`,
          },
          body: JSON.stringify(input),
        });
        if (res.ok) {
          const data = await res.json();
          setProducts((prev) => prev.map((p) => (p.id === productId ? data.product : p)));
          showToast(`"${data.product.nom}" mis à jour.`);
          return data.product;
        }
      }
    } catch {
      // Fallback local
    }

    const updated = { ...input, id: productId };
    setProducts((prev) => prev.map((p) => (p.id === productId ? { ...p, ...input } : p)));
    showToast(`"${input.nom}" mis à jour avec succès.`);
    return updated;
  };

  // Suppression immuable d'un produit
  const handleDeleteProduct = async (productId) => {
    if (!adminUser && !adminToken) {
      setShowAdminLogin(true);
      throw new Error('Connexion administrateur requise pour supprimer un élément.');
    }

    try {
      if (adminToken) {
        await fetch(`/api/products/${productId}`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${adminToken}` },
        });
      }
    } catch {
      // ignore
    }

    setProducts((prev) => prev.filter((p) => p.id !== productId));
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
    setWishlistIds((prev) => prev.filter((id) => id !== productId));
    setCompareIds((prev) => prev.filter((id) => id !== productId));
    showToast('Produit supprimé du catalogue.');
  };

  // Panier : Ajout, modification de quantité, suppression
  const handleAddToCart = (product, quantite = 1) => {
    if (product.stock <= 0) return;

    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        const nextQty = Math.min(product.stock, existing.quantite + quantite);
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantite: nextQty } : item
        );
      }
      return [...prev, { product, quantite: Math.min(product.stock, quantite) }];
    });

    showToast(`"${product.nom}" ajouté au panier.`);
  };

  const handleUpdateCartQuantity = (productId, delta) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id !== productId) return item;
          const nextQty = Math.min(item.product.stock, item.quantite + delta);
          return nextQty <= 0 ? null : { ...item, quantite: nextQty };
        })
        .filter((item) => item !== null)
    );
  };

  const handleRemoveCartItem = (productId) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Favoris (Wishlist)
  const handleToggleWishlist = (productId) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      showToast(exists ? 'Retiré de vos favoris.' : 'Enregistré dans vos favoris.');
      return next;
    });
  };

  // Comparateur de produits (limité à 4 simultanés)
  const handleToggleCompare = (product) => {
    setCompareIds((prev) => {
      if (prev.includes(product.id)) {
        showToast(`"${product.nom}" retiré du comparateur.`);
        return prev.filter((id) => id !== product.id);
      }
      if (prev.length >= 4) {
        showToast('Vous pouvez comparer 4 produits au maximum.');
        return prev;
      }
      showToast(`"${product.nom}" ajouté au comparateur.`);
      return [...prev, product.id];
    });
  };

  const handleRemoveCompare = (productId) => {
    setCompareIds((prev) => prev.filter((id) => id !== productId));
  };

  const handleClearCompare = () => {
    setCompareIds([]);
    showToast('Comparateur réinitialisé.');
  };

  // Notation par étoiles (Rating)
  const handleRateProduct = (productId, ratingValue) => {
    setRatings((prev) => {
      const next = { ...prev, [productId]: ratingValue };
      showToast(`Merci pour votre avis (${ratingValue} / 5 étoiles) !`);
      return next;
    });
  };

  // Application de code coupon
  const handleApplyCoupon = (coupon) => {
    setAppliedCoupon(coupon);
    showToast(`Code "${coupon.code}" activé avec succès !`);
  };

  // Réinitialisation au catalogue initial des produits
  const handleResetToInitialProducts = () => {
    setProducts(INITIAL_PRODUCTS);
    safeStorageSet(LS_PRODUCTS_KEY, JSON.stringify(INITIAL_PRODUCTS));
    showToast(`Catalogue réinitialisé avec ${INITIAL_PRODUCTS.length} produits.`);
  };

  const wishlistProducts = products.filter((p) => wishlistIds.includes(p.id));
  const compareProducts = products.filter((p) => compareIds.includes(p.id));
  const cartCount = cart.reduce((sum, item) => sum + item.quantite, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.prixTnd * item.quantite, 0);

  // --------------------------------------------------------------------------
  // 4. RENDU JSX & ROUTAGE MULTI-VUES (React Router)
  // --------------------------------------------------------------------------
  return (
    <BrowserRouter>
      <div className="d-flex flex-column min-vh-100">
        {/* Barre de navigation persistante avec Dark Mode et liens SPA */}
        <StoreNavbar
          cartCount={cartCount}
          cartTotal={cartTotal}
          wishlistCount={wishlistProducts.length}
          compareCount={compareIds.length}
          adminUser={adminUser}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode((prev) => !prev)}
          onOpenCart={() => setShowCart(true)}
          onOpenWishlist={() => setShowWishlist(true)}
          onOpenCompare={() => setShowCompare(true)}
          onOpenAdminLogin={() => setShowAdminLogin(true)}
          onOpenPromoWheel={() => setShowPromoWheel(true)}
          onOpenQuiz={() => setShowQuiz(true)}
          onOpenStudentGuide={() => { }}
          onLogoutAdmin={handleLogoutAdmin}
        />

        {/* Contenu principal de l'application selon la route active */}
        <main className="flex-grow-1">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  products={products}
                  wishlistIds={wishlistIds}
                  compareIds={compareIds}
                  ratings={ratings}
                  isAdmin={Boolean(adminUser)}
                  onAddToCart={(p) => handleAddToCart(p, 1)}
                  onToggleWishlist={handleToggleWishlist}
                  onToggleCompare={handleToggleCompare}
                  onRateProduct={handleRateProduct}
                  onViewDetail={(p) => setDetailProduct(p)}
                  onDeleteProduct={handleDeleteProduct}
                  onOpenStudentGuide={() => { }}
                />
              }
            />
            <Route
              path="/catalogue"
              element={
                <CataloguePage
                  products={products}
                  loading={loadingProducts}
                  wishlistIds={wishlistIds}
                  compareIds={compareIds}
                  ratings={ratings}
                  isAdmin={Boolean(adminUser)}
                  onAddToCart={(p) => handleAddToCart(p, 1)}
                  onToggleWishlist={handleToggleWishlist}
                  onToggleCompare={handleToggleCompare}
                  onRateProduct={handleRateProduct}
                  onViewDetail={(p) => setDetailProduct(p)}
                  onDeleteProduct={handleDeleteProduct}
                  onOpenAdminLogin={() => setShowAdminLogin(true)}
                  onResetToInitial={handleResetToInitialProducts}
                />
              }
            />
            <Route
              path="/ajouter"
              element={
                <AddProductPage
                  adminUser={adminUser}
                  onAddProduct={handleAddProduct}
                  onLoginSuccess={handleAdminLoginSuccess}
                />
              }
            />
            <Route
              path="/modifier/:id"
              element={
                <EditProductPage
                  products={products}
                  adminUser={adminUser}
                  adminToken={adminToken}
                  onUpdateProduct={handleUpdateProduct}
                  onLoginSuccess={handleAdminLoginSuccess}
                />
              }
            />
            <Route
              path="/statistiques"
              element={<StatisticsPage products={products} lastUpdated={lastUpdated} />}
            />
            <Route
              path="/commandes"
              element={
                <OrderHistoryPage
                  adminUser={adminUser}
                  adminToken={adminToken}
                  onLoginSuccess={handleAdminLoginSuccess}
                  onOpenInvoice={(ord) => setInvoiceOrder(ord)}
                />
              }
            />
            <Route
              path="/profil"
              element={<ProfilePage />}
            />
            {/* Route d'échappement pour les pages non trouvées (Page 404) */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        {/* Pied de page officiel style MyTek & Biwex */}
        <MyTekFooter />

        {/* Bouton Scroll to Top flottant */}
        <ScrollToTop />

        {/* Roue de la fortune interactive (Promos) */}
        <PromoWheelModal
          show={showPromoWheel}
          onClose={() => setShowPromoWheel(false)}
          onApplyCoupon={handleApplyCoupon}
        />

        {/* Quiz interactif conseil d'achat */}
        <VapeQuizModal
          show={showQuiz}
          products={products}
          onClose={() => setShowQuiz(false)}
          onAddToCart={handleAddToCart}
          onViewDetail={(p) => setDetailProduct(p)}
        />

        {/* Modale de Détail Produit */}
        <ProductDetailModal
          product={detailProduct}
          isWishlisted={detailProduct ? wishlistIds.includes(detailProduct.id) : false}
          isCompared={detailProduct ? compareIds.includes(detailProduct.id) : false}
          rating={detailProduct ? ratings[detailProduct.id] || 0 : 0}
          onClose={() => setDetailProduct(null)}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          onToggleCompare={handleToggleCompare}
          onRateProduct={handleRateProduct}
        />

        {/* Tiroir Panier (Offcanvas) avec Code Promo */}
        <CartDrawer
          show={showCart}
          cart={cart}
          appliedCoupon={appliedCoupon}
          onClose={() => setShowCart(false)}
          onUpdateQuantity={handleUpdateCartQuantity}
          onRemoveItem={handleRemoveCartItem}
          onClearCart={handleClearCart}
          onApplyCoupon={handleApplyCoupon}
          onOpenInvoice={(ord) => setInvoiceOrder(ord)}
          onOrderSuccess={(updatedProducts) => {
            setProducts(updatedProducts);
            showToast('Commande validée ! Le stock a été mis à jour.');
          }}
        />

        {/* Tiroir Comparateur de produits (Offcanvas) */}
        <CompareDrawer
          show={showCompare}
          compareProducts={compareProducts}
          onClose={() => setShowCompare(false)}
          onRemoveCompare={handleRemoveCompare}
          onClearCompare={handleClearCompare}
          onAddToCart={(p) => handleAddToCart(p, 1)}
        />

        {/* Modale Favoris (Modal) */}
        <WishlistModal
          show={showWishlist}
          wishlistProducts={wishlistProducts}
          onClose={() => setShowWishlist(false)}
          onAddToCart={(p) => handleAddToCart(p, 1)}
          onRemoveWishlist={handleToggleWishlist}
        />

        {/* Modale Connexion Admin (Modal) */}
        <AdminLoginModal
          show={showAdminLogin}
          onClose={() => setShowAdminLogin(false)}
          onLoginSuccess={handleAdminLoginSuccess}
        />

        {/* Modale Dossier Étudiant ISG-Sousse Soutenance */}

        {/* Modale Facture / Bon de commande imprimable */}
        <InvoiceModal
          show={Boolean(invoiceOrder)}
          order={invoiceOrder}
          onClose={() => setInvoiceOrder(null)}
        />

        {/* Menu Flottant d'Actions Rapides (Speed Dial) */}
        <FloatingQuickActions
          onOpenStudentGuide={() => { }}
          onOpenQuiz={() => setShowQuiz(true)}
          onOpenPromoWheel={() => setShowPromoWheel(true)}
          onOpenCompare={() => setShowCompare(true)}
          compareCount={compareIds.length}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode((prev) => !prev)}
        />

        {/* Notifications Toast en bas à droite (Toast) */}
        <ToastContainer
          position="bottom-end"
          className="p-3 position-fixed"
          style={{ zIndex: 1080 }}
        >
          {toastMessage && (
            <Toast
              show={true}
              onClose={() => setToastMessage(null)}
              delay={2800}
              autohide
              bg="dark"
              className="text-white shadow-lg"
            >
              <Toast.Body className="small fw-medium">{toastMessage}</Toast.Body>
            </Toast>
          )}
        </ToastContainer>
      </div>
    </BrowserRouter>
  );
}
