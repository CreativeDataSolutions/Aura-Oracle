/* Aura Oracle site: hero orb + motes, "Try a reading" playground, Aura Shift player, book gallery.
   Chakra wording, bands (<4 underactive, 4-7.5 balanced, >7.5 overactive) and whole-system rules
   (spread <=2 integrated, >=4 split, >=6 strong split; zone gap >=1.5) mirror the report code
   (docs/chakra_profiles.md, chakraai/interpretation.py). All values on this page are invented. */
{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const NS = 'http://www.w3.org/2000/svg';
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

const CH = [
  {k:'crown', n:'Crown', sk:'Sahasrara', c:'#d48cff', y:.712, z:'up', t:'Meaning, spiritual connection and universal wisdom.',
   b:'Spiritually connected, mindful, intelligent, open-minded, and wise.',
   u:'May show up as spiritual cynicism, rigid beliefs, apathy, or a sense of disconnection from purpose.',
   o:'Can tend toward over-intellectualizing, dissociation, spiritual bypass, or confusion.'},
  {k:'third', n:'Third Eye', sk:'Ajna', c:'#8f86ff', y:.655, z:'up', t:'Intuition, imagination, emotional intelligence and openness to ideas.',
   b:'Intuitive, imaginative, clear-sighted, able to see the big picture.',
   u:'May show up as feeling out of touch with intuition or imagination, resistance to new ideas, or forgetfulness.',
   o:'Can tend toward obsessive thinking, getting lost in imagination, or feeling disconnected from the here and now.'},
  {k:'throat', n:'Throat', sk:'Vishuddha', c:'#45c4f5', y:.524, z:'up', t:'Clear speech, expression, truth and listening.',
   b:'Clear communicator, truthful, creative speaker, and an excellent listener.',
   u:'May show up as a quiet voice, hesitancy to speak up, difficulty putting feelings into words, shyness, or a tendency to hold back.',
   o:'Can tend toward a domineering voice, gossip, difficulty listening, or talking over others.'},
  {k:'heart', n:'Heart', sk:'Anahata', c:'#4cd98a', y:.404, z:'mid', t:'Love, forgiveness, compassion and relationships: the centre that balances lower and upper.',
   b:'Compassionate, loving, self-accepting, peaceful, and open-hearted.',
   u:'May show up as difficulty accessing empathy, a critical streak, emotional distance, withdrawal, or loneliness.',
   o:'Can tend toward codependency, jealousy, clinging, or self-sacrifice to a fault.'},
  {k:'solar', n:'Solar Plexus', sk:'Manipura', c:'#ffd93d', y:.267, z:'low', t:'Personal power, self-esteem, confidence and willpower.',
   b:'Confident, self-disciplined, assertive, with strong drive.',
   u:'May show up as low energy, shaky self-esteem, difficulty with self-discipline, being easily swayed by others, or passivity.',
   o:'Can tend toward over-competitiveness, arrogance, a domineering or forceful streak, or perfectionism.'},
  {k:'sacral', n:'Sacral', sk:'Svadhisthana', c:'#ff9f43', y:.166, z:'low', t:'Movement, creativity, desire, passion and adaptability.',
   b:'Emotional fluidity, healthy passion, vibrant creativity, and strong boundaries.',
   u:'May show up as rigidity, hesitancy around intimacy, low passion, emotional numbness, or blocked creativity.',
   o:'Can tend toward emotional dependence, blurred boundaries, heightened emotionality, or compulsive desire.'},
  {k:'root', n:'Root', sk:'Muladhara', c:'#ff5a5f', y:.097, z:'low', t:'Groundedness, safety and security.',
   b:'Safe, deeply grounded, physically vital, and secure in your environment.',
   u:'May show up as anxiety, difficulty focusing, disorganization, fearfulness, or a sense of financial insecurity.',
   o:'Can tend toward sluggishness, rigid boundaries, over-attachment to material things, or resistance to change.'},
];
const AURA = [
  {k:'red', n:'Red', c:'#ff4d4d', e:'Fiercely competitive and grounded in tangible reality, Reds are action-driven powerhouses fueled by raw physical energy and an insatiable urge to win.'},
  {k:'orange', n:'Orange', c:'#ff9f43', e:'Fiercely independent and hands-on, Orange personalities are thrill-seeking adventurers driven to forge their bold creative visions into tangible physical reality.'},
  {k:'yellow', n:'Yellow', c:'#ffd93d', e:'Yellows are radiant, childlike optimists who navigate life seeking pure joy and spontaneity.'},
  {k:'green', n:'Green', c:'#3ddc6b', e:'Guided entirely by their hearts, Greens achieve profound inner balance and contentment through deep, expressive connections with nature and their communities.'},
  {k:'blue', n:'Blue', c:'#3f6bff', e:'Blues are profoundly empathetic caretakers who navigate life entirely through their hearts to fulfill their ultimate purpose of loving and serving humanity.'},
  {k:'indigo', n:'Indigo', c:'#6a4cff', e:'Guided by profound intuition and an innate connection to universal consciousness, Indigos exist to live out their unshakable inner truth and model unconditional love.'},
  {k:'violet', n:'Violet', c:'#b06bff', e:'Violets are charismatic, big-picture visionaries driven by a profound urge to inspire large audiences and enact meaningful change.'},
];
const PRESETS = {  // crown -> root
  sample: {v:[5,6,4,6,7,5,9], a:'red'},
  even:   {v:[6,6,6,6,6,6,6], a:'green'},
  sky:    {v:[9,8.5,7,5,4,3,2.5], a:'violet'},
  ground: {v:[3,3.5,4,5,8.5,7.5,8], a:'orange'},
};
const band = v => v < 4 ? 'u' : v > 7.5 ? 'o' : 'b';
const BAND = {u:'underactive', b:'balanced', o:'overactive'};
const BAND_C = {u:'#5b9bd5', b:'#3fb950', o:'#f0883e'};
const el = (tag, attrs = {}, parent) => {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (parent) parent.appendChild(e);
  return e;
};
const radial = (defs, id, c, a0 = .95) => {
  const g = el('radialGradient', {id}, defs);
  el('stop', {offset: '0', 'stop-color': '#fff', 'stop-opacity': a0}, g);
  el('stop', {offset: '.28', 'stop-color': c, 'stop-opacity': .85}, g);
  el('stop', {offset: '1', 'stop-color': c, 'stop-opacity': 0}, g);
};

/* ---------- hero orb ---------- */
const orb = $('#orb');
{
  const defs = el('defs', {}, orb);
  CH.forEach(ch => radial(defs, 'og-' + ch.k, ch.c));
  const ag = el('radialGradient', {id: 'aur'}, defs);
  const s0 = el('stop', {offset: '0', 'stop-color': AURA[4].c, 'stop-opacity': .6}, ag);
  const s1 = el('stop', {offset: '.55', 'stop-color': AURA[4].c, 'stop-opacity': .2}, ag);
  el('stop', {offset: '1', 'stop-color': AURA[4].c, 'stop-opacity': 0}, ag);
  const sp = el('linearGradient', {id: 'spn', x1: 0, y1: 0, x2: 0, y2: 1}, defs);
  CH.forEach((ch, i) => el('stop', {offset: i / 6, 'stop-color': ch.c}, sp));

  el('circle', {cx: 200, cy: 200, r: 198, fill: 'url(#aur)'}, orb);
  const t1 = el('g', {class: 'ticks'}, orb);
  for (let i = 0; i < 72; i++) {
    const a = i * Math.PI / 36, r2 = i % 6 ? 176 : 184;
    el('line', {x1: 200 + 168 * Math.cos(a), y1: 200 + 168 * Math.sin(a), x2: 200 + r2 * Math.cos(a), y2: 200 + r2 * Math.sin(a),
      stroke: '#D9B13B', 'stroke-opacity': i % 6 ? .35 : .8, 'stroke-width': i % 6 ? 1 : 1.6}, t1);
  }
  const t2 = el('g', {class: 'ticks2'}, orb);
  el('circle', {cx: 200, cy: 200, r: 152, fill: 'none', stroke: '#D9B13B', 'stroke-opacity': .4, 'stroke-dasharray': '2 9'}, t2);
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    el('circle', {cx: 200 + 152 * Math.cos(a), cy: 200 + 152 * Math.sin(a), r: i % 3 ? 1.8 : 3.2, fill: '#e8cc72', 'fill-opacity': .8}, t2);
  }
  el('circle', {cx: 200, cy: 200, r: 124, fill: 'rgba(6,15,6,.55)', stroke: '#D9B13B', 'stroke-opacity': .3}, orb);
  el('image', {href: 'assets/brand/svg/flower-of-life.svg', x: 84, y: 84, width: 232, height: 232, opacity: .16}, orb);
  el('line', {x1: 200, y1: 96, x2: 200, y2: 304, stroke: 'url(#spn)', 'stroke-width': 2, 'stroke-opacity': .6}, orb);

  const cap = $('#orbcap');
  CH.forEach((ch, i) => {
    const cy = 98 + i * 34;
    const g = el('g', {class: 'orbit', tabindex: 0, role: 'button', 'aria-label': ch.n + ' chakra'}, orb);
    const glow = el('circle', {cx: 200, cy, r: 24, fill: `url(#og-${ch.k})`, class: 'glow'}, g);
    glow.style.animationDelay = (-i * .64) + 's';
    el('circle', {class: 'hl', cx: 200, cy, r: 15, fill: 'none', stroke: '#f3e4aa', 'stroke-width': 1.4}, g);
    el('circle', {cx: 200, cy, r: 8.5, fill: ch.c}, g);
    el('circle', {cx: 197.5, cy: cy - 2.5, r: 2.6, fill: '#fff', 'fill-opacity': .75}, g);
    const show = () => {
      $$('.orbit', orb).forEach(o => o.classList.toggle('on', o === g));
      cap.innerHTML = `<b>${ch.n} · ${ch.sk}</b><span>${ch.t}</span>`;
    };
    g.addEventListener('mouseenter', show);
    g.addEventListener('focus', show);
    g.addEventListener('click', show);
    g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(); } });
  });

  if (!calm) {
    let ai = 4;
    setInterval(() => {
      ai = (ai + 1) % AURA.length;
      $$('stop', ag).forEach(s => { s.style.stopColor = AURA[ai].c; });
    }, 3600);
  }
  void s0; void s1;
}

