export const javaCourse = {
  id_cours: "java-springboot",
  titre: "Java & Spring Boot",
  description: "Maîtrisez Java moderne 21+ et l'écosystème de développement backend Spring Boot 3 de A à Z.",
  niveau: "Débutant à Avancé",
  categorie: "Backend",
  icon: "Coffee",
  couleur_theme: "#2563eb",
  version: "v1.0",
  lecons: [
    {
      id_lecon: "java-lecon-1",
      titre: "Introduction à Java moderne et la JVM",
      ordre: 1,
      duree_estimee_minutes: 30,
      contenu: `
        <h2>Introduction à Java et son Architecture</h2>
        <p>Java est un langage de programmation orienté objet robuste, portable et hautement performant développé par Sun Microsystems en 1995 et aujourd'hui maintenu par Oracle. L'un des piliers de Java est son slogan : <strong>"Write Once, Run Anywhere"</strong> (Écrire une fois, exécuter partout). Cette portabilité est rendue possible grâce à la <strong>Java Virtual Machine (JVM)</strong>.</p>
        
        <h3>Le processus de compilation Java</h3>
        <p>Contrairement aux langages purement compilés comme le C++ ou interprétés comme Python, Java utilise une approche hybride :</p>
        <ol>
          <li>Le code source écrit dans un fichier <code>.java</code> est compilé par le compilateur <code>javac</code> en un format intermédiaire appelé <strong>Bytecode</strong>, enregistré dans un fichier <code>.class</code>.</li>
          <li>Le Bytecode est un ensemble d'instructions optimisées indépendantes de la machine physique.</li>
          <li>La JVM de la machine cible charge, vérifie et exécute ce Bytecode. Pour optimiser les performances en cours d'exécution, la JVM intègre un compilateur <strong>Just-In-Time (JIT)</strong> qui traduit à la volée le Bytecode fréquemment exécuté en code machine natif.</li>
        </ol>

        <h3>Installation du JDK</h3>
        <p>Pour développer en Java, il est nécessaire d'installer le <strong>Java Development Kit (JDK)</strong>, qui inclut les outils de développement (javac) et la <strong>Java Runtime Environment (JRE)</strong> contenant la JVM et les bibliothèques standards.</p>

        <pre><code>// Votre premier programme en Java moderne
public class HelloWorld {
    public static void main(String[] args) {
        // Déclaration d'une variable à l'aide de 'var' (Java 10+)
        var message = "Bienvenue dans Mi-bosy !";
        System.out.println(message);
    }
}
        </code></pre>

        <h3>Les nouveautés de Java moderne</h3>
        <p>Les versions récentes de Java ont introduit des fonctionnalités puissantes comme l'inférence de type avec <code>var</code>, les <code>records</code> pour stocker des données immuables de manière concise, et les expressions <code>switch</code> enrichies.</p>
      `,
      exercices: [
        {
          id_exercice: "java-ex-1",
          question_consigne: "Quel composant de l'écosystème Java traduit le Bytecode en code machine natif lors de l'exécution ?",
          type_exercice: "QCM",
          options: [
            "Le compilateur javac",
            "La machine virtuelle Java (JVM) via le compilateur JIT",
            "Le Garbage Collector",
            "Le chargeur de classe (Classloader)"
          ],
          reponse_correcte: "La machine virtuelle Java (JVM) via le compilateur JIT",
          explication: "Le compilateur JIT (Just-In-Time) de la JVM compile le bytecode en code machine natif à la volée durant l'exécution pour accroître les performances."
        },
        {
          id_exercice: "java-ex-2",
          question_consigne: "Quelle extension porte un fichier compilé contenant du bytecode Java ?",
          type_exercice: "QCM",
          options: [".java", ".jar", ".class", ".exe"],
          reponse_correcte: ".class",
          explication: "Les fichiers sources ont l'extension .java et les fichiers compilés contenant du bytecode ont l'extension .class."
        },
        {
          id_exercice: "java-ex-3",
          question_consigne: "Quel mot-clé introduit en Java 10 permet l'inférence de type local ?",
          type_exercice: "QCM",
          options: ["let", "const", "var", "auto"],
          reponse_correcte: "var",
          explication: "Le mot-clé 'var' permet au compilateur de deviner le type de la variable locale selon la valeur qui lui est assignée."
        }
      ],
      evaluation: {
        id_evaluation: "java-eval-1",
        titre: "Évaluation - Introduction Java",
        note_de_passage: 70,
        questions: [
          {
            id: "q1",
            question: "Qui maintient aujourd'hui le langage de programmation Java ?",
            options: ["Microsoft", "Google", "Oracle", "IBM"],
            reponse_correcte: "Oracle",
            explication: "Oracle a racheté Sun Microsystems en 2010 et gère le développement de Java."
          },
          {
            id: "q2",
            question: "Que signifie le sigle JDK ?",
            options: ["Java Database Kit", "Java Development Kit", "Java Deployer Kernel", "Joint Developer Kit"],
            reponse_correcte: "Java Development Kit",
            explication: "JDK signifie Java Development Kit, le kit complet pour compiler et exécuter des programmes Java."
          },
          {
            id: "q3",
            question: "La JVM est-elle la même pour tous les systèmes d'exploitation ?",
            options: ["Oui, elle est identique", "Non, elle dépend de la machine physique", "Seulement sur Windows et Mac", "Java n'utilise pas de JVM"],
            reponse_correcte: "Non, elle dépend de la machine physique",
            explication: "Le bytecode est portable, mais chaque OS a sa propre JVM spécifique pour traduire ce bytecode en instructions machine propres à cet OS."
          },
          {
            id: "q4",
            question: "Lequel des éléments suivants fait partie du JDK moderne ?",
            options: ["Uniquement le compilateur", "Uniquement la JVM", "Le compilateur, la JRE et les outils associés", "Le serveur d'application Apache Tomcat"],
            reponse_correcte: "Le compilateur, la JRE et les outils associés",
            explication: "Le JDK englobe le compilateur javac, la JRE (et donc la JVM) et des outils de diagnostic."
          },
          {
            id: "q5",
            question: "Quelle méthode constitue le point d'entrée d'une application console Java ?",
            options: ["public void start()", "public static void main(String[] args)", "init()", "public static int main()"],
            reponse_correcte: "public static void main(String[] args)",
            explication: "La méthode main avec cette signature exacte est requise pour lancer un programme Java autonome."
          }
        ]
      },
      quiz_final: {
        questions: [
          {
            id: "qz1",
            question: "Quel outil compile le fichier HelloWorld.java en HelloWorld.class ?",
            options: ["java", "javac", "jvm", "jar"],
            reponse_correcte: "javac",
            explication: "javac est le compilateur officiel en ligne de commande fourni dans le JDK.",
            audio_question: true
          },
          {
            id: "qz2",
            question: "En quelle année Java a-t-il été créé ?",
            options: ["1990", "1995", "2000", "2005"],
            reponse_correcte: "1995",
            explication: "Java a été développé par James Gosling chez Sun Microsystems et publié en 1995.",
            audio_question: true
          },
          {
            id: "qz3",
            question: "Quelle commande permet d'exécuter un fichier de bytecode compilé ?",
            options: ["run class", "javac file.class", "java ClassName", "execute ClassName"],
            reponse_correcte: "java ClassName",
            explication: "La commande 'java ClassName' invoque la machine virtuelle pour charger et exécuter la classe.",
            audio_question: true
          },
          {
            id: "qz4",
            question: "Le bytecode est-il du code lisible directement par le processeur ?",
            options: ["Oui", "Non, il doit être traduit par la JVM", "Seulement sur Linux", "Uniquement pour les processeurs Intel"],
            reponse_correcte: "Non, il doit être traduit par la JVM",
            explication: "Le bytecode est un langage intermédiaire conçu pour être interprété ou compilé à la volée par la JVM.",
            audio_question: true
          },
          {
            id: "qz5",
            question: "Comment écrit-on un commentaire sur une seule ligne en Java ?",
            options: ["# Commentaire", "// Commentaire", "/* Commentaire", "<!-- Commentaire -->"],
            reponse_correcte: "// Commentaire",
            explication: "Les deux barres obliques '//' servent à déclarer des commentaires de fin de ligne en Java.",
            audio_question: true
          }
        ]
      }
    },
    {
      id_lecon: "java-lecon-2",
      titre: "Programmation Orientée Objet en Java",
      ordre: 2,
      duree_estimee_minutes: 40,
      contenu: `
        <h2>Les Concepts de la Programmation Orientée Objet (POO)</h2>
        <p>Java est un langage orienté objet strict. Tout concept logique manipulé dans l'application doit être modélisé sous la forme d'un objet possédant un état (champs/attributs) et un comportement (méthodes).</p>

        <h3>Les quatre piliers de la POO</h3>
        <ol>
          <li><strong>Encapsulation</strong> : Consiste à masquer les détails d'implémentation interne d'une classe en utilisant les modificateurs d'accès (private, protected, public) et à n'exposer que des accesseurs (getters/setters) contrôlés.</li>
          <li><strong>Héritage</strong> : Permet à une classe d'acquérir les attributs et méthodes d'une autre classe parente en utilisant le mot-clé <code>extends</code>. Java ne supporte pas l'héritage multiple de classes, mais propose l'implémentation multiple d'interfaces.</li>
          <li><strong>Polymorphisme</strong> : La capacité d'une entité à se comporter différemment. En Java, il se décline en surcharge (méthodes de même nom avec signatures différentes) et redéfinition (méthode identique dans une sous-classe annotée avec <code>@Override</code>).</li>
          <li><strong>Abstraction</strong> : Utilisation de classes abstraites (<code>abstract class</code>) et d'interfaces (<code>interface</code>) pour définir des contrats d'utilisation sans imposer l'implémentation.</li>
        </ol>

        <pre><code>// Exemple concret d'héritage et d'encapsulation
public abstract class Vehicule {
    private String marque;

    public Vehicule(String marque) {
        this.marque = marque;
    }

    public String getMarque() {
        return this.marque;
    }

    public abstract void demarrer();
}

public class Voiture extends Vehicule {
    public Voiture(String marque) {
        super(marque);
    }

    @Override
    public void demarrer() {
        System.out.println("La voiture " + getMarque() + " démarre silencieusement.");
    }
}
        </code></pre>
      `,
      exercices: [
        {
          id_exercice: "java-ex-2-1",
          question_consigne: "Quel mot-clé est utilisé pour déclarer qu'une classe hérite d'une autre classe ?",
          type_exercice: "QCM",
          options: ["implements", "extends", "inherits", "super"],
          reponse_correcte: "extends",
          explication: "Le mot-clé 'extends' exprime la relation d'héritage de classe en Java."
        },
        {
          id_exercice: "java-ex-2-2",
          question_consigne: "Comment appelle-t-on le fait de masquer les variables membres d'une classe et de n'y accéder que via des getters/setters ?",
          type_exercice: "QCM",
          options: ["L'abstraction", "Le polymorphisme", "L'encapsulation", "L'héritage"],
          reponse_correcte: "L'encapsulation",
          explication: "L'encapsulation protège l'état de l'objet contre les modifications arbitraires extérieures."
        },
        {
          id_exercice: "java-ex-2-3",
          question_consigne: "Java supporte-t-il l'héritage multiple de classes ?",
          type_exercice: "QCM",
          options: ["Oui, de manière illimitée", "Non, une classe n'étend qu'une seule classe", "Seulement si elles sont abstraites", "Oui, via le mot-clé implements"],
          reponse_correcte: "Non, une classe n'étend qu'une seule classe",
          explication: "Pour éviter les conflits (problème du diamant), Java interdit l'héritage de plusieurs classes directes. Il favorise l'implémentation de plusieurs interfaces."
        }
      ],
      evaluation: {
        id_evaluation: "java-eval-2",
        titre: "Évaluation - Programmation Orientée Objet",
        note_de_passage: 70,
        questions: [
          {
            id: "q2-1",
            question: "Quelle annotation indique explicitement qu'une méthode redéfinit une méthode de sa classe mère ?",
            options: ["@Override", "@Deprecated", "@SupressWarnings", "@Redefine"],
            reponse_correcte: "@Override",
            explication: "@Override permet au compilateur de s'assurer que la méthode existe bien dans la classe parent."
          },
          {
            id: "q2-2",
            question: "Peut-on instancier directement une classe déclarée comme 'abstract' ?",
            options: ["Oui, avec l'opérateur new", "Non, elle doit être étendue d'abord", "Seulement dans le package d'origine", "Oui, si elle contient un constructeur public"],
            reponse_correcte: "Non, elle doit être étendue d'abord",
            explication: "Une classe abstraite est incomplète par définition et ne peut pas être instanciée directement."
          },
          {
            id: "q2-3",
            question: "Quel modificateur d'accès restreint la visibilité aux membres de la même classe uniquement ?",
            options: ["public", "protected", "private", "default (package)"],
            reponse_correcte: "private",
            explication: "Le niveau 'private' bloque tout accès en dehors des limites de la classe elle-même."
          },
          {
            id: "q2-4",
            question: "Quelle est la superclasse implicite de toutes les classes en Java ?",
            options: ["Java.lang.Class", "Java.lang.Object", "Java.lang.System", "Java.lang.Super"],
            reponse_correcte: "Java.lang.Object",
            explication: "Toute classe déclarée hérite implicitement de la classe Object."
          },
          {
            id: "q2-5",
            question: "Quelle structure Java ne contient que des signatures de méthodes et des constantes (avant Java 8) ?",
            options: ["Une classe abstraite", "Une interface", "Un record", "Une classe finale"],
            reponse_correcte: "Une interface",
            explication: "Une interface définit un protocole d'échange et un contrat pur sans variables d'état avant l'introduction des méthodes par défaut."
          }
        ]
      },
      quiz_final: {
        questions: [
          {
            id: "qz2-1",
            question: "Quel mot-clé désigne l'instance courante d'une classe ?",
            options: ["super", "this", "self", "me"],
            reponse_correcte: "this",
            explication: "'this' fait référence à l'objet en cours d'exécution.",
            audio_question: true
          },
          {
            id: "qz2-2",
            question: "Quel mot-clé permet d'invoquer le constructeur de la classe parente ?",
            options: ["parent", "super", "this", "base"],
            reponse_correcte: "super",
            explication: "'super()' fait appel au constructeur parent.",
            audio_question: true
          },
          {
            id: "qz2-3",
            question: "Quel modificateur empêche une variable d'être réassignée après initialisation ?",
            options: ["static", "final", "const", "volatile"],
            reponse_correcte: "final",
            explication: "En Java, final rend les variables locales ou de classe constantes (non réassignables).",
            audio_question: true
          },
          {
            id: "qz2-4",
            question: "Quelle classe permet d'utiliser des chaînes de caractères modifiables et optimisées ?",
            options: ["String", "StringBuilder", "CharBuffer", "StringStream"],
            reponse_correcte: "StringBuilder",
            explication: "StringBuilder permet de modifier des chaînes de caractères sans créer de multiples instances inutiles en mémoire.",
            audio_question: true
          },
          {
            id: "qz2-5",
            question: "Lequel de ces concepts représente le polymorphisme statique ?",
            options: ["La surcharge", "La redéfinition", "L'héritage", "L'instanciation"],
            reponse_correcte: "La surcharge",
            explication: "La surcharge résout la signature de méthode au moment de la compilation, c'est du polymorphisme statique.",
            audio_question: true
          }
        ]
      }
    },
    {
      id_lecon: "java-lecon-3",
      titre: "Introduction à Spring Boot 3",
      ordre: 3,
      duree_estimee_minutes: 40,
      contenu: `
        <h2>Qu'est-ce que Spring et Spring Boot ?</h2>
        <p>Spring est le framework d'entreprise standard de facto pour développer des applications Java. Le cœur de Spring repose sur l'<strong>Inversion de Contrôle (IoC)</strong> et l'<strong>Injection de Dépendances (DI)</strong>.</p>
        
        <h3>Injection de Dépendances (DI)</h3>
        <p>Au lieu de créer vous-même les instances de vos services (via <code>new MyService()</code>), c'est le conteneur IoC de Spring qui se charge de créer, configurer et assembler les objets de l'application (appelés <strong>Beans</strong>).</p>

        <h3>Le rôle de Spring Boot</h3>
        <p>Spring classique demandait une configuration XML ou Java fastidieuse. Spring Boot élimine cette complexité grâce à deux concepts clés :</p>
        <ul>
          <li><strong>Starters de dépendances</strong> : Paquets prédéfinis combinant des bibliothèques courantes (ex: <code>spring-boot-starter-web</code> pour créer des APIs REST).</li>
          <li><strong>Auto-configuration</strong> : Spring Boot détecte la présence de dépendances (comme un pilote de base de données) et configure automatiquement les Beans adéquats par défaut.</li>
        </ul>

        <pre><code>// Une classe principale Spring Boot typique
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class MyFirstSpringApp {
    public static void main(String[] args) {
        SpringApplication.run(MyFirstSpringApp.class, args);
    }
}
        </code></pre>

        <p>L'annotation <code>@SpringBootApplication</code> est en réalité une combinaison de trois annotations clés : <code>@Configuration</code>, <code>@EnableAutoConfiguration</code> et <code>@ComponentScan</code>.</p>
      `,
      exercices: [
        {
          id_exercice: "java-ex-3-1",
          question_consigne: "Comment appelle-t-on les objets gérés par le conteneur Spring IoC ?",
          type_exercice: "QCM",
          options: ["Les Entities", "Les Nodes", "Les Beans", "Les Components Modules"],
          reponse_correcte: "Les Beans",
          explication: "Les objets créés et administrés par le conteneur IoC s'appellent des Beans."
        },
        {
          id_exercice: "java-ex-3-2",
          question_consigne: "Quelle annotation combine à elle seule @Configuration, @EnableAutoConfiguration et @ComponentScan ?",
          type_exercice: "QCM",
          options: ["@SpringBootApplication", "@EnableSpring", "@SpringConfiguration", "@WebMvcTest"],
          reponse_correcte: "@SpringBootApplication",
          explication: "Cette annotation déclare la classe principale et configure le scan de composants automatique."
        },
        {
          id_exercice: "java-ex-3-3",
          question_consigne: "Quel est le but principal de l'auto-configuration de Spring Boot ?",
          type_exercice: "QCM",
          options: [
            "Configurer automatiquement le serveur Tomcat externe",
            "Initialiser des beans par défaut selon les dépendances présentes dans le classpath",
            "Écrire le code métier à la place du développeur",
            "Optimiser l'allocation mémoire de la JVM"
          ],
          reponse_correcte: "Initialiser des beans par défaut selon les dépendances présentes dans le classpath",
          explication: "L'auto-configuration applique des réglages raisonnables par défaut, réduisant grandement les configurations XML ou Java manuelles."
        }
      ],
      evaluation: {
        id_evaluation: "java-eval-3",
        titre: "Évaluation - Fondations Spring Boot",
        note_de_passage: 70,
        questions: [
          {
            id: "q3-1",
            question: "Lequel de ces serveurs d'application web est embarqué par défaut dans spring-boot-starter-web ?",
            options: ["Apache HTTP Server", "Nginx", "Apache Tomcat", "WildFly"],
            reponse_correcte: "Apache Tomcat",
            explication: "Tomcat est le serveur HTTP / conteneur de servlet par défaut pour exécuter l'application Spring Boot."
          },
          {
            id: "q3-2",
            question: "Comment appelle-t-on le fait de déléguer la gestion du cycle de vie des objets au framework ?",
            options: ["Le Polymorphisme", "L'Inversion de Contrôle (IoC)", "L'Encapsulation", "L'héritage multiple"],
            reponse_correcte: "L'Inversion de Contrôle (IoC)",
            explication: "IoC signifie Inversion of Control. C'est le conteneur qui instancie les composants au lieu de votre code de façon impérative."
          },
          {
            id: "q3-3",
            question: "Quelle annotation est couramment utilisée pour injecter automatiquement un Bean dans un autre ?",
            options: ["@Inject", "@Autowired", "@Component", "@Bean"],
            reponse_correcte: "@Autowired",
            explication: "@Autowired est l'annotation Spring historique pour résoudre et injecter les dépendances."
          },
          {
            id: "q3-4",
            question: "Quel outil de build est le plus populaire pour gérer les dépendances d'un projet Spring Boot ?",
            options: ["CMake", "npm", "Maven ou Gradle", "pip"],
            reponse_correcte: "Maven ou Gradle",
            explication: "Maven et Gradle sont les deux gestionnaires officiels supportés par l'initialiseur Spring Initializr."
          },
          {
            id: "q3-5",
            question: "Quel est le site officiel recommandé pour initialiser un projet Spring Boot en quelques clics ?",
            options: ["spring.io/bootstrap", "start.spring.io", "boot.spring.io", "github.com/spring-projects"],
            reponse_correcte: "start.spring.io",
            explication: "Spring Initializr (start.spring.io) permet de générer un squelette de projet prêt à être importé dans votre IDE."
          }
        ]
      },
      quiz_final: {
        questions: [
          {
            id: "qz3-1",
            question: "Dans quel fichier met-on généralement les propriétés de configuration d'un projet Spring Boot ?",
            options: ["web.xml", "application.properties ou application.yml", "pom.xml", "settings.json"],
            reponse_correcte: "application.properties ou application.yml",
            explication: "Ce fichier situé dans src/main/resources permet de surcharger les configurations de bases de données, port de serveurs, etc.",
            audio_question: true
          },
          {
            id: "qz3-2",
            question: "Quel starter contient le nécessaire pour créer des routes REST et utiliser Spring MVC ?",
            options: ["spring-boot-starter-data-jpa", "spring-boot-starter-web", "spring-boot-starter-security", "spring-boot-starter-validation"],
            reponse_correcte: "spring-boot-starter-web",
            explication: "Le starter web contient Tomcat, Spring MVC et Jackson pour la sérialisation JSON.",
            audio_question: true
          },
          {
            id: "qz3-3",
            question: "À quoi sert l'annotation @Component ?",
            options: ["Définir une table de base de données", "Indiquer que la classe est un Bean candidat à la détection automatique par Spring", "Empêcher l'héritage de la classe", "Lancer un test unitaire"],
            reponse_correcte: "Indiquer que la classe est un Bean candidat à la détection automatique par Spring",
            explication: "C'est l'annotation générique pour faire détecter un composant par le conteneur IoC lors du scan.",
            audio_question: true
          },
          {
            id: "qz3-4",
            question: "Quel est le port par défaut configuré par Spring Boot au démarrage ?",
            options: ["80", "443", "8080", "3000"],
            reponse_correcte: "8080",
            explication: "Le port par défaut pour les requêtes HTTP entrantes sur Tomcat est 8080.",
            audio_question: true
          },
          {
            id: "qz3-5",
            question: "Quel patron de conception (design pattern) est intrinsèquement lié à l'Inversion de Contrôle ?",
            options: ["Singleton", "Observer", "Dependency Injection", "Factory"],
            reponse_correcte: "Dependency Injection",
            explication: "L'injection de dépendances est l'implémentation la plus courante du patron d'inversion de contrôle.",
            audio_question: true
          }
        ]
      }
    },
    {
      id_lecon: "java-lecon-4",
      titre: "Développer des APIs RESTful avec Spring MVC",
      ordre: 4,
      duree_estimee_minutes: 45,
      contenu: `
        <h2>Développement d'APIs REST avec Spring Boot</h2>
        <p>Une API REST (Representational State Transfer) permet à des applications (comme un frontend React ou mobile) de communiquer avec le backend via le protocole HTTP.</p>

        <h3>Annotations clés pour les contrôleurs</h3>
        <ul>
          <li><code>@RestController</code> : Indique que la classe traite les requêtes HTTP et renvoie directement la réponse sérialisée (souvent en JSON) au lieu d'une vue HTML traditionnelle. C'est le raccourci de <code>@Controller</code> et <code>@ResponseBody</code>.</li>
          <li><code>@RequestMapping</code> : Permet de définir le préfixe d'URI d'un contrôleur (ex: <code>/api/v1/cours</code>).</li>
          <li><code>@GetMapping</code>, <code>@PostMapping</code>, <code>@PutMapping</code>, <code>@DeleteMapping</code> : Les annotations de verbes HTTP spécifiques.</li>
        </ul>

        <h3>Passage de paramètres et variables d'URL</h3>
        <p>Spring MVC facilite la récupération des données envoyées par le client :</p>
        <ul>
          <li><code>@PathVariable</code> : Pour extraire les variables du chemin d'URL (ex: <code>/api/cours/{id}</code>).</li>
          <li><code>@RequestParam</code> : Pour récupérer les paramètres de requête après le point d'interrogation (ex: <code>/api/cours?categorie=Backend</code>).</li>
          <li><code>@RequestBody</code> : Pour désérialiser le corps de la requête JSON en objet Java.</li>
        </ul>

        <pre><code>// Exemple complet d'un contrôleur REST
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/users")
public class UserController {

    @GetMapping
    public List<String> getAllUsers() {
        return List.of("Alex", "Marie", "Marc");
    }

    @PostMapping
    public String createUser(@RequestBody String newUser) {
        return "Utilisateur créé : " + newUser;
    }

    @GetMapping("/{id}")
    public String getUserById(@PathVariable Long id) {
        return "Retour de l'utilisateur avec ID : " + id;
    }
}
        </code></pre>
      `,
      exercices: [
        {
          id_exercice: "java-ex-4-1",
          question_consigne: "Quelle annotation définit une classe comme un contrôleur d'API retournant du JSON/XML ?",
          type_exercice: "QCM",
          options: ["@Controller", "@RestController", "@WebController", "@ApiController"],
          reponse_correcte: "@RestController",
          explication: "@RestController ajoute automatiquement @ResponseBody à toutes ses méthodes."
        },
        {
          id_exercice: "java-ex-4-2",
          question_consigne: "Comment récupère-t-on le corps JSON d'une requête HTTP POST dans un objet Java ?",
          type_exercice: "QCM",
          options: ["@PathVariable", "@RequestParam", "@RequestBody", "@RequestHeader"],
          reponse_correcte: "@RequestBody",
          explication: "@RequestBody demande à Spring de mapper le corps JSON de la requête entrante vers un objet Java correspondant."
        },
        {
          id_exercice: "java-ex-4-3",
          question_consigne: "Quelle annotation permet d'intercepter la variable 'id' dans l'URL '/api/users/{id}' ?",
          type_exercice: "QCM",
          options: ["@PathVariable", "@RequestParam", "@QueryParam", "@IdVariable"],
          reponse_correcte: "@PathVariable",
          explication: "@PathVariable associe un paramètre de méthode avec une variable définie dans le template d'URL."
        }
      ],
      evaluation: {
        id_evaluation: "java-eval-4",
        titre: "Évaluation - APIs RESTful",
        note_de_passage: 70,
        questions: [
          {
            id: "q4-1",
            question: "Quelle bibliothèque intégrée par défaut dans Spring Boot Web convertit les objets Java en JSON ?",
            options: ["Jackson", "Gson", "JSON-Simple", "FastJSON"],
            reponse_correcte: "Jackson",
            explication: "Jackson est la bibliothèque par défaut configurée pour mapper automatiquement les objets Java en JSON (et vice-versa)."
          },
          {
            id: "q4-2",
            question: "Quelle méthode HTTP doit être utilisée pour mettre à jour une ressource existante ?",
            options: ["GET", "POST", "PUT/PATCH", "DELETE"],
            reponse_correcte: "PUT/PATCH",
            explication: "PUT ou PATCH sont les conventions REST standard pour la modification complète ou partielle de ressources."
          },
          {
            id: "q4-3",
            question: "À quoi sert la classe ResponseEntity de Spring ?",
            options: ["Définir une table de base de données", "Personnaliser le statut HTTP et les en-têtes de la réponse", "Générer un formulaire d'authentification", "Créer un thread d'exécution asynchrone"],
            reponse_correcte: "Personnaliser le statut HTTP et les en-têtes de la réponse",
            explication: "ResponseEntity permet de retourner un code HTTP spécifique (ex: 201 Created) accompagné d'un body et d'en-têtes personnalisés."
          },
          {
            id: "q4-4",
            question: "Quelle annotation configure une méthode pour qu'elle réponde uniquement aux requêtes HTTP POST ?",
            options: ["@GetMapping", "@PostMapping", "@PutMapping", "@RequestMapping(POST)"],
            reponse_correcte: "@PostMapping",
            explication: "@PostMapping est un raccourci de @RequestMapping(method = RequestMethod.POST)."
          },
          {
            id: "q4-5",
            question: "Lequel des statuts HTTP suivants représente un succès de création de ressource (Created) ?",
            options: ["200 OK", "201 Created", "400 Bad Request", "500 Error"],
            reponse_correcte: "201 Created",
            explication: "201 Created est le code approprié à retourner après une création réussie via POST."
          }
        ]
      },
      quiz_final: {
        questions: [
          {
            id: "qz4-1",
            question: "Que signifie le concept d'idempotence dans le cadre des verbes REST HTTP ?",
            options: ["Une requête qui échoue toujours", "Une opération dont le résultat reste identique même si on l'appelle plusieurs fois de suite", "Une API protégée par mot de passe", "Une requête ultra-rapide"],
            reponse_correcte: "Une opération dont le résultat reste identique même si on l'appelle plusieurs fois de suite",
            explication: "GET, PUT et DELETE sont des méthodes idempotentes. L'effet sur le serveur reste le même pour plusieurs requêtes identiques successives.",
            audio_question: true
          },
          {
            id: "qz4-2",
            question: "Comment définit-on un paramètre d'URL optionnel tel que ?page=2 dans un contrôleur ?",
            options: ["@PathVariable", "@RequestParam", "@RequestBody", "@QueryAttribute"],
            reponse_correcte: "@RequestParam",
            explication: "@RequestParam intercepte les paramètres de requête de la query string.",
            audio_question: true
          },
          {
            id: "qz4-3",
            question: "Quelle annotation permet de renvoyer un statut HTTP spécifique sans utiliser ResponseEntity ?",
            options: ["@ResponseStatus", "@HttpStatus", "@StatusCode", "@ReturnStatus"],
            reponse_correcte: "@ResponseStatus",
            explication: "@ResponseStatus placé sur une méthode ou une exception force le retour du code HTTP mentionné.",
            audio_question: true
          },
          {
            id: "qz4-4",
            question: "Quel format est le standard actuel le plus partagé pour le transfert de données d'API ?",
            options: ["XML", "JSON", "YAML", "CSV"],
            reponse_correcte: "JSON",
            explication: "JSON (JavaScript Object Notation) est léger, lisible et supporté nativement par presque tous les langages modernes.",
            audio_question: true
          },
          {
            id: "qz4-5",
            question: "Dans une architecture Web classique, où se place la logique métier ?",
            options: ["Dans le Controller", "Dans la base de données", "Dans la couche Service", "Dans le navigateur client"],
            reponse_correcte: "Dans la couche Service",
            explication: "Par convention, le Controller gère le transport/les protocoles et délègue la logique métier à des classes annotées @Service.",
            audio_question: true
          }
        ]
      }
    },
    {
      id_lecon: "java-lecon-5",
      titre: "Sécurité backend avec Spring Security",
      ordre: 5,
      duree_estimee_minutes: 50,
      contenu: `
        <h2>Sécuriser vos applications Spring</h2>
        <p>Spring Security est le framework de référence pour sécuriser les applications Java (authentification, autorisation, protection contre les failles courantes).</p>

        <h3>Authentification vs Autorisation</h3>
        <ul>
          <li><strong>Authentification</strong> : Qui êtes-vous ? (Vérification des identifiants : Login/Mot de passe, JWT, OAuth2).</li>
          <li><strong>Autorisation</strong> : Qu'avez-vous le droit de faire ? (Vérification des droits d'accès/rôles sur les routes ou fonctions).</li>
        </ul>

        <h3>La chaîne de filtres (Security Filter Chain)</h3>
        <p>Spring Security fonctionne à l'aide d'une suite de filtres interceptant chaque requête HTTP avant qu'elle n'atteigne vos contrôleurs REST. Cette chaîne vérifie si l'utilisateur est authentifié, gère les sessions, protège contre le CSRF, etc.</p>

        <pre><code>// Exemple minimal de configuration de sécurité en Spring Security 6+
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class SecurityConfig {

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .csrf(csrf -> csrf.disable()) // Désactivé pour les APIs Stateless (JWT)
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/v1/public/**").permitAll()
                .anyRequest().authenticated()
            );
        return http.build();
    }
}
        </code></pre>

        <h3>Hachage sécurisé des mots de passe</h3>
        <p>Il ne faut jamais stocker les mots de passe en clair. Spring Security fournit l'encodeur <code>BCryptPasswordEncoder</code>, un algorithme d'étirement de clé hautement robuste contre les attaques par force brute.</p>
      `,
      exercices: [
        {
          id_exercice: "java-ex-5-1",
          question_consigne: "Comment appelle-t-on le processus de vérification de l'identité d'un utilisateur ?",
          type_exercice: "QCM",
          options: ["L'Autorisation", "L'Authentification", "La Chiffrement", "La Validation"],
          reponse_correcte: "L'Authentification",
          explication: "L'authentification valide l'identité de l'utilisateur tandis que l'autorisation détermine ses permissions."
        },
        {
          id_exercice: "java-ex-5-2",
          question_consigne: "Quel algorithme de hachage de mot de passe est recommandé par défaut dans Spring Security ?",
          type_exercice: "QCM",
          options: ["MD5", "SHA-1", "BCrypt", "AES-256"],
          reponse_correcte: "BCrypt",
          explication: "BCrypt intègre un sel aléatoire et un facteur de coût ajustable pour résister aux attaques de dictionnaire moderne."
        },
        {
          id_exercice: "java-ex-5-3",
          question_consigne: "Quel composant intercepte les requêtes web dans Spring Security ?",
          type_exercice: "QCM",
          options: ["Le Controller", "La chaîne de filtres (Filter Chain)", "Le Repository", "L'Aspect (AOP)"],
          reponse_correcte: "La chaîne de filtres (Filter Chain)",
          explication: "La Security Filter Chain applique une série de filtres d'authentification et d'autorisation sur chaque appel HTTP."
        }
      ],
      evaluation: {
        id_evaluation: "java-eval-5",
        titre: "Évaluation - Spring Security",
        note_de_passage: 70,
        questions: [
          {
            id: "q5-1",
            question: "Que signifie le jeton JWT ?",
            options: ["Java Web Token", "JSON Web Token", "Joint Web Transfer", "JavaScript Wire Token"],
            reponse_correcte: "JSON Web Token",
            explication: "Un JSON Web Token est un standard compact et autonome permettant de transmettre des informations de façon sécurisée sous forme d'objet JSON."
          },
          {
            id: "q5-2",
            question: "Quel rôle joue la méthode permitAll() dans la configuration ?",
            options: ["Bloquer toutes les requêtes", "Autoriser l'accès anonyme sans authentification", "Désactiver la base de données", "Autoriser uniquement les administrateurs"],
            reponse_correcte: "Autoriser l'accès anonyme sans authentification",
            explication: "permitAll() ouvre les routes spécifiées (ex: /public/**) à tout utilisateur, connecté ou non."
          },
          {
            id: "q5-3",
            question: "Lequel de ces mécanismes est destiné à la protection contre la falsification de requête intersites ?",
            options: ["CORS", "CSRF", "XSS", "JWT"],
            reponse_correcte: "CSRF",
            explication: "Le CSRF (Cross-Site Request Forgery) protège contre les attaques de soumission de formulaires indésirables au nom d'un autre utilisateur."
          },
          {
            id: "q5-4",
            question: "Qu'est-ce que le CORS ?",
            options: ["Un filtre anti-virus", "Le partage de ressources entre origines multiples (Cross-Origin Resource Sharing)", "Un serveur d'authentification", "Un plugin Maven"],
            reponse_correcte: "Le partage de ressources entre origines multiples (Cross-Origin Resource Sharing)",
            explication: "CORS permet à un frontend hébergé sur une origine (ex: localhost:3000) d'interroger un backend hébergé sur une autre (ex: localhost:8080)."
          },
          {
            id: "q5-5",
            question: "Quelle annotation permet de sécuriser des méthodes au niveau du code de service ?",
            options: ["@PreAuthorize", "@SecureMethod", "@AuthCheck", "@Lock"],
            reponse_correcte: "@PreAuthorize",
            explication: "@PreAuthorize utilise des expressions SpEL (Spring Expression Language) pour valider les rôles requis avant d'appeler la méthode."
          }
        ]
      },
      quiz_final: {
        questions: [
          {
            id: "qz5-1",
            question: "Dans un JWT, où sont généralement stockés les rôles de l'utilisateur ?",
            options: ["Dans la Signature", "Dans les Claims du Payload", "Dans le Header", "Dans l'adresse IP"],
            reponse_correcte: "Dans les Claims du Payload",
            explication: "Le Payload contient les affirmations ou 'claims' décrivant le sujet ainsi que ses droits d'accès.",
            audio_question: true
          },
          {
            id: "qz5-2",
            question: "Lequel des statuts HTTP correspond à un accès interdit (Forbidden) ?",
            options: ["401 Unauthorized", "403 Forbidden", "404 Not Found", "500 Error"],
            reponse_correcte: "403 Forbidden",
            explication: "403 indique que le serveur comprend la requête mais refuse de l'exécuter car l'utilisateur n'a pas les droits nécessaires.",
            audio_question: true
          },
          {
            id: "qz5-3",
            question: "Quel en-tête HTTP contient généralement le jeton JWT lors d'un appel API ?",
            options: ["Content-Type", "Accept", "Authorization", "Access-Control"],
            reponse_correcte: "Authorization",
            explication: "On transmet le token dans l'en-tête 'Authorization' sous la forme 'Bearer <token>'.",
            audio_question: true
          },
          {
            id: "qz5-4",
            question: "Que gère le composant SecurityContextHolder ?",
            options: ["Le stockage des sessions dans redis", "Le stockage des détails de sécurité de l'utilisateur connecté dans le Thread courant", "La connexion SQL", "La compilation AOT"],
            reponse_correcte: "Le stockage des détails de sécurité de l'utilisateur connecté dans le Thread courant",
            explication: "SecurityContextHolder est l'endroit central où Spring Security stocke les détails de l'utilisateur authentifié (via ThreadLocal par défaut).",
            audio_question: true
          },
          {
            id: "qz5-5",
            question: "Quelle interface de Spring Security doit-on implémenter pour charger les utilisateurs depuis une base de données ?",
            options: ["AuthenticationProvider", "UserDetailsService", "UserDetails", "PasswordEncoder"],
            reponse_correcte: "UserDetailsService",
            explication: "L'interface UserDetailsService possède l'unique méthode loadUserByUsername(String username) servant à localiser l'identité utilisateur.",
            audio_question: true
          }
        ]
      }
    }
  ]
};
