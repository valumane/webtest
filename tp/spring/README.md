# TP Spring Boot à compléter

Les quatre projets contiennent les routes et les points d’entrée de départ. Les méthodes REST à compléter renvoient `501` quand la requête atteint le contrôleur. Suis les commentaires `TODO` dans les fichiers Java et dans l’interface.

Les [projets de référence](../../tpdownload/README.md) sont classés par ordre de révision, avec le nom de l’archive et le lien vers chaque exercice associé.

| Projet | À compléter |
| --- | --- |
| [tp1-initiation](tp1-initiation/) | `GET /message` et son affichage depuis React |
| [tp1-tirage-react](tp1-tirage-react/) | `GET` et `POST /api/tirages`, les sujets libres, la connexion et les écrans React |
| [tp1-tirage-react-variante](tp1-tirage-react-variante/) | Les mêmes routes, avec un exercice sur l’authentification par jeton |
| [tp-tirage-springboot](tp-tirage-springboot/README.md) | `GET` et `POST /api/tirage`, le service d’attribution et la page Thymeleaf |

## Démarrage

Lance `mvn spring-boot:run` depuis le dossier du TP. Pour les trois projets React, lance aussi `npm ci` puis `npm run dev` dans leur dossier `front/` et ouvre `http://localhost:5173/`. `npm ci` réinstalle les dépendances natives de Vite pour ta machine.

Les deux projets `tp1-tirage-react*` démarrent avec une base H2 vide en mémoire. Pour travailler sur les routes protégées avant d’implémenter la connexion, utilise l’utilisateur HTTP Basic `user` et le mot de passe généré affiché par Spring Boot au démarrage. La protection CSRF est active pour les requêtes d’écriture.
