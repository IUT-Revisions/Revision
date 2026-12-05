// TOEIC · anglais pour l'école d'ingénieur — données du parcours guidé (production orale/écrite + format Listening & Reading).
// Format d'une question : [id, chapitre, énoncé, [propositions], bonnes réponses (lettres), explication]. Plusieurs bonnes réponses possibles.
(function (root) {
'use strict';
const RAW = [
  // ---------------------------------------------------------------- 1. parler sans bloquer
  ['P1', 'oral', 'Tu ne trouves pas le mot « tournevis ». Quelle phrase te permet de continuer sans bloquer ?', ['The thing you use to turn screws.', 'A kind of tool for screws.', 'Tournevis.', 'I don\'t know.'], 'AB', 'Contourner le mot (« the thing you use to… », « a kind of… ») garde la conversation fluide. C\'est ce qu\'évaluent le TOEIC Speaking et les entretiens.'],
  ['P2', 'oral', '« J\'ai du mal à trouver mes mots en anglais. »', ['I struggle to find the right words in English.', 'I find it hard to find my words in English.', 'I have difficulties to find my words in English.', 'I have bad to find my words in English.'], 'AB', 'struggle to + verbe, find it hard to + verbe. « difficulties to » est un calque : on dit « have difficulty (in) finding ».'],
  ['P3', 'oral', '« Ça fait trois ans que j\'étudie l\'informatique. »', ['I study computer science since three years.', 'I have been studying computer science for three years.', 'I am studying computer science since three years.', 'I have studied computer science since three years.'], 'B', 'Action commencée dans le passé et toujours en cours : present perfect (continu) + for + durée. « since » s\'emploie avec un point de départ (since 2023).'],
  ['P4', 'oral', '« Je n\'ai pas l\'habitude de parler devant un public. »', ['I am not used to speaking in front of an audience.', 'I am not used to speak in front of an audience.', 'I don\'t use to speak in front of an audience.', 'I am not accustomed to speaking in front of an audience.'], 'AD', 'be used to / be accustomed to + V-ing (to est une préposition).'],
  ['P5', 'oral', '« Plus je pratique, plus je me sens à l\'aise. »', ['The more I practise, the more comfortable I feel.', 'More I practise, more I feel comfortable.', 'The more I practise, the more I feel comfortable.', 'Most I practise, most I feel comfortable.'], 'AC', 'Structure « The more…, the more… », avec « the » obligatoire.'],
  ['P6', 'oral', '« Ça ne sert à rien de s\'inquiéter. »', ['There is no point worrying.', 'It is no use worrying.', 'It serves nothing to worry.', 'There is no point in worrying.'], 'ABD', 'there is no point (in) + V-ing ; it is no use + V-ing. « serve nothing » est un calque.'],
  ['P7', 'oral', 'Pour donner ton avis à l\'oral de façon naturelle, quelles amorces conviennent ?', ['From my point of view,', 'As far as I am concerned,', 'According to me,', 'I would say that'], 'ABD', '« According to me » est une faute classique de francophone : according to s\'emploie pour citer quelqu\'un d\'autre (according to the report).'],
  ['P8', 'oral', 'Quel connecteur introduit une concession (« cela dit ») ?', ['That said,', 'Therefore,', 'Moreover,', 'For instance,'], 'A', 'That said / Having said that = cela dit. Therefore = donc, Moreover = de plus, For instance = par exemple.'],
  ['P9', 'oral', '« Je suis d\'accord avec toi dans une certaine mesure. »', ['I agree with you to a certain extent.', 'I am agree with you in a certain measure.', 'I agree with you up to a point.', 'I am agreed with you a little.'], 'AC', 'agree est un verbe : « I agree », jamais « I am agree ». to a certain extent / up to a point.'],
  ['P10', 'oral', '« Si j\'avais su, je serais venu plus tôt. »', ['If I had known, I would have come earlier.', 'If I would have known, I would have come earlier.', 'If I knew, I would come earlier.', 'Had I known, I would have come earlier.'], 'AD', 'Irréel du passé : if + past perfect, would have + participe passé. Jamais « would » après if. « Had I known » est la forme inversée, plus soutenue.'],
  ['P11', 'oral', '« Cela dépend de ce que tu veux faire plus tard. »', ['It depends on what you want to do later.', 'It depends of what you want to do later.', 'It depends what you want to do later on.', 'It is depending of what you want to do after.'], 'AC', 'depend ON (jamais « of »). À l\'oral, « it depends what… » sans on est aussi courant.'],
  ['P12', 'oral', 'En entretien, quelle phrase présente le mieux ton projet ?', ['My goal is to become a software engineer specialised in cybersecurity.', 'I would like to become an engineer in cybersecurity.', 'My objective it is to be engineer.', 'I want become engineer.'], 'AB', 'Article devant un métier (an engineer) et pas de pronom en double (« my objective it is »).'],

  // ---------------------------------------------------------------- 2. collocations et phrasal verbs
  ['C1', 'colloc', 'to ___ a decision', ['make', 'take', 'do', 'have'], 'AB', 'make a decision (US et UK) ; take a decision (surtout UK). Jamais « do ».'],
  ['C2', 'colloc', 'to ___ a deadline (la respecter)', ['meet', 'respect', 'reach', 'catch'], 'A', 'meet a deadline. « respect a deadline » est un calque du français.'],
  ['C3', 'colloc', 'to ___ a presentation', ['give', 'deliver', 'make', 'pass'], 'ABC', 'give / deliver / make a presentation. « pass » : calque de « passer ».'],
  ['C4', 'colloc', 'to ___ attention', ['pay', 'make', 'do', 'give'], 'A', 'pay attention (to).'],
  ['C5', 'colloc', 'to ___ progress', ['make', 'do', 'take', 'have'], 'A', 'make progress (indénombrable : pas de « a progress »).'],
  ['C6', 'colloc', 'to ___ a risk', ['take', 'run', 'make', 'do'], 'AB', 'take a risk / run a risk.'],
  ['C7', 'colloc', 'to ___ a meeting (l\'organiser et la tenir)', ['hold', 'make', 'do', 'pass'], 'A', 'hold a meeting. On peut aussi « arrange / schedule » une réunion.'],
  ['C8', 'colloc', 'a ___ increase in sales (très forte)', ['sharp', 'heavy', 'significant', 'tall'], 'AD', 'a sharp / significant / dramatic increase.'],
  ['C9', 'colloc', 'to ___ an exam (le réussir)', ['pass', 'succeed', 'take', 'sit'], 'A', 'pass an exam = réussir. take / sit an exam = passer (le présenter). « succeed an exam » est incorrect (succeed IN).'],
  ['C10', 'colloc', 'to ___ a mistake', ['make', 'do', 'have', 'commit'], 'A', 'make a mistake. On dit « commit a crime », pas une erreur.'],
  ['C11', 'colloc', 'to ___ an agreement', ['reach', 'come to', 'find', 'do'], 'AB', 'reach / come to an agreement.'],
  ['C12', 'colloc', 'to ___ research', ['do', 'carry out', 'make', 'conduct'], 'ABD', 'do / carry out / conduct research (indénombrable).'],
  ['V1', 'colloc', '« Je n\'arrive pas à comprendre pourquoi le code plante. » I can\'t ___ why the code crashes.', ['figure out', 'work out', 'find up', 'look after'], 'AB', 'figure out / work out = comprendre, trouver la solution.'],
  ['V2', 'colloc', '« Ils ont annulé la réunion. » They ___ the meeting.', ['called off', 'cancelled', 'called up', 'put on'], 'AB', 'call off = annuler. call up = appeler au téléphone.'],
  ['V3', 'colloc', '« Je reviens vers vous vendredi. » I\'ll ___ you on Friday.', ['get back to', 'come back at', 'return to', 'go back to'], 'A', 'get back to someone = revenir vers quelqu\'un (répondre).'],
  ['V4', 'colloc', '« Elle a eu une super idée. » She ___ a great idea.', ['came up with', 'came across', 'had', 'went for'], 'AC', 'come up with an idea = proposer, trouver. come across = tomber sur.'],
  ['V5', 'colloc', '« Nous devons réduire les coûts. » We must ___ costs.', ['cut down on', 'cut back on', 'cut off', 'cut out of'], 'AB', 'cut down on / cut back on = réduire. cut off = couper (une connexion).'],
  ['V6', 'colloc', '« Remplis ce formulaire. » Please ___ this form.', ['fill in', 'fill out', 'fill up', 'full in'], 'AB', 'fill in (UK) / fill out (US) un formulaire. fill up = remplir un réservoir.'],
  ['V7', 'colloc', '« On va examiner le problème. » We will ___ the issue.', ['look into', 'look for', 'look after', 'look up to'], 'A', 'look into = examiner. look for = chercher, look after = s\'occuper de, look up to = admirer.'],
  ['V8', 'colloc', '« Je ne supporte plus ce bruit. » I can\'t ___ this noise any more.', ['put up with', 'put off', 'stand', 'bear with'], 'AC', 'put up with = supporter, tolérer ; can\'t stand aussi. put off = reporter. bear with me = patientez.'],
  ['V9', 'colloc', '« Il a soulevé un point intéressant. » He ___ an interesting point.', ['brought up', 'raised', 'grew up', 'rose'], 'AB', 'bring up / raise a point. rise est intransitif (le soleil se lève).'],
  ['V10', 'colloc', '« Ils ont créé une start-up. » They ___ a start-up.', ['set up', 'founded', 'set off', 'built off'], 'AB', 'set up / found a company. set off = partir (en voyage).'],

  // ---------------------------------------------------------------- 3. le mot juste (vie pro et tech)
  ['W1', 'mot', 'Date limite à laquelle un travail doit être rendu :', ['deadline', 'dateline', 'term', 'limit date'], 'A', 'deadline. « dateline » = ligne de date d\'un article.'],
  ['W2', 'mot', 'Reporter une réunion à plus tard :', ['postpone', 'put off', 'report', 'delay'], 'ABD', 'postpone / put off / delay. Faux ami : « report » = faire un rapport, signaler.'],
  ['W3', 'mot', 'Les tâches d\'un stage (« mes missions ») :', ['my duties', 'my responsibilities', 'my missions', 'my tasks'], 'ABD', 'En anglais pro, « missions » se dit rarement pour un poste : duties, responsibilities, tasks.'],
  ['W4', 'mot', 'Travailler en télétravail :', ['work remotely', 'work from home', 'work in remote', 'do home office'], 'AB', 'work remotely / work from home (WFH). « in remote » et « home office » (au sens télétravail) sont des calques.'],
  ['W5', 'mot', 'Faisable, réaliste :', ['feasible', 'doable', 'possible to make', 'realisable'], 'AB', 'feasible / doable / workable. « realisable » s\'emploie surtout pour des actifs financiers.'],
  ['W6', 'mot', 'Un candidat à un poste :', ['an applicant', 'a candidate', 'a postulant', 'a postulator'], 'AB', 'applicant / candidate. « postuler » = apply for a job.'],
  ['W7', 'mot', 'Faux ami : « actually » veut dire…', ['en fait', 'actuellement', 'en réalité', 'à présent'], 'AC', 'actually = en fait, en réalité. « actuellement » = currently, at the moment.'],
  ['W8', 'mot', 'Faux ami : « eventually » veut dire…', ['finalement, au bout du compte', 'éventuellement', 'peut-être', 'un jour'], 'A', 'eventually = finalement. « éventuellement » = possibly, if necessary.'],
  ['W9', 'mot', 'Faux ami : « a library » est…', ['une bibliothèque', 'une librairie', 'une bibliothèque logicielle', 'un libraire'], 'AC', 'library = bibliothèque (y compris de code). Librairie = bookshop.'],
  ['W10', 'mot', 'Le point qui ralentit tout un processus :', ['bottleneck', 'deadlock', 'backlog', 'overhead'], 'A', 'bottleneck = goulot d\'étranglement. deadlock = interblocage, backlog = tâches en attente, overhead = surcoût.'],
  ['W11', 'mot', 'Les avantages en plus du salaire (mutuelle, tickets resto…) :', ['benefits', 'perks', 'advantages in nature', 'bonus'], 'AB', 'benefits / perks. Une prime = a bonus (c\'est de l\'argent).'],
  ['W12', 'mot', 'Lancer une nouvelle application sur le marché :', ['launch', 'release', 'roll out', 'throw'], 'ABC', 'launch / release / roll out. « throw » = lancer un objet.'],

  // ---------------------------------------------------------------- 4. Part 5 : grammaire
  ['G1', 'part5', 'The new software will be installed ------- all computers next Monday.', ['on', 'at', 'in', 'by'], 'A', 'install something ON a computer.'],
  ['G2', 'part5', 'Ms. Lee asked that all reports ------- before Friday.', ['be submitted', 'are submitted', 'submit', 'will submit'], 'A', 'Après ask / request / require that : base verbale (subjonctif), ici au passif : be submitted.'],
  ['G3', 'part5', 'The team completed the task very -------.', ['quickly', 'quick', 'quickness', 'quicker'], 'A', 'Un adverbe modifie le verbe completed.'],
  ['G4', 'part5', '------- the heavy traffic, the delivery arrived on time.', ['Despite', 'In spite of', 'Although', 'However'], 'AB', 'Despite / In spite of + nom. Although + sujet + verbe. However = cependant (adverbe).'],
  ['G5', 'part5', 'If we ------- the contract earlier, we would have saved money.', ['had signed', 'signed', 'have signed', 'would sign'], 'A', 'Irréel du passé : if + past perfect.'],
  ['G6', 'part5', 'We look forward to ------- from you soon.', ['hearing', 'hear', 'heard', 'be heard'], 'A', 'look forward to + V-ing.'],
  ['G7', 'part5', 'The technician ------- the server by the time the engineers arrived.', ['had repaired', 'repaired', 'has repaired', 'repairs'], 'A', 'Action terminée avant une autre action passée : past perfect.'],
  ['G8', 'part5', 'Each of the candidates ------- a short presentation.', ['gives', 'give', 'are giving', 'have given'], 'A', 'Each (of) + verbe au singulier.'],
  ['G9', 'part5', 'The instructions were so ------- that nobody could follow them.', ['confusing', 'confused', 'confusion', 'confuse'], 'A', '-ing : ce qui provoque l\'effet (déroutantes). -ed : la personne qui le ressent (I was confused).'],
  ['G10', 'part5', 'Sales are ------- higher than expected this quarter.', ['much', 'far', 'very', 'many'], 'AB', 'Renforcer un comparatif : much / far / a lot + comparatif. Jamais « very higher ».'],
  ['G11', 'part5', 'Neither the director ------- her assistant was available.', ['nor', 'or', 'and', 'but'], 'A', 'neither … nor.'],
  ['G12', 'part5', 'The training has been postponed ------- further notice.', ['until', 'by', 'since', 'for'], 'A', 'until further notice = jusqu\'à nouvel ordre.'],
  ['G13', 'part5', 'Please send the documents ------- Friday at the latest.', ['by', 'until', 'since', 'during'], 'A', 'by = au plus tard (échéance). until = jusqu\'à (durée qui continue).'],
  ['G14', 'part5', 'The firm is looking for a highly ------- engineer.', ['qualified', 'qualify', 'qualification', 'qualifying'], 'A', 'Adjectif devant le nom : qualified.'],
  ['G15', 'part5', 'Ms. Garcia is the person ------- you should contact about refunds.', ['whom', 'who', 'which', 'whose'], 'AB', 'Pronom relatif complément pour une personne : whom (soutenu) ou who (courant). which = choses.'],
  ['G16', 'part5', 'The project was completed ------- budget.', ['under', 'below', 'down', 'beneath'], 'A', 'Expression figée : under budget, over budget.'],
  ['G17', 'part5', 'All employees are ------- to attend the safety training.', ['required', 'requiring', 'requirement', 'require'], 'A', 'be required to = être obligé de.'],
  ['G18', 'part5', 'I ------- in Marseille since 2023.', ['have lived', 'have been living', 'live', 'am living'], 'AB', 'since + point de départ, action qui dure : present perfect (simple ou continu).'],

  // ---------------------------------------------------------------- 5. Part 2 : question-réponse
  ['Q1', 'part2', 'Tu entends : « When is the report due? » Quelle réponse est logique ?', ['By the end of the week.', 'Yes, it was very long.', 'In the meeting room.'], 'A', 'When → un moment. Les réponses oui/non ne vont jamais avec une question en Wh-.'],
  ['Q2', 'part2', 'Tu entends : « Who\'s in charge of the new project? »', ['Ms. Martin from the IT department.', 'Yes, I charged my phone.', 'It costs two thousand euros.'], 'A', 'Who → une personne. Piège classique : le même mot (charge) avec un autre sens.'],
  ['Q3', 'part2', 'Tu entends : « Should we take a taxi or walk to the conference? »', ['It\'s only ten minutes on foot.', 'Yes, we should.', 'The conference was interesting.'], 'A', 'Question alternative (or) : jamais yes/no. La bonne réponse est souvent indirecte.'],
  ['Q4', 'part2', 'Tu entends : « Who\'s going to lead the training session? »', ['It hasn\'t been decided yet.', 'On the second floor.', 'The train leaves at six.'], 'A', '« Je ne sais pas / pas encore décidé » est très souvent la bonne réponse au TOEIC.'],
  ['Q5', 'part2', 'Tu entends : « The client called while you were out. »', ['Did they leave a message?', 'I\'m calling them out.', 'Yes, I was in.'], 'A', 'Affirmation : la bonne réponse est une réaction logique, souvent une question.'],
  ['Q6', 'part2', 'Tu entends : « Haven\'t you finished the slides yet? »', ['I\'m working on the last one.', 'They slid on the floor.', 'No, it was a present.'], 'A', 'Question négative : on répond sur le fond. Piège sonore slides / slid.'],
  ['Q7', 'part2', 'Tu entends : « Would you like me to send you the file? »', ['That would be great, thanks.', 'I filed it yesterday.', 'It\'s a big file.'], 'A', 'Offre (Would you like me to…) : accepter ou refuser poliment.'],
  ['Q8', 'part2', 'Tu entends : « How often do you update the software? »', ['About once a month.', 'Since 2020.', 'It\'s very soft.'], 'A', 'How often → une fréquence.'],

  // ---------------------------------------------------------------- 6. Parts 6 et 7 : lecture
  ['R1', 'lecture', 'Texte : « Our office will move to the fourth floor next week. The move ---(1)--- on Saturday so that work is not interrupted. » Que mettre en (1) ?', ['will take place', 'takes place', 'took place', 'has taken place'], 'AB', 'Événement futur annoncé : will take place. Le présent simple est aussi possible pour un programme officiel.'],
  ['R2', 'lecture', 'Texte : « Employees are asked to pack their belongings ---(2)--- Friday afternoon. » Que mettre en (2) ?', ['by', 'until', 'since', 'during'], 'A', 'by Friday = au plus tard vendredi.'],
  ['R3', 'lecture', 'Texte : « Boxes will be provided by the facilities team. ---(3)--- If you have questions, contact Tom. » Quelle phrase s\'insère en (3) ?', ['Please label each box with your name.', 'The building was renovated in 1990.', 'Our company was founded ten years ago.', 'Tom has worked here for a long time.'], 'A', 'Phrase à insérer : elle doit prolonger l\'idée juste avant (les cartons).'],
  ['R4', 'lecture', 'Annonce : « Knowledge of JavaScript and SQL is required; experience with cloud services is a plus. » Qu\'est-ce qui est facultatif ?', ['L\'expérience du cloud', 'JavaScript', 'SQL', 'Rien'], 'A', '« a plus » = un atout, pas une exigence.'],
  ['R5', 'lecture', 'Annonce : « The position offers flexible hours and two days of remote work per week. » Que propose le poste ?', ['Des horaires souples', 'Deux jours de télétravail par semaine', 'Une voiture de fonction', 'Un logement'], 'AB', 'Seuls les horaires souples et le télétravail sont cités. Au TOEIC, ne déduis rien qui n\'est pas écrit.'],
  ['R6', 'lecture', 'E-mail : « Could you update the figures before Thursday\'s board meeting? I\'ll be out of the office tomorrow, but I can review the final version on Wednesday evening. » Quand l\'autrice relira-t-elle la version finale ?', ['Mercredi soir', 'Demain', 'Jeudi', 'Avant la réunion de jeudi matin seulement'], 'A', 'Repère la phrase exacte : « on Wednesday evening ». Les autres dates sont des leurres présents dans le texte.'],
  ['R7', 'lecture', 'E-mail : « Thank you for your recent purchase. To activate your free warranty, register your product on our website within 30 days. » Pourquoi l\'e-mail a-t-il été envoyé ?', ['Pour expliquer comment activer une garantie', 'Pour annoncer une hausse de prix', 'Pour demander un retour du produit', 'Pour proposer un emploi'], 'A', 'Question « why was the e-mail sent » : l\'objectif est en général dans les deux premières phrases.'],
  ['R8', 'lecture', 'Stratégie Part 7 : que faire en premier ?', ['Lire les questions, puis chercher les passages utiles dans le texte', 'Lire tout le texte deux fois', 'Traduire le texte mot à mot', 'Commencer par la dernière question'], 'A', 'Lire les questions d\'abord fait gagner beaucoup de temps : 75 min pour 100 questions de lecture.'],

  // ---------------------------------------------------------------- 7. écrire un e-mail pro
  ['E1', 'ecrit', 'Pour terminer un e-mail formel en attendant une réponse :', ['I look forward to hearing from you.', 'I look forward to hear from you.', 'Waiting for your answer.', 'Hoping to read you soon.'], 'A', 'look forward to + V-ing. « Hoping to read you » est un calque.'],
  ['E2', 'ecrit', 'Pour répondre à un e-mail reçu :', ['Thank you for your e-mail.', 'Further to your e-mail,', 'I answer to your e-mail.', 'Following your mail of yesterday,'], 'ABD', 'On « answer an e-mail » (sans to) ou « reply to an e-mail ». Further to / Following sont formels et corrects.'],
  ['E3', 'ecrit', 'Pour demander poliment un document :', ['Could you please send me the document?', 'I would be grateful if you could send me the document.', 'Send me the document.', 'You must send me the document.'], 'AB', 'Could you please… / I would be grateful if you could… Les impératifs sonnent sec à l\'écrit.'],
  ['E4', 'ecrit', 'Formule d\'appel quand on ne connaît pas le nom du destinataire :', ['Dear Sir or Madam,', 'Dear Hiring Manager,', 'Hello you,', 'Dear Mister,'], 'AB', 'Dear Sir or Madam / Dear Hiring Manager. « Dear Mister » sans nom est incorrect.'],
  ['E5', 'ecrit', 'Pour joindre un fichier :', ['Please find attached my CV.', 'I have attached my CV.', 'You will find in attachment my CV.', 'Attached is my CV.'], 'ABD', '« in attachment » est un calque. Please find attached… / I have attached… / Attached is…'],
  ['E6', 'ecrit', 'Pour structurer un avis (opinion essay), quel enchaînement est le plus clair ?', ['Position → 2 raisons avec un exemple → conclusion', 'Exemple → conclusion → position', 'Liste de mots-clés', 'Une seule longue phrase'], 'A', 'TOEIC Writing : position claire dès l\'introduction, arguments soutenus par des exemples, conclusion qui reprend la position.'],
  ['E7', 'ecrit', 'Ponctuation anglaise : laquelle est correcte ?', ['I have two questions: when and where?', 'I have two questions : when and where ?', 'I have two questions ; when and where ?', 'I have two questions: when and where ?'], 'A', 'Pas d\'espace avant : ; ? ! en anglais.'],
  ['E8', 'ecrit', 'Majuscules obligatoires en anglais :', ['les jours (Monday)', 'les mois (March)', 'les nationalités (French)', 'les saisons (summer)'], 'ABC', 'Jours, mois, nationalités et langues prennent une majuscule. Les saisons non.'],
];
const QUESTIONS = RAW.map(([id, ch, q, opts, ok, ex]) => ({ id: String(id), ch, q, opts, ok: ok.split('').map((l) => 'ABCD'.indexOf(l)), ex }));
const ids = (p) => QUESTIONS.filter((q) => q.id.startsWith(p) && /\d$/.test(q.id) && q.id.replace(/\d+$/, '') === p).map((q) => q.id);
const STEPS = [
  {
    id: 'oral', icon: '', title: 'Parler sans bloquer', min: 8, star: true, anchor: 'oral',
    recap: [
      'Le mot ne vient pas : <b>contourne-le</b> (« the thing you use to… », « a kind of… », « it\'s like a… but… »). Ne t\'arrête jamais plus de 3 secondes.',
      'Gagne du temps sans silence : « That\'s a good question. », « Let me think. », « What I mean is… ».',
      'Structure en 4 temps : <b>avis</b> (I would say that…) → <b>raison</b> (The main reason is…) → <b>exemple</b> (For instance, when I…) → <b>conclusion</b> (That\'s why…).',
      'Pièges de francophone : <b>I agree</b> (pas I am agree), <b>depend on</b>, <b>since</b> + date / <b>for</b> + durée, <b>according to me</b> n\'existe pas.',
    ],
    cards: [
      ['« Je ne sais pas comment on dit, mais c\'est l\'outil pour visser. »', 'I don\'t know the word, but it\'s the tool you use to turn screws.'],
      ['« Ce que je veux dire, c\'est que… »', 'What I mean is that…'],
      ['« Laisse-moi réfléchir une seconde. »', 'Let me think for a second.'],
      ['« La raison principale, c\'est que… »', 'The main reason is that…'],
      ['« Par exemple, l\'an dernier, j\'ai… »', 'For instance, last year I…'],
      ['« Cela dit, il y a un inconvénient. »', 'That said, there is one drawback.'],
      ['« J\'ai été chargé de la partie base de données. »', 'I was in charge of the database part.'],
      ['« Avec le recul, j\'aurais dû… »', 'Looking back, I should have…'],
    ],
    qs: ids('P'),
  },
  {
    id: 'colloc', icon: '', title: 'Collocations et phrasal verbs', min: 8, star: true, anchor: 'colloc',
    recap: [
      '<b>make</b> : a decision, a mistake, progress, an effort. <b>do</b> : research, homework, business, your best.',
      '<b>meet</b> a deadline, <b>hold</b> a meeting, <b>give</b> a presentation, <b>pay</b> attention, <b>take</b> a risk, <b>reach</b> an agreement.',
      'Phrasal verbs du travail : <b>figure out</b>, <b>get back to</b>, <b>come up with</b>, <b>look into</b>, <b>call off</b>, <b>set up</b>, <b>put off</b>, <b>cut down on</b>.',
    ],
    cards: [
      ['respecter une échéance', 'meet a deadline'],
      ['prendre une décision', 'make (take) a decision'],
      ['faire des progrès', 'make progress'],
      ['mener une étude', 'carry out (do) research'],
      ['revenir vers quelqu\'un', 'get back to someone'],
      ['trouver une idée', 'come up with an idea'],
      ['annuler', 'call off'],
      ['examiner un problème', 'look into an issue'],
    ],
    qs: [...ids('C'), ...ids('V')],
  },
  {
    id: 'mot', icon: '', title: 'Le mot juste et les faux amis', min: 6, anchor: 'mot',
    recap: [
      'Faux amis : <b>actually</b> = en fait, <b>eventually</b> = finalement, <b>library</b> = bibliothèque, <b>to report</b> = signaler, <b>sensible</b> = raisonnable.',
      'Stage et emploi : <b>duties / responsibilities</b> (pas missions), <b>apply for</b> a job, an <b>applicant</b>, <b>work remotely</b>, <b>benefits</b>.',
      'Tech : <b>bottleneck</b>, <b>release / roll out</b>, <b>feasible</b>, <b>deadlock</b>, <b>backlog</b>.',
    ],
    cards: [
      ['actuellement', 'currently / at the moment'],
      ['éventuellement', 'possibly / if necessary'],
      ['postuler à un stage', 'apply for an internship'],
      ['télétravailler', 'work remotely / work from home'],
      ['mes missions pendant le stage', 'my duties / my responsibilities'],
      ['reporter une réunion', 'postpone / put off a meeting'],
    ],
    qs: ids('W'),
  },
  {
    id: 'part5', icon: '', title: 'Part 5 : phrases incomplètes', min: 8, star: true, anchor: 'format',
    recap: [
      'Regarde d\'abord <b>les 4 propositions</b> : même racine (quick / quickly…) = question de <b>nature de mot</b>, à trancher en 5 secondes sans lire toute la phrase.',
      'Après <b>to</b> préposition (look forward to, be used to) : <b>V-ing</b>. Après <b>ask / require that</b> : base verbale.',
      '<b>by</b> = au plus tard, <b>until</b> = jusqu\'à. <b>since</b> + point de départ, <b>for</b> + durée. <b>Despite</b> + nom, <b>although</b> + phrase.',
      'Vise <b>20 à 30 secondes</b> par question pour garder du temps pour la Part 7.',
    ],
    cards: [],
    qs: ids('G'),
  },
  {
    id: 'part2', icon: '', title: 'Part 2 : question-réponse', min: 4, anchor: 'format',
    recap: [
      'Écoute le <b>premier mot</b> : When, Where, Who, Why, How often décident du type de réponse.',
      'Piège n° 1 : la réponse qui <b>répète un mot</b> ou un son de la question est presque toujours fausse.',
      'Une question en Wh- ou avec <b>or</b> n\'accepte jamais yes/no. « I\'m not sure » / « It hasn\'t been decided » sont souvent justes.',
    ],
    cards: [],
    qs: ids('Q'),
  },
  {
    id: 'lecture', icon: '', title: 'Parts 6 et 7 : lecture', min: 6, anchor: 'format',
    recap: [
      'Part 6 : un trou sur quatre est une <b>phrase entière</b> à insérer : elle doit prolonger l\'idée d\'avant et préparer celle d\'après.',
      'Part 7 : lis <b>les questions d\'abord</b>, puis cherche les mots-clés dans le texte. Les leurres reprennent des mots du texte.',
      'Une question « NOT mentioned » se règle par élimination.',
    ],
    cards: [],
    qs: ids('R'),
  },
  {
    id: 'ecrit', icon: '', title: 'Écrire un e-mail ou un avis', min: 6, anchor: 'ecrit',
    recap: [
      'E-mail : <b>objet</b> clair → <b>Dear…,</b> → raison de l\'e-mail → demande précise → <b>I look forward to hearing from you.</b> → <b>Best regards,</b>',
      'Avis : <b>In my opinion,…</b> → 2 raisons (<b>Firstly / Moreover</b>) avec un exemple → <b>All things considered,…</b>',
      'Pas d\'espace avant <b>: ; ? !</b>. Majuscules aux jours, mois, nationalités.',
    ],
    cards: [
      ['« Je vous écris au sujet de… »', 'I am writing regarding… / I am writing about…'],
      ['« Pourriez-vous m\'indiquer vos disponibilités ? »', 'Could you let me know your availability?'],
      ['« Vous trouverez mon CV en pièce jointe. »', 'Please find my CV attached.'],
      ['« Dans l\'attente de votre réponse… »', 'I look forward to hearing from you.'],
    ],
    qs: ids('E'),
  },
  { id: 'exam', icon: '', title: 'Examen blanc', min: 12, exam: 20, recap: [], cards: [] },
  { id: 'fin', icon: '', title: 'Carnet d\'erreurs et routine', min: 3, final: true, recap: [], cards: [] },
];
const data = { key: 'toeic', title: 'TOEIC · anglais', QUESTIONS, STEPS, tips: {
  semaine: ['Chaque jour, 2 minutes de « Défi oral » (en haut de la page) : parle à voix haute, même seul.', 'Refais tes erreurs plutôt que tout le parcours.', 'Lis un article tech en anglais et note 3 collocations.'],
  qcm: ['Part 5 : regarde les propositions avant la phrase.', 'Part 7 : lis les questions avant le texte, ne reste jamais bloqué sur une question.'],
} };
if (typeof module !== 'undefined' && module.exports) module.exports = data;
else root.PARCOURS = data;
})(typeof window !== 'undefined' ? window : globalThis);
