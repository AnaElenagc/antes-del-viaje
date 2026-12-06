(() => {
const SUPABASE_URL = 'https://wfmhycutelkdcjgmdzno.supabase.co';
const SUPABASE_KEY = 'sb_publishable_7_0wGgZdpUCmyy17AnyHog_sJbWisHV'; // publishable key: safe in the browser, data is protected by row level security
const sb = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const CATS = [
  { id: 'tramite', label: 'Trámite' },
  { id: 'compra', label: 'Compra' },
  { id: 'reserva', label: 'Reserva' },
  { id: 'llamada', label: 'Llamada' },
  { id: 'dinero', label: 'Dinero' },
  { id: 'otro', label: 'Otro' },
];
const catLabel = id => (CATS.find(c => c.id === id) || CATS[5]).label;
const $ = id => document.getElementById(id);
const fmtPEN = new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN' });
const fmtUSD = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const MONTHS = ['ene','feb','mar','abr','may','jun','jul','ago','set','oct','nov','dic'];

// ---------- color palettes ----------
const INK = '#1c2142';
const PALETTES = [
  { id: 'noche', name: 'La noche', cats: { tramite: '#242a63', compra: '#384a94', reserva: '#92aed1', llamada: '#e9e987', dinero: '#f8c923', otro: '#181c23' },
    hero: '#181c23', heroTitle: '#f8c923', heroShadow: '#384a94', deco: ['#e9e987', '#92aed1', '#384a94', '#f8c923'], badge: '#f8c923', accent: '#384a94', frame: '#f8c923', frameShadow: '#242a63', fab: '#000000', fabRing: '#f8c923',
    pairs: { tramite: ['#f8c923', '#92aed1'], compra: ['#e9e987', '#f8c923'], reserva: ['#242a63', '#f8c923'], llamada: ['#384a94', '#242a63'], dinero: ['#242a63', '#384a94'], otro: ['#92aed1', '#f8c923'] } },
  { id: 'popart', name: 'Pop art', cats: { tramite: '#3fb8b5', compra: '#e23129', reserva: '#4aad43', llamada: '#e12293', dinero: '#f0e52f', otro: '#000000' },
    hero: '#f0e52f', heroTitle: '#000000', heroShadow: '#e12293', deco: ['#3fb8b5', '#e12293', '#4aad43', '#e23129'], badge: '#e12293', accent: '#e23129', frame: '#000000', frameShadow: '#e12293', head: '#000000', fab: '#000000', fabRing: '#f0e52f',
    pairs: { tramite: ['#f0e52f', '#e12293'], compra: ['#f0e52f', '#3fb8b5'], reserva: ['#e12293', '#f0e52f'], llamada: ['#3fb8b5', '#f0e52f'], dinero: ['#e12293', '#000000'], otro: ['#f0e52f', '#e12293'] } },
  { id: 'neutro', name: 'Neutro', cats: { tramite: '#11527d', compra: '#a03c33', reserva: '#7f97ae', llamada: '#bb966e', dinero: '#5d340d', otro: '#000000' },
    hero: '#5d340d', heroTitle: '#bb966e', heroShadow: '#a03c33', deco: ['#a03c33', '#7f97ae', '#11527d', '#bb966e'], badge: '#7f97ae', accent: '#11527d', frame: '#bb966e', frameShadow: '#11527d', fab: '#000000', fabRing: '#bb966e',
    pairs: { tramite: ['#bb966e', '#7f97ae'], compra: ['#bb966e', '#7f97ae'], reserva: ['#5d340d', '#11527d'], llamada: ['#11527d', '#5d340d'], dinero: ['#bb966e', '#7f97ae'], otro: ['#7f97ae', '#bb966e'] } },
];
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const lum = h => { const [r, g, b] = rgb(h).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + .05) / (y + .05); };
const mix = (a, b, t) => '#' + rgb(a).map((v, i) => Math.round(v * (1 - t) + rgb(b)[i] * t).toString(16).padStart(2, '0')).join('');
const onColor = c => contrast(c, '#ffffff') >= contrast(c, INK) ? '#ffffff' : INK;
// darken a color toward ink until it reads as text on white
const textOnWhite = c => { for (let t = 0; t <= 1; t += .05) { const m = mix(c, INK, t); if (contrast(m, '#ffffff') >= 4.5) return m; } return INK; };
let paletteId = 'noche';
function applyPalette(id) {
  const P = PALETTES.find(x => x.id === id) || PALETTES[0];
  paletteId = P.id;
  const st = document.documentElement.style;
  for (const [k, pr] of Object.entries(P.pairs || {})) pr.forEach((c, i) => { st.setProperty('--k-' + k + '-p' + (i + 1), c); st.setProperty('--k-' + k + '-p' + (i + 1) + '-on', onColor(c)); });
  for (const [k, c] of Object.entries(P.cats)) { st.setProperty('--k-' + k, c); st.setProperty('--k-' + k + '-ink', textOnWhite(c)); st.setProperty('--k-' + k + '-on', onColor(c)); }
  const set = { hero: P.hero, 'hero-ink': onColor(P.hero) === '#ffffff' ? '#fff8ef' : INK, 'hero-title': P.heroTitle, 'hero-shadow': P.heroShadow,
    deco1: P.deco[0], deco2: P.deco[1], deco3: P.deco[2], deco4: P.deco[3], badge: P.badge, 'badge-ink': onColor(P.badge),
    accent: P.accent, 'accent-ink': onColor(P.accent), 'accent-text': textOnWhite(P.accent), head: P.head || textOnWhite(P.hero), frame: P.frame, 'frame-shadow': P.frameShadow, 'frame-ink': onColor(P.frame), fab: P.fab || INK, 'fab-ink': onColor(P.fab || INK), 'fab-ring': P.fabRing || '#ffffff' };
  for (const [k, v] of Object.entries(set)) st.setProperty('--' + k, v);
  const meta = document.querySelector('meta[name="theme-color"]'); if (meta) meta.content = P.hero;
  try { localStorage.setItem('palette', P.id); } catch {}
  renderPalettes();
}
function renderPalettes() {
  const host = document.getElementById('palettes'); if (!host) return;
  const label = document.createElement('span'); label.className = 'label'; label.textContent = 'Colores';
  host.replaceChildren(label, ...PALETTES.map(P => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'pal'; b.title = P.name;
    b.setAttribute('aria-pressed', String(P.id === paletteId)); b.setAttribute('aria-label', 'Paleta ' + P.name);
    for (const c of [P.hero, P.cats.compra, P.cats.reserva, P.badge]) { const i = document.createElement('i'); i.style.background = c; b.append(i); }
    const n = document.createElement('span'); n.textContent = P.name; b.append(n);
    b.onclick = () => choosePalette(P.id);
    return b;
  }));
}
try { applyPalette(localStorage.getItem('palette') || 'noche'); } catch { applyPalette('noche'); }

let user = null, plans = [], planId = null, tasks = [], filter = 'pend';
let expenses = [], tab = 'antes';
try { tab = localStorage.getItem('tab') === 'durante' ? 'durante' : 'antes'; } catch {}

