@smoke
Feature: process de commande
En tant qu'utiliateur conncté je souhaite finaliser ma commande

  Background:
#Authentification
    Given je suis sur la page de connexion
    When je saisis l'email
    And je saisis le mot de passe
    And je clique sur le bouton de connexion
    Then je devrais etre connecté avec succès et voir mon nom "Logged in as"
    When je clique sur le bouton products
#Ajout produit au panier
    When je survole le premier produit
    And je clique sur le bouton Add To Cart du premier produit
    Then un pop up de confirmation d'ajout devrait s'afficher
    When je clique sur le lien View Cart
    Then je vérifie la page panier
    And mon panier devrait contenir 1 produit
    And je devrais voir le produit dans le panier
    And le panier devrait afficher un prix valide

  @paiment
  Scenario: parcours checkout
#Proceed to checkout
    When je clique sur bouton Proceed to checkout
    Then je devrais voir le récap de ma commande
    Then je devrais voir le total de la commande finale
    #Place order
    When je saisis le commentaire "commande de test"
    And je clique sur le bouton place order
    #Paiement
    Then je devrais etre dasn la page paiement
    Then je saisis les informations de la carte bancaire
    And je confirme le paiement
#Confirmation de paiement
    Then je devrais voir la confirmation de commande
    And le message de confirmation devrait contenir "Congratulations"
    When je clique sur le bouton logout
    Then je dois arriver sur la page d'accueil
