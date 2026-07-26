import emailjs from '@emailjs/browser';

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || '';
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '';
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '';

/**
 * Fonction générique d'envoi d'email.
 * Essaie d'abord l'API backend Direct Gmail SMTP (`/api/send-email`).
 * En cas d'échec ou d'absence d'API local, bascule vers EmailJS si configuré.
 */
async function envoyerEmailDirect({ to, subject, html, text, params }) {
  // 1. Essai direct via l'API Gmail SMTP local (Nodemailer avec le mot de passe d'application)
  try {
    const response = await fetch('/api/send-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ to, subject, html, text }),
    });

    if (response.ok) {
      const data = await response.json();
      if (data.success) {
        console.log('[EmailService] Email envoyé avec succès via Gmail SMTP local !');
        return true;
      }
    }
  } catch (err) {
    console.warn('[EmailService] API local indisponible, tentative via EmailJS...', err);
  }

  // 2. Bascule vers EmailJS si disponible
  if (SERVICE_ID && PUBLIC_KEY && TEMPLATE_ID && TEMPLATE_ID !== 'votre_template_id_ici') {
    try {
      emailjs.init(PUBLIC_KEY);
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, {
        to_email: to,
        subject: subject,
        message: text || subject,
        ...params,
      });
      console.log('[EmailService] Email envoyé via EmailJS !');
      return true;
    } catch (e) {
      console.error('[EmailService] Échec EmailJS :', e);
    }
  }

  console.warn('[EmailService] Aucun service d\'email n\'a pu envoyer le message.');
  return false;
}

// ─────────────────────────────────────────────────────────────────────────────
// TEMPLATES HTML ÉLÉGANTS & DESIGN
// ─────────────────────────────────────────────────────────────────────────────

