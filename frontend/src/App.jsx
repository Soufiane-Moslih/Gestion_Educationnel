import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import PageConnexion from './modules/authentification/pages/PageConnexion';
import { PageMotDePasseOublie } from './modules/authentification/pages/PageMotDePasseOublie';
import { PageReinitialisation } from './modules/authentification/pages/PageReinitialisation';
import TableauDeBord from './modules/dashboard/pages/TableauDeBord';
import RouteProtegee from './shared/components/RouteProtegee';
import AnimatedBackground from './shared/components/AnimatedBackground';
import './App.css';

function App() {
  return (
    <div className="App">
      <AnimatedBackground />
      <Routes>
        <Route path="/connexion" element={<PageConnexion />} />
        <Route path="/mot-de-passe-oublie" element={<PageMotDePasseOublie />} />
        <Route path="/reinitialiser-mot-de-passe" element={<PageReinitialisation />} />
        <Route
          path="/"
          element={
            <RouteProtegee>
              <TableauDeBord />
            </RouteProtegee>
          }
        />
        {/* Redirection des routes inconnues vers l'accueil (qui redirigera vers connexion si besoin) */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;
