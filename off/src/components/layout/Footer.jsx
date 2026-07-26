import React from 'react';
import { CodeXml, Github, Twitter, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[var(--color-secondary)] border-t border-[#2563eb]/10 pt-16 pb-10 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">

          {/* Col 1: Brand */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#1d4ed8] to-[#2563eb] flex items-center justify-center shadow-warm">
                <CodeXml className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-extrabold text-[var(--color-text)]">
                Mi-<span className="text-[#2563eb]">bosy</span>
              </span>
            </div>
            <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
              La plateforme d'ingénierie logicielle conçue pour les développeurs qui ne veulent plus subir — mais exceller.
            </p>
            <div className="flex space-x-3 pt-2">
              <a href="#" className="w-9 h-9 rounded-xl glass-card flex items-center justify-center text-[var(--color-text-muted)] hover:text-[#2563eb] hover:border-[#2563eb]/40 transition-all">
                <Github className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-xl glass-card flex items-center justify-center text-[var(--color-text-muted)] hover:text-[#2563eb] hover:border-[#2563eb]/40 transition-all">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-xl glass-card flex items-center justify-center text-[var(--color-text-muted)] hover:text-[#2563eb] hover:border-[#2563eb]/40 transition-all">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Parcours */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#2563eb] mb-4">
              Parcours Tech
            </h4>
            <ul className="space-y-2.5 text-sm font-medium text-[var(--color-text-muted)]">
              <li><a href="#courses" className="hover:text-[#2563eb] transition-colors">Java & Spring Boot</a></li>
              <li><a href="#courses" className="hover:text-[#2563eb] transition-colors">Ansible Automation</a></li>
              <li><a href="#courses" className="hover:text-[#2563eb] transition-colors">Docker & Kubernetes</a></li>
              <li><a href="#courses" className="hover:text-[#2563eb] transition-colors">PHP & Symfony</a></li>
              <li><a href="#courses" className="hover:text-[#2563eb] transition-colors">Oracle DB & SQL Server</a></li>
            </ul>
          </div>

          {/* Col 3: Plateforme */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#2563eb] mb-4">
              Plateforme
            </h4>
            <ul className="space-y-2.5 text-sm font-medium text-[var(--color-text-muted)]">
              <li><a href="#features" className="hover:text-[#2563eb] transition-colors">Labs Pratiques</a></li>
              <li><a href="#features" className="hover:text-[#2563eb] transition-colors">Analyse de Progression</a></li>
              <li><a href="#features" className="hover:text-[#2563eb] transition-colors">Mini-Projets Réels</a></li>
              <li><a href="#features" className="hover:text-[#2563eb] transition-colors">Certifications</a></li>
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#2563eb] mb-4">
              Rester Informé
            </h4>
            <p className="text-xs text-[var(--color-text-muted)] mb-3">
              Nouveaux modules, exercices avancés et ressources d'ingénierie directement dans votre boîte.
            </p>
            <div className="flex flex-col space-y-2">
              <div className="relative">
                <Mail className="w-4 h-4 text-[#2563eb] absolute left-3 top-3.5" />
                <input
                  type="email"
                  placeholder="votre@email.com"
                  className="w-full pl-9 pr-4 py-2.5 bg-[var(--color-bg)] text-sm border border-[var(--color-border)] rounded-xl focus:outline-none focus:border-[#2563eb] text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] transition-colors"
                />
              </div>
              <button className="py-2.5 px-4 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white text-sm font-semibold rounded-xl shadow-warm hover:opacity-95 transition-opacity">
                S'abonner
              </button>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-[#2563eb]/10 flex flex-col sm:flex-row items-center justify-between text-xs text-[var(--color-text-muted)]">
          <p>© {new Date().getFullYear()} Mi-bosy. Tous droits réservés.</p>
          <div className="flex items-center gap-4 mt-4 sm:mt-0">
            <a href="#" className="hover:text-[#2563eb] transition-colors">Confidentialité</a>
            <a href="#" className="hover:text-[#2563eb] transition-colors">CGU</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
