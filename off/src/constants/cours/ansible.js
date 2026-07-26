export const ansibleCourse = {
  id_cours: "ansible",
  titre: "Ansible Automation",
  description: "Automatisez la configuration système, le déploiement applicatif et l’orchestration cloud avec Ansible.",
  niveau: "Intermédiaire",
  categorie: "DevOps",
  icon: "Server",
  couleur_theme: "#1d4ed8",
  version: "v1.0",
  lecons: [
    {
      id_lecon: "ansible-lecon-1",
      titre: "Introduction à Ansible et à l'architecture sans agent",
      ordre: 1,
      duree_estimee_minutes: 25,
      contenu: `
        <h2>Introduction à Ansible</h2>
        <p>Ansible est un outil open-source d'automatisation informatique développé par Red Hat. Il simplifie le provisionnement de serveurs, la gestion de configuration, le déploiement d'applications et l'orchestration de tâches IT complexes.</p>

        <h3>L'architecture "Agentless" (sans agent)</h3>
        <p>L'un des plus grands atouts d'Ansible est son architecture <strong>sans agent</strong>. Contrairement à d'autres outils (comme Puppet ou Chef) qui requièrent l'installation d'un logiciel agent sur chaque machine cible, Ansible communique directement avec les serveurs via des protocoles natifs :</p>
        <ul>
          <li><strong>SSH (Secure Shell)</strong> pour les machines Linux et Unix.</li>
          <li><strong>WinRM (Windows Remote Management)</strong> ou SSH pour les serveurs Windows.</li>
        </ul>
        <p>Cette approche réduit l'empreinte mémoire sur les serveurs managés, supprime les besoins de mise à jour des agents et renforce la sécurité globale.</p>

        <h3>Idempotence</h3>
        <p>Ansible repose sur le principe de l'<strong>idempotence</strong>. Cela signifie qu'exécuter la même tâche plusieurs fois de suite mènera exactement au même résultat final, sans provoquer d'effets secondaires indésirables ni altérer le système si l'état désiré est déjà atteint.</p>

        <pre><code># Exemple simple d'exécution ad-hoc pour tester la connexion avec les hôtes
ansible all -m ping
        </code></pre>
      `,
      exercices: [
        {
          id_exercice: "ansible-ex-1-1",
          question_consigne: "Quelle est la principale caractéristique de l'architecture d'Ansible concernant les clients cibles ?",
          type_exercice: "QCM",
          options: [
            "Il faut installer l'agent Ansible Daemon sur chaque serveur",
            "Il fonctionne sans agent (Agentless) via SSH/WinRM",
            "Il nécessite un serveur de base de données SQL intermédiaire",
            "Il ne fonctionne que sur le réseau local"
          ],
          reponse_correcte: "Il fonctionne sans agent (Agentless) via SSH/WinRM",
          explication: "Ansible utilise des connexions standard SSH ou WinRM pour piloter les machines cibles sans installer d'agents."
        },
        {
          id_exercice: "ansible-ex-1-2",
          question_consigne: "Qu'est-ce que l'idempotence dans Ansible ?",
          type_exercice: "QCM",
          options: [
            "La capacité à exécuter des tâches en parallèle très rapidement",
            "Le fait qu'un playbook appliqué plusieurs fois ne modifie pas le système si l'état souhaité est déjà atteint",
            "Le cryptage automatique des mots de passe",
            "L'obligation de redémarrer le serveur après chaque action"
          ],
          reponse_correcte: "Le fait qu'un playbook appliqué plusieurs fois ne modifie pas le système si l'état souhaité est déjà atteint",
          explication: "L'idempotence garantit qu'Ansible vérifie l'état actuel et n'applique les modifications que si nécessaire."
        },
        {
          id_exercice: "ansible-ex-1-3",
          question_consigne: "Quel protocole Ansible utilise-t-il par défaut pour se connecter aux serveurs Linux ?",
          type_exercice: "QCM",
          options: ["FTP", "Telnet", "SSH", "HTTP"],
          reponse_correcte: "SSH",
          explication: "SSH est le protocole d'administration sécurisé standard pour les serveurs Linux."
        }
      ],
      evaluation: {
        id_evaluation: "ansible-eval-1",
        titre: "Évaluation - Architecture Ansible",
        note_de_passage: 70,
        questions: [
          {
            id: "q1",
            question: "Quelle entreprise a racheté et maintient aujourd'hui Ansible ?",
            options: ["Canonical", "Microsoft", "Red Hat (IBM)", "Oracle"],
            reponse_correcte: "Red Hat (IBM)",
            explication: "Red Hat a acquis Ansible en 2015."
          },
          {
            id: "q2",
            question: "Sur quel langage de programmation Ansible est-il bâti ?",
            options: ["Java", "Ruby", "Python", "Go"],
            reponse_correcte: "Python",
            explication: "Ansible est écrit en Python et s'appuie sur la présence de Python sur le serveur de contrôle et les machines cibles."
          },
          {
            id: "q3",
            question: "Qu'appelle-t-on le 'Control Node' dans Ansible ?",
            options: ["Le serveur de base de données", "La machine sur laquelle Ansible est installé et à partir de laquelle les commandes sont lancées", "Le commutateur réseau principal", "Le système d'exploitation cible"],
            reponse_correcte: "La machine sur laquelle Ansible est installé et à partir de laquelle les commandes sont lancées",
            explication: "Le Control Node orchestre les serveurs cibles, appelés Managed Nodes ou hôtes."
          },
          {
            id: "q4",
            question: "Est-il nécessaire d'avoir un Control Node sous Windows ?",
            options: ["Oui, c'est obligatoire", "Non, le Control Node requiert un système de type Unix (Linux, macOS)", "Seulement avec la version entreprise", "Windows n'est pas supporté par Ansible"],
            reponse_correcte: "Non, le Control Node requiert un système de type Unix (Linux, macOS)",
            explication: "Ansible ne supporte pas l'installation du Control Node sous Windows directement, mais Windows peut être géré comme machine cible."
          },
          {
            id: "q5",
            question: "Lequel des éléments suivants décrit le mieux un Managed Node ?",
            options: ["Le serveur hébergeant le code git d'Ansible", "Les serveurs cibles gérés par Ansible", "Le routeur de l'entreprise", "Une clé USB de déploiement"],
            reponse_correcte: "Les serveurs cibles gérés par Ansible",
            explication: "Les Managed Nodes (ou hôtes) reçoivent les instructions du Control Node."
          }
        ]
      },
      quiz_final: {
        questions: [
          {
            id: "qz1",
            question: "À quoi sert la commande 'ansible --version' ?",
            options: ["À mettre à jour Ansible", "À afficher la version installée et les fichiers de configuration actifs", "À lancer un playbook", "À lister les serveurs"],
            reponse_correcte: "À afficher la version installée et les fichiers de configuration actifs",
            explication: "Cette commande affiche la version d'Ansible, de Python et le chemin du fichier de configuration ansible.cfg.",
            audio_question: true
          },
          {
            id: "qz2",
            question: "Quel terme désigne l'état système décrit dans le but d'être appliqué par Ansible ?",
            options: ["État transitoire", "État déclaré / État désiré", "Programmation impérative", "Configuration dynamique"],
            reponse_correcte: "État déclaré / État désiré",
            explication: "Ansible utilise une approche déclarative où l'on spécifie l'état final désiré pour une ressource.",
            audio_question: true
          },
          {
            id: "qz3",
            question: "Quel type de fichier est utilisé pour mapper les adresses des serveurs ?",
            options: ["Le fichier de log", "L'inventaire", "La recette", "Le manifest"],
            reponse_correcte: "L'inventaire",
            explication: "L'inventaire Ansible contient la liste et les groupes de serveurs cibles.",
            audio_question: true
          },
          {
            id: "qz4",
            question: "Que se passe-t-il si la tâche à exécuter est déjà dans l'état voulu ?",
            options: ["Ansible produit une erreur", "Rien, Ansible affiche 'ok' sans faire de changement", "Ansible écrase et recrée la ressource systématiquement", "Le serveur s'éteint"],
            reponse_correcte: "Rien, Ansible affiche 'ok' sans faire de changement",
            explication: "C'est l'essence même de l'idempotence : l'absence d'action si le système est déjà conforme.",
            audio_question: true
          },
          {
            id: "qz5",
            question: "Quelle méthode Ansible utilise-t-il pour exécuter temporairement des modules sur les hôtes ?",
            options: ["Il compile du C++", "Il envoie et exécute des scripts Python temporaires via SSH", "Il envoie des requêtes SQL", "Il utilise l'API Docker"],
            reponse_correcte: "Il envoie et exécute des scripts Python temporaires via SSH",
            explication: "Ansible transfère des scripts Python temporaires sur la machine cible, les exécute puis les nettoie.",
            audio_question: true
          }
        ]
      }
    },
    {
      id_lecon: "ansible-lecon-2",
      titre: "Gestion des Inventaires et Commandes Ad-Hoc",
      ordre: 2,
      duree_estimee_minutes: 30,
      contenu: `
        <h2>Les Inventaires Ansible</h2>
        <p>L'inventaire définit la liste des serveurs sur lesquels Ansible va intervenir. Il peut s'agir d'un simple fichier texte au format INI ou YAML. Les serveurs peuvent être regroupés pour faciliter le ciblage des playbooks.</p>

        <h3>Exemple d'inventaire au format INI</h3>
        <pre><code>[webservers]
web01.example.com
web02.example.com

[dbservers]
db01.example.com ansible_host=192.168.1.50

[prod:children]
webservers
dbservers
        </code></pre>

        <h3>Les commandes Ad-Hoc</h3>
        <p>Les commandes ad-hoc permettent d'exécuter une tâche rapide en ligne de commande sur un ou plusieurs serveurs cibles, sans écrire de playbook complet. Elles utilisent la structure : <code>ansible [groupe] -m [module] -a "[arguments]"</code>.</p>

        <pre><code># Installer nginx sur le groupe 'webservers' à l'aide du module apt
ansible webservers -m apt -a "name=nginx state=present" --become
        </code></pre>
        <p>Le paramètre <code>--become</code> (ou <code>-b</code>) indique à Ansible d'exécuter la commande avec des privilèges élevés (sudo).</p>
      `,
      exercices: [
        {
          id_exercice: "ansible-ex-2-1",
          question_consigne: "Comment s'appelle le paramètre qui permet à Ansible d'exécuter une tâche avec les droits root (sudo) ?",
          type_exercice: "QCM",
          options: ["--root", "--become", "--sudo", "--admin"],
          reponse_correcte: "--become",
          explication: "Le mot-clé '--become' ou '-b' active l'escalade de privilèges en utilisant l'outil configuré (sudo par défaut)."
        },
        {
          id_exercice: "ansible-ex-2-2",
          question_consigne: "Lequel de ces formats de fichier est valide pour rédiger un inventaire Ansible ?",
          type_exercice: "QCM",
          options: ["XML", "INI ou YAML", "JSON uniquement", "CSV"],
          reponse_correcte: "INI ou YAML",
          explication: "Ansible accepte historiquement le format INI (simple et lisible) ainsi que le format YAML."
        },
        {
          id_exercice: "ansible-ex-2-3",
          question_consigne: "À quoi sert la variable spéciale 'ansible_host' dans un inventaire ?",
          type_exercice: "QCM",
          options: [
            "À donner le nom de l'utilisateur de connexion",
            "À spécifier l'adresse IP ou le nom de domaine de la machine cible",
            "À définir le mot de passe root",
            "À définir la langue du système"
          ],
          reponse_correcte: "À spécifier l'adresse IP ou le nom de domaine de la machine cible",
          explication: "Cette variable permet d'associer un alias lisible à une adresse IP ou un hôte spécifique."
        }
      ],
      evaluation: {
        id_evaluation: "ansible-eval-2",
        titre: "Évaluation - Commandes Ad-Hoc et Inventaires",
        note_de_passage: 70,
        questions: [
          {
            id: "q2-1",
            question: "Quelle commande ad-hoc permet de copier un fichier local sur les serveurs du groupe 'all' ?",
            options: [
              "ansible all -m copy -a 'src=/etc/hosts dest=/tmp/hosts'",
              "ansible all -m transfer -a 'file=/etc/hosts'",
              "ansible all -a 'cp /etc/hosts /tmp/hosts'",
              "ansible-playbook copy -a '/etc/hosts'"
            ],
            reponse_correcte: "ansible all -m copy -a 'src=/etc/hosts dest=/tmp/hosts'",
            explication: "Le module 'copy' est dédié au transfert de fichiers locaux vers les hôtes distants."
          },
          {
            id: "q2-2",
            question: "Quel est le nom du fichier d'inventaire par défaut sur un système Linux ?",
            options: ["/etc/ansible/hosts", "/etc/hosts", "~/.ansible_inventory", "./inventory.ini"],
            reponse_correcte: "/etc/ansible/hosts",
            explication: "Le chemin global par défaut pour l'inventaire statique est /etc/ansible/hosts."
          },
          {
            id: "q2-3",
            question: "Que fait l'argument 'state=absent' sur les modules de gestion de paquets ou de fichiers ?",
            options: ["Il met la tâche en attente", "Il supprime la ressource ou désinstalle le paquet", "Il vérifie seulement la présence", "Il met à jour le paquet"],
            reponse_correcte: "Il supprime la ressource ou désinstalle le paquet",
            explication: "'absent' indique à Ansible de s'assurer que la ressource n'existe plus sur le système."
          },
          {
            id: "q2-4",
            question: "Comment définit-on un groupe composé d'autres sous-groupes dans un inventaire INI ?",
            options: [
              "En utilisant le suffixe :children",
              "En les écrivant l'un après l'autre",
              "Avec le mot-clé group_by",
              "En créant un dossier séparé"
            ],
            reponse_correcte: "En utilisant le suffixe :children",
            explication: "[nom_groupe:children] indique à Ansible que les entrées ci-dessous sont des noms d'autres groupes d'hôtes."
          },
          {
            id: "q2-5",
            question: "Quel module ad-hoc permet de collecter les informations système (facts) d'un serveur ?",
            options: ["gather_facts", "setup", "info", "system_status"],
            reponse_correcte: "setup",
            explication: "Le module 'setup' est appelé automatiquement au début des playbooks pour collecter toutes les variables système (les facts)."
          }
        ]
      },
      quiz_final: {
        questions: [
          {
            id: "qz2-1",
            question: "Quelle commande ad-hoc permet de redémarrer tous les serveurs du groupe 'db' ?",
            options: [
              "ansible db -a 'reboot'",
              "ansible db -m reboot",
              "ansible db -m command -a '/sbin/reboot'",
              "ansible-playbook reboot db"
            ],
            reponse_correcte: "ansible db -m reboot",
            explication: "Le module 'reboot' gère proprement le redémarrage et attend le retour en ligne de la machine.",
            audio_question: true
          },
          {
            id: "qz2-2",
            question: "Quel paramètre en ligne de commande permet de spécifier un fichier d'inventaire personnalisé ?",
            options: ["-i", "-h", "-c", "-p"],
            reponse_correcte: "-i",
            explication: "L'option -i (ou --inventory) permet de passer le chemin d'un inventaire personnalisé.",
            audio_question: true
          },
          {
            id: "qz2-3",
            question: "Lequel de ces modules permet d'exécuter des commandes shell complexes utilisant des pipes (|) ou des redirections ?",
            options: ["command", "shell", "raw", "script"],
            reponse_correcte: "shell",
            explication: "Le module 'shell' interprète la ligne de commande à travers l'interpréteur /bin/sh de la cible, à la différence du module 'command' qui appelle directement l'exécutable.",
            audio_question: true
          },
          {
            id: "qz2-4",
            question: "Que renvoie une commande ad-hoc ping d'Ansible si tout est correct ?",
            options: ["pong", "connected", "200 OK", "success"],
            reponse_correcte: "pong",
            explication: "Le module ping renvoie un dictionnaire contenant {'ping': 'pong'} si la connexion SSH et Python sont opérationnels.",
            audio_question: true
          },
          {
            id: "qz2-5",
            question: "Peut-on utiliser des adresses IP directes à la place de noms de domaine dans l'inventaire ?",
            options: ["Oui, c'est tout à fait possible", "Non, DNS est requis", "Uniquement avec WinRM", "Seulement pour le Control Node"],
            reponse_correcte: "Oui, c'est tout à fait possible",
            explication: "Les inventaires acceptent aussi bien les noms d'hôtes résolus que des IP directes.",
            audio_question: true
          }
        ]
      }
    },
    {
      id_lecon: "ansible-lecon-3",
      titre: "Playbooks Ansible & Syntaxe YAML",
      ordre: 3,
      duree_estimee_minutes: 35,
      contenu: `
        <h2>Les Playbooks Ansible</h2>
        <p>Les Playbooks constituent le cœur d'Ansible. Contrairement aux commandes ad-hoc, ils permettent de décrire des configurations complexes de manière ordonnée et réutilisable dans des fichiers écrits au format <strong>YAML</strong>.</p>

        <h3>Structure d'un fichier YAML</h3>
        <p>Le YAML (YAML Ain't Markup Language) est très sensible à la <strong>dentation</strong> (utilisation exclusive d'espaces, pas de tabulations). Chaque playbook commence par trois tirets (<code>---</code>) et contient une liste de "jeux" (plays) et de "tâches" (tasks).</p>

        <pre><code>---
- name: Configuration de base des serveurs Web
  hosts: webservers
  become: yes

  tasks:
    - name: Installer le serveur Apache
      apt:
        name: apache2
        state: present

    - name: Démarrer et activer le service Apache
      service:
        name: apache2
        state: started
        enabled: yes
        </code></pre>

        <h3>Comprendre les composants d'un Playbook</h3>
        <ul>
          <li><strong>hosts</strong> : Spécifie les machines cibles (issues de l'inventaire).</li>
          <li><strong>tasks</strong> : Liste ordonnée de modules à appeler séquentiellement.</li>
          <li><strong>name</strong> : Description textuelle de chaque étape (très utile pour lire le rapport d'exécution).</li>
        </ul>
      `,
      exercices: [
        {
          id_exercice: "ansible-ex-3-1",
          question_consigne: "Par quels caractères commence classiquement un fichier au format YAML ?",
          type_exercice: "QCM",
          options: ["###", "---", "### YAML ###", "{}"],
          reponse_correcte: "---",
          explication: "Les trois tirets '---' indiquent le début d'un document YAML."
        },
        {
          id_exercice: "ansible-ex-3-2",
          question_consigne: "Comment structure-t-on l'arborescence et les blocs en YAML ?",
          type_exercice: "QCM",
          options: [
            "Avec des accolades et points-virgules",
            "Par l'indentation avec des espaces",
            "À l'aide de balises XML",
            "Par des tabulations uniquement"
          ],
          reponse_correcte: "Par l'indentation avec des espaces",
          explication: "YAML utilise l'indentation par espaces. Les tabulations génèrent des erreurs de parsing."
        },
        {
          id_exercice: "ansible-ex-3-3",
          question_consigne: "Quelle commande permet de lancer l'exécution d'un fichier playbook ?",
          type_exercice: "QCM",
          options: ["ansible run playbook.yml", "ansible-playbook playbook.yml", "ansible-run playbook.yml", "python playbook.py"],
          reponse_correcte: "ansible-playbook playbook.yml",
          explication: "L'exécutable 'ansible-playbook' est le binaire dédié au traitement et à l'application des playbooks."
        }
      ],
      evaluation: {
        id_evaluation: "ansible-eval-3",
        titre: "Évaluation - Syntaxe YAML et Playbooks",
        note_de_passage: 70,
        questions: [
          {
            id: "q3-1",
            question: "Lequel de ces éléments n'est pas un module Ansible valide ?",
            options: ["apt", "copy", "service", "make_it_fast"],
            reponse_correcte: "make_it_fast",
            explication: "make_it_fast n'existe pas. apt, copy et service sont des modules officiels standards."
          },
          {
            id: "q3-2",
            question: "Que fait le paramètre 'enabled: yes' dans le module service ?",
            options: [
              "Il active le mode debug",
              "Il configure le service pour démarrer automatiquement lors du boot du serveur",
              "Il lance le service immédiatement",
              "Il vérifie si le service est présent"
            ],
            reponse_correcte: "Il configure le service pour démarrer automatiquement lors du boot du serveur",
            explication: "'enabled: yes' gère le démarrage automatique du démon par systemd ou init d'OS."
          },
          {
            id: "q3-3",
            question: "Dans un playbook, que permet de faire la directive 'become: yes' ?",
            options: [
              "Devenir le propriétaire de tous les fichiers copiés",
              "Exécuter le play avec des privilèges administrateur (sudo)",
              "Créer un utilisateur",
              "Exécuter les tâches en arrière-plan"
            ],
            reponse_correcte: "Exécuter le play avec des privilèges administrateur (sudo)",
            explication: "'become' permet d'adopter l'identité de root ou d'un autre utilisateur pour faire des actions d'administration."
          },
          {
            id: "q3-4",
            question: "Quelle commande permet de vérifier la syntaxe d'un playbook sans l'exécuter ?",
            options: [
              "ansible-playbook --syntax-check playbook.yml",
              "ansible-playbook --dry-run playbook.yml",
              "ansible-lint check playbook.yml",
              "ansible check-syntax playbook.yml"
            ],
            reponse_correcte: "ansible-playbook --syntax-check playbook.yml",
            explication: "L'option '--syntax-check' valide la structure YAML et la déclaration des paramètres sans faire aucun appel SSH aux hôtes."
          },
          {
            id: "q3-5",
            question: "Lequel des éléments suivants correspond à la couleur jaune/orange dans le résumé final d'exécution d'un playbook ?",
            options: ["ok", "changed", "unreachable", "failed"],
            reponse_correcte: "changed",
            explication: "La couleur jaune représente l'état 'changed', signifiant qu'Ansible a modifié la cible pour la rendre conforme à la configuration."
          }
        ]
      },
      quiz_final: {
        questions: [
          {
            id: "qz3-1",
            question: "Quel module permet de créer ou modifier des lignes spécifiques dans un fichier texte ?",
            options: ["lineinfile", "blockinfile", "replace", "textedit"],
            reponse_correcte: "lineinfile",
            explication: "lineinfile recherche une expression régulière et ajoute ou remplace la ligne désignée.",
            audio_question: true
          },
          {
            id: "qz3-2",
            question: "À quoi sert la commande 'ansible-playbook -C playbook.yml' ?",
            options: [
              "Compiler le playbook en binaire",
              "Lancer une simulation d'exécution sans appliquer de modifications réelles (Dry run)",
              "Activer le cryptage des données",
              "Vérifier le ping réseau uniquement"
            ],
            reponse_correcte: "Lancer une simulation d'exécution sans appliquer de modifications réelles (Dry run)",
            explication: "L'option -C ou --check simule les changements et rapporte ce qui aurait changé sans impacter le système.",
            audio_question: true
          },
          {
            id: "qz3-3",
            question: "Comment commente-t-on une ligne dans un fichier YAML ?",
            options: ["// Commentaire", "/* Commentaire */", "# Commentaire", "<!-- Comment -->"],
            reponse_correcte: "# Commentaire",
            explication: "Le symbole dièse '#' sert à marquer un commentaire en YAML.",
            audio_question: true
          },
          {
            id: "qz3-4",
            question: "Quelle directive permet de réagir à des notifications lancées par des tâches à l'aide de 'notify' ?",
            options: ["triggers", "handlers", "listeners", "callbacks"],
            reponse_correcte: "handlers",
            explication: "Les 'handlers' sont des tâches spéciales exécutées à la fin du jeu de tâches, uniquement si elles ont été notifiées par un changement.",
            audio_question: true
          },
          {
            id: "qz3-5",
            question: "Quel module permet de télécharger un fichier depuis le web vers les serveurs managés ?",
            options: ["get_url", "uri", "fetch", "download"],
            reponse_correcte: "get_url",
            explication: "get_url télécharge des fichiers HTTP/HTTPS/FTP directement sur les hôtes distants.",
            audio_question: true
          }
        ]
      }
    },
    {
      id_lecon: "ansible-lecon-4",
      titre: "Variables, Modèles Jinja2 et Rôles",
      ordre: 4,
      duree_estimee_minutes: 40,
      contenu: `
        <h2>Variables et Modèles Dynamiques</h2>
        <p>Pour rendre les playbooks réutilisables, il est nécessaire de séparer le code de configuration des données spécifiques en utilisant des variables. Les variables peuvent être déclarées dans le playbook, dans des fichiers dédiés ou transmises en ligne de commande.</p>

        <h3>Templates Jinja2</h3>
        <p>Ansible utilise le moteur de rendu <strong>Jinja2</strong> de Python pour générer des fichiers de configuration dynamiques. Ces modèles portent l'extension <code>.j2</code>. Au moment de l'exécution, Ansible remplace les variables délimitées par des accolades (<code>{{ ma_variable }}</code>) par leurs valeurs réelles.</p>

        <pre><code># Modèle nginx.conf.j2
server {
    listen {{ http_port }};
    server_name {{ server_name }};
    root {{ doc_root }};
}
        </code></pre>

        <h3>Les Rôles Ansible</h3>
        <p>Les rôles fournissent un cadre pour organiser vos playbooks en répertoires standardisés. Un rôle structure le contenu (tâches, variables, fichiers statiques, modèles Jinja2) dans des dossiers fixes :</p>
        <ul>
          <li><code>tasks/main.yml</code> : Contient les tâches principales.</li>
          <li><code>templates/</code> : Contient les fichiers Jinja2.</li>
          <li><code>vars/main.yml</code> : Contient les variables privées du rôle.</li>
          <li><code>defaults/main.yml</code> : Contient les variables par défaut de faible priorité.</li>
        </ul>
      `,
      exercices: [
        {
          id_exercice: "ansible-ex-4-1",
          question_consigne: "Quels caractères entourent une variable dans un modèle Jinja2 Ansible ?",
          type_exercice: "QCM",
          options: ["${variable}", "{{ variable }}", "$variable", "<% variable %>"],
          reponse_correcte: "{{ variable }}",
          explication: "Les doubles accolades '{{ }}' marquent l'évaluation et le remplacement d'une variable dans Jinja2."
        },
        {
          id_exercice: "ansible-ex-4-2",
          question_consigne: "Dans quelle structure de dossiers range-t-on les tâches principales d'un rôle Ansible ?",
          type_exercice: "QCM",
          options: ["tasks/main.yml", "roles/tasks.yml", "handlers/main.yml", "vars/config.yml"],
          reponse_correcte: "tasks/main.yml",
          explication: "Le fichier 'tasks/main.yml' est le point d'entrée des instructions d'un rôle."
        },
        {
          id_exercice: "ansible-ex-4-3",
          question_consigne: "Quel module permet d'appliquer un modèle de fichier Jinja2 sur un serveur distant ?",
          type_exercice: "QCM",
          options: ["copy", "template", "file", "render"],
          reponse_correcte: "template",
          explication: "Le module 'template' traite le fichier local avec Jinja2 avant de le pousser sur la cible."
        }
      ],
      evaluation: {
        id_evaluation: "ansible-eval-4",
        titre: "Évaluation - Variables et Rôles",
        note_de_passage: 70,
        questions: [
          {
            id: "q4-1",
            question: "Quel outil en ligne de commande génère l'arborescence standard d'un rôle ?",
            options: ["ansible-galaxy init", "ansible-role create", "ansible-playbook --init-role", "npm init ansible"],
            reponse_correcte: "ansible-galaxy init",
            explication: "ansible-galaxy init crée le squelette complet des dossiers d'un rôle (tasks, templates, vars, defaults, etc.)."
          },
          {
            id: "q4-2",
            question: "Lequel de ces répertoires contient les variables par défaut (de plus faible priorité) d'un rôle ?",
            options: ["vars/", "defaults/", "meta/", "files/"],
            reponse_correcte: "defaults/",
            explication: "Les variables définies dans defaults/ peuvent être facilement surchargées ailleurs."
          },
          {
            id: "q4-3",
            question: "Qu'est-ce que Ansible Galaxy ?",
            options: [
              "Un outil de monitoring d'infrastructures",
              "Une plateforme publique de partage de rôles et de collections créés par la communauté",
              "Le système cloud officiel de Red Hat",
              "Un simulateur 3D de réseau"
            ],
            reponse_correcte: "Une plateforme publique de partage de rôles et de collections créés par la communauté",
            explication: "Galaxy permet de télécharger des rôles prêts à l'emploi (ex: installation d'un serveur MySQL ou Docker)."
          },
          {
            id: "q4-4",
            question: "Où sont stockés les 'facts' récupérés par Ansible sur un serveur ?",
            options: [
              "Dans une variable système globale 'ansible_facts'",
              "Dans le fichier log local",
              "Dans la mémoire vive du routeur",
              "Ils ne sont pas stockés"
            ],
            reponse_correcte: "Dans une variable système globale 'ansible_facts'",
            explication: "Ansible range toutes les propriétés découvertes par le module 'setup' dans le dictionnaire 'ansible_facts'."
          },
          {
            id: "q4-5",
            question: "Comment définit-on une variable directement lors du lancement d'une commande via la ligne de commande (extra vars) ?",
            options: ["--vars", "-e ou --extra-vars", "-v", "--set"],
            reponse_correcte: "-e ou --extra-vars",
            explication: "L'option '-e' injecte des variables globales de très forte priorité lors de l'exécution (ex: -e 'env=prod')."
          }
        ]
      },
      quiz_final: {
        questions: [
          {
            id: "qz4-1",
            question: "Quel dossier d'un rôle contient les fichiers statiques à copier sans modification ?",
            options: ["templates/", "files/", "vars/", "tasks/"],
            reponse_correcte: "files/",
            explication: "Le dossier 'files/' contient des ressources binaires ou textuelles copiées telles quelles par le module 'copy'.",
            audio_question: true
          },
          {
            id: "qz4-2",
            question: "Comment appelle-t-on l'instruction permettant d'importer dynamiquement des rôles dans une tâche ?",
            options: ["import_role ou include_role", "require_role", "load_role", "run_role"],
            reponse_correcte: "import_role ou include_role",
            explication: "import_role effectue un import statique lors du parsing, tandis que include_role effectue un import dynamique en cours de route.",
            audio_question: true
          },
          {
            id: "qz4-3",
            question: "Quelle structure Jinja2 permet de réaliser une boucle dans un modèle ?",
            options: ["{% for item in list %} ... {% endfor %}", "{{ for item in list }}", "[for item in list]", "loop()"],
            reponse_correcte: "{% for item in list %} ... {% endfor %}",
            explication: "Les structures de contrôle logique (boucles, conditions) utilisent les délimiteurs '{% %}' en Jinja2.",
            audio_question: true
          },
          {
            id: "qz4-4",
            question: "Quelle variable Ansible contient l'adresse IP de l'hôte distant courant dans les templates ?",
            options: ["ansible_host", "ansible_default_ipv4.address", "host_ip", "remote_addr"],
            reponse_correcte: "ansible_default_ipv4.address",
            explication: "Cette structure fait partie des facts collectés identifiant l'adresse IP de l'interface réseau par défaut.",
            audio_question: true
          },
          {
            id: "qz4-5",
            question: "Dans un playbook, comment référence-t-on l'utilisation d'un rôle nommé 'common' ?",
            options: ["use_role: common", "roles: [common]", "import: common", "run_common"],
            reponse_correcte: "roles: [common]",
            explication: "La section 'roles' à la racine d'un play déclare la liste des rôles à appeler avant les tâches locales.",
            audio_question: true
          }
        ]
      }
    },
    {
      id_lecon: "ansible-lecon-5",
      titre: "Ansible Vault et Chiffrement des Données Sensibles",
      ordre: 5,
      duree_estimee_minutes: 30,
      contenu: `
        <h2>Sécuriser les secrets avec Ansible Vault</h2>
        <p>Les playbooks sont souvent versionnés dans Git. Il est crucial de ne jamais stocker de mots de passe, clés d'API ou certificats SSL en clair dans ces fichiers. Ansible propose <strong>Ansible Vault</strong> pour chiffrer les données sensibles.</p>

        <h3>Fonctionnement de Vault</h3>
        <p>Ansible Vault permet de chiffrer des fichiers entiers (fichiers de variables) ou des chaînes de caractères individuelles en utilisant l'algorithme de chiffrement symétrique AES-256. Un mot de passe de coffre-fort (vault password) est utilisé pour chiffrer et déchiffrer les données.</p>

        <h3>Commandes Vault courantes</h3>
        <ul>
          <li><code>ansible-vault create secret.yml</code> : Crée un nouveau fichier chiffré.</li>
          <li><code>ansible-vault encrypt existant.yml</code> : Chiffre un fichier existant.</li>
          <li><code>ansible-vault decrypt chiffre.yml</code> : Déchiffre définitivement un fichier.</li>
          <li><code>ansible-vault edit secret.yml</code> : Modifie le contenu d'un fichier chiffré sans le laisser en clair sur le disque.</li>
        </ul>

        <pre><code># Lancer un playbook nécessitant un fichier chiffré par Vault
ansible-playbook site.yml --ask-vault-pass
        </code></pre>
      `,
      exercices: [
        {
          id_exercice: "ansible-ex-5-1",
          question_consigne: "Quel algorithme de chiffrement est utilisé par Ansible Vault par défaut ?",
          type_exercice: "QCM",
          options: ["MD5", "RSA-4096", "AES-256", "DES"],
          reponse_correcte: "AES-256",
          explication: "Ansible Vault utilise le protocole de chiffrement symétrique AES-256 hautement sécurisé."
        },
        {
          id_exercice: "ansible-ex-5-2",
          question_consigne: "Quelle commande permet d'éditer le contenu d'un fichier chiffré par Vault sans le déchiffrer définitivement ?",
          type_exercice: "QCM",
          options: [
            "ansible-vault open file.yml",
            "ansible-vault edit file.yml",
            "ansible-vault modify file.yml",
            "vi file.yml"
          ],
          reponse_correcte: "ansible-vault edit file.yml",
          explication: "La commande 'edit' ouvre un éditeur temporaire déchiffré en mémoire et rechiffre le fichier à la fermeture."
        },
        {
          id_exercice: "ansible-ex-5-3",
          question_consigne: "Quel argument en ligne de commande demande interactivement le mot de passe de chiffrement lors du lancement d'un playbook ?",
          type_exercice: "QCM",
          options: ["--ask-vault-pass", "--vault-password", "-vp", "--password"],
          reponse_correcte: "--ask-vault-pass",
          explication: "--ask-vault-pass invite l'administrateur à saisir le mot de passe du coffre-fort dans le terminal."
        }
      ],
      evaluation: {
        id_evaluation: "ansible-eval-5",
        titre: "Évaluation - Sécurité et Ansible Vault",
        note_de_passage: 70,
        questions: [
          {
            id: "q5-1",
            question: "Que se passe-t-il si vous tentez d'exécuter un playbook contenant des secrets Vault sans fournir le mot de passe ?",
            options: [
              "Ansible exécute les tâches en ignorant les secrets",
              "Ansible lève une exception et interrompt immédiatement l'exécution",
              "Il tente de deviner le mot de passe par force brute",
              "Le système cible se verrouille"
            ],
            reponse_correcte: "Ansible lève une exception et interrompt immédiatement l'exécution",
            explication: "Sans mot de passe pour déchiffrer, Ansible ne peut pas lire les variables et s'arrête en erreur."
          },
          {
            id: "q5-2",
            question: "Où peut-on stocker le mot de passe du Vault pour éviter de le taper manuellement (par exemple dans des pipelines CI/CD) ?",
            options: [
              "Dans le fichier ansible.cfg ou via une variable d'environnement désignant un fichier de mot de passe",
              "Directement dans le code source de l'application",
              "Sur le serveur cible uniquement",
              "Ce n'est pas possible, la saisie manuelle est obligatoire"
            ],
            reponse_correcte: "Dans le fichier ansible.cfg ou via une variable d'environnement désignant un fichier de mot de passe",
            explication: "On peut configurer 'vault_password_file' dans ansible.cfg ou utiliser la variable ANSIBLE_VAULT_PASSWORD_FILE."
          },
          {
            id: "q5-3",
            question: "Lequel de ces mots-clés représente une chaîne de caractères chiffrée individuellement au milieu d'un fichier YAML en clair ?",
            options: ["!vault", "$encrypted", "ANSIBLE_SECRET", "aes256_crypt:"],
            reponse_correcte: "!vault",
            explication: "Le tag YAML '!vault' indique à Ansible que le bloc de texte multi-ligne suivant est une donnée chiffrée par Vault."
          },
          {
            id: "q5-4",
            question: "Peut-on utiliser plusieurs mots de passe différents (Vault IDs) dans un même projet ?",
            options: [
              "Non, un seul mot de passe par projet",
              "Oui, en étiquetant les secrets avec différents Vault IDs",
              "Uniquement si l'on utilise un Control Node différent",
              "Seulement pour les machines Windows"
            ],
            reponse_correcte: "Oui, en étiquetant les secrets avec différents Vault IDs",
            explication: "Depuis Ansible 2.4, les Vault IDs permettent d'utiliser plusieurs clés/mots de passe dans le même ensemble de playbooks."
          },
          {
            id: "q5-5",
            question: "Quelle commande permet de chiffrer uniquement une valeur spécifique (comme un mot de passe) plutôt qu'un fichier complet ?",
            options: [
              "ansible-vault encrypt_string",
              "ansible-vault encrypt-value",
              "ansible-vault cipher",
              "ansible encrypt-text"
            ],
            reponse_correcte: "ansible-vault encrypt_string",
            explication: "La commande 'encrypt_string' génère un bloc de texte chiffré précédé de '!vault' à coller directement dans son code YAML."
          }
        ]
      },
      quiz_final: {
        questions: [
          {
            id: "qz5-1",
            question: "Quel fichier de configuration central permet de spécifier le chemin vers le fichier de mot de passe Vault ?",
            options: ["hosts", "ansible.cfg", "vault.key", "playbook.yml"],
            reponse_correcte: "ansible.cfg",
            explication: "ansible.cfg regroupe l'intégralité des réglages du comportement d'exécution d'Ansible.",
            audio_question: true
          },
          {
            id: "qz5-2",
            question: "Quelle méthode permet de déchiffrer de manière permanente un fichier chiffré par Vault ?",
            options: [
              "ansible-vault decrypt",
              "ansible-vault view",
              "ansible-vault remove",
              "ansible-vault clear"
            ],
            reponse_correcte: "ansible-vault decrypt",
            explication: "decrypt déchiffre définitivement le fichier et le remplace par son équivalent en clair sur le disque.",
            audio_question: true
          },
          {
            id: "qz5-3",
            question: "Quelle commande permet de simplement lire le contenu d'un fichier Vault sans l'éditer ?",
            options: ["ansible-vault read", "ansible-vault view", "ansible-vault cat", "ansible-vault print"],
            reponse_correcte: "ansible-vault view",
            explication: "'view' déchiffre le fichier en mémoire et l'affiche sur la sortie standard.",
            audio_question: true
          },
          {
            id: "qz5-4",
            question: "Est-il sécurisé de pousser un fichier chiffré par Vault sur un dépôt public GitHub ?",
            options: [
              "Oui, car le contenu reste chiffré en AES-256 tant que la clé reste secrète",
              "Non, c'est extrêmement dangereux et interdit par GitHub",
              "Seulement si le dépôt est hébergé en Europe",
              "Oui, mais uniquement pour les fichiers XML"
            ],
            reponse_correcte: "Oui, car le contenu reste chiffré en AES-256 tant que la clé reste secrète",
            explication: "Le chiffrement AES-256 assure la confidentialité des données même sur un espace public, sous réserve d'un mot de passe fort et non divulgué.",
            audio_question: true
          },
          {
            id: "qz5-5",
            question: "Quel module permet de créer dynamiquement des secrets à la volée pendant un run ?",
            options: ["set_fact", "hashivault", "vault_module", "generate_secret"],
            reponse_correcte: "set_fact",
            explication: "set_fact permet d'instancier des variables dynamiquement en cours de route.",
            audio_question: true
          }
        ]
      }
    }
  ]
};