// ---------- expenses: partidas, auto-detection, currencies ----------
const GCATS = [
  { id: 'alimentacion', label: 'Alimentación', words: ['comida','comer','almuerzo','desayuno','cena','lonche','merienda','postre','helado','cafe','milanesa','chocolate','pizza','hamburguesa','empanada','restaurante','restaurant','menu','bebida','agua','gaseosa','jugo','cerveza','vino','trago','snack','galleta','pan','fruta','supermercado','super','mercado','asado','parrilla','sandwich','sanguche','taco','arepa','choripan','alfajor','dulce','torta','pastel','medialuna','pollo','carne','pescado','ceviche','sushi','pasta','ensalada','sopa','te','mate','yogur','queso','facturas','chipa','tamal','pupusa','brigadeiro','acai','cafeteria','bar de comida'] },
  { id: 'movilidad', label: 'Movilidad', words: ['taxi','uber','cabify','didi','indriver','bus','micro','colectivo','metro','subte','tren','combi','movilidad','transporte','gasolina','nafta','combustible','estacionamiento','parqueo','peaje','bicicleta','bici','remis','tranvia','teleferico','scooter','moto','tarjeta sube','recarga'] },
  { id: 'pasajes', label: 'Pasajes', words: ['vuelo','avion','pasaje','boleto','aerolinea','equipaje','maleta extra','aeropuerto','ferry','bus interprovincial','check in'] },
  { id: 'souvenirs', label: 'Compras y regalos', words: ['toalla','sandalia','neceser','ojota','chancleta','hawaiana','pijama','traje de bano','bikini','lentes de sol','gorro','almohada','candado','maleta','mochila','medicina','farmacia','pastilla','zapatilla','zapato','casaca','abrigo','bloqueador','adaptador','cargador','souvenir','suvenir','recuerdo','regalo','llavero','iman','polo','camiseta','remera','artesania','peluche','postal','taza','tienda','compra','ropa','perfume','joya','pulsera','collar','gorra','sombrero','libro'] },
  { id: 'diversion', label: 'Diversión y paseos', words: ['entrada','museo','tour','paseo','excursion','cine','concierto','parque','discoteca','boliche','fiesta','show','teatro','zoologico','zoo','juego','playa','bar','karaoke','partido','estadio','city tour','guia'] },
  { id: 'belleza', label: 'Cuidado personal y belleza', words: ['manicur','pedicur','pestana','ceja','peluqueria','corte de pelo','corte de cabello','cabello','tinte','depilacion','maquillaje','spa','masaje','facial','belleza','cuidado personal','keratina','salon','barberia','unas acrilicas','esmalte'] },
  { id: 'alojamiento', label: 'Alojamiento', words: ['hotel','hostal','hostel','airbnb','airbmb','air bnb','airb','hospedaje','alojamiento','posada','noche de hotel','departamento','booking'] },
  { id: 'tramites', label: 'Trámites y documentos', words: ['pasaporte','visa','tramite','documento','seguro de viaje','seguro','certificado','notaria','migraciones','tasa','vacuna','apostilla','dni','licencia'] },
  { id: 'efectivo', label: 'Por clasificar en el viaje', taskOnly: true, words: ['bolsa de viaje','efectivo','cambiar dolares','cambio de dolares','casa de cambio','comprar dolares','plata para el viaje','dinero para el viaje'] },
  { id: 'otros', label: 'Otros', words: [] },
];
const gcatLabel = id => (GCATS.find(c => c.id === id) || GCATS[GCATS.length - 1]).label;
const partidaOf = t => t.partida || detectCategory(t.title) || 'otros';
const norm = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
function detectCategory(text) {
  const t = ' ' + norm(text).replace(/[^a-z0-9ñ ]/g, ' ') + ' ';
  let best = null, bestLen = 0;
  for (const c of GCATS) for (const w of c.words) {
    const hit = w.length <= 4 ? t.includes(' ' + w + ' ') || t.includes(' ' + w + 's ') : t.includes(w);
    if (hit && w.length > bestLen) { best = c.id; bestLen = w.length; }
  }
  return best;
}
const CURRENCIES = [
  ['PEN', 'Sol peruano', 'S/'], ['USD', 'Dólar', 'US$'], ['ARS', 'Peso argentino', 'AR$'], ['BOB', 'Boliviano', 'Bs'],
  ['BRL', 'Real brasileño', 'R$'], ['CLP', 'Peso chileno', 'CL$'], ['COP', 'Peso colombiano', 'CO$'], ['CRC', 'Colón costarricense', '₡'],
  ['CUP', 'Peso cubano', 'CU$'], ['DOP', 'Peso dominicano', 'RD$'], ['GTQ', 'Quetzal', 'Q'], ['HNL', 'Lempira', 'L'],
  ['MXN', 'Peso mexicano', 'MX$'], ['NIO', 'Córdoba', 'C$'], ['PAB', 'Balboa', 'B/.'], ['PYG', 'Guaraní', '₲'],
  ['UYU', 'Peso uruguayo', '$U'], ['VES', 'Bolívar', 'Bs.S'],
];
const curSym = c => (CURRENCIES.find(x => x[0] === c) || [c, c, c])[2];
const fmtCur = (v, c) => curSym(c) + ' ' + new Intl.NumberFormat('es-PE', { maximumFractionDigits: 2 }).format(v);
let rates = null, ratesDate = '';   // units of each currency per 1 sol
async function loadRates() {
  try { const c = JSON.parse(localStorage.getItem('rates') || 'null'); if (c && c.day === todayStr()) { rates = c.rates; ratesDate = c.date; return; } if (c) { rates = c.rates; ratesDate = c.date; } } catch {}
  const sources = [
    async () => { const r = await fetch('https://open.er-api.com/v6/latest/PEN'); const j = await r.json(); if (j.result !== 'success') throw 0; return { rates: j.rates, date: (j.time_last_update_utc || '').slice(5, 16) }; },
    async () => { const r = await fetch('https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/pen.json'); const j = await r.json(); const out = {}; for (const [k, v] of Object.entries(j.pen)) out[k.toUpperCase()] = v; return { rates: out, date: j.date }; },
  ];
  for (const src of sources) {
    try { const r = await src(); rates = r.rates; ratesDate = r.date; try { localStorage.setItem('rates', JSON.stringify({ day: todayStr(), rates, date: ratesDate })); } catch {} return; } catch {}
  }
}
function toPEN(amount, cur) {
  if (cur === 'PEN') return amount;
  if (rates && rates[cur]) return amount / rates[cur];
  if (cur === 'USD') return amount * usdRate();
  return null;
}
// soles per dollar: the one you typed, else today's, else 3.75
const liveUsdRate = () => rates && rates.USD ? 1 / rates.USD : 0;
function usdRate() { const p = plan(); return (p && num(p.rate)) || liveUsdRate() || 3.75; }
const rateSource = () => { const p = plan(); return p && num(p.rate) ? 'manual' : liveUsdRate() ? 'hoy' : 'aprox'; };
let subs = {};            // task id -> list of subtasks
const open = new Set();   // tasks whose checklist is expanded
try { JSON.parse(localStorage.getItem('openLists') || '[]').forEach(id => open.add(id)); } catch {}
const saveOpen = () => { try { localStorage.setItem('openLists', JSON.stringify([...open])); } catch {} };
const fromSub = r => ({ id: r.id, taskId: r.task_id, title: r.title, amount: r.amount ?? '', done: r.done });

// Money for one task. With priced checklist items: budget = task amount (or the sum of the items), spent = checked items.
function money(t) {
  const list = subs[t.id] || [];
  const priced = list.filter(x => num(x.amount));
  const itemsTotal = priced.reduce((a, x) => a + num(x.amount), 0);
  const spent = priced.filter(x => x.done).reduce((a, x) => a + num(x.amount), 0);
  const budget = num(t.amount) || itemsTotal;
  return { budget, spent, hasPriced: priced.length > 0, count: list.length, doneCount: list.filter(x => x.done).length };
}

// ---------- mapping between database rows and app objects ----------
const fromPlan = r => ({ id: r.id, name: r.name, date: r.date || '', rate: r.rate, savedPEN: r.saved_pen, savedUSD: r.saved_usd, createdAt: r.created_at, palette: r.palette || 'noche', pocket: r.pocket || {} });
const fromTask = r => ({ id: r.id, title: r.title, category: r.category, idealDate: r.ideal_date || '', deadline: r.deadline || '', amount: r.amount ?? '', currency: r.currency, notes: r.notes || '', done: r.done, hasList: !!r.has_list, partida: r.partida || '' });
const toTask = t => ({ title: t.title, category: t.category, ideal_date: t.idealDate || null, deadline: t.deadline || null, amount: t.amount === '' || t.amount == null ? null : num(t.amount), currency: t.currency, notes: t.notes || '', done: !!t.done, has_list: !!t.hasList, partida: t.partida || null, updated_at: new Date().toISOString() });

