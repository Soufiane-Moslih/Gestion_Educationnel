/**
 * Formulaire de connexion
 * Module: Authentification - Étape 1
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Input from '../../../shared/components/Input';
import Button from '../../../shared/components/Button';
import useAuth from '../hooks/useAuth';
import './FormConnexion.css';

export const FormConnexion = ({ onSucces }) => {
    const [formData, setFormData] = useState({
        nomUtilisateur: '',
        motDePasse: '',
    });

    const { seConnecter, chargement, erreur } = useAuth();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await seConnecter(formData.nomUtilisateur, formData.motDePasse);
            // Appeler le callback de succès si fourni
            if (onSucces) {
                onSucces();
            }
        } catch (err) {
            // L'erreur est déjà gérée par le hook useAuth
            console.error('Erreur de connexion:', err);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="form-connexion">
            <div className="form-header">
                <h2 className="form-title">Connexion</h2>
                <p className="form-subtitle">Accédez à votre compte</p>
            </div>

            {erreur && (
                <div className="alert alert-error">
                    <span className="alert-icon">⚠️</span>
                    <span>{erreur}</span>
                </div>
            )}

            <Input
                label="Nom d'utilisateur"
                type="text"
                name="nomUtilisateur"
                value={formData.nomUtilisateur}
                onChange={handleChange}
                placeholder="Entrez votre nom d'utilisateur"
                required
                icon="👤"
            />

            <Input
                label="Mot de passe"
                type="password"
                name="motDePasse"
                value={formData.motDePasse}
                onChange={handleChange}
                placeholder="Entrez votre mot de passe"
                required
                icon="🔒"
            />

            <div style={{ textAlign: 'right', marginBottom: '1.5rem', marginTop: '-0.5rem' }}>
                <Link to="/mot-de-passe-oublie" style={{ color: '#a78bfa', fontSize: '0.85rem', textDecoration: 'none' }}>
                    Mot de passe oublié ?
                </Link>
            </div>

            <Button
                type="submit"
                variant="primary"
                fullWidth
                loading={chargement}
            >
                Se connecter
            </Button>

        </form>
    );
};

export default FormConnexion;
