# TP 05 · Connexion depuis React et recherche en base

Énoncé reconstitué à partir du projet fourni dans `TPLogin correction.zip`.

## Objectif

Relier un formulaire React à une route Spring qui vérifie des identifiants en base. Les routes de tirage servent à étudier la suite du parcours utilisateur.

## Travail demandé

1. Dans [Login.jsx](front/Login.jsx), repérer comment le formulaire envoie `login` et `password` à `POST /api/login`. Le corps est encodé comme des champs de formulaire.
2. Dans [Logincontroller.java](src/main/java/fr/kb/tp/tp1/controller/Logincontroller.java), expliquer comment `@RequestParam` lit ces champs et comment [UserRepository](src/main/java/fr/kb/tp/tp1/repository/UserRepository.java) retrouve l’utilisateur.
3. Pour refaire l’exercice, prévoir `200 OK` avec les champs publics du profil si les identifiants sont valides et `401 Unauthorized` si la connexion échoue. Exclure les champs de mot de passe de la réponse JSON.
4. Côté React, ouvrir l’écran des tirages après une connexion réussie et afficher un message si elle échoue.

## Vérification

Vérifier trois cas avec des données de démonstration locales. Un compte valide accède à l’écran prévu, un mot de passe incorrect est refusé et un compte inconnu reçoit la même réponse d’échec. La réponse de succès contient uniquement les champs du profil utilisés par le client.

L’archive illustre la lecture du formulaire et la recherche en base. Les statuts d’erreur et le choix des champs renvoyés font partie du travail à refaire.
