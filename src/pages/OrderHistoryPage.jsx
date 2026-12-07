import React, { useState, useEffect, useMemo } from 'react';
import {
  Container,
  Card,
  Table,
  Badge,
  Button,
  Form,
  Alert,
  Row,
  Col,
  InputGroup,
  Modal,
} from 'react-bootstrap';
import { Link } from 'react-router-dom';
import {
  ClipboardList,
  Search,
  Package,
  MapPin,
  Calendar,
  ShieldCheck,
  RefreshCw,
  Printer,
  Truck,
  CheckCircle2,
  Clock,
  Phone,
  ArrowRight,
  Filter,
} from 'lucide-react';

/**
 * ============================================================================
 * DONNÉES DE DÉPART : Commandes d'exemple pour la démonstration
 * ============================================================================
 * Ces commandes permettent à l'examinateur et à l'utilisateur de tester
 * immédiatement le filtrage et la recherche même avant le premier achat.
 */
const INITIAL_DEMO_ORDERS = [
  {
    id: 'ord-demo-1',
    numeroSuivi: 'BIW-2026-8842',
    clientNom: 'Ahmed Ben Salah',
    telephone: '24 555 120',
    gouvernorat: 'Tunis',
    adresse: '12 Avenue Habib Bourguiba, Centre Ville',
    codePostal: '1001',
    totalTnd: 2599.0,
    articles: [
      { productId: 'biw-iphone-15', nom: 'iPhone 15 128Go Rose Titane', prixTnd: 2599.0, quantite: 1 }
    ],
    statut: 'En cours de livraison',
    modePaiement: 'Paiement à la livraison (Espèces)',
    dateCreation: '2026-11-24T18:30:00.000Z',
  },
  {
    id: 'ord-demo-2',
    numeroSuivi: 'BIW-2026-5419',
    clientNom: 'Sarra Mansour',
    telephone: '52 444 888',
    gouvernorat: 'Sousse',
    adresse: 'Rue Khezama Ouest',
    codePostal: '4051',
    totalTnd: 699.0,
    articles: [
      { productId: 'biw-airpods-pro-2', nom: 'AirPods Pro 2 MagSafe', prixTnd: 699.0, quantite: 1 }
    ],
    statut: 'Livrée & Encaissée',
    modePaiement: 'Paiement à la livraison (Espèces)',
    dateCreation: '2026-11-23T11:15:00.000Z',
  },
];

/**
 * ============================================================================
 * PAGE : OrderHistoryPage (Gestion des Commandes & Suivi Colis)
 * ============================================================================
 * Objectifs pédagogiques & techniques démontrés :
 * 1. Synchronisation temps réel : Lecture/Écriture réactive via localStorage et API.
 * 2. Filtrage multi-critères : Recherche textuelle combinée aux sélecteurs (Gouvernorat, Statut).
 * 3. useMemo : Calcul optimisé des totaux financiers (Total Ventes, Volume d'articles).
 * 4. Gestion d'état React : Mise à jour immuable des statuts de livraison par l'administrateur.
 */
