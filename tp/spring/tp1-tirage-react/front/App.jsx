import './app.scss';

export default function App({ message }) {
    // TODO : charger les associations avec GET /api/tirages.
    // TODO : lancer un tirage avec POST /api/tirages et actualiser la liste.
    return (
        <main>
            <h1>{message}</h1>
            {/* TODO : afficher les tirages, le bouton d’action et les erreurs. */}
        </main>
    );
}
