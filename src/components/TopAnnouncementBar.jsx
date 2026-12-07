import React from 'react';
import { Container, Button, Badge } from 'react-bootstrap';
import { GraduationCap, X } from 'lucide-react';

/**
 * ============================================================================
 * COMPOSANT : TopAnnouncementBar
 * ============================================================================
 * Bandeau supérieur universitaire identifiant clairement le projet étudiant :
 * - Étudiant : Famory Toure
 * - Classe : 3LIG (Licence en Informatique de Gestion)
 * - Établissement : ISG-Sousse
 */
export function TopAnnouncementBar({ visible, onDismiss, onOpenStudentGuide }) {
  if (!visible) return null;

  return (
    <div className="tv-announcement-bar py-1.5 border-b border-slate-800">
      <Container fluid="xl" className="d-flex align-items-center justify-content-between gap-2">
        <div className="d-flex flex-wrap align-items-center justify-content-center gap-2 mx-auto text-center">
          <div
            className="d-flex align-items-center gap-1.5 cursor-pointer"
            onClick={onOpenStudentGuide}
            style={{ cursor: onOpenStudentGuide ? 'pointer' : 'default' }}
            title="Cliquez pour consulter le dossier de soutenance complet"
          >
            <GraduationCap size={16} className="text-orange-400 shrink-0" aria-hidden="true" />
            <Badge bg="warning" text="dark" className="fw-bold px-2 py-0.5" style={{ fontSize: '0.7rem' }}>
              ISG-SOUSSE · 3LIG
            </Badge>
          </div>
          <span
            className="text-xs sm:text-sm fw-medium"
            onClick={onOpenStudentGuide}
            style={{ cursor: onOpenStudentGuide ? 'pointer' : 'default' }}
            title="Cliquez pour ouvrir la fiche d'évaluation"
          >
            Mini-Projet Développement Web Avancé · <strong>Famory Toure</strong>
          </span>
          {onOpenStudentGuide && (
            <Button
              variant="link"
              size="sm"
              onClick={onOpenStudentGuide}
              className="p-0 text-warning text-decoration-underline text-xs fw-bold"
            >
              [Voir Fiche Soutenance]
            </Button>
          )}
        </div>
        <Button
          variant="link"
          size="sm"
          onClick={onDismiss}
          aria-label="Fermer l'annonce"
          title="Masquer le bandeau"
          className="text-slate-400 hover:text-white p-0 border-0 d-flex align-items-center"
        >
          <X size={15} />
        </Button>
      </Container>
    </div>
  );
}
