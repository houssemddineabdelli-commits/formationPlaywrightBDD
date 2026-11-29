@smoke
Feature: Gestion du panier
En tant qu'utilisateur je veux pouvoir ajouter des produits à mon panier.

  Background:
    Given je suis sur la page de connexion
    When je saisis l'email
    And je saisis le mot de passe
    And je clique sur le bouton de connexion
    Then je devrais etre connecté avec succès et voir mon nom "Logged in as"
    When je clique sur le bouton products

  @ajouterPanier
  Scenario: ajouter un produit au panier depuis la liste des produits
    When je survole le premier produit
    And je clique sur le bouton Add To Cart du premier produit
    Then un pop up de confirmation d'ajout devrait s'afficher
    When je clique sur le lien View Cart
    Then je vérifie la page panier
    And mon panier devrait contenir 1 produit
    And je devrais voir le produit dans le panier
    And le panier devrait afficher un prix valide
    When je clique sur le bouton logout
    Then je dois arriver sur la page d'accueil

  @ajouterPanierAutrement
  Scenario: ajouter un produit au panier depuis le produit lui meme
    When je survole le premier produit
    And je clique sur le 1er produit
    Then je devrais voir le nom du produit
    Then je devrais voir le prix du produit
    Then je devrais voir la description du produit
    And je clique sur le bouton Add to Cart
    Then un pop up de confirmation d'ajout devrait s'afficher
    When je clique sur le lien View Cart
    Then je vérifie la page panier
    And mon panier devrait contenir 1 produit
    And je devrais voir le produit dans le panier
    And le panier devrait afficher un prix conforme a partir de la page details
    When je clique sur le bouton logout
    Then je dois arriver sur la page d'accueil

  @changerQuantitéApartirDeLaPageDetails
  Scenario: changer la quantité du produit a partir de la page details avant ajout au panier
    When je survole le premier produit
    And je clique sur le 1er produit
    Then je devrais voir le nom du produit
    Then je devrais voir le prix du produit
    Then je devrais voir la description du produit
    When je change la quantité du produit à 3
    And je clique sur le bouton Add to Cart
    Then un pop up de confirmation d'ajout devrait s'afficher
    When je clique sur le lien View Cart
    Then je vérifie la page panier
    Then le produit devrait s'afficher dans le panier avec la quantité selectionnée
    Then le prix total devrait correspondre au prix unitaire mutliplié par 3
    When je clique sur le bouton logout
    Then je dois arriver sur la page d'accueil
