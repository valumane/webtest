package fr.aaw.reservations;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/reservations")
public class ReservationController {
    private final ReservationRepository repository;

    public ReservationController(ReservationRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public ResponseEntity<List<ResumeReservation>> lister(@RequestParam(required = false) String statut) {
        // TODO : valider le filtre éventuel, lire les réservations et construire les résumés.
        return ResponseEntity.status(HttpStatus.NOT_IMPLEMENTED).build();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Reservation> consulter(@PathVariable Long id) {
        // TODO : chercher la réservation demandée et gérer le cas où elle est introuvable.
        return ResponseEntity.status(HttpStatus.NOT_IMPLEMENTED).build();
    }

    @PostMapping
    public ResponseEntity<Reservation> creer(@RequestBody CreationReservation demande) {
        // TODO : valider les deux champs, préparer la réservation ACTIVE et l'enregistrer.
        return ResponseEntity.status(HttpStatus.NOT_IMPLEMENTED).build();
    }

    @PatchMapping("/{id}/annulation")
    public ResponseEntity<Reservation> annuler(@PathVariable Long id) {
        // TODO : modifier le statut de la réservation existante et enregistrer le changement.
        return ResponseEntity.status(HttpStatus.NOT_IMPLEMENTED).build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> supprimer(@PathVariable Long id) {
        // TODO : supprimer la réservation existante et renvoyer le statut prévu par l'énoncé.
        return ResponseEntity.status(HttpStatus.NOT_IMPLEMENTED).build();
    }

    public record CreationReservation(String salle, String reservePar) { }

    public record ResumeReservation(Long id, String salle, String statut) { }
}
