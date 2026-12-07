from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN
from pptx.enum.shapes import MSO_SHAPE
import os

prs = Presentation()
prs.slide_width = Inches(13.333)
prs.slide_height = Inches(7.5)
blank_layout = prs.slide_layouts[6]

# Palette Executive Claire & Contrastée (idéale pour vidéoprojecteur)
BG_LIGHT = RGBColor(0xF8, 0xFA, 0xFC)
DARK = RGBColor(0x1D, 0x25, 0x2C)
RED = RGBColor(0xE0, 0x1E, 0x22)
WHITE = RGBColor(0xFF, 0xFF, 0xFF)
TEXT_DARK = RGBColor(0x1E, 0x29, 0x3B)
TEXT_MUTED = RGBColor(0x64, 0x74, 0x8B)
BORDER = RGBColor(0xE2, 0xE8, 0xF0)
GREEN = RGBColor(0x16, 0xA3, 0x4A)

BASE_DIR = os.path.dirname(__file__)
CAPTURES_DIR = os.path.join(BASE_DIR, "captures_cahier_des_charges")


def set_bg(slide, color=BG_LIGHT):
    bg = slide.background
    fill = bg.fill
    fill.solid()
    fill.fore_color.rgb = color


def add_header(slide, tag, title):
    # Bandeau supérieur sombre + ligne rouge
    top_band = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(1.25))
    top_band.fill.solid()
    top_band.fill.fore_color.rgb = DARK
    top_band.line.fill.background()

    red_line = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(1.25), Inches(13.333), Inches(0.06))
    red_line.fill.solid()
    red_line.fill.fore_color.rgb = RED
    red_line.line.fill.background()

    tb_tag = slide.shapes.add_textbox(Inches(0.7), Inches(0.18), Inches(10), Inches(0.3))
    r_tag = tb_tag.text_frame.paragraphs[0].add_run()
    r_tag.text = tag.upper()
    r_tag.font.size = Pt(11)
    r_tag.font.bold = True
    r_tag.font.color.rgb = RGBColor(0xFF, 0x80, 0x82)

    tb_title = slide.shapes.add_textbox(Inches(0.7), Inches(0.48), Inches(11.8), Inches(0.65))
    r_title = tb_title.text_frame.paragraphs[0].add_run()
    r_title.text = title
    r_title.font.size = Pt(28)
    r_title.font.bold = True
    r_title.font.color.rgb = WHITE


def add_card(slide, left, top, width, height, title, bullets, accent_top=True):
    card = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(left), Inches(top), Inches(width), Inches(height))
    card.fill.solid()
    card.fill.fore_color.rgb = WHITE
    card.line.color.rgb = BORDER
    card.line.width = Pt(1.2)

    if accent_top:
        bar = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(left + 0.15), Inches(top), Inches(width - 0.3), Inches(0.06))
        bar.fill.solid()
        bar.fill.fore_color.rgb = RED
        bar.line.fill.background()

    tf = card.text_frame
    tf.word_wrap = True
    tf.margin_left = Inches(0.25)
    tf.margin_right = Inches(0.22)
    tf.margin_top = Inches(0.22)

    p0 = tf.paragraphs[0]
    r0 = p0.add_run()
    r0.text = title
    r0.font.size = Pt(16)
    r0.font.bold = True
    r0.font.color.rgb = DARK
    p0.space_after = Pt(10)

    for b in bullets:
        p = tf.add_paragraph()
        r = p.add_run()
        r.text = f"▸  {b}"
        r.font.size = Pt(13)
        r.font.color.rgb = TEXT_DARK
        p.space_after = Pt(6)


def add_image_card(slide, left, top, width, height, img_name, caption):
    card = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(left), Inches(top), Inches(width), Inches(height))
    card.fill.solid()
    card.fill.fore_color.rgb = WHITE
    card.line.color.rgb = BORDER
    card.line.width = Pt(1.2)

    img_path = os.path.join(CAPTURES_DIR, img_name)
    if os.path.exists(img_path):
        slide.shapes.add_picture(img_path, Inches(left + 0.12), Inches(top + 0.12), width=Inches(width - 0.24), height=Inches(height - 0.55))

    tb = slide.shapes.add_textbox(Inches(left + 0.12), Inches(top + height - 0.38), Inches(width - 0.24), Inches(0.32))
    p = tb.text_frame.paragraphs[0]
    p.alignment = PP_ALIGN.CENTER
    r = p.add_run()
    r.text = caption
    r.font.size = Pt(11)
    r.font.bold = True
    r.font.color.rgb = TEXT_MUTED


