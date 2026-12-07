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

# Couleurs MyTek / Biwex
BG_DARK = RGBColor(0x11, 0x16, 0x1B)
CARD_BG = RGBColor(0x1D, 0x25, 0x2C)
RED = RGBColor(0xE0, 0x1E, 0x22)
WHITE = RGBColor(0xFF, 0xFF, 0xFF)
LIGHT_GRAY = RGBColor(0xCB, 0xD5, 0xE1)
MUTED = RGBColor(0x94, 0xA3, 0xB8)


def set_bg(slide, color=BG_DARK):
    bg = slide.background
    fill = bg.fill
    fill.solid()
    fill.fore_color.rgb = color


def add_header(slide, tag, title, accent_word=""):
    # Barre rouge en haut
    bar = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(0.08))
    bar.fill.solid()
    bar.fill.fore_color.rgb = RED
    bar.line.fill.background()

    # Tag
    tb_tag = slide.shapes.add_textbox(Inches(0.8), Inches(0.45), Inches(8), Inches(0.4))
    p = tb_tag.text_frame.paragraphs[0]
    r = p.add_run()
    r.text = tag.upper()
    r.font.size = Pt(12)
    r.font.bold = True
    r.font.color.rgb = RED

    # Titre
    tb_title = slide.shapes.add_textbox(Inches(0.8), Inches(0.85), Inches(11.7), Inches(0.8))
    p = tb_title.text_frame.paragraphs[0]
    if accent_word and accent_word in title:
        parts = title.split(accent_word)
        r1 = p.add_run()
        r1.text = parts[0]
        r1.font.size = Pt(32)
        r1.font.bold = True
        r1.font.color.rgb = WHITE

        r2 = p.add_run()
        r2.text = accent_word
        r2.font.size = Pt(32)
        r2.font.bold = True
        r2.font.color.rgb = RED

        if len(parts) > 1 and parts[1]:
            r3 = p.add_run()
            r3.text = parts[1]
            r3.font.size = Pt(32)
            r3.font.bold = True
            r3.font.color.rgb = WHITE
    else:
        r = p.add_run()
        r.text = title
        r.font.size = Pt(32)
        r.font.bold = True
        r.font.color.rgb = WHITE


def add_card(slide, left, top, width, height, title, bullets):
    card = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(left), Inches(top), Inches(width), Inches(height))
    card.fill.solid()
    card.fill.fore_color.rgb = CARD_BG
    card.line.color.rgb = RGBColor(0x33, 0x41, 0x55)
    card.line.width = Pt(1)

    tf = card.text_frame
    tf.word_wrap = True
    tf.margin_left = Inches(0.25)
    tf.margin_right = Inches(0.25)
    tf.margin_top = Inches(0.22)

    p0 = tf.paragraphs[0]
    r0 = p0.add_run()
    r0.text = title
    r0.font.size = Pt(17)
    r0.font.bold = True
    r0.font.color.rgb = WHITE
    p0.space_after = Pt(10)

    for b in bullets:
        p = tf.add_paragraph()
        r = p.add_run()
        r.text = f"▸  {b}"
        r.font.size = Pt(13.5)
        r.font.color.rgb = LIGHT_GRAY
        p.space_after = Pt(6)


def add_footer(slide, num, total=11):
    tb = slide.shapes.add_textbox(Inches(0.8), Inches(6.95), Inches(11.7), Inches(0.35))
    p = tb.text_frame.paragraphs[0]
    p.alignment = PP_ALIGN.RIGHT
    r = p.add_run()
    r.text = f"Famory TOURÉ • 3LIG ISG-Sousse • Slide {num}/{total}"
    r.font.size = Pt(10.5)
    r.font.color.rgb = MUTED


# ───────── SLIDE 1 : PAGE DE GARDE ─────────
s1 = prs.slides.add_slide(blank_layout)
set_bg(s1)
bar = s1.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(0.1))
bar.fill.solid(); bar.fill.fore_color.rgb = RED; bar.line.fill.background()

tb = s1.shapes.add_textbox(Inches(0.9), Inches(1.2), Inches(11.5), Inches(0.4))
r = tb.text_frame.paragraphs[0].add_run()
r.text = "ISG-SOUSSE  •  3LIG — DÉVELOPPEMENT WEB AVANCÉ"
r.font.size = Pt(14); r.font.bold = True; r.font.color.rgb = RED

