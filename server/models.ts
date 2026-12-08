// Fichier models.ts : module de l'application E-Commerce React (3LIG ISG-Sousse)
import mongoose, { Schema } from 'mongoose';

/**
 * Schéma Mongoose pour les produits du catalogue (Optionnel Full-Stack)
 */
const ProductSchema = new Schema(
  {
    id: { type: String, required: true, unique: true },
    nom: { type: String, required: true },
    categorie: { type: String, required: true },
    prixTND: { type: Number, required: true },
    ancienPrixTND: { type: Number },
    stock: { type: Number, required: true, default: 0 },
    description: { type: String, default: '' },
    imageUrl: { type: String, default: '' },
    enPromo: { type: Boolean, default: false },
    badge: { type: String },
    note: { type: Number, default: 4.5 },
  },
  { timestamps: true }
);

/**
 * Schéma Mongoose pour les commandes clients
 */
const OrderSchema = new Schema(
  {
    id: { type: String, required: true, unique: true },
    client: {
      nomComplet: { type: String, required: true },
      telephone: { type: String, required: true },
      gouvernorat: { type: String, required: true },
      adresse: { type: String, required: true },
    },
    items: [
      {
        productId: String,
        nom: String,
        prixTND: Number,
        quantite: Number,
      },
    ],
    totalTND: { type: Number, required: true },
    statut: { type: String, default: 'En préparation' },
    dateCommande: { type: String, required: true },
  },
  { timestamps: true }
);

/**
 * Schéma Mongoose pour les utilisateurs administrateurs
 */
const UserSchema = new Schema(
  {
    id: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    nom: { type: String, required: true },
    role: { type: String, enum: ['admin'], default: 'admin' },
    passwordHash: { type: String, required: true },
  },
  { timestamps: true }
);

export const ProductModel = mongoose.models.Product || mongoose.model('Product', ProductSchema);
export const OrderModel = mongoose.models.Order || mongoose.model('Order', OrderSchema);
export const UserModel = mongoose.models.User || mongoose.model('User', UserSchema);

/**
 * Tente une connexion MongoDB si MONGODB_URI est défini dans .env.
 * Retourne true si connecté, false sinon (repli automatique sur store.json).
 */
export async function connectMongoIfConfigured(): Promise<boolean> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    return false;
  }
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 3000 });
    console.log('[MongoDB] Connecté avec succès via Mongoose.');
    return true;
  } catch (err) {
    console.warn('[MongoDB] Connexion impossible, utilisation du stockage JSON local (store.json).', err);
    return false;
  }
}
