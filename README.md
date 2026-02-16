# 🏨 Hôtel de France - Aix-en-Provence

Faux site vitrine et système de réservation pour un hôtel 3 étoiles avec restaurant étoilé situé à Aix-en-Provence.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

## 📋 Table des matières

- [Description](#description)
- [Fonctionnalités](#fonctionnalités)
- [Technologies](#technologies)
- [Structure des fichiers](#structure-des-fichiers)
- [Installation](#installation)
- [Utilisation](#utilisation)
- [Personnalisation](#personnalisation)
- [Licence](#licence)

---

## Description

L'**Hôtel de France** est un site web complet pour un établissement hôtelier 3 étoiles situé au cœur d'Aix-en-Provence. Le site présente les chambres, le restaurant étoilé, le spa et propose un système de réservation en ligne.

---

## Fonctionnalités

### 🏨 Présentation de l'hôtel

- Header fixe avec navigation responsive
- Hero section fullscreen avec effet parallax
- Présentation des équipements et services

### 🛏️ Chambres & Suites

- **Chambre Charme** - 180€/nuit (25m², vue jardin)
- **Chambre Prestige** - 280€/nuit (35m², balcon, vue ville)
- **La Suite** - 450€/nuit (60m², jacuzzi, terrasse)

### 🍽️ Restaurant

- "Le Clos des Arts" - Restaurant étoilé Michelin
- Cuisine provençale créative
- Menu découverte à 85€/personne

### 💆 Spa & Bien-être

- Piscine extérieure chauffée
- Spa et soins
- Hammam
- Sauna

### 📝 Système de réservation

- Sélection de dates (arrivée/départ)
- Choix du type de chambre
- Options de pension:
  - Standard (inclus)
  - Petit-déjeuner (+25€/pers)
  - Demi-pension (+65€/pers)
  - All Inclusive (+95€/pers)
- Calcul automatique du prix total
- Formulaire de contact complet
- Modal de confirmation

---

## Technologies

| Technologie      | Description                                               |
| ---------------- | --------------------------------------------------------- |
| **HTML5**        | Structure sémantique du site                              |
| **CSS3**         | Design responsive, animations, flexbox, grid              |
| **JavaScript**   | Interactivité, système de réservation                     |
| **Font Awesome** | Icônes                                                    |
| **Google Fonts** | Typographies (Playfair Display, Lato, Cormorant Garamond) |
| **Unsplash**     | Images de haute qualité                                   |

---

## Structure des fichiers

```
Hôtel de France/
├── index.html          # Page principale
├── styles.css          # Feuille de styles
├── script.js           # JavaScript (réservation, animations)
├── SPEC.md            # Spécifications techniques
└── README.md          # Ce fichier
```

---

## Installation

1. **Clonez ou téléchargez** ce repository
2. Ouvrez le dossier `Hôtel de France`
3. Double-cliquez sur `index.html` pour ouvrir dans votre navigateur

```bash
# Ou utilisez un serveur local
cd "Hôtel de France"
python -m http.server 8000
# Puis ouvrez http://localhost:8000
```

---

## Utilisation

### Navigation

- Utilisez le menu en haut pour naviguer entre les sections
- Le bouton "Réserver" scrolle directement vers le formulaire

### Réservation

1. Sélectionnez vos dates d'arrivée et de départ
2. Choisissez le type de chambre
3. Sélectionnez le nombre de personnes
4. Ajoutez une option de pension (optionnel)
5. Remplissez vos coordonnées
6. Cliquez sur "Confirmer la réservation"
7. Recevez la confirmation par modal

### Mobile

- Le menu se transforme en menu burger
- Le design s'adapte automatiquement aux petits écrans

---

## Personnalisation

### Modifier les prix

Dans `index.html`, recherchez les sections suivantes:

```html
<!-- Chambres -->
<option value="charme" data-price="180">Chambre Charme - 180€/nuit</option>
```

### Modifier les images

Remplacez les URLs Unsplash par vos propres images:

```html
<img src="votre-image.jpg" alt="Description" />
```

### Couleurs

Dans `styles.css`, modifiez les variables CSS:

```css
:root {
  --primary: #1a1a2e; /* Bleu nuit */
  --secondary: #c9a227; /* Or royal */
}
```

---

## Capture d'écran

Le site comprend:

- ✅ Design luxueux et elegant
- ✅ Images de chambres haut de gamme
- ✅ Section restaurant avec badge Michelin
- ✅ Carrousel spa avec icônes
- ✅ Formulaire de réservation complet
- ✅ Responsive sur tous les appareils

---

## Navigation du site

```
Accueil
    ↓
Chambres (Charme, Prestige, Suite)
    ↓
Restaurant (Le Clos des Arts)
    ↓
Spa (Piscine, Hammam, Sauna)
    ↓
Réservation
    ↓
Contact
```

---

## Auteur

Créé pour l'Hôtel de France - Aix-en-Provence

---

## Licence

Ce projet est propriété de l'Hôtel de France. Tous droits réservés.
