// TOEIC · défi oral : un sujet tiré au sort, 15 s de préparation, 60 s de parole chronométrée,
// enregistrement facultatif (reste dans le navigateur, rien n'est envoyé), réponse modèle lue à voix haute.
(() => {
  'use strict';
  const root = document.getElementById('oral-defi');
  if (!root) return;
  const SUJETS = [
    { q: 'Tell me about yourself and why you want to join an engineering school.', tips: ['I am currently…', 'I have always been interested in…', 'My goal is to…'], m: 'I am currently a second-year student in computer science. I have always been interested in how systems work, especially security and networks. During my projects I learned to work in a team and to meet deadlines. Joining an engineering school would allow me to go deeper into theory and to work on bigger projects. My goal is to become a cybersecurity engineer.' },
    { q: 'Describe the project you are most proud of.', tips: ['I was in charge of…', 'We ran into a problem with…', 'Looking back,…'], m: 'The project I am most proud of is a web application we built in a team of four. I was in charge of the database and the API. We ran into a problem with performance, because some queries were far too slow. I figured out that an index was missing, and the page became ten times faster. Looking back, I learned that testing early saves a lot of time.' },
    { q: 'Is it better to work for a large company or a start-up at the beginning of your career?', tips: ['From my point of view,…', 'It gives you the opportunity to…', 'That said,…'], m: 'From my point of view, a start-up is a great place to begin. It gives you the opportunity to work on many different tasks and to take responsibility quickly. For instance, a friend of mine deployed a product to real users after only two months. That said, a large company offers more training and more stability, so it really depends on what you are looking for.' },
    { q: 'Do you think artificial intelligence will create more jobs than it destroys?', tips: ['It is likely that…', 'This could lead to…', 'In the long run,…'], m: 'I would say that AI will change jobs more than it destroys them. Some repetitive tasks will disappear, that is true. However, it is likely that new jobs will appear, for example people who build, check and secure these systems. In the long run, the key is training: workers need to learn how to use these tools instead of competing with them.' },
    { q: 'Your manager asks you to finish a project two days earlier than planned. Explain the difficulties and propose a solution.', tips: ['I am calling about…', 'The issue is that…', 'What I would suggest is…'], m: 'Hello, I am calling about the new deadline. The issue is that two features are not tested yet, and delivering them without tests could cause bugs for the client. What I would suggest is to deliver the main features on the new date, and the last two features two days later, once they are tested. Would that work for you?' },
    { q: 'A client says the software you delivered crashes every morning. Respond and explain what you will do.', tips: ['I am sorry to hear that…', 'We are looking into it…', 'In the meantime,…'], m: 'I am sorry to hear that, and thank you for letting us know. We are looking into it right now: the crash happens every morning, so it may be linked to a scheduled task. I will get back to you by the end of the day with an explanation. In the meantime, restarting the service should let your team keep working.' },
    { q: 'What is the most important quality for a team leader?', tips: ['I strongly believe that…', 'A good example of this is…', 'That is why…'], m: 'I strongly believe that the most important quality is the ability to listen. A leader who listens understands problems early and makes better decisions. A good example of this is my last group project: our leader asked everyone for their opinion before splitting the tasks, and nobody felt left out. That is why we finished on time.' },
    { q: 'Should university courses be available entirely online?', tips: ['To begin with,…', 'For instance,…', 'All things considered,…'], m: 'To begin with, online courses are flexible: you can study at your own pace and watch a lecture again. However, I do not think everything should be online. For instance, practical sessions and team projects work much better face to face, because you can ask questions immediately. All things considered, a mix of both seems to be the best solution.' },
    { q: 'Your school wants to reduce its energy consumption. Propose concrete measures.', tips: ['First, we could…', 'This would cut…', 'Finally, it might be worth…'], m: 'First, we could switch off computers and screens automatically at night, which would cut a large part of the consumption. Second, the school could install motion sensors for the lights in corridors and toilets. Finally, it might be worth organising a challenge between departments, because students are more motivated when there is a goal.' },
    { q: 'What is your greatest weakness, and what are you doing to improve it?', tips: ['I tend to…', 'I have been working on…', 'As a result,…'], m: 'I tend to be shy when I have to speak in English, especially when I cannot find a word. I have been working on it by speaking for a few minutes every day and by learning useful expressions. I also try to explain the idea differently instead of stopping. As a result, I feel more and more comfortable in conversations.' },
  ];
  const KEY = 'gaboulearn-toeic-oral-v1';
  const st = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })();
  st.days = st.days || {};
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { /* navigation privée */ } };
  const today = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); };
  const serie = () => { let n = 0; const d = new Date(); if (!st.days[today()]) d.setDate(d.getDate() - 1); for (;;) { const x = new Date(d); x.setMinutes(x.getMinutes() - x.getTimezoneOffset()); if (!st.days[x.toISOString().slice(0, 10)]) return n; n++; d.setDate(d.getDate() - 1); } };

  function h(tag, props, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v; else if (k.startsWith('on')) el.addEventListener(k.slice(2), v); else el.setAttribute(k, v === true ? '' : v);
    }
    for (const c of kids.flat()) if (c != null && c !== false) el.append(c.nodeType ? c : document.createTextNode(String(c)));
    return el;
  }
  const say = (text) => {
    if (!('speechSynthesis' in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text); u.lang = 'en-US'; u.rate = 0.95;
    const v = speechSynthesis.getVoices().find((x) => /^en[-_]US/i.test(x.lang)) || speechSynthesis.getVoices().find((x) => /^en/i.test(x.lang));
    if (v) u.voice = v;
    speechSynthesis.speak(u);
  };

  let idx = Math.floor(Math.random() * SUJETS.length), timer = null, rec = null, url = null;
  const clock = h('span', { class: 'timer' }, '0:00');
  const bar = h('div', {}); bar.style.width = '0%';
  const area = h('div', {});

  function stopAll() {
    clearInterval(timer); timer = null;
    if (rec && rec.state !== 'inactive') rec.stop();
    if ('speechSynthesis' in window) speechSynthesis.cancel();
  }
  function run(sec, label, onEnd) {
    clearInterval(timer);
    const t0 = Date.now();
    const tick = () => {
      const s = Math.floor((Date.now() - t0) / 1000);
      clock.textContent = `${label} ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} / ${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
      bar.style.width = Math.min(100, (s / sec) * 100) + '%';
      if (s >= sec) { clearInterval(timer); timer = null; onEnd(); }
    };
    tick(); timer = setInterval(tick, 250);
  }
  async function startRec() {
    if (!navigator.mediaDevices || !window.MediaRecorder) return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks = [];
      rec = new MediaRecorder(stream);
      rec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
      rec.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        if (url) URL.revokeObjectURL(url);
        url = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || 'audio/webm' }));
        const box = root.querySelector('.od-audio');
        if (box) box.replaceChildren(h('audio', { controls: true, src: url }), h('p', { class: 'muted' }, 'Réécoute-toi : repère les blancs et les mots qui t\'ont manqué.'));
      };
      rec.start();
    } catch { rec = null; }
  }

  function draw(phase) {
    stopAll();
    const s = SUJETS[idx];
    const withRec = root.querySelector('#od-rec') ? root.querySelector('#od-rec').checked : !!st.rec;
    const head = h('div', { class: 'row od-head' },
      h('span', { class: 'theme-tag' }, `Série : ${serie()} jour${serie() > 1 ? 's' : ''}`),
      h('button', { class: 'linkish', type: 'button', onclick: () => { idx = (idx + 1) % SUJETS.length; draw('sujet'); } }, 'Autre sujet'));
    const kids = [head, h('p', { class: 'od-q', lang: 'en' }, s.q), h('p', { class: 'muted', lang: 'en' }, s.tips.join(' · '))];
    if (phase === 'sujet') {
      kids.push(
        h('label', { class: 'od-opt' }, h('input', { type: 'checkbox', id: 'od-rec', checked: withRec, onchange: (e) => { st.rec = e.target.checked; save(); } }), ' M\'enregistrer pour me réécouter (reste sur cet appareil)'),
        h('div', { class: 'row' },
          h('button', { class: 'btn', type: 'button', onclick: () => draw('prep') }, 'Préparer 15 s puis parler'),
          h('button', { class: 'btn alt', type: 'button', onclick: () => draw('parle') }, 'Parler tout de suite')));
    } else if (phase === 'prep') {
      kids.push(h('p', {}, 'Trouve 2 idées et un exemple. Pas de phrase écrite.'), h('div', { class: 'bar' }, bar), clock,
        h('div', { class: 'row' }, h('button', { class: 'btn alt', type: 'button', onclick: () => draw('parle') }, 'Je suis prêt')));
      put(kids); run(15, 'Préparation', () => draw('parle')); return;
    } else if (phase === 'parle') {
      kids.push(h('p', {}, 'Parle à voix haute 45 à 60 s sans t\'arrêter. Un mot manque : contourne-le.'), h('div', { class: 'bar' }, bar), clock,
        h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: () => draw('fin') }, 'J\'ai terminé')));
      put(kids); if (withRec) startRec(); run(60, 'Parole', () => draw('fin')); return;
    } else if (phase === 'fin') {
      st.days[today()] = (st.days[today()] || 0) + 1; save();
      document.dispatchEvent(new CustomEvent('toeic:oral-done'));
      head.firstChild.textContent = `Série : ${serie()} jour${serie() > 1 ? 's' : ''}`;
      kids.push(h('div', { class: 'od-audio' }),
        h('h4', {}, 'Réponse modèle'),
        h('p', { class: 'od-model', lang: 'en' }, s.m),
        h('div', { class: 'row' },
          h('button', { class: 'btn alt', type: 'button', onclick: () => say(s.m) }, 'Écouter la réponse modèle'),
          h('button', { class: 'btn alt', type: 'button', onclick: () => draw('parle') }, 'Refaire en reprenant 2 expressions'),
          h('button', { class: 'btn', type: 'button', onclick: () => { idx = (idx + 1) % SUJETS.length; draw('sujet'); } }, 'Sujet suivant')),
        h('ul', { class: 'od-check' },
          h('li', {}, 'J\'ai donné un avis, une raison et un exemple.'),
          h('li', {}, 'Je ne me suis pas arrêté plus de 3 secondes.'),
          h('li', {}, 'J\'ai réutilisé au moins une amorce proposée.')));
    }
    put(kids);
  }
  function put(kids) { area.replaceChildren(...kids); }
  root.replaceChildren(area);
  draw('sujet');
  window.addEventListener('pagehide', stopAll);
})();
