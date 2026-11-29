@apiCompte
Feature: gestion d'un compte utilisateur via API
En tant que testeur je veux valider les operations CRUD sur un compte utilisateur via API

  Background:
    Given l'API automation exercice est disponible
    And un email unique est genere par ce testeur

  @create
  Scenario: creer un nouveau compte utilisateur
    When je cree un compte avec les donnees generees
    Then le code de reponse devrait etre 201
    And le message de reponse devrait contenir "User created!"

  @read
  Scenario: recuperer les details d'un compt existant
    Given je cree un compte avec les donnees generees
    Then le code de reponse devrait etre 201
    And le message de reponse devrait contenir "User created!"
    When je recupere les details du compte par email
    Then le code de reponse devrait etre 200
    And les details devraient contenir le nom de l'utilisateur

  @update
  Scenario: mettre a jour les infos d'un compte
    When je cree un compte avec les donnees generees
    Then le code de reponse devrait etre 201
    And le message de reponse devrait contenir "User created!"
    When je mets a jour les donns du compte avec "update name"
    Then le code de reponse devrait etre 200
    And le message de reponse devrait contenir "User updated!"

  @delete
  Scenario: supprimr un compte existant
    When je cree un compte avec les donnees generees
    Then le code de reponse devrait etre 201
    And le message de reponse devrait contenir "User created!"
    When je supprime le compte
    Then le code de reponse devrait etre 200
    And le message de reponse devrait contenir "Account deleted!"