def add_footer(slide, num, total=14):
    tb = slide.shapes.add_textbox(Inches(0.7), Inches(7.05), Inches(11.9), Inches(0.32))
    p = tb.text_frame.paragraphs[0]
    p.alignment = PP_ALIGN.RIGHT
    r = p.add_run()
    r.text = f"Famory TOURÉ  •  3LIG ISG-Sousse  •  Développement Web Avancé  •  {num} / {total}"
    r.font.size = Pt(10)
    r.font.color.rgb = TEXT_MUTED


# ───────── SLIDE 1 : PAGE DE GARDE ─────────
s1 = prs.slides.add_slide(blank_layout)
set_bg(s1, DARK)
bar = s1.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(0.12))
bar.fill.solid(); bar.fill.fore_color.rgb = RED; bar.line.fill.background()

tb = s1.shapes.add_textbox(Inches(0.9), Inches(1.1), Inches(11.5), Inches(0.4))
r = tb.text_frame.paragraphs[0].add_run()
r.text = "INSTITUT SUPÉRIEUR DE GESTION DE SOUSSE  •  3ÈME ANNÉE LIG"
r.font.size = Pt(14); r.font.bold = True; r.font.color.rgb = RGBColor(0xFF, 0x80, 0x82)

tb = s1.shapes.add_textbox(Inches(0.9), Inches(1.75), Inches(11.5), Inches(1.3))
p = tb.text_frame.paragraphs[0]
r1 = p.add_run(); r1.text = "Application E-Commerce "; r1.font.size = Pt(46); r1.font.bold = True; r1.font.color.rgb = WHITE
r2 = p.add_run(); r2.text = "Biwex / MyTek"; r2.font.size = Pt(46); r2.font.bold = True; r2.font.color.rgb = RED

tb = s1.shapes.add_textbox(Inches(0.9), Inches(2.95), Inches(11.2), Inches(0.9))
tf = tb.text_frame; tf.word_wrap = True
r = tf.paragraphs[0].add_run()
r.text = "Mini-Projet Développement Web Avancé : Single Page Application (SPA) Full-Stack avec React 19, React-Bootstrap, React Router v7, Node.js / Express, JWT & Mongoose."
r.font.size = Pt(18); r.font.color.rgb = RGBColor(0xCB, 0xD5, 0xE1)

add_card(s1, 0.9, 4.35, 3.6, 1.85, "Réalisé par", ["Famory TOURÉ", "3ème Année LIG — ISG Sousse"], False)
add_card(s1, 4.85, 4.35, 3.6, 1.85, "Encadré par", ["Mme HOCHLEF Neila", "Module : Développement Web Avancé"], False)
add_card(s1, 8.8, 4.35, 3.6, 1.85, "Application en Ligne", ["Render Cloud (24/7)", "e-commerce-b763.onrender.com"], False)

# ───────── SLIDE 2 : SOMMAIRE ─────────
s2 = prs.slides.add_slide(blank_layout); set_bg(s2)
add_header(s2, "Plan de la Soutenance", "Sommaire")
add_card(s2, 0.7, 1.65, 5.8, 5.1, "1. Conception & Architecture", [
    "Contexte, Problématique & Objectifs",
    "Conformité 100 % au Cahier des Charges (Obligatoire + Optionnel)",
    "Stack Technologique Full-Stack",
    "Organisation Modulaire du Code Source",
    "Notions React Vues en Classe (Hooks, Router, Lifting State Up)"
])
add_card(s2, 6.8, 1.65, 5.8, 5.1, "2. Réalisation & Démonstration", [
    "Vitrine, Catalogue & Filtres Combinés (Captures)",
    "Tunnel d'Achat : Panier Offcanvas & Commandes (Captures)",
    "Administration Sécurisée par JWT & CRUD (Captures)",
    "Tableau de Bord KPIs & Graphiques SVG (Capture)",
    "Innovations Exclusives, Base de Données & Déploiement Render"
])
add_footer(s2, 2)

