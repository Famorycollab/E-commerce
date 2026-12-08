// Fichier StoreFooter.jsx : module de l'application E-Commerce React (3LIG ISG-Sousse)
import React from 'react';
import { Container, Row, Col, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ShieldCheck, GraduationCap, BookOpen, Award } from 'lucide-react';

/**
 * ============================================================================
 * COMPOSANT : StoreFooter
 * ============================================================================
 * Pied de page responsive (React-Bootstrap Container, Row, Col).
 * Intègre un bloc académique institutionnel d'identification de l'étudiant
 *  les liens de navigation SPA
 * et les garanties commerciales de la boutique ToureVape.
 */
export function StoreFooter() {
  return (
    <footer className="bg-white border-top border-slate-200 mt-5 pt-5 pb-4 text-slate-600">
      <Container fluid="xl">
        {/* Encart Académique d'Identification de l'Étudiant */}
        <div className="bg-slate-50 border border-slate-200 rounded-3 p-3 mb-4">
          <Row className="align-items-center g-3">
            <Col md={7}>
              <div className="d-flex align-items-center gap-2 mb-1">
                <GraduationCap size={20} className="tv-accent-text shrink-0" />
                <h4 className="h6 fw-bold text-slate-900 m-0">
                  Cadre Pédagogique Universitaire — ISG-Sousse
                </h4>
                <Badge bg="primary" style={{ fontSize: '0.7rem' }}>
                  3LIG 2025/2026
                </Badge>
              </div>
              <p className="small text-slate-600 m-0" style={{ lineHeight: 1.5 }}>
                Mini-Projet Front-End & Full-Stack : <strong>React & Bootstrap</strong> (Développement Web Avancé).<br />
                Réalisé par l'étudiant : <strong className="text-slate-900">Famory Toure</strong> · Sous la direction de : <strong>Mme Hochlef Neila</strong>.
              </p>
            </Col>
            <Col md={5} className="d-flex flex-wrap gap-2 justify-content-md-end">
              <span className="badge bg-white text-slate-700 border d-inline-flex align-items-center gap-1 py-2 px-2.5">
                <BookOpen size={13} className="text-primary" />
                <span>Single Page Application</span>
              </span>
              <span className="badge bg-white text-slate-700 border d-inline-flex align-items-center gap-1 py-2 px-2.5">
                <Award size={13} className="text-warning" />
                <span>React-Bootstrap & Router</span>
              </span>
            </Col>
          </Row>
        </div>

        <Row className="g-4 pb-4 border-bottom border-slate-200">
          {/* Bloc 1 : Présentation de l'enseigne */}
          <Col md={4}>
            <div className="d-flex align-items-center gap-2 mb-3">
              <span
                className="d-inline-flex align-items-center justify-content-center rounded-2 text-white fw-bold shadow-sm"
                style={{
                  width: '32px',
                  height: '32px',
                  backgroundColor: 'var(--tv-accent)',
                  fontSize: '0.9rem',
                }}
              >
                TV
              </span>
              <span className="tv-display fw-bold fs-5 text-slate-900">
                Toure<span className="tv-accent-text">Vape</span>
              </span>
            </div>
            <p className="small mb-3" style={{ maxWidth: '34ch', lineHeight: 1.6 }}>
              Boutique en ligne tunisienne : mobilité électrique, smartphones, maison, cuisine
              et produits de vape. Expédition rapide partout en Tunisie.
            </p>
            <div className="d-flex align-items-center gap-2 small text-slate-700 fw-medium">
              <ShieldCheck size={16} className="text-success shrink-0" />
              <span>Contrôle du colis autorisé avant paiement (COD)</span>
            </div>
          </Col>

          {/* Bloc 2 : Navigation SPA (Liens internes sans rechargement) */}
          <Col xs={6} md={2}>
            <h3 className="h6 fw-bold text-slate-900 mb-3">Navigation</h3>
            <ul className="list-unstyled d-flex flex-column gap-2 small m-0">
              <li>
                <Link to="/" className="text-decoration-none text-slate-600 hover:text-orange-600">
                  Accueil
                </Link>
              </li>
              <li>
                <Link
                  to="/catalogue"
                  className="text-decoration-none text-slate-600 hover:text-orange-600"
                >
                  Catalogue
                </Link>
              </li>
              <li>
                <Link
                  to="/ajouter"
                  className="text-decoration-none text-slate-600 hover:text-orange-600"
                >
                  Ajouter un produit
                </Link>
              </li>
              <li>
                <Link
                  to="/statistiques"
                  className="text-decoration-none text-slate-600 hover:text-orange-600"
                >
                  Statistiques & KPIs
                </Link>
              </li>
            </ul>
          </Col>

          {/* Bloc 3 : Services et politique de livraison */}
          <Col xs={6} md={3}>
            <h3 className="h6 fw-bold text-slate-900 mb-3">Services Clients</h3>
            <ul className="list-unstyled d-flex flex-column gap-2 small m-0">
              <li>Livraison gratuite dès 199 DT</li>
              <li>Frais standard : 8.00 DT</li>
              <li>Paiement à la livraison (Espèces)</li>
              <li>Retour & échange sous 14 jours</li>
            </ul>
          </Col>

          {/* Bloc 4 : Coordonnées locales en Tunisie */}
          <Col md={3}>
            <h3 className="h6 fw-bold text-slate-900 mb-3">Contact Tunisie</h3>
            <ul className="list-unstyled d-flex flex-column gap-2 small m-0">
              <li className="d-flex align-items-start gap-2">
                <MapPin size={15} className="tv-accent-text shrink-0 mt-1" />
                <span>Route Kalâa Sghira Errawabi, 4021 Sousse, Tunisie</span>
              </li>
              <li className="d-flex align-items-center gap-2">
                <Phone size={15} className="tv-accent-text shrink-0" />
                <span className="tv-tabular">+216 52 408 804</span>
              </li>
              <li className="d-flex align-items-center gap-2">
                <Mail size={15} className="tv-accent-text shrink-0" />
                <span>contact@tourevape.tn</span>
              </li>
            </ul>
          </Col>
        </Row>

        {/* Mentions légales & Signature étudiant ISG-Sousse */}
        <div className="d-flex flex-column flex-md-row align-items-center justify-content-between gap-2 pt-3 small text-slate-500">
          <span>
            © 2026 ToureVape · Projet réalisé par <strong>Famory Toure</strong> (3LIG - ISG-Sousse).
          </span>
          <span>Vente strictement réservée aux personnes majeures (18+).</span>
        </div>
      </Container>
    </footer>
  );
}
