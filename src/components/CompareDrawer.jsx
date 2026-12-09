// Composant CompareDrawer : comparateur côte-à-côte des produits sélectionnés
import React from 'react';
import { Offcanvas, Button, Table, Badge } from 'react-bootstrap';
import { GitCompareArrows, Trash2, ShoppingBag } from 'lucide-react';
import { ProductImagePlaceholder } from './ProductImagePlaceholder.jsx';

// Déclaration du composant fonctionnel avec ses props
export function CompareDrawer({ show, compareProducts, onClose, onRemoveCompare, onClearCompare, onAddToCart }) {
  // Rendu JSX du composant
  return (
    <Offcanvas show={show} onHide={onClose} placement="bottom" style={{ height: 'auto', maxHeight: '70vh' }}>
      <Offcanvas.Header closeButton className="border-bottom border-slate-200">
        <Offcanvas.Title className="fw-bold d-flex align-items-center gap-2 text-slate-900">
          <GitCompareArrows size={20} className="tv-accent-text" />
          <span>Comparateur de Produits ({compareProducts.length})</span>
        </Offcanvas.Title>
      </Offcanvas.Header>

      <Offcanvas.Body className="p-3">
        {compareProducts.length === 0 ? (
          <div className="text-center py-4">
            <GitCompareArrows size={40} className="text-slate-300 mb-3" />
            <h5 className="fw-bold text-slate-800">Aucun produit à comparer</h5>
            <p className="small text-slate-500">
              Cliquez sur l'icône de comparaison sur les fiches produits pour les ajouter ici.
            </p>
          </div>
        ) : (
          <>
            <div className="table-responsive">
              <Table bordered hover className="align-middle mb-0 text-center">
                <thead className="table-light">
                  <tr>
                    <th className="text-start" style={{ minWidth: '140px' }}>Critère</th>
                    {compareProducts.map((p) => (
                      <th key={p.id} style={{ minWidth: '180px' }}>
                        <div className="d-flex flex-column align-items-center gap-2">
                          <ProductImagePlaceholder
                            label={p.nom}
                            src={p.image}
                            className="rounded-2 border"
                            iconSize={20}
                            style={{ width: '64px', height: '48px' }}
                          />
                          <span className="small fw-semibold text-slate-900">{p.nom}</span>
                          <Button
                            variant="outline-danger"
                            size="sm"
                            className="py-0 px-2"
                            onClick={() => onRemoveCompare(p.id)}
                          >
                            <Trash2 size={12} className="me-1" />
                            Retirer
                          </Button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="text-start fw-semibold text-slate-700">Marque</td>
                    {compareProducts.map((p) => (
                      <td key={p.id}>{p.marque}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="text-start fw-semibold text-slate-700">Catégorie</td>
                    {compareProducts.map((p) => (
                      <td key={p.id}>
                        <Badge bg="light" text="dark">{p.categorie}</Badge>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="text-start fw-semibold text-slate-700">Prix (TND)</td>
                    {compareProducts.map((p) => {
                      const prices = compareProducts.map((cp) => cp.prixTnd);
                      const minPrice = Math.min(...prices);
                      const isLowest = p.prixTnd === minPrice && compareProducts.length > 1;
  // Rendu JSX du composant
                      return (
                        <td key={p.id}>
                          <span className={`fw-bold tv-tabular ${isLowest ? 'text-success' : 'text-slate-900'}`}>
                            {p.prixTnd.toFixed(2)} DT
                          </span>
                          {isLowest && (
                            <Badge bg="success" className="ms-2 small">Meilleur prix</Badge>
                          )}
                          {p.ancienPrixTnd && p.ancienPrixTnd > p.prixTnd && (
                            <div className="small text-muted text-decoration-line-through tv-tabular">
                              {p.ancienPrixTnd.toFixed(2)} DT
                            </div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                  <tr>
                    <td className="text-start fw-semibold text-slate-700">Spécification</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="small">{p.specification}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="text-start fw-semibold text-slate-700">Stock</td>
                    {compareProducts.map((p) => {
                      const stocks = compareProducts.map((cp) => cp.stock);
                      const maxStock = Math.max(...stocks);
                      const isBest = p.stock === maxStock && compareProducts.length > 1 && p.stock > 0;
  // Rendu JSX du composant
                      return (
                        <td key={p.id}>
                          <span className={`fw-bold tv-tabular ${p.stock === 0 ? 'text-danger' : p.stock <= 5 ? 'text-warning' : 'text-success'}`}>
                            {p.stock === 0 ? 'Rupture' : `${p.stock} unités`}
                          </span>
                          {isBest && (
                            <Badge bg="info" className="ms-2 small">Meilleur stock</Badge>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                  <tr>
                    <td className="text-start fw-semibold text-slate-700">Description</td>
                    {compareProducts.map((p) => (
                      <td key={`${p.id}-description`} className="small text-slate-600" style={{ maxWidth: '240px' }}>
                        {p.description}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="text-start fw-semibold text-slate-700">Action</td>
                    {compareProducts.map((p) => (
                      <td key={p.id}>
                        <Button
                          size="sm"
                          disabled={p.stock <= 0}
                          onClick={() => onAddToCart(p)}
                          className="btn-tv-primary d-inline-flex align-items-center gap-1"
                        >
                          <ShoppingBag size={14} />
                          <span>{p.stock <= 0 ? 'Indisponible' : 'Ajouter au panier'}</span>
                        </Button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </Table>
            </div>

            <div className="d-flex justify-content-end mt-3">
              <Button variant="outline-danger" size="sm" onClick={onClearCompare}>
                <Trash2 size={14} className="me-1" />
                Vider le comparateur
              </Button>
            </div>
          </>
        )}
      </Offcanvas.Body>
    </Offcanvas>
  );
}
