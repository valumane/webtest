package fr.kb.tp.tp1.controller;

import fr.kb.tp.tp1.modele.Content;
import fr.kb.tp.tp1.repository.AppUserRepository;
import java.security.Principal;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
public class LDController {
    private final Content content;
    private final AppUserRepository users;

    public LDController(Content content, AppUserRepository users) {
        this.content = content;
        this.users = users;
    }

    @GetMapping("/api/message")
    public String message() {
        // TODO : renvoyer un message de test.
        throw new ResponseStatusException(HttpStatus.NOT_IMPLEMENTED);
    }

    @GetMapping("/api/tirage")
    public TirageEtat getTirage(Principal principal) {
        // TODO : retrouver le groupe connecté et renvoyer l’état de son tirage.
        throw new ResponseStatusException(HttpStatus.NOT_IMPLEMENTED);
    }

    @PostMapping("/api/tirage")
    public TirageEtat tirer(Principal principal) {
        // TODO : lancer le tirage pour le groupe connecté et renvoyer le résultat.
        throw new ResponseStatusException(HttpStatus.NOT_IMPLEMENTED);
    }

    public record TirageEtat(int groupe, Integer sujet, long restants) { }
}
