const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const OUTPUT_DIR = path.join(__dirname, 'captures_cahier_des_charges');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

async function capture() {
  console.log('Lancement de Chrome...');
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1400,900']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1400, height: 900, deviceScaleFactor: 1.5 });

  const BASE_URL = 'http://localhost:5173';

  try {
    // 1. Page d'accueil
    console.log('Capture 1: Accueil...');
    await page.goto(BASE_URL, { waitUntil: 'networkidle0', timeout: 30000 });
    await new Promise(r => setTimeout(r, 2000));
    await page.screenshot({ path: path.join(OUTPUT_DIR, '01_Page_Accueil_Hero_Promotions.png'), fullPage: false });

    // 1-bis. Accueil défilé (section tendances & promotions)
    console.log('Capture 1-bis: Accueil Produits & Nouveautés...');
    await page.evaluate(() => window.scrollBy(0, 650));
    await new Promise(r => setTimeout(r, 1000));
    await page.screenshot({ path: path.join(OUTPUT_DIR, '01_bis_Page_Accueil_Produits_Vedettes.png'), fullPage: false });

    // 2. Catalogue avec filtres & recherche
    console.log('Capture 2: Catalogue...');
    await page.goto(`${BASE_URL}/catalogue`, { waitUntil: 'networkidle0', timeout: 30000 });
    await new Promise(r => setTimeout(r, 2000));
    await page.screenshot({ path: path.join(OUTPUT_DIR, '02_Catalogue_Complet_Filtres_Recherche.png'), fullPage: false });

    // 3. Fiche détaillée d'un produit
    console.log('Capture 3: Fiche Produit...');
    await page.goto(`${BASE_URL}/produit/p1`, { waitUntil: 'networkidle0', timeout: 30000 });
    await new Promise(r => setTimeout(r, 2000));
    await page.screenshot({ path: path.join(OUTPUT_DIR, '03_Fiche_Detaillee_Produit.png'), fullPage: false });

    // 4. Suivi des commandes
    console.log('Capture 4: Suivi Commandes...');
    await page.goto(`${BASE_URL}/commandes`, { waitUntil: 'networkidle0', timeout: 30000 });
    await new Promise(r => setTimeout(r, 2000));
    await page.screenshot({ path: path.join(OUTPUT_DIR, '04_Suivi_Commandes_Clients.png'), fullPage: false });

    // 5. Tableau de bord & Statistiques
    console.log('Capture 5: Statistiques & Graphiques...');
    await page.goto(`${BASE_URL}/statistiques`, { waitUntil: 'networkidle0', timeout: 30000 });
    await new Promise(r => setTimeout(r, 2000));
    await page.screenshot({ path: path.join(OUTPUT_DIR, '05_Dashboard_Statistiques_Graphiques.png'), fullPage: false });

    // 6. Formulaire d'ajout de produit (Admin)
    console.log('Capture 6: Formulaire Ajout Produit...');
    await page.goto(`${BASE_URL}/ajouter`, { waitUntil: 'networkidle0', timeout: 30000 });
    await new Promise(r => setTimeout(r, 2000));
    await page.screenshot({ path: path.join(OUTPUT_DIR, '06_Gestion_Produit_Ajout_Modification.png'), fullPage: false });

    // 7. Panier d'achat ouvert
    console.log('Capture 7: Panier client...');
    await page.goto(`${BASE_URL}/catalogue`, { waitUntil: 'networkidle0', timeout: 30000 });
    await new Promise(r => setTimeout(r, 1500));
    // Click on cart button in header
    const cartBtn = await page.$('button[aria-label="Voir le panier"], .btn-cart, button:has(.lucide-shopping-bag), button:has(.lucide-shopping-cart)');
    if (cartBtn) {
      await cartBtn.click();
      await new Promise(r => setTimeout(r, 1000));
      await page.screenshot({ path: path.join(OUTPUT_DIR, '07_Panier_Achat_Offcanvas.png'), fullPage: false });
    }

    console.log('Toutes les captures ont été enregistrées avec succès dans :', OUTPUT_DIR);
  } catch (err) {
    console.error('Erreur lors de la capture :', err);
  } finally {
    await browser.close();
  }
}

capture();