// ---------- dates ----------
function todayStr() { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0'); }
function parse(s) { const [y,m,d] = s.split('-').map(Number); return Date.UTC(y, m-1, d); }
function diffDays(a, b) { return Math.round((parse(b) - parse(a)) / 864e5); }
function fmtDate(s) { if (!s) return ''; const [, m, d] = s.split('-').map(Number); return d + ' ' + MONTHS[m-1]; }
function addDays(s, n) { return new Date(parse(s) + n*864e5).toISOString().slice(0,10); }
const num = v => { const n = parseFloat(String(v ?? '').replace(',', '.')); return isFinite(n) ? n : 0; };

function status(t) {
  if (t.done) return { cls: 'ok', text: 'Hecho', rank: 9 };
  const today = todayStr();
  if (t.deadline) {
    const left = diffDays(today, t.deadline);
    if (left < 0) return { cls: 'bad', text: 'Se pasó la fecha límite. ¡Fue!', rank: 0 };
    if (left === 0) return { cls: 'bad', text: 'Hoy es el último día', rank: 1 };
    if (left <= 3) return { cls: 'warn', text: 'Quedan ' + left + (left === 1 ? ' día' : ' días') + ' antes del límite', rank: 2 };
  }
  if (t.idealDate && diffDays(today, t.idealDate) < 0) return { cls: 'warn', text: 'Atrasada (la fecha ideal ya pasó)', rank: 3 };
  if (t.idealDate && diffDays(today, t.idealDate) === 0) return { cls: 'warn', text: 'Toca hacerlo hoy', rank: 3 };
  return { cls: '', text: '', rank: 5 };
}

// ---------- render ----------
const plan = () => plans.find(p => p.id === planId);

function renderPlans() {
  const sel = $('planSel');
  sel.replaceChildren(...plans.map(p => { const o = document.createElement('option'); o.value = p.id; o.textContent = p.name || 'Sin nombre'; return o; }));
  if (planId) sel.value = planId;
}

function renderHeader() {
  const p = plan();
  if (!p) { $('planName').textContent = 'Crea tu primera actividad'; $('planDate').textContent = 'Toca “+ Actividad” arriba para empezar.'; $('days').textContent = '–'; return; }
  if (p.palette && p.palette !== paletteId) applyPalette(p.palette);
  setWithEmoji($('planName'), p.name || 'Sin nombre');
  if (p.date) {
    const left = diffDays(todayStr(), p.date);
    $('planDate').textContent = 'Fecha: ' + fmtDate(p.date) + ' ' + p.date.slice(0,4);
    $('days').textContent = Math.max(left, 0);
    $('daysLbl').textContent = left === 1 ? 'día' : left <= 0 ? '¡es hoy o ya pasó!' : 'días';
  } else { $('planDate').textContent = 'Sin fecha'; $('days').textContent = '–'; }
  if (document.activeElement !== $('savedPEN')) $('savedPEN').value = num(p.savedPEN) || '';
  if (document.activeElement !== $('savedUSD')) $('savedUSD').value = num(p.savedUSD) || '';
}

function renderBudget() {
  const p = plan() || {}, rate = usdRate();
  let need = 0, paid = 0;   // all in soles
  for (const t of tasks) {
    const m = money(t), k = t.currency === 'USD' ? rate : 1;
    let pd, nd;
    if (m.hasPriced) { pd = m.spent; nd = t.done ? 0 : Math.max(m.budget - m.spent, 0); }
    else { pd = t.done ? m.budget : 0; nd = t.done ? 0 : m.budget; }
    paid += pd * k; need += nd * k;
  }
  const saved = num(p.savedPEN) + num(p.savedUSD) * rate;
  const gap = need - saved;
  const both = (idP, idU, v) => { $(idP).textContent = fmtPEN.format(v); $(idU).textContent = fmtUSD.format(v / rate); };
  both('needPEN', 'needUSD', need); both('paidPEN', 'paidUSD', paid); both('savedTotPEN', 'savedTotUSD', saved);
  both('gapPEN', 'gapUSD', Math.abs(gap));
  $('gapLabel').textContent = gap > 0 ? 'Te falta' : gap < 0 ? 'Te sobra' : 'Te falta';
  for (const id of ['gapPEN', 'gapUSD']) $(id).className = 'gap ' + (gap > 0 ? 'bad' : 'good');
  if (document.activeElement !== $('savedPEN')) $('savedPEN').value = num(p.savedPEN) || '';
  if (document.activeElement !== $('savedUSD')) $('savedUSD').value = num(p.savedUSD) || '';
  const src = rateSource();
  $('rateShow').textContent = 'S/ ' + rate.toFixed(3).replace(/0$/, '');
  $('rateSrc').textContent = src === 'manual' ? 'el tuyo' : src === 'hoy' ? 'de hoy, automático' : 'aproximado (sin conexión)';
  $('rateAuto').hidden = src !== 'manual';
}

function renderAlerts() {
  const host = $('alerts'); host.replaceChildren();
  const urgent = tasks.map(t => [t, status(t)]).filter(([, s]) => s.rank <= 2).sort((a, b) => a[1].rank - b[1].rank).slice(0, 4);
  for (const [t, s] of urgent) {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'alert ' + s.cls;
    const strong = document.createElement('b'); strong.textContent = t.title;
    b.append(strong, ' · ' + s.text); b.onclick = () => openTask(t);
    host.append(b);
  }
}

function renderFilters() {
  const opts = [['pend', 'Pendientes'], ['all', 'Todas'], ['done', 'Hechas'], ...CATS.map(c => [c.id, c.label])];
  $('filters').replaceChildren(...opts.map(([id, label]) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'chip' + (CATS.some(c => c.id === id) ? ' c-' + id : ''); b.textContent = label;
    b.setAttribute('aria-pressed', String(filter === id));
    b.onclick = () => { filter = id; try { localStorage.setItem('filter', id); } catch {} renderFilters(); renderList(); };
    return b;
  }));
}

function gcalUrl(t) {
  const day = t.idealDate || t.deadline; if (!day) return null;
  const d1 = day.replace(/-/g, ''), d2 = addDays(day, 1).replace(/-/g, '');
  let details = '';
  if (t.deadline) details += 'Fecha límite: ' + fmtDate(t.deadline) + '\n';
  if (num(t.amount)) details += 'Presupuesto: ' + (t.currency === 'USD' ? fmtUSD : fmtPEN).format(num(t.amount)) + '\n';
  if (t.notes) details += t.notes;
  return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(t.title) + '&dates=' + d1 + '/' + d2 + '&details=' + encodeURIComponent(details);
}

