/* Il preventivo dentro il link: i dati stanno dopo il cancelletto, quindi non arrivano a nessun server e non stanno nel repo.
   PREV_LINK.fai(stato) → stringa corta; PREV_LINK.leggi(stringa) → stato.
   Nel link vanno nomi, prezzi e date. Gli elenchi di cosa c'è dentro si prendono da base.js (per tipo) o da offerte.js (per demo, senza prezzi).
   Se nel generatore si cambiano a mano gli elenchi, quelli finiscono nel link e il link si allunga. */
(function(){
var B=window.PREV_BASE,OF=window.PREV_OFF||{},GK=['data','prezzo','acconto','vostro','fermo','trenta','zona','spesa'],Z0=Date.UTC(2026,0,1)/864e5,CH=[85,109,98,114,97];
function gg(s){return s?Math.round(Date.UTC(+s.slice(0,4),+s.slice(5,7)-1,+s.slice(8,10))/864e5-Z0):0}
function dt(n){return n?new Date((n+Z0)*864e5).toISOString().slice(0,10):''}
function su(t){var b=unescape(encodeURIComponent(t)),o='';for(var i=0;i<b.length;i++)o+=String.fromCharCode(b.charCodeAt(i)^CH[i%5]);return btoa(o).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function giu(t){var b=atob(t.replace(/-/g,'+').replace(/_/g,'/')),o='';for(var i=0;i<b.length;i++)o+=String.fromCharCode(b.charCodeAt(i)^CH[i%5]);return decodeURIComponent(escape(o))}
function demo(s){return String(s||'').trim().replace(/^https?:\/\/umbra-agency\.github\.io\//,'').replace(/[?#].*$/,'').replace(/^\/+|\/+$/g,'')}
function righe(v){return Array.isArray(v)?v.join('\n'):String(v||'')}
function n36(n){n=Math.round(+n||0);return n?n.toString(36):''}function i36(s){return s?parseInt(s,36):0}
function netto(s){return String(s||'').replace(/~/g,'-')}
/* i testi di partenza: del tipo, o quelli già scritti per quella demo */
function testi(k,o){var b=B[k];o=o||{};return {At:o.At||b.A.t,Ai:o.Ai||b.A.i,Bt:o.Bt||b.B.t,Bi:o.Bi||b.B.i,pe:o.pe||b.per,fr:o.fr||b.frase}}
window.PREV_LINK={demo:demo,testi:testi,
 fai:function(S){var o=S.off&&OF[S.off]&&OF[S.off].k===S.k?OF[S.off]:null,t=testi(S.k,o),x={},no=0,d=demo(S.demo),n=S.cl.n||'';
  ['A','B'].forEach(function(q){if(S[q].t!==t[q+'t'])x[q+'t']=S[q].t;if(righe(S[q].i)!==righe(t[q+'i']))x[q+'i']=righe(S[q].i)});if(S.pe!==t.pe)x.pe=S.pe;if(S.fr!==t.fr)x.fr=S.fr;if(S.G.zona&&S.zona)x.zo=S.zona;
  var a=['2',o?'='+S.off:S.k,netto(o&&n===o.n?'':n),netto(S.cl.r),o&&d===o.d?'':d.replace(/^lead\//,'*'),(+S.fo||0)+(S.co==='A'?'A':'B'),n36(S.A.p),n36(S.A.m),n36(S.A.x),n36(S.B.p),n36(S.B.m),n36(S.B.x),n36(S.gg||7),n36(S.ac||25),n36(gg(S.en)),n36(gg(S.va)),n36(gg(S.dal)),n36(S.pen),n36(S.max),n36(GK.reduce(function(s,k,i){return s+(S.G[k]?1<<i:0)},0))];
  for(var k in x){a.push(JSON.stringify(x));break}return su(a.join('~'))},
 leggi:function(t){var s=giu(t),a=s.split('~');if(a[0]!=='2')throw 0;var o=a[1][0]==='='?OF[a[1].slice(1)]:null;if(a[1][0]==='='&&!o)throw 0;var k=o?o.k:a[1];if(!B[k])throw 0;var x=a.length>20?JSON.parse(a.slice(20).join('~')):{},T=testi(k,o),G={},g=i36(a[19]);GK.forEach(function(q,i){G[q]=!!(g>>i&1)});
  function P(q,i){return {t:x[q+'t']||T[q+'t'],i:x[q+'i']?x[q+'i'].split('\n'):T[q+'i'],p:i36(a[i]),m:i36(a[i+1]),x:i36(a[i+2])}}
  return {k:k,off:o?a[1].slice(1):'',fo:+a[5][0]||0,co:a[5][1],n:a[2]||(o?o.n:''),r:a[3],demo:a[4]?a[4].replace(/^\*/,'lead/'):(o?o.d:''),A:P('A',6),B:P('B',9),gg:i36(a[12]),ac:i36(a[13]),en:dt(i36(a[14])),va:dt(i36(a[15])),dal:dt(i36(a[16])),pen:i36(a[17]),max:i36(a[18]),G:G,pe:x.pe||T.pe,fr:x.fr||T.fr,zona:x.zo||'',f:(B[k].f||[]).concat(window.PREV_FUORI),cosa:B[k].cosa}}};
})();
