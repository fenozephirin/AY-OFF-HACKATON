// ==============================================================================
// SERVICE D'ENVOI D'EMAILS SMTP GMAIL — DevHunt Mi-bosy Backend
// Source : mrfloum@gmail.com
// ==============================================================================
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();

const GMAIL_USER = process.env.GMAIL_USER || 'mrfloum@gmail.com';
const GMAIL_PASS = process.env.GMAIL_APP_PASSWORD || 'ilhj owpc vepi pfld';

// Transporter Nodemailer configuré avec Gmail SMTP
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: GMAIL_USER,
    pass: GMAIL_PASS,
  },
});

// Vérification de la connexion SMTP au démarrage
transporter.verify((error) => {
  if (error) {
    console.warn('⚠️ [SMTP Gmail] Problème de connexion SMTP :', error.message);
  } else {
    console.log(`✅ [SMTP Gmail] Connecté avec succès en tant que : ${GMAIL_USER}`);
  }
});

/**
 * Envoie un email de vérification de compte avec un lien d'activation
 */
export async function sendVerificationEmail(toEmail, username, token) {
  const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
  const verifyUrl = `${frontendUrl}/verify-email?token=${token}&email=${encodeURIComponent(toEmail)}`;

  const htmlContent = `
    <!DOCTYPE html>
    <html lang="fr">
    <head>
      <meta charset="UTF-8">
      <style>
        body { font-family: 'Segoe UI', Arial, sans-serif; background-color: #0f172a; color: #f8fafc; margin: 0; padding: 20px; }
        .container { max-width: 600px; margin: 0 auto; background: #1e293b; border-radius: 20px; padding: 40px; border: 1px solid #334155; }
        .header { text-align: center; margin-bottom: 30px; }
        .logo { font-size: 24px; font-weight: 800; color: #60a5fa; text-decoration: none; }
        .btn { display: inline-block; padding: 14px 32px; background: linear-gradient(135deg, #2563eb, #1d4ed8); color: #ffffff !important; text-decoration: none; font-weight: 700; border-radius: 12px; margin-top: 20px; box-shadow: 0 10px 25px -5px rgba(37, 99, 235, 0.4); }
        .footer { text-align: center; margin-top: 30px; font-size: 12px; color: #94a3b8; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <a href="${frontendUrl}" class="logo">🚀 Mi-bosy DevHunt</a>
        </div>
        <h2>Bienvenue, ${username} !</h2>
        <p>Merci d'avoir rejoint la plateforme d'apprentissage <strong>Mi-bosy DevHunt</strong>.</p>
        <p>Veuillez confirmer votre adresse email pour activer votre compte et accéder à l'ensemble de vos cours, projets et votre réseau.</p>
        <div style="text-align: center;">
          <a href="${verifyUrl}" class="btn">Activer Mon Compte</a>
        </div>
        <p style="margin-top: 30px; font-size: 13px; color: #94a3b8;">Si le bouton ne fonctionne pas, copiez-collez ce lien dans votre navigateur :<br><a href="${verifyUrl}" style="color: #60a5fa;">${verifyUrl}</a></p>
        <div class="footer">
          <p>© 2026 DevHunt Mi-bosy. Tous droits réservés.</p>
        </div>
      </div>
    </body>
    </html>
  `;

  const mailOptions = {
    from: `"DevHunt Mi-bosy" <${GMAIL_USER}>`,
    to: toEmail,
    subject: 'Activer votre compte — DevHunt Mi-bosy',
    html: htmlContent,
  };

  return await transporter.sendMail(mailOptions);
}

/**
 * Envoie une notification par email (Nouvelles annonces, interactions, etc.)
 */
export async function sendNotificationEmail(toEmail, subject, title, message) {
  const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';

  const htmlContent = `
    <!DOCTYPE html>
    <html lang="fr">
    <head>
      <meta charset="UTF-8">
      <style>
        body { font-family: 'Segoe UI', Arial, sans-serif; background-color: #0f172a; color: #f8fafc; margin: 0; padding: 20px; }
        .container { max-width: 600px; margin: 0 auto; background: #1e293b; border-radius: 20px; padding: 40px; border: 1px solid #334155; }
        .header { text-align: center; margin-bottom: 25px; }
        .logo { font-size: 24px; font-weight: 800; color: #60a5fa; text-decoration: none; }
        .content-box { background: #0f172a; padding: 20px; border-radius: 12px; border-left: 4px solid #2563eb; margin: 20px 0; }
        .btn { display: inline-block; padding: 12px 28px; background: #2563eb; color: #ffffff !important; text-decoration: none; font-weight: 700; border-radius: 10px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <a href="${frontendUrl}" class="logo">🚀 Mi-bosy DevHunt</a>
        </div>
        <h2>${title}</h2>
        <div class="content-box">
          <p style="margin:0; font-size:14px; leading-height: 1.6;">${message}</p>
        </div>
        <div style="text-align: center; margin-top: 25px;">
          <a href="${frontendUrl}/espace" class="btn">Ouvrir Mon Espace</a>
        </div>
      </div>
    </body>
    </html>
  `;

  const mailOptions = {
    from: `"DevHunt Mi-bosy" <${GMAIL_USER}>`,
    to: toEmail,
    subject: subject,
    html: htmlContent,
  };

  return await transporter.sendMail(mailOptions);
}
