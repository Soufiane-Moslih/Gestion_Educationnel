/**
 * Configuration de l'API backend
 * Utilitaire partagé
 */

const API_BASE_URL = 'http://localhost:8081/api';

/**
 * Configuration par défaut pour les requêtes
 */
const defaultHeaders = {
    'Content-Type': 'application/json',
};

/**
 * Fonction utilitaire pour faire des requêtes HTTP
 */
export const apiClient = {
    /**
     * Requête GET
     */
    async get(endpoint, options = {}) {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            method: 'GET',
            headers: {
                ...defaultHeaders,
                ...options.headers,
            },
        });

        if (!response.ok) {
            throw new Error(`Erreur HTTP: ${response.status}`);
        }

        return response.json();
    },

    /**
     * Requête POST
     */
    async post(endpoint, data, options = {}) {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            method: 'POST',
            headers: {
                ...defaultHeaders,
                ...options.headers,
            },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            let errorMessage;
            try {
                const text = await response.text();
                try {
                    const json = JSON.parse(text);
                    errorMessage = json.message || JSON.stringify(json);
                } catch {
                    errorMessage = text;
                }
            } catch (e) {
                errorMessage = "Une erreur inconnue est survenue";
            }

            // Traduction des erreurs techniques courantes si nécessaire
            if (errorMessage === "Failed to fetch") {
                errorMessage = "Impossible de contacter le serveur. Vérifiez votre connexion.";
            }

            throw new Error(errorMessage || `Erreur HTTP: ${response.status}`);
        }

        return response.json();
    },
};

export default apiClient;