tb = s1.shapes.add_textbox(Inches(0.9), Inches(1.8), Inches(11.5), Inches(1.3))
p = tb.text_frame.paragraphs[0]
r1 = p.add_run(); r1.text = "Application E-Commerce "; r1.font.size = Pt(46); r1.font.bold = True; r1.font.color.rgb = WHITE
r2 = p.add_run(); r2.text = "Biwex / MyTek"; r2.font.size = Pt(46); r2.font.bold = True; r2.font.color.rgb = RED

tb = s1.shapes.add_textbox(Inches(0.9), Inches(3.05), Inches(11), Inches(0.9))
tf = tb.text_frame; tf.word_wrap = True
r = tf.paragraphs[0].add_run()
r.text = "Single Page Application (SPA) Full-Stack réalisée avec React 19, React-Bootstrap, React Router v7, Node.js/Express, JWT et Mongoose."
r.font.size = Pt(18); r.font.color.rgb = LIGHT_GRAY

add_card(s1, 0.9, 4.4, 3.6, 1.8, "Étudiant", ["Famory TOURÉ", "3ème Année LIG"])
add_card(s1, 4.85, 4.4, 3.6, 1.8, "Encadrante", ["Mme HOCHLEF Neila", "ISG-Sousse (2025/2026)"])
add_card(s1, 8.8, 4.4, 3.6, 1.8, "Déploiement Live", ["Render Cloud", "e-commerce-b763.onrender.com"])
add_footer(s1, 1)

# ───────── SLIDE 2 : CONTEXTE & OBJECTIFS ─────────
s2 = prs.slides.add_slide(blank_layout); set_bg(s2)
add_header(s2, "01 • Contexte & Objectifs", "Pourquoi ce projet E-Commerce ?", "E-Commerce")
add_card(s2, 0.8, 2.0, 5.7, 4.4, "Problématique", [
    "Digitaliser une boutique high-tech tunisienne (inspiration MyTek).",
    "Offrir une navigation fluide sans rechargement de page (SPA).",
    "Permettre au client de rechercher, filtrer, comparer et commander rapidement.",
    "Donner à l'administrateur un contrôle complet (CRUD + KPIs) sécurisé."
])
add_card(s2, 6.8, 2.0, 5.7, 4.4, "Objectifs Pédagogiques", [
    "Maîtriser l'architecture modulaire React (components/ vs pages/).",
    "Respecter 100 % du tronc commun obligatoire 3LIG.",
    "Réaliser 100 % de la partie optionnelle Full-Stack (Express, JWT, Mongoose).",
    "Garantir un design responsive ordinateur & smartphone."
])
add_footer(s2, 2)

# ───────── SLIDE 3 : STACK TECHNIQUE ─────────
s3 = prs.slides.add_slide(blank_layout); set_bg(s3)
add_header(s3, "02 • Architecture Technique", "Stack Technologique Complète", "Complète")
add_card(s3, 0.8, 2.0, 2.8, 4.3, "React 19 + Vite 8", [
    "Composants fonctionnels",
    "Hooks : useState, useEffect, useMemo",
    "Build ultra-rapide"
])
add_card(s3, 3.8, 2.0, 2.8, 4.3, "React Router v7", [
    "BrowserRouter, Routes, Route",
    "Navigation via Link",
    "useNavigate & useParams"
])
add_card(s3, 6.8, 2.0, 2.8, 4.3, "React-Bootstrap", [
    "Grille Container, Row, Col",
    "Card, Modal, Offcanvas",
    "Table, Form, Badge, Alert"
])
add_card(s3, 9.8, 2.0, 2.8, 4.3, "Express + JWT + Mongoose", [
    "API REST GET/POST/PUT/DELETE",
    "Hashage bcryptjs",
    "Schémas MongoDB Mongoose"
])
add_footer(s3, 3)