function renderList() {
  const host = $('list');
  if (!plan()) { host.replaceChildren(); return; }
  let rows = tasks.slice();
  if (filter === 'pend') rows = rows.filter(t => !t.done);
  else if (filter === 'done') rows = rows.filter(t => t.done);
  else if (filter !== 'all') rows = rows.filter(t => t.category === filter);
  rows.sort((a, b) => (a.done - b.done) || ((a.deadline || a.idealDate || '9999') < (b.deadline || b.idealDate || '9999') ? -1 : 1));
  if (!rows.length) {
    const e = document.createElement('div'); e.className = 'empty';
    e.textContent = tasks.length ? 'No hay tareas en este filtro.' : 'Todavía no hay tareas. Toca “+ Agregar tarea” para anotar la primera.';
    host.replaceChildren(e); return;
  }
  const seen = {};
  host.replaceChildren(...rows.map(t => {
    const s = status(t);
    const nth = seen[t.category] = (seen[t.category] || 0) + 1;
    const el = document.createElement('article'); el.className = 'task c-' + (CATS.some(c => c.id === t.category) ? t.category : 'otro') + (nth % 2 === 0 ? ' pv2' : '') + (t.done ? ' done' : '');
    const ck = document.createElement('button'); ck.type = 'button'; ck.className = 'check'; ck.setAttribute('aria-label', t.done ? 'Marcar como pendiente' : 'Marcar como hecha');
    ck.textContent = t.done ? '✓' : ''; ck.onclick = () => saveTask({ ...t, done: !t.done });
    const body = document.createElement('button'); body.type = 'button'; body.className = 'body'; body.onclick = () => openTask(t);
    const cat = document.createElement('div'); cat.className = 'cat'; cat.textContent = catLabel(t.category);
    const ttl = document.createElement('div'); ttl.className = 'ttl'; ttl.textContent = t.title;
    const meta = document.createElement('div'); meta.className = 'meta';
    if (t.idealDate) { const m = document.createElement('span'); m.textContent = 'Ideal: ' + fmtDate(t.idealDate); meta.append(m); }
    if (t.deadline) { const m = document.createElement('span'); m.textContent = 'Límite: ' + fmtDate(t.deadline); meta.append(m); }
    const plainNotes = (t.notes || '').replace(URL_RE, '').replace(/\s+/g, ' ').trim();
    if (plainNotes) { const m = document.createElement('span'); m.textContent = plainNotes.length > 60 ? plainNotes.slice(0, 60) + '…' : plainNotes; meta.append(m); }
    body.append(cat, ttl, meta);
    const amt = document.createElement('div'); amt.className = 'amt num';
    const m = money(t), f = t.currency === 'USD' ? fmtUSD : fmtPEN;
    if (m.hasPriced) { amt.textContent = f.format(m.spent); amt.append(mk('small', { textContent: 'gastado de ' + f.format(m.budget) })); if (num(t.amount) && m.spent > num(t.amount)) amt.classList.add('over'); }
    else amt.textContent = m.budget ? f.format(m.budget) : '';
    el.append(ck, body, amt);
    const links = findLinks(t.notes);
    if (links.length) { const lw = mk('div', { className: 'links' }); links.forEach(u => lw.append(linkChip(u))); el.append(lw); }
    const cl = checklist(t, m); if (cl) el.append(cl);
    if (s.text && !t.done) { const p = document.createElement('span'); p.className = 'pill ' + s.cls; p.textContent = s.text; el.append(p); }
    const g = !t.done && gcalUrl(t);
    if (g) { const a = document.createElement('a'); a.className = 'gcal'; a.href = g; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Añadir a Google Calendar'; el.append(a); }
    return el;
  }));
}

function renderCharts() {
  const p = plan() || {}, rate = usdRate();
  let needPEN = 0, needUSD = 0;
  const byCat = {};
  for (const t of tasks) {
    const m = money(t), a = m.budget; if (!a) continue;
    const usd = t.currency === 'USD';
    const need = t.done ? 0 : (m.hasPriced ? Math.max(a - m.spent, 0) : a);
    usd ? needUSD += need : needPEN += need;
    const inPEN = usd ? a * rate : a;
    byCat[partidaOf(t)] = (byCat[partidaOf(t)] || 0) + inPEN;
  }
  const sPEN = num(p.savedPEN), sUSD = num(p.savedUSD);
  const rows = [
    { label: 'Soles', saved: sPEN, need: needPEN, f: fmtPEN, cls: 'save' },
    { label: 'Dólares', saved: sUSD, need: needUSD, f: fmtUSD, cls: 'save' },
  ];
  if (rate > 0) rows.push({ label: 'Todo junto (en soles)', saved: sPEN + sUSD * rate, need: needPEN + needUSD * rate, f: fmtPEN, cls: 'total' });
  const goal = $('goalBars');
  if (!needPEN && !needUSD && !sPEN && !sUSD) {
    goal.replaceChildren(mk('div', { className: 'chart-empty', textContent: 'Pon montos en tus tareas y lo que tienes ahorrado para ver cuánto te falta.' }));
  } else {
    goal.replaceChildren(...rows.filter(r => r.need || r.saved).map(r => {
      const pct = r.need > 0 ? Math.min(r.saved / r.need, 1) : 1;
      const w = mk('div', { className: 'goal' });
      const top = mk('div', { className: 'goal-top' });
      top.append(mk('b', { textContent: r.label }), mk('span', { className: 'num', textContent: r.f.format(r.saved) + ' de ' + r.f.format(r.need) }));
      const track = mk('div', { className: 'track ' + r.cls });
      const fill = mk('i'); fill.style.width = (pct * 100) + '%'; track.append(fill);
      track.title = r.label + ': tienes ' + r.f.format(r.saved) + ' de ' + r.f.format(r.need);
      const left = r.need - r.saved;
      const note = mk('div', { className: 'pct num' + (left <= 0 ? ' done' : '') });
      note.textContent = left <= 0 ? '¡Meta cubierta! ✓' : Math.round(pct * 100) + '% · te falta ' + r.f.format(left);
      w.append(top, track, note); return w;
    }));
  }
  const cats = GCATS.filter(c => byCat[c.id] > 0 && !c.taskOnly).map(c => ({ ...c, v: byCat[c.id] })).sort((a, b) => b.v - a.v);
  const pending = byCat.efectivo || 0;
  const host = $('catBars');
  if (!cats.length && !pending) { host.replaceChildren(mk('div', { className: 'chart-empty', textContent: 'Aún no hay montos en tus tareas.' })); return; }
  const max = Math.max(...cats.map(c => c.v), 1), total = cats.reduce((s, c) => s + c.v, 0);
  host.replaceChildren(...cats.map(c => {
    const w = mk('div', { className: 'cbar g-' + c.id });
    const top = mk('div', { className: 'cbar-top' });
    top.append(mk('span', { textContent: c.label }), mk('span', { className: 'num', textContent: fmtPEN.format(c.v) + ' · ' + Math.round(c.v / total * 100) + '%' }));
    const bar = mk('div', { className: 'cbar-bar' }); bar.style.width = (c.v / max * 100) + '%';
    bar.title = c.label + ': ' + fmtPEN.format(c.v);
    w.append(top, bar); return w;
  }));
  if (pending) {
    const w = mk('div', { className: 'cbar pending' });
    const top = mk('div', { className: 'cbar-top' });
    top.append(mk('span', { textContent: 'Por clasificar en el viaje' }), mk('span', { className: 'num', textContent: fmtPEN.format(pending) }));
    w.append(top, mk('div', { className: 'chart-empty', textContent: 'Tu bolsa de viaje. Se reparte en partidas cuando anotes tus gastos allá. No entra en los porcentajes de arriba.' }));
    host.append(w);
  }
  if (!rate && Object.keys(byCat).length) host.append(mk('div', { className: 'chart-empty', textContent: 'Pon el tipo de cambio para sumar también los montos en dólares.' }));
}

function checklist(t, m) {
  if (!t.hasList && !m.count) return null;
  const wrap = mk('div', { className: 'subwrap' });
  const isOpen = open.has(t.id);
  const tog = mk('button', { type: 'button', className: 'subtoggle' });
  tog.setAttribute('aria-expanded', String(isOpen));
  tog.textContent = m.count ? 'Lista · ' + m.doneCount + ' de ' + m.count + (isOpen ? ' ▴' : ' ▾') : (isOpen ? 'Lista ▴' : 'Abrir lista ▾');
  tog.onclick = () => { isOpen ? open.delete(t.id) : open.add(t.id); saveOpen(); renderList(); if (!isOpen) focusAdd(t.id); };
  wrap.append(tog);
  if (!isOpen) return wrap;
  const f = t.currency === 'USD' ? fmtUSD : fmtPEN;
  const box = mk('div', { className: 'subs' });
  for (const x of subs[t.id] || []) {
    const row = mk('div', { className: 'subitem' + (x.done ? ' done' : '') });
    const cb = mk('input', { type: 'checkbox', checked: x.done, id: 'sub-' + x.id });
    cb.onchange = () => updateSub(x, { done: cb.checked });
    const lab = mk('label', { htmlFor: 'sub-' + x.id }); lab.append(...withLinks(x.title));
    const price = mk('input', { className: 'subamt num', inputMode: 'decimal', value: x.amount === '' ? '' : x.amount, placeholder: t.currency === 'USD' ? '$' : 'S/' });
    price.setAttribute('aria-label', 'Precio de ' + x.title);
    price.onchange = () => updateSub(x, { amount: price.value.trim() === '' ? null : num(price.value) });
    const del = mk('button', { type: 'button', className: 'subdel', textContent: '×' });
    del.setAttribute('aria-label', 'Quitar ' + x.title);
    del.onclick = () => deleteSub(x);
    row.append(cb, lab, price, del); box.append(row);
  }
  const add = mk('form', { className: 'subadd' });
  const name = mk('input', { placeholder: 'Agregar a la lista…', className: 'subname' });
  name.dataset.task = t.id; name.setAttribute('aria-label', 'Nuevo elemento');
  const price = mk('input', { className: 'subamt num', inputMode: 'decimal', placeholder: t.currency === 'USD' ? '$' : 'S/' });
  price.setAttribute('aria-label', 'Precio');
  add.append(name, price, mk('button', { type: 'submit', className: 'subplus', textContent: 'Agregar' }));
  add.onsubmit = e => { e.preventDefault(); if (!name.value.trim()) return; addSub(t, name.value.trim(), price.value.trim() === '' ? null : num(price.value)); };
  box.append(add);
  if (m.hasPriced) {
    const sum = mk('div', { className: 'subsum num' });
    sum.textContent = 'Gastado ' + f.format(m.spent) + ' de ' + f.format(m.budget) + (num(t.amount) ? ' (presupuesto de la tarea)' : ' (suma de la lista)');
    if (num(t.amount) && m.spent > num(t.amount)) { sum.classList.add('over'); sum.textContent += ' · te pasaste por ' + f.format(m.spent - num(t.amount)); }
    box.append(sum);
  }
  wrap.append(box);
  return wrap;
}
function focusAdd(taskId) { setTimeout(() => { const i = document.querySelector('.subname[data-task="' + taskId + '"]'); if (i) i.focus(); }, 0); }

function renderProgress() {
  const done = tasks.filter(t => t.done).length;
  $('prog').style.width = tasks.length ? (done / tasks.length * 100) + '%' : '0';
  $('progTxt').textContent = tasks.length ? done + ' de ' + tasks.length + ' tareas listas' : '';
}

function render() { renderPlans(); renderHeader(); renderBudget(); renderCharts(); renderAlerts(); renderProgress(); renderList(); renderTabs(); renderDurante(); $('addBtn').hidden = !plan(); $('addBtn2').hidden = !plan(); $('addGastoBtn2').hidden = !plan(); $('editPlanBtn').hidden = !plan(); }

function renderTabs() {
  $('tabAntes').setAttribute('aria-selected', String(tab === 'antes'));
  $('tabDurante').setAttribute('aria-selected', String(tab === 'durante'));
  $('viewAntes').hidden = tab !== 'antes'; $('viewDurante').hidden = tab !== 'durante';
  $('addBtn').textContent = tab === 'durante' ? '+ Agregar gasto' : '+ Agregar tarea';
}
function setTab(t) { tab = t; try { localStorage.setItem('tab', t); } catch {} renderTabs(); }

function dayLabel(d) {
  const diff = diffDays(d, todayStr());
  return (diff === 0 ? 'Hoy · ' : diff === 1 ? 'Ayer · ' : '') + fmtDate(d);
}
function renderDurante() {
  const p = plan(); if (!p) return;
  const total = expenses.reduce((a, e) => a + e.amountPEN, 0);
  $('gastosTotal').textContent = expenses.length ? expenses.length + (expenses.length === 1 ? ' gasto · ' : ' gastos · ') + fmtPEN.format(total) : '';
  $('rateNote').textContent = rates ? 'Tipo de cambio actualizado' + (ratesDate ? ' (' + ratesDate + ')' : '') + '. Todo se convierte a soles.' : 'Sin tipo de cambio automático por ahora. Los dólares usan tu tipo de cambio del presupuesto.';
  const host = $('gastosList');
  if (!expenses.length) {
    host.replaceChildren(mk('div', { className: 'empty', textContent: 'Aún no hay gastos. Cuando estés de viaje, toca “+ Agregar gasto” y escribe algo como “almuerzo 25” o “taxi 12”.' }));
  } else {
    const days = {};
    for (const e of expenses) (days[e.spentOn] ||= []).push(e);
    const out = [];
    for (const d of Object.keys(days).sort().reverse()) {
      const head = mk('div', { className: 'day' });
      head.append(mk('span', { textContent: dayLabel(d) }), mk('span', { className: 'num', textContent: fmtPEN.format(days[d].reduce((a, e) => a + e.amountPEN, 0)) }));
      out.push(head);
      for (const e of days[d]) {
        const b = mk('button', { type: 'button', className: 'gasto g-' + e.category });
        b.onclick = () => openExpense(e);
        const v = mk('div', { className: 'v num', textContent: fmtPEN.format(e.amountPEN) });
        if (e.currency !== 'PEN') v.append(mk('small', { textContent: fmtCur(e.amount, e.currency) }));
        const m = mk('div', { className: 'm' }); m.append(mk('b', { textContent: gcatLabel(e.category) }));
        b.append(mk('span', { className: 'dot' }), mk('div', { className: 'd', textContent: e.description }), v, m);
        out.push(b);
      }
    }
    host.replaceChildren(...out);
  }
  // bolsa
  const pocket = p.pocket || {};
  const spentBy = {}; for (const e of expenses) spentBy[e.category] = (spentBy[e.category] || 0) + e.amountPEN;
  const budgetTotal = GCATS.filter(c => !c.taskOnly).reduce((a, c) => a + num(pocket[c.id]), 0);
  const left = budgetTotal - total;
  const top = $('bolsaTop');
  if (!budgetTotal) {
    top.replaceChildren(mk('p', { className: 'bolsa-sub', textContent: 'Escribe cuánto tienes para cada partida. Así te voy mostrando cuánto te queda mientras gastas.' }));
  } else {
    const big = mk('div', { className: 'bolsa-big num' + (left < 0 ? ' over' : '') });
    big.textContent = left >= 0 ? 'Te quedan ' + fmtPEN.format(left) : 'Te pasaste ' + fmtPEN.format(-left);
    const sub = mk('p', { className: 'bolsa-sub num', textContent: 'Gastado ' + fmtPEN.format(total) + ' de ' + fmtPEN.format(budgetTotal) + ' · ≈ ' + fmtUSD.format(Math.max(left, 0) / usdRate()) + ' disponibles' });
    top.replaceChildren(big, sub);
  }
  const rowsHost = $('bolsaRows');
  const focused = document.activeElement && document.activeElement.dataset.partida;
  if (focused) { // don't rebuild while typing; just refresh numbers
    for (const c of GCATS.filter(c => !c.taskOnly)) updatePartidaRow(c, pocket, spentBy);
    return;
  }
  rowsHost.replaceChildren(...GCATS.filter(c => !c.taskOnly).map(c => {
    const row = mk('div', { className: 'prow g-' + c.id }); row.dataset.row = c.id;
    const inp = mk('input', { className: 'num', inputMode: 'decimal', placeholder: 'S/ 0', value: num(pocket[c.id]) || '' });
    inp.dataset.partida = c.id; inp.setAttribute('aria-label', 'Presupuesto para ' + c.label);
    inp.oninput = () => patchPocket(c.id, num(inp.value));
    const bar = mk('div', { className: 'pbar' }); bar.append(mk('i'));
    row.append(mk('span', { className: 'pn', textContent: c.label }), inp, bar, mk('div', { className: 'ps num' }));
    return row;
  }));
  for (const c of GCATS.filter(c => !c.taskOnly)) updatePartidaRow(c, pocket, spentBy);
}
function updatePartidaRow(c, pocket, spentBy) {
  const row = document.querySelector('.prow[data-row="' + c.id + '"]'); if (!row) return;
  const b = num(pocket[c.id]), sp = spentBy[c.id] || 0, over = b > 0 ? sp > b : false;
  const pct = b > 0 ? Math.min(sp / b, 1) : (sp > 0 ? 1 : 0);
  row.querySelector('.pbar').classList.toggle('over', over || (!b && sp > 0));
  row.querySelector('.pbar i').style.width = (pct * 100) + '%';
  const ps = row.querySelector('.ps'); ps.classList.toggle('over', over);
  ps.textContent = !b && !sp ? 'Sin gastos' : !b ? 'Gastado ' + fmtPEN.format(sp) + ' · sin presupuesto' : over ? 'Gastado ' + fmtPEN.format(sp) + ' · te pasaste ' + fmtPEN.format(sp - b) : 'Gastado ' + fmtPEN.format(sp) + ' · te quedan ' + fmtPEN.format(b - sp);
}
let pocketTimer;
function patchPocket(cat, value) {
  const p = plan(); if (!p) return;
  p.pocket = { ...(p.pocket || {}), [cat]: value };
  renderDurante();
  clearTimeout(pocketTimer);
  pocketTimer = setTimeout(async () => {
    const { error } = await sb.from('plans').update({ pocket: p.pocket }).eq('id', p.id);
    if (error) toast('No se pudo guardar la bolsa.');
  }, 700);
}

function openExpense(ex) {
  const isNew = !ex;
  let lastCur = 'PEN'; try { lastCur = localStorage.getItem('lastCur') || 'PEN'; } catch {}
  ex = ex || { description: '', category: '', amount: '', currency: lastCur, spentOn: todayStr() };
  sheet(sh => {
    const desc = mk('input', { id: 'e-desc', value: ex.description, placeholder: 'Ej: almuerzo, taxi, llavero…', autocomplete: 'off' });
    const amt = mk('input', { id: 'e-amt', inputMode: 'decimal', value: ex.amount === '' ? '' : ex.amount, placeholder: '0' });
    const cur = mk('select', { id: 'e-cur' });
    for (const [code, name, sym] of CURRENCIES) cur.append(mk('option', { value: code, textContent: sym + ' · ' + name }));
    cur.value = ex.currency;
    const preview = mk('div', { className: 'preview num' });
    const penManual = mk('input', { id: 'e-pen', inputMode: 'decimal', placeholder: 'S/ 0' });
    const penWrap = field('¿Cuánto es en soles?', penManual, 'No tengo el tipo de cambio de esta moneda ahora. Escríbelo tú.'); penWrap.hidden = true;
    let cat = ex.category || '', manual = !!ex.category;
    const detect = mk('div', { className: 'detect' });
    const cats = mk('div', { className: 'cats' });
    const drawCats = () => cats.replaceChildren(...GCATS.filter(c => !c.taskOnly).map(c => { const b = mk('button', { type: 'button', className: 'chip g-' + c.id, textContent: c.label }); b.setAttribute('aria-pressed', String(c.id === cat)); b.onclick = () => { cat = c.id; manual = true; detect.textContent = ''; drawCats(); }; return b; }));
    const runDetect = () => {
      if (manual) return;
      let d = detectCategory(desc.value); if (d && GCATS.find(c => c.id === d).taskOnly) d = null;
      cat = d || (desc.value.trim() ? 'otros' : '');
      detect.textContent = d ? 'Lo puse en ' + gcatLabel(d) + ' automáticamente. Toca otra partida si no es.' : desc.value.trim() ? 'No reconocí la palabra: lo puse en Otros. Elige la partida si quieres.' : '';
      drawCats();
    };
    const parsed = () => { const m = desc.value.match(/(\d+(?:[.,]\d+)?)/); return amt.value.trim() ? num(amt.value) : m ? num(m[1]) : 0; };
    const runPreview = () => {
      const a = parsed();
      if (cur.value === 'PEN') { preview.textContent = ''; penWrap.hidden = true; return; }
      const pen = toPEN(a || 1, cur.value);
      if (pen == null) { preview.textContent = ''; penWrap.hidden = false; return; }
      penWrap.hidden = true;
      preview.textContent = a ? '≈ ' + fmtPEN.format(pen) : '1 ' + curSym(cur.value) + ' ≈ ' + fmtPEN.format(pen);
    };
    desc.oninput = () => { runDetect(); runPreview(); };
    amt.oninput = runPreview; cur.onchange = runPreview;
    drawCats(); runPreview();
    const date = mk('input', { id: 'e-date', type: 'date', value: ex.spentOn });
    const err = mk('div', { className: 'notice', hidden: true });
    const d2 = mk('div', { className: 'two' }); d2.append(field('Monto', amt), field('Moneda', cur));
    const catWrap = mk('div', { className: 'field' }); catWrap.append(mk('span', { className: 'label', textContent: 'Partida' }), cats, detect);
    const actions = mk('div', { className: 'actions' });
    const left = mk('div');
    if (!isNew) { const del = mk('button', { type: 'button', className: 'btn danger', textContent: 'Eliminar' });
      del.onclick = async () => { if (!del.dataset.sure) { del.dataset.sure = '1'; del.textContent = '¿Seguro? Toca otra vez'; return; }
        const { error } = await sb.from('expenses').delete().eq('id', ex.id); if (error) { toast('No se pudo eliminar.'); return; }
        expenses = expenses.filter(x => x.id !== ex.id); closeSheet(); render(); toast('Gasto eliminado'); };
      left.append(del); }
    const right = mk('div', { style: 'display:flex;gap:8px' });
    right.append(mk('button', { type: 'button', className: 'btn ghost', textContent: 'Cancelar', onclick: closeSheet }), mk('button', { type: 'submit', className: 'btn primary', textContent: 'Guardar' }));
    actions.append(left, right);
    sh.append(mk('h2', { textContent: isNew ? 'Nuevo gasto' : 'Editar gasto' }), field('¿En qué gastaste?', desc, 'Puedes escribir el monto ahí mismo: “almuerzo 25”.'), d2, preview, penWrap, catWrap, field('Fecha', date), err, actions);
    sh.onsubmit = async e => {
      e.preventDefault();
      let text = desc.value.trim(); const a = parsed();
      if (!amt.value.trim()) text = text.replace(/(\d+(?:[.,]\d+)?)/, '').replace(/\s+/g, ' ').trim();
      if (!text) { err.textContent = 'Escribe en qué gastaste.'; err.hidden = false; return; }
      if (!a) { err.textContent = 'Escribe cuánto gastaste.'; err.hidden = false; return; }
      let pen = toPEN(a, cur.value);
      if (pen == null) { pen = num(penManual.value); if (!pen) { err.textContent = 'Escribe cuánto es en soles.'; err.hidden = false; return; } }
      const row = { description: text, category: cat || 'otros', amount: a, currency: cur.value, amount_pen: Math.round(pen * 100) / 100, spent_on: date.value || todayStr() };
      const res = isNew ? await sb.from('expenses').insert({ ...row, plan_id: planId }).select().single() : await sb.from('expenses').update(row).eq('id', ex.id).select().single();
      if (res.error) { err.textContent = 'No se pudo guardar. Revisa tu conexión e inténtalo otra vez.'; err.hidden = false; return; }
      try { localStorage.setItem('lastCur', cur.value); } catch {}
      const r = res.data, saved = { id: r.id, description: r.description, category: r.category, amount: num(r.amount), currency: r.currency, amountPEN: num(r.amount_pen), spentOn: r.spent_on, createdAt: r.created_at };
      expenses = isNew ? [saved, ...expenses] : expenses.map(x => x.id === saved.id ? saved : x);
      expenses.sort((x, y) => (y.spentOn + y.createdAt).localeCompare(x.spentOn + x.createdAt));
      closeSheet(); if (tab !== 'durante') setTab('durante'); render(); toast('Gasto guardado · ' + gcatLabel(saved.category));
    };
  });
}

// ---------- toast & notice ----------
let toastT;
function toast(msg) { const t = $('toast'); t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => t.hidden = true, 2600); }
function showNotice(msg) { const n = $('notice'); n.textContent = msg; n.hidden = !msg; }