/* ---------- hero motes ---------- */
{
  const cv = $('#motes'), hero = $('.hero'), cx = cv.getContext('2d');
  let W = 0, H = 0, P = [], live = true, raf = 0;
  const hues = ['232,204,114', '232,204,114', '232,204,114', '243,228,170', '212,140,255', '76,217,138', '69,196,245'];
  const seed = () => {
    const n = Math.min(120, Math.round(W * H / 12000));
    P = Array.from({length: n}, () => ({x: Math.random() * W, y: Math.random() * H, r: .6 + Math.random() * 1.8,
      vy: -(.08 + Math.random() * .3), ph: Math.random() * 6.28, h: hues[Math.floor(Math.random() * hues.length)]}));
  };
  const size = () => {
    const d = Math.min(2, devicePixelRatio || 1);
    W = hero.clientWidth; H = hero.clientHeight;
    cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0);
    seed(); draw(0);
  };
  const draw = t => {
    cx.clearRect(0, 0, W, H);
    for (const p of P) {
      if (!calm) { p.y += p.vy; p.x += Math.sin(t / 2400 + p.ph) * .15; if (p.y < -6) { p.y = H + 6; p.x = Math.random() * W; } }
      const a = .25 + .55 * (0.5 + 0.5 * Math.sin(t / 900 + p.ph));
      cx.fillStyle = `rgba(${p.h},${a * .18})`; cx.beginPath(); cx.arc(p.x, p.y, p.r * 4, 0, 6.283); cx.fill();
      cx.fillStyle = `rgba(${p.h},${a})`; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.283); cx.fill();
    }
  };
  const loop = t => { draw(t); if (live && !calm) raf = requestAnimationFrame(loop); };
  const heroRO = new ResizeObserver(size); heroRO.observe(hero);
  const heroIO = new IntersectionObserver(es => {
    live = es[0].isIntersecting; cancelAnimationFrame(raf); if (live && !calm) raf = requestAnimationFrame(loop);
  });
  heroIO.observe(hero);
}

