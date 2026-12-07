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

  const BASE_URL = 'http://127.0.0.1:5173';

  async function take(urlPath, filename, scrollY = 0, clickSelector = null) {
    try {
      console.log(`Prise de vue: ${filename}...`);
      await page.goto(`${BASE_URL}${urlPath}`, { waitUntil: 'domcontentloaded', timeout: 15000 });
      await new Promise(r => setTimeout(r, 2000));
      
      if (scrollY > 0) {
        await page.evaluate((y) => window.scrollBy(0, y), scrollY);
        await new Promise(r => setTimeout(r, 1000));
      }

      if (clickSelector) {
        await page.evaluate((sel) => {
          const el = document.querySelector(sel);
          if (el) el.click();
        }, clickSelector);
        await new Promise(r => setTimeout(r, 1200));
      }

      const dest = path.join(OUTPUT_DIR, filename);
      await page.screenshot({ path: dest });
      console.log(`OK: ${filename}`);
    } catch (err) {
      console.error(`Erreur sur ${filename}:`, err.message);
    }
  }

  try {
    // 1. Page d'accueil Hero
    await take('/', '01_Page_Accueil_Hero_Banniere.png');

    // 2. Page d'accueil Produits & Nouveautés
    await take('/', '02_Page_Accueil_Produits_Vedettes.png', 750);

    // 3. Catalogue avec filtres & recherche
    await take('/catalogue', '03_Catalogue_Filtres_Recherche.png');

    // 4. Fiche détaillée produit
    await take('/produit/p1', '04_Fiche_Detaillee_Produit.png');

    // 5. Suivi des commandes
    await take('/commandes', '05_Suivi_Commandes_Clients.png');

    // 6. Tableau de bord & KPIs Financiers
    await take('/statistiques', '06_Dashboard_Statistiques_Graphiques.png');

    // 7. Formulaire d'ajout / gestion produit
    await take('/ajouter', '07_Gestion_Produit_Formulaire.png');

    console.log('Toutes les captures d écran ont été enregistrées avec succès !');
  } catch (err) {
    console.error('Erreur globale :', err);
  } finally {
    await browser.close();
  }
}

capture();