// ---------- sheets ----------
function closeSheet() { $('sheetHost').replaceChildren(); }
function sheet(build) {
  const ov = document.createElement('div'); ov.className = 'overlay';
  ov.onclick = e => { if (e.target === ov) closeSheet(); };
  const sh = document.createElement('form'); sh.className = 'sheet'; sh.noValidate = true;
  build(sh); ov.append(sh); $('sheetHost').replaceChildren(ov);
  const first = sh.querySelector('input'); if (first) setTimeout(() => first.focus(), 30);
}
function field(label, input, hint) {
  const w = document.createElement('label'); w.className = 'field';
  const l = document.createElement('span'); l.className = 'label'; l.textContent = label;
  w.append(l, input);
  if (hint) { const s = document.createElement('small'); s.textContent = hint; w.append(s); }
  return w;
}
const EMOJI_RE = /(\p{Regional_Indicator}{2}|\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic}|\uFE0F\u200D\p{Extended_Pictographic})*\uFE0F?)/u;
// text with emojis wrapped so the title shadow skips them
function setWithEmoji(el, text) {
  el.replaceChildren(...text.split(EMOJI_RE).filter(Boolean).map(part => EMOJI_RE.test(part) ? mk('span', { className: 'emo', textContent: part }) : document.createTextNode(part)));
}
const QUICK_EMOJI = ['✈️','🧳','🏖️','🏔️','🛂','🏨','🎁','💊','👗','🍫','💵','📞','📝','🎉','🏠','🚗','❤️','⭐'];
const FLAGS = ['🇵🇪','🇦🇷','🇧🇷','🇨🇱','🇨🇴','🇲🇽','🇧🇴','🇪🇨','🇺🇾','🇵🇾','🇻🇪','🇨🇷','🇵🇦','🇨🇺','🇩🇴','🇬🇹','🇭🇳','🇸🇻','🇳🇮','🇵🇷','🇺🇸','🇨🇦','🇪🇸','🇫🇷','🇮🇹','🇵🇹','🇩🇪','🇬🇧','🇯🇵','🇰🇷'];
function emojiRow(input) {
  const row = mk('div', { className: 'emojis' });
  const addBtn = (e, host) => {
    const b = mk('button', { type: 'button', textContent: e }); b.setAttribute('aria-label', 'Agregar ' + e);
    b.onclick = () => {
      const a = input.selectionStart ?? input.value.length, z = input.selectionEnd ?? a;
      const before = input.value.slice(0, a), after = input.value.slice(z);
      const ins = (/[\p{L}\p{N}.,!?)]$/u.test(before) ? ' ' : '') + e;
      input.value = before + ins + after; input.focus();
      const pos = (before + ins).length; input.setSelectionRange(pos, pos);
      input.dispatchEvent(new Event('input'));
    };
    host.append(b);
  };
  for (const e of QUICK_EMOJI) addBtn(e, row);
  const flags = mk('div', { className: 'flags', hidden: true });
  for (const f of FLAGS) addBtn(f, flags);
  const tog = mk('button', { type: 'button', className: 'flagtoggle', textContent: '🇵🇪 Banderas ▾' });
  tog.setAttribute('aria-expanded', 'false');
  tog.onclick = () => { flags.hidden = !flags.hidden; tog.setAttribute('aria-expanded', String(!flags.hidden)); tog.textContent = '🇵🇪 Banderas ' + (flags.hidden ? '▾' : '▴'); };
  row.append(tog, flags);
  return row;
}
// ---------- links ----------
const URL_RE = /(https?:\/\/[^\s<>"]+|www\.[^\s<>"]+)/gi;
const findLinks = text => (text || '').match(URL_RE) || [];
const hrefOf = u => (/^https?:/i.test(u) ? u : 'https://' + u).replace(/[.,;:!?)\]]+$/, '');
const hostOf = u => { try { return new URL(hrefOf(u)).hostname.replace(/^www\./, ''); } catch { return u.slice(0, 30); } };
function linkChip(u) {
  const a = mk('a', { href: hrefOf(u), target: '_blank', rel: 'noopener noreferrer', className: 'linkchip', textContent: '🔗 ' + hostOf(u) + ' ↗' });
  a.title = hrefOf(u); a.onclick = e => e.stopPropagation();
  return a;
}
// text where links become short clickable chips
function withLinks(text) {
  const out = []; let last = 0;
  for (const m of (text || '').matchAll(URL_RE)) {
    if (m.index > last) out.push(document.createTextNode(text.slice(last, m.index)));
    out.push(linkChip(m[0])); last = m.index + m[0].length;
  }
  if (last < (text || '').length) out.push(document.createTextNode(text.slice(last)));
  return out;
}
function mk(tag, props) { const e = document.createElement(tag); Object.assign(e, props); return e; }

