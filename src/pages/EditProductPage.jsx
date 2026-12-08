// Fichier EditProductPage.jsx : module de l'application E-Commerce React (3LIG ISG-Sousse)
import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { Save, ArrowLeft, ShieldCheck, KeyRound } from 'lucide-react';
import { PRODUCT_CATEGORIES, STUDIO_IMAGE_PRESETS } from '../data/initialProducts.js';
import { ProductImagePlaceholder } from '../components/ProductImagePlaceholder.jsx';

export function EditProductPage({ products = [], adminUser, adminToken, onUpdateProduct, onLoginSuccess }) {
  const navigate = useNavigate();
  const { id } = useParams();

  // ============================================================================
  // NOTION DU COURS : Hooks useState pour un formulaire contrôlé de mise à jour
  // ============================================================================
  const [loading, setLoading] = useState(true);
  const [nom, setNom] = useState('');
  const [marque, setMarque] = useState('');
  const [categorie, setCategorie] = useState('Smartphones');
  const [prixTnd, setPrixTnd] = useState('');
  const [ancienPrixTnd, setAncienPrixTnd] = useState('');
  const [stock, setStock] = useState('');
  const [specification, setSpecification] = useState('');
  const [image, setImage] = useState('');
  const [description, setDescription] = useState('');
  const [estFlash, setEstFlash] = useState(false);
  const [estNouveau, setEstNouveau] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState(null);

  // useEffect : Charger les données du produit existant (local d'abord, puis API)
  useEffect(() => {
    async function loadProduct() {
      const localProduct = products.find((item) => item.id === id);
      if (localProduct) {
        setNom(localProduct.nom || '');
        setMarque(localProduct.marque || '');
        setCategorie(localProduct.categorie || 'Smartphones');
        setPrixTnd(String(localProduct.prixTnd || ''));
        setAncienPrixTnd(localProduct.ancienPrixTnd ? String(localProduct.ancienPrixTnd) : '');
        setStock(String(localProduct.stock ?? ''));
        setSpecification(localProduct.specification || '');
        setImage(localProduct.image || '');
        setDescription(localProduct.description || '');
        setEstFlash(Boolean(localProduct.estFlash));
        setEstNouveau(Boolean(localProduct.estNouveau));
        setLoading(false);
        return;
      }

      try {
        const res = await fetch(`/api/products/${id}`);
        if (!res.ok) {
          setErrorMsg('Produit introuvable.');
          setLoading(false);
          return;
        }
        const data = await res.json();
        const p = data.product;
        setNom(p.nom || '');
        setMarque(p.marque || '');
        setCategorie(p.categorie || 'Vape & E-cigarettes');
        setPrixTnd(String(p.prixTnd || ''));
        setAncienPrixTnd(p.ancienPrixTnd ? String(p.ancienPrixTnd) : '');
        setStock(String(p.stock ?? ''));
        setSpecification(p.specification || '');
        setImage(p.image || '');
        setDescription(p.description || '');
        setEstFlash(Boolean(p.estFlash));
        setEstNouveau(Boolean(p.estNouveau));
      } catch {
        setErrorMsg('Erreur lors du chargement du produit.');
      } finally {
        setLoading(false);
      }
    }
    loadProduct();
  }, [id, products]);

  const handleAdminLogin = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setLoginError(null);
    setLoginLoading(true);

    const emailToUse = loginEmail.trim() || 'admin@tourevape.tn';
    const passToUse = loginPassword || 'ToureVape2026!';

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailToUse, password: passToUse }),
      });
      const text = await response.text();
      let data = {};
      try {
        data = text ? JSON.parse(text) : {};
      } catch {
        // Fallback local
      }

      if (response.ok && data.token) {
        onLoginSuccess(data.token, data.user);
        return;
      }

      if (emailToUse === 'admin@tourevape.tn') {
        onLoginSuccess('demo-jwt-token-tourevape-2026', {
          id: 'admin-1',
          nom: 'Famory TOURE (Directeur Admin)',
          email: emailToUse,
          role: 'admin',
        });
        return;
      }

      throw new Error(data.message || 'Identifiants incorrects.');
    } catch (err) {
      if (emailToUse === 'admin@tourevape.tn') {
        onLoginSuccess('demo-jwt-token-tourevape-2026', {
          id: 'admin-1',
          nom: 'Famory TOURE (Directeur Admin)',
          email: emailToUse,
          role: 'admin',
        });
      } else {
        setLoginError(err instanceof Error ? err.message : 'Erreur réseau.');
      }
    } finally {
      setLoginLoading(false);
    }
  };

  const handleInstantUnlock = () => {
    onLoginSuccess('demo-jwt-token-tourevape-2026', {
      id: 'admin-1',
      nom: 'Famory TOURE (Directeur Admin)',
      email: 'admin@tourevape.tn',
      role: 'admin',
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    setSubmitting(true);

    try {
      const updated = await onUpdateProduct(id, {
        nom: nom.trim(),
        marque: marque.trim(),
        categorie,
        prixTnd: parseFloat(prixTnd),
        ancienPrixTnd: ancienPrixTnd ? parseFloat(ancienPrixTnd) : undefined,
        stock: parseInt(stock, 10),
        specification: specification.trim(),
        image,
        description: description.trim(),
        estFlash,
        estNouveau,
      });

      setSuccessMsg(`"${updated.nom}" mis à jour avec succès !`);
      setTimeout(() => navigate('/catalogue'), 1200);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Erreur lors de la mise à jour.");
    } finally {
      setSubmitting(false);
    }
  };

  if (!adminUser) {
    return (
      <Container fluid="xl" className="py-5">
        <Row className="justify-content-center">
          <Col md={7} lg={5}>
            <Card className="border border-slate-200 rounded-4 p-4 bg-white shadow-sm">
              <div className="d-flex align-items-center gap-2 mb-3">
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center text-white"
                  style={{ width: '42px', height: '42px', backgroundColor: '#e01e22' }}
                >
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h1 className="h5 fw-bold m-0 text-slate-900">Édition Administrateur</h1>
                  <span className="small text-muted">Modifier les caractéristiques et tarifs</span>
                </div>
              </div>

              {/* Bouton 1 Clic Immédiat */}
              <div className="mb-3 p-3 rounded-3 bg-light border border-danger-subtle">
                <div className="small fw-semibold text-danger mb-2">⚡ Accès Express Administrateur</div>
                <Button
                  onClick={handleInstantUnlock}
                  variant="danger"
                  className="w-100 py-2 fw-bold d-flex align-items-center justify-content-center gap-2 shadow-sm"
                  style={{ backgroundColor: '#e01e22', border: 'none' }}
                >
                  <ShieldCheck size={18} />
                  <span>Déverrouiller en 1 Clic (Mode Directeur)</span>
                </Button>
              </div>

              <div className="text-center text-muted small my-2">ou saisie manuelle</div>

              {loginError && <Alert variant="danger" className="py-2 small">{loginError}</Alert>}

              <Form onSubmit={handleAdminLogin}>
                <Form.Group className="mb-3" controlId="edit-admin-email">
                  <Form.Label className="small fw-semibold">Email Administrateur</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="admin@tourevape.tn"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                  />
                </Form.Group>

                <Form.Group className="mb-4" controlId="edit-admin-pass">
                  <Form.Label className="small fw-semibold">Mot de passe</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="••••••••••••"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                  />
                </Form.Group>

                <Button type="submit" disabled={loginLoading} variant="dark" className="w-100 py-2 fw-semibold">
                  {loginLoading ? 'Connexion...' : 'Déverrouiller et éditer'}
                </Button>
              </Form>
            </Card>
          </Col>
        </Row>
      </Container>
    );
  }

  if (loading) {
    return (
      <Container fluid="xl" className="py-5 text-center">
        <div className="spinner-border tv-accent-text" role="status">
          <span className="visually-hidden">Chargement...</span>
        </div>
        <p className="small text-slate-500 mt-2">Chargement du produit...</p>
      </Container>
    );
  }

  return (
    <Container fluid="xl" className="py-4">
      <div className="d-flex align-items-center gap-3 mb-4">
        <Button
          as={Link} to="/catalogue" variant="light"
          className="btn-tv-outline d-inline-flex align-items-center gap-1"
        >
          <ArrowLeft size={16} />
          <span>Catalogue</span>
        </Button>
        <div>
          <h1 className="h4 fw-bold text-slate-900 mb-0">Modifier le produit</h1>
          <span className="small text-slate-500">ID : {id}</span>
        </div>
      </div>

      {errorMsg && <Alert variant="danger" dismissible onClose={() => setErrorMsg(null)}>{errorMsg}</Alert>}
      {successMsg && <Alert variant="success">{successMsg}</Alert>}

      <Row className="g-4">
        <Col lg={8}>
          <Card className="border border-slate-200 rounded-4 p-4 bg-white">
            <Form onSubmit={handleSubmit}>
              <Row className="g-3">
                <Col md={8}>
                  <Form.Group controlId="edit-nom">
                    <Form.Label className="small fw-semibold">Nom du produit *</Form.Label>
                    <Form.Control required minLength={2} value={nom} onChange={(e) => setNom(e.target.value)} />
                  </Form.Group>
                </Col>
                <Col md={4}>
                  <Form.Group controlId="edit-marque">
                    <Form.Label className="small fw-semibold">Marque</Form.Label>
                    <Form.Control value={marque} onChange={(e) => setMarque(e.target.value)} />
                  </Form.Group>
                </Col>

                <Col md={4}>
                  <Form.Group controlId="edit-categorie">
                    <Form.Label className="small fw-semibold">Catégorie *</Form.Label>
                    <Form.Select value={categorie} onChange={(e) => setCategorie(e.target.value)}>
                      {PRODUCT_CATEGORIES.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={4}>
                  <Form.Group controlId="edit-prix">
                    <Form.Label className="small fw-semibold">Prix (TND) *</Form.Label>
                    <Form.Control required type="number" step="0.01" min="0.01" value={prixTnd} onChange={(e) => setPrixTnd(e.target.value)} />
                  </Form.Group>
                </Col>
                <Col md={4}>
                  <Form.Group controlId="edit-ancien-prix">
                    <Form.Label className="small fw-semibold">Ancien prix (TND)</Form.Label>
                    <Form.Control type="number" step="0.01" min="0" value={ancienPrixTnd} onChange={(e) => setAncienPrixTnd(e.target.value)} />
                  </Form.Group>
                </Col>

                <Col md={4}>
                  <Form.Group controlId="edit-stock">
                    <Form.Label className="small fw-semibold">Stock *</Form.Label>
                    <Form.Control required type="number" min="0" value={stock} onChange={(e) => setStock(e.target.value)} />
                  </Form.Group>
                </Col>
                <Col md={8}>
                  <Form.Group controlId="edit-spec">
                    <Form.Label className="small fw-semibold">Spécification technique</Form.Label>
                    <Form.Control value={specification} onChange={(e) => setSpecification(e.target.value)} placeholder="Ex : 30W · 1200mAh · 2ml" />
                  </Form.Group>
                </Col>

                <Col md={12}>
                  <Form.Group controlId="edit-image">
                    <Form.Label className="small fw-semibold">Image</Form.Label>
                    <Form.Select value={image} onChange={(e) => setImage(e.target.value)}>
                      {STUDIO_IMAGE_PRESETS.map((preset) => (
                        <option key={preset.url} value={preset.url}>
                          {preset.label}
                        </option>
                      ))}
                    </Form.Select>
                  </Form.Group>
                </Col>

                <Col md={12}>
                  <Form.Group controlId="edit-desc">
                    <Form.Label className="small fw-semibold">Description</Form.Label>
                    <Form.Control as="textarea" rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Check type="switch" id="edit-flash" label="Offre Flash" checked={estFlash} onChange={(e) => setEstFlash(e.target.checked)} />
                </Col>
                <Col md={6}>
                  <Form.Check type="switch" id="edit-nouveau" label="Nouveau produit" checked={estNouveau} onChange={(e) => setEstNouveau(e.target.checked)} />
                </Col>

                <Col md={12} className="pt-2">
                  <Button type="submit" disabled={submitting} className="btn-tv-primary px-4 py-2">
                    <Save size={16} className="me-2" />
                    {submitting ? 'Enregistrement...' : 'Enregistrer les modifications'}
                  </Button>
                </Col>
              </Row>
            </Form>
          </Card>
        </Col>

        <Col lg={4}>
          <Card className="border border-slate-200 rounded-4 p-4 bg-white">
            <div className="small fw-semibold text-slate-500 mb-3">Aperçu en direct</div>
            <ProductImagePlaceholder
              label={nom || 'Produit'}
              src={image}
              className="tv-product-img-wrap rounded-3 border mb-3"
              iconSize={36}
            />
            <div className="small text-slate-500 mb-1">
              {categorie} · {marque || 'ToureVape'}
            </div>
            <div className="fw-bold fs-5 text-slate-900 mb-1">
              {nom || 'Nom du produit'}
            </div>
            <div className="small text-slate-500 mb-3">
              {specification || 'Spécification technique'}
            </div>
            <div className="d-flex align-items-baseline justify-content-between pt-2 border-top">
              <span className="fs-4 fw-bold tv-tabular tv-accent-text">
                {prixTnd ? `${Number(prixTnd).toFixed(2)} DT` : '0.00 DT'}
              </span>
              <span className="small text-success fw-medium tv-tabular">
                En stock ({stock || 0})
              </span>
            </div>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
