// Fichier server.ts : module de l'application E-Commerce React (3LIG ISG-Sousse)
import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import { execFileSync } from 'child_process';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import { readDb, writeDb } from './server/db.ts';
import { connectMongoIfConfigured } from './server/models.ts';
import {
  FREE_SHIPPING_THRESHOLD_TND,
  PRODUCT_CATEGORIES,
  STANDARD_SHIPPING_FEE_TND,
} from './src/data/initialProducts.js';
import type { AdminUser, Order, OrderPayload, Product, ProductCategory } from './src/types/index.ts';

dotenv.config();

const portArgIndex = process.argv.indexOf('--port');
const cliPort = portArgIndex !== -1 ? Number(process.argv[portArgIndex + 1]) : NaN;
const envPort =
  process.env.NGINX_PORT && process.env.PORT === process.env.NGINX_PORT
    ? Number(process.env.DEFAULT_APP_PORT) || 3000
    : Number(process.env.PORT) || 3000;
const PORT = !Number.isNaN(cliPort) && cliPort > 0 ? cliPort : envPort;
const JWT_SECRET = process.env.JWT_SECRET || 'tourevape-isg-sousse-3lig-secret-2026';

interface AuthenticatedRequest extends Request {
  adminUser?: AdminUser;
}

function requireAdmin(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ message: 'Authentification administrateur requise.' });
    return;
  }

  const token = authHeader.slice(7).trim();
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as AdminUser;
    if (decoded.role !== 'admin') {
      res.status(403).json({ message: 'Accès réservé aux administrateurs.' });
      return;
    }
    req.adminUser = decoded;
    next();
  } catch {
    res.status(401).json({ message: 'Session expirée ou jeton invalide.' });
  }
}

