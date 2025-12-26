import React from 'react';
import { useAuth } from '../../authentification/hooks/useAuth';
// import Button from '../../../shared/components/Button'; // Plus nécessaire car géré par Sidebar
import Sidebar from '../../../shared/components/Sidebar';
import './TableauDeBord.css';

const TableauDeBord = () => {
    const { utilisateur } = useAuth(); // seDeconnecter est maintenant dans Sidebar

    return (
        <div className="dashboard-container">
            <Sidebar />

            <main className="dashboard-content">
                <div className="welcome-card">
                    <h2>Bienvenue sur votre espace</h2>
                    <p>Vous êtes connecté en tant que <strong>{utilisateur?.role}</strong>.</p>
                    <p>Le menu de gauche vous permettra d'accéder aux fonctionnalités bientôt disponibles.</p>
                </div>

                <div className="dashboard-stats">
                    {/* Exemples de cartes statistiques */}
                    <div className="stat-card">
                        <h3>Session</h3>
                        <p className="stat-value">Active</p>
                    </div>
                    <div className="stat-card">
                        <h3>Dernière connexion</h3>
                        <p className="stat-value">{new Date().toLocaleDateString()}</p>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default TableauDeBord;
