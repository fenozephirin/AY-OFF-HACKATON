import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import basicSsl from '@vitejs/plugin-basic-ssl';

dotenv.config();

function emailPlugin() {
  return {
    name: 'gmail-smtp-plugin',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url === '/api/send-email' && req.method === 'POST') {
          let body = '';
          req.on('data', (chunk) => { body += chunk; });
          req.on('end', async () => {
            try {
              const data = JSON.parse(body || '{}');
              const { to, subject, html, text } = data;

              if (!to || !subject) {
                res.statusCode = 400;
                res.setHeader('Content-Type', 'application/json');
                return res.end(JSON.stringify({ success: false, error: 'Paramètres "to" et "subject" requis.' }));
              }

              const pass = (process.env.GMAIL_APP_PASSWORD || 'pwix diue ekuy cgns').replace(/\s+/g, '');
              const user = process.env.GMAIL_USER || 'flores.learning.app@gmail.com';

              const transporter = nodemailer.createTransport({
                service: 'gmail',
                auth: {
                  user: user,
                  pass: pass,
                },
              });

              const info = await transporter.sendMail({
                from: `"Flores Learning 🎓" <${user}>`,
                to,
                subject,
                text: text || '',
                html: html || `<p>${text || subject}</p>`,
              });

              console.log(`[Gmail SMTP Success] Email envoyé à ${to} (ID: ${info.messageId})`);
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: true, messageId: info.messageId }));
            } catch (err) {
              console.error('[Gmail SMTP Error]:', err.message);
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: false, error: err.message }));
            }
          });
        } else {
          next();
        }
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    emailPlugin(),
    basicSsl()
  ],
  server: {
    host: true, // Expose le serveur React sur tout le réseau local
    port: 5173, // Ton port frontend
    strictPort: true,
  }
});

