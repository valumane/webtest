package fr.kb.tp.tp1.service;

import fr.kb.tp.tp1.repository.UserRepository;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;

// TODO : déclarer le service Spring une fois la recherche d’un utilisateur implémentée.
public class UserService implements UserDetailsService {
    private final UserRepository utilisateurs;

    public UserService(UserRepository utilisateurs) {
        this.utilisateurs = utilisateurs;
    }

    @Override
    public UserDetails loadUserByUsername(String username) {
        // TODO : charger les informations d’authentification depuis le repository.
        throw new UsernameNotFoundException(username);
    }
}