# ───────── SLIDE 3 : CONTEXTE & OBJECTIFS ─────────
s3 = prs.slides.add_slide(blank_layout); set_bg(s3)
add_header(s3, "01 • Contexte & Objectifs", "Contexte Pédagogique & Problématique")
add_card(s3, 0.7, 1.65, 5.8, 5.1, "Problématique Métier", [
    "Digitaliser une boutique high-tech tunisienne (inspiration MyTek).",
    "Éliminer les rechargements de page grâce à une architecture SPA.",
    "Offrir une recherche instantanée, des filtres combinés et un panier persistant.",
    "Sécuriser la gestion du catalogue pour l'administrateur."
])
add_card(s3, 6.8, 1.65, 5.8, 5.1, "Objectifs Techniques", [
    "Découpage strict entre composants (components/) et vues (pages/).",
    "Maîtrise des Hooks React : useState, useEffect, useMemo, useNavigate, useParams.",
    "Design 100 % responsive (ordinateur & smartphone) avec React-Bootstrap.",
    "Ajout de la couche Full-Stack : API Express, bcryptjs, JWT et Mongoose."
])
add_footer(s3, 3)

# ───────── SLIDE 4 : TABLEAU DE CONFORMITÉ ─────────
s4 = prs.slides.add_slide(blank_layout); set_bg(s4)
add_header(s4, "02 • Cahier des Charges", "Conformité 100 % : Obligatoire & Optionnel")
add_card(s4, 0.7, 1.65, 5.8, 5.1, "Tronc Commun Obligatoire (100 %)", [
    "✅ Minimum 5 composants : +20 composants réutilisables via props",
    "✅ Routage Multi-Vues : /, /catalogue, /ajouter, /statistiques + /modifier/:id, /profil, 404",
    "✅ État & Lifting State Up : centralisé dans App.jsx, filtres combinés",
    "✅ useEffect : synchronisation localStorage & horodatage",
    "✅ useNavigate : redirection automatique après ajout/modification",
    "✅ React-Bootstrap : Container, Row, Col, Card, Modal, Offcanvas, Table"
])
add_card(s4, 6.8, 1.65, 5.8, 5.1, "Partie Optionnelle Full-Stack (100 %)", [
    "✅ API RESTful Node.js & Express : routes GET, POST, PUT, DELETE",
    "✅ Connexion React ↔ Serveur via requêtes asynchrones fetch",
    "✅ Base de Données NoSQL : Schémas Mongoose (Product, Order, User)",
    "✅ Repli JSON automatique (data/store.json) sans installation requise",
    "✅ Sécurité : hashage des mots de passe avec bcryptjs",
    "✅ Authentification JWT + middleware requireAdmin sur routes privées"
])
add_footer(s4, 4)

# ───────── SLIDE 5 : STACK TECHNIQUE ─────────
s5 = prs.slides.add_slide(blank_layout); set_bg(s5)
add_header(s5, "03 • Stack Technologique", "Technologies & Outils Utilisés")
add_card(s5, 0.7, 1.65, 2.85, 5.0, "Front-End", [
    "React 19",
    "Vite 8 (Build rapide)",
    "React Router v7",
    "React-Bootstrap 2",
    "Lucide-React (Icônes)"
])
add_card(s5, 3.75, 1.65, 2.85, 5.0, "Back-End", [
    "Node.js + Express",
    "API RESTful complète",
    "TypeScript (server.ts)",
    "esbuild (bundle prod)"
])
add_card(s5, 6.8, 1.65, 2.85, 5.0, "Sécurité & Data", [
    "bcryptjs (hashage)",
    "JSON Web Tokens (JWT)",
    "Mongoose (MongoDB)",
    "JSON local (store.json)",
    "localStorage (client)"
])
add_card(s5, 9.85, 1.65, 2.85, 5.0, "Qualité & Cloud", [
    "Git & GitHub",
    "Déploiement Render",
    "Responsive Mobile",
    "Export CSV natif"
])
add_footer(s5, 5)

# ───────── SLIDE 6 : ARCHITECTURE DU CODE ─────────
s6 = prs.slides.add_slide(blank_layout); set_bg(s6)
add_header(s6, "04 • Structure du Projet", "Organisation Modulaire des Dossiers")
add_card(s6, 0.7, 1.65, 3.8, 5.0, "src/pages/ (Vues)", [
    "HomePage.jsx (/)",
    "CataloguePage.jsx (/catalogue)",
    "AddProductPage.jsx (/ajouter)",
    "EditProductPage.jsx (/modifier/:id)",
    "OrderHistoryPage.jsx (/commandes)",
    "StatisticsPage.jsx (/statistiques)",
    "ProfilePage.jsx (/profil)",
    "NotFoundPage.jsx (*)"
])
add_card(s6, 4.75, 1.65, 3.8, 5.0, "src/components/ (Blocs)", [
    "StoreNavbar.jsx & MyTekFooter.jsx",
    "ProductCard.jsx",
    "ProductDetailModal.jsx",
    "CartDrawer.jsx (Offcanvas)",
    "AdminLoginModal.jsx",
    "InvoiceModal.jsx",
    "CompareDrawer.jsx",
    "PromoWheelModal.jsx & VapeQuizModal.jsx"
])
add_card(s6, 8.8, 1.65, 3.8, 5.0, "server/ & data/", [
    "server.ts (Routes API + JWT)",
    "server/models.ts (Mongoose)",
    "server/db.ts (Lecture/Écriture JSON)",
    "data/store.json (Base locale)",
    "src/data/initialProducts.js",
    "src/assets/images/"
])
add_footer(s6, 6)

