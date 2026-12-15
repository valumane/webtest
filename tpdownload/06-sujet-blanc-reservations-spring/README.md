# Sujet blanc AAW — API REST de réservation de salles

Exercice d’entraînement en Spring Boot inspiré des TP Bibliothèque et Gestionnaire de tâches. Écris sur papier les méthodes du contrôleur, puis complète les mêmes méthodes dans le projet pour vérifier ta copie.

## Énoncé

L’application gère des réservations de salles. Une réservation contient un `id` de type `Long` attribué par la base, une `salle`, un `reservePar` et un `statut`. Une réservation est créée avec le statut `ACTIVE` et peut passer à `ANNULEE`.

Le corps du `POST` contient les champs `salle` et `reservePar`. Chaque champ doit être renseigné et contenir du texte après suppression des espaces aux extrémités. Le serveur fixe le statut initial.

```json
{
  "salle": "B204",
  "reservePar": "Alex"
}
```

| Requête | Réponse attendue |
| --- | --- |
| `GET /api/reservations` | `200` et la liste des résumés avec `id`, `salle` et `statut`. Sans résultat, renvoyer `[]`. Le filtre facultatif `?statut=ACTIVE` ou `?statut=ANNULEE` réduit la liste. Une autre valeur, y compris une valeur vide, donne `400`. |
| `GET /api/reservations/{id}` | `200` avec les quatre champs de la réservation, ou `404` si elle est introuvable. |
| `POST /api/reservations` | `201` avec la réservation enregistrée et son identifiant, ou `400` si l’un des champs est invalide. |
| `PATCH /api/reservations/{id}/annulation` | `200` avec la réservation au statut `ANNULEE`, ou `404`. La requête a un corps vide. |
| `DELETE /api/reservations/{id}` | `204` avec un corps vide si la réservation a été supprimée, ou `404`. |

## Travail demandé

Complète les cinq méthodes de [ReservationController.java](src/main/java/fr/aaw/reservations/ReservationController.java). Les annotations et les signatures sont déjà posées. Choisis pour chaque route les appels au repository et la réponse `ResponseEntity` adaptée.

- [Reservation.java](src/main/java/fr/aaw/reservations/Reservation.java) définit l’entité JPA. Son constructeur public prend `salle`, `reservePar` et `statut`.
- [ReservationRepository.java](src/main/java/fr/aaw/reservations/ReservationRepository.java) fournit les méthodes de `JpaRepository`, ainsi que `findByStatut(String statut)`.
- Dans le contrôleur, `CreationReservation` représente le JSON envoyé à la création. `ResumeReservation` représente un élément de la liste.

## Démarrer

Utilise Java 17 ou plus et Maven. Depuis le dossier qui contient `pom.xml`, lance :

```bash
mvn spring-boot:run
```

L’API écoute sur `http://localhost:8083`. H2 démarre avec une base vide en mémoire et les réservations disparaissent quand le serveur s’arrête. Tant que les `TODO` sont en place, une requête valide qui atteint une méthode du contrôleur reçoit `501 Not Implemented`.

## Vérifier ton travail

1. Fais un `GET /api/reservations` sur la base vide. Tu dois obtenir `200` et `[]`.
2. Crée une réservation avec la commande ci-dessous. Récupère l’`id` dans le JSON du `201` et utilise-le pour demander le détail.
3. Essaie une création avec `salle` vide. Vérifie le `400` et que la liste n’a pas grandi.
4. Annule la réservation. Elle doit apparaître dans le résultat du filtre `?statut=ANNULEE`. Vérifie aussi qu’un statut inconnu donne `400`.
5. Supprime-la. Le `DELETE` doit donner `204` avec un corps vide et le `GET` suivant sur son identifiant doit donner `404`.

```bash
curl -i http://localhost:8083/api/reservations
curl -i -X POST http://localhost:8083/api/reservations \
  -H 'Content-Type: application/json' \
  -d '{"salle":"B204","reservePar":"Alex"}'
```
