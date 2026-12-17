# Location de voitures

**Node.js · Express · JavaScript**

Catalogue automobile avec fiches de véhicules et prise de réservations.

## Démarrage local

Installer Node.js et npm puis exécuter les commandes à la racine. Ouvrir [le catalogue](http://localhost:3000/cars.html).

```sh
npm install
node server.js
```

## Repères pour la prise en main

Consulter `GET /api/cars` puis retrouver un véhicule avec `GET /api/cars/:id`. Les réservations envoyées à `POST /api/reservations` sont conservées en mémoire et disparaissent au redémarrage.
