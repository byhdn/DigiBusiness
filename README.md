# DigiBusiness - Formation Numérique

Un projet de formation numérique pour les femmes entrepreneures, développé dans le cadre du programme DigiFemmes.

## Description

Ce projet comprend :
- Un site web de présentation de la formation
- Un formulaire d'inscription avec intégration EmailJS
- Un système de suivi automatique des formulaires partiellement remplis
- Une interface responsive et moderne

## Fonctionnalités

### Site Web
- Page d'accueil avec présentation de la formation
- Page syllabus détaillant le contenu pédagogique
- Formulaire d'inscription complet
- Design responsive adapté à tous les appareils

### Intégration EmailJS
- Envoi automatique des formulaires partiellement remplis toutes les 3 secondes
- Envoi des formulaires complets lors de la soumission
- Suivi des abandons de formulaire
- Tous les emails sont envoyés à : alloucine@gmail.com

## Structure du Projet

```
DigiBusiness/
├── index.html              # Page d'accueil
├── inscription.html        # Formulaire d'inscription
├── syllabus.html          # Programme de formation
├── style.css              # Styles principaux
├── form.css               # Styles du formulaire
├── syllabus.css           # Styles du syllabus
├── script.js              # Scripts principaux
├── emailjs-config.js      # Configuration EmailJS
├── emailjs-form-handler.js # Gestionnaire de formulaires EmailJS
├── README-EmailJS.md      # Documentation EmailJS détaillée
├── test-*.html            # Fichiers de test EmailJS
└── diagnostic-emailjs.html # Outil de diagnostic
```

## Installation et Configuration

1. Cloner le repository
```bash
git clone https://github.com/alloucine/DigiBusiness.git
cd DigiBusiness
```

2. Configurer EmailJS (voir README-EmailJS.md)
3. Ouvrir index.html dans un navigateur

## Technologies Utilisées

- HTML5
- CSS3
- JavaScript (Vanilla)
- EmailJS pour l'envoi d'emails
- Design responsive

## Configuration EmailJS

Voir le fichier `README-EmailJS.md` pour une configuration détaillée d'EmailJS.

## Démo

Pour tester le projet :
1. Ouvrez `index.html` dans votre navigateur
2. Naviguez vers le formulaire d'inscription
3. Utilisez `test-simple-emailjs.html` pour tester la configuration EmailJS
4. Utilisez `diagnostic-emailjs.html` pour diagnostiquer les problèmes

## Auteur

Développé pour le programme DigiFemmes  
Contact : alloucine@gmail.com

## Licence

Ce projet est développé dans le cadre du programme DigiFemmes.# DigiBusiness