/* ---------- try a reading ---------- */
const st = {v: [...PRESETS.sample.v], a: 'red', sel: 3};
const body = $('#body');
const sliders = $('#sliders');
{
  const defs = el('defs', {}, body);
  CH.forEach(ch => radial(defs, 'bg-' + ch.k, ch.c, .9));
  // aura glow and the sage lotus figure are drawn by .body-fig in CSS (--aura is set in render)

  sliders.innerHTML = CH.map((ch, i) => `
    <div class="srow" style="--c:${ch.c}" data-i="${i}">
      <button type="button" class="nm" data-i="${i}"><i></i>${ch.n}</button>
      <input type="range" id="r-${ch.k}" min="0" max="10" step="0.5" aria-label="${ch.n} level">
      <output for="r-${ch.k}"></output><span class="state"></span>
    </div>`).join('');

  CH.forEach((ch, i) => {
    const cy = (1 - ch.y) * 498;
    const g = el('g', {class: 'pt', tabindex: 0, role: 'button', 'aria-label': ch.n}, body);
    el('circle', {class: 'gl', cx: 328.5, cy, r: 20, fill: `url(#bg-${ch.k})`}, g);
    el('circle', {class: 'sel', cx: 328.5, cy, r: 18, fill: 'none', stroke: '#f3e4aa', 'stroke-width': 1.5, 'stroke-dasharray': '3 3', opacity: 0}, g);
    el('circle', {class: 'core', cx: 328.5, cy, r: 8, fill: ch.c, stroke: '#3fb950', 'stroke-width': 3}, g);
    const pick = () => { st.sel = i; render(); };
    g.addEventListener('click', pick);
    g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
  });

  $('#swatches').innerHTML = AURA.map(a =>
    `<button type="button" class="sw" style="--c:${a.c}" data-a="${a.k}" aria-label="${a.n}" title="${a.n}" aria-pressed="false"></button>`).join('');
}

