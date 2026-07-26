import React from 'react';
import { motion } from 'framer-motion';

// ══════════════════════════════════════════════════════════════════════════
// Logos SVG ultra-modernes, raffinés et animés des technologies du catalogue
// ══════════════════════════════════════════════════════════════════════════

// 1. Java & Spring Boot — Feuille / Tasse Spring avec dégradé émeraude & lueur
function SpringLogo({ s }) {
  return (
    <svg viewBox="0 0 64 64" width={s} height={s} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="springGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6DB33F" />
          <stop offset="1" stopColor="#3E7B18" />
        </linearGradient>
        <filter id="springGlow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#6DB33F" floodOpacity="0.4" />
        </filter>
      </defs>
      <rect width="64" height="64" rx="18" fill="url(#springGrad)" filter="url(#springGlow)" />
      {/* Texture feuille Spring */}
      <path
        d="M48 14C38 22 28 26 20 34C14 40 14 48 20 52C26 56 36 56 42 50C48 44 50 34 48 14Z"
        fill="white"
        fillOpacity="0.2"
      />
      <path
        d="M20 52C24 44 32 38 42 34C44 33.2 46 32 46 32"
        stroke="white"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* Tasse Java miniature */}
      <path
        d="M24 24C24 20 28 18 32 18C36 18 40 20 40 24V28H24V24Z"
        fill="white"
        fillOpacity="0.9"
      />
      <path
        d="M40 22C42 22 43.5 23 43.5 25.5C43.5 28 42 29 40 29"
        stroke="white"
        strokeWidth="2"
      />
    </svg>
  );
}

// 2. Ansible Automation — Bouclier sombre avec 'A' et anneau orbital rouge
function AnsibleLogo({ s }) {
  return (
    <svg viewBox="0 0 64 64" width={s} height={s} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ansibleBg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop stopColor="#262626" />
          <stop offset="1" stopColor="#0F0F0F" />
        </linearGradient>
        <filter id="ansibleGlow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#EE0000" floodOpacity="0.4" />
        </filter>
      </defs>
      <rect width="64" height="64" rx="18" fill="url(#ansibleBg)" filter="url(#ansibleGlow)" />
      {/* Anneau orbital rouge */}
      <circle cx="32" cy="32" r="22" stroke="#EE0000" strokeWidth="2.5" strokeDasharray="6 4" opacity="0.8" />
      {/* A stylisé d'Ansible */}
      <path
        d="M32 16L19 46H25L28.5 37.5H35.5L32 16Z"
        fill="#EE0000"
      />
      <path
        d="M32 23.5L34.3 32H29.7L32 23.5Z"
        fill="#1A1A1A"
      />
      <circle cx="32" cy="32" r="27" stroke="#EE0000" strokeWidth="1" strokeOpacity="0.2" />
    </svg>
  );
}

// 3. Docker & Kubernetes — Baleine avec conteneurs empilés et jet d'eau
function DockerLogo({ s }) {
  return (
    <svg viewBox="0 0 64 64" width={s} height={s} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="dockerGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0db7ed" />
          <stop offset="1" stopColor="#0275d8" />
        </linearGradient>
        <filter id="dockerGlow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#0db7ed" floodOpacity="0.4" />
        </filter>
      </defs>
      <rect width="64" height="64" rx="18" fill="url(#dockerGrad)" filter="url(#dockerGlow)" />
      {/* Vague d'eau */}
      <path d="M10 46C18 44 26 48 34 46C42 44 50 48 56 46" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
      {/* Corps de la baleine Docker */}
      <path
        d="M14 38C14 34 18 30 26 30H46C52 30 55 35 55 38C55 42 48 46 36 46C22 46 14 43 14 38Z"
        fill="white"
      />
      {/* Queue */}
      <path d="M52 34C55 30 58 28 60 29C59 33 56 36 53 37" fill="white" />
      {/* Œil */}
      <circle cx="21" cy="35" r="1.8" fill="#0275d8" />
      {/* Conteneurs */}
      <rect x="22" y="24" width="6" height="5" rx="1" fill="white" opacity="0.9" />
      <rect x="29" y="24" width="6" height="5" rx="1" fill="white" opacity="0.9" />
      <rect x="36" y="24" width="6" height="5" rx="1" fill="white" opacity="0.9" />
      <rect x="29" y="18" width="6" height="5" rx="1" fill="white" opacity="0.9" />
      <rect x="36" y="18" width="6" height="5" rx="1" fill="white" opacity="0.9" />
    </svg>
  );
}

