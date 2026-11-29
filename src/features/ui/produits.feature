@smoke
Feature: gestion des produits
En tant qu'utilisateur je veux pouvoir consulter la liste des produits afin de trouver un article qui m'interesse

  Background:
    Given je suis sur la page de connexion
    When je saisis l'email
    And je saisis le mot de passe
    And je clique sur le bouton de connexion
    Then je devrais etre connecté avec succès et voir mon nom "Logged in as"
    When je clique sur le bouton products

  @afficherListe
  Scenario: afficher la liste des produits
    Then je devrais voir la lite des produits
    And le nombre de produits affichés devraient etre superieur à 0
    When je clique sur le bouton logout
    Then je dois arriver sur la page d'accueil

  @rechercheProduit
  Scenario Outline: recherche d'un produit par nom
    When je recherche le produit "<nomProduit>"
    Then je devrais voir un résultat de recherche
    And chaque résultat devrait contenir le mot "<nomProduit>"
    When je clique sur le bouton logout
    Then je dois arriver sur la page d'accueil

    Examples:
      | nomProduit |
      | blue       |

  @afficherProduit
  Scenario: affichage du détail d'un produit
    When je clique sur le 1er produit
    Then je devrais voir le nom du produit
    And je devrais voir le prix du produit
    And je devrais voir la description du produit
    When je clique sur le bouton logout
    Then je dois arriver sur la page d'accueil
