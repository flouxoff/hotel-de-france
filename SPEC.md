# Hôtel de France - Aix-en-Provence

## Spécification Technique du Site Web

### 1. Project Overview

- **Nom du projet**: Hôtel de France - Site Vitrine & Réservation
- **Type**: Site web hôtelier avec système de réservation
- **Fonctionnalité principale**: Présentation luxueuse d'un hôtel 3 étoiles avec réservation en ligne
- **Cible**: Voyageurs d'affaires et touristes recherchant un hébergement haut de gamme à Aix-en-Provence

### 2. UI/UX Specification

#### Layout Structure

- **Header**: Navigation fixe avec logo, menu burger sur mobile
- **Hero Section**: Image plein écran avec overlay et CTA de réservation
- **Sections**: Chambres, Restaurant, Spa & Bien-être, Équipements, Réservation, Contact
- **Footer**: Coordonnées, liens rapides, réseaux sociaux, mentions légales

#### Responsive Breakpoints

- Mobile: < 768px
- Tablette: 768px - 1024px
- Desktop: > 1024px

#### Color Palette

- **Primary**: #1a1a2e (Bleu nuit profond)
- **Secondary**: #c9a227 (Or royal)
- **Accent**: #f4f4f4 (Crème clair)
- **Text**: #2c2c2c (Gris foncé)
- **Light**: #ffffff (Blanc)
- **Background**: #0f0f1a (Très sombre)

#### Typography

- **Headings**: "Playfair Display" (serif, élégant)
- **Body**: "Lato" (sans-serif, lisible)
- **Accent**: "Cormorant Garamond" (pour les prix et éléments luxe)

#### Visual Effects

- Parallax sur les images hero
- Animations fade-in au scroll
- Effet hover sur les cartes de chambres
- Transitions douces (0.4s ease)
- Ombres portées subtiles

### 3. Sections & Components

#### Header

- Logo "Hôtel de France" stylisé
- Navigation: Accueil, Chambres, Restaurant, Spa, Réserver
- Bouton CTA "Réserver maintenant"

#### Hero Section

- Image de façade ou piscine en fullscreen
- Titre: "L'Art de Vivre à Aix-en-Provence"
- Sous-titre: "Hôtel 3★ & Restaurant Étoilé"
- Bouton de réservation flottant

#### Chambres (3 types)

1. **Chambre Charme** - 180€/nuit
   - 25m², lit queen, vue jardin
2. **Chambre Prestige** - 280€/nuit
   - 35m², lit king, balcon, vue ville
3. **Suite** - 450€/nuit
   - 60m², suite separate, terrasse, jacuzzi

#### Restaurant "Le Clos des Arts"

- Cuisine provençale étoilée
- Menu découverte, cartes saisonnières
- Terrasse ombragée

#### Spa & Bien-être

- Spa avec soins
- Hammam
- Piscine extérieure chauffée
- Sauna

#### Options de réservation

- Petit-déjeuner: +25€/pers
- Demi-pension: +65€/pers
- All-inclusive: +95€/pers

#### Système de réservation

- Date d'arrivée et départ
- Nombre de personnes
- Type de chambre
- Options (petit-déj, pension)
- Calcul automatique du prix
- Formulaire de contact
- Confirmation simulée

### 4. Technical Implementation

#### Technologies

- HTML5
- CSS3 (flexbox, grid, animations)
- JavaScript (vanilla)
- Images: Unsplash (placeholders luxe)

#### Structure des fichiers

- index.html
- styles.css
- script.js
- SPEC.md (ce fichier)

### 5. Acceptance Criteria

- [ ] Site responsive sur tous les écrans
- [ ] Navigation fluide
- [ ] Système de réservation fonctionnel avec calcul de prix
- [ ] Images de qualité luxe
- [ ] Animations fluides
- [ ] Formulaire de contact opérationnel
- [ ] Esthétique cohérente et haut de gamme
