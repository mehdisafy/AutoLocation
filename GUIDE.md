# AutoLocation - Site de Location de Voiture

Un site web professionnel de location de voiture développé avec HTML, CSS, JavaScript vanilla et Node.js.

## Caractéristiques

- **Interface moderne et responsive** - Fonctionne parfaitement sur mobile, tablette et desktop
- **Catalogue de véhicules** - Affichage et filtrage de tous les véhicules disponibles
- **Système de recherche** - Recherche par lieu et dates
- **API RESTful** - Backend Node.js avec Express
- **Design professionnel** - Interface épurée avec une palette de couleurs sobre

## Technologies utilisées

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Node.js, Express
- **Styling**: CSS pur (pas de framework)
- **Architecture**: API REST

## Structure du projet

```
├── public/
│   ├── index.html          # Page d'accueil
│   ├── cars.html           # Page catalogue véhicules
│   ├── styles/
│   │   └── main.css        # Styles CSS
│   ├── scripts/
│   │   ├── main.js         # JavaScript page d'accueil
│   │   └── cars.js         # JavaScript page véhicules
│   └── *.jpg               # Images des véhicules
├── server.js               # Serveur Node.js + API
├── package.json
└── README.md
```

## Installation

### Prérequis

- Node.js (version 14 ou supérieure)
- npm (installé avec Node.js)

### Étapes d'installation

1. **Installer les dépendances**
```bash
npm install
```

2. **Lancer le serveur**
```bash
npm start
```

3. **Ouvrir dans le navigateur**
```
http://localhost:3000
```

Le serveur démarre sur le port 3000 par défaut.

## API Endpoints

### Véhicules

- `GET /api/cars` - Récupérer tous les véhicules
  - Query params: `category`, `transmission`, `maxPrice`, `limit`
- `GET /api/cars/:id` - Récupérer un véhicule spécifique

### Réservations

- `POST /api/reservations` - Créer une réservation
  - Body: `{ carId, customerName, customerEmail, startDate, endDate }`
- `GET /api/reservations` - Récupérer toutes les réservations
- `GET /api/reservations/:id` - Récupérer une réservation spécifique

## Exemples d'utilisation de l'API

### Récupérer tous les véhicules SUV
```bash
curl http://localhost:3000/api/cars?category=SUV
```

### Créer une réservation
```bash
curl -X POST http://localhost:3000/api/reservations \
  -H "Content-Type: application/json" \
  -d '{
    "carId": 1,
    "customerName": "Jean Dupont",
    "customerEmail": "jean@example.com",
    "startDate": "2025-01-15T10:00:00Z",
    "endDate": "2025-01-22T10:00:00Z"
  }'
```

## Fonctionnalités

### Page d'accueil (index.html)
- Hero section avec formulaire de recherche
- Section avantages (4 features principales)
- Affichage des véhicules populaires
- Call-to-action
- Footer complet

### Page véhicules (cars.html)
- Catalogue complet de tous les véhicules
- Filtres par catégorie, transmission et prix
- Cards détaillées pour chaque véhicule
- Bouton de réservation

### Serveur Node.js (server.js)
- API REST complète
- Base de données en mémoire (peut être remplacée par une vraie DB)
- Gestion des CORS
- Serving des fichiers statiques

## Personnalisation

### Ajouter des véhicules

Modifier le tableau `cars` dans `server.js`:

```javascript
const cars = [
  {
    id: 10,
    name: "Nouveau véhicule",
    category: "SUV",
    price: 80,
    image: "/image.jpg",
    passengers: 5,
    luggage: 4,
    transmission: "Automatique"
  },
  // ...
]
```

### Modifier les couleurs

Modifier les variables CSS dans `public/styles/main.css`:

```css
:root {
  --color-primary: #1a1a1a;
  --color-accent: #3b82f6;
  /* ... */
}
```

## Production

Pour déployer en production:

1. Utiliser une vraie base de données (MongoDB, PostgreSQL, etc.)
2. Ajouter l'authentification utilisateur
3. Implémenter un système de paiement
4. Ajouter la validation des formulaires côté serveur
5. Configurer HTTPS
6. Utiliser des variables d'environnement pour la configuration

## Support

Pour toute question ou problème, contactez: contact@autolocation.fr

## Licence

MIT
