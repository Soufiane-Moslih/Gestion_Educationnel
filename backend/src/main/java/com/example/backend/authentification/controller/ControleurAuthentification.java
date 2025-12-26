package com.example.backend.authentification.controller;

import com.example.backend.authentification.dto.DemandeConnexion;
import com.example.backend.authentification.dto.ReponseConnexion;
import com.example.backend.authentification.service.ServiceAuthentification;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * Contrôleur REST pour l'authentification
 * Module: Authentification - Étape 1
 */
@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@CrossOrigin(origins = { "http://localhost:5173", "http://localhost:5174" })
public class ControleurAuthentification {

    private final ServiceAuthentification serviceAuthentification;

    /**
     * Endpoint de connexion
     * POST /api/auth/connexion
     */
    @PostMapping("/connexion")
    public ResponseEntity<?> connexion(@Valid @RequestBody DemandeConnexion demandeConnexion) {
        try {
            ReponseConnexion reponse = serviceAuthentification.seConnecter(demandeConnexion);
            return ResponseEntity.ok(reponse);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    /**
     * Demande de réinitialisation de mot de passe (envoi email)
     * POST /api/auth/mot-de-passe-oublie
     */
    @PostMapping("/mot-de-passe-oublie")
    public ResponseEntity<?> motDePasseOublie(@RequestBody Map<String, String> requete) {
        String email = requete.get("email");
        try {
            serviceAuthentification.demanderReinitialisationMotDePasse(email);
            return ResponseEntity
                    .ok(Map.of("message", "Un lien de réinitialisation a été envoyé à votre adresse email."));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }

    /**
     * Réinitialisation effective du mot de passe
     * POST /api/auth/reinitialiser-mot-de-passe
     */
    @PostMapping("/reinitialiser-mot-de-passe")
    public ResponseEntity<?> reinitialiserMotDePasse(@RequestBody RequeteReinitialisation requete) {
        try {
            serviceAuthentification.reinitialiserMotDePasse(requete.getToken(), requete.getNouveauMotDePasse());
            return ResponseEntity.ok(Map.of("message", "Votre mot de passe a été réinitialisé avec succès."));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }

    /**
     * Endpoint de test
     * GET /api/auth/test
     */
    @GetMapping("/test")
    public ResponseEntity<String> test() {
        return ResponseEntity.ok("API d'authentification fonctionne !");
    }

    // DTO interne pour la requête de réinitialisation
    @lombok.Data
    public static class RequeteReinitialisation {
        private String token;
        private String nouveauMotDePasse;
    }
}
