package fr.aaw.reservations;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;

@Entity
public class Reservation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Lob
    @Column(nullable = false)
    private String salle;

    @Lob
    @Column(nullable = false)
    private String reservePar;

    @Column(nullable = false)
    private String statut;

    protected Reservation() {
    }

    public Reservation(String salle, String reservePar, String statut) {
        this.salle = salle;
        this.reservePar = reservePar;
        this.statut = statut;
    }

    public Long getId() {
        return id;
    }

    public String getSalle() {
        return salle;
    }

    public String getReservePar() {
        return reservePar;
    }

    public String getStatut() {
        return statut;
    }

    public void setStatut(String statut) {
        this.statut = statut;
    }
}