# ───────── SLIDE 4 : ORGANISATION DU CODE ─────────
s4 = prs.slides.add_slide(blank_layout); set_bg(s4)
add_header(s4, "03 • Organisation du Code", "Architecture Modulaire Propre", "Propre")
add_card(s4, 0.8, 2.0, 3.7, 4.4, "src/pages/ (7+ vues)", [
    "HomePage.jsx (/)",
    "CataloguePage.jsx (/catalogue)",
    "AddProductPage.jsx (/ajouter)",
    "EditProductPage.jsx (/modifier/:id)",
    "OrderHistoryPage.jsx (/commandes)",
    "StatisticsPage.jsx (/statistiques)",
    "ProfilePage.jsx (/profil)"
])
add_card(s4, 4.8, 2.0, 3.7, 4.4, "src/components/ (20+)", [
    "StoreNavbar.jsx & MyTekFooter.jsx",
    "ProductCard.jsx & ProductDetailModal.jsx",
    "CartDrawer.jsx (Offcanvas)",
    "AdminLoginModal.jsx (JWT)",
    "InvoiceModal.jsx & CompareDrawer.jsx",
    "PromoWheelModal.jsx & VapeQuizModal.jsx"
])
add_card(s4, 8.8, 2.0, 3.7, 4.4, "server/ & data/", [
    "server.ts : API Express + requireAdmin",
    "server/models.ts : Schémas Mongoose",
    "server/db.ts : Persistance JSON",
    "data/store.json : Base locale",
    "src/data/initialProducts.js"
])
add_footer(s4, 4)

# ───────── SLIDE 5 : NOTIONS DE COURS ─────────
s5 = prs.slides.add_slide(blank_layout); set_bg(s5)
add_header(s5, "04 • Notions Vues en Classe", "Conformité Totale aux Contraintes 3LIG", "Contraintes 3LIG")
add_card(s5, 0.8, 2.0, 5.7, 2.1, "Lifting State Up & Immuabilité", [
    "État global centralisé dans App.jsx et transmis via props.",
    "Ajouts/suppressions immuables avec [...prev, item] et .filter()."
])
add_card(s5, 6.8, 2.0, 5.7, 2.1, "Hooks React", [
    "useState : formulaires contrôlés, filtres, panier.",
    "useEffect : synchronisation localStorage & API.",
    "useMemo : filtrage combiné et calcul des KPIs."
])
add_card(s5, 0.8, 4.3, 5.7, 2.1, "Navigation Programmatique", [
    "Redirection automatique vers /catalogue via useNavigate() après ajout ou modification."
])
add_card(s5, 6.8, 4.3, 5.7, 2.1, "Route 404", [
    "Gestion des URL inexistantes via <Route path=\"*\" element={<NotFoundPage />} />."
])
add_footer(s5, 5)

# ───────── SLIDE 6 : EXPÉRIENCE CLIENT ─────────
s6 = prs.slides.add_slide(blank_layout); set_bg(s6)
add_header(s6, "05 • Expérience Client", "Catalogue, Recherche & Tunnel d'Achat", "Tunnel d'Achat")
add_card(s6, 0.8, 2.0, 3.7, 4.3, "Filtres Combinés", [
    "Recherche texte en temps réel",
    "Filtre par catégorie",
    "Tri par prix croissant/décroissant et note",
    "Filtre promotions"
])
add_card(s6, 4.8, 2.0, 3.7, 4.3, "Panier Offcanvas", [
    "Tiroir latéral persistant (localStorage)",
    "Modification des quantités",
    "Jauge de livraison gratuite (>= 300 TND)",
    "Calcul automatique TTC"
])
add_card(s6, 8.8, 2.0, 3.7, 4.3, "Commandes & Facture", [
    "Validation de formulaire contrôlé",
    "Suivi des statuts (En préparation -> Livrée)",
    "Génération de facture imprimable"
])
add_footer(s6, 6)

# ───────── SLIDE 7 : ADMIN & SÉCURITÉ ─────────
s7 = prs.slides.add_slide(blank_layout); set_bg(s7)
add_header(s7, "06 • Administration & Sécurité", "CRUD Complet Protégé par JWT & bcrypt", "JWT & bcrypt")
add_card(s7, 0.8, 2.0, 5.7, 4.3, "Authentification Sécurisée", [
    "Mots de passe hachés avec bcryptjs.",
    "Jeton JWT signé (jwt.sign) envoyé dans Authorization: Bearer.",
    "Middleware requireAdmin protégeant les routes privées."
])
add_card(s7, 6.8, 2.0, 5.7, 4.3, "Gestion des Produits", [
    "Ajouter (/ajouter) avec aperçu en direct.",
    "Modifier (/modifier/:id) pré-rempli instantanément.",
    "Supprimer depuis le catalogue avec confirmation."
])
add_footer(s7, 7)

