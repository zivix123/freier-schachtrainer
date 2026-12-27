{
const {Chess} = ChessLib;
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const de = san => san.replace(/[NBRQ]/g, c => ({N:'S',B:'L',R:'T',Q:'D'}[c]));
const NAME = {p:'Bauer',n:'Springer',b:'Läufer',r:'Turm',q:'Dame',k:'König'};
const FARBE = {w:'Weiß',b:'Schwarz'};
const zug = u => ({from:u.slice(0,2), to:u.slice(2,4), promotion:u[4]});
const tag = (plus = 0) => { const d = new Date(); d.setDate(d.getDate() + plus); return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0'); };
const bauern = cp => (Math.abs(cp)/100).toLocaleString('de-DE', {maximumFractionDigits:1});

/* ---------- Lernstand: liegt nur in diesem Browser, Sicherung als Datei unter „Heute“ ---------- */
const KEY = 'freier-schachtrainer-1';
const leer = () => ({name:'', stufe:1, nz:0, lichess:'', chesscom:'', tw:1000, tn:0, tz:0, karten:{}, tage:{}, partien:[], eigen:[], spiele:{}, offen:[]});
const objekt = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {};
const zahl0 = (x, vor = 0) => Number.isFinite(x) ? x : vor;
const wort = (x, n = 60) => typeof x === 'string' ? x.slice(0, n) : '';
const erlaubt = k => !['__proto__', 'constructor', 'prototype'].includes(k);
// Nimmt nur Bekanntes in der richtigen Form an: Der Lernstand kann aus einer fremden oder kaputten Datei stammen
function sauber(x) {
  x = objekt(x); const d = leer(), liste = y => Array.isArray(y) ? y.map(objekt) : [], geht = f => { try { return f(); } catch { return false; } };
  d.name = wort(x.name, 16); d.stufe = x.stufe === 2 ? 2 : 1; d.nz = zahl0(x.nz); d.lichess = wort(x.lichess, 30); d.chesscom = wort(x.chesscom, 30);
  d.tw = Math.max(700, Math.min(2400, zahl0(x.tw, 1000))); d.tn = zahl0(x.tn); d.tz = zahl0(x.tz);
  for (const [k, c] of Object.entries(objekt(x.karten))) if (erlaubt(k) && c && /^\d{4}-\d\d-\d\d$/.test(c.f)) d.karten[k] = {b:Math.max(0, Math.min(5, Math.round(zahl0(c.b)))), f:c.f, z:zahl0(c.z)};
  for (const [t, w] of Object.entries(objekt(x.tage))) if (/^\d{4}-\d\d-\d\d$/.test(t)) { d.tage[t] = {}; for (const [g, a] of Object.entries(objekt(w))) if (erlaubt(g)) { d.tage[t][g] = {}; for (const [q, n] of Object.entries(objekt(a))) if (/^[txesnp]$/.test(q)) d.tage[t][g][q] = Math.max(0, Math.round(zahl0(n))); } }
  d.partien = liste(x.partien).filter(p => p.z > 0 && typeof p.pgn === 'string').map(p => ({z:zahl0(p.z), erg:wort(p.erg, 10), pgn:p.pgn.slice(0, 20000), text:wort(p.text)})).slice(0, 20);
  d.eigen = liste(x.eigen).filter(a => typeof a.id === 'string' && geht(() => { const c = new Chess(a.fen); c.move(zug(a.best)); return new Chess(a.fen).move(a.san); }))
    .map(a => ({id:a.id.slice(0, 60), fen:a.fen, vor:/^[a-h][1-8][a-h][1-8]$/.test(a.vor) ? a.vor : '', san:a.san, u:wort(a.u, 5), best:a.best, s:zahl0(a.s), d:zahl0(a.d), art:ART[a.art] ? a.art : 'stellung', nr:zahl0(a.nr, 1), ph:PHASE[a.ph] ? a.ph : 'm', geg:wort(a.geg, 30), dat:wort(a.dat, 10), z:zahl0(a.z)})).slice(0, EIGEN_MAX);
  for (const [k, g] of Object.entries(objekt(x.spiele))) if (erlaubt(k) && g && 'wb'.includes(g.f) && g.f) d.spiele[k] = {ms:zahl0(g.ms), f:g.f, r:[0, .5, 1].includes(g.r) ? g.r : null, o:wort(g.o), l:(Array.isArray(g.l) ? g.l : []).filter(y => typeof y === 'string').slice(0, 9), ...(Array.isArray(g.ph) && g.ph.length === 6 && g.ph.every(Number.isFinite) ? {ph:g.ph} : {})};
  d.offen = liste(x.offen).filter(g => typeof g.id === 'string' && typeof g.zuege === 'string' && d.spiele[g.id]).map(g => ({id:g.id, zuege:g.zuege.slice(0, 6000), farbe:g.farbe === 'b' ? 'b' : 'w', gegner:wort(g.gegner, 30), ms:zahl0(g.ms)})).slice(0, 500);
  return d;
}
const PHASE = {e:'Eröffnung', m:'Mittelspiel', n:'Endspiel'};
const ART = {alle:'Alle', einsteller:'Figur eingestellt', chance:'Chance verpasst', matt:'Matt zugelassen', mattchance:'Matt übersehen', stellung:'Stellung verschlechtert'};
const EIGEN_MAX = 600;
let GERAET = 'x'; try { GERAET = localStorage.getItem(KEY + '-geraet') || Math.random().toString(36).slice(2, 8); localStorage.setItem(KEY + '-geraet', GERAET); } catch {}
const lies = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } };
let D = sauber(lies()), kaputt = false;
const P = () => D;
const speicherText = t => { const el = $('speicher'); if (el) el.textContent = t; };
function sichern() {
  try { localStorage.setItem(KEY, JSON.stringify(D)); if (kaputt) speicherText(''); kaputt = false; }
  catch { kaputt = true; speicherText('Achtung: Dein Browser speichert den Lernstand gerade nicht. Sichere ihn unter „Heute“ als Datei.'); }
}
// Zwei Lernstände zusammenführen: aus einer Sicherungsdatei oder aus einem zweiten offenen Fenster
function mischen(f) {
  const m = D;
  if (f.nz > m.nz) { m.name = f.name; m.stufe = f.stufe; m.nz = f.nz; m.lichess = f.lichess; m.chesscom = f.chesscom; }
  if (f.tz > m.tz) { m.tw = f.tw; m.tn = f.tn; m.tz = f.tz; }
  for (const [id, c] of Object.entries(f.karten)) if (!m.karten[id] || c.z > m.karten[id].z) m.karten[id] = c;
  for (const [t, w] of Object.entries(f.tage)) { m.tage[t] = m.tage[t] || {}; for (const [a, n] of Object.entries(w)) { const g = m.tage[t][a] = {...m.tage[t][a]}; for (const [q, x] of Object.entries(n)) g[q] = Math.max(g[q] || 0, x); } }
  for (const [id, g] of Object.entries(f.spiele)) if (!m.spiele[id] || (!m.spiele[id].ph && g.ph)) m.spiele[id] = g;
  const eins = (a, b, k) => { const da = new Set(a.map(x => x[k])); return [...a, ...b.filter(x => !da.has(x[k]))]; };
  m.eigen = eins(m.eigen, f.eigen, 'id').sort((x, y) => y.z - x.z).slice(0, EIGEN_MAX);
  m.partien = eins(m.partien, f.partien, 'z').sort((x, y) => y.z - x.z).slice(0, 20);
  m.offen = eins(m.offen, f.offen, 'id').filter(g => m.spiele[g.id] && !m.spiele[g.id].ph).sort((x, y) => y.ms - x.ms);
}
// Ein zweites Fenster hat gespeichert: übernehmen, damit keines das andere überschreibt. Leer heißt dort gelöscht
addEventListener('storage', e => { if (e.key !== KEY) return; if (!e.newValue) { D = leer(); return location.reload(); } try { mischen(sauber(JSON.parse(e.newValue))); } catch {} });
const PAUSE = [0, 1, 3, 7, 21, 60];
// Eine Stufe höher geht es nur, wenn die Karte neu oder fällig ist. Rückgabe: ob der Versuch gezählt hat
function merke(id, ok, art) {
  const k = P().karten, c = {...(k[id] || {b:0})}, dran = !c.z || c.f <= tag();
  if (ok && !dran) return false;
  c.b = ok ? Math.min(5, c.b + 1) : 0; c.f = tag(PAUSE[c.b]); c.z = Date.now(); k[id] = c;
  if (art && dran) zaehle(art); sichern(); return dran;
}
function zaehle(art) { const t = P().tage, h = t[tag()] = t[tag()] || {}, g = h['@' + GERAET] = {...h['@' + GERAET]}; g[art] = (g[art] || 0) + 1; sichern(); }
const amTag = (t, art) => Object.values(P().tage[t] || {}).reduce((x, y) => x + (typeof y === 'object' ? y[art] || 0 : 0), (P().tage[t] || {})[art] || 0);
const heute = art => amTag(tag(), art);
const faellig = id => { const c = P().karten[id]; return c && c.f <= tag(); };
const standText = id => { const c = P().karten[id]; return !c ? '' : c.f <= tag() ? 'wiederholen' : c.b >= 3 ? 'sitzt' : 'geübt'; };

/* ---------- Engine ---------- */
const E = {w:null, q:Promise.resolve(), h:null, aus:false, epoche:0,
  start() {
    if (this.bereit) return this.bereit;
    return this.bereit = (async () => {
      const probe = url => new Promise((r, x) => {
        const w = new Worker(url), u = setTimeout(() => x(new Error('Zeit')), 40000);
        w.onerror = e => { clearTimeout(u); x(e); };
        w.onmessage = e => { if (/^uciok/.test(e.data)) { clearTimeout(u); r(w); } };
        w.postMessage('uci');
      });
      this.w = await probe('stockfish/stockfish-19-lite-single.js');
      this.w.onmessage = e => this.h && this.h(String(e.data));
      this.w.postMessage('setoption name Hash value 16');
    })().catch(e => { this.aus = true; throw e; });
  },
  // Bewertung aus Sicht der Seite am Zug, in Hundertstel Bauern
  denk(fen, {ms = 400, tiefe = 0, pv = 1} = {}) {
    const ep = this.epoche;
    const lauf = this.q.then(async () => {
      await this.start(); if (ep !== this.epoche) return null;
      return new Promise(r => {
        const o = {};
        this.h = l => {
          const m = l.match(/multipv (\d+) score (cp|mate) (-?\d+)(?! \w*bound).* pv (.+)/);
          if (m) { const v = +m[3]; o[m[1]] = {matt: m[2] === 'mate' ? v : 0, s: m[2] === 'cp' ? v : v > 0 ? 10000 - v : -10000 - v, pv: m[4].trim().split(' ')}; }
          if (/^bestmove/.test(l)) { this.h = null; r(ep === this.epoche ? {zug: l.split(' ')[1], l: Object.values(o)} : null); }
        };
        this.w.postMessage('setoption name MultiPV value ' + pv);
        this.w.postMessage('position fen ' + fen);
        this.w.postMessage('go ' + (tiefe ? 'depth ' + tiefe : 'movetime ' + ms));
      });
    });
    this.q = lauf.catch(() => {}); return lauf;
  },
  halt() { this.epoche++; if (this.h) this.w.postMessage('stop'); }
};
const engineFehlt = () => sag('schlecht', 'Die Schach-Engine startet in diesem Browser nicht.', location.protocol === 'file:' ? 'Öffne die Seite über eine Adresse mit http, nicht als Datei. Wie das geht, steht in der Anleitung.' : 'Taktik und Eröffnungen funktionieren trotzdem.');

