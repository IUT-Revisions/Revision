// TOEIC · routine du jour (même logique que l'onglet TOEIC du BUT2 Hub, sans IA) :
// 5 étapes courtes (parler, mot juste, vocabulaire, écrire, TOEIC L&R), série de jours, score estimé face à l'objectif,
// cartes de vocabulaire en répétition espacée. Tout est gardé dans le navigateur (localStorage).
(() => {
  'use strict';
  const D = window.PARCOURS;
  const root = document.getElementById('routine');
  if (!D || !root) return;
  const KEY = 'gaboulearn-toeic-routine-v1';
  const ORAL_KEY = 'gaboulearn-toeic-oral-v1';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
  const S = Object.assign({ days: {}, cards: {}, res: [], target: 785, drafts: {} }, load());
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* navigation privée */ } };

  // ------------------------------------------------------------ dates
  const iso = (d) => { const x = new Date(d); x.setMinutes(x.getMinutes() - x.getTimezoneOffset()); return x.toISOString().slice(0, 10); };
  const TODAY = iso(new Date());
  const addDays = (s, n) => { const d = new Date(s + 'T12:00:00'); d.setDate(d.getDate() + n); return iso(d); };
  const fmtDay = (s) => new Date(s + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });

  // ------------------------------------------------------------ tirage du jour (le même toute la journée, différent chaque jour)
  let seed = [...TODAY].reduce((a, c) => (a * 31 + c.charCodeAt(0)) | 0, 7);
  const rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let t = seed; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const pick = (arr, n) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, n); };
  const byCh = (...chs) => D.QUESTIONS.filter((q) => chs.includes(q.ch));
  const TODAY_SET = {
    mot: pick(byCh('oral', 'colloc', 'mot', 'ecrit'), 6).map((q) => q.id),
    lr: [...pick(byCh('part5'), 3), ...pick(byCh('part2'), 2), ...pick(byCh('lecture'), 1)].map((q) => q.id),
  };
  const QS = Object.fromEntries(D.QUESTIONS.map((q) => [q.id, q]));

  const ECRITS = [
    { q: 'You received: "We would like to schedule a video call next week to discuss your internship application. Please let us know your availability." Reply with two time slots and one question.', m: 'Dear Ms Smith,\n\nThank you for your e-mail. I would be happy to discuss my application. I am available on Tuesday morning from 9 to 11 a.m., or on Thursday afternoon after 2 p.m.\n\nCould you also tell me which tools the team uses, so that I can prepare?\n\nI look forward to hearing from you.\n\nBest regards,\nAlex' },
    { q: 'Write to your internship supervisor to ask for one day off next month. Explain why and how you will organise your work.', m: 'Dear Mr Brown,\n\nI am writing to ask whether I could take a day off on Friday 12 March, as I have an exam at the IUT that day.\n\nI will finish the testing tasks by Thursday evening, and Sam has agreed to answer any urgent questions about my part of the project.\n\nPlease let me know if this is possible.\n\nBest regards,\nAlex' },
    { q: 'A supplier delivered 20 monitors instead of 20 keyboards. Write a short complaint and ask for a solution.', m: 'Dear Sir or Madam,\n\nI am writing regarding order 4521, which we received yesterday. We ordered 20 keyboards, but we received 20 monitors instead.\n\nCould you please arrange for the monitors to be collected and the keyboards to be delivered by the end of the week? Our new employees start on Monday.\n\nThank you in advance for your help.\n\nKind regards,\nAlex' },
    { q: 'Some people say that working from home makes employees more productive. Do you agree? Give reasons and an example.', m: 'In my opinion, working from home can make people more productive, but only for some tasks.\n\nFirstly, there are fewer interruptions, so it is easier to focus on complex work such as programming. Moreover, people save the time they would spend commuting.\n\nHowever, teamwork suffers. For instance, during my last project, problems were solved much faster when we were in the same room.\n\nAll things considered, a mix of office days and remote days seems to be the best solution.' },
    { q: 'Should students do an internship abroad during their studies? Explain your view.', m: 'I strongly believe that an internship abroad is a great opportunity.\n\nFirstly, it is the best way to improve your English, because you have to use it every day. Moreover, you discover other ways of working, which makes you more adaptable.\n\nThat said, it can be expensive, so schools should help students find funding.\n\nAll things considered, the benefits are worth the effort.' },
    { q: 'Write to a professor to ask for feedback on your project and to request a short meeting.', m: 'Dear Professor Martin,\n\nI hope you are well. I recently submitted my project on network security, and I would really appreciate your feedback on it.\n\nWould it be possible to meet for fifteen minutes next week? I am free on Monday and Wednesday afternoons.\n\nThank you for your time.\n\nBest regards,\nAlex' },
  ];
  const ecrit = ECRITS[Math.floor(rnd() * ECRITS.length)];

  // cartes de vocabulaire : cartes des étapes (FR → EN) + bonnes réponses des QCM de collocations et faux amis
  const CARDS = (() => {
    const out = [];
    for (const s of D.STEPS) for (const [f, b] of s.cards || []) out.push({ f, b });
    for (const q of byCh('colloc', 'mot')) out.push({ f: q.q, b: q.ok.map((o) => q.opts[o]).join(' / ') });
    const hash = (s) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) | 0, 0).toString(36);
    return out.map((c) => ({ ...c, k: hash(c.f) }));
  })();
  const NEW_PER_DAY = 6;
  const cardQueue = () => {
    const due = CARDS.filter((c) => S.cards[c.k] && S.cards[c.k].due <= TODAY);
    const newToday = CARDS.filter((c) => S.cards[c.k] && S.cards[c.k].first === TODAY).length;
    const fresh = CARDS.filter((c) => !S.cards[c.k]).slice(0, Math.max(0, NEW_PER_DAY - newToday));
    return [...due, ...fresh];
  };
  function rate(c, q) { // 0 raté, 1 moyen, 2 facile (même règle que le Hub)
    const s = Object.assign({ ease: 2.5, interval: 0, first: TODAY }, S.cards[c.k]);
    if (q === 0) { s.ease = Math.max(1.3, s.ease - 0.2); s.interval = 0; }
    else if (q === 1) { s.ease = Math.max(1.3, s.ease - 0.05); s.interval = s.interval ? Math.max(1, Math.round(s.interval * 1.2)) : 1; }
    else { s.ease = Math.min(3.2, s.ease + 0.1); s.interval = s.interval ? Math.max(2, Math.round(s.interval * s.ease)) : 3; }
    s.due = addDays(TODAY, s.interval);
    S.cards[c.k] = s; save();
  }

  // ------------------------------------------------------------ étapes, série, score
  const STEPS = [
    { k: 'parler', t: 'Parler', min: 2, d: 'Le défi oral : un sujet, 60 s à voix haute.' },
    { k: 'mot', t: 'Mot juste', min: 3, d: '6 questions : collocations, faux amis, dis-le en anglais.' },
    { k: 'vocab', t: 'Vocabulaire', min: 3, d: 'Cartes en répétition espacée : retrouve le mot anglais.' },
    { k: 'ecrire', t: 'Écrire', min: 5, d: 'Un e-mail ou un avis court, puis la grille et le modèle.' },
    { k: 'lr', t: 'TOEIC L&R', min: 3, d: '6 questions Part 2, 5, 6-7 qui font bouger ton score estimé.' },
  ];
  const DAY_OK = 3;
  const oralDone = (d) => { try { return !!((JSON.parse(localStorage.getItem(ORAL_KEY)) || {}).days || {})[d]; } catch { return false; } };
  const doneOn = (d) => { const x = Object.assign({}, S.days[d]); if (oralDone(d)) x.parler = 1; return x; };
  const nDone = (d) => STEPS.filter((s) => doneOn(d)[s.k]).length;
  const mark = (k) => { (S.days[TODAY] = S.days[TODAY] || {})[k] = 1; save(); };
  function streak() {
    let d = nDone(TODAY) >= DAY_OK ? TODAY : addDays(TODAY, -1), n = 0;
    while (nDone(d) >= DAY_OK) { n++; d = addDays(d, -1); }
    return n;
  }
  const MAP = [[0, 5], [0.3, 150], [0.5, 250], [0.6, 300], [0.7, 350], [0.8, 405], [0.9, 455], [0.95, 480], [1, 495]];
  const scale = (p) => { for (let i = 1; i < MAP.length; i++) if (p <= MAP[i][0]) { const [a, sa] = MAP[i - 1], [b, sb] = MAP[i]; return sa + (sb - sa) * (p - a) / (b - a); } return 495; };
  function estimate() {
    const L = S.res.filter((r) => r.ch === 'part2').slice(-40), R = S.res.filter((r) => r.ch !== 'part2').slice(-80);
    const sec = (arr, prior, k) => { if (!arr.length) return prior; const p = arr.filter((r) => r.ok).length / arr.length, w = arr.length / (arr.length + k); return w * scale(p) + (1 - w) * prior; };
    const l = Math.round(sec(L, 350, 15) / 5) * 5, r = Math.round(sec(R, 300, 25) / 5) * 5;
    return { l, r, total: l + r, n: L.length + R.length };
  }

  // ------------------------------------------------------------ DOM
  function h(tag, props, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v; else if (k === 'html') el.innerHTML = v; else if (k.startsWith('on')) el.addEventListener(k.slice(2), v); else el.setAttribute(k, v === true ? '' : v);
    }
    for (const c of kids.flat()) if (c != null && c !== false) el.append(c.nodeType ? c : document.createTextNode(String(c)));
    return el;
  }
  const put = (...kids) => { root.replaceChildren(...kids.flat().filter(Boolean)); };
  const back = () => h('button', { class: 'linkish', type: 'button', onclick: home }, '← Routine du jour');
  const top = () => root.scrollIntoView({ block: 'start', behavior: 'smooth' });

  // ------------------------------------------------------------ accueil de la routine
  function home() {
    const e = estimate(), st = streak(), due = cardQueue().length, done = nDone(TODAY);
    const pct = (v) => Math.max(0, Math.min(100, Math.round((v - 400) / 590 * 100)));
    const days = Array.from({ length: 14 }, (_, i) => addDays(TODAY, i - 13));
    put(
      h('div', { class: 'rt-kpis' },
        h('div', { class: 'rt-kpi' }, h('b', {}, String(st)), h('span', {}, `jour${st > 1 ? 's' : ''} d'affilée`)),
        h('div', { class: 'rt-kpi' }, h('b', {}, `${done}/5`), h('span', {}, 'étapes aujourd\'hui')),
        h('div', { class: 'rt-kpi' }, h('b', {}, String(e.total)), h('span', {}, 'score estimé / 990')),
        h('div', { class: 'rt-kpi' }, h('b', {}, String(due)), h('span', {}, `carte${due > 1 ? 's' : ''} à revoir`))),
      h('div', { class: 'rt-gauge', 'aria-label': `Score estimé ${e.total}, objectif ${S.target}` },
        h('div', { class: 'rt-fill', style: `width:${pct(e.total)}%` }),
        S.target !== 785 ? h('span', { class: 'rt-mark', style: `left:${pct(785)}%` }, '785') : null,
        h('span', { class: 'rt-mark rt-target', style: `left:${pct(S.target)}%` }, String(S.target))),
      h('p', { class: 'muted rt-small' }, `Écoute ≈ ${e.l} · lecture ≈ ${e.r} · estimation indicative sur ${e.n} réponse${e.n > 1 ? 's' : ''} (a priori niveau B1)`),
      h('ol', { class: 'pc-steps rt-steps' }, STEPS.map((s, i) => {
        const ok = !!doneOn(TODAY)[s.k];
        return h('li', { class: ok ? 'done' : '' }, h('button', { class: 'pc-step', type: 'button', onclick: () => open(s.k) },
          h('span', { class: 'pc-ic' }, ok ? '✓' : String(i + 1)),
          h('span', { class: 'pc-t' }, s.t, h('span', { class: 'muted rt-desc' }, s.d)),
          h('span', { class: 'pc-m' }, `${s.min} min`)));
      })),
      h('p', { class: 'muted rt-small' }, `${DAY_OK} étapes sur 5 valident la journée. 14 derniers jours :`),
      h('div', { class: 'rt-days' }, days.map((d) => h('span', { class: `rt-day lv${Math.min(nDone(d), 5)}${d === TODAY ? ' today' : ''}`, title: `${fmtDay(d)} : ${nDone(d)} étape(s)` }, String(+d.slice(8))))),
      h('div', { class: 'row rt-target-row' }, h('span', { class: 'muted' }, 'Objectif :'),
        [650, 785, 850, 900].map((v) => h('button', { class: `btn ${S.target === v ? '' : 'alt'} rt-sm`, type: 'button', onclick: () => { S.target = v; save(); home(); } }, String(v)))));
  }

  function open(k) {
    if (k === 'parler') {
      const box = document.getElementById('oral-box');
      if (box) { box.hidden = false; box.scrollIntoView({ block: 'start', behavior: 'smooth' }); }
      return;
    }
    if (k === 'mot') quiz('mot', 'Mot juste', TODAY_SET.mot);
    if (k === 'lr') quiz('lr', 'TOEIC Listening & Reading', TODAY_SET.lr);
    if (k === 'vocab') vocab();
    if (k === 'ecrire') write();
    top();
  }

  // ------------------------------------------------------------ quiz court (QCM, plusieurs réponses possibles)
  function quiz(k, title, ids) {
    let i = 0, good = 0;
    const draw = () => {
      const q = QS[ids[i]];
      if (!q) {
        mark(k);
        const e = estimate();
        return put(back(), h('h3', {}, title),
          h('div', { class: 'box center' }, h('p', {}, h('b', {}, `${good}/${ids.length}`), ' du premier coup.'),
            k === 'lr' ? h('p', {}, `Score estimé : ${e.total} (objectif ${S.target}).`) : null,
            h('p', { class: 'muted' }, 'Pour approfondir une notion ratée, ouvre l\'étape correspondante du parcours guidé, plus bas.')),
          h('button', { class: 'btn block', type: 'button', onclick: home }, 'Retour à la routine'));
      }
      const order = q.opts.map((_, j) => j);
      for (let a = order.length - 1; a > 0; a--) { const b = Math.floor(Math.random() * (a + 1)); [order[a], order[b]] = [order[b], order[a]]; }
      const sel = new Set();
      const opts = order.map((o) => h('button', { class: 'rt-opt', type: 'button', 'aria-pressed': 'false', onclick: (ev) => {
        if (validated) return;
        const b = ev.currentTarget; if (sel.has(o)) sel.delete(o); else sel.add(o);
        b.setAttribute('aria-pressed', String(sel.has(o)));
      } }, q.opts[o]));
      let validated = false;
      const fb = h('div', {});
      const vb = h('button', { class: 'btn block', type: 'button', onclick: () => {
        if (validated) { i++; return draw(); }
        if (!sel.size) return fb.replaceChildren(h('p', { class: 'muted' }, 'Choisis au moins une réponse.'));
        validated = true;
        const ok = [...sel].sort().join() === q.ok.slice().sort().join();
        if (ok) good++;
        if (k === 'lr') { S.res.push({ d: TODAY, ch: q.ch, ok }); S.res = S.res.slice(-300); save(); }
        opts.forEach((b, j) => { const o = order[j]; if (q.ok.includes(o)) b.classList.add('right'); else if (sel.has(o)) b.classList.add('wrong'); });
        fb.replaceChildren(h('div', { class: 'explain' }, h('b', { class: ok ? 'ok' : 'bad' }, ok ? '✓ Exact. ' : `✗ Réponse : ${q.ok.map((o) => q.opts[o]).join(' + ')}. `), q.ex));
        vb.textContent = i + 1 < ids.length ? 'Suivant →' : 'Terminer';
      } }, 'Valider');
      put(back(), h('h3', {}, title),
        h('p', { class: 'muted rt-small' }, `Question ${i + 1}/${ids.length} · plusieurs réponses possibles`),
        h('div', { class: 'bar' }, h('div', { style: `width:${Math.round(i / ids.length * 100)}%` })),
        h('p', { class: 'rt-q' }, q.q), h('div', { class: 'rt-opts' }, opts), vb, fb);
    };
    draw();
  }

  // ------------------------------------------------------------ vocabulaire (répétition espacée)
  function vocab() {
    const queue = cardQueue();
    let shown = false, n = 0;
    const draw = () => {
      const c = queue[0];
      if (!c) {
        mark('vocab');
        const next = Object.values(S.cards).map((s) => s.due).filter((d) => d > TODAY).sort()[0];
        return put(back(), h('h3', {}, 'Vocabulaire'),
          h('div', { class: 'box center' }, h('p', {}, n ? `${n} carte${n > 1 ? 's' : ''} revue${n > 1 ? 's' : ''}.` : 'Rien à revoir aujourd\'hui.'), next ? h('p', { class: 'muted' }, `Prochaine carte : ${fmtDay(next)}.`) : null),
          h('button', { class: 'btn block', type: 'button', onclick: home }, 'Retour à la routine'));
      }
      put(back(), h('h3', {}, 'Vocabulaire'),
        h('p', { class: 'muted rt-small' }, `${queue.length} carte${queue.length > 1 ? 's' : ''} restante${queue.length > 1 ? 's' : ''} · dis la réponse à voix haute avant de retourner`),
        h('button', { class: `pc-card rt-card${shown ? ' flip' : ''}`, type: 'button', onclick: () => { shown = !shown; draw(); } },
          h('span', { class: 'front' }, c.f), h('span', { class: 'back' }, c.b)),
        shown ? h('div', { class: 'row rt-rate' },
          [['Raté', 0], ['Moyen', 1], ['Facile', 2]].map(([t, q]) => h('button', { class: `btn ${q === 2 ? '' : 'alt'}`, type: 'button', onclick: () => {
            rate(c, q); queue.shift(); n++; if (q === 0) queue.push(c); shown = false; draw();
          } }, t)))
          : h('button', { class: 'btn block', type: 'button', onclick: () => { shown = true; draw(); } }, 'Retourner la carte'));
    };
    draw();
  }

  // ------------------------------------------------------------ écrire
  function write() {
    const ta = h('textarea', { rows: '9', lang: 'en', class: 'rt-ta', placeholder: 'Dear…', 'aria-label': 'Ton texte en anglais' });
    ta.value = (S.drafts[TODAY] || '');
    const count = h('span', { class: 'muted rt-small' });
    const words = () => (ta.value.match(/[A-Za-z']+/g) || []).length;
    const upd = () => { count.textContent = `${words()} mots`; S.drafts = { [TODAY]: ta.value }; save(); };
    ta.addEventListener('input', upd);
    const out = h('div', {});
    put(back(), h('h3', {}, 'Écrire'),
      h('p', { class: 'muted rt-small' }, 'Écris d\'un jet (5 min, 60 à 120 mots), sans traducteur. Ensuite, relis avec la grille et compare au modèle.'),
      h('p', { class: 'rt-q', lang: 'en' }, ecrit.q), ta, count,
      h('button', { class: 'btn block', type: 'button', onclick: () => {
        if (words() < 30) return out.replaceChildren(h('p', { class: 'muted' }, 'Écris au moins 30 mots avant de comparer.'));
        mark('ecrire');
        out.replaceChildren(
          h('div', { class: 'box' }, h('h4', {}, 'Grille de relecture'), h('ul', {},
            h('li', {}, 'Une demande ou une position claire dès le début.'),
            h('li', {}, 'Temps : present perfect avec for / since, prétérit pour un moment précis.'),
            h('li', {}, 'Pas d\'espace avant : ; ? et majuscules aux jours et aux mois.'),
            h('li', {}, 'Connecteurs : However, Moreover, For instance, That said.'),
            h('li', {}, 'Formule de fin : I look forward to hearing from you.'))),
          h('h4', {}, 'Texte modèle'), h('p', { class: 'rt-model', lang: 'en' }, ecrit.m),
          h('p', { class: 'muted rt-small' }, 'Recopie de tête 3 tournures du modèle dans ton texte : c\'est ce qui fait progresser.'),
          h('button', { class: 'btn block', type: 'button', onclick: home }, 'Retour à la routine'));
      } }, 'Comparer au modèle'), out);
    upd();
  }

  document.addEventListener('toeic:oral-done', () => { if (root.querySelector('.rt-kpis')) home(); });
  home();
})();
