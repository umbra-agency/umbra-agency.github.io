/* Immobildream · prova dal vivo.
   Le pagine di prova (prova/vendere, prova/carriere) mandano qui la richiesta compilata;
   il CRM dimostrativo (crm/) la riceve in diretta. Sullo stesso canale passano anche le azioni fatte nel CRM
   (assegnazioni, contatti aggiunti dagli agenti, esiti delle telefonate), così due dispositivi vedono le stesse cose.
   Canale: un argomento privato su ntfy.sh (servizio di messaggi aperto), che tiene i messaggi 12 ore e poi li cancella.
   È un canale di prova, non un database: nella versione vera al suo posto c'è il database dell'agenzia.
   Riserva: se il canale non risponde, la richiesta resta nel browser e arriva al CRM aperto sullo stesso computer. */
(function () {
  var TOPIC = 'idr-prova-dcf7dd4e09c2808e52', BASE = 'https://ntfy.sh/' + TOPIC, LS = 'idr-live-v1';
  /* le prove fatte prima della versione del 4 dicembre sera (ore 21:06) non si rileggono più, nemmeno quelle rimaste nel browser di chi le ha compilate */
  var FLOOR = 1796414809837;
  var bc = null; try { bc = new BroadcastChannel(LS); } catch (e) {}
  function rid() { return 'L' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
  function local() { try { return (JSON.parse(localStorage.getItem(LS) || '[]') || []).filter(function (e) { return e && e.ts > FLOOR; }); } catch (e) { return []; } }
  function keep(ev) { try { var a = local(); a.push(ev); localStorage.setItem(LS, JSON.stringify(a.slice(-300))); } catch (e) {} }
  function parse(s) { try { var o = JSON.parse(s); return o && typeof o === 'object' && o.id && o.t ? o : null; } catch (e) { return null; } }

  /* manda un evento: {t:'lead',kind:'p'|'c',d:{...}} dalle pagine di prova; {t:'add'|'assign'|'log',...} dal CRM; {t:'reset'} per svuotare */
  function send(ev) {
    ev.id = ev.id || rid(); ev.ts = Date.now();
    keep(ev); if (bc) try { bc.postMessage(ev); } catch (e) {}
    try {
      return fetch(BASE, { method: 'POST', body: JSON.stringify(ev) }).then(function (r) { return r.ok; }).catch(function () { return false; });
    } catch (e) { return Promise.resolve(false); }
  }

  /* ascolta: h.history(lista) una volta, poi h.live(evento) per ogni arrivo; h.status(true|false) dice se il canale risponde */
  function listen(h) {
    var seen = {}, last = Math.floor(Date.now() / 1000) - 5, started = false, online = null;
    function st(ok) { if (ok !== online) { online = ok; if (h.status) h.status(ok); } }
    function live(ev) { if (!ev || seen[ev.id]) return; if (!started) { hist.push(ev); return; } seen[ev.id] = 1; h.live(ev); }
    function lines(t) { return t.split('\n').map(function (l) { try { var m = JSON.parse(l); return m && m.event === 'message' ? parse(m.message) : null; } catch (e) { return null; } }).filter(Boolean); }
    function poll() {
      fetch(BASE + '/json?poll=1&since=' + last).then(function (r) { if (!r.ok) throw 0; return r.text(); })
        .then(function (t) { st(true); last = Math.floor(Date.now() / 1000) - 20; lines(t).forEach(live); }).catch(function () { st(false); });
    }
    var hist = local();
    fetch(BASE + '/json?poll=1&since=12h').then(function (r) { if (!r.ok) throw 0; return r.text(); })
      .then(function (t) { st(true); hist = hist.concat(lines(t)); }).catch(function () { st(false); })
      .then(function () {
        var out = [], reset = FLOOR;
        hist.forEach(function (e) { if (e && e.t === 'reset' && e.ts > reset) reset = e.ts; });
        hist.sort(function (a, b) { return a.ts - b.ts; }).forEach(function (e) { if (!e || seen[e.id]) return; seen[e.id] = 1; if (e.t !== 'reset' && e.ts > reset) out.push(e); });
        h.history(out); started = true;
        try { var es = new EventSource(BASE + '/sse'); es.onmessage = function (m) { try { var o = JSON.parse(m.data); if (o.event === 'message') { st(true); live(parse(o.message)); } } catch (e) {} }; } catch (e) {}
        setInterval(poll, 9000);
      });
    if (bc) bc.onmessage = function (m) { live(m.data); };
    addEventListener('storage', function (e) { if (e.key === LS) local().forEach(live); });
  }
  /* controllo dei contatti finti: lo stesso nelle pagine di prova e nel CRM */
  function digits(t) { return String(t || '').replace(/\D/g, '').replace(/^(0039|39)(?=3\d{8,9}$)/, ''); }
  function check(n, tel, email) {
    var nm = String(n || '').replace(/\s+/g, ' ').trim(), w = nm.split(' ').filter(Boolean), dg = digits(tel), u = {}, k = 0;
    dg.split('').forEach(function (c) { if (!u[c]) { u[c] = 1; k++; } });
    if (/(^|[^a-zà-ÿ])(pinco|pallino|pippo|pluto|paperino|paperone|topolino|minnie|asdf|qwerty|test|prova|xxx|nessuno|anonimo|tizio|caio|sempronio)(?![a-zà-ÿ])/i.test(nm) || /\d/.test(nm) || /(.)\1{3}/.test(nm.replace(/\s/g, ''))) return 'Nome di fantasia';
    if (w.length < 2 || w.some(function (p) { return p.replace(/[^a-zà-ÿ]/gi, '').length < 2; })) return 'Nome incompleto: servono nome e cognome';
    if (dg.length < 9) return 'Telefono incompleto: ' + dg.length + ' cifre';
    if (dg.length > 11 || k < 3 || '01234567890123456789'.indexOf(dg) >= 0) return 'Telefono inesistente: ' + String(tel || '').trim();
    if (email && !/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(String(email).trim())) return 'Email non valida';
    return '';
  }
  function forget() { try { localStorage.removeItem(LS); } catch (e) {} }
  window.IDRLive = { send: send, listen: listen, forget: forget, check: check, digits: digits };
})();
