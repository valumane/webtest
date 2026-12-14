Lucas Vadé CL

# TP noté : Gestionnaire de tâches (Node.js + Express + React/Vite)

**Durée : 2 heures** — Documents de cours autorisés, pas d'IA générative.

## Objectif

Réaliser une application web permettant de gérer une liste de tâches personnelle.
Les tâches sont stockées **dans la session Express** (pas de base de données).

Vous utiliserez :

- **Node.js + Express** (+ `express-session`) pour construire l'API ;
- **React + Vite** pour l'interface utilisateur.

Le code fourni est incomplet : repérez les `TODO` et complétez-les.

## Description de l'application

### Côté serveur

Initialiser une session contenant un tableau `taches` (vide à la première visite), puis proposer **trois routes** :

| Méthode | Route | Rôle | Succès | Erreurs |
|---|---|---|---|---|
| GET | `/api/taches` | Liste des tâches **avec tous leurs champs**. Paramètre optionnel `?statut=` pour filtrer. | 200 | 400 si `statut` inconnu |
| POST | `/api/taches` | Ajoute une tâche | 201 + tâche créée | 400 + liste des erreurs |
| DELETE | `/api/taches/:id` | Supprime une tâche | 204 | 404 si introuvable |

Une tâche contient :

| Champ | Type | Remarque |
|---|---|---|
| `id` | string | généré **par le serveur** |
| `titre` | string | obligatoire, 1 à 100 caractères (espaces de début/fin ignorés) |
| `description` | string | facultative, 500 caractères maximum |
| `priorite` | string | `"basse"`, `"moyenne"` ou `"haute"` |
| `statut` | string | `"a_faire"`, `"en_cours"` ou `"terminee"` ; facultatif à la création (valeur `"a_faire"` si absent) |
| `dateCreation` | string | date d'enregistrement au format ISO, générée par le serveur |

Les erreurs sont renvoyées sous la forme `{ "erreurs": ["message 1", "message 2"] }`.

Le serveur écoute sur le port **3000** (le client Vite redirige `/api` vers ce port).

### Côté client

- Un **formulaire** de création (titre, description, priorité, statut). Les erreurs renvoyées par l'API sont affichées.
- Une **liste** des tâches n'affichant que l'essentiel : le **titre**, la **priorité** et le **statut** (pas la description ni la date).
- Un **filtre** par statut (toutes / à faire / en cours / terminées) : il doit passer par le paramètre `?statut=` de l'API.
- Un bouton de **suppression** pour chaque tâche.
- Au clic sur une tâche, un encadré apparaît **sous la liste** avec toutes ses informations, y compris celles que la liste n'affiche pas : titre, description, priorité, statut et date de création.
- Après chaque action (création, suppression), l'affichage se **recharge dynamiquement**, sans rafraîchir la page. Si la tâche affichée dans l'encadré est supprimée, l'encadré disparaît.

## Structure du projet fourni

```
etudiant/
  README.md            → énoncé du TP
  server/
    package.json       → configuration serveur (complète)
    server.js          → serveur Express (incomplet)
  client/
    package.json       → configuration client (complète)
    index.html
    vite.config.js
    src/
      main.jsx         → point d'entrée React (complet)
      App.jsx          → interface React (incomplète)
```

## Lancer le projet

Serveur (terminal 1) :

```bash
cd server
npm install
node server.js
```

Client (terminal 2) :

```bash
cd client
npm install
npm run dev
```

Ouvrir http://localhost:5173

## Attendus

**Vous devez fournir un code commenté expliquant chacune des instructions.**
Un code non commenté sera pénalisé.

### Fonctionnel (16 points)

1. Configuration de la session Express (2 pts)
2. Route `GET /api/taches` avec filtre `?statut=` (2 pts)
3. Route `POST /api/taches` avec les bons codes HTTP (2 pts)
4. Route `DELETE /api/taches/:id` avec les bons codes HTTP (1 pt)
5. Formulaire fonctionnel permettant d'envoyer une tâche (2 pts)
6. Client React affichant la liste (essentiel uniquement) et le filtre par statut (3 pts)
7. Consultation d'une tâche (encadré de détail) (2 pts)
8. Suppression d'une tâche depuis la liste (2 pts)

### Qualité du code (4 points)

1. Validation des données reçues par l'API (2 pts)
2. Code clair, propre, indenté, structuré (2 pts)

## Rendu

Une archive (sans `node_modules`) contenant les dossiers `server` et `client`.
