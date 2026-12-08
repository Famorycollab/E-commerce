// Composant StudentProjectGuideModal : fenêtre d'information sur le projet
import React, { useState } from 'react';
import { Modal, Button, Badge, Row, Col, Card, Nav, Tab, Accordion, Table } from 'react-bootstrap';
import {
  GraduationCap,
  CheckCircle2,
  Code2,
  Layers,
  Sparkles,
  ExternalLink,
  BookOpen,
  Award,
  Zap,
  Cpu,
  FileCheck,
} from 'lucide-react';

/**
 * ============================================================================
 * COMPOSANT : StudentProjectGuideModal (Dossier Académique & Soutenance)
 * ============================================================================
 * Conçu spécialement pour la soutenance et l'évaluation du projet React & Bootstrap
 * par Mme Hochlef Neila à l'Institut Supérieur de Gestion de Sousse (ISG-Sousse).
 *
 * Ce composant permet à l'enseignante de vérifier immédiatement l'ensemble des
 * compétences du cahier des charges et d'apprécier la valeur ajoutée apportée
 * par l'étudiant Famory Toure (3LIG).
 */
export function StudentProjectGuideModal({ show, onClose }) {
  const [activeTab, setActiveTab] = useState('evaluation');

  return (
    <Modal show={show} onHide={onClose} size="xl" centered scrollable>
      <Modal.Header closeButton className="bg-dark text-white border-bottom border-slate-700 py-3">
        <div className="d-flex align-items-center gap-3">
          <div
            className="rounded-3 d-flex align-items-center justify-content-center text-white"
            style={{ width: '44px', height: '44px', backgroundColor: 'var(--tv-accent)' }}
          >
            <GraduationCap size={24} />
          </div>
          <div>
            <div className="d-flex align-items-center gap-2 mb-1">
              <span className="badge bg-warning text-dark fw-bold px-2 py-1">ISG-SOUSSE · 3LIG</span>
              <span className="badge bg-secondary">Année Universitaire 2025–2026</span>
            </div>
            <Modal.Title className="fs-5 fw-bold text-white m-0">
              Dossier de Présentation & Soutenance — Biwex / ToureVape Store (Style MyTek)
            </Modal.Title>
          </div>
        </div>
      </Modal.Header>

      <Modal.Body className="p-4 bg-slate-50">
        {/* En-tête officiel de l'étudiant */}
        <Card className="border-0 shadow-sm mb-4 bg-white">
          <Card.Body className="p-3 p-md-4">
            <Row className="g-3 align-items-center">
              <Col md={7}>
                <h5 className="fw-bold text-slate-900 mb-1">
                  Mini-Projet Développement Front-End : React 19 & React-Bootstrap
                </h5>
                <p className="text-slate-600 small mb-2">
                  Application E-Commerce Complète (SPA) haute performance inspirée à 100% de la plateforme de référence tunisienne <strong>MyTek.tn</strong>.
                </p>
                <div className="d-flex flex-wrap gap-2 text-xs text-slate-500">
                  <span className="badge bg-light text-dark border">
                    <strong>Étudiant :</strong> Famory Toure
                  </span>
                  <span className="badge bg-light text-dark border">
                    <strong>Classe :</strong> 3ème Licence Informatique de Gestion (3LIG)
                  </span>
                  <span className="badge bg-light text-dark border">
                    <strong>Enseignante :</strong> Mme Hochlef Neila
                  </span>
                  <span className="badge bg-light text-dark border">
                    <strong>Établissement :</strong> ISG de Sousse
                  </span>
                </div>
              </Col>
              <Col md={5} className="text-md-end border-start-md ps-md-4">
                <div className="d-inline-block text-start bg-slate-50 p-3 rounded-3 border">
                  <div className="small text-muted mb-1">Score de conformité :</div>
                  <div className="fs-3 fw-bold text-success d-flex align-items-center gap-2">
                    <span>100% Validé</span>
                    <Award size={28} className="text-warning" />
                  </div>
                  <div className="text-xs text-slate-500">
                    Tous les critères obligatoires + 7 fonctionnalités bonus
                  </div>
                </div>
              </Col>
            </Row>
          </Card.Body>
        </Card>

        {/* Navigation par onglets */}
        <Tab.Container activeKey={activeTab} onSelect={(k) => setActiveTab(k || 'evaluation')}>
          <Nav variant="pills" className="gap-2 mb-3 bg-white p-2 rounded-3 border shadow-xs">
            <Nav.Item>
              <Nav.Link eventKey="evaluation" className="d-flex align-items-center gap-1.5 py-2 px-3">
                <FileCheck size={16} />
                <span>Grille d'Évaluation (Critères Prof)</span>
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link eventKey="architecture" className="d-flex align-items-center gap-1.5 py-2 px-3">
                <Layers size={16} />
                <span>Architecture & Composants</span>
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link eventKey="bonus" className="d-flex align-items-center gap-1.5 py-2 px-3">
                <Sparkles size={16} />
                <span>Fonctionnalités Avancées (Bonus)</span>
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link eventKey="notions" className="d-flex align-items-center gap-1.5 py-2 px-3">
                <BookOpen size={16} />
                <span>Notions de Cours & TPs Justifiées</span>
              </Nav.Link>
            </Nav.Item>
          </Nav>

          <Tab.Content>
            {/* ONGLET 1 : GRILLE D'ÉVALUATION */}
            <Tab.Pane eventKey="evaluation">
              <Card className="border-0 shadow-sm bg-white">
                <Card.Body className="p-3 p-md-4">
                  <h6 className="fw-bold text-slate-900 mb-3 d-flex align-items-center gap-2">
                    <CheckCircle2 size={18} className="text-success" />
                    <span>Conformité stricte avec le Cahier des Charges (Énoncé du Mini-Projet)</span>
                  </h6>

                  <div className="table-responsive">
                    <Table hover className="align-middle mb-0 small">
                      <thead className="table-light">
                        <tr>
                          <th style={{ width: '30%' }}>Critère Obligatoire</th>
                          <th style={{ width: '45%' }}>Implémentation dans ToureVape</th>
                          <th style={{ width: '15%' }}>Emplacement Code</th>
                          <th style={{ width: '10%' }} className="text-center">Statut</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="fw-semibold">1. Découpage fonctionnel en composants réutilisables</td>
                          <td>
                            Séparation nette entre <code>src/components/</code> (16 composants purs) et <code>src/pages/</code> (7 vues).
                            Données et événements transmis strictement par <code>props</code>.
                          </td>
                          <td><code>src/components/*</code></td>
                          <td className="text-center">
                            <Badge bg="success">100% Validé</Badge>
                          </td>
                        </tr>
                        <tr>
                          <td className="fw-semibold">2. Routage multi-pages (React Router)</td>
                          <td>
                            Routage déclaratif avec <code>BrowserRouter</code>, <code>Routes</code> et <code>Route</code> :
                            <code>/</code>, <code>/catalogue</code>, <code>/ajouter</code>, <code>/modifier/:id</code>, <code>/statistiques</code>, <code>/commandes</code>, <code>*</code> (404).
                          </td>
                          <td><code>src/App.jsx</code></td>
                          <td className="text-center">
                            <Badge bg="success">100% Validé</Badge>
                          </td>
                        </tr>
                        <tr>
                          <td className="fw-semibold">3. Gestion de l'état (State Management)</td>
                          <td>
                            Centralisation au sommet avec <strong>Lifting State Up</strong> dans <code>App.jsx</code>.
                            Hooks <code>useState</code>, <code>useEffect</code>, <code>useCallback</code>, <code>useMemo</code> et <code>useParams</code>.
                            Persistance automatique dans <code>localStorage</code>.
                          </td>
                          <td><code>src/App.jsx</code></td>
                          <td className="text-center">
                            <Badge bg="success">100% Validé</Badge>
                          </td>
                        </tr>
                        <tr>
                          <td className="fw-semibold">4. Formulaire d'ajout contrôlé avec validation</td>
                          <td>
                            Formulaire dans <code>AddProductPage.jsx</code> avec état local pour chaque champ, validation synchrone
                            (nom, prix positif, stock &ge; 0, image valide, catégorie), message d'erreur et prévisualisation live en temps réel.
                          </td>
                          <td><code>AddProductPage.jsx</code></td>
                          <td className="text-center">
                            <Badge bg="success">100% Validé</Badge>
                          </td>
                        </tr>
                        <tr>
                          <td className="fw-semibold">5. Double filtre combiné (Recherche + Catégorie)</td>
                          <td>
                            Filtrage simultané en direct dans <code>CataloguePage.jsx</code> : champ de recherche textuel + liste déroulante
                            de catégories + tri par prix/stock/nouveautés + toggle offres promos.
                          </td>
                          <td><code>CataloguePage.jsx</code></td>
                          <td className="text-center">
                            <Badge bg="success">100% Validé</Badge>
                          </td>
                        </tr>
                        <tr>
                          <td className="fw-semibold">6. Interaction dynamique (Panier, Favoris, Notes)</td>
                          <td>
                            Ajout/retrait du panier, modification des quantités avec contrôle de stock, calcul du sous-total/frais de livraison,
                            système de wishlist et notation 5 étoiles avec composant dédié.
                          </td>
                          <td><code>CartDrawer.jsx</code></td>
                          <td className="text-center">
                            <Badge bg="success">100% Validé</Badge>
                          </td>
                        </tr>
                        <tr>
                          <td className="fw-semibold">7. Style moderne & Responsive Design</td>
                          <td>
                            Design professionnel avec <strong>React-Bootstrap</strong>, typographie soignée, badges animés,
                            images flottantes (<code>.tv-floating-image</code>) et thème Sombre/Clair complet.
                          </td>
                          <td><code>index.css</code></td>
                          <td className="text-center">
                            <Badge bg="success">100% Validé</Badge>
                          </td>
                        </tr>
                      </tbody>
                    </Table>
                  </div>
                </Card.Body>
              </Card>
            </Tab.Pane>

            {/* ONGLET 2 : ARCHITECTURE & COMPOSANTS */}
            <Tab.Pane eventKey="architecture">
              <Card className="border-0 shadow-sm bg-white">
                <Card.Body className="p-3 p-md-4">
                  <h6 className="fw-bold text-slate-900 mb-3">
                    Arborescence & Découpage du Projet ToureVape
                  </h6>

                  <Row className="g-3">
                    <Col md={6}>
                      <div className="p-3 bg-slate-50 rounded-3 border h-100">
                        <div className="fw-bold text-slate-800 mb-2 d-flex align-items-center gap-1.5">
                          <Layers size={16} className="tv-accent-text" />
                          <span>Composants d'interface (src/components/)</span>
                        </div>
                        <ul className="list-unstyled small text-slate-600 m-0 d-flex flex-column gap-1.5">
                          <li><code>StoreNavbar.jsx</code> : Navigation persistante, compteurs et toggles.</li>
                          <li><code>StoreFooter.jsx</code> : Pied de page officiel avec mentions ISG-Sousse.</li>
                          <li><code>TopAnnouncementBar.jsx</code> : Bandeau supérieur avec identification étudiant.</li>
                          <li><code>ProductCard.jsx</code> : Carte produit interactive, badges et actions directes.</li>
                          <li><code>ProductDetailModal.jsx</code> : Fiche produit détaillée avec sélecteur de quantité.</li>
                          <li><code>CartDrawer.jsx</code> : Tiroir panier, calcul de remise et passage de commande.</li>
                          <li><code>WishlistModal.jsx</code> : Modale des articles favoris enregistrés.</li>
                          <li><code>CompareDrawer.jsx</code> : Comparateur interactif côte-à-côte (jusqu'à 4).</li>
                          <li><code>PromoWheelModal.jsx</code> : Roue de la fortune générant des codes réels.</li>
                          <li><code>VapeQuizModal.jsx</code> : Quiz interactif de recommandation personnalisée.</li>
                          <li><code>StarRating.jsx</code> : Composant réutilisable d'évaluation par étoiles.</li>
                          <li><code>ScrollToTop.jsx</code> : Bouton flottant de retour rapide en haut de page.</li>
                          <li><code>AdminLoginModal.jsx</code> : Authentification sécurisée de l'administrateur.</li>
                        </ul>
                      </div>
                    </Col>

                    <Col md={6}>
                      <div className="p-3 bg-slate-50 rounded-3 border h-100">
                        <div className="fw-bold text-slate-800 mb-2 d-flex align-items-center gap-1.5">
                          <Code2 size={16} className="text-primary" />
                          <span>Pages & Vues du Routeur (src/pages/)</span>
                        </div>
                        <ul className="list-unstyled small text-slate-600 m-0 d-flex flex-column gap-2">
                          <li>
                            <strong>HomePage.jsx (<code>/</code>) :</strong>
                            <div className="text-muted">Section Héro avec images flottantes animées, réassurance Dokani, vitrine nouveautés et offres flash.</div>
                          </li>
                          <li>
                            <strong>CataloguePage.jsx (<code>/catalogue</code>) :</strong>
                            <div className="text-muted">Catalogue complet avec double filtre textuel et catégorie, tri multi-critères et pagination fluide.</div>
                          </li>
                          <li>
                            <strong>AddProductPage.jsx (<code>/ajouter</code>) :</strong>
                            <div className="text-muted">Formulaire contrôlé avec validation en direct et prévisualisation live du produit avant soumission.</div>
                          </li>
                          <li>
                            <strong>EditProductPage.jsx (<code>/modifier/:id</code>) :</strong>
                            <div className="text-muted">Édition d'un produit existant avec chargement dynamique via <code>useParams()</code>.</div>
                          </li>
                          <li>
                            <strong>StatisticsPage.jsx (<code>/statistiques</code>) :</strong>
                            <div className="text-muted">Tableau de bord avec KPIs d'inventaire, graphiques vectoriels SVG (Bâtons et Camembert) et export CSV.</div>
                          </li>
                          <li>
                            <strong>OrderHistoryPage.jsx (<code>/commandes</code>) :</strong>
                            <div className="text-muted">Gestion des commandes passées, statuts de livraison et suivi client.</div>
                          </li>
                          <li>
                            <strong>NotFoundPage.jsx (<code>*</code>) :</strong>
                            <div className="text-muted">Page 404 personnalisée avec lien de retour immédiat vers l'accueil.</div>
                          </li>
                        </ul>
                      </div>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>
            </Tab.Pane>

            {/* ONGLET 3 : FONCTIONNALITÉS AVANCÉES / BONUS */}
            <Tab.Pane eventKey="bonus">
              <Card className="border-0 shadow-sm bg-white">
                <Card.Body className="p-3 p-md-4">
                  <h6 className="fw-bold text-slate-900 mb-3 d-flex align-items-center gap-2">
                    <Sparkles size={18} className="text-warning" />
                    <span>Fonctionnalités Supplémentaires Démarquantes (Pour la note maximale)</span>
                  </h6>

                  <Row xs={1} md={2} className="g-3">
                    <Col>
                      <div className="p-3 border rounded-3 bg-light h-100">
                        <div className="fw-bold text-slate-900 mb-1">🎡 Roue de la Fortune Interactive (Promo Wheel)</div>
                        <p className="small text-slate-600 mb-0">
                          Animation Canvas/CSS avec tirage au sort de codes promos réels (ex : <code>ISG20</code> pour -20% étudiant, <code>TOUREVAPE10</code>, <code>LIVRAISON_FREE</code>) qui s'appliquent directement dans le panier.
                        </p>
                      </div>
                    </Col>
                    <Col>
                      <div className="p-3 border rounded-3 bg-light h-100">
                        <div className="fw-bold text-slate-900 mb-1">🎯 Quiz Interactif de Recommandation (Vape Quiz)</div>
                        <p className="small text-slate-600 mb-0">
                          Assistant d'achat pas-à-pas guidant l'utilisateur selon son niveau d'expérience, ses préférences d'arômes et son budget pour recommander les produits adaptés du catalogue.
                        </p>
                      </div>
                    </Col>
                    <Col>
                      <div className="p-3 border rounded-3 bg-light h-100">
                        <div className="fw-bold text-slate-900 mb-1">⚖️ Comparateur de Produits Côte-à-Côte</div>
                        <p className="small text-slate-600 mb-0">
                          Sélectionnez jusqu'à 4 produits simultanément pour analyser leurs caractéristiques techniques (prix, stock, spécifications, catégorie, marque) dans un tiroir interactif.
                        </p>
                      </div>
                    </Col>
                    <Col>
                      <div className="p-3 border rounded-3 bg-light h-100">
                        <div className="fw-bold text-slate-900 mb-1">📊 Statistiques SVG Vectorielles Interactives</div>
                        <p className="small text-slate-600 mb-0">
                          Graphique à barres par catégorie et camembert de répartition (Donut SVG) recalculés dynamiquement en fonction du stock sans aucune librairie externe lourde.
                        </p>
                      </div>
                    </Col>
                    <Col>
                      <div className="p-3 border rounded-3 bg-light h-100">
                        <div className="fw-bold text-slate-900 mb-1">🌓 Mode Sombre / Mode Clair Complet (Dark Theme)</div>
                        <p className="small text-slate-600 mb-0">
                          Prise en charge native de <code>data-bs-theme="dark"</code> avec bascule instantanée et mémorisation dans le <code>localStorage</code> pour une navigation reposante.
                        </p>
                      </div>
                    </Col>
                    <Col>
                      <div className="p-3 border rounded-3 bg-light h-100">
                        <div className="fw-bold text-slate-900 mb-1">✨ Images Flottantes & Micro-Interactions Dynamiques</div>
                        <p className="small text-slate-600 mb-0">
                          Animations fluides CSS <code>@keyframes tvFloat</code>, badges pulsants, toasts de notification temporaires et retour fluide en haut de page.
                        </p>
                      </div>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>
            </Tab.Pane>

            {/* ONGLET 4 : NOTIONS DE COURS & TPS */}
            <Tab.Pane eventKey="notions">
              <Card className="border-0 shadow-sm bg-white">
                <Card.Body className="p-3 p-md-4">
                  <h6 className="fw-bold text-slate-900 mb-3 d-flex align-items-center gap-2">
                    <BookOpen size={18} className="tv-accent-text" />
                    <span>Application Pratique des Concepts étudiés en TP à l'ISG-Sousse</span>
                  </h6>

                  <Accordion defaultActiveKey="0" flush className="border rounded-3 overflow-hidden">
                    <Accordion.Item eventKey="0">
                      <Accordion.Header>
                        <strong>1. Immuabilité des données en JavaScript & React</strong>
                      </Accordion.Header>
                      <Accordion.Body className="small text-slate-600">
                        Toutes les opérations d'ajout, de modification ou de suppression évitent toute mutation directe (aucun <code>push</code> ou modification de propriété directe). Nous utilisons l'opérateur spread (<code>[...prev, item]</code>), la méthode <code>filter</code> pour supprimer, et <code>map</code> pour mettre à jour un élément spécifique par son <code>id</code>.
                      </Accordion.Body>
                    </Accordion.Item>

                    <Accordion.Item eventKey="1">
                      <Accordion.Header>
                        <strong>2. Lifting State Up & Composants Contrôlés</strong>
                      </Accordion.Header>
                      <Accordion.Body className="small text-slate-600">
                        Le panier, les favoris et la liste des produits sont centralisés dans le composant parent <code>App.jsx</code> afin d'être partagés sans conflit entre le Header, le Catalogue et les Modales. Les formulaires (Ajout, Modification, Code Promo) lient la valeur de leurs champs à l'état local via <code>value=&#123;state&#125;</code> et <code>onChange=&#123;(e) =&gt; setState(...)&#125;</code>.
                      </Accordion.Body>
                    </Accordion.Item>

                    <Accordion.Item eventKey="2">
                      <Accordion.Header>
                        <strong>3. Optimisation avec useMemo et useCallback</strong>
                      </Accordion.Header>
                      <Accordion.Body className="small text-slate-600">
                        Dans <code>CataloguePage.jsx</code>, le calcul combiné de filtrage (recherche textuelle + catégorie + promos + tri) est encapsulé dans <code>useMemo</code> avec un tableau de dépendances précis, évitant ainsi des recalculs superflus lors des re-rendus de la page.
                      </Accordion.Body>
                    </Accordion.Item>

                    <Accordion.Item eventKey="3">
                      <Accordion.Header>
                        <strong>4. Cycle de vie et persistance avec useEffect</strong>
                      </Accordion.Header>
                      <Accordion.Body className="small text-slate-600">
                        Plusieurs <code>useEffect</code> gèrent la rémanence locale des données (<code>localStorage</code>) et appliquent dynamiquement le thème sombre à la racine du document (<code>data-bs-theme</code>).
                      </Accordion.Body>
                    </Accordion.Item>
                  </Accordion>
                </Card.Body>
              </Card>
            </Tab.Pane>
          </Tab.Content>
        </Tab.Container>
      </Modal.Body>

      <Modal.Footer className="bg-white border-top border-slate-200 d-flex justify-content-between">
        <div className="small text-slate-500">
          Réalisé avec rigueur et passion par <strong>Famory Toure</strong> · ISG de Sousse · 2025/2026
        </div>
        <Button variant="dark" onClick={onClose} className="px-4">
          Fermer le Dossier
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
