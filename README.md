# FloraDesk — Gestion de Pépinière & Météo Agricole

## Présentation

FloraDesk est une application web de gestion de pépinière qui permet de gérer un inventaire de plantes et de consulter les conditions météorologiques d'une ville.

Le projet est développé avec HTML, CSS et JavaScript Vanilla, sans framework.

## Fonctionnalités

### 1. Tableau de bord
- Affichage du nombre total de références.
- Calcul de la quantité totale des plantes.
- Calcul de la valeur totale du stock en DH.
- Mise à jour automatique des statistiques après les opérations sur les plantes.

### 2. Gestion de l'inventaire
- Affichage des plantes sous forme de cartes.
- Ajout d'une nouvelle plante.
- Modification des informations d'une plante.
- Suppression d'une plante avec confirmation.
- Affichage d'une alerte « Stock critique » lorsque la quantité est inférieure ou égale à 5.

### 3. Recherche, filtrage et tri
- Recherche par nom commun ou nom scientifique.
- Filtrage par catégorie.
- Tri par nom (A-Z et Z-A).
- Tri par prix (croissant et décroissant).
- Tri par quantité (croissant).

### 4. Météo agricole
- Recherche météorologique par nom de ville.
- Récupération de la température et de la vitesse du vent.
- Affichage de conseils simples pour l'entretien des plantes selon les conditions météorologiques.
- Gestion des erreurs et affichage d'un message de chargement.
- Affichage du niveau des précipitations en millimètres.

## Technologies utilisées

- **HTML5** : structure de l'application.
- **CSS3** : mise en forme et design responsive.
- **JavaScript Vanilla (ES6)** : logique et interactions.
- **JSON** : stockage initial des données des plantes.
- **Fetch API** : récupération des données.
- **Open-Meteo API** : géolocalisation et données météorologiques.
- **Git & GitHub** : gestion de versions et hébergement du code.

## APIs utilisées

FloraDesk utilise les services gratuits d'Open-Meteo :

- Géocodage : https://geocoding-api.open-meteo.com/
- Prévisions météorologiques : https://api.open-meteo.com/

Aucune clé API n'est nécessaire.

## Installation et lancement

1. Cloner le dépôt GitHub :

   ```bash
   git clone https://github.com/walidmarzak007/FloraDesk.git
   ```

2. Ouvrir le dossier du projet dans Visual Studio Code.

3. Lancer le fichier `index.html` avec l'extension **Live Server**.

4. Ouvrir l'application dans le navigateur.

## Structure du projet

```text
FloraDesk/
│
├── index.html
├── README.md
│
├── css/
│   └── style.css
│
├── data/
│   └── plants.json
│
└── js/
    ├── main.js
    ├── plants.js
    └── weather.js
```

## Remarque

Les modifications de l'inventaire (ajout, modification et suppression) sont actuellement conservées en mémoire pendant l'utilisation de l'application. Elles ne sont pas sauvegardées après le rechargement de la page.

## Auteur

Projet pédagogique réalisé dans le cadre de la formation YouCode.

**Dépôt GitHub :** https://github.com/walidmarzak007/FloraDesk