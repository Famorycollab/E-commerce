// Fichier CataloguePage.jsx : module de l'application E-Commerce React (3LIG ISG-Sousse)
import React, { useState, useEffect, useMemo } from 'react';
import {
  Container,
  Row,
  Col,
  Form,
  InputGroup,
  Button,
  Alert,
  Modal,
  Card,
  Badge,
} from 'react-bootstrap';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, PlusCircle, RotateCcw, ShieldCheck, Filter } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../data/initialProducts.js';
import { ProductCard } from '../components/ProductCard.jsx';
import { ProductImagePlaceholder } from '../components/ProductImagePlaceholder.jsx';

/**
 * ============================================================================
 * PAGE : CataloguePage
 * ============================================================================
 * Notions TP démontrées (Exigences obligatoires du cahier des charges) :
 * 1. Double filtre combiné géré avec useState :
 *    - Barre de recherche textuelle temps réel (searchTerm)
 *    - Liste déroulante de catégories (selectedCategory)
 * 2. Tri dynamique & filtre booléen (Promos / Flash)
 * 3. Optimisation avec useMemo pour recalculer la liste filtrée uniquement
 *    lorsque les filtres ou le catalogue changent.
 * 4. Découpage strict composants/pages : délégation de l'affichage de chaque
 *    produit au composant ProductCard via le passage de props.
 * 5. Suppression immuable avec modale de confirmation.
 */
