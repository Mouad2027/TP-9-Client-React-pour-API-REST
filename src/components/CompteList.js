/**
 * Composant d'affichage de la liste des comptes bancaires
 * 
 * @file CompteList.js
 * @description Composant React qui récupère et affiche la liste de tous les comptes bancaires
 * @author Goaichi Mouad
 * @version 1.0.0
 */

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_BASE_URL from '../config';

/**
 * Composant CompteList - Affichage de la liste des comptes bancaires
 * 
 * Ce composant récupère automatiquement la liste des comptes depuis l'API
 * lors de son montage et affiche les données dans un tableau Bootstrap
 * 
 * @component
 * @returns {JSX.Element} Tableau contenant la liste des comptes
 * 
 * @example
 * return (
 *   <CompteList />
 * )
 */
function CompteList() {
  /**
   * État local pour stocker la liste des comptes récupérés depuis l'API
   * @type {[Array, Function]}
   */
  const [comptes, setComptes] = useState([]);

  /**
   * État local pour gérer l'état de chargement
   * @type {[boolean, Function]}
   */
  const [loading, setLoading] = useState(true);

  /**
   * Hook useEffect - Récupération des comptes au montage du composant
   * 
   * Effectue un appel GET à l'API REST pour récupérer tous les comptes
   * S'exécute une seule fois au montage du composant (tableau de dépendances vide)
   */
  useEffect(() => {
    /**
     * Fonction asynchrone pour récupérer les comptes depuis l'API
     */
    const fetchComptes = () => {
      axios.get(`${API_BASE_URL}/comptes`)
        .then(response => {
          // Mise à jour de l'état avec les données récupérées
          setComptes(response.data);
          setLoading(false);
        })
        .catch(error => {
          // Gestion des erreurs de communication avec l'API
          console.error('Erreur lors de la récupération des comptes:', error);
          setLoading(false);
        });
    };

    fetchComptes();
  }, []); // Tableau de dépendances vide = exécution unique au montage

  return (
    <div className="container mt-4">
      <h2>Liste des Comptes</h2>
      
      {/* Affichage d'un message de chargement */}
      {loading ? (
        <p>Chargement des comptes...</p>
      ) : (
        /* Tableau Bootstrap pour afficher les comptes */
        <table className="table table-bordered table-striped table-hover">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Solde</th>
              <th>Date de Création</th>
              <th>Type</th>
            </tr>
          </thead>
          <tbody>
            {/* Vérification si des comptes existent */}
            {comptes.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center">
                  Aucun compte disponible
                </td>
              </tr>
            ) : (
              /* Mapping des comptes pour créer les lignes du tableau */
              comptes.map(compte => (
                <tr key={compte.id}>
                  <td>{compte.id}</td>
                  <td>{compte.solde} €</td>
                  <td>{compte.dateCreation}</td>
                  <td>
                    <span className={`badge ${compte.type === 'COURANT' ? 'bg-primary' : 'bg-success'}`}>
                      {compte.type}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default CompteList;
