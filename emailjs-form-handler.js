/**
 * EmailJS Form Handler pour DigiBusiness
 * Gère l'envoi automatique des formulaires partiels et complets
 * Version améliorée avec gestion d'erreurs et debugging
 */

class EmailJSFormHandler {
    constructor(config) {
        this.config = config;
        this.lastSentData = '';
        this.trackingTimer = null;
        this.isInitialized = false;
        this.debugMode = true; // Activer pour voir les logs
        
        this.init();
    }
    
    // Fonction de logging
    log(message, type = 'info') {
        if (this.debugMode) {
            const timestamp = new Date().toLocaleTimeString();
            console.log(`[${timestamp}] EmailJS ${type.toUpperCase()}: ${message}`);
        }
    }
    
    // Initialisation
    async init() {
        try {
            // Vérifier que EmailJS est chargé
            if (typeof emailjs === 'undefined') {
                throw new Error('EmailJS n\'est pas chargé');
            }
            
            // Vérifier la configuration
            if (!this.validateConfig()) {
                throw new Error('Configuration EmailJS invalide');
            }
            
            // Initialiser EmailJS
            emailjs.init(this.config.PUBLIC_KEY);
            this.isInitialized = true;
            this.log('EmailJS initialisé avec succès', 'success');
            
            // Démarrer le tracking du formulaire
            this.setupFormTracking();
            
        } catch (error) {
            this.log(`Erreur d'initialisation: ${error.message}`, 'error');
            console.error('EmailJS Handler Error:', error);
        }
    }
    
    // Validation de la configuration
    validateConfig() {
        const required = ['PUBLIC_KEY', 'SERVICE_ID', 'TEMPLATE_ID', 'DESTINATION_EMAIL'];
        
        for (const key of required) {
            if (!this.config[key] || this.config[key].trim() === '') {
                this.log(`Configuration manquante: ${key}`, 'error');
                return false;
            }
            
            // Vérifier que ce ne sont pas les valeurs par défaut
            if (this.config[key].includes('votre_') || this.config[key].includes('YOUR_')) {
                this.log(`Configuration non mise à jour: ${key}`, 'error');
                return false;
            }
        }
        
        this.log('Configuration validée', 'success');
        return true;
    }
    
