package fr.kb.tp.tp1.model;

import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Component
public class Context {

    //Propriete de stockage
    private Map<Integer, Integer> tirages;
    private List<Groupe> groupes = new ArrayList<>();

    public List<Groupe> groupes() {
        return groupes;
    }

    public List<Sujet> sujets() {
        return sujets;
    }

    private List<Sujet> sujets = new ArrayList<>();

    {
        groupes.add(new Groupe(1, "emery-adam-pigeaud-chesse-loup-fabre-enzo"));
        groupes.add(new Groupe(2, "lucas-vadé-yvan-hamel"));
        groupes.add(new Groupe(3, "tom-proust-sven-carreras-esterlingot-ibraguim-karsamov"));
        groupes.add(new Groupe(4, "evan-ribouleau-stéphane-castan-melodie-fleury-antoine-giret"));
        groupes.add(new Groupe(5, "charpentier-tom-krizmanic-mathis-mirghane-mohamed-kamardine"));
        groupes.add(new Groupe(6, "zang-jean-ley-thibault-damien-neupont-thomas"));
        groupes.add(new Groupe(7, "zoé-arthapignet-nicolas-itey-mathis-laronde-owen-abril"));
        groupes.add(new Groupe(8, "sasso-etien-wapae-emile-clio-kendrick"));
        groupes.add(new Groupe(9, "matteo-raffin-chloé-lemaire-paul-ourliac"));
        groupes.add(new Groupe(10, "honcharenko-dmytro-rybak-vladyslav-stremsky-dmytro"));
        groupes.add(new Groupe(11, "melissa-amari-zaynab-benchfeg-azemour-wiame-bouziane"));
        groupes.add(new Groupe(12, "charbel-abriny-pierre-abou-faliniaina-ranaivoson"));
        groupes.add(new Groupe(13, "koné-moussa-giordhy-gantsie-alae-eddine-el-basbassi"));
        groupes.add(new Groupe(14, "marc-michoulier-tristan-hartmann-baudry"));
        groupes.add(new Groupe(15, "amine-aroug-et-elouan-moal"));
        groupes.add(new Groupe(16, "wama-brayan-djoudi-khaled-manil-larbi"));


        sujets.add(new Sujet(1, "Covoiturage de la promo"));
        sujets.add(new Sujet(2, "Réservation de salles de projet"));
        sujets.add(new Sujet(3, "Permanences du BDE"));
        sujets.add(new Sujet(4, "Tournoi e-sport inter-groupes"));
        sujets.add(new Sujet(5, "Ludothèque de la promo"));
        sujets.add(new Sujet(6, "Suivi des candidatures de stage"));
        sujets.add(new Sujet(7, "Annuaire de compétences"));
        sujets.add(new Sujet(8, "Défi sportif de la promo"));
        sujets.add(new Sujet(9, "Commandes groupées de repas"));
        sujets.add(new Sujet(10, "Tutorat entre étudiants"));
        sujets.add(new Sujet(11, "Bons plans de la ville"));
        sujets.add(new Sujet(12, "Soirées ciné de la promo"));
        sujets.add(new Sujet(13, "Suivi des rendus et deadlines"));
        sujets.add(new Sujet(14, "Organisation de sorties"));
        sujets.add(new Sujet(15, "Troc et vente entre étudiants"));
        sujets.add(new Sujet(16, "Support d'aide de la promo"));
        sujets.add(new Sujet(17, "Cagnotte du voyage de promo"));
        sujets.add(new Sujet(18, "Défi de code quotidien"));
        sujets.add(new Sujet(19, "Playlist collaborative"));
        sujets.add(new Sujet(20, "Émargement et absences"));

    }

    public Context() {
        //INITIALISATION DE LA STRUCTURE
        tirages = new HashMap<>();
        tirages.put(1, 8);
        tirages.put(2, 13);
        tirages.put(3, 5);
        tirages.put(4, null);
        tirages.put(5, 6);
        tirages.put(6, null);
        tirages.put(7, 10);
        tirages.put(8, 11);
        tirages.put(9, 9);
        tirages.put(10, 16);
        tirages.put(11, 12);
        tirages.put(12, null);
        tirages.put(13, 15);
        tirages.put(14, 1);
        tirages.put(15, 3);
        tirages.put(16, null);
        tirages.put(17, 14);
        tirages.put(18, 7);
        tirages.put(19, 4);
        tirages.put(20, 2);


    }


    //methode d'acces et de mis a jour de structure

    public void addTirage(Integer sujet, Integer groupe) {
        tirages.put(sujet, groupe);
    }

    public Map<Integer, Integer> tirages() {
        return tirages;
    }





}
