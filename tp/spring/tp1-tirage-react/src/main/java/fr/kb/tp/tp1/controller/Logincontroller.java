package fr.kb.tp.tp1.controller;

import fr.kb.tp.tp1.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
public class Logincontroller {
    private final UserRepository utilisateurs;

    public Logincontroller(UserRepository utilisateurs) {
        this.utilisateurs = utilisateurs;
    }

    @PostMapping("/api/login")
    public void login(@RequestParam String login, @RequestParam("password") String password) {
        // TODO : vérifier les identifiants et établir l’authentification.
        throw new ResponseStatusException(HttpStatus.NOT_IMPLEMENTED);
    }
}
