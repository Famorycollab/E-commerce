// Fichier index.ts : module de l'application E-Commerce React (3LIG ISG-Sousse)
export type ProductCategory =
  | 'Mobilité électrique'
  | 'Smartphones & Électronique'
  | 'Maison & Cuisine'
  | 'Vape & E-cigarettes'
  | 'Accessoires';

export interface Product {
  id: string;
  nom: string;
  marque: string;
  categorie: ProductCategory;
  prixTnd: number;
  prixEstime?: boolean;
  ancienPrixTnd?: number;
  stock: number;
  image: string;
  description: string;
  specification: string;
  estFlash?: boolean;
  estNouveau?: boolean;
  dateAjout: string;
}

export interface NewProductInput {
  nom: string;
  marque: string;
  categorie: ProductCategory;
  prixTnd: number;
  prixEstime?: boolean;
  ancienPrixTnd?: number;
  stock: number;
  image: string;
  description: string;
  specification: string;
  estFlash?: boolean;
  estNouveau?: boolean;
}

export interface CartItem {
  product: Product;
  quantite: number;
}

export interface OrderItemPayload {
  productId: string;
  nom: string;
  prixTnd: number;
  quantite: number;
}

export interface OrderPayload {
  clientNom: string;
  telephone: string;
  gouvernorat: string;
  adresse: string;
  codePostal: string;
  notes?: string;
  articles: OrderItemPayload[];
}

export interface Order extends OrderPayload {
  id: string;
  numeroSuivi: string;
  sousTotalTnd: number;
  fraisLivraisonTnd: number;
  totalTnd: number;
  modePaiement: 'Paiement à la livraison';
  statut: 'Confirmée - Préparation en cours';
  dateCommande: string;
}

export interface AdminUser {
  id: string;
  email: string;
  nom: string;
  role: 'admin';
}
