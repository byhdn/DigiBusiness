// Configuration EmailJS pour le formulaire d'inscription DigiBusiness
// Instructions de configuration :

/*
1. Créer un compte sur https://www.emailjs.com/
2. Créer un service email (Gmail, Outlook, etc.)
3. Créer un template d'email avec les variables suivantes :
   - {{to_email}}
   - {{subject}}
   - {{message}}
   - {{from_name}}
   - {{reply_to}}

4. Remplacer les valeurs ci-dessous par vos vraies clés :
*/

const EMAILJS_CONFIG = {
    // Votre clé publique EmailJS (trouvée dans Account > API Keys)
    PUBLIC_KEY: 'kxUXDupuGCGEw7gg5',
    
    // Votre Service ID (trouvé dans Email Services)
    SERVICE_ID: 'service_ytv0g1d',
    
    // Votre Template ID (trouvé dans Email Templates)
    TEMPLATE_ID: 'template_bg1d9nj',
    
    // Email de destination (peut être modifié)
    DESTINATION_EMAIL: 'alloucine@gmail.com'
};

// Exemple de template EmailJS recommandé :
/*
Sujet: {{subject}}

De: {{from_name}}
Email de réponse: {{reply_to}}

{{message}}

---
Cet email a été envoyé automatiquement depuis le formulaire d'inscription DigiBusiness.
*/

// Instructions d'utilisation :
/*
1. Remplacez les valeurs YOUR_*_HERE par vos vraies clés EmailJS
2. Testez l'envoi d'email en remplissant le formulaire
3. Vérifiez que les emails arrivent bien à alloucine@gmail.com
4. Le système enverra automatiquement :
   - Les données partielles toutes les 3 secondes après saisie
   - Les données complètes lors de la soumission
   - Les données d'abandon si l'utilisateur quitte la page
*/

// Export de la configuration
if (typeof module !== 'undefined' && module.exports) {
    module.exports = EMAILJS_CONFIG;
}