package fr.kb.tp.tp1.repository;

import fr.kb.tp.tp1.model.Sujet;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SujetRepository extends JpaRepository<Sujet, Integer> {
    default List<Sujet> findSujetLibre() {
        // TODO : définir une requête qui exclut les sujets déjà attribués.
        throw new UnsupportedOperationException("Recherche des sujets libres à compléter");
    }
}