// 4. PHP & Symfony — Badge violet élégant avec silhouette d'éléphant (elePHPant)
function PHPLogo({ s }) {
  return (
    <svg viewBox="0 0 64 64" width={s} height={s} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="phpGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8892BF" />
          <stop offset="1" stopColor="#4F5B93" />
        </linearGradient>
        <filter id="phpGlow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#8892BF" floodOpacity="0.4" />
        </filter>
      </defs>
      <rect width="64" height="64" rx="18" fill="url(#phpGrad)" filter="url(#phpGlow)" />
      {/* Badge PHP Oval */}
      <ellipse cx="32" cy="32" rx="25" ry="15" fill="white" fillOpacity="0.15" stroke="white" strokeWidth="2" />
      {/* Silhouette Éléphant (trompe + oreilles) */}
      <path
        d="M17 26C17 22 22 18 28 18H36C42 18 47 22 47 26V34C47 38 43 40 39 40V46H35V40H29V46H25V40C21 40 17 37 17 33V26Z"
        fill="white"
        fillOpacity="0.25"
      />
      {/* Trompe */}
      <path d="M47 28Q52 30 50 36Q48 40 45 38" stroke="white" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      {/* Oeil */}
      <circle cx="24" cy="25" r="2" fill="white" />
      {/* Texte PHP */}
      <text x="32" y="37" textAnchor="middle" fill="white" fontSize="15" fontWeight="900" fontFamily="Arial Black, sans-serif" letterSpacing="0.5">
        PHP
      </text>
    </svg>
  );
}

// 5. Oracle DB & SQL Server — Stack de cylindres de bases de données avec LED
function OracleLogo({ s }) {
  return (
    <svg viewBox="0 0 64 64" width={s} height={s} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="oracleGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F80000" />
          <stop offset="1" stopColor="#990000" />
        </linearGradient>
        <filter id="oracleGlow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#F80000" floodOpacity="0.4" />
        </filter>
      </defs>
      <rect width="64" height="64" rx="18" fill="url(#oracleGrad)" filter="url(#oracleGlow)" />
      
      {/* Cylindre 1 (Haut) */}
      <ellipse cx="32" cy="20" rx="18" ry="6" fill="white" fillOpacity="0.9" />
      <path d="M14 20V26C14 29.3 22 32 32 32C42 32 50 29.3 50 26V20" fill="white" fillOpacity="0.6" />
      <ellipse cx="32" cy="26" rx="18" ry="6" stroke="white" strokeWidth="1.5" strokeOpacity="0.5" fill="none" />

      {/* Cylindre 2 (Milieu) */}
      <path d="M14 30V36C14 39.3 22 42 32 42C42 42 50 39.3 50 36V30" fill="white" fillOpacity="0.8" />
      <ellipse cx="32" cy="36" rx="18" ry="6" stroke="white" strokeWidth="1.5" strokeOpacity="0.5" fill="none" />

      {/* Cylindre 3 (Bas) */}
      <path d="M14 40V46C14 49.3 22 52 32 52C42 52 50 49.3 50 46V40" fill="white" fillOpacity="0.95" />
      
      {/* LEDs d'état lumineuses */}
      <circle cx="20" cy="20" r="1.5" fill="#4ADE80" />
      <circle cx="20" cy="30" r="1.5" fill="#4ADE80" />
      <circle cx="20" cy="40" r="1.5" fill="#4ADE80" />
    </svg>
  );
}

// Fallback Generic Tech Logo
function GenericLogo({ s }) {
  return (
    <svg viewBox="0 0 64 64" width={s} height={s} fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" rx="18" fill="#2563eb" />
      <circle cx="32" cy="32" r="20" fill="white" fillOpacity="0.2" />
      <text x="32" y="39" textAnchor="middle" fill="white" fontSize="20" fontWeight="bold">
        {'<>'}`
      </text>
    </svg>
  );
}

const LOGO_MAP = {
  Coffee: SpringLogo,
  Server: AnsibleLogo,
  Container: DockerLogo,
  Code2: PHPLogo,
  Database: OracleLogo,
};

/**
 * TechLogo — Composant modernisé d'icônes SVG animées avec effet hover & flottement
 * @param {string} iconName - Nom de l'icône de cours (Coffee, Server, Container, Code2, Database)
 * @param {number} size - Taille en pixels (défaut: 56)
 */
export default function TechLogo({ iconName = 'Coffee', size = 56 }) {
  const LogoComponent = LOGO_MAP[iconName] || GenericLogo;

  return (
    <motion.div
      whileHover={{ scale: 1.12, rotate: 2 }}
      whileTap={{ scale: 0.95 }}
      animate={{ y: [0, -3, 0] }}
      transition={{
        y: { duration: 3.5, repeat: Infinity, ease: 'easeInOut' },
        scale: { type: 'spring', stiffness: 300, damping: 15 },
      }}
      className="flex items-center justify-center rounded-2xl overflow-hidden cursor-pointer select-none drop-shadow-md hover:drop-shadow-xl transition-shadow"
      style={{ width: size, height: size }}
    >
      <LogoComponent s={size} />
    </motion.div>
  );
}