# ───────── SLIDE 7 : NOTIONS DE COURS ─────────
s7 = prs.slides.add_slide(blank_layout); set_bg(s7)
add_header(s7, "05 • Notions Vues en Classe", "Application Rigoureuse des Concepts React")
add_card(s7, 0.7, 1.65, 5.8, 2.4, "Lifting State Up & Immuabilité", [
    "Centralisation de products, cart et adminToken dans App.jsx.",
    "Mises à jour immuables : [...prev, newItem] et .filter()."
])
add_card(s7, 6.8, 1.65, 5.8, 2.4, "useState & Formulaires Contrôlés", [
    "Chaque champ de formulaire est lié à un useState (value + onChange).",
    "Validation avant soumission dans AddProductPage et EditProductPage."
])
add_card(s7, 0.7, 4.3, 5.8, 2.4, "useEffect & useMemo", [
    "useEffect : synchronisation automatique avec localStorage et API.",
    "useMemo : filtrage combiné et calcul des KPIs sans recalcul inutile."
])
add_card(s7, 6.8, 4.3, 5.8, 2.4, "useNavigate & useParams", [
    "useNavigate('/catalogue') après ajout ou modification d'un produit.",
    "useParams() pour récupérer :id dans /modifier/:id."
])
add_footer(s7, 7)

# ───────── SLIDE 8 : CAPTURE ACCUEIL & CATALOGUE ─────────
s8 = prs.slides.add_slide(blank_layout); set_bg(s8)
add_header(s8, "06 • Interface Client", "Page d'Accueil & Catalogue avec Filtres Combinés")
add_image_card(s8, 0.7, 1.6, 5.85, 5.15, "01_Page_Accueil_Hero_Banniere.png", "Page d'accueil : Header MyTek, Slider Héro & Navigation")
add_image_card(s8, 6.75, 1.6, 5.85, 5.15, "03_Catalogue_Filtres_Recherche.png", "Catalogue : Recherche temps réel + Filtres combinés")
add_footer(s8, 8)

# ───────── SLIDE 9 : CAPTURE PANIER & COMMANDES ─────────
s9 = prs.slides.add_slide(blank_layout); set_bg(s9)
add_header(s9, "07 • Tunnel d'Achat", "Panier Offcanvas & Suivi des Commandes")
add_image_card(s9, 0.7, 1.6, 5.85, 5.15, "08_Panier_Achat_Offcanvas_Avec_Articles.png", "Panier Offcanvas : Quantités, Jauge Livraison Gratuite & Total")
add_image_card(s9, 6.75, 1.6, 5.85, 5.15, "05_Suivi_Commandes_Clients.png", "Suivi des Commandes : Statuts dynamiques & Factures")
add_footer(s9, 9)

# ───────── SLIDE 10 : CAPTURE ADMIN & SÉCURITÉ ─────────
s10 = prs.slides.add_slide(blank_layout); set_bg(s10)
add_header(s10, "08 • Administration Sécurisée", "Authentification JWT & Gestion CRUD des Produits")
add_image_card(s10, 0.7, 1.6, 5.85, 5.15, "11_Modal_Authentification_Connexion.png", "Connexion Admin sécurisée (bcryptjs + JWT)")
add_image_card(s10, 6.75, 1.6, 5.85, 5.15, "07_Gestion_Produit_Formulaire.png", "Formulaire contrôlé d'Ajout / Modification avec aperçu")
add_footer(s10, 10)

