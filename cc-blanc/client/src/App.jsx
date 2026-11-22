import { useEffect, useState } from "react";

const GENRES = ["roman", "science-fiction", "policier", "essai"];

export default function App() {
    const [livres, setLivres] = useState([]);
    const [filtre, setFiltre] = useState("");
    const [titre, setTitre] = useState("");
    const [auteur, setAuteur] = useState("");
    const [genre, setGenre] = useState(GENRES[0]);
    const [annee, setAnnee] = useState("");
    const [livreSelectionne, setLivreSelectionne] = useState(null);
    const [erreurs, setErreurs] = useState([]);
    const [versionListe, setVersionListe] = useState(0);
    const [actionEnCours, setActionEnCours] = useState(false);

    // Recharge la liste au changement de filtre ou après une modification.
    useEffect(() => {
        const controller = new AbortController();
        const query = filtre ? `?genre=${encodeURIComponent(filtre)}` : "";

        async function chargerLivres() {
            try {
                const res = await fetch(`/api/livres${query}`, { signal: controller.signal });
                if (!res.ok) {
                    throw new Error("Impossible de charger les livres.");
                }
                setLivres(await res.json());
            } catch (error) {
                if (error.name !== "AbortError") {
                    setErreurs(["Impossible de charger les livres."]);
                }
            }
        }

        chargerLivres();
        return () => controller.abort();
    }, [filtre, versionListe]);

    // Affiche les erreurs JSON de l'API et évite les actions simultanées.
    const executer = async (action) => {
        if (actionEnCours) {
            return;
        }
        setErreurs([]);
        setActionEnCours(true);
        try {
            await action();
        } catch {
            setErreurs(["Impossible de terminer l’action."]);
        } finally {
            setActionEnCours(false);
        }
    };

    const afficherErreurs = async (res) => {
        const resultat = await res.json();
        setErreurs(resultat.erreurs ?? ["La requête a échoué."]);
    };

    // Récupère le détail complet au clic sur le titre.
    const selectionner = (id) => executer(async () => {
        const res = await fetch(`/api/livres/${id}`);
        if (!res.ok) {
            return afficherErreurs(res);
        }
        setLivreSelectionne(await res.json());
    });

    const supprimer = (id) => executer(async () => {
        const res = await fetch(`/api/livres/${id}`, { method: "DELETE" });
        if (!res.ok) {
            return afficherErreurs(res);
        }
        setLivreSelectionne(livre => livre?.id === id ? null : livre);
        setVersionListe(version => version + 1);
    });

    const changerEtat = (livre) => executer(async () => {
        const res = await fetch(`/api/livres/${livre.id}/lu`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ lu: !livre.lu }),
        });
        if (!res.ok) {
            return afficherErreurs(res);
        }
        const livreModifie = await res.json();
        setLivreSelectionne(selection => selection?.id === livre.id ? livreModifie : selection);
        setVersionListe(version => version + 1);
    });

    // Envoie les quatre champs attendus et vide le formulaire après l'ajout.
    const ajouter = (event) => {
        event.preventDefault();
        return executer(async () => {
            const res = await fetch("/api/livres", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ titre, auteur, genre, annee: Number(annee) }),
            });
            if (!res.ok) {
                return afficherErreurs(res);
            }
            setTitre("");
            setAuteur("");
            setGenre(GENRES[0]);
            setAnnee("");
            setVersionListe(version => version + 1);
        });
    };

    return (
        <main>
            <h1>Bibliothèque</h1>

            <form onSubmit={ajouter}>
                <label>Titre <input value={titre} onChange={e => setTitre(e.target.value)} /></label>{" "}
                <label>Auteur <input value={auteur} onChange={e => setAuteur(e.target.value)} /></label>{" "}
                <label>
                    Genre{" "}
                    <select value={genre} onChange={e => setGenre(e.target.value)}>
                        {GENRES.map(genre => <option key={genre}>{genre}</option>)}
                    </select>
                </label>{" "}
                <label>
                    Année <input type="number" step="any" value={annee} onChange={e => setAnnee(e.target.value)} />
                </label>{" "}
                <button disabled={actionEnCours}>Ajouter</button>
            </form>

            {erreurs.length > 0 && (
                <ul role="alert">
                    {erreurs.map(erreur => <li key={erreur}>{erreur}</li>)}
                </ul>
            )}

            <label>
                Filtrer par genre{" "}
                <select
                    value={filtre}
                    disabled={actionEnCours}
                    onChange={e => {
                        setFiltre(e.target.value);
                        setLivreSelectionne(null);
                    }}
                >
                    <option value="">Tous</option>
                    {GENRES.map(genre => <option key={genre}>{genre}</option>)}
                </select>
            </label>

            <ul>
                {livres.map(livre => (
                    <li key={livre.id}>
                        <button disabled={actionEnCours} onClick={() => selectionner(livre.id)}>{livre.titre}</button>{" "}
                        {livre.auteur} — {livre.lu ? "lu" : "non lu"}{" "}
                        <button disabled={actionEnCours} onClick={() => changerEtat(livre)}>
                            {livre.lu ? "Marquer comme non lu" : "Marquer comme lu"}
                        </button>{" "}
                        <button disabled={actionEnCours} onClick={() => supprimer(livre.id)}>Supprimer</button>
                    </li>
                ))}
            </ul>

            {livreSelectionne && (
                <fieldset>
                    <legend>Détail du livre</legend>
                    <p>Titre : {livreSelectionne.titre}</p>
                    <p>Auteur : {livreSelectionne.auteur}</p>
                    <p>Genre : {livreSelectionne.genre}</p>
                    <p>Année : {livreSelectionne.annee}</p>
                    <p>État : {livreSelectionne.lu ? "lu" : "non lu"}</p>
                    <p>Ajouté le {new Date(livreSelectionne.dateAjout).toLocaleString("fr-FR")}</p>
                </fieldset>
            )}
        </main>
    );
}