/* ---------- Brett ---------- */
let uhr; // ein Zeitgeber für alles, was auf dem Brett von selbst abläuft; jede neue Stellung löscht ihn
const B = {spiel:new Chess(), sicht:'w', darf:'', wahl:null, letzter:null, marken:[], beiZug:null,
  zeige(fen, o = {}) { clearTimeout(uhr); this.spiel = new Chess(fen); this.letzter = null; this.marken = []; this.wahl = null; Object.assign(this, o); pfeile([]); this.mal(); },
  mal() {
    const s = this.spiel, el = $('brett'), fl = 'abcdefgh', fokus = document.activeElement?.dataset?.f;
    const ziele = this.wahl ? s.moves({square:this.wahl, verbose:true}).map(m => m.to) : [];
    let h = '';
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
      const cx = this.sicht === 'w' ? x : 7 - x, cy = this.sicht === 'w' ? 8 - y : y + 1, f = fl[cx] + cy, p = s.get(f);
      const k = [(cx + cy) % 2 ? 'd' : ''];
      if (this.letzter && this.letzter.includes(f)) k.push('zug');
      if (this.marken.includes(f)) k.push('mark');
      if (this.wahl === f) k.push('wahl');
      if (p && p.type === 'k' && p.color === s.turn() && s.isCheck()) k.push('schach');
      if (ziele.includes(f)) k.push('kann' + (p ? ' voll-f' : ''));
      if (p && p.color === s.turn() && this.darf.includes(p.color)) k.push('eigen');
      h += `<button data-f="${f}" tabindex="-1" class="${k.join(' ')}" aria-label="${f}${p ? ', ' + NAME[p.type] + ' ' + FARBE[p.color] : ''}">${p ? `<span class="f ${p.color}${p.type}"></span>` : ''}${x ? '' : `<span class="k r">${cy}</span>`}${y < 7 ? '' : `<span class="k l">${fl[cx]}</span>`}</button>`;
    }
    el.innerHTML = h;
    (el.querySelector(`[data-f=${fokus || this.wahl || 'x0'}]`) || el.querySelector('.eigen') || el.firstChild).tabIndex = 0; // nur ein Feld im Tab-Ablauf, weiter mit Pfeiltasten
    if (fokus) el.querySelector(`[data-f=${fokus}]`)?.focus({preventScroll:true});
  },
  tipp(f) {
    const s = this.spiel, p = s.get(f), meins = p && p.color === s.turn() && this.darf.includes(p.color);
    if (this.wahl && this.wahl !== f && this.versuch(this.wahl, f)) return;
    this.wahl = meins && this.wahl !== f ? f : null; this.mal();
  },
  versuch(von, nach) {
    if (!this.darf.includes(this.spiel.turn())) return false;
    const m = this.spiel.moves({square:von, verbose:true}).filter(m => m.to === nach); if (!m.length) return false;
    this.wahl = null;
    if (m[0].promotion) {
      const w = $('wandel'), c = this.spiel.turn(); w.hidden = false;
      w.innerHTML = ['q','r','b','n'].map(t => `<button data-t="${t}" aria-label="${NAME[t]}"><span class="f ${c}${t}"></span></button>`).join('');
      w.onclick = e => { w.hidden = true; const b = e.target.closest('button'); if (b) this.zieh({from:von, to:nach, promotion:b.dataset.t}, true); else this.mal(); };
      w.firstChild.focus();
    } else this.zieh({from:von, to:nach}, true);
    return true;
  },
  zieh(z, vomNutzer) {
    const vorher = this.spiel.fen(), m = this.spiel.move(z);
    this.letzter = [m.from, m.to]; this.marken = []; pfeile([]); this.mal();
    if (vomNutzer && this.beiZug) this.beiZug(m, vorher); return m;
  },
  zurueck(n = 1) { while (n--) this.spiel.undo(); const h = this.spiel.history({verbose:true}).at(-1); this.letzter = h ? [h.from, h.to] : null; this.wahl = null; pfeile([]); this.mal(); }
};
{
  let zieh = null;
  $('brett').addEventListener('pointerdown', e => {
    const b = e.target.closest('[data-f]'); if (!b || e.button) return;
    zieh = {f:b.dataset.f, x:e.clientX, y:e.clientY, g:null, kann:b.classList.contains('eigen'), id:e.pointerId};
    if (zieh.kann && e.pointerType === 'touch') try { $('brett').setPointerCapture(e.pointerId); } catch {}
  });
  addEventListener('pointermove', e => {
    if (!zieh || !zieh.kann || e.pointerId !== zieh.id) return;
    if (!zieh.g && Math.hypot(e.clientX - zieh.x, e.clientY - zieh.y) > 6) {
      B.wahl = zieh.f; B.mal();
      const o = document.querySelector(`[data-f=${zieh.f}] .f`), g = zieh.g = o.cloneNode(); g.id = 'geist';
      zieh.r = o.getBoundingClientRect().width; g.style.width = g.style.height = zieh.r + 'px'; o.style.opacity = .25; document.body.append(g);
    }
    if (zieh.g) { zieh.g.style.left = e.clientX - zieh.r/2 + 'px'; zieh.g.style.top = e.clientY - zieh.r/2 + 'px'; }
  });
  let gezogen = 0;
  addEventListener('pointerup', e => {
    if (!zieh || e.pointerId !== zieh.id) return; const z = zieh; zieh = null;
    if (z.g) { z.g.remove(); gezogen = Date.now(); const b = document.elementFromPoint(e.clientX, e.clientY)?.closest?.('[data-f]'); if (!b || !B.versuch(z.f, b.dataset.f)) { B.wahl = null; B.mal(); } }
  });
  addEventListener('pointercancel', () => { zieh?.g?.remove(); zieh = null; B.wahl = null; B.mal(); });
  $('brett').addEventListener('click', e => {
    if (Date.now() - gezogen < 80) return;
    const b = (e.detail ? document.elementFromPoint(e.clientX, e.clientY) : e.target)?.closest?.('[data-f]'); if (b) B.tipp(b.dataset.f);
  });
  $('brett').addEventListener('keydown', e => {
    const d = {ArrowLeft:-1, ArrowRight:1, ArrowUp:-8, ArrowDown:8}[e.key]; if (!d) return;
    e.preventDefault(); e.stopPropagation(); const l = [...$('brett').children]; const z = l[l.indexOf(e.target) + d]; if (z) { e.target.tabIndex = -1; z.tabIndex = 0; z.focus(); }
  });
}
function pfeile(l) {
  $('pfeile').innerHTML = l.map(([u, farbe]) => {
    const pt = f => { const x = 'abcdefgh'.indexOf(f[0]), y = +f[1]; return B.sicht === 'w' ? [x + .5, 8.5 - y] : [7.5 - x, y - .5]; };
    const [a, b] = pt(u.slice(0,2)), [c, d] = pt(u.slice(2,4)), w = Math.atan2(d - b, c - a), L = Math.hypot(c - a, d - b);
    return `<g transform="translate(${a} ${b}) rotate(${w*180/Math.PI})" fill="${farbe}" opacity=".85"><path d="M.2 -.08H${L-.4}V-.24L${L-.05} 0L${L-.4} .24V.08H.2z"/></g>`;
  }).join('');
}
// Dateiauswahl ohne Feld in der Tafel: Die wird während der Auswertung neu gezeichnet
let dateiFeld;
const dateiWahl = (art, f) => { dateiFeld = document.createElement('input'); dateiFeld.type = 'file'; dateiFeld.accept = art; dateiFeld.onchange = () => dateiFeld.files[0] && f(dateiFeld.files[0]); dateiFeld.click(); };
const GRUEN = '#0d5c6b', ROT = '#c22a1c';

/* ---------- Kleine Helfer für die Oberfläche ---------- */
const lage = t => $('lage').textContent = t;
function sag(art, kopf = '', text = '') { $('antwort').innerHTML = kopf || text ? `<p><span class="${art}">${esc(kopf)}</span> ${esc(text)}</p>` : ''; }
let K = {};
function knoepfe(l) { K = {}; $('knoepfe').innerHTML = l.filter(Boolean).map(([t, f, voll], i) => { K[i] = f; return `<button data-k="${i}" id="k${i}" class="${voll ? 'voll' : ''}">${esc(t)}</button>`; }).join(''); }
$('knoepfe').onclick = e => { const b = e.target.closest('[data-k]'); if (b) K[b.dataset.k](); };
const drehen = ['Brett drehen', () => { B.sicht = B.sicht === 'w' ? 'b' : 'w'; pfeile([]); B.mal(); }];
let T = {};
function tafel(html, tun = {}) { $('tafel').innerHTML = html; T = tun; }
$('tafel').addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (b && T[b.dataset.t]) T[b.dataset.t](b.dataset.w, b); });
$('tafel').addEventListener('change', e => { const b = e.target; if (b.dataset.c && T[b.dataset.c]) T[b.dataset.c](b.type === 'checkbox' ? b.checked : b.value); });
const listenTeil = (l, vor, jetzt, zusatz) => `<ul class="liste">${l.map(x => `<li><button data-t="w" data-w="${x.id}" ${x.id === jetzt ? 'aria-current="true"' : ''}><span>${esc(x.name)}<br><small>${esc(zusatz(x))}</small></span><span class="stand">${standText(vor + x.id)}</span></button></li>`).join('')}</ul>`;
// Lektionen, deren Stellung in mindestens drei der geladenen Partien vorkam, häufigste zuerst
const haeufig = () => { const n = {}; for (const g of Object.values(D.spiele)) for (const id of g.l) n[id] = (n[id] || 0) + 1; return EROEFFNUNGEN.filter(o => n[o.id] >= 3).sort((a, b) => n[b.id] - n[a.id]).slice(0, 5); };
const beideStufen = (l, vor, jetzt, zusatz) => { const r = [1, 2], eigen = vor === 'e:' ? haeufig() : []; if (P().stufe === 2) r.reverse(); l = l.filter(x => !eigen.includes(x)); return (eigen.length ? '<h3>Häufig in deinen Partien</h3>' + listenTeil(eigen, vor, jetzt, zusatz) : '') + r.map(s => `<h3>${s === 1 ? 'Für den Einstieg' : 'Für Fortgeschrittene'}</h3>` + listenTeil(l.filter(x => x.stufe === s), vor, jetzt, zusatz)).join(''); };
const zugListe = (sans, start, jetzt, fehler = {}) => { // start: [Zugnummer, Farbe]
  let [n, c] = start, h = '';
  sans.forEach((s, i) => { if (c === 'w' || !i) h += `<i>${n}.${c === 'b' ? '..' : ''}</i>`; h += `<button data-t="z" data-w="${i+1}" class="${fehler[i] ? 'fehler' : ''}" ${jetzt === i+1 ? 'aria-current="true"' : ''}>${de(s)}${fehler[i] || ''}</button>`; if (c === 'b') { n++; c = 'w'; } else c = 'b'; });
  return `<div class="zuege">${h}</div>`;
};
const start = fen => { const t = fen.split(' '); return [+t[5] || 1, t[1]]; };
// Reihenfolge: fällige Wiederholung (nicht gerade eben geübt), Neues aus den eigenen Partien, Neues der eigenen Stufe, Rest
const naechstes = (l, vor, ausser) => { const r = l.filter(x => x.id !== ausser), meine = vor === 'e:' ? haeufig().filter(x => x.id !== ausser) : [], k = P().karten, neu = x => !k[vor + x.id], alt = x => faellig(vor + x.id) && Date.now() - k[vor + x.id].z > 6e5;
  return r.find(alt) || meine.find(neu) || r.find(x => neu(x) && x.stufe === P().stufe) || r.find(neu) || r.find(x => faellig(vor + x.id)) || r.reduce((a, b) => (k[vor + b.id]?.f || '') < (k[vor + a.id]?.f || '') ? b : a); };
const spaeter = (f, ms) => { clearTimeout(uhr); uhr = setTimeout(f, ms); };

