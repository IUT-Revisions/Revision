// R3.08 Probabilités — données du parcours guidé (BUT2 · S3). Alimenté depuis BUT2 Révision Hub le 2026-12-05.
// Format d'une question : [id, chapitre, énoncé, [propositions], bonnes réponses (lettres), explication]. Plusieurs bonnes réponses possibles.
(function (root) {
'use strict';
const RAW = [
 [
  "B1",
  "vocabulaire-ensembles-definition",
  "P(A | B) = ?",
  [
   "P(A ∩ B) / P(B)",
   "P(A) × P(B)",
   "P(B | A)",
   "P(A) + P(B)"
  ],
  "A",
  "Bayes : P(A | B) = P(B | A) P(A) / P(B)."
 ],
 [
  "B2",
  "probabilites-conditionnelles-bayes",
  "A et B sont indépendants si…",
  [
   "P(A ∩ B) = P(A) × P(B)",
   "P(A | B) = P(A)",
   "A ∩ B = ∅",
   "P(A) = P(B)"
  ],
  "AB",
  "Piège : des événements incompatibles (A ∩ B = ∅) de probabilités non nulles ne sont jamais indépendants."
 ],
 [
  "B3",
  "lois-discretes-classiques",
  "X suit une loi binomiale B(n, p)",
  [
   "E(X) = np",
   "V(X) = np(1 − p)",
   "E(X) = p",
   "V(X) = np"
  ],
  "AB",
  "n épreuves de Bernoulli indépendantes de même paramètre p."
 ],
 [
  "B4",
  "lois-discretes-classiques",
  "Loi de Poisson de paramètre λ",
  [
   "E(X) = λ",
   "V(X) = λ",
   "V(X) = λ²",
   "E(X) = 1/λ"
  ],
  "AB",
  "1/λ = espérance de la loi exponentielle (continue)."
 ],
 [
  "B5",
  "variables-aleatoires-continues",
  "Loi normale : proportion des valeurs dans [μ − 2σ ; μ + 2σ] ?",
  [
   "≈ 95 %",
   "≈ 68 %",
   "≈ 99,7 %",
   "50 %"
  ],
  "A",
  "Règle 68 – 95 – 99,7 pour 1, 2 et 3 écarts-types."
 ],
 [
  "B6",
  "variables-aleatoires-discretes",
  "Le théorème central limite dit que…",
  [
   "la somme (ou la moyenne) de nombreuses variables indépendantes de même loi suit à peu près une loi normale",
   "toute variable aléatoire est normale",
   "la moyenne converge vers 0",
   "la variance est toujours 1"
  ],
  "A",
  "D'où l'usage de la loi normale pour les intervalles de confiance."
 ],
 [
  "B7",
  "variables-aleatoires-continues",
  "Loi uniforme continue sur [a ; b]",
  [
   "E(X) = (a + b)/2",
   "V(X) = (b − a)²/12",
   "densité 1/(b − a) sur l'intervalle",
   "V(X) = (b − a)/2"
  ],
  "ABC",
  "Densité f(x) = 1/(b − a) sur [a ; b], E(X) = (a + b)/2 (milieu) et V(X) = (b − a)²/12 : (b − a)/2 n’est pas la variance."
 ],
 [
  "B8",
  "variables-aleatoires-continues",
  "Loi exponentielle de paramètre λ",
  [
   "E(X) = 1/λ",
   "P(X > t) = e^(−λt)",
   "elle est sans mémoire",
   "E(X) = λ"
  ],
  "ABC",
  "Sans mémoire : P(X > s + t | X > s) = P(X > t). Durées de vie, temps d'attente."
 ],
 [
  "B9",
  "introduction-aux-chaines",
  "Chaîne de Markov : matrice de transition",
  [
   "la somme de chaque ligne vaut 1",
   "le coefficient (i, j) = P(passer de i à j)",
   "la somme de chaque colonne vaut 1",
   "l'état suivant dépend de tout le passé"
  ],
  "AB",
  "Propriété de Markov : le futur ne dépend que de l'état présent."
 ],
 [
  "B10",
  "theoremes-asymptotiques",
  "Loi des grands nombres",
  [
   "la moyenne empirique converge vers l'espérance",
   "plus n est grand, plus la fréquence approche la probabilité",
   "les résultats « se compensent » à court terme",
   "la variance de la moyenne augmente avec n"
  ],
  "AB",
  "Ce n'est pas « la chance tourne » : chaque tirage reste indépendant."
 ],
 [
  "H1-1",
  "vocabulaire-ensembles-definition",
  "Un serveur traite 3 requêtes. On note A₁, A₂, A₃ les événements « la requête i aboutit ». Quelles écritures représentent l'événement « au moins une requête échoue » ?",
  [
   "Ā₁ ∪ Ā₂ ∪ Ā₃",
   "Ω \\ (A₁ ∩ A₂ ∩ A₃)",
   "Ā₁ ∩ Ā₂ ∩ Ā₃",
   "Ω \\ (A₁ ∪ A₂ ∪ A₃)"
  ],
  "AB",
  "« Au moins une échoue » s'écrit Ā₁ ∪ Ā₂ ∪ Ā₃ (A). Par les lois de De Morgan, c'est le contraire de « toutes aboutissent » (A₁ ∩ A₂ ∩ A₃), donc Ω \\ (A₁ ∩ A₂ ∩ A₃) (B). Les choix C et D (égaux entre eux par De Morgan) signifient « aucune n'aboutit », c'est-à-dire « toutes échouent »."
 ],
 [
  "H1-2",
  "probabilites-conditionnelles-bayes",
  "On donne P(A) = 0,5, P(B) = 0,4 et P(A ∩ B) = 0,2. Quelles affirmations sont vraies ?",
  [
   "P(A ∪ B) = 0,9",
   "P(Ā ∩ B̄) = 0,3",
   "P(A ∩ B̄) = 0,3",
   "A et B sont incompatibles"
  ],
  "BC",
  "P(A ∪ B) = 0,5 + 0,4 − 0,2 = 0,7 et non 0,9 (A faux). Par De Morgan, P(Ā ∩ B̄) = 1 − P(A ∪ B) = 0,3 (B vrai). P(A ∩ B̄) = P(A) − P(A ∩ B) = 0,5 − 0,2 = 0,3 (C vrai). Comme P(A ∩ B) = 0,2 ≠ 0, A et B ne sont pas incompatibles (D faux)."
 ],
 [
  "H1-3",
  "vocabulaire-ensembles-definition",
  "On lance deux fois une pièce équilibrée. Quelles affirmations sont vraies ?",
  [
   "Sur Ω = {PP, PF, FP, FF}, les 4 issues sont équiprobables de probabilité 1/4",
   "Sur Ω' = {0, 1, 2} (nombre de Pile), les 3 issues sont équiprobables de probabilité 1/3",
   "La probabilité d'obtenir exactement un Pile vaut 1/2",
   "Le contraire de « obtenir au moins un Pile » est « obtenir exactement un Face »"
  ],
  "AC",
  "Dans Ω = {PP, PF, FP, FF}, les 4 issues sont symétriques donc équiprobables de probabilité 1/4 (A vrai). Dans Ω' = {0, 1, 2}, P({1}) = P({PF, FP}) = 1/2 ≠ 1/3 (B faux, C vrai). Le contraire de « au moins un Pile » est « aucun Pile », soit {FF} (D faux)."
 ],
 [
  "H1-4",
  "theoremes-asymptotiques",
  "On sait que P(A) = 0,6 et P(B) = 0,7. Que peut-on affirmer ?",
  [
   "A et B ne peuvent pas être incompatibles",
   "P(A ∩ B) ≥ 0,3",
   "P(A ∩ B) ≤ 0,6",
   "P(A ∪ B) = 1,3"
  ],
  "ABC",
  "Si A et B étaient incompatibles, P(A ∪ B) = 0,6 + 0,7 = 1,3 > 1, ce qui est impossible (A vrai, D faux). Comme P(A ∪ B) ≤ 1, on a P(A ∩ B) = P(A) + P(B) − P(A ∪ B) ≥ 1,3 − 1 = 0,3 (B vrai). De plus A ∩ B ⊂ A, donc P(A ∩ B) ≤ P(A) = 0,6 (C vrai)."
 ],
 [
  "H1-5",
  "vocabulaire-ensembles-definition",
  "Un dé à 6 faces est truqué de sorte que P({k}) = c × k pour k ∈ {1, 2, 3, 4, 5, 6}. Quelles affirmations sont vraies ?",
  [
   "c = 1/21",
   "c = 1/6",
   "P(obtenir un nombre pair) = 4/7",
   "P(obtenir au moins 5) = 1/3"
  ],
  "AC",
  "La somme des probabilités vaut c × (1 + 2 + 3 + 4 + 5 + 6) = 21c = 1, donc c = 1/21 (A vrai, B faux). P(pair) = (2 + 4 + 6)/21 = 12/21 = 4/7 (C vrai). P(≥ 5) = (5 + 6)/21 = 11/21 ≠ 1/3 (D faux)."
 ],
 [
  "H1-6",
  "theoremes-asymptotiques",
  "On définit sur ℕ* les nombres pₙ = c × (1/3)ⁿ pour n ≥ 1. Quelles affirmations sont vraies ?",
  [
   "Pour définir une probabilité, il faut c = 2",
   "Pour définir une probabilité, il faut c = 2/3",
   "Avec la bonne constante c, P({n ≥ 3}) = 1/9",
   "On peut définir une probabilité équiprobable sur ℕ*"
  ],
  "AC",
  "Sur ℕ*, ∑_{n ≥ 1} (1/3)ⁿ = (1/3) / (1 − 1/3) = 1/2, donc c = 2 (A vrai, B faux : piège d'indice de départ à n = 0). P({n ≥ 3}) = 2 × (1/3)³ / (2/3) = 1/9 (C vrai). Il n'existe aucune probabilité équiprobable sur un ensemble infini dénombrable (D faux)."
 ],
 [
  "H2-1",
  "equiprobabilite-denombrement",
  "Une urne contient 10 boules numérotées de 1 à 10. On en tire 3. Parmi les affirmations suivantes, lesquelles sont vraies ?",
  [
   "Si on tire les 3 boules successivement avec remise, il y a 10³ = 1 000 résultats possibles.",
   "Si on tire les 3 boules successivement sans remise, il y a C(10, 3) = 120 résultats possibles.",
   "Si on tire les 3 boules simultanément, il y a C(10, 3) = 120 résultats possibles.",
   "Si on tire les 3 boules successivement sans remise, il y a A₁₀³ = 720 résultats possibles."
  ],
  "ACD",
  "A vraie : ordre + répétition donne des p-listes, 10³ = 1 000. B fausse : successif sans remise = ordre sans répétition (arrangements, pas combinaisons). C vraie : simultané = partie à 3 éléments, C(10, 3) = 120. D vraie : A₁₀³ = 10 × 9 × 8 = 720."
 ],
 [
  "H2-2",
  "probabilites-conditionnelles-bayes",
  "Soit n ≥ 2 et 1 ≤ p ≤ n − 1 des entiers. Quelles égalités sont toujours vraies ?",
  [
   "C(n, p) = C(n, n − p)",
   "C(n, p) = C(n − 1, p − 1) + C(n − 1, p)",
   "C(n, 2) = n² / 2",
   "∑ (de k = 0 à n) C(n, k) = 2ⁿ"
  ],
  "ABD",
  "A vraie (symétrie : choisir les p pris revient à choisir les n − p laissés). B vraie (relation de Pascal). C fausse : C(n, 2) = n(n − 1) / 2 (pour n = 4, C(4, 2) = 6 ≠ 8). D vraie (nombre total de parties de E, ou binôme avec a = b = 1)."
 ],
 [
  "H2-3",
  "equiprobabilite-denombrement",
  "On lance deux dés équilibrés à 6 faces. Quelles affirmations sont vraies ?",
  [
   "L'univers équiprobable des couples ordonnés a pour cardinal 36.",
   "La probabilité d'obtenir une somme égale à 7 vaut 1/11.",
   "La probabilité d'obtenir une somme égale à 7 vaut 1/6.",
   "La probabilité d'obtenir deux résultats différents vaut 5/6."
  ],
  "ACD",
  "A vraie : Ω = {1, …, 6}² contient 6 × 6 = 36 couples équiprobables. B fausse : les 11 sommes de 2 à 12 ne sont pas équiprobables. C vraie : 6 couples donnent une somme de 7, soit 6/36 = 1/6. D vraie : 6 × 5 = 30 couples ont deux résultats différents, soit 30/36 = 5/6."
 ],
 [
  "H2-4",
  "equiprobabilite-denombrement",
  "Combien d'anagrammes distinctes possède le mot ANANAS (6 lettres : trois A, deux N, un S) ?",
  [
   "6! = 720",
   "6! / (3! × 2!) = 60",
   "6! / 3! = 120",
   "C(6, 3) = 20"
  ],
  "B",
  "On divise les 6! permutations par les permutations des lettres identiques : 3! pour les trois A et 2! pour les deux N, d'où 6! / (3! × 2!) = 720 / 12 = 60."
 ],
 [
  "H2-5",
  "equiprobabilite-denombrement",
  "Une urne contient 5 boules rouges et 3 boules noires. On tire simultanément 3 boules. Quelle est la probabilité d'obtenir exactement 2 boules rouges ?",
  [
   "C(5, 2) × C(3, 1) / C(8, 3) = 15/28",
   "C(5, 2) / C(8, 3) = 5/28",
   "(5/8)² × (3/8) = 75/512",
   "3 × (5/8)² × (3/8) = 225/512"
  ],
  "A",
  "Tirage simultané : card Ω = C(8, 3) = 56. On choisit 2 rouges parmi 5 et 1 noire parmi 3 : C(5, 2) × C(3, 1) = 10 × 3 = 30. Donc P = 30/56 = 15/28. (225/512 correspond au tirage successif avec remise.)"
 ],
 [
  "H2-6",
  "equiprobabilite-denombrement",
  "Parmi les dénombrements suivants, lesquels sont exacts ?",
  [
   "Le nombre de façons d'asseoir 6 personnes autour d'une table ronde (à rotation près) vaut 5! = 120.",
   "Le nombre de façons de ranger 4 cahiers de maths et 3 de physique (tous différents) regroupés par matière vaut 2! × 4! × 3! = 288.",
   "Pour former un comité de 4 personnes parmi 6 femmes et 5 hommes avec au moins 2 femmes, le calcul C(6, 2) × C(9, 2) = 540 est exact.",
   "Pour asseoir 5 garçons et 3 filles en ligne sans deux filles voisines, il y a 5! × A₆³ = 14 400 placements."
  ],
  "ABD",
  "A vraie : autour d'une table ronde, (n − 1)! = 5! = 120. B vraie : 2 blocs à ordonner (2!), puis l'intérieur (4! × 3!) = 288. C fausse : C(6, 2) × C(9, 2) surcompte les comités à 3 ou 4 femmes (le vrai résultat par cas disjoints est 265). D vraie : technique des trous, 5! pour les garçons puis A₆³ pour placer les 3 filles dans 6 trous, soit 120 × 120 = 14 400."
 ],
 [
  "H3-1",
  "probabilites-conditionnelles-bayes",
  "Soient A et B deux événements indépendants avec P(A) = 0,4 et P(B) = 0,5. Coche toutes les affirmations vraies.",
  [
   "P(A ∩ B) = 0,2",
   "P(A ∪ B) = 0,9",
   "P_B(A) = 0,4",
   "P(Ā ∩ B̄) = 0,3"
  ],
  "ACD",
  "Par indépendance, P(A ∩ B) = 0,4 × 0,5 = 0,2 et P_B(A) = P(A) = 0,4. De plus Ā et B̄ sont indépendants, donc P(Ā ∩ B̄) = 0,6 × 0,5 = 0,3. En revanche P(A ∪ B) = 0,4 + 0,5 − 0,2 = 0,7."
 ],
 [
  "H3-2",
  "probabilites-conditionnelles-bayes",
  "Les événements considérés ont tous des probabilités non nulles. Coche toutes les affirmations vraies.",
  [
   "Si A et B sont incompatibles, ils ne sont pas indépendants.",
   "Si A, B, C sont indépendants deux à deux, alors P(A ∩ B ∩ C) = P(A) × P(B) × P(C).",
   "Si A et B sont indépendants, alors Ā et B sont indépendants.",
   "P_B(A) + P_B̄(A) = 1."
  ],
  "AC",
  "Si A et B sont incompatibles avec probabilités non nulles, P(A ∩ B) = 0 ≠ P(A) × P(B) (A vrai). L'indépendance se transmet aux complémentaires (C vrai). L'indépendance deux à deux ne suffit pas pour la mutuelle (B faux). C'est P_B(A) + P_B(Ā) qui vaut 1, pas P_B(A) + P_B̄(A) (D faux)."
 ],
 [
  "H3-3",
  "equiprobabilite-denombrement",
  "Une urne contient 3 boules rouges et 2 blanches. On tire successivement 2 boules sans remise (R₁ = 1re boule rouge, R₂ = 2e boule rouge). Coche toutes les affirmations vraies.",
  [
   "P(R₁ ∩ R₂) = 3/10",
   "P_R₁(R₂) = 3/5",
   "P(R₂) = 3/5",
   "R₁ et R₂ sont indépendants"
  ],
  "AC",
  "On a P(R₁ ∩ R₂) = (3/5) × (2/4) = 6/20 = 3/10 et P(R₂) = (3/5) × (2/4) + (2/5) × (3/4) = 12/20 = 3/5. Comme le tirage est sans remise, P_R₁(R₂) = 2/4 = 1/2 ≠ P(R₂), donc R₁ et R₂ ne sont pas indépendants."
 ],
 [
  "H3-4",
  "equiprobabilite-denombrement",
  "Trois machines produisent respectivement 50 %, 30 % et 20 % des pièces (M₁, M₂, M₃), avec des taux de défaut de 2 %, 3 % et 5 % (D = pièce défectueuse). Coche toutes les affirmations vraies.",
  [
   "P(D) = 0,029",
   "P_D(M₃) = 10/29",
   "P_M₃(D) = 10/29",
   "P(M₃ ∩ D) = 0,05"
  ],
  "AB",
  "D'après les probabilités totales, P(D) = 0,5 × 0,02 + 0,3 × 0,03 + 0,2 × 0,05 = 0,029. Par Bayes, P_D(M₃) = P(M₃ ∩ D) / P(D) = 0,010 / 0,029 = 10/29. En revanche, P_M₃(D) = 0,05 et P(M₃ ∩ D) = 0,01."
 ],
 [
  "H3-5",
  "probabilites-conditionnelles-bayes",
  "Pour une maladie M et un test positif T, coche toutes les affirmations exactes sur le vocabulaire du test médical.",
  [
   "La sensibilité est P_T(M)",
   "Le taux de faux positifs est P_M̄(T)",
   "La valeur prédictive positive est P_T(M)",
   "La spécificité est P_M(T̄)"
  ],
  "BC",
  "La sensibilité est P_M(T), la spécificité est P_M̄(T̄), le taux de faux positifs est P_M̄(T) = 1 − spécificité, et la valeur prédictive positive (calculée par Bayes) est P_T(M)."
 ],
 [
  "H3-6",
  "probabilites-conditionnelles-bayes",
  "Un composant tombe en panne avec probabilité 0,1, indépendamment des autres. On considère un système de 3 composants. Quelle est la probabilité qu'au moins un composant tombe en panne ?",
  [
   "0,3",
   "0,001",
   "0,271",
   "0,729"
  ],
  "C",
  "Par passage au complémentaire et indépendance : P(au moins une panne) = 1 − P(aucune panne) = 1 − 0,9³ = 1 − 0,729 = 0,271."
 ],
 [
  "H4-1",
  "variables-aleatoires-discretes",
  "Une variable aléatoire X a pour loi : P(X = 0) = 0,1 ; P(X = 1) = 0,3 ; P(X = 2) = p ; P(X = 3) = 0,2. On note F sa fonction de répartition. Quelles affirmations sont vraies ?",
  [
   "p = 0,4",
   "F(1) = 0,3",
   "F(1,5) = 0,4",
   "P(1 < X ≤ 3) = 0,6"
  ],
  "ACD",
  "La somme des probabilités vaut 1 donc p = 1 − 0,6 = 0,4 (A vraie). F(1) = P(X = 0) + P(X = 1) = 0,4 et non 0,3 (B fausse). Comme F est constante sur [1 ; 2[, F(1,5) = F(1) = 0,4 (C vraie). Enfin P(1 < X ≤ 3) = F(3) − F(1) = 1 − 0,4 = 0,6 (D vraie)."
 ],
 [
  "H4-2",
  "theoremes-asymptotiques",
  "Soit X une variable aléatoire avec E(X) = 2 et V(X) = 3. On pose Y = −2X + 5. Quelles affirmations sont vraies ?",
  [
   "E(Y) = 1",
   "V(Y) = 12",
   "E(X²) = 7",
   "σ(Y) = −2√3"
  ],
  "ABC",
  "Par linéarité, E(Y) = −2 × 2 + 5 = 1 (A vraie). Pour la variance, V(−2X + 5) = (−2)² × V(X) = 4 × 3 = 12 (B vraie). Par König-Huygens, E(X²) = V(X) + E(X)² = 3 + 4 = 7 (C vraie). Un écart-type est toujours positif : σ(Y) = |−2|√3 = 2√3 (D fausse)."
 ],
 [
  "H4-3",
  "vocabulaire-ensembles-definition",
  "On lance deux dés équilibrés et on note S la somme des deux faces. Quelles affirmations sont vraies ?",
  [
   "S(Ω) contient 11 valeurs, de 2 à 12",
   "Toutes les valeurs de S(Ω) sont équiprobables",
   "P(S = 4) = 1/12",
   "E(S) = 7"
  ],
  "ACD",
  "S prend les 11 valeurs entières de 2 à 12 (A vraie), mais elles ne sont pas équiprobables car P(S = 7) = 6/36 contre P(S = 2) = 1/36 (B fausse). Trois couples donnent 4, d'où P(S = 4) = 3/36 = 1/12 (C vraie). Par linéarité, E(S) = 3,5 + 3,5 = 7 (D vraie)."
 ],
 [
  "H4-4",
  "variables-aleatoires-discretes",
  "Soit X une variable aléatoire discrète de fonction de répartition F. Quelles propriétés sont toujours vraies ?",
  [
   "F est croissante et continue à droite",
   "P(X < a) = P(X ≤ a) pour tout réel a",
   "En chaque valeur xᵢ de X(Ω), F fait un saut de hauteur P(X = xᵢ)",
   "P(X > a) = 1 − F(a)"
  ],
  "ACD",
  "F(x) = P(X ≤ x) est croissante, continue à droite (A vraie), saute de P(X = xᵢ) en chaque valeur xᵢ (C vraie) et vérifie P(X > a) = 1 − P(X ≤ a) = 1 − F(a) (D vraie). En discret, P(X ≤ a) − P(X < a) = P(X = a), donc B est fausse."
 ],
 [
  "H4-5",
  "equiprobabilite-denombrement",
  "On mise 2 € puis on lance un dé équilibré : si on obtient 6 on reçoit 9 €, sinon rien. On note G le gain net. Quelles affirmations sont vraies ?",
  [
   "G(Ω) = {7, −2}",
   "E(G) = −0,5 €",
   "Le jeu est favorable au joueur",
   "Avec une mise de 2 €, le jeu serait équitable en recevant 12 € sur un 6"
  ],
  "ABD",
  "Le gain net vaut 9 − 2 = 7 € (proba 1/6) ou −2 € (proba 5/6), donc G(Ω) = {7, −2} (A vraie) et E(G) = 7/6 − 10/6 = −0,5 € (B vraie). Comme E(G) < 0, le jeu est défavorable au joueur (C fausse). Pour E(G) = 0 avec une mise de 2 €, il faut a/6 = 2 soit a = 12 € (D vraie)."
 ],
 [
  "H4-6",
  "variables-aleatoires-continues",
  "Soit X une variable aléatoire discrète telle que E(X) = 1,2 et V(X) = 0,36. Quelles affirmations sont vraies ?",
  [
   "σ(X) = 0,6",
   "E(X²) = 1,8",
   "La variable X* = (X − 1,2) / 0,6 vérifie E(X*) = 0 et V(X*) = 1",
   "E(X²) = (E(X))² = 1,44"
  ],
  "ABC",
  "L'écart-type vaut σ(X) = √0,36 = 0,6 (A vraie). Par König-Huygens, E(X²) = 0,36 + 1,2² = 1,8 (B vraie, D fausse). X* = (X − E(X)) / σ(X) est la variable centrée réduite associée à X, donc E(X*) = 0 et V(X*) = 1 (C vraie)."
 ],
 [
  "H5-1",
  "equiprobabilite-denombrement",
  "Parmi les variables aléatoires suivantes, lesquelles suivent une loi binomiale ?",
  [
   "Le nombre de piles obtenus en lançant 10 fois une pièce équilibrée.",
   "Le nombre de boules rouges obtenues en tirant successivement 3 boules sans remise dans une urne de 5 rouges et 5 noires.",
   "Le nombre de lancers d'un dé nécessaires pour obtenir le premier 6.",
   "Le nombre de bonnes réponses d'un étudiant qui répond au hasard et indépendamment à 20 questions à 4 choix."
  ],
  "AD",
  "Une loi binomiale B(n, p) compte le nombre de succès sur un nombre fixé n d'épreuves de Bernoulli identiques et indépendantes. A suit B(10 ; 0,5) et D suit B(20 ; 0,25). B est sans remise donc les tirages ne sont pas indépendants (loi hypergéométrique). C attend le premier succès, c'est une loi géométrique G(1/6)."
 ],
 [
  "H5-2",
  "lois-discretes-classiques",
  "Un standard téléphonique reçoit en moyenne 3 appels par minute. On note X le nombre d'appels reçus pendant une minute donnée et on admet que X ~ P(3). On donne e⁻³ ≈ 0,0498. Quelles affirmations sont vraies ?",
  [
   "E(X) = 3 et V(X) = 3.",
   "P(X = 1) ≈ 0,1494.",
   "P(X ≤ 1) ≈ 0,0498.",
   "P(X ≥ 2) ≈ 0,8009."
  ],
  "ABD",
  "Pour X ~ P(3), E(X) = V(X) = λ = 3 (A vrai). On a P(X = 0) = e⁻³ ≈ 0,0498 et P(X = 1) = P(X = 0) × 3 ≈ 0,1494 (B vrai). C est faux car 0,0498 vaut P(X = 0) seulement, alors que P(X ≤ 1) ≈ 0,0498 + 0,1494 ≈ 0,1991 (avec e⁻³ exact). Donc P(X ≥ 2) = 1 − P(X ≤ 1) ≈ 0,8009 (D vrai)."
 ],
 [
  "H5-3",
  "lois-discretes-classiques",
  "Soit X une variable aléatoire suivant la loi uniforme discrète sur {0, 1, …, 9}. Quelles affirmations sont vraies ?",
  [
   "E(X) = 4,5.",
   "E(X) = 5,5.",
   "V(X) = 99 / 12 = 8,25.",
   "V(2X + 3) = 16,5."
  ],
  "AC",
  "Sur {0, …, 9}, il y a n = 10 valeurs. L'espérance vaut (0 + 9) / 2 = 4,5 (A vrai, B faux). Un décalage ne change pas la variance, donc V(X) = (10² − 1) / 12 = 99 / 12 = 8,25 (C vrai). Enfin, V(2X + 3) = 2² × V(X) = 4 × 8,25 = 33 et non 16,5 (D faux)."
 ],
 [
  "H5-4",
  "vocabulaire-ensembles-definition",
  "Un serveur accepte une connexion avec probabilité 0,2 à chaque tentative, de façon indépendante. On note X le nombre de tentatives nécessaires pour obtenir la première connexion réussie. Quelles affirmations sont vraies ?",
  [
   "X suit la loi géométrique G(0,2) et E(X) = 5.",
   "P(X > 3) = 0,8³ = 0,512.",
   "P(X = 3) = 0,2² × 0,8 = 0,032.",
   "Sachant que les 4 premières tentatives ont échoué, la probabilité d'en faire encore plus de 3 vaut 0,512."
  ],
  "ABD",
  "X est le rang du premier succès, donc X ~ G(0,2) avec E(X) = 1 / 0,2 = 5 (A vrai) et P(X > 3) = (1 − 0,2)³ = 0,8³ = 0,512 (B vrai). C inverse succès et échecs : P(X = 3) = 0,8² × 0,2 = 0,128. Par absence de mémoire, P(X > 7 | X > 4) = P(X > 3) = 0,512 (D vrai)."
 ],
 [
  "H5-5",
  "variables-aleatoires-discretes",
  "On considère un QCM de 20 questions indépendantes à 5 choix chacune, où l'on répond au hasard. Soit X le nombre de bonnes réponses. Quelles affirmations sont vraies ?",
  [
   "X ~ B(20 ; 0,2), avec E(X) = 4 et V(X) = 3,2.",
   "P(X ≥ 1) = 1 − 0,8²⁰.",
   "P(X = 2) = 0,2² × 0,8¹⁸.",
   "Si chaque bonne réponse rapporte 1 point et chaque mauvaise retire 0,25 point, l'espérance de la note N = 1,25X − 5 est nulle."
  ],
  "ABD",
  "Chaque question est une épreuve de Bernoulli de paramètre p = 1/5 = 0,2 répétée 20 fois indépendamment : X ~ B(20 ; 0,2), E(X) = 20 × 0,2 = 4 et V(X) = 4 × 0,8 = 3,2 (A vrai). Par complémentaire, P(X ≥ 1) = 1 − P(X = 0) = 1 − 0,8²⁰ (B vrai). C oublie le coefficient binomial C(20, 2). Enfin, par linéarité, E(N) = 1,25 × E(X) − 5 = 5 − 5 = 0 (D vrai)."
 ],
 [
  "H5-6",
  "theoremes-asymptotiques",
  "On transmet 100 fichiers indépendamment ; chacun a une probabilité 0,02 d'être corrompu. Soit X le nombre de fichiers corrompus. Quelles affirmations sont vraies ?",
  [
   "La loi exacte de X est B(100 ; 0,02).",
   "On peut approcher la loi de X par la loi de Poisson P(2).",
   "Avec cette approximation, P(X = 0) ≈ e⁻².",
   "Avec cette approximation, V(X) ≈ 4."
  ],
  "ABC",
  "On répète 100 épreuves de Bernoulli identiques et indépendantes de paramètre p = 0,02, donc X ~ B(100 ; 0,02) (A vrai). Comme n ≥ 30, p ≤ 0,1 et np = 2 ≤ 10, on approche par P(2) (B vrai), ce qui donne P(X = 0) ≈ e⁻² (C vrai). Pour P(2), V(X) = λ = 2 et non 4 (D faux)."
 ],
 [
  "H6-1",
  "variables-aleatoires-continues",
  "Soit X une variable aléatoire continue de densité f et de fonction de répartition F. Quelles affirmations sont vraies ?",
  [
   "P(X = 3) = f(3)",
   "P(2 ≤ X ≤ 5) = P(2 < X < 5)",
   "f(x) est toujours comprise entre 0 et 1",
   "P(X > 5) = 1 − F(5)"
  ],
  "BD",
  "En continu, P(X = 3) = 0 car l'aire d'un segment est nulle, et f(3) est une hauteur, pas une probabilité (A faux). Conséquence : les bornes ne comptent pas, donc ≤ et < donnent la même probabilité (B vrai). Une densité peut dépasser 1, par exemple f = 2 sur [0 ; 0,5] pour U([0 ; 0,5]) (C faux). Par complémentarité, P(X > 5) = 1 − P(X ≤ 5) = 1 − F(5) (D vrai)."
 ],
 [
  "H6-2",
  "theoremes-asymptotiques",
  "La durée de vie X (en années) d'un disque SSD suit une loi exponentielle de durée de vie moyenne 4 ans. On donne exp(−0,5) ≈ 0,6065. Quelles affirmations sont vraies ?",
  [
   "X suit la loi E(0,25) et V(X) = 16",
   "P(X ≤ 2) ≈ 0,6065",
   "Sachant que le disque fonctionne depuis 5 ans, la probabilité qu'il fonctionne encore 2 ans de plus vaut environ 0,6065",
   "Un disque qui a déjà 5 ans a moins de chances de tenir 2 ans de plus qu'un disque neuf"
  ],
  "AC",
  "E(X) = 1 / λ = 4 donc λ = 1 / 4 = 0,25 et V(X) = 1 / λ² = 1 / 0,0625 = 16 (A vrai). P(X ≤ 2) = 1 − exp(−0,25 × 2) = 1 − exp(−0,5) ≈ 0,3935 (B faux). Par absence de mémoire, P(X > 7 | X > 5) = P(X > 2) = exp(−0,5) ≈ 0,6065 : l'âge du disque ne change rien (C vrai, D faux)."
 ],
 [
  "H6-3",
  "variables-aleatoires-discretes",
  "Soit X une variable aléatoire continue de fonction de répartition F(x) = x² / 4 sur [0 ; 2] (0 avant, 1 après). Quelles affirmations sont vraies ?",
  [
   "P(X ≤ 1) = 0,25",
   "P(X > 1) = 0,25",
   "P(0,5 ≤ X ≤ 1) = 0,1875",
   "V(2X + 3) = 2V(X) + 3"
  ],
  "AC",
  "P(X ≤ 1) = F(1) = 1² / 4 = 0,25 (A vrai), donc P(X > 1) = 1 − 0,25 = 0,75 (B faux). P(0,5 ≤ X ≤ 1) = F(1) − F(0,5) = 0,25 − 0,0625 = 0,1875 (C vrai). La constante ajoutée ne change pas la variance et le facteur passe au carré : V(2X + 3) = 4V(X) (D faux)."
 ],
 [
  "H6-4",
  "variables-aleatoires-continues",
  "Soit X suivant la loi uniforme U([1 ; 7]). Quelles affirmations sont vraies ?",
  [
   "Sa densité vaut 1 / 6 sur [1 ; 7] et 0 ailleurs",
   "P(0 ≤ X ≤ 4) = 4 / 6",
   "E(X) = 4",
   "V(X) = 3"
  ],
  "ACD",
  "Sur [1 ; 7], la longueur vaut b − a = 6, donc f(x) = 1 / 6 (A vrai). Hors de [1 ; 7], la densité est nulle : P(0 ≤ X ≤ 4) = P(1 ≤ X ≤ 4) = (4 − 1) / 6 = 0,5 (B faux). Enfin, E(X) = (1 + 7) / 2 = 4 et V(X) = (7 − 1)² / 12 = 36 / 12 = 3 (C et D vrais)."
 ],
 [
  "H6-5",
  "theoremes-asymptotiques",
  "Soit X suivant la loi normale N(50, 16) (où le second paramètre est la variance). Quelles affirmations sont vraies ?",
  [
   "L'écart-type vaut σ = 16",
   "P(42 ≤ X ≤ 58) ≈ 0,95",
   "P(X ≤ 50) = 0,5",
   "P(X > 58) ≈ 0,05"
  ],
  "BC",
  "Le second paramètre est σ² = 16, donc σ = √16 = 4 (A faux). L'intervalle [42 ; 58] correspond à μ ± 2σ, soit environ 95 % des valeurs (B vrai). Par symétrie autour de μ = 50, P(X ≤ 50) = 0,5 (C vrai). Il reste environ 5 % en dehors de [42 ; 58], répartis à parts égales des deux côtés, donc P(X > 58) ≈ 0,025 (D faux)."
 ],
 [
  "H6-6",
  "theoremes-asymptotiques",
  "Soit X suivant la loi normale N(170, 10²). On donne Φ(1,5) = 0,9332 et Φ(1,645) ≈ 0,95. Quelles affirmations sont vraies ?",
  [
   "P(X ≤ 155) = −0,9332",
   "P(X ≤ 155) = 0,0668",
   "Le réel a tel que P(X ≤ a) = 0,95 vaut 186,45",
   "P(155 ≤ X ≤ 185) = 0,8664"
  ],
  "BCD",
  "En centrant-réduisant, z = (155 − 170) / 10 = −1,5. Par symétrie, Φ(−1,5) = 1 − Φ(1,5) = 0,0668 ; une probabilité n'est jamais négative (A faux, B vrai). Pour le calcul inverse, a = μ + zσ = 170 + 1,645 × 10 = 186,45 (C vrai). Enfin, P(155 ≤ X ≤ 185) = P(−1,5 ≤ Z ≤ 1,5) = 2Φ(1,5) − 1 = 0,8664 (D vrai)."
 ],
 [
  "H7-1",
  "theoremes-asymptotiques",
  "Une variable aléatoire X vérifie E(X) = 10 et V(X) = 4. On ne connaît pas sa loi. Quelles affirmations sont vraies ?",
  [
   "P(|X − 10| ≥ 5) ≤ 0,16",
   "La borne fournie par Bienaymé-Tchebychev pour P(|X − 10| ≥ 5) est 0,8",
   "P(5 < X < 15) ≥ 0,84",
   "P(|X − 10| ≥ 5) = 0,16"
  ],
  "AC",
  "Par Bienaymé-Tchebychev, P(|X − 10| ≥ 5) ≤ 4 / 5² = 4 / 25 = 0,16 (A vraie ; B oublie le carré sur ε ; D confond majorant et égalité). Par complémentaire sur ]5 ; 15[, P(5 < X < 15) ≥ 1 − 0,16 = 0,84 (C vraie)."
 ],
 [
  "H7-2",
  "theoremes-asymptotiques",
  "Pour chaque situation, on cherche l'approximation adaptée selon les seuils usuels du cours. Quelles affirmations sont correctes ?",
  [
   "B(500 ; 0,004) peut être approchée par la loi de Poisson P(2)",
   "B(400 ; 0,1) peut être approchée par la loi normale N(40 ; 36)",
   "B(400 ; 0,1) peut être approchée par la loi de Poisson P(40) car p ≤ 0,1",
   "Pour X ~ B(100 ; 0,5) approchée par Y normale, P(X ≤ 55) ≈ P(Y ≤ 55,5)"
  ],
  "ABD",
  "A vraie : n = 500 ≥ 30, p = 0,004 ≤ 0,1 et np = 2 ≤ 10 donnent P(2). B vraie : n = 400 ≥ 30, np = 40 ≥ 5 et n(1 − p) = 360 ≥ 5 donnent N(40 ; 36). C fausse : np = 40 > 10, donc pas Poisson. D vraie : par correction de continuité, X ≤ 55 correspond à Y ≤ 55,5."
 ],
 [
  "H7-3",
  "theoremes-asymptotiques",
  "Une variable aléatoire positive X vérifie E(X) = 20. Quelles affirmations sont vraies d'après l'inégalité de Markov ?",
  [
   "P(X ≥ 50) ≤ 0,4",
   "P(X ≥ 100) ≤ 0,2",
   "P(X ≥ 50) = 0,4",
   "L'inégalité de Markov s'applique même si X peut prendre des valeurs négatives"
  ],
  "AB",
  "Markov (pour X ≥ 0 et a > 0) donne P(X ≥ a) ≤ E(X) / a : pour a = 50 on obtient 20 / 50 = 0,4 (A vraie) et pour a = 100 on obtient 20 / 100 = 0,2 (B vraie). C est fausse car Markov donne une majoration et non une égalité ; D est fausse car l'hypothèse X ≥ 0 est obligatoire."
 ],
 [
  "H7-4",
  "theoremes-asymptotiques",
  "Soit X₁, …, Xₙ un échantillon i.i.d. d'espérance m et de variance σ², Sₙ = X₁ + … + Xₙ et X̄ₙ = Sₙ / n. Quelles affirmations sont vraies ?",
  [
   "E(X̄ₙ) = m et V(X̄ₙ) = σ² / n",
   "E(Sₙ) = nm et V(Sₙ) = nσ²",
   "V(X̄ₙ) = σ² / √n",
   "La loi faible des grands nombres affirme que Sₙ − nm tend vers 0 quand n tend vers +∞"
  ],
  "AB",
  "Par linéarité et indépendance, E(Sₙ) = nm, V(Sₙ) = nσ², E(X̄ₙ) = m et V(X̄ₙ) = σ² / n (A et B vraies). C confond variance (σ² / n) et écart-type (σ / √n). D est fausse : la LFGN porte sur la moyenne X̄ₙ, alors que Sₙ − nm fluctue en √n."
 ],
 [
  "H7-5",
  "theoremes-asymptotiques",
  "Soit X₁, …, Xₙ i.i.d. de variance σ² = 9. Par Bienaymé-Tchebychev, quelle taille d'échantillon minimale garantit P(|X̄ₙ − m| ≥ 1) ≤ 0,1 ?",
  [
   "n = 90",
   "n = 9",
   "n = 30",
   "n = 900"
  ],
  "A",
  "Bienaymé-Tchebychev appliqué à X̄ₙ donne P(|X̄ₙ − m| ≥ 1) ≤ σ² / (n × 1²) = 9 / n. On impose 9 / n ≤ 0,1, soit n ≥ 90."
 ],
 [
  "H7-6",
  "theoremes-asymptotiques",
  "Soit X₁, …, X₃₆ i.i.d. d'espérance m = 5 et d'écart-type σ = 3. On approche X̄ par le théorème central limite (on donne Φ(2) = 0,9772). Quelles affirmations sont vraies ?",
  [
   "L'écart-type de X̄ vaut 0,5",
   "P(X̄ ≤ 6) ≈ 0,9772",
   "P(X̄ ≥ 6) ≈ 0,0228",
   "P(X̄ ≤ 6) ≈ Φ((6 − 5) / 3)"
  ],
  "ABC",
  "L'écart-type de X̄ vaut σ / √n = 3 / √36 = 0,5 (A vraie). Ainsi P(X̄ ≤ 6) ≈ Φ((6 − 5) / 0,5) = Φ(2) = 0,9772 (B vraie) et P(X̄ ≥ 6) ≈ 1 − Φ(2) = 0,0228 (C vraie). D est fausse car elle divise par σ au lieu de σ / √n."
 ],
 [
  "H8-1",
  "introduction-aux-chaines",
  "Parmi les matrices suivantes (données ligne par ligne), lesquelles peuvent être la matrice de transition d'une chaîne de Markov homogène (convention vecteurs lignes : pᵢⱼ = P(Xₙ₊₁ = j | Xₙ = i)) ?",
  [
   "Lignes : (0,3 ; 0,7) et (0,5 ; 0,5)",
   "Lignes : (0,2 ; 0,3) et (0,8 ; 0,7)",
   "Lignes : (1 ; 0) et (0,25 ; 0,75)",
   "Lignes : (0,6 ; 0,5 ; −0,1), (0 ; 1 ; 0) et (0,2 ; 0,2 ; 0,6)"
  ],
  "AC",
  "Une matrice de transition est stochastique : coefficients ≥ 0 et chaque ligne somme à 1. A et C vérifient ces deux conditions (l'état 1 de C est même absorbant). En B, ce sont les colonnes qui somment à 1 (les lignes valent 0,5 et 1,5). En D, la première ligne contient un coefficient négatif (−0,1)."
 ],
 [
  "H8-2",
  "introduction-aux-chaines",
  "On considère la chaîne de Markov sur E = {1, 2, 3, 4} dont la matrice P a pour lignes : (0,5 ; 0,5 ; 0 ; 0), (0 ; 0 ; 1 ; 0), (0 ; 1 ; 0 ; 0) et (0,3 ; 0 ; 0 ; 0,7). Quelles affirmations sont vraies ?",
  [
   "L'état 1 est absorbant car p₁₁ > 0.",
   "Les états 2 et 3 sont récurrents.",
   "L'état 4 est transitoire.",
   "La classe {2, 3} est de période 2."
  ],
  "BCD",
  "Le graphe a trois classes : {1}, {2, 3} et {4}. L'état 1 n'est pas absorbant car p₁₁ = 0,5 ≠ 1 (A fausse). La classe {2, 3} est fermée en espace fini, donc récurrente (B vraie). La classe {4} n'est pas fermée car 4 → 1 sans retour, donc 4 est transitoire (C vraie). Les seuls retours en 2 sont de longueurs 2, 4, 6…, d'où une période égale à 2 (D vraie)."
 ],
 [
  "H8-3",
  "introduction-aux-chaines",
  "Dans le modèle météo homogène à 2 états S (soleil) et P (pluie) avec p_SS = 0,8, p_SP = 0,2, p_PS = 0,4 et p_PP = 0,6, quelles affirmations sont exactes ?",
  [
   "P(X₃ = S | X₂ = P, X₁ = S) = 0,4",
   "Les variables X₀, X₁, X₂ sont indépendantes.",
   "P(X₅ = P | X₄ = S) = 0,2",
   "P(X₃ = S | X₂ = P, X₁ = S) = 0,8 × 0,4 = 0,32"
  ],
  "AC",
  "Par la propriété de Markov, sachant X₂ = P, le passé X₁ = S n'intervient pas : P(X₃ = S | X₂ = P, X₁ = S) = p_PS = 0,4 (A vraie, D fausse). Par homogénéité, P(X₅ = P | X₄ = S) = p_SP = 0,2 (C vraie). Les états successifs ne sont pas indépendants car Xₙ₊₁ dépend de Xₙ (B fausse)."
 ],
 [
  "H8-4",
  "introduction-aux-chaines",
  "Avec la météo à 2 états de matrice P de lignes (0,8 ; 0,2) et (0,4 ; 0,6) et un départ au soleil μ₀ = (1 ; 0), quelles affirmations sont exactes ?",
  [
   "P(X₂ = S) = 0,72",
   "P(X₂ = S) = (0,8)² = 0,64",
   "P(X₀ = S, X₁ = S, X₂ = P) = 0,16",
   "La somme des coefficients de μ₂ vaut 1."
  ],
  "ACD",
  "μ₁ = (0,8 ; 0,2), puis P(X₂ = S) = (P²)ₛₛ = 0,8 × 0,8 + 0,2 × 0,4 = 0,72 (A vraie, B fausse car on fait un produit matriciel et non un carré coefficient par coefficient). La trajectoire (S, S, P) a pour probabilité 1 × p_SS × p_SP = 1 × 0,8 × 0,2 = 0,16 (C vraie). Toute loi μₙ somme à 1 (D vraie)."
 ],
 [
  "H8-5",
  "introduction-aux-chaines",
  "On considère la marche aléatoire sur le carré 1 − 2 − 4 − 3 − 1 où, depuis chaque sommet, le pion choisit l'un de ses deux voisins avec probabilité 0,5. Quelles propriétés possède cette chaîne ?",
  [
   "Elle est irréductible.",
   "Tous ses états sont récurrents.",
   "Sa période vaut 4.",
   "Sa période vaut 2."
  ],
  "ABD",
  "Tous les sommets communiquent entre eux, donc la chaîne est irréductible (A vraie). En espace fini irréductible, tous les états sont récurrents (B vraie). Les retours en un sommet se font en 2, 4, 6… étapes et jamais en un nombre impair, donc d(i) = pgcd(2, 4, 6, …) = 2 (D vraie, C fausse)."
 ],
 [
  "H8-6",
  "introduction-aux-chaines",
  "Pour une chaîne de Markov à espace d'états fini, quelles affirmations sont toujours vraies ?",
  [
   "Si un état possède une boucle (pᵢᵢ > 0), sa classe communicante est apériodique.",
   "Si un état possède deux circuits de retour de longueurs 2 et 3, sa période vaut 2.",
   "La chaîne possède au moins une classe récurrente.",
   "Si un état appartient à une classe non fermée, il est transitoire."
  ],
  "ACD",
  "Une boucle donne un retour en 1 étape, et un PGCD contenant 1 vaut 1, donc la classe est apériodique (A vraie). Avec des retours de longueurs 2 et 3, la période est pgcd(2, 3) = 1, pas 2 (B fausse). En espace fini, il existe toujours au moins une classe fermée, donc récurrente (C vraie), et toute classe non fermée est transitoire (D vraie)."
 ],
 [
  "H1-7",
  "vocabulaire-ensembles-definition",
  "Un serveur traite 3 requêtes. On note Aᵢ : « la requête i aboutit » (i = 1, 2, 3). Quelles écritures représentent l'événement « au moins une requête échoue » ?",
  [
   "Ā₁ ∪ Ā₂ ∪ Ā₃",
   "Ω ∖ (A₁ ∩ A₂ ∩ A₃)",
   "Ā₁ ∩ Ā₂ ∩ Ā₃",
   "complémentaire de (A₁ ∪ A₂ ∪ A₃)"
  ],
  "AB",
  "« Au moins une échoue » se traduit par « Ā₁ ou Ā₂ ou Ā₃ », soit Ā₁ ∪ Ā₂ ∪ Ā₃ (A). Par De Morgan, c'est le contraire de « toutes aboutissent » (A₁ ∩ A₂ ∩ A₃), qui s'écrit aussi Ω ∖ (A₁ ∩ A₂ ∩ A₃) (B). Les propositions C et D, égales par De Morgan, signifient « aucune n'aboutit » (toutes échouent)."
 ],
 [
  "H1-8",
  "vocabulaire-ensembles-definition",
  "On lance deux fois une pièce équilibrée et on s'intéresse au nombre de Pile obtenus. Quelles affirmations sont vraies ?",
  [
   "L'univers Ω = {PP, PF, FP, FF} permet d'utiliser l'équiprobabilité (probabilité 1/4 par issue).",
   "Sur Ω' = {0, 1, 2}, les trois issues sont équiprobables de probabilité 1/3.",
   "La famille ({PP}, {PF, FP}, {FF}) forme un système complet d'événements de Ω.",
   "La famille ({PP, PF}, {PF, FF}) forme un système complet d'événements de Ω."
  ],
  "AC",
  "Dans Ω = {PP, PF, FP, FF}, l'ordre est pris en compte et les 4 issues sont équiprobables de probabilité 1/4 (A vrai), alors que dans Ω' = {0, 1, 2}, P({1}) = 1/2 ≠ 1/3 (B faux). Les parties {PP}, {PF, FP}, {FF} sont disjointes deux à deux et leur réunion vaut Ω (C vrai). Dans D, PF appartient aux deux ensembles et FP est absent (D faux)."
 ],
 [
  "H1-9",
  "vocabulaire-ensembles-definition",
  "Soient A et B deux événements d'un espace probabilisé tels que P(A) = 0,6 et P(B) = 0,7. Quelles affirmations sont nécessairement vraies ?",
  [
   "A et B peuvent être incompatibles.",
   "P(A ∩ B) ≥ 0,3.",
   "P(A ∩ B) ≤ 0,6.",
   "P(A ∪ B) = 1,3."
  ],
  "BC",
  "Si A et B étaient incompatibles, on aurait P(A ∪ B) = 0,6 + 0,7 = 1,3 > 1, ce qui est absurde (A et D faux). On a P(A ∩ B) = P(A) + P(B) − P(A ∪ B) ≥ 1,3 − 1 = 0,3 (B vrai), et comme A ∩ B ⊂ A, P(A ∩ B) ≤ P(A) = 0,6 (C vrai)."
 ],
 [
  "H1-10",
  "vocabulaire-ensembles-definition",
  "On lance un dé truqué à 6 faces tel que pₖ = P({k}) = c × k pour k ∈ {1, 2, 3, 4, 5, 6}. Quelles affirmations sont vraies ?",
  [
   "La constante c vaut 1/21.",
   "La probabilité d'obtenir un nombre pair vaut 1/2.",
   "La probabilité d'obtenir un nombre pair vaut 4/7.",
   "La probabilité d'obtenir au moins 5 vaut 11/21."
  ],
  "ACD",
  "La somme des probabilités vaut c(1 + 2 + 3 + 4 + 5 + 6) = 21c = 1, donc c = 1/21 (A vrai). On obtient P(pair) = (2 + 4 + 6)/21 = 12/21 = 4/7 (B faux, C vrai) et P(≥ 5) = (5 + 6)/21 = 11/21 (D vrai)."
 ],
 [
  "H1-11",
  "vocabulaire-ensembles-definition",
  "Sur Ω = ℕ*, on définit pₙ = c × (1/3)ⁿ pour tout n ≥ 1. Quelles affirmations sont vraies ?",
  [
   "Pour que (pₙ) définisse une probabilité, on doit avoir c = 2.",
   "Pour que (pₙ) définisse une probabilité, on doit avoir c = 2/3.",
   "Avec cette valeur de c, P({n ≥ 3}) = 1/9.",
   "On peut définir une probabilité uniforme sur ℕ* en posant pₙ = c constante."
  ],
  "AC",
  "La série géométrique commence à n = 1 : ∑ (n ≥ 1) (1/3)ⁿ = (1/3) / (1 − 1/3) = 1/2, donc c × (1/2) = 1 donne c = 2 (A vrai, B faux). Ensuite P({n ≥ 3}) = 2 × (1/27) / (2/3) = 1/9 (C vrai). Il n'existe pas de probabilité uniforme sur un ensemble infini dénombrable (D faux)."
 ],
 [
  "H2-7",
  "equiprobabilite-denombrement",
  "Combien d'anagrammes distinctes possède le mot ANANAS ?",
  [
   "60",
   "120",
   "360",
   "720"
  ],
  "A",
  "Le mot ANANAS comporte 6 lettres dont 3 A, 2 N et 1 S. Le nombre d'anagrammes distinctes est 6! / (3! × 2! × 1!) = 720 / (6 × 2) = 60."
 ],
 [
  "H2-8",
  "equiprobabilite-denombrement",
  "Parmi ces dénombrements à contraintes, lesquels sont exacts ?",
  [
   "Le nombre de façons d'asseoir 6 personnes autour d'une table ronde (à rotation près) est 5! = 120.",
   "Le nombre de façons de ranger 3 livres de maths, 2 de physique et 1 de SVT (tous distincts) regroupés par matière est 3! × 3! × 2! × 1! = 72.",
   "Le nombre de comités de 4 personnes (avec au moins 2 femmes) choisis parmi 6 femmes et 5 hommes est C(6, 2) × C(9, 2) = 540.",
   "Le nombre de chemins de (0, 0) à (5, 3) par pas droite ou haut est C(8, 3) = 56."
  ],
  "ABD",
  "A est vraie : autour d'une table ronde de n personnes, il y a (n − 1)! = 5! = 120 placements. B est vraie : 3 blocs à ordonner (3!) puis l'intérieur de chaque bloc (3! × 2! × 1!), soit 72. C est fausse : cette méthode surcompte les comités ayant 3 ou 4 femmes (le vrai résultat est 265). D est vraie : un chemin est un mot de 8 pas dont 3 vers le haut, soit C(8, 3) = 56."
 ],
 [
  "H3-7",
  "probabilites-conditionnelles-bayes",
  "Une urne contient 3 boules rouges et 2 boules blanches. On tire successivement 2 boules sans remise. On note R₁ « la 1re boule est rouge » et R₂ « la 2e boule est rouge ». Coche toutes les affirmations vraies.",
  [
   "P(R₁ ∩ R₂) = 3/10",
   "P(R₂) = 3/5",
   "P_R₁(R₂) = 3/5",
   "R₁ et R₂ sont indépendants."
  ],
  "AB",
  "Par les probabilités composées, P(R₁ ∩ R₂) = (3/5) × (2/4) = 6/20 = 3/10 (A vraie). Par les probabilités totales, P(R₂) = (3/5) × (2/4) + (2/5) × (3/4) = 12/20 = 3/5 (B vraie). Sans remise, P_R₁(R₂) = 2/4 = 1/2 ≠ 3/5 (C et D fausses)."
 ],
 [
  "H3-8",
  "probabilites-conditionnelles-bayes",
  "Une usine utilise trois machines : M₁ (50 % de la production, 2 % de défauts), M₂ (30 %, 3 % de défauts) et M₃ (20 %, 5 % de défauts). On note D l'événement « la pièce est défectueuse ». Coche toutes les affirmations vraies.",
  [
   "P(D) = 0,029",
   "P(D ∩ M₃) = 0,05",
   "P_D(M₃) = 10/29",
   "P_D(M₁) = P_D(M₃)"
  ],
  "ACD",
  "Par les probabilités totales, P(D) = 0,5 × 0,02 + 0,3 × 0,03 + 0,2 × 0,05 = 0,010 + 0,009 + 0,010 = 0,029 (A vraie). P(D ∩ M₃) = 0,2 × 0,05 = 0,010 et non 0,05 qui est P_M₃(D) (B fausse). Par Bayes, P_D(M₃) = 0,010 / 0,029 = 10/29 (C vraie) et P_D(M₁) = 0,010 / 0,029 = 10/29 = P_D(M₃) (D vraie)."
 ],
 [
  "H3-9",
  "probabilites-conditionnelles-bayes",
  "Une maladie M touche 1 % de la population. Un test T est positif chez 99 % des malades et chez 5 % des non-malades. Coche toutes les affirmations vraies.",
  [
   "La sensibilité du test est P_M(T) = 0,99.",
   "La probabilité d'être malade sachant le test positif est P_T(M) = 0,99.",
   "Le taux de faux positifs est P_M̄(T) = 0,05.",
   "P(T) = 0,0594"
  ],
  "ACD",
  "La sensibilité est P_M(T) = 0,99 (A vraie) et le taux de faux positifs est P_M̄(T) = 0,05 (C vraie). Par les probabilités totales, P(T) = 0,01 × 0,99 + 0,99 × 0,05 = 0,0594 (D vraie). Par Bayes, P_T(M) = 0,0099 / 0,0594 = 1/6 ≈ 0,167 et non 0,99 (B fausse)."
 ],
 [
  "H3-10",
  "probabilites-conditionnelles-bayes",
  "Pour un projet en deux phases, on donne P(R₁) = 0,1, P(R₂) = 0,2 et la probabilité qu'aucun retard ne survienne vaut P(R̄₁ ∩ R̄₂) = 0,75. Coche toutes les affirmations vraies.",
  [
   "P(R₁ ∪ R₂) = 0,25",
   "P(R₁ ∩ R₂) = 0,05",
   "R₁ et R₂ sont indépendants.",
   "P_R₁(R₂) = 0,5"
  ],
  "ABD",
  "Par De Morgan, P(R₁ ∪ R₂) = 1 − 0,75 = 0,25 (A vraie). Par Poincaré, P(R₁ ∩ R₂) = 0,1 + 0,2 − 0,25 = 0,05 (B vraie). Comme P(R₁) × P(R₂) = 0,02 ≠ 0,05, ils ne sont pas indépendants (C fausse). Enfin P_R₁(R₂) = 0,05 / 0,1 = 0,5 (D vraie)."
 ],
 [
  "H4-7",
  "variables-aleatoires-discretes",
  "On lance deux dés équilibrés à 6 faces et on note S la somme des deux résultats. Quelles affirmations sont vraies ?",
  [
   "S(Ω) contient 11 valeurs, de 2 à 12",
   "Les valeurs de S(Ω) sont équiprobables",
   "P(S = 4) = 1/12",
   "E(S) = 7"
  ],
  "ACD",
  "S(Ω) comporte 11 valeurs de 2 à 12 (A), mais elles ne sont pas équiprobables car P(S = 7) = 6/36 et P(S = 2) = 1/36 (B fausse). Les 3 couples (1,3), (2,2) et (3,1) donnent P(S = 4) = 3/36 = 1/12 (C). Par linéarité, E(S) = 3,5 + 3,5 = 7 (D)."
 ],
 [
  "H4-8",
  "variables-aleatoires-discretes",
  "Soient X₁ et X₂ deux variables aléatoires indépendantes de même loi, avec E(X₁) = 7,1 et V(X₁) = 4,89. On pose T = X₁ + X₂. Quelles affirmations sont vraies ?",
  [
   "E(T) = 14,2",
   "V(T) = 9,78",
   "V(T) = 19,56",
   "σ(T) = 2 σ(X₁)"
  ],
  "AB",
  "Par linéarité, E(T) = E(X₁) + E(X₂) = 14,2 (A). Comme X₁ et X₂ sont indépendantes, V(T) = V(X₁) + V(X₂) = 9,78 (B). C confond T = X₁ + X₂ avec 2X₁ (où V(2X₁) = 4 V(X₁)), et D est fausse car σ(T) = √(2 V(X₁)) = √2 × σ(X₁)."
 ],
 [
  "H5-7",
  "lois-discretes-classiques",
  "Un standard téléphonique reçoit en moyenne 3 appels par minute. On note X le nombre d'appels reçus pendant une minute et on admet que X ~ P(3). On donne e⁻³ ≈ 0,0498. Quelles affirmations sont vraies ?",
  [
   "E(X) = 3 et V(X) = 3.",
   "P(X = 1) ≈ 0,1494.",
   "P(X ≤ 1) ≈ 0,0498.",
   "P(X ≥ 2) ≈ 0,8009."
  ],
  "ABD",
  "Pour X ~ P(3), E(X) = V(X) = 3 (A). Par récurrence, P(X = 1) = e⁻³ × 3 ≈ 0,1494 (B). P(X ≤ 1) = P(X = 0) + P(X = 1) ≈ 0,1991, donc C est faux et P(X ≥ 2) = 1 − P(X ≤ 1) ≈ 0,8009 (D)."
 ],
 [
  "H5-8",
  "lois-discretes-classiques",
  "On tire un entier X au hasard de façon équiprobable dans {0, 1, …, 9}. Quelles affirmations sont vraies ?",
  [
   "X prend 10 valeurs, chacune avec la probabilité 1/10.",
   "E(X) = 5,5.",
   "E(X) = 4,5.",
   "V(X) = 99/12 = 8,25."
  ],
  "ACD",
  "L'ensemble {0, …, 9} contient n = 9 − 0 + 1 = 10 valeurs équiprobables (A). L'espérance vaut (a + b)/2 = (0 + 9)/2 = 4,5 (C, donc B est faux). Un décalage ne change pas la variance : V(X) = (n² − 1)/12 = 99/12 = 8,25 (D)."
 ],
 [
  "H5-9",
  "lois-discretes-classiques",
  "Un serveur accepte une connexion avec probabilité p = 0,2 à chaque tentative indépendante. Soit X le rang de la première tentative acceptée (X ~ G(0,2)). Quelles affirmations sont vraies ?",
  [
   "E(X) = 5 tentatives en moyenne.",
   "P(X > 3) = 0,8³ = 0,512.",
   "Sachant que les 4 premières tentatives ont échoué, la probabilité d'attendre encore plus de 3 tentatives vaut P(X > 3).",
   "X peut prendre la valeur 0."
  ],
  "ABC",
  "Pour X ~ G(0,2), X ≥ 1 (D est faux), E(X) = 1/0,2 = 5 (A) et P(X > 3) = (1 − 0,2)³ = 0,512 (B). Par absence de mémoire, P(X > 4 + 3 | X > 4) = P(X > 3) (C)."
 ],
 [
  "H5-10",
  "lois-discretes-classiques",
  "Soit X ~ B(20 ; 0,05) avec 0,95²⁰ ≈ 0,3585. Quelles affirmations sont vraies ?",
  [
   "E(X) = 1 et V(X) = 0,95.",
   "P(X ≥ 1) = 1 − 0,95²⁰ ≈ 0,6415.",
   "V(2X) = 1,90.",
   "X peut s'écrire comme la somme de 20 variables de Bernoulli indépendantes de paramètre 0,05."
  ],
  "ABD",
  "Pour X ~ B(20 ; 0,05), E(X) = 20 × 0,05 = 1 et V(X) = 1 × 0,95 = 0,95 (A), car X est la somme de 20 variables de Bernoulli indépendantes de paramètre 0,05 (D). Par le complémentaire, P(X ≥ 1) = 1 − P(X = 0) ≈ 0,6415 (B). En revanche, V(2X) = 2² × V(X) = 3,80 (C est faux)."
 ],
 [
  "H5-11",
  "lois-discretes-classiques",
  "Concernant l'approximation d'une loi binomiale par une loi de Poisson et la proportion X̄ₙ = Sₙ / n (avec Sₙ ~ B(n, p)), quelles affirmations sont vraies ?",
  [
   "On approche B(100 ; 0,02) par P(2) car n ≥ 30, p ≤ 0,1 et np = 2.",
   "Une variable de Poisson P(λ) a pour valeurs possibles {0, 1, …, λ}.",
   "E(X̄ₙ) = p et σ(X̄ₙ) = √(p(1 − p) / n).",
   "Si un événement survient en moyenne 2 fois par jour selon une loi de Poisson, son paramètre sur une semaine vaut λ = 14."
  ],
  "ACD",
  "Les conditions usuelles (n ≥ 30, p ≤ 0,1, np ≤ 10) justifient l'approximation B(100 ; 0,02) ≈ P(2) (A). Une loi de Poisson prend toutes les valeurs de ℕ sans maximum (B est faux), et λ est proportionnel à la durée de l'intervalle (D). Pour la proportion X̄ₙ = Sₙ / n, E(X̄ₙ) = p et σ(X̄ₙ) = √(p(1 − p)/n) (C)."
 ],
 [
  "H6-7",
  "variables-aleatoires-continues",
  "La durée de vie X (en années) d'un disque SSD suit une loi exponentielle de durée de vie moyenne 4 ans. On donne e^(−0,5) ≈ 0,6065. Quelles affirmations sont vraies ?",
  [
   "X ~ E(0,25) et V(X) = 16",
   "P(X ≤ 2) ≈ 0,6065",
   "Sachant que le disque fonctionne depuis 5 ans, la probabilité qu'il tienne encore 2 ans de plus vaut environ 0,6065",
   "Un disque qui a déjà 5 ans a moins de chances de tenir 2 ans de plus qu'un disque neuf"
  ],
  "AC",
  "A est vrai : E(X) = 1/λ = 4 donc λ = 0,25 et V(X) = 1/λ² = 16. B est faux : P(X > 2) = e^(−0,5) ≈ 0,6065, donc P(X ≤ 2) ≈ 0,3935. C est vrai et D est faux par absence de mémoire : P(X > 7 | X > 5) = P(X > 2) ≈ 0,6065."
 ],
 [
  "H6-8",
  "variables-aleatoires-continues",
  "Soit X ~ U([2 ; 6]). Quelles affirmations sont vraies ?",
  [
   "La densité vaut f(x) = 0,25 sur [2 ; 6] et 0 ailleurs",
   "E(X) = 4 et V(X) = 4/3",
   "P(0 ≤ X ≤ 3) = 0,75",
   "V(X) = 4"
  ],
  "AB",
  "Sur [2 ; 6] de longueur 4, la densité vaut 1/4 = 0,25 (A vrai), E(X) = (2 + 6)/2 = 4 et V(X) = 4²/12 = 4/3 (B vrai, D faux). Pour C, il faut intersecter [0 ; 3] avec [2 ; 6], ce qui donne P(2 ≤ X ≤ 3) = 1/4 = 0,25."
 ],
 [
  "H6-9",
  "variables-aleatoires-continues",
  "Une v.a. continue X a pour fonction de répartition F(x) = x²/4 sur [0 ; 2] (0 avant, 1 après) et on sait que V(X) = 2/9. Quelles affirmations sont vraies ?",
  [
   "P(X > 1) = 0,75",
   "P(0,5 ≤ X ≤ 1) = 0,1875",
   "V(3X + 5) = 2",
   "V(3X + 5) = 17/3"
  ],
  "ABC",
  "P(X > 1) = 1 − F(1) = 1 − 1/4 = 0,75 (A vrai). P(0,5 ≤ X ≤ 1) = F(1) − F(0,5) = 0,25 − 0,0625 = 0,1875 (B vrai). Enfin V(3X + 5) = 3² × V(X) = 9 × (2/9) = 2 (C vrai, D faux car la constante ajoutée disparaît et le facteur passe au carré)."
 ],
 [
  "H6-10",
  "variables-aleatoires-continues",
  "Soit X ~ N(50, 16). On donne Φ(1,5) = 0,9332 et Φ(2) = 0,9772. Quelles affirmations sont vraies ?",
  [
   "L'écart-type de X vaut σ = 4",
   "P(X ≤ 44) = 0,0668",
   "P(42 ≤ X ≤ 58) = 0,9544",
   "P(X ≤ 44) = −0,9332"
  ],
  "ABC",
  "Dans N(50, 16), la variance vaut 16 donc σ = 4 (A vrai). Pour X ≤ 44, z = (44 − 50)/4 = −1,5 donc Φ(−1,5) = 1 − Φ(1,5) = 0,0668 (B vrai, D faux). Pour [42 ; 58], on est à ±2σ donc P = 2Φ(2) − 1 = 0,9544 (C vrai)."
 ],
 [
  "H6-11",
  "variables-aleatoires-continues",
  "Soit X ~ N(10, σ²). On donne Φ(1,645) ≈ 0,95, Φ(1,96) = 0,975 et Φ(2,33) ≈ 0,99. Quelles affirmations sont vraies ?",
  [
   "Si σ = 2, le seuil a tel que P(X ≤ a) = 0,95 vaut environ 13,29",
   "Si P(8 ≤ X ≤ 12) = 0,95, alors σ ≈ 1,02",
   "Si σ = 2, un intervalle centré [10 − 2t ; 10 + 2t] contenant 98 % des valeurs correspond à t = 2,33",
   "Pour trouver a tel que P(X ≤ a) = 0,025, on prend z = 1,96 dans a = μ + zσ"
  ],
  "ABC",
  "Pour P(X ≤ a) = 0,95, z = 1,645 donc a = 10 + 1,645 × 2 = 13,29 (A vrai). Pour P(8 ≤ X ≤ 12) = 0,95, 2Φ(2/σ) − 1 = 0,95 donne Φ(2/σ) = 0,975 soit 2/σ = 1,96 et σ ≈ 1,02 (B vrai). Pour 98 % centré, 2Φ(t) − 1 = 0,98 donne Φ(t) = 0,99 soit t = 2,33 (C vrai). D est faux car pour une probabilité inférieure à 0,5, z est négatif (z = −1,96)."
 ],
 [
  "H7-7",
  "theoremes-asymptotiques",
  "Une variable aléatoire X vérifie E(X) = 10 et V(X) = 4, sans que sa loi soit connue. Quelles affirmations sont vraies ?",
  [
   "P(|X − 10| ≥ 5) ≤ 0,16",
   "La borne fournie par Bienaymé-Tchebychev pour P(|X − 10| ≥ 5) est 0,8",
   "P(5 < X < 15) ≥ 0,84",
   "P(|X − 10| ≥ 5) = 0,16"
  ],
  "AC",
  "Bienaymé-Tchebychev donne P(|X − E(X)| ≥ ε) ≤ V(X) / ε². Pour ε = 5 : 4 / 25 = 0,16 (A vraie, B fausse car 4 / 5 oublie le carré). L'événement contraire ]5 ; 15[ donne P(5 < X < 15) ≥ 1 − 0,16 = 0,84 (C vraie). BT fournit un majorant, pas une égalité (D fausse)."
 ],
 [
  "H7-8",
  "theoremes-asymptotiques",
  "Soit X une variable aléatoire positive d'espérance E(X) = 20. Sans autre information sur sa loi, quelles affirmations sont vraies ?",
  [
   "P(X ≥ 50) ≤ 0,4",
   "P(X ≥ 100) ≤ 0,2",
   "P(X ≥ 10) ≤ 2 permet d'affirmer que l'événement est impossible",
   "L'inégalité de Markov s'applique même si X peut prendre des valeurs négatives"
  ],
  "AB",
  "Markov (valable uniquement si X ≥ 0, donc D fausse) donne P(X ≥ a) ≤ E(X) / a : pour a = 50 on obtient 20 / 50 = 0,4 (A vraie) et pour a = 100 on obtient 20 / 100 = 0,2 (B vraie). Pour a = 10, la borne 2 est supérieure à 1 donc inutile (C fausse)."
 ],
 [
  "H7-9",
  "theoremes-asymptotiques",
  "Soit X₁, …, Xₙ un échantillon i.i.d. d'espérance m et de variance σ² = 9. Quelles affirmations sont vraies ?",
  [
   "La variance de la moyenne empirique X̄ₙ vaut 9 / n",
   "L'écart-type de la somme Sₙ = X₁ + … + Xₙ vaut 9√n",
   "Par Bienaymé-Tchebychev, n = 90 suffit pour garantir P(|X̄ₙ − m| ≥ 1) ≤ 0,1",
   "La loi faible des grands nombres garantit que Sₙ − nm tend vers 0 quand n → +∞"
  ],
  "AC",
  "Pour un échantillon i.i.d. de variance σ² = 9 : V(X̄ₙ) = 9 / n (A vraie) et V(Sₙ) = 9n donc σ(Sₙ) = 3√n (B fausse). Par BT, 9 / (n × 1²) ≤ 0,1 équivaut à n ≥ 90 (C vraie). La LFGN porte sur la moyenne X̄ₙ, pas sur la somme Sₙ dont l'écart à nm croît comme √n (D fausse)."
 ],
 [
  "H7-10",
  "theoremes-asymptotiques",
  "Des variables Xᵢ i.i.d. vérifient m = 5 et σ = 3. Pour un échantillon de taille n = 36, avec Φ(2) = 0,9772, quelles affirmations sont vraies ?",
  [
   "La moyenne X̄₃₆ suit approximativement la loi normale N(5 ; 0,25)",
   "P(X̄₃₆ ≤ 6) ≈ 0,9772",
   "Pour centrer-réduire X̄₃₆, on divise X̄₃₆ − 5 par 3",
   "P(|X̄₃₆ − 5| ≥ 1) ≈ 0,0456"
  ],
  "ABD",
  "X̄₃₆ suit approximativement N(5 ; 9/36) = N(5 ; 0,25), d'écart-type σ / √n = 3 / 6 = 0,5 (A vraie, C fausse). En centrant-réduisant : P(X̄₃₆ ≤ 6) ≈ Φ((6 − 5) / 0,5) = Φ(2) = 0,9772 (B vraie). Par symétrie : P(|X̄₃₆ − 5| ≥ 1) ≈ 2(1 − Φ(2)) = 2 × 0,0228 = 0,0456 (D vraie)."
 ],
 [
  "H7-11",
  "theoremes-asymptotiques",
  "Soit Z suivant la loi normale centrée réduite N(0, 1), avec Φ(1,96) = 0,9750 et Φ(1,5) = 0,9332. Quelles affirmations sont vraies ?",
  [
   "P(Z ≥ 1,5) = 0,0668",
   "P(Z ≤ −1,5) = 0,0668",
   "P(|Z| ≤ 1,96) = 0,95",
   "P(|Z| ≥ 1,96) = 0,025"
  ],
  "ABC",
  "A vraie : P(Z ≥ 1,5) = 1 − Φ(1,5) = 0,0668. B vraie : par symétrie, P(Z ≤ −1,5) = 1 − Φ(1,5) = 0,0668. C vraie : P(|Z| ≤ 1,96) = 2Φ(1,96) − 1 = 0,95. D fausse : P(|Z| ≥ 1,96) = 2(1 − Φ(1,96)) = 0,05."
 ],
 [
  "H8-7",
  "introduction-aux-chaines",
  "Parmi les matrices suivantes (notées ligne par ligne), lesquelles peuvent être la matrice de transition d'une chaîne de Markov homogène (convention pᵢⱼ = P(Xₙ₊₁ = j | Xₙ = i), vecteurs lignes) ?",
  [
   "[[0,3 ; 0,7], [0,5 ; 0,5]]",
   "[[0,2 ; 0,3], [0,8 ; 0,7]]",
   "[[1 ; 0], [0,25 ; 0,75]]",
   "[[0,6 ; 0,5 ; −0,1], [0 ; 1 ; 0], [0,2 ; 0,2 ; 0,6]]"
  ],
  "AC",
  "Une matrice de transition est stochastique : coefficients ≥ 0 et chaque ligne somme à 1. A : 0,3 + 0,7 = 1 et 0,5 + 0,5 = 1, tout est positif (oui). B : les lignes valent 0,5 et 1,5, ce sont les colonnes qui somment à 1 (non). C : 1 + 0 = 1 et 0,25 + 0,75 = 1 (oui, l'état 1 est absorbant). D : contient un coefficient négatif (−0,1), impossible pour une probabilité (non)."
 ],
 [
  "H8-8",
  "introduction-aux-chaines",
  "On considère la chaîne de Markov sur E = {1, 2, 3, 4} de matrice de transition P = [[0,5 ; 0,5 ; 0 ; 0], [0 ; 0 ; 1 ; 0], [0 ; 1 ; 0 ; 0], [0,3 ; 0 ; 0 ; 0,7]]. Quelles affirmations sont vraies ?",
  [
   "Les états 2 et 3 sont récurrents.",
   "L'état 1 est absorbant car p₁₁ > 0.",
   "La classe {2, 3} est de période 2.",
   "Les états 1 et 4 sont dans la même classe car 4 → 1."
  ],
  "AC",
  "Les classes communicantes sont {1}, {2, 3} et {4}. A est vraie : {2, 3} est fermée en espace fini donc récurrente. B est fausse : absorbant exige p₁₁ = 1, alors qu'ici p₁₁ = 0,5 et on peut aller vers 2. C est vraie : les seuls retours en 2 sont 2 → 3 → 2 de longueurs 2, 4, 6…, de PGCD 2. D est fausse : il existe 4 → 1 mais pas 1 → 4."
 ],
 [
  "H8-9",
  "introduction-aux-chaines",
  "Pour la météo à 2 états (ordre S, P) de matrice P = [[0,8 ; 0,2], [0,4 ; 0,6]], s'il fait soleil aujourd'hui (μ₀ = (1 ; 0)), que vaut P(X₂ = P) ?",
  [
   "0,04",
   "0,28",
   "0,32",
   "0,44"
  ],
  "B",
  "On calcule μ₁ = μ₀P = (0,8 ; 0,2), puis μ₂(P) = (P²)ₛₚ = 0,8 × 0,2 + 0,2 × 0,6 = 0,16 + 0,12 = 0,28. Attention : on ne met pas pₛₚ au carré (0,2² = 0,04 est faux) et 0,44 correspond à (P²)ₚₚ."
 ],
 [
  "H8-10",
  "introduction-aux-chaines",
  "Avec la même matrice météo P = [[0,8 ; 0,2], [0,4 ; 0,6]] et soleil lundi (μ₀ = (1 ; 0)), quelle est la probabilité de la trajectoire exacte (X₀ = S, X₁ = S, X₂ = P, X₃ = P) ?",
  [
   "0,096",
   "0,312",
   "0,16",
   "0,28"
  ],
  "A",
  "La probabilité d'une trajectoire précise est le produit μ₀(S) × pₛₛ × pₛₚ × pₚₚ = 1 × 0,8 × 0,2 × 0,6 = 0,096. La valeur 0,312 est P(X₃ = P), qui somme toutes les trajectoires terminant en P."
 ],
 [
  "H8-11",
  "introduction-aux-chaines",
  "Parmi les affirmations suivantes sur une chaîne de Markov homogène à espace d'états fini, lesquelles sont vraies ?",
  [
   "Une chaîne finie possède toujours au moins une classe récurrente.",
   "Si un état i possède une boucle (pᵢᵢ > 0), alors sa classe est apériodique.",
   "Si les retours en i sont possibles en 2 pas et en 3 pas, la période de i vaut 2.",
   "La propriété de Markov implique que les variables X₀, X₁, X₂, … sont indépendantes."
  ],
  "AB",
  "A est vraie : en espace fini, il existe toujours au moins une classe fermée, donc récurrente. B est vraie : une boucle donne un retour de longueur 1, donc le PGCD des longueurs de retour vaut 1. C est fausse : la période vaut pgcd(2, 3) = 1, pas 2. D est fausse : Xₙ₊₁ dépend de Xₙ, la propriété de Markov n'est pas l'indépendance."
 ],
 [
  "H8-12",
  "introduction-aux-chaines",
  "Une chaîne à 2 états a pour matrice M = [[0,6 ; 0,4], [0,5 ; 0,5]]. Quelle est sa distribution invariante d = (d₁ ; d₂) et quelle est la limite de P(Xₙ = 1) quand n → +∞ ?",
  [
   "d = (5/9 ; 4/9) et P(Xₙ = 1) → 5/9 quelle que soit la loi initiale.",
   "d = (4/9 ; 5/9) et P(Xₙ = 1) → 4/9 quelle que soit la loi initiale.",
   "d = (0,6 ; 0,4) et la limite dépend de la loi initiale.",
   "Il existe une infinité de distributions invariantes."
  ],
  "A",
  "Avec a = 0,4 et b = 0,5, l'équation dM = d et d₁ + d₂ = 1 donne 0,4 d₁ = 0,5 d₂, soit d₁ = 0,5 / (0,4 + 0,5) = 5/9 et d₂ = 4/9. Tous les coefficients de M étant strictement positifs, la chaîne est régulière et P(Xₙ = 1) converge vers 5/9 quelle que soit la loi initiale."
 ]
];

const QUESTIONS = RAW.map(([id, ch, q, opts, ok, ex]) => ({ id: String(id), ch, q, opts, ok: ok.split('').map((l) => 'ABCD'.indexOf(l)), ex }));

const STEPS = [
 {
  "id": "vocabulaire-ensembles-definition",
  "icon": "",
  "title": "Vocabulaire, ensembles et définition d'une probabilité",
  "min": 24,
  "anchor": "vocabulaire-ensembles-definition",
  "recap": [
   "Un <b>univers</b> <span class=\"math\">Ω</span> rassemble toutes les issues, un <b>événement</b> est une partie <span class=\"math\">A ⊂ Ω</span>, et les <b>lois de De Morgan</b> transforment « au moins un » en contraire de « aucun » (<span class=\"math\"><span style=\"text-decoration:overline\">A ∪ B</span> = <span style=\"text-decoration:overline\">A</span> ∩ <span style=\"text-decoration:overline\">B</span></span>).",
   "Un <b>système complet</b> <span class=\"math\">(A<sub>1</sub>, …, A<sub>n</sub>)</span> est une famille d'événements deux à deux incompatibles de réunion <span class=\"math\">Ω</span> : on a alors <span class=\"math\">∑ P(A<sub>i</sub>) = 1</span> et <span class=\"math\">P(B) = ∑ P(B ∩ A<sub>i</sub>)</span>.",
   "Une <b>probabilité</b> est une application <span class=\"math\">P : ℱ → [0, 1]</span> telle que <span class=\"math\">P(Ω) = 1</span> et <span class=\"math\">P(⋃<sub>i ∈ I</sub> A<sub>i</sub>) = ∑<sub>i ∈ I</sub> P(A<sub>i</sub>)</span> pour toute famille finie ou dénombrable d'événements deux à deux incompatibles.",
   "De ces axiomes découlent <span class=\"math\">P(∅) = 0</span>, <span class=\"math\">P(<span style=\"text-decoration:overline\">A</span>) = 1 − P(A)</span>, la croissance (<span class=\"math\">A ⊂ B ⇒ P(A) ≤ P(B)</span>) et <span class=\"math\">P(A ∪ B) = P(A) + P(B) − P(A ∩ B)</span>.",
   "Sur un univers <b>fini</b>, <span class=\"math\">P</span> est déterminée par des réels <span class=\"math\">p<sub>i</sub> ≥ 0</span> de somme 1 ; en cas d'équiprobabilité, <span class=\"math\">P(A) = card(A) / card(Ω)</span>.",
   "Sur un univers <b>infini dénombrable</b>, <span class=\"math\">∑<sub>n ≥ 1</sub> p<sub>n</sub> = 1</span> (pas d'équiprobabilité sur <span class=\"math\">ℕ</span>), et une série géométrique de raison <span class=\"math\">|q| &lt; 1</span> a pour somme <span class=\"math\">premier terme / (1 − q)</span>."
  ],
  "cards": [
   [
    "Quels sont les deux axiomes qui définissent une probabilité P : ℱ → [0, 1] ?",
    "1) P(Ω) = 1 ; 2) pour toute famille finie ou dénombrable d'événements deux à deux incompatibles (Aᵢ ∩ Aⱼ = ∅ pour i ≠ j), P(⋃ Aᵢ) = ∑ P(Aᵢ)."
   ],
   [
    "Que disent les lois de De Morgan et comment les traduire en français ?",
    "Complémentaire de (A ∪ B) = Ā ∩ B̄ (contraire de « au moins un » = « aucun ») ; complémentaire de (A ∩ B) = Ā ∪ B̄ (contraire de « tous » = « au moins un ne l'est pas »)."
   ],
   [
    "Quand dit-on que (A₁, ..., Aₙ) est un système complet d'événements ?",
    "Les Aᵢ sont deux à deux incompatibles (Aᵢ ∩ Aⱼ = ∅ pour i ≠ j) et leur réunion vaut Ω. Alors ∑ P(Aᵢ) = 1 et pour tout événement B, P(B) = ∑ P(B ∩ Aᵢ)."
   ],
   [
    "Quelle est la formule générale de P(A ∪ B) et quand peut-on simplement additionner P(A) et P(B) ?",
    "P(A ∪ B) = P(A) + P(B) − P(A ∩ B). Elle se simplifie en P(A) + P(B) uniquement si A et B sont incompatibles (A ∩ B = ∅)."
   ],
   [
    "Quelle est la somme d'une série géométrique de raison q avec |q| < 1 ?",
    "Somme = premier terme / (1 − q). En particulier, ∑ (n ≥ 0) qⁿ = 1 / (1 − q) et ∑ (n ≥ 1) qⁿ = q / (1 − q)."
   ],
   [
    "Peut-on définir une probabilité équiprobable (uniforme) sur un univers infini dénombrable comme ℕ ?",
    "Non : si pₙ = c pour tout n, la série ∑ c vaut 0 (si c = 0) ou +∞ (si c > 0), jamais 1."
   ]
  ],
  "qs": [
   "B1",
   "H1-1",
   "H1-3",
   "H1-5",
   "H4-3",
   "H5-4",
   "H1-7",
   "H1-8",
   "H1-9",
   "H1-10",
   "H1-11"
  ]
 },
 {
  "id": "equiprobabilite-denombrement",
  "icon": "",
  "title": "Équiprobabilité et dénombrement",
  "min": 25,
  "anchor": "equiprobabilite-denombrement",
  "recap": [
   "<b>Équiprobabilité</b> : sur un univers fini à issues équiprobables, <span class=\"math\">P(A) = card A / card Ω</span> ; choisis toujours un univers équiprobable (dés discernables, couples ordonnés) et passe au complémentaire <span class=\"math\">P(A) = 1 − P(Ā)</span> dès qu'on lit « au moins un ».",
   "<b>Principes de base</b> : on <b>additionne</b> les effectifs de cas disjoints (« ou » exclusif, sinon on retire l'intersection) et on <b>multiplie</b> les choix successifs (« et puis »).",
   "<b>Modèles ordonnés</b> : avec répétition, <span class=\"math\">n<sup>p</sup></span> (<span class=\"math\">p</span>-listes, avec remise) ; sans répétition, <span class=\"math\">A<sub>n</sub><sup>p</sup> = n(n − 1)⋯(n − p + 1)</span> (arrangements, sans remise) ; tous rangés, <span class=\"math\">n!</span> (permutations) et <span class=\"math\">n! / (n<sub>1</sub>! ⋯ n<sub>k</sub>!)</span> pour les anagrammes avec répétitions.",
   "<b>Combinaisons</b> : sans ordre ni répétition (simultané, main, comité), <span class=\"math\">C(n, p) = n! / (p! (n − p)!)</span>, avec <span class=\"math\">C(n, p) = C(n, n − p)</span>, Pascal <span class=\"math\">C(n, p) = C(n − 1, p − 1) + C(n − 1, p)</span>, <span class=\"math\">∑ C(n, k) = 2<sup>n</sup></span> et le binôme de Newton.",
   "<b>Urnes et cohérence</b> : compte numérateur et dénominateur dans le <b>même modèle</b> ; si l'événement ignore l'ordre, le tirage simultané (<span class=\"math\">C(N<sub>1</sub>, k) C(N − N<sub>1</sub>, p − k) / C(N, p)</span>) donne la même probabilité que le tirage successif sans remise.",
   "<b>Contraintes classiques</b> : objets regroupés par la technique des <b>blocs</b>, objets séparés par la technique des <b>trous</b>, table ronde en <span class=\"math\">(n − 1)!</span>, et jamais de choix partiel complété au hasard qui surcompte."
  ],
  "cards": [
   [
    "Quand peut-on appliquer la formule de Laplace P(A) = card A / card Ω ?",
    "Uniquement sur un univers Ω fini dont toutes les issues élémentaires ont la même probabilité (1 / card Ω). On choisit donc Ω pour que ses issues soient équiprobables (par exemple des couples ordonnés pour deux dés)."
   ],
   [
    "Quelle différence entre p-liste, arrangement et combinaison de p éléments parmi n ?",
    "p-liste : ordre et répétition, nᵖ. Arrangement : ordre sans répétition, A(n, p) = n! / (n − p)!. Combinaison : ni ordre ni répétition, C(n, p) = n! / (p! (n − p)!)."
   ],
   [
    "Comment compter les anagrammes d'un mot de n lettres avec lettres répétées ?",
    "On divise n! par le produit des factorielles des répétitions : n! / (n₁! × n₂! × … × nₖ!). Par exemple, ANANAS (A×3, N×2, S×1) possède 6! / (3! × 2! × 1!) = 60 anagrammes."
   ],
   [
    "Quelles sont les trois propriétés essentielles des coefficients binomiaux C(n, p) ?",
    "Symétrie : C(n, p) = C(n, n − p). Relation de Pascal : C(n, p) = C(n − 1, p − 1) + C(n − 1, p). Somme d'une ligne : ∑ C(n, k) = 2ⁿ pour k de 0 à n."
   ],
   [
    "Quelle est la probabilité d'obtenir exactement k objets de type 1 en tirant simultanément p objets parmi N (dont N₁ de type 1) ?",
    "C(N₁, k) × C(N − N₁, p − k) / C(N, p). Ce résultat est identique en tirage successif sans remise tant que l'événement ne dépend pas de l'ordre."
   ],
   [
    "Comment traiter les contraintes « regroupés », « jamais côte à côte » et « autour d'une table ronde » ?",
    "Ensemble : technique des blocs (ordonner les blocs puis l'intérieur de chaque bloc). Séparés : technique des trous (m objets sans contrainte créent m + 1 trous). Table ronde de n personnes : (n − 1)! placements."
   ]
  ],
  "qs": [
   "H2-1",
   "H2-3",
   "H2-4",
   "H2-5",
   "H2-6",
   "H3-3",
   "H3-4",
   "H4-5",
   "H5-1",
   "H2-7",
   "H2-8"
  ]
 },
 {
  "id": "probabilites-conditionnelles-bayes",
  "icon": "",
  "title": "Probabilités conditionnelles, Bayes et indépendance",
  "min": 18,
  "anchor": "probabilites-conditionnelles-bayes",
  "recap": [
   "<b>Conditionnelle et composées :</b> <span class=\"math\">P<sub>B</sub>(A) = P(A ∩ B) / P(B)</span> (pour <span class=\"math\">P(B) &gt; 0</span>) est une probabilité (donc <span class=\"math\">P<sub>B</sub>(Ā) = 1 − P<sub>B</sub>(A)</span>), et <span class=\"math\">P(A ∩ B) = P(A) × P<sub>A</sub>(B)</span> donne le produit le long d'un chemin d'arbre.",
   "<b>Arbre pondéré :</b> les branches issues d'un même nœud somment à 1, celles du 2e niveau portent des probabilités conditionnelles, et la somme des feuilles vaut 1.",
   "<b>Probabilités totales :</b> pour un système complet <span class=\"math\">{B<sub>1</sub>, …, B<sub>n</sub>}</span> (incompatibles, réunion <span class=\"math\">Ω</span>), <span class=\"math\">P(A) = ∑ P(B<sub>i</sub>) × P<sub>B<sub>i</sub></sub>(A)</span> (somme des chemins menant à <span class=\"math\">A</span>).",
   "<b>Formule de Bayes :</b> <span class=\"math\">P<sub>A</sub>(B<sub>k</sub>) = [P(B<sub>k</sub>) × P<sub>B<sub>k</sub></sub>(A)] / P(A)</span> permet de passer de la sensibilité <span class=\"math\">P<sub>M</sub>(T)</span> à la valeur prédictive <span class=\"math\">P<sub>T</sub>(M)</span> (à redémontrer à l'examen).",
   "<b>Indépendance :</b> <span class=\"math\">P(A ∩ B) = P(A) × P(B)</span> se transmet aux complémentaires et donne <span class=\"math\">P(au moins un) = 1 − ∏ P(Ā<sub>i</sub>)</span> pour des répétitions indépendantes.",
   "<b>Pièges classiques :</b> deux événements incompatibles de probabilités non nulles ne sont jamais indépendants, et l'indépendance deux à deux n'implique pas l'indépendance mutuelle (contre-exemple des deux pièces)."
  ],
  "cards": [
   [
    "Comment est définie la probabilité conditionnelle de A sachant B ?",
    "P_B(A) = P(A | B) = P(A ∩ B) / P(B), définie uniquement si P(B) > 0. En situation d'équiprobabilité : card(A ∩ B) / card(B)."
   ],
   [
    "Qu'est-ce qu'un système complet d'événements ?",
    "Des événements B₁, …, Bₙ deux à deux incompatibles (Bᵢ ∩ Bⱼ = ∅ pour i ≠ j) dont la réunion vaut Ω. Le cas le plus courant est {B, B̄}."
   ],
   [
    "Que donne la formule des probabilités totales ?",
    "P(A) = ∑ P(Bᵢ) × P_Bᵢ(A) pour un système complet {B₁, …, Bₙ}. Sur un arbre, on additionne les probabilités des chemins qui mènent à A."
   ],
   [
    "Quelle est la formule de Bayes ?",
    "P_A(Bₖ) = P(Bₖ) × P_Bₖ(A) / P(A) = [P(Bₖ) × P_Bₖ(A)] / [∑ P(Bᵢ) × P_Bᵢ(A)]. Elle permet de remonter de l'effet observé A vers la cause Bₖ."
   ],
   [
    "Quand deux événements A et B sont-ils indépendants ?",
    "P(A ∩ B) = P(A) × P(B), ou encore P_B(A) = P(A) si P(B) > 0. L'indépendance se transmet aux événements complémentaires (A et B̄, Ā et B, Ā et B̄)."
   ],
   [
    "Deux événements de probabilités non nulles peuvent-ils être à la fois incompatibles et indépendants ?",
    "Non. S'ils sont incompatibles, P(A ∩ B) = 0, alors que P(A) × P(B) > 0. Savoir que A est réalisé implique que B ne l'est pas."
   ]
  ],
  "qs": [
   "B2",
   "H1-2",
   "H2-2",
   "H3-1",
   "H3-2",
   "H3-5",
   "H3-6",
   "H3-7",
   "H3-8",
   "H3-9",
   "H3-10"
  ]
 },
 {
  "id": "variables-aleatoires-discretes",
  "icon": "",
  "title": "Variables aléatoires discrètes : loi, espérance, variance",
  "min": 18,
  "anchor": "variables-aleatoires-discretes",
  "recap": [
   "<b>Loi discrète</b> : associe à chaque valeur <span class=\"math\">x<sub>i</sub> ∈ X(Ω)</span> sa probabilité <span class=\"math\">p<sub>i</sub> = P(X = x<sub>i</sub>) ≥ 0</span> avec <span class=\"math\">∑ p<sub>i</sub> = 1</span> (vérification systématique).",
   "<b>Fonction de répartition</b> : <span class=\"math\">F(x) = P(X ≤ x)</span> est en escalier, croissante de 0 à 1, continue à droite avec un saut de hauteur <span class=\"math\">P(X = x<sub>i</sub>)</span> en chaque <span class=\"math\">x<sub>i</sub></span> ; <span class=\"math\">P(a &lt; X ≤ b) = F(b) − F(a)</span> et <span class=\"math\">&lt;</span> diffère de <span class=\"math\">≤</span>.",
   "<b>Espérance et linéarité</b> : <span class=\"math\">E(X) = ∑ x<sub>i</sub> p<sub>i</sub></span> (moyenne à long terme), <span class=\"math\">E(aX + b) = a E(X) + b</span> et <span class=\"math\">E(X + Y) = E(X) + E(Y)</span> toujours ; un jeu est équitable si <span class=\"math\">E(gain net) = 0</span>.",
   "<b>Théorème de transfert</b> : <span class=\"math\">E(g(X)) = ∑ g(x<sub>i</sub>) p<sub>i</sub></span>, en particulier <span class=\"math\">E(X<sup>2</sup>) = ∑ x<sub>i</sub><sup>2</sup> p<sub>i</sub></span>, mais en général <span class=\"math\">E(X<sup>2</sup>) ≠ (E(X))<sup>2</sup></span>.",
   "<b>Variance et écart-type</b> : par König-Huygens, <span class=\"math\">V(X) = E(X<sup>2</sup>) − (E(X))<sup>2</sup> ≥ 0</span> et <span class=\"math\">σ(X) = √V(X)</span> ; par transformation affine, <span class=\"math\">V(aX + b) = a<sup>2</sup> V(X)</span> et <span class=\"math\">σ(aX + b) = |a| σ(X)</span>.",
   "<b>Centrée réduite et somme indépendante</b> : <span class=\"math\">X* = (X − E(X)) / σ(X)</span> vérifie <span class=\"math\">E(X*) = 0</span> et <span class=\"math\">V(X*) = 1</span> ; pour deux v.a. indépendantes, <span class=\"math\">V(X<sub>1</sub> + X<sub>2</sub>) = V(X<sub>1</sub>) + V(X<sub>2</sub>)</span> (on additionne les variances, pas les écarts-types)."
  ],
  "cards": [
   [
    "Quelle est la condition nécessaire et suffisante pour que des nombres p_i forment la loi d'une variable aléatoire discrète X ?",
    "Chaque p_i doit vérifier p_i ≥ 0 et leur somme sur X(Ω) doit valoir 1 : ∑ P(X = x_i) = 1."
   ],
   [
    "Comment calculer P(a < X ≤ b) et P(X > a) à partir de la fonction de répartition F ?",
    "P(a < X ≤ b) = F(b) − F(a) et P(X > a) = 1 − F(a). En discret, les inégalités < et ≤ ne sont pas équivalentes."
   ],
   [
    "Qu'énonce le théorème de transfert pour une fonction g ?",
    "E(g(X)) = ∑ g(x_i) P(X = x_i). Il permet notamment de calculer E(X²) = ∑ x_i² p_i sans déterminer la loi de X²."
   ],
   [
    "Quelle est la formule de König-Huygens pour la variance ?",
    "V(X) = E(X²) − (E(X))², toujours positive ou nulle. L'écart-type vaut σ(X) = √V(X) et s'exprime dans la même unité que X."
   ],
   [
    "Comment évoluent espérance, variance et écart-type pour Y = aX + b ?",
    "E(aX + b) = a E(X) + b ; V(aX + b) = a² V(X) ; σ(aX + b) = |a| σ(X). La constante b disparaît de la variance."
   ],
   [
    "Comment définir la variable aléatoire centrée réduite X* associée à X (avec σ(X) > 0) ?",
    "X* = (X − E(X)) / σ(X). Elle vérifie E(X*) = 0 et V(X*) = 1."
   ]
  ],
  "qs": [
   "B6",
   "H4-1",
   "H4-4",
   "H5-5",
   "H6-3",
   "H4-7",
   "H4-8"
  ]
 },
 {
  "id": "lois-discretes-classiques",
  "icon": "",
  "title": "Lois discrètes classiques",
  "min": 15,
  "anchor": "lois-discretes-classiques",
  "recap": [
   "<b>Uniforme discrète</b> <span class=\"math\">U({1, …, n})</span> : <span class=\"math\">P(X = k) = 1/n</span>, <span class=\"math\">E(X) = (n + 1)/2</span>, <span class=\"math\">V(X) = (n<sup>2</sup> − 1)/12</span> (sur <span class=\"math\">{a, …, b}</span>, <span class=\"math\">E = (a + b)/2</span> et <span class=\"math\">n = b − a + 1</span>).",
   "<b>Bernoulli</b> <span class=\"math\">B(p)</span> : une épreuve à 2 issues (<span class=\"math\">X ∈ {0, 1}</span>), <span class=\"math\">P(X = 1) = p</span>, <span class=\"math\">E(X) = p</span>, <span class=\"math\">V(X) = p(1 − p)</span> ; c'est la brique de base des lois binomiale et géométrique.",
   "<b>Binomiale</b> <span class=\"math\">B(n, p)</span> : nombre de succès sur <span class=\"math\">n</span> épreuves de Bernoulli identiques et indépendantes (avec remise ou grande population), <span class=\"math\">P(X = k) = C(n, k)p<sup>k</sup>(1 − p)<sup>n−k</sup></span>, <span class=\"math\">E(X) = np</span>, <span class=\"math\">V(X) = np(1 − p)</span>.",
   "<b>Géométrique</b> <span class=\"math\">G(p)</span> : rang du premier succès (<span class=\"math\">X ≥ 1</span>), <span class=\"math\">P(X = k) = (1 − p)<sup>k−1</sup>p</span>, <span class=\"math\">P(X &gt; k) = (1 − p)<sup>k</sup></span>, <span class=\"math\">E(X) = 1/p</span>, <span class=\"math\">V(X) = (1 − p)/p<sup>2</sup></span>, avec propriété d'<b>absence de mémoire</b>.",
   "<b>Poisson</b> <span class=\"math\">P(λ)</span> : comptage d'événements rares sur un intervalle (<span class=\"math\">X ∈ ℕ</span>), <span class=\"math\">P(X = k) = e<sup>−λ</sup>λ<sup>k</sup>/k!</span>, <span class=\"math\">E(X) = V(X) = λ</span> ; calcul de proche en proche par <span class=\"math\">P(X = k) = P(X = k − 1) × λ/k</span> et approximation <span class=\"math\">B(n, p) ≈ P(np)</span> si <span class=\"math\">n ≥ 30</span>, <span class=\"math\">p ≤ 0,1</span>, <span class=\"math\">np ≤ 10</span>.",
   "<b>Réflexes examen</b> : toujours justifier la loi (épreuve, succès, <span class=\"math\">p</span>, identique et indépendant), calculer « au moins un » par le complémentaire <span class=\"math\">1 − P(X = 0)</span>, et ne pas oublier <span class=\"math\">V(aX + b) = a<sup>2</sup>V(X)</span>."
  ],
  "cards": [
   [
    "Quelles sont les formules de la loi binomiale B(n, p) (probabilité, espérance, variance) ?",
    "P(X = k) = C(n, k) pᵏ (1 − p)ⁿ⁻ᵏ pour k ∈ {0, …, n} ; E(X) = np ; V(X) = np(1 − p)."
   ],
   [
    "Comment prouver rapidement que E(X) = np et V(X) = np(1 − p) pour X ~ B(n, p) ?",
    "On écrit X = X₁ + … + Xₙ avec Xᵢ ~ B(p) indépendantes. Par linéarité, E(X) = ∑ E(Xᵢ) = np ; par indépendance, V(X) = ∑ V(Xᵢ) = np(1 − p)."
   ],
   [
    "Quelles sont les formules clés de la loi géométrique G(p) et que signifie l'absence de mémoire ?",
    "Pour k ≥ 1 : P(X = k) = (1 − p)ᵏ⁻¹ p, P(X > k) = (1 − p)ᵏ, E(X) = 1/p, V(X) = (1 − p)/p². Absence de mémoire : P(X > m + n | X > m) = P(X > n)."
   ],
   [
    "Quelles sont les formules de la loi de Poisson P(λ) et comment calculer ses termes à la main ?",
    "Pour k ∈ ℕ : P(X = k) = e⁻λ λᵏ / k!, E(X) = V(X) = λ. À la main, à partir de e⁻λ, on calcule P(X = k) = P(X = k − 1) × λ/k."
   ],
   [
    "Quand peut-on approcher une loi binomiale B(n, p) par une loi de Poisson ?",
    "Lorsque n est grand et p petit (règle usuelle : n ≥ 30, p ≤ 0,1 et np ≤ 10 environ) : on approche B(n, p) par P(np)."
   ],
   [
    "Quelle différence entre loi binomiale et tirages sans remise, et entre binomiale et géométrique ?",
    "Sans remise, les tirages ne sont pas indépendants (ce n'est pas une binomiale, sauf très grande population). En binomiale, n est fixé et on compte les succès ; en géométrique, on s'arrête au premier succès."
   ]
  ],
  "qs": [
   "B3",
   "B4",
   "H5-2",
   "H5-3",
   "H5-7",
   "H5-8",
   "H5-9",
   "H5-10",
   "H5-11"
  ]
 },
 {
  "id": "variables-aleatoires-continues",
  "icon": "",
  "title": "Variables aléatoires continues et lois classiques",
  "min": 18,
  "anchor": "variables-aleatoires-continues",
  "recap": [
   "<b>Densité <span class=\"math\">f</span></b> : <span class=\"math\">f ≥ 0</span> et aire totale = 1 ; en continu <span class=\"math\">P(X = a) = 0</span>, donc <span class=\"math\">≤</span> et <span class=\"math\">&lt;</span> donnent le même résultat et <span class=\"math\">f(a)</span> n'est pas une probabilité.",
   "<b>Fonction de répartition <span class=\"math\">F</span></b> : <span class=\"math\">F(x) = P(X ≤ x)</span>, <span class=\"math\">P(X &gt; a) = 1 − F(a)</span> et <span class=\"math\">P(a ≤ X ≤ b) = F(b) − F(a)</span> ; pour toute transformation affine, <span class=\"math\">E(aX + b) = aE(X) + b</span> et <span class=\"math\">V(aX + b) = a<sup>2</sup>V(X)</span>.",
   "<b>Loi uniforme <span class=\"math\">U([a ; b])</span></b> : <span class=\"math\">f = 1/(b − a)</span>, proba = longueur intersectée avec <span class=\"math\">[a ; b]</span> divisée par <span class=\"math\">b − a</span>, <span class=\"math\">E = (a + b)/2</span> et <span class=\"math\">V = (b − a)<sup>2</sup>/12</span>.",
   "<b>Loi exponentielle <span class=\"math\">E(λ)</span></b> : <span class=\"math\">F(x) = 1 − e<sup>−λx</sup></span>, <span class=\"math\">P(X &gt; t) = e<sup>−λt</sup></span>, <span class=\"math\">E = 1/λ</span>, <span class=\"math\">V = 1/λ<sup>2</sup></span>, et absence de mémoire <span class=\"math\">P(X &gt; s + t | X &gt; s) = P(X &gt; t)</span>.",
   "<b>Loi normale <span class=\"math\">N(μ, σ<sup>2</sup>)</span></b> : le 2<sup>e</sup> paramètre est la variance ; <span class=\"math\">Z = (X − μ)/σ ~ N(0, 1)</span>, <span class=\"math\">Φ(−z) = 1 − Φ(z)</span>, <span class=\"math\">P(−z ≤ Z ≤ z) = 2Φ(z) − 1</span> et règle 68-95-99,7 à <span class=\"math\">±1σ, ±2σ, ±3σ</span>.",
   "<b>Calcul inverse et examen</b> : lire <span class=\"math\">Φ(z) = p</span> dans le corps de la table puis poser <span class=\"math\">a = μ + zσ</span> (avec <span class=\"math\">z &lt; 0</span> si <span class=\"math\">p &lt; 0,5</span> ; valeurs clés : 1,645 pour 0,95 ; 1,96 pour 0,975 ; 2,33 pour 0,99)."
  ],
  "cards": [
   [
    "Quelles sont les deux conditions d'une densité f et que vaut P(X = a) en continu ?",
    "f(x) ≥ 0 pour tout x et l'aire totale sous la courbe de f vaut 1. En continu, P(X = a) = 0 pour toute valeur a (aire d'un segment de largeur nulle), donc ≤ et < donnent la même probabilité."
   ],
   [
    "Quelles sont les 3 formules de calcul de probabilité à partir de la fonction de répartition F ?",
    "F(x) = P(X ≤ x), P(X > a) = 1 − F(a) et P(a ≤ X ≤ b) = F(b) − F(a)."
   ],
   [
    "Pour une loi uniforme X ~ U([a ; b]), que valent f(x), P(c ≤ X ≤ d), E(X) et V(X) ?",
    "f(x) = 1/(b − a) sur [a ; b] (0 ailleurs), P(c ≤ X ≤ d) = (d − c)/(b − a) après intersection avec [a ; b], E(X) = (a + b)/2 et V(X) = (b − a)²/12."
   ],
   [
    "Pour une loi exponentielle X ~ E(λ), que valent F(x), P(X > t), E(X), V(X) et la propriété d'absence de mémoire ?",
    "F(x) = 1 − e^(−λx), P(X > t) = e^(−λt), E(X) = 1/λ, V(X) = 1/λ². Absence de mémoire : P(X > s + t | X > s) = P(X > t) pour tous s, t ≥ 0."
   ],
   [
    "Comment centrer-réduire X ~ N(μ, σ²) et que dit la règle 68-95-99,7 ?",
    "Z = (X − μ)/σ suit N(0, 1) et P(X ≤ a) = Φ((a − μ)/σ). Règle 68-95-99,7 : environ 68 % dans [μ − σ ; μ + σ], 95 % dans [μ − 2σ ; μ + 2σ], 99,7 % dans [μ − 3σ ; μ + 3σ]."
   ],
   [
    "Comment calculer une probabilité sur un intervalle centré autour de μ et effectuer un calcul inverse ?",
    "P(μ − tσ ≤ X ≤ μ + tσ) = 2Φ(t) − 1. En calcul inverse pour P(X ≤ a) = p, on lit z dans le corps de la table (Φ(z) = p, avec signe négatif si p < 0,5) puis a = μ + zσ (z = 1,645 pour 0,95 ; 1,96 pour 0,975 ; 2,33 pour 0,99)."
   ]
  ],
  "qs": [
   "B5",
   "B7",
   "B8",
   "H4-6",
   "H6-1",
   "H6-4",
   "H6-7",
   "H6-8",
   "H6-9",
   "H6-10",
   "H6-11"
  ]
 },
 {
  "id": "theoremes-asymptotiques",
  "icon": "",
  "title": "Théorèmes asymptotiques",
  "min": 23,
  "anchor": "theoremes-asymptotiques",
  "recap": [
   "<b>Markov</b> (<span class=\"math\">X ≥ 0</span>) : <span class=\"math\">P(X ≥ a) ≤ E(X) / a</span> ; <b>Bienaymé-Tchebychev</b> (toute loi) : <span class=\"math\">P(|X − E(X)| ≥ ε) ≤ V(X) / ε<sup>2</sup></span> et <span class=\"math\">P(|X − E(X)| &lt; ε) ≥ 1 − V(X) / ε<sup>2</sup></span> (démontrée par Markov sur <span class=\"math\">(X − E(X))<sup>2</sup></span>).",
   "Pour un échantillon <b>i.i.d.</b> de taille <span class=\"math\">n</span> : <span class=\"math\">E(S<sub>n</sub>) = nm</span>, <span class=\"math\">V(S<sub>n</sub>) = nσ<sup>2</sup></span>, <span class=\"math\">E(X̄<sub>n</sub>) = m</span> et <span class=\"math\">V(X̄<sub>n</sub>) = σ<sup>2</sup> / n</span>.",
   "<b>Loi faible des grands nombres</b> : <span class=\"math\">P(|X̄<sub>n</sub> − m| ≥ ε) ≤ σ<sup>2</sup> / (nε<sup>2</sup>) → 0</span> ; pour trouver <span class=\"math\">n</span> avec BT, on impose <span class=\"math\">n ≥ σ<sup>2</sup> / (α ε<sup>2</sup>)</span> (et <span class=\"math\">p(1 − p) ≤ 1/4</span> pour une fréquence).",
   "<b>Théorème central limite</b> (<span class=\"math\">n ≥ 30</span>) : <span class=\"math\">(X̄<sub>n</sub> − m) / (σ / √n) = (S<sub>n</sub> − nm) / (σ√n) ≈ N(0, 1)</span>, avec <span class=\"math\">P(Z ≥ z) = 1 − Φ(z)</span> et <span class=\"math\">P(|Z| ≤ z) = 2Φ(z) − 1</span> (<span class=\"math\">Φ(1,96) = 0,975</span>).",
   "<b>Approximation de B(n, p)</b> : loi de Poisson <span class=\"math\">P(λ = np)</span> si <span class=\"math\">n ≥ 30</span>, <span class=\"math\">p ≤ 0,1</span> et <span class=\"math\">np ≤ 10</span> ; loi normale <span class=\"math\">N(np, np(1 − p))</span> si <span class=\"math\">n ≥ 30</span>, <span class=\"math\">np ≥ 5</span> et <span class=\"math\">n(1 − p) ≥ 5</span>.",
   "<b>Correction de continuité</b> pour l'approximation normale : <span class=\"math\">P(X ≤ k) ≈ P(Y ≤ k + 0,5)</span> et <span class=\"math\">P(X ≥ k) ≈ P(Y ≥ k − 0,5)</span> ; une borne (Markov/BT) est universelle mais bien moins précise que le TCL."
  ],
  "cards": [
   [
    "Énoncer l'inégalité de Markov et sa condition d'application.",
    "Si X ≥ 0 admet une espérance, pour tout a > 0 : P(X ≥ a) ≤ E(X) / a. Elle ne s'applique pas directement si X peut être négative."
   ],
   [
    "Énoncer l'inégalité de Bienaymé-Tchebychev et sa démonstration.",
    "P(|X − E(X)| ≥ ε) ≤ V(X) / ε² et, par complémentaire, P(|X − E(X)| < ε) ≥ 1 − V(X) / ε². Preuve : appliquer Markov à Y = (X − E(X))² ≥ 0 avec a = ε²."
   ],
   [
    "Espérance et variance de la somme Sₙ et de la moyenne X̄ₙ d'un échantillon i.i.d. ?",
    "E(Sₙ) = nm, V(Sₙ) = nσ² (écart-type σ√n) ; E(X̄ₙ) = m, V(X̄ₙ) = σ² / n (écart-type σ / √n)."
   ],
   [
    "Quelle est la formule du théorème central limite (TCL) ?",
    "Pour n grand (en pratique n ≥ 30), Zₙ = (X̄ₙ − m) / (σ / √n) = (Sₙ − nm) / (σ√n) suit approximativement N(0, 1)."
   ],
   [
    "Quand approcher B(n, p) par Poisson ou par une loi normale ?",
    "Poisson P(λ = np) si n ≥ 30, p ≤ 0,1 et np ≤ 10 (événements rares). Normale N(np, np(1 − p)) si n ≥ 30, np ≥ 5 et n(1 − p) ≥ 5."
   ],
   [
    "Comment appliquer la correction de continuité pour une binomiale approchée par une normale Y ?",
    "On associe l'entier k à [k − 0,5 ; k + 0,5] : P(X ≤ k) ≈ P(Y ≤ k + 0,5), P(X ≥ k) ≈ P(Y ≥ k − 0,5), P(X = k) ≈ P(k − 0,5 ≤ Y ≤ k + 0,5)."
   ]
  ],
  "qs": [
   "B10",
   "H1-4",
   "H1-6",
   "H4-2",
   "H5-6",
   "H6-2",
   "H6-5",
   "H6-6",
   "H7-1",
   "H7-2",
   "H7-3",
   "H7-4",
   "H7-5",
   "H7-6",
   "H7-7",
   "H7-8",
   "H7-9",
   "H7-10",
   "H7-11"
  ]
 },
 {
  "id": "introduction-aux-chaines",
  "icon": "",
  "title": "Introduction aux chaînes de Markov",
  "min": 23,
  "anchor": "introduction-aux-chaines",
  "recap": [
   "<b>Propriété de Markov et homogénéité</b> : le futur ne dépend du passé qu'à travers le présent (<span class=\"math\">P(X<sub>n+1</sub> = j | X<sub>n</sub> = i, passé) = P(X<sub>n+1</sub> = j | X<sub>n</sub> = i) = p<sub>ij</sub></span> indépendant de <span class=\"math\">n</span>), ce qui ne signifie pas indépendance des <span class=\"math\">X<sub>n</sub></span>.",
   "<b>Matrice et graphe de transition</b> : <span class=\"math\">P = (p<sub>ij</sub>)</span> est stochastique (<span class=\"math\">p<sub>ij</sub> ≥ 0</span> et chaque <b>ligne</b> somme à 1, ligne = départ, colonne = arrivée) ; le graphe trace <span class=\"math\">i → j</span> si et seulement si <span class=\"math\">p<sub>ij</sub> &gt; 0</span>.",
   "<b>Évolution en loi et trajectoires</b> : en vecteurs lignes, <span class=\"math\">μ<sub>n+1</sub> = μ<sub>n</sub>P</span> donc <span class=\"math\">μ<sub>n</sub> = μ<sub>0</sub>P<sup>n</sup></span>, <span class=\"math\">P(X<sub>m+n</sub> = j | X<sub>m</sub> = i) = (P<sup>n</sup>)<sub>ij</sub></span> (produit matriciel, différent de <span class=\"math\">p<sub>ij</sub><sup>n</sup></span>) et <span class=\"math\">P(X<sub>0</sub> = i<sub>0</sub>, …, X<sub>n</sub> = i<sub>n</sub>) = μ<sub>0</sub>(i<sub>0</sub>) p<sub>i<sub>0</sub>i<sub>1</sub></sub> … p<sub>i<sub>n−1</sub>i<sub>n</sub></sub></span>.",
   "<b>Classification en espace fini</b> : <span class=\"math\">i ↔ j</span> définit les classes communicantes (irréductible = une seule classe) ; classe fermée ⇔ récurrente, classe non fermée ⇔ transitoire, état absorbant ⇔ <span class=\"math\">p<sub>ii</sub> = 1</span>.",
   "<b>Période</b> : <span class=\"math\">d(i) = pgcd{n ≥ 1 : (P<sup>n</sup>)<sub>ii</sub> &gt; 0}</span> est une propriété de classe ; une boucle (<span class=\"math\">p<sub>ii</sub> &gt; 0</span>) ou deux circuits de longueurs premières entre elles garantissent une classe apériodique (<span class=\"math\">d = 1</span>).",
   "<b>Distribution invariante et limite (examen)</b> : pour <span class=\"math\">M = ((1−a, a), (b, 1−b))</span> avec <span class=\"math\">a, b &gt; 0</span>, l'unique loi invariante vérifiant <span class=\"math\">dM = d</span> est <span class=\"math\">d = (b/(a+b) ; a/(a+b))</span>, et si tous les coefficients sont <span class=\"math\">&gt; 0</span>, <span class=\"math\">P(X<sub>n</sub> = j) → d<sub>j</sub></span> quelle que soit <span class=\"math\">μ<sub>0</sub></span>."
  ],
  "cards": [
   [
    "Qu'est-ce qu'une chaîne de Markov homogène ?",
    "Une suite (Xₙ) de variables aléatoires à valeurs dans E telle que P(Xₙ₊₁ = j | Xₙ = i, Xₙ₋₁ = iₙ₋₁, …, X₀ = i₀) = P(Xₙ₊₁ = j | Xₙ = i). Le futur ne dépend du passé qu'à travers le présent. Elle est homogène si cette probabilité pᵢⱼ ne dépend pas de n."
   ],
   [
    "Quelles sont les conditions d'une matrice de transition stochastique (convention vecteurs lignes) ?",
    "Une matrice carrée P = (pᵢⱼ) dont tous les coefficients sont ≥ 0 et dont chaque ligne somme à 1 (∑ⱼ pᵢⱼ = 1). La ligne i est l'état de départ et la colonne j l'état d'arrivée."
   ],
   [
    "Comment calcule-t-on la loi à l'instant n, une transition en n étapes et la probabilité d'une trajectoire ?",
    "Loi à l'instant n : μₙ₊₁ = μₙP, donc μₙ = μ₀Pⁿ. Transition en n étapes : P(Xₘ₊ₙ = j | Xₘ = i) = (Pⁿ)ᵢⱼ. Trajectoire : P(X₀ = i₀, …, Xₙ = iₙ) = μ₀(i₀) × pᵢ₀,ᵢ₁ × … × pᵢₙ₋₁,ᵢₙ."
   ],
   [
    "Comment classer les états d'une chaîne de Markov en espace d'états fini ?",
    "Deux états i et j communiquent (i ↔ j) s'il existe un chemin orienté de i vers j et de j vers i. La chaîne est irréductible s'il n'y a qu'une seule classe communicante. En espace fini : classe fermée ⇔ tous ses états sont récurrents ; classe non fermée ⇔ tous ses états sont transitoires. Un état i est absorbant si pᵢᵢ = 1."
   ],
   [
    "Comment définit-on et reconnaît-on la période d(i) d'un état ?",
    "d(i) = pgcd{n ≥ 1 : (Pⁿ)ᵢᵢ > 0}, c'est-à-dire le PGCD des longueurs de tous les circuits passant par i. C'est une propriété de classe. Si d(i) = 1, l'état (et sa classe) est apériodique ; la présence d'une boucle (pᵢᵢ > 0) garantit d = 1."
   ],
   [
    "Quelle est la distribution invariante d'une chaîne à 2 états de matrice M = [[1−a ; a], [b ; 1−b]] ?",
    "On résout dM = d avec d₁ + d₂ = 1, ce qui donne a d₁ = b d₂, soit d = (b/(a+b) ; a/(a+b)), unique dès que a, b > 0. Si tous les coefficients de M sont strictement positifs (chaîne régulière), alors P(Xₙ = j) → dⱼ quelle que soit la loi initiale."
   ]
  ],
  "qs": [
   "B9",
   "H8-1",
   "H8-2",
   "H8-3",
   "H8-4",
   "H8-5",
   "H8-6",
   "H8-7",
   "H8-8",
   "H8-9",
   "H8-10",
   "H8-11",
   "H8-12"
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

const data = { key: "r308", title: "R3.08 Probabilités", QUESTIONS, STEPS, tips: {"semaine":["Apprends le tableau des lois (espérance, variance) par cœur."],"qcm":["Vérifie si l'énoncé parle d'une loi discrète (comptage) ou continue (durée, mesure)."]} };
if (typeof module !== 'undefined' && module.exports) module.exports = data;
else root.PARCOURS = data;
})(typeof window !== 'undefined' ? window : globalThis);
