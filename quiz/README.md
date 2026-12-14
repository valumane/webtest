# Cinq quiz blancs de web

[Jouer à tous les quiz sur GitHub Pages](https://valumane.github.io/webtest/).

Chaque PDF contient 25 QCM, avec une seule bonne réponse par question. Vise 15 minutes par quiz. Les questions sont aux pages 1 à 3, le corrigé expliqué aux pages 4 et 5.

| Quiz | Thème |
| --- | --- |
| [1](Quiz-01-html-css-javascript.pdf) | HTML, CSS, JavaScript et DOM |
| [2](Quiz-02-http-node-sqlite.pdf) | HTTP, Express, Node.js et SQLite |
| [3](Quiz-03-react-vite.pdf) | React, Vite et intégration à l’API |
| [4](Quiz-04-authentification-spring.pdf) | Authentification, sessions, JWT et Spring Boot |
| [5](Quiz-05-architecture-deploiement.pdf) | Architecture, performance et déploiement |

## Série supplémentaire

[100 quiz mixtes de 25 questions](serie-100/README.md) · [Télécharger les 100 PDF en ZIP](100-quiz-web.zip).

[300 questions supplémentaires · Quiz 101 à 112](serie-300-questions/README.md) · [Télécharger les PDF en ZIP](300-questions-web.zip).

## Mettre à jour le site

Après une modification de [la banque de questions](../Questions-Reponses-Web.txt), lance `python3 quiz/build-site-data.py` depuis la racine du dépôt. GitHub Actions publie le dossier `docs` quand il est modifié sur la branche `main`.
