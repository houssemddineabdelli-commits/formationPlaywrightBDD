# Formation Playwright BDD

Projet de formation à l'automatisation de tests avec **Playwright**, **Cucumber** et des scénarios rédigés en **Gherkin**. Il couvre des parcours d'interface sur Automation Exercise ainsi que des opérations de gestion de compte via son API.

## Prérequis

- Node.js et npm
- Chromium installé pour Playwright
- Pour les tests UI authentifiés, un compte de test valide sur le site
- Pour générer les rapports Allure, Allure Commandline disponible dans le `PATH`

## Installation

```bash
npm ci
npx playwright install chromium
```

Créer un fichier `.env` à la racine pour les paramètres de connexion UI :

```dotenv
BASE_URL=https://www.automationexercise.com/login
TEST_USER_EMAIL=votre-email-de-test
TEST_USER_PASSWORD=votre-mot-de-passe-de-test
```

Les données de paiement de démonstration sont lues depuis `config/config.yaml`. Utilisez uniquement des valeurs de test et ne placez pas de données bancaires ou d'identifiants réels dans le dépôt.

## Exécution des tests

La commande configurée par défaut exécute les scénarios portant le tag `@apiCompte` :

```bash
npm test
```

Les scénarios API créent, consultent, modifient et suppriment des comptes sur l'API distante Automation Exercise. Ils nécessitent donc un accès réseau et peuvent modifier des données sur ce service.

Pour lancer les scénarios UI tagués `@smoke` :

```bash
npx cucumber-js --config cucumber.config.js --tags "@smoke"
```

Le navigateur est lancé avec interface graphique. Les parcours UI utilisent les variables `BASE_URL`, `TEST_USER_EMAIL` et `TEST_USER_PASSWORD`.

Vérifier la découverte et les étapes des scénarios sans exécuter les actions :

```bash
npm run test:dry
```

## Rapports et artefacts

Les résultats Cucumber sont écrits dans `rapports/cucumber-report.json` et `rapports/cucumber-report.html`. Les captures d'écran et les vidéos des scénarios sont stockées dans `rapports/screenshots/` et `rapports/videos/` ; une capture et une vidéo sont jointes au scénario en cas d'échec.

Pour générer puis ouvrir un rapport Allure :

```bash
npm run report
```

Cette commande utilise `allure-results/` comme source et crée un rapport horodaté sous `allure-report/`. Elle requiert l'installation séparée d'Allure Commandline.

Supprimer les anciens résultats Allure :

```bash
npm run clean
```

## Organisation du projet

```text
config/                 Configuration YAML et chargement de la configuration
scripts/                Script de génération des rapports Allure
src/
  api/                  Client des opérations de compte API
  features/             Scénarios Gherkin UI et API
  hooks/                Initialisation et nettoyage Playwright/Cucumber
  pages/                Page Objects de l'application
  steps/                Définitions des étapes Cucumber
  support/              Contexte partagé des scénarios
rapports/               Rapports Cucumber, captures d'écran et vidéos
allure-results/         Résultats bruts Allure
allure-report/          Rapports Allure générés
```

Les fonctionnalités UI comprennent la connexion, la consultation et la recherche de produits, le panier, le checkout et la déconnexion. Les scénarios API sont définis dans `src/features/api/compte.feature`.

## Configuration des tests

La configuration Cucumber se trouve dans `cucumber.config.js` : elle charge les fichiers `.feature` de `src/features/`, les hooks et les étapes TypeScript via `ts-node`, et produit les rapports Cucumber et Allure. Le filtre `@apiCompte` y est défini par défaut ; le paramètre `--tags` permet de sélectionner un autre groupe de scénarios.