# ───────── SLIDE 8 : DASHBOARD & KPIs ─────────
s8 = prs.slides.add_slide(blank_layout); set_bg(s8)
add_header(s8, "07 • Analytics & Aide à la Décision", "Tableau de Bord /statistiques", "/statistiques")
add_card(s8, 0.8, 2.2, 2.8, 3.8, "Chiffre d'Affaires", ["Calcul dynamique du CA potentiel et du stock total."])
add_card(s8, 3.8, 2.2, 2.8, 3.8, "Graphiques SVG", ["Histogramme et Donut natifs sans librairie lourde."])
add_card(s8, 6.8, 2.2, 2.8, 3.8, "Alertes Stock", ["Détection automatique des produits en stock critique."])
add_card(s8, 9.8, 2.2, 2.8, 3.8, "Export CSV", ["Téléchargement des statistiques en un clic."])
add_footer(s8, 8)

# ───────── SLIDE 9 : INNOVATIONS EXCLUSIVES ─────────
s9 = prs.slides.add_slide(blank_layout); set_bg(s9)
add_header(s9, "08 • Valeur Ajoutée", "Innovations Exclusives", "Exclusives")
add_card(s9, 0.8, 2.0, 3.7, 4.3, "Espace Client /profil", [
    "Programme de fidélité (Bronze / Argent / Or)",
    "Carnet d'adresses Tunisie",
    "Simulateur 3x / 6x / 12x sans frais"
])
add_card(s9, 4.8, 2.0, 3.7, 4.3, "Gamification & Conseil", [
    "Roue des Promos interactive",
    "Quiz de recommandation selon budget et usage"
])
add_card(s9, 8.8, 2.0, 3.7, 4.3, "Comparateur & Confort", [
    "Comparateur côte-à-côte des fiches techniques",
    "Mode Sombre / Mode Clair"
])
add_footer(s9, 9)

# ───────── SLIDE 10 : BASE DE DONNÉES & CLOUD ─────────
s10 = prs.slides.add_slide(blank_layout); set_bg(s10)
add_header(s10, "09 • Base de Données & Déploiement", "Architecture Hybride & Mise en Production", "Mise en Production")
add_card(s10, 0.8, 2.0, 5.7, 4.3, "Base de Données 3 Niveaux", [
    "MongoDB + Mongoose (server/models.ts) : schémas Product, Order, User.",
    "JSON Serveur (data/store.json) : repli automatique sans installation.",
    "LocalStorage : persistance instantanée côté navigateur."
])
add_card(s10, 6.8, 2.0, 5.7, 4.3, "Déploiement Render + GitHub", [
    "Dépôt GitHub : Famorycollab/E-commerce",
    "Build : npm install && npm run build:fullstack",
    "Lien public : https://e-commerce-b763.onrender.com/"
])
add_footer(s10, 10)

# ───────── SLIDE 11 : CONCLUSION ─────────
s11 = prs.slides.add_slide(blank_layout); set_bg(s11)
bar = s11.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(0.1))
bar.fill.solid(); bar.fill.fore_color.rgb = RED; bar.line.fill.background()

tb = s11.shapes.add_textbox(Inches(0.9), Inches(2.1), Inches(11.5), Inches(1.2))
p = tb.text_frame.paragraphs[0]; p.alignment = PP_ALIGN.CENTER
r1 = p.add_run(); r1.text = "Merci pour votre "; r1.font.size = Pt(46); r1.font.bold = True; r1.font.color.rgb = WHITE
r2 = p.add_run(); r2.text = "Attention !"; r2.font.size = Pt(46); r2.font.bold = True; r2.font.color.rgb = RED

tb2 = s11.shapes.add_textbox(Inches(1.5), Inches(3.5), Inches(10.3), Inches(1.2))
tf2 = tb2.text_frame; tf2.word_wrap = True
p2 = tf2.paragraphs[0]; p2.alignment = PP_ALIGN.CENTER
r = p2.add_run(); r.text = "Projet complet, modulaire, sécurisé et déployé en production.\nDémonstration en direct : https://e-commerce-b763.onrender.com/"
r.font.size = Pt(20); r.font.color.rgb = LIGHT_GRAY
add_footer(s11, 11)

out_path = os.path.join(os.path.dirname(__file__), "Presentation_Soutenance_Famory_Toure_3LIG.pptx")
prs.save(out_path)
print("PPTX généré :", out_path)