const render = () => {
  $$('.srow', sliders).forEach((row, i) => {
    const v = st.v[i], b = band(v);
    $('input', row).value = v;
    $('output', row).textContent = v.toFixed(1).replace('.0', '');
    const s = $('.state', row); s.className = 'state ' + b; s.textContent = BAND[b];
    row.classList.toggle('sel', i === st.sel);
  });
  $$('.pt', body).forEach((g, i) => {
    const v = st.v[i], b = band(v), r = 4 + v * 1.0;
    $('.core', g).setAttribute('r', r);
    $('.core', g).setAttribute('stroke', BAND_C[b]);
    $('.gl', g).setAttribute('r', r * 2.7);
    const s = $('.sel', g); s.setAttribute('r', r + 8); s.setAttribute('opacity', i === st.sel ? 1 : 0);
  });
  const a = AURA.find(x => x.k === st.a);
  $('.body-fig').style.setProperty('--aura', a.c);
  $$('.sw').forEach(s => s.setAttribute('aria-pressed', s.dataset.a === st.a));
  $('#essence').innerHTML = `<b>${a.n}.</b> ${a.e}`;

  const ch = CH[st.sel], v = st.v[st.sel], b = band(v);
  $('#readout').innerHTML = `<h3><span style="color:${ch.c}">●</span>${ch.n} <small>${ch.sk} · ${v} of 10 · ${BAND[b]}</small></h3>
    <p>${ch.t}</p><p>${ch[b]}</p>`;

  const mean = z => { const xs = st.v.filter((_, i) => CH[i].z === z); return xs.reduce((p, q) => p + q, 0) / xs.length; };
  const up = mean('up'), lo = mean('low'), gap = up - lo;
  const nb = st.v.filter(x => band(x) === 'b').length;
  const mx = Math.max(...st.v), mn = Math.min(...st.v), spread = mx - mn;
  const hi = CH[st.v.indexOf(mx)].n, lw = CH[st.v.indexOf(mn)].n;
  const pat = spread >= 6 ? 'A strong split' : spread >= 4 ? 'A split' : spread <= 2 ? 'Integrated' : 'Mostly even';
  const lean = Math.abs(gap) >= 1.5 ? (gap > 0 ? 'Upper centres lead' : 'Lower centres lead') : 'Even, top to base';
  $('#stats').innerHTML = `
    <div class="stat"><span>Balanced centres</span><b class="num">${nb} of 7</b></div>
    <div class="stat"><span>Energy leans</span><b>${lean}</b></div>
    <div class="stat"><span>Overall pattern</span><b>${pat}</b><span>${spread ? `${lw} ${mn} to ${hi} ${mx}` : 'all seven level'}</span></div>`;
};

