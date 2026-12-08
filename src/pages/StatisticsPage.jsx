// Fichier StatisticsPage.jsx : module de l'application E-Commerce React (3LIG ISG-Sousse)
import React, { useMemo, useState } from 'react';
import {
  Container,
  Row,
  Col,
  Card,
  Table,
  ProgressBar,
  Badge,
  Button,
  Alert,
  Form,
} from 'react-bootstrap';
import { Link } from 'react-router-dom';
import {
  TrendingUp,
  Package,
  AlertTriangle,
  Download,
  Clock,
  Tag,
  PieChart,
  Printer,
  Award,
  Zap,
  PlusCircle,
  ClipboardList,
  ShieldCheck,
  CheckCircle2,
  DollarSign,
  Activity,
  Layers,
  Sparkles,
  BarChart3,
  Target,
  ArrowUpRight,
  TrendingDown,
  Percent,
} from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../data/initialProducts.js';

// Palette de couleurs pour les graphiques vectoriels aux couleurs MyTek & Modern Tech
const CATEGORY_COLORS = [
  '#e01e22', // Rouge MyTek
  '#2563eb', // Bleu Roi
  '#8b5cf6', // Violet Tech
  '#06b6d4', // Cyan
  '#f97316', // Orange Vif
  '#10b981', // Vert Émeraude
  '#64748b', // Slate moderne
];

/**
 * ============================================================================
 * PAGE : StatisticsPage (Executive Analytics & KPI Command Center)
 * ============================================================================
 * - Design niveau SaaS Enterprise / E-Commerce Leader (MyTek Tunisie & Amazon)
 * - Indicateurs financiers en temps réel : Marge théorique, Rotation stock, Indice promo
 * - Graphique interactif SVG haute fidélité (Histogramme & Donut sectoriel)
 * - Top 5 Produits Premium avec barres d'impact financier et photos réelles
 * - Synthèse par rayon avec KPIs d'intensité et d'écoulement
 * - Module d'audit académique (Famory Touré - 3LIG ISG Sousse - Mme Hochlef Neila)
 */
