// Composant VapeQuizModal : quiz interactif pour recommander un produit selon le budget
import React, { useState } from 'react';
import { Card, Button, Form, ProgressBar, Badge } from 'react-bootstrap';
import { HelpCircle, Sparkles, ArrowRight, RotateCcw, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProductImagePlaceholder } from './ProductImagePlaceholder.jsx';

const QUESTIONS = [
  {
    id: 1,
    titre: 'Quel est votre niveau d’expérience dans la vape ?',
    options: [
      { label: 'Débutant (je cherche la simplicité)', cat: 'Vape & E-cigarettes', maxPrice: 160 },
      { label: 'Intermédiaire (autonomie et saveur)', cat: 'Vape & E-cigarettes', maxPrice: 200 },
      { label: 'Expert / Passionné (gros nuages et puissance)', cat: 'Vape & E-cigarettes', maxPrice: 300 },
    ],
  },
  {
    id: 2,
    titre: 'Quel équipement recherchez-vous ?',
    options: [
      { label: 'Pods simples et compacts', cat: 'Vape & E-cigarettes', keyword: 'Pod' },
      { label: 'Box et kit avec clearomiseur', cat: 'Vape & E-cigarettes', keyword: 'Box' },
      { label: 'Résistances et accessoires', cat: 'Vape & E-cigarettes', keyword: 'résistances' },
    ],
  },
  {
    id: 3,
    titre: 'Quel est votre budget maximal ?',
    options: [
      { label: 'Moins de 60 DT (accessoire)', maxBudget: 60 },
      { label: 'Entre 60 DT et 150 DT (équipement compact)', maxBudget: 150 },
      { label: 'Plus de 150 DT (équipement premium)', maxBudget: 300 },
    ],
  },
];

// Déclaration du composant fonctionnel avec ses props
export function VapeQuizModal({ show, products, onClose, onAddToCart, onViewDetail }) {
  // État local React (useState)
  const [currentStep, setCurrentStep] = useState(0);
  // État local React (useState)
  const [answers, setAnswers] = useState({});
  // État local React (useState)
  const [recommendation, setRecommendation] = useState(null);

  if (!show) return null;

  // Gestionnaire d'événement (handleSelectOption)
  const handleSelectOption = (qIndex, option) => {
    const nextAnswers = { ...answers, [qIndex]: option };
    setAnswers(nextAnswers);

    if (currentStep < QUESTIONS.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      // Calcul du produit recommandé
      const targetCat = nextAnswers[0]?.cat || 'Vape & E-cigarettes';
      const maxBudget = nextAnswers[2]?.maxBudget || 250;

      let matched = products.find(
        (p) => p.categorie === targetCat && p.prixTnd <= maxBudget && p.stock > 0
      );

      if (!matched) {
        matched = products.find((p) => p.stock > 0) || products[0];
      }

      setRecommendation(matched);
      setCurrentStep(QUESTIONS.length);
    }
  };

  // Gestionnaire d'événement (handleRestart)
  const handleRestart = () => {
    setCurrentStep(0);
    setAnswers({});
    setRecommendation(null);
  };

  const progress = Math.min(100, (currentStep / QUESTIONS.length) * 100);

  // Rendu JSX du composant
  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
      style={{ backgroundColor: 'rgba(15, 23, 42, 0.75)', zIndex: 1090, backdropFilter: 'blur(4px)' }}
    >
      <Card className="border-0 rounded-4 shadow-2xl p-4 bg-white" style={{ maxWidth: '480px', width: '92%' }}>
        <div className="d-flex align-items-center justify-content-between mb-3">
          <div className="d-flex align-items-center gap-2">
            <HelpCircle size={20} className="tv-accent-text" />
            <h3 className="h6 fw-bold text-slate-900 m-0">Guide Conseil Personnalisé</h3>
          </div>
          <Button variant="link" className="p-0 text-slate-400 hover:text-slate-600 text-decoration-none" onClick={onClose}>
            ✕
          </Button>
        </div>

        {currentStep < QUESTIONS.length ? (
          <>
            <ProgressBar now={progress} variant="warning" className="mb-3" style={{ height: '6px' }} />
            <div className="small text-slate-500 mb-1">
              Question {currentStep + 1} sur {QUESTIONS.length}
            </div>
            <h4 className="fs-6 fw-bold text-slate-900 mb-3">
              {QUESTIONS[currentStep].titre}
            </h4>

            <div className="d-flex flex-column gap-2 mb-4">
              {QUESTIONS[currentStep].options.map((option, idx) => (
                <Button
                  key={idx}
                  variant="light"
                  className="btn-tv-outline text-start p-3 small d-flex align-items-center justify-content-between"
                  onClick={() => handleSelectOption(currentStep, option)}
                >
                  <span>{option.label}</span>
                  <ArrowRight size={14} className="text-slate-400" />
                </Button>
              ))}
            </div>
          </>
        ) : recommendation ? (
          <div className="text-center py-2">
            <CheckCircle2 size={44} className="text-success mx-auto mb-2" />
            <h4 className="h5 fw-bold text-slate-900 mb-1">Votre Profil est Établi !</h4>
            <p className="small text-slate-500 mb-3">
              Selon vos préférences, voici l'équipement idéalement adapté :
            </p>

            <div className="border border-slate-200 rounded-3 p-3 bg-slate-50 mb-3 text-start d-flex gap-3 align-items-center">
              <ProductImagePlaceholder
                label={recommendation.nom}
                src={recommendation.image}
                className="rounded-2 border bg-white"
                iconSize={22}
                style={{ width: '64px', height: '64px' }}
              />
              <div className="flex-grow-1 min-w-0">
                <div className="small text-muted">{recommendation.categorie} · {recommendation.marque}</div>
                <div className="fw-bold text-slate-900 text-truncate">{recommendation.nom}</div>
                <div className="fw-bold tv-accent-text tv-tabular">{recommendation.prixTnd.toFixed(2)} DT</div>
              </div>
            </div>

            <div className="d-flex gap-2">
              <Button
                className="btn-tv-primary flex-grow-1 py-2"
                onClick={() => {
                  onAddToCart(recommendation);
                  onClose();
                }}
              >
                Ajouter au panier
              </Button>
              <Button
                variant="light"
                className="btn-tv-outline px-3"
                onClick={() => {
                  onViewDetail(recommendation);
                  onClose();
                }}
              >
                Détails
              </Button>
            </div>

            <Button variant="link" className="small text-slate-500 mt-2 text-decoration-none" onClick={handleRestart}>
              <RotateCcw size={13} className="me-1" />
              Recommencer le questionnaire
            </Button>
          </div>
        ) : null}
      </Card>
    </div>
  );
}
