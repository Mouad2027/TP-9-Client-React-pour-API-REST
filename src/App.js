/**
 * Composant principal de l'application
 * 
 * @file App.js
 * @description Composant racine de l'application de gestion de comptes bancaires
 * @author Goaichi Mouad
 * @version 1.0.0
 */

import './App.css';
import CompteList from './components/CompteList';
import CompteForm from './components/CompteForm';

/**
 * Composant App - Point d'entrée principal de l'application
 * 
 * Ce composant organise la structure principale de l'application
 * en intégrant le formulaire de création de comptes et la liste des comptes
 * 
 * @component
 * @returns {JSX.Element} L'interface complète de l'application
 */
function App() {
  return (
    <div className="App">
      {/* Formulaire pour ajouter de nouveaux comptes */}
      <CompteForm />
      
      {/* Liste des comptes existants */}
      <CompteList />
    </div>
  );
}

export default App;