function openTask(t) {
  const isNew = !t;
  t = t || { title: '', category: 'compra', idealDate: '', deadline: '', amount: '', currency: 'PEN', notes: '', done: false, hasList: false };
  sheet(sh => {
    const h = mk('h2', { textContent: isNew ? 'Nueva tarea' : 'Editar tarea' });
    const title = mk('input', { id: 'f-title', value: t.title, placeholder: 'Ej: Comprar maleta de mano', required: true });
    let cat = t.category || 'otro';
    const cats = mk('div', { className: 'cats' });
    const drawCats = () => cats.replaceChildren(...CATS.map(c => { const b = mk('button', { type: 'button', className: 'chip c-' + c.id, textContent: c.label }); b.setAttribute('aria-pressed', String(c.id === cat)); b.onclick = () => { cat = c.id; drawCats(); }; return b; }));
    drawCats();
    const ideal = mk('input', { id: 'f-ideal', type: 'date', value: t.idealDate || '' });
    const dead = mk('input', { id: 'f-dead', type: 'date', value: t.deadline || '' });
    const amount = mk('input', { id: 'f-amount', inputMode: 'decimal', value: t.amount ?? '', placeholder: '0' });
    const cur = mk('select', { id: 'f-cur' });
    cur.append(mk('option', { value: 'PEN', textContent: 'Soles (S/)' }), mk('option', { value: 'USD', textContent: 'Dólares (US$)' }));
    cur.value = t.currency || 'PEN';
    let partida = t.partida || '', partidaManual = !!t.partida;
    const pOpts = mk('div', { className: 'cats' }); const pHint = mk('small');
    const drawP = () => pOpts.replaceChildren(...GCATS.map(c => { const b = mk('button', { type: 'button', className: 'chip g-' + c.id, textContent: c.label }); b.setAttribute('aria-pressed', String(c.id === partida)); b.onclick = () => { partida = c.id; partidaManual = true; pHint.textContent = 'Para el gráfico “¿En qué se va el presupuesto?”.'; drawP(); }; return b; }));
    const autoP = () => { if (partidaManual) return; const d = detectCategory(title.value); partida = d || (title.value.trim() ? 'otros' : ''); pHint.textContent = d ? 'La elegí según el nombre. Toca otra si no es.' : 'Para el gráfico “¿En qué se va el presupuesto?”.'; drawP(); };
    title.addEventListener('input', autoP); drawP(); autoP();
    const pWrap = mk('div', { className: 'field' }); pWrap.append(mk('span', { className: 'label', textContent: 'Partida del presupuesto' }), pOpts, pHint);
    let hasList = !!t.hasList;
    const listOpts = mk('div', { className: 'cats' });
    const listHint = mk('small');
    const drawList = () => {
      listOpts.replaceChildren(...[[false, 'No'], [true, 'Sí, necesita una lista']].map(([v, label]) => {
        const b = mk('button', { type: 'button', className: 'chip', textContent: label });
        b.setAttribute('aria-pressed', String(hasList === v)); b.onclick = () => { hasList = v; drawList(); }; return b;
      }));
      const n = (subs[t.id] || []).length;
      listHint.textContent = !hasList && n ? 'La lista tiene ' + n + (n === 1 ? ' elemento' : ' elementos') + '. No se borra, solo se oculta.' : 'Para cosas que vas marcando: qué comprar, qué llevar o pasos a seguir. Cada una puede tener precio.';
    };
    drawList();
    const listWrap = mk('div', { className: 'field' }); listWrap.append(mk('span', { className: 'label', textContent: '¿Necesita una lista?' }), listOpts, listHint);
    const notes = mk('textarea', { id: 'f-notes', rows: 2, value: t.notes || '', placeholder: 'Dónde, a quién llamar, qué llevar…' });
    const err = mk('div', { className: 'notice', hidden: true });
    const notesLinks = mk('div', { className: 'links' });
    const drawNotesLinks = () => notesLinks.replaceChildren(...findLinks(notes.value).map(linkChip));
    notes.addEventListener('input', drawNotesLinks); drawNotesLinks();

    const d1 = mk('div', { className: 'two' }); d1.append(field('Fecha ideal', ideal, 'Cuándo te conviene hacerlo'), field('Fecha límite', dead, 'Después de esto, ¡fue!'));
    const d2 = mk('div', { className: 'two' }); d2.append(field('Monto', amount, 'Si tiene lista, es tu tope'), field('Moneda', cur));
    const catWrap = mk('div', { className: 'field' }); catWrap.append(mk('span', { className: 'label', textContent: 'Tipo' }), cats);

    const actions = mk('div', { className: 'actions' });
    const left = mk('div');
    if (!isNew) { const del = mk('button', { type: 'button', className: 'btn danger', textContent: 'Eliminar' });
      del.onclick = () => { if (del.dataset.sure) { deleteTask(t); closeSheet(); } else { del.dataset.sure = '1'; del.textContent = '¿Seguro? Toca otra vez'; } };
      left.append(del); }
    const right = mk('div', { style: 'display:flex;gap:8px' });
    right.append(mk('button', { type: 'button', className: 'btn ghost', textContent: 'Cancelar', onclick: closeSheet }), mk('button', { type: 'submit', className: 'btn primary', textContent: 'Guardar' }));
    actions.append(left, right);

    sh.append(h, field('¿Qué hay que hacer?', title), emojiRow(title), catWrap, listWrap, d1, d2, pWrap, field('Notas', notes), notesLinks, err, actions);
    sh.onsubmit = e => {
      e.preventDefault();
      if (!title.value.trim()) { err.textContent = 'Escribe qué hay que hacer.'; err.hidden = false; return; }
      if (ideal.value && dead.value && ideal.value > dead.value) { err.textContent = 'La fecha ideal debe ser antes (o igual) que la fecha límite.'; err.hidden = false; return; }
      saveTask({ ...t, title: title.value.trim(), category: cat, idealDate: ideal.value, deadline: dead.value, amount: amount.value ? num(amount.value) : '', currency: cur.value, notes: notes.value.trim(), hasList, partida: partida || 'otros' });
      closeSheet();
    };
  });
}

