# TP Tirage au sort avec Spring Boot, H2 et Thymeleaf

## Objectif

Compléter le service de tirage, l’API JSON et la page Thymeleaf qui affiche le résultat. Les entités JPA, les repositories, la connexion et la configuration H2 sont fournis.

- Douze groupes se partagent douze sujets numérotés de 1 à 12.
- Un groupe conserve le même sujet lors d’un nouvel appel. Un sujet ne peut être attribué qu’une fois.
- Le serveur identifie le groupe par la session authentifiée. La base H2 conserve le résultat après redémarrage.

## Contrat de l’API

| Route | Réponse attendue |
| --- | --- |
| `GET /api/message` | Un message de test |
| `GET /api/tirage` | L’état du groupe connecté. Le champ `sujet` vaut `null` avant le premier tirage. |
| `POST /api/tirage` | Le résultat du groupe connecté et le nombre de sujets restants |

Les routes API demandent une session authentifiée. Le `POST` demande aussi un jeton CSRF. Les routes API à compléter renvoient temporairement `501`.

## Démarrage

Utilise Java 21 ou plus. Lance `mvn spring-boot:run` depuis ce dossier. Ouvre `http://localhost:8080/` et connecte-toi avec `groupe1` et le mot de passe de démonstration `demo123`. Les comptes vont de `groupe1` à `groupe12`.

1. Complète `modele/Content.java` pour lire et attribuer les sujets.
2. Complète `controller/LDController.java` pour exposer les réponses JSON.
3. Complète `controller/PageController.java` et `templates/tirage.html` pour le formulaire et le résultat.
4. Retire `@Disabled` dans `ContentIntegrationTest` après avoir complété le service, puis lance `mvn test`.
