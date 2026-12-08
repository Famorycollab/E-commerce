// Composant MyTekFooter : pied de page du magasin avec liens et engagements
import React, { useState, useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  Clock,
  MapPin,
  ShieldCheck,
  CreditCard,
  Truck,
  ArrowUp,
  MessageCircle,
  ChevronRight,
  GraduationCap,
} from 'lucide-react';

/**
 * ============================================================================
 * COMPOSANT : MyTekFooter (Footer Officiel 4 Colonnes Style MyTek & Biwex)
 * ============================================================================
 * Reproduction exacte du footer de http://127.0.0.1:5000 :
 * - 4 colonnes d'informations officielles
 * - Bouton flottant WhatsApp avec bulle d'aide
 * - Bouton retour en haut fluide
 * - Identification académique pour la soutenance ISG-Sousse
 */
export function MyTekFooter() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="footer-mytek text-white mt-5 pt-5 pb-3" style={{ background: '#1d252c' }}>
        <Container fluid="xl">
          <Row className="g-4 mb-4">
            {/* Colonne 1 : Biwex Tunisie & Service Client */}
            <Col lg={3} sm={6}>
              <div className="d-flex align-items-center gap-2 mb-3">
                <img
                  src="/src/assets/images/logo.svg"
                  alt="Biwex Store"
                  height="42"
                  className="bg-white p-1 rounded-2"
                  style={{ maxHeight: '42px', objectFit: 'contain' }}
                />
              </div>
              <p className="text-slate-400 small mb-3" style={{ lineHeight: 1.6, fontSize: '0.8rem' }}>
                N°1 de la vente en ligne de matériel informatique, high-tech, smartphones et gaming en Tunisie avec
                garanties officielles constructeurs.
              </p>

              <div className="d-flex flex-column gap-2 small text-slate-300" style={{ fontSize: '0.78rem' }}>
                <div className="d-flex align-items-start gap-2">
                  <Phone size={15} className="text-danger mt-1 shrink-0" />
                  <div>
                    <span className="text-muted d-block" style={{ fontSize: '0.7rem' }}>Service Client :</span>
                    <strong className="text-white">(+216) 36 360 000 / 54 360 846</strong>
                  </div>
                </div>
                <div className="d-flex align-items-start gap-2">
                  <Mail size={15} className="text-danger mt-1 shrink-0" />
                  <div>
                    <span className="text-muted d-block" style={{ fontSize: '0.7rem' }}>Email Commercial :</span>
                    <strong className="text-white">contact@biwex.tn</strong>
                  </div>
                </div>
                <div className="d-flex align-items-start gap-2">
                  <Clock size={15} className="text-danger mt-1 shrink-0" />
                  <div>
                    <span className="text-muted d-block" style={{ fontSize: '0.7rem' }}>Horaires d'ouverture :</span>
                    <strong className="text-white">Lundi au Samedi : 08h00 - 19h30</strong>
                  </div>
                </div>
              </div>
            </Col>

            {/* Colonne 2 : Nos Showrooms en Tunisie */}
            <Col lg={3} sm={6}>
              <h4 className="fw-bold fs-6 mb-3 text-white d-flex align-items-center gap-1.5" style={{ letterSpacing: '0.5px' }}>
                <MapPin size={16} className="text-danger" />
                NOS MAGASINS EN TUNISIE
              </h4>
              <ul className="list-unstyled m-0 text-slate-400 small d-flex flex-column gap-1.5" style={{ fontSize: '0.78rem' }}>
                <li>📍 <strong>Tunis (Charguia 2)</strong> : 14 Rue des Entrepreneurs</li>
                <li>📍 <strong>Tunis (Centre-Ville)</strong> : Avenue Habib Bourguiba</li>
                <li>📍 <strong>Ariana (Ennasr 2)</strong> : Avenue Hédi Nouira</li>
                <li>📍 <strong>Sousse (Khezama)</strong> : Boulevard 14 Janvier</li>
                <li>📍 <strong>Sfax (Route Téniour)</strong> : Km 1.5, Ceinture</li>
                <li>📍 <strong>Nabeul</strong> : Avenue Habib Thameur</li>
              </ul>
            </Col>

            {/* Colonne 3 : Service Client & SAV */}
            <Col lg={3} sm={6}>
              <h4 className="fw-bold fs-6 mb-3 text-white d-flex align-items-center gap-1.5" style={{ letterSpacing: '0.5px' }}>
                <ShieldCheck size={16} className="text-danger" />
                SERVICE CLIENT & AIDE
              </h4>
              <ul className="list-unstyled m-0 text-slate-400 small d-flex flex-column gap-2" style={{ fontSize: '0.8rem' }}>
                <li>
                  <Link to="/commandes" className="text-slate-300 text-decoration-none hover:text-white d-inline-flex align-items-center gap-1">
                    <ChevronRight size={13} className="text-danger" /> Suivre ma commande en direct
                  </Link>
                </li>
                <li>
                  <Link to="/catalogue" className="text-slate-300 text-decoration-none hover:text-white d-inline-flex align-items-center gap-1">
                    <ChevronRight size={13} className="text-danger" /> Modalités de livraison (24-48h)
                  </Link>
                </li>
                <li>
                  <Link to="/statistiques" className="text-slate-300 text-decoration-none hover:text-white d-inline-flex align-items-center gap-1">
                    <ChevronRight size={13} className="text-danger" /> Statistiques & Performance
                  </Link>
                </li>
                <li>
                  <span className="text-slate-300 d-inline-flex align-items-center gap-1">
                    <ChevronRight size={13} className="text-danger" /> Garanties officielles constructeurs
                  </span>
                </li>
                <li>
                  <span className="text-slate-300 d-inline-flex align-items-center gap-1">
                    <ChevronRight size={13} className="text-danger" /> Paiement à la livraison & Facilités
                  </span>
                </li>
              </ul>
            </Col>

            {/* Colonne 4 : Paiement & Confiance */}
            <Col lg={3} sm={6}>
              <h4 className="fw-bold fs-6 mb-3 text-white d-flex align-items-center gap-1.5" style={{ letterSpacing: '0.5px' }}>
                <CreditCard size={16} className="text-danger" />
                PAIEMENT & SÉCURITÉ
              </h4>
              <p className="text-slate-400 small mb-2" style={{ fontSize: '0.78rem', lineHeight: 1.5 }}>
                Réglez vos achats en toute confiance avec nos options flexibles :
              </p>

              <div className="d-flex flex-wrap gap-1.5 mb-3">
                <span className="badge bg-dark border text-slate-200 py-1 px-2" style={{ fontSize: '0.7rem' }}>
                  💵 Cash à la livraison
                </span>
                <span className="badge bg-dark border text-slate-200 py-1 px-2" style={{ fontSize: '0.7rem' }}>
                  💳 Carte Bancaire
                </span>
                <span className="badge bg-dark border text-slate-200 py-1 px-2" style={{ fontSize: '0.7rem' }}>
                  🏦 Virement Bancaire
                </span>
                <span className="badge bg-dark border text-slate-200 py-1 px-2" style={{ fontSize: '0.7rem' }}>
                  🧾 Chèque certifié
                </span>
              </div>

              <div>
                <a
                  href="https://wa.me/21654360846?text=Bonjour%20Biwex%20Store,%20je%20souhaite%20commander%20directement"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-sm btn-success w-100 fw-bold d-inline-flex align-items-center justify-content-center gap-1.5 py-2 shadow-xs"
                  style={{ fontSize: '0.75rem', background: '#22c55e', border: 'none' }}
                >
                  <MessageCircle size={15} />
                  Commander directement par WhatsApp
                </a>
              </div>
            </Col>
          </Row>

          {/* ── FOOTER BOTTOM STYLE SITE RÉEL ── */}
          <div className="pt-3 border-top border-slate-700 d-flex flex-wrap align-items-center justify-content-between gap-3 small text-slate-400"
               style={{ fontSize: '0.75rem' }}>
            <div>
              © 2026 <strong>Biwex Store Tunisie</strong> (biwex.tn) — Tous droits réservés. Vente en ligne Matériel Informatique & High-Tech en Tunisie.
            </div>

            <div className="d-flex flex-wrap align-items-center gap-2">
              <span className="badge bg-secondary py-1 px-2">🔒 Paiement 100% Sécurisé</span>
              <span className="badge bg-secondary py-1 px-2">✓ Produits Neufs & Garantis</span>
              <span className="badge bg-secondary py-1 px-2">⚡ Expédition Express 24/48H</span>
            </div>
          </div>
        </Container>
      </footer>

      {/* ── BOUTON WHATSAPP FLOTTANT STYLE MYTEK ── */}
      <a
        href="https://wa.me/21654360846?text=Bonjour%20Biwex%20Store,%20je%20souhaite%20commander%20ou%20avoir%20des%20renseignements"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contacter sur WhatsApp"
        className="position-fixed d-flex align-items-center gap-2 text-decoration-none"
        style={{
          bottom: '24px',
          right: '24px',
          zIndex: 1040,
        }}
      >
        <div
          className="bg-white text-dark rounded-pill shadow-md py-1 px-3 d-none d-md-block border"
          style={{ fontSize: '0.78rem', fontWeight: 600 }}
        >
          Besoin d'aide ? <strong className="text-success">Écrivez-nous !</strong>
        </div>
        <div
          className="rounded-circle d-flex align-items-center justify-content-center text-white shadow-lg"
          style={{
            width: '54px',
            height: '54px',
            backgroundColor: '#22c55e',
            transition: 'transform 0.2s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.1)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        >
          <MessageCircle size={30} />
        </div>
      </a>

      {/* ── BOUTON RETOUR EN HAUT ── */}
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Retour en haut"
          className="position-fixed btn btn-danger rounded-circle d-flex align-items-center justify-content-center shadow-lg"
          style={{
            bottom: '88px',
            right: '28px',
            width: '42px',
            height: '42px',
            zIndex: 1039,
            background: 'var(--mytek-red, #e01e22)',
            border: 'none',
          }}
        >
          <ArrowUp size={20} />
        </button>
      )}
    </>
  );
}
