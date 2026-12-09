// Composant CartDrawer : tiroir latéral du panier avec calcul du total et code promo
import React, { useState } from 'react';
import {
  Offcanvas,
  Button,
  Form,
  Alert,
  ProgressBar,
  Row,
  Col,
  InputGroup,
  Badge,
} from 'react-bootstrap';
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  CheckCircle2,
  Truck,
  ArrowLeft,
  Tag,
  Check,
  Printer,
} from 'lucide-react';
import { ProductImagePlaceholder } from './ProductImagePlaceholder.jsx';
import {
  FREE_SHIPPING_THRESHOLD_TND,
  STANDARD_SHIPPING_FEE_TND,
  TUNISIAN_GOVERNORATES,
} from '../data/initialProducts.js';

// Déclaration du composant fonctionnel avec ses props
export function CartDrawer({
  show,
  cart,
  appliedCoupon,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onOrderSuccess,
  onApplyCoupon,
  onOpenInvoice,
}) {
  // État local React (useState)
  const [step, setStep] = useState('cart');
  // État local React (useState)
  const [clientNom, setClientNom] = useState('');
  // État local React (useState)
  const [telephone, setTelephone] = useState('');
  // État local React (useState)
  const [gouvernorat, setGouvernorat] = useState('Sousse');
  // État local React (useState)
  const [adresse, setAdresse] = useState('');
  // État local React (useState)
  const [codePostal, setCodePostal] = useState('4000');
  // État local React (useState)
  const [notes, setNotes] = useState('');
  // État local React (useState)
  const [inputCouponCode, setInputCouponCode] = useState('');
  // État local React (useState)
  const [couponFeedback, setCouponFeedback] = useState(null);
  // État local React (useState)
  const [submitting, setSubmitting] = useState(false);
  // État local React (useState)
  const [errorMsg, setErrorMsg] = useState(null);
  // État local React (useState)
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  // Calcul du sous-total
  const subtotal = cart.reduce(
    (sum, item) => sum + item.product.prixTnd * item.quantite,
    0
  );

  // Calcul de la remise éventuelle
  let discountAmount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.code === 'ISG20') {
      discountAmount = (subtotal * 20) / 100;
    } else if (appliedCoupon.code === 'TOUREVAPE10') {
      discountAmount = (subtotal * 10) / 100;
    } else if (appliedCoupon.code === 'LIVRAISON_FREE') {
      discountAmount = STANDARD_SHIPPING_FEE_TND;
    }
  }

  const isFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD_TND || appliedCoupon?.code === 'LIVRAISON_FREE';
  const shippingFee = cart.length === 0 || isFreeShipping ? 0 : STANDARD_SHIPPING_FEE_TND;
  const total = Math.max(0, subtotal - discountAmount + shippingFee);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD_TND - subtotal);
  const shippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD_TND) * 100);

  // Gestionnaire d'événement (handleClose)
  const handleClose = () => {
    if (step === 'confirmed') {
      setStep('cart');
      setConfirmedOrder(null);
    }
    setErrorMsg(null);
    onClose();
  };

  // Gestionnaire d'événement (handleApplyCoupon)
  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const clean = inputCouponCode.trim().toUpperCase();
    if (clean === 'ISG20') {
      onApplyCoupon({ code: 'ISG20', reduction: 20, description: '-20% Réduction Spéciale Étudiant ISG' });
      setCouponFeedback('Code ISG20 appliqué (-20%) !');
    } else if (clean === 'TOUREVAPE10') {
      onApplyCoupon({ code: 'TOUREVAPE10', reduction: 10, description: '-10% de réduction' });
      setCouponFeedback('Code TOUREVAPE10 appliqué (-10%) !');
    } else if (clean === 'LIVRAISON_FREE') {
      onApplyCoupon({ code: 'LIVRAISON_FREE', reduction: 8, description: 'Livraison gratuite' });
      setCouponFeedback('Livraison offerte !');
    } else {
      setCouponFeedback('Code promo invalide. Essayez ISG20 ou TOUREVAPE10.');
    }
  };

  // Gestionnaire d'événement (handleSubmitOrder)
  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
  // Requête HTTP asynchrone vers l'API Express (fetch)
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientNom,
          telephone,
          gouvernorat,
          adresse,
          codePostal,
          notes,
          articles: cart.map((item) => ({
            productId: item.product.id,
            nom: item.product.nom,
            prixTnd: item.product.prixTnd,
            quantite: item.quantite,
          })),
        }),
      });

      let finalOrder = null;
      if (response.ok) {
        const data = await response.json();
        finalOrder = data.order;
        if (Array.isArray(data.products)) {
          onOrderSuccess(data.products);
        }
      } else {
        // Enregistrement hors-ligne démo
        finalOrder = {
          id: `ord-${Date.now()}`,
          numeroSuivi: `BIW-2026-${Math.floor(1000 + Math.random() * 9000)}`,
          clientNom,
          telephone,
          gouvernorat,
          adresse,
          codePostal,
          notes,
          totalTnd: total,
          articles: cart.map((i) => ({
            productId: i.product.id,
            nom: i.product.nom,
            prixTnd: i.product.prixTnd,
            quantite: i.quantite,
          })),
          statut: 'En cours de préparation',
          modePaiement: 'Paiement à la livraison (Espèces)',
          dateCreation: new Date().toISOString(),
        };
      }

      // Sauvegarde immédiate dans le localStorage pour le tableau de bord admin & suivi client
      try {
  // Persistance locale dans le navigateur (localStorage)
        const existingOrders = JSON.parse(localStorage.getItem('tourevape_orders') || '[]');
  // Persistance locale dans le navigateur (localStorage)
        localStorage.setItem('tourevape_orders', JSON.stringify([finalOrder, ...existingOrders]));
      } catch {
        // ignore
      }

      setConfirmedOrder(finalOrder);
      onClearCart();
      setStep('confirmed');
    } catch (err) {
      // Fallback local complet
      const fallbackOrder = {
        id: `ord-${Date.now()}`,
        numeroSuivi: `BIW-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        clientNom,
        telephone,
        gouvernorat,
        adresse,
        codePostal,
        notes,
        totalTnd: total,
        articles: cart.map((i) => ({
          productId: i.product.id,
          nom: i.product.nom,
          prixTnd: i.product.prixTnd,
          quantite: i.quantite,
        })),
        statut: 'En cours de préparation',
        modePaiement: 'Paiement à la livraison (Espèces)',
        dateCreation: new Date().toISOString(),
      };

      try {
  // Persistance locale dans le navigateur (localStorage)
        const existingOrders = JSON.parse(localStorage.getItem('tourevape_orders') || '[]');
  // Persistance locale dans le navigateur (localStorage)
        localStorage.setItem('tourevape_orders', JSON.stringify([fallbackOrder, ...existingOrders]));
      } catch {
        // ignore
      }

      setConfirmedOrder(fallbackOrder);
      onClearCart();
      setStep('confirmed');
    } finally {
      setSubmitting(false);
    }
  };

  // Rendu JSX du composant
  return (
    <Offcanvas show={show} onHide={handleClose} placement="end" style={{ width: '450px', maxWidth: '100vw' }}>
      <Offcanvas.Header closeButton className="border-bottom border-slate-200">
        <Offcanvas.Title className="fw-bold d-flex align-items-center gap-2 text-slate-900">
          <ShoppingBag size={20} className="tv-accent-text" />
          <span>
            {step === 'cart'
              ? `Votre Panier (${cart.reduce((s, i) => s + i.quantite, 0)})`
              : step === 'checkout'
                ? 'Livraison & Paiement'
                : 'Commande Confirmée'}
          </span>
        </Offcanvas.Title>
      </Offcanvas.Header>

      <Offcanvas.Body className="d-flex flex-column p-3">
        {step === 'confirmed' && confirmedOrder ? (
          <div className="my-auto text-center p-3">
            <CheckCircle2 size={52} className="text-success mb-3 mx-auto" />
            <h4 className="fw-bold text-slate-900 mb-1">Merci {confirmedOrder.clientNom} !</h4>
            <p className="small text-slate-600 mb-3">
              Votre commande <strong>{confirmedOrder.numeroSuivi}</strong> est enregistrée.
            </p>

            <Alert variant="light" className="border text-start small">
              <div className="d-flex justify-content-between mb-1">
                <span className="text-slate-500">Statut :</span>
                <span className="fw-semibold text-success">{confirmedOrder.statut}</span>
              </div>
              <div className="d-flex justify-content-between mb-1">
                <span className="text-slate-500">Mode de paiement :</span>
                <span className="fw-semibold">{confirmedOrder.modePaiement}</span>
              </div>
              <div className="d-flex justify-content-between mb-1">
                <span className="text-slate-500">Destination :</span>
                <span className="fw-semibold">
                  {confirmedOrder.gouvernorat} ({confirmedOrder.codePostal})
                </span>
              </div>
              <div className="d-flex justify-content-between border-top pt-2 mt-2">
                <span className="fw-bold">Total à payer au livreur :</span>
                <span className="fw-bold tv-tabular tv-accent-text">
                  {confirmedOrder.totalTnd.toFixed(2)} DT
                </span>
              </div>
            </Alert>

            {onOpenInvoice && (
              <Button
                variant="outline-primary"
                className="w-100 mb-2 d-inline-flex align-items-center justify-content-center gap-2"
                onClick={() => onOpenInvoice(confirmedOrder)}
              >
                <Printer size={16} />
                <span>Imprimer la Facture / Bon de Commande</span>
              </Button>
            )}

            <Button className="btn-tv-primary w-100" onClick={handleClose}>
              Continuer mes achats
            </Button>
          </div>
        ) : cart.length === 0 ? (
          <div className="my-auto text-center p-4">
            <ShoppingBag size={44} className="text-slate-300 mb-3 mx-auto" />
            <h5 className="fw-bold text-slate-800">Votre panier est vide</h5>
            <p className="small text-slate-500 mb-4">
              Ajoutez des pods, mods ou e-liquides pour profiter de la livraison rapide en 24h–48h.
            </p>
            <Button className="btn-tv-primary" onClick={handleClose}>
              Parcourir la boutique
            </Button>
          </div>
        ) : step === 'cart' ? (
          <>
            <div className="bg-slate-50 border border-slate-200 rounded-3 p-3 mb-3">
              <div className="d-flex align-items-center gap-2 small fw-medium text-slate-700 mb-2">
                <Truck size={16} className="tv-accent-text shrink-0" />
                {isFreeShipping ? (
                  <span className="text-success fw-semibold">
                    Félicitations ! Vous bénéficiez de la livraison gratuite.
                  </span>
                ) : (
                  <span>
                    Plus que <strong className="tv-tabular">{remainingForFreeShipping.toFixed(2)} DT</strong>{' '}
                    pour la livraison gratuite (199 DT).
                  </span>
                )}
              </div>
              <ProgressBar
                now={shippingProgress}
                variant={isFreeShipping ? 'success' : 'warning'}
                style={{ height: '7px' }}
              />
            </div>

            <div className="flex-grow-1 overflow-auto d-flex flex-column gap-3 pe-1">
              {cart.map((item) => (
                <div
                  key={item.product.id}
                  className="d-flex gap-3 pb-3 border-bottom border-slate-200 align-items-center"
                >
                  <ProductImagePlaceholder
                    label={item.product.nom}
                    src={item.product.image}
                    className="rounded-2 border shrink-0"
                    iconSize={24}
                    style={{ width: '68px', height: '68px' }}
                  />
                  <div className="flex-grow-1 min-w-0">
                    <div className="fw-semibold small text-slate-900 text-truncate">
                      {item.product.nom}
                    </div>
                    <div className="small text-slate-500 tv-tabular">
                      {item.product.prixTnd.toFixed(2)} DT / unité
                    </div>

                    <div className="d-flex align-items-center gap-2 mt-2">
                      <Button
                        variant="light"
                        size="sm"
                        className="border p-1"
                        onClick={() => onUpdateQuantity(item.product.id, -1)}
                        aria-label="Diminuer quantité"
                      >
                        <Minus size={13} />
                      </Button>
                      <span className="small fw-bold tv-tabular px-1">{item.quantite}</span>
                      <Button
                        variant="light"
                        size="sm"
                        className="border p-1"
                        disabled={item.quantite >= item.product.stock}
                        onClick={() => onUpdateQuantity(item.product.id, 1)}
                        aria-label="Augmenter quantité"
                      >
                        <Plus size={13} />
                      </Button>
                    </div>
                  </div>

                  <div className="text-end shrink-0">
                    <div className="fw-bold small tv-tabular text-slate-900 mb-2">
                      {(item.product.prixTnd * item.quantite).toFixed(2)} DT
                    </div>
                    <Button
                      variant="link"
                      size="sm"
                      className="text-danger p-0"
                      onClick={() => onRemoveItem(item.product.id)}
                      aria-label={`Retirer ${item.product.nom}`}
                    >
                      <Trash2 size={15} />
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {/* Code Promo interactif */}
            <div className="pt-3 border-top border-slate-200 mt-2">
              <Form onSubmit={handleApplyCoupon} className="mb-2">
                <InputGroup size="sm">
                  <InputGroup.Text className="bg-white">
                    <Tag size={14} className="text-muted" />
                  </InputGroup.Text>
                  <Form.Control
                    placeholder="Code promo (ex: ISG20)"
                    value={inputCouponCode}
                    onChange={(e) => setInputCouponCode(e.target.value)}
                  />
                  <Button variant="outline-secondary" type="submit">
                    Appliquer
                  </Button>
                </InputGroup>
              </Form>
              {couponFeedback && (
                <div className="small text-muted mb-2">{couponFeedback}</div>
              )}
              {appliedCoupon && (
                <Badge bg="success" className="d-flex align-items-center justify-content-between p-2 mb-2">
                  <span>Code actif : {appliedCoupon.code} ({appliedCoupon.description})</span>
                  <Check size={14} />
                </Badge>
              )}
            </div>

            <div className="border-top border-slate-200 pt-2">
              <div className="d-flex justify-content-between small text-slate-600 mb-1">
                <span>Sous-total</span>
                <span className="tv-tabular fw-medium">{subtotal.toFixed(2)} DT</span>
              </div>
              {discountAmount > 0 && (
                <div className="d-flex justify-content-between small text-success fw-semibold mb-1">
                  <span>Remise promo ({appliedCoupon?.code})</span>
                  <span className="tv-tabular">-{discountAmount.toFixed(2)} DT</span>
                </div>
              )}
              <div className="d-flex justify-content-between small text-slate-600 mb-2">
                <span>Livraison Tunisie (24h–48h)</span>
                <span className="tv-tabular fw-medium">
                  {shippingFee === 0 ? 'Gratuite' : `${shippingFee.toFixed(2)} DT`}
                </span>
              </div>
              <div className="d-flex justify-content-between fs-5 fw-bold text-slate-900 mb-3">
                <span>Total TTC</span>
                <span className="tv-tabular tv-accent-text">{total.toFixed(2)} DT</span>
              </div>

              <Button
                className="btn-tv-primary w-100 py-2"
                onClick={() => setStep('checkout')}
              >
                Commander (Paiement à la livraison)
              </Button>
            </div>
          </>
        ) : (
          <Form onSubmit={handleSubmitOrder} className="d-flex flex-column h-100">
            <Button
              variant="link"
              size="sm"
              className="text-slate-600 text-decoration-none p-0 mb-3 align-self-start d-inline-flex align-items-center gap-1"
              onClick={() => setStep('cart')}
            >
              <ArrowLeft size={15} />
              <span>Retour au panier</span>
            </Button>

            {errorMsg && <Alert variant="danger">{errorMsg}</Alert>}

            <Alert variant="warning" className="small py-2 mb-3">
              Mode choisi : <strong>Paiement en espèces à la livraison</strong> (contrôle colis autorisé).
            </Alert>

            <div className="flex-grow-1 overflow-auto pe-1">
              <Form.Group className="mb-3" controlId="cod-nom">
                <Form.Label className="small fw-semibold">Nom et Prénom *</Form.Label>
                <Form.Control
                  required
                  type="text"
                  placeholder="Ex : Ahmed Ben Salem"
                  value={clientNom}
                  onChange={(e) => setClientNom(e.target.value)}
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="cod-tel">
                <Form.Label className="small fw-semibold">Téléphone Tunisie (+216) *</Form.Label>
                <Form.Control
                  required
                  type="tel"
                  placeholder="Ex : 52 408 804"
                  value={telephone}
                  onChange={(e) => setTelephone(e.target.value)}
                />
              </Form.Group>

              <Row className="g-2 mb-3">
                <Col xs={7}>
                  <Form.Group controlId="cod-gouv">
                    <Form.Label className="small fw-semibold">Gouvernorat *</Form.Label>
                    <Form.Select
                      value={gouvernorat}
                      onChange={(e) => setGouvernorat(e.target.value)}
                    >
                      {TUNISIAN_GOVERNORATES.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col xs={5}>
                  <Form.Group controlId="cod-cp">
                    <Form.Label className="small fw-semibold">Code postal</Form.Label>
                    <Form.Control
                      type="text"
                      value={codePostal}
                      onChange={(e) => setCodePostal(e.target.value)}
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-3" controlId="cod-adresse">
                <Form.Label className="small fw-semibold">Adresse complète *</Form.Label>
                <Form.Control
                  required
                  as="textarea"
                  rows={2}
                  placeholder="Rue, immeuble, repère..."
                  value={adresse}
                  onChange={(e) => setAdresse(e.target.value)}
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="cod-notes">
                <Form.Label className="small fw-semibold">Note au livreur (optionnel)</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Appeler avant passage..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </Form.Group>
            </div>

            <div className="border-top border-slate-200 pt-3 mt-2">
              <div className="d-flex justify-content-between fw-bold mb-3">
                <span>Montant à payer à la réception :</span>
                <span className="tv-tabular tv-accent-text">{total.toFixed(2)} DT</span>
              </div>
              <Button
                type="submit"
                disabled={submitting}
                className="btn-tv-primary w-100 py-2"
              >
                {submitting ? 'Validation en cours...' : 'Confirmer ma commande'}
              </Button>
            </div>
          </Form>
        )}
      </Offcanvas.Body>
    </Offcanvas>
  );
}