sliders.addEventListener('input', e => {
  const row = e.target.closest('.srow'); if (!row) return;
  const i = +row.dataset.i; st.v[i] = +e.target.value; st.sel = i;
  $$('.chip').forEach(c => c.setAttribute('aria-pressed', 'false'));
  render();
});
sliders.addEventListener('click', e => { const b = e.target.closest('.nm'); if (b) { st.sel = +b.dataset.i; render(); } });
$('#swatches').addEventListener('click', e => { const b = e.target.closest('.sw'); if (b) { st.a = b.dataset.a; render(); } });
$$('.chip').forEach(c => c.addEventListener('click', () => {
  const p = PRESETS[c.dataset.preset]; st.v = [...p.v]; st.a = p.a;
  $$('.chip').forEach(x => x.setAttribute('aria-pressed', x === c));
  render();
}));
render();

/* ---------- aura shift ---------- */
const SHIFT = [  // name, arrival, after, size (n notable, l large, d drift) — from the Aura Shift sample book
  ['Crown', 4, 5, 'n'], ['Third Eye', 6, 8, 'n'], ['Throat', 4, 6, 'l'], ['Heart', 3, 6, 'l'],
  ['Solar Plexus', 8, 7.5, 'd'], ['Sacral', 5, 6, 'd'], ['Root', 7, 7, 'd'],
];
{
  const dumb = $('#dumb');
  dumb.innerHTML = SHIFT.map(([n, a, b, s], i) => {
    const arrow = b > a ? '↑' : b < a ? '↓' : '';
    const badge = s === 'l' ? `★★ ${arrow} large` : s === 'n' ? `★ ${arrow} notable` : (arrow ? `${arrow} drift` : 'steady');
    return `<div class="drow" style="--c:${CH[i].c}" data-a="${a}" data-b="${b}">
      <span class="nm"><i></i>${n}</span>
      <div class="trk"><span class="seg"></span><span class="a" style="left:${a * 10}%"></span><span class="b"></span></div>
      <span class="vals">${a} → ${b}</span><b class="badge${s === 'd' ? ' drift' : ''}">${badge}</b></div>`;
  }).join('');
  const pnum = $('#pnum'), pbar = $('#pbar');
  let shown = 'b', timer = 0;
  const count = (to) => {
    const from = +pnum.textContent; const t0 = performance.now();
    const step = t => { const k = Math.min(1, (t - t0) / 900); pnum.textContent = Math.round(from + (to - from) * k); if (k < 1) requestAnimationFrame(step); };
    calm ? (pnum.textContent = to) : requestAnimationFrame(step);
  };
  const setMode = m => {
    shown = m;
    $$('.drow', dumb).forEach(r => {
      const a = +r.dataset.a, b = m === 'b' ? +r.dataset.b : a;
      $('.b', r).style.left = b * 10 + '%';
      const seg = $('.seg', r); seg.style.left = Math.min(a, b) * 10 + '%'; seg.style.width = Math.abs(b - a) * 10 + '%';
    });
    pbar.style.width = (m === 'b' ? 61 : 42) + '%';
    count(m === 'b' ? 61 : 42);
    $$('.toggle [data-v]').forEach(x => x.setAttribute('aria-pressed', x.dataset.v === m));
  };
  $$('.toggle [data-v]').forEach(x => x.addEventListener('click', () => { clearTimeout(timer); setMode(x.dataset.v); }));
  $('#play').addEventListener('click', () => {
    clearTimeout(timer); setMode('a');
    timer = setTimeout(() => setMode('b'), calm ? 0 : 1100);
  });
  pnum.textContent = 61;
  setMode(shown);
}