function openPlan(p) {
  const isNew = !p;
  p = p || { name: '', date: '' };
  sheet(sh => {
    const name = mk('input', { id: 'p-name', value: p.name, placeholder: 'Ej: Viaje de diciembre' });
    const date = mk('input', { id: 'p-date', type: 'date', value: p.date || '' });
    let pal = p.palette || paletteId;
    const pals = mk('div', { className: 'cats' });
    const drawPals = () => pals.replaceChildren(...PALETTES.map(P => {
      const b = mk('button', { type: 'button', className: 'pal' }); b.setAttribute('aria-pressed', String(P.id === pal));
      for (const c of [P.hero, P.cats.compra, P.cats.reserva, P.badge]) { const i = mk('i'); i.style.background = c; b.append(i); }
      b.append(mk('span', { textContent: P.name })); b.onclick = () => { pal = P.id; drawPals(); }; return b; }));
    drawPals();
    const palWrap = mk('div', { className: 'field' }); palWrap.append(mk('span', { className: 'label', textContent: 'Colores' }), pals);
    const err = mk('div', { className: 'notice', hidden: true });
    const actions = mk('div', { className: 'actions' });
    const r = mk('div', { style: 'display:flex;gap:8px' });
    r.append(mk('button', { type: 'button', className: 'btn ghost', textContent: 'Cancelar', onclick: closeSheet }), mk('button', { type: 'submit', className: 'btn primary', textContent: isNew ? 'Crear' : 'Guardar' }));
    actions.append(mk('div'), r);
    sh.append(mk('h2', { textContent: isNew ? 'Nueva actividad' : 'Editar actividad' }), field('Nombre', name), emojiRow(name), field('Fecha del evento', date, 'El día del viaje, la mudanza, etc.'), palWrap, err, actions);
    sh.onsubmit = async e => {
      e.preventDefault();
      if (!name.value.trim()) { err.textContent = 'Ponle un nombre.'; err.hidden = false; return; }
      const row = { name: name.value.trim(), date: date.value || null, palette: pal };
      const res = isNew
        ? await sb.from('plans').insert(row).select().single()
        : await sb.from('plans').update(row).eq('id', p.id).select().single();
      if (res.error) { err.textContent = 'No se pudo guardar. Revisa tu conexión e inténtalo otra vez.'; err.hidden = false; return; }
      await loadPlans(); applyPalette(pal);
      if (isNew) await selectPlan(res.data.id); else render();
      closeSheet(); toast('Guardado');
    };
  });
}

// ---------- data ----------
async function loadPlans() {
  const { data, error } = await sb.from('plans').select('*').order('created_at');
  if (error) { showNotice('No se pudieron cargar tus datos. Revisa tu conexión y recarga.'); return; }
  showNotice('');
  plans = data.map(fromPlan);
}
async function loadTasks() {
  if (!planId) { tasks = []; return; }
  const { data, error } = await sb.from('tasks').select('*').eq('plan_id', planId).order('created_at');
  if (error) { showNotice('No se pudieron cargar tus tareas. Recarga la página.'); return; }
  tasks = data.map(fromTask);
  const ex = await sb.from('expenses').select('*').eq('plan_id', planId).order('spent_on', { ascending: false });
  expenses = ex.error ? [] : ex.data.map(r => ({ id: r.id, description: r.description, category: r.category, amount: num(r.amount), currency: r.currency, amountPEN: num(r.amount_pen), spentOn: r.spent_on, createdAt: r.created_at }));
  subs = {};
  if (tasks.length) {
    const r = await sb.from('subtasks').select('*').in('task_id', tasks.map(t => t.id)).order('created_at');
    if (!r.error) for (const x of r.data.map(fromSub)) (subs[x.taskId] ||= []).push(x);
  }
}
async function selectPlan(id) {
  planId = id; try { localStorage.setItem('planId', id); } catch {}
  await loadTasks(); render();
}
async function refresh() {
  if (!user) return;
  await loadPlans();
  let saved = null; try { saved = localStorage.getItem('planId'); } catch {}
  const pick = plans.find(p => p.id === planId) || plans.find(p => p.id === saved) || plans[plans.length - 1];
  planId = pick ? pick.id : null;
  await loadTasks(); render();
}

async function saveTask(t) {
  if (t.id) { tasks = tasks.map(x => x.id === t.id ? { ...t } : x); render(); }
  const row = toTask(t);
  const res = t.id
    ? await sb.from('tasks').update(row).eq('id', t.id).select().single()
    : await sb.from('tasks').insert({ ...row, plan_id: planId }).select().single();
  if (res.error) { toast('No se pudo guardar. Inténtalo otra vez.'); await loadTasks(); render(); return; }
  const saved = fromTask(res.data);
  if (saved.hasList && (!t.id || !open.has(saved.id))) { open.add(saved.id); saveOpen(); }
  if (!saved.hasList && !(subs[saved.id] || []).length) open.delete(saved.id);
  tasks = t.id ? tasks.map(x => x.id === saved.id ? saved : x) : [...tasks, saved];
  render();
  if (!t.id && saved.hasList) focusAdd(saved.id);
  toast(t.done && t.id ? '¡Listo! Una menos ✓' : 'Guardado');
}
async function deleteTask(t) {
  const { error } = await sb.from('tasks').delete().eq('id', t.id);
  if (error) { toast('No se pudo eliminar.'); return; }
  tasks = tasks.filter(x => x.id !== t.id); render(); toast('Tarea eliminada');
}
const pendingPlan = {}; let planTimer;
function patchPlan(fields) {
  if (!planId) return;
  Object.assign(pendingPlan, fields);
  const p = plan(); if (p) Object.assign(p, fields); renderBudget(); renderCharts();
  clearTimeout(planTimer);
  planTimer = setTimeout(async () => {
    const f = { ...pendingPlan }; for (const k in pendingPlan) delete pendingPlan[k];
    const row = {};
    if ('savedPEN' in f) row.saved_pen = f.savedPEN;
    if ('savedUSD' in f) row.saved_usd = f.savedUSD;
    if ('rate' in f) row.rate = f.rate;
    const { error } = await sb.from('plans').update(row).eq('id', planId);
    if (error) toast('No se pudo guardar el presupuesto.');
  }, 700);
}

async function addSub(t, title, amount) {
  const { data, error } = await sb.from('subtasks').insert({ task_id: t.id, title, amount }).select().single();
  if (error) { toast('No se pudo agregar. Inténtalo otra vez.'); return; }
  (subs[t.id] ||= []).push(fromSub(data)); render(); focusAdd(t.id);
}
async function updateSub(x, fields) {
  const list = subs[x.taskId] || [];
  const local = { ...x, ...fields }; if ('amount' in fields) local.amount = fields.amount ?? '';
  subs[x.taskId] = list.map(y => y.id === x.id ? local : y); render();
  const { error } = await sb.from('subtasks').update(fields).eq('id', x.id);
  if (error) { toast('No se pudo guardar.'); await loadTasks(); render(); }
}
async function deleteSub(x) {
  subs[x.taskId] = (subs[x.taskId] || []).filter(y => y.id !== x.id); render();
  const { error } = await sb.from('subtasks').delete().eq('id', x.id);
  if (error) { toast('No se pudo quitar.'); await loadTasks(); render(); }
}

async function choosePalette(id) {
  applyPalette(id);
  const p = plan(); if (!p) return;
  p.palette = id;
  const { error } = await sb.from('plans').update({ palette: id }).eq('id', p.id);
  if (error) toast('No se pudo guardar la paleta.');
}

