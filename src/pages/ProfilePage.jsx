// Fichier ProfilePage.jsx : module de l'application E-Commerce React (3LIG ISG-Sousse)
import React, { useState, useEffect, useMemo } from 'react';
import { Container, Row, Col, Card, Form, Button, Badge, ProgressBar, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { User, MapPin, Award, Calculator, Trash2, Plus, CheckCircle2 } from 'lucide-react';

const PROFILE_STORAGE_KEY = 'tourevape_client_profile';
const ADDRESSES_STORAGE_KEY = 'tourevape_client_addresses';

/**
 * Page Espace Client (/profil)
 * Regroupe le profil, le carnet d'adresses, le programme de fidélité
 * et un simulateur de paiement par facilité (3x, 6x, 12x).
 */
export function ProfilePage() {
  // Lecture des commandes depuis localStorage pour le calcul des points
  const orders = useMemo(() => {
    try {
      const saved = localStorage.getItem('tourevape_orders');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  }, []);
  // --- 1. Informations personnelles (useState + localStorage) ---
  const [profile, setProfile] = useState(() => {
    try {
      const saved = localStorage.getItem(PROFILE_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignorer erreur de lecture
    }
    return {
      nomComplet: 'Famory Touré',
      email: 'client@mytek-store.tn',
      telephone: '+216 55 123 456',
    };
  });
  const [savedAlert, setSavedAlert] = useState(false);

  // --- 2. Carnet d'adresses (useState + useEffect) ---
  const [addresses, setAddresses] = useState(() => {
    try {
      const saved = localStorage.getItem(ADDRESSES_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignorer
    }
    return [
      {
        id: 'addr-1',
        titre: 'Domicile',
        gouvernorat: 'Sousse',
        adresse: 'Avenue de la Corniche, Immeuble Yasmin',
        parDefaut: true,
      },
    ];
  });

  const [newTitle, setNewTitle] = useState('');
  const [newGov, setNewGov] = useState('Sousse');
  const [newStreet, setNewStreet] = useState('');

  // --- 3. Simulateur de paiement par facilité ---
  const [simMontant, setSimMontant] = useState(1500);
  const [simMois, setSimMois] = useState(6);

  useEffect(() => {
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // ignorer
    }
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem(ADDRESSES_STORAGE_KEY, JSON.stringify(addresses));
    } catch {
      // ignorer
    }
  }, [addresses]);

  // --- Calcul dynamique des points de fidélité (useMemo) ---
  const loyalty = useMemo(() => {
    const totalSpent = orders.reduce((sum, o) => sum + Number(o.totalTND || 0), 0);
    const points = Math.floor(totalSpent / 10); // 10 TND = 1 point
    let niveau = 'Bronze';
    let nextGoal = 200;
    let variant = 'warning';

    if (points >= 500) {
      niveau = 'Or (VIP)';
      nextGoal = 1000;
      variant = 'success';
    } else if (points >= 200) {
      niveau = 'Argent';
      nextGoal = 500;
      variant = 'info';
    }

    const progress = Math.min(100, Math.round((points / nextGoal) * 100));
    return { totalSpent, points, niveau, nextGoal, progress, variant };
  }, [orders]);

  const mensualite = useMemo(() => {
    const m = Number(simMontant) || 0;
    return (m / simMois).toFixed(2);
  }, [simMontant, simMois]);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setSavedAlert(true);
    setTimeout(() => setSavedAlert(false), 2500);
  };

  const handleAddAddress = (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newStreet.trim()) return;

    const item = {
      id: `addr-${Date.now()}`,
      titre: newTitle.trim(),
      gouvernorat: newGov,
      adresse: newStreet.trim(),
      parDefaut: addresses.length === 0,
    };
    setAddresses((prev) => [...prev, item]);
    setNewTitle('');
    setNewStreet('');
  };

  const handleSetDefault = (id) => {
    setAddresses((prev) =>
      prev.map((a) => ({ ...a, parDefaut: a.id === id }))
    );
  };

  const handleDeleteAddress = (id) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
  };

  return (
    <Container className="py-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
        <div>
          <h2 className="fw-bold mb-1 d-flex align-items-center gap-2">
            <User className="text-danger" size={26} />
            Espace Client & Fidélité
          </h2>
          <p className="text-muted mb-0">
            Gérez vos coordonnées, vos adresses de livraison et vos points de fidélité.
          </p>
        </div>
        <Link to="/catalogue" className="btn btn-outline-dark btn-sm">
          Retour au Catalogue
        </Link>
      </div>

      {savedAlert && (
        <Alert variant="success" className="d-flex align-items-center gap-2">
          <CheckCircle2 size={18} />
          Profil enregistré localement avec succès !
        </Alert>
      )}

      <Row className="g-4">
        {/* Colonne gauche : Profil + Programme de Fidélité */}
        <Col lg={5}>
          <Card className="shadow-sm border-0 mb-4">
            <Card.Header className="bg-dark text-white fw-bold d-flex align-items-center gap-2">
              <Award size={18} className="text-warning" />
              Programme de Fidélité MyTek
            </Card.Header>
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="fw-semibold">Niveau actuel :</span>
                <Badge bg={loyalty.variant} className="fs-6 px-3 py-1">
                  {loyalty.niveau}
                </Badge>
              </div>
              <p className="mb-1 small text-muted">
                Points cumulés : <strong>{loyalty.points} pts</strong> / {loyalty.nextGoal} pts
              </p>
              <ProgressBar
                now={loyalty.progress}
                variant={loyalty.variant}
                label={`${loyalty.progress}%`}
                className="mb-3"
                style={{ height: '20px' }}
              />
              <div className="small text-muted">
                Total dépensé : <strong>{loyalty.totalSpent.toFixed(2)} TND</strong> (10 TND = 1 point)
              </div>
            </Card.Body>
          </Card>

          <Card className="shadow-sm border-0">
            <Card.Header className="bg-white fw-bold">
              Mes Informations Personnelles
            </Card.Header>
            <Card.Body>
              <Form onSubmit={handleSaveProfile}>
                <Form.Group className="mb-3">
                  <Form.Label>Nom complet</Form.Label>
                  <Form.Control
                    type="text"
                    value={profile.nomComplet}
                    onChange={(e) => setProfile({ ...profile, nomComplet: e.target.value })}
                    required
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    required
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Téléphone</Form.Label>
                  <Form.Control
                    type="text"
                    value={profile.telephone}
                    onChange={(e) => setProfile({ ...profile, telephone: e.target.value })}
                    required
                  />
                </Form.Group>
                <Button type="submit" variant="danger" className="w-100 fw-semibold">
                  Enregistrer mes informations
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>

        {/* Colonne droite : Carnet d'Adresses + Simulateur Facilité */}
        <Col lg={7}>
          <Card className="shadow-sm border-0 mb-4">
            <Card.Header className="bg-white fw-bold d-flex align-items-center gap-2">
              <MapPin size={18} className="text-danger" />
              Carnet d&apos;Adresses de Livraison
            </Card.Header>
            <Card.Body>
              {addresses.length === 0 ? (
                <Alert variant="light" className="border">
                  Aucune adresse enregistrée. Ajoutez-en une ci-dessous.
                </Alert>
              ) : (
                <div className="d-flex flex-column gap-2 mb-4">
                  {addresses.map((addr) => (
                    <div
                      key={addr.id}
                      className="p-3 border rounded d-flex justify-content-between align-items-center bg-light"
                    >
                      <div>
                        <div className="fw-bold d-flex align-items-center gap-2">
                          {addr.titre}
                          {addr.parDefaut && <Badge bg="success">Par défaut</Badge>}
                        </div>
                        <div className="small text-muted">
                          {addr.gouvernorat} — {addr.adresse}
                        </div>
                      </div>
                      <div className="d-flex gap-2">
                        {!addr.parDefaut && (
                          <Button
                            size="sm"
                            variant="outline-secondary"
                            onClick={() => handleSetDefault(addr.id)}
                          >
                            Définir par défaut
                          </Button>
                        )}
                        <Button
                          size="sm"
                          variant="outline-danger"
                          onClick={() => handleDeleteAddress(addr.id)}
                          title="Supprimer"
                        >
                          <Trash2 size={15} />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <Form onSubmit={handleAddAddress} className="border-top pt-3">
                <h6 className="fw-bold mb-3">Ajouter une nouvelle adresse</h6>
                <Row className="g-2">
                  <Col md={4}>
                    <Form.Control
                      type="text"
                      placeholder="Titre (ex: Bureau)"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      required
                    />
                  </Col>
                  <Col md={3}>
                    <Form.Select value={newGov} onChange={(e) => setNewGov(e.target.value)}>
                      <option value="Sousse">Sousse</option>
                      <option value="Tunis">Tunis</option>
                      <option value="Sfax">Sfax</option>
                      <option value="Monastir">Monastir</option>
                      <option value="Nabeul">Nabeul</option>
                      <option value="Bizerte">Bizerte</option>
                    </Form.Select>
                  </Col>
                  <Col md={5}>
                    <Form.Control
                      type="text"
                      placeholder="Rue, immeuble..."
                      value={newStreet}
                      onChange={(e) => setNewStreet(e.target.value)}
                      required
                    />
                  </Col>
                </Row>
                <Button type="submit" variant="dark" size="sm" className="mt-3 d-flex align-items-center gap-1">
                  <Plus size={16} /> Ajouter l&apos;adresse
                </Button>
              </Form>
            </Card.Body>
          </Card>

          <Card className="shadow-sm border-0">
            <Card.Header className="bg-white fw-bold d-flex align-items-center gap-2">
              <Calculator size={18} className="text-danger" />
              Simulateur de Paiement par Facilité (Sans Frais)
            </Card.Header>
            <Card.Body>
              <Row className="g-3 align-items-end">
                <Col md={5}>
                  <Form.Label>Montant de l&apos;achat (TND)</Form.Label>
                  <Form.Control
                    type="number"
                    min={100}
                    step={50}
                    value={simMontant}
                    onChange={(e) => setSimMontant(e.target.value)}
                  />
                </Col>
                <Col md={4}>
                  <Form.Label>Durée</Form.Label>
                  <Form.Select value={simMois} onChange={(e) => setSimMois(Number(e.target.value))}>
                    <option value={3}>3 mois (0 %)</option>
                    <option value={6}>6 mois (0 %)</option>
                    <option value={12}>12 mois (0 %)</option>
                  </Form.Select>
                </Col>
                <Col md={3}>
                  <div className="p-2 bg-light border rounded text-center">
                    <div className="small text-muted">Mensualité</div>
                    <div className="fw-bold text-danger fs-5">{mensualite} TND</div>
                  </div>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
