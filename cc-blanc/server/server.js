import express from "express";
import session from "express-session";
import { randomUUID } from "node:crypto";

const app = express();
const PORT = 3000;
const GENRES = ["roman", "science-fiction", "policier", "essai"];

// Lit les corps JSON et configure une session par navigateur.
app.use(express.json());
app.use(session({
    secret: "biblio",
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 60 * 60 * 1000 },
}));

// Initialise la bibliothèque lors de la première requête API de la session.
app.use("/api/livres", (req, res, next) => {
    req.session.livres ??= [];
    next();
});

// Filtre par genre et limite les champs envoyés à la liste.
app.get("/api/livres", (req, res) => {
    const { genre } = req.query;
    if (genre !== undefined && !GENRES.includes(genre)) {
        return res.status(400).json({ erreurs: ["Genre inconnu."] });
    }

    const livres = req.session.livres
        .filter(livre => genre === undefined || livre.genre === genre)
        .map(({ id, titre, auteur, lu }) => ({ id, titre, auteur, lu }));

    res.json(livres);
});

// Renvoie toutes les informations du livre demandé.
app.get("/api/livres/:id", (req, res) => {
    const livre = req.session.livres.find(livre => livre.id === req.params.id);
    if (!livre) {
        return res.status(404).json({ erreurs: ["Livre introuvable."] });
    }
    res.json(livre);
});

// Valide les champs du formulaire avant de créer le livre.
app.post("/api/livres", (req, res) => {
    const { titre, auteur, genre, annee } = req.body ?? {};
    const titreNettoye = typeof titre === "string" ? titre.trim() : "";
    const auteurNettoye = typeof auteur === "string" ? auteur.trim() : "";
    const anneeCourante = new Date().getFullYear();
    const erreurs = [];

    if (!titreNettoye || titreNettoye.length > 150) {
        erreurs.push("Le titre doit contenir de 1 à 150 caractères.");
    }
    if (!auteurNettoye || auteurNettoye.length > 100) {
        erreurs.push("L’auteur doit contenir de 1 à 100 caractères.");
    }
    if (!GENRES.includes(genre)) {
        erreurs.push("Genre inconnu.");
    }
    if (!Number.isInteger(annee) || annee < 1000 || annee > anneeCourante) {
        erreurs.push(`L’année doit être un entier entre 1000 et ${anneeCourante}.`);
    }
    if (erreurs.length > 0) {
        return res.status(400).json({ erreurs });
    }

    // Le serveur génère l'identifiant, l'état initial et la date d'ajout.
    const livre = {
        id: randomUUID(),
        titre: titreNettoye,
        auteur: auteurNettoye,
        genre,
        annee,
        lu: false,
        dateAjout: new Date().toISOString(),
    };
    req.session.livres.push(livre);
    res.status(201).json(livre);
});

// Applique l'état de lecture explicitement envoyé par le client.
app.patch("/api/livres/:id/lu", (req, res) => {
    const { lu } = req.body ?? {};
    if (typeof lu !== "boolean") {
        return res.status(400).json({ erreurs: ["Le champ lu doit être un booléen."] });
    }

    const livre = req.session.livres.find(livre => livre.id === req.params.id);
    if (!livre) {
        return res.status(404).json({ erreurs: ["Livre introuvable."] });
    }
    livre.lu = lu;
    res.json(livre);
});

// Supprime le livre de la session et renvoie une réponse sans contenu.
app.delete("/api/livres/:id", (req, res) => {
    const index = req.session.livres.findIndex(livre => livre.id === req.params.id);
    if (index === -1) {
        return res.status(404).json({ erreurs: ["Livre introuvable."] });
    }

    req.session.livres.splice(index, 1);
    res.status(204).end();
});

app.listen(PORT, () => {
    console.log(`Serveur lancé sur le port ${PORT}.`);
});
