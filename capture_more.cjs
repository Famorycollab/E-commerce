const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const OUTPUT_DIR = path.join(__dirname, 'captures_cahier_des_charges');

async function captureMore() {
  console.log('Lancement de Chrome pour captures additionnelles...');
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1400,900']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1400, height: 900, deviceScaleFactor: 1.5 });

  const BASE_URL = 'http://127.0.0.1:5173';

  try {
    // 8. Panier Ouvert (Tiroir Offcanvas avec calculs de livraison)
    console.log('Capture 8: Panier avec articles...');
    await page.goto(`${BASE_URL}/catalogue`, { waitUntil: 'domcontentloaded' });
    await new Promise(r => setTimeout(r, 2000));
    
    // Cliquer sur "Ajouter au panier" sur le premier produit
    await page.evaluate(() => {
      const addBtns = Array.from(document.querySelectorAll('button'));
      const addBtn = addBtns.find(b => b.innerText.includes('Ajouter') || b.innerText.includes('Commander'));
      if (addBtn) addBtn.click();
    });
    await new Promise(r => setTimeout(r, 1000));

    // Ouvrir le panier
    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const cartBtn = buttons.find(b => b.innerText.includes('Panier') || b.getAttribute('aria-label') === 'Voir le panier' || b.innerHTML.includes('lucide-shopping-bag'));
      if (cartBtn) cartBtn.click();
    });
    await new Promise(r => setTimeout(r, 1200));
    await page.screenshot({ path: path.join(OUTPUT_DIR, '08_Panier_Achat_Offcanvas_Avec_Articles.png') });
    console.log('OK: 08_Panier_Achat_Offcanvas_Avec_Articles.png');

    // 9. Filtrage actif dans le catalogue (ex: filtrer par Ordinateurs Portables ou Smartphone)
    console.log('Capture 9: Filtrage Catalogue par Catégorie...');
    await page.goto(`${BASE_URL}/catalogue`, { waitUntil: 'domcontentloaded' });
    await new Promise(r => setTimeout(r, 2000));
    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button, .nav-link, select option'));
      const catBtn = buttons.find(b => b.innerText && (b.innerText.includes('PC') || b.innerText.includes('Ordinateur') || b.innerText.includes('Smartphone')));
      if (catBtn) catBtn.click();
    });
    await new Promise(r => setTimeout(r, 1200));
    await page.screenshot({ path: path.join(OUTPUT_DIR, '09_Catalogue_Filtrage_Par_Categorie.png') });
    console.log('OK: 09_Catalogue_Filtrage_Par_Categorie.png');

    // 10. Recherche dynamique dans le catalogue
    console.log('Capture 10: Recherche en temps réel...');
    const searchInput = await page.$('input[placeholder*="recherche" i], input[type="search"], input[type="text"]');
    if (searchInput) {
      await searchInput.type('Samsung', { delay: 100 });
      await new Promise(r => setTimeout(r, 1200));
      await page.screenshot({ path: path.join(OUTPUT_DIR, '10_Catalogue_Recherche_Temps_Reel.png') });
      console.log('OK: 10_Catalogue_Recherche_Temps_Reel.png');
    }

    // 11. Modal de Connexion / Authentification Admin
    console.log('Capture 11: Modal de Connexion...');
    await page.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' });
    await new Promise(r => setTimeout(r, 2000));
    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button, a'));
      const loginBtn = buttons.find(b => b.innerText && (b.innerText.includes('Connexion') || b.innerText.includes('Compte') || b.innerText.includes('Admin')));
      if (loginBtn) loginBtn.click();
    });
    await new Promise(r => setTimeout(r, 1200));
    await page.screenshot({ path: path.join(OUTPUT_DIR, '11_Modal_Authentification_Connexion.png') });
    console.log('OK: 11_Modal_Authentification_Connexion.png');

    // 12. Modal Roue des Promos (Interactive)
    console.log('Capture 12: Roue des Promos...');
    await page.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' });
    await new Promise(r => setTimeout(r, 2000));
    // Ouvrir le bouton flottant s'il existe
    await page.evaluate(() => {
      const sparklesBtn = document.querySelector('button[aria-label="Actions rapides interactives"]');
      if (sparklesBtn) sparklesBtn.click();
    });
    await new Promise(r => setTimeout(r, 800));
    await page.evaluate(() => {
      const promoBtn = Array.from(document.querySelectorAll('button')).find(b => b.innerText && b.innerText.includes('Roue'));
      if (promoBtn) promoBtn.click();
    });
    await new Promise(r => setTimeout(r, 1200));
    await page.screenshot({ path: path.join(OUTPUT_DIR, '12_Roue_Promo_Interactive_Gamification.png') });
    console.log('OK: 12_Roue_Promo_Interactive_Gamification.png');

    // 13. Quiz interactif de recommandation
    console.log('Capture 13: Quiz Conseil...');
    await page.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' });
    await new Promise(r => setTimeout(r, 2000));
    await page.evaluate(() => {
      const sparklesBtn = document.querySelector('button[aria-label="Actions rapides interactives"]');
      if (sparklesBtn) sparklesBtn.click();
    });
    await new Promise(r => setTimeout(r, 800));
    await page.evaluate(() => {
      const quizBtn = Array.from(document.querySelectorAll('button')).find(b => b.innerText && (b.innerText.includes('Quiz') || b.innerText.includes('Trouver')));
      if (quizBtn) quizBtn.click();
    });
    await new Promise(r => setTimeout(r, 1200));
    await page.screenshot({ path: path.join(OUTPUT_DIR, '13_Quiz_Recommandation_Interactif.png') });
    console.log('OK: 13_Quiz_Recommandation_Interactif.png');

    // 14. Pied de page & Engagements du magasin (Footer)
    console.log('Capture 14: Footer & Engagements...');
    await page.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' });
    await new Promise(r => setTimeout(r, 2000));
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await new Promise(r => setTimeout(r, 1200));
    await page.screenshot({ path: path.join(OUTPUT_DIR, '14_Pied_De_Page_Engagements_Services.png') });
    console.log('OK: 14_Pied_De_Page_Engagements_Services.png');

    // 15. Page 404 (Erreur de routage avec bouton retour)
    console.log('Capture 15: Page Introuvable 404...');
    await page.goto(`${BASE_URL}/page-introuvable-test`, { waitUntil: 'domcontentloaded' });
    await new Promise(r => setTimeout(r, 1500));
    await page.screenshot({ path: path.join(OUTPUT_DIR, '15_Page_Erreur_404_Routage.png') });
    console.log('OK: 15_Page_Erreur_404_Routage.png');

    console.log('SUCCESS: Toutes les nouvelles captures ont été créées !');
  } catch (err) {
    console.error('Erreur :', err);
  } finally {
    await browser.close();
  }
}

captureMore();