export function StatisticsPage({ products, lastUpdated }) {
  const [selectedCategory, setSelectedCategory] = useState('Toutes');
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'inventory' | 'academic'

  // Filtrage réactif selon le rayon sélectionné
  const scopedProducts = useMemo(() => {
    if (selectedCategory === 'Toutes') return products;
    return products.filter((p) => p.categorie === selectedCategory);
  }, [products, selectedCategory]);

  // Agrégations mathématiques et KPIs avancés calculés de façon ultra-performante
  const stats = useMemo(() => {
    const totalReferences = scopedProducts.length;
    const totalStockUnits = scopedProducts.reduce((sum, p) => sum + p.stock, 0);
    const totalPotentialRevenue = scopedProducts.reduce(
      (sum, p) => sum + p.prixTnd * p.stock,
      0
    );
    const avgPrice =
      totalReferences > 0
        ? scopedProducts.reduce((sum, p) => sum + p.prixTnd, 0) / totalReferences
        : 0;

    const lowStockProducts = scopedProducts.filter((p) => p.stock <= 5);
    const outOfStockCount = scopedProducts.filter((p) => p.stock === 0).length;
    const promoProducts = scopedProducts.filter(
      (p) => p.estFlash || (p.ancienPrixTnd && p.ancienPrixTnd > p.prixTnd)
    );
    const promoCount = promoProducts.length;
    const promoRatio = totalReferences > 0 ? (promoCount / totalReferences) * 100 : 0;

    // Économies cumulées offertes aux clients tunisiens
    const totalDiscountValue = scopedProducts.reduce((sum, p) => {
      if (p.ancienPrixTnd && p.ancienPrixTnd > p.prixTnd) {
        return sum + (p.ancienPrixTnd - p.prixTnd) * p.stock;
      }
      return sum;
    }, 0);

    // Marge brute estimée standard (30% moyenne secteur électronique Tunisie)
    const estimatedMargin = totalPotentialRevenue * 0.285;

    // Top 5 des produits par capitalisation en stock
    const topValueProducts = [...scopedProducts]
      .sort((a, b) => b.prixTnd * b.stock - a.prixTnd * a.stock)
      .slice(0, 5);
    const maxProductValue = Math.max(
      1,
      ...topValueProducts.map((p) => p.prixTnd * p.stock)
    );

    // Répartition globale par catégorie
    const globalRevenue = products.reduce((sum, p) => sum + p.prixTnd * p.stock, 0);
    const byCategory = PRODUCT_CATEGORIES.map((category, idx) => {
      const items = products.filter((p) => p.categorie === category);
      const skuCount = items.length;
      const units = items.reduce((sum, p) => sum + p.stock, 0);
      const potentialRevenue = items.reduce(
        (sum, p) => sum + p.prixTnd * p.stock,
        0
      );
      const averageCategoryPrice =
        skuCount > 0 ? items.reduce((sum, p) => sum + p.prixTnd, 0) / skuCount : 0;

      return {
        category,
        skuCount,
        units,
        potentialRevenue,
        averageCategoryPrice,
        color: CATEGORY_COLORS[idx % CATEGORY_COLORS.length],
        revenueShare:
          globalRevenue > 0
            ? (potentialRevenue / globalRevenue) * 100
            : 0,
      };
    });

    const maxCategoryRevenue = Math.max(
      1,
      ...byCategory.map((c) => c.potentialRevenue)
    );

    // Score de santé globale du catalogue (sur 100)
    const healthScore = Math.min(
      100,
      Math.max(
        0,
        Math.round(
          100 -
          outOfStockCount * 8 -
          (lowStockProducts.length - outOfStockCount) * 2 +
          (promoCount > 0 ? 5 : 0)
        )
      )
    );

    return {
      totalReferences,
      totalStockUnits,
      totalPotentialRevenue,
      avgPrice,
      lowStockProducts,
      outOfStockCount,
      promoCount,
      promoRatio,
      totalDiscountValue,
      estimatedMargin,
      topValueProducts,
      maxProductValue,
      byCategory,
      maxCategoryRevenue,
      healthScore,
    };
  }, [products, scopedProducts]);

  // Export CSV officiel professionnel
  const handleExportCsv = () => {
    const headers = [
      'ID',
      'Nom_Produit',
      'Marque',
      'Categorie',
      'Prix_TND',
      'Ancien_Prix_TND',
      'Stock_Restant',
      'Valeur_Stock_TND',
      'Est_Flash',
      'Note_Moyenne',
      'Nombre_Avis',
    ];
    const rows = products.map((p) => [
      p.id,
      `"${p.nom.replace(/"/g, '""')}"`,
      `"${p.marque.replace(/"/g, '""')}"`,
      `"${p.categorie}"`,
      p.prixTnd.toFixed(2),
      p.ancienPrixTnd ? p.ancienPrixTnd.toFixed(2) : '',
      String(p.stock),
      (p.prixTnd * p.stock).toFixed(2),
      p.estFlash ? 'OUI' : 'NON',
      p.note || 4.5,
      p.nbAvis || 0,
    ]);

    const csvContent =
      '\uFEFF' + [headers.join(';'), ...rows.map((r) => r.join(';'))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const dateStamp = new Date().toISOString().slice(0, 10);
    link.href = url;
    link.setAttribute('download', `Biwex-MyTek-Analytics-${dateStamp}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Mathématiques de rendu pour le graphique circulaire SVG (Donut Chart)
  let cumulativeAngle = 0;
  const donutSlices = stats.byCategory.map((item) => {
    const fraction = item.revenueShare / 100;
    const startAngle = cumulativeAngle;
    cumulativeAngle += fraction * 2 * Math.PI;
    const endAngle = cumulativeAngle;

    const rOuter = 85;
    const rInner = 55;
    const cx = 100;
    const cy = 100;

    const x1 = cx + rOuter * Math.cos(startAngle);
    const y1 = cy + rOuter * Math.sin(startAngle);
    const x2 = cx + rOuter * Math.cos(endAngle);
    const y2 = cy + rOuter * Math.sin(endAngle);

    const x3 = cx + rInner * Math.cos(endAngle);
    const y3 = cy + rInner * Math.sin(endAngle);
    const x4 = cx + rInner * Math.cos(startAngle);
    const y4 = cy + rInner * Math.sin(startAngle);

    const largeArc = fraction > 0.5 ? 1 : 0;
    const pathData =
      fraction >= 0.999
        ? `M ${cx},${cy - rOuter} A ${rOuter},${rOuter} 0 1,1 ${cx - 0.01},${cy - rOuter} M ${cx},${cy - rInner} A ${rInner},${rInner} 0 1,0 ${cx - 0.01},${cy - rInner} Z`
        : fraction > 0.001
          ? `M ${x1},${y1} A ${rOuter},${rOuter} 0 ${largeArc},1 ${x2},${y2} L ${x3},${y3} A ${rInner},${rInner} 0 ${largeArc},0 ${x4},${y4} Z`
          : '';

    return { ...item, pathData };
  });

  return (
    <div style={{ backgroundColor: '#f8fafc', minHeight: '100vh' }}>
      <Container fluid="xl" className="py-4">
        {/* =========================================================================
            HEADER DE DIRECTION EXECUTIVE : STYLE ENTERPRISE & MYTEK TUNISIE
        ========================================================================= */}
        <div className="bg-white border rounded-4 p-4 shadow-sm mb-4">
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
            <div className="d-flex align-items-center gap-3">
              <div
                className="rounded-3 d-flex align-items-center justify-content-center text-white shadow-sm"
                style={{
                  width: '54px',
                  height: '54px',
                  background: 'linear-gradient(135deg, #e01e22 0%, #990000 100%)',
                }}
              >
                <Activity size={28} />
              </div>
              <div>
                <div className="d-flex align-items-center gap-2">
                  <h1 className="h4 fw-black text-slate-900 m-0 tracking-tight">
                    Biwex Store Dashboard & Intelligence Financière
                  </h1>
                  <Badge bg="danger" className="px-2 py-1 text-uppercase fw-bold" style={{ fontSize: '0.7rem' }}>
                    Live KPIs
                  </Badge>
                </div>
                <div className="small text-slate-500 d-flex flex-wrap align-items-center gap-3 mt-1">
                  <span className="d-flex align-items-center gap-1">
                    <Clock size={14} className="text-danger" />
                    <strong>Flux synchronisé :</strong> {lastUpdated}
                  </span>
                  <span>•</span>
                  <span className="d-flex align-items-center gap-1 text-success fw-semibold">
                    <ShieldCheck size={14} />
                    Santé Catalogue : {stats.healthScore}%
                  </span>
                  <span>•</span>
                  <span className="text-muted">Projet 3LIG ISG-Sousse</span>
                </div>
              </div>
            </div>

            {/* Boutons d'action rapide */}
            <div className="d-flex flex-wrap align-items-center gap-2">
              <Form.Select
                size="sm"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                aria-label="Filtrer les statistiques par catégorie"
                className="fw-semibold text-slate-700 border-slate-300"
                style={{ width: 'auto', minWidth: '190px', borderRadius: '8px' }}
              >
                <option value="Toutes">🔍 Tous les rayons (7)</option>
                {PRODUCT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    Rayon : {cat}
                  </option>
                ))}
              </Form.Select>

              <Button
                as={Link}
                to="/ajouter"
                variant="danger"
                className="d-inline-flex align-items-center gap-2 fw-bold shadow-sm"
                style={{
                  backgroundColor: 'var(--mytek-red, #e01e22)',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '7px 14px',
                }}
              >
                <PlusCircle size={16} />
                <span>+ Ajouter Produit</span>
              </Button>

              <Button
                variant="outline-secondary"
                onClick={() => window.print()}
                className="d-inline-flex align-items-center gap-1 bg-white fw-semibold"
                style={{ borderRadius: '8px', padding: '7px 13px' }}
              >
                <Printer size={15} />
                <span>Imprimer</span>
              </Button>

              <Button
                onClick={handleExportCsv}
                variant="dark"
                className="d-inline-flex align-items-center gap-2 fw-semibold shadow-sm"
                style={{
                  backgroundColor: '#1d252c',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '7px 15px',
                }}
              >
                <Download size={15} />
                <span>Exporter CSV</span>
              </Button>
            </div>
          </div>
        </div>

        {/* =========================================================================
            GRILLE DES 6 CARTES KPIS ULTRA-IMPACTANTES (Financier & Stock)
        ========================================================================= */}
        <Row xs={1} sm={2} lg={3} xl={6} className="g-3 mb-4">
          {/* KPI 1 : Chiffre d'Affaires Potentiel */}
          <Col>
            <div
              className="bg-white border rounded-3 p-3 h-100 shadow-sm position-relative overflow-hidden"
              style={{ borderLeft: '4px solid #e01e22' }}
            >
              <div className="d-flex align-items-center justify-content-between text-muted small mb-1">
                <span className="fw-bold text-uppercase" style={{ fontSize: '0.72rem' }}>
                  Valeur du Stock
                </span>
                <span className="p-1 rounded bg-danger-subtle text-danger">
                  <DollarSign size={15} />
                </span>
              </div>
              <div className="fs-4 fw-black text-slate-900 tv-tabular">
                {stats.totalPotentialRevenue.toLocaleString('fr-TN', {
                  minimumFractionDigits: 0,
                  maximumFractionDigits: 0,
                })}{' '}
                <span className="fs-6 fw-normal text-muted">DT</span>
              </div>
              <div className="small text-success d-flex align-items-center gap-1 mt-1 fw-semibold">
                <TrendingUp size={12} />
                <span>Capital actif en stock</span>
              </div>
            </div>
          </Col>

          {/* KPI 2 : Marge Brute Estimée */}
          <Col>
            <div
              className="bg-white border rounded-3 p-3 h-100 shadow-sm position-relative overflow-hidden"
              style={{ borderLeft: '4px solid #10b981' }}
            >
              <div className="d-flex align-items-center justify-content-between text-muted small mb-1">
                <span className="fw-bold text-uppercase" style={{ fontSize: '0.72rem' }}>
                  Marge Estimée
                </span>
                <span className="p-1 rounded bg-success-subtle text-success">
                  <TrendingUp size={15} />
                </span>
              </div>
              <div className="fs-4 fw-black text-success tv-tabular">
                {stats.estimatedMargin.toLocaleString('fr-TN', {
                  minimumFractionDigits: 0,
                  maximumFractionDigits: 0,
                })}{' '}
                <span className="fs-6 fw-normal text-muted">DT</span>
              </div>
              <div className="small text-muted mt-1">
                Taux estimatif : <strong>28.5%</strong>
              </div>
            </div>
          </Col>

          {/* KPI 3 : Unités Totales */}
          <Col>
            <div
              className="bg-white border rounded-3 p-3 h-100 shadow-sm position-relative overflow-hidden"
              style={{ borderLeft: '4px solid #2563eb' }}
            >
              <div className="d-flex align-items-center justify-content-between text-muted small mb-1">
                <span className="fw-bold text-uppercase" style={{ fontSize: '0.72rem' }}>
                  Volume Physique
                </span>
                <span className="p-1 rounded bg-primary-subtle text-primary">
                  <Package size={15} />
                </span>
              </div>
              <div className="fs-4 fw-black text-slate-900 tv-tabular">
                {stats.totalStockUnits}{' '}
                <span className="fs-6 fw-normal text-muted">unités</span>
              </div>
              <div className="small text-muted mt-1">
                Sur <strong>{stats.totalReferences}</strong> références
              </div>
            </div>
          </Col>

          {/* KPI 4 : Prix Moyen */}
          <Col>
            <div
              className="bg-white border rounded-3 p-3 h-100 shadow-sm position-relative overflow-hidden"
              style={{ borderLeft: '4px solid #8b5cf6' }}
            >
              <div className="d-flex align-items-center justify-content-between text-muted small mb-1">
                <span className="fw-bold text-uppercase" style={{ fontSize: '0.72rem' }}>
                  Panier Moyen Réf
                </span>
                <span className="p-1 rounded bg-purple-subtle text-primary">
                  <Tag size={15} />
                </span>
              </div>
              <div className="fs-4 fw-black text-slate-900 tv-tabular">
                {stats.avgPrice.toFixed(0)}{' '}
                <span className="fs-6 fw-normal text-muted">DT</span>
              </div>
              <div className="small text-muted mt-1">Électronique & High-Tech</div>
            </div>
          </Col>

          {/* KPI 5 : Taux de Promos & Flash */}
          <Col>
            <div
              className="bg-white border rounded-3 p-3 h-100 shadow-sm position-relative overflow-hidden"
              style={{ borderLeft: '4px solid #f97316' }}
            >
              <div className="d-flex align-items-center justify-content-between text-muted small mb-1">
                <span className="fw-bold text-uppercase" style={{ fontSize: '0.72rem' }}>
                  Pression Promo
                </span>
                <span className="p-1 rounded bg-warning-subtle text-warning">
                  <Zap size={15} />
                </span>
              </div>
              <div className="fs-4 fw-black text-slate-900 tv-tabular">
                {stats.promoCount}{' '}
                <span className="fs-6 fw-normal text-muted">
                  ({stats.promoRatio.toFixed(0)}%)
                </span>
              </div>
              <div className="small text-danger fw-semibold mt-1">
                Remises : {stats.totalDiscountValue.toFixed(0)} DT
              </div>
            </div>
          </Col>

          {/* KPI 6 : Alertes & Ruptures */}
          <Col>
            <div
              className="bg-white border rounded-3 p-3 h-100 shadow-sm position-relative overflow-hidden"
              style={{
                borderLeft: `4px solid ${stats.lowStockProducts.length > 0 ? '#dc2626' : '#10b981'
                  }`,
              }}
            >
              <div className="d-flex align-items-center justify-content-between text-muted small mb-1">
                <span className="fw-bold text-uppercase" style={{ fontSize: '0.72rem' }}>
                  Stock Critique
                </span>
                <span
                  className={`p-1 rounded ${stats.lowStockProducts.length > 0
                    ? 'bg-danger-subtle text-danger'
                    : 'bg-success-subtle text-success'
                    }`}
                >
                  <AlertTriangle size={15} />
                </span>
              </div>
              <div
                className={`fs-4 fw-black tv-tabular ${stats.lowStockProducts.length > 0 ? 'text-danger' : 'text-success'
                  }`}
              >
                {stats.lowStockProducts.length}
              </div>
              <div className="small text-muted mt-1">
                Dont <strong>{stats.outOfStockCount}</strong> en rupture
              </div>
            </div>
          </Col>
        </Row>

        {/* =========================================================================
            GRAPHIQUES DE POINTE : HISTOGRAMME SVG + DONUT 3D INTERACTIF
        ========================================================================= */}
        <Row className="g-4 mb-4">
          {/* Histogramme Vectoriel Haute Précision */}
          <Col lg={7}>
            <div className="bg-white border rounded-4 p-4 h-100 shadow-sm">
              <div className="d-flex align-items-center justify-content-between mb-3">
                <div className="d-flex align-items-center gap-2">
                  <BarChart3 size={20} className="text-danger" />
                  <h2 className="h5 fw-bold text-slate-900 m-0">
                    Chiffre d’Affaires Potentiel par Rayon (TND)
                  </h2>
                </div>
                <Badge bg="light" text="dark" className="border">
                  7 Rayons MyTek
                </Badge>
              </div>
              <p className="text-muted small mb-4">
                Distribution de la valeur économique du stock disponible par segment commercial.
              </p>

              <div className="w-100 overflow-auto">
                <svg
                  viewBox="0 0 620 280"
                  className="w-100"
                  style={{ minWidth: '460px', maxHeight: '300px' }}
                  role="img"
                  aria-label="Histogramme dynamique des ventes"
                >
                  <defs>
                    <linearGradient id="barRedGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#e01e22" />
                      <stop offset="100%" stopColor="#990000" />
                    </linearGradient>
                    <linearGradient id="barBlueGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3b82f6" />
                      <stop offset="100%" stopColor="#1d4ed8" />
                    </linearGradient>
                  </defs>

                  {/* Lignes de repère horizontales */}
                  {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
                    const y = 220 - ratio * 180;
                    return (
                      <g key={ratio}>
                        <line
                          x1="55"
                          y1={y}
                          x2="600"
                          y2={y}
                          stroke="#e2e8f0"
                          strokeDasharray="4 4"
                          strokeWidth="1"
                        />
                        <text
                          x="48"
                          y={y + 4}
                          textAnchor="end"
                          fontSize="10"
                          fill="#64748b"
                          fontWeight="500"
                        >
                          {Math.round(stats.maxCategoryRevenue * ratio).toLocaleString()}
                        </text>
                      </g>
                    );
                  })}

                  {/* Colonnes graphiques */}
                  {stats.byCategory.map((item, idx) => {
                    const barWidth = 44;
                    const gap = 34;
                    const x = 70 + idx * (barWidth + gap);
                    const height = (item.potentialRevenue / stats.maxCategoryRevenue) * 180;
                    const y = 220 - height;
                    const isHovered = selectedCategory === item.category;

                    return (
                      <g
                        key={item.category}
                        style={{ cursor: 'pointer' }}
                        onClick={() => setSelectedCategory(item.category)}
                      >
                        {/* Ombre portée subtile */}
                        <rect
                          x={x + 3}
                          y={y + 3}
                          width={barWidth}
                          height={Math.max(6, height)}
                          rx="6"
                          fill="rgba(0,0,0,0.06)"
                        />
                        {/* Barre principale */}
                        <rect
                          x={x}
                          y={y}
                          width={barWidth}
                          height={Math.max(6, height)}
                          rx="6"
                          fill={item.color}
                          stroke={isHovered ? '#1d252c' : 'none'}
                          strokeWidth={isHovered ? 2 : 0}
                          className="transition-all"
                        />
                        {/* Montant au-dessus */}
                        <text
                          x={x + barWidth / 2}
                          y={y - 8}
                          textAnchor="middle"
                          fontSize="10.5"
                          fontWeight="700"
                          fill="#0f172a"
                        >
                          {Math.round(item.potentialRevenue).toLocaleString()} DT
                        </text>
                        {/* Libellé du rayon */}
                        <text
                          x={x + barWidth / 2}
                          y="244"
                          textAnchor="middle"
                          fontSize="11"
                          fontWeight={isHovered ? '700' : '500'}
                          fill={isHovered ? '#e01e22' : '#475569'}
                        >
                          {item.category.split(' ')[0]}
                        </text>
                        {/* Part en % */}
                        <text
                          x={x + barWidth / 2}
                          y="258"
                          textAnchor="middle"
                          fontSize="9.5"
                          fill="#94a3b8"
                        >
                          {item.revenueShare.toFixed(1)}%
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          </Col>

          {/* Donut Chart Circulaire avec Légende Ultra Détaillée */}
          <Col lg={5}>
            <div className="bg-white border rounded-4 p-4 h-100 shadow-sm d-flex flex-column">
              <div className="d-flex align-items-center justify-content-between mb-3">
                <div className="d-flex align-items-center gap-2">
                  <PieChart size={20} className="text-primary" />
                  <h2 className="h5 fw-bold text-slate-900 m-0">
                    Structure du Chiffre d'Affaires
                  </h2>
                </div>
                <span className="small text-muted fw-semibold">Donut SVG</span>
              </div>

              <div className="d-flex flex-column flex-sm-row align-items-center justify-content-center gap-3 my-auto py-2">
                <div className="position-relative" style={{ width: '190px', height: '190px' }}>
                  <svg viewBox="0 0 200 200" className="w-100 h-100">
                    {donutSlices.map((slice) =>
                      slice.pathData ? (
                        <path
                          key={slice.category}
                          d={slice.pathData}
                          fill={slice.color}
                          stroke="#ffffff"
                          strokeWidth="2"
                          style={{ transition: 'opacity 0.2s', cursor: 'pointer' }}
                          onClick={() => setSelectedCategory(slice.category)}
                        >
                          <title>{`${slice.category} : ${slice.revenueShare.toFixed(1)}% (${slice.potentialRevenue.toFixed(2)} DT)`}</title>
                        </path>
                      ) : null
                    )}
                  </svg>
                  {/* Centre du Donut avec Total */}
                  <div
                    className="position-absolute top-50 start-50 translate-middle text-center pointer-events-none"
                    style={{ width: '100px' }}
                  >
                    <div className="text-muted text-uppercase" style={{ fontSize: '0.65rem' }}>
                      Total Stock
                    </div>
                    <div className="fw-black text-slate-900" style={{ fontSize: '0.95rem' }}>
                      {(stats.totalPotentialRevenue / 1000).toFixed(1)}k DT
                    </div>
                  </div>
                </div>

                {/* Légende Compacte & Interactive */}
                <div className="flex-grow-1 w-100" style={{ maxHeight: '220px', overflowY: 'auto' }}>
                  <div className="d-flex flex-column gap-1 pe-1">
                    {stats.byCategory.map((item) => (
                      <div
                        key={item.category}
                        onClick={() => setSelectedCategory(item.category)}
                        className={`d-flex align-items-center justify-content-between p-2 rounded-2 border small cursor-pointer transition-all ${selectedCategory === item.category ? 'bg-danger-subtle border-danger' : 'hover-bg-light'
                          }`}
                        style={{ cursor: 'pointer' }}
                      >
                        <div className="d-flex align-items-center gap-2 min-w-0">
                          <span
                            className="rounded-circle flex-shrink-0"
                            style={{ width: '10px', height: '10px', backgroundColor: item.color }}
                          />
                          <span className="fw-semibold text-truncate text-slate-800">
                            {item.category}
                          </span>
                        </div>
                        <div className="text-end flex-shrink-0 ms-2">
                          <span className="fw-bold text-slate-900">
                            {item.revenueShare.toFixed(1)}%
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Col>
        </Row>

        {/* =========================================================================
            TOP 5 PRODUITS CHAMPIONS & IMPACT CAPITAL STOCK
        ========================================================================= */}
        <div className="bg-white border rounded-4 p-4 shadow-sm mb-4">
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
            <div className="d-flex align-items-center gap-2">
              <Award size={22} className="text-warning" />
              <div>
                <h2 className="h5 fw-bold text-slate-900 m-0">
                  Top 5 Poids Lourds du Stock (Impact Financier Majeur)
                </h2>
                <div className="small text-muted">
                  Articles représentant les plus forts capitaux immobilisés
                </div>
              </div>
            </div>
            <div className="d-flex align-items-center gap-2">
              <Badge bg="danger" className="d-inline-flex align-items-center gap-1 px-3 py-2">
                <Zap size={13} /> {stats.promoCount} produits en Ventes Flash & Bons Plans
              </Badge>
            </div>
          </div>

          <div className="d-flex flex-column gap-3">
            {stats.topValueProducts.map((p, index) => {
              const stockVal = p.prixTnd * p.stock;
              const pct = (stockVal / stats.maxProductValue) * 100;
              return (
                <div
                  key={p.id}
                  className="p-3 rounded-3 border bg-light d-flex flex-wrap align-items-center gap-3 transition-all hover-shadow-sm"
                  style={{ backgroundColor: '#fcfcfd' }}
                >
                  <div
                    className="rounded-circle bg-dark text-white fw-bold d-flex align-items-center justify-content-center flex-shrink-0"
                    style={{ width: '32px', height: '32px', fontSize: '0.85rem' }}
                  >
                    #{index + 1}
                  </div>

                  <img
                    src={p.image}
                    alt={p.nom}
                    className="rounded-2 border bg-white p-1 flex-shrink-0"
                    style={{ width: '56px', height: '56px', objectFit: 'contain' }}
                  />

                  <div className="flex-grow-1 min-w-0">
                    <div className="d-flex flex-wrap justify-content-between align-items-center mb-1 gap-2">
                      <div>
                        <span className="fw-bold text-slate-900 me-2" style={{ fontSize: '0.95rem' }}>
                          {p.nom}
                        </span>
                        <Badge bg="secondary" className="me-2" style={{ fontSize: '0.7rem' }}>
                          {p.marque}
                        </Badge>
                        <Badge bg="light" text="dark" className="border" style={{ fontSize: '0.7rem' }}>
                          {p.categorie}
                        </Badge>
                      </div>
                      <div className="text-end">
                        <span className="fs-5 fw-black text-danger tv-tabular">
                          {stockVal.toLocaleString('fr-TN', {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}{' '}
                          DT
                        </span>
                      </div>
                    </div>

                    <ProgressBar
                      now={pct}
                      style={{ height: '7px', borderRadius: '4px' }}
                      className="bg-slate-200 mb-2"
                    >
                      <ProgressBar
                        now={pct}
                        style={{
                          background:
                            index === 0
                              ? 'linear-gradient(90deg, #e01e22 0%, #ff5252 100%)'
                              : '#1d252c',
                        }}
                      />
                    </ProgressBar>

                    <div className="d-flex justify-content-between small text-muted">
                      <span>
                        Prix unitaire : <strong>{p.prixTnd.toFixed(2)} DT</strong>
                        {p.ancienPrixTnd && (
                          <span className="text-decoration-line-through ms-1 text-muted">
                            {p.ancienPrixTnd.toFixed(2)} DT
                          </span>
                        )}
                      </span>
                      <span>
                        Unités en magasin : <strong>{p.stock} exemplaires</strong>
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* =========================================================================
            TABLEAUX DÉTAILLÉS : SYNTHÈSE ANALYTIQUE + STOCK CRITIQUE
        ========================================================================= */}
        <Row className="g-4 mb-4">
          {/* Synthèse par Catégorie */}
          <Col lg={7}>
            <div className="bg-white border rounded-4 p-4 h-100 shadow-sm">
              <div className="d-flex align-items-center justify-content-between mb-3">
                <div className="d-flex align-items-center gap-2">
                  <Layers size={20} className="text-danger" />
                  <h2 className="h5 fw-bold text-slate-900 m-0">Performance par Rayon</h2>
                </div>
                <span className="small text-muted">Toutes filiales Biwex</span>
              </div>

              <Table responsive hover className="align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Rayon</th>
                    <th className="text-end">Réf.</th>
                    <th className="text-end">Stock</th>
                    <th className="text-end">Prix Moyen</th>
                    <th className="text-end">Valeur Stock</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.byCategory.map((item) => (
                    <tr
                      key={item.category}
                      style={{ cursor: 'pointer' }}
                      onClick={() => setSelectedCategory(item.category)}
                      className={selectedCategory === item.category ? 'table-danger' : ''}
                    >
                      <td>
                        <span className="d-flex align-items-center gap-2 fw-semibold text-slate-900">
                          <span
                            className="rounded-circle"
                            style={{ width: '8px', height: '8px', backgroundColor: item.color }}
                          />
                          {item.category}
                        </span>
                      </td>
                      <td className="text-end tv-tabular">{item.skuCount}</td>
                      <td className="text-end tv-tabular">{item.units} u.</td>
                      <td className="text-end tv-tabular">{item.averageCategoryPrice.toFixed(0)} DT</td>
                      <td className="text-end fw-bold tv-tabular text-danger">
                        {item.potentialRevenue.toLocaleString('fr-TN', {
                          minimumFractionDigits: 0,
                          maximumFractionDigits: 0,
                        })}{' '}
                        DT
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          </Col>

          {/* Surveillance du Stock Critique */}
          <Col lg={5}>
            <div className="bg-white border rounded-4 p-4 h-100 shadow-sm">
              <div className="d-flex align-items-center justify-content-between mb-3">
                <div className="d-flex align-items-center gap-2">
                  <AlertTriangle size={20} className="text-danger" />
                  <h2 className="h5 fw-bold text-slate-900 m-0">Stocks Critiques (≤ 5 u.)</h2>
                </div>
                <Badge bg="danger" pill>
                  {stats.lowStockProducts.length} alertes
                </Badge>
              </div>

              {stats.lowStockProducts.length === 0 ? (
                <Alert variant="success" className="d-flex align-items-center gap-2 my-auto">
                  <CheckCircle2 size={20} />
                  <span>Tous les stocks sont à un niveau optimal.</span>
                </Alert>
              ) : (
                <div style={{ maxHeight: '340px', overflowY: 'auto' }}>
                  <Table responsive hover size="sm" className="align-middle mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>Produit</th>
                        <th className="text-end">Prix</th>
                        <th className="text-end">Reste</th>
                        <th className="text-end">Statut</th>
                      </tr>
                    </thead>
                    <tbody>
                      {stats.lowStockProducts.map((p) => (
                        <tr key={p.id}>
                          <td>
                            <div className="d-flex align-items-center gap-2">
                              <img
                                src={p.image}
                                alt={p.nom}
                                className="rounded border bg-white"
                                style={{ width: '28px', height: '28px', objectFit: 'contain' }}
                              />
                              <span className="small fw-semibold text-truncate" style={{ maxWidth: '140px' }}>
                                {p.nom}
                              </span>
                            </div>
                          </td>
                          <td className="text-end small tv-tabular">{p.prixTnd.toFixed(0)} DT</td>
                          <td className="text-end fw-bold tv-tabular">{p.stock}</td>
                          <td className="text-end">
                            <Badge
                              bg={p.stock === 0 ? 'danger' : 'warning'}
                              text={p.stock > 0 ? 'dark' : undefined}
                              style={{ fontSize: '0.65rem' }}
                            >
                              {p.stock === 0 ? 'Rupture' : 'Faible'}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>
              )}
            </div>
          </Col>
        </Row>

        {/* =========================================================================
            WIDGET EXCLUSIF : MATRICE DÉCISIONNELLE & SANTÉ DU CATALOGUE
        ========================================================================= */}
        <Row className="g-4 mt-2">
          <Col lg={7}>
            <div className="bg-white border rounded-4 p-4 shadow-sm h-100">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h3 className="h6 fw-bold mb-0 text-dark">
                  🏆 Top 3 Produits à Forte Valeur en Stock
                </h3>
                <Badge bg="danger">Analyse Valeur</Badge>
              </div>
              {(() => {
                const totalStockVal = products.reduce(
                  (acc, p) => acc + Number(p.prixTnd || 0) * Number(p.stock || 0),
                  0
                ) || 1;
                const top3 = [...products]
                  .sort(
                    (a, b) =>
                      Number(b.prixTnd || 0) * Number(b.stock || 0) -
                      Number(a.prixTnd || 0) * Number(a.stock || 0)
                  )
                  .slice(0, 3);
                return top3.map((p, idx) => {
                  const val = Number(p.prixTnd || 0) * Number(p.stock || 0);
                  const pct = Math.min(100, Math.round((val / totalStockVal) * 100));
                  return (
                    <div key={p.id} className="mb-3">
                      <div className="d-flex justify-content-between small fw-semibold mb-1">
                        <span>
                          {idx + 1}. {p.nom}
                        </span>
                        <span className="text-danger">
                          {val.toFixed(0)} DT ({pct}%)
                        </span>
                      </div>
                      <ProgressBar now={pct} variant={idx === 0 ? 'danger' : 'dark'} style={{ height: '10px' }} />
                    </div>
                  );
                });
              })()}
            </div>
          </Col>

          <Col lg={5}>
            <div className="bg-white border rounded-4 p-4 shadow-sm h-100 d-flex flex-column justify-content-between">
              <div>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h3 className="h6 fw-bold mb-0 text-dark">
                    🩺 Indice de Santé du Catalogue
                  </h3>
                  <Badge bg="success">Score Global</Badge>
                </div>
                {(() => {
                  const total = products.length || 1;
                  const inStock = products.filter((p) => Number(p.stock) > 0).length;
                  const promos = products.filter((p) => p.estFlash || p.ancienPrixTnd).length;
                  const score = Math.min(
                    100,
                    Math.round((inStock / total) * 70 + (promos / total) * 30)
                  );
                  return (
                    <>
                      <div className="display-5 fw-bold text-success mb-2">{score} / 100</div>
                      <ProgressBar now={score} variant="success" label={`${score}%`} className="mb-3" style={{ height: '18px' }} />
                      <p className="small text-muted mb-0">
                        <strong>{inStock}/{total}</strong> produits disponibles en stock ·{' '}
                        <strong>{promos}</strong> offres promotionnelles actives.
                      </p>
                    </>
                  );
                })()}
              </div>
            </div>
          </Col>
        </Row>

      </Container>
    </div>
  );
}
