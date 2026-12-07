ToureVape — Boutique en ligne en Tunisie

Application Web Monopage (SPA) et Full-Stack réalisée dans le cadre du module **3LIG — Développement Web Avancé** (ISG-Sousse, Responsable : **Mme Hochlef Neila**).

Le catalogue de démonstration contient 15 produits illustrés par les fichiers JPG de `src/assets`. Les prix et les descriptions non confirmés sur les images sont indicatifs ; la bannière JPG reste un visuel de présentation.

1. Ouvrir ce dossier dans **Visual Studio Code**.
2. Vérifier que **Node.js** (v18+ recommandé) est installé.
3. Ouvrir le terminal intégré VS Code (`Ctrl + ù` ou `Terminal > New Terminal`) et installer les dépendances :

```bash
npm install
```

4. Dans un premier terminal, lancer le front-end Vite :

```bash
npm run dev
```

5. Dans un second terminal, lancer l'API Express :

```bash
npm run dev:fullstack
```

6. Ouvrir votre navigateur sur : **http://127.0.0.1:5173**. L'adresse `http://localhost:5173` redirige vers cette même adresse canonique.

## Identifiants Administrateur (Démo JWT)

- **Email** : `admin@tourevape.tn`
- **Mot de passe** : `ToureVape2026!`
*(Un bouton de remplissage rapide est disponible directement dans le formulaire de connexion Admin.)*

## Routes de l'Application

- `/` — Accueil vitrine (Hero, Réassurance livraison Tunisie, Catégories, Offres Flash avec compteur, Nouveautés)
- `/catalogue` — Catalogue complet avec filtres combinés (recherche texte + catégorie + tri + promo) et suppression protégée
- `/ajouter` — Formulaire contrôlé d'ajout de produit (protégé par JWT) avec redirection automatique via `useNavigate`
- `/statistiques` — Tableau de bord KPIs, graphiques, alertes stock critique et export CSV

## Scripts Disponibles

- `npm run dev` : Démarre Vite sur le port 5173
- `npm run dev:fullstack` : Démarre l'API Express sur le port 3000
- `npm run build` : Compile le client React (`dist/`) et le serveur (`server.js`)
- `npm run lint` : Vérifie les types TypeScript (`tsc --noEmit`)
