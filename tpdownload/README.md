# Références des TP Spring Boot

Les dossiers suivent l’ordre de révision, de la première route REST aux variantes avec connexion. Les exercices à compléter se trouvent dans [tp/spring](../tp/spring/README.md).

Chaque dossier contient un énoncé reconstitué à partir des sources de son archive.

| Projet de référence | Archive d’origine | Contenu et exercice associé |
| --- | --- | --- |
| [01-initiation-route-get](01-initiation-route-get/README.md) | `TP1 copie(1).zip` | `GET /api/message`. Même principe que `GET /message` dans [tp1-initiation](../tp/spring/tp1-initiation/). |
| [02-tirage-en-memoire](02-tirage-en-memoire/README.md) | `TP1 copie.zip` | `GET` et `POST /api/tirages` avec une `Map` en mémoire. |
| [03-tirage-jpa-h2](03-tirage-jpa-h2/README.md) | `TP1(1).zip` | Mêmes routes avec des repositories JPA et H2. Version d’origine de [tp1-tirage-react](../tp/spring/tp1-tirage-react/). |
| [04-tirage-jpa-h2-variante](04-tirage-jpa-h2-variante/README.md) | `TP1.zip` | Même contrôleur de tirage que la version d’origine de [tp1-tirage-react-variante](../tp/spring/tp1-tirage-react-variante/), avec des différences dans le code de connexion. |
| [05-tirage-jpa-h2-correction-login](05-tirage-jpa-h2-correction-login/README.md) | `TPLogin correction.zip` | Variante JPA/H2 avec `POST /api/login`, issue de l’archive de correction. |

Pour comparer les deux formes de stockage, ouvre `src/main/java/fr/kb/tp/tp1/controller/LDController.java` dans les projets 02 et 03. Les deux exposent `/api/tirages`.

Le [TP autonome de tirage avec Thymeleaf](../tp/spring/tp-tirage-springboot/README.md) utilise `/api/tirage` au singulier pour le groupe connecté.

## Sujet blanc Spring Boot

Le [projet étudiant Réservations de salles](06-sujet-blanc-reservations-spring/README.md) contient l’énoncé et un contrôleur REST à compléter. Il est aussi disponible en [archive ZIP](etudiant-reservations-spring.zip).
