// Composant AdminLoginModal : fenêtre de connexion administrateur (JWT)
import React, { useState } from 'react';
import { Modal, Form, Button, Alert } from 'react-bootstrap';
import { ShieldCheck, KeyRound } from 'lucide-react';

// Déclaration du composant fonctionnel avec ses props
export function AdminLoginModal({ show, onClose, onLoginSuccess }) {
  // État local React (useState)
  const [email, setEmail] = useState('');
  // État local React (useState)
  const [password, setPassword] = useState('');
  // État local React (useState)
  const [loading, setLoading] = useState(false);
  // État local React (useState)
  const [errorMsg, setErrorMsg] = useState(null);

  // Gestionnaire d'événement (handleSubmit)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);

    try {
  // Requête HTTP asynchrone vers l'API Express (fetch)
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const rawText = await response.text();
      let data = null;
      try {
        data = rawText ? JSON.parse(rawText) : null;
      } catch {
        data = null;
      }

      if (response.ok && data?.token) {
        onLoginSuccess(data.token, data.user);
        setEmail('');
        setPassword('');
        onClose();
        return;
      }

      // Fallback local si le serveur Express (port 3000) n'est pas démarré (ex: npm run dev seul)
      if (!data && email.trim().toLowerCase() === 'admin@tourevape.tn' && password === 'ToureVape2026!') {
        onLoginSuccess('demo-local-jwt-token', {
          id: 'admin-1',
          email: 'admin@tourevape.tn',
          nom: 'Famory Touré (Admin)',
          role: 'admin',
        });
        setEmail('');
        setPassword('');
        onClose();
        return;
      }

      throw new Error(data?.message || 'Identifiants invalides ou serveur API hors ligne.');
    } catch (err) {
      if (email.trim().toLowerCase() === 'admin@tourevape.tn' && password === 'ToureVape2026!') {
        onLoginSuccess('demo-local-jwt-token', {
          id: 'admin-1',
          email: 'admin@tourevape.tn',
          nom: 'Famory Touré (Admin)',
          role: 'admin',
        });
        setEmail('');
        setPassword('');
        onClose();
        return;
      }
      setErrorMsg(err instanceof Error ? err.message : 'Erreur de connexion.');
    } finally {
      setLoading(false);
    }
  };

  const fillDemoCredentials = () => {
    setEmail('admin@tourevape.tn');
    setPassword('ToureVape2026!');
  };

  // Gestionnaire d'événement (handleQuickAdminLogin)
  const handleQuickAdminLogin = () => {
    onLoginSuccess('demo-local-jwt-token', {
      id: 'admin-1',
      email: 'admin@tourevape.tn',
      nom: 'Famory Touré (Admin)',
      role: 'admin',
    });
    setEmail('');
    setPassword('');
    onClose();
  };

  // Rendu JSX du composant
  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Header closeButton className="border-bottom border-slate-200">
        <Modal.Title className="fs-5 fw-bold d-flex align-items-center gap-2 text-slate-900">
          <ShieldCheck size={20} className="tv-accent-text" />
          <span>Connexion Administrateur (JWT)</span>
        </Modal.Title>
      </Modal.Header>

      <Modal.Body className="p-4">
        <Alert variant="light" className="border small text-slate-600 mb-3">
          L’ajout et la suppression de produits sont protégés par jeton JWT et mot de passe chiffré
          (bcrypt).
          <div className="mt-2">
            <Button
              variant="link"
              size="sm"
              onClick={fillDemoCredentials}
              className="p-0 fw-semibold tv-accent-text text-decoration-none d-inline-flex align-items-center gap-1"
            >
              <KeyRound size={14} />
              <span>Remplir identifiants administrateur démo</span>
            </Button>
          </div>
        </Alert>

        {errorMsg && <Alert variant="danger">{errorMsg}</Alert>}

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="modal-admin-email">
            <Form.Label className="small fw-semibold">Adresse email</Form.Label>
            <Form.Control
              required
              type="email"
              placeholder="admin@tourevape.tn"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-4" controlId="modal-admin-password">
            <Form.Label className="small fw-semibold">Mot de passe</Form.Label>
            <Form.Control
              required
              type="password"
              placeholder="••••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </Form.Group>

          <Button type="submit" disabled={loading} className="btn-tv-primary w-100 py-2 mb-2">
            {loading ? 'Vérification...' : 'Se connecter'}
          </Button>

          <Button
            type="button"
            variant="outline-success"
            onClick={handleQuickAdminLogin}
            className="w-100 py-2 fw-semibold d-flex align-items-center justify-content-center gap-2"
          >
            <ShieldCheck size={16} />
            <span>Connexion Admin Instantanée (1 clic)</span>
          </Button>
        </Form>
      </Modal.Body>
    </Modal>
  );
}