/* ---------- Taktik (auch unter „Heute“) ---------- */
// Aufgaben von Lichess, je Zeile: Kennung,FEN,Züge (der erste ist der des Gegners),Wertung,Themen.
const THEMA = {alle:'Alle', mt:'Matt', ga:'Gabel', fe:'Fesselung', sp:'Spieß', ab:'Abzug', al:'Ablenkung', op:'Opfer', gr:'Grundreihe', ge:'Gefangene Figur', ve:'Verteidigung', en:'Endspiel'};
const LISTE = LICHESS.trim().split('\n').map(z => { const [id, fen, zuege, w, t] = z.split(','); return {id, fen, zuege, w:+w, t:t.split(' ')}; }), NACH_ID = new Map(LISTE.map(a => [String(a.id), a]));
let tk = {thema:'alle'};
// Knopf nach einer gelösten Aufgabe: die Stellung auf dem Brett gegen den Computer ausspielen. Entfällt, wenn die Partie dort zu Ende ist
const ausspielen = (seite, name) => !B.spiel.isGameOver() && ['Von hier weiterspielen', () => { sp.vor = {fen:B.spiel.fen(), seite, name}; location.hash = 'spielen'; }];
const Taktik = {nochmal:false,
  patzer() { const k = P().karten; return Object.keys(k).filter(x => x.startsWith('t:') && !k[x].b && NACH_ID.has(x.slice(2))).map(x => NACH_ID.get(x.slice(2))); },
  // Erledigtes kommt nicht von selbst wieder. Nicht Geschafftes nur auf Wunsch (nochmal)
  start(id) {
    const p = P(), k = p.karten, passt = a => tk.thema === 'alle' || a.t.includes(tk.thema); let wahl = [];
    if (id !== undefined && NACH_ID.has(String(id))) wahl = [NACH_ID.get(String(id))];
    else if (this.nochmal) { const l = this.patzer(); wahl = l.filter(a => a.id !== this.a?.id); if (!wahl.length) wahl = l; }
    else { const neu = LISTE.filter(a => passt(a) && !k['t:' + a.id]); for (let d = 75; !wahl.length && neu.length && d < 6000; d *= 2) wahl = neu.filter(a => Math.abs(a.w - p.tw) <= d); }
    if (!wahl.length) {
      const war = this.nochmal; this.nochmal = false; this.a = null; this.fertig = true; B.zeige(undefined, {sicht:'w', darf:''});
      lage(war ? 'Alle Wiederholungen geschafft' : tk.thema === 'alle' ? 'Alle Aufgaben erledigt' : 'Zu diesem Thema ist alles erledigt'); sag();
      knoepfe([(war || tk.thema !== 'alle') && ['Weiter mit neuen Aufgaben', () => { tk.thema = 'alle'; this.start(); }, 1]]); return this.tafel();
    }
    const a = this.a = {...wahl[Math.random() * wahl.length | 0]};
    if (a.zuege) { const [v, ...z] = a.zuege.split(' '), c = new Chess(a.fen); c.move(zug(v)); a.fen = c.fen(); a.vor = v; a.zug = z; a.matt = a.t.includes('mt') ? Math.ceil(z.length / 2) : 0; }
    this.i = 0; this.sauber = true; this.fertig = false;
    const c = a.fen.split(' ')[1]; B.zeige(a.fen, {sicht:c, darf:c, beiZug:m => this.zug(m)});
    if (a.vor) { B.letzter = [a.vor.slice(0,2), a.vor.slice(2,4)]; B.mal(); }
    lage(`${FARBE[c]} am Zug: ` + (a.matt ? `Matt in ${a.matt === 1 ? 'einem Zug' : a.matt + ' Zügen'}` : 'Finde den besten Zug'));
    sag(); this.leiste(); this.tafel();
  },
  leiste() { knoepfe(this.fertig ? [['Nächste Aufgabe', () => this.start(), 1], ['Nochmal ansehen', () => this.start(this.a.id)], ausspielen(this.a.fen.split(' ')[1], 'Taktikaufgabe')] : [['Tipp', () => this.tipp()], ['Lösung zeigen', () => this.loesung()], ['Andere Aufgabe', () => this.start()]]); },
  zug(m) {
    const soll = this.a.zug[this.i], ist = m.from + m.to + (m.promotion || '');
    if (ist !== soll && !B.spiel.isCheckmate()) {
      this.sauber = false; B.darf = '';
      sag('schlecht', de(m.san) + ' ist es nicht.', this.a.matt ? 'Prüfe zuerst alle Schachgebote.' : 'Prüfe der Reihe nach: Schachs, Schlagzüge, Drohungen.');
      return spaeter(() => { B.zurueck(); B.darf = B.spiel.turn(); B.mal(); }, 700);
    }
    this.i++;
    if (B.spiel.isCheckmate() || this.i >= this.a.zug.length) return this.ende();
    sag('gut', 'Richtig.', 'Weiter, der Gegner antwortet.'); B.darf = '';
    spaeter(() => { B.zieh(zug(this.a.zug[this.i++])); B.darf = B.spiel.turn(); B.mal(); }, 500);
  },
  ende() {
    this.fertig = true; B.darf = ''; B.mal(); const a = this.a, erst = !P().karten['t:' + a.id];
    merke('t:' + a.id, this.sauber, 't'); const text = erst && a.w ? this.werte() : '';
    const themen = a.w ? a.t.filter(t => THEMA[t]).map(t => THEMA[t]) : [];
    sag('gut', this.sauber ? 'Gelöst!' : 'Geschafft.', (themen.length ? `Thema: ${themen.join(', ')}. ` : '') + text + (this.sauber ? '' : ' Du findest sie im Bereich Taktik unter „Nicht geschaffte wiederholen“.'));
    this.leiste(); this.tafel();
  },
  // Wertung wie beim Elo-System: Nur der erste Versuch je Aufgabe zählt
  werte() {
    const p = P(), alt = Math.round(p.tw), soll = 1 / (1 + 10 ** ((this.a.w - p.tw) / 400));
    p.tw = Math.max(700, Math.min(2400, p.tw + (p.tn < 20 ? 40 : 20) * ((this.sauber ? 1 : 0) - soll))); p.tn++; p.tz = Date.now(); sichern();
    return `Deine Taktikwertung: ${Math.round(p.tw)} (${p.tw >= alt ? '+' : '−'}${Math.abs(Math.round(p.tw) - alt)}).`;
  },
  tipp() { this.sauber = false; const u = this.a.zug[this.i], p = B.spiel.get(u.slice(0,2)); if (!B.darf) return; B.marken = [u.slice(0,2)]; B.mal(); sag('', `Schau auf ${NAME[p.type] === 'Dame' ? 'die Dame' : 'den ' + ({b:'Läufer',n:'Springer',p:'Bauern',r:'Turm',k:'König'}[p.type])} auf ${u.slice(0,2)}.`); },
  loesung() {
    if (!B.darf) return; this.sauber = false; B.darf = '';
    const schritt = () => { if (this.i >= this.a.zug.length) return this.ende(); B.zieh(zug(this.a.zug[this.i++])); spaeter(schritt, 800); }; schritt();
  },
  tafel() { if (M === Heute) return Heute.tafel();
    const p = P(), k = p.karten, gel = Object.keys(k).filter(x => x.startsWith('t:') && k[x].b > 0).length, patzer = this.patzer().length;
    tafel(`<h2>Taktik</h2><p>Die meisten Partien unter Amateuren entscheidet die Taktik. Such vor jedem Zug in dieser Reihenfolge: Schachs, Schlagzüge, Drohungen.</p>
      <p class="merk">Deine Taktikwertung: ${Math.round(p.tw)}</p>
      <div class="wahl-r"><button data-t="stufe" data-w="-150">Leichtere Aufgaben</button><button data-t="stufe" data-w="150">Schwerere Aufgaben</button></div>
      ${patzer || this.nochmal ? `<div class="reihe"><button data-t="nochmal">${this.nochmal ? 'Zurück zu neuen Aufgaben' : `Nicht geschaffte wiederholen (${patzer})`}</button></div>` : ''}
      <h3>Thema</h3><div class="wahl-r">${Object.entries(THEMA).map(([q, t]) => `<button data-t="thema" data-w="${q}" aria-pressed="${tk.thema === q}">${t}</button>`).join('')}</div>
      <p><b>${gel}</b> Aufgaben gelöst, heute ${heute('t')} geübt. Im Vorrat sind ${LISTE.length.toLocaleString('de-DE')}.</p>
      <p class="leise">Du bekommst Aufgaben, die ungefähr zu deiner Wertung passen. Sie steigt und fällt mit jedem ersten Versuch. Was du erledigt hast, kommt nicht wieder.</p>`,
      {nochmal:() => { this.nochmal = !this.nochmal; tk.thema = 'alle'; this.start(); }, thema:w => { this.nochmal = false; tk.thema = w; this.start(); }, stufe:w => { this.nochmal = false; p.tw = Math.max(700, Math.min(2400, p.tw + +w)); p.tz = Date.now(); sichern(); this.start(); }}); }
};
const GRUND = [['t',5,'Taktikaufgaben','taktik','Direkt hier auf dem Brett'],['e',1,'Eröffnung üben','eroeffnung',''],['s',1,'Strategielektion','strategie',''],['n',1,'Endspiel ausspielen','endspiel',''],['p',1,'Partie spielen','spielen','Mit Trainer, der bei Fehlern warnt']];
const plan = () => Eigene.neue().length || heute('x') ? [GRUND[0], ['x',3,'Eigene Fehler','eigene','Aus deinen Partien'], ...GRUND.slice(1)] : GRUND;
const Heute = {
  start() { Taktik.nochmal = false; Taktik.start(); },
  tafel() {
    const vor = {e:naechstes(EROEFFNUNGEN,'e:').name, s:naechstes(STRATEGIE,'s:').name, n:naechstes(ENDSPIELE,'n:').name};
    const rest = plan().filter(([a, n]) => heute(a) < n).length;
    const tage = [...Array(14)].map((_, i) => tag(i - 13)), summe = t => ['t','x','e','s','n','p'].reduce((x, a) => x + amTag(t, a), 0), max = Math.max(5, ...tage.map(summe));
    tafel(`<h2>${rest ? 'Dein Training heute' : 'Für heute fertig'}</h2><p>${rest ? 'Etwa 30 Minuten, von oben nach unten. Die erste Aufgabe steht schon auf dem Brett.' : 'Alles erledigt. Mehr Taktik geht immer.'}</p>
      <ul class="liste">${plan().map(([a, n, t, ziel, z]) => `<li><button data-t="geh" data-w="${ziel}"><span>${t}<br><small>${esc(vor[a] || z)}</small></span><span class="stand">${heute(a) >= n ? 'erledigt' : heute(a) + ' von ' + n}</span></button></li>`).join('')}</ul>
      <h3>Letzte 14 Tage</h3><div class="tage" role="img" aria-label="Geübte Einheiten je Tag, heute ${summe(tag())}">${tage.map(t => `<div>${summe(t) || ''}<b style="height:${summe(t) / max * 62}%"></b>${+t.slice(8)}.</div>`).join('')}</div>
      <h3>Einstellungen</h3>
      ${D.nz ? '' : '<p class="merk">Willkommen! Wähle deine Stufe, dann passen Aufgaben und Computergegner besser zu dir. Alles andere geht auch ohne Einstellungen.</p>'}
      <label for="name">Name</label><input id="name" data-c="name" maxlength="16" value="${esc(P().name)}">
      <label for="stufe">Stufe</label><select id="stufe" data-c="stufe"><option value="1" ${P().stufe === 1 ? 'selected' : ''}>Einstieg</option><option value="2" ${P().stufe === 2 ? 'selected' : ''}>Fortgeschritten</option></select>
      <h3>Lernstand sichern</h3><p class="leise">Dein Lernstand liegt nur in diesem Browser. Löschst du die Browserdaten, ist er weg. Mit einer Datei kannst du ihn aufheben oder auf ein anderes Gerät mitnehmen.</p>
      <div class="reihe"><button data-t="sichern">Als Datei sichern</button><button data-t="laden">Aus Datei laden</button><button data-t="weg">Alles löschen</button></div>
      <p id="dateiText" role="status"></p>`,
      {geh:w => location.hash = w, name:w => { P().name = w.trim(); P().nz = Date.now(); sichern(); profilZeigen(); }, stufe:w => { P().stufe = +w; P().nz = Date.now(); if (!P().tn) P().tw = +w === 2 ? 1500 : 1000; sichern(); Taktik.start(); },
      sichern:() => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({programm:KEY, ...D})], {type:'application/json'})); a.download = `schachtrainer-${tag()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 10000); $('dateiText').textContent = 'Die Datei liegt bei deinen Downloads.'; },
      laden:() => dateiWahl('.json,application/json', async f => { let ok = false; try { const x = JSON.parse(await f.text()); if (x && x.programm === KEY) { mischen(sauber(x)); sichern(); ok = true; } } catch {} profilZeigen(); if (M === Heute) this.tafel(); if ($('dateiText')) $('dateiText').textContent = ok ? 'Geladen und mit dem Stand in diesem Browser zusammengeführt.' : 'Das ist keine Sicherung dieses Schachtrainers.'; }),
      weg:(_, b) => { if (!b.dataset.ja) { b.dataset.ja = 1; b.textContent = 'Wirklich alles löschen?'; return; } E.halt(); D = leer(); try { localStorage.removeItem(KEY); localStorage.removeItem(KEY + '-geraet'); } catch {} profilZeigen(); Taktik.start(); $('dateiText').textContent = 'Dein Lernstand ist gelöscht.'; }});
  }
};

/* ---------- Eröffnungen ---------- */
const Eroeffnung = {ueben:false,
  start(id) { this.o = EROEFFNUNGEN.find(x => x.id === id) || this.o || naechstes(EROEFFNUNGEN, 'e:'); this.z = this.o.zuege.map(s => s.split('|')); this.ansehen(0); },
  ansehen(i) {
    this.ueben = false; this.i = i = Math.max(0, Math.min(this.z.length, i));
    B.zeige(undefined, {sicht:this.o.seite, darf:''}); let m;
    for (let k = 0; k < i; k++) m = B.spiel.move(this.z[k][0]);
    if (m) B.letzter = [m.from, m.to]; B.mal();
    lage(i ? `${this.o.name}: ${Math.ceil(i/2)}. ${i % 2 ? '' : '… '}${de(this.z[i-1][0])}` : `${this.o.name}, du spielst ${FARBE[this.o.seite]}`);
    sag('', '', i ? this.z[i-1][1] || 'Die übliche Antwort.' : 'Geh die Züge mit „Weiter“ durch, danach spielst du sie selbst.');
    knoepfe([['Zurück', () => this.ansehen(this.i - 1)], i < this.z.length ? ['Weiter', () => this.ansehen(this.i + 1), 1] : ['Jetzt selbst spielen', () => this.uebe(), 1], i < this.z.length && ['Selbst spielen', () => this.uebe()], i === this.z.length && ['Von hier weiterspielen', () => this.partie()]]);
    this.tafel();
  },
  uebe() { this.ueben = true; this.i = 0; this.fehl = 0; this.patzer = 0; B.zeige(undefined, {sicht:this.o.seite, darf:'', beiZug:m => this.zug(m)}); sag('', '', 'Spiel die Eröffnung aus dem Kopf.'); knoepfe([['Tipp', () => this.tipp()], ['Zurück zum Ansehen', () => this.ansehen(0)]]); this.tafel(); this.gegner(); },
  gegner() {
    if (this.i >= this.z.length) return this.ende();
    if (B.spiel.turn() !== this.o.seite) { B.darf = ''; return spaeter(() => { const m = B.zieh(this.z[this.i++][0]); this.dran(m); }, 450); }
    this.dran();
  },
  dran(m) { if (this.i >= this.z.length) return this.ende(); B.darf = this.o.seite; B.mal(); this.patzer = 0; lage(m ? `${FARBE[m.color]} spielt ${de(m.san)}. Dein Zug?` : 'Dein erster Zug?'); },
  zug(m) {
    const soll = this.z[this.i];
    if (m.san.replace(/[+#]/, '') !== soll[0].replace(/[+#]/, '')) {
      this.fehl++; this.patzer++; B.darf = '';
      sag('schlecht', de(m.san) + ' gehört nicht zu dieser Variante.', this.patzer > 1 ? 'Der Pfeil zeigt den Zug.' : 'Das muss kein schlechter Zug sein, aber hier üben wir den Hauptweg.');
      return spaeter(() => { B.zurueck(); B.darf = this.o.seite; B.mal(); if (this.patzer > 1) this.zeig(); }, 800);
    }
    this.i++; sag('gut', de(m.san) + '.', soll[1] || 'Richtig.'); this.gegner();
  },
  zeig() { const m = new Chess(B.spiel.fen()).move(this.z[this.i][0]); pfeile([[m.from + m.to, GRUEN]]); },
  tipp() { if (B.darf) { this.fehl++; this.zeig(); } },
  ende() {
    B.darf = ''; B.mal(); merke('e:' + this.o.id, this.fehl === 0, 'e'); lage(`${this.o.name}: Grundstellung erreicht`);
    sag('gut', this.fehl ? `Durch, mit ${this.fehl} ${this.fehl === 1 ? 'Hilfe' : 'Hilfen'}.` : 'Fehlerfrei!', 'Der Plan ab hier steht neben dem Brett.');
    knoepfe([['Von hier weiterspielen', () => this.partie(), 1], ['Noch einmal', () => this.uebe()], ['Nächste Eröffnung', () => { this.o = naechstes(EROEFFNUNGEN, 'e:', this.o.id); this.start(); }]]); this.tafel();
  },
  partie() { sp.vor = {fen:B.spiel.fen(), seite:this.o.seite, name:this.o.name}; location.hash = 'spielen'; },
  tafel() {
    const o = this.o;
    tafel(`<h2>${esc(o.name)}</h2><p>${esc(o.idee)}</p>${this.ueben ? '' : zugListe(this.z.map(x => x[0]), [1,'w'], this.i)}
      <h3>Dein Plan danach</h3><ul>${o.plan.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      ${beideStufen(EROEFFNUNGEN, 'e:', o.id, x => 'Du spielst ' + FARBE[x.seite])}`, {z:w => this.ansehen(+w), w:w => { this.start(w); hoch(); }});
  }
};

/* ---------- Strategie ---------- */
const Strategie = {
  start(id) {
    this.l = STRATEGIE.find(x => x.id === id) || this.l || naechstes(STRATEGIE, 's:'); this.offen = false; this.sauber = true;
    const c = this.l.fen.split(' ')[1]; B.zeige(this.l.fen, {sicht:c, darf:c, beiZug:(m, v) => this.zug(m, v)});
    lage(this.l.frage); sag(); this.leiste(); this.tafel();
  },
  leiste() { knoepfe(this.offen ? [['Nächste Lektion', () => { this.l = naechstes(STRATEGIE, 's:', this.l.id); this.start(); }, 1], ['Noch einmal', () => this.start()], ['Von hier weiterspielen', () => { sp.vor = {fen:B.spiel.fen(), seite:this.l.fen.split(' ')[1], name:this.l.name}; location.hash = 'spielen'; }]] : [['Tipp', () => { this.sauber = false; B.marken = this.l.felder; B.mal(); sag('', '', 'Achte auf die markierten Felder.'); }], ['Auflösen', () => this.loesen(false)]]); },
  async zug(m, vorher) {
    if (this.l.ziel.includes(m.san)) return this.loesen(true, m);
    B.darf = ''; this.sauber = false; const l = this.l; sag('', '', 'Die Engine prüft deinen Zug …');
    try {
      const a = await E.denk(vorher, {ms:700}), b = B.spiel.isGameOver() ? {l:[{s:0}]} : await E.denk(B.spiel.fen(), {ms:700}); if (!a || !b || l !== this.l) return;
      const d = a.l[0].s + b.l[0].s;
      if (d < 25) sag('gut', de(m.san) + ' ist auch spielbar.', 'Die Lektion sucht aber eine andere Idee. Versuch es noch einmal.');
      else sag('schlecht', de(m.san) + (d > 900 ? ' verliert entscheidend.' : ` kostet etwa ${bauern(d)} Bauern.`), 'Versuch es noch einmal.');
    } catch { sag('', de(m.san) + ' ist nicht die gesuchte Idee.', 'Versuch es noch einmal.'); }
    if (l === this.l && M === Strategie) spaeter(() => { B.zurueck(); B.darf = B.spiel.turn(); B.mal(); }, 900);
  },
  loesen(ok, m) {
    if (this.offen || (!ok && !B.darf)) return; this.offen = true; if (!ok) { this.sauber = false; m = B.zieh(this.l.ziel[0]); }
    B.darf = ''; B.marken = this.l.felder; B.mal(); merke('s:' + this.l.id, this.sauber, 's');
    sag('gut', (ok ? 'Genau: ' : 'Die Idee: ') + de(m.san) + '.', this.l.warum); this.leiste(); this.tafel();
  },
  tafel() { tafel(`<h2>${esc(this.l.name)}</h2>${this.offen ? `<p class="merk">${esc(this.l.regel)}</p><p>${esc(this.l.warum)}</p>` : `<p>${esc(this.l.frage)} Zieh deine Antwort auf dem Brett. Die Regel dazu erscheint nach der Lösung.</p>`}${beideStufen(STRATEGIE, 's:', this.l.id, x => FARBE[x.fen.split(' ')[1]] + ' am Zug')}`, {w:w => { this.start(w); hoch(); }}); }
};

/* ---------- Endspiel ---------- */
const ZIEL = {matt:'Setze matt', gewinn:'Gewinne die Stellung', remis:'Halte remis'};
const Endspiel = {
  start(id) {
    this.e = ENDSPIELE.find(x => x.id === id) || this.e || naechstes(ENDSPIELE, 'n:'); this.n = 0; this.hilfe = 0; this.zu = false; this.gewarnt = false;
    B.zeige(this.e.fen, {sicht:this.e.seite, darf:this.e.seite, beiZug:() => this.zug()});
    lage(`${ZIEL[this.e.ziel]} mit ${FARBE[this.e.seite]}`); sag('', '', 'Der Computer verteidigt sich so gut er kann.'); this.leiste(); this.tafel();
    E.start().catch(engineFehlt);
  },
  leiste() { knoepfe(this.zu ? [['Nächstes Endspiel', () => { this.e = naechstes(ENDSPIELE, 'n:', this.e.id); this.start(); }, 1], ['Noch einmal', () => this.start()]] : [['Zug zurück', () => this.rueck()], ['Bester Zug', () => this.tipp()], ['Neu beginnen', () => this.start()]]); },
  rueck() { if (!this.n) return; E.halt(); B.zurueck(B.spiel.turn() === this.e.seite ? 2 : 1); this.n--; this.gewarnt = false; B.darf = this.e.seite; B.mal(); sag(); },
  async tipp() { if (!B.darf) return; this.hilfe++; const f = B.spiel.fen(); try { const r = await E.denk(f, {ms:900}); if (r && B.spiel.fen() === f) { pfeile([[r.zug, GRUEN]]); sag('', '', 'Der Pfeil zeigt einen guten Zug. ' + this.e.regel); } } catch { engineFehlt(); } },
  async zug() {
    this.n++; const e = this.e, s = B.spiel; B.darf = ''; B.mal();
    if (this.schluss()) return;
    let r; const f = s.fen(); try { r = await E.denk(f, {ms:600}); } catch { return engineFehlt(); }
    if (!r || M !== Endspiel || s !== B.spiel || s.fen() !== f) return;
    const wert = -r.l[0].s; B.zieh(zug(r.zug)); if (this.schluss()) return;
    const ich = s.board().flat().filter(p => p && p.color === e.seite), er = s.board().flat().filter(p => p && p.color !== e.seite);
    const umgewandelt = s.history({verbose:true}).some(m => m.promotion && m.color === e.seite);
    if (e.ziel === 'gewinn' && ich.some(p => p.type === 'q') && (umgewandelt || !er.some(p => p.type === 'p')) && wert > 400) return this.ende(true, 'Der Rest ist Dame gegen König: gewonnen.');
    if (e.ziel === 'remis' && this.n >= e.max && wert > -400) return this.ende(true, `${this.n} Züge gehalten, der Gegner kommt nicht weiter.`);
    if (!this.gewarnt && (e.ziel === 'remis' ? wert < -400 : wert < 100)) { this.gewarnt = true; sag('schlecht', e.ziel === 'remis' ? 'Jetzt steht die Stellung auf Verlust.' : 'Der Gewinn ist gerade entglitten.', 'Nimm den letzten Zug zurück und such einen anderen Weg.'); }
    else if (!this.gewarnt) sag('', '', `Zug ${this.n}, ${e.ziel === 'remis' ? 'halte bis Zug' : 'schaffbar in'} ${e.max}${e.ziel === 'remis' ? '' : ' Zügen'}.`);
    B.darf = e.seite; B.mal();
  },
  schluss() {
    const s = B.spiel, e = this.e; if (!s.isGameOver()) return false;
    if (s.isCheckmate()) this.ende(s.turn() !== e.seite, s.turn() !== e.seite ? `Matt in ${this.n} Zügen.` : 'Du bist matt.');
    else this.ende(e.ziel === 'remis', s.isStalemate() ? 'Patt, also remis.' : s.isInsufficientMaterial() ? 'Remis, das Material reicht nicht zum Matt.' : s.isThreefoldRepetition() ? 'Remis durch dreimalige Wiederholung.' : 'Remis nach der 50-Züge-Regel.');
    return true;
  },
  ende(ok, text) { this.zu = true; B.darf = ''; B.mal(); const flott = this.n <= this.e.max; merke('n:' + this.e.id, ok && !this.hilfe && flott, 'n'); sag(ok ? 'gut' : 'schlecht', ok ? 'Ziel erreicht!' : 'Ziel verfehlt.', text + (ok && !flott ? ` Beim nächsten Mal in höchstens ${this.e.max} Zügen.` : '')); this.leiste(); this.tafel(); },
  tafel() { const e = this.e; tafel(`<h2>${esc(e.name)}</h2><p class="merk">${esc(e.regel)}</p><h3>So gehst du vor</h3><ul>${e.tipps.map(t => `<li>${esc(t)}</li>`).join('')}</ul>${beideStufen(ENDSPIELE, 'n:', e.id, x => ZIEL[x.ziel])}`, {w:w => { this.start(w); hoch(); }}); }
};

/* ---------- Spielen ---------- */
const STAERKE = {1:['Sehr leicht',{tiefe:3,pv:8},220,.15],2:['Leicht',{tiefe:4,pv:6},110,.04],3:['Mittel',{tiefe:7,pv:4},45,0],4:['Stark',{tiefe:10,pv:2},12,0],5:['Volle Stärke',{ms:900,pv:1},1,0]};
let sp = {seite:'w', staerke:0, gegner:'pc', trainer:true, vor:null};
const Spielen = {laeuft:false,
  start() {
    if (sp.vor) { const v = sp.vor; sp.vor = null; sp.gegner = 'pc'; sp.seite = v.seite; return this.los(v.fen, v.name); }
    if (this.laeuft) { B.spiel = this.spiel; B.sicht = this.sicht; B.wahl = null; B.marken = []; B.beiZug = (m, f) => this.zug(m, f); const h = B.spiel.history({verbose:true}).at(-1); B.letzter = h ? [h.from, h.to] : null; pfeile([]); sag(); this.leiste(); this.tafel(); return this.weiter(); }
    B.zeige(undefined, {sicht:sp.seite, darf:''}); lage('Neue Partie einstellen und loslegen'); sag(); knoepfe([['Partie starten', () => this.los(), 1]]); this.tafel();
  },
  los(fen, name) {
    E.halt(); this.start0 = fen; this.name = name; this.laeuft = true; this.aus = '';
    B.zeige(fen, {sicht:sp.seite, darf:'', beiZug:(m, f) => this.zug(m, f)}); this.spiel = B.spiel; this.sicht = sp.seite;
    sag('', '', name ? `Weiter aus: ${name}.` : ''); this.leiste(); this.tafel(); this.weiter();
  },
  leiste() { knoepfe(this.laeuft ? [['Zurücknehmen', () => this.rueck()], sp.gegner === 'pc' && ['Tipp', () => this.tipp()], drehen, ['Aufgeben', () => this.ende(`${FARBE[sp.gegner === 'pc' ? sp.seite : B.spiel.turn()]} gibt auf.`, sp.gegner === 'pc' ? sp.seite : B.spiel.turn())]] : [['Partie auswerten', () => { Auswerten.lade(this.pgn); location.hash = 'auswerten'; }, 1], ['Neue Partie', () => this.start()]]); },
  weiter() {
    if (this.schluss()) return; const t = B.spiel.turn();
    if (sp.gegner === 'pc' && t !== sp.seite) { B.darf = ''; B.mal(); lage('Der Computer überlegt …'); return this.pc(); }
    B.darf = t; B.mal(); lage(sp.gegner === 'pc' ? 'Du bist am Zug' : `${FARBE[t]} ist am Zug`);
  },
  async pc() {
    const s = this.spiel, f = s.fen(), [, o, T, zufall] = STAERKE[sp.staerke || D.stufe];
    let r; try { [r] = await Promise.all([E.denk(f, o), new Promise(r => setTimeout(r, 350))]); } catch { return engineFehlt(); }
    if (!r || M !== Spielen || s !== this.spiel || s.fen() !== f || !this.laeuft) return;
    let u = r.zug;
    if (Math.random() < zufall) { const l = s.moves({verbose:true}), m = l[Math.random() * l.length | 0]; u = m.from + m.to + (m.promotion || ''); }
    else if (r.l.length > 1) { const g = r.l.map(x => Math.exp((x.s - r.l[0].s) / T)); let z = Math.random() * g.reduce((a, b) => a + b), i = 0; while ((z -= g[i]) > 0 && i < g.length - 1) i++; u = r.l[i].pv[0]; }
    const m = B.zieh(zug(u)); this.tafel(); this.weiter(); if (this.laeuft) lage(`Computer: ${de(m.san)}. Du bist am Zug`);
  },
  async zug(m, vorher) {
    this.tafel(); sag();
    if (sp.gegner === 'pc' && sp.trainer && !B.spiel.isGameOver()) {
      B.darf = ''; B.mal(); lage('Der Trainer prüft deinen Zug …'); const s = this.spiel, f = s.fen();
      try {
        const a = await E.denk(vorher, {ms:350}), b = await E.denk(f, {ms:350}); if (!a || !b || M !== Spielen || s !== this.spiel || s.fen() !== f) return;
        const d = a.l[0].s + b.l[0].s;
        if (d >= 150 && a.l[0].s > -700 && -b.l[0].s < 700 && a.zug !== m.from + m.to + (m.promotion || '')) {
          const c = new Chess(f), w = c.move(zug(b.zug)); pfeile([[b.zug, ROT]]); lage('Halt, schau noch einmal hin');
          sag('schlecht', de(m.san) + (d > 900 ? ' verliert entscheidend.' : ` kostet etwa ${bauern(d)} Bauern.`), `Der Gegner hat ${de(w.san)}.`);
          return knoepfe([['Zug zurücknehmen', () => { B.zurueck(); sag('', '', 'Such einen besseren Zug.'); this.leiste(); this.tafel(); this.weiter(); }, 1], ['Trotzdem weiter', () => { pfeile([]); sag(); this.leiste(); this.weiter(); }]]);
        }
      } catch { engineFehlt(); }
    }
    this.weiter();
  },
  rueck() { E.halt(); const n = B.spiel.history().length; if (!n) return; B.zurueck(sp.gegner === 'pc' && B.spiel.turn() === sp.seite ? Math.min(2, n) : 1); sag(); this.tafel(); this.weiter(); },
  async tipp() { if (!B.darf) return; const f = B.spiel.fen(); try { const r = await E.denk(f, {ms:700}); if (!r || B.spiel.fen() !== f) return; const v = r.zug.slice(0,2); if (B.marken[0] === v) { pfeile([[r.zug, GRUEN]]); sag('', '', 'Der Pfeil zeigt den Zug.'); } else { B.marken = [v]; B.mal(); sag('', '', 'Diese Figur solltest du ziehen. Noch einmal „Tipp“ zeigt den Zug.'); } } catch { engineFehlt(); } },
  schluss() {
    const s = B.spiel; if (!s.isGameOver()) return false;
    if (s.isCheckmate()) this.ende('Schachmatt.', s.turn()); else this.ende(s.isStalemate() ? 'Patt, remis.' : s.isThreefoldRepetition() ? 'Remis durch dreimalige Wiederholung.' : s.isInsufficientMaterial() ? 'Remis, zu wenig Material.' : 'Remis nach der 50-Züge-Regel.'); return true;
  },
  ende(text, verlierer) {
    E.halt(); this.laeuft = false; B.darf = ''; B.mal(); const s = B.spiel, erg = verlierer ? (verlierer === 'w' ? '0-1' : '1-0') : '1/2-1/2';
    s.setHeader('Result', erg); const ich = P().name;
    s.setHeader('White', sp.gegner === 'pc' ? (sp.seite === 'w' ? ich : 'Computer') : 'Weiß'); s.setHeader('Black', sp.gegner === 'pc' ? (sp.seite === 'b' ? ich : 'Computer') : 'Schwarz'); s.setHeader('Date', tag().replace(/-/g, '.'));
    this.pgn = s.pgn(); lage(verlierer ? `${FARBE[verlierer === 'w' ? 'b' : 'w']} gewinnt` : 'Remis'); sag('gut', text, s.history().length > 5 ? 'In der Auswertung siehst du die wichtigsten Wendepunkte.' : '');
    if (s.history().length > 9) { P().partien.unshift({z:Date.now(), erg, pgn:this.pgn, text:`${sp.gegner === 'pc' ? 'Computer, ' + STAERKE[sp.staerke || D.stufe][0] : 'Zu zweit'}`}); P().partien.length = Math.min(20, P().partien.length); zaehle('p'); }
    this.leiste(); this.tafel();
  },
  tafel() {
    const st = sp.staerke || D.stufe, o = (v, t, w) => `<option value="${v}" ${v == w ? 'selected' : ''}>${t}</option>`;
    if (this.laeuft) { const h = B.spiel.history(); return tafel(`<h2>${sp.gegner === 'pc' ? 'Partie gegen den Computer' : 'Partie zu zweit'}</h2><p>${sp.gegner === 'pc' ? `Stärke: ${STAERKE[st][0]}` : 'Ihr zieht abwechselnd am selben Gerät.'}</p>${h.length ? zugListe(h, start(this.start0 || new Chess().fen()), h.length) : '<p class="leise">Noch kein Zug.</p>'}
      <h3>Drei Fragen vor jedem Zug</h3><ul><li>Was droht mein Gegner?</li><li>Welche Schachs und Schlagzüge gibt es, für beide?</li><li>Welche meiner Figuren steht am schlechtesten?</li></ul>${sp.gegner === 'pc' ? `<label class="haken"><input type="checkbox" id="trainer" data-c="trainer" ${sp.trainer ? 'checked' : ''}> Trainer warnt bei Fehlern</label>` : ''}`, {trainer:w => sp.trainer = w}); }
    tafel(`<h2>Neue Partie</h2><label for="gegner">Gegner</label><select id="gegner" data-c="gegner">${o('pc','Computer',sp.gegner)}${o('mensch','Zu zweit an diesem Gerät',sp.gegner)}</select>
      ${sp.gegner === 'pc' ? `<label for="staerke">Stärke</label><select id="staerke" data-c="staerke">${Object.entries(STAERKE).map(([k, v]) => o(k, v[0], st)).join('')}</select><label for="seite">Du spielst</label><select id="seite" data-c="seite">${o('w','Weiß',sp.seite)}${o('b','Schwarz',sp.seite)}</select>
      <label class="haken"><input type="checkbox" id="trainer" data-c="trainer" ${sp.trainer ? 'checked' : ''}> Trainer warnt bei Fehlern</label>` : ''}
      <p class="leise">Der Trainer hält nach einem groben Fehler an, zeigt die Antwort des Gegners und lässt dich neu überlegen.</p>`,
      {gegner:w => { sp.gegner = w; this.tafel(); }, staerke:w => sp.staerke = +w, seite:w => { sp.seite = w; B.sicht = w; B.mal(); }, trainer:w => sp.trainer = w});
  }
};

/* ---------- Auswerten ---------- */
const Auswerten = {d:null, rest:0,
  start() { if (this.neu) { const n = this.neu; this.neu = null; return this.rechne(n); } if (this.d) { this.stelle(this.i); if (!this.d.fertig) this.weiter(); return; } B.zeige(undefined, {sicht:'w', darf:''}); lage('Eine Partie laden und die Wendepunkte finden'); sag(); knoepfe([]); this.tafel(); },
  lade(pgn) { this.neu = pgn; },
  lies(text) {
    const c = new Chess(); try { c.loadPgn(text); if (c.history().length) return c; } catch {}
    const koepfe = text.replace(/^\s*\[.*\]\s*$/gm, '').replace(/[SLTD](?=[a-h1-8x])/g, x => ({S:'N',L:'B',T:'R',D:'Q'}[x])).replace(/=([SLTD])/g, (_, x) => '=' + ({S:'N',L:'B',T:'R',D:'Q'}[x]));
    try { const d = new Chess(); d.loadPgn(koepfe); if (d.history().length) return d; } catch {} return null;
  },
  async rechne(text) {
    const c = this.lies(text); if (!c) { this.tafel(); return sag('schlecht', 'Diese Partie kann ich nicht lesen.', 'Kopiere den ganzen PGN-Text, zum Beispiel aus Lichess oder Chess.com.'); }
    E.halt(); const h = c.history({verbose:true}), d = this.d = {h, fens:[h[0].before, ...h.map(m => m.after)], w:[], best:[], kopf:c.getHeaders(), fertig:false};
    this.stelle(h.length); this.weiter();
  },
  async weiter() {
    const d = this.d, h = d.h, lauf = d.lauf = {};
    for (let i = d.w.length; i < d.fens.length; i++) {
      const g = new Chess(d.fens[i]), v = g.turn() === 'w' ? 1 : -1;
      if (g.isCheckmate()) d.w[i] = -v * 10000; else if (g.isGameOver()) d.w[i] = 0;
      else { let r; try { r = await E.denk(d.fens[i], {ms:200}); } catch { return engineFehlt(); } if (!r || this.d !== d || d.lauf !== lauf) return; /* geht beim nächsten Öffnen hier weiter */ d.w[i] = v * r.l[0].s; d.best[i] = r.zug; }
      if (M === Auswerten) lage(`Auswertung läuft: ${Math.round((i + 1) / d.fens.length * 100)} %`);
    }
    const kl = x => Math.max(-1000, Math.min(1000, x));
    d.f = h.map((m, i) => { const v = m.color === 'w' ? 1 : -1; return d.best[i] === m.from + m.to + (m.promotion || '') ? 0 : v * (kl(d.w[i]) - kl(d.w[i+1])); });
    d.fertig = true; if (M === Auswerten) this.stelle(this.i);
  },
  marke(i) { const f = this.d.f?.[i] || 0; return f >= 300 ? '??' : f >= 120 ? '?' : ''; },
  stelle(i) {
    const d = this.d; this.i = i = Math.max(0, Math.min(d.h.length, i)); const m = d.h[i-1], s = B.sicht; this.sucht = false;
    B.zeige(d.fens[i], {sicht:s, darf:''}); if (m) { B.letzter = [m.from, m.to]; B.mal(); }
    if (d.fertig) {
      const w = d.w[i]; lage(Math.abs(w) > 9000 ? `${w > 0 ? 'Weiß' : 'Schwarz'} setzt matt` : Math.abs(w) < 50 ? 'Ungefähr ausgeglichen' : `${w > 0 ? 'Weiß' : 'Schwarz'} steht besser, etwa ${bauern(w)} Bauern`);
      if (m && this.marke(i-1)) { const b = new Chess(d.fens[i-1]).move(zug(d.best[i-1])); sag('schlecht', `${de(m.san)}${this.marke(i-1)}`, `Besser war ${de(b.san)}.`); }
      else sag('', '', m ? `${FARBE[m.color]} spielte ${de(m.san)}.` : 'Ausgangsstellung.');
    } else sag('', '', 'Du kannst schon blättern, während die Engine rechnet.');
    knoepfe([['Zurück', () => this.stelle(this.i - 1)], ['Weiter', () => this.stelle(this.i + 1), 1], drehen]); this.tafel();
  },
  suche(i) {
    const d = this.d, m = d.h[i]; this.sucht = true;
    B.zeige(d.fens[i], {sicht:m.color, darf:m.color, beiZug:async z => {
      const u = z.from + z.to + (z.promotion || ''), v = m.color === 'w' ? 1 : -1; B.darf = '';
      if (u === d.best[i]) return sag('gut', de(z.san) + ' ist der beste Zug!');
      const f = B.spiel.fen(); let verlust; sag('', '', 'Die Engine prüft …');
      if (B.spiel.isCheckmate()) verlust = 0; else if (B.spiel.isGameOver()) verlust = v * d.w[i]; else { const r = await E.denk(f, {ms:500}).catch(() => null); if (!r || !this.sucht || B.spiel.fen() !== f) return; verlust = v * d.w[i] + r.l[0].s; }
      if (verlust < 60) return sag('gut', de(z.san) + ' ist auch gut.');
      sag('schlecht', de(z.san) + ' löst das Problem nicht ganz.', 'Versuch es noch einmal.'); spaeter(() => { if (!this.sucht) return; B.zurueck(); B.darf = m.color; B.mal(); }, 900);
    }});
    lage(`${FARBE[m.color]} spielte hier ${de(m.san)}. Findest du etwas Besseres?`); sag(); knoepfe([['Lösung', () => { this.stelle(i); pfeile([[m.from + m.to, ROT], [d.best[i], GRUEN]]); sag('', `Besser war ${de(new Chess(d.fens[i]).move(zug(d.best[i])).san)}.`, 'Rot ist der gespielte Zug.'); }], ['Zur Partie', () => this.stelle(i + 1)]]); hoch();
  },
  tafel() {
    const d = this.d; if (!d) return tafel(`<h2>Partie auswerten</h2><p>Aus eigenen Fehlern lernt man am schnellsten. Füge eine Partie als PGN ein, etwa aus Lichess oder Chess.com. Deutsche und englische Zugkürzel gehen beide.</p>
      <label for="pgn">PGN-Text</label><textarea id="pgn" rows="6" placeholder="1. e4 e5 2. Nf3 …"></textarea><div class="reihe"><button class="voll" data-t="los">Auswerten</button></div>
      ${P().partien.length ? `<h3>Gespielte Partien</h3><ul class="liste">${P().partien.map((p, i) => `<li><button data-t="alt" data-w="${i}"><span>${esc(p.text)}<br><small>${new Date(p.z).toLocaleDateString('de-DE')}</small></span><span class="stand">${esc(p.erg.replace(/1\/2/g, '½'))}</span></button></li>`).join('')}</ul>` : '<p class="leise">Partien, die du hier spielst, erscheinen automatisch in einer Liste.</p>'}`,
      {los:() => { if ($('pgn').value.trim()) this.rechne($('pgn').value); }, alt:w => this.rechne(P().partien[w].pgn)});
    const fehler = {}; d.h.forEach((_, i) => { const m = this.marke(i); if (m) fehler[i] = m; });
    const top = d.fertig ? d.f.map((f, i) => [f, i]).filter(x => x[0] >= 120).sort((a, b) => b[0] - a[0]).slice(0, 6).sort((a, b) => a[1] - b[1]) : [];
    const nr = i => { const [n, c] = start(d.fens[i]); return `${n}. ${c === 'b' ? '… ' : ''}`; }, k = d.kopf || {}, namen = k.White && k.White !== '?' ? `${k.White} gegen ${k.Black}` : 'Partie';
    tafel(`<h2>${esc(namen)}</h2>${d.fertig ? '<svg id="kurve" role="img" aria-label="Bewertungsverlauf, oben steht Weiß besser"></svg>' : ''}${zugListe(d.h.map(m => m.san), start(d.fens[0]), this.i, fehler)}
      ${d.fertig ? `<h3>Wendepunkte</h3>${top.length ? `<p>Versuch zuerst selbst, den besseren Zug zu finden.</p><ul class="liste">${top.map(([f, i]) => `<li><button data-t="suche" data-w="${i}"><span>${nr(i)}${de(d.h[i].san)}<br><small>${FARBE[d.h[i].color]} verliert ${f >= 900 ? 'entscheidend' : 'etwa ' + bauern(f) + ' Bauern'}</small></span><span class="stand">selbst finden</span></button></li>`).join('')}</ul>` : '<p>Keine groben Fehler gefunden.</p>'}` : ''}
      <div class="reihe"><button data-t="neu">Andere Partie</button><button data-t="kopie">PGN kopieren</button></div>`,
      {z:w => this.stelle(+w), suche:w => this.suche(+w), neu:() => { E.halt(); this.d = null; this.start(); }, kopie:(_, b) => { const c = new Chess(d.fens[0]); d.h.forEach(m => c.move(m.san)); for (const [a, v] of Object.entries(k)) if (v) c.setHeader(a, v); navigator.clipboard.writeText(c.pgn()).then(() => b.textContent = 'Kopiert', () => b.textContent = 'Kopieren nicht erlaubt'); }});
    const s = $('kurve'); if (s) {
      const W = s.clientWidth || 400, H = 110, x = i => i / (d.w.length - 1) * W, y = v => H/2 - Math.tanh(v / 400) * (H/2 - 6);
      s.setAttribute('viewBox', `0 0 ${W} ${H}`); s.innerHTML = `<path d="M0 ${H/2}${d.w.map((v, i) => `L${x(i)} ${y(v)}`).join('')}L${W} ${H/2}z" fill="var(--feld)"/><path d="M0 ${H/2}H${W}M${x(this.i)} 0V${H}" stroke="var(--ink)" fill="none"/>`;
      s.onclick = e => this.stelle(Math.round((e.clientX - s.getBoundingClientRect().left) / W * (d.w.length - 1)));
    }
  }
};

/* ---------- Eigene Fehler: Partien direkt im Browser holen oder aus einer Datei lesen, dann mit der Engine auswerten ---------- */
const DEUTSCH = {'Caro-Kann Defense':'Caro-Kann','Italian Game':'Italienisch','Giuoco Piano':'Italienisch','Two Knights':'Italienisch','Sicilian Defense':'Sizilianisch','Queens Pawn':'Damenbauernspiel','Scandinavian Defense':'Skandinavisch','Slav Defense':'Slawisch','Petrovs Defense':'Russisch','Russian Game':'Russisch','Philidor Defense':'Philidor','French Defense':'Französisch','Nimzowitsch Defense':'Nimzowitsch-Verteidigung','Kings Pawn':'Königsbauernspiel','Ruy Lopez':'Spanisch','English Opening':'Englisch','Scotch Game':'Schottisch','Owen':'Owen-Verteidigung','Four Knights Game':'Vierspringerspiel','Bishops Opening':'Läuferspiel','Vienna Game':'Wiener Partie','Kings Gambit':'Königsgambit','Queens Gambit Declined':'Abgelehntes Damengambit','Queens Gambit Accepted':'Angenommenes Damengambit','Queens Gambit':'Damengambit','Pirc Defense':'Pirc','Modern Defense':'Moderne Verteidigung','Alekhine':'Aljechin','Kings Indian Defense':'Königsindisch','Indian':'Indisch','Zukertort Opening':'Zukertort-Eröffnung','Three Knights Opening':'Dreispringerspiel','Center Game':'Mittelgambit','Dutch Defense':'Holländisch','Hungarian Opening':'Ungarische Eröffnung','Nimzo-Larsen Attack':'Larsen-Eröffnung','Benoni Defense':'Benoni','London System':'Londoner System'};
const familie = n => { const v = n.split(':')[0].split(',')[0].replace(/['’]/g, '').replace(/^Caro Kann/, 'Caro-Kann').trim(), t = Object.keys(DEUTSCH).filter(k => v.startsWith(k)).sort((a, b) => b.length - a.length)[0]; return t ? DEUTSCH[t] : v; };
const brettVon = fen => fen.split(' ').slice(0, 2).join(' ');
// Erkennungsstellung jeder Eröffnungslektion
const ERKENNEN = new Map(); for (const o of EROEFFNUNGEN) { const c = new Chess(); o.zuege.slice(0, o.ab).forEach(z => c.move(z.split('|')[0])); const k = o.seite + brettVon(c.fen()); ERKENNEN.set(k, [...(ERKENNEN.get(k) || []), o.id]); }
const HILFE_CC = 'https://support.chess.com/en/articles/8705305-how-do-i-get-a-pgn-of-my-game';
class Meldung extends Error {}
const hol = async (url, was, art = 'application/json') => {
  let r; try { r = await fetch(url, {headers:{Accept:art}, credentials:'omit', signal:AbortSignal.timeout(60000)}); } catch { throw new Meldung(`${was} ist gerade nicht erreichbar.`); }
  if (r.status === 404) throw new Meldung(`${was} kennt diesen Benutzernamen nicht.`);
  if (r.status === 429) throw new Meldung(`${was} bremst gerade. Warte eine Minute und versuch es dann noch einmal.`);
  if (!r.ok) throw new Meldung(`${was} antwortet mit einem Fehler (${r.status}).`);
  return r.text();
};
// Eine Partie aus PGN-Text: Züge, Köpfe und Spielernamen
const pgnTeile = t => t.replace(/\r/g, '').replace(/^\uFEFF/, '').split(/\n(?=\[Event )/).filter(x => /\[\w+ "/.test(x)).map(x => {
  const k = {}; for (const m of x.matchAll(/^\[(\w+) "(.*)"\]\s*$/gm)) k[m[1]] = m[2]; return {k, text:x};
});
const tempoOk = tc => { const m = /^(\d+)(?:\+(\d+))?$/.exec(tc || ''); return !m || +m[1] + 40 * (m[2] || 0) >= 180; }; // ohne Bullet
const Eigene = {stand:'', meldung:'', laeuft:false, holt:false, art:'alle', menge:25, a:null,
  alle() { return D.eigen; },
  // Erledigt ist, was gelöst oder aufgelöst wurde, auch wenn dieselbe Stellung mit gleichem Zug aus einer anderen Partie stammt. Das kommt nicht von selbst wieder
  neue() { const k = P().karten, l = this.alle(), stell = a => a.fen.split(' ').slice(0, 4).join(' ') + a.best, weg = new Set(l.filter(a => k['x:' + a.id]).map(stell)); return l.filter(a => !k['x:' + a.id] && !weg.has(stell(a))); },
  patzer() { const k = P().karten; return this.alle().filter(a => k['x:' + a.id] && !k['x:' + a.id].b); },
  nochmal:false,
  start() { this.a = null; this.naechste(); this.werte(); },
  // Nimmt neue Partien auf. Jede: {id, farbe, gegner, ms, erg (1, 0,5, 0 oder null), ero, sans}
  aufnehmen(l) {
    let neu = 0;
    for (const g of l) {
      if (g.sans.length < 16 || D.spiele[g.id] || !erlaubt(g.id)) continue;
      const c = new Chess(), da = new Set(); try { g.sans.slice(0, 20).forEach(s => { c.move(s); for (const id of ERKENNEN.get(g.farbe + brettVon(c.fen())) || []) da.add(id); }); } catch { continue; }
      D.spiele[g.id] = {ms:g.ms, f:g.farbe, r:g.erg, o:familie(g.ero || '').slice(0, 60), l:[...da]}; D.offen.push({id:g.id, zuege:g.sans.join(' '), farbe:g.farbe, gegner:g.gegner.slice(0, 30), ms:g.ms}); neu++;
    }
    D.offen.sort((x, y) => y.ms - x.ms); sichern(); return neu;
  },
  async lichess(name) {
    const t = await hol(`https://lichess.org/api/games/user/${encodeURIComponent(name)}?max=${this.menge}&perfType=blitz,rapid,classical,correspondence&opening=true`, 'Lichess', 'application/x-ndjson');
    return t.split('\n').filter(Boolean).map(z => JSON.parse(z)).filter(g => g.variant === 'standard' && !g.initialFen && !['created', 'started'].includes(g.status) && g.moves).map(g => {
      const w = g.players.white.user?.id === name.toLowerCase(), e = g.players[w ? 'black' : 'white'];
      return {id:'lichess-' + g.id, farbe:w ? 'w' : 'b', gegner:e.user?.name || 'Computer', ms:g.lastMoveAt || g.createdAt, erg:!g.winner ? .5 : (g.winner === 'white') === w ? 1 : 0, ero:g.opening?.name || '', sans:g.moves.split(' ')};
    });
  },
  async chesscom(name) {
    const monate = JSON.parse(await hol(`https://api.chess.com/pub/player/${encodeURIComponent(name.toLowerCase())}/games/archives`, 'Chess.com')).archives.reverse(), l = [];
    for (const m of monate.slice(0, 24)) { // ein Abruf nach dem anderen, das schont den Dienst
      if (l.length >= this.menge) break; if (!m.startsWith('https://api.chess.com/')) continue;
      const spiele = JSON.parse(await hol(m, 'Chess.com')).games.filter(g => g.rules === 'chess' && g.time_class !== 'bullet' && g.pgn);
      for (const g of spiele.reverse()) { const p = this.ausPgn(pgnTeile(g.pgn)[0], [name]); if (p) l.push(p); }
    }
    return l.slice(0, this.menge);
  },
  ausPgn(t, namen) {
    if (!t) return null; const {k} = t, ich = namen.map(n => n.toLowerCase()), w = ich.includes((k.White || '').toLowerCase());
    if (!w && !ich.includes((k.Black || '').toLowerCase())) return null;
    if (k.SetUp === '1' || k.FEN || (k.Variant && !/^standard$/i.test(k.Variant)) || !tempoOk(k.TimeControl)) return null;
    let sans; try { const c = new Chess(); c.loadPgn(t.text); sans = c.history(); } catch { return null; }
    const cc = /chess\.com\/(?:game\/)?(?:live|daily)(?:\/game)?\/(\d+)/.exec((k.Link || '') + ' ' + (k.Site || '')), li = /lichess\.org\/(\w{8})/.exec((k.Site || '') + ' ' + (k.GameId ? 'lichess.org/' + k.GameId : ''));
    const [y, mo, d] = (k.UTCDate || k.Date || '').split('.').map(Number), [h, mi, se] = (k.UTCTime || '').split(':').map(Number), ms = y && mo && d ? Date.UTC(y, mo - 1, d, h || 12, mi || 0, se || 0) : 0;
    let q = 0; for (const z of (k.Date || '') + k.White + k.Black + sans.join('')) q = (q * 31 + z.charCodeAt(0)) >>> 0;
    const ero = k.Opening || (/openings\/([^".?]+)/.exec(k.ECOUrl || '')?.[1] || '').replace(/-\d.*$/, '').replace(/-/g, ' ');
    return {id:cc ? 'chesscom-' + cc[1] : li ? 'lichess-' + li[1] : 'datei-' + q.toString(36), farbe:w ? 'w' : 'b', gegner:(w ? k.Black : k.White) || 'Gegner', ms, erg:k.Result === '1/2-1/2' ? .5 : k.Result === '1-0' ? +w : k.Result === '0-1' ? +!w : null, ero, sans};
  },
  async holen() {
    if (this.holt) return; const li = $('lichess').value.trim(), cc = $('chesscom').value.trim();
    if (li !== D.lichess || cc !== D.chesscom) { D.lichess = li.slice(0, 30); D.chesscom = cc.slice(0, 30); D.nz = Date.now(); sichern(); }
    if (!li && !cc) { this.meldung = 'Trag zuerst einen Benutzernamen ein.'; return this.tafel(); }
    this.holt = true; this.meldung = ''; this.ccHilfe = false; this.stand = 'Partien werden geholt …'; this.tafel(); const text = [];
    for (const [name, n, f] of [['Lichess', li, () => this.lichess(li)], ['Chess.com', cc, () => this.chesscom(cc)]]) if (n) try {
      const l = await f(), neu = this.aufnehmen(l); text.push(l.length ? `${name}: ${neu ? neu + (neu === 1 ? ' neue Partie' : ' neue Partien') : 'nichts Neues'}.` : `${name}: keine passenden Partien gefunden.`);
    } catch (e) { text.push(e instanceof Meldung ? e.message : `Die Antwort von ${name} war unlesbar.`); if (name === 'Chess.com') this.ccHilfe = true; }
    this.holt = false; this.stand = ''; this.meldung = text.join(' '); this.nachher();
  },
  async datei(f) {
    if (this.holt || M !== Eigene) return; if (f.size > 3e7) { this.meldung = 'Die Datei ist größer als 30 MB. Lade einen kürzeren Zeitraum.'; return this.tafel(); }
    // Schon Eingetipptes zählt auch ohne Klick auf „Partien holen“
    const li = $('lichess').value.trim(), cc = $('chesscom').value.trim(); if (li !== D.lichess || cc !== D.chesscom) { D.lichess = li.slice(0, 30); D.chesscom = cc.slice(0, 30); D.nz = Date.now(); sichern(); }
    const teile = pgnTeile(await f.text()), n = {}; for (const {k} of teile) for (const x of [k.White, k.Black]) if (x) n[x.toLowerCase()] = (n[x.toLowerCase()] || 0) + 1;
    let ich = [li, cc].filter(x => x && n[x.toLowerCase()]);
    if (!ich.length) { const r = Object.entries(n).sort((a, b) => b[1] - a[1]); if (r.length && r[0][1] > (r[1]?.[1] || 0)) ich = [r[0][0]]; } // wer in jeder Partie vorkommt
    if (!teile.length) this.meldung = 'In der Datei sind keine Partien im PGN-Format.';
    else if (!ich.length) this.meldung = 'Ich erkenne nicht, wer du in diesen Partien bist. Trag oben deinen Benutzernamen ein und wähle die Datei noch einmal.';
    else {
      const wann = t => (t.k.UTCDate || t.k.Date || '') + (t.k.UTCTime || ''), l = [];
      for (const t of teile.sort((a, b) => wann(b).localeCompare(wann(a)))) { if (l.length >= this.menge) break; const p = this.ausPgn(t, ich); if (p && !D.spiele[p.id]) l.push(p); }
      const neu = this.aufnehmen(l); this.meldung = neu ? `${neu} ${neu === 1 ? 'Partie' : 'Partien'} von „${ich.join('“ und „')}“ übernommen.` : 'In der Datei war nichts Neues.'; this.ccHilfe = false;
    }
    this.nachher();
  },
  nachher() { if (M !== Eigene) return; this.tafel(); this.werte(); },
  // Wertet offene Partien nacheinander aus, solange dieser Bereich offen ist
  async werte() {
    if (this.laeuft) return; this.laeuft = true;
    try {
      while (M === Eigene && D.offen.length) {
        const x = D.offen[0], d = D, n = D.offen.length; this.stand = n === 1 ? 'Die letzte Partie wird ausgewertet …' : `Auswertung läuft, noch ${n} Partien …`; this.standZeigen();
        if (!await this.pruefe(x) || d !== D) { if (d !== D) continue; await new Promise(r => setTimeout(r, 150)); continue; } // unterbrochen, zum Beispiel durch einen Bereichswechsel
        this.stand = ''; if (M === Eigene && !this.a && this.neue().length) this.naechste(); else if (M === Eigene && !$('konten')?.contains(document.activeElement)) this.tafel();
      }
    } catch { engineFehlt(); }
    this.stand = ''; this.laeuft = false; if (M === Eigene) this.standZeigen();
  },
  async pruefe(x) {
    const d = D, fertig = ph => { if (d !== D) return true; if (D.spiele[x.id]) D.spiele[x.id].ph = ph; D.offen = D.offen.filter(y => y.id !== x.id); sichern(); return true; };
    const c = new Chess(); try { x.zuege.split(' ').forEach(s => c.move(s)); } catch { return fertig([0, 0, 0, 0, 0, 0]); }
    const h = c.history({verbose:true}), kl = v => Math.max(-1000, Math.min(1000, v)), funde = [], ph = [0, 0, 0, 0, 0, 0];
    const wert = async (fen, ms) => { const g = new Chess(fen); if (g.isCheckmate()) return {s:-10000}; if (g.isGameOver()) return {s:0}; const r = await E.denk(fen, {ms}); return r && r.l[0] && {s:r.l[0].s, zug:r.zug}; };
    const wertVon = {p:1, n:3, b:3, r:5, q:9}, artVon = (m, a, b) => { const am = b.zug && new Chess(m.after).move(zug(b.zug)), bz = new Chess(m.before).move(zug(a.zug));
      return a.s > 9000 ? 'mattchance' : b.s > 9000 ? 'matt' : am && am.captured && wertVon[am.captured] >= 3 && b.s > 100 ? 'einsteller' : bz.captured || a.s > 150 ? 'chance' : 'stellung'; };
    let vor = null;
    for (let i = 0; i < h.length; i++) {
      const m = h[i]; if (!vor) { vor = await wert(m.before, 50); if (!vor) return false; }
      const nach = await wert(m.after, 50); if (!nach) return false;
      if (m.color === x.farbe) {
        const u = m.from + m.to + (m.promotion || ''), fig = m.before.split(' ')[0].replace(/[^nbrqNBRQ]/g, '').length, nr = +m.before.split(' ')[5], q = fig <= 6 ? 'n' : nr <= 12 ? 'e' : 'm', i0 = 'emn'.indexOf(q) * 2;
        ph[i0]++; const verlust = vor.zug === u ? 0 : kl(vor.s) + kl(nach.s);
        if (verlust >= 150 && vor.s > -500 && -nach.s < 500) {
          const a = await wert(m.before, 500), b = await wert(m.after, 500); if (!a || !b) return false; // zweite, längere Prüfung
          const d = kl(a.s) + kl(b.s); if (a.zug !== u && d >= 150) { ph[i0 + 1]++;
            if (a.s > -300 && -b.s < 400) funde.push({id:x.id + '-' + i, fen:m.before, vor:i ? h[i-1].from + h[i-1].to : '', san:m.san, u, best:a.zug, s:kl(a.s), d, art:artVon(m, a, b), nr, ph:q, geg:x.gegner || 'Gegner', dat:x.ms ? new Date(x.ms).toISOString().slice(0, 10) : '', z:(x.ms || 0) + i}); }
        }
      }
      vor = nach;
    }
    if (d !== D) return true;
    const da = new Set(D.eigen.map(y => y.id)); D.eigen = [...funde.sort((a, b) => b.d - a.d).slice(0, 5).filter(y => !da.has(y.id)), ...D.eigen].sort((a, b) => b.z - a.z).slice(0, EIGEN_MAX);
    return fertig(ph);
  },
  naechste() {
    const passt = a => this.art === 'alle' || a.art === this.art, voll = this.nochmal ? this.patzer() : this.neue(), l = voll.filter(passt), rest = l.filter(a => a.id !== this.a?.id);
    const a = this.a = rest[Math.random() * Math.min(30, rest.length) | 0] || l[0] || null; // zuerst die neuesten Partien
    if (!a) {
      const da = this.alle().length, war = this.nochmal; this.nochmal = false; this.zu = true; B.zeige(undefined, {sicht:'w', darf:''});
      lage(!da ? 'Lade deine Partien, dann entstehen hier Aufgaben' : war ? 'Alle Wiederholungen geschafft' : this.art !== 'alle' && this.neue().length ? 'Zu diesem Thema ist alles erledigt' : 'Alle Aufgaben erledigt');
      sag('', '', da ? 'Lade weitere Partien, dann kommen neue Aufgaben dazu.' : ''); knoepfe([war && this.neue().length && ['Weiter mit neuen Aufgaben', () => { this.art = 'alle'; this.naechste(); }, 1]]); return this.tafel();
    }
    this.sauber = true; this.zu = false; const c = a.fen.split(' ')[1];
    B.zeige(a.fen, {sicht:c, darf:c, beiZug:m => this.zug(m)}); if (a.vor) { B.letzter = [a.vor.slice(0,2), a.vor.slice(2,4)]; B.mal(); }
    lage(`Gegen ${a.geg}, Zug ${a.nr}: Du hast ${de(a.san)} gespielt. Was war besser?`); sag(); this.leiste(); this.tafel();
  },
  leiste() { knoepfe(this.zu ? [['Nächste Aufgabe', () => this.naechste(), 1], ausspielen(this.a.fen.split(' ')[1], 'Eigene Partie')] : [['Tipp', () => { this.sauber = false; B.marken = [this.a.best.slice(0,2)]; B.mal(); sag('', '', 'Diese Figur sollte ziehen.'); }], ['Lösung zeigen', () => { this.sauber = false; this.ende(null); }], ['Andere Aufgabe', () => this.naechste()]]); },
  async zug(m) {
    const a = this.a, u = m.from + m.to + (m.promotion || ''); B.darf = ''; B.mal();
    if (u === a.best || B.spiel.isCheckmate()) return this.ende(m);
    let d = 999, r = null; const f = B.spiel.fen();
    if (u !== a.u) { sag('', '', 'Die Engine prüft deinen Zug …'); try { if (B.spiel.isGameOver()) d = a.s; else { r = await E.denk(f, {ms:700}); if (!r || M !== Eigene || a !== this.a || this.zu || B.spiel.fen() !== f) return; d = a.s + Math.max(-1000, Math.min(1000, r.l[0].s)); } } catch { return engineFehlt(); } }
    if (d < 50) return this.ende(m);
    this.sauber = false; if (r) pfeile([[r.zug, ROT]]);
    sag('schlecht', u === a.u ? de(m.san) + ' war der Zug aus der Partie.' : de(m.san) + ' löst es nicht.', r ? `Der Gegner antwortet ${de(new Chess(f).move(zug(r.zug)).san)}.` : 'Such weiter.');
    spaeter(() => { if (M !== Eigene || a !== this.a || this.zu) return; B.zurueck(); B.darf = B.spiel.turn(); B.mal(); }, 1600);
  },
  ende(m) {
    const a = this.a; clearTimeout(uhr); this.zu = true; const best = de(new Chess(a.fen).move(zug(a.best)).san);
    if (!m) B.zeige(a.fen, {darf:''}); B.darf = ''; B.mal(); if (!m) pfeile([[a.u, ROT], [a.best, GRUEN]]);
    merke('x:' + a.id, this.sauber, 'x'); lage(`${best} war der beste Zug`);
    sag('gut', m ? de(m.san) + (de(m.san) === best ? ' ist richtig!' : ' ist auch gut.') : 'Grün ist der bessere Zug.', `${de(a.san)} kostete ${a.d >= 900 ? 'die Partie' : 'etwa ' + bauern(a.d) + ' Bauern'}.`); this.leiste(); this.tafel();
  },
  bilanz() {
    const g = Object.values(D.spiele), r = g.filter(x => x.ph && x.ph[0] + x.ph[2] + x.ph[4]); if (!r.length) return null;
    const phase = Object.fromEntries(['e', 'm', 'n'].map((q, i) => [q, [r.reduce((s, x) => s + x.ph[2 * i], 0), r.reduce((s, x) => s + x.ph[2 * i + 1], 0)]]));
    const pr = l => Math.round(l.reduce((s, x) => s + x.r, 0) / l.length * 100), ero = {}, schnitt = {};
    for (const c of 'wb') { const l = g.filter(x => x.f === c && x.r !== null), m = {}; for (const x of l) if (x.o) (m[x.o] = m[x.o] || []).push(x); schnitt[c] = l.length ? pr(l) : 0; ero[c] = Object.entries(m).filter(x => x[1].length >= 3).map(([n, v]) => [n, v.length, pr(v)]).sort((a, b) => b[1] - a[1]).slice(0, 8); }
    return {n:r.length, phase, ero, schnitt};
  },
  standZeigen() { const el = $('stand'); if (!el) return; el.hidden = !this.stand; el.textContent = this.stand ? this.stand + ' Lass diesen Bereich dafür offen, du kannst schon üben.' : ''; },
  // Der Browser darf Chess.com nicht abrufen: die Monatsdateien lassen sich dort trotzdem von Hand laden
  ccLinks() { const d = new Date(), n = encodeURIComponent(D.chesscom.toLowerCase()); return [0, 1, 2].map(i => { const t = new Date(d.getFullYear(), d.getMonth() - i, 1), m = String(t.getMonth() + 1).padStart(2, '0'); return `<a href="https://api.chess.com/pub/player/${n}/games/${t.getFullYear()}/${m}/pgn" target="_blank" rel="noreferrer">${t.toLocaleDateString('de-DE', {month:'long', year:'numeric'})}</a>`; }).join(', '); },
  tafel() {
    const l = this.alle(), b = this.bilanz(), k = P().karten, neu = this.neue().length, patzer = this.patzer().length, alt = {li:$('lichess')?.value, cc:$('chesscom')?.value, offen:$('konten')?.open};
    const arten = Object.keys(ART).filter(a => a === 'alle' || l.some(x => x.art === a)), zahl = v => v.toLocaleString('de-DE', {maximumFractionDigits:1});
    const rate = b ? Object.fromEntries(Object.entries(b.phase).map(([q, [z, f]]) => [q, z ? f / z * 100 : 0])) : null, max = rate ? Math.max(.1, ...Object.values(rate)) : 1;
    const da = Object.keys(D.spiele).length;
    tafel(`<h2>Eigene Fehler</h2>${l.length ? `<p>${l.length} Aufgaben aus deinen Partien, davon ${neu} noch neu. Jede zeigt eine Stellung, in der du einen klar besseren Zug hattest. Was du erledigt hast, kommt nicht wieder.</p>${patzer || this.nochmal ? `<div class="reihe"><button data-t="nochmal">${this.nochmal ? 'Zurück zu neuen Aufgaben' : `Nicht geschaffte wiederholen (${patzer})`}</button></div>` : ''}` : `<p>${b && !D.offen.length ? 'In den bisherigen Partien war kein grober Fehler.' : 'Aus deinen Fehlern werden Aufgaben. Gib an, wo du spielst, und die Schach-Engine sucht in deinen Partien nach verpassten Zügen.'}</p>`}
      <p class="merk" id="stand" role="status" hidden></p>
      ${arten.length > 2 ? `<h3>Was möchtest du üben?</h3><div class="wahl-r">${arten.map(a => `<button data-t="art" data-w="${a}" aria-pressed="${this.art === a}">${ART[a]}</button>`).join('')}</div>` : ''}
      <details id="konten" ${alt.offen ?? !da ? 'open' : ''}><summary>Partien laden</summary>
        <label for="lichess">Benutzername bei Lichess</label><input id="lichess" maxlength="30" autocomplete="off" autocapitalize="none" spellcheck="false" value="${esc(alt.li ?? D.lichess)}">
        <label for="chesscom">Benutzername bei Chess.com</label><input id="chesscom" maxlength="30" autocomplete="off" autocapitalize="none" spellcheck="false" value="${esc(alt.cc ?? D.chesscom)}">
        <label for="menge">Wie viele Partien</label><select id="menge" data-c="menge">${[10, 25, 50, 100, 200].map(n => `<option value="${n}" ${this.menge === n ? 'selected' : ''}>die letzten ${n}</option>`).join('')}</select>
        <div class="reihe"><button class="voll" data-t="holen" ${this.holt ? 'disabled' : ''}>Partien holen</button><button data-t="waehlen" ${this.holt ? 'disabled' : ''}>PGN-Datei wählen</button></div>
        ${this.meldung ? `<p role="status"><b>${esc(this.meldung)}</b></p>` : ''}
        ${this.ccHilfe ? `<p>So geht es bei Chess.com von Hand: Lade einen Monat als Datei (${this.ccLinks()}) und öffne sie hier mit „PGN-Datei wählen“. Oder wähle Partien in deinem Partieverlauf aus, <a href="${HILFE_CC}" target="_blank" rel="noreferrer">so beschreibt es Chess.com</a>.</p>` : ''}
        <p class="leise">Dein Browser fragt direkt bei Lichess und Chess.com nach deinen öffentlichen Partien. Sie bleiben in diesem Browser. Bulletpartien und Schachvarianten werden übersprungen.</p></details>
      ${b ? `<h3>Fehler je 100 Züge</h3>${Object.entries(PHASE).map(([q, t]) => `<p class="phase"><span>${t}</span><b style="width:${rate[q] / max * 100}%"></b><span>${zahl(rate[q])}</span></p>`).join('')}
        <p class="leise">Aus ${b.n} ausgewerteten ${b.n === 1 ? 'Partie' : 'Partien'}. Gezählt sind Züge, die mindestens 1,5 Bauern kosten, solange die Partie noch offen war.</p>
        ${['w', 'b'].filter(c => b.ero[c].length).map(c => `<h3>Deine Eröffnungen mit ${FARBE[c]}</h3><div class="ero"><b>Eröffnung</b><b>Partien</b><b>Punkte</b>${b.ero[c].map(e => `<span>${esc(e[0])}</span><span>${e[1]}</span><span class="${e[1] >= 10 && e[2] < b.schnitt[c] - 5 ? 'tief' : ''}">${e[2]} %</span>`).join('')}</div>`).join('')}
        ${b.ero.w.length + b.ero.b.length ? `<p class="leise">Punkte: Sieg zählt ganz, Remis halb. Bei wenigen Partien sagt die Zahl kaum etwas. Rot steht deshalb nur, was ab zehn Partien mindestens 6 Prozentpunkte unter deinem Schnitt mit dieser Farbe liegt.</p>` : ''}` : ''}`,
      {art:w => { this.art = w; this.naechste(); }, nochmal:() => { this.nochmal = !this.nochmal; this.art = 'alle'; this.naechste(); }, holen:() => this.holen(), waehlen:() => dateiWahl('.pgn,application/x-chess-pgn,text/plain', f => this.datei(f)), menge:w => { this.menge = +w; }});
    this.standZeigen();
  }
};

/* ---------- Bereiche ---------- */
const MODI = {heute:Heute, taktik:Taktik, eigene:Eigene, eroeffnung:Eroeffnung, strategie:Strategie, endspiel:Endspiel, spielen:Spielen, auswerten:Auswerten};
let M;
const hoch = () => scrollTo({top:0, behavior:matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth'});
function geh() {
  const h = location.hash.slice(1), n = MODI[h] ? h : 'heute'; clearTimeout(uhr); E.halt(); $('wandel').hidden = true;
  M = MODI[n]; document.querySelectorAll('nav a').forEach(a => { if (a.hash === '#' + n) { a.setAttribute('aria-current', 'page'); a.parentNode.scrollLeft = a.offsetLeft - a.parentNode.offsetLeft - 60; } else a.removeAttribute('aria-current'); });
  scrollTo(0, 0); M.start();
}
function profilZeigen() { $('wer').textContent = P().name; }
addEventListener('hashchange', geh);
addEventListener('keydown', e => { if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return; const d = {ArrowLeft:-1, ArrowRight:1}[e.key]; if (!d) return; if (M === Auswerten && Auswerten.d) Auswerten.stelle(Auswerten.i + d); else if (M === Eroeffnung && !Eroeffnung.ueben) Eroeffnung.ansehen(Eroeffnung.i + d); });
profilZeigen(); geh();
}
