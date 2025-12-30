# simpelAPI

Petite API REST en Express (v5) avec persistance MySQL via Sequelize.

## 🚀 Prérequis
- Node.js (>= 14)
- MySQL en local (ou accessible depuis la machine)

## Installation
1. Cloner le dépôt et installer les dépendances :

```bash
npm install
```

2. (Optionnel) Installer `nodemon` globalement ou utiliser `npx nodemon` pour le développement :

```bash
npx nodemon server.js
```

## Configuration de la base de données
- Par défaut, la configuration utilisée est dans `creationDB.js` :
  - Base : `api_recette`
  - Utilisateur : `root`
  - Mot de passe : `password`
  - Hôte : `localhost`

- Pour créer / synchroniser les tables (modèles définis dans `creationDB.js`) :

```bash
node creationDB.js
```

> Remarque : Il n'y a pas encore de `.env` dans le projet — adaptez `creationDB.js` ou créez un `.env` et centralisez la configuration si besoin.

## Démarrer l'API
```bash
node server.js
# ou en dev
npx nodemon server.js
```
La variable de port est `process.env.PORT || 3000`.

## Routes principales
Les routes sont montées via `app.js` : `app.use('/api/users', userRoutes)`.

- GET `/api/users/`
  - Contrôleur : `controller/users.js` → `getUsers`
  - Actuellement retourne un exemple (non persistant).

- POST `/api/users/inscription`
  - Middleware de validation : `middelware/model/user.js` (Joi)
  - Contrôleur : `controller/users.js` → `userInscription` (actuellement affiche `req.body` dans la console)

### Exemple de requêtes
- Inscription (POST) :

```bash
curl -X POST http://localhost:3000/api/users/inscription \
  -H "Content-Type: application/json" \
  -d '{"firstName":"Bob","lastName":"Martin","email":"bob@example.com","password":"abc123"}'
```
- Récupérer utilisateurs (GET) :

```bash
curl http://localhost:3000/api/users/
```

> Validation : si la payload ne respecte pas le schéma Joi défini dans `middelware/model/user.js`, la requête renverra `400` et un message d'erreur de Joi.

## Fichiers importants
- `server.js` — point d'entrée serveur
- `app.js` — configuration Express et montage des routes
- `route/users.js` — définition des routes
- `controller/users.js` — logique métier (à compléter)
- `creationDB.js` — définition des modèles Sequelize et synchronisation
- `middelware/model/user.js` — validation Joi pour l'inscription
- `middelware/connexion.js` — placeholder de connexion Sequelize (non utilisé, contient `await` au top-level)

## Pièges & notes spécifiques
- Le dossier `middelware` est orthographié ainsi (non standard) → respecter ce chemin lors des imports.
- Les modèles sont définis dans `creationDB.js` (pas de dossier `models/` séparé pour l'instant).
- `middelware/connexion.js` contient un `await` top-level et n'est pas importé ailleurs — c'est un bon candidat pour être corrigé ou supprimé.
- `controller/users.js` n'envoie pas encore de réponses HTTP finales (il log seulement `req.body`).

## Améliorations recommandées
- Ajouter un fichier `.env` et centraliser la configuration DB
- Extraire les modèles dans un dossier `models/` et centraliser la connexion Sequelize
- Ajouter des scripts npm :
  - `"dev": "nodemon server.js"`
  - `"start": "node server.js"`
- Implémenter des réponses HTTP complètes dans les contrôleurs et des tests d'intégration pour les routes
