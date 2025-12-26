/**
 * Page de connexion
 * Module: Authentification - Étape 1
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import FormConnexion from '../components/FormConnexion';
import './PageConnexion.css';

export const PageConnexion = () => {
    const navigate = useNavigate();

    const handleSuccesConnexion = () => {
        navigate('/');
    };

    return (
        <div className="login-page">

            <div className="login-container">
                <div className="glass-card">
                    <div className="login-header">
                        <div className="logo-bubble">
                            <span className="logo-icon">🎓</span>
                        </div>
                        <h1>Gestion Éducationnel</h1>
                        <p className="login-subtitle">Connectez-vous à votre espace numérique</p>
                    </div>

                    <div className="login-form-wrapper">
                        <FormConnexion onSucces={handleSuccesConnexion} />
                    </div>

                    <div className="login-footer">
                        <p>Besoin d'aide ? <a href="#">Contacter le support</a></p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PageConnexion;
