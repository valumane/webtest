package fr.kb.tp.tp1.controller;

import fr.kb.tp.tp1.model.Context;
import fr.kb.tp.tp1.model.Groupe;
import fr.kb.tp.tp1.model.GroupeSujet;
import fr.kb.tp.tp1.model.Sujet;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.HttpStatusCodeException;
import org.springframework.web.server.ResponseStatusException;

import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.Random;
import java.util.stream.Collectors;

@RestController
public class LDController {

    @Autowired
    private Context context;

    @GetMapping("/api/message")
    public String message() {
        return "ma chaine de caractere";
    }


    //end point de restitution de cette structure

    @GetMapping("/api/tirages")
    public List<GroupeSujet> tirages() {
        Map<Integer, Integer> tirages = context.tirages();
        return tirages.keySet().stream()
                .map(idSujet -> {
                    GroupeSujet grpSjt = new GroupeSujet();
                    Integer idGroupe = tirages.get(idSujet);
                    Groupe groupe = context.groupes()
                            .stream()
                            .filter(g -> g.getId().equals(idGroupe))
                            .findFirst()
                            .orElse(null);

                    Sujet sujet = context.sujets().stream()
                            .filter(s -> s.getId().equals(idSujet))
                            .findFirst()
                            .orElse(null);

                    if (groupe == null) {
                        groupe = new Groupe(idGroupe, "");
                    }


                    grpSjt.setGroupe(groupe);
                    grpSjt.setSujet(sujet);
                    return grpSjt;
                })
                .collect(Collectors.toList());
    }

    //endpoint de maj
    @PostMapping("/api/tirages")
    public void addTirage() {
        Map<Integer, Integer> tirages = context.tirages();

        List<Integer> disponibles = tirages.entrySet().stream()
                .filter(e -> e.getValue() == null)
                .map(Map.Entry::getKey)
                .toList();
        if (disponibles.isEmpty()) {
            throw new ResponseStatusException(423,
                    "Il n'y a plus de sujet disponible", null);
        }

        int idGroupe = tirages.size() + 1 - disponibles.size();
        int sujet = disponibles.get(new Random().nextInt(disponibles.size()));

        context.addTirage(sujet, idGroupe);
    }
}
