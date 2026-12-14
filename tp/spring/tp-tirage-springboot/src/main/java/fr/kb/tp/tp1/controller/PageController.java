package fr.kb.tp.tp1.controller;

import fr.kb.tp.tp1.modele.Content;
import fr.kb.tp.tp1.repository.AppUserRepository;
import java.security.Principal;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.server.ResponseStatusException;

@Controller
public class PageController {
    private final Content content;
    private final AppUserRepository users;

    public PageController(Content content, AppUserRepository users) {
        this.content = content;
        this.users = users;
    }

    @GetMapping("/")
    public String login(Principal principal) {
        return principal == null ? "login" : "redirect:/tirage";
    }

    @GetMapping("/tirage")
    public String pageTirage(Principal principal, Model model) {
        // TODO : transmettre le groupe et le résultat éventuel à la vue Thymeleaf.
        return "tirage";
    }

    @PostMapping("/tirage")
    public String faireTirage(Principal principal) {
        // TODO : lancer le tirage du groupe connecté puis revenir à la page de résultat.
        throw new ResponseStatusException(HttpStatus.NOT_IMPLEMENTED);
    }
}
