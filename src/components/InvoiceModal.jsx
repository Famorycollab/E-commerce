import React from 'react';
import { Modal, Button, Table, Badge, Row, Col } from 'react-bootstrap';
import { Printer, CheckCircle2, Download, PackageCheck } from 'lucide-react';

/**
 * ============================================================================
 * COMPOSANT : InvoiceModal (Facture & Bon de Livraison Imprimable)
 * ============================================================================
 * Permet au client et à l'administrateur de générer et d'imprimer une facture
 * ou un bon de commande officiel au format conforme aux normes tunisiennes.
 */
export function InvoiceModal({ show, order, onClose }) {
  if (!order) return null;

  const handlePrint = () => {
    window.print();
  };

  const articles = order.articles || [];
  const dateStr = order.dateCreation
    ? new Date(order.dateCreation).toLocaleDateString('fr-TN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    : new Date().toLocaleDateString('fr-TN');

  return (
    <Modal show={show} onHide={onClose} size="lg" centered>
      <Modal.Header closeButton className="border-bottom border-slate-200">
        <Modal.Title className="fs-5 fw-bold text-slate-900 d-flex align-items-center gap-2">
          <PackageCheck size={20} className="text-success" />
          <span>Facture & Bon de Livraison #{order.numeroSuivi || order.id}</span>
        </Modal.Title>
      </Modal.Header>

      <Modal.Body className="p-4" id="printable-invoice">
        {/* Style d'impression dédié */}
        <style>{`
          @media print {
            body * {
              visibility: hidden;
            }
            #printable-invoice, #printable-invoice * {
              visibility: visible;
            }
            #printable-invoice {
              position: absolute;
              left: 0;
              top: 0;
              width: 100%;
              padding: 20px !important;
              background: #ffffff !important;
              color: #000000 !important;
            }
            .no-print {
              display: none !important;
            }
          }
        `}</style>

        {/* En-tête de la facture */}
        <div className="d-flex justify-content-between align-items-start border-bottom pb-4 mb-4">
          <div>
            <div className="d-flex align-items-center gap-2 mb-2">
              <img src="/src/assets/images/logo.svg" alt="Biwex Store" height="34" />
              <span className="fs-3 fw-bold text-slate-900" style={{ fontFamily: 'Cairo, sans-serif' }}>
                BIWEX<span style={{ color: 'var(--mytek-red, #e01e22)' }}>.TN</span>
              </span>
            </div>
            <div className="small text-slate-600">
              N°1 de la Vente en Ligne High-Tech & Informatique en Tunisie
            </div>
            <div className="small text-slate-500">
              Showroom Sousse : Boulevard 14 Janvier, Khezama · Service Commercial : (+216) 36 360 000 / 54 360 846
            </div>
            <div className="small text-muted" style={{ fontSize: '0.72rem' }}>
              MF : 1845720/K/A/M/000 · RC : B241982026 Sousse · TVA : 19%
            </div>
          </div>

          <div className="text-end">
            <Badge bg="success" className="px-3 py-2 mb-2">
              COMMANDE CONFIRMÉE
            </Badge>
            <div className="small text-slate-500">Date d'émission :</div>
            <div className="fw-semibold text-slate-800">{dateStr}</div>
            <div className="small text-slate-500 mt-1">N° Suivi :</div>
            <div className="fw-bold tv-accent-text">{order.numeroSuivi || order.id}</div>
          </div>
        </div>

        {/* Mention académique officielle */}
        <div className="p-2 mb-4 bg-slate-50 border rounded-2 text-center text-xs text-slate-600">
          🎓 Document généré dans le cadre du projet React & Bootstrap à l'<strong>ISG-Sousse (3LIG)</strong> ·
          Développé par <strong>Famory Toure</strong> sous la direction de <strong>Mme Hochlef Neila</strong>.
        </div>

        {/* Informations Client & Livraison */}
        <Row className="g-3 mb-4">
          <Col sm={6}>
            <div className="p-3 bg-light rounded-3 border h-100">
              <div className="small fw-bold text-slate-500 text-uppercase mb-2">
                Destinataire (Client)
              </div>
              <div className="fw-bold text-slate-900 fs-6">{order.clientNom}</div>
              <div className="small text-slate-600">Tél : {order.telephone}</div>
              {order.notes && (
                <div className="small text-muted mt-2 border-top pt-1">
                  <em>Note client :</em> {order.notes}
                </div>
              )}
            </div>
          </Col>

          <Col sm={6}>
            <div className="p-3 bg-light rounded-3 border h-100">
              <div className="small fw-bold text-slate-500 text-uppercase mb-2">
                Adresse de Livraison
              </div>
              <div className="fw-semibold text-slate-800">{order.adresse || 'À domicile'}</div>
              <div className="small text-slate-600">
                {order.codePostal ? `${order.codePostal} ` : ''}
                {order.gouvernorat}, Tunisie
              </div>
              <div className="small text-success mt-2">
                ✓ Paiement en espèces à la livraison (Contre-Remboursement)
              </div>
            </div>
          </Col>
        </Row>

        {/* Détails des articles */}
        <div className="table-responsive mb-4">
          <Table bordered className="align-middle mb-0 small">
            <thead className="table-light">
              <tr>
                <th>Article commandé</th>
                <th className="text-center" style={{ width: '15%' }}>Prix Unit.</th>
                <th className="text-center" style={{ width: '15%' }}>Qté</th>
                <th className="text-end" style={{ width: '20%' }}>Total</th>
              </tr>
            </thead>
            <tbody>
              {articles.length > 0 ? (
                articles.map((art, idx) => (
                  <tr key={idx}>
                    <td className="fw-medium text-slate-900">{art.nom}</td>
                    <td className="text-center">{Number(art.prixTnd).toFixed(2)} DT</td>
                    <td className="text-center">{art.quantite}</td>
                    <td className="text-end fw-bold text-slate-900">
                      {(art.prixTnd * art.quantite).toFixed(2)} DT
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="text-center text-muted py-3">
                    Articles inclus dans le bon de commande.
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        </div>

        {/* Récapitulatif financier */}
        <div className="d-flex justify-content-end mb-4">
          <div style={{ minWidth: '240px' }} className="d-flex flex-column gap-1.5 small">
            <div className="d-flex justify-content-between text-slate-600">
              <span>Mode de règlement :</span>
              <span>Espèces à la livraison</span>
            </div>
            <div className="d-flex justify-content-between text-slate-600">
              <span>Délai d'expédition :</span>
              <span>24h – 48h express</span>
            </div>
            <div className="border-top my-1"></div>
            <div className="d-flex justify-content-between fs-5 fw-bold text-slate-900">
              <span>Total TTC :</span>
              <span className="tv-accent-text">{Number(order.totalTnd).toFixed(2)} DT</span>
            </div>
          </div>
        </div>

        <div className="text-center small text-slate-500 pt-3 border-top">
          Merci pour votre confiance sur <strong>ToureVape</strong> ! Pour toute assistance, contactez le support au +216 29 123 456.
        </div>
      </Modal.Body>

      <Modal.Footer className="border-top border-slate-200 d-flex justify-content-between no-print">
        <Button variant="outline-secondary" onClick={onClose}>
          Fermer
        </Button>
        <Button variant="primary" onClick={handlePrint} className="btn-tv-primary d-inline-flex align-items-center gap-2">
          <Printer size={16} />
          <span>Imprimer la Facture / Sauvegarder en PDF</span>
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
