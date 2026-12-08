// Fichier db.ts : module de l'application E-Commerce React (3LIG ISG-Sousse)
import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';
import { INITIAL_PRODUCTS } from '../src/data/initialProducts.js';
import type { Order, Product } from '../src/types/index.ts';

export interface StoredAdminUser {
  id: string;
  email: string;
  nom: string;
  role: 'admin';
  passwordHash: string;
}

export interface StoreDatabase {
  products: Product[];
  orders: Order[];
  users: StoredAdminUser[];
  catalogVersion?: number;
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'store.json');
const CATALOG_VERSION = 5;

function ensureDbInitialized(): StoreDatabase {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  if (!fs.existsSync(DB_FILE)) {
    const defaultPasswordHash = bcrypt.hashSync('ToureVape2026!', 10);
    const seed: StoreDatabase = {
      products: INITIAL_PRODUCTS as Product[],
      orders: [],
      catalogVersion: CATALOG_VERSION,
      users: [
        {
          id: 'admin-1',
          email: 'admin@tourevape.tn',
          nom: 'Famory Touré (Admin)',
          role: 'admin',
          passwordHash: defaultPasswordHash,
        },
      ],
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(seed, null, 2), 'utf-8');
    return seed;
  }

  try {
    const raw = fs.readFileSync(DB_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as StoreDatabase;
    if (!Array.isArray(parsed.products) || !Array.isArray(parsed.users)) {
      throw new Error('Invalid DB structure');
    }

    if (parsed.catalogVersion !== CATALOG_VERSION) {
      parsed.products = INITIAL_PRODUCTS as Product[];
      parsed.orders = Array.isArray(parsed.orders) ? parsed.orders : [];
      parsed.catalogVersion = CATALOG_VERSION;
      writeDb(parsed);
    }

    return parsed;
  } catch {
    const defaultPasswordHash = bcrypt.hashSync('ToureVape2026!', 10);
    const seed: StoreDatabase = {
      products: INITIAL_PRODUCTS as Product[],
      orders: [],
      catalogVersion: CATALOG_VERSION,
      users: [
        {
          id: 'admin-1',
          email: 'admin@tourevape.tn',
          nom: 'Famory Touré (Admin)',
          role: 'admin',
          passwordHash: defaultPasswordHash,
        },
      ],
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(seed, null, 2), 'utf-8');
    return seed;
  }
}

export function readDb(): StoreDatabase {
  return ensureDbInitialized();
}

export function writeDb(db: StoreDatabase): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpFile = `${DB_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(db, null, 2), 'utf-8');
  fs.renameSync(tmpFile, DB_FILE);
}
