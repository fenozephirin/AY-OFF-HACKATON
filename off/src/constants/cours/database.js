export const databaseCourse = {
  id_cours: "oracle-sqlserver",
  titre: "Oracle DB & SQL Server",
  description: "Concevez, optimisez et administrez des bases de données relationnelles complexes et maîtrisez PL/SQL & T-SQL.",
  niveau: "Intermédiaire",
  categorie: "Database",
  icon: "Database",
  couleur_theme: "#2563eb",
  version: "v1.0",
  lecons: [
    {
      id_lecon: "db-lecon-1",
      titre: "SQL Fondamentaux et Concepts de bases de données relationnelles",
      ordre: 1,
      duree_estimee_minutes: 25,
      contenu: `
        <h2>Concepts de base des SGBDR</h2>
        <p>Un **SGBDR (Système de Gestion de Base de Données Relationnelle)** organise les données dans des tables bidimensionnelles composées de lignes (enregistrements) et de colonnes (champs). Les relations entre les tables sont établies par des contraintes de clés primaires et de clés étrangères.</p>

        <h3>Oracle Database et Microsoft SQL Server</h3>
        <p>Ce sont les deux leaders des SGBDR d'entreprise. Ils partagent le langage SQL standard mais proposent chacun des optimisations, des types de données spécifiques et un langage procédural propre.</p>

        <h3>Les familles d'instructions SQL</h3>
        <ul>
          <li><strong>DDL / LDD (Langage de Définition de Données)</strong> : Crée et modifie la structure des tables (<code>CREATE</code>, <code>ALTER</code>, <code>DROP</code>).</li>
          <li><strong>DML / LMD (Langage de Manipulation de Données)</strong> : Insère, modifie et supprime les lignes (<code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code>).</li>
          <li><strong>DQL / LRD (Langage de Requête de Données)</strong> : Sélectionne et interroge les données (<code>SELECT</code>).</li>
          <li><strong>DCL / LCD (Langage de Contrôle de Données)</strong> : Gère les droits d'accès (<code>GRANT</code>, <code>REVOKE</code>).</li>
        </ul>

        <pre><code>-- Créer une table clients simple en SQL standard
CREATE TABLE clients (
    client_id INT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE,
    date_inscription DATE DEFAULT CURRENT_DATE
);

-- Insérer une ligne
INSERT INTO clients (client_id, nom, email) 
VALUES (1, 'Jean Dupont', 'jean.dupont@gmail.com');
        </code></pre>
      `,
      exercices: [
        {
          id_exercice: "db-ex-1-1",
          question_consigne: "Quelle famille d'instructions SQL contient les commandes CREATE, ALTER et DROP ?",
          type_exercice: "QCM",
          options: [
            "DML (Manipulation)",
            "DCL (Contrôle)",
            "DDL (Définition)",
            "TCL (Transactions)"
          ],
          reponse_correcte: "DDL (Définition)",
          explication: "Le DDL (Data Definition Language) sert à définir, modifier ou supprimer le schéma de la base de données (tables, index, contraintes)."
        },
        {
          id_exercice: "db-ex-1-2",
          question_consigne: "Quelle contrainte garantit qu'une colonne ne peut pas contenir de valeurs dupliquées dans toute la table ?",
          type_exercice: "QCM",
          options: ["NOT NULL", "CHECK", "UNIQUE", "FOREIGN KEY"],
          reponse_correcte: "UNIQUE",
          explication: "La contrainte UNIQUE interdit les doublons tout en permettant éventuellement des valeurs NULL."
        },
        {
          id_exercice: "db-ex-1-3",
          question_consigne: "Quelle commande du DML modifie les valeurs de colonnes pour des lignes existantes ?",
          type_exercice: "QCM",
          options: ["ALTER", "UPDATE", "MODIFY", "CHANGE"],
          reponse_correcte: "UPDATE",
          explication: "UPDATE modifie les données dans les tables existantes ; ALTER modifie la structure de la table elle-même."
        }
      ],
      evaluation: {
        id_evaluation: "db-eval-1",
        titre: "Évaluation - SQL Fondamentaux",
        note_de_passage: 70,
        questions: [
          {
            id: "q1",
            question: "Lequel de ces éléments identifie de manière unique chaque enregistrement d'une table ?",
            options: ["La clé étrangère", "La clé primaire", "L'index", "La contrainte CHECK"],
            reponse_correcte: "La clé primaire",
            explication: "La clé primaire (Primary Key) est unique et non nulle, identifiant de façon certaine chaque ligne."
          },
          {
            id: "q2",
            question: "Que signifie le concept d'intégrité référentielle ?",
            options: [
              "Le fait de crypter les données",
              "Le fait de garantir que les clés étrangères pointent toujours vers des clés primaires valides existantes",
              "Le fait d'accélérer les requêtes",
              "La sauvegarde automatique"
            ],
            reponse_correcte: "Le fait de garantir que les clés étrangères pointent toujours vers des clés primaires valides existantes",
            explication: "L'intégrité référentielle empêche les orphelins en liant strictement les données liées entre tables."
          },
          {
            id: "q3",
            question: "Quelle clause du SELECT permet de filtrer les résultats selon une condition spécifique ?",
            options: ["GROUP BY", "WHERE", "ORDER BY", "HAVING"],
            reponse_correcte: "WHERE",
            explication: "WHERE filtre les lignes renvoyées par le FROM avant tout regroupement."
          },
          {
            id: "q4",
            question: "Quelle clause permet de trier les résultats par ordre croissant ou décroissant ?",
            options: ["SORT BY", "ORDER BY", "GROUP BY", "ARRANGE BY"],
            reponse_correcte: "ORDER BY",
            explication: "ORDER BY trie les lignes (ASC par défaut ou DESC)."
          },
          {
            id: "q5",
            question: "Que fait l'instruction ROLLBACK lors de la gestion de transactions ?",
            options: [
              "Elle enregistre définitivement les changements",
              "Elle annule toutes les modifications depuis le début de la transaction",
              "Elle supprime la table",
              "Elle redémarre la base de données"
            ],
            reponse_correcte: "Elle annule toutes les modifications depuis le début de la transaction",
            explication: "ROLLBACK annule les modifications de la transaction en cours, tandis que COMMIT les valide de façon définitive."
          }
        ]
      },
      quiz_final: {
        questions: [
          {
            id: "qz1",
            question: "Quel mot-clé élimine les doublons de la liste de résultats d'une requête SELECT ?",
            options: ["UNIQUE", "DISTINCT", "DIFFERENT", "SINGLE"],
            reponse_correcte: "DISTINCT",
            explication: "SELECT DISTINCT n'affiche qu'une seule ligne pour chaque valeur de résultat redondante.",
            audio_question: true
          },
          {
            id: "qz2",
            question: "Lequel de ces types SQL stocke des chaînes de caractères de longueur variable ?",
            options: ["CHAR", "VARCHAR / VARCHAR2", "INT", "BLOB"],
            reponse_correcte: "VARCHAR / VARCHAR2",
            explication: "VARCHAR (SQL Server) ou VARCHAR2 (Oracle) allouent la mémoire dynamiquement selon la longueur du texte stocké.",
            audio_question: true
          },
          {
            id: "qz3",
            question: "Quelle fonction d'agrégation compte le nombre d'enregistrements d'une table ?",
            options: ["SUM()", "COUNT()", "AVG()", "TOTAL()"],
            reponse_correcte: "COUNT()",
            explication: "COUNT(*) renvoie le nombre total de lignes correspondant aux critères.",
            audio_question: true
          },
          {
            id: "qz4",
            question: "Comment sélectionne-t-on toutes les colonnes d'une table ?",
            options: ["SELECT ALL", "SELECT &", "SELECT *", "SELECT EACH"],
            reponse_correcte: "SELECT *",
            explication: "L'astérisque '*' agit comme joker pour désigner l'ensemble des colonnes.",
            audio_question: true
          },
          {
            id: "qz5",
            question: "Lequel des éléments suivants représente une valeur absente ou indéfinie en SQL ?",
            options: ["0", "NULL", "EMPTY", "NaN"],
            reponse_correcte: "NULL",
            explication: "NULL en SQL indique l'absence de valeur ou une valeur inconnue, distincte de 0 ou d'une chaîne vide.",
            audio_question: true
          }
        ]
      }
    },
    {
      id_lecon: "db-lecon-2",
      titre: "Requêtes avancées, JOINs et Sous-requêtes",
      ordre: 2,
      duree_estimee_minutes: 30,
      contenu: `
        <h2>Les Joins (Jointures) SQL</h2>
        <p>Les données étant distribuées dans plusieurs tables pour respecter la normalisation (formes normales), il est nécessaire de croiser ces tables lors des requêtes SELECT à l'aide des jointures.</p>

        <h3>Types de jointures</h3>
        <ul>
          <li><strong>INNER JOIN</strong> : Retourne uniquement les lignes pour lesquelles il y a une correspondance dans les deux tables.</li>
          <li><strong>LEFT JOIN (ou LEFT OUTER JOIN)</strong> : Retourne toutes les lignes de la table de gauche, et les lignes correspondantes de la table de droite. S'il n'y a pas de correspondance, les colonnes de droite contiennent <code>NULL</code>.</li>
          <li><strong>RIGHT JOIN</strong> : L'exact inverse du LEFT JOIN.</li>
          <li><strong>FULL JOIN</strong> : Retourne toutes les lignes dès qu'il y a une correspondance dans l'une des tables.</li>
        </ul>

        <pre><code>-- Exemple d'INNER JOIN
SELECT c.nom, o.date_commande, o.montant
FROM clients c
INNER JOIN commandes o ON c.client_id = o.client_id;
        </code></pre>

        <h3>Les sous-requêtes</h3>
        <p>Une sous-requête est une requête imbriquée à l'intérieur d'une autre requête SQL (dans le WHERE, FROM ou SELECT).</p>
      `,
      exercices: [
        {
          id_exercice: "db-ex-2-1",
          question_consigne: "Quel type de jointure retourne toutes les lignes de la table de gauche même s'il n'y a pas de correspondance dans celle de droite ?",
          type_exercice: "QCM",
          options: ["INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "CROSS JOIN"],
          reponse_correcte: "LEFT JOIN",
          explication: "Le LEFT JOIN conserve l'intégralité des lignes de la table de gauche et insère des NULL si la table de droite ne correspond pas."
        },
        {
          id_exercice: "db-ex-2-2",
          question_consigne: "Quelle clause filtre les résultats générés par un GROUP BY ?",
          type_exercice: "QCM",
          options: ["WHERE", "HAVING", "ORDER BY", "LIMIT"],
          reponse_correcte: "HAVING",
          explication: "WHERE filtre avant le regroupement ; HAVING filtre après le regroupement effectué par GROUP BY."
        },
        {
          id_exercice: "db-ex-2-3",
          question_consigne: "Comment appelle-t-on une requête imbriquée dans le WHERE d'une autre requête ?",
          type_exercice: "QCM",
          options: ["Une Jointure", "Une Sous-requête (Subquery)", "Une Vue", "Une Union"],
          reponse_correcte: "Une Sous-requête (Subquery)",
          explication: "Une sous-requête s'exécute généralement d'abord pour fournir des critères à la requête principale."
        }
      ],
      evaluation: {
        id_evaluation: "db-eval-2",
        titre: "Évaluation - Jointures et Requêtes Complexes",
        note_de_passage: 70,
        questions: [
          {
            id: "q2-1",
            question: "Quelle jointure produit un produit cartésien de toutes les lignes des deux tables ?",
            options: ["INNER JOIN", "LEFT JOIN", "CROSS JOIN", "NATURAL JOIN"],
            reponse_correcte: "CROSS JOIN",
            explication: "CROSS JOIN associe chaque ligne de la première table à chaque ligne de la seconde table."
          },
          {
            id: "q2-2",
            question: "Lequel des opérateurs suivants vérifie si une valeur est présente dans le résultat d'une sous-requête ?",
            options: ["IN", "LIKE", "BETWEEN", "IS"],
            reponse_correcte: "IN",
            explication: "L'opérateur IN vérifie l'égalité par rapport à une liste statique ou dynamique retournée par une sous-requête."
          },
          {
            id: "q2-3",
            question: "Quel mot-clé fusionne verticalement les résultats de deux requêtes SELECT ayant les mêmes colonnes (en éliminant les doublons) ?",
            options: ["JOIN", "UNION", "MERGE", "COMBINE"],
            reponse_correcte: "UNION",
            explication: "UNION assemble les lignes de deux requêtes de structure identique. 'UNION ALL' conserve les doublons."
          },
          {
            id: "q2-4",
            question: "Pour filtrer les clients dont le nom commence par 'A', quel opérateur utilise-t-on avec le joker % ?",
            options: ["=", "IN", "LIKE", "REGEXP"],
            reponse_correcte: "LIKE",
            explication: "Le LIKE combiné avec '%' permet des recherches de chaînes partielles (ex: nom LIKE 'A%')."
          },
          {
            id: "q2-5",
            question: "Peut-on faire une jointure d'une table sur elle-même (Auto-jointure / Self Join) ?",
            options: [
              "Non, c'est impossible",
              "Oui, en utilisant des alias différents pour la même table",
              "Seulement en base SQL Server",
              "Uniquement si elle n'a pas de clé primaire"
            ],
            reponse_correcte: "Oui, en utilisant des alias différents pour la même table",
            explication: "L'auto-jointure est utile pour modéliser des hiérarchies (ex: lier un employé à son manager dans la même table employés)."
          }
        ]
      },
      quiz_final: {
        questions: [
          {
            id: "qz2-1",
            question: "Quelle fonction d'agrégation calcule la moyenne d'une colonne numérique ?",
            options: ["MEDIAN()", "AVG()", "MEAN()", "SUM()"],
            reponse_correcte: "AVG()",
            explication: "AVG (Average) calcule la moyenne arithmétique des valeurs non nulles du groupe.",
            audio_question: true
          },
          {
            id: "qz2-2",
            question: "Quel opérateur vérifie l'existence de lignes retournées par une sous-requête sans charger toutes les valeurs ?",
            options: ["EXISTS", "IN", "ANY", "SOME"],
            reponse_correcte: "EXISTS",
            explication: "EXISTS s'arrête dès qu'au moins une ligne valide est trouvée par la sous-requête, ce qui est très performant.",
            audio_question: true
          },
          {
            id: "qz2-3",
            question: "Que fait une requête UNION ALL par rapport à UNION ?",
            options: [
              "Elle convertit tout en majuscules",
              "Elle conserve tous les doublons sans les supprimer",
              "Elle s'exécute plus lentement",
              "Elle modifie les données"
            ],
            reponse_correcte: "Elle conserve tous les doublons sans les supprimer",
            explication: "UNION ALL évite l'opération de tri interne nécessaire pour dédoublonner, elle est donc plus rapide.",
            audio_question: true
          },
          {
            id: "qz2-4",
            question: "Comment filtre-t-on les valeurs comprises entre 10 et 50 inclus ?",
            options: ["BETWEEN 10 AND 50", "IN(10, 50)", ">= 10 OR <= 50", "LIMIT 10, 50"],
            reponse_correcte: "BETWEEN 10 AND 50",
            explication: "BETWEEN réalise un filtre inclusif sur une plage de valeurs.",
            audio_question: true
          },
          {
            id: "qz2-5",
            question: "Lequel des éléments suivants permet de regrouper les lignes pour calculer des agrégats (comme la somme par client) ?",
            options: ["ORDER BY", "GROUP BY", "SORT BY", "PARTITION BY"],
            reponse_correcte: "GROUP BY",
            explication: "GROUP BY combine les lignes ayant les mêmes valeurs dans les colonnes spécifiées en une seule ligne résumé.",
            audio_question: true
          }
        ]
      }
    },
    {
      id_lecon: "db-lecon-3",
      titre: "Programmation procédurale : PL/SQL et T-SQL",
      ordre: 3,
      duree_estimee_minutes: 40,
      contenu: `
        <h2>Les langages procéduraux SQL</h2>
        <p>Le SQL standard est déclaratif. Pour exécuter de la logique complexe (boucles, conditions, variables, gestion des exceptions) directement au sein du serveur de base de données, on utilise des langages procéduraux propriétaires :</p>
        <ul>
          <li><strong>PL/SQL (Procedural Language/SQL)</strong> pour Oracle Database.</li>
          <li><strong>T-SQL (Transact-SQL)</strong> pour Microsoft SQL Server.</li>
        </ul>

        <h3>Procédures stockées et Fonctions</h3>
        <p>Ce sont des blocs de code précompilés enregistrés sur le serveur. Les fonctions retournent obligatoirement une valeur, tandis que les procédures exécutent des blocs d'instructions et peuvent retourner des paramètres de sortie.</p>

        <h3>Les Déclencheurs (Triggers)</h3>
        <p>Un trigger est un bloc de code qui s'exécute automatiquement en réaction à un événement DML spécifique (<code>BEFORE</code>/<code>AFTER</code> <code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code>) sur une table.</p>

        <pre><code>-- Exemple de bloc PL/SQL simple (Oracle)
DECLARE
    v_nom VARCHAR2(100);
BEGIN
    SELECT nom INTO v_nom FROM clients WHERE client_id = 1;
    DBMS_OUTPUT.PUT_LINE('Client trouvé : ' || v_nom);
EXCEPTION
    WHEN NO_DATA_FOUND THEN
        DBMS_OUTPUT.PUT_LINE('Aucun client avec cet ID.');
END;
        </code></pre>
      `,
      exercices: [
        {
          id_exercice: "db-ex-3-1",
          question_consigne: "Comment s'appelle le langage procédural propre à Oracle Database ?",
          type_exercice: "QCM",
          options: ["T-SQL", "PL/SQL", "PgSQL", "OracleSQL"],
          reponse_correcte: "PL/SQL",
          explication: "PL/SQL est le langage procédural de programmation historique d'Oracle."
        },
        {
          id_exercice: "db-ex-3-2",
          question_consigne: "Quel objet de base de données exécute automatiquement du code lors d'une action INSERT ou UPDATE sur une table ?",
          type_exercice: "QCM",
          options: ["Une Procédure stockée", "Un Index", "Un Déclencheur (Trigger)", "Une Vue"],
          reponse_correcte: "Un Déclencheur (Trigger)",
          explication: "Les triggers écoutent et réagissent aux modifications de données sur une table cible."
        },
        {
          id_exercice: "db-ex-3-3",
          question_consigne: "Quelle est la principale différence entre une fonction et une procédure stockée ?",
          type_exercice: "QCM",
          options: [
            "La fonction retourne obligatoirement une valeur ; la procédure n'a pas cette obligation",
            "La procédure s'exécute plus vite",
            "La fonction ne peut pas lire de données",
            "Il n'y a aucune différence"
          ],
          reponse_correcte: "La fonction retourne obligatoirement une valeur ; la procédure n'a pas cette obligation",
          explication: "Les fonctions sont conçues pour renvoyer un résultat calculé utilisable au sein de requêtes SELECT."
        }
      ],
      evaluation: {
        id_evaluation: "db-eval-3",
        titre: "Évaluation - PL/SQL et T-SQL",
        note_de_passage: 70,
        questions: [
          {
            id: "q3-1",
            question: "Comment déclare-t-on une variable en Transact-SQL (SQL Server) ?",
            options: ["DECLARE @nom_var TYPE;", "var nom_var TYPE;", "nom_var := value;", "SET nom_var TYPE;"],
            reponse_correcte: "DECLARE @nom_var TYPE;",
            explication: "En T-SQL, toutes les variables locales doivent commencer par le caractère commercial '@'."
          },
          {
            id: "q3-2",
            question: "Dans un trigger de type UPDATE, comment accède-t-on aux anciennes valeurs de la ligne modifiée en SQL Server ?",
            options: [
              "Via la table virtuelle 'deleted'",
              "Via la table virtuelle 'inserted'",
              "En utilisant :old",
              "Dans le cache de transaction"
            ],
            reponse_correcte: "Via la table virtuelle 'deleted'",
            explication: "SQL Server met à disposition les tables temporaires 'inserted' (nouvelles valeurs) et 'deleted' (anciennes valeurs) durant l'exécution du trigger."
          },
          {
            id: "q3-3",
            question: "Quel opérateur d'affectation utilise-t-on en PL/SQL ?",
            options: ["=", ":=", "==", "<-"],
            reponse_correcte: ":=",
            explication: "L'affectation de variable en PL/SQL utilise les deux-points égal ':='."
          },
          {
            id: "q3-4",
            question: "Qu'est-ce qu'un curseur (Cursor) en programmation de base de données ?",
            options: [
              "L'icône de la souris sur la console",
              "Un pointeur permettant de parcourir ligne par ligne les enregistrements retournés par une requête SELECT",
              "Un outil de monitoring matériel",
              "Un type d'index"
            ],
            reponse_correcte: "Un pointeur permettant de parcourir ligne par ligne les enregistrements retournés par une requête SELECT",
            explication: "Les curseurs permettent des boucles de traitement séquentiel sur des jeux de données volumineux."
          },
          {
            id: "q3-5",
            question: "Quelle section d'un bloc PL/SQL intercepte et traite les erreurs d'exécution ?",
            options: ["DECLARE", "BEGIN", "EXCEPTION", "CATCH"],
            reponse_correcte: "EXCEPTION",
            explication: "La section EXCEPTION attrape les erreurs système ou utilisateur levées dans le bloc BEGIN."
          }
        ]
      },
      quiz_final: {
        questions: [
          {
            id: "qz3-1",
            question: "Comment affiche-t-on du texte en PL/SQL pour le débugging ?",
            options: [
              "print()",
              "DBMS_OUTPUT.PUT_LINE()",
              "System.out.println()",
              "SELECT TEXT"
            ],
            reponse_correcte: "DBMS_OUTPUT.PUT_LINE()",
            explication: "Le package standard DBMS_OUTPUT écrit dans la console de débogage d'Oracle.",
            audio_question: true
          },
          {
            id: "qz3-2",
            question: "Quelle instruction lève manuellement une erreur personnalisée en T-SQL ?",
            options: ["RAISERROR ou THROW", "RAISE_APPLICATION_ERROR", "throw new Exception()", "ALERT ERROR"],
            reponse_correcte: "RAISERROR ou THROW",
            explication: "THROW (ou l'historique RAISERROR) interrompt l'exécution en T-SQL avec un message et un code d'erreur.",
            audio_question: true
          },
          {
            id: "qz3-3",
            question: "Lequel de ces mots-clés initie un bloc d'instructions en PL/SQL ?",
            options: ["START", "BEGIN", "DO", "RUN"],
            reponse_correcte: "BEGIN",
            explication: "Un bloc exécutable s'écrit entre les mots-clés BEGIN et END;.",
            audio_question: true
          },
          {
            id: "qz3-4",
            question: "Peut-on appeler une procédure stockée directement au sein d'une clause SELECT ?",
            options: [
              "Non, seules les fonctions peuvent y être insérées",
              "Oui, sans restriction",
              "Uniquement dans SQL Server",
              "Seulement si elle n'a pas d'arguments"
            ],
            reponse_correcte: "Non, seules les fonctions peuvent y être insérées",
            explication: "Le SELECT exige un retour de valeur unitaire ou table, ce qui limite les appels aux fonctions uniquement.",
            audio_question: true
          },
          {
            id: "qz3-5",
            question: "Quel type de déclencheur (trigger) s'exécute à la place de l'instruction DML interceptée ?",
            options: ["BEFORE", "AFTER", "INSTEAD OF", "BEFORE EACH ROW"],
            reponse_correcte: "INSTEAD OF",
            explication: "Les triggers INSTEAD OF court-circuitent l'action d'origine, très utile pour insérer des données au travers de vues non modifiables.",
            audio_question: true
          }
        ]
      }
    },
    {
      id_lecon: "db-lecon-4",
      titre: "Indexation et Optimisation des performances",
      ordre: 4,
      duree_estimee_minutes: 30,
      contenu: `
        <h2>L'Optimisation SQL</h2>
        <p>À mesure que la base de données grandit, la vitesse d'exécution des requêtes SELECT devient critique. Sans optimisation, le moteur SQL doit lire l'intégralité de la table sur le disque (Table Scan) pour localiser une seule ligne.</p>

        <h3>Les Index</h3>
        <p>Un **Index** est une structure de données (généralement un Arbre B-Tree) stockée en dehors de la table. Il agit comme l'index à la fin d'un livre : il associe une valeur recherchée à l'emplacement physique exact (ROWID) de sa ligne sur le disque.</p>

        <h3>Types d'index majeurs</h3>
        <ul>
          <li><strong>Index Clustered (SQL Server) / Index Organisé (Oracle)</strong> : Détermine physiquement l'ordre de tri des lignes de la table sur le disque. Il ne peut y en avoir qu'un seul par table (généralement sur la clé primaire).</li>
          <li><strong>Index Non-Clustered / Secondaire</strong> : Contient des pointeurs vers l'emplacement réel. On peut en créer plusieurs sur les colonnes fréquemment utilisées dans les clauses <code>WHERE</code> ou <code>JOIN</code>.</li>
        </ul>

        <h3>Le Plan d'Exécution</h3>
        <p>Avant d'exécuter une requête, l'optimiseur de requêtes trace un plan décrivant comment les données seront récupérées (Table Scan vs Index Scan/Seek). On peut visualiser ce plan en utilisant l'instruction <code>EXPLAIN PLAN</code>.</p>
      `,
      exercices: [
        {
          id_exercice: "db-ex-4-1",
          question_consigne: "Quelle structure de données est le standard absolu pour stocker les index relationnels dans les SGBD ?",
          type_exercice: "QCM",
          options: ["Une Table de hachage", "Un Arbre B-Tree (Binary Tree étendu)", "Une Liste chaînée", "Une Pile"],
          reponse_correcte: "Un Arbre B-Tree (Binary Tree étendu)",
          explication: "Les arbres équilibrés B-Tree permettent des recherches, insertions et suppressions en complexité logarithmique constante."
        },
        {
          id_exercice: "db-ex-4-2",
          question_consigne: "Combien d'index de type 'Clustered' peut-on créer sur une même table dans SQL Server ?",
          type_exercice: "QCM",
          options: ["Un seul", "Autant que de colonnes", "Dix au maximum", "Aucun, c'est réservé aux vues"],
          reponse_correcte: "Un seul",
          explication: "Puisque l'index clustered ordonne physiquement les lignes sur le disque, il est impossible d'avoir plusieurs ordres physiques différents pour une même table."
        },
        {
          id_exercice: "db-ex-4-3",
          question_consigne: "Quelle commande SQL permet d'analyser le chemin choisi par l'optimiseur avant d'exécuter une requête ?",
          type_exercice: "QCM",
          options: ["EXPLAIN / EXPLAIN PLAN", "SHOW INDEX", "ANALYZE QUERY", "GET ROADMAP"],
          reponse_correcte: "EXPLAIN / EXPLAIN PLAN",
          explication: "EXPLAIN PLAN (Oracle) ou EXPLAIN (MySQL/PostgreSQL) liste les opérations d'accès (scans, jointures) prévues."
        }
      ],
      evaluation: {
        id_evaluation: "db-eval-4",
        titre: "Évaluation - Indexation et Performance",
        note_de_passage: 70,
        questions: [
          {
            id: "q4-1",
            question: "Lequel de ces termes désigne un parcours complet et lourd de toute la table sur le disque ?",
            options: ["Index Seek", "Index Scan", "Table Scan / Full Table Scan", "Rowid Access"],
            reponse_correcte: "Table Scan / Full Table Scan",
            explication: "Un Full Table Scan lit séquentiellement chaque bloc de la table sur le disque, ce qui est très lent sur les gros volumes."
          },
          {
            id: "q4-2",
            question: "Créer trop d'index sur une table présente-t-il un inconvénient ?",
            options: [
              "Non, cela accélère toujours tout",
              "Oui, cela ralentit les écritures (INSERT, UPDATE, DELETE) car les index doivent être mis à jour à chaque modification",
              "La base de données s'arrête",
              "Les clés primaires sont supprimées"
            ],
            reponse_correcte: "Oui, cela ralentit les écritures (INSERT, UPDATE, DELETE) car les index doivent être mis à jour à chaque modification",
            explication: "Chaque opération d'écriture demande au moteur de recalculer l'arbre d'index associé, dégradant les performances d'écriture."
          },
          {
            id: "q4-3",
            question: "Quel type d'index est particulièrement performant sur des colonnes ayant très peu de valeurs distinctes (ex: Genre, Actif/Inactif) dans Oracle ?",
            options: ["B-Tree Index", "Bitmap Index", "Function-Based Index", "Clustered Index"],
            reponse_correcte: "Bitmap Index",
            explication: "Les index Bitmap utilisent des vecteurs de bits très compressés idéaux pour les colonnes à faible cardinalité."
          },
          {
            id: "q4-4",
            question: "Quelle méthode permet d'indexer le résultat d'un calcul ou d'une transformation sur une colonne (ex: UPPER(nom)) ?",
            options: ["Index composite", "Index basé sur une fonction (Function-Based Index)", "Index partiel", "Index de clé primaire"],
            reponse_correcte: "Index basé sur une fonction (Function-Based Index)",
            explication: "Ce type d'index stocke les valeurs calculées à l'avance pour accélérer les filtres sur formules."
          },
          {
            id: "q4-5",
            question: "Qu'est-ce qu'un index composite ?",
            options: [
              "Un index chiffré",
              "Un index créé sur plusieurs colonnes conjointement",
              "Un index temporaire",
              "Un doublon d'index"
            ],
            reponse_correcte: "Un index créé sur plusieurs colonnes conjointement",
            explication: "Les index composites accélèrent les requêtes filtrant simultanément sur plusieurs colonnes définies dans le même ordre."
          }
        ]
      },
      quiz_final: {
        questions: [
          {
            id: "qz4-1",
            question: "Quelle opération d'accès à l'index est généralement la plus rapide ?",
            options: ["Index Scan", "Index Seek", "Table Scan", "Merge Join"],
            reponse_correcte: "Index Seek",
            explication: "L'Index Seek navigue directement vers l'enregistrement précis à travers les branches de l'arbre, contrairement à l'Index Scan qui parcourt tout l'index.",
            audio_question: true
          },
          {
            id: "qz4-2",
            question: "L'optimiseur SQL est-il basé sur le coût (CBO) ou sur des règles (RBO) dans les SGBD modernes ?",
            options: ["Basé sur le coût (CBO - Cost-Based Optimizer)", "Basé sur les règles (RBO)", "Au hasard", "Il n'y a pas d'optimiseur"],
            reponse_correcte: "Basé sur le coût (CBO - Cost-Based Optimizer)",
            explication: "Le Cost-Based Optimizer utilise les statistiques de la base (taille, distribution) pour estimer le plan le moins coûteux.",
            audio_question: true
          },
          {
            id: "qz4-3",
            question: "Quelle commande crée un index simple sur la colonne 'email' de la table 'clients' ?",
            options: [
              "CREATE INDEX idx_clients_email ON clients(email);",
              "ADD INDEX email TO clients;",
              "INDEX clients ON email;",
              "CREATE UNIQUE table clients_email;"
            ],
            reponse_correcte: "CREATE INDEX idx_clients_email ON clients(email);",
            explication: "La syntaxe standard est CREATE INDEX [nom_index] ON [nom_table]([nom_colonne]).",
            audio_question: true
          },
          {
            id: "qz4-4",
            question: "Que doit-on régulièrement mettre à jour pour aider l'optimiseur CBO à faire de bons choix ?",
            options: ["Le code source", "Les statistiques de la base de données (table statistics)", "Le mot de passe root", "Le port réseau"],
            reponse_correcte: "Les statistiques de la base de données (table statistics)",
            explication: "Des statistiques obsolètes induisent l'optimiseur en erreur, lui faisant choisir de mauvais plans d'accès.",
            audio_question: true
          },
          {
            id: "qz4-5",
            question: "Quel type de jointure physique est généralement utilisé pour lier deux jeux de données déjà triés ?",
            options: ["Nested Loops", "Merge Join", "Hash Join", "Cross Join"],
            reponse_correcte: "Merge Join",
            explication: "Le Merge Join fusionne deux flux pré-triés de manière linéaire, ce qui est extrêmement efficace.",
            audio_question: true
          }
        ]
      }
    },
    {
      id_lecon: "db-lecon-5",
      titre: "Administration, Sécurité et Sauvegardes DB",
      ordre: 5,
      duree_estimee_minutes: 30,
      contenu: `
        <h2>Administration des bases de données</h2>
        <p>L'administration d'un SGBDR d'entreprise englobe la gestion des utilisateurs, l'allocation de l'espace de stockage physique (tablespaces, datafiles), la surveillance de la mémoire (SGA/PGA pour Oracle) et la planification des sauvegardes.</p>

        <h3>Gestion des privilèges (DCL)</h3>
        <p>La sécurité repose sur le principe du moindre privilège. On crée des <strong>Rôles</strong> (groupes de privilèges) affectés ensuite aux utilisateurs pour simplifier la maintenance.</p>

        <pre><code>-- Créer un utilisateur et lui donner des droits d'accès
CREATE USER developpeur IDENTIFIED BY mot_de_passe_fort;
GRANT CONNECT, RESOURCE TO developpeur;
        </code></pre>

        <h3>Stratégies de sauvegarde</h3>
        <p>Les données d'entreprise ne doivent jamais être perdues. Les administrateurs (DBA) configurent plusieurs types de sauvegardes :</p>
        <ul>
          <li><strong>Sauvegarde à froid (Cold Backup)</strong> : Base arrêtée, copie des fichiers physiques.</li>
          <li><strong>Sauvegarde à chaud (Hot Backup)</strong> : Base active, utilisant les fichiers de log de transaction (Redo Log chez Oracle, Transaction Log chez SQL Server) pour assurer la cohérence.</li>
          <li><strong>RMAN (Recovery Manager)</strong> : L'outil officiel de sauvegarde et restauration d'Oracle.</li>
        </ul>
      `,
      exercices: [
        {
          id_exercice: "db-ex-5-1",
          question_consigne: "Quelle commande SQL attribue le privilège de sélection sur une table à un utilisateur spécifique ?",
          type_exercice: "QCM",
          options: ["ALLOW", "GRANT", "GIVE", "PERMIT"],
          reponse_correcte: "GRANT",
          explication: "La commande DCL 'GRANT' attribue des permissions (SELECT, INSERT, UPDATE, etc.) à des utilisateurs ou des rôles."
        },
        {
          id_exercice: "db-ex-5-2",
          question_consigne: "Quel outil officiel d'Oracle Database est dédié à la gestion des sauvegardes et restaurations ?",
          type_exercice: "QCM",
          options: ["SQL*Plus", "RMAN (Recovery Manager)", "Data Pump", "Enterprise Manager"],
          reponse_correcte: "RMAN (Recovery Manager)",
          explication: "RMAN est l'outil natif puissant d'Oracle pour exécuter des sauvegardes incrémentales à chaud."
        },
        {
          id_exercice: "db-ex-5-3",
          question_consigne: "Qu'est-ce qu'un tablespace dans Oracle ?",
          type_exercice: "QCM",
          options: [
            "L'espace mémoire alloué aux requêtes",
            "Un conteneur logique regroupant un ou plusieurs fichiers de données physiques (datafiles) sur le disque",
            "La table de routage réseau",
            "Une console d'administration"
          ],
          reponse_correcte: "Un conteneur logique regroupant un ou plusieurs fichiers de données physiques (datafiles) sur le disque",
          explication: "Les tablespaces structurent logiquement le stockage d'Oracle avant d'écrire physiquement dans des datafiles."
        }
      ],
      evaluation: {
        id_evaluation: "db-eval-5",
        titre: "Évaluation - Administration et Sauvegardes",
        note_de_passage: 70,
        questions: [
          {
            id: "q5-1",
            question: "Quelle commande révoque un droit précédemment accordé à un utilisateur ?",
            options: ["DENY", "REMOVE", "REVOKE", "CANCEL"],
            reponse_correcte: "REVOKE",
            explication: "REVOKE supprime les privilèges accordés à un compte utilisateur."
          },
          {
            id: "q5-2",
            question: "Lequel de ces fichiers enregistre en continu toutes les transactions effectuées pour permettre une restauration à chaud ?",
            options: ["Les fichiers de données (Datafiles)", "Les fichiers de log de transaction (Redo Logs / Transaction Logs)", "Les fichiers temporaires", "Le fichier ansible.cfg"],
            reponse_correcte: "Les fichiers de log de transaction (Redo Logs / Transaction Logs)",
            explication: "Les logs de transaction enregistrent les modifications de manière séquentielle avant d'écrire dans les fichiers de données."
          },
          {
            id: "q5-3",
            question: "Quelle méthode de sauvegarde s'effectue sans couper l'accès des utilisateurs à la base de données ?",
            options: ["Sauvegarde à froid (Cold Backup)", "Sauvegarde à chaud (Hot/Online Backup)", "Export CSV simple", "Sauvegarde hors-ligne"],
            reponse_correcte: "Sauvegarde à chaud (Hot/Online Backup)",
            explication: "La sauvegarde à chaud requiert que la base fonctionne dans un mode spécifique (ARCHIVELOG pour Oracle) pour archiver les logs de transaction."
          },
          {
            id: "q5-4",
            question: "Comment appelle-t-on un ensemble de privilèges regroupés sous un même nom pour simplifier l'administration ?",
            options: ["Un Profil", "Un Rôle", "Un Groupe d'accès", "Un Schéma"],
            reponse_correcte: "Un Rôle",
            explication: "Les rôles permettent de gérer des profils de droits d'accès génériques (ex: Rôle 'Developpeur') plutôt que de gérer chaque utilisateur individuellement."
          },
          {
            id: "q5-5",
            question: "Quelle est la clause par défaut permettant de forcer un mot de passe à expirer lors de la création d'un compte ?",
            options: ["PASSWORD EXPIRE", "PASSWORD DEAD", "FORCE CHANGE", "EXPIRE PASSWORD NOW"],
            reponse_correcte: "PASSWORD EXPIRE",
            explication: "PASSWORD EXPIRE oblige l'utilisateur à redéfinir son mot de passe lors de sa première connexion."
          }
        ]
      },
      quiz_final: {
        questions: [
          {
            id: "qz5-1",
            question: "Quel rôle par défaut dans SQL Server détient tous les privilèges d'administration de la base ?",
            options: ["db_owner", "sysadmin", "db_datareader", "administrator"],
            reponse_correcte: "sysadmin",
            explication: "sysadmin est le rôle serveur le plus élevé dans Microsoft SQL Server.",
            audio_question: true
          },
          {
            id: "qz5-2",
            question: "Quelle commande supprime définitivement un utilisateur de la base ?",
            options: ["DELETE USER", "DROP USER", "REMOVE USER", "REVOKE USER"],
            reponse_correcte: "DROP USER",
            explication: "DROP USER fait partie du DDL et détruit le compte de la base de données.",
            audio_question: true
          },
          {
            id: "qz5-3",
            question: "Que gère le composant SGA (Shared Global Area) dans Oracle Database ?",
            options: [
              "Les fichiers disques",
              "La structure de mémoire partagée contenant le cache de données et le pool de requêtes partagé",
              "Le réseau client",
              "La connexion SSH"
            ],
            reponse_correcte: "La structure de mémoire partagée contenant le cache de données et le pool de requêtes partagé",
            explication: "La SGA est la zone mémoire partagée centrale d'une instance Oracle.",
            audio_question: true
          },
          {
            id: "qz5-4",
            question: "Qu'est-ce qu'une sauvegarde différentielle dans SQL Server ?",
            options: [
              "Une sauvegarde sur une autre machine",
              "Une sauvegarde contenant uniquement les modifications survenues depuis la dernière sauvegarde complète (Full)",
              "Une sauvegarde sous forme de script SQL uniquement",
              "Une copie des images Docker"
            ],
            reponse_correcte: "Une sauvegarde contenant uniquement les modifications survenues depuis la dernière sauvegarde complète (Full)",
            explication: "La sauvegarde différentielle réduit le temps de sauvegarde et la taille finale par rapport à un backup complet.",
            audio_question: true
          },
          {
            id: "qz5-5",
            question: "Quel protocole réseau Oracle utilise-t-il par défaut pour écouter les connexions des clients sur le port 1521 ?",
            options: ["Oracle Net (Listener)", "ODBC", "JDBC", "Telnet"],
            reponse_correcte: "Oracle Net (Listener)",
            explication: "Le processus 'Listener' intercepte les requêtes réseau entrantes et les route vers l'instance de base de données.",
            audio_question: true
          }
        ]
      }
    }
  ]
};
