// R3.11 Droit du numérique — parcours guidé (récap → cartes → quiz → examen blanc → carnet d'erreurs).
// Les questions sont construites à partir de la banque window.BANK (donnees.js) : QCM, cas pratiques et vrai/faux.
// Chaque visite tire une nouvelle sélection de questions par étape ; les identifiants sont stables (hachage du texte)
// pour que le carnet d'erreurs survive aux mises à jour de la banque.
(function (root) {
  'use strict';
  const B = root.BANK;
  if (!B) return;

  const hash = (s) => { let x = 5381; for (let i = 0; i < s.length; i++) x = ((x << 5) + x + s.charCodeAt(i)) >>> 0; return x.toString(36); };
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const SAL = /licenci|démission|preavis|préavis|rupture|discrimin|CPF|formation|faute|PSE|libert|sécurité au travail|faute inexcusable|religi|vie privée|déconnexion|indemnit|prud|reclassement|CSP|expression/i;

  // étape d'une question du thème « travail » : contrat de travail (séance 4) ou protection / rupture (séance 5)
  const stepOf = (t, text) => (t === 'travail' ? (SAL.test(text) ? 'salarie' : 'travail') : t);

  const QUESTIONS = [];
  const add = (t, q, opts, ok, ex) => { const id = 'd' + hash(q + '|' + opts.join('|')); QUESTIONS.push({ id, ch: stepOf(t, q + ' ' + opts[ok[0]]), q, opts, ok, ex: ex || '' }); };
  for (const x of B.QUIZ || []) if (x.choices && x.choices.length >= 2) add(x.t, x.q, x.choices.slice(0, 4), [0], x.ex);
  for (const x of B.CASES || []) if (x.choices && x.choices.length >= 2) add(x.t, `${x.c} — ${x.q}`, x.choices.slice(0, 4), [0], x.ex);
  for (const x of B.VRAIFAUX || []) add(x.t, `Vrai ou faux ? ${x.s}`, ['Vrai', 'Faux'], [x.v ? 0 : 1], x.ex);

  const pick = (ch, n) => shuffle(QUESTIONS.filter((q) => q.ch === ch).map((q) => q.id)).slice(0, n);

  const STEPS = [
    {
      id: 'contrats', icon: '📜', title: 'Le droit des contrats', min: 14, anchor: 'contrats',
      recap: [
        'Pourparlers libres mais <b>bonne foi</b> obligatoire (<b>art. 1112</b>) : rupture fautive → frais engagés remboursés, <b>jamais</b> le gain manqué ni la perte de chance. Devoir d\'information : <b>art. 1112-1</b>.',
        'Avant-contrats : <b>pacte de préférence</b> (art. 1123, seul le promettant est engagé), <b>promesse unilatérale</b> (art. 1124, option du bénéficiaire, indemnité d\'immobilisation facultative), promesse synallagmatique (les deux engagés).',
        'Validité (<b>art. 1128</b>) : <b>consentement</b> non vicié (erreur, <b>dol</b>, violence), <b>capacité</b>, <b>contenu licite et certain</b> (art. 1162-1163).',
        'Sanction : <b>nullité</b> rétroactive. <b>Relative</b> (intérêt privé : vices, incapacité, seule la victime agit) ou <b>absolue</b> (ordre public). Délai <b>5 ans</b> à partir de la découverte, de la fin de la violence ou de la majorité.',
        'Clauses : prix déterminé ou déterminable (contrat-cadre, art. 1164), <b>imprévision</b> (art. 1195), <b>réserve de propriété</b>, <b>clause pénale</b> (art. 1231-5).',
        'Effets : <b>force obligatoire</b> (art. 1103) et <b>effet relatif</b> (art. 1199 : le client agit contre son cocontractant, pas contre le sous-traitant). Stipulation pour autrui : stipulant, promettant, bénéficiaire (art. 1205).',
      ],
      cards: [
        ['Que peut obtenir la victime d\'une rupture fautive des pourparlers ?', 'Le remboursement du préjudice subi (frais engagés), jamais le gain manqué ni la perte de chance (art. 1112 al. 2).'],
        ['Les 3 conditions de validité d\'un contrat ?', 'Consentement libre et éclairé, capacité de contracter, contenu licite et certain (art. 1128).'],
        ['Différence entre erreur et dol ?', 'L\'erreur est spontanée ; le dol est une erreur provoquée par des manœuvres, mensonges ou une dissimulation intentionnelle.'],
        ['Nullité relative ou absolue ?', 'Relative : protège un intérêt privé (vices, incapacité), seule la victime agit. Absolue : intérêt général (contenu illicite), toute personne intéressée agit.'],
        ['Délai pour agir en nullité ?', '5 ans à compter de la découverte (erreur, dol), de la fin de la violence, ou de la majorité pour un mineur.'],
        ['Qui est engagé dans une promesse unilatérale ?', 'Le promettant seulement, pendant le délai ; le bénéficiaire a une option libre.'],
      ],
    },
    {
      id: 'numerique', icon: '💻', title: 'Les contrats du numérique', min: 14, anchor: 'numerique',
      recap: [
        'Preuve : l\'écrit électronique vaut le papier si l\'<b>auteur est identifié</b> et l\'<b>intégrité garantie</b> (<b>art. 1366</b>). Signature électronique <b>qualifiée</b> = fiabilité présumée (<b>art. 1367</b>, eIDAS).',
        'Lettre recommandée électronique : même valeur que la LRAR via un prestataire qualifié ; pour un consommateur, <b>accord préalable</b>.',
        'B2C : information précontractuelle (prix TTC, identité), bouton « commande avec obligation de paiement », <b>double clic</b> (<b>art. 1127-2</b>), accusé de réception, archivage <b>10 ans dès 120 €</b>.',
        'Rétractation : <b>14 jours</b> à réception, sans motif (<b>L221-18</b>) ; exception contenus numériques avec accord exprès + renonciation (<b>L221-28</b>). Conformité et <b>mises à jour</b> (L224-25-1).',
        'B2B : confidentialité, indexation sur un <b>indice lié à l\'activité</b> (Syntec, jamais le niveau général des prix), hébergeur à responsabilité limitée, <b>réversibilité</b> et Data Act.',
      ],
      cards: [
        ['Les 2 conditions de l\'art. 1366 ?', 'Identification de l\'auteur et garantie de l\'intégrité du document.'],
        ['Que garantit l\'art. 1127-2 ?', 'Le double clic : vérifier la commande et le prix total, corriger les erreurs, puis confirmer.'],
        ['Délai de rétractation d\'un achat en ligne ?', '14 jours à compter de la réception du bien (L221-18).'],
        ['Quand faut-il archiver un contrat électronique ?', 'Commande d\'au moins 120 € : archivage 10 ans, accessible au client.'],
        ['Rôle de la clause de réversibilité ?', 'Permettre au client de récupérer ses données et configurations en fin de contrat cloud.'],
      ],
    },
    {
      id: 'rgpd', icon: '🔐', title: 'Protection des personnes & RGPD', min: 15, anchor: 'rgpd',
      recap: [
        'RGPD applicable depuis le <b>25 mai 2018</b>, y compris aux organismes hors UE qui traitent des données de personnes dans l\'UE.',
        'Droits : information (art. 13-14), <b>consentement opt-in</b> (art. 7 : cases décochées), accès (15), rectification (16), <b>effacement</b> (17, anonymiser si conservation légale), portabilité (20), opposition (21).',
        'Obligations : <b>privacy by design / by default</b> (art. 25), registre (30), sécurité (32 : hacher les mots de passe), <b>violation notifiée en 72 h</b> (33-34), AIPD (35), DPO.',
        'CNIL : missions préventive et curative ; amendes jusqu\'à <b>20 M€ ou 4 %</b> du CA mondial.',
        'Salariés : minimisation, surveillance <b>proportionnée</b> (pas de keylogger), fichiers « personnels » protégés. Usurpation d\'identité numérique : 1 an et 15 000 € (art. 226-4-1 C. pénal).',
      ],
      cards: [
        ['Une case pré-cochée pour transmettre des données à des partenaires : quel problème ?', 'Consentement non valable : il doit être un acte positif (art. 7) → cases décochées par défaut.'],
        ['Délai de notification d\'une fuite de données à la CNIL ?', '72 heures (art. 33), et information des personnes si risque élevé (art. 34).'],
        ['Effacement demandé mais factures à conserver ?', 'Conserver le strict nécessaire et anonymiser irréversiblement le reste (art. 17).'],
        ['Privacy by design vs by default ?', 'Design : protection pensée dès la conception. Default : réglage le plus protecteur sans action de l\'utilisateur.'],
        ['Amende maximale RGPD ?', '20 M€ ou 4 % du chiffre d\'affaires annuel mondial (le plus élevé).'],
      ],
    },
    {
      id: 'ia', icon: '🤖', title: 'Le règlement européen sur l\'IA', min: 10, anchor: 'ia',
      recap: [
        'AI Act (règlement (UE) 2024/1689) : il <b>complète</b> le RGPD et classe les IA par <b>niveau de risque</b>.',
        '<b>Inacceptable</b> (interdit) : notation sociale, manipulation subliminale, identification biométrique de masse en temps réel, émotions au travail et à l\'école.',
        '<b>Élevé</b> (autorisé sous conditions) : tri de CV, crédit, notation d\'examens, infrastructures critiques → données sans biais, journalisation, <b>contrôle humain</b>.',
        '<b>Transparence</b> : dire qu\'on parle à une IA, marquer les contenus générés. <b>Minimal</b> : anti-spam, jeux.',
        'Clean Data Pipeline : scraping respectant les oppositions → assainissement (regex, NER) → filtrage (doublons, biais) → traçabilité → déploiement (anti-fuite, watermarking).',
      ],
      cards: [
        ['Citez 3 pratiques interdites par l\'AI Act.', 'Notation sociale, manipulation subliminale, reconnaissance des émotions au travail ou à l\'école (et identification biométrique de masse en temps réel).'],
        ['Un tri automatique de CV : quel niveau de risque ?', 'Risque élevé : gouvernance des données, traçabilité, supervision humaine.'],
        ['Obligations d\'une IA générative ?', 'Transparence : informer l\'utilisateur et marquer (watermarking) les contenus générés.'],
        ['Qu\'est-ce qu\'un garde-fou (guardrail) ?', 'Un filtre en sortie qui empêche le modèle de divulguer des données sensibles ou illicites.'],
      ],
    },
    {
      id: 'travail', icon: '📝', title: 'Le contrat de travail (séance 4)', min: 15, anchor: 'travail',
      recap: [
        'Contrat de travail = prestation + rémunération + <b>lien de subordination</b> (ordres, contrôle, sanction). Le juge peut <b>requalifier</b> une fausse prestation indépendante.',
        '<b>CDI</b> : forme normale, écrit non obligatoire à temps plein mais information écrite. <b>CDD</b> : motif légal, jamais un emploi permanent, écrit sous 2 jours ouvrables, 18 mois, 2 renouvellements ; sans écrit → CDI.',
        '<b>Intérim</b> : 3 acteurs, contrat de mission + contrat de mise à disposition.',
        '<b>Essai</b> : 2 / 3 / 4 mois (cadres), renouvelable une fois si accord de branche + clause + accord du salarié.',
        'Clauses : <b>mobilité</b> (zone précise), <b>non-concurrence</b> (5 conditions dont contrepartie financière), <b>confidentialité</b>. Élément essentiel modifié = accord du salarié. Transfert : <b>L1224-1</b>.',
      ],
      cards: [
        ['Ce qui distingue un salarié d\'un indépendant ?', 'Le lien de subordination juridique.'],
        ['CDD « pour l\'activité normale et permanente » : conséquence ?', 'Motif illicite → requalification en CDI.'],
        ['Période d\'essai maximale d\'un cadre ?', '4 mois, renouvelable une fois (8 mois au total) sous conditions.'],
        ['Les 5 conditions de la non-concurrence ?', 'Intérêt légitime, limitée dans le temps, dans l\'espace, adaptée au poste, contrepartie financière.'],
        ['Mobilité « dans tout établissement futur » ?', 'Nulle : la zone doit être précisément définie dès la signature.'],
      ],
    },
    {
      id: 'salarie', icon: '🛡️', title: 'Protection du salarié et rupture (séance 5)', min: 15, anchor: 'salarie',
      recap: [
        'Protection : pas de <b>discrimination</b> (L1132-1), vie privée, secret des correspondances, déconnexion, <b>liberté d\'expression sauf abus</b>, restrictions justifiées et proportionnées (L1121-1).',
        'Sécurité : obligation de l\'employeur, risques psychosociaux, <b>faute inexcusable</b>. Formation : adaptation au poste, plan de développement des compétences, CPF.',
        'Démission : volonté claire et non équivoque. Licenciement : cause réelle et sérieuse (faute grave, lourde ; motif non fautif ; motif économique), procédure convocation → entretien → lettre motivée.',
        'Préavis : 1 mois (6 mois à 2 ans), 2 mois (2 ans et plus). Indemnité dès 8 mois : 1/4 de mois par année jusqu\'à 10 ans, 1/3 au-delà.',
        'Économique collectif : CSE, <b>PSE</b> si ≥ 10 licenciements dans une entreprise ≥ 50. <b>Rupture conventionnelle</b> (CDI) : 15 jours de rétractation, homologation DDETS.',
      ],
      cards: [
        ['Critiques vives sans abus d\'un salarié : licenciement possible ?', 'Non : la liberté d\'expression ne se sanctionne qu\'en cas d\'abus (injure, diffamation).'],
        ['Faute grave vs faute lourde ?', 'Grave : maintien impossible, ni préavis ni indemnité. Lourde : en plus, intention de nuire.'],
        ['Indemnité légale pour 4 ans à 2 400 € ?', '1/4 × 2 400 × 4 = 2 400 €.'],
        ['Les étapes du licenciement pour motif personnel ?', 'Convocation à entretien préalable, entretien (assistance possible), lettre de licenciement motivée.'],
        ['Rupture conventionnelle en CDD ?', 'Impossible : réservée au CDI.'],
      ],
    },
    { id: 'exam', icon: '🎯', title: 'Examen blanc', min: 15, exam: 25, recap: [], cards: [] },
    { id: 'fin', icon: '🏁', title: 'Carnet d\'erreurs & avant le contrôle', min: 3, final: true, recap: [], cards: [] },
  ];
  for (const s of STEPS) if (!s.exam && !s.final) s.qs = pick(s.id, 10);

  root.PARCOURS = {
    key: 'r311', title: 'R3.11 Droit du numérique', QUESTIONS, STEPS,
    tips: {
      semaine: [
        'Refais 2 ou 3 <a href="#cas-rediges">cas pratiques rédigés</a> <b>sur papier</b> : problème juridique → règle (article) → application aux faits → conclusion.',
        'Relis la <a href="#corrections">liste des corrections</a> : les pièges des notes de cours.',
        'Apprends les chiffres : 14 jours, 120 € / 10 ans, 72 h, 20 M€ / 4 %, 2 / 3 / 4 mois, 18 mois, 1 / 2 mois de préavis.',
      ],
      qcm: [
        'Lis toutes les propositions : plusieurs peuvent sembler justes, une seule colle exactement à l\'article.',
        'Dans un cas, repère d\'abord le thème (vice ? clause ? RGPD ? contrat de travail ?) puis la règle.',
      ],
    },
  };
})(typeof window !== 'undefined' ? window : globalThis);
