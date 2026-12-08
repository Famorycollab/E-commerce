// Composant FloatingQuickActions : bouton flottant d'accès rapide (Quiz, Roue, Comparateur, Mode sombre)
import React, { useState } from 'react';
import { Button, Badge } from 'react-bootstrap';
import {
  Sparkles,
  GraduationCap,
  HelpCircle,
  GitCompareArrows,
  Moon,
  Sun,
  X,
  Plus,
} from 'lucide-react';

/**
 * ============================================================================
 * COMPOSANT : FloatingQuickActions (Menu d'Actions Rapides Flottant)
 * ============================================================================
 * Permet un accès instantané et très interactif aux fonctionnalités phares
 * du projet pour impressionner lors de la démonstration / soutenance :
 * - Dossier de Présentation ISG-Sousse (Famory Toure - 3LIG)
 * - Quiz Interactif de Recommandation
 * - Roue Promo de la Fortune
 * - Comparateur de produits
 * - Mode Sombre
 */
export function FloatingQuickActions({
  onOpenStudentGuide,
  onOpenQuiz,
  onOpenPromoWheel,
  onOpenCompare,
  compareCount = 0,
  darkMode,
  onToggleDarkMode,
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className="position-fixed d-flex flex-column align-items-end"
      style={{
        bottom: '84px',
        right: '20px',
        zIndex: 1040,
      }}
    >
      {/* Liste d'actions dépliables */}
      {isOpen && (
        <div className="d-flex flex-column align-items-end gap-2 mb-2 animate__animated animate__fadeInUp">
          {/* Action 1 : Quiz Conseil */}
          <Button
            variant="light"
            size="sm"
            onClick={() => {
              onOpenQuiz();
              setIsOpen(false);
            }}
            className="d-flex align-items-center gap-2 shadow-md px-3 py-2 rounded-pill border bg-white text-slate-800"
            title="Assistant interactif de recommandation"
          >
            <HelpCircle size={16} className="tv-accent-text" />
            <span>🎯 Trouver mon produit (Quiz)</span>
          </Button>

          {/* Action 2 : Roue de la Fortune Promo */}
          <Button
            variant="light"
            size="sm"
            onClick={() => {
              onOpenPromoWheel();
              setIsOpen(false);
            }}
            className="d-flex align-items-center gap-2 shadow-md px-3 py-2 rounded-pill border bg-white text-slate-800"
            title="Faire tourner la roue pour gagner un coupon"
          >
            <Sparkles size={16} className="text-warning" />
            <span>🎡 Roue des Promos</span>
          </Button>

          {/* Action 3 : Comparateur */}
          <Button
            variant="light"
            size="sm"
            onClick={() => {
              onOpenCompare();
              setIsOpen(false);
            }}
            className="d-flex align-items-center gap-2 shadow-md px-3 py-2 rounded-pill border bg-white text-slate-800"
            title="Comparer les produits sélectionnés"
          >
            <GitCompareArrows size={16} className="text-primary" />
            <span>⚖️ Comparateur</span>
            {compareCount > 0 && (
              <Badge bg="warning" text="dark" pill className="ms-1">
                {compareCount}
              </Badge>
            )}
          </Button>

          {/* Action 4 : Mode Sombre */}
          <Button
            variant="light"
            size="sm"
            onClick={onToggleDarkMode}
            className="d-flex align-items-center gap-2 shadow-md px-3 py-2 rounded-pill border bg-white text-slate-800"
            title="Basculer Mode Sombre / Mode Clair"
          >
            {darkMode ? <Sun size={16} className="text-warning" /> : <Moon size={16} className="text-slate-600" />}
            <span>{darkMode ? 'Mode Clair' : 'Mode Sombre'}</span>
          </Button>
        </div>
      )}

      {/* Bouton déclencheur principal (Speed Dial) */}
      <Button
        onClick={() => setIsOpen((prev) => !prev)}
        className="rounded-circle shadow-lg d-flex align-items-center justify-content-center p-0 text-white border-0"
        style={{
          width: '50px',
          height: '50px',
          backgroundColor: isOpen ? '#e11d48' : 'var(--tv-accent)',
          transition: 'all 0.25s ease',
          boxShadow: '0 8px 24px rgba(225, 29, 72, 0.45)',
        }}
        aria-label="Actions rapides interactives"
        title={isOpen ? 'Fermer le menu rapide' : 'Ouvrir les fonctionnalités interactives'}
      >
        {isOpen ? <X size={24} /> : <Sparkles size={24} />}
      </Button>
    </div>
  );
}
