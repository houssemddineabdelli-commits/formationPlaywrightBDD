# Documentation technique — Formation Playwright BDD

> **Périmètre de l’analyse :** code applicatif et tests du projet sous `src/`, configuration à la racine, scripts et README existant. Les répertoires de dépendances installées et le contenu des rapports générés ne sont pas audités comme du code source. Les valeurs du fichier `.env` ne sont pas reproduites dans cette documentation.

## Sommaire

1. [Présentation générale](#1-présentation-générale)
2. [Stack technique](#2-stack-technique)
3. [Architecture du projet](#3-architecture-du-projet)
4. [Configuration](#4-configuration)
5. [Organisation des tests](#5-organisation-des-tests)
6. [Exécution et CICD](#6-exécution-et-cicd)
7. [Bonnes pratiques et conventions](#7-bonnes-pratiques-et-conventions)
8. [Maintenance et évolutions](#8-maintenance-et-évolutions)
9. [Points à clarifier](#9-points-à-clarifier)

## 1. Présentation générale

### Objectif et contexte

Le projet est un exercice d’automatisation BDD en TypeScript. Les scénarios sont écrits en Gherkin et exécutés par Cucumber. Playwright fournit les API navigateur, les assertions et le client HTTP.

L’application externe ciblée est **Automation Exercise** :

- l’interface utilise l’URL fournie par la variable `BASE_URL` ;
- le client API utilise `https://automationexercise.com/api`.

Le projet effectue des tests fonctionnels d’interface (parcours E2E) et des tests d’API. Il ne s’appuie pas sur le runner `@playwright/test` : le runner configuré est `cucumber-js`.

### Périmètre couvert

| Domaine | Couverture observée |
|---|---|
| Authentification UI | Connexion réussie, identifiants invalides et validation de champ vide |
| Produits | Affichage de la liste, recherche, consultation d’un produit |
| Panier | Ajout depuis la liste ou la fiche produit, quantité, vérifications de prix |
| Commande | Checkout, paiement de test et confirmation |
| Déconnexion | Parcours de déconnexion |
| API de compte | Création, lecture, mise à jour et suppression d’un compte |

Les scénarios UI sont dans `src/features/ui/` et le scénario API dans `src/features/api/compte.feature`. Le filtre configuré par défaut sélectionne les scénarios portant `@apiCompte`.

### Hors périmètre constaté

Aucune implémentation de test visuel par comparaison d’images, de tests de performance, de tests d’accessibilité, ni de matrice multi-navigateurs n’a été trouvée. Des captures et des vidéos sont produites comme preuves d’exécution, mais elles ne constituent pas une validation visuelle automatisée.

### Public cible

Ce document s’adresse aux développeurs et testeurs qui doivent installer, exécuter, comprendre ou faire évoluer la suite de tests.

## 2. Stack technique

### Langages et runtime

- **TypeScript** pour les Page Objects, hooks et étapes Cucumber.
- **JavaScript CommonJS** pour `cucumber.config.js` et `scripts/generate-reports.js`.
- **Node.js/npm** sont requis par les scripts et dépendances. Aucun champ `engines`, fichier `.nvmrc` ou autre version Node de référence n’est défini dans le projet.
- `tsconfig.json` cible **ES2022**, utilise **CommonJS** et active `strict`.
- `package-lock.json` est présent (lockfile npm version 3) et permet de retrouver les versions installées.

### Dépendances principales

Les versions ci-dessous sont celles verrouillées dans `package-lock.json`.

| Dépendance | Version verrouillée | Rôle observé |
|---|---:|---|
| `@playwright/test` | 1.64.1 | API Playwright utilisée pour Chromium, `Page`, `APIRequestContext`, `expect` |
| `@cucumber/cucumber` | 13.3.0 | Runner BDD, hooks et définitions d’étapes |
| `typescript` | 5.9.3 | Compilation/transpilation TypeScript |
| `ts-node` | 10.9.2 | Chargement des fichiers `.ts` par Cucumber |
| `allure-cucumberjs` | 3.13.0 | Reporter Allure configuré avec Cucumber |
| `allure-playwright` | 3.13.0 | Présent dans les dépendances, mais aucune intégration directe observée dans la configuration ou le code des tests |
| `dotenv` | 18.0.9 | Chargement des variables `.env` dans certains Page Objects |
| `js-yaml` | 5.5.0 | Lecture du fichier `config/config.yaml` |
| `rimraf` | 6.1.4 | Suppression des résultats et rapports Allure via les scripts npm |
| `@types/node` | 26.6.5 | Types TypeScript pour Node.js |

### Outils annexes

- **Rapports :** reporters Cucumber `progress-bar`, JSON, HTML et Allure. Allure Commandline est invoqué par un script, mais n’est pas déclaré comme dépendance du projet.
- **Données :** configuration de paiement dans `config/config.yaml`; variables de connexion lues depuis `.env`.
- **Lint/formatage :** aucun script ni configuration ESLint, Prettier ou équivalent repéré.
- **CI/CD :** aucun pipeline ou workflow du projet repéré.

## 3. Architecture du projet

### Arborescence commentée

```text
.
├── .env                          # Présent localement; valeurs non documentées ici
├── .vscode/
│   ├── extensions.json           # Recommande l’extension Cucumber officielle
│   └── settings.json             # Globs des features et des steps pour VS Code
├── config/
│   ├── config.yaml               # Valeurs consommées par le parcours de paiement
│   └── configLoader.ts           # Chargement et projection de la configuration YAML
├── cucumber.config.js            # Features, hooks, steps, formats, filtre de tags
├── package.json                  # Dépendances et scripts npm
├── package-lock.json             # Versions résolues des dépendances npm
├── README.md                     # Guide d’installation et d’exécution
├── scripts/
│   └── generate-reports.js       # Génération et ouverture du rapport Allure
├── src/
│   ├── api/
│   │   └── compteAPI.ts          # Client des opérations de compte Automation Exercise
│   ├── features/
│   │   ├── api/compte.feature    # Scénarios CRUD API
│   │   └── ui/                   # Scénarios Gherkin des parcours d’interface
│   ├── hooks/hooks.ts            # Cycle de vie navigateur/scénario et preuves
│   ├── pages/                    # Page Objects (base, connexion, produits, panier, checkout, logout)
│   ├── steps/
│   │   ├── api/compteSteps.ts    # Étapes API et données du compte
│   │   └── ui/                   # Étapes UI associées aux features
│   └── support/pageFixture.ts    # Conteneur partagé de page et Page Objects
├── tsconfig.json                 # Options TypeScript et ts-node
├── rapports/
│   ├── cucumber-report.html     # Rapport Cucumber présent dans l’espace de travail
│   ├── cucumber-report.json     # Rapport Cucumber généré
│   ├── screenshots/              # Captures d’échec
│   └── videos/                   # Enregistrements de scénarios
├── allure-results/               # Résultats bruts Allure présents
└── allure-report/                 # Rapports Allure horodatés présents
```

Les dossiers `rapports/`, `allure-results/` et `allure-report/` contiennent des artefacts générés ou conservés; ils ne constituent pas du code de test source.

### Patterns observés

- **Page Object Model :** les classes sous `src/pages/` encapsulent locators et interactions. `BasePage` fournit le `Page` et une tentative d’acceptation des cookies.
- **Étapes BDD :** les fichiers sous `src/steps/` relient les formulations Gherkin aux Page Objects ou au client API.
- **Fixture partagée légère :** `src/support/pageFixture.ts` expose une page et un Page Object produits aux étapes UI. Les autres objets de page sont instanciés localement dans les fichiers d’étapes.
- **Client API :** `CompteAPI` encapsule les requêtes vers les endpoints de compte et normalise certaines propriétés de réponse.
- **Pas de builder ou fabrique de données dédié** observé : les données de compte sont assemblées dans `compteSteps.ts`.

### Relations entre composants

```mermaid
flowchart TD
    FeatureUI["Features UI<br/>src/features/ui/*.feature"] --> Cucumber["Cucumber<br/>cucumber-js"]
    FeatureAPI["Feature API<br/>src/features/api/compte.feature"] --> Cucumber
    Config["cucumber.config.js<br/>paths / require / tags / formats"] --> Cucumber
    Cucumber --> Hooks["Hooks<br/>src/hooks/hooks.ts"]
    Cucumber --> UISteps["Étapes UI<br/>src/steps/ui/*.ts"]
    Cucumber --> APISteps["Étapes API<br/>src/steps/api/compteSteps.ts"]
    UISteps --> Fixture["pageFixture<br/>src/support/pageFixture.ts"]
    Fixture --> PageObjects["Page Objects<br/>src/pages/*.ts"]
    PageObjects --> Browser["Playwright Chromium<br/>Page / BrowserContext"]
    APISteps --> ApiClient["CompteAPI<br/>src/api/compteAPI.ts"]
    ApiClient --> Http["APIRequestContext<br/>Automation Exercise API"]
    Hooks --> Browser
    PaymentConfig["config/config.yaml<br/>configLoader.ts"] --> Checkout["ChekoutPage"]
    Checkout --> PageObjects
    Env[".env / variables d’environnement"] --> Login["LoginPage"]
    Login --> PageObjects
    Cucumber --> Reports["Cucumber JSON/HTML + Allure"]
    Hooks --> Evidence["Captures et vidéos"]
```

### Cycle de vie d’un scénario

Les hooks sont déclarés globalement, sans filtre de tag :

1. `BeforeAll` lance une instance Chromium avec `headless: false`.
2. Le hook UI `Before` crée un `BrowserContext` et une page pour chaque scénario; l’enregistrement vidéo est activé dans `rapports/videos/`. Il initialise également `pageFixture.productsPage` et fixe le timeout de navigation à 30 secondes.
3. Le hook API `Before` de `compteSteps.ts` crée également un `APIRequestContext` pour chaque scénario.
4. Les étapes manipulent l’interface ou l’API via leurs Page Objects/client.
5. `After` capture une image en cas d’échec, ferme la page et le contexte navigateur, puis joint la vidéo au scénario en échec si disponible.
6. `AfterAll` ferme Chromium.

En l’état, l’initialisation navigateur UI s’applique aussi aux scénarios API, et l’initialisation API s’applique aussi aux scénarios UI. Le `APIRequestContext` n’est pas explicitement libéré.

## 4. Configuration

### Playwright et Cucumber

Aucun `playwright.config.*` à la racine du projet n’a été trouvé. Les réglages sont faits dans les hooks Cucumber :

| Réglage | Valeur constatée |
|---|---|
| Navigateur | Chromium uniquement |
| Mode | `headless: false` |
| Timeout Cucumber par défaut | 60 000 ms via `setDefaultTimeout(60000)` |
| Timeout navigation | 30 000 ms via `setDefaultNavigationTimeout(30000)` |
| Workers/retries/projets | Non configurés dans les fichiers du projet |
| `baseURL` Playwright | Non configuré; navigation via `process.env.BASE_URL` |
| Screenshot/vidéo | Pas de réglage Playwright global; vidéo configurée dans le hook, screenshot capturé au hook `After` en cas d’échec |
| `storageState` | Aucun usage observé |

Le runner ne configure ni projets navigateur, ni reporter Playwright Test, ni trace Playwright.

### Variables d’environnement et environnements

Les Page Objects chargent `dotenv/config`. Les variables consommées dans le code actif sont :

| Variable | Usage |
|---|---|
| `BASE_URL` | URL initiale de connexion; si absente, la chaîne vide est utilisée |
| `TEST_USER_EMAIL` | Identifiant UI; si absent, la chaîne vide est utilisée |
| `TEST_USER_PASSWORD` | Mot de passe UI; si absent, la chaîne vide est utilisée |
| `COMMENTAIRE` | Remplace le commentaire fourni par l’étape Gherkin; si absent, la chaîne vide est utilisée |

`NAME_ON_CARD`, `CARD_NUMBER`, `CVC`, `EXPIRATION_MONTH` et `EXPIRATION_YEAR` apparaissent dans du code commenté; les valeurs effectivement saisies proviennent de `config/config.yaml`.

Un `.env` existe dans le workspace, mais aucun `.env.example` n’a été trouvé. Aucun découpage dev/test/prod ou mécanisme de sélection d’environnement distinct n’est configuré dans le code.

### Authentification et sessions

Les parcours UI saisissent l’email et le mot de passe depuis l’environnement à chaque scénario. Aucun stockage/réemploi d’état authentifié (`storageState`) ni mécanisme de session réutilisable n’est présent. Le hook crée un contexte navigateur neuf par scénario.

## 5. Organisation des tests

### Découpage fonctionnel et tags

| Feature | Tags visibles | Scénarios couverts |
|---|---|---|
| `src/features/api/compte.feature` | `@apiCompte`, `@create`, `@read`, `@update`, `@delete` | Cycle CRUD de compte |
| `src/features/ui/connexion.feature` | `@smoke`, `@connexionValide`, `@connexionInvalide` | Connexion valide et cas invalides |
| `src/features/ui/produits.feature` | `@smoke`, `@afficherListe`, `@rechercheProduit`, `@afficherProduit` | Liste, recherche, fiche produit |
| `src/features/ui/panier.feature` | `@smoke`, `@ajouterPanier`, `@ajouterPanierAutrement`, `@changerQuantitéApartirDeLaPageDetails` | Ajout et quantité du panier |
| `src/features/ui/checkout.feature` | `@smoke`, `@paiment` | Finalisation de commande |
| `src/features/ui/logout.feature` | `@smoke`, `@logoutReussi:` | Déconnexion |

Les noms de fichiers suivent le domaine/fonctionnalité en français, avec extension `.feature`, `.ts` pour TypeScript et `Step` dans les noms de fichiers d’étapes. Les tags sont utilisés comme filtres Cucumber; aucun mécanisme complémentaire d’annotation ou de catégorisation n’a été observé.

Les fichiers de scénario contiennent des `Background`, et quelques `Scenario Outline` avec table `Examples`. Le tag `@apiCompte` est appliqué au niveau de la feature API; `cucumber.config.js` le filtre par défaut.

### Données de test

- L’email de compte API est construit avec `Date.now()`.
- Le mot de passe et les champs de profil API sont définis en dur dans `compteSteps.ts`.
- Le scénario de connexion invalide comprend des valeurs fixes d’exemple.
- Les données de paiement sont en clair dans `config/config.yaml`, puis chargées par `config/configLoader.ts`.
- La saisie de paiement via les variables d’environnement existe seulement sous forme de code commenté.

Ces choix conviennent à un exercice local, mais ne constituent pas une stratégie centralisée ou sécurisée de gestion des données de test.

### Stratégie de sélecteurs

Les sélecteurs observés combinent :

- attributs applicatifs `data-qa` (login et paiement) ;
- sélecteurs CSS basés sur classes, IDs et attributs ;
- quelques locators basés sur les rôles (`getByRole`) et le texte (`getByText`) ;
- un XPath absolu pour le bouton d’ajout au panier.

Aucun `data-testid` n’a été repéré. Les sélecteurs de classe et XPath sont davantage couplés à la structure DOM que les sélecteurs sémantiques.

## 6. Exécution et CI/CD

### Commandes npm

| Commande | Description réelle |
|---|---|
| `npm test` | Exécute `cucumber-js --config cucumber.config.js`. Le script `pretest` supprime d’abord `allure-results/`. Le tag `@apiCompte` du fichier de configuration filtre les scénarios par défaut. |
| `npm run test:dry` | Lance Cucumber en `--dry-run` avec le format `progress`; les autres options et le tag par défaut viennent de la configuration. |
| `npm run report` | Exécute `scripts/generate-reports.js`, génère un rapport Allure horodaté depuis `allure-results/`, puis lance `allure open`. |
| `npm run clean` | Supprime `allure-results/` et `allure-report/`; ne supprime pas les rapports Cucumber ni les captures/vidéos. |

Le README existant propose aussi une commande Cucumber avec `--tags "@smoke"` pour lancer les scénarios UI. Les scénarios UI authentifiés nécessitent une URL et un compte de test configurés dans l’environnement.

### Pipeline CI/CD

Aucun workflow GitHub Actions, pipeline Azure/Jenkins, fichier de pipeline ou script CI spécifique n’a été trouvé. Aucun déclencheur, stratégie de parallélisation, matrice de navigateurs ou publication d’artefacts CI n’est donc définissable à partir du dépôt.

### Rapports et preuves

`cucumber.config.js` configure les sorties suivantes :

- progression console (`progress-bar`) ;
- reporter Allure Cucumber ;
- `rapports/cucumber-report.json` ;
- `rapports/cucumber-report.html`.

Les hooks enregistrent des vidéos de scénario sous `rapports/videos/` et capturent une image d’échec sous `rapports/screenshots/`. En cas d’échec, les preuves image et vidéo sont attachées au scénario Cucumber. `scripts/generate-reports.js` génère un rapport Allure dans un répertoire horodaté, puis tente de l’ouvrir avec la commande CLI `allure`.

Le script de rapport suppose que la commande `allure` est installée et disponible dans le `PATH`; elle n’est pas installée par les dépendances du `package.json`.

## 7. Bonnes pratiques et conventions

### Règles déjà visibles

- La séparation `features/`, `steps/`, `pages/`, `api/`, `hooks/` distingue les scénarios, leur orchestration et les interactions.
- Les Page Objects conservent leurs locators et encapsulent des actions métier simples.
- Les scénarios sont formulés en Gherkin et réutilisent des `Background`.
- Les assertions utilisent `expect` de Playwright.
- Les contextes navigateur sont isolés par scénario; une capture et une vidéo sont prévues pour diagnostiquer les échecs.
- Les options TypeScript activent `strict`, mais `ts-node` est configuré en `transpileOnly`; l’exécution des tests n’effectue donc pas à elle seule une vérification de types complète.

### Ajouter une feature et ses étapes

1. Ajouter un fichier `.feature` dans `src/features/ui/` ou `src/features/api/`, avec un nom lié à la fonctionnalité.
2. Définir les étapes Gherkin et choisir un tag cohérent. Pour le filtre par défaut, ajouter `@apiCompte` uniquement aux scénarios API concernés; pour l’interface, le dépôt utilise `@smoke`.
3. Implémenter les étapes dans `src/steps/ui/` ou `src/steps/api/`, en réutilisant les objets existants.
4. Pour une nouvelle interaction UI, créer ou étendre un Page Object sous `src/pages/` plutôt que de disperser des locators dans les steps.
5. Employer des sélecteurs stables, préférer rôles/labels ou attributs dédiés et éviter les XPath absolus.
6. Attendre (`await`) les assertions asynchrones Playwright, puis exécuter le scénario ciblé et vérifier les rapports.

### Ajouter un Page Object

Créer une classe dans `src/pages/` qui reçoit un `Page`, expose des locators typés `Locator` et fournit des méthodes d’interaction. Étendre `BasePage` si les méthodes partagées sont nécessaires. Instancier l’objet dans le step correspondant ou l’ajouter explicitement à la fixture si son partage est justifié.

## 8. Maintenance et évolutions

### Dette technique et incohérences identifiées

1. **Hooks communs aux suites UI et API :** le hook navigateur prépare un contexte pour chaque scénario, API compris; le hook API crée un `APIRequestContext` pour chaque scénario, UI compris. Cela ajoute des ressources inutiles et rend le périmètre des hooks moins explicite.
2. **Contexte API non libéré :** aucun `After` ne ferme `apiContext` avec `dispose()`.
3. **Assertions UI non systématiquement attendues :** dans `src/steps/ui/produitsStep.ts`, plusieurs matchers locator `toBeVisible()` ne sont pas `await`és. Dans `panierStep.ts`, certains matchers sont également non attendus; l’un d’eux passe un `Locator` à `expect` après `await` sur une propriété qui n’est pas une promesse. Ces assertions peuvent ne pas être exécutées ou attendues correctement.
4. **Fixture incomplètement typée :** `pageFixture.ts` utilise plusieurs `@ts-ignore`; `ChekoutPage` y est référencé sans import, et le conteneur ne définit pas explicitement de types de contexte Cucumber.
5. **Configuration YAML non validée à l’exécution :** `configLoader.ts` caste le résultat de `yaml.load()` en `any` et ne valide pas les champs obligatoires.
6. **Données sensibles ou personnelles en clair :** le YAML contient des données de paiement de démonstration; les steps API ont des données de profil fixes; les features contiennent des identifiants d’exemple. La nature fictive et l’autorisation d’utiliser ces données ne sont pas démontrables depuis le code.
7. **Configuration incohérente du checkout :** le texte fourni par l’étape Gherkin est remplacé par `process.env.COMMENTAIRE` dans `ChekoutPage.saisirCommentaire()`. En l’absence de variable, la valeur saisie est vide.
8. **Sélecteur fragile :** le bouton « Add To Cart » utilise un XPath absolu dans `PanierPage`.
9. **Propriétés et noms incohérents :** `ChekoutPage` est orthographié ainsi dans le code; l’étape API de mise à jour emploie la propriété `firsname` au lieu de `firstname`. Le tag checkout est `@paiment` et le tag de déconnexion est écrit `@logoutReussi:` avec un deux-points final.
10. **Gestion permissive des variables :** les valeurs d’authentification manquantes sont remplacées par une chaîne vide, ce qui diffère une erreur de configuration jusqu’à l’exécution du scénario.
11. **Gestion des erreurs cookies :** `BasePage.acceptCookies()` intercepte toute erreur de clic et la traite comme une popup absente, ce qui peut masquer un autre problème.
12. **Outillage de qualité absent :** pas de script typecheck, lint ou formatage. `strict` existe dans TypeScript, mais `ts-node` est configuré en `transpileOnly`.
13. **Script Allure dépendant d’un outil externe :** l’installation et la version d’Allure Commandline ne sont pas définies par le manifeste.
14. **Artefacts générés conservés dans le workspace :** plusieurs rapports Allure horodatés, résultats Allure et rapports Cucumber sont présents. Aucun `.gitignore` n’a été observé à la racine dans l’inventaire.

### Recommandations

- Séparer les hooks UI et API par tags/scopes Cucumber et libérer chaque ressource dans un `After` correspondant.
- Corriger et attendre toutes les assertions de locators; ajouter une vérification de types explicite dans un script npm.
- Remplacer les casts `any` et `@ts-ignore` par des types de fixture/context et une validation de schéma de configuration.
- Éviter les secrets et données personnelles en clair; fournir un `.env.example` non sensible et injecter les données de paiement via une configuration locale de test.
- Centraliser les variables requises, valider leur présence au démarrage et éviter les valeurs de remplacement silencieuses.
- Stabiliser les locators et définir une convention commune de tags, de nommage et de dossiers.
- Ajouter un pipeline CI avec installation Node/npm documentée, exécution ciblée, collecte des rapports et conservation explicite des artefacts.
- Déclarer la dépendance Allure CLI (ou documenter/versionner son installation) et décider si `allure-playwright` est utile à la suite Cucumber.
- Ajouter un `.gitignore` adapté aux fichiers `.env`, dépendances et sorties générées, après confirmation de la politique du dépôt.

## 9. Points à clarifier

| Sujet | Question ou information manquante |
|---|---|
| Runtime Node/npm | Quelle version de Node.js/npm est supportée et utilisée en CI? Aucune version n’est spécifiée dans le manifeste. |
| `.env` | Le fichier existe localement; quelles variables y sont réellement définies et doit-il être ignoré/retiré du dépôt? Son contenu n’est pas reproduit ici. |
| `.env.example` | Quels paramètres doivent être fournis aux développeurs et à CI? Aucun exemple n’est présent. |
| Données de paiement | Les valeurs YAML sont-elles des valeurs de sandbox uniquement, et sont-elles acceptées par l’application testée? |
| Comptes UI | Quel compte de test est autorisé pour les scénarios de connexion, panier et checkout? Les valeurs invalides inscrites dans la feature sont-elles fictives et pérennes? |
| Environnements | Existe-t-il des environnements distincts (développement, recette, production) ou l’URL courante vise-t-elle uniquement le site de démonstration? |
| Filtrage Cucumber | Le filtre `@apiCompte` par défaut est-il intentionnel? Comment l’équipe veut-elle exécuter l’ensemble des scénarios ou seulement l’UI en CI? |
| Navigateurs et exécution | Chromium headful est-il voulu en CI? Des navigateurs supplémentaires, retries ou exécutions parallèles sont-ils attendus? |
| Reporting Allure | Quelle version d’Allure Commandline doit être installée? `allure-playwright` doit-il être utilisé ou retiré? |
| CI et artefacts | Quel fournisseur CI est prévu, quels artefacts doivent être conservés et pendant combien de temps? |
| Données personnelles | Les données fixes de profil et les identifiants contenus dans les scénarios sont-ils des données fictives ou autorisées? |
| Politique Git | Le workspace ne contient pas de `.gitignore` visible à la racine; quelles sorties et configurations locales doivent être versionnées? |
