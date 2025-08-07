# 📧 Guide EmailJS - DigiBusiness

## 🎯 Objectif
Ce guide explique comment configurer et utiliser EmailJS pour recevoir :
- ✅ **Formulaires partiellement remplis** (envoi automatique toutes les 3 secondes)
- ✅ **Formulaires complets** (envoi lors de la soumission)
- ✅ **Suivi d'abandon** (envoi quand l'utilisateur quitte la page)

Tous les emails sont envoyés à la même adresse : `alloucine@gmail.com`

## 🔧 Configuration Requise

### 1. Compte EmailJS
1. Créez un compte sur [EmailJS.com](https://www.emailjs.com/)
2. Créez un **Service** (Gmail, Outlook, etc.)
3. Créez un **Template** d'email
4. Obtenez votre **Public Key**

### 2. Configuration du Fichier
Modifiez le fichier `emailjs-config.js` :

```javascript
const EMAILJS_CONFIG = {
    PUBLIC_KEY: 'votre_public_key_ici',        // Votre clé publique EmailJS
    SERVICE_ID: 'votre_service_id_ici',        // ID de votre service email
    TEMPLATE_ID: 'votre_template_id_ici',      // ID de votre template
    DESTINATION_EMAIL: 'alloucine@gmail.com'    // Email de destination
};
```

### 3. Template EmailJS Recommandé
Créez un template avec ces variables :
- `{{to_email}}` - Email de destination
- `{{subject}}` - Sujet de l'email
- `{{message}}` - Contenu du message
- `{{from_name}}` - Nom de l'expéditeur
- `{{reply_to}}` - Email de réponse

## 🚀 Fonctionnalités Implémentées

### ✨ Envoi Automatique de Données Partielles
- **Déclenchement** : 3 secondes après la dernière saisie
- **Condition** : Au moins un champ rempli
- **Fréquence** : Seulement si les données ont changé
- **Sujet** : "Inscription DigiBusiness - Données Partielles"

### ✨ Envoi de Formulaire Complet
- **Déclenchement** : Clic sur le bouton "Envoyer"
- **Validation** : Tous les champs requis remplis
- **Sujet** : "Inscription DigiBusiness - Formulaire Complet"

### ✨ Suivi d'Abandon
- **Déclenchement** : Utilisateur quitte la page
- **Condition** : Au moins un champ rempli
- **Sujet** : "Inscription DigiBusiness - Données Partielles" (statut: Abandon)

## 🔍 Tests et Diagnostic

### Test Simple
Ouvrez `test-simple-emailjs.html` dans votre navigateur pour :
- ✅ Vérifier la configuration
- ✅ Tester l'envoi d'emails
- ✅ Simuler des données partielles
- ✅ Voir les logs en temps réel

### Test Complet
Ouvrez `inscription.html` et :
1. Remplissez quelques champs
2. Attendez 3 secondes → Email partiel envoyé
3. Continuez à remplir
4. Cliquez "Envoyer" → Email complet envoyé
5. Rechargez et remplissez puis fermez l'onglet → Email d'abandon

## 🛠️ Résolution de Problèmes

### ❌ "Configuration EmailJS non trouvée"
**Cause** : Fichier `emailjs-config.js` non chargé ou mal configuré
**Solution** :
1. Vérifiez que le fichier existe
2. Vérifiez la syntaxe JavaScript
3. Assurez-vous que toutes les variables sont définies

### ❌ "Erreur 401 - Unauthorized"
**Cause** : Public Key incorrecte
**Solution** :
1. Vérifiez votre Public Key sur EmailJS.com
2. Copiez-collez exactement dans `emailjs-config.js`

### ❌ "Erreur 404 - Service/Template not found"
**Cause** : SERVICE_ID ou TEMPLATE_ID incorrect
**Solution** :
1. Vérifiez vos IDs sur EmailJS.com
2. Assurez-vous que le service et template sont actifs

### ❌ "Emails non reçus"
**Causes possibles** :
1. **Spam** : Vérifiez le dossier spam/indésirables
2. **Quota** : Vérifiez votre quota EmailJS (200 emails/mois gratuit)
3. **Template** : Vérifiez que le template est correctement configuré

### ❌ "Envoi trop fréquent"
**Cause** : Limitation EmailJS (max 1 email/seconde)
**Solution** : Le système inclut déjà une protection anti-spam

## 📊 Format des Emails Reçus

### Email de Données Partielles
```
Nouvelle saisie partielle pour DigiBusiness

Horodatage: 15/12/2024 14:30:25
Statut: En cours de saisie

=== INFORMATIONS PERSONNELLES ===
Nom complet: Jean Dupont
Âge: 35
Localité: Paris
...
```

### Email de Formulaire Complet
```
Nouvelle inscription complète pour DigiBusiness

Horodatage: 15/12/2024 14:35:10
Statut: Formulaire complet soumis

=== INFORMATIONS PERSONNELLES ===
[Toutes les données du formulaire]
...
```

## 🔒 Sécurité et Bonnes Pratiques

### ✅ Sécurité
- ✅ Utilisation de la Public Key (pas de clé secrète côté client)
- ✅ Validation côté client avant envoi
- ✅ Protection anti-spam intégrée
- ✅ Limitation de fréquence d'envoi

### ✅ Performance
- ✅ Envoi asynchrone (non-bloquant)
- ✅ Gestion d'erreurs robuste
- ✅ Logs détaillés pour le debug
- ✅ Optimisation des appels API

## 📁 Structure des Fichiers

```
DigiBusiness/
├── emailjs-config.js           # Configuration EmailJS
├── emailjs-form-handler.js     # Gestionnaire principal
├── inscription.html            # Formulaire principal
├── test-simple-emailjs.html    # Page de test
├── test-emailjs.html          # Test basique
└── README-EmailJS.md          # Ce guide
```

## 🆘 Support

Si vous rencontrez des problèmes :
1. **Testez d'abord** avec `test-simple-emailjs.html`
2. **Vérifiez la console** du navigateur (F12)
3. **Consultez les logs** EmailJS sur leur dashboard
4. **Vérifiez votre quota** EmailJS

## 📈 Améliorations Futures

- [ ] Sauvegarde locale en cas d'échec
- [ ] Interface d'administration
- [ ] Statistiques d'utilisation
- [ ] Templates d'emails personnalisables
- [ ] Intégration avec d'autres services

---

**✅ Configuration terminée !** Votre système EmailJS est maintenant opérationnel pour recevoir tous les types de formulaires sur `alloucine@gmail.com`.