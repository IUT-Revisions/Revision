// R3.05 Programmation système — données du parcours guidé (BUT2 · S3). Alimenté depuis BUT2 Révision Hub le 2026-12-06.
// Format d'une question : [id, chapitre, énoncé, [propositions], bonnes réponses (lettres), explication]. Plusieurs bonnes réponses possibles.
(function (root) {
'use strict';
const RAW = [
 [
  "F1",
  "gestion-des-processus",
  "Descripteurs ouverts par défaut dans un processus Unix",
  [
   "0 = entrée standard",
   "1 = sortie standard",
   "2 = sortie d'erreur",
   "3 = clavier"
  ],
  "ABC",
  "open() renvoie ensuite le plus petit descripteur libre (souvent 3)."
 ],
 [
  "F2",
  "primitives-acces-aux",
  "Que contient un inode ?",
  [
   "les droits, le propriétaire, la taille, les dates",
   "les adresses des blocs de données",
   "le nom du fichier",
   "le chemin complet"
  ],
  "AB",
  "Le nom est stocké dans le répertoire (association nom → numéro d'inode)."
 ],
 [
  "F3",
  "primitives-acces-aux",
  "read(fd, buf, n) renvoie…",
  [
   "le nombre d'octets effectivement lus",
   "0 en fin de fichier",
   "-1 en cas d'erreur (errno est positionné)",
   "toujours n"
  ],
  "ABC",
  "Il peut lire moins de n octets : on boucle tant que le résultat est > 0."
 ],
 [
  "F4",
  "primitives-acces-aux",
  "Lien dur et lien symbolique",
  [
   "un lien dur partage le même inode que le fichier",
   "un lien symbolique a son propre inode et contient un chemin",
   "supprimer la cible casse un lien dur",
   "un lien dur peut viser un répertoire sans restriction"
  ],
  "AB",
  "Le fichier n'est supprimé que quand son compteur de liens durs tombe à 0. C'est le lien symbolique qui « casse »."
 ],
 [
  "F5",
  "compilation-separee-makefiles",
  "Dans un Makefile, $@, $< et $^ désignent…",
  [
   "$@ = la cible",
   "$< = la première dépendance",
   "$^ = toutes les dépendances",
   "$@ = toutes les dépendances"
  ],
  "ABC",
  "Règle : cible: dépendances, puis une ligne de commande qui commence par une TABULATION."
 ],
 [
  "F6",
  "signaux-principes-envoi",
  "Quand make reconstruit-il une cible ?",
  [
   "quand elle n'existe pas",
   "quand une dépendance est plus récente qu'elle",
   "à chaque appel, toujours",
   "jamais si elle existe"
  ],
  "AB",
  "make compare les dates de modification. .PHONY déclare les cibles qui ne sont pas des fichiers (clean, all)."
 ],
 [
  "P1",
  "programmer-les-sockets",
  "Valeur de retour de fork()",
  [
   "0 dans le fils",
   "le PID du fils dans le père",
   "-1 en cas d'échec",
   "le PID du père dans le fils"
  ],
  "ABC",
  "Le fils retrouve le PID de son père avec getppid()."
 ],
 [
  "P2",
  "gestion-des-processus",
  "Un processus zombie est…",
  [
   "un fils terminé dont le père n'a pas encore fait wait()",
   "un fils dont le père est mort",
   "un processus bloqué sur un read()",
   "un processus qui ignore SIGTERM"
  ],
  "A",
  "Un orphelin (père mort) est adopté par init/systemd (PID 1), qui fera le wait()."
 ],
 [
  "P3",
  "primitives-acces-aux",
  "Après un appel réussi à execvp()…",
  [
   "le code du processus est remplacé par le nouveau programme",
   "le PID reste le même",
   "la fonction ne revient jamais",
   "un nouveau processus est créé"
  ],
  "ABC",
  "Créer = fork ; remplacer = exec. Les deux ensemble lancent une commande, comme le shell."
 ],
 [
  "P4",
  "signaux-principes-envoi",
  "Quels signaux ne peuvent être ni captés ni ignorés ?",
  [
   "SIGKILL (9)",
   "SIGSTOP",
   "SIGINT (2)",
   "SIGTERM (15)"
  ],
  "AB",
  "SIGINT = Ctrl+C, SIGTERM = signal par défaut de kill : on peut les intercepter avec sigaction()."
 ],
 [
  "P5",
  "signaux-principes-envoi",
  "kill(pid, sig) en C",
  [
   "pid > 0 : envoie sig au processus pid",
   "pid = 0 : à tout le groupe du processus appelant",
   "kill(pid, 0) teste si le processus existe sans rien lui envoyer",
   "tue forcément le processus"
  ],
  "ABC",
  "Malgré son nom, kill envoie n'importe quel signal. Un « wrapper » vérifie le retour -1 et affiche l'erreur avec perror()."
 ],
 [
  "P6",
  "signaux-principes-envoi",
  "Quel signal le père reçoit-il quand un de ses fils se termine ?",
  [
   "SIGCHLD",
   "SIGHUP",
   "SIGALRM",
   "SIGSEGV"
  ],
  "A",
  "Un gestionnaire de SIGCHLD qui fait waitpid(-1, …, WNOHANG) évite les zombies."
 ],
 [
  "K1",
  "programmer-les-sockets",
  "Ordre des appels côté serveur TCP",
  [
   "socket → bind → listen → accept",
   "socket → connect → listen → accept",
   "bind → socket → accept → listen",
   "socket → accept → bind → listen"
  ],
  "A",
  "Côté client : socket → connect, puis read/write et close."
 ],
 [
  "K2",
  "sockets-tcp-modele",
  "accept() renvoie…",
  [
   "un nouveau descripteur dédié à ce client",
   "le descripteur d'écoute lui-même",
   "0 si tout va bien",
   "le numéro de port du client"
  ],
  "A",
  "La socket d'écoute reste ouverte pour les clients suivants : on lit/écrit sur la nouvelle."
 ],
 [
  "K3",
  "programmer-les-sockets",
  "Pourquoi htons(port) ?",
  [
   "pour convertir le port dans l'ordre réseau (big-endian)",
   "pour chiffrer le port",
   "parce que le port est sur 32 bits",
   "pour résoudre un nom DNS"
  ],
  "A",
  "h-to-n-s : host to network, short (16 bits). htonl pour une adresse 32 bits (INADDR_ANY)."
 ],
 [
  "K4",
  "sockets-tcp-modele",
  "socket(AF_INET, SOCK_STREAM, 0) crée…",
  [
   "une socket TCP sur IPv4",
   "une socket UDP",
   "une socket IPv6",
   "un tube nommé"
  ],
  "A",
  "SOCK_DGRAM = UDP ; AF_INET6 = IPv6."
 ],
 [
  "K5",
  "sockets-tcp-modele",
  "Une requête HTTP/0.9…",
  [
   "tient en une ligne : GET /chemin",
   "n'a pas d'en-têtes",
   "commence par POST",
   "reçoit un code de statut 200"
  ],
  "AB",
  "Le serveur renvoie directement le document puis ferme la connexion : pas de statut, pas d'en-têtes."
 ],
 [
  "K6",
  "sockets-tcp-modele",
  "bind() échoue avec « Address already in use » au redémarrage du serveur. Que faire ?",
  [
   "activer SO_REUSEADDR avec setsockopt avant bind",
   "changer AF_INET en AF_UNIX",
   "appeler listen avant bind",
   "utiliser un port < 1024 sans être root"
  ],
  "A",
  "L'ancienne connexion est en TIME_WAIT. Les ports < 1024 demandent les droits root."
 ],
 [
  "H1-1",
  "fondamentaux-des-systemes",
  "On observe la sortie suivante dans un terminal Linux : \"brw-r----- 1 root disk 8, 0 Oct 15 21:42 /dev/sda\" et \"brw-r----- 1 root disk 8, 2 Oct 15 21:42 /dev/sda2\". Par ailleurs, un programme C++ appelle l'appel système stat() et affiche les erreurs éventuelles avec strerror(errno). Parmi les affirmations suivantes, lesquelles sont exactes ?",
  [
   "8 est le numéro majeur (identifiant le type de périphérique / pilote) et 2 est le numéro mineur (identifiant une instance ou partition logique précise, ici /dev/sda2).",
   "Le caractère 'b' en début de ligne indique un fichier spécial de périphérique (mode bloc), qui est un point d'entrée/sortie système sans taille classique en octets dans la sortie de ls -l.",
   "Pour consulter le prototype et les codes d'erreur errno de l'appel système stat(), il faut taper man 3 stat, car la section 3 documente les appels système du noyau.",
   "Pour consulter la documentation de la fonction strerror() qui traduit une valeur de errno en chaîne lisible, il faut consulter la section 3 du manuel (man 3 strerror)."
  ],
  "ABD",
  "8 est le numéro majeur (type de périphérique / pilote) et 2 le numéro mineur (partition /dev/sda2) ; le caractère b indique un périphérique en mode bloc sans taille classique. Les appels système comme stat() se trouvent en section 2 (man 2 stat), tandis que strerror() est une fonction de la bibliothèque C en section 3 (man 3 strerror)."
 ],
 [
  "H1-2",
  "fondamentaux-des-systemes",
  "On lance en ligne de commande l'utilitaire monitor avec \"./monitor -t 10 -c 3 fic1.cxx fic2.cxx\". Son point d'entrée est int main(int argc, char *argv[]) et le programme utilise l'appel système stat() pour inspecter chaque fichier. Quelles affirmations sont vraies ?",
  [
   "argc vaut 7, argv[0] pointe vers la chaîne \"./monitor\" et argv[7] vaut NULL.",
   "argv[2] est un pointeur char * vers la chaîne C \"10\" (terminée par '\\0'), et non un entier int : une conversion est nécessaire pour obtenir la valeur numérique 10.",
   "Lire argv[5] dans main() provoque une commutation de contexte en mode noyau, car les arguments ont été transmis par le shell.",
   "Lorsque le programme exécute stat(\"fic1.cxx\", &buf), le processeur bascule temporairement en mode superviseur (noyau) via une commutation de contexte pour accéder aux métadonnées du fichier."
  ],
  "ABD",
  "argc inclut toujours argv[0] (\"./monitor\"), donc argc vaut 7 (de argv[0] à argv[6]) et argv[7] vaut NULL. argv[2] est une chaîne C (\"10\") à convertir en entier. Lire argv[5] reste en mode utilisateur, alors que stat() est un appel système qui bascule en mode noyau via une commutation de contexte."
 ],
 [
  "H1-3",
  "fondamentaux-des-systemes",
  "À propos des architectures de noyaux et de Linux, quelles affirmations sont exactes ?",
  [
   "Linux possède une architecture monolithique modulaire : ses modules (.ko) sont chargés dynamiquement mais s'exécutent en mode noyau.",
   "Linux est un micro-noyau car ses pilotes chargés en tant que modules tournent en espace utilisateur.",
   "Dans un micro-noyau (μ-noyau), les pilotes et le système de fichiers tournent en espace utilisateur, ce qui améliore l'isolation au prix d'un surcoût IPC.",
   "Un noyau monolithique non-modulaire garde tout son code en RAM en permanence et nécessite de recompiler le noyau pour ajouter un pilote."
  ],
  "ACD",
  "Linux est un noyau monolithique modulaire : ses modules (.ko) s'exécutent dans l'espace noyau avec tous les privilèges. Dans un micro-noyau, pilotes et SGF sont isolés en espace utilisateur avec un surcoût IPC. Un noyau monolithique non-modulaire exige une recompilation pour ajouter un pilote."
 ],
 [
  "H1-4",
  "fondamentaux-des-systemes",
  "Lors du déroulement de l'appel système execve(path, argv, envp) étudié en cours, quelles affirmations sont vraies ?",
  [
   "Le wrapper glibc copie les arguments dans des registres CPU et place le numéro unique __NR_execve dans un registre dédié.",
   "L'instruction int 0x80 déclenche une interruption logicielle qui sauvegarde le contexte et bascule le processeur en mode noyau via le vecteur d'interruptions.",
   "Le gestionnaire system_call indexe la table sys_call_table avec __NR_execve pour exécuter la routine noyau sys_execve().",
   "Une fonction de bibliothèque pure comme strlen() exécute également int 0x80 et provoque une commutation de contexte."
  ],
  "ABC",
  "Le wrapper glibc copie les arguments et __NR_execve dans des registres, puis exécute int 0x80 pour basculer en mode noyau. Le noyau exécute system_call puis sys_call_table[__NR_execve] (sys_execve()). À l'inverse, strlen() est une fonction pure de bibliothèque qui reste entièrement en mode utilisateur."
 ],
 [
  "H1-5",
  "fondamentaux-des-systemes",
  "Concernant les modes d'exécution du processeur et la gestion des erreurs d'appels système sous UNIX/Linux, quelles propositions sont exactes ?",
  [
   "Par défaut, tout processus s'exécute en mode utilisateur avec des droits restreints et sans accès direct au matériel.",
   "La commutation de contexte sauvegarde le contexte utilisateur en entrant en mode noyau et le restaure au retour en mode utilisateur.",
   "Lorsqu'un appel système échoue, il renvoie généralement -1 et positionne la variable globale errno, qu'il faut lire aussitôt avant qu'un autre appel ne l'écrase.",
   "La variable globale errno est automatiquement remise à 0 par le noyau dès que le programme affiche un texte sur std::cerr."
  ],
  "ABC",
  "Tout processus démarre en mode utilisateur (droits restreints). La commutation de contexte sauve et restaure l'état CPU pour garantir cohérence et protection. Un appel système en échec renvoie généralement -1 et positionne errno, qui n'est pas réinitialisée automatiquement et peut être écrasée par un appel ultérieur."
 ],
 [
  "H1-6",
  "fondamentaux-des-systemes",
  "Concernant la philosophie UNIX/Linux et le passage d'arguments en ligne de commande (argc et argv) en C++, quelles affirmations sont exactes ?",
  [
   "Écrire if (argv[1] == \"-t\") compare deux adresses mémoire (char *) au lieu du contenu textuel des chaînes.",
   "Si un programme exige au moins 2 paramètres utilisateur en plus de son nom, il doit tester argc < 3 pour détecter un nombre d'arguments insuffisant.",
   "Sous UNIX/Linux, la philosophie « tout est fichier » englobe les fichiers ordinaires sur disque, les flots sans taille (pipes, sockets) et les fichiers spéciaux de périphériques dans /dev.",
   "Dans int main(int argc, char *argv[]), argc vaut 0 lorsque l'utilisateur lance le programme sans aucun paramètre derrière son nom."
  ],
  "ABC",
  "argv[i] est un pointeur char *, donc == compare deux adresses mémoire (utiliser std::string ou strcmp). Comme argv[0] contient le nom du programme, argc vaut au moins 1, et exiger 2 paramètres utilisateur impose de tester argc < 3. Sous UNIX/Linux, tout point d'E/S (disque, pipe, socket, /dev) est un fichier."
 ],
 [
  "H2-1",
  "compilation-separee-makefiles",
  "Dans l'arborescence standard des TP R3.05, WorkDir/ contient File1.cxx, File2.cxx et Makefile, tandis que ../Include contient notreEntete.h inclus par les deux fichiers .cxx. Quelles affirmations sont exactes ?",
  [
   "La commande g++ -o File1.exec File1.cxx File2.cxx échoue sans l'option -I../Include car ../Include n'est pas dans les chemins par défaut.",
   "Après touch File1.cxx puis make, seuls File1.o et File1.exec sont reconstruits ; File2.o n'est pas recompilé.",
   "Pour lier File1.o avec libSys.a dans le répertoire courant, on écrit g++ -o File1.exec File1.o -L. -llibSys.a.",
   "Dans un Makefile, on peut indenter les commandes d'une règle indifféremment avec une tabulation ou quatre espaces."
  ],
  "AB",
  "A est vraie : -I../Include est indispensable pour trouver notreEntete.h. B est vraie : touch rajeunit File1.cxx, donc make ne recompile que File1.o puis ré-édite les liens de File1.exec. C est fausse : il faut écrire -lSys sans préfixe lib ni suffixe .a. D est fausse : une tabulation réelle est obligatoire."
 ],
 [
  "H2-2",
  "compilation-separee-makefiles",
  "À propos d'errno, de perror(), de strerror() et des wrappers C++ de nsSysteme levant CExc, quelles affirmations sont exactes ?",
  [
   "Si un second appel système échoue avant la lecture d'errno, la valeur de la première erreur est écrasée et perdue.",
   "La fonction strerror(errnum) retourne le message associé à n'importe quel code d'erreur passé en paramètre, contrairement à perror() qui utilise directement la valeur courante d'errno.",
   "Lorsqu'un appel système réussit, le noyau réinitialise systématiquement errno à 0.",
   "Dans nsSysteme::Stat(), le préfixe :: devant ::stat(chemFic, buf) est interdit en C++ car stat est une fonction C."
  ],
  "AB",
  "A est vraie : errno est écrasé à chaque nouvel échec, d'où sa capture immédiate dans CExc. B est vraie : strerror() accepte tout entier errnum et s'intègre facilement à std::cerr. C est fausse : un succès ne remet jamais errno à 0. D est fausse : ::stat() désigne explicitement la primitive POSIX de l'espace global."
 ],
 [
  "H2-3",
  "compilation-separee-makefiles",
  "On lance en ligne de commande : monitor -t 10 Fichier.c. Quelles affirmations sur les paramètres de main(int argc, char *argv[]) sont exactes ?",
  [
   "argc vaut 4 car le nom du programme compte dans le décompte.",
   "argv[2] contient directement l'entier 10 de type int.",
   "argv[4] vaut NULL.",
   "Pour vérifier que l'utilisateur a fourni exactement 2 arguments après le nom du programme, il faut tester argc != 2."
  ],
  "AC",
  "A est vraie : argv[0] (\"monitor\") est inclus, donc argc vaut 4. C est vraie : argv[argc] vaut toujours NULL. B est fausse : argv[2] est une chaîne C (\"10\") qu'il faut convertir. D est fausse : avec 2 arguments utilisateur plus argv[0], il faut tester argc != 3."
 ],
 [
  "H2-4",
  "compilation-separee-makefiles",
  "On souhaite créer l'archive ../lib/libCalcul.a à partir de Calcul.o puis la lier avec MonProgramme.o pour produire MonProgramme.exe. Quelles affirmations sont exactes ?",
  [
   "La commande ar -cqs ../lib/libCalcul.a Calcul.o crée l'archive si besoin, ajoute Calcul.o en fin d'archive et met à jour l'index des symboles.",
   "La commande d'édition de liens correcte est g++ -o MonProgramme.exe MonProgramme.o -L../lib -lCalcul.",
   "L'ordre g++ -o MonProgramme.exe -L../lib -lCalcul MonProgramme.o est équivalent car g++ résout les symboles indépendamment de l'ordre.",
   "L'option -s de g++ sert à créer l'index des symboles d'une archive .a."
  ],
  "AB",
  "A est vraie : -c crée l'archive, -q ajoute rapidement en fin et -s génère l'index des symboles. B est vraie : -L ajoute le répertoire et -lCalcul recherche libCalcul.a après MonProgramme.o. C est fausse : le linker résout de gauche à droite, donc -l doit suivre les .o. D est fausse : g++ -s supprime les symboles de débogage (strip) de l'exécutable."
 ],
 [
  "H2-5",
  "compilation-separee-makefiles",
  "Concernant le fonctionnement de make et des horodatages de fichiers, quelles affirmations sont exactes ?",
  [
   "Si notreEntete.h (inclus par File1.cxx et File2.cxx) est modifié, make doit recompiler File1.o et File2.o puis ré-éditer les liens de l'exécutable.",
   "La commande ls -lct affiche les fichiers au format long triés du plus récent au plus ancien selon ctime.",
   "Une variable Makefile nom = File1 peut être surchargée depuis le shell par make nom=AutreProg et référencée via $(nom).",
   "Si aucune cible n'est passée à make, celui-ci exécute par défaut la dernière règle du Makefile."
  ],
  "ABC",
  "A est vraie : les deux .o dépendent de notreEntete.h. B est vraie : -l pour le format long, -c pour ctime et -t pour le tri décroissant. C est vraie : les variables Makefile se référencent par $(VAR) et se surchargent en ligne de commande. D est fausse : make évalue par défaut la première règle du fichier."
 ],
 [
  "H2-6",
  "compilation-separee-makefiles",
  "Dans le wrapper nsSysteme::Kill(pid_t Pid, int NumSignal) autour de ::kill(), quelles affirmations sont exactes ?",
  [
   "En cas d'échec, ::kill() retourne -1 et positionne errno à EINVAL (signal invalide), ESRCH (processus inexistant) ou EPERM (permission refusée).",
   "La documentation des appels système POSIX et de leurs codes errno se consulte dans la section 2 du manuel (man 2 kill).",
   "Dans un wrapper système générique, il faut toujours tester la condition != 0 pour détecter une erreur.",
   "Un bloc catch (const CExc & Exc) permet de capturer l'exception par référence constante sans la copier."
  ],
  "ABD",
  "A est vraie : ce sont les trois codes errno documentés pour kill(). B est vraie : la section 1 couvre les commandes shell, la section 2 les appels système et la section 3 les fonctions de bibliothèque C. C est fausse : des appels comme open(), read() ou fork() renvoient un entier positif en cas de succès, il faut donc tester == -1. D est vraie : la référence constante évite toute copie inutile."
 ],
 [
  "H3-1",
  "architecture-systeme-gestion",
  "Un disque de 20 blocs (numérotés de 0 à 19) présente l'état suivant : 0–2 occupés par A (3 blocs), 3–8 libres (6 blocs), 9–10 occupés par B (2 blocs), 11–14 libres (4 blocs), 15 occupé par C (1 bloc), 16–19 libres (4 blocs). On veut allouer successivement D (4 blocs) puis E (6 blocs). Quelles affirmations sont exactes ?",
  [
   "Avec la stratégie First Fit, le fichier D est alloué dans les blocs 3 à 6, ce qui empêche ensuite d'allouer le fichier E bien que 10 blocs soient libres.",
   "Avec la stratégie Best Fit, le fichier D est alloué dans un trou de 4 blocs (résidu nul), ce qui permet ensuite d'allouer le fichier E dans les blocs 3 à 8.",
   "La stratégie Best Fit garantit l'absence totale de fragmentation externe en allocation contiguë, quelle que soit la séquence d'allocations et de suppressions.",
   "En allocation par blocs chaînés, les fichiers D et E peuvent tous deux être alloués sans défragmentation, car leurs blocs n'ont pas besoin d'être contigus."
  ],
  "ABD",
  "En First Fit, D prend le premier trou ≥ 4 (blocs 3–6), laissant trois trous de tailles 2, 4 et 4 : E (6 blocs) ne rentre plus malgré 10 blocs libres (A). En Best Fit, D prend un trou de 4 blocs (résidu nul) et préserve le trou de 6 blocs pour E (B). Best Fit ne supprime pas la fragmentation externe : il crée une fragmentation résiduelle de micro-trous (C faux). En blocs chaînés, les 10 blocs demandés tiennent dans les 14 blocs libres sans contrainte de contiguïté (D)."
 ],
 [
  "H3-2",
  "architecture-systeme-gestion",
  "Une application manipule des fichiers volumineux de N blocs sur lesquels elle effectue fréquemment des accès directs au k-ième bloc (via lseek puis read), sur un volume soumis à de nombreuses créations, extensions et suppressions. Quelles affirmations concernant les méthodes d'allocation disque sont exactes ?",
  [
   "En allocation par blocs chaînés, l'accès direct au k-ième bloc nécessite un temps linéaire en O(k), car il faut suivre les pointeurs de bloc en bloc depuis le début du fichier.",
   "En allocation indexée simple (une unique table d'index dans un bloc), l'accès à un bloc quelconque se fait en O(1), mais la taille maximale du fichier est bornée par la capacité de cette table.",
   "En allocation contiguë, l'accès direct au k-ième bloc est de complexité linéaire O(k), ce qui constitue son principal inconvénient par rapport aux blocs chaînés.",
   "Le mécanisme d'i-node UNIX (12 entrées directes suivies de 3 niveaux d'indirection) est une extension de l'allocation indexée permettant de dépasser la limite de taille tout en conservant un accès direct efficace."
  ],
  "ABD",
  "En blocs chaînés, atteindre le k-ième bloc oblige à parcourir les k − 1 blocs précédents, soit O(k) (A). En indexée simple, la lecture de index[k] est en O(1), mais la taille maximale vaut ⌊T / a⌋ × T (B). En contiguë, l'adresse du k-ième bloc se calcule directement en O(1) (début + k), son vrai défaut étant la fragmentation externe (C faux). L'i-node UNIX combine 12 blocs directs et 3 niveaux d'indirection pour adresser de très gros fichiers en temps borné (D)."
 ],
 [
  "H3-3",
  "architecture-systeme-gestion",
  "Un programme C++ manipule un fichier binaire d'enregistrements de 128 octets sur un disque dur dont les blocs logiques font 4096 octets (8 secteurs de 512 octets). Il ouvre le fichier (open), se positionne sur le 100e enregistrement avec lseek(fd, 99 * 128, SEEK_SET), lit 128 octets puis ferme le fichier (close). Quelles affirmations sont exactes ?",
  [
   "Le saut au 100e enregistrement via sa position relative depuis le début du fichier correspond à un accès logique direct (ou relatif), et non à un accès indexé.",
   "Pour lire les 128 octets de cet enregistrement, le système n'échange physiquement avec la mémoire centrale que les 128 octets demandés, ou au plus un seul secteur de 512 octets.",
   "L'ouverture du fichier établit la liaison entre le fichier logique manipulé par le programme et le fichier physique sur le disque, et sa fermeture rompt cette liaison.",
   "Sur le disque dur, l'ensemble des pistes de même rayon situées sur toutes les faces des plateaux forme un cylindre, et l'adresse physique disque est le triplet (face, cylindre, secteur)."
  ],
  "ACD",
  "Se repérer par un décalage depuis le début du fichier définit l'accès direct/relatif, alors que l'accès indexé utilise une clé (A). L'unité minimale d'échange entre le disque et la mémoire centrale est le bloc complet (ici 4096 octets), jamais l'octet ni le secteur isolé (B faux). Création et ouverture lient fichier logique et fichier physique ; fermeture et destruction rompent ce lien (C). Un cylindre regroupe les pistes de même rayon sur tous les plateaux et le triplet d'adresse disque est bien (face, cylindre, secteur) (D)."
 ],
 [
  "H3-4",
  "architecture-systeme-gestion",
  "Une partition UNIX utilise des i-nodes de structure classique (12 entrées directes, 1 entrée d'indirection simple, 1 double et 1 triple). La taille d'un bloc logique est T = 2048 octets (2 Kio) et chaque adresse de bloc est codée sur 32 bits. Quelles affirmations sont exactes ?",
  [
   "Chaque bloc d'indirection contient x = 512 adresses de blocs.",
   "Le nombre maximal de blocs de données adressables vaut 12 + 512 + 512² + 512³, ce qui donne une taille maximale d'un peu plus de 256 Gio (dominée par 2³⁸ octets).",
   "Un fichier de 2 Mio (1024 blocs de données) nécessite d'utiliser l'entrée d'indirection double (entrée 14), mais pas l'indirection triple.",
   "Comme les adresses sont codées sur 32 bits, chaque bloc d'indirection contient x = 2048 / 32 = 64 adresses, limitant la taille maximale à environ 512 Mio."
  ],
  "ABC",
  "Une adresse sur 32 bits occupe 4 octets (et non 32 octets, D faux), donc x = 2048 / 4 = 512 = 2⁹ adresses par bloc (A). Le terme dominant en triple indirection vaut 512³ × 2048 = 2²⁷ × 2¹¹ = 2³⁸ octets = 256 Gio, pour un total d'environ 256,5 Gio (B). Les 12 blocs directs plus la simple indirection couvrent 12 + 512 = 524 blocs : un fichier de 1024 blocs (2 Mio) utilise donc l'indirection double, qui monte jusqu'à 262 668 blocs (C)."
 ],
 [
  "H3-5",
  "architecture-systeme-gestion",
  "Sur une partition UNIX structurée dans l'ordre en bloc de boot, superbloc, table des i-nodes et blocs de données, un programme C++ manipule le fichier standard /home/etud/data.bin avec open() et stat(). Quelles affirmations sont exactes ?",
  [
   "Le nom data.bin et son numéro d'i-node sont stockés dans les blocs de données du répertoire /home/etud, et non dans l'i-node du fichier data.bin.",
   "La taille d'un bloc logique (par exemple 4096 octets) et la taille de la table des i-nodes sont enregistrées dans le superbloc de la partition.",
   "L'appel système stat() lit directement les permissions, le propriétaire et la taille du fichier dans le superbloc de la partition.",
   "L'appel à open() établit la liaison entre le fichier logique manipulé par le programme et le fichier physique sur la partition, en s'appuyant sur l'i-node correspondant."
  ],
  "ABD",
  "L'i-node contient toutes les métadonnées sauf le nom du fichier, qui est stocké dans les blocs de données du répertoire parent (A). Le superbloc regroupe les paramètres globaux du SGF : taille d'un bloc logique, taille de la table des i-nodes, taille du SGF en blocs (B). L'appel stat() lit les métadonnées dans l'i-node du fichier, pas dans le superbloc (C faux). open() établit bien le lien entre fichier logique et fichier physique (D)."
 ],
 [
  "H3-6",
  "architecture-systeme-gestion",
  "Un utilitaire C++ utilisant open(), read(), lseek() et stat() doit lire des fichiers sur une partition locale ext4, une clé USB FAT32, un partage réseau NFS, et consulter les métadonnées du fichier spécial /dev/sda1 (brw-r----- 1 root disk 8, 1). En t'appuyant sur le rôle du VFS et la structure des i-nodes, quelles affirmations sont exactes ?",
  [
   "Le programme C++ n'a pas besoin de tester le type de système de fichiers (ext4, FAT32, NFS) avant d'appeler open(), read() ou stat(), car le VFS expose une interface unique de primitives POSIX.",
   "Le VFS impose à tous les systèmes de fichiers montés (y compris FAT32 et ISO 9660) d'utiliser physiquement sur le disque un superbloc et une table d'i-nodes UNIX.",
   "Pour le fichier spécial /dev/sda1, l'i-node ne contient pas de table pointant vers des blocs de données, mais les numéros majeur (8) et mineur (1) identifiant le périphérique matériel.",
   "Le VFS est une bibliothèque C/C++ en espace utilisateur que le programmeur doit lier explicitement à la compilation avec g++ pour accéder à plusieurs types de partitions."
  ],
  "AC",
  "Le VFS (Virtual File System) est une couche intégrée au noyau Linux (et non une bibliothèque utilisateur, D faux) qui expose un jeu unique de primitives POSIX quel que soit le SGF sous-jacent (A). Il unifie l'interface logicielle sans modifier le format physique sur disque : FAT32 garde sa propre organisation (B faux). L'i-node d'un fichier spécial de périphérique stocke les numéros majeur (type/pilote) et mineur (instance/partition) à la place des pointeurs de blocs (C)."
 ],
 [
  "H4-1",
  "primitives-acces-aux",
  "Parmi les affirmations suivantes concernant stat(), lstat() et st_mode, lesquelles sont vraies ?",
  [
   "lstat() permet à la macro S_ISLNK(st.st_mode) de renvoyer vrai sur un lien symbolique",
   "En C/C++, écrire st.st_mode & S_IFMT == S_IFREG est équivalent à S_ISREG(st.st_mode)",
   "Le bit spécial S_ISVTX (01000) correspond au sticky bit, utilisé par exemple sur /tmp",
   "Il faut posséder le droit de lecture (r) sur le fichier cible pour appeler stat() dessus"
  ],
  "AC",
  "lstat() décrit le lien lui-même (A) et S_ISVTX vaut 01000 (C). En revanche, == est prioritaire sur & donc des parenthèses sont obligatoires autour de (st.st_mode & S_IFMT) (B faux), et stat() ne demande que le droit x sur les répertoires intermédiaires, pas le droit r sur le fichier (D faux)."
 ],
 [
  "H4-2",
  "primitives-acces-aux",
  "Un processus père ouvre un fichier en lecture (fd = 3), appelle fork(), lit 10 octets, puis le fils lit 10 octets sur fd = 3. Que se passe-t-il ?",
  [
   "Le fils lit les octets 10 à 19 car père et fils partagent la même entrée dans la table des fichiers ouverts",
   "Le fils relit les octets 0 à 9 car chaque processus possède son propre offset dans sa table des descripteurs",
   "Si le père appelle close(3) avant la lecture du fils, le fils obtient une erreur EBADF",
   "Si le fils avait appelé open() lui-même après fork(), il aurait lu les octets 0 à 9"
  ],
  "AD",
  "Après fork(), les deux descripteurs pointent vers la même entrée de la table des fichiers ouverts : l'offset est partagé (A) et fermer fd chez le père ne ferme pas l'accès du fils (C faux). Un nouvel appel à open() crée une entrée distincte avec un offset à 0 (D)."
 ],
 [
  "H4-3",
  "primitives-acces-aux",
  "Quelles sont les bonnes pratiques et règles exactes pour les primitives open(), read() et write() ?",
  [
   "Pour ouvrir un fichier en lecture et écriture, on passe O_RDONLY | O_WRONLY",
   "Dans une boucle de copie, il faut passer à write() le nombre d'octets effectivement renvoyé par read() et non la taille du tampon",
   "Avec O_CREAT, les permissions effectives valent mode & ~umask",
   "Un retour égal à 0 de close() garantit que toutes les écritures ont été gravées physiquement sur le disque"
  ],
  "BC",
  "read() peut lire moins d'octets que demandé, notamment sur le dernier bloc (B), et le masque umask filtre le mode fourni à O_CREAT (C). Pour lire et écrire il faut O_RDWR (A faux), et sans O_SYNC les données restent dans le cache noyau après close() (D faux)."
 ],
 [
  "H4-4",
  "primitives-acces-aux",
  "Quel appel à lseek(fd, offset, whence) permet d'obtenir la taille totale d'un fichier régulier en octets ?",
  [
   "lseek(fd, 0, SEEK_SET)",
   "lseek(fd, 0, SEEK_CUR)",
   "lseek(fd, 0, SEEK_END)",
   "lseek(fd, -1, SEEK_END)"
  ],
  "C",
  "SEEK_END positionne le curseur à taille_du_fichier + offset. Avec offset = 0, lseek(fd, 0, SEEK_END) renvoie exactement la taille logique totale du fichier en octets."
 ],
 [
  "H4-5",
  "primitives-acces-aux",
  "Sur un fichier ouvert avec O_APPEND actif, un processus exécute lseek(fd, 0, SEEK_SET) puis write(fd, \"X\", 1). Où est écrit le caractère X ?",
  [
   "À l'offset 0, en écrasant le premier octet du fichier",
   "À la fin du fichier, car O_APPEND repositionne atomiquement le curseur en fin de fichier avant chaque write()",
   "L'appel write() échoue avec errno = ESPIPE",
   "À l'offset 1000, en créant un fichier à trous"
  ],
  "B",
  "Lorsque O_APPEND est actif sur l'entrée de la table des fichiers ouverts, le noyau force atomiquement l'écriture à la fin courante du fichier à chaque write(), même après un lseek(fd, 0, SEEK_SET)."
 ],
 [
  "H4-6",
  "primitives-acces-aux",
  "Un processus ouvre f.txt (fd = 3), puis appelle unlink(\"f.txt\") sans fermer fd. Quelles affirmations sont vraies avant close(fd) ?",
  [
   "read(fd, buf, 10) peut toujours lire le contenu du fichier",
   "stat(\"f.txt\", &st) réussit et indique st_nlink == 0",
   "fstat(fd, &st) réussit et indique st_nlink == 0 (s'il n'y avait qu'un seul lien physique)",
   "Pour créer un fichier de manière atomique et éviter une condition de course, il faut combiner O_CREAT | O_EXCL"
  ],
  "ACD",
  "unlink() supprime l'entrée du répertoire : stat(\"f.txt\", &st) échoue avec ENOENT (B faux), mais l'i-node reste actif tant que fd est ouvert, donc read(fd, ...) et fstat(fd, &st) réussissent (A et C). O_CREAT | O_EXCL garantit la création exclusive atomique (D)."
 ],
 [
  "H5-1",
  "signaux-principes-envoi",
  "Parmi les affirmations suivantes sur les signaux UNIX/Linux, lesquelles sont exactes ?",
  [
   "SIGKILL et SIGSTOP ne peuvent ni être déroutés, ni ignorés, ni bloqués.",
   "Appeler sigaction() sur SIGCONT renvoie -1 avec errno égal à EINVAL.",
   "SIGSEGV et SIGQUIT provoquent par défaut une terminaison avec dépôt d'image mémoire (core).",
   "SIGWINCH provoque par défaut l'arrêt (suspension) du processus."
  ],
  "AC",
  "SIGKILL et SIGSTOP sont non déroutables, non ignorables et non blocables (EINVAL avec sigaction()). SIGSEGV et SIGQUIT terminent le processus avec fichier core par défaut. En revanche, sigaction() réussit sur SIGCONT (il ajoute un traitant sans empêcher la reprise) et SIGWINCH est ignoré par défaut."
 ],
 [
  "H5-2",
  "signaux-principes-envoi",
  "Un utilisateur non privilégié exécute kill(1, 0). Que retourne cet appel système et que peut-on en déduire ?",
  [
   "Il retourne 0 car le signal nul est toujours autorisé sur le processus 1.",
   "Il retourne -1 avec errno égal à EPERM : le processus de PID 1 existe, mais l'utilisateur n'a pas le droit de lui envoyer un signal.",
   "Il retourne -1 avec errno égal à EINVAL car 0 n'est pas un numéro de signal valide pour kill().",
   "Il retourne -1 avec errno égal à ESRCH car le processus 1 est masqué aux utilisateurs non privilégiés."
  ],
  "B",
  "Le signal nul (0) n'achemine aucun signal mais déclenche les contrôles d'existence (ESRCH) et de droits (EPERM). Un retour -1 avec EPERM prouve que le processus de PID 1 existe mais que l'appelant n'est pas autorisé à le signaler."
 ],
 [
  "H5-3",
  "signaux-principes-envoi",
  "On installe un traitant Derout sur SIGINT avec sigaction() et sa_flags = SA_RESETHAND. Que se passe-t-il lors de deux appuis successifs sur Ctrl+C ?",
  [
   "Derout s'exécute deux fois de suite puis le processus continue normalement.",
   "Le premier Ctrl+C est ignoré et le second exécute Derout.",
   "Le premier Ctrl+C exécute Derout et restaure SIG_DFL dès l'entrée dans le traitant ; le second Ctrl+C termine le processus.",
   "sigaction() échoue car SA_RESETHAND ne peut pas être utilisé avec SIGINT."
  ],
  "C",
  "Le drapeau SA_RESETHAND remet automatiquement la disposition du signal à SIG_DFL dès l'entrée dans le traitant. Le premier SIGINT exécute donc Derout, et le second applique le comportement par défaut de SIGINT, qui est la terminaison."
 ],
 [
  "H5-4",
  "signaux-principes-envoi",
  "Un traitant Derout est installé pour le signal A avec sa_flags = 0 et un sa_mask vide. Pendant l'exécution de Derout suite à un premier A, le processus reçoit deux autres A (séquence AAA). Combien de fois Derout s'exécute-t-il au total ?",
  [
   "1 fois, car tous les signaux arrivant pendant le traitant sont définitivement ignorés.",
   "2 fois, car A est bloqué pendant son propre traitant et le masque des signaux pendants ne retient qu'un seul bit par signal (AAA = AA).",
   "3 fois, car le noyau empile chaque occurrence de A dans une file FIFO.",
   "Indéterminé, car A provoque immédiatement une réentrance dans Derout."
  ],
  "B",
  "Sans SA_NODEFER, le noyau bloque automatiquement le signal A pendant son propre traitant. Les signaux standards pendants étant codés sur un seul bit par signal, les occurrences multiples pendant le blocage ne s'empilent pas (AAA = AA) : Derout s'exécute une seconde et dernière fois à la sortie."
 ],
 [
  "H5-5",
  "signaux-principes-envoi",
  "Quelles affirmations concernant EINTR et le drapeau SA_RESTART sont exactes ?",
  [
   "Un appel système lent interrompu par un signal dérouté peut retourner -1 avec errno égal à EINTR.",
   "SA_RESTART demande au noyau de redémarrer automatiquement certains appels système lents interrompus au lieu de renvoyer EINTR.",
   "Sans SA_RESTART, on peut relancer manuellement l'appel système dans une boucle tant qu'il retourne -1 avec errno égal à EINTR.",
   "SA_RESTART redémarre automatiquement le processus depuis main() après chaque signal."
  ],
  "ABC",
  "Un signal dérouté peut interrompre un appel système lent en renvoyant -1 et errno = EINTR. Pour gérer ce cas, on peut soit activer SA_RESTART dans sigaction(), soit boucler manuellement tant que errno vaut EINTR. SA_RESTART ne redémarre jamais main()."
 ],
 [
  "H5-6",
  "signaux-principes-envoi",
  "Quelles règles doivent être respectées lors de l'écriture d'un traitant de signal sécurisé en C/C++ ?",
  [
   "Ne jamais lever d'exception C++ (throw) depuis un traitant de signal.",
   "Sauvegarder errno au début du traitant et le restaurer avant de revenir si le traitant effectue des appels système.",
   "Privilégier des fonctions réentrantes ou async-signal-safe (comme write() ou strtok_r()) plutôt que printf(), malloc() ou strtok().",
   "Appeler systématiquement strtok(NULL, ...) dans le traitant pour ne pas écraser le tampon de main()."
  ],
  "ABC",
  "Dans un traitant, il ne faut jamais lancer d'exception C++, il faut sauvegarder et restaurer errno en cas d'appels système, et n'utiliser que des primitives async-signal-safe ou réentrantes. Même appelé avec NULL, strtok() modifie son pointeur interne static et corrompt le parcours en cours dans main()."
 ],
 [
  "H6-1",
  "masquage-synchronisation-avancee",
  "Concernant le cycle de vie d'un signal dans la zone u., quelles affirmations sont exactes ?",
  [
   "Un signal ignoré (SIG_IGN) est mis en attente dans le masque des pendants jusqu'au retour à SIG_DFL.",
   "Un signal bloqué est inscrit dans le masque des signaux pendants (étape 4) puis retenu à l'étape 5 jusqu'à son déblocage.",
   "SIGTSTP fait partie des signaux impossibles à bloquer par le processus.",
   "SIGKILL, SIGSTOP et SIGCONT ne peuvent jamais être bloqués par un processus."
  ],
  "BD",
  "Un signal ignoré est détruit dès l'étape 3 (table des traitants) sans devenir pendant. Un signal bloqué est noté pendant à l'étape 4 puis retenu à l'étape 5. Les trois signaux impossibles à bloquer sont SIGKILL, SIGSTOP et SIGCONT (SIGTSTP peut être bloqué)."
 ],
 [
  "H6-2",
  "masquage-synchronisation-avancee",
  "Un signal standard A est dérouté vers Drt(A) avec sa_flags = 0. Pendant la première exécution de Drt(A), le signal A arrive deux nouvelles fois (séquence AAA). Combien de fois Drt(A) s'exécute-t-il au total ?",
  [
   "1 seule exécution, car les deux suivants sont ignorés définitivement.",
   "2 exécutions au total : 1 initiale puis 1 seule réexécution immédiate en sortie (non-empilement AAA == AA).",
   "3 exécutions au total : chaque arrivée est empilée dans une file FIFO du noyau.",
   "Une récursion infinie car A interrompt immédiatement son propre traitant."
  ],
  "B",
  "A est bloqué par défaut durant Drt(A). A2 met Pnd[A] à 1 et A3 ne change rien (un seul bit, pas d'empilement). À la sortie de Drt(A) #1, Drt(A) est réexécuté une seule fois, soit 2 exécutions au total."
 ],
 [
  "H6-3",
  "masquage-synchronisation-avancee",
  "À propos des ensembles sigset_t et de sigprocmask(), quelles propositions sont vraies ?",
  [
   "sigprocmask(0, nullptr, &courant) permet de lire le masque des signaux bloqués sans le modifier.",
   "SIG_UNBLOCK remplace intégralement le masque courant par l'ensemble passé en paramètre.",
   "sigismember() renvoie 1 si le signal appartient à l'ensemble, 0 s'il est absent et -1 en cas d'erreur.",
   "Il est inutile d'appeler sigemptyset() sur une variable locale sigset_t avant sigaddset()."
  ],
  "AC",
  "SIG_UNBLOCK retire E du masque (M ∖ E). Passer nullptr comme second argument lit le masque sans le modifier. sigismember() renvoie 1 si présent, 0 si absent et -1 en cas d'erreur. Un sigset_t local doit toujours être initialisé par sigemptyset() ou sigfillset()."
 ],
 [
  "H6-4",
  "masquage-synchronisation-avancee",
  "Quelles affirmations sont exactes concernant l'attente sûre d'un signal avec sigsuspend() ?",
  [
   "sigsuspend() remplace le masque, attend un signal et restaure l'ancien masque de façon atomique, supprimant la fenêtre critique de déblocage + pause().",
   "En fonctionnement normal, sigsuspend() retourne 0 lorsqu'un signal attendu est délivré.",
   "Un drapeau modifié par un traitant et lu par main() doit être déclaré volatile sig_atomic_t.",
   "Un simple bool global suffit tant que le traitant ne fait que lui affecter true."
  ],
  "AC",
  "sigsuspend() remplace le masque, suspend le processus et restaure le masque de façon atomique, puis renvoie toujours -1 avec errno == EINTR en fonctionnement normal. Un drapeau partagé avec un traitant doit être volatile sig_atomic_t."
 ],
 [
  "H6-5",
  "masquage-synchronisation-avancee",
  "SIGALRM est dérouté vers un traitant qui ne réarme pas l'alarme. À t = 0 s, on appelle r1 = alarm(5) ; à t = 2 s, on appelle r2 = alarm(4). Que vaut r2 et à quel(s) instant(s) SIGALRM est-il délivré ?",
  [
   "r2 vaut 0 et SIGALRM est délivré à t = 5 s puis à t = 6 s.",
   "r2 vaut 3 et SIGALRM est délivré à t = 5 s puis à t = 9 s.",
   "r2 vaut 3 et un seul SIGALRM est délivré à t = 6 s.",
   "r2 vaut 2 et aucun SIGALRM n'est délivré."
  ],
  "C",
  "À t=0s, alarm(5) renvoie 0 (échéance t=5s). À t=2s, alarm(4) renvoie 5-2 = 3 et reprogramme l'échéance à 2+4 = 6s (l'ancienne est écrasée). À t=6s, SIGALRM est délivré une seule fois."
 ],
 [
  "H6-6",
  "masquage-synchronisation-avancee",
  "Un programme surveille en lecture les descripteurs 0, 4 et 7 avec select(). Quelles affirmations sont exactes ?",
  [
   "descrMaxPlusUn doit valoir 8 (max(0, 4, 7) + 1), sinon le descripteur 7 est ignoré.",
   "Si un descripteur atteint EOF, select() le marque prêt en lecture et le read() suivant retourne 0.",
   "Il est inutile de réinitialiser les fd_set entre deux appels à select() dans une boucle.",
   "Appeler select(0, nullptr, nullptr, nullptr, &tv) permet une temporisation précise à la microseconde."
  ],
  "ABD",
  "descrMaxPlusUn vaut max(0, 4, 7) + 1 = 8. EOF rend un descripteur prêt en lecture et read() retourne 0. select() modifie en place fd_set (et parfois timeval), d'où la réinitialisation obligatoire. select(0, 0, 0, 0, &tv) fait une pause fine en microsecondes."
 ],
 [
  "H7-1",
  "gestion-des-processus",
  "Après un appel réussi à fork(), quelles affirmations sont exactes concernant le père et le fils ?",
  [
   "fork() renvoie le PID du fils au père et 0 au fils",
   "Les pages mémoire en lecture/écriture sont partagées en Copy-on-Write jusqu'à la première écriture",
   "Le fils hérite des signaux en attente (pendants) du père",
   "Père et fils partagent le même offset sur un fichier ouvert avant fork()"
  ],
  "ABD",
  "fork() renvoie le PID du fils (> 0) au père et 0 au fils. La mémoire utilise le Copy-on-Write, et les descripteurs ouverts avant fork() pointent vers la même entrée de la table des fichiers ouverts (offset partagé). En revanche, le fils hérite du masque et des dispositions de signaux, mais pas des signaux en attente."
 ],
 [
  "H7-2",
  "gestion-des-processus",
  "Un processus écrit un message sans retour à la ligne sur std::cout, puis appelle fork(). Comment éviter que ce message ne s'affiche deux fois ?",
  [
   "Vider le tampon de sortie avant d'appeler fork()",
   "Terminer le fils avec _exit() au lieu de exit() ou return",
   "Terminer le fils avec exit(0) pour nettoyer le tampon hérité",
   "Appeler wait() dans le fils avant sa terminaison"
  ],
  "AB",
  "Sans vidage préalable, le tampon utilisateur est dupliqué dans le fils. Vider le tampon avant fork() empêche la duplication, et appeler _exit() dans le fils rend directement la main au noyau sans vider les flux C/C++ hérités."
 ],
 [
  "H7-3",
  "gestion-des-processus",
  "Combien de processus existent au total à la fin de la boucle suivante (en supposant que chaque fork() réussit) : for (int i = 0; i < 4; ++i) { fork(); } ?",
  [
   "5 processus (4 fils créés)",
   "8 processus (7 fils créés)",
   "16 processus (15 fils créés)",
   "4 processus (3 fils créés)"
  ],
  "C",
  "Ni le père ni les fils ne quittent la boucle après fork(). À chaque itération, le nombre de processus double, ce qui donne 2⁴ = 16 processus au total, soit 15 fils créés en plus du processus initial."
 ],
 [
  "H7-4",
  "gestion-des-processus",
  "Quelles affirmations sur les états des processus, les orphelins et les zombies sont exactes ?",
  [
   "Un processus orphelin est automatiquement adopté par init (PID 1)",
   "Un processus zombie (état Z) libère sa mémoire et ses descripteurs, mais conserve son statut et son entrée dans la table des processus",
   "Envoyer SIGKILL (kill -9) à un processus zombie le supprime immédiatement de la table des processus",
   "Un processus en état S qui reçoit SIGSTOP puis SIGCONT revient en état S"
  ],
  "ABD",
  "Un orphelin est adopté par init (PID 1), un zombie ne garde que son statut de fin et son entrée dans la table des processus, et SIGCONT restaure l'état précédent (ici S). En revanche, SIGKILL est sans effet sur un zombie car il est déjà terminé."
 ],
 [
  "H7-5",
  "gestion-des-processus",
  "Avec waitpid(pid, &st, options), quelles associations sont exactes ?",
  [
   "pid == -1 attend un fils quelconque, comme wait()",
   "Avec WNOHANG, waitpid() renvoie 0 si aucun fils n'a encore changé d'état",
   "WEXITSTATUS(st) extrait le numéro du signal ayant tué le fils",
   "WIFSTOPPED(st) permet de détecter un fils stoppé lorsque l'option WUNTRACED est activée"
  ],
  "ABD",
  "waitpid(-1, ...) attend n'importe quel fils, WNOHANG rend l'appel non bloquant (retour 0 si aucun fils prêt) et WIFSTOPPED(st) teste l'arrêt avec WUNTRACED. WEXITSTATUS(st) extrait le code de retour d'une fin normale ; pour le signal fatal, on utilise WTERMSIG(st)."
 ],
 [
  "H7-6",
  "gestion-des-processus",
  "Dans la gestion asynchrone de la fin des fils via SIGCHLD, quelles affirmations sont exactes ?",
  [
   "Par défaut, SIGCHLD est ignoré et aucun zombie n'est créé",
   "Le traitant doit boucler sur while (waitpid(-1, &st, WNOHANG) > 0) car les signaux standard ne s'empilent pas",
   "Le traitant doit sauvegarder puis restaurer errno pour éviter de corrompre le programme principal",
   "Avec SA_NOCLDWAIT dans sigaction(), aucun zombie n'est créé et wait() bloque jusqu'à la fin de tous les fils avant de retourner -1 avec ECHILD"
  ],
  "BCD",
  "Par défaut, SIGCHLD est ignoré mais les fils deviennent quand même zombies. Un traitant fiable boucle avec WNOHANG (un seul SIGCHLD peut correspondre à plusieurs fins simultanées) et préserve errno. L'option SA_NOCLDWAIT empêche la création de zombies et fait bloquer wait() jusqu'à la fin de tous les fils (retour -1, ECHILD)."
 ],
 [
  "H8-1",
  "sockets-tcp-modele",
  "Coche les affirmations vraies.",
  [
   "Les ports 1 à 1023 sont réservés aux services courants",
   "Le port du client est en général choisi par le système",
   "Deux clients connectés au même serveur ont forcément des ports locaux différents sur le serveur",
   "/etc/services associe services et ports"
  ],
  "ABD",
  "Côté serveur, toutes les sockets actives gardent le port du serveur : c'est le point distant qui les distingue."
 ],
 [
  "H8-2",
  "sockets-tcp-modele",
  "Coche les propriétés de TCP.",
  [
   "Orienté connexion",
   "Conserve l'ordre des données",
   "Conserve les frontières des messages envoyés",
   "Garantit l'absence de perte"
  ],
  "ABD",
  "TCP est un flot d'octets : les frontières des appels write() ne sont pas conservées."
 ],
 [
  "H8-3",
  "sockets-tcp-modele",
  "Un point de terminaison (endpoint) TCP est identifié par :",
  [
   "Une adresse MAC",
   "Un couple (adresse IP, port)",
   "Un numéro de processus (PID)",
   "Un descripteur de fichier"
  ],
  "B",
  "Une connexion TCP relie deux points de terminaison : (IP locale, port local) ↔ (IP distante, port distant)."
 ],
 [
  "H8-4",
  "sockets-tcp-modele",
  "Qu'est-ce qui identifie de façon unique une connexion TCP ?",
  [
   "Le port du serveur seul",
   "L'adresse IP du client seule",
   "Le quadruplet (IP src, port src, IP dst, port dst)",
   "Le descripteur retourné par socket()"
  ],
  "C",
  "C'est le quadruplet (IP source, port source, IP destination, port destination) avec le protocole qui distingue deux connexions vers le même port serveur."
 ],
 [
  "H8-5",
  "sockets-tcp-modele",
  "Coche les propriétés d'UDP.",
  [
   "Sans connexion",
   "Conserve les frontières des datagrammes",
   "Garantit la livraison",
   "Plus léger que TCP (pas de poignée de main)"
  ],
  "ABD",
  "UDP envoie des datagrammes indépendants sans garantie de livraison ni d'ordre."
 ],
 [
  "H8-6",
  "sockets-tcp-modele",
  "Quel est le port par défaut de HTTP ?",
  [
   "21",
   "22",
   "80",
   "443"
  ],
  "C",
  "Le port 80 est associé à HTTP (21 pour FTP, 22 pour SSH, 443 pour HTTPS, 13 pour Daytime)."
 ],
 [
  "H8-7",
  "sockets-tcp-modele",
  "Le service Daytime (TCP) :",
  [
   "Écoute sur le port 13, envoie la date puis ferme",
   "Écoute sur le port 80",
   "Attend une requête GET",
   "Utilise obligatoirement UDP"
  ],
  "A",
  "Daytime (RFC 867) écoute sur le port 13, écrit la date en texte et ferme la connexion ; le client se contente de lire."
 ],
 [
  "H8-8",
  "sockets-tcp-modele",
  "Avec HTTP 0.9, le client envoie :",
  [
   "GET /page.html HTTP/1.1 + en-têtes",
   "GET /page.html suivi d'un retour à la ligne",
   "POST /page.html",
   "Rien, le serveur parle en premier"
  ],
  "B",
  "En HTTP 0.9, la requête tient sur une seule ligne « GET /chemin » sans en-têtes ; le serveur renvoie le contenu brut puis ferme la connexion."
 ],
 [
  "H8-9",
  "sockets-tcp-modele",
  "Qui prend l'initiative de la connexion ?",
  [
   "Le serveur",
   "Le client",
   "Les deux simultanément",
   "Le système d'exploitation"
  ],
  "B",
  "Le serveur attend passivement avec listen() et accept(), tandis que le client initie la connexion avec connect()."
 ],
 [
  "H8-10",
  "sockets-tcp-modele",
  "Dans netstat -tan, l'état d'une socket d'écoute de serveur est :",
  [
   "ESTABLISHED",
   "LISTEN",
   "TIME_WAIT",
   "SYN_SENT"
  ],
  "B",
  "LISTEN désigne une socket passive en écoute, ESTABLISHED une connexion active et TIME_WAIT l'état après fermeture active."
 ],
 [
  "H9-1",
  "programmer-les-sockets",
  "Quelle fonction met une socket en mode écoute (socket passive) ?",
  [
   "bind()",
   "listen()",
   "accept()",
   "connect()"
  ],
  "B",
  "listen() rend la socket passive ; bind() lui donne une adresse ; accept() récupère un client."
 ],
 [
  "H9-2",
  "programmer-les-sockets",
  "Que retourne accept() en cas de succès ?",
  [
   "0",
   "Le port du client",
   "Le descripteur d'une nouvelle socket connectée au client",
   "Le descripteur de la socket d'écoute"
  ],
  "C",
  "accept() crée et retourne une nouvelle socket active, utilisée pour read() et write() avec ce client."
 ],
 [
  "H9-3",
  "programmer-les-sockets",
  "Sur une socket TCP, read() retourne 0. Cela signifie :",
  [
   "Aucune donnée pour l'instant, réessayer",
   "L'autre extrémité a fermé la connexion (EOF)",
   "Une erreur",
   "Le tampon est plein"
  ],
  "B",
  "0 correspond à EOF : le pair a fermé la connexion. Sans donnée disponible, read() bloque et ne renvoie pas 0."
 ],
 [
  "H9-4",
  "programmer-les-sockets",
  "À quoi sert htons() ?",
  [
   "Convertir une chaîne en adresse IP",
   "Convertir un entier 16 bits de l'ordre machine vers l'ordre réseau (big endian)",
   "Convertir un nom d'hôte en adresse IP",
   "Convertir un port en chaîne"
  ],
  "B",
  "htons (host to network short) convertit un port 16 bits en big endian ; inet_aton() convertit la chaîne IP."
 ],
 [
  "H9-5",
  "programmer-les-sockets",
  "Quels appels un client TCP fait-il normalement ?",
  [
   "socket()",
   "bind()",
   "connect()",
   "listen()"
  ],
  "AC",
  "Le client appelle socket() puis connect(). Il ne fait ni bind() (le système choisit un port automatiquement) ni listen()."
 ],
 [
  "H9-6",
  "programmer-les-sockets",
  "bind() échoue avec « Address already in use ». Quelle est la cause la plus probable ?",
  [
   "Le port est inférieur à 1024",
   "Un autre processus utilise déjà ce port",
   "L'adresse IP n'existe pas",
   "Il manque listen()"
  ],
  "B",
  "L'erreur EADDRINUSE indique qu'une autre instance occupe déjà le port. Un port inférieur à 1024 sans être root provoque EACCES (« Permission denied »)."
 ],
 [
  "H9-7",
  "programmer-les-sockets",
  "Pour créer une socket TCP IPv4, on écrit :",
  [
   "socket(AF_INET, SOCK_DGRAM, 0)",
   "socket(AF_INET, SOCK_STREAM, 0)",
   "socket(AF_UNIX, SOCK_STREAM, 0)",
   "socket(SOCK_STREAM, AF_INET, 0)"
  ],
  "B",
  "AF_INET désigne IPv4, SOCK_STREAM désigne TCP (mode flot) par opposition à SOCK_DGRAM (UDP), et 0 choisit le protocole par défaut."
 ],
 [
  "H9-8",
  "programmer-les-sockets",
  "En cas d'erreur, socket() retourne :",
  [
   "0",
   "-1 (et errno est positionné)",
   "NULL",
   "Un descripteur négatif quelconque"
  ],
  "B",
  "socket() retourne -1 en cas d'erreur et positionne errno, d'où le test systématique if (s == -1) { perror(\"socket\"); exit(1); }."
 ],
 [
  "H9-9",
  "programmer-les-sockets",
  "Quels champs de struct sockaddr_in faut-il remplir avant connect() ?",
  [
   "sin_family",
   "sin_port",
   "sin_addr",
   "sin_pid"
  ],
  "ABC",
  "Il faut renseigner sin_family (AF_INET), sin_port (via htons) et sin_addr (via inet_aton). Le champ sin_pid n'existe pas."
 ],
 [
  "H9-10",
  "programmer-les-sockets",
  "Pourquoi écrit-on (struct sockaddr *) &adr dans connect() et bind() ?",
  [
   "Pour convertir l'adresse en ordre réseau",
   "Car l'API attend un type générique sockaddr, valable pour toutes les familles",
   "Pour allouer la structure",
   "C'est facultatif et sans effet"
  ],
  "B",
  "L'API des sockets est générique (IPv4, IPv6, Unix) : on passe un pointeur vers struct sockaddr accompagné de la taille réelle de la structure."
 ]
];

const QUESTIONS = RAW.map(([id, ch, q, opts, ok, ex]) => ({ id: String(id), ch, q, opts, ok: ok.split('').map((l) => 'ABCD'.indexOf(l)), ex }));

const STEPS = [
 {
  "id": "fondamentaux-des-systemes",
  "icon": "",
  "title": "Fondamentaux des systèmes UNIX/Linux et appels système",
  "min": 22,
  "anchor": "fondamentaux-des-systemes",
  "recap": [
   "Un <b>système d'exploitation</b> remplit deux missions — faire fonctionner le matériel (allocateur et gestionnaire sécurisé) et maintenir un espace virtuel — et repose sur un noyau qui, sous <b>Linux</b>, est <b>monolithique modulaire</b> (modules <code>.ko</code> chargés à chaud mais exécutés en mode noyau, contrairement à un <span class=\"math\">μ</span>-noyau).",
   "La philosophie UNIX/Linux repose sur les <b>processus</b> (occurrences d'exécution communiquant par signaux et IPC) et le principe « <b>tout est fichier</b> » (disque, pipes, sockets et fichiers spéciaux dans <code>/dev</code>, où la taille est remplacée par le <b>numéro majeur</b> pour le pilote et le <b>numéro mineur</b> pour la partition/instance).",
   "Dans le manuel <code>man</code>, la <b>section 1</b> documente les commandes utilisateur, la <b>section 2</b> les <b>appels système</b> (toujours préciser <code>man 2 stat</code>) et la <b>section 3</b> les fonctions de bibliothèques C ; en cas d'échec, un appel système renvoie généralement <code>-1</code> et positionne <code>errno</code> (lisible via <code>perror()</code> ou <code>strerror(errno)</code>).",
   "Un processus tourne par défaut en <b>mode utilisateur</b> (droits restreints) et bascule en <b>mode noyau / superviseur</b> (accès complet) via une <b>commutation de contexte</b> (sauvegarde puis restauration des registres CPU) déclenchée par une interruption logicielle, une interruption matérielle ou une exception processeur.",
   "Un appel système (ex. <code>execve</code>) suit 5 étapes : appel libc, copie des arguments dans des registres par le wrapper <code>glibc</code>, placement du numéro unique (<code>__NR_execve</code>) dans un registre dédié, exécution de <code>int 0x80</code>, puis appel de <code>sys_call_table[__NR_execve]</code> (<code>sys_execve()</code>) par <code>system_call</code> avant restauration du contexte.",
   "Avec <code>int main(int argc, char *argv[])</code>, <code>argc</code> inclut toujours <code>argv[0]</code> (<span class=\"math\">argc ≥ 1</span>), <code>argv[argc]</code> vaut <code>NULL</code>, les arguments numériques doivent être convertis (<code>std::stoi</code>) et les chaînes se comparent via <code>std::string</code> ou <code>std::strcmp()</code> (jamais <code>argv[i] == \"-t\"</code>)."
  ],
  "cards": [
   [
    "Quelles sont les deux missions fondamentales d'un système d'exploitation ?",
    "1) Faire fonctionner le matériel (allocateur de ressources et gestionnaire sécurisé) ; 2) Maintenir un espace virtuel offrant aux programmes une vue abstraite, unifiée et isolée des ressources physiques."
   ],
   [
    "Quelle est l'architecture du noyau Linux et où s'exécutent ses modules ?",
    "Monolithique modulaire : le cœur est monolithique et les modules (.ko) sont chargés dynamiquement, mais ils s'exécutent en mode noyau avec tous les privilèges (contrairement à un micro-noyau)."
   ],
   [
    "Dans ls -l /dev/sda2 (brw-r----- 1 root disk 8, 2 /dev/sda2), que signifient b, 8 et 2 ?",
    "b : fichier spécial de périphérique en mode bloc ; 8 : numéro majeur (type de périphérique / pilote noyau) ; 2 : numéro mineur (instance ou partition logique précise)."
   ],
   [
    "À quoi correspondent les sections 1, 2, 3, 7 et 8 du manuel man ?",
    "1 : commandes utilisateur ; 2 : appels système et codes d'erreur noyau ; 3 : fonctions des bibliothèques C ; 7 : concepts divers (signaux, pipes) ; 8 : administration système."
   ],
   [
    "Quelles sont les 5 étapes du déroulement de l'appel système execve() ?",
    "1) Appel libc ; 2) wrapper glibc copie les arguments dans des registres ; 3) placement du numéro __NR_execve dans un registre dédié ; 4) int 0x80 bascule en mode noyau ; 5) system_call appelle sys_call_table[__NR_execve] (sys_execve()), puis restauration du contexte et retour en mode utilisateur."
   ],
   [
    "Comment fonctionnent argc et argv en C++, et pourquoi argv[i] == \"-t\" est-il un piège ?",
    "argc inclut le nom du programme (argv[0]), les arguments utilisateur vont de argv[1] à argv[argc - 1], et argv[argc] vaut NULL. Comparer argv[i] == \"-t\" compare deux adresses mémoire (char *) et non le texte : il faut utiliser std::string(argv[i]) ou std::strcmp()."
   ]
  ],
  "qs": [
   "H1-1",
   "H1-2",
   "H1-3",
   "H1-4",
   "H1-5",
   "H1-6"
  ]
 },
 {
  "id": "compilation-separee-makefiles",
  "icon": "",
  "title": "Compilation séparée, Makefiles, bibliothèques statiques e…",
  "min": 22,
  "anchor": "compilation-separee-makefiles",
  "recap": [
   "<b>Arguments et compilation séparée :</b> <code>argc</code> inclut le nom du programme (<code>argv[0]</code>) et <code>argv[argc]</code> vaut <code>NULL</code> ; <code>g++ -c -I../Include</code> compile chaque <code>.cxx</code> en <code>.o</code> sans éditer les liens, puis <code>g++ -o</code> assemble les <code>.o</code>.",
   "<b>Arbre de dépendances :</b> modifier un <code>.h</code> impose de recompiler tous les <code>.o</code> qui l'incluent puis de ré-éditer les liens ; modifier un seul <code>.cxx</code> ne recompile que son propre <code>.o</code> avant l'édition de liens.",
   "<b>Makefile et horodatages :</b> chaque règle suit la forme <code>cible : dépendances</code> suivie d'une <b>tabulation obligatoire</b> avant les commandes ; <code>make</code> évalue récursivement la première règle selon les dates de modification (vérifiables avec <code>ls -lct</code> et actualisables avec <code>touch</code>) et supporte des variables <code>$(VAR)</code>.",
   "<b>Bibliothèques statiques :</b> une archive se nomme obligatoirement <code>lib&lt;Nom&gt;.a</code>, se crée avec <code>ar -cqs</code> et se lie via <code>g++ -o Prog Prog.o -L&lt;rep&gt; -l&lt;Nom&gt;</code> en plaçant <code>-l&lt;Nom&gt;</code> après les fichiers <code>.o</code>.",
   "<b>Erreurs système POSIX :</b> un appel système en échec renvoie généralement <code>-1</code> et positionne la variable globale <code>errno</code> (jamais remise à zéro en cas de succès) ; <code>perror()</code> affiche sur <code>stderr</code> tandis que <code>strerror(errnum)</code> retourne la chaîne descriptive.",
   "<b>Wrappers C++ et <code>CExc</code> :</b> dans <code>nsSysteme</code>, chaque wrapper (initiale en majuscule, ex. <code>Stat</code>, <code>Kill</code>) appelle la primitive globale avec <code>::</code>, teste <code>== -1</code> et lève une exception <code>CExc</code> qui capture immédiatement <code>errno</code> et <code>strerror(errno)</code>."
  ],
  "cards": [
   [
    "Que valent argc et argv[argc] pour la commande ./prog -t 10 f.c ?",
    "argc vaut 4 (argv[0] est \"./prog\", argv[1] \"-t\", argv[2] \"10\", argv[3] \"f.c\") et argv[4] vaut NULL."
   ],
   [
    "Quelle est la différence entre les options -c, -I, -L et -l de g++ ?",
    "-c compile en .o sans éditer les liens, -I ajoute un répertoire d'en-têtes (.h), -L ajoute un répertoire de bibliothèques et -l<Nom> lie avec lib<Nom>.a."
   ],
   [
    "Quelles sont les deux règles syntaxiques essentielles d'un Makefile ?",
    "Chaque commande sous une règle doit commencer par une tabulation réelle (pas d'espaces), et le nom produit par -o doit correspondre exactement au nom de la cible."
   ],
   [
    "Comment créer la bibliothèque statique libCalcul.a à partir de Calcul.o puis la lier depuis ../lib ?",
    "ar -cqs ../lib/libCalcul.a Calcul.o puis g++ -o Prog.exe Prog.o -L../lib -lCalcul (les -l se placent après les .o, sans écrire lib ni .a)."
   ],
   [
    "Pourquoi ne faut-il jamais tester errno avant de vérifier le code de retour d'un appel système ?",
    "Parce qu'un appel système qui réussit ne remet pas errno à 0 : errno conserve la valeur d'une erreur précédente et provoquerait un faux positif."
   ],
   [
    "Pourquoi un wrapper nsSysteme::Stat() appelle-t-il ::stat(...) et lève-t-il immédiatement CExc ?",
    "L'opérateur :: force l'appel à la primitive POSIX globale (sans ambiguïté avec nsSysteme), et le constructeur de CExc capture immédiatement errno et strerror(errno) avant qu'un autre appel ne l'écrase."
   ]
  ],
  "qs": [
   "F5",
   "H2-1",
   "H2-2",
   "H2-3",
   "H2-4",
   "H2-5",
   "H2-6"
  ]
 },
 {
  "id": "architecture-systeme-gestion",
  "icon": "",
  "title": "Architecture du Système de Gestion de Fichiers (SGF) et i…",
  "min": 41,
  "anchor": "architecture-systeme-gestion",
  "recap": [
   "Le <b>SGF</b> sépare le <b>fichier logique</b> (enregistrements, accès séquentiel, direct/relatif ou indexé/aléatoire, lié par création/ouverture et délié par fermeture/destruction) du <b>fichier physique</b> (ensemble de blocs sur disque, plus petite unité d'échange disque/RAM, adresse <span class=\"math\">(face, cylindre, secteur)</span>).",
   "Trois méthodes d'allocation disque s'opposent : <b>contiguë</b> (accès <span class=\"math\">O(1)</span>, fragmentation externe même en Best Fit), <b>par blocs chaînés</b> (aucune fragmentation externe, accès <span class=\"math\">O(k)</span>) et <b>indexée simple</b> (accès <span class=\"math\">O(1)</span> sans fragmentation externe, mais taille bornée à <span class=\"math\">⌊T / a⌋ × T</span>).",
   "Le <b>VFS</b> (Virtual File System) du noyau Linux unifie les SGF hétérogènes (<code>ext4</code>, <code>FAT32</code>, <code>NTFS</code>, <code>ISO 9660</code>, <code>NFS</code>…) derrière un jeu unique de primitives POSIX (<code>open</code>, <code>read</code>, <code>write</code>, <code>lseek</code>, <code>stat</code>, <code>mount</code>…).",
   "Une partition UNIX se découpe dans l'ordre exact en quatre zones (<b>B-S-I-D</b>) : <b>bloc de boot</b>, <b>superbloc</b> (paramètres du SGF), <b>table des i-nodes</b> et <b>blocs de données</b> (fichiers et répertoires).",
   "Un <b>i-node</b> (entier unique <span class=\"math\">≥ 1</span> affiché par <code>ls -i</code>) stocke toutes les métadonnées de <code>ls -l</code> (type, permissions, UID/GID, compteur de liens physiques, dates, pointeurs de blocs ou numéros majeur/mineur) <b>sauf le nom du fichier</b>, conservé dans le répertoire.",
   "L'i-node UNIX étend l'allocation indexée avec <b>12 blocs directs</b> et <b>3 niveaux d'indirection</b> (simple, double, triple) : avec <span class=\"math\">x = T / a</span>, la taille maximale vaut <span class=\"math\">(12 + x + x<sup>2</sup> + x<sup>3</sup>) × T</span>, soit environ <b>4 To</b> pour <span class=\"math\">T = 4096</span> octets et des adresses sur 32 bits (<span class=\"math\">a = 4</span> octets)."
  ],
  "cards": [
   [
    "Quelles sont les 4 zones d'une partition UNIX dans l'ordre exact ?",
    "1. Bloc de boot (amorçage), 2. Superbloc (paramètres du SGF), 3. Table des i-nodes (métadonnées), 4. Blocs de données (fichiers et répertoires). Mnémotechnique : B-S-I-D."
   ],
   [
    "Quelle information affichée par ls -l n'est jamais stockée dans l'i-node ?",
    "Le nom du fichier. Il est stocké dans les blocs de données du répertoire parent sous forme d'association (nom, numéro d'i-node)."
   ],
   [
    "Que stocke l'i-node d'un fichier spécial de périphérique et celui d'un lien symbolique ?",
    "Pour un périphérique (b ou c) : les numéros majeur (pilote) et mineur (instance ou partition), sans blocs de données. Pour un lien symbolique (l) : son propre i-node stockant la chaîne du chemin cible."
   ],
   [
    "Quelle différence entre accès logique direct (relatif) et accès indexé (aléatoire) ?",
    "L'accès direct atteint un enregistrement par sa position relative au début du fichier (offset, comme avec lseek). L'accès indexé l'atteint grâce à une clé d'accès, indépendamment de son placement."
   ],
   [
    "Quel compromis différencie les allocations contiguë, par blocs chaînés et indexée simple ?",
    "Contiguë : accès O(1) mais fragmentation externe. Chaînée : pas de fragmentation externe mais accès direct en O(k). Indexée simple : accès O(1) sans fragmentation externe, mais taille bornée par la capacité du bloc d'index."
   ],
   [
    "Quelle est la formule de la taille maximale d'un fichier dans un i-node UNIX (12 directs et 3 indirections) ?",
    "S_max = (12 + x + x² + x³) × T, avec x = T / a (T taille d'un bloc en octets, a taille d'une adresse en octets). Pour T = 4096 octets et a = 4 octets (32 bits), x = 1024 et S_max ≈ 4 To."
   ]
  ],
  "qs": [
   "H3-1",
   "H3-2",
   "H3-3",
   "H3-4",
   "H3-5",
   "H3-6"
  ]
 },
 {
  "id": "primitives-acces-aux",
  "icon": "",
  "title": "Primitives d'accès aux fichiers, métadonnées et concurrence",
  "min": 30,
  "anchor": "primitives-acces-aux",
  "recap": [
   "<code>stat()</code> suit les liens symboliques, <code>lstat()</code> inspecte le lien lui-même (nécessaire pour <code>S_ISLNK()</code>) et <code>fstat()</code> opère sur un descripteur ouvert ; le champ <code>st_mode</code> (16 bits) regroupe 4 bits de type (<code>S_IFMT</code>), 3 bits spéciaux (<code>04000</code> SUID, <code>02000</code> SGID, <code>01000</code> sticky) et 9 bits <code>rwx</code>.",
   "Chaque ouverture alloue le plus petit descripteur <code>fd</code> libre (après <code>0</code>, <code>1</code>, <code>2</code>) dans une architecture à trois tables : <b>table des descripteurs</b> (par processus) → <b>table des fichiers ouverts</b> (globale : <code>offset</code> et drapeaux) → <b>table des i-nodes</b> (globale).",
   "<code>dup()</code>, <code>dup2()</code> et <code>fork()</code> partagent la <b>même entrée</b> de la table des fichiers ouverts (<code>offset</code> partagé), tandis que deux <code>open()</code> indépendants créent deux entrées distinctes avec des <code>offset</code> indépendants.",
   "Les E/S bas niveau combinent un seul mode d'accès (<code>O_RDONLY</code>, <code>O_WRONLY</code> ou <code>O_RDWR</code>) avec des drapeaux comme <code>O_CREAT</code> (permissions <span class=\"math\">mode &amp; ~umask</span> en octal), <code>O_TRUNC</code>, <code>O_APPEND</code> et <code>O_SYNC</code> ; il faut toujours écrire exactement le nombre d'octets retourné par <code>read()</code>.",
   "<code>lseek(fd, offset, whence)</code> déplace le curseur selon <code>SEEK_SET</code>, <code>SEEK_CUR</code> ou <code>SEEK_END</code> (écrire au-delà de la fin crée un fichier à trous), et <code>fcntl()</code> modifie les drapeaux à chaud via <code>F_GETFL</code> puis <code>F_SETFL</code> sans écraser les autres bits.",
   "<code>unlink()</code> retire seulement le nom du répertoire (<code>st_nlink--</code>) sans libérer l'i-node tant qu'un <code>fd</code> reste ouvert ; pour éviter une condition de course TOCTOU à la création, seul <code>open(..., O_WRONLY | O_CREAT | O_EXCL, mode)</code> est atomique et échoue avec <code>EEXIST</code> si le fichier existe déjà."
  ],
  "cards": [
   [
    "Quelle différence entre stat(), lstat() et fstat() sur un lien symbolique ?",
    "stat() suit le lien et décrit la cible, lstat() ne suit pas le lien et décrit le lien lui-même (seul cas où S_ISLNK() peut être vrai), et fstat() interroge un descripteur fd déjà ouvert."
   ],
   [
    "Comment décomposer st_mode et tester le type d'un fichier ?",
    "st_mode (16 bits) contient 4 bits de type (S_IFMT), 3 bits spéciaux (SUID 04000, SGID 02000, sticky 01000) et 9 bits rwx. On teste le type avec (st_mode & S_IFMT) == S_IFREG (parenthèses obligatoires) ou S_ISREG(st_mode)."
   ],
   [
    "Quand deux descripteurs partagent-ils le même offset dans le noyau ?",
    "Uniquement lorsqu'ils pointent sur la même entrée de la table des fichiers ouverts, c'est-à-dire après dup(), dup2() ou fork(). Deux appels indépendants à open() créent deux entrées distinctes avec des offsets indépendants."
   ],
   [
    "Comment calculer les permissions effectives d'un fichier créé avec O_CREAT ?",
    "permissions effectives = mode & ~umask, en pensant à toujours écrire mode en octal (préfixé par 0, par exemple 0644)."
   ],
   [
    "Comment activer O_APPEND sur un descripteur déjà ouvert sans écraser les autres drapeaux ?",
    "En trois étapes avec fcntl() : lire les drapeaux courants avec F_GETFL, ajouter le bit par OU binaire (flags |= O_APPEND), puis réécrire avec F_SETFL."
   ],
   [
    "Quand les blocs disque d'un fichier supprimé par unlink() sont-ils réellement libérés ?",
    "Uniquement lorsque son compteur de liens physiques st_nlink atteint 0 et qu'aucun processus ne maintient de descripteur ouvert sur cet i-node."
   ]
  ],
  "qs": [
   "F2",
   "F3",
   "F4",
   "P3",
   "H4-1",
   "H4-2",
   "H4-3",
   "H4-4",
   "H4-5",
   "H4-6"
  ]
 },
 {
  "id": "signaux-principes-envoi",
  "icon": "",
  "title": "Signaux : principes, envoi et déroutement (kill, sigaction)",
  "min": 29,
  "anchor": "signaux-principes-envoi",
  "recap": [
   "Un <b>signal</b> est une notification asynchrone acheminée par le noyau parmi 31 signaux standards (toujours désignés par leurs macros <code>&lt;signal.h&gt;</code>, jamais par leurs numéros bruts), avec 4 comportements par défaut : terminaison simple, terminaison avec <code>core</code>, arrêt ou ignorance.",
   "<code>SIGKILL</code> et <code>SIGSTOP</code> ne peuvent ni être déroutés, ni ignorés, ni bloqués (<code>EINVAL</code>), tandis que <code>sigaction()</code> sur <code>SIGCONT</code> réussit en ajoutant un traitant sans jamais empêcher la reprise d'un processus stoppé.",
   "<code>kill(pid, sig)</code> envoie un signal quelconque (<code>kill(pid, 0)</code> teste existence et droits sans envoyer de signal) et renseigne <code>errno</code> avec <code>EINVAL</code> (signal invalide), <code>ESRCH</code> (PID inexistant) ou <code>EPERM</code> (droits insuffisants).",
   "L'appel système POSIX <code>sigaction()</code> configure la disposition (<code>SIG_DFL</code>, <code>SIG_IGN</code> ou traitant <code>void (*)(int)</code>), le masque <code>sa_mask</code> initialisé par <code>sigemptyset()</code> et les drapeaux <code>sa_flags</code> (<code>SA_RESETHAND</code>, <code>SA_NODEFER</code>, <code>SA_RESTART</code>).",
   "Pendant un traitant, le signal en cours est bloqué par défaut sans empilement (<span class=\"math\">AAA = AA</span>), un appel système lent interrompu peut échouer avec <code>EINTR</code>, et le traitant doit être sûr : aucun <code>throw</code>, uniquement des fonctions <i>async-signal-safe</i> ou réentrantes (<code>write()</code>, <code>strtok_r()</code>), et sauvegarde/restauration de <code>errno</code>."
  ],
  "cards": [
   [
    "Quelle différence y a-t-il entre ignorer un signal (SIG_IGN) et le bloquer ?",
    "Ignorer un signal supprime définitivement son arrivée dès l'acheminement par le noyau. Le bloquer le retient dans le masque des signaux pendants afin qu'il soit délivré lors du déblocage."
   ],
   [
    "Quels sont les trois codes errno principaux retournés par kill() et leur signification ?",
    "EINVAL : numéro de signal invalide ; ESRCH : processus (ou groupe) inexistant ; EPERM : le processus existe, mais l'appelant n'a pas l'autorisation de lui envoyer un signal."
   ],
   [
    "Pourquoi faut-il deux variables struct sigaction pour écrire le wrapper Signal() ?",
    "La première (act) décrit la nouvelle disposition à installer, et la seconde (oldAct) reçoit l'ancienne disposition afin de pouvoir retourner oldAct.sa_handler."
   ],
   [
    "Que fait le drapeau SA_RESETHAND dans struct sigaction ?",
    "Il réinitialise automatiquement la disposition du signal à SIG_DFL dès l'entrée dans le traitant : la première réception exécute le traitant, la suivante applique le comportement par défaut."
   ],
   [
    "Que signifie la règle AAA = AA lors de l'exécution d'un traitant de signal ?",
    "Par défaut, le signal A est bloqué pendant son propre traitant et le masque des signaux pendants ne comporte qu'un bit par signal : plusieurs arrivées de A pendant le traitant ne s'empilent pas et ne provoquent qu'une seule réexécution à la sortie."
   ],
   [
    "Quelles sont les trois règles de sécurité impératives dans un traitant de signal ?",
    "Ne jamais lever d'exception C++ (throw), n'appeler que des fonctions async-signal-safe ou réentrantes (comme write() ou strtok_r()), et sauvegarder puis restaurer errno si le traitant effectue des appels système."
   ]
  ],
  "qs": [
   "F6",
   "P4",
   "P5",
   "P6",
   "H5-1",
   "H5-2",
   "H5-3",
   "H5-4",
   "H5-5",
   "H5-6"
  ]
 },
 {
  "id": "masquage-synchronisation-avancee",
  "icon": "",
  "title": "Masquage, synchronisation avancée des signaux, temps et m…",
  "min": 56,
  "anchor": "masquage-synchronisation-avancee",
  "recap": [
   "<b>Ignorer ≠ Bloquer</b> : un signal ignoré (<code>SIG_IGN</code>) disparaît définitivement dès l'étape 3 (table des traitants), alors qu'un signal bloqué est noté pendant (étape 4) puis retenu à l'étape 5 jusqu'au déblocage ; <code>SIGKILL</code>, <code>SIGSTOP</code> et <code>SIGCONT</code> ne sont jamais blocables.",
   "<b>Dynamique des masques</b> : les signaux standard ne s'empilent pas (<code>AAA == AA</code>, 1 bit par signal dans <code>Pnd</code>) ; un signal est auto-bloqué durant son traitant (sauf <code>SA_NODEFER</code>), un autre signal non bloqué l'interrompt (<code>AB</code>/<code>ABA</code>) et plusieurs pendants débloqués passent dans un ordre arbitraire.",
   "<b>Ensembles et masques POSIX</b> : initialise toujours un <code>sigset_t</code> (<code>sigemptyset</code>/<code>sigfillset</code>) ; <code>sigprocmask()</code> applique <span class=\"math\">M ∪ E</span> (<code>SIG_BLOCK</code>), <span class=\"math\">M ∖ E</span> (<code>SIG_UNBLOCK</code>) ou <span class=\"math\">E</span> (<code>SIG_SETMASK</code>), lit le masque si <code>EnsSig == nullptr</code>, tandis que <code>sigismember()</code> renvoie <code>1</code>, <code>0</code> ou <code>-1</code>.",
   "<b>Synchronisation sûre</b> : protège les sections critiques par <code>sigprocmask()</code>, communique avec un traitant via un drapeau global <code>volatile sig_atomic_t</code> et remplace <code>déblocage + pause()</code> par <code>sigsuspend(&amp;masqueTemp)</code> (atomique, retour normal <code>-1</code> avec <code>errno == EINTR</code>).",
   "<b>Minuterie unique</b> : <code>alarm(n)</code> programme l'unique minuterie du processus (envoie <code>SIGALRM</code> au bout de <span class=\"math\">n</span> s, à dérouter sinon terminaison), renvoie le temps restant de la précédente et <code>alarm(0)</code> l'annule sans envoyer de signal.",
   "<b>Multiplexage E/S</b> : passe <span class=\"math\">max(fd) + 1</span> à <code>select()</code>, réinitialise <code>fd_set</code> et <code>timeval</code> avant chaque tour, ne teste <code>FD_ISSET</code> que si le retour est <code>&gt; 0</code>, gère <code>EOF</code> (prêt en lecture, <code>read() == 0</code>) et utilise <code>select(0,0,0,0,&amp;tv)</code> pour une attente à la microseconde."
  ],
  "cards": [
   [
    "Quelle est la différence entre un signal ignoré et un signal bloqué, et quels sont les 3 signaux impossibles à bloquer ?",
    "Un signal ignoré (SIG_IGN) est détruit dès l'étape 3 (lecture de la table des traitants) : toute trace est perdue définitivement. Un signal bloqué est d'abord noté pendant (étape 4), puis retenu à l'étape 5 dans le masque des bloqués ; il sera délivré dès son déblocage. Les trois signaux impossibles à bloquer sont SIGKILL, SIGSTOP et SIGCONT."
   ],
   [
    "Pourquoi la séquence AAA produit-elle le même nombre d'exécutions du traitant que AA pour un signal standard ?",
    "Les signaux standard ne s'empilent pas : le masque des pendants n'a qu'un seul bit par signal. Pendant son traitant, A est bloqué par défaut (sauf SA_NODEFER). Que A arrive 1 ou N fois pendant Drt(A), le bit passe à 1 une seule fois, donc Drt(A) n'est réexécuté qu'une seule fois en sortie (2 exécutions au total)."
   ],
   [
    "Comment consulter le masque des signaux bloqués sans le modifier avec sigprocmask(), et quelle est la particularité de retour de sigismember() ?",
    "sigprocmask(0, nullptr, &courant) lit le masque sans le modifier. sigismember() renvoie 1 si présent, 0 si absent et -1 en cas d'erreur (contrairement aux 4 autres primitives qui renvoient 0 ou -1)."
   ],
   [
    "Pourquoi un drapeau partagé entre un traitant et main() doit-il être déclaré volatile sig_atomic_t ?",
    "volatile interdit au compilateur d'optimiser ou de mettre en cache la variable dans un registre (car il ne voit pas les appels asynchrones au traitant). sig_atomic_t garantit que les lectures et écritures sont atomiques (indivisibles) face à une interruption par signal."
   ],
   [
    "Quelle faille présente l'enchaînement déblocage + pause(), et comment sigsuspend() la corrige-t-elle ?",
    "Si le signal arrive entre le déblocage et pause(), le traitant s'exécute puis pause() s'endort indéfiniment. sigsuspend(&masqueTemp) remplace le masque, attend un signal et restaure l'ancien masque de façon atomique ; il retourne systématiquement -1 avec errno == EINTR en fonctionnement normal."
   ],
   [
    "Quels sont les trois points critiques à respecter dans une boucle utilisant select() ?",
    "descrMaxPlusUn vaut max(fd surveillés) + 1 (sinon le plus grand fd est ignoré). select() modifie les fd_set (et parfois timeval) en place : il faut les réinitialiser avant chaque tour. Un descripteur en EOF est considéré prêt en lecture et le read() suivant renvoie 0 (il faut le retirer avec FD_CLR)."
   ]
  ],
  "qs": [
   "H6-1",
   "H6-2",
   "H6-3",
   "H6-4",
   "H6-5",
   "H6-6"
  ]
 },
 {
  "id": "gestion-des-processus",
  "icon": "",
  "title": "Gestion des processus, création (fork) et terminaison (wa…",
  "min": 30,
  "anchor": "gestion-des-processus",
  "recap": [
   "Un <b>programme</b> (binaire ELF sur disque) devient un <b>processus</b> vivant identifié par un <code>PID</code> unique (observable via <code>/proc/&lt;pid&gt;</code>) ; tous les processus utilisateur descendent de <code>init</code> (PID 1, PPID 0) via <code>fork()</code> puis <code>exec()</code>.",
   "Un processus a 5 modes de terminaison (3 normaux : <code>return</code>, <code>exit()</code>, <code>_exit()</code> ; 2 anormaux : signal fatal, <code>abort()</code>) ; dans un fils après <code>fork()</code>, <code>_exit()</code> évite de vider en double les buffers hérités du père.",
   "<code>fork()</code> revient deux fois (PID du fils au père, <code>0</code> au fils, <code>-1</code> en erreur), utilise le <b>Copy-on-Write</b>, partage l'offset des fichiers ouverts avant <code>fork()</code>, et transmet les masques/dispositions de signaux mais pas les signaux en attente.",
   "Dans une boucle de <span class=\"math\">n</span> appels à <code>fork()</code>, on obtient <span class=\"math\">n + 1</span> processus si seul le père forke contre <span class=\"math\">2<sup>n</sup></span> processus si père et fils continuent tous deux, avec un ordonnancement toujours non déterministe.",
   "Un processus passe par les états <code>R</code>, <code>S</code>, <code>D</code>, <code>T</code> et <code>Z</code> : un <b>orphelin</b> est adopté par <code>init</code>, tandis qu'un <b>zombie</b> (<code>Z</code>) conserve son statut et son entrée dans la table des processus jusqu'à l'appel à <code>wait()</code>/<code>waitpid()</code> par son père.",
   "Pour éviter les zombies de façon asynchrone via <code>SIGCHLD</code>, on utilise soit un traitant sauvegardant <code>errno</code> autour d'une boucle <code>while (waitpid(-1, &amp;st, WNOHANG) &gt; 0)</code>, soit le drapeau <code>SA_NOCLDWAIT</code> dans <code>sigaction()</code>."
  ],
  "cards": [
   [
    "Quelle est la différence entre un programme et un processus sous UNIX/Linux ?",
    "Un programme est un fichier statique (format ELF) sur disque contenant le code machine, les données et les métadonnées. Un processus est une instance active de ce programme en mémoire, identifiée par un PID unique de type pid_t."
   ],
   [
    "Quelle différence sépare exit() de _exit(), et lequel utiliser dans un fils après un échec d'exec() ?",
    "exit() (ANSI C, <stdlib.h>) vide et ferme les buffers I/O en espace utilisateur puis appelle _exit(). _exit() (POSIX, <unistd.h>) rend immédiatement la main au noyau sans vider les buffers, ce qui évite un double affichage dans un fils après fork()."
   ],
   [
    "Quelles sont les trois valeurs de retour de fork() et comment fonctionne le Copy-on-Write ?",
    "Il renvoie le PID du fils (> 0) au père, 0 au fils, et -1 au père seul en cas d'échec. La mémoire utilise le Copy-on-Write : les pages RW sont partagées puis copiées uniquement lors de la première écriture."
   ],
   [
    "Que partagent le père et le fils après fork() concernant les fichiers ouverts et les signaux ?",
    "Ils partagent la même entrée dans la table des fichiers ouverts (offset partagé, comme après dup()). Le fils hérite du masque et des dispositions de signaux, mais pas des signaux en attente."
   ],
   [
    "Quelle est la différence entre un processus orphelin et un processus zombie ?",
    "Un orphelin a perdu son père et est adopté automatiquement par init (PID 1). Un zombie (état Z) s'est terminé sans que son père ne récupère son statut : sa mémoire est libérée, mais son statut et son entrée dans la table des processus restent occupés."
   ],
   [
    "Pourquoi un traitant SIGCHLD doit-il combiner une boucle while, waitpid(-1, ..., WNOHANG) et la sauvegarde d'errno ?",
    "On boucle sur while (waitpid(-1, &st, WNOHANG) > 0) car les signaux standard ne s'empilent pas et WNOHANG évite de bloquer s'il reste des fils vivants. On sauvegarde puis restaure errno pour ne pas corrompre le programme principal interrompu."
   ]
  ],
  "qs": [
   "F1",
   "P2",
   "H7-1",
   "H7-2",
   "H7-3",
   "H7-4",
   "H7-5",
   "H7-6"
  ]
 },
 {
  "id": "sockets-tcp-modele",
  "icon": "",
  "title": "Sockets TCP : modèle client-serveur, ports, TCP/UDP et fo…",
  "min": 12,
  "anchor": "sockets-tcp-modele",
  "recap": [
   "Une <b>socket</b> est un mécanisme d'IPC bas niveau identifié par un descripteur de fichier (<code>int</code>), utilisable avec <code>read()</code>, <code>write()</code> et <code>close()</code> en local (<code>AF_UNIX</code>) ou sur réseau (<code>AF_INET</code>, <code>AF_INET6</code>).",
   "Dans le modèle <b>client-serveur</b>, le serveur démarre en premier et écoute sur un port (1 à 65535 ; 1 à 1023 réservés root, listés dans <code>/etc/services</code>), tandis que le client initie la connexion.",
   "<b>TCP</b> (<code>SOCK_STREAM</code>) est orienté connexion, fiable, ordonné et fonctionne en flot d'octets, alors qu'<b>UDP</b> (<code>SOCK_DGRAM</code>) est sans connexion, non fiable et transmet des datagrammes indépendants.",
   "En TCP, une socket passive (état <code>LISTEN</code>) accepte les connexions et engendre une socket active (état <code>ESTABLISHED</code>) par client sur le même port serveur ; chaque connexion est identifiée par ses points de terminaison <b>(IP locale, port local)</b> et <b>(IP distante, port distant)</b>.",
   "Un serveur peut être <b>itératif</b> (un client à la fois) ou <b>concurrent</b> (via <code>fork()</code> ou <code>pthread_create()</code>), et un protocole TCP simple comme <b>HTTP 0.9</b> se teste directement avec <code>telnet</code>."
  ],
  "cards": [
   [
    "Quelle est la différence principale entre TCP (SOCK_STREAM) et UDP (SOCK_DGRAM) ?",
    "TCP est orienté connexion, fiable, ordonné et en flot d'octets ; UDP est sans connexion, non fiable et transmet des datagrammes séparés."
   ],
   [
    "Pourquoi bind() échoue-t-il avec EACCES sur le port 80 pour un utilisateur ordinaire ?",
    "Les ports 1 à 1023 sont des ports privilégiés réservés aux services courants et nécessitent les droits root."
   ],
   [
    "Qu'est-ce qui distingue deux clients TCP connectés simultanément au même serveur sur le port 80 ?",
    "Leur point distant (IP du client, port du client) : toutes les sockets actives côté serveur conservent le port 80."
   ],
   [
    "Quelle est la différence entre un serveur itératif et un serveur concurrent ?",
    "Un serveur itératif traite un client à la fois, tandis qu'un serveur concurrent traite plusieurs clients en parallèle avec fork() ou pthread_create()."
   ],
   [
    "Comment se déroule un échange HTTP 0.9 ?",
    "Le client se connecte, envoie « GET /chemin_fichier » suivi d'un retour à la ligne, le serveur renvoie le contenu brut du fichier puis ferme la connexion."
   ]
  ],
  "qs": [
   "K2",
   "K4",
   "K5",
   "K6",
   "H8-1",
   "H8-2",
   "H8-3",
   "H8-4",
   "H8-5",
   "H8-6",
   "H8-7",
   "H8-8",
   "H8-9",
   "H8-10"
  ]
 },
 {
  "id": "programmer-les-sockets",
  "icon": "",
  "title": "Programmer les sockets TCP en C : client et serveur (HTTP…",
  "min": 13,
  "anchor": "programmer-les-sockets",
  "recap": [
   "En TCP IPv4, le serveur enchaîne <code>socket()</code>, <code>bind()</code>, <code>listen()</code> et <code>accept()</code>, tandis que le client fait uniquement <code>socket()</code> puis <code>connect()</code> (port attribué automatiquement).",
   "Les champs <code>sin_port</code> et <code>sin_addr</code> de <code>struct sockaddr_in</code> sont en <b>ordre réseau (big endian)</b> : utiliser <code>htons()</code>, <code>htonl()</code> et <code>inet_aton()</code>, puis transtyper en <code>(struct sockaddr *)</code>.",
   "TCP étant un <b>flot d'octets</b>, on lit toujours dans une <b>boucle de <code>read()</code></b> jusqu'à une condition du protocole (EOF où <code>read()</code> renvoie 0, délimiteur comme <code>'\\n'</code> ou taille connue).",
   "<code>accept()</code> bloque jusqu'à une connexion et renvoie une <b>nouvelle socket active</b> dédiée au client : le serveur lit, écrit et ferme cette socket sans jamais lire ou écrire sur la socket d'écoute.",
   "Dans un serveur concurrent avec <code>fork()</code>, le fils ferme la socket d'écoute, le père ferme la socket client, et <code>SIGCHLD</code> est géré (<code>SIG_IGN</code> ou <code>waitpid()</code>) pour éviter les zombies et garantir l'EOF au client."
  ],
  "cards": [
   [
    "Quelle différence entre les appels d'un client TCP et ceux d'un serveur TCP ?",
    "Le client appelle socket() puis connect() (le système choisit son port automatiquement). Le serveur appelle socket(), bind(), listen() puis accept()."
   ],
   [
    "À quoi sert htons() et pourquoi est-il indispensable ?",
    "Il convertit un entier 16 bits (numéro de port) de l'ordre machine (little endian sur x86) vers l'ordre réseau (big endian). Sans lui, le port écouté ou visé est erroné."
   ],
   [
    "Pourquoi faut-il appeler read() dans une boucle sur une socket TCP ?",
    "TCP transporte un flot d'octets sans frontières de messages : un seul write() peut arriver en plusieurs segments. On boucle jusqu'à une condition du protocole (EOF, délimiteur ou taille connue)."
   ],
   [
    "Que retourne accept() et sur quelle socket le serveur dialogue-t-il ?",
    "Elle retourne le descripteur d'une nouvelle socket active dédiée à ce client (ou -1 en cas d'erreur). C'est sur cette socket que le serveur lit et écrit, jamais sur la socket d'écoute."
   ],
   [
    "Que signifient les erreurs EADDRINUSE et EACCES sur bind() ?",
    "EADDRINUSE indique qu'une autre instance utilise déjà le port. EACCES indique une tentative d'écoute sur un port inférieur à 1024 sans droits root."
   ],
   [
    "Dans un serveur concurrent avec fork(), quelle socket chaque processus doit-il fermer ?",
    "Les descripteurs sont hérités : le fils ferme la socket d'écoute et le père ferme la socket client. Sinon la connexion reste ouverte et le client ne reçoit jamais EOF."
   ]
  ],
  "qs": [
   "P1",
   "K1",
   "K3",
   "H9-1",
   "H9-2",
   "H9-3",
   "H9-4",
   "H9-5",
   "H9-6",
   "H9-7",
   "H9-8",
   "H9-9",
   "H9-10"
  ]
 },
 {
  "id": "exam",
  "icon": "",
  "title": "Examen blanc",
  "min": 15,
  "exam": 20,
  "recap": [],
  "cards": []
 },
 {
  "id": "fin",
  "icon": "",
  "title": "Carnet d'erreurs & avant le contrôle",
  "min": 3,
  "final": true,
  "recap": [],
  "cards": []
 }
];

const data = { key: "r305", title: "R3.05 Programmation système", QUESTIONS, STEPS, tips: {"semaine":["Réécris à blanc un Makefile (variables, $@, $<, $^, .PHONY).","Réécris à blanc un wrapper de kill() qui teste le retour -1 et appelle perror().","Relis le code client/serveur HTTP 0.9 du CM sockets."],"qcm":["fork : 0 dans le fils, PID du fils dans le père.","SIGKILL et SIGSTOP ne se captent pas."]} };
if (typeof module !== 'undefined' && module.exports) module.exports = data;
else root.PARCOURS = data;
})(typeof window !== 'undefined' ? window : globalThis);
