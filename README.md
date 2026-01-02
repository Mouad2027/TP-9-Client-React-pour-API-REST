# 💼 Compte Client - Système de Gestion de Comptes Bancaires

![React](./images/react.png)

Une application web moderne pour la gestion de comptes bancaires clients, développée avec **React** et **Bootstrap**. Cette application offre une interface intuitive pour créer et consulter des comptes clients avec synchronisation des données en temps réel.

## 👨‍💻 Auteur

**Goaichi Mouad**  
GitHub: [https://github.com/Mouad202](https://github.com/Mouad202)

## 📋 Table des Matières

- [Fonctionnalités](#fonctionnalités)
- [Technologies Utilisées](#technologies-utilisées)
- [Structure du Projet](#structure-du-projet)
- [Installation](#installation)
- [Configuration](#configuration)
- [Scripts Disponibles](#scripts-disponibles)
- [Dépannage](#dépannage)

## ✨ Fonctionnalités

- ➕ Création de nouveaux comptes bancaires (Courant/Épargne)
- 📊 Affichage de la liste des comptes en temps réel
- 💰 Gestion des soldes et dates de création
- 🔄 Synchronisation automatique avec l'API REST
- 📱 Interface responsive avec Bootstrap

## 🛠️ Technologies Utilisées

- **React** 19.2.0 - Framework JavaScript pour l'interface utilisateur
- **Bootstrap** 5.3.8 - Framework CSS pour le design responsive
- **Axios** 1.13.1 - Client HTTP pour les appels API
- **React Scripts** 5.0.1 - Configuration et scripts de build

## 📁 Structure du Projet

```
compte-client/
├── public/              # Fichiers statiques
├── src/
│   ├── components/      # Composants React
│   │   ├── CompteForm.js    # Formulaire d'ajout de compte
│   │   └── CompteList.js    # Liste des comptes
│   ├── App.js          # Composant principal
│   ├── config.js       # Configuration API
│   └── index.js        # Point d'entrée
├── package.json        # Dépendances et scripts
└── README.md          # Documentation
```

## 🚀 Installation

1. **Cloner le dépôt**
```bash
git clone https://github.com/Mouad202/compte-client.git
cd compte-client
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Configurer l'API**
Modifier le fichier `src/config.js` avec l'URL de votre API :
```javascript
const API_BASE_URL = 'http://localhost:8082/api';
export default API_BASE_URL;
```

4. **Démarrer l'application**
```bash
npm start
```

L'application sera accessible sur [http://localhost:3000](http://localhost:3000)

## ⚙️ Configuration

### Configuration de l'API (src/config.js)

```javascript
// URL de base de l'API REST
const API_BASE_URL = 'http://localhost:8082/api';
export default API_BASE_URL;
```

Modifiez cette URL selon votre environnement de développement ou de production.

## 📜 Scripts Disponibles

Dans le répertoire du projet, vous pouvez exécuter :

### `npm start`
Lance l'application en mode développement.  
Ouvre [http://localhost:3000](http://localhost:3000) dans votre navigateur.

### `npm test`
Lance les tests en mode interactif.

### `npm run build`
Crée une version optimisée pour la production dans le dossier `build`.

### `npm run eject`
**Note: cette opération est irréversible!**  
Permet d'accéder à la configuration complète de webpack et babel.

## 🔧 Dépannage

### L'application ne démarre pas
```bash
# Supprimer node_modules et réinstaller
rm -rf node_modules
npm install
npm start
```

### Erreurs de connexion API
- Vérifiez que l'API backend est bien démarrée
- Vérifiez l'URL dans `src/config.js`
- Vérifiez les CORS sur le serveur backend

### Problèmes de build
```bash
# Nettoyer le cache et rebuilder
npm run build
```

## 📝 Utilisation

1. **Ajouter un compte** : Remplissez le formulaire avec le solde, la date et le type de compte
2. **Visualiser les comptes** : La liste se met à jour automatiquement après chaque ajout
3. **Types de comptes** : Choisissez entre Compte Courant ou Compte Épargne

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou à soumettre une pull request.

## 📄 Licence

Ce projet est un projet éducatif développé dans le cadre d'un travail pratique.

## 📞 Contact

Pour toute question ou suggestion :
- GitHub: [@Mouad202](https://github.com/Mouad202)

---

**Développé avec ❤️ par Goaichi Mouad en utilisant React**
