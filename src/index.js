/**
 * Point d'entrée de l'application React
 * 
 * @file index.js
 * @description Point d'entrée principal qui initialise et monte l'application React dans le DOM
 * @author Goaichi Mouad
 * @version 1.0.0
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css'; // Importation des styles Bootstrap
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

/**
 * Création de la racine React et montage de l'application
 * 
 * L'application est rendue en mode strict pour détecter les problèmes potentiels
 * durant le développement
 */
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

/**
 * Mesure des performances de l'application
 * 
 * Pour analyser les performances, passez une fonction pour logger les résultats
 * Exemple: reportWebVitals(console.log)
 * Documentation: https://bit.ly/CRA-vitals
 */
reportWebVitals();
