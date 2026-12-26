{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const mila = n => Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g, '.');
const euro = n => { const [i, d] = n.toFixed(2).split('.'); return i.replace(/\B(?=(\d{3})+$)/g, '.') + (d === '00' ? '' : ',' + d) + '\u00a0€'; };
const prod = id => P.find(p => p.id === id), calmo = matchMedia('(prefers-reduced-motion:reduce)');
const conta = (f, q) => `${q} ${f.u[q === 1 ? 0 : 1]} da ${f.t}`;
const DIM = {};                       // larghezza/altezza delle foto, letta quando arrivano
const pezzo = (p, f, h, extra = '') => `<span class="pz${extra}" style="--a:${f.a};${h ? `height:${h}` : ''}"><img src="foto/${f.foto}.webp" alt="" loading="lazy" decoding="async">${p.tag ? `<b class="tag" style="--c:${p.tag}">${esc(p.n)}</b>` : ''}</span>`;

/* ---------- carrello */
let C = new Map();
try { C = new Map(JSON.parse(localStorage.getItem('sg-carrello') || '[]').filter(x => P.some(p => p.f.some(f => f.v === x[0])))); } catch {}
const trova = v => { for (const p of P) for (const f of p.f) if (f.v === v) return [p, f]; };
const tieni = () => { try { localStorage.setItem('sg-carrello', JSON.stringify([...C])); } catch {} const n = [...C.values()].reduce((a, b) => a + b, 0); $('#quanti').textContent = n; $('#apri-carrello').setAttribute('aria-label', `Carrello, ${n} ${n === 1 ? 'pezzo' : 'pezzi'}`); };
const metti = (v, q = 1) => { C.set(v, (C.get(v) || 0) + q); tieni(); const b = $('#apri-carrello'); b.classList.remove('su'); void b.offsetWidth; b.classList.add('su'); };
const fatto = b => { const t = b.dataset.t ||= b.textContent; b.textContent = 'Aggiunto'; clearTimeout(b._t); b._t = setTimeout(() => b.textContent = t, 1400); };
const disegnaCarrello = () => {
  const R = [...C].map(([v, q]) => [...trova(v), q]), tot = R.reduce((a, [, f, q]) => a + f.p * q, 0);
  $('#carrello-corpo').innerHTML = `<h2 id="c-tit">Carrello</h2>` + (R.length ? `<div class="voci-c">${R.map(([p, f, q]) => `<div class="voce" data-v="${f.v}"><span class="im"><img src="foto/${f.foto}.webp" alt=""></span><p><b>${esc(p.n)}</b>${esc(f.t)}, ${euro(f.p)}</p><b>${euro(f.p * q)}</b><span class="passo"><button data-d="-1" aria-label="Uno in meno di ${esc(p.n)}">−</button><b>${q}</b><button data-d="1" aria-label="Uno in più di ${esc(p.n)}">+</button></span></div>`).join('')}</div>
    <div class="cassa"><p class="tot"><span>Totale</span><b>${euro(tot)}</b></p><a class="forte" href="https://startergreen.it/cart/${R.map(([, f, q]) => f.v + ':' + q).join(',')}" target="_blank" rel="noopener">Vai alla cassa</a><p>Si apre il carrello di startergreen.it, già pieno. La spedizione la vedi lì.</p></div>`
    : `<div class="vuoto"><p>Ancora niente. Parti dai metri del tuo prato: il calcolatore ti dice quanto seme serve.</p></div>`);
};
$('#apri-carrello').onclick = () => { disegnaCarrello(); $('#carrello').showModal(); };
$('#carrello').addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (!b) return; const v = +b.closest('.voce').dataset.v, d = b.dataset.d, q = (C.get(v) || 0) + +d; q > 0 ? C.set(v, q) : C.delete(v); tieni(); disegnaCarrello(); ($(`.voce[data-v="${v}"] [data-d="${d}"]`) || $('#carrello .chiudi')).focus(); });
$$('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d || e.target.closest('.chiudi')) d.close(); }));

/* ---------- quante confezioni servono: la combinazione che costa meno */
const serve = (mq, campo) => mq - (campo ? mq * .05 : Math.min(mq * .08, 20));   // la resa è «circa»: non si aggiunge un sacco intero per pochi metri
const pacchi = (p, mq) => {
  const F = p.f.filter(f => f.mq && !f.finito).sort((a, b) => b.mq - a.mq), tot0 = serve(mq, p.cat === 'campi'); let meglio = null;
  const prova = (i, resta, righe, tot) => {
    if (meglio && tot >= meglio.tot) return;
    if (resta <= 0) { meglio = { righe: righe.filter(r => r[1]), tot }; return; }
    if (i >= F.length) return;
    const f = F[i], mx = Math.ceil(resta / f.mq);
    for (let q = i === F.length - 1 ? mx : Math.max(0, mx - 1); q <= mx; q++) prova(i + 1, resta - q * f.mq, [...righe, [f, q]], tot + q * f.p);
  };
  prova(0, tot0, [], 0); return meglio && { p, ...meglio, copre: meglio.righe.reduce((a, [f, q]) => a + f.mq * q, 0) };
};
const meno = (ids, mq) => ids.map(i => pacchi(prod(i), mq)).filter(Boolean).sort((a, b) => a.tot - b.tot)[0];

/* ---------- il calcolatore */
$('#come').innerHTML = COME.map((c, i) => `<label><input type="radio" name="come" value="${c.id}"${i ? '' : ' checked'}><span>${esc(c.t)}</span></label>`).join('');
let come = COME[0], mq = 300, scelta = null, concime = null;
const campo = () => come.campo ? [500, 30000] : [20, 3000];
const tondo = n => { const p = n < 100 ? 5 : n < 500 ? 10 : n < 2000 ? 50 : n < 10000 ? 100 : 500; return Math.round(n / p) * p; };
const daPos = x => { const [a, b] = campo(); return tondo(a * (b / a) ** (x / 200)); }, aPos = n => { const [a, b] = campo(); return Math.round(200 * Math.log(n / a) / Math.log(b / a)); };
const erba = (() => {
  const cv = $('#erba'), g = cv.getContext('2d'); let W = 0, H = 46, fili = [];
  const misura = () => { const d = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647; fili = Array.from({ length: Math.round(W / 2.3) }, (_, i) => [i * 2.3 + r() * 2, 24 + r() * 19, (r() - .5) * 13, 2.4 + r() * 1.8, ['#5fae3a', '#86c83f', '#3f9440', '#a6d64a'][Math.floor(r() * 4)], 6 + r() * 4]); };
  const disegna = x => { g.clearRect(0, 0, W, H); for (const [a, alto, piega, sp, c, corto] of fili) { const h = a < x ? corto : alto, k = a < x ? .3 : 1; g.fillStyle = c; g.beginPath(); g.moveTo(a - sp / 2, H); g.quadraticCurveTo(a - sp / 4 + piega * k * .2, H - h * .6, a + piega * k, H - h); g.quadraticCurveTo(a + sp / 2 + piega * k * .3, H - h * .5, a + sp / 2, H); g.fill(); } };
  return { misura, disegna, larga: () => W };
})();
const posizione = () => { const t = aPos(mq) / 200, W = erba.larga(), x = t * (W - 74); $('#tosa').style.transform = `translateX(${x}px)`; erba.disegna(x + 52); };
let primaFila = '';
const fila = () => {
  const box = $('#fila'), W = box.clientWidth, H = box.clientHeight; if (!W) return;
  const MAX = W < 420 ? 7 : 10, tutti = r => r.flatMap(([f, q]) => Array(Math.min(q, MAX)).fill(f)), c = concime ? tutti(concime.righe).slice(0, 3) : [];
  const mostra = [...tutti(scelta.righe).slice(0, MAX - c.length), ...c], alto = Math.min(H * .84, 420), pr = f => (P.find(p => p.f.includes(f)));
  const larghi = mostra.map(f => alto * f.a * (DIM[f.foto] || .62)), tot = larghi.reduce((a, b) => a + b, 0), sopra = mostra.length > 1 ? Math.max(-6, (tot - W * .97) / (mostra.length - 1)) : 0;
  const chiave = mostra.map(f => f.v), prima = primaFila.split(',');
  box.innerHTML = mostra.map((f, i) => pezzo(pr(f), f, (alto * f.a).toFixed(0) + 'px', chiave[i] + '' === prima[i] ? '' : ' nuovo')).join('');
  $$('.pz', box).forEach((e, i) => { if (i) e.style.marginLeft = -sopra + 'px'; const im = $('img', e); im.loading = 'eager'; if (!DIM[mostra[i].foto]) im.onload = () => { DIM[mostra[i].foto] = im.naturalWidth / im.naturalHeight; clearTimeout(fila.t); fila.t = setTimeout(fila, 30); }; });
  primaFila = chiave.join(',');
};
const calcola = () => {
  scelta = meno(come.p, mq); concime = null;
  const conc = !come.campo && !come.solo && meno(['turf4', 'turftime'], mq);
  $('#r-conc-box').hidden = !conc;
  if (conc) { $('#r-conc-t').textContent = `Aggiungi il concime: ${conc.righe.map(([f, q]) => `${conta(f, q)} di ${conc.p.n}`).join(' e ')}, ${euro(conc.tot)}`; if ($('#r-conc').checked) concime = conc; }
  $('#mq-n').textContent = mq >= 10000 ? (mq / 10000).toString().replace('.', ',') : mila(mq); $('#mq-u').textContent = mq >= 10000 ? (mq === 10000 ? 'ettaro' : 'ettari') : 'metri quadri';
  $('#mq').setAttribute('aria-valuetext', `${mila(mq)} metri quadri`);
  $('#r-nome').textContent = scelta.p.n;
  $('#r-quanti').textContent = `${scelta.righe.map(([f, q]) => conta(f, q)).join(' e ')}, per circa ${mila(scelta.copre)} mq`;
  $('#r-perche').textContent = come.r[scelta.p.id];
  $('#r-prezzo').textContent = euro(scelta.tot + (concime ? concime.tot : 0));
  const m = (scelta.tot + (concime ? concime.tot : 0)) / mq; $('#r-mq').textContent = m < .1 ? `${(m * 100).toFixed(1).replace('.', ',')} centesimi al mq` : `${m.toFixed(2).replace('.', ',')}\u00a0€ al mq`;
  posizione(); fila();
};
$('#mq').oninput = e => { mq = daPos(+e.target.value); calcola(); };
$('#come').onchange = e => { const era = come.campo; come = COME.find(c => c.id === e.target.value); if (!!era !== !!come.campo) mq = come.campo ? 5000 : 300; $('#mq').value = aPos(mq); calcola(); e.target.parentNode.scrollIntoView({ block: 'nearest', inline: 'center', behavior: calmo.matches ? 'auto' : 'smooth' }); };
$('#r-conc').onchange = calcola;
$('#r-metti').onclick = e => { [...scelta.righe, ...(concime ? concime.righe : [])].forEach(([f, q]) => metti(f.v, q)); fatto(e.currentTarget); };
new ResizeObserver(() => { erba.misura(); posizione(); fila(); }).observe($('.eroe'));

/* ---------- gli scaffali */
const offerta = p => p.f.some(f => f.c);
const gruppo = p => {
  const F = [...p.f].filter(f => !f.nota).sort((a, b) => b.a - a.a), k = F.length > 2 ? .9 : 1;
  return `<span class="gruppo">${F.map((f, i) => pezzo(p, f, `calc(var(--alto)*${(f.a * k).toFixed(3)})`).replace('style="', `style="z-index:${i + 1};${i ? `margin-left:calc(var(--alto)*${-(i === 1 && F.length > 2 ? .2 : .13)});` : ''}`)).join('')}</span>`;
};
const scheda = p => {
  const multi = p.f.length > 1, f = p.f.reduce((a, b) => b.p < a.p ? b : a);
  return `<article class="prod${offerta(p) ? ' offerta' : ''}" data-id="${p.id}"><div class="parete">${gruppo(p)}</div>
    <div class="eti"><h3><button data-apri="${p.id}">${esc(p.n)}</button></h3><p class="per">${esc(p.per)}</p>
    <div class="sotto"><p class="prezzo${f.c ? ' giu' : ''}">${multi ? `<small>${p.f.length} formati${offerta(p) && !f.c ? ` (${p.f.find(x => x.c).t} in offerta)` : ''}, da</small>` : f.c ? `<small>${esc(f.t)}, prima <s style="display:inline">${euro(f.c)}</s></small>` : `<small>${esc(f.t)}</small>`}${euro(f.p)}</p><button class="piu" ${multi ? `data-apri="${p.id}">Scegli` : `data-metti="${f.v}" aria-label="Aggiungi ${esc(p.n)} al carrello">Aggiungi`}</button></div></div></article>`;
};
const CONSIGLI = {
  semi: '<p>Indeciso tra due semi? Guarda quale nasce prima e quanto costa al metro.<br><a href="#confronto">Confronta i semi</a></p>',
  campi: '<p>Hai degli ettari da seminare? Chiama: il prezzo si fa sulla quantità.<br><a href="tel:+390543767231">0543 767231</a></p>',
  concimi: '<p>Per il prato la regola è 30 grammi al metro. Un sacco da 25 kg fa circa 1.000 metri quadri.</p>',
  cura: '<p>Non sai che malattia è? Fai una foto al prato e mandacela.<br><a href="mailto:info@startergreen.it">info@startergreen.it</a></p>'
};
const FILTRI = [['tutti', 'Tutti'], ...REPARTI.map(r => [r.id, r.t]), ['offerte', 'In offerta']];
let filtro = 'tutti';
$('#chips').innerHTML = FILTRI.map(([i, t]) => `<button data-f="${i}" aria-pressed="${i === filtro}">${t}</button>`).join('');
$('#reparti').innerHTML = REPARTI.map(r => `<section class="reparto" id="${r.id}"><header><h2>${r.t}</h2><p>${r.s}</p></header><div class="scaffale">${P.filter(p => p.cat === r.id).map(scheda).join('')}<div class="consiglio" hidden><div class="parete">${CONSIGLI[r.id]}</div></div></div></section>`).join('');
const pari = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const testoDi = p => pari([p.n, p.per, p.testo, REPARTI.find(r => r.id === p.cat).t, ...p.f.map(f => f.t), ...p.fatti.flat()].join(' '));
const INDICE = new Map(P.map(p => [p.id, testoDi(p)]));
const filtra = () => {
  const q = pari($('#cerca').value).trim().split(/\s+/).filter(Boolean); let n = 0;
  $$('.prod').forEach(a => { const p = prod(a.dataset.id), si = (filtro === 'tutti' || (filtro === 'offerte' ? offerta(p) : p.cat === filtro)) && q.every(w => INDICE.get(p.id).includes(w.length > 4 ? w.slice(0, -1) : w)); a.hidden = !si; n += si; });
  $$('.reparto').forEach(r => r.hidden = !$('.prod:not([hidden])', r));
  $('#niente').hidden = !!n; $('#niente').textContent = n ? '' : 'Nessun prodotto con queste parole. Prova con «ombra», «muschio» o «cavalli», oppure chiama lo 0543 767231.';
  completa();
};
/* l'ultimo ripiano arriva sempre fino in fondo */
const completa = () => $$('.scaffale').forEach(s => { const c = $('.consiglio', s), k = getComputedStyle(s).gridTemplateColumns.split(' ').length, n = $$('.prod:not([hidden])', s).length, r = (k - n % k) % k; c.hidden = !r; c.style.gridColumn = 'span ' + (r || 1); });
$('#chips').onclick = e => { const b = e.target.closest('[data-f]'); if (!b) return; filtro = b.dataset.f; $$('#chips button').forEach(x => x.setAttribute('aria-pressed', x === b)); filtra(); };
$('#cerca').oninput = filtra;
$$('.cima nav a').forEach(a => a.addEventListener('click', () => { if (filtro !== 'tutti' || $('#cerca').value) { filtro = 'tutti'; $('#cerca').value = ''; $$('#chips button').forEach(x => x.setAttribute('aria-pressed', x.dataset.f === 'tutti')); filtra(); } }));
new ResizeObserver(completa).observe($('#reparti'));
document.addEventListener('click', e => { const a = e.target.closest('[data-apri]'), m = e.target.closest('[data-metti]'); if (m) { metti(+m.dataset.metti); fatto(m); } else if (a) apri(a.dataset.apri); });

/* ---------- la scheda del prodotto */
const apri = (id, k) => {
  const p = prod(id); let i = k ?? Math.max(0, p.f.findIndex(f => !f.finito)), q = 1, metri = '';
  const corpo = $('#scheda-corpo');
  const disegna = () => {
    const f = p.f[i];
    corpo.innerHTML = `<div class="s-griglia"><div class="s-foto">${pezzo(p, f)}</div><div class="s-dati">
      <h2 id="s-nome">${esc(p.n)}</h2><p class="per">${esc(p.per)}</p>
      ${p.f.length > 1 ? `<div class="formati" role="group" aria-label="Formato">${p.f.map((x, j) => `<button data-i="${j}" aria-pressed="${j === i}">${esc(x.t)}<small>${x.finito ? 'esaurito' : euro(x.p)}</small></button>`).join('')}</div>` : ''}
      <p class="s-prezzo${f.c ? ' off' : ''}">${euro(f.p)}${f.c ? `<s>${euro(f.c)}</s>` : ''}</p><p>${esc(f.u[0][0].toUpperCase() + f.u[0].slice(1))} da ${esc(f.t)}${f.mq ? `, circa ${mila(f.mq)} mq` : ''}. ${f.nota ? esc(f.nota) : ''}</p>
      ${f.mq && !f.finito ? `<label class="metriq">Quanti metri quadri hai? <input type="number" id="s-mq" min="1" max="99999" inputmode="numeric" value="${metri}"> <span id="s-serve" aria-live="polite"></span></label>` : ''}
      <div class="compra">${f.finito ? '<a class="forte" href="tel:+390543767231">Esaurito: chiedi quando torna</a>' : `<span class="passo"><button data-q="-1" aria-label="Uno in meno">−</button><b id="s-q">${q}</b><button data-q="1" aria-label="Uno in più">+</button></span><button class="forte" id="s-metti"></button>`}</div>
      <p class="storia">${esc(p.testo)}</p>
      <dl class="fatti">${p.fatti.map(x => `<div><dt>${esc(x[0])}</dt><dd>${esc(x[1])}</dd></div>`).join('')}</dl>
      ${p.bio ? `<p class="bio">${BIOCIDA}</p>` : ''}</div></div>`;
    conto();
  };
  const conto = () => { const b = $('#s-metti'); if (b) { b.textContent = `Metti nel carrello, ${euro(p.f[i].p * q)}`; delete b.dataset.t; $('#s-q').textContent = q; } };
  corpo.onclick = e => {
    const a = e.target.closest('[data-i]'), d = e.target.closest('[data-q]');
    if (a) { i = +a.dataset.i; q = 1; metri = ''; disegna(); $(`[data-i="${i}"]`, corpo).focus(); }
    if (d) { q = Math.max(1, q + +d.dataset.q); conto(); }
    if (e.target.id === 's-metti') { metti(p.f[i].v, q); fatto(e.target); }
  };
  corpo.oninput = e => { if (e.target.id !== 's-mq') return; metri = e.target.value; const m = +metri, f = p.f[i]; if (m > 0) { q = Math.max(1, Math.ceil(serve(m, p.cat === 'campi') / f.mq)); $('#s-serve').textContent = `${q === 1 ? 'Ne basta' : 'Ne servono'} ${q}`; } else $('#s-serve').textContent = ''; conto(); };
  disegna(); $('#scheda').showModal(); $('.s-dati').scrollTop = 0; $('.s-griglia').scrollTop = 0;
};

/* ---------- chi nasce prima */
{
  const FINO = 14, L = P.filter(p => p.giorni).sort((a, b) => a.giorni[0] - b.giorni[0] || a.giorni[1] - b.giorni[1]);
  $('#gara').innerHTML = `<div class="riga capo"><span>Seme</span><span class="asse"><span>oggi</span><span>una settimana</span><span>due</span></span><span>Taglio</span><span>Al mq</span></div>` + L.map(p => { const f = p.f[p.f.length - 1], x = n => (n / FINO * 100).toFixed(1) + '%';
    return `<button class="riga" data-apri="${p.id}"><b>${esc(p.n)}</b><span class="corsa" style="--da:${x(p.giorni[0])};--a:${x(p.giorni[1])}"><i></i><em${p.giorni[1] > 10 ? ' class="sx"' : ''}>${p.giorni[0]}-${p.giorni[1]} giorni</em></span><span class="tg">${esc(p.taglio)}</span><span class="cm">${(f.p / f.mq).toFixed(2).replace('.', ',')}\u00a0€</span></button>`; }).join('');
}

/* ---------- kit */
{
  const S = []; const V = KIT.map(([id, i]) => { const p = prod(id); return { p, f: p.f[i] }; });
  $('#kit-scelte').innerHTML = V.map((x, i) => `<button data-k="${i}" aria-pressed="false">${esc(x.p.n)}${x.p.f.length > 1 ? ' ' + esc(x.f.t) : ''}</button>`).join('');
  $('#kit-posti').innerHTML = '<div class="posto" data-n="1"></div><div class="posto" data-n="2"></div><div class="posto" data-n="3"></div>';
  const kit = () => {
    $$('#kit-scelte button').forEach((b, i) => b.setAttribute('aria-pressed', S.includes(i)));
    $$('.posto').forEach((e, j) => { const x = V[S[j]], id = x ? x.p.id : ''; if (e.dataset.id !== id) { e.dataset.id = id; e.innerHTML = x ? pezzo(x.p, x.f) : ''; } });
    const t = S.reduce((a, i) => a + V[i].f.p, 0), m = 3 - S.length;
    $('#kit-tot').innerHTML = m ? (m === 3 ? 'Il prezzo compare qui.' : `Ancora ${m === 1 ? 'uno' : 'due'}.`) : `<b>${euro(Math.round(t * 70) / 100)}</b> invece di <s>${euro(t)}</s>`;
  };
  $('#kit-scelte').onclick = e => { const b = e.target.closest('[data-k]'); if (!b) return; const i = +b.dataset.k, j = S.indexOf(i); if (j >= 0) S.splice(j, 1); else { if (S.length === 3) S.shift(); S.push(i); } kit(); };
  S.push(0, 3, 5); kit();
}
$('#voci').innerHTML = VOCI.map(v => `<blockquote>«${esc(v[0])}»<cite>${esc(v[1])}</cite></blockquote>`).join('');
tieni(); $('#mq').value = aPos(mq); erba.misura(); calcola(); filtra();
}