/* ---------- gallery ---------- */
const BOOKS = {
  oracle: {
    href: 'demo/aura-oracle-sample.html',
    blurb: 'The full book for every reading: today\'s aura and chakras, how they have moved across your readings, and how you compare with everyone who has been read.',
    acts: [['Act I, today', 'Latest aura, what changed, what it means, the position map and both hands'],
           ['Act II, your story so far', 'Trends across every reading and which chakra leads over time'],
           ['Act III, you and the community', 'Your typical levels beside everyone, in groups of five or more'],
           ['Appendix', 'How every number is worked out, in plain words']],
    leaves: [['oracle-0', 'Cover', 'Latest aura colour, prepared for one reader'],
             ['oracle-1', 'Latest aura', 'What the colour means and where each centre sits today'],
             ['oracle-2', 'What changed', 'The latest reading against the reader\'s own usual range'],
             ['oracle-4', 'Aura position map', 'Five aura colours placed where they were read'],
             ['oracle-5', 'Left and right hand', 'Both hands overlaid when both were scanned'],
             ['oracle-7', 'Which chakra leads', 'The strongest centre at each reading, over time'],
             ['oracle-8', 'You and everyone', 'Typical levels beside the whole community']],
  },
  shift: {
    href: 'demo/aura-shift-sample.html',
    blurb: 'A focused book for one visit: what shifted between arrival and leaving, what it may mean, and how this visit fits the reader\'s story.',
    acts: [['Act I, the shift', 'Each real change, with the visual that supports it'],
           ['Act II, the whole picture', 'Every centre on the body and on its 0 to 10 band'],
           ['Act III, your journey', 'This visit against earlier ones'],
           ['Act IV, your path', 'Harmony level, badges and gentle challenges for next time']],
    leaves: [['shift-0', 'Cover', 'Arrival and after, for one visit'],
             ['shift-1', 'What shifted', 'Each insight with the visual that supports it'],
             ['shift-3', 'On the body', 'Every centre on the figure; tap one for its story'],
             ['shift-4', 'This visit in your story', 'Each centre against the reader\'s earlier visits'],
             ['shift-5', 'Progress and gentle challenges', 'Harmony level, path and badges earned']],
  },
};
{
  const strip = $('#strip'), lb = $('#lightbox');
  let cur = 'oracle', li = 0;
  const show = k => {
    cur = k; const B = BOOKS[k];
    $$('.tabs [role=tab]').forEach(t => t.setAttribute('aria-selected', t.dataset.book === k));
    $('#bookblurb').textContent = B.blurb;
    $('#openbook').href = B.href;
    $('#openbook').textContent = k === 'oracle' ? 'Open the full Aura Oracle sample' : 'Open the full Aura Shift sample';
    strip.innerHTML = B.leaves.map(([f, t, d], i) =>
      `<button type="button" class="leaf" data-i="${i}"><img src="assets/gallery/${f}.jpg" alt="${t}: ${d}" loading="lazy" width="1000" height="932"><b>${t}</b><span>${d}</span></button>`).join('');
    $('#acts').innerHTML = B.acts.map(([t, d]) => `<div><b>${t}</b><span>${d}</span></div>`).join('');
    strip.scrollTo({left: 0});
  };
  $$('.tabs [role=tab]').forEach(t => t.addEventListener('click', () => show(t.dataset.book)));
  const nudge = d => { const w = ($('.leaf', strip)?.offsetWidth || 360) + 18; strip.scrollBy({left: d * w, behavior: calm ? 'auto' : 'smooth'}); };
  $('.gallery .prev').addEventListener('click', () => nudge(-1));
  $('.gallery .next').addEventListener('click', () => nudge(1));
  strip.addEventListener('keydown', e => { if (e.key === 'ArrowRight') nudge(1); if (e.key === 'ArrowLeft') nudge(-1); });

  const open = i => {
    const L = BOOKS[cur].leaves; li = (i + L.length) % L.length;
    const [f, t, d] = L[li];
    $('#lbimg').src = `assets/gallery/${f}.jpg`; $('#lbimg').alt = `${t}: ${d}`;
    $('#lbcap').textContent = `${t}: ${d}`;
    if (!lb.open) { try { lb.showModal(); } catch (_) { lb.setAttribute('open', ''); } }
  };
  strip.addEventListener('click', e => { const b = e.target.closest('.leaf'); if (b) open(+b.dataset.i); });
  $('.lb-close').addEventListener('click', () => lb.close());
  $('.lb-prev').addEventListener('click', () => open(li - 1));
  $('.lb-next').addEventListener('click', () => open(li + 1));
  lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
  lb.addEventListener('keydown', e => { if (e.key === 'ArrowRight') open(li + 1); if (e.key === 'ArrowLeft') open(li - 1); });
  show('oracle');
}
}
