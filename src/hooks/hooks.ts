import { Browser, BrowserContext, chromium } from "@playwright/test";
import { After, AfterAll, Before, BeforeAll, setDefaultTimeout, Status } from "@cucumber/cucumber";
import { pageFixture } from "../support/pageFixture";
import { ProductsPage } from "../pages/produitsPage";
import * as fs from "fs";
//commentairee test github action
let browser: Browser;
let context: BrowserContext;

// Définit le délai maximal accordé par défaut aux étapes et hooks Cucumber.
setDefaultTimeout(60000);

// Lance une seule instance de Chromium pour toute la suite de tests.
BeforeAll(async function () {
    browser = await chromium.launch({ headless: false });
});

// Prépare un contexte et une page isolés pour chaque scénario.
Before(async function () {
    context = await browser.newContext({
        // Enregistre une vidéo du scénario dans le dossier des rapports.
        recordVideo: {
            dir: './rapports/videos/',
            size: { width: 1280, height: 720 }
        }
    });
    pageFixture.page = await context.newPage();
    // Utilise un délai spécifique pour les navigations.
    pageFixture.page.setDefaultNavigationTimeout(30000);
    // Rend la page objet disponible aux étapes du scénario.
    pageFixture.productsPage = new ProductsPage(pageFixture.page);
});

// Effectue le nettoyage du scénario et conserve ses preuves en cas d'échec.
After(async function ({ pickle, result }) {
    // Capture et joint une capture d'écran au rapport si le scénario a échoué.
    if (result?.status === Status.FAILED) {
        const IMG = await pageFixture.page.screenshot({ path: `./rapports/screenshots/${pickle.name}.png`, type: 'png' });
        await this.attach(IMG, 'image/png')
    }

    // Ferme la page et le contexte pour libérer les ressources du scénario.
    await pageFixture.page.close();
    await context.close();

    // La vidéo est finalisée à la fermeture du contexte ; on la joint en cas d'échec.
    const VIDEOPATH = await pageFixture.page.video()?.path();
    if (result?.status === Status.FAILED && VIDEOPATH) {
        const VIDEO = fs.readFileSync(VIDEOPATH)
        await this.attach(VIDEO, 'video/webm')
    }
});

// Ferme Chromium une fois tous les scénarios terminés.
AfterAll(async function () {
    await browser.close();
});