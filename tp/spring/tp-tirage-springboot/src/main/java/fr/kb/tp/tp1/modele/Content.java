package fr.kb.tp.tp1.modele;

import fr.kb.tp.tp1.repository.TirageRepository;
import java.util.Optional;
import org.springframework.stereotype.Service;

@Service
public class Content {
    private static final int NOMBRE_GROUPES = 12;
    private static final int NOMBRE_SUJETS = 12;
    private final TirageRepository repository;

    public Content(TirageRepository repository) {
        this.repository = repository;
    }

    public Optional<Tirage> getTirage(int groupe) {
        // TODO : lire le résultat enregistré pour le groupe.
        throw new UnsupportedOperationException("Lecture du tirage à compléter");
    }

    public long getRestants() {
        // TODO : calculer le nombre de sujets encore disponibles.
        throw new UnsupportedOperationException("Comptage des sujets à compléter");
    }

    public Tirage tirerPourGroupe(int groupe) {
        // TODO : valider le numéro de groupe et gérer le cas d’un tirage déjà enregistré.
        // TODO : sélectionner un sujet libre et enregistrer le résultat sans double attribution.
        throw new UnsupportedOperationException("Attribution du sujet à compléter");
    }
}