async function startServer() {
  await connectMongoIfConfigured();
  const app = express();
  app.use(express.json());

  // --- Auth Routes (bcrypt + JWT) ---
  app.post('/api/auth/login', (req: Request, res: Response) => {
    const { email, password } = req.body as { email?: string; password?: string };
    if (!email || !password) {
      res.status(400).json({ message: 'Email et mot de passe requis.' });
      return;
    }

    const db = readDb();
    const user = db.users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (!user || !bcrypt.compareSync(password, user.passwordHash)) {
      res.status(401).json({ message: 'Identifiants incorrects.' });
      return;
    }

    const payload: AdminUser = {
      id: user.id,
      email: user.email,
      nom: user.nom,
      role: user.role,
    };

    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '12h' });
    res.json({ token, user: payload });
  });

  app.get('/api/auth/me', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    res.json({ user: req.adminUser });
  });

  // --- Products RESTful API (GET, POST, PUT, DELETE) ---
  app.get('/api/products', (_req: Request, res: Response) => {
    const db = readDb();
    res.json({ products: db.products });
  });

  app.get('/api/products/:id', (req: Request, res: Response) => {
    const db = readDb();
    const found = db.products.find((p) => p.id === req.params.id);
    if (!found) {
      res.status(404).json({ message: 'Produit introuvable.' });
      return;
    }
    res.json({ product: found });
  });

  app.post('/api/products', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const body = req.body as Partial<Product>;
    const nom = body.nom?.trim();
    const marque = body.marque?.trim() || 'ToureVape';
    const categorie = body.categorie as ProductCategory;
    const prixTnd = Number(body.prixTnd);
    const ancienPrixTnd = body.ancienPrixTnd ? Number(body.ancienPrixTnd) : undefined;
    const stock = Number(body.stock);
    const image =
      body.image?.trim() || '/src/assets/product_pod_system_1794867664331.jpg';
    const description =
      body.description?.trim() ||
      'Produit authentique sélectionné par ToureVape avec garantie qualité et livraison rapide partout en Tunisie.';
    const specification = body.specification?.trim() || 'Édition Standard';

    if (!nom || nom.length < 2) {
      res.status(400).json({ message: 'Le nom du produit est obligatoire (min. 2 caractères).' });
      return;
    }
    if (!PRODUCT_CATEGORIES.includes(categorie)) {
      res.status(400).json({ message: 'Catégorie invalide.' });
      return;
    }
    if (Number.isNaN(prixTnd) || prixTnd <= 0) {
      res.status(400).json({ message: 'Le prix en TND doit être supérieur à 0.' });
      return;
    }
    if (Number.isNaN(stock) || stock < 0) {
      res.status(400).json({ message: 'Le stock doit être un entier positif ou nul.' });
      return;
    }

    const db = readDb();
    const newProduct: Product = {
      id: `tv-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      nom,
      marque,
      categorie,
      prixTnd: Number(prixTnd.toFixed(2)),
      ancienPrixTnd:
        ancienPrixTnd && ancienPrixTnd > prixTnd ? Number(ancienPrixTnd.toFixed(2)) : undefined,
      stock: Math.floor(stock),
      image,
      description,
      specification,
      estFlash: Boolean(body.estFlash),
      estNouveau: body.estNouveau !== undefined ? Boolean(body.estNouveau) : true,
      dateAjout: new Date().toISOString(),
    };

    db.products = [newProduct, ...db.products];
    writeDb(db);
    res.status(201).json({ product: newProduct });
  });

  app.put('/api/products/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const db = readDb();
    const index = db.products.findIndex((p) => p.id === req.params.id);
    if (index === -1) {
      res.status(404).json({ message: 'Produit introuvable.' });
      return;
    }

    const existing = db.products[index];
    const updates = req.body as Partial<Product>;
    const updated: Product = {
      ...existing,
      ...updates,
      id: existing.id,
      prixTnd:
        updates.prixTnd !== undefined ? Number(Number(updates.prixTnd).toFixed(2)) : existing.prixTnd,
      stock: updates.stock !== undefined ? Math.max(0, Math.floor(Number(updates.stock))) : existing.stock,
    };

    db.products = db.products.map((p) => (p.id === existing.id ? updated : p));
    writeDb(db);
    res.json({ product: updated });
  });

  app.delete('/api/products/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const db = readDb();
    const exists = db.products.some((p) => p.id === req.params.id);
    if (!exists) {
      res.status(404).json({ message: 'Produit introuvable.' });
      return;
    }

    db.products = db.products.filter((p) => p.id !== req.params.id);
    writeDb(db);
    res.json({ deletedId: req.params.id });
  });

  // --- Cash-On-Delivery Orders API ---
  app.post('/api/orders', (req: Request, res: Response) => {
    const payload = req.body as Partial<OrderPayload>;
    if (
      !payload.clientNom?.trim() ||
      !payload.telephone?.trim() ||
      !payload.gouvernorat?.trim() ||
      !payload.adresse?.trim() ||
      !Array.isArray(payload.articles) ||
      payload.articles.length === 0
    ) {
      res.status(400).json({ message: 'Veuillez remplir tous les champs de livraison obligatoires.' });
      return;
    }

    const db = readDb();
    let sousTotalTnd = 0;

    for (const item of payload.articles) {
      const prod = db.products.find((p) => p.id === item.productId);
      if (!prod) {
        res.status(400).json({ message: `Article introuvable : ${item.nom}` });
        return;
      }
      if (prod.stock < item.quantite) {
        res.status(400).json({
          message: `Stock insuffisant pour "${prod.nom}" (disponible : ${prod.stock}).`,
        });
        return;
      }
      sousTotalTnd += prod.prixTnd * item.quantite;
    }

    // Decrement stocks immutably
    db.products = db.products.map((p) => {
      const ordered = payload.articles!.find((a) => a.productId === p.id);
      if (!ordered) return p;
      return { ...p, stock: Math.max(0, p.stock - ordered.quantite) };
    });

    const fraisLivraisonTnd =
      sousTotalTnd >= FREE_SHIPPING_THRESHOLD_TND ? 0 : STANDARD_SHIPPING_FEE_TND;
    const totalTnd = Number((sousTotalTnd + fraisLivraisonTnd).toFixed(2));
    const trackingSuffix = Math.floor(1000 + Math.random() * 9000);

    const newOrder: Order = {
      id: `ord-${Date.now().toString(36)}`,
      numeroSuivi: `TV-2026-${trackingSuffix}`,
      clientNom: payload.clientNom.trim(),
      telephone: payload.telephone.trim(),
      gouvernorat: payload.gouvernorat.trim(),
      adresse: payload.adresse.trim(),
      codePostal: payload.codePostal?.trim() || '4000',
      notes: payload.notes?.trim(),
      articles: payload.articles,
      sousTotalTnd: Number(sousTotalTnd.toFixed(2)),
      fraisLivraisonTnd,
      totalTnd,
      modePaiement: 'Paiement à la livraison',
      statut: 'Confirmée - Préparation en cours',
      dateCommande: new Date().toISOString(),
    };

    db.orders = [newOrder, ...db.orders];
    writeDb(db);
    res.status(201).json({ order: newOrder, products: db.products });
  });

  app.get('/api/orders', requireAdmin, (_req: AuthenticatedRequest, res: Response) => {
    const db = readDb();
    res.json({ orders: db.orders });
  });

  // --- Export Clean Source Code ZIP (excluding node_modules / dist) ---
  app.get('/api/export-zip', (_req: Request, res: Response) => {
    try {
      const zipPath = '/tmp/ToureVape_Projet_React.zip';
      const rootDir = process.cwd();
      const pyScript = `
import os, zipfile
root = ${JSON.stringify(rootDir)}
out_zip = ${JSON.stringify(zipPath)}
exclude_dirs = {'node_modules', 'dist', '.git', '.aistudio', '__pycache__'}
exclude_files = {'server.js', 'bun.lock'}
with zipfile.ZipFile(out_zip, 'w', zipfile.ZIP_DEFLATED) as zf:
    for dirpath, dirnames, filenames in os.walk(root):
        rel_dir = os.path.relpath(dirpath, root)
        if rel_dir == '.':
            rel_dir = ''
        dirnames[:] = [d for d in dirnames if d not in exclude_dirs and not (rel_dir == 'public/assets' and d == 'aistudio')]
        for fn in filenames:
            if fn in exclude_files or fn.endswith('.zip'):
                continue
            full_path = os.path.join(dirpath, fn)
            rel_path = os.path.join(rel_dir, fn) if rel_dir else fn
            zf.write(full_path, os.path.join('ToureVape-Projet-React', rel_path))
`;
      execFileSync('python3', ['-c', pyScript], { stdio: 'pipe' });
      res.download(zipPath, 'ToureVape_Projet_React.zip');
    } catch (err) {
      res.status(500).json({
        message: 'Impossible de générer l’archive ZIP.',
        error: err instanceof Error ? err.message : String(err),
      });
    }
  });

  // --- Vite / Static SPA Middleware ---
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ToureVape Full-Stack server listening on http://localhost:${PORT}`);
  });
}

startServer();
