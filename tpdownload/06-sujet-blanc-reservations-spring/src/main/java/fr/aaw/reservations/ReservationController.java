package fr.aaw.reservations;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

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
    public ResponseEntity<List<ResumeReservation>> lister(
            @RequestParam(required = false) String statut) {

        List<Reservation> reservations;

        if (statut == null) {
            reservations = repository.findAll();
        } else if ("ACTIVE".equals(statut) || "ANNULEE".equals(statut)) {
            reservations = repository.findByStatut(statut);
        } else {
            return ResponseEntity.badRequest().build();
        }

        List<ResumeReservation> resumes = new ArrayList<>();
        for (Reservation reservation : reservations) {
            resumes.add(new ResumeReservation(
                    reservation.getId(),
                    reservation.getSalle(),
                    reservation.getStatut()));
        }

        return ResponseEntity.ok(resumes);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Reservation> consulter(@PathVariable Long id) {
        Optional<Reservation> resultat = repository.findById(id);

        if (resultat.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(resultat.get());
    }

    @PostMapping
    public ResponseEntity<Reservation> creer(@RequestBody CreationReservation demande) {
        String salle = demande.salle();
        String reservePar = demande.reservePar();

        if (salle == null || reservePar == null) {
            return ResponseEntity.badRequest().build();
        }

        Reservation reservation = new Reservation(salle, reservePar, "ACTIVE");

        Reservation enregistree = repository.save(reservation);
        return ResponseEntity.status(HttpStatus.CREATED).body(enregistree);
    }

    @PatchMapping("/{id}/annulation")
    public ResponseEntity<Reservation> annuler(@PathVariable Long id) {
        Optional<Reservation> resultat = repository.findById(id);

        if (resultat.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        Reservation reservation = resultat.get();
        reservation.setStatut("ANNULEE");

        return ResponseEntity.ok(repository.save(reservation));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> supprimer(@PathVariable Long id) {
        Optional<Reservation> resultat = repository.findById(id);

        if (resultat.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        repository.delete(resultat.get());
        return ResponseEntity.noContent().build();
    }

    public record CreationReservation(String salle, String reservePar) {
    }

    public record ResumeReservation(Long id, String salle, String statut) {
    }
}