export function CataloguePage({
  products,
  loading,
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
  onOpenAdminLogin,
  onResetToInitial,
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const maxPriceLimit = Math.max(
    300,
    Math.ceil(Math.max(...products.map((product) => product.prixTnd), 0) / 100) * 100
  );

  // États locaux des filtres (useState)
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get('cat') || 'Toutes'
  );
  const [sortBy, setSortBy] = useState('recent');
  const [promoOnly, setPromoOnly] = useState(searchParams.get('promo') === '1');
  const [maxPrice, setMaxPrice] = useState(maxPriceLimit);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);

  const [productToDelete, setProductToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState(null);

  // Synchronisation des filtres avec les paramètres d'URL (useSearchParams)
  useEffect(() => {
    const catParam = searchParams.get('cat');
    const promoParam = searchParams.get('promo');
    if (catParam) setSelectedCategory(catParam);
    if (promoParam === '1') setPromoOnly(true);
  }, [searchParams]);

  useEffect(() => {
    setMaxPrice(maxPriceLimit);
  }, [maxPriceLimit]);

  // Suggestions automatiques en temps réel
  const liveSuggestions = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (q.length < 2) return [];
    return products
      .filter((p) => p.nom.toLowerCase().includes(q) || p.marque.toLowerCase().includes(q))
      .slice(0, 4);
  }, [products, searchTerm]);

  // Filtrage combiné optimisé avec useMemo
  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    const list = products.filter((product) => {
      // 1. Filtre textuel (nom, marque ou description)
      const matchesSearch =
        normalizedSearch === '' ||
        product.nom.toLowerCase().includes(normalizedSearch) ||
        product.marque.toLowerCase().includes(normalizedSearch) ||
        product.description.toLowerCase().includes(normalizedSearch);

      // 2. Filtre par liste déroulante (catégorie)
      const matchesCategory =
        selectedCategory === 'Toutes' || product.categorie === selectedCategory;

      // 3. Filtre booléen (promos ou offres flash)
      const matchesPromo =
        !promoOnly ||
        (typeof product.ancienPrixTnd === 'number' && product.ancienPrixTnd > product.prixTnd) ||
        Boolean(product.estFlash);

      // 4. Filtre de prix maximal
      const matchesPrice = product.prixTnd <= maxPrice;

      // 5. Filtre de disponibilité en stock
      const matchesStock = !inStockOnly || product.stock > 0;

      return matchesSearch && matchesCategory && matchesPromo && matchesPrice && matchesStock;
    });

    // Tri dynamique du tableau résultant
    const sorted = [...list];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.prixTnd - b.prixTnd);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.prixTnd - a.prixTnd);
    } else if (sortBy === 'stock-desc') {
      sorted.sort((a, b) => b.stock - a.stock);
    } else {
      sorted.sort((a, b) => new Date(b.dateAjout).getTime() - new Date(a.dateAjout).getTime());
    }
    return sorted;
  }, [products, searchTerm, selectedCategory, sortBy, promoOnly, maxPrice, inStockOnly]);

  // Réinitialisation des filtres
  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('Toutes');
    setSortBy('recent');
    setPromoOnly(false);
    setMaxPrice(maxPriceLimit);
    setInStockOnly(false);
    setSearchParams({});
  };

  // Suppression immuable
  const confirmDelete = async () => {
    if (!productToDelete) return;
    setDeleting(true);
    try {
      await onDeleteProduct(productToDelete.id);
      setFeedbackMsg(`Produit "${productToDelete.nom}" supprimé du catalogue.`);
      setProductToDelete(null);
    } catch {
      setProductToDelete(null);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Container fluid="xl" className="py-4">
      {/* En-tête de page */}
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
        <div>
          <div className="d-flex align-items-center gap-2 mb-1">
            <h1 className="h3 fw-bold text-slate-900 m-0">Catalogue ToureVape</h1>
            <Badge bg="secondary" pill className="tv-tabular">
              {filteredProducts.length} / {products.length}
            </Badge>
          </div>
          <p className="small text-slate-600 m-0">
            Filtres combinés réactifs en temps réel (recherche texte + menu déroulant catégorie).
          </p>
        </div>

        <div className="d-flex align-items-center gap-2">
          {!isAdmin && (
            <Button
              variant="light"
              size="sm"
              onClick={onOpenAdminLogin}
              className="btn-tv-outline d-inline-flex align-items-center gap-1"
            >
              <ShieldCheck size={15} />
              <span>Mode Admin</span>
            </Button>
          )}
          <Link
            to="/ajouter"
            className="btn btn-sm btn-tv-primary d-inline-flex align-items-center gap-1"
          >
            <PlusCircle size={15} />
            <span>Ajouter un produit</span>
          </Link>
        </div>
      </div>

      {feedbackMsg && (
        <Alert
          variant="success"
          dismissible
          onClose={() => setFeedbackMsg(null)}
          className="mb-3"
        >
          {feedbackMsg}
        </Alert>
      )}

      {/* Barre des filtres combinés avancés (TP React & Extensions Pro) */}
      <Card className="border border-slate-200 rounded-3 p-3 mb-4 bg-white shadow-xs">
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2 pb-2 border-bottom border-slate-100">
          <div className="d-flex align-items-center gap-2">
            <Filter size={15} className="tv-accent-text" />
            <span className="small fw-bold text-slate-700">Filtres Combinés (useState & useMemo)</span>
          </div>
          {onResetToInitial && (
            <Button
              variant="link"
              size="sm"
              onClick={onResetToInitial}
              className="text-xs text-muted p-0 text-decoration-none"
              title={`Recharger les ${products.length} produits du catalogue`}
            >
              🔄 Réinitialiser le catalogue ({products.length} produits)
            </Button>
          )}
        </div>
        <Row className="g-3 align-items-end">
          {/* Filtre 1 : Barre de recherche textuelle avec suggestions instantanées */}
          <Col md={4} className="position-relative">
            <Form.Group controlId="catalogue-search">
              <Form.Label className="small fw-semibold text-slate-700">
                1. Recherche textuelle (temps réel)
              </Form.Label>
              <InputGroup>
                <InputGroup.Text className="bg-white text-slate-400">
                  <Search size={16} />
                </InputGroup.Text>
                <Form.Control
                  type="text"
                  placeholder="Ex : Vaporesso, Drag, Vanille, 200W..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setShowSearchDropdown(true);
                  }}
                  onFocus={() => setShowSearchDropdown(true)}
                />
              </InputGroup>
            </Form.Group>

            {/* Dropdown d'autocomplétion instantanée */}
            {showSearchDropdown && liveSuggestions.length > 0 && (
              <div
                className="position-absolute start-0 end-0 bg-white border rounded-3 shadow-lg p-2 mt-1"
                style={{ zIndex: 1050, margin: '0 12px' }}
              >
                <div className="text-xs fw-bold text-slate-400 text-uppercase px-2 py-1">
                  Suggestions instantanées ({liveSuggestions.length}) :
                </div>
                {liveSuggestions.map((sug) => (
                  <div
                    key={sug.id}
                    onClick={() => {
                      onViewDetail(sug);
                      setShowSearchDropdown(false);
                    }}
                    className="p-1.5 rounded-2 d-flex align-items-center gap-2 cursor-pointer hover:bg-slate-100"
                    style={{ cursor: 'pointer' }}
                  >
                    <ProductImagePlaceholder
                      label={sug.nom}
                      src={sug.image}
                      className="rounded border shrink-0"
                      iconSize={14}
                      style={{ width: '32px', height: '32px' }}
                    />
                    <div className="flex-grow-1 overflow-hidden">
                      <div className="small fw-bold text-truncate text-slate-900">{sug.nom}</div>
                      <div className="text-xs text-muted">{sug.categorie} · {sug.marque}</div>
                    </div>
                    <span className="small fw-bold tv-accent-text">{sug.prixTnd.toFixed(2)} DT</span>
                  </div>
                ))}
              </div>
            )}
          </Col>

          {/* Filtre 2 : Liste déroulante des catégories */}
          <Col sm={6} md={3}>
            <Form.Group controlId="catalogue-category">
              <Form.Label className="small fw-semibold text-slate-700">
                2. Catégorie (liste déroulante)
              </Form.Label>
              <Form.Select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="Toutes">Toutes les catégories</option>
                {PRODUCT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
          </Col>

          {/* Filtre 3 : Curseur de prix max */}
          <Col sm={6} md={2}>
            <Form.Group controlId="catalogue-price-range">
              <div className="d-flex justify-content-between align-items-center">
                <Form.Label className="small fw-semibold text-slate-700 m-0">Prix max</Form.Label>
                <span className="small fw-bold tv-accent-text">{maxPrice} DT</span>
              </div>
              <Form.Range
                min={20}
                max={maxPriceLimit}
                step={5}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="mt-2"
              />
            </Form.Group>
          </Col>

          {/* Option de tri */}
          <Col sm={6} md={2}>
            <Form.Group controlId="catalogue-sort">
              <Form.Label className="small fw-semibold text-slate-700">Trier par</Form.Label>
              <Form.Select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="recent">Nouveautés</option>
                <option value="price-asc">Prix croissant</option>
                <option value="price-desc">Prix décroissant</option>
                <option value="stock-desc">Stock disponible</option>
              </Form.Select>
            </Form.Group>
          </Col>

          {/* Interrupteurs & Réinitialiser */}
          <Col sm={6} md={1} className="d-flex flex-column gap-1.5">
            <Form.Check
              type="switch"
              id="catalogue-promo-switch"
              label="Promos"
              checked={promoOnly}
              onChange={(e) => setPromoOnly(e.target.checked)}
              className="text-xs fw-medium text-nowrap"
            />
            <Form.Check
              type="switch"
              id="catalogue-stock-switch"
              label="En stock"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
              className="text-xs fw-medium text-nowrap"
            />
            {(searchTerm !== '' || selectedCategory !== 'Toutes' || promoOnly || inStockOnly || maxPrice < maxPriceLimit) && (
              <Button
                variant="light"
                size="sm"
                onClick={handleResetFilters}
                className="btn-tv-outline d-inline-flex align-items-center justify-content-center p-1 text-xs"
                title="Réinitialiser tous les filtres"
              >
                <RotateCcw size={12} />
              </Button>
            )}
          </Col>
        </Row>
      </Card>

      {/* Rendu conditionnel : Chargement, Résultat vide ou Grille de cartes */}
      {loading ? (
        <Alert variant="light" className="border text-center py-5">
          Chargement du catalogue ToureVape...
        </Alert>
      ) : filteredProducts.length === 0 ? (
        <Alert variant="light" className="border text-center py-5">
          <h4 className="h5 fw-bold text-slate-800 mb-2">
            Aucun article ne correspond à votre recherche
          </h4>
          <p className="small text-slate-500 mb-3">
            Essayez de modifier vos mots-clés ou de sélectionner « Toutes les catégories ».
          </p>
          <Button className="btn-tv-primary" onClick={handleResetFilters}>
            Afficher tout le catalogue
          </Button>
        </Alert>
      ) : (
        <Row xs={1} sm={2} lg={3} xl={4} className="g-3">
          {filteredProducts.map((product) => (
            <Col key={product.id}>
              {/* Composant de présentation réutilisé via props */}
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
                onDeleteProduct={(p) => setProductToDelete(p)}
              />
            </Col>
          ))}
        </Row>
      )}

      {/* Modale de confirmation de suppression */}
      <Modal
        show={Boolean(productToDelete)}
        onHide={() => setProductToDelete(null)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title className="h5 fw-bold">Confirmer la suppression</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Voulez-vous vraiment supprimer définitivement{' '}
          <strong>{productToDelete?.nom}</strong> du catalogue ToureVape ?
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
    </Container>
  );
}
