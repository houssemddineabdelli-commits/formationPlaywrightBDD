@smoke
Feature: process de logout
En tant qu'utiliateur conncté je souhaite pouvoir de deconnecter de l'application
  Background:
#Authentification
    Given je suis sur la page de connexion
    When je saisis l'email
    And je saisis le mot de passe
    And je clique sur le bouton de connexion
    Then je devrais etre connecté avec succès et voir mon nom "Logged in as"

@logoutReussi:
Scenario: se delogguer avec succes
When je clique sur le bouton logout
Then je dois arriver sur la page d'accueil