const baseHtml = (content) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #fefbe8; margin: 0; padding: 20px; color: #26241e; }
    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 20px; padding: 30px; box-shadow: 0 10px 30px rgba(0,0,0,0.05); border: 1px solid #f0e5c9; }
    .header { text-align: center; border-bottom: 2px solid #efa504; padding-bottom: 15px; margin-bottom: 25px; }
    .title { color: #26241e; font-size: 24px; font-weight: bold; margin: 0; }
    .brand { color: #efa504; }
    .content { font-size: 15px; line-height: 1.6; color: #4a4538; }
    .button { display: inline-block; padding: 12px 28px; background: linear-gradient(135deg, #efa504, #cd7d01); color: #ffffff !important; text-decoration: none; font-weight: bold; border-radius: 12px; margin-top: 20px; box-shadow: 0 4px 12px rgba(239,165,4,0.3); }
    .footer { font-size: 12px; text-align: center; color: #8c8573; margin-top: 30px; border-top: 1px solid #f0e5c9; padding-top: 15px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1 class="title">Learn<span class="brand">Sphere</span> 🎓</h1>
    </div>
    <div class="content">
      ${content}
    </div>
    <div class="footer">
      <p>Cet email a été envoyé par l'Académie Tech 3D Mi-bosy.</p>
    </div>
  </div>
</body>
</html>
`;

/**
 * 1. Email de bienvenue / vérification.
 */
export async function envoyerEmailVerification(email, username) {
  const name = username || 'Apprenant';
  const subject = `Bienvenue sur Mi-bosy, ${name} ! 🚀`;
  const html = baseHtml(`
    <h2>Bienvenue parmi nous, ${name} ! 🎉</h2>
    <p>Ton compte a été créé avec succès. Tu as maintenant accès à tous nos cours de développement web, d'intelligence artificielle et de projets 3D interactifs.</p>
    <p>Prêt à commencer ton aventure d'apprentissage ?</p>
    <div style="text-align: center;">
      <a href="${window.location.origin}/dashboard" class="button">Accéder à mon Dashboard</a>
    </div>
  `);

  return envoyerEmailDirect({
    to: email,
    subject,
    html,
    text: `Bienvenue sur Mi-bosy, ${name} ! Accède à ton dashboard: ${window.location.origin}/dashboard`,
    params: { to_name: name },
  });
}

/**
 * 2. Email de rappel d'inactivité.
 */
export async function envoyerEmailInactivite(email, username, jours = 3) {
  const name = username || 'Apprenant';
  const subject = `Tu nous manques sur Mi-bosy, ${name} ! 🔥`;
  const html = baseHtml(`
    <h2>Relance ta série d'apprentissage ! ⚡</h2>
    <p>Bonjour ${name}, nous avons remarqué que tu ne t'es pas connecté depuis <strong>${jours} jours</strong>.</p>
    <p>Ne laisse pas s'éteindre ton élan ! 15 minutes d'étude par jour suffisent pour faire de grands progrès.</p>
    <div style="text-align: center;">
      <a href="${window.location.origin}/cours" class="button">Continuer mes cours</a>
    </div>
  `);

  return envoyerEmailDirect({
    to: email,
    subject,
    html,
    text: `Bonjour ${name}, tu ne t'es pas connecté depuis ${jours} jours. Reprends tes cours sur ${window.location.origin}/cours`,
    params: { to_name: name, jours_absents: jours },
  });
}

/**
 * 3. Email de rappel d'objectif.
 */
export async function envoyerEmailObjectif(email, username, messageObjectif, dateLimite = null) {
  const name = username || 'Apprenant';
  const subject = `🎯 Rappel d'objectif : ${messageObjectif}`;
  const html = baseHtml(`
    <h2>Rappel d'objectif personnel 📌</h2>
    <p>Bonjour ${name}, voici un petit rappel pour t'aider à garder le cap sur tes ambitions :</p>
    <blockquote style="background: #fefbe8; padding: 15px; border-left: 4px solid #efa504; border-radius: 8px; font-style: italic;">
      "${messageObjectif}"
    </blockquote>
    ${dateLimite ? `<p>📅 Date limite prévue : <strong>${new Date(dateLimite).toLocaleDateString('fr-FR')}</strong></p>` : ''}
    <div style="text-align: center;">
      <a href="${window.location.origin}/rappels" class="button">Voir mes objectifs</a>
    </div>
  `);

  return envoyerEmailDirect({
    to: email,
    subject,
    html,
    text: `Rappel d'objectif pour ${name}: ${messageObjectif}`,
    params: { to_name: name, message_objectif: messageObjectif },
  });
}

/**
 * 4. Email de félicitations de fin de cours.
 */
export async function envoyerEmailFelicitations(email, username, nomCours, score = null) {
  const name = username || 'Apprenant';
  const subject = `🏆 Félicitations ! Tu as terminé le cours ${nomCours}`;
  const html = baseHtml(`
    <h2>Félicitations pour ton succès ! 🎉</h2>
    <p>Bravo ${name}, tu viens de réussir avec succès le cours <strong>${nomCours}</strong> !</p>
    ${score !== null ? `<p>Score obtenu : <span style="color: #efa504; font-weight: bold; font-size: 18px;">${score}/100</span></p>` : ''}
    <p>Ton certificat officiel d'accomplissement est disponible dans ton espace personnel.</p>
    <div style="text-align: center;">
      <a href="${window.location.origin}/dashboard" class="button">Télécharger mon certificat</a>
    </div>
  `);

  return envoyerEmailDirect({
    to: email,
    subject,
    html,
    text: `Bravo ${name}, tu as terminé le cours ${nomCours} ! Télécharge ton certificat sur Mi-bosy.`,
    params: { to_name: name, nom_cours: nomCours, score },
  });
}

/**
 * 5. Email de confirmation d'action effectuée par l'Assistant IA.
 */
export async function envoyerEmailConfirmationIA(email, username, action, details) {
  const name = username || 'Apprenant';
  const subject = `🤖 Action IA confirmée : ${action}`;
  const html = baseHtml(`
    <h2>Confirmation d'action IA 🤖</h2>
    <p>Bonjour ${name}, ton assistant vocal IA Gemini a exécuté l'action suivante :</p>
    <div style="background: #f4f4f6; padding: 15px; border-radius: 12px; margin: 15px 0;">
      <strong>Action :</strong> ${action}<br/>
      ${details ? `<strong>Détails :</strong> ${details}` : ''}
    </div>
    <div style="text-align: center;">
      <a href="${window.location.origin}/dashboard" class="button">Ouvrir Mi-bosy</a>
    </div>
  `);

  return envoyerEmailDirect({
    to: email,
    subject,
    html,
    text: `Action IA exécutée pour ${name} : ${action}. Details: ${details}`,
    params: { to_name: name, action_ia: action, details_action: details },
  });
}

export async function sendEmailDirect(params) {
  return envoyerEmailDirect(params);
}

export async function sendUserVerificationEmail(email, username) {
  return envoyerEmailVerification(email, username);
}

export async function sendPasswordReset(email) {
  const subject = `🔑 Réinitialisation de mot de passe Mi-bosy`;
  const html = baseHtml(`
    <h2>Réinitialisation de mot de passe</h2>
    <p>Une demande de réinitialisation de mot de passe a été émise pour l'adresse ${email}.</p>
    <p>Si tu es à l'origine de cette demande, clique sur le bouton ci-dessous pour créer un nouveau mot de passe :</p>
    <div style="text-align: center;">
      <a href="${window.location.origin}/forgot-password" class="button">Réinitialiser mon mot de passe</a>
    </div>
  `);

  return envoyerEmailDirect({
    to: email,
    subject,
    html,
    text: `Demande de réinitialisation de mot de passe pour ${email}. Rendez-vous sur ${window.location.origin}/forgot-password`,
  });
}
