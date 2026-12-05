// GabouLearn — barre du haut : menu « mon compte » (à gauche) + cours fermés temporairement par l'admin.
(() => {
  'use strict';
  const A = window.GabouAuth;
  const base = (document.currentScript && document.currentScript.src.replace(/assets\/js\/etat\.js.*$/, '')) || '/';
  const m = location.pathname.match(/\/cours\/([^/]+)\//);
  const slug = m && m[1];
  const THEME = 'gaboulearn-theme';

  // ------------------------------------------------------------------ thème (avant tout le reste)
  const getTheme = () => { try { return localStorage.getItem(THEME) || 'auto'; } catch { return 'auto'; } };
  const applyTheme = (t) => { if (t === 'auto') document.documentElement.removeAttribute('data-theme'); else document.documentElement.setAttribute('data-theme', t); };
  applyTheme(getTheme());

  function h(tag, props, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v; else if (k.startsWith('on')) el.addEventListener(k.slice(2), v); else el.setAttribute(k, v === true ? '' : v);
    }
    for (const c of kids.flat()) if (c != null && c !== false) el.append(c.nodeType ? c : document.createTextNode(String(c)));
    return el;
  }

  // ------------------------------------------------------------------ barre + menu
  const on = !!(A && A.enabled);
  const btn = h('button', { class: 'gl-me', type: 'button', 'aria-expanded': 'false', 'aria-controls': 'gl-menu' });
  const menu = h('div', { class: 'gl-menu', id: 'gl-menu', hidden: true });
  const bar = h('nav', { class: 'gl-topbar no-print', 'aria-label': 'Compte et réglages' }, h('div', { class: 'gl-wrap' }, h('div', { class: 'gl-acc' }, btn, menu)));
  document.body.prepend(bar);

  const initials = (mail) => { const p = String(mail || '').split('@')[0].split(/[._-]+/).filter(Boolean); return ((p[0] || '?')[0] + ((p[1] || '')[0] || '')).toUpperCase(); };
  const close = () => { menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); };
  const open = () => { menu.hidden = false; btn.setAttribute('aria-expanded', 'true'); const f = menu.querySelector('a,button'); if (f) f.focus(); };
  btn.addEventListener('click', (e) => { e.stopPropagation(); if (menu.hidden) open(); else close(); });
  document.addEventListener('click', (e) => { if (!menu.hidden && !menu.contains(e.target)) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { close(); btn.focus(); } });

  function progressKeys() {
    const ks = [];
    try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith('gaboulearn-') && k !== 'gaboulearn-session-v1' && k !== THEME) ks.push(k); } } catch { /* ignore */ }
    return ks;
  }
  function themeRow() {
    const cur = getTheme();
    return h('div', { class: 'gl-row', role: 'group', 'aria-label': 'Thème' }, h('span', { class: 'gl-lab' }, 'Thème'),
      h('div', { class: 'gl-seg' }, [['auto', 'Auto'], ['light', 'Clair'], ['dark', 'Sombre']].map(([v, l]) => h('button', { type: 'button', class: v === cur ? 'on' : '', 'aria-pressed': String(v === cur), onclick: (e) => { e.stopPropagation(); try { localStorage.setItem(THEME, v); } catch { /* ignore */ } applyTheme(v); render(state); } }, l))));
  }
  function wipeRow() {
    const n = progressKeys().length;
    return h('button', { class: 'gl-item', type: 'button', disabled: !n, onclick: () => {
      if (!confirm('Effacer ta progression sur cet appareil (parcours, carnet d\'erreurs, notes du calculateur, plan) ? Ton compte n\'est pas touché.')) return;
      progressKeys().forEach((k) => { try { localStorage.removeItem(k); } catch { /* ignore */ } });
      location.reload();
    } }, 'Effacer ma progression sur cet appareil', n ? h('span', { class: 'gl-muted' }, ` · ${n} élément${n > 1 ? 's' : ''}`) : null);
  }

  let state = { user: on && A.user ? A.user : null, profile: null };
  function render(s) {
    state = s;
    const u = s.user;
    btn.setAttribute('aria-label', u ? 'Mon compte' : on ? 'Se connecter' : 'Réglages');
    btn.replaceChildren(
      h('span', { class: 'gl-av', 'aria-hidden': 'true' }, u ? initials(u.email) : '→'),
      h('span', { class: 'gl-txt' }, u ? 'Mon compte' : on ? 'Se connecter' : 'Réglages'));
    const admin = s.profile && s.profile.role === 'admin' && !s.profile.blocked;
    const items = [];
    if (u) {
      items.push(h('div', { class: 'gl-head' }, h('b', {}, u.email), h('span', { class: 'gl-badge' + (admin ? ' adm' : '') }, (admin ? 'Administrateur' : 'Étudiant AMU') + (s.profile && s.profile.groupe && A.groupLabel ? ' · ' + A.groupLabel(s.profile.groupe, s.profile.sous_groupe) : ''))));
      items.push(h('a', { class: 'gl-item', href: base + 'compte/' }, s.profile && s.profile.groupe ? 'Changer de groupe' : 'Choisir mon groupe'));
      items.push(h('a', { class: 'gl-item', href: base + 'compte/' }, 'Mon compte'));
      items.push(h('a', { class: 'gl-item', href: base + 'compte/#mdp' }, 'Changer mon mot de passe'));
      if (admin) items.push(h('a', { class: 'gl-item', href: base + 'admin/' }, 'Administration'));
      items.push(h('a', { class: 'gl-item', href: base + 'cours/but2-calcul-moyenne/#mon-plan' }, 'Mon plan et mes moyennes'));
    } else if (on) {
      items.push(h('a', { class: 'gl-item', href: base + 'compte/' }, 'Se connecter'));
      items.push(h('a', { class: 'gl-item', href: base + 'compte/#inscription' }, 'Créer un compte (étudiants AMU)'));
    }
    items.push(h('hr'), themeRow(), wipeRow());
    if (u) items.push(h('hr'), h('button', { class: 'gl-item danger', type: 'button', onclick: async () => { await A.signOut(); location.reload(); } }, 'Se déconnecter'));
    items.push(h('a', { class: 'gl-item gl-small', href: base + 'confidentialite/' }, 'Confidentialité'));
    menu.replaceChildren(...items);
  }
  render(state);
  if (!on) return;

  // ------------------------------------------------------------------ annotations de cours (posées par l'admin)
  const TAG = {
    'incomplet': ['Incomplet', 'warn'], 'en-redaction': ['En cours de rédaction', 'warn'],
    'a-jour': ['À jour', 'ok'], 'verifie': ['Vérifié avec le cours', 'ok'],
    'controle-bientot': ['Contrôle bientôt', 'exam'], 'controle-passe': ['Contrôle passé', 'past'],
  };
  function annItems(c) {
    const out = [];
    const tags = (c.tags || []).filter((t) => TAG[t]);
    let examTxt = null, examKind = null;
    if (c.exam_date) {
      const d = new Date(c.exam_date + 'T12:00:00');
      const today = new Date(); today.setHours(0, 0, 0, 0);
      const f = d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
      if (d < today || tags.includes('controle-passe')) { examTxt = `Contrôle passé le ${f}`; examKind = 'past'; } else { examTxt = `Contrôle le ${f}`; examKind = 'exam'; }
    }
    tags.forEach((t) => { if (examTxt && (t === 'controle-bientot' || t === 'controle-passe')) return; out.push([TAG[t][0], TAG[t][1]]); });
    if (examTxt) out.push([examTxt, examKind]);
    return out;
  }
  // évaluations importées d'ADE → « Examen le 4 déc. », « Soutenances le 11 déc. »
  let EXAMS = {};
  let ME = null; // { groupe: 'GA1'|'GA2'|'GB'|'FA', sous_groupe: 1|2 }
  // l'évaluation concerne-t-elle le groupe de l'étudiant ?
  function concerns(x, me) {
    const g = x.groupe || '';
    if (/2[èe]me ann[ée]e/i.test(g)) return true;
    const sub = [...g.matchAll(/\bG([AB]\d?)-(\d)\b/g)];
    if (sub.length) return sub.some((m) => 'G' + m[1] === me.groupe && +m[2] === me.sous_groupe);
    const grp = [...g.matchAll(/Groupe ([AB]\d?) an2/gi)].map((m) => 'G' + m[1].toUpperCase());
    if (grp.length) return grp.includes(me.groupe);
    if (/\bFA\b/.test(g)) return me.groupe === 'FA';
    return true;
  }
  function examItems(slug) {
    const list = ME ? (EXAMS[slug] || []).filter((x) => concerns(x, ME)) : [];
    if (!list.length) return [];
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const day = (d) => new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', timeZone: 'Europe/Paris' });
    const hour = (d) => new Date(d).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Paris' }).replace(':', ' h ').replace(/ h 00$/, ' h');
    const key = (x) => x.kind + '|' + day(x.starts_at);
    const groups = [];
    list.forEach((x) => { const g = groups.find((y) => y.key === key(x)); if (g) g.n++; else groups.push({ key: key(x), x, n: 1 }); });
    const label = (g) => {
      const k = g.x.kind === 'soutenance' ? (g.n > 1 ? 'Soutenances' : 'Soutenance') : g.x.kind === 'examen' ? 'Examen' : 'Contrôle';
      const d = day(g.x.starts_at);
      return `${k} ${d === day(Date.now()) ? 'aujourd\'hui' : 'le ' + d} à ${hour(g.x.starts_at)}`;
    };
    const next = groups.filter((g) => new Date(g.x.starts_at) >= today).slice(0, 2);
    if (next.length) return next.map((g) => [label(g), 'exam', g.x.starts_at]);
    const last = groups[groups.length - 1];
    return [[label(last).replace(/^(Examen|Soutenances?|Contrôle) le/, (m, k) => `${k} passé${k === 'Soutenances' ? 'es' : k === 'Soutenance' ? 'e' : ''} le`), 'past', last.x.starts_at]];
  }

  // bandeau en surbrillance : prochaine évaluation (compte à rebours) + étiquettes + note
  const daysTo = (iso) => {
    const a = new Date(); a.setHours(0, 0, 0, 0);
    const b = new Date(new Date(iso).toLocaleDateString('en-CA', { timeZone: 'Europe/Paris' }) + 'T00:00:00');
    return Math.round((b - a) / 864e5);
  };
  const inDays = (n) => (n <= 0 ? 'aujourd\'hui' : n === 1 ? 'demain' : `dans ${n} jours`);
  function annFlag(c, onPage) {
    const tagItems = annItems(c);
    const exams = examItems(c.slug);
    if (c.exam_date) { // date posée à la main par l'admin
      const n = daysTo(c.exam_date + 'T12:00:00');
      const manual = tagItems.find((t) => /^Contrôle/.test(t[0]));
      if (manual && n >= 0) { manual[2] = c.exam_date + 'T12:00:00'; }
    }
    const upcoming = [...exams, ...tagItems.filter((t) => t[2])].filter((t) => t[1] === 'exam' && t[2]).sort((x, y) => x[2].localeCompare(y[2]));
    const past = exams.filter((t) => t[1] === 'past');
    const others = tagItems.filter((t) => !t[2]);
    if (!upcoming.length && !past.length && !others.length && !(onPage && c.note)) return null;

    const main = upcoming[0];
    let level = 'past', head = null;
    if (main) {
      const n = daysTo(main[2]);
      level = n <= 1 ? 'now' : n <= 7 ? 'soon' : 'later';
      head = h('div', { class: 'gl-flag-main' }, h('span', { class: 'gl-flag-t' }, main[0]), /aujourd'hui/.test(main[0]) ? null : h('span', { class: 'gl-flag-n' }, inDays(n)));
    } else if (past.length) {
      head = h('div', { class: 'gl-flag-main' }, h('span', { class: 'gl-flag-t' }, past[0][0]));
    }
    const rest = [...upcoming.slice(1).map((t) => [t[0], 'exam']), ...others.map((t) => [t[0], t[1]])];
    return h('div', { class: `gl-flag gl-flag-${level}${onPage ? ' gl-flag-page' : ''}`, role: 'note' },
      head,
      rest.length ? h('div', { class: 'gl-flag-sub' }, rest.map(([t, k]) => h('span', { class: 'gl-ann-i gl-k-' + k }, h('span', { class: 'gl-dot', 'aria-hidden': 'true' }), t))) : null,
      onPage && c.note ? h('div', { class: 'gl-flag-note' }, c.note) : null);
  }
  function annotate(courses) {
    const by = Object.fromEntries(courses.map((c) => [c.slug, c]));
    if (slug && by[slug]) {
      const flag = annFlag(by[slug], true);
      const anchor = document.querySelector('main .sub') || document.querySelector('main h1');
      if (flag && anchor) anchor.after(flag);
    }
    document.querySelectorAll('a.course').forEach((a) => {
      const s = (a.getAttribute('href') || '').match(/cours\/([^/]+)\//);
      const c = s && by[s[1]];
      const flag = c && annFlag(c, false);
      if (flag) a.prepend(flag);
    });
  }

  // invitation à se connecter / à choisir son groupe pour voir ses dates d'évaluation
  let hinted = false;
  function examHint(kind) {
    if (!kind || hinted) return;
    hinted = true;
    const txt = kind === 'anon'
      ? ['Connecte-toi pour voir les dates de tes examens et soutenances', 'Se connecter', base + 'compte/']
      : ['Choisis ton groupe pour voir les dates de tes examens et soutenances', 'Choisir mon groupe', base + 'compte/'];
    const el = h('div', { class: 'gl-hint' }, h('span', {}, txt[0]), h('a', { class: 'btn alt', href: txt[2] }, txt[1]));
    const home = document.getElementById('cours');
    if (home) home.before(el);
    else if (slug) { const anchor = document.querySelector('main .sub'); if (anchor && !document.querySelector('.gl-flag-page')) anchor.after(el); }
  }

  // visiteur non connecté : l'invitation ne dépend pas du réseau, on l'affiche tout de suite (pas de décalage de mise en page)
  if (!A.session) examHint('anon');

  // ------------------------------------------------------------------ profil + cours fermés
  (async () => {
    if (A.session) {
      try {
        const p = await A.me();
        if (!A.session) render({ user: null, profile: null }); else render({ user: A.user || (p && { email: p.email }), profile: p });
      } catch { /* hors ligne */ }
    }
    let courses = [];
    try { courses = await A.publicRest('courses?select=slug,open,message,tags,note,exam_date'); } catch {
      try { courses = await A.publicRest('courses?select=slug,open,message'); } catch { return; }
    }
    // dates d'évaluation : réservées aux comptes connectés (la base les refuse aux visiteurs)
    const prof = state.profile;
    if (A.session && prof && prof.groupe) {
      ME = { groupe: prof.groupe, sous_groupe: prof.sous_groupe };
      try {
        const ex = await A.rest('course_exams?select=slug,kind,title,groupe,starts_at&order=starts_at');
        EXAMS = {}; ex.forEach((x) => (EXAMS[x.slug] = EXAMS[x.slug] || []).push(x));
      } catch { /* pas d'agenda importé */ }
    }
    if (!ME) courses.forEach((c) => { // sans groupe connu : pas de date de contrôle affichée
      c.exam_date = null; c.tags = (c.tags || []).filter((t) => t !== 'controle-bientot' && t !== 'controle-passe');
    });
    annotate(courses);
    examHint(!A.session ? 'anon' : !(prof && prof.groupe) ? 'nogroup' : null);
    const closed = Object.fromEntries(courses.filter((c) => !c.open).map((c) => [c.slug, c.message || '']));
    const admin = state.profile && state.profile.role === 'admin' && !state.profile.blocked;
    if (slug && slug in closed) {
      const main = document.querySelector('main');
      const note = h('div', { class: 'box warn gl-closed' },
        h('h2', {}, 'Cours fermé temporairement'),
        h('p', {}, closed[slug] || 'Ce cours est en maintenance. Reviens un peu plus tard.'),
        h('p', {}, h('a', { href: base }, '← Retour aux autres ressources')));
      if (admin) { note.append(h('p', { class: 'muted' }, 'Tu es admin : le contenu reste visible pour toi ci-dessous.')); main.prepend(note); }
      else { main.replaceChildren(note); document.querySelectorAll('.fab').forEach((e) => e.remove()); }
    }
    document.querySelectorAll('a.course').forEach((a) => {
      const s = (a.getAttribute('href') || '').match(/cours\/([^/]+)\//);
      if (s && s[1] in closed) { a.classList.add('gl-off'); a.append(h('div', { class: 'theme-tag gl-off-tag' }, 'fermé temporairement')); }
    });
  })();
})();
