@smoke
Feature: authentification utilisateur
en tant qu'utilisateur enregistré je souhaite me connecter sur l'application

  Background:
    Given je suis sur la page de connexion

  @connexionValide
  Scenario: connexion avec des identifiants valides
    When je saisis l'email
    And je saisis le mot de passe
    And je clique sur le bouton de connexion
    Then je devrais etre connecté avec succès et voir mon nom "Logged in as"
    When je clique sur le bouton logout
    Then je dois arriver sur la page d'accueil

  @connexionInvalide
  Scenario Outline: connexion échoué avec des identifiants invalides
    When je saisis l'email invalide "<mail>"
    And je saisis le mot de passe invalide "<password>"
    And je clique sur le bouton de connexion
    Then je devrais voir le message d'erreur "<erreurAttendu>"

    Examples:
      | mail                         | password        | erreurAttendu                        |
      | oumayma.chenaoui@gmail.com   | mauvaisPassword | Your email or password is incorrect! |
      | mauvaiseAdresseMail@test.com | P@ssw0rd        | Your email or password is incorrect! |
      |                              |                 | Veuillez renseigner ce champ.        |