// ---------- calendar export ----------
function icsEscape(s) { return String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n'); }
function buildIcs() {
  const now = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Antes de//ES', 'CALSCALE:GREGORIAN'];
  const ev = (uid, day, summary, desc) => {
    lines.push('BEGIN:VEVENT', 'UID:' + uid + '@antes-del-viaje', 'DTSTAMP:' + now,
      'DTSTART;VALUE=DATE:' + day.replace(/-/g, ''), 'DTEND;VALUE=DATE:' + addDays(day, 1).replace(/-/g, ''),
      'SUMMARY:' + icsEscape(summary), 'DESCRIPTION:' + icsEscape(desc),
      'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + icsEscape(summary), 'TRIGGER:-PT15H', 'END:VALARM', 'END:VEVENT');
  };
  let n = 0;
  for (const t of tasks) {
    if (t.done) continue;
    const desc = [t.deadline && 'Fecha límite: ' + fmtDate(t.deadline), num(t.amount) && 'Presupuesto: ' + (t.currency === 'USD' ? fmtUSD : fmtPEN).format(num(t.amount)), t.notes].filter(Boolean).join('\n');
    if (t.idealDate) { ev(t.id + '-ideal', t.idealDate, t.title, desc); n++; }
    if (t.deadline && t.deadline !== t.idealDate) { ev(t.id + '-limite', t.deadline, 'ÚLTIMO DÍA: ' + t.title, desc); n++; }
  }
  const p = plan(); if (p && p.date) { ev(p.id + '-evento', p.date, p.name, ''); n++; }
  lines.push('END:VCALENDAR');
  return { text: lines.join('\r\n'), n };
}
$('icsBtn').onclick = () => {
  if (!tasks.length) { toast('Primero agrega tareas con fecha.'); return; }
  const { text, n } = buildIcs();
  const url = URL.createObjectURL(new Blob([text], { type: 'text/calendar' }));
  const a = document.createElement('a'); a.href = url; a.download = 'antes-de.ics'; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
  toast(n + ' recordatorios listos. Ábrelo para añadirlos a tu calendario.');
};

// ---------- wiring ----------
$('planSel').onchange = e => selectPlan(e.target.value);
$('newPlanBtn').onclick = () => openPlan(null);
$('editPlanBtn').onclick = () => plan() && openPlan(plan());
$('planName').onclick = () => plan() && openPlan(plan());
$('planName').onkeydown = e => { if ((e.key === 'Enter' || e.key === ' ') && plan()) { e.preventDefault(); openPlan(plan()); } };
$('addBtn').onclick = () => tab === 'durante' ? openExpense(null) : openTask(null);
$('addGastoBtn2').onclick = () => openExpense(null);
$('tabAntes').onclick = () => setTab('antes');
$('tabDurante').onclick = () => setTab('durante');
loadRates().then(() => { if (user) render(); });
$('addBtn2').onclick = () => openTask(null);
$('savedPEN').oninput = e => patchPlan({ savedPEN: num(e.target.value) });
$('savedUSD').oninput = e => patchPlan({ savedUSD: num(e.target.value) });
$('rateEdit').onclick = () => { $('rateEditor').hidden = !$('rateEditor').hidden; if (!$('rateEditor').hidden) { $('rate').value = usdRate().toFixed(3); $('rate').focus(); $('rate').select(); } };
$('rate').oninput = e => { const v = num(e.target.value); if (v > 0) patchPlan({ rate: v }); };
$('rateAuto').onclick = async () => { const p = plan(); if (!p) return; p.rate = null; $('rateEditor').hidden = true; render(); const { error } = await sb.from('plans').update({ rate: null }).eq('id', p.id); if (error) toast('No se pudo guardar.'); else toast('Usando el tipo de cambio de hoy'); };
$('logoutBtn').onclick = async () => { await sb.auth.signOut(); };

function loginMsg(text, kind) { $('loginMsg').textContent = text; $('loginMsg').className = kind || ''; }
$('loginForm').onsubmit = async e => {
  e.preventDefault();
  const email = $('email').value.trim(), password = $('password').value;
  if (!email) { loginMsg('Escribe tu correo.', 'err'); return; }
  if (!password) { loginMsg('Escribe tu contraseña. Si aún no tienes, usa el enlace al correo de abajo.', 'err'); return; }
  $('loginBtn').disabled = true; loginMsg('Entrando…');
  const { error } = await sb.auth.signInWithPassword({ email, password });
  $('loginBtn').disabled = false;
  if (error) loginMsg(error.status === 429 ? 'Muchos intentos seguidos. Espera unos minutos.' : 'Correo o contraseña incorrectos. Si aún no creaste tu contraseña, usa el enlace al correo.', 'err');
  else loginMsg('');
};
$('magicBtn').onclick = async () => {
  const email = $('email').value.trim();
  if (!email) { loginMsg('Escribe tu correo arriba y vuelve a tocar el enlace.', 'err'); $('email').focus(); return; }
  $('magicBtn').disabled = true; loginMsg('Enviando…');
  const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: location.origin } });
  $('magicBtn').disabled = false;
  if (error) { loginMsg(error.status === 429 ? 'Se enviaron muchos correos seguidos. Espera unos minutos e inténtalo otra vez.' : 'No se pudo enviar el correo. Revisa la dirección.', 'err'); return; }
  loginMsg('Listo. Revisa tu correo (y spam) y abre el enlace. Al entrar, crea tu contraseña.', 'ok');
};

// ---------- password ----------
const hasPassword = () => !!(user && user.user_metadata && user.user_metadata.has_password);
function renderPwdBanner() { $('pwdBanner').hidden = !user || hasPassword(); }
function openPassword() {
  sheet(sh => {
    const em = mk('input', { type: 'email', value: user.email || '', autocomplete: 'username', readOnly: true }); em.name = 'email';
    const p1 = mk('input', { id: 'pw1', type: 'password', autocomplete: 'new-password', placeholder: 'Mínimo 6 caracteres' });
    const p2 = mk('input', { id: 'pw2', type: 'password', autocomplete: 'new-password', placeholder: 'Repítela' });
    const show = mk('label', { className: 'showpw' }); const cb = mk('input', { type: 'checkbox' });
    cb.onchange = () => { p1.type = p2.type = cb.checked ? 'text' : 'password'; }; show.append(cb, ' Mostrar contraseña');
    const err = mk('div', { className: 'notice', hidden: true });
    p1.oninput = p2.oninput = () => { err.hidden = true; };
    const actions = mk('div', { className: 'actions' }); const r = mk('div', { style: 'display:flex;gap:8px' });
    r.append(mk('button', { type: 'button', className: 'btn ghost', textContent: 'Cancelar', onclick: closeSheet }), mk('button', { type: 'submit', className: 'btn primary', textContent: 'Guardar contraseña' }));
    actions.append(mk('div'), r);
    sh.append(mk('h2', { textContent: hasPassword() ? 'Cambiar contraseña' : 'Crear contraseña' }),
      mk('p', { className: 'hint', textContent: 'Tu usuario es tu correo. Cuando el navegador te ofrezca guardar la contraseña, acepta: así la próxima vez se llena sola.' }),
      field('Usuario (tu correo)', em), field('Nueva contraseña', p1), field('Repite la contraseña', p2), show, err, actions);
    sh.onsubmit = async e => {
      e.preventDefault();
      if (p1.value.length < 6) { err.textContent = 'La contraseña debe tener al menos 6 caracteres.'; err.hidden = false; return; }
      if (p1.value !== p2.value) { err.textContent = 'Las dos contraseñas no son iguales.'; err.hidden = false; return; }
      const { data, error } = await sb.auth.updateUser({ password: p1.value, data: { has_password: true } });
      if (error) { err.textContent = /weak|short|length/i.test(error.message) ? 'Esa contraseña es muy débil. Prueba con una más larga.' : 'No se pudo guardar. Inténtalo otra vez.'; err.hidden = false; return; }
      if (data && data.user) user = data.user;
      renderPwdBanner(); closeSheet(); toast('Contraseña guardada 🔑');
    };
  });
}
$('pwdBtn').onclick = openPassword;
$('pwdBannerBtn').onclick = openPassword;

// login screen: rotate examples of what the app is for
const ROT = ['tu viaje ✈️', 'tu mudanza 🏠', 'tu evento 🎉', 'tus compras 🛍️', 'tu boda 💍', 'tu cumple 🎂'];
let rotI = 0;
setInterval(() => {
  const el = $('rot'); if (!el || $('login').hidden) return;
  el.classList.add('out');
  setTimeout(() => { rotI = (rotI + 1) % ROT.length; setWithEmoji(el, ROT[rotI]); el.classList.remove('out'); }, 250);
}, 2200);

function showApp(signedIn) {
  $('login').hidden = signedIn; $('app').hidden = !signedIn;
  if (!signedIn) { $('addBtn').hidden = true; $('addBtn2').hidden = true; }
}

try { filter = localStorage.getItem('filter') || 'pend'; } catch {}
renderFilters();

sb.auth.onAuthStateChange((event, session) => {
  const next = session ? session.user : null;
  const changed = (next && next.id) !== (user && user.id);
  user = next;
  showApp(!!user); renderPwdBanner();
  if (changed) { plans = []; tasks = []; planId = null; if (user) setTimeout(refresh, 0); else render(); }
});

// keep phone and laptop in sync: reload when you come back to the app
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') refresh(); });
})();
