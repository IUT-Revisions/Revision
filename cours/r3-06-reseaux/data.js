// R3.06 Réseaux : DHCP, NAT, IPv6 — données du parcours guidé (BUT2 · S3). Alimenté depuis BUT2 Révision Hub le 2026-12-06.
// Format d'une question : [id, chapitre, énoncé, [propositions], bonnes réponses (lettres), explication]. Plusieurs bonnes réponses possibles.
(function (root) {
'use strict';
const RAW = [
 [
  "D1",
  "dhcp-nat",
  "Dans quel ordre se déroule l'échange DHCP (DORA) ?",
  [
   "Discover → Offer → Request → Ack",
   "Request → Offer → Discover → Ack",
   "Discover → Request → Offer → Ack",
   "Offer → Discover → Ack → Request"
  ],
  "A",
  "D-O-R-A : le client cherche, le serveur propose, le client demande, le serveur confirme."
 ],
 [
  "D2",
  "dhcp-nat",
  "Quels ports utilise DHCP (IPv4) ?",
  [
   "UDP 67 côté serveur",
   "UDP 68 côté client",
   "TCP 53",
   "TCP 80"
  ],
  "AB",
  "DHCP est sur UDP. 53 = DNS, 80 = HTTP."
 ],
 [
  "D3",
  "dhcp-nat",
  "Le premier message DHCPDISCOVER est envoyé…",
  [
   "en broadcast vers 255.255.255.255",
   "avec l'adresse source 0.0.0.0",
   "en unicast vers le serveur DHCP",
   "en multicast ff02::1:2"
  ],
  "AB",
  "Le client n'a pas encore d'adresse et ne connaît pas le serveur. ff02::1:2 = DHCPv6."
 ],
 [
  "D4",
  "dhcp-nat",
  "Le serveur DHCP est dans un autre réseau que les clients. Que faut-il ?",
  [
   "un agent relais DHCP sur le routeur (ip helper-address sur Cisco)",
   "rien : le broadcast traverse les routeurs",
   "un deuxième serveur DNS",
   "désactiver le NAT"
  ],
  "A",
  "Un routeur ne relaie pas les broadcasts. Le relais transforme le Discover en unicast vers le serveur."
 ],
 [
  "D5",
  "dhcp-nat",
  "Sur un routeur Cisco, à quoi sert « ip dhcp excluded-address 192.168.1.1 192.168.1.10 » ?",
  [
   "réserver ces adresses (passerelle, serveurs) pour qu'elles ne soient jamais distribuées",
   "interdire à ces machines d'utiliser DHCP",
   "créer le pool DHCP",
   "activer le NAT"
  ],
  "A",
  "On exclut d'abord les adresses fixes, puis on crée le pool (ip dhcp pool, network, default-router, dns-server)."
 ],
 [
  "D6",
  "dhcp-nat",
  "Un bail (lease) DHCP…",
  [
   "a une durée limitée",
   "est renouvelé par le client, en général à 50 % de sa durée (T1)",
   "est définitif une fois attribué",
   "est renouvelé par le serveur sans que le client ne demande rien"
  ],
  "AB",
  "Le client renouvelle en unicast à T1 (50 %), puis en broadcast à T2 (87,5 %)."
 ],
 [
  "A1",
  "dhcp-nat",
  "Quelles plages sont privées (RFC 1918) ?",
  [
   "10.0.0.0/8",
   "172.16.0.0/12",
   "192.168.0.0/16",
   "169.254.0.0/16"
  ],
  "ABC",
  "169.254.0.0/16 = APIPA (adresse locale de lien quand DHCP échoue), pas une plage RFC 1918."
 ],
 [
  "A2",
  "dhcp-nat",
  "Le PAT (NAT overload)…",
  [
   "fait sortir plusieurs hôtes privés derrière une seule adresse publique",
   "distingue les connexions grâce aux numéros de port",
   "associe une adresse publique fixe à chaque hôte",
   "ne fonctionne qu'en IPv6"
  ],
  "AB",
  "NAT statique = 1 pour 1 ; NAT dynamique = pool d'adresses publiques ; PAT = plusieurs vers une, par les ports."
 ],
 [
  "A3",
  "dhcp-nat",
  "Vocabulaire Cisco : l'adresse publique qui représente un hôte interne vu d'Internet est…",
  [
   "inside global",
   "inside local",
   "outside local",
   "outside global"
  ],
  "A",
  "Inside local = adresse privée de l'hôte ; inside global = son adresse traduite (publique)."
 ],
 [
  "A4",
  "dhcp-nat",
  "Pour publier un serveur web interne (192.168.1.10) sur l'adresse publique du routeur, on utilise…",
  [
   "une traduction statique (redirection de port)",
   "un pool NAT dynamique",
   "un relais DHCP",
   "une route par défaut seulement"
  ],
  "A",
  "Ex. : ip nat inside source static tcp 192.168.1.10 80 <IP publique> 80."
 ],
 [
  "A5",
  "dhcp-nat",
  "Configuration NAT Cisco : qu'est-ce qui est indispensable ?",
  [
   "marquer les interfaces avec ip nat inside / ip nat outside",
   "une ACL (ou un pool) qui désigne les adresses à traduire",
   "un serveur DHCP",
   "IPv6 activé"
  ],
  "AB",
  "Sans « inside/outside » sur les interfaces, la règle NAT ne s'applique jamais."
 ],
 [
  "V1",
  "adressage-ipv6-ecriture",
  "Une adresse IPv6 tient sur…",
  [
   "128 bits",
   "8 groupes de 16 bits",
   "64 bits",
   "32 bits"
  ],
  "AB",
  "8 groupes de 4 chiffres hexadécimaux, séparés par « : »."
 ],
 [
  "V2",
  "adressage-ipv6-ecriture",
  "Forme complète de 2007:A8::75C:357:49C3 ?",
  [
   "2007:A8:0:0:0:75C:357:49C3",
   "2007:A8::0:0:0:75C:357:49C3",
   "2007:A8:0:0:75C:357:49C3",
   "2007:0A80:0:0:0:75C:357:49C3"
  ],
  "A",
  "5 groupes écrits, il en faut 8 : « :: » remplace 3 groupes de 0. Le « :: » disparaît dans la forme complète (piège du QCM d'entraînement)."
 ],
 [
  "V3",
  "adressage-ipv6-ecriture",
  "Règles de compression d'une adresse IPv6",
  [
   "on peut supprimer les 0 en tête de chaque groupe",
   "« :: » remplace une suite de groupes à 0, une seule fois par adresse",
   "« :: » peut apparaître deux fois",
   "on peut supprimer les 0 en fin de groupe"
  ],
  "AB",
  "0db8 → db8, mais 2a00 ne devient jamais 2a. Deux « :: » rendraient l'adresse ambiguë."
 ],
 [
  "V4",
  "adressage-ipv6-ecriture",
  "Associer le préfixe à son type : fe80::917:57:224",
  [
   "lien local (fe80::/10)",
   "globale (2000::/3)",
   "multicast (ff00::/8)",
   "locale unique (fc00::/7)"
  ],
  "A",
  "Une adresse de lien local existe sur chaque interface IPv6 et ne passe pas les routeurs."
 ],
 [
  "V5",
  "adressage-ipv6-ecriture",
  "fd02:1537:81:910::127 est une adresse…",
  [
   "locale unique (ULA, fc00::/7)",
   "de lien local",
   "globale",
   "multicast"
  ],
  "A",
  "fd… = ULA, l'équivalent des adresses privées IPv4. ff15::1234 = multicast, 2a00:1450:… = globale."
 ],
 [
  "V6",
  "adressage-ipv6-ecriture",
  "MAC 84:2b:2b:a0:59:f5 : identifiant d'interface en EUI-64 modifié ?",
  [
   "862b:2bff:fea0:59f5",
   "842b:2bff:fea0:59f5",
   "842b:2bfe:ffa0:59f5",
   "862b:2bfe:ffa0:59f5"
  ],
  "A",
  "On coupe la MAC en deux, on insère FF:FE au milieu et on inverse le 7e bit du premier octet : 84 → 86."
 ],
 [
  "V7",
  "adressage-ipv6-ecriture",
  "Qu'est-ce qui n'existe plus en IPv6 ?",
  [
   "le broadcast",
   "ARP (remplacé par NDP)",
   "le multicast",
   "les adresses de lien local"
  ],
  "AB",
  "Le broadcast est remplacé par le multicast (ff02::1 = tous les nœuds, ff02::2 = tous les routeurs)."
 ],
 [
  "W1",
  "dhcp-nat",
  "Les messages ICMPv6 RS, RA, NS et NA font partie de…",
  [
   "NDP (Neighbor Discovery Protocol)",
   "DHCPv6",
   "ARP",
   "OSPFv3"
  ],
  "A",
  "RS/RA : dialogue hôte ↔ routeur. NS/NA : dialogue entre voisins (résolution d'adresse, DAD)."
 ],
 [
  "W2",
  "adressage-ipv6-ecriture",
  "SLAAC (autoconfiguration sans état) utilise…",
  [
   "uniquement un routeur, qui annonce le préfixe dans un RA",
   "uniquement un serveur DHCPv6",
   "un routeur et un serveur DHCPv6 obligatoirement",
   "un serveur DNS"
  ],
  "A",
  "Piège du QCM d'entraînement : en SLAAC pur, aucun serveur DHCP. L'hôte construit son adresse à partir du préfixe du RA."
 ],
 [
  "W3",
  "adressage-ipv6-ecriture",
  "En SLAAC + DHCPv6 sans état, le serveur DHCPv6 fournit…",
  [
   "les serveurs DNS (et le nom de domaine)",
   "l'adresse IPv6 de l'hôte",
   "la passerelle par défaut",
   "le préfixe du lien"
  ],
  "A",
  "L'adresse vient de SLAAC, la passerelle vient toujours du RA (l'adresse lien local du routeur). DHCPv6 ne donne jamais de passerelle."
 ],
 [
  "W4",
  "adressage-ipv6-ecriture",
  "Associer : NS sert à…",
  [
   "vérifier si un voisin utilise déjà une adresse (DAD) ou trouver sa MAC",
   "annoncer le préfixe du réseau",
   "demander au routeur de s'annoncer",
   "répondre « c'est moi qui ai cette adresse »"
  ],
  "A",
  "RS = demande au routeur ; RA = le routeur annonce le préfixe ; NS = sollicitation de voisin ; NA = « je porte cette adresse »."
 ],
 [
  "W5",
  "adressage-ipv6-ecriture",
  "La procédure DAD (Duplicate Address Detection) sert à…",
  [
   "vérifier qu'une adresse n'est pas déjà utilisée sur le lien local",
   "détecter les doublons de route",
   "distribuer les adresses DNS",
   "chiffrer les échanges"
  ],
  "A",
  "Avant d'utiliser une adresse, l'hôte envoie un NS pour elle-même : s'il reçoit un NA, l'adresse est prise."
 ],
 [
  "W6",
  "adressage-ipv6-ecriture",
  "Drapeaux d'un RA : M = 1 signifie…",
  [
   "DHCPv6 avec état : l'adresse est donnée par le serveur",
   "SLAAC seul",
   "il faut demander les DNS uniquement",
   "le routeur n'est pas une passerelle"
  ],
  "A",
  "M (Managed) = 1 : DHCPv6 avec état. O (Other) = 1 avec M = 0 : SLAAC + DHCPv6 sans état."
 ],
 [
  "H1-1",
  "ethernet-avance-vlan",
  "À propos du protocole 802.1Q et des VLAN, quelles affirmations sont exactes ?",
  [
   "Le champ VID du tag 802.1Q est codé sur 12 bits, ce qui donne 4 096 valeurs possibles, et le VLAN 20 s'écrit 0x0014 en hexadécimal.",
   "Un port configuré en mode trunk apparaît dans la sortie de la commande show vlan brief.",
   "Le VLAN natif reçoit les trames non taguées sur un trunk et doit être identique aux deux extrémités.",
   "Deux machines dans le même VLAN mais dans des sous-réseaux IP différents peuvent se pinguer directement sans routeur."
  ],
  "AC",
  "Le VID tient sur 12 bits (2^12 = 4 096, VLAN 20 = 0x0014) et le VLAN natif transporte les trames non taguées en devant être identique des deux côtés. Un port trunk se vérifie avec show interfaces trunk (pas show vlan brief) et la règle est 1 VLAN = 1 sous-réseau IP."
 ],
 [
  "H1-2",
  "ethernet-avance-vlan",
  "Deux switchs Cisco 2960 sont reliés par G0/1 avec les deux ports en mode dynamic auto. Quel est l'état opérationnel du lien et quelle est la bonne pratique recommandée ?",
  [
   "Le lien passe en trunk automatiquement ; il suffit de laisser DTP actif.",
   "Le lien reste en static access ; la bonne pratique est de forcer switchport mode trunk avec switchport nonegotiate des deux côtés.",
   "Le lien est incompatible et passe en err-disabled ; il faut configurer dynamic desirable d'un seul côté.",
   "Le lien passe en trunk uniquement pour le VLAN 1 ; il faut utiliser switchport nonegotiate en mode dynamic auto."
  ],
  "B",
  "En dynamic auto des deux côtés, aucun switch n'initie la négociation et le lien reste en static access. En pratique, on force le trunk statique et on coupe DTP avec switchport nonegotiate (commande refusée en mode dynamic)."
 ],
 [
  "H1-3",
  "ethernet-avance-vlan",
  "Quelles configurations sont indispensables pour faire fonctionner le routage inter-VLAN ?",
  [
   "En router-on-a-stick, activer l'interface physique du routeur avec no shutdown et associer chaque sous-interface à son VLAN avec encapsulation dot1Q.",
   "En router-on-a-stick, configurer le port du switch relié au routeur en mode access.",
   "Sur un switch de couche 3 (MLS), saisir no switchport sur chaque SVI (interface vlan X).",
   "Sur un switch de couche 3 (MLS), activer le routage entre SVI avec la commande globale ip routing."
  ],
  "AD",
  "En router-on-a-stick, l'interface physique doit être up (no shutdown) et chaque sous-interface porte encapsulation dot1Q, tandis que le port du switch doit être en trunk. Sur un MLS, ip routing est requis, et no switchport ne s'applique qu'aux ports physiques pour créer un port routé."
 ],
 [
  "H1-4",
  "ethernet-avance-vlan",
  "Avec les coûts IEEE 802.1D par défaut, un switch non root S2 dispose d'un lien FastEthernet (100 Mbit/s) direct vers le root bridge S1, et d'un autre chemin via S3 composé de deux liens GigabitEthernet (1 Gbit/s). Quel port de S2 devient root port ?",
  [
   "Le lien FastEthernet direct, car il comporte un seul saut vers le root bridge.",
   "Les deux ports deviennent root port afin de répartir la charge.",
   "Le port GigabitEthernet vers S3, car son coût total (4 + 4 = 8) est inférieur au coût du lien FastEthernet direct (19).",
   "Le lien FastEthernet direct, car son coût (4) est inférieur à celui des deux liens GigabitEthernet (19 + 19 = 38)."
  ],
  "C",
  "En 802.1D, un lien FastEthernet coûte 19 et un lien GigabitEthernet coûte 4. STP additionne les coûts (4 + 4 = 8 < 19) sans compter les sauts : le port Gigabit vers S3 est élu root port et le port FastEthernet de S2 passe en alternate (bloqué)."
 ],
 [
  "H1-5",
  "ethernet-avance-vlan",
  "Sur quels ports doit-on activer PortFast et BPDU guard, et quel est leur effet ?",
  [
   "Uniquement sur les ports reliés à des postes finaux (PC) : PortFast saute les états listening et learning (30 s) et BPDU guard désactive le port (err-disabled) s'il reçoit un BPDU.",
   "Uniquement sur les liens trunk inter-switchs pour accélérer la convergence globale de STP.",
   "Sur tous les ports du switch, y compris ceux reliés à d'autres switchs, pour bloquer les broadcasts ARP.",
   "Uniquement sur les ports du root bridge pour empêcher un autre switch d'être élu root."
  ],
  "A",
  "PortFast fait passer directement le port en forwarding (en sautant 2 × 15 s de listening et learning) et ne s'applique jamais entre switchs à cause du risque de boucle ; BPDU guard protège ce port en le passant en err-disabled si un switch y est branché par erreur."
 ],
 [
  "H1-6",
  "ethernet-avance-vlan",
  "Deux switchs sont reliés par trois câbles FastEthernet identiques pour former un EtherChannel. Quelles affirmations sont correctes ?",
  [
   "La combinaison LACP passive / passive forme le canal logique Port-channel.",
   "LACP (IEEE 802.3ad, modes active et passive) est standard multi-constructeurs, contrairement à PAgP (modes desirable et auto) qui est propriétaire Cisco.",
   "Les combinaisons active / passive (LACP) et desirable / auto (PAgP) forment le canal, et la configuration du trunk s'applique sur l'interface port-channel.",
   "Dans show etherchannel summary, l'état Po1(SU) indique que le canal est inactif et bloqué par STP."
  ],
  "BC",
  "LACP (active/passive) est standard IEEE et PAgP (desirable/auto) est propriétaire Cisco. Il faut au moins un initiateur (passive/passive échoue), le trunk se configure sur interface port-channel, et Po1(SU) signifie couche 2 (S) et actif en service (U)."
 ],
 [
  "H2-1",
  "dhcp-nat",
  "Quelles affirmations sont exactes à propos du protocole DHCP ?",
  [
   "Il utilise UDP, avec le port 67 côté serveur et le port 68 côté client.",
   "Il utilise TCP, avec le port 68 côté serveur et le port 67 côté client.",
   "Le message DHCPDISCOVER est émis en broadcast depuis l'adresse 0.0.0.0.",
   "Une adresse 169.254.12.5 indique que le bail DHCP a bien été renouvelé."
  ],
  "AC",
  "DHCP fonctionne sur UDP (port 67 serveur, port 68 client) et le client sans adresse émet son DHCPDISCOVER en broadcast depuis 0.0.0.0. Une adresse en 169.254.x.x est une adresse APIPA qui signale l'échec du DHCP."
 ],
 [
  "H2-2",
  "dhcp-nat",
  "Un client reçoit un bail DHCP d'une durée de 12 h. À quels instants T₁ (option 58) et T₂ (option 59) tente-t-il de renouveler son bail ?",
  [
   "T₁ = 4 h et T₂ = 10 h",
   "T₁ = 6 h et T₂ = 10,5 h",
   "T₁ = 6 h et T₂ = 9 h",
   "T₁ = 3 h et T₂ = 10,5 h"
  ],
  "B",
  "Par défaut, T₁ = 0,5 × L = 0,5 × 12 = 6 h (requête au serveur d'origine) et T₂ = 0,875 × L = 0,875 × 12 = 10,5 h (requête diffusée si le serveur ne répond pas)."
 ],
 [
  "H2-3",
  "dhcp-nat",
  "Sur un routeur Cisco, quelles affirmations concernant le serveur DHCP et le relai DHCP sont vraies ?",
  [
   "La commande ip helper-address se configure sur l'interface du routeur côté clients.",
   "La commande ip helper-address se configure en mode de configuration globale.",
   "Pour distribuer uniquement les adresses .10 à .90 sur 190.160.1.0/24, il faut exclure .1–.9 et .91–.254.",
   "La commande show ip dhcp binding affiche les baux attribués (IP et adresse MAC)."
  ],
  "ACD",
  "Le relai DHCP (ip helper-address) se place sur l'interface qui reçoit les broadcasts des clients. Les exclusions encadrent la plage souhaitée (.1–.9 et .91–.254) et show ip dhcp binding liste les baux actifs."
 ],
 [
  "H2-4",
  "dhcp-nat",
  "Une attaque envoie un grand nombre de DHCPDISCOVER avec de fausses adresses MAC afin de vider le pool d'adresses du serveur. De quelle attaque s'agit-il ?",
  [
   "DHCP Spoofing",
   "DHCP Starvation",
   "DHCP Decline",
   "DHCP Relay"
  ],
  "B",
  "Le DHCP Starvation épuise le pool en forgeant de fausses adresses MAC, provoquant un déni de service. Le DHCP Spoofing consiste à déployer un serveur DHCP non autorisé (rogue)."
 ],
 [
  "H2-5",
  "dhcp-nat",
  "Quelles affirmations sur le NAT et le PAT (NAT overload) sont exactes ?",
  [
   "Les plages privées RFC 1918 sont 10.0.0.0/8, 172.16.0.0/12 et 192.168.0.0/16.",
   "Le PAT permet à plusieurs hôtes privés de partager simultanément une seule adresse publique grâce aux numéros de port.",
   "À l'aller (LAN vers Internet), le routeur PAT traduit l'adresse destination, et au retour l'adresse source.",
   "Pour un ping (ICMP), le routeur PAT utilise le champ Identifiant (Identifier) pour distinguer les échanges."
  ],
  "ABD",
  "À l'aller, c'est l'adresse source qui est traduite ; au retour, c'est l'adresse destination. Les trois autres affirmations sont exactes."
 ],
 [
  "H2-6",
  "dhcp-nat",
  "Quel masque générique (wildcard) faut-il indiquer dans une ACL Cisco pour traduire tout le réseau privé 192.168.1.0/24, et quel mot-clé active le PAT ?",
  [
   "Wildcard 255.255.255.0 et mot-clé masquerade",
   "Wildcard 0.0.0.255 et mot-clé overload",
   "Wildcard 0.0.255.255 et mot-clé overload",
   "Wildcard 0.0.0.255 et mot-clé inside"
  ],
  "B",
  "Le wildcard vaut 255.255.255.255 − 255.255.255.0 = 0.0.0.255. Sur Cisco, c'est le mot-clé overload dans ip nat inside source list 1 interface ... overload qui active le PAT."
 ],
 [
  "H3-1",
  "adressage-ipv6-ecriture",
  "Quelle est la forme canonique (RFC 5952) de l'adresse 2001:0DB8:0000:0000:0001:0000:0000:00A0 ?",
  [
   "2001:db8:0:0:1::a0",
   "2001:db8::1:0:0:a0",
   "2001:db8::1::a0",
   "2001:db8::1:0:0:a"
  ],
  "B",
  "La RFC 5952 impose les minuscules, la suppression des zéros de tête dans chaque mot et l'usage de « :: » sur la plus longue suite de mots nuls (la plus à gauche en cas d'égalité). Ici les deux suites font 2 mots : on compresse celle de gauche et on garde 0a0 sans le zéro de tête, soit a0 (jamais a)."
 ],
 [
  "H3-2",
  "adressage-ipv6-ecriture",
  "Quelle est l'adresse lien local EUI-64 modifié correspondant à la MAC 08:00:27:cb:ee:c4 ?",
  [
   "fe80::800:27ff:fecb:eec4",
   "fe80::a00:27ff:ffcb:eec4",
   "fe80::a00:27ff:fecb:eec4",
   "fe80::2800:27ff:fecb:eec4"
  ],
  "C",
  "On insère ff:fe après les 3 premiers octets (08:00:27:ff:fe:cb:ee:c4), on inverse le 7e bit du 1er octet (08 XOR 02 = 0a), puis on regroupe par 16 bits : 0a00:27ff:fecb:eec4, soit fe80::a00:27ff:fecb:eec4."
 ],
 [
  "H3-3",
  "adressage-ipv6-ecriture",
  "Parmi ces adresses IPv6, lesquelles ne sont pas routables sur Internet ?",
  [
   "fe80::1",
   "2a01:cb00::1",
   "fd3a:91c2:7b10:1::5",
   "2022:2222:4444:6666::1"
  ],
  "AC",
  "fe80::1 est une adresse de lien local (non routable) et fd3a:91c2:7b10:1::5 est une adresse locale unique ULA (fc00::/7, non routable sur Internet). Les deux autres appartiennent au bloc unicast global 2000::/3."
 ],
 [
  "H3-4",
  "adressage-ipv6-ecriture",
  "Quelle est l'adresse multicast sollicitée associée à l'adresse unicast 2037::01:800:200e:8c6c ?",
  [
   "ff02::1:ff0e:8c6c",
   "ff02::1:ff20:8c6c",
   "ff02::1:ff00:8c6c",
   "ff02::2:ff0e:8c6c"
  ],
  "A",
  "L'adresse multicast sollicitée concatène le préfixe ff02::1:ff00:0/104 et les 3 derniers octets (6 derniers chiffres hexa) de l'adresse unicast. Dans 200e:8c6c, les 6 derniers chiffres sont 0e8c6c, d'où ff02::1:ff0e:8c6c."
 ],
 [
  "H3-5",
  "adressage-ipv6-ecriture",
  "Quelles affirmations sur NDP et la procédure DAD sont exactes ?",
  [
   "Le protocole ARPv6 assure la résolution d'adresse IPv6 vers MAC.",
   "Lors de la DAD, le nœud envoie un message NS (type 135) de source :: vers le multicast sollicité.",
   "Un routeur envoie périodiquement des messages RS (type 133) vers ff02::1.",
   "Si un nœud reçoit un NA (type 136) en réponse à son NS de DAD, l'adresse est déjà utilisée."
  ],
  "BD",
  "En IPv6, NDP (ICMPv6) remplace ARP : lors de la DAD, l'hôte envoie un NS (type 135) depuis :: vers le multicast sollicité ; un NA (type 136) reçu signale un doublon. Un RS (type 133) est envoyé par un hôte vers ff02::2, pas par un routeur."
 ],
 [
  "H3-6",
  "adressage-ipv6-ecriture",
  "En DHCPv6 avec état (flag M = 1), d'où provient la passerelle par défaut et quelle commande Cisco active ce mode sur l'interface ?",
  [
   "La passerelle vient du serveur DHCPv6 ; commande ipv6 nd other-config-flag.",
   "La passerelle vient du serveur DHCPv6 ; commande ipv6 nd managed-config-flag.",
   "La passerelle est l'adresse lien local source du RA ; commande ipv6 nd other-config-flag.",
   "La passerelle est l'adresse lien local source du RA ; commande ipv6 nd managed-config-flag."
  ],
  "D",
  "Même en DHCPv6 avec état (flag M = 1, activé sur Cisco par ipv6 nd managed-config-flag), la passerelle par défaut est toujours l'adresse lien local source du RA et n'est jamais fournie par DHCPv6."
 ],
 [
  "H4-1",
  "datagramme-ipv6-tete",
  "Parmi les affirmations suivantes sur l'en-tête IPv6 de base, lesquelles sont exactes ?",
  [
   "Sa taille est fixe et vaut toujours 40 octets.",
   "Le champ Payload Length inclut les 40 octets de l'en-tête de base.",
   "Le champ Flow Label (20 bits) n'a aucun équivalent en IPv4.",
   "Il conserve un champ Header Checksum recalculé à chaque routeur."
  ],
  "AC",
  "L'en-tête de base IPv6 fait toujours 40 octets et introduit Flow Label (20 bits). Payload Length exclut ces 40 octets et le Header Checksum a été supprimé."
 ],
 [
  "H4-2",
  "datagramme-ipv6-tete",
  "En IPv6, quels protocoles doivent obligatoirement calculer un checksum incluant un pseudo-en-tête IPv6 ?",
  [
   "L'en-tête IPv6 lui-même",
   "UDP",
   "ICMPv6",
   "Aucun, le checksum est entièrement supprimé en IPv6"
  ],
  "BC",
  "L'en-tête IPv6 n'ayant plus de checksum, tous les protocoles supérieurs (TCP, UDP et ICMPv6) calculent obligatoirement un checksum couvrant le pseudo-en-tête IPv6."
 ],
 [
  "H4-3",
  "datagramme-ipv6-tete",
  "Un routeur IPv6 reçoit un paquet de 1500 octets devant sortir sur un lien de MTU 1280 octets. Quel est son comportement ?",
  [
   "Il fragmente le paquet en deux fragments de 1280 et 220 octets et les transmet.",
   "Il détruit le paquet et envoie à la source un ICMPv6 Packet Too Big (type 2) indiquant MTU = 1280.",
   "Il détruit silencieusement le paquet sans avertir la source.",
   "Il renvoie un ICMPv6 Time Exceeded (type 3) à la source."
  ],
  "B",
  "En IPv6, les routeurs intermédiaires ne fragmentent jamais : ils détruisent le paquet trop grand et renvoient un ICMPv6 Packet Too Big (type 2) contenant le MTU du lien suivant."
 ],
 [
  "H4-4",
  "datagramme-ipv6-tete",
  "Une source envoie 3000 octets de données fragmentables sur un chemin de PMTU 1280 octets. En comptant l'en-tête IPv6 (40 o) et l'en-tête de fragmentation (8 o), quels sont les Fragment Offset (en unités de 8 octets) des 3 fragments ?",
  [
   "0, 1232 et 2464",
   "0, 155 et 310",
   "0, 160 et 320",
   "0, 154 et 308"
  ],
  "D",
  "Chaque fragment transporte au plus 1280 − 40 − 8 = 1232 octets de données (1232 ÷ 8 = 154). Les offsets en blocs de 8 octets valent donc 0, 154 et 308 (2464 ÷ 8)."
 ],
 [
  "H4-5",
  "datagramme-ipv6-tete",
  "Parmi ces caractéristiques des messages NDP (types 133 à 137), lesquelles sont vraies ?",
  [
   "Ce sont des messages ICMPv6 d'information (type ≥ 128).",
   "Ils sont émis avec un Hop Limit égal à 255 pour garantir qu'ils restent sur le lien local.",
   "Un Router Solicitation (RS) est envoyé à l'adresse ff02::1.",
   "La source d'un Router Advertisement (RA) est toujours une adresse lien-local."
  ],
  "ABD",
  "Les messages NDP (133 à 137) sont des messages d'information (≥ 128) émis avec Hop Limit = 255. Un RS cible ff02::2 (tous les routeurs) et un RA a toujours une source lien-local (fe80::...)."
 ],
 [
  "H4-6",
  "datagramme-ipv6-tete",
  "Dans un dump IPv6 commençant par « 60 00 00 00 00 20 3a ff ... » suivi à l'octet 41 de « 87 », quelles informations sont exactes ?",
  [
   "La taille totale du datagramme IPv6 est de 72 octets.",
   "Le protocole encapsulé est TCP.",
   "Le message est une Neighbor Solicitation (type 135) avec Hop Limit = 255.",
   "Il s'agit d'un message d'erreur ICMPv6."
  ],
  "AC",
  "0x0020 = 32 octets de charge utile, soit 40 + 32 = 72 octets au total. 0x3a = 58 (ICMPv6), 0xff = 255 (Hop Limit) et 0x87 = 135 (Neighbor Solicitation, message d'information)."
 ],
 [
  "H5-1",
  "routage-dynamique-rip",
  "Parmi les affirmations suivantes sur la classification des protocoles de routage dynamique, lesquelles sont exactes ?",
  [
   "OSPF est un IGP à état de liens.",
   "BGP est un IGP utilisé à l'intérieur d'un AS.",
   "RIP est un IGP à vecteur de distance.",
   "IS-IS est un protocole à vecteur de distance."
  ],
  "AC",
  "OSPF et IS-IS sont des IGP à état de liens, RIP est un IGP à vecteur de distance, et BGP est un EGP utilisé entre systèmes autonomes."
 ],
 [
  "H5-2",
  "routage-dynamique-rip",
  "Quelles caractéristiques s'appliquent à RIPv2 ?",
  [
   "Il utilise le nombre de sauts comme métrique, limité à 15 routeurs maximum.",
   "Il envoie ses mises à jour en multicast vers 224.0.0.9 dans UDP (port 520).",
   "Il tient compte du débit des liens pour choisir le meilleur chemin.",
   "Il ne prend pas en compte les masques de sous-réseau."
  ],
  "AB",
  "RIPv2 utilise le nombre de sauts (max 15), ignore le débit, prend en compte les masques et envoie ses mises à jour en multicast vers 224.0.0.9 dans UDP (port 520)."
 ],
 [
  "H5-3",
  "routage-dynamique-rip",
  "Avec le débit de référence OSPF par défaut (100 Mbit/s), quel est le coût d'un chemin traversant trois interfaces de sortie FastEthernet (100 Mbit/s) puis une interface de sortie série à 1544 kbit/s ?",
  [
   "67",
   "68",
   "128",
   "4"
  ],
  "A",
  "Chaque interface FastEthernet coûte 10⁸ / 10⁸ = 1 et l'interface série coûte la partie entière de 10⁸ / 1 544 000 = 64, soit 1 + 1 + 1 + 64 = 67."
 ],
 [
  "H5-4",
  "routage-dynamique-rip",
  "Concernant les messages et l'encapsulation d'OSPFv2, quelles propositions sont vraies ?",
  [
   "OSPF est encapsulé directement dans IP (protocole n° 89), sans TCP ni UDP.",
   "Les messages Hello (type 1) sont envoyés vers l'adresse multicast 224.0.0.5.",
   "Les messages Hello transportent l'ensemble de la topologie (LSA).",
   "Un message LSU (type 4) est acquitté par un LSAck (type 5)."
  ],
  "ABD",
  "OSPF passe directement dans IP (protocole 89), les Hello (type 1) visent 224.0.0.5 pour découvrir et maintenir les voisins, et les LSA sont transportés par les LSU (type 4), acquittés par LSAck (type 5)."
 ],
 [
  "H5-5",
  "routage-dynamique-rip",
  "Dans un grand AS configuré en OSPF, quelles propositions sont exactes ?",
  [
   "Toutes les zones doivent passer par la zone 0 (backbone) pour communiquer entre elles.",
   "Avec le débit de référence par défaut (100 Mbit/s), une interface GigabitEthernet et une interface FastEthernet ont le même coût (1).",
   "La commande auto-cost reference-bandwidth ne doit être configurée que sur les ABR.",
   "Les routeurs d'une même zone partagent la même LSDB."
  ],
  "ABD",
  "La zone 0 relie toutes les autres via les ABR, chaque zone partage une LSDB, et la référence 100 Mbit/s donne un coût de 1 à tout débit supérieur ou égal à 100 Mbit/s. auto-cost reference-bandwidth doit être identique sur tous les routeurs de l'AS."
 ],
 [
  "H5-6",
  "routage-dynamique-rip",
  "On veut activer OSPF (processus 1, zone 0) sur un routeur Cisco pour un réseau connecté 70.0.0.0/24 relié à des serveurs, sans envoyer de messages Hello vers ces serveurs. Quelles commandes conviennent ?",
  [
   "network 70.0.0.0 0.0.0.255 area 0",
   "network 70.0.0.0 255.255.255.0 area 0",
   "passive-interface fa4/0 (en supposant le réseau sur fa4/0)",
   "version 2"
  ],
  "AC",
  "OSPF attend un masque wildcard (0.0.0.255 pour /24, pas 255.255.255.0) et passive-interface empêche l'émission de Hello sur l'interface tout en annonçant le réseau. version 2 concerne RIP."
 ]
];

const QUESTIONS = RAW.map(([id, ch, q, opts, ok, ex]) => ({ id: String(id), ch, q, opts, ok: ok.split('').map((l) => 'ABCD'.indexOf(l)), ex }));

const STEPS = [
 {
  "id": "ethernet-avance-vlan",
  "icon": "",
  "title": "Ethernet avancé : VLAN, trunk 802.1Q, routage inter-VLAN,…",
  "min": 24,
  "anchor": "ethernet-avance-vlan",
  "recap": [
   "<b>1 VLAN = 1 domaine de broadcast = 1 sous-réseau IP</b> : un port access porte 1 VLAN (<code>show vlan brief</code>) et un trunk 802.1Q tague les trames sur 4 octets (VID sur 12 bits, <span class=\"math\">2<sup>12</sup> = 4 096</span> valeurs, <code>show interfaces trunk</code>), avec un VLAN natif inutilisé identique des deux côtés.",
   "<b>DTP</b> (Cisco) laisse le lien en access si les deux côtés sont en <code>dynamic auto</code> ; la bonne pratique consiste à forcer <code>switchport mode trunk</code> + <code>switchport nonegotiate</code> sur les liens inter-switchs et <code>switchport mode access</code> vers les PC.",
   "Le <b>routage inter-VLAN</b> se fait en <b>router-on-a-stick</b> (<span class=\"math\">≤ 50</span> VLAN : interface physique <code>no shutdown</code> + sous-interfaces <code>encapsulation dot1Q X</code> + IP passerelle, port switch en trunk) ou sur <b>MLS</b> (1 SVI <code>interface vlan X</code> par VLAN + <code>ip routing</code>, <code>no switchport</code> uniquement sur un port physique routé).",
   "<b>STP</b> évite les boucles de couche 2 en élisant le <b>root bridge</b> au plus petit BID (priorité puis MAC), puis 1 <b>root port</b> par switch non root selon la somme des coûts 802.1D (100 Mbit/s = <b>19</b>, 1 Gbit/s = <b>4</b>) et 1 <b>designated</b> par segment, en bloquant le reste.",
   "<b>PortFast</b> (saute listening et learning, <span class=\"math\">2 × 15 s</span>) et <b>BPDU guard</b> (passe en err-disabled si un BPDU arrive) s'activent uniquement sur les ports vers les équipements finaux, jamais entre switchs.",
   "<b>EtherChannel</b> agrège jusqu'à 8 liens identiques en 1 <code>port-channel</code> unique pour STP (LACP <code>active</code>/<code>passive</code> standard IEEE, PAgP <code>desirable</code>/<code>auto</code> Cisco) : <code>passive</code>/<code>passive</code> et <code>auto</code>/<code>auto</code> échouent, le trunk se configure sur <code>interface port-channel</code> et se vérifie avec <code>show etherchannel summary</code> (<code>Po1(SU)</code> et ports <code>(P)</code>)."
  ],
  "cards": [
   [
    "Quelle est la taille du champ VID dans un tag 802.1Q et comment s'écrivent les VLAN 10, 20 et 30 en hexadécimal ?",
    "Tag de 4 octets inséré après la MAC source. Le VID est codé sur 12 bits (4 096 valeurs possibles). VLAN 10 = 0x000a, VLAN 20 = 0x0014, VLAN 30 = 0x001e."
   ],
   [
    "En DTP, deux ports en mode dynamic auto forment-ils un trunk ? Quelle est la bonne pratique ?",
    "Non, le lien reste en static access car aucun switch n'initie la négociation. La bonne pratique est de forcer switchport mode trunk et d'ajouter switchport nonegotiate des deux côtés."
   ],
   [
    "Quelle est la différence de configuration entre le router-on-a-stick et un switch de couche 3 (MLS) ?",
    "Router-on-a-stick : 1 interface physique en trunk (activée par no shutdown) découpée en sous-interfaces (encapsulation dot1Q X + IP), adapté jusqu'à 50 VLAN. MLS : 1 SVI (interface vlan X + IP) par VLAN + commande ip routing, plus rapide mais plus cher."
   ],
   [
    "Comment STP élit-il le root bridge et quels sont les coûts IEEE 802.1D par défaut ?",
    "Le root bridge est le switch au plus petit BID (priorité puis adresse MAC). Coûts 802.1D : 10 Mbit/s = 100, FastEthernet (100 Mbit/s) = 19, GigabitEthernet (1 Gbit/s) = 4, 10 Gbit/s = 2."
   ],
   [
    "Où activer PortFast et BPDU guard, et quel est leur rôle ?",
    "Uniquement sur les ports reliés à des postes finaux (PC), jamais entre switchs. PortFast saute listening et learning (2 × 15 s) pour passer direct en forwarding ; BPDU guard désactive le port (err-disabled) s'il reçoit un BPDU."
   ],
   [
    "Quelles sont les différences entre LACP et PAgP en EtherChannel, et quelles combinaisons échouent ?",
    "LACP (IEEE 802.3ad, multi-constructeurs) utilise active/passive ; PAgP (Cisco) utilise desirable/auto. Les combinaisons passive/passive et auto/auto échouent ; il faut au moins un initiateur, et la configuration trunk s'applique sur interface port-channel."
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
  "id": "dhcp-nat",
  "icon": "",
  "title": "DHCP et NAT",
  "min": 29,
  "anchor": "dhcp-nat",
  "recap": [
   "<b>DHCP</b> (RFC 2131, <b>UDP</b> : serveur port 67, client port 68) fournit IP, masque, passerelle et DNS pour un bail (1 jour par défaut sur Cisco) via <b>DORA</b> : DISCOVER (broadcast depuis <code>0.0.0.0</code>) → OFFER → REQUEST → ACK (ou NAK) ; une adresse <code>169.254.x.x</code> (<b>APIPA</b>) indique un échec DHCP.",
   "<b>Renouvellement du bail</b> : option 58 à <span class=\"math\">T<sub>1</sub> = 0,5 × L</span> (REQUEST au serveur d'origine), puis option 59 à <span class=\"math\">T<sub>2</sub> = 0,875 × L</span> (REQUEST diffusé) ; sur Cisco, on configure <code>ip dhcp excluded-address</code>, <code>ip dhcp pool</code>, <code>network</code> et <code>default-router</code>, vérifiés par <code>show ip dhcp binding</code>.",
   "<b>Relai DHCP et sécurité</b> : les routeurs bloquent le broadcast, donc on place <code>ip helper-address</code> sur l'interface <b>côté clients</b> ; les deux attaques majeures sont <b>DHCP Starvation</b> (fausses MAC → pool vide, DoS) et <b>DHCP Spoofing</b> (serveur rogue → DoS, MITM ou faux DNS).",
   "<b>Adresses privées et NAT</b> : plages RFC 1918 (<code>10.0.0.0/8</code>, <code>172.16.0.0/12</code>, <code>192.168.0.0/16</code>) ; NAT statique (1↔1 permanent), NAT dynamique (1↔1 dans un pool) et <b>PAT / overload</b> (N privées ↔ 1 publique grâce au port source).",
   "<b>Fonctionnement du PAT</b> : à l'aller la <b>source</b> est traduite, au retour la <b>destination</b> ; le routeur garde le port d'origine s'il est libre et utilise le champ <b>Identifiant</b> pour ICMP (ping).",
   "<b>Configuration PAT</b> : sur Cisco, ACL avec <span class=\"math\">wildcard = 255.255.255.255 − masque</span>, <code>ip nat inside source list 1 interface &lt;publique&gt; overload</code>, marquage <code>ip nat inside</code> / <code>outside</code> et contrôle via <code>show ip nat translations</code> ; sous Linux, <code>iptables -t nat -A POSTROUTING -s ... -j MASQUERADE</code> ; pour exposer un serveur interne, on utilise le <b>PAT statique</b> (redirection de port)."
  ],
  "cards": [
   [
    "Quels sont les 4 messages DORA, les ports UDP de DHCP et la signification d'une adresse 169.254.x.x ?",
    "DISCOVER (client, broadcast depuis 0.0.0.0), OFFER (serveur), REQUEST (client), ACK (serveur, ou NAK en cas de refus). DHCP utilise UDP : port 67 côté serveur, port 68 côté client. Une adresse 169.254.x.x (APIPA) signale qu'aucun serveur DHCP n'a répondu."
   ],
   [
    "Comment fonctionne le renouvellement d'un bail DHCP (options 58 et 59) ?",
    "À T₁ = 50 % du bail (option 58), le client envoie un DHCPREQUEST au serveur d'origine. Sans réponse, à T₂ = 87,5 % (option 59), il diffuse un DHCPREQUEST en broadcast. Si le serveur renvoie DHCPNAK, le client recommence par un DHCPDISCOVER."
   ],
   [
    "Pourquoi utilise-t-on un relai DHCP et sur quelle interface Cisco le configure-t-on ?",
    "Les routeurs bloquent les broadcasts (donc les DHCPDISCOVER). On configure ip helper-address <IP du serveur DHCP> sur l'interface du routeur côté clients pour relayer les requêtes en unicast vers le serveur."
   ],
   [
    "Quelle est la différence entre DHCP Starvation et DHCP Spoofing ?",
    "DHCP Starvation : envoi massif de DHCPDISCOVER avec de fausses adresses MAC pour vider le pool (déni de service). DHCP Spoofing : un serveur DHCP non autorisé fournit de faux paramètres (DoS, man in the middle via fausse passerelle, ou redirection via faux DNS)."
   ],
   [
    "Comment distinguer NAT statique, NAT dynamique et PAT, et quelle adresse est traduite à l'aller et au retour ?",
    "NAT statique : 1 privée ↔ 1 publique permanente. NAT dynamique : 1 privée ↔ 1 publique prise dans un pool (non partagée simultanément). PAT (overload) : plusieurs privées partagent 1 publique grâce au port source. À l'aller la source est traduite, au retour la destination."
   ],
   [
    "Quelles sont les 3 étapes pour configurer le PAT sur un routeur Cisco ?",
    "1) ACL autorisant le réseau privé avec wildcard = 255.255.255.255 − masque (ex. /24 ⇒ 0.0.0.255). 2) ip nat inside source list 1 interface <publique> overload. 3) ip nat inside sur l'interface LAN et ip nat outside sur l'interface WAN. Vérification : show ip nat translations."
   ]
  ],
  "qs": [
   "D1",
   "D2",
   "D3",
   "D4",
   "D5",
   "D6",
   "A1",
   "A2",
   "A3",
   "A4",
   "A5",
   "W1",
   "H2-1",
   "H2-2",
   "H2-3",
   "H2-4",
   "H2-5",
   "H2-6"
  ]
 },
 {
  "id": "adressage-ipv6-ecriture",
  "icon": "",
  "title": "Adressage IPv6 : écriture, types d'adresses, EUI-64, DAD …",
  "min": 30,
  "anchor": "adressage-ipv6-ecriture",
  "recap": [
   "Une adresse IPv6 fait <b>128 bits</b> (8 mots de 16 bits en hexa, soit <span class=\"math\">2<sup>128</sup> ≈ 3,4 × 10<sup>38</sup></span> adresses) ; la forme canonique (RFC 5952) s'écrit en minuscules, sans zéros de tête, avec <code>::</code> utilisé <b>une seule fois</b> sur la plus longue suite de mots nuls (la plus à gauche si égalité).",
   "Il n'existe <b>pas de broadcast</b> en IPv6 (uniquement unicast, multicast, anycast) ; une adresse unicast associe un préfixe de <b>64 bits</b> et un ID d'interface de <b>64 bits</b> (EUI-64 modifié : insertion de <code>fffe</code> au milieu de la MAC et inversion du 7e bit, ou aléatoire avec les <i>privacy extensions</i>).",
   "Les préfixes clés à reconnaître sont le lien local <code>fe80::/64</code> (non routable), l'ULA <code>fc00::/7</code> (en <code>fd…</code>, privée), le multicast <code>ff00::/8</code> et les globales <code>2000::/3</code> (un <code>/48</code> offre <span class=\"math\">2<sup>16</sup> = 65 536</span> sous-réseaux <code>/64</code>).",
   "Dans une adresse multicast <code>ffXY::…</code>, <code>X</code> indique les flags (<code>T = 0</code> permanente IANA, <code>T = 1</code> temporaire) et <code>Y</code> la portée (<code>2</code> = lien local) ; <code>ff02::1</code> désigne tous les nœuds, <code>ff02::2</code> tous les routeurs, et la multicast sollicitée vaut <code>ff02::1:ff</code> + les <b>3 derniers octets</b> de l'unicast.",
   "Toute adresse unicast passe par la <b>DAD</b> (états tentative → préférée → dépréciée → invalide) via <b>NDP</b> (ICMPv6 : RS 133, RA 134, NS 135, NA 136) ; quel que soit le mode d'autoconfiguration (SLAAC, DHCPv6 sans ou avec état), la passerelle est toujours l'adresse <b>lien local source du RA</b>."
  ],
  "cards": [
   [
    "Quelles sont les règles de la forme canonique d'une adresse IPv6 (RFC 5952) ?",
    "Hexadécimal en minuscules, zéros non significatifs (à gauche) supprimés dans chaque mot, et remplacement par « :: » de la plus longue suite de mots nuls consécutifs (la plus à gauche en cas d'égalité, une seule fois maximum, jamais pour un seul mot nul)."
   ],
   [
    "Comment calculer l'ID d'interface EUI-64 modifié à partir d'une adresse MAC ?",
    "Couper la MAC (48 bits) après le 3e octet, insérer fffe au milieu, inverser le 7e bit en partant de la gauche du 1er octet (XOR 2 sur le 2e chiffre hexa), puis regrouper par mots de 16 bits."
   ],
   [
    "Comment reconnaître une adresse lien local, ULA, multicast et globale à son préfixe ?",
    "Lien local : commence par fe80 (fe80::/64, non routable). Locale unique (ULA) : commence par fd ou fc (fc00::/7, site/multi-sites). Multicast : commence par ff (ff00::/8). Globale : bloc 2000::/3 (commence par 2 ou 3, routable sur Internet)."
   ],
   [
    "Comment construire l'adresse multicast sollicitée d'une adresse unicast et à quoi sert-elle ?",
    "Préfixe ff02::1:ff00:0/104 suivi des 3 derniers octets (6 derniers chiffres hexa) de l'adresse unicast. Elle sert à la procédure DAD et à la résolution d'adresse (NS) sans solliciter tout le lien."
   ],
   [
    "Quels sont les 4 messages NDP (ICMPv6) et leurs numéros de type ?",
    "RS (Router Solicitation, type 133 / 0x85) vers ff02::2 ; RA (Router Advertisement, type 134 / 0x86) vers ff02::1 ; NS (Neighbor Solicitation, type 135 / 0x87) ; NA (Neighbor Advertisement, type 136 / 0x88)."
   ],
   [
    "Quelle différence entre SLAAC, DHCPv6 sans état et DHCPv6 avec état, et d'où vient la passerelle ?",
    "SLAAC (A=1) : le RA fournit tout. SLAAC + DHCPv6 sans état (A=1, O=1) : le RA fournit préfixe et passerelle, DHCPv6 complète (DNS). DHCPv6 avec état (M=1) : DHCPv6 fournit l'adresse et les options. Dans tous les cas, la passerelle est l'adresse lien local source du RA."
   ]
  ],
  "qs": [
   "V1",
   "V2",
   "V3",
   "V4",
   "V5",
   "V6",
   "V7",
   "W2",
   "W3",
   "W4",
   "W5",
   "W6",
   "H3-1",
   "H3-2",
   "H3-3",
   "H3-4",
   "H3-5",
   "H3-6"
  ]
 },
 {
  "id": "datagramme-ipv6-tete",
  "icon": "",
  "title": "Le datagramme IPv6 : en-tête, fragmentation, extensions e…",
  "min": 23,
  "anchor": "datagramme-ipv6-tete",
  "recap": [
   "L'en-tête IPv6 fait toujours <b>40 octets fixes</b> (8 champs) : <code>Flow Label</code> (20 bits) est nouveau, <code>Payload Length</code> exclut les 40 octets d'en-tête et <code>Next Header</code> (<code>58</code> ICMPv6, <code>6</code> TCP, <code>17</code> UDP) chaîne les extensions.",
   "Le <b>Header Checksum</b> est supprimé de l'en-tête IP : TCP, UDP (devenu obligatoire) et ICMPv6 calculent un checksum couvrant un <b>pseudo-en-tête IPv6</b> (Src, Dst, longueur, zéros, Next Header).",
   "Les routeurs IPv6 <b>ne fragmentent jamais</b> : si un paquet dépasse le MTU (minimum <span class=\"math\">1280 octets</span>), ils le détruisent et renvoient <b>ICMPv6 Packet Too Big</b> (type 2) pour le <b>PMTUd</b> ; seule la source fragmente via l'en-tête de fragmentation (offset en blocs de 8 octets, Identification sur 32 bits).",
   "<b>ICMPv6</b> (Next Header <code>58</code> / <code>0x3a</code>) réunit ICMP, ARP et IGMP : <span class=\"math\">Type &lt; 128</span> = erreurs (1 Unreachable, 2 Too Big, 3 Time Exceeded), <span class=\"math\">Type ≥ 128</span> = information (128/129 Echo, 133 à 137 NDP).",
   "<b>NDP</b> (Hop Limit <code>255</code>, Code <code>0</code>) gère la découverte des routeurs et <b>SLAAC</b> (RS → <code>ff02::2</code>, RA de source <code>fe80::</code> → <code>ff02::1</code>), la résolution d'adresses (NS → multicast sollicité, NA) et la <b>DAD</b> (NS de source <code>::</code> ; un NA en retour signale un doublon).",
   "Pour décoder un dump hexa IPv6 : quartet 1 = version <code>6</code>, octets 5-6 = <code>Payload Length</code>, octet 7 = <code>Next Header</code>, octet 8 = <code>Hop Limit</code>, puis <span class=\"math\">16 + 16 octets</span> d'adresses avant le 1<sup>er</sup> octet de données (Type ICMPv6 si <code>3a</code>)."
  ],
  "cards": [
   [
    "Quelle est la taille de l'en-tête IPv6 de base et quels sont ses 8 champs ?",
    "40 octets fixes : Version (4 bits), Traffic Class (8), Flow Label (20), Payload Length (16), Next Header (8), Hop Limit (8), adresse source (128) et adresse destination (128)."
   ],
   [
    "Quels champs IPv4 disparaissent en IPv6 et quel est le seul champ réellement nouveau ?",
    "Supprimés : IHL, Identification, Flags, Fragment Offset, Header Checksum et Options. Nouveau : Flow Label (20 bits)."
   ],
   [
    "Pourquoi le checksum UDP, optionnel en IPv4, devient-il obligatoire en IPv6 ?",
    "Parce que l'en-tête IPv6 n'a plus de Header Checksum : sans checksum UDP avec pseudo-en-tête, les adresses et la longueur ne seraient vérifiées par aucune couche."
   ],
   [
    "Que fait un routeur IPv6 face à un paquet plus grand que le MTU du lien suivant ?",
    "Il détruit le paquet (un routeur IPv6 ne fragmente jamais) et renvoie à la source un ICMPv6 Packet Too Big (type 2) contenant le MTU du lien suivant."
   ],
   [
    "Comment distinguer un message d'erreur d'un message d'information en ICMPv6 ?",
    "Bit de poids fort du champ Type : 0 à 127 = erreurs (1 Destination Unreachable, 2 Packet Too Big, 3 Time Exceeded) ; 128 à 255 = information (128/129 ping, 133 à 137 NDP)."
   ],
   [
    "Comment fonctionne la DAD (Duplicate Address Detection) avec NDP ?",
    "Source :: (non spécifiée), destination ff02::1:ffXX:XXXX (multicast sollicité de la cible), Target = adresse tentative. Si un NA revient (vers ff02::1), l'adresse est dupliquée et inutilisable."
   ]
  ],
  "qs": [
   "H4-1",
   "H4-2",
   "H4-3",
   "H4-4",
   "H4-5",
   "H4-6"
  ]
 },
 {
  "id": "routage-dynamique-rip",
  "icon": "",
  "title": "Routage dynamique : RIP (vecteur de distance) et OSPF (ét…",
  "min": 24,
  "anchor": "routage-dynamique-rip",
  "recap": [
   "Le <b>routage dynamique</b> met à jour automatiquement les tables de routage au sein d'un <b>AS</b> via un <b>IGP</b> (RIP, OSPF, IS-IS) et entre AS via un <b>EGP</b> (BGP).",
   "<b>RIP</b> (vecteur de distance) choisit le chemin au moindre <b>nombre de sauts</b> (max 15 routeurs), ignore le débit et diffuse toute sa table périodiquement (RIPv1 en broadcast <code>255.255.255.255</code> sans masques ; RIPv2 en multicast <code>224.0.0.9</code> avec masques, sur <b>UDP port 520</b>).",
   "<b>OSPF</b> (état de liens) construit une <b>LSDB</b> commune à chaque zone et applique <b>Dijkstra</b> (poids positifs) avec un coût d'interface <span class=\"math\">10<sup>8</sup> / D</span> (FastEthernet = 1, série 1544 kbit/s = 64), le coût d'un chemin étant la somme des interfaces de sortie.",
   "Pour distinguer les liens au-delà de 100 Mbit/s, on ajuste le débit de référence avec <code>auto-cost reference-bandwidth</code> (identique sur tous les routeurs) ; les grands AS sont découpés en <b>zones</b> reliées à la <b>zone 0</b> (backbone) par des <b>ABR</b>.",
   "Encapsulé directement dans <b>IP (protocole 89)</b> vers <code>224.0.0.5</code>, OSPF échange 5 types de messages : <b>Hello</b> (1), <b>DBD</b> (2), <b>LSR</b> (3), <b>LSU</b> (4, transporte les LSA) et <b>LSAck</b> (5).",
   "Sur Cisco, on configure OSPF via <code>router ospf 1</code> puis <code>network R W area 0</code> (avec masque <b>wildcard</b>) et <code>passive-interface</code> vers les hôtes ; <code>show ip route</code> affiche <code>O [110/coût]</code> pour OSPF et <code>R [120/sauts]</code> pour RIP."
  ],
  "cards": [
   [
    "Quelle différence entre IGP et EGP, et où classer RIP, OSPF et BGP ?",
    "Un IGP route à l'intérieur d'un système autonome (AS) : RIP (vecteur de distance) et OSPF (état de liens). Un EGP route entre AS : BGP."
   ],
   [
    "Comment calculer le coût OSPF d'une interface et d'un chemin ?",
    "Coût d'une interface = partie entière de 10⁸ / débit (bit/s) par défaut (FastEthernet = 1, série 1544 kbit/s = 64). Coût d'un chemin = somme des coûts des interfaces de sortie traversées, y compris celle vers le réseau destination."
   ],
   [
    "Quelles sont les différences entre RIPv1 et RIPv2 ?",
    "RIPv1 diffuse en broadcast (255.255.255.255) et ne gère pas les masques de sous-réseau. RIPv2 envoie en multicast (224.0.0.9) et prend en compte les masques."
   ],
   [
    "Quels sont les 5 types de messages OSPF et leur rôle ?",
    "1 Hello (découvrir et maintenir les voisins sur 224.0.0.5), 2 DBD (résumé de la LSDB), 3 LSR (demande d'état de lien), 4 LSU (envoi des LSA), 5 LSAck (accusé de réception d'un LSU)."
   ],
   [
    "Que signifie la ligne O 5.0.0.0/8 [110/67] via 1.0.0.2 dans show ip route ?",
    "Route apprise par OSPF (O) vers 5.0.0.0/8, distance administrative 110, coût OSPF 67, saut suivant 1.0.0.2."
   ],
   [
    "À quoi sert passive-interface en OSPF et quel wildcard utiliser pour un /24 ?",
    "passive-interface annonce le réseau sans émettre de messages Hello vers des hôtes ou serveurs. Pour un masque /24 (255.255.255.0), le wildcard vaut 0.0.0.255."
   ]
  ],
  "qs": [
   "H5-1",
   "H5-2",
   "H5-3",
   "H5-4",
   "H5-5",
   "H5-6"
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

const data = { key: "r306", title: "R3.06 Réseaux : DHCP, NAT, IPv6", QUESTIONS, STEPS, tips: {"semaine":["Refais les TP Packet Tracer (DHCP/NAT puis IPv6) en 20 min sans l'énoncé.","Refais le QCM d'entraînement IPv6 sur AMeTICE."],"qcm":["Pour développer une adresse, compte les groupes : il en faut 8.","SLAAC = routeur seul ; DHCPv6 sans état = DNS seulement ; la passerelle vient toujours du RA."]} };
if (typeof module !== 'undefined' && module.exports) module.exports = data;
else root.PARCOURS = data;
})(typeof window !== 'undefined' ? window : globalThis);