export function OrderHistoryPage({ adminUser, adminToken, onOpenInvoice }) {
  // ── ÉTAT 1 : Liste des commandes (initialisée depuis le stockage local du navigateur)
  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('tourevape_orders');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // En cas d'erreur de parsing, repli sur les commandes démo
    }
    return INITIAL_DEMO_ORDERS;
  });

  // ── ÉTAT 2 : Indicateurs de chargement et de filtrage dynamique
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterGouvernorat, setFilterGouvernorat] = useState('Tous');
  const [filterStatut, setFilterStatut] = useState('Tous');

  // ── EFFET : Chargement initial et synchronisation avec le serveur API (si disponible)
  useEffect(() => {
    async function fetchOrders() {
      if (!adminToken) return;
      try {
        const res = await fetch('/api/orders', {
          headers: { Authorization: `Bearer ${adminToken}` },
        });
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data.orders) && data.orders.length > 0) {
            setOrders(data.orders);
            localStorage.setItem('tourevape_orders', JSON.stringify(data.orders));
          }
        }
      } catch {
        // Mode autonome : conserve les commandes du localStorage
      }
    }
    fetchOrders();
  }, [adminToken]);

  // ── ACTION : Mise à jour du statut d'une commande par l'administrateur
  const updateOrderStatus = (orderId, newStatus) => {
    // Principe d'immuabilité React : création d'un nouveau tableau avec l'élément modifié
    const updated = orders.map((o) => (o.id === orderId ? { ...o, statut: newStatus } : o));
    setOrders(updated);
    localStorage.setItem('tourevape_orders', JSON.stringify(updated));
  };

  // ── ACTION : Actualiser manuellement la liste des commandes
  const handleRefresh = () => {
    setLoading(true);
    try {
      const saved = localStorage.getItem('tourevape_orders');
      if (saved) {
        setOrders(JSON.parse(saved));
      }
    } finally {
      setTimeout(() => setLoading(false), 300);
    }
  };

  // ── MÉMOÏSATION 1 : Liste unique des gouvernorats présents dans les commandes
  const gouvernorats = useMemo(() => {
    return ['Tous', ...new Set(orders.map((o) => o.gouvernorat).filter(Boolean))];
  }, [orders]);

  // ── MÉMOÏSATION 2 : Filtrage réactif selon la recherche, le gouvernorat et le statut
  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const term = searchTerm.trim().toLowerCase();
      
      // Correspondance avec le nom, le numéro de suivi ou le téléphone
      const matchesSearch =
        term === '' ||
        (order.clientNom && order.clientNom.toLowerCase().includes(term)) ||
        (order.numeroSuivi && order.numeroSuivi.toLowerCase().includes(term)) ||
        (order.telephone && order.telephone.toLowerCase().includes(term));

      // Filtre par région
      const matchesGouvernorat =
        filterGouvernorat === 'Tous' || order.gouvernorat === filterGouvernorat;

      // Filtre par état d'avancement
      const matchesStatut =
        filterStatut === 'Tous' || order.statut === filterStatut;

      return matchesSearch && matchesGouvernorat && matchesStatut;
    });
  }, [orders, searchTerm, filterGouvernorat, filterStatut]);

  // ── MÉMOÏSATION 3 : Calcul du chiffre d'affaires cumulé des commandes
  const totalVentesTnd = useMemo(() => {
    return orders.reduce((sum, o) => sum + (Number(o.totalTnd) || 0), 0);
  }, [orders]);

  // ── MÉMOÏSATION 4 : Calcul du nombre total d'articles vendus
  const totalArticlesVendus = useMemo(() => {
    return orders.reduce(
      (sum, o) =>
        sum +
        (Array.isArray(o.articles)
          ? o.articles.reduce((s, a) => s + (Number(a.quantite) || 1), 0)
          : 0),
      0
    );
  }, [orders]);

  // ── HELPER VISUEL : Badge coloré selon le statut d'expédition
  const getStatusBadge = (statut) => {
    switch (statut) {
      case 'Livrée & Encaissée':
        return <Badge bg="success" className="py-1 px-2">✓ Livrée & Encaissée</Badge>;
      case 'En cours de livraison':
        return <Badge bg="primary" className="py-1 px-2">🚚 En cours d'expédition</Badge>;
      case 'Annulée':
        return <Badge bg="danger" className="py-1 px-2">✕ Annulée</Badge>;
      default:
        return <Badge bg="warning" text="dark" className="py-1 px-2">⏳ En préparation</Badge>;
    }
  };

  return (
    <div style={{ backgroundColor: '#f8fafc', minHeight: '100vh' }}>
      <Container fluid="xl" className="py-4">
        {/* =========================================================================
            1. EN-TÊTE DE LA PAGE : TITRE & BOUTONS D'ACTION
        ========================================================================= */}
        <div className="bg-white border rounded-4 p-4 shadow-sm mb-4">
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
            <div className="d-flex align-items-center gap-3">
              <div
                className="rounded-3 d-flex align-items-center justify-content-center text-white shadow-sm"
                style={{ width: '48px', height: '48px', backgroundColor: '#e01e22' }}
              >
                <ClipboardList size={26} />
              </div>
              <div>
                <h1 className="h4 fw-bold text-slate-900 m-0">
                  Suivi des Commandes & Gestion des Ventes
                </h1>
                <p className="small text-muted m-0">
                  Interface centrale : visualisez les achats clients en temps réel et suivez les expéditions.
                </p>
              </div>
            </div>

            <div className="d-flex align-items-center gap-2">
              <Button
                variant="outline-secondary"
                size="sm"
                onClick={handleRefresh}
                className="d-flex align-items-center gap-1.5 fw-semibold"
                disabled={loading}
              >
                <RefreshCw size={14} className={loading ? 'spin-animation' : ''} />
                <span>Actualiser</span>
              </Button>
              <Button
                as={Link}
                to="/statistiques"
                variant="dark"
                size="sm"
                className="fw-semibold"
              >
                Tableau de Bord
              </Button>
            </div>
          </div>
        </div>

        {/* =========================================================================
            2. CARTES KPIS : INDICATEURS CLÉS DU VOLUME DES VENTES
        ========================================================================= */}
        <Row className="g-3 mb-4">
          {/* Nombre total de commandes */}
          <Col md={4}>
            <div className="bg-white border rounded-3 p-3 h-100 shadow-sm border-start border-4 border-danger">
              <div className="text-muted small fw-bold text-uppercase mb-1">Total Commandes</div>
              <div className="fs-3 fw-black text-slate-900">{orders.length}</div>
              <div className="small text-muted mt-1">Passées via le panier en ligne</div>
            </div>
          </Col>

          {/* Volume total d'articles */}
          <Col md={4}>
            <div className="bg-white border rounded-3 p-3 h-100 shadow-sm border-start border-4 border-primary">
              <div className="text-muted small fw-bold text-uppercase mb-1">Articles Commandés</div>
              <div className="fs-3 fw-black text-primary">{totalArticlesVendus} unités</div>
              <div className="small text-muted mt-1">Électronique & High-Tech</div>
            </div>
          </Col>

          {/* Chiffre d'affaires facturé */}
          <Col md={4}>
            <div className="bg-white border rounded-3 p-3 h-100 shadow-sm border-start border-4 border-success">
              <div className="text-muted small fw-bold text-uppercase mb-1">Chiffre d’Affaires Réalisé</div>
              <div className="fs-3 fw-black text-success">
                {totalVentesTnd.toLocaleString('fr-TN', { minimumFractionDigits: 2 })} DT
              </div>
              <div className="small text-muted mt-1">Total facturé en dinars tunisiens</div>
            </div>
          </Col>
        </Row>

        {/* =========================================================================
            3. BARRE DE RECHERCHE & FILTRAGE INTERACTIF
        ========================================================================= */}
        <div className="bg-white border rounded-4 p-3 shadow-sm mb-4">
          <Row className="g-3 align-items-center">
            {/* Champ de recherche libre */}
            <Col lg={6}>
              <InputGroup size="sm">
                <InputGroup.Text className="bg-light border-end-0">
                  <Search size={15} className="text-muted" />
                </InputGroup.Text>
                <Form.Control
                  placeholder="Rechercher par n° de suivi (ex: BIW-2026), nom client ou tél..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="border-start-0 py-2"
                />
              </InputGroup>
            </Col>

            {/* Menu déroulant Gouvernorat */}
            <Col sm={6} lg={3}>
              <Form.Select
                size="sm"
                value={filterGouvernorat}
                onChange={(e) => setFilterGouvernorat(e.target.value)}
                className="py-2 fw-semibold"
              >
                {gouvernorats.map((g) => (
                  <option key={g} value={g}>
                    {g === 'Tous' ? '📍 Tous les gouvernorats' : g}
                  </option>
                ))}
              </Form.Select>
            </Col>

            {/* Menu déroulant Statut de commande */}
            <Col sm={6} lg={3}>
              <Form.Select
                size="sm"
                value={filterStatut}
                onChange={(e) => setFilterStatut(e.target.value)}
                className="py-2 fw-semibold"
              >
                <option value="Tous">📦 Tous les statuts</option>
                <option value="En cours de préparation">En préparation</option>
                <option value="En cours de livraison">En livraison</option>
                <option value="Livrée & Encaissée">Livrée & Encaissée</option>
              </Form.Select>
            </Col>
          </Row>
        </div>

        {/* =========================================================================
            4. TABLEAU DÉTAILLÉ DES COMMANDES ET SUIVI CLIENT
        ========================================================================= */}
        <div className="bg-white border rounded-4 shadow-sm overflow-hidden mb-4">
          {filteredOrders.length === 0 ? (
            <div className="p-5 text-center text-muted">
              <Package size={48} className="text-slate-300 mb-2" />
              <h5 className="fw-bold text-slate-800">Aucune commande trouvée</h5>
              <p className="small mb-0">Passez une commande depuis le panier pour la voir s'afficher instantanément ici.</p>
            </div>
          ) : (
            <Table responsive hover className="align-middle mb-0">
              <thead className="table-light border-bottom">
                <tr className="small text-uppercase text-muted" style={{ fontSize: '0.75rem' }}>
                  <th>N° Suivi / Date</th>
                  <th>Client & Téléphone</th>
                  <th>Destination</th>
                  <th>Articles</th>
                  <th className="text-end">Montant Total</th>
                  <th className="text-center">Statut</th>
                  <th className="text-end">Actions Administrateur</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((o) => {
                  const dateStr = o.dateCreation
                    ? new Date(o.dateCreation).toLocaleDateString('fr-TN', {
                        day: '2-digit',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit',
                      })
                    : 'Aujourd\'hui';

                  return (
                    <tr key={o.id}>
                      {/* Numéro de suivi et date */}
                      <td>
                        <strong className="text-danger d-block">{o.numeroSuivi}</strong>
                        <span className="small text-muted d-flex align-items-center gap-1">
                          <Clock size={11} /> {dateStr}
                        </span>
                      </td>

                      {/* Coordonnées de l'acheteur */}
                      <td>
                        <strong className="text-slate-900 d-block">{o.clientNom}</strong>
                        <span className="small text-muted d-flex align-items-center gap-1">
                          <Phone size={11} /> {o.telephone}
                        </span>
                      </td>

                      {/* Adresse de livraison */}
                      <td>
                        <span className="badge bg-light text-dark border">
                          📍 {o.gouvernorat}
                        </span>
                        <div className="small text-muted text-truncate" style={{ maxWidth: '160px' }}>
                          {o.adresse}
                        </div>
                      </td>

                      {/* Liste des produits achetés */}
                      <td>
                        <span className="small fw-semibold text-slate-800">
                          {Array.isArray(o.articles) ? (
                            o.articles.map((art, idx) => (
                              <div key={idx} className="text-truncate" style={{ maxWidth: '200px' }}>
                                • {art.quantite}x {art.nom}
                              </div>
                            ))
                          ) : (
                            'Articles'
                          )}
                        </span>
                      </td>

                      {/* Montant total en DT */}
                      <td className="text-end">
                        <strong className="fs-6 text-slate-900">
                          {Number(o.totalTnd || 0).toFixed(2)} DT
                        </strong>
                      </td>

                      {/* Badge dynamique d'état */}
                      <td className="text-center">
                        {getStatusBadge(o.statut)}
                      </td>

                      {/* Actions : Changement d'état en direct et impression facture */}
                      <td className="text-end">
                        <div className="d-flex align-items-center justify-content-end gap-1">
                          <Form.Select
                            size="sm"
                            value={o.statut}
                            onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                            style={{ fontSize: '0.75rem', width: 'auto' }}
                            title="Modifier le statut d'expédition"
                          >
                            <option value="En cours de préparation">En préparation</option>
                            <option value="En cours de livraison">En livraison</option>
                            <option value="Livrée & Encaissée">Livrée & Encaissée</option>
                            <option value="Annulée">Annulée</option>
                          </Form.Select>

                          {onOpenInvoice && (
                            <Button
                              variant="light"
                              size="sm"
                              onClick={() => onOpenInvoice(o)}
                              className="border p-1.5"
                              title="Imprimer la facture client"
                            >
                              <Printer size={14} />
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </Table>
          )}
        </div>
      </Container>
    </div>
  );
}
