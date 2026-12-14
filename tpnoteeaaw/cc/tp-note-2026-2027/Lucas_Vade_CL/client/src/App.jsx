import { useEffect, useState } from "react";

// Libellés affichables pour les statuts
const STATUTS = {
    a_faire: "À faire",
    en_cours: "En cours",
    terminee: "Terminée"
};

const PRIORITES = ["basse", "moyenne", "haute"];


export default function App() {
    // TODO : états (liste, filtre, tâche sélectionnée, champs du formulaire, erreurs)
    // conserve la liste reçue du serveur
    const [taches, setTaches] = useState([]);
    // affiche toutes les tâches tant que le filtre est vide
    const [filtre, setFiltre] = useState("");
    // déclenche une nouvelle lecture de la liste quand ce compteur change
    const [versionListe, setVersionListe] = useState(0);

    // mémorise la tâche dont le détail est ouvert, avec une sélection vide au départ
    const [tacheSelectionnee, setTacheSelectionnee] = useState(null);

    // mémorise le titre et la description au fur et à mesure de la saisie
    const [titre, setTitre] = useState("");
    const [description, setDescription] = useState("");
    // propose une priorité moyenne et le statut à faire pour une nouvelle tâche
    const [priorite, setPriorite] = useState("moyenne");
    const [statut, setStatut] = useState("a_faire");

    // garde les messages à afficher dans la page
    const [erreurs, setErreurs] = useState([]);

    // TODO : fonction qui recharge la liste (GET /api/taches, avec ?statut= si un filtre est choisi)
    useEffect(() => {
        // TODO : charger la liste au démarrage et quand le filtre change
        // permet d’annuler cette lecture si une autre doit la remplacer
        const controleur = new AbortController();

        async function chargerTaches() {
            // ajoute le statut encodé à l’URL si le filtre est renseigné
            const url = filtre
                ? `/api/taches?statut=${encodeURIComponent(filtre)}`
                : "/api/taches";

            try {
                // envoie la requête de lecture en la reliant au contrôleur
                const reponse = await fetch(url, { signal: controleur.signal });
                // lit la liste ou les messages d’erreur au format JSON
                const donnees = await reponse.json();

                // affiche les erreurs reçues et interrompt la mise à jour de la liste
                if (!reponse.ok) {
                    setErreurs(donnees.erreurs ?? ["Impossible de charger les tâches."]);
                    return;
                }

                // affiche les tâches reçues et efface les anciens messages
                setTaches(donnees);
                setErreurs([]);
            } catch (erreur) {
                // ignore les annulations volontaires et signale les autres échecs de lecture
                if (erreur.name !== "AbortError") {
                    setErreurs(["Impossible de charger les tâches."]);
                }
            }
        }

        // lance le chargement pour le filtre actuel
        chargerTaches();
        // annule la lecture en cours avant le prochain chargement ou à la fermeture du composant
        return () => controleur.abort();
    }, [filtre, versionListe]);


    // TODO : fonctions pour créer, supprimer et afficher le détail d'une tâche

    // traite l’envoi du formulaire de création
    async function creerTache(event) {
        // garde la page ouverte et efface les erreurs de l’envoi précédent
        event.preventDefault();
        setErreurs([]);

        try {
            // envoie les quatre champs du formulaire dans le corps JSON de la requête
            const reponse = await fetch("/api/taches", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ titre, description, priorite, statut }),
            });

            // affiche les erreurs du serveur et garde la saisie pour permettre une correction
            if (!reponse.ok) {
                const donnees = await reponse.json();
                setErreurs(donnees.erreurs ?? ["Impossible de créer la tâche."]);
                return;
            }

            // vide le titre et la description après la création
            setTitre("");
            setDescription("");
            // rétablit les choix par défaut pour la prochaine tâche
            setPriorite("moyenne");
            setStatut("a_faire");
            // incrémente le compteur pour recharger la liste avec le filtre actuel
            setVersionListe(version => version + 1);
        } catch {
            // signale un échec si la demande de création rencontre une exception
            setErreurs(["Impossible de créer la tâche."]);
        }
    }

    // commence la suppression en effaçant les anciens messages
    async function supprimerTache(id) {
        setErreurs([]);

        try {
            // envoie la demande de suppression avec l’identifiant dans l’URL
            const reponse = await fetch(`/api/taches/${id}`, { method: "DELETE" });

            // lit le message d’erreur du serveur si la suppression échoue
            if (!reponse.ok) {
                const donnees = await reponse.json();
                setErreurs(donnees.erreurs ?? ["Impossible de supprimer la tâche."]);
                return;
            }

            // ferme le détail si la tâche supprimée était celle affichée
            setTacheSelectionnee(tache => tache?.id === id ? null : tache);
            // recharge la liste après la suppression
            setVersionListe(version => version + 1);
        } catch {
            // signale un échec si la demande de suppression rencontre une exception
            setErreurs(["Impossible de supprimer la tâche."]);
        }
    }

    function afficherDetail(tache) {
        // sélectionne la tâche déjà chargée pour afficher ses informations sous la liste
        setTacheSelectionnee(tache);
    }

    return (
        <div style={{ padding: "2rem", maxWidth: 700 }}>
            <h1>Gestionnaire de tâches</h1>
            {/* appelle la fonction de création à la validation du formulaire */}
            <form onSubmit={creerTache}>
                <p>
                    <label>
                        {/* met à jour le titre à chaque saisie */}
                        Titre <input value={titre} onChange={e => setTitre(e.target.value)} />
                    </label>
                </p>

                <p>
                    <label>
                        {/* enregistre le texte de la description à chaque modification */}
                        Description <textarea value={description} onChange={e => setDescription(e.target.value)} />
                    </label>
                </p>

                <p>
                    <label>
                        Priorité{" "}
                        {/* affiche une option par priorité et mémorise le choix */}
                        <select value={priorite} onChange={e => setPriorite(e.target.value)}>
                            {PRIORITES.map(p => <option key={p}>{p}</option>)}
                        </select>
                    </label>
                </p>

                <p>
                    <label>
                        Statut{" "}
                        {/* associe chaque libellé de statut à la valeur attendue par le serveur */}
                        <select value={statut} onChange={e => setStatut(e.target.value)}>
                            <option value="a_faire">À faire</option>
                            <option value="en_cours">En cours</option>
                            <option value="terminee">Terminée</option>
                        </select>
                    </label>
                </p>

                <button type="submit">Ajouter</button>
            </form>

            {/* affiche chaque erreur dans un paragraphe annoncé comme une alerte */}
            {erreurs.map(message => <p role="alert" key={message}>{message}</p>)}

            <h2>Liste des tâches</h2>

            <label>
                Filtrer par statut{" "}
                {/* change le filtre de la liste et utilise une valeur vide pour afficher toutes les tâches */}
                <select value={filtre} onChange={e => setFiltre(e.target.value)}>
                    <option value="">Toutes</option>
                    <option value="a_faire">À faire</option>
                    <option value="en_cours">En cours</option>
                    <option value="terminee">Terminées</option>
                </select>
            </label>

            {/* crée une ligne par tâche avec son titre cliquable, sa priorité, son statut et son bouton de suppression */}
            <ul>
                {taches.map(tache => (
                    <li key={tache.id}>
                        <button onClick={() => afficherDetail(tache)}>{tache.titre}</button>
                        {" — "}{tache.priorite}{" — "}{STATUTS[tache.statut]}{" "}
                        <button onClick={() => supprimerTache(tache.id)}>Supprimer</button>
                    </li>
                ))}
            </ul>

            {/* affiche le détail sous la liste uniquement quand une tâche est sélectionnée */}
            {tacheSelectionnee && (
                <fieldset>
                    <legend>Détail de la tâche</legend>
                    <p>Titre : {tacheSelectionnee.titre}</p>
                    {/* affiche une indication si la description est vide */}
                    <p>Description : {tacheSelectionnee.description || "Aucune"}</p>
                    <p>Priorité : {tacheSelectionnee.priorite}</p>
                    <p>Statut : {STATUTS[tacheSelectionnee.statut]}</p>
                    {/* présente la date et l’heure de création au format français */}
                    <p>Créée le {new Date(tacheSelectionnee.dateCreation).toLocaleString("fr-FR")}</p>
                </fieldset>
            )}
        </div>
    );
}
