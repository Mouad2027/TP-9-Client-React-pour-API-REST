/**
 * Composant de formulaire pour la création de comptes bancaires
 * 
 * @file CompteForm.js
 * @description Composant React qui gère le formulaire de création de nouveaux comptes
 * @author Goaichi Mouad
 * @version 1.0.0
 */

import React, { useState } from 'react';
import axios from 'axios';
import API_BASE_URL from '../config';

/**
 * Composant CompteForm - Formulaire de création de compte bancaire
 * 
 * Ce composant permet à l'utilisateur de créer un nouveau compte bancaire
 * en saisissant le solde initial, la date de création et le type de compte
 * 
 * @component
 * @returns {JSX.Element} Formulaire de création de compte
 * 
 * @example
 * return (
 *   <CompteForm />
 * )
 */
function CompteForm() {
  /**
   * État local pour stocker les données du formulaire
   * @type {[Object, Function]}
   * @property {string} solde - Solde initial du compte
   * @property {string} dateCreation - Date de création du compte
   * @property {string} type - Type de compte (COURANT ou EPARGNE)
   */
  const [compte, setCompte] = useState({ 
    solde: '', 
    dateCreation: '', 
    type: 'COURANT' 
  });

  /**
   * Gestionnaire de changement des champs du formulaire
   * 
   * Met à jour l'état du composant lorsqu'un champ du formulaire est modifié
   * Utilise la syntaxe de décomposition pour préserver les autres valeurs
   * 
   * @param {Event} e - Événement de changement du champ
   */
  const handleChange = (e) => {
    setCompte({ 
      ...compte, 
      [e.target.name]: e.target.value 
    });
  };

  /**
   * Gestionnaire de soumission du formulaire
   * 
   * Envoie les données du compte à l'API via une requête POST
   * Affiche une alerte de confirmation en cas de succès
   * 
   * @param {Event} e - Événement de soumission du formulaire
   */
  const handleSubmit = (e) => {
    // Empêche le rechargement de la page lors de la soumission
    e.preventDefault();
    
    // Envoi des données à l'API REST
    axios.post(`${API_BASE_URL}/comptes`, compte)
      .then(response => {
        // Confirmation de l'ajout du compte
        alert('Compte ajouté avec succès');
        // Réinitialisation du formulaire
        setCompte({ solde: '', dateCreation: '', type: 'COURANT' });
      })
      .catch(error => {
        // Gestion des erreurs de communication avec l'API
        console.error('Erreur lors de l\'ajout du compte:', error);
        alert('Erreur lors de l\'ajout du compte');
      });
  };

  return (
    <div className="container mt-4">
      <h2>Ajouter un Compte</h2>
      
      {/* Formulaire de saisie des informations du compte */}
      <form onSubmit={handleSubmit}>
        {/* Champ de saisie du solde */}
        <div className="mb-3">
          <label className="form-label">Solde</label>
          <input 
            type="number" 
            name="solde" 
            className="form-control" 
            onChange={handleChange}
            value={compte.solde}
            placeholder="Entrez le solde initial"
            required
          />
        </div>
        
        {/* Champ de saisie de la date de création */}
        <div className="mb-3">
          <label className="form-label">Date de Création</label>
          <input 
            type="date" 
            name="dateCreation" 
            className="form-control" 
            onChange={handleChange}
            value={compte.dateCreation}
            required
          />
        </div>
        
        {/* Sélection du type de compte */}
        <div className="mb-3">
          <label className="form-label">Type</label>
          <select 
            name="type" 
            className="form-select" 
            onChange={handleChange} 
            value={compte.type}
          >
            <option value="COURANT">Courant</option>
            <option value="EPARGNE">Épargne</option>
          </select>
        </div>
        
        {/* Bouton de soumission */}
        <button type="submit" className="btn btn-primary">
          Ajouter le Compte
        </button>
      </form>
    </div>
  );
}

export default CompteForm;
