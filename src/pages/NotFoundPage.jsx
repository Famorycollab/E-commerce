// Fichier NotFoundPage.jsx : module de l'application E-Commerce React (3LIG ISG-Sousse)
import React from 'react';
import { Container, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { SearchX, Home, ShoppingBag } from 'lucide-react';

// Page 404 : affichée quand l'utilisateur tape une URL qui n'existe pas
export function NotFoundPage() {
  return (
    <Container fluid="xl" className="py-5">
      <div className="text-center py-5">
        <div
          className="d-inline-flex align-items-center justify-content-center rounded-circle mb-4"
          style={{
            width: '100px',
            height: '100px',
            backgroundColor: 'var(--tv-accent-soft)',
          }}
        >
          <SearchX size={48} className="tv-accent-text" />
        </div>

        <h1 className="display-1 fw-bold text-slate-900 mb-2" style={{ fontSize: '6rem' }}>
          404
        </h1>
        <h2 className="h4 fw-bold text-slate-700 mb-3">Page introuvable</h2>
        <p className="text-slate-500 mb-4" style={{ maxWidth: '42ch', margin: '0 auto' }}>
          Oups ! La page que vous cherchez n'existe pas ou a été déplacée.
          Vérifiez l'URL ou retournez à la boutique ToureVape.
        </p>

        <div className="d-flex flex-wrap align-items-center justify-content-center gap-3">
          <Button
            as={Link}
            to="/"
            className="btn-tv-primary d-inline-flex align-items-center gap-2 px-4 py-2"
          >
            <Home size={18} />
            <span>Retour à l'accueil</span>
          </Button>
          <Button
            as={Link}
            to="/catalogue"
            variant="light"
            className="btn-tv-outline d-inline-flex align-items-center gap-2 px-4 py-2"
          >
            <ShoppingBag size={18} />
            <span>Voir le catalogue</span>
          </Button>
        </div>
      </div>
    </Container>
  );
}
