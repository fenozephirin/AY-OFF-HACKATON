export const phpCourse = {
  id_cours: "php-symfony",
  titre: "PHP 8 & Symfony 7",
  description: "Créez des applications web robustes et évolutives avec Symfony, Doctrine et Twig/API Platform.",
  niveau: "Tous niveaux",
  categorie: "Web",
  icon: "Code2",
  couleur_theme: "#1d4ed8",
  version: "v1.0",
  lecons: [
    {
      id_lecon: "php-lecon-1",
      titre: "Introduction à PHP 8 Moderne",
      ordre: 1,
      duree_estimee_minutes: 25,
      contenu: `
        <h2>Introduction à PHP 8</h2>
        <p>PHP (Hypertext Preprocessor) est le langage de programmation côté serveur le plus utilisé sur le Web, propulsant plus de 75 % des sites internet mondiaux. Loin de l'image de ses premières versions, PHP 8+ est un langage moderne, orienté objet, typé et doté de performances de premier plan grâce au compilateur JIT (Just-in-Time).</p>

        <h3>Le typage strict en PHP moderne</h3>
        <p>Pour assurer la robustesse du code, PHP permet de déclarer un typage strict en début de fichier. Cela oblige l'interpréteur à lever des erreurs en cas d'incohérence de types de variables ou de retours de fonctions.</p>

        <h3>Nouvelles syntaxes majeures de PHP 8</h3>
        <ul>
          <li><strong>Constructor Promotion</strong> : Permet de déclarer et d'initialiser les attributs directement dans les paramètres du constructeur.</li>
          <li><strong>Union Types</strong> : Permet d'indiquer plusieurs types possibles pour un argument ou un retour (ex: <code>string|int</code>).</li>
          <li><strong>Match Expression</strong> : Une alternative plus puissante et stricte au traditionnel <code>switch</code>, retournant directement une valeur.</li>
          <li><strong>Nullsafe Operator</strong> : Permet d'enchaîner des appels de méthodes sans vérifier manuellement la valeur nulle à chaque étape (<code>$user?->getProfile()?->getAvatar()</code>).</li>
        </ul>

        <pre><code>&lt;?php
declare(strict_types=1);

class User {
    // Utilisation de la promotion de constructeur (PHP 8)
    public function __construct(
        private string $name,
        private int $age
    ) {}

    public function getInfo(): string {
        return "Nom: {$this-&gt;name}, Âge: {$this-&gt;age}";
    }
}

$user = new User("Alex", 28);
echo $user-&gt;getInfo();
        </code></pre>
      `,
      exercices: [
        {
          id_exercice: "php-ex-1-1",
          question_consigne: "Quelle directive doit être placée tout en haut d'un fichier PHP pour forcer le typage strict ?",
          type_exercice: "QCM",
          options: [
            "strict_mode(1);",
            "declare(strict_types=1);",
            "use type strict;",
            "define('STRICT', true);"
          ],
          reponse_correcte: "declare(strict_types=1);",
          explication: "Cette directive oblige PHP à respecter strictement les types déclarés au lieu de faire des conversions implicites."
        },
        {
          id_exercice: "php-ex-1-2",
          question_consigne: "Quelle structure apparue en PHP 8 remplace avantageusement le 'switch' en effectuant des comparaisons strictes et en retournant des valeurs ?",
          type_exercice: "QCM",
          options: ["match", "select", "choose", "check"],
          reponse_correcte: "match",
          explication: "L'expression 'match' est plus concise que 'switch' et utilise la comparaison stricte (===)."
        },
        {
          id_exercice: "php-ex-1-3",
          question_consigne: "Comment appelle-t-on la syntaxe PHP 8 raccourcie pour déclarer et initialiser des propriétés de classe directement dans le constructeur ?",
          type_exercice: "QCM",
          options: [
            "Auto Properties",
            "Constructor Property Promotion",
            "Inline Attributes",
            "Fast Inject"
          ],
          reponse_correcte: "Constructor Property Promotion",
          explication: "La promotion de propriétés de constructeur évite de devoir répéter la déclaration de la propriété, son affectation et sa définition dans les paramètres."
        }
      ],
      evaluation: {
        id_evaluation: "php-eval-1",
        titre: "Évaluation - PHP 8 Moderne",
        note_de_passage: 70,
        questions: [
          {
            id: "q1",
            question: "Lequel de ces opérateurs introduits en PHP 8 évite des vérifications de nullité en cascade ?",
            options: ["??", "?-> (Nullsafe Operator)", "?:", "instanceof"],
            reponse_correcte: "?-> (Nullsafe Operator)",
            explication: "L'opérateur nullsafe interrompt l'évaluation de la chaîne et renvoie null dès qu'un des maillons de la chaîne vaut null."
          },
          {
            id: "q2",
            question: "Quel est l'utilitaire par défaut de gestion de dépendances et de paquets dans l'écosystème PHP ?",
            options: ["npm", "pip", "Composer", "Maven"],
            reponse_correcte: "Composer",
            explication: "Composer est le standard absolu pour installer des bibliothèques et gérer l'autoloader en PHP."
          },
          {
            id: "q3",
            question: "Que retourne l'expression 'match' si aucun cas ne correspond et qu'aucune clause 'default' n'est définie ?",
            options: ["null", "Une exception de type UnhandledMatchError", "false", "La première option"],
            reponse_correcte: "Une exception de type UnhandledMatchError",
            explication: "Contrairement à 'switch' qui passe silencieusement au travers, 'match' exige d'être exhaustif ou de définir un cas par défaut sous peine de lever une exception."
          },
          {
            id: "q4",
            question: "Comment écrit-on un type d'union acceptant soit un entier, soit un float en PHP 8 ?",
            options: ["int or float", "int|float", "int/float", "int&float"],
            reponse_correcte: "int|float",
            explication: "La barre verticale '|' symbolise l'union de types en PHP."
          },
          {
            id: "q5",
            question: "Quelle méthode magique est appelée automatiquement lorsqu'un objet est instancié en PHP ?",
            options: ["__init()", "__construct()", "__new()", "__create()"],
            reponse_correcte: "__construct()",
            explication: "__construct est le constructeur natif de la programmation orientée objet en PHP."
          }
        ]
      },
      quiz_final: {
        questions: [
          {
            id: "qz1",
            question: "Quel mot-clé déclare qu'une fonction ne retourne aucune valeur ?",
            options: ["null", "void", "empty", "none"],
            reponse_correcte: "void",
            explication: "'void' indique au compilateur que la fonction s'exécute pour ses effets de bord sans renvoyer de résultat.",
            audio_question: true
          },
          {
            id: "qz2",
            question: "Quel serveur web intégré est souvent lancé localement pour le développement rapide en PHP ?",
            options: ["Nginx", "Apache httpd", "Le serveur de développement interne via php -S", "Tomcat"],
            reponse_correcte: "Le serveur de développement interne via php -S",
            explication: "La commande 'php -S localhost:8000' démarre un serveur HTTP léger parfait pour tester localement.",
            audio_question: true
          },
          {
            id: "qz3",
            question: "Quelle est l'extension standard d'un script PHP ?",
            options: [".html", ".js", ".php", ".py"],
            reponse_correcte: ".php",
            explication: "Les scripts PHP portent l'extension .php pour être interceptés par l'interpréteur du serveur.",
            audio_question: true
          },
          {
            id: "qz4",
            question: "Lequel de ces éléments représente un commentaire sur une ligne en PHP ?",
            options: ["# ou //", "/* */", "<!-- -->", "% Comment"],
            reponse_correcte: "# ou //",
            explication: "PHP accepte le double slash '//' ainsi que le dièse '#' pour les commentaires d'une seule ligne.",
            audio_question: true
          },
          {
            id: "qz5",
            question: "Quel outil compile le code PHP à la volée en code machine natif pour améliorer les performances ?",
            options: ["Opcache JIT", "Composer", "Xdebug", "PHPUnit"],
            reponse_correcte: "Opcache JIT",
            explication: "Le compilateur JIT introduit dans PHP 8 améliore les performances de calcul en évitant l'interprétation constante de l'opencode.",
            audio_question: true
          }
        ]
      }
    },
    {
      id_lecon: "php-lecon-2",
      titre: "Installation et Architecture de Symfony 7",
      ordre: 2,
      duree_estimee_minutes: 30,
      contenu: `
        <h2>Qu'est-ce que Symfony ?</h2>
        <p>Symfony est un framework MVC (Modèle-Vue-Contrôleur) de développement web PHP de niveau entreprise, créé en 2005 par l'entreprise française SensioLabs. Il est composé de briques logicielles indépendantes et réutilisables appelées <strong>Composants Symfony</strong> (utilisés par d'autres projets majeurs comme Drupal ou Laravel).</p>

        <h3>L'outil CLI Symfony</h3>
        <p>Symfony fournit un outil en ligne de commande (CLI) très performant pour créer de nouveaux projets, administrer le serveur local et générer du code squelette.</p>

        <h3>Structure d'un projet Symfony 7</h3>
        <ul>
          <li><code>bin/console</code> : Le script en ligne de commande pour exécuter des tâches internes (ex: vider le cache, créer des migrations).</li>
          <li><code>config/</code> : Tous les fichiers de configuration de l'application (YAML).</li>
          <li><code>public/</code> : Le dossier racine du serveur web public contenant <code>index.php</code> (le contrôleur frontal unique).</li>
          <li><code>src/</code> : Le code source PHP de l'application (Contrôleurs, Entités, Services).</li>
          <li><code>templates/</code> : Les fichiers de vue HTML utilisant le moteur de rendu <strong>Twig</strong>.</li>
        </ul>

        <pre><code># Créer un nouveau projet Symfony web complet en ligne de commande
symfony new mon-projet --webapp
        </code></pre>
      `,
      exercices: [
        {
          id_exercice: "php-ex-2-1",
          question_consigne: "Quel fichier de la racine d'un projet Symfony sert de contrôleur frontal unique (front controller) pour toutes les requêtes web ?",
          type_exercice: "QCM",
          options: ["src/Kernel.php", "public/index.php", "bin/console", "config/routes.yaml"],
          reponse_correcte: "public/index.php",
          explication: "index.php reçoit toutes les requêtes HTTP, instancie le Kernel de Symfony et lui délègue le traitement."
        },
        {
          id_exercice: "php-ex-2-2",
          question_consigne: "Quel moteur de template HTML est configuré par défaut dans Symfony ?",
          type_exercice: "QCM",
          options: ["Blade", "Twig", "Smarty", "Mustache"],
          reponse_correcte: "Twig",
          explication: "Twig est le moteur de rendu officiel rapide, sécurisé et flexible de Symfony."
        },
        {
          id_exercice: "php-ex-2-3",
          question_consigne: "Comment lance-t-on le serveur de développement local fourni par le CLI de Symfony ?",
          type_exercice: "QCM",
          options: ["php bin/console server:start", "symfony server:start", "composer run server", "apachectl start"],
          reponse_correcte: "symfony server:start",
          explication: "Le CLI Symfony fournit la commande 'server:start' pour démarrer un serveur web local HTTP/HTTPS avec gestion automatique des certificats SSL."
        }
      ],
      evaluation: {
        id_evaluation: "php-eval-2",
        titre: "Évaluation - Architecture Symfony",
        note_de_passage: 70,
        questions: [
          {
            id: "q2-1",
            question: "Quel script situé dans bin/ permet d'exécuter des commandes d'administration ?",
            options: ["bin/admin", "bin/console", "bin/symfony", "bin/phpunit"],
            reponse_correcte: "bin/console",
            explication: "bin/console est l'exécutable CLI du projet pour interagir avec les commandes Symfony."
          },
          {
            id: "q2-2",
            question: "Quel format est principalement utilisé par défaut pour configurer Symfony ?",
            options: ["XML", "JSON", "YAML", "INI"],
            reponse_correcte: "YAML",
            explication: "Bien que Symfony supporte PHP, XML et les Attributs, la configuration de base des bundles se fait majoritairement en YAML."
          },
          {
            id: "q2-3",
            question: "Que fait l'option '--webapp' lors de la création d'un projet avec le CLI Symfony ?",
            options: [
              "Elle configure un projet léger pour une API uniquement",
              "Elle installe tous les packages courants pour une application web classique complète (Twig, ORM, Mailer, etc.)",
              "Elle héberge le projet directement sur internet",
              "Elle génère du code React ou Vue"
            ],
            reponse_correcte: "Elle installe tous les packages courants pour une application web classique complète (Twig, ORM, Mailer, etc.)",
            explication: "--webapp télécharge le profil complet comprenant la sécurité, les formulaires, l'ORM et le moteur de templates."
          },
          {
            id: "q2-4",
            question: "Dans quel dossier range-t-on par convention les classes de services et de logique métier dans un projet Symfony ?",
            options: ["src/Service", "src/Controller", "config/", "templates/"],
            reponse_correcte: "src/Service",
            explication: "Par convention, la logique métier réside dans des dossiers spécialisés sous src/ (comme src/Service)."
          },
          {
            id: "q2-5",
            question: "Quel composant de Symfony charge automatiquement les classes sans avoir à faire d'instructions require ou include manuelles ?",
            options: ["L'Autoloader (géré via Composer)", "Le Router", "Le Security Bundle", "Le Translation Component"],
            reponse_correcte: "L'Autoloader (géré via Composer)",
            explication: "Symfony s'appuie sur l'autoloader PSR-4 de Composer pour charger dynamiquement les fichiers de classes à la volée."
          }
        ]
      },
      quiz_final: {
        questions: [
          {
            id: "qz2-1",
            question: "Quelle commande console permet de vider le cache de l'application ?",
            options: ["cache:clear", "cache:delete", "cache:purge", "symfony:clear-cache"],
            reponse_correcte: "cache:clear",
            explication: "La commande 'php bin/console cache:clear' nettoie le cache de l'environnement courant.",
            audio_question: true
          },
          {
            id: "qz2-2",
            question: "Quel fichier à la racine contient les variables de configuration d'environnement (comme les clés de base de données) ?",
            options: ["config.json", ".env", "parameters.yml", "settings.ini"],
            reponse_correcte: ".env",
            explication: "Le fichier .env est le standard pour gérer la configuration spécifique de l'environnement (développement, production)."
          },
          {
            id: "qz2-3",
            question: "Lequel de ces éléments désigne un bundle dans l'écosystème Symfony ?",
            options: [
              "Une base de données",
              "Un plugin / paquet réutilisable qui ajoute des fonctionnalités au framework",
              "Un serveur web externe",
              "Une classe de contrôleur"
            ],
            reponse_correcte: "Un plugin / paquet réutilisable qui ajoute des fonctionnalités au framework",
            explication: "Symfony s'articule autour de bundles (ex: SecurityBundle, MakerBundle) qui étendent le framework.",
            audio_question: true
          },
          {
            id: "qz2-4",
            question: "Quelle commande liste toutes les commandes disponibles dans la console Symfony ?",
            options: ["list", "help", "commands", "show-all"],
            reponse_correcte: "list",
            explication: "Exécuter 'php bin/console list' ou simplement 'php bin/console' répertorie toutes les commandes de la console.",
            audio_question: true
          },
          {
            id: "qz2-5",
            question: "Qui a créé à l'origine le framework Symfony ?",
            options: ["Fabien Potencier", "Taylor Otwell", "Rasmus Lerdorf", "Zend Technologies"],
            reponse_correcte: "Fabien Potencier",
            explication: "Fabien Potencier est le créateur français de Symfony et le dirigeant de Symfony SAS.",
            audio_question: true
          }
        ]
      }
    },
    {
      id_lecon: "php-lecon-3",
      titre: "Contrôleurs, Routage et Réponses HTTP",
      ordre: 3,
      duree_estimee_minutes: 35,
      contenu: `
        <h2>Le Routage et les Contrôleurs dans Symfony</h2>
        <p>Le rôle d'un contrôleur est de recevoir une requête HTTP (représentée par la classe <code>Request</code> de Symfony) et de retourner une réponse HTTP (représentée par la classe <code>Response</code> ou ses variantes comme <code>JsonResponse</code>).</p>

        <h3>Déclarer des routes avec les Attributs PHP 8</h3>
        <p>Symfony utilise désormais les <strong>Attributs PHP 8</strong> natifs pour déclarer les routes directement au-dessus des méthodes de contrôleur. Cela évite d'avoir un fichier de routage YAML déconnecté du code.</p>

        <pre><code>// Exemple concret d'un contrôleur de base
namespace App\\Controller;

use Symfony\\Bundle\\FrameworkBundle\\Controller\\AbstractController;
use Symfony\\Component\\HttpFoundation\\Response;
use Symfony\\Component\\Routing\\Attribute\\Route;

class HomeController extends AbstractController
{
    #[Route('/hello/{name}', name: 'app_hello')]
    public function hello(string $name): Response
    {
        // Rendu d'une vue Twig en transmettant des données
        return $this-&gt;render('home/hello.html.twig', [
            'name' => $name,
        ]);
    }
}
        </code></pre>

        <h3>Rendre du JSON</h3>
        <p>Pour concevoir des APIs, on peut hériter de <code>AbstractController</code> et utiliser la méthode <code>$this-&gt;json()</code> pour sérialiser automatiquement un tableau ou un objet PHP.</p>
      `,
      exercices: [
        {
          id_exercice: "php-ex-3-1",
          question_consigne: "Quelle classe Symfony représente la réponse HTTP renvoyée au navigateur client ?",
          type_exercice: "QCM",
          options: ["Request", "Response", "Output", "Render"],
          reponse_correcte: "Response",
          explication: "La classe Response (provenant du composant HttpFoundation) encapsule le contenu, le code d'état HTTP et les headers de la réponse."
        },
        {
          id_exercice: "php-ex-3-2",
          question_consigne: "Comment associe-t-on une URL à une méthode de contrôleur en Symfony moderne ?",
          type_exercice: "QCM",
          options: [
            "Avec des commentaires Javadoc",
            "Via un fichier XML d'URI",
            "En utilisant les Attributs PHP 8 #[Route]",
            "Dans le fichier public/index.php uniquement"
          ],
          reponse_correcte: "En utilisant les Attributs PHP 8 #[Route]",
          explication: "Les attributs #[Route] sont le standard moderne pour déclarer les patterns d'URL au plus près du code de traitement."
        },
        {
          id_exercice: "php-ex-3-3",
          question_consigne: "De quelle classe mère vos contrôleurs doivent-ils hériter pour bénéficier des méthodes raccourcies comme render() et json() ?",
          type_exercice: "QCM",
          options: ["BaseController", "AbstractController", "SymfonyController", "ApiController"],
          reponse_correcte: "AbstractController",
          explication: "AbstractController fournit l'accès au conteneur de services et à de multiples méthodes utilitaires d'aide au développement."
        }
      ],
      evaluation: {
        id_evaluation: "php-eval-3",
        titre: "Évaluation - Contrôleurs et Routage",
        note_de_passage: 70,
        questions: [
          {
            id: "q3-1",
            question: "Quel composant de Symfony s'occupe d'analyser l'URL demandée pour trouver le bon contrôleur ?",
            options: ["The Kernel", "The Router", "The EventDispatcher", "The Dependency Injection Container"],
            reponse_correcte: "The Router",
            explication: "Le Router fait correspondre l'URI de la requête avec les routes déclarées dans l'application."
          },
          {
            id: "q3-2",
            question: "Comment récupère-t-on les paramètres d'une requête HTTP POST ou GET dans une méthode de contrôleur ?",
            options: [
              "Via la variable globale $_POST",
              "En injectant la classe Symfony\\Component\\HttpFoundation\\Request dans les arguments de la méthode",
              "Dans un fichier de config",
              "Symfony ne le permet pas"
            ],
            reponse_correcte: "En injectant la classe Symfony\\Component\\HttpFoundation\\Request dans les arguments de la méthode",
            explication: "Le résolveur d'arguments de Symfony injecte automatiquement l'objet Request représentant la requête courante."
          },
          {
            id: "q3-3",
            question: "Quelle méthode raccourcie d'AbstractController permet de générer une redirection HTTP (RedirectionResponse) ?",
            options: ["redirect() ou redirectToRoute()", "forward()", "json()", "render()"],
            reponse_correcte: "redirect() ou redirectToRoute()",
            explication: "redirectToRoute() prend le nom d'une route (ex: 'app_home') et génère une réponse de redirection HTTP 302."
          },
          {
            id: "q3-4",
            question: "Quelle commande console permet de lister toutes les routes configurées dans son projet ?",
            options: ["debug:router", "router:list", "show:routes", "symfony:routes"],
            reponse_correcte: "debug:router",
            explication: "La commande 'php bin/console debug:router' liste le nom, la méthode HTTP, le chemin et le contrôleur associé de chaque route."
          },
          {
            id: "q3-5",
            question: "Comment définit-on qu'une route n'accepte que des requêtes HTTP de type POST ?",
            options: [
              "#[Route('/path', methods: ['POST'])]",
              "#[PostRoute('/path')]",
              "#[Route('/path', request: 'POST')]",
              "Ce n'est pas configurable"
            ],
            reponse_correcte: "#[Route('/path', methods: ['POST'])]",
            explication: "Le paramètre 'methods' restreint la route aux verbes HTTP désignés."
          }
        ]
      },
      quiz_final: {
        questions: [
          {
            id: "qz3-1",
            question: "Lequel de ces statuts HTTP correspond à une ressource non trouvée (Not Found) ?",
            options: ["200", "302", "404", "500"],
            reponse_correcte: "404",
            explication: "Le statut 404 est retourné par le serveur lorsque l'URL demandée ne correspond à aucune ressource.",
            audio_question: true
          },
          {
            id: "qz3-2",
            question: "Quelle méthode d'AbstractController est utilisée pour renvoyer une réponse au format JSON ?",
            options: ["$this->json()", "$this->render()", "$this->sendJson()", "$this->xml()"],
            reponse_correcte: "$this->json()",
            explication: "$this->json() convertit les données fournies et renvoie une instance de JsonResponse avec le bon en-tête Content-Type.",
            audio_question: true
          },
          {
            id: "qz3-3",
            question: "Comment accède-t-on au contenu du corps brut d'une requête JSON dans l'objet Request ?",
            options: ["$request->getContent()", "$request->query->get()", "$request->request->get()", "$_POST"],
            reponse_correcte: "$request->getContent()",
            explication: "$request->getContent() renvoie la chaîne JSON brute envoyée par le client, prête à être décodée.",
            audio_question: true
          },
          {
            id: "qz3-4",
            question: "Quel composant de Symfony MakerBundle permet de générer un nouveau contrôleur vide depuis la console ?",
            options: ["make:controller", "make:route", "generate:controller", "create:controller"],
            reponse_correcte: "make:controller",
            explication: "La commande 'php bin/console make:controller NomController' crée le fichier de classe et son template Twig associé.",
            audio_question: true
          },
          {
            id: "qz3-5",
            question: "À quoi sert l'injection de dépendances dans les arguments d'une méthode de contrôleur (Autowiring) ?",
            options: [
              "À ralentir l'application",
              "À recevoir automatiquement les instances de services configurés dans l'application",
              "À tester le réseau",
              "À créer des fichiers log"
            ],
            reponse_correcte: "À recevoir automatiquement les instances de services configurés dans l'application",
            explication: "L'autowiring de Symfony résout les dépendances selon le type (type-hint) déclaré pour le paramètre.",
            audio_question: true
          }
        ]
      }
    },
    {
      id_lecon: "php-lecon-4",
      titre: "Modélisation et accès aux données avec Doctrine ORM",
      ordre: 4,
      duree_estimee_minutes: 40,
      contenu: `
        <h2>Qu'est-ce qu'un ORM et Doctrine ?</h2>
        <p>Un **ORM (Object-Relational Mapping)** permet d'interagir avec une base de données relationnelle en manipulant des objets PHP, éliminant ainsi le besoin d'écrire des requêtes SQL manuelles pour les opérations courantes.</p>

        <p>Dans Symfony, l'ORM par défaut est <strong>Doctrine</strong>. Il utilise le patron de conception **Data Mapper** : les objets représentant les tables de la base de données s'appellent des <strong>Entities</strong>.</p>

        <h3>Les annotations / attributs d'Entity</h3>
        <p>Chaque classe d'entité possède des attributs PHP 8 décrivant sa structure de table (nom des colonnes, types, clés primaires).</p>

        <pre><code>// Exemple d'une Entité Doctrine
namespace App\\Entity;

use Doctrine\\ORM\\Mapping as ORM;

#[ORM\\Entity]
#[ORM\\Table(name: "produits")]
class Produit
{
    #[ORM\\Id]
    #[ORM\\GeneratedValue]
    #[ORM\\Column]
    private ?int $id = null;

    #[ORM\\Column(length: 255)]
    private ?string $nom = null;

    // Getters et Setters...
}
        </code></pre>

        <h3>EntityManager et Repository</h3>
        <ul>
          <li><strong>EntityManager</strong> : Le service central chargé de persister (enregistrer), mettre à jour ou supprimer des entités dans la base de données.</li>
          <li><strong>Repository</strong> : Chaque entité a sa classe Repository dédiée, contenant des méthodes pour requêter et lire les enregistrements (ex: <code>findAll()</code>, <code>findBy()</code>).</li>
        </ul>
      `,
      exercices: [
        {
          id_exercice: "php-ex-4-1",
          question_consigne: "Comment appelle-t-on une classe PHP mappée sur une table de base de données dans l'écosystème Doctrine ?",
          type_exercice: "QCM",
          options: ["Un Model", "Une Entity", "Un Schema", "Un Repository"],
          reponse_correcte: "Une Entity",
          explication: "Les classes sous src/Entity mappées via #[ORM\\Entity] sont des Entités représentant les lignes de vos tables SQL."
        },
        {
          id_exercice: "php-ex-4-2",
          question_consigne: "Quel service central de Doctrine sert à enregistrer, modifier ou supprimer des objets en base de données ?",
          type_exercice: "QCM",
          options: ["EntityManager", "DatabaseManager", "RepositoryManager", "QueryBuilder"],
          reponse_correcte: "EntityManager",
          explication: "L'EntityManager régit l'état de persistence des objets et synchronise la mémoire avec la base SQL."
        },
        {
          id_exercice: "php-ex-4-3",
          question_consigne: "Quel composant de Symfony Maker permet de créer ou modifier interactivement une entité et ses champs ?",
          type_exercice: "QCM",
          options: ["make:entity", "make:migration", "make:database", "generate:entity"],
          reponse_correcte: "make:entity",
          explication: "make:entity pose des questions dans la console pour ajouter des attributs à l'entité et générer les getters/setters automatiquement."
        }
      ],
      evaluation: {
        id_evaluation: "php-eval-4",
        titre: "Évaluation - Doctrine ORM",
        note_de_passage: 70,
        questions: [
          {
            id: "q4-1",
            question: "Comment appelle-t-on le fichier PHP généré décrivant les changements SQL à appliquer pour synchroniser la structure de la base de données ?",
            options: ["Une Entity", "Une Migration", "Un Schema", "Un Plan SQL"],
            reponse_correcte: "Une Migration",
            explication: "Les migrations (gérées par le bundle DoctrineMigrations) sont des classes PHP contenant du SQL brut pour faire évoluer le schéma de base de données de manière incrémentale."
          },
          {
            id: "q4-2",
            question: "Quelle méthode de l'EntityManager prépare un nouvel objet pour son insertion future en base de données ?",
            options: ["flush()", "persist()", "save()", "insert()"],
            reponse_correcte: "persist()",
            explication: "persist() indique à l'EntityManager de suivre l'objet. L'insertion réelle ne se fera qu'à l'appel de flush()."
          },
          {
            id: "q4-3",
            question: "Quelle méthode de l'EntityManager exécute réellement toutes les requêtes d'insertion, de mise à jour ou de suppression en attente (transaction) ?",
            options: ["persist()", "commit()", "flush()", "save()"],
            reponse_correcte: "flush()",
            explication: "flush() synchronise l'état actuel de la mémoire avec la base de données en exécutant les requêtes SQL nécessaires au sein d'une transaction."
          },
          {
            id: "q4-4",
            question: "Quel langage de requête orienté objet propre à Doctrine permet d'écrire des sélections complexes ?",
            options: ["SQL", "DQL (Doctrine Query Language)", "GraphQL", "HQL"],
            reponse_correcte: "DQL (Doctrine Query Language)",
            explication: "DQL permet de requêter sur des classes et des propriétés d'entités plutôt que sur des tables et des colonnes de base de données."
          },
          {
            id: "q4-5",
            question: "Comment récupère-t-on un seul enregistrement par son identifiant à partir d'un Repository ?",
            options: ["$repo->findAll()", "$repo->find($id)", "$repo->findOne()", "$repo->get()"],
            reponse_correcte: "$repo->find($id)",
            explication: "La méthode find() prend la clé primaire en paramètre et retourne l'entité correspondante ou null."
          }
        ]
      },
      quiz_final: {
        questions: [
          {
            id: "qz4-1",
            question: "Quelle commande console génère une nouvelle classe de migration vide ou calculée selon les différences d'entités ?",
            options: ["make:migration", "doctrine:migrations:generate", "make:entity-diff", "db:migrate"],
            reponse_correcte: "make:migration",
            explication: "La commande compare l'état de vos classes d'entités avec le schéma de base réel et génère la migration SQL correspondante.",
            audio_question: true
          },
          {
            id: "qz4-2",
            question: "Quelle commande console applique les migrations en attente sur la base de données ?",
            options: ["doctrine:migrations:migrate", "make:migration --run", "db:migrate", "run:sql"],
            reponse_correcte: "doctrine:migrations:migrate",
            explication: "doctrine:migrations:migrate exécute les requêtes de migration non encore appliquées.",
            audio_question: true
          },
          {
            id: "qz4-3",
            question: "Quelle annotation/attribut configure une relation de type 'Plusieurs-à-Un' (Many-To-One) entre deux entités ?",
            options: ["#[ORM\\ManyToOne]", "#[ORM\\OneToMany]", "#[ORM\\ManyToMany]", "#[ORM\\Relation]"],
            reponse_correcte: "#[ORM\\ManyToOne]",
            explication: "ManyToOne représente une clé étrangère classique pointant vers une autre table.",
            audio_question: true
          },
          {
            id: "qz4-4",
            question: "Doctrine supporte-t-il le Lazy Loading par défaut pour les relations ?",
            options: [
              "Oui, il ne charge les objets liés que lorsqu'on y accède explicitement",
              "Non, il charge toujours tout",
              "Uniquement pour les clés primaires",
              "Seulement en base Oracle"
            ],
            reponse_correcte: "Oui, il ne charge les objets liés que lorsqu'on y accède explicitement",
            explication: "Doctrine utilise des 'proxies' pour retarder le chargement des relations jusqu'à l'appel d'un getter sur la relation.",
            audio_question: true
          },
          {
            id: "qz4-5",
            question: "Comment supprime-t-on un objet de la base de données avec l'EntityManager ?",
            options: [
              "$entityManager->remove($object)",
              "$entityManager->delete($object)",
              "$entityManager->erase($object)",
              "$entityManager->flush(false)"
            ],
            reponse_correcte: "$entityManager->remove($object)",
            explication: "remove() marque l'entité pour suppression ; l'appel final de flush() exécute la requête SQL DELETE.",
            audio_question: true
          }
        ]
      }
    },
    {
      id_lecon: "php-lecon-5",
      titre: "Créer des APIs REST avec API Platform",
      ordre: 5,
      duree_estimee_minutes: 30,
      contenu: `
        <h2>Introduction à API Platform</h2>
        <p><strong>API Platform</strong> est un framework puissant construit au-dessus de Symfony pour créer des APIs REST ou GraphQL hyper-complètes et conformes aux standards de l'industrie (JSON-LD, Hydra, OpenAPI) en quelques minutes.</p>

        <h3>Déclarer une ressource d'API</h3>
        <p>Avec API Platform, il suffit d'ajouter l'attribut <code>#[ApiResource]</code> au-dessus d'une entité Doctrine standard pour exposer automatiquement les opérations CRUD complètes :</p>
        <ul>
          <li><code>GET /api/produits</code> (Lister)</li>
          <li><code>GET /api/produits/{id}</code> (Lire un)</li>
          <li><code>POST /api/produits</code> (Créer)</li>
          <li><code>PUT /api/produits/{id}</code> (Mettre à jour)</li>
          <li><code>DELETE /api/produits/{id}</code> (Supprimer)</li>
        </ul>

        <pre><code>// Exemple d'exposition API Platform
namespace App\\Entity;

use ApiPlatform\\Metadata\\ApiResource;
use Doctrine\\ORM\\Mapping as ORM;

#[ORM\\Entity]
#[ApiResource]
class Client
{
    #[ORM\\Id]
    #[ORM\\GeneratedValue]
    #[ORM\\Column]
    private ?int $id = null;

    #[ORM\\Column(length: 255)]
    private ?string $nom = null;
}
        </code></pre>

        <h3>Documentation interactive automatique</h3>
        <p>API Platform génère par défaut une interface interactive de test (Swagger / Redoc) accessible via l'URI <code>/api</code> permettant de tester les routes directement depuis son navigateur web.</p>
      `,
      exercices: [
        {
          id_exercice: "php-ex-5-1",
          question_consigne: "Quel attribut d'API Platform suffit à exposer une entité Doctrine comme ressource d'API complète ?",
          type_exercice: "QCM",
          options: ["#[ApiRoute]", "#[ApiResource]", "#[RestResource]", "#[ExposeAPI]"],
          reponse_correcte: "#[ApiResource]",
          explication: "L'attribut #[ApiResource] active automatiquement toutes les routes et la documentation OpenAPI pour l'entité."
        },
        {
          id_exercice: "php-ex-5-2",
          question_consigne: "Quelle interface interactive est générée par défaut pour tester les routes d'API dans son navigateur ?",
          type_exercice: "QCM",
          options: ["Postman Local", "Swagger UI / OpenAPI Console", "GitLab Page", "Twig Dashboard"],
          reponse_correcte: "Swagger UI / OpenAPI Console",
          explication: "API Platform intègre Swagger UI pour documenter et exécuter des requêtes à chaud sur les endpoints."
        },
        {
          id_exercice: "php-ex-5-3",
          question_consigne: "Quel format de réponse (incluant des hypermédias) est le format par défaut d'API Platform ?",
          type_exercice: "QCM",
          options: ["XML", "JSON-LD", "CSV", "Plain Text"],
          reponse_correcte: "JSON-LD",
          explication: "JSON-LD (JSON for Linking Data) fournit du contexte sémantique aux réponses JSON."
        }
      ],
      evaluation: {
        id_evaluation: "php-eval-5",
        titre: "Évaluation - API Platform",
        note_de_passage: 70,
        questions: [
          {
            id: "q5-1",
            question: "Comment restreint-on une ressource aux seules requêtes de lecture (GET) avec API Platform ?",
            options: [
              "En configurant les opérations de la ressource dans l'attribut #[ApiResource]",
              "En désactivant la base de données",
              "En bloquant le port du serveur",
              "API Platform ne le permet pas"
            ],
            reponse_correcte: "En configurant les opérations de la ressource dans l'attribut #[ApiResource]",
            explication: "On configure les opérations GET, POST, etc. dans la déclaration de #[ApiResource(operations: [...])]."
          },
          {
            id: "q5-2",
            question: "Quel mécanisme d'API Platform permet de filtrer les résultats (ex: recherche par nom) ?",
            options: ["Les Event Listeners", "Les filtres (ApiPlatform\\Doctrine\\Orm\\Filter)", "Les routes YAML", "Les contrôleurs custom"],
            reponse_correcte: "Les filtres (ApiPlatform\\Doctrine\\Orm\\Filter)",
            explication: "API Platform propose des filtres de recherche intégrés (SearchFilter, OrderFilter, RangeFilter) activables par attributs."
          },
          {
            id: "q5-3",
            question: "Comment gère-t-on la validation des données d'entrée (ex: mot de passe trop court) dans API Platform ?",
            options: [
              "Par des triggers SQL",
              "En utilisant le composant Validator de Symfony (assertions comme #[Assert\\NotBlank]) sur les entités",
              "En réécrivant le code du framework",
              "Dans le routeur"
            ],
            reponse_correcte: "En utilisant le composant Validator de Symfony (assertions comme #[Assert\\NotBlank]) sur les entités",
            explication: "API Platform intercepte les validations de Symfony et retourne un code HTTP 422 avec les erreurs au format standardisé Hydra Violations."
          },
          {
            id: "q5-4",
            question: "Quel protocole moderne de type graph de requêtes API Platform supporte-t-il nativement en plus de REST ?",
            options: ["SOAP", "GraphQL", "gRPC", "Websockets"],
            reponse_correcte: "GraphQL",
            explication: "API Platform propose une intégration de pointe avec GraphQL sans configuration complexe supplémentaire."
          },
          {
            id: "q5-5",
            question: "Quelle méthode HTTP est utilisée pour mettre à jour partiellement une ressource dans les standards d'API Platform ?",
            options: ["GET", "PUT", "PATCH", "DELETE"],
            reponse_correcte: "PATCH",
            explication: "PATCH (avec le Content-Type application/merge-patch+json) est le standard préconisé pour les modifications partielles."
          }
        ]
      },
      quiz_final: {
        questions: [
          {
            id: "qz5-1",
            question: "Lequel des statuts HTTP suivants correspond à une erreur de validation (Unprocessable Entity) ?",
            options: ["400 Bad Request", "401 Unauthorized", "422 Unprocessable Entity", "500 Internal Error"],
            reponse_correcte: "422 Unprocessable Entity",
            explication: "422 indique que le serveur comprend le format mais que les données transmises enfreignent des règles de validation métier.",
            audio_question: true
          },
          {
            id: "qz5-2",
            question: "Peut-on désactiver la documentation de Swagger UI en production ?",
            options: [
              "Oui, via la configuration d'api_platform dans config/packages/",
              "Non, elle est toujours active",
              "Uniquement en supprimant le dossier src/",
              "Seulement si la base de données est vide"
            ],
            reponse_correcte: "Oui, via la configuration d'api_platform dans config/packages/",
            explication: "La désactivation de Swagger en prod se configure dans le fichier api_platform.yaml.",
            audio_question: true
          },
          {
            id: "qz5-3",
            question: "Quel outil en ligne de commande de Symfony permet d'installer API Platform dans un projet existant ?",
            options: ["composer require api", "composer require api-platform", "symfony install api", "npm install api-platform"],
            reponse_correcte: "composer require api",
            explication: "'composer require api' charge le pack contenant API Platform et ses dépendances.",
            audio_question: true
          },
          {
            id: "qz5-4",
            question: "À quoi servent les groupes de sérialisation (Serialization Groups) dans API Platform ?",
            options: [
              "À crypter les mots de passe",
              "À configurer les bases de données",
              "À contrôler quels attributs de l'entité sont exposés en lecture (normalization) ou acceptés en écriture (denormalization)",
              "À accélérer le réseau"
            ],
            reponse_correcte: "À contrôler quels attributs de l'entité sont exposés en lecture (normalization) ou acceptés en écriture (denormalization)",
            explication: "Les groupes limitent les champs retournés ou modifiables (ex: masquer le mot de passe dans le retour GET).",
            audio_question: true
          },
          {
            id: "qz5-5",
            question: "Que représente le concept d'état (State Provider / State Processor) dans les versions récentes d'API Platform ?",
            options: [
              "Des classes pour remplacer les contrôleurs de chargement et d'écriture des données",
              "Des serveurs web",
              "Des plugins de log",
              "Des tables SQL"
            ],
            reponse_correcte: "Des classes pour remplacer les contrôleurs de chargement et d'écriture des données",
            explication: "Les State Providers récupèrent les données (ex: de Doctrine ou d'une autre source) et les Processors gèrent l'écriture (sauvegarde, envoi de mail).",
            audio_question: true
          }
        ]
      }
    }
  ]
};
