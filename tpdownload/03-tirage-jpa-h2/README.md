# TP 03 · Tirage au sort avec JPA et H2

Énoncé reconstitué à partir du projet fourni dans `TP1(1).zip`.

## Objectif

Reprendre le tirage en mémoire et enregistrer les associations dans H2. Conserver `GET /api/tirages` et `POST /api/tirages`.

## Travail demandé

1. Représenter les groupes, les sujets et leurs associations avec les entités JPA du dossier [model](src/main/java/fr/kb/tp/tp1/model/). Repérer la clé de l’association dans `GroupeSujetId`.
2. Compléter les [repositories](src/main/java/fr/kb/tp/tp1/repository/) pour consulter les tirages, trouver les sujets encore libres et sauvegarder une attribution.
3. Dans [LDController.java](src/main/java/fr/kb/tp/tp1/controller/LDController.java), faire lire les attributions à `GET /api/tirages`. Faire choisir et enregistrer un sujet libre à `POST /api/tirages`.
4. Côté React, relire la liste après un tirage. Expliquer le trajet d’une requête, du contrôleur au repository puis à la base H2.

## Vérification

Comparer la liste avant et après un tirage. Avec une base H2 sur disque, redémarrer Spring et vérifier que la nouvelle attribution est toujours présente. Prévoir aussi le cas où aucun sujet libre ne reste.

Le [projet à compléter](../../tp/spring/tp1-tirage-react/) reprend ces routes avec des `TODO`. L’archive de référence inclut aussi du code de connexion et des imports qui peuvent demander une adaptation avant compilation.
