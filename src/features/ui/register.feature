@register
Feature: inscription utilisateur
en tant que nouvel utilisateur je souhaite créer un compte sur l'application

  # Chaque scénario démarre sur la page de connexion, qui contient la section d'inscription.
  Background:
    Given je suis sur la page d'inscription

  # Vérifie l'accès au formulaire puis le remplissage des informations du compte, sans créer le compte.
  @inscriptionValide
  Scenario: accès au formulaire de création de compte
    When je saisis le nom "Nouvel utilisateur"
    And je saisis l'email "inscription.automation@example.com"
    And je clique sur le bouton d'inscription
    Then je devrais accéder au formulaire de création de compte
    When je complète le formulaire avec les informations suivantes
      | title       | Mr.             |
      | password    | TestPassword123!|
      | day         | 10              |
      | month       | May             |
      | year        | 2000            |
      | newsletter  | true            |
      | offers      | false           |
      | firstName   | Test            |
      | lastName    | Automation      |
      | company     | Test Company    |
      | address     | 1 Test Street   |
      | address2    |                 |
      | country     | India           |
      | state       | Test State      |
      | city        | Test City       |
      | zipcode     | 12345           |
      | mobileNumber| 0600000000      |
    Then les informations du formulaire de compte sont renseignées

  # Vérifie que le navigateur bloque une adresse mal formée avant l'envoi du formulaire.
  @inscriptionInvalide
  Scenario: inscription refusée avec un email invalide
    When je saisis le nom "Nouvel utilisateur"
    And je saisis l'email "adresse-invalide"
    And je clique sur le bouton d'inscription
    Then je devrais voir le message de validation de l'email

  # Vérifie que le site refuse une adresse déjà enregistrée et affiche son message d'erreur.
  @inscriptionEmailExistant
  Scenario: inscription refusée avec une adresse email déjà utilisée
    When je saisis le nom "Utilisateur existant"
    And je saisis l'email "test@example.com"
    And je clique sur le bouton d'inscription
    Then je devrais voir l'erreur d'adresse email déjà utilisée
