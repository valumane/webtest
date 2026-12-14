package fr.kb.tp.tp1.controller;

import fr.kb.tp.tp1.model.GroupeSujet;
import fr.kb.tp.tp1.repository.GroupeRepository;
import fr.kb.tp.tp1.repository.GroupeSujetRepository;
import fr.kb.tp.tp1.repository.SujetRepository;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
public class LDController {
    private final GroupeRepository groupes;
    private final SujetRepository sujets;
    private final GroupeSujetRepository tirages;

    public LDController(GroupeRepository groupes, SujetRepository sujets, GroupeSujetRepository tirages) {
        this.groupes = groupes;
        this.sujets = sujets;
        this.tirages = tirages;
    }

    @GetMapping("/api/message")
    public String message() {
        // TODO : renvoyer un message de test.
        throw new ResponseStatusException(HttpStatus.NOT_IMPLEMENTED);
        return "message test";
    }

    @GetMapping("/api/tirages")
    public List<GroupeSujet> tirages() {
        // TODO : récupérer les associations enregistrées et les renvoyer en JSON.
        throw new ResponseStatusException(HttpStatus.NOT_IMPLEMENTED);

    }

    @PostMapping("/api/tirages")
    public void addTirage() {
        // TODO : déterminer le groupe concerné, tirer un sujet disponible et enregistrer l’association.
        // TODO : choisir les réponses HTTP pour un tirage réussi et les cas d’erreur.
        throw new ResponseStatusException(HttpStatus.NOT_IMPLEMENTED);

        
    }
}
