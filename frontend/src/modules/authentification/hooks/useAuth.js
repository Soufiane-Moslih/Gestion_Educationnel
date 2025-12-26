/**
 * Hook personnalisé pour la gestion de l'authentification
 * Module: Authentification - Étape 1
 */

import { useState } from 'react';
import serviceAuth from '../services/serviceAuth';

export const useAuth = () => {
    // Initialiser l'état utilisateur avec les données du localStorage s'il y en a
    const [utilisateur, setUtilisateur] = useState(() => {
        return serviceAuth.obtenirUtilisateur();
    });

    const [chargement, setChargement] = useState(false);
    const [erreur, setErreur] = useState(null);

    /**
     * Fonction de connexion
     */
    const seConnecter = async (nomUtilisateur, motDePasse) => {
        setChargement(true);
        setErreur(null);

        try {
            const reponse = await serviceAuth.seConnecter(nomUtilisateur, motDePasse);
            setUtilisateur(reponse.utilisateur); // Mettre à jour l'état
            setChargement(false);
            return reponse;
        } catch (err) {
            setChargement(false);
            setErreur(err.message);
            throw err;
        }
    };

    /**
     * Fonction de déconnexion
     */
    const seDeconnecter = () => {
        serviceAuth.seDeconnecter();
        setUtilisateur(null); // Réinitialiser l'état
        // Redirection gérée par le composant ou window.location
        window.location.href = '/connexion';
    };

    /**
     * Vérifier si l'utilisateur est connecté
     */
    const estConnecte = () => {
        return !!utilisateur;
    };

    return {
        utilisateur,
        seConnecter,
        seDeconnecter,
        estConnecte,
        chargement,
        erreur,
    };
};

export default useAuth;