    // Configuration du tracking du formulaire
    setupFormTracking() {
        const form = document.querySelector('.kyc-form');
        if (!form) {
            this.log('Formulaire .kyc-form non trouvé', 'error');
            return;
        }
        
        const formElements = form.querySelectorAll('input, select, textarea');
        this.log(`Tracking configuré sur ${formElements.length} éléments`, 'info');
        
        // Écouter les changements sur tous les champs
        formElements.forEach(element => {
            // Événement input pour les saisies en temps réel
            element.addEventListener('input', () => {
                this.schedulePartialSend(3000); // 3 secondes après la dernière saisie
            });
            
            // Événement change pour les sélections
            element.addEventListener('change', () => {
                this.schedulePartialSend(1000); // 1 seconde pour les sélections
            });
        });
        
        // Gestion de la soumission complète
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleCompleteSubmission();
        });
        
        // Tracking de sortie de page
        window.addEventListener('beforeunload', () => {
            this.handlePageExit();
        });
        
        // Tracking de visibilité de la page (quand l'utilisateur change d'onglet)
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.handlePageExit();
            }
        });
    }
    
    // Programmer l'envoi partiel
    schedulePartialSend(delay) {
        clearTimeout(this.trackingTimer);
        this.trackingTimer = setTimeout(() => {
            this.sendPartialData();
        }, delay);
    }
    
    // Collecter les données du formulaire
    collectFormData() {
        const form = document.querySelector('.kyc-form');
        if (!form) return {};
        
        const formElements = form.querySelectorAll('input, select, textarea');
        const data = {
            timestamp: new Date().toLocaleString('fr-FR'),
            status: 'En cours de saisie'
        };
        
        formElements.forEach(element => {
            const name = element.name;
            const value = element.value ? element.value.trim() : '';
            
            if (element.type === 'checkbox') {
                if (element.checked) {
                    if (!data[name]) data[name] = [];
                    if (Array.isArray(data[name])) {
                        data[name].push(value);
                    } else {
                        data[name] = [data[name], value];
                    }
                }
            } else if (element.type === 'radio') {
                if (element.checked) {
                    data[name] = value;
                }
            } else if (value !== '') {
                data[name] = value;
            }
        });
        
        return data;
    }
    
    // Formater les données pour l'email
    formatEmailContent(data, isComplete = false) {
        let content = `Nouvelle ${isComplete ? 'inscription complète' : 'saisie partielle'} pour DigiBusiness\n\n`;
        content += `Horodatage: ${data.timestamp}\n`;
        content += `Statut: ${data.status}\n\n`;
        
        // Informations personnelles
        content += '=== INFORMATIONS PERSONNELLES ===\n';
        const personalFields = {
            'nom-complet': 'Nom complet',
            'age': 'Âge',
            'localite': 'Localité',
            'contact': 'Contact',
            'email': 'Email',
            'langues': 'Langues',
            'niveau-scolaire': 'Niveau scolaire',
            'formation-digifemmes': 'Formation DigiFemmes précédente',
            'precision-formation': 'Précision formation'
        };
        
        for (const [key, label] of Object.entries(personalFields)) {
            if (data[key]) {
                content += `${label}: ${data[key]}\n`;
            }
        }
        
        // Informations activité
        content += '\n=== INFORMATIONS ACTIVITÉ ===\n';
        const activityFields = {
            'nom-activite': 'Nom activité',
            'statut-activite': 'Statut',
            'secteur-activite': 'Secteur',
            'secteur-autre-precision': 'Secteur (précision)',
            'page-pro': 'Page pro existante',
            'liens-reseaux': 'Liens réseaux',
            'whatsapp-business': 'WhatsApp Business',
            'catalogue-whatsapp': 'Catalogue WhatsApp',
            'site-internet': 'Site internet',
            'lien-site': 'Lien site',
            'description-produits': 'Description produits'
        };
        
        for (const [key, label] of Object.entries(activityFields)) {
            if (data[key]) {
                content += `${label}: ${data[key]}\n`;
            }
        }
        
        // Objectifs et attentes
        content += '\n=== OBJECTIFS ET ATTENTES ===\n';
        if (data['objectifs[]']) {
            const objectifs = Array.isArray(data['objectifs[]']) ? data['objectifs[]'] : [data['objectifs[]']];
            content += `Objectifs: ${objectifs.join(', ')}\n`;
        }
        
        const expectationFields = {
            'objectif-autre-precision': 'Autre objectif',
            'blocages': 'Blocages',
            'disponibilite': 'Disponibilité',
            'autorisation-contact': 'Autorisation contact',
            'source-decouverte': 'Source découverte'
        };
        
        for (const [key, label] of Object.entries(expectationFields)) {
            if (data[key]) {
                content += `${label}: ${data[key]}\n`;
            }
        }
        
        if (data['acces[]']) {
            const acces = Array.isArray(data['acces[]']) ? data['acces[]'] : [data['acces[]']];
            content += `Accès matériel: ${acces.join(', ')}\n`;
        }
        
        return content;
    }
    
    // Envoyer les données par email
    async sendEmail(data, isComplete = false) {
        if (!this.isInitialized) {
            this.log('EmailJS non initialisé', 'error');
            return false;
        }
        
        try {
            const subject = isComplete ? 
                `[COMPLET] Inscription DigiBusiness - ${data['nom-complet'] || 'Nouveau candidat'}` : 
                `[PARTIEL] Données DigiBusiness - ${new Date().toLocaleTimeString()}`;
            
            const emailContent = this.formatEmailContent(data, isComplete);
            
            const templateParams = {
                to_email: this.config.DESTINATION_EMAIL,
                subject: subject,
                message: emailContent,
                from_name: data['nom-complet'] || 'Candidat DigiBusiness',
                reply_to: data.email || data.contact || 'noreply@digibusiness.com'
            };
            
            this.log(`Envoi email ${isComplete ? 'complet' : 'partiel'}...`, 'info');
            
            const response = await emailjs.send(
                this.config.SERVICE_ID, 
                this.config.TEMPLATE_ID, 
                templateParams
            );
            
            this.log(`Email envoyé avec succès: ${response.status}`, 'success');
            return true;
            
        } catch (error) {
            this.log(`Erreur envoi email: ${error.text || error.message}`, 'error');
            console.error('EmailJS Send Error:', error);
            return false;
        }
    }
    
    // Envoyer les données partielles
    async sendPartialData() {
        const currentData = this.collectFormData();
        const currentDataString = JSON.stringify(currentData);
        
        // Vérifier s'il y a des données significatives (plus que timestamp et status)
        const significantFields = Object.keys(currentData).filter(
            key => key !== 'timestamp' && key !== 'status' && currentData[key]
        );
        
        if (significantFields.length === 0) {
            this.log('Aucune donnée significative à envoyer', 'info');
            return;
        }
        
        // Envoyer seulement si les données ont changé
        if (currentDataString !== this.lastSentData) {
            this.log(`Envoi de ${significantFields.length} champs remplis`, 'info');
            
            const success = await this.sendEmail(currentData, false);
            if (success) {
                this.lastSentData = currentDataString;
            }
        } else {
            this.log('Données inchangées, pas d\'envoi', 'info');
        }
    }
    
    // Gérer la soumission complète
    async handleCompleteSubmission() {
        const completeData = this.collectFormData();
        completeData.status = 'Formulaire complet soumis';
        
        this.log('Soumission complète du formulaire', 'info');
        
        const success = await this.sendEmail(completeData, true);
        
        if (success) {
            // Afficher un message de confirmation
            this.showSuccessMessage();
        } else {
            this.showErrorMessage();
        }
    }
    
    // Gérer la sortie de page
    async handlePageExit() {
        const finalData = this.collectFormData();
        
        // Vérifier s'il y a des données significatives
        const significantFields = Object.keys(finalData).filter(
            key => key !== 'timestamp' && key !== 'status' && finalData[key]
        );
        
        if (significantFields.length > 0) {
            finalData.status = 'Abandon de formulaire';
            this.log('Détection d\'abandon de formulaire', 'warning');
            
            // Envoi synchrone pour la sortie de page
            try {
                const subject = `[ABANDON] Formulaire DigiBusiness - ${new Date().toLocaleTimeString()}`;
                const emailContent = this.formatEmailContent(finalData, false);
                
                const templateParams = {
                    to_email: this.config.DESTINATION_EMAIL,
                    subject: subject,
                    message: emailContent,
                    from_name: finalData['nom-complet'] || 'Candidat DigiBusiness',
                    reply_to: finalData.email || finalData.contact || 'noreply@digibusiness.com'
                };
                
                // Utiliser sendBeacon si disponible (plus fiable pour beforeunload)
                if (navigator.sendBeacon) {
                    // Note: sendBeacon nécessiterait un endpoint serveur
                    // Pour l'instant, on utilise EmailJS de manière synchrone
                }
                
                // Envoi EmailJS (peut ne pas fonctionner dans beforeunload)
                emailjs.send(this.config.SERVICE_ID, this.config.TEMPLATE_ID, templateParams);
                
            } catch (error) {
                this.log(`Erreur envoi abandon: ${error.message}`, 'error');
            }
        }
    }
    
    // Afficher un message de succès
    showSuccessMessage() {
        const message = document.createElement('div');
        message.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #d4edda;
            color: #155724;
            padding: 15px 20px;
            border: 1px solid #c3e6cb;
            border-radius: 5px;
            z-index: 10000;
            font-family: Arial, sans-serif;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        `;
        message.innerHTML = '✅ Votre inscription a été envoyée avec succès ! Vous serez contacté prochainement.';
        
        document.body.appendChild(message);
        
        setTimeout(() => {
            if (message.parentNode) {
                message.parentNode.removeChild(message);
            }
        }, 5000);
    }
    
    // Afficher un message d'erreur
    showErrorMessage() {
        const message = document.createElement('div');
        message.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #f8d7da;
            color: #721c24;
            padding: 15px 20px;
            border: 1px solid #f5c6cb;
            border-radius: 5px;
            z-index: 10000;
            font-family: Arial, sans-serif;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        `;
        message.innerHTML = '❌ Erreur lors de l\'envoi. Veuillez réessayer ou nous contacter directement.';
        
        document.body.appendChild(message);
        
        setTimeout(() => {
            if (message.parentNode) {
                message.parentNode.removeChild(message);
            }
        }, 5000);
    }
}

// Initialisation automatique quand le DOM est prêt
document.addEventListener('DOMContentLoaded', function() {
    // Vérifier que la configuration existe
    if (typeof EMAILJS_CONFIG !== 'undefined') {
        // Créer une instance du gestionnaire
        window.emailJSHandler = new EmailJSFormHandler(EMAILJS_CONFIG);
    } else {
        console.error('EMAILJS_CONFIG non trouvé. Vérifiez que emailjs-config.js est bien chargé.');
    }
});

// Export pour utilisation en module si nécessaire
if (typeof module !== 'undefined' && module.exports) {
    module.exports = EmailJSFormHandler;
}