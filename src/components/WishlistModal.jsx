// Composant WishlistModal : liste des produits favoris enregistrés par le client
import React from 'react';
import { Modal, Button, ListGroup } from 'react-bootstrap';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { ProductImagePlaceholder } from './ProductImagePlaceholder.jsx';

// Déclaration du composant fonctionnel avec ses props
export function WishlistModal({
  show,
  wishlistProducts,
  onClose,
  onAddToCart,
  onRemoveWishlist,
}) {
  // Rendu JSX du composant
  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Header closeButton className="border-bottom border-slate-200">
        <Modal.Title className="fs-5 fw-bold d-flex align-items-center gap-2 text-slate-900">
          <Heart size={19} className="text-danger" fill="currentColor" />
          <span>Liste de souhaits ({wishlistProducts.length})</span>
        </Modal.Title>
      </Modal.Header>

      <Modal.Body className="p-3">
        {wishlistProducts.length === 0 ? (
          <div className="text-center py-4 text-slate-500">
            <Heart size={36} className="mb-2 opacity-40 mx-auto" />
            <p className="mb-0 small">Aucun article enregistré dans vos favoris pour le moment.</p>
          </div>
        ) : (
          <ListGroup variant="flush">
            {wishlistProducts.map((item) => (
              <ListGroup.Item
                key={item.id}
                className="d-flex align-items-center gap-3 px-1 py-3"
              >
                <ProductImagePlaceholder
                  label={item.nom}
                  src={item.image}
                  className="rounded-2 border shrink-0"
                  iconSize={20}
                  style={{ width: '56px', height: '56px' }}
                />
                <div className="flex-grow-1 min-w-0">
                  <div className="fw-semibold small text-slate-900 text-truncate">{item.nom}</div>
                  <div className="small tv-tabular fw-bold tv-accent-text">
                    {item.prixTnd.toFixed(2)} DT
                  </div>
                </div>
                <div className="d-flex align-items-center gap-2 shrink-0">
                  <Button
                    size="sm"
                    disabled={item.stock <= 0}
                    onClick={() => onAddToCart(item)}
                    className="btn-tv-primary d-inline-flex align-items-center gap-1"
                  >
                    <ShoppingBag size={14} />
                    <span>Panier</span>
                  </Button>
                  <Button
                    variant="outline-secondary"
                    size="sm"
                    onClick={() => onRemoveWishlist(item.id)}
                    aria-label="Retirer des favoris"
                  >
                    <Trash2 size={14} />
                  </Button>
                </div>
              </ListGroup.Item>
            ))}
          </ListGroup>
        )}
      </Modal.Body>
    </Modal>
  );
}
