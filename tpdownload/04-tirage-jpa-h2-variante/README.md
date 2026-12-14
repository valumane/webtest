# TP 04 · Tirage JPA et authentification par jeton

Énoncé reconstitué à partir du projet fourni dans `TP1.zip`.

## Objectif

Reprendre les routes JPA du tirage et comprendre comment une connexion permet ensuite d’appeler une route protégée.

## Travail demandé

1. Conserver `GET /api/tirages` pour lister les attributions et `POST /api/tirages` pour enregistrer un nouveau tirage. Repérer l’accès à H2 dans [LDController.java](src/main/java/fr/kb/tp/tp1/controller/LDController.java).
2. Suivre une connexion depuis [Login.jsx](front/Login.jsx). Relever la méthode HTTP, l’URL, les champs envoyés et la réponse attendue par le formulaire.
3. Comparer cet appel à [Logincontroller.java](src/main/java/fr/kb/tp/tp1/controller/Logincontroller.java) et à [SecurityConfig.java](src/main/java/fr/kb/tp/tp1/config/SecurityConfig.java). Le formulaire vise `/api/login` et la configuration de connexion Spring Security vise `/login`. Expliquer quelle partie recevrait chaque requête.
4. Identifier le rôle du [filtre](src/main/java/fr/kb/tp/tp1/config/TokenAuthenticationFilter.java) dans l’authentification des appels suivants. Décrire ce que le serveur doit vérifier avant d’accepter une requête avec un jeton.

## Vérification

Sur papier, distinguer la requête de connexion et un appel ultérieur à `GET /api/tirages`. Décrire les cas d’un jeton valide, manquant ou expiré.

L’archive référence notamment une classe `JwtConfig` absente des sources. Le [projet à compléter](../../tp/spring/tp1-tirage-react-variante/) fournit une base pour travailler sur les routes et le filtre.
