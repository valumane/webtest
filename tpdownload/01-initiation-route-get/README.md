# TP 01 · Première route GET avec Spring Boot

Énoncé reconstitué à partir du projet fourni dans `TP1 copie(1).zip`.

## Objectif

Exposer un message texte depuis Spring Boot et l’afficher dans une page React.

## Travail demandé

1. Dans [LDController.java](src/main/java/fr/kb/tp/tp1/controller/LDController.java), déclarer un contrôleur REST qui répond à `GET /api/message`.
2. Renvoyer le texte de ton choix avec un statut `200 OK`. Modifier le message et vérifier la réponse après redémarrage de Spring.
3. Dans [App.jsx](front/App.jsx), faire en sorte que le bouton **Charger** lise la réponse avec `fetch`, puis affiche le texte reçu dans la page.

## Vérification

Depuis le dossier du TP, lancer `mvn spring-boot:run`, puis ouvrir `http://localhost:8080/api/message`. Pour vérifier l’interface, lancer `npm ci` puis `npm run dev` dans `front/` et ouvrir `http://localhost:5173/`. Le proxy Vite transmet les appels commençant par `/api` à Spring.

Pour l’écrit, savoir expliquer le rôle de `@RestController`, de `@GetMapping` et de la valeur renvoyée par la méthode.
