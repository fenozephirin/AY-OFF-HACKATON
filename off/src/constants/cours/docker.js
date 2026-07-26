export const dockerCourse = {
  id_cours: "docker-kubernetes",
  titre: "Docker & Kubernetes",
  description: "Apprenez à containeriser vos applications et à orchestrer des clusters hautement disponibles en production.",
  niveau: "Intermédiaire à Expert",
  categorie: "Cloud & Containers",
  icon: "Container",
  couleur_theme: "#2563eb",
  version: "v1.0",
  lecons: [
    {
      id_lecon: "docker-lecon-1",
      titre: "Introduction à la conteneurisation et à Docker",
      ordre: 1,
      duree_estimee_minutes: 25,
      contenu: `
        <h2>Introduction aux conteneurs</h2>
        <p>Traditionnellement, le déploiement d'applications s'appuyait sur des machines virtuelles (VM). Chaque VM embarque son propre système d'exploitation complet (OS invité), ce qui consomme énormément de ressources (processeur, RAM, disque) et ralentit le démarrage.</p>

        <h3>La différence entre VM et Conteneurs</h3>
        <p>Les conteneurs révolutionnent cela en proposant une <strong>virtualisation au niveau du système d'exploitation</strong> :</p>
        <ul>
          <li>Ils partagent le <strong>noyau (kernel)</strong> du système d'exploitation hôte.</li>
          <li>Ils isolent l'espace utilisateur (user space), les processus, le réseau et le système de fichiers.</li>
          <li>Ils sont extrêmement légers (quelques Mo à quelques Go) et démarrent en quelques fractions de seconde.</li>
        </ul>

        <h3>Qu'est-ce que Docker ?</h3>
        <p>Docker est la plateforme de conteneurisation de référence. Il fournit les outils nécessaires pour concevoir, distribuer et exécuter des conteneurs de manière standardisée sous forme d'<strong>images Docker</strong>.</p>

        <pre><code># Lancer votre premier conteneur Nginx sur le port local 8080
docker run -d -p 8080:80 --name mon-serveur nginx
        </code></pre>
      `,
      exercices: [
        {
          id_exercice: "docker-ex-1-1",
          question_consigne: "Quelle est la principale différence architecturale entre une Machine Virtuelle (VM) et un conteneur ?",
          type_exercice: "QCM",
          options: [
            "Le conteneur embarque son propre noyau OS complet indépendant de l'hôte",
            "Le conteneur partage le noyau du système d'exploitation de l'hôte",
            "La VM n'a pas besoin de processeur physique",
            "Le conteneur n'a pas de système de fichiers"
          ],
          reponse_correcte: "Le conteneur partage le noyau du système d'exploitation de l'hôte",
          explication: "Les conteneurs partagent le noyau de la machine hôte, ce qui les rend beaucoup plus légers et rapides à démarrer que les machines virtuelles."
        },
        {
          id_exercice: "docker-ex-1-2",
          question_consigne: "Quel paramètre de 'docker run' permet de lier le port 80 du conteneur au port 8080 de l'hôte ?",
          type_exercice: "QCM",
          options: ["-p 80:8080", "-p 8080:80", "-link 8080", "-d 8080"],
          reponse_correcte: "-p 8080:80",
          explication: "La syntaxe est toujours '-p port_hote:port_conteneur'."
        },
        {
          id_exercice: "docker-ex-1-3",
          question_consigne: "Que fait le drapeau '-d' (detached) dans la commande 'docker run' ?",
          type_exercice: "QCM",
          options: [
            "Il supprime le conteneur après exécution",
            "Il exécute le conteneur en arrière-plan et libère le terminal",
            "Il active le mode débug",
            "Il télécharge l'image sans la lancer"
          ],
          reponse_correcte: "Il exécute le conteneur en arrière-plan et libère le terminal",
          explication: "Le mode détaché (-d) renvoie l'identifiant du conteneur et rend la main au shell local."
        }
      ],
      evaluation: {
        id_evaluation: "docker-eval-1",
        titre: "Évaluation - Introduction à la Conteneurisation",
        note_de_passage: 70,
        questions: [
          {
            id: "q1",
            question: "Quel mécanisme du noyau Linux permet d'isoler les ressources (CPU, RAM) allouées à un conteneur ?",
            options: ["Namespaces", "Control Groups (cgroups)", "Chroot", "Systemd"],
            reponse_correcte: "Control Groups (cgroups)",
            explication: "Les cgroups du noyau Linux limitent et isolent l'utilisation des ressources matérielles des processus."
          },
          {
            id: "q2",
            question: "Quel mécanisme du noyau Linux permet d'isoler la vue globale (processus, réseau, montages) pour un conteneur ?",
            options: ["Namespaces", "Cgroups", "SELinux", "IPTables"],
            reponse_correcte: "Namespaces",
            explication: "Les namespaces découpent les aspects système (PID, NET, MNT, UTS, IPC) en environnements isolés."
          },
          {
            id: "q3",
            question: "Lequel de ces statuts représente une image Docker par rapport à un conteneur ?",
            options: [
              "Le conteneur est un modèle en lecture seule, l'image est l'instance en cours d'exécution",
              "L'image est un modèle en lecture seule (le plan), le conteneur est l'instance active",
              "Ce sont deux termes strictly synonymes",
              "Une image ne contient que du code source brut sans dépendances"
            ],
            reponse_correcte: "L'image est un modèle en lecture seule (le plan), le conteneur est l'instance active",
            explication: "Le conteneur est une couche en lecture-écriture superposée au-dessus de l'image immuable."
          },
          {
            id: "q4",
            question: "Quelle commande liste tous les conteneurs en cours d'exécution ?",
            options: ["docker images", "docker ps", "docker run", "docker list"],
            reponse_correcte: "docker ps",
            explication: "docker ps affiche la liste des conteneurs actifs. L'option '-a' y ajoute les conteneurs arrêtés."
          },
          {
            id: "q5",
            question: "Où Docker télécharge-t-il les images publiques par défaut ?",
            options: ["GitHub", "NPM Registry", "Docker Hub", "Google Container Registry"],
            reponse_correcte: "Docker Hub",
            explication: "Docker Hub est le registre public officiel par défaut pour héberger les images de conteneurs."
          }
        ]
      },
      quiz_final: {
        questions: [
          {
            id: "qz1",
            question: "Quelle commande arrête un conteneur actif sans le supprimer ?",
            options: ["docker rm", "docker stop", "docker delete", "docker kill"],
            reponse_correcte: "docker stop",
            explication: "docker stop envoie un signal SIGTERM au processus principal pour lui permettre de s'arrêter proprement.",
            audio_question: true
          },
          {
            id: "qz2",
            question: "Quelle commande supprime définitivement un conteneur arrêté ?",
            options: ["docker stop", "docker rm", "docker rmi", "docker clear"],
            reponse_correcte: "docker rm",
            explication: "docker rm efface l'instance du conteneur du disque. docker rmi supprime l'image.",
            audio_question: true
          },
          {
            id: "qz3",
            question: "Quel outil historique orchestre le démon Docker sur macOS et Windows ?",
            options: ["VirtualBox", "Docker Desktop (via Hyperkit / WSL2)", "Nginx", "Command Line"],
            reponse_correcte: "Docker Desktop (via Hyperkit / WSL2)",
            explication: "Puisque les conteneurs partagent le noyau Linux, macOS et Windows lancent une mini machine virtuelle Linux en tâche de fond pour faire fonctionner Docker.",
            audio_question: true
          },
          {
            id: "qz4",
            question: "Comment entrer de manière interactive dans le shell d'un conteneur en cours d'exécution ?",
            options: ["docker run -it", "docker exec -it [nom_conteneur] /bin/bash", "docker ssh", "docker connect"],
            reponse_correcte: "docker exec -it [nom_conteneur] /bin/bash",
            explication: "docker exec lance un nouveau processus (ex: un terminal bash) à l'intérieur d'un conteneur existant.",
            audio_question: true
          },
          {
            id: "qz5",
            question: "Qu'est-ce qu'un volume Docker ?",
            options: [
              "Le réglage du son du conteneur",
              "Un mécanisme persistant pour sauvegarder les données en dehors du cycle de vie du conteneur",
              "La taille maximale en Go du conteneur",
              "Le nombre maximal d'images stockées"
            ],
            reponse_correcte: "Un mécanisme persistant pour sauvegarder les données en dehors du cycle de vie du conteneur",
            explication: "Les volumes permettent de conserver les données (fichiers de bases de données, uploads) même si le conteneur est détruit et recréé.",
            audio_question: true
          }
        ]
      }
    },
    {
      id_lecon: "docker-lecon-2",
      titre: "Écrire un Dockerfile et gérer les images",
      ordre: 2,
      duree_estimee_minutes: 30,
      contenu: `
        <h2>Qu'est-ce qu'un Dockerfile ?</h2>
        <p>Le <strong>Dockerfile</strong> est un fichier texte simple contenant une suite d'instructions exécutées séquentiellement par Docker pour construire une image personnalisée.</p>

        <h3>Instructions fondamentales d'un Dockerfile</h3>
        <ul>
          <li><code>FROM</code> : Définit l'image de base (ex: <code>FROM node:18-alpine</code>).</li>
          <li><code>WORKDIR</code> : Fixe le répertoire de travail pour les instructions suivantes.</li>
          <li><code>COPY</code> / <code>ADD</code> : Copie des fichiers locaux dans le système de fichiers de l'image.</li>
          <li><code>RUN</code> : Exécute des commandes lors de la construction (build) de l'image (ex: installer des dépendances).</li>
          <li><code>ENV</code> : Définit des variables d'environnement.</li>
          <li><code>EXPOSE</code> : Documente le port réseau d'écoute du conteneur.</li>
          <li><code>CMD</code> : Spécifie la commande exécutée par défaut au démarrage du conteneur. Il ne peut y avoir qu'une seule instruction CMD.</li>
        </ul>

        <h3>Le cache de couches (Layers)</h3>
        <p>Chaque ligne d'instruction du Dockerfile crée une couche d'image en lecture seule. Docker met ces couches en cache. Si un fichier copié ou une instruction ne change pas lors du prochain build, Docker réutilise le cache, accélérant considérablement le processus.</p>

        <pre><code># Exemple concret de Dockerfile pour Node.js
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
        </code></pre>
      `,
      exercices: [
        {
          id_exercice: "docker-ex-2-1",
          question_consigne: "Quelle instruction du Dockerfile définit l'image de départ (image de base) ?",
          type_exercice: "QCM",
          options: ["START", "BASE", "FROM", "IMPORT"],
          reponse_correcte: "FROM",
          explication: "Toutes les images Docker (sauf celles partant de scratch) débutent par l'instruction FROM."
        },
        {
          id_exercice: "docker-ex-2-2",
          question_consigne: "Quelle est la différence fondamentale entre RUN et CMD dans un Dockerfile ?",
          type_exercice: "QCM",
          options: [
            "RUN s'exécute lors du build pour construire l'image ; CMD s'exécute lors du lancement du conteneur",
            "CMD s'exécute lors du build ; RUN lors du démarrage",
            "RUN n'autorise que des scripts Shell",
            "Il n'y a aucune différence"
          ],
          reponse_correcte: "RUN s'exécute lors du build pour construire l'image ; CMD s'exécute lors du lancement du conteneur",
          explication: "RUN installe des composants ou prépare des fichiers figés dans l'image finale, tandis que CMD est le point de départ de l'exécution du conteneur."
        },
        {
          id_exercice: "docker-ex-2-3",
          question_consigne: "Quelle commande construit l'image Docker à partir d'un Dockerfile dans le répertoire courant ?",
          type_exercice: "QCM",
          options: ["docker run .", "docker build -t mon-image .", "docker make .", "docker create-image"],
          reponse_correcte: "docker build -t mon-image .",
          explication: "La commande 'docker build' suivie du chemin (le point '.' pour le dossier courant) et du tag (-t) construit l'image."
        }
      ],
      evaluation: {
        id_evaluation: "docker-eval-2",
        titre: "Évaluation - Gestion des Images",
        note_de_passage: 70,
        questions: [
          {
            id: "q2-1",
            question: "Lequel de ces fichiers permet d'exclure des fichiers locaux (comme node_modules ou .git) du contexte de build de l'image ?",
            options: [".gitignore", ".dockerignore", ".env", "docker-compose.yml"],
            reponse_correcte: ".dockerignore",
            explication: ".dockerignore évite de copier des données lourdes ou sensibles dans le démon Docker lors du build."
          },
          {
            id: "q2-2",
            question: "Combien d'instructions CMD peut-on avoir et exécuter par Dockerfile ?",
            options: ["Aucune", "Une seule", "Cinq au maximum", "Autant que de couches RUN"],
            reponse_correcte: "Une seule",
            explication: "Si plusieurs CMD sont spécifiées, seule la dernière ligne CMD sera prise en compte au démarrage du conteneur."
          },
          {
            id: "q2-3",
            question: "Que signifie le tag 'latest' associé à une image Docker ?",
            options: [
              "C'est la version stable à support de longue durée (LTS)",
              "C'est l'étiquette par défaut attribuée à la version compilée la plus récente en l'absence de tag précis",
              "C'est une image ultra-sécurisée",
              "C'est une image vide"
            ],
            reponse_correcte: "C'est l'étiquette par défaut attribuée à la version compilée la plus récente en l'absence de tag précis",
            explication: "'latest' n'est qu'un libellé textuel appliqué par défaut, il ne garantit pas automatiquement que c'est la dernière version absolue sortie."
          },
          {
            id: "q2-4",
            question: "Quel module de base de données convient le mieux pour stocker l'historique d'une image Docker compilée ?",
            options: ["Un registre d'images (Image Registry)", "Une base SQL locale", "Un volume local", "Un dépôt Git standard"],
            reponse_correcte: "Un registre d'images (Image Registry)",
            explication: "Les registres (comme Docker Hub ou Amazon ECR) stockent et distribuent les images d'applications packagées."
          },
          {
            id: "q2-5",
            question: "Comment supprime-t-on une image Docker locale du disque ?",
            options: ["docker rm [image]", "docker stop [image]", "docker rmi [image]", "docker delete [image]"],
            reponse_correcte: "docker rmi [image]",
            explication: "La commande 'rmi' (remove image) détruit l'image locale si elle n'est plus utilisée par des conteneurs actifs ou arrêtés."
          }
        ]
      },
      quiz_final: {
        questions: [
          {
            id: "qz2-1",
            question: "Quel format utilise de préférence la syntaxe de CMD (format JSON/Exec) ?",
            options: [
              '["commande", "argument1", "argument2"]',
              '"commande argument1"',
              "commande(argument1)",
              "XML structure"
            ],
            reponse_correcte: '["commande", "argument1", "argument2"]',
            explication: "Le format JSON/exec [] évite d'invoquer l'interpréteur de shell par défaut, exécutant directement le binaire.",
            audio_question: true
          },
          {
            id: "qz2-2",
            question: "Dans un Dockerfile, à quoi sert WORKDIR ?",
            options: [
              "À donner des droits root à l'application",
              "À définir le dossier par défaut pour les commandes RUN, CMD, ENTRYPOINT, COPY et ADD qui suivent",
              "À télécharger des dépendances",
              "À arrêter le conteneur"
            ],
            reponse_correcte: "À définir le dossier par défaut pour les commandes RUN, CMD, ENTRYPOINT, COPY et ADD qui suivent",
            explication: "WORKDIR crée automatiquement le répertoire s'il n'existe pas et s'y déplace pour les commandes suivantes.",
            audio_question: true
          },
          {
            id: "qz2-3",
            question: "Quelle instruction permet de définir des variables d'environnement immuables ou dynamiques ?",
            options: ["VAR", "ENV", "SET", "DEFINE"],
            reponse_correcte: "ENV",
            explication: "L'instruction ENV rend la variable d'environnement disponible durant le build et lors de l'exécution du conteneur.",
            audio_question: true
          },
          {
            id: "qz2-4",
            question: "Pourquoi est-il conseillé de mettre 'RUN npm install' avant 'COPY . .' ?",
            options: [
              "Pour des raisons de sécurité réseau",
              "Pour optimiser le cache de couches de Docker et éviter de réinstaller les dépendances à chaque modification de code source",
              "Parce que node l'impose",
              "Pour réduire la taille de l'OS de base"
            ],
            reponse_correcte: "Pour optimiser le cache de couches de Docker et éviter de réinstaller les dépendances à chaque modification de code source",
            explication: "Si package.json ne change pas, Docker réutilise le cache de 'npm install' au lieu de tout réinstaller.",
            audio_question: true
          },
          {
            id: "qz2-5",
            question: "Quelle commande envoie une image locale sur le Docker Hub ?",
            options: ["docker send", "docker push", "docker publish", "docker release"],
            reponse_correcte: "docker push",
            explication: "La commande 'docker push [nom_image]' téléverse l'image vers le dépôt distant configuré.",
            audio_question: true
          }
        ]
      }
    },
    {
      id_lecon: "docker-lecon-3",
      titre: "Orchestration multi-conteneurs avec Docker Compose",
      ordre: 3,
      duree_estimee_minutes: 30,
      contenu: `
        <h2>Pourquoi Docker Compose ?</h2>
        <p>Une application moderne est rarement constituée d'un seul bloc. Elle contient souvent une API backend, une application web frontend, une base de données relationnelle et éventuellement un serveur de cache. Lancer et configurer tous ces conteneurs manuellement avec <code>docker run</code> devient vite fastidieux.</p>

        <h3>Le rôle de Docker Compose</h3>
        <p>Docker Compose permet de définir l'ensemble d'une architecture multi-conteneurs dans un unique fichier de configuration au format YAML, généralement nommé <code>docker-compose.yml</code>.</p>

        <h3>Structure d'un fichier docker-compose.yml</h3>
        <pre><code>version: '3.8'
services:
  web:
    build: .
    ports:
      - "3000:3000"
    depends_on:
      - db
  db:
    image: postgres:15-alpine
    environment:
      POSTGRES_PASSWORD: secret_password
    volumes:
      - pgdata:/var/lib/postgresql/data

volumes:
  pgdata:
        </code></pre>

        <h3>Commandes Docker Compose fondamentales</h3>
        <ul>
          <li><code>docker-compose up</code> : Construit, crée et démarre tous les services définis. L'option <code>-d</code> lance les services en arrière-plan.</li>
          <li><code>docker-compose down</code> : Arrête et supprime tous les conteneurs et réseaux créés par le fichier Compose (les volumes sont préservés).</li>
          <li><code>docker-compose ps</code> : Affiche le statut des services liés au projet en cours.</li>
        </ul>
      `,
      exercices: [
        {
          id_exercice: "docker-ex-3-1",
          question_consigne: "Quel est le nom du fichier par défaut lu par l'outil Docker Compose ?",
          type_exercice: "QCM",
          options: ["dockerfile.yml", "docker-compose.yml", "compose-config.json", "compose.txt"],
          reponse_correcte: "docker-compose.yml",
          explication: "Le fichier officiel standardisé pour décrire les architectures multi-services est 'docker-compose.yml'."
        },
        {
          id_exercice: "docker-ex-3-2",
          question_consigne: "Quelle commande démarre tous les services décrits dans le fichier Compose en arrière-plan ?",
          type_exercice: "QCM",
          options: ["docker-compose start", "docker-compose run", "docker-compose up -d", "docker-compose execute"],
          reponse_correcte: "docker-compose up -d",
          explication: "'up' initialise l'infrastructure et '-d' détache le terminal pour la laisser tourner en arrière-plan."
        },
        {
          id_exercice: "docker-ex-3-3",
          question_consigne: "À quoi sert la directive 'depends_on' dans un fichier Compose ?",
          type_exercice: "QCM",
          options: [
            "À lier des domaines internet",
            "À définir l'ordre de démarrage des conteneurs",
            "À crypter les communications réseau",
            "À limiter la consommation CPU"
          ],
          reponse_correcte: "À définir l'ordre de démarrage des conteneurs",
          explication: "'depends_on' s'assure qu'un service (ex: la base de données) est instancié avant qu'un autre (ex: l'API web) ne soit lancé."
        }
      ],
      evaluation: {
        id_evaluation: "docker-eval-3",
        titre: "Évaluation - Orchestration Docker Compose",
        note_de_passage: 70,
        questions: [
          {
            id: "q3-1",
            question: "Quelle commande arrête et supprime les conteneurs et les réseaux créés par Docker Compose ?",
            options: ["docker-compose stop", "docker-compose down", "docker-compose rm", "docker-compose clean"],
            reponse_correcte: "docker-compose down",
            explication: "down effectue un nettoyage complet des conteneurs et réseaux créés lors de l'appel à 'up'."
          },
          {
            id: "q3-2",
            question: "Les volumes déclarés dans docker-compose.yml sont-ils effacés par défaut lors d'un 'docker-compose down' ?",
            options: [
              "Oui, toujours",
              "Non, ils sont conservés pour préserver les données de manière persistante",
              "Uniquement si la base SQL plante",
              "Ils sont transférés sur le Docker Hub"
            ],
            reponse_correcte: "Non, ils sont conservés pour préserver les données de manière persistante",
            explication: "Pour effacer également les volumes, il faut rajouter le drapeau '-v' (ex: docker-compose down -v)."
          },
          {
            id: "q3-3",
            question: "Comment Docker Compose permet-il aux services de communiquer entre eux ?",
            options: [
              "Par le réseau local de l'hôte",
              "En créant un réseau virtuel privé par défaut où chaque service est accessible via son nom dans le fichier YAML",
              "Via des requêtes HTTP publiques obligatoires",
              "En partageant la mémoire vive brute"
            ],
            reponse_correcte: "En créant un réseau virtuel privé par défaut où chaque service est accessible via son nom dans le fichier YAML",
            explication: "Le DNS interne de Docker résout le nom du service (ex: 'db') en adresse IP privée du conteneur correspondant."
          },
          {
            id: "q3-4",
            question: "Quelle commande reconstruit les images définies avec la directive 'build' sans démarrer les conteneurs ?",
            options: ["docker-compose build", "docker-compose rebuild", "docker-compose compile", "docker-compose init"],
            reponse_correcte: "docker-compose build",
            explication: "build déclenche l'exécution des Dockerfiles liés aux différents services."
          },
          {
            id: "q3-5",
            question: "Quelle option de 'docker-compose logs' permet de suivre l'affichage des logs en continu dans son terminal ?",
            options: ["-d", "-f (follow)", "-s", "-t"],
            reponse_correcte: "-f (follow)",
            explication: "Le drapeau '-f' (ou '--follow') maintient la connexion et affiche les nouvelles lignes de log à la volée."
          }
        ]
      },
      quiz_final: {
        questions: [
          {
            id: "qz3-1",
            question: "Lequel de ces éléments n'est pas un bloc racine standard d'un fichier docker-compose.yml ?",
            options: ["services", "networks", "volumes", "controllers"],
            reponse_correcte: "controllers",
            explication: "services, networks et volumes sont des déclarations racines standards. controllers n'existe pas.",
            audio_question: true
          },
          {
            id: "qz3-2",
            question: "Quel format est utilisé pour structurer le fichier docker-compose.yml ?",
            options: ["JSON", "XML", "YAML", "INI"],
            reponse_correcte: "YAML",
            explication: "Docker Compose s'appuie à 100% sur la syntaxe et la mise en page de YAML.",
            audio_question: true
          },
          {
            id: "qz3-3",
            question: "Peut-on utiliser des variables d'environnement dans un fichier docker-compose.yml ?",
            options: [
              "Oui, en les chargeant depuis un fichier .env",
              "Non, tout doit être écrit en dur",
              "Uniquement pour le mot de passe root",
              "Seulement sur Linux"
            ],
            reponse_correcte: "Oui, en les chargeant depuis un fichier .env",
            explication: "Compose lit le fichier .env du répertoire courant et injecte les variables dans le template YAML.",
            audio_question: true
          },
          {
            id: "qz3-4",
            question: "Quelle directive permet de monter un dossier local du projet dans le conteneur en cours d'exécution ?",
            options: ["mounts", "volumes (bind mount)", "links", "folders"],
            reponse_correcte: "volumes (bind mount)",
            explication: "La syntaxe '- ./code:/app' mappe le répertoire local './code' dans le dossier '/app' du conteneur.",
            audio_question: true
          },
          {
            id: "qz3-5",
            question: "Quelle est la commande pour lister les conteneurs d'un projet Compose spécifique ?",
            options: ["docker-compose ps", "docker-compose list", "docker-compose status", "docker-compose run-list"],
            reponse_correcte: "docker-compose ps",
            explication: "docker-compose ps limite l'affichage aux services décrits par le fichier du dossier courant.",
            audio_question: true
          }
        ]
      }
    },
    {
      id_lecon: "docker-lecon-4",
      titre: "Architecture de Kubernetes et concepts clés",
      ordre: 4,
      duree_estimee_minutes: 40,
      contenu: `
        <h2>Qu'est-ce que Kubernetes (K8s) ?</h2>
        <p>Si Docker permet de lancer des conteneurs sur une machine unique, **Kubernetes** est un système d'orchestration open-source conçu par Google permettant d'automatiser le déploiement, la mise à l'échelle et la gestion d'applications conteneurisées sur un **cluster de serveurs**.</p>

        <h3>L'architecture globale d'un cluster Kubernetes</h3>
        <p>Un cluster K8s se compose de deux grandes entités :</p>
        <ol>
          <li><strong>Le Control Plane (Master Nodes)</strong> : Le cerveau du cluster. Il prend les décisions globales (planification des pods, détection des pannes). Il comprend des composants clés :
            <ul>
              <li><code>kube-apiserver</code> : L'API d'entrée exposant l'interface d'administration.</li>
              <li><code>etcd</code> : La base de données clé-valeur distribuée stockant toute la configuration du cluster.</li>
              <li><code>kube-scheduler</code> : Décide sur quel nœud de travail exécuter les nouveaux conteneurs.</li>
              <li><code>kube-controller-manager</code> : Surveille l'état du cluster (ex: maintenir le nombre de replicas).</li>
            </ul>
          </li>
          <li><strong>Les Worker Nodes</strong> : Les machines physiques ou virtuelles qui exécutent réellement les applications. Ils intègrent :
            <ul>
              <li><code>kubelet</code> : L'agent s'assurant que les conteneurs tournent correctement dans les Pods.</li>
              <li><code>kube-proxy</code> : Gère les règles réseau et l'équilibrage de charge pour les conteneurs.</li>
              <li>Un runtime de conteneur (ex: containerd).</li>
            </ul>
          </li>
        </ol>
      `,
      exercices: [
        {
          id_exercice: "docker-ex-4-1",
          question_consigne: "Quel composant de Kubernetes est la base de données de configuration clé-valeur globale ?",
          type_exercice: "QCM",
          options: ["kube-apiserver", "etcd", "kube-scheduler", "kubelet"],
          reponse_correcte: "etcd",
          explication: "etcd stocke de manière hautement disponible l'état réel et la configuration de l'ensemble du cluster."
        },
        {
          id_exercice: "docker-ex-4-2",
          question_consigne: "Quel agent s'exécute sur chaque Worker Node pour veiller à la bonne exécution des Pods ?",
          type_exercice: "QCM",
          options: ["kubelet", "kube-proxy", "etcd", "kube-scheduler"],
          reponse_correcte: "kubelet",
          explication: "La kubelet lit les spécifications de pods (PodSpecs) fournies par le Control Plane et s'assure que les conteneurs décrits sont sains."
        },
        {
          id_exercice: "docker-ex-4-3",
          question_consigne: "Comment appelle-t-on le cerveau central du cluster K8s ?",
          type_exercice: "QCM",
          options: ["Le Data Plane", "Le Control Plane", "Le Proxy Plane", "L'Orchestrateur local"],
          reponse_correcte: "Le Control Plane",
          explication: "Le Control Plane (autrefois Master) pilote l'état global du cluster et gère la planification."
        }
      ],
      evaluation: {
        id_evaluation: "docker-eval-4",
        titre: "Évaluation - Architecture Kubernetes",
        note_de_passage: 70,
        questions: [
          {
            id: "q4-1",
            question: "Quel binaire / outil CLI officiel permet de piloter et d'envoyer des instructions à l'API server de Kubernetes ?",
            options: ["docker-cli", "kubectl", "kube-admin", "k8s-console"],
            reponse_correcte: "kubectl",
            explication: "kubectl (kube control) est le client en ligne de commande officiel standard pour interagir avec l'API K8s."
          },
          {
            id: "q4-2",
            question: "Lequel de ces composants décide du nœud de travail (Worker Node) sur lequel positionner un nouveau conteneur ?",
            options: ["kubelet", "kube-scheduler", "etcd", "kube-proxy"],
            reponse_correcte: "kube-scheduler",
            explication: "Le scheduler analyse les contraintes de ressources (CPU, RAM demandés) pour placer le Pod sur le nœud le plus adapté."
          },
          {
            id: "q4-3",
            question: "Quelle entreprise est à l'origine du projet Kubernetes avant d'en faire don à la CNCF ?",
            options: ["Docker Inc.", "Microsoft", "Google", "Red Hat"],
            reponse_correcte: "Google",
            explication: "Google a conçu Kubernetes sous le nom de projet Borg avant de le publier en open-source en 2014."
          },
          {
            id: "q4-4",
            question: "Que signifie le sigle CNCF ?",
            options: [
              "Cloud Native Computing Foundation",
              "Container Network Connection Federation",
              "Central Node Control Foundation",
              "Compute Node Configuration Framework"
            ],
            reponse_correcte: "Cloud Native Computing Foundation",
            explication: "La CNCF gère le développement de l'écosystème cloud-native (Kubernetes, Prometheus, Helm, Envoy)."
          },
          {
            id: "q4-5",
            question: "Quel composant gère la redirection réseau et l'équilibrage de charge au niveau de chaque nœud ?",
            options: ["kubelet", "kube-proxy", "ingress-controller", "kube-apiserver"],
            reponse_correcte: "kube-proxy",
            explication: "kube-proxy maintient les règles réseau de l'hôte et gère le routage des paquets vers les bons Pods."
          }
        ]
      },
      quiz_final: {
        questions: [
          {
            id: "qz4-1",
            question: "K8s est-il un raccourci pour Kubernetes ?",
            options: [
              "Oui, car il y a 8 lettres entre le K et le S",
              "Non, c'est une autre technologie",
              "C'est la version 8 de Kubernetes",
              "Un protocole réseau"
            ],
            reponse_correcte: "Oui, car il y a 8 lettres entre le K et le S",
            explication: "Il s'agit d'un numéronyme classique de l'informatique.",
            audio_question: true
          },
          {
            id: "qz4-2",
            question: "Où s'enregistre la configuration déclarative (YAML) soumise à Kubernetes ?",
            options: ["Sur le disque dur du client", "Dans la base de données etcd", "Dans le cache du navigateur", "Dans le bios du serveur"],
            reponse_correcte: "Dans la base de données etcd",
            explication: "Toutes les ressources déclarées (deployments, pods) sont stockées dans le magasin etcd.",
            audio_question: true
          },
          {
            id: "qz4-3",
            question: "À quoi sert l'apiserver dans le Control Plane ?",
            options: [
              "À tester la vitesse du réseau",
              "À exposer l'API REST de Kubernetes servant de point de communication pour tous les composants internes et externes",
              "À compiler le code source des conteneurs",
              "À stocker les images Docker"
            ],
            reponse_correcte: "À exposer l'API REST de Kubernetes servant de point de communication pour tous les composants internes et externes",
            explication: "Le kube-apiserver est la seule porte d'entrée autorisée pour modifier l'état du cluster.",
            audio_question: true
          },
          {
            id: "qz4-4",
            question: "Le cluster K8s peut-il s'auto-guérir (self-healing) ?",
            options: [
              "Non, il faut réinstaller à la main",
              "Oui, en recréant automatiquement les conteneurs qui échouent",
              "Seulement si on paie une licence",
              "Uniquement sur AWS"
            ],
            reponse_correcte: "Oui, en recréant automatiquement les conteneurs qui échouent",
            explication: "Le Control Plane surveille en permanence l'état et redémarre les Pods si un nœud tombe en panne.",
            audio_question: true
          },
          {
            id: "qz4-5",
            question: "Quel runtime de conteneur est aujourd'hui le plus utilisé sous Kubernetes à la place de Docker ?",
            options: ["rkt", "containerd ou CRI-O", "virtualbox", "lxc"],
            reponse_correcte: "containerd ou CRI-O",
            explication: "K8s utilise des runtimes légers conformes aux spécifications CRI (Container Runtime Interface).",
            audio_question: true
          }
        ]
      }
    },
    {
      id_lecon: "docker-lecon-5",
      titre: "Déploiements, Pods et Services Kubernetes",
      ordre: 5,
      duree_estimee_minutes: 45,
      contenu: `
        <h2>Les ressources fondamentales de Kubernetes</h2>
        <p>Dans Kubernetes, vous ne déployez jamais un conteneur seul directement. Vous manipulez des abstractions représentées par des fichiers de configuration YAML.</p>

        <h3>Le Pod : L'unité de base</h3>
        <p>Le **Pod** est le plus petit composant configurable dans Kubernetes. Il représente un groupe d'un ou plusieurs conteneurs partageant le même espace réseau (IP, ports) et les mêmes volumes de stockage.</p>

        <h3>Le Deployment : Gérer l'état désiré</h3>
        <p>Le **Deployment** est une ressource de niveau supérieur qui orchestre la création et la mise à l'échelle des Pods. Il permet de définir le nombre de répliques (replicas) souhaité. Si un Pod meurt, le Deployment en crée un autre pour le remplacer.</p>

        <pre><code># Exemple de fichier deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: nginx-deployment
spec:
  replicas: 3
  selector:
    matchLabels:
      app: nginx
  template:
    metadata:
      labels:
        app: nginx
    spec:
      containers:
      - name: nginx
        image: nginx:1.21
        ports:
        - containerPort: 80
        </code></pre>

        <h3>Le Service : Exposer les applications</h3>
        <p>Les Pods sont éphémères : leur adresse IP change à chaque recréation. Le **Service** fournit une adresse IP stable et un nom DNS pour router le trafic vers un groupe de Pods, faisant office d'équilibreur de charge (load balancer).</p>
      `,
      exercices: [
        {
          id_exercice: "docker-ex-5-1",
          question_consigne: "Quelle est la plus petite unité de calcul déployable dans Kubernetes ?",
          type_exercice: "QCM",
          options: ["Le Conteneur", "Le Pod", "Le Service", "Le Deployment"],
          reponse_correcte: "Le Pod",
          explication: "Un Pod emballe un ou plusieurs conteneurs liés fonctionnellement."
        },
        {
          id_exercice: "docker-ex-5-2",
          question_consigne: "Quelle ressource K8s permet de garantir qu'un nombre précis de répliques d'un Pod tourne en permanence ?",
          type_exercice: "QCM",
          options: ["Le Pod direct", "Le Service", "Le Deployment (via ReplicaSet)", "L'Ingress"],
          reponse_correcte: "Le Deployment (via ReplicaSet)",
          explication: "Le Deployment pilote le ReplicaSet chargé de démarrer ou détruire des instances pour coller au nombre de 'replicas' configuré."
        },
        {
          id_exercice: "docker-ex-5-3",
          question_consigne: "Comment expose-t-on de manière stable un ensemble de Pods éphémères à l'intérieur ou à l'extérieur du cluster ?",
          type_exercice: "QCM",
          options: ["En écrivant leurs IP en dur", "À l'aide d'une ressource Service", "Via le démon Docker", "K8s ne le permet pas"],
          reponse_correcte: "À l'aide d'une ressource Service",
          explication: "Le Service sert d'adresse d'accès virtuelle stable (DNS) et équilibre les requêtes vers les Pods cibles."
        }
      ],
      evaluation: {
        id_evaluation: "docker-eval-5",
        titre: "Évaluation - Déploiements et Exposition K8s",
        note_de_passage: 70,
        questions: [
          {
            id: "q5-1",
            question: "Quel type de Service expose l'application sur un port statique sur chaque nœud du cluster (NodePort) ?",
            options: ["ClusterIP", "NodePort", "LoadBalancer", "ExternalName"],
            reponse_correcte: "NodePort",
            explication: "NodePort rend le service accessible de l'extérieur en ouvrant un port spécifique (généralement entre 30000 et 32767) sur toutes les machines du cluster."
          },
          {
            id: "q5-2",
            question: "Quelle commande permet d'appliquer un fichier manifest YAML (ex: deployment.yaml) dans le cluster ?",
            options: ["kubectl run deployment.yaml", "kubectl apply -f deployment.yaml", "kubectl create deployment.yaml", "kubectl start deployment.yaml"],
            reponse_correcte: "kubectl apply -f deployment.yaml",
            explication: "'kubectl apply -f' configure ou met à jour les ressources du cluster en lisant le fichier YAML fourni."
          },
          {
            id: "q5-3",
            question: "Quel type de Service est la valeur par défaut et n'expose l'application qu'à l'intérieur du cluster ?",
            options: ["ClusterIP", "NodePort", "LoadBalancer", "HostPort"],
            reponse_correcte: "ClusterIP",
            explication: "ClusterIP alloue une adresse IP interne invisible depuis l'extérieur du réseau de Kubernetes."
          },
          {
            id: "q5-4",
            question: "Comment Kubernetes associe-t-il les Services aux bons Pods ?",
            options: [
              "Par l'adresse IP écrite en dur",
              "Par des sélecteurs d'étiquettes (Label Selectors)",
              "Au hasard",
              "Par le nom du conteneur principal"
            ],
            reponse_correcte: "Par des sélecteurs d'étiquettes (Label Selectors)",
            explication: "Le Service cible les Pods dont les 'labels' correspondent à son champ 'selector'."
          },
          {
            id: "q5-5",
            question: "Quelle ressource K8s avancée gère les accès externes HTTP/HTTPS vers les services du cluster (routage applicatif) ?",
            options: ["Service", "Deployment", "Ingress", "ConfigMap"],
            reponse_correcte: "Ingress",
            explication: "L'Ingress configure des règles de routage (ex: domaine.com/api -> service-api) gérées par un Ingress Controller (ex: Nginx Ingress)."
          }
        ]
      },
      quiz_final: {
        questions: [
          {
            id: "qz5-1",
            question: "Quelle commande liste tous les Pods actifs dans le namespace par défaut ?",
            options: ["kubectl list pods", "kubectl get pods", "kubectl show pods", "kubectl ps"],
            reponse_correcte: "kubectl get pods",
            explication: "La commande standard pour lister des ressources est 'kubectl get [type_ressource]'.",
            audio_question: true
          },
          {
            id: "qz5-2",
            question: "Quelle commande permet d'obtenir les détails d'un Pod en panne (logs) ?",
            options: ["kubectl logs [nom_pod]", "kubectl get logs [nom_pod]", "docker logs [nom_pod]", "kubectl debug [nom_pod]"],
            reponse_correcte: "kubectl logs [nom_pod]",
            explication: "'kubectl logs' extrait les flux stdout/stderr du ou des conteneurs s'exécutant dans le Pod.",
            audio_question: true
          },
          {
            id: "qz5-3",
            question: "À quoi sert la commande 'kubectl describe' ?",
            options: [
              "À supprimer des ressources",
              "À obtenir des informations détaillées et l'historique des événements (events) d'une ressource",
              "À modifier le code source du conteneur",
              "À afficher la version de Kubernetes"
            ],
            reponse_correcte: "À obtenir des informations détaillées et l'historique des événements (events) d'une ressource",
            explication: "describe est crucial pour le débugging, montrant les erreurs de montage, de tirage d'images, etc.",
            audio_question: true
          },
          {
            id: "qz5-4",
            question: "Les conteneurs d'un même Pod partagent-ils la même adresse IP ?",
            options: [
              "Oui, ils communiquent entre eux via localhost",
              "Non, chacun a son IP distincte",
              "Uniquement si on utilise IPv6",
              "Les Pods n'ont pas d'IP"
            ],
            reponse_correcte: "Oui, ils communiquent entre eux via localhost",
            explication: "Tous les conteneurs d'un même Pod résident dans le même namespace réseau.",
            audio_question: true
          },
          {
            id: "qz5-5",
            question: "Quel outil de packaging populaire permet d'installer des architectures Kubernetes préconfigurées (Charts) ?",
            options: ["npm", "Maven", "Helm", "Composer"],
            reponse_correcte: "Helm",
            explication: "Helm est souvent désigné comme le gestionnaire de paquets officiel pour Kubernetes.",
            audio_question: true
          }
        ]
      }
    }
  ]
};
