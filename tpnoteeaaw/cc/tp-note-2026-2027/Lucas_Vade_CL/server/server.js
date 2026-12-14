import express from "express";
import session from "express-session";
// randomUUID (module natif de Node) peut servir à générer les identifiants
import { randomUUID } from "node:crypto";

const app = express();
const PORT = 3000;

// Valeurs autorisées (utiles pour la validation)
const PRIORITES = ["basse", "moyenne", "haute"];
const STATUTS = ["a_faire", "en_cours", "terminee"];

// Lecture du corps des requêtes au format JSON
app.use(express.json());

// TODO 1 : configurer la session (express-session)
app.use(session({
    // signe le cookie qui contient l’identifiant de session
    secret: "gestTache",
    // évite de réenregistrer une session qui n’a pas changé
    resave: false,
    // attend qu’une nouvelle session contienne des données avant de la sauvegarder
    saveUninitialized: false,
    // fixe la durée du cookie à une heure exprimée en millisecondes
    cookie: { maxAge: 60 * 60 * 1000 },
}));

// TODO 2 : initialiser req.session.taches avec un tableau vide si elle n'existe pas encore
// prépare la liste avant chaque requête sur les tâches
app.use("/api/taches", (req, res, next) => {
    // crée une liste vide au premier accès et conserve ensuite les tâches existantes
    req.session.taches ??= [];
    // passe la requête à la route qui doit y répondre
    next();
});

// GET /api/taches?statut=...
// Renvoie les tâches complètes (tous les champs)
app.get("/api/taches", (req, res) => {
    // lit le filtre facultatif dans l’URL
    const { statut } = req.query;

    // renvoie toutes les tâches quand le filtre est absent
    if (statut === undefined) {
        return res.json(req.session.taches);
    }

    // renvoie une erreur 400 si le statut demandé est inconnu
    if (!STATUTS.includes(statut)) {
        return res.status(400).json({ erreurs: ["Statut inconnu."] });
    }

    // garde les tâches qui correspondent au statut demandé
    const taches = req.session.taches.filter(tache => tache.statut === statut);
    // envoie chaque tâche retenue avec tous ses champs
    return res.json(taches);
});

// POST /api/taches
// traite une demande de création de tâche
app.post("/api/taches", (req, res) => {
    // lit les champs envoyés et donne des valeurs par défaut à la description et au statut
    const { titre, description = "", priorite, statut = "a_faire" } = req.body ?? {};
    // enlève les espaces autour du titre et traite un titre non textuel comme un titre vide
    const titreNettoye = typeof titre === "string" ? titre.trim() : "";
    // regroupe les erreurs pour les renvoyer en une seule réponse
    const erreurs = [];

    // ajoute une erreur si le titre nettoyé est vide ou dépasse 100 caractères
    if (titreNettoye.length === 0 || titreNettoye.length > 100) {
        erreurs.push("Le titre doit contenir entre 1 et 100 caractères.");
    }

    // accepte une description vide et refuse les autres types ou les textes de plus de 500 caractères
    if (typeof description !== "string" || description.length > 500) {
        erreurs.push("La description doit être un texte de 500 caractères maximum.");
    }

    // vérifie que la priorité fait partie des valeurs autorisées
    if (!PRIORITES.includes(priorite)) {
        erreurs.push("La priorité doit être basse, moyenne ou haute.");
    }

    // vérifie que le statut de la nouvelle tâche est connu
    if (!STATUTS.includes(statut)) {
        erreurs.push("Le statut doit être a_faire, en_cours ou terminee.");
    }

    // renvoie toutes les erreurs avec le code 400 avant d’enregistrer la tâche
    if (erreurs.length > 0) {
        return res.status(400).json({ erreurs });
    }

    // construit la tâche à partir du titre nettoyé et des autres champs validés
    const tache = {
        // génère un identifiant pour retrouver la tâche lors de sa suppression
        id: randomUUID(),
        titre: titreNettoye,
        description,
        priorite,
        statut,
        // enregistre la date et l’heure de création au format ISO
        dateCreation: new Date().toISOString(),
    }

    // ajoute la nouvelle tâche à la liste de la session
    req.session.taches.push(tache);

    // confirme la création et renvoie la tâche complète au client
    res.status(201).json(tache);
});

// DELETE /api/taches/:id
// traite la suppression d’une tâche de la session
app.delete("/api/taches/:id", (req, res) => {
    // récupère l’identifiant indiqué dans l’URL
    const id = req.params.id;
    // cherche la position de la tâche qui possède cet identifiant
    const index = req.session.taches.findIndex(tache => tache.id === id);

    // renvoie le code 404 si aucune tâche ne correspond
    if (index === -1) {
        return res.status(404).json({ erreurs: ["Tâche introuvable."] });
    }

    // retire une seule tâche à la position trouvée
    req.session.taches.splice(index, 1);

    // confirme la suppression avec une réponse vide
    return res.status(204).end();
});

// TODO 3 : démarrer le serveur sur PORT
app.listen(PORT, () => {
    // affiche le port dans le terminal dès que le serveur écoute
    console.log(`Serveur lancé sur le port ${PORT}.`);
});