# ───────── SLIDE 11 : CAPTURE STATISTIQUES ─────────
s11 = prs.slides.add_slide(blank_layout); set_bg(s11)
add_header(s11, "09 • Analytics & KPIs", "Tableau de Bord Financier (/statistiques)")
add_image_card(s11, 0.7, 1.6, 8.0, 5.15, "06_Dashboard_Statistiques_Graphiques.png", "KPIs en direct, Graphiques SVG natifs & Export CSV")
add_card(s11, 8.95, 1.6, 3.65, 5.15, "Indicateurs Clés", [
    "Chiffre d'Affaires potentiel total",
    "Nombre total d'articles en stock",
    "Alertes automatiques de stock critique",
    "Histogramme & Donut SVG natifs",
    "Export CSV en un clic"
])
add_footer(s11, 11)

# ───────── SLIDE 12 : INNOVATIONS EXCLUSIVES ─────────
s12 = prs.slides.add_slide(blank_layout); set_bg(s12)
add_header(s12, "10 • Valeur Ajoutée", "Innovations Exclusives du Projet")
add_card(s12, 0.7, 1.65, 3.8, 5.0, "Espace Client /profil", [
    "Programme de fidélité automatique (10 TND = 1 pt)",
    "Niveaux Bronze / Argent / Or",
    "Carnet d'adresses Tunisie",
    "Simulateur de paiement 3x / 6x / 12x sans frais"
])
add_card(s12, 4.75, 1.65, 3.8, 5.0, "Gamification & Conseil", [
    "Roue des Promos interactive pour gagner des coupons",
    "Quiz de recommandation selon le budget et l'usage",
    "Liste de souhaits (Wishlist) persistée"
])
add_card(s12, 8.8, 1.65, 3.8, 5.0, "Comparateur & Confort", [
    "Comparateur côte-à-côte des fiches techniques",
    "Mode Sombre / Mode Clair",
    "Format mobile verrouillé (responsive fixe smartphone)"
])
add_footer(s12, 12)

# ───────── SLIDE 13 : BASE DE DONNÉES & RENDER ─────────
s13 = prs.slides.add_slide(blank_layout); set_bg(s13)
add_header(s13, "11 • Base de Données & Cloud", "Architecture Hybride & Déploiement Render")
add_card(s13, 0.7, 1.65, 5.8, 5.0, "Base de Données à 3 Niveaux", [
    "MongoDB + Mongoose (server/models.ts) : schémas Product, Order, User.",
    "Base JSON Serveur (data/store.json) : repli automatique si MongoDB absent.",
    "LocalStorage : persistance instantanée côté navigateur.",
    "Garantit 0 erreur lors de l'exécution sur n'importe quel poste."
])
add_card(s13, 6.8, 1.65, 5.8, 5.0, "Déploiement Continu GitHub → Render", [
    "Dépôt GitHub : github.com/Famorycollab/E-commerce",
    "Build : npm install && npm run build:fullstack",
    "Start : npm start (node server.js)",
    "URL Live : https://e-commerce-b763.onrender.com/"
])
add_footer(s13, 13)

# ───────── SLIDE 14 : CONCLUSION ─────────
s14 = prs.slides.add_slide(blank_layout); set_bg(s14, DARK)
bar = s14.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(0.12))
bar.fill.solid(); bar.fill.fore_color.rgb = RED; bar.line.fill.background()

tb = s14.shapes.add_textbox(Inches(0.9), Inches(2.0), Inches(11.5), Inches(1.2))
p = tb.text_frame.paragraphs[0]; p.alignment = PP_ALIGN.CENTER
r1 = p.add_run(); r1.text = "Merci pour votre "; r1.font.size = Pt(46); r1.font.bold = True; r1.font.color.rgb = WHITE
r2 = p.add_run(); r2.text = "Attention !"; r2.font.size = Pt(46); r2.font.bold = True; r2.font.color.rgb = RED

tb2 = s14.shapes.add_textbox(Inches(1.2), Inches(3.4), Inches(10.9), Inches(1.6))
tf2 = tb2.text_frame; tf2.word_wrap = True
p2 = tf2.paragraphs[0]; p2.alignment = PP_ALIGN.CENTER
r = p2.add_run()
r.text = "Application complète, modulaire, sécurisée et déployée en production.\n\n🌐 Démonstration Live : https://e-commerce-b763.onrender.com/"
r.font.size = Pt(20); r.font.color.rgb = RGBColor(0xCB, 0xD5, 0xE1)

out_path = os.path.join(BASE_DIR, "Presentation_Soutenance_Famory_Toure_3LIG.pptx")
prs.save(out_path)
print("PPTX Executive généré :", out_path)
