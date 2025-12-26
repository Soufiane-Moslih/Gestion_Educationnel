import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../modules/authentification/hooks/useAuth';
import {
    User,
    Mail,
    CreditCard,
    Clock,
    BarChart2,
    Calendar,
    BookOpen,
    FileText,
    Edit,
    LogOut
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
    const { utilisateur, seDeconnecter } = useAuth();

    // Menu personnalisé du projet
    const menuItems = [
        // Ajoutez vos liens ici
        // { icon: User, label: 'Exemple', path: '/exemple' },
    ];

    return (
        <aside className="sidebar">
            {/* Section Profil */}
            <div className="profile-section">
                <div className="avatar-container">
                    <User className="avatar-icon" />
                </div>
                <h3 className="user-name">{utilisateur?.nomUtilisateur || 'Nom Utilisateur'}</h3>
                <div className="user-role">{utilisateur?.role || 'RÔLE'}</div>


            </div>

            {/* Menu de Navigation */}
            <ul className="nav-menu">
                {menuItems.map((item, index) => (
                    <li key={index} className="nav-item">
                        <NavLink
                            to={item.path}
                            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                        >
                            <item.icon className="nav-icon" />
                            <span>{item.label}</span>
                        </NavLink>
                    </li>
                ))}
            </ul>

            {/* Bouton Déconnexion (Ajouté en bas pour être complet) */}
            <div style={{ marginTop: 'auto', borderTop: '1px solid #eee' }}>
                <button
                    onClick={seDeconnecter}
                    className="nav-link"
                    style={{ width: '100%', border: 'none', background: 'none', cursor: 'pointer', color: '#e53e3e' }}
                >
                    <LogOut className="nav-icon" />
                    <span>Déconnexion</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
