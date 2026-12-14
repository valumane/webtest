# TP 02 · Tirage au sort en mémoire

Énoncé reconstitué à partir du projet fourni dans `TP1 copie.zip`.

## Objectif

Écrire une API Spring Boot qui affiche l’état du tirage et attribue un sujet disponible au prochain groupe. Le serveur stocke les attributions en mémoire.

## Travail demandé

1. Représenter les groupes et les sujets. Dans [Context.java](src/main/java/fr/kb/tp/tp1/model/Context.java), chaque clé de la `Map` correspond à un identifiant de sujet. Sa valeur est l’identifiant du groupe, ou `null` si le sujet est libre.
2. Dans [LDController.java](src/main/java/fr/kb/tp/tp1/controller/LDController.java), exposer `GET /api/tirages`. Renvoyer une liste JSON qui associe les sujets à leur groupe et permet de repérer les sujets libres.
3. Exposer `POST /api/tirages`. Choisir un sujet parmi ceux qui sont libres, l’attribuer au prochain groupe et mettre à jour l’état. Le client peut ensuite relire la liste avec le `GET`.
4. Gérer le cas où tous les sujets sont attribués. La version fournie renvoie `423` dans ce cas.

## Vérification

Lire la liste avant et après un `POST`. Vérifier qu’un sujet libre a été attribué et qu’une attribution existante ne change pas. Relancer le serveur et vérifier que le tirage retrouve son état initial.

Pour l’écrit, savoir expliquer la différence entre les deux routes qui partagent `/api/tirages` et le rôle de la méthode HTTP dans le choix de l’action.
