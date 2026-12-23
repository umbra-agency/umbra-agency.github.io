/* Il preventivo dentro il link: i dati stanno dopo il cancelletto, quindi non arrivano a nessun server e non stanno nel repo.
   PREV_LINK.fai(stato) → stringa; PREV_LINK.leggi(stringa) → stato. Si scrive solo quello che è diverso dai testi di base. */
(function(){
var B=window.PREV_BASE,GK=['data','prezzo','acconto','vostro','fermo','trenta','zona','spesa'],Z0=Date.UTC(2026,0,1)/864e5,CH=[85,109,98,114,97];
function gg(s){return s?Math.round(Date.UTC(+s.slice(0,4),+s.slice(5,7)-1,+s.slice(8,10))/864e5-Z0):0}
function dt(n){return n?new Date((n+Z0)*864e5).toISOString().slice(0,10):''}
function su(t){var b=unescape(encodeURIComponent(t)),o='';for(var i=0;i<b.length;i++)o+=String.fromCharCode(b.charCodeAt(i)^CH[i%5]);return btoa(o).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function giu(t){var b=atob(t.replace(/-/g,'+').replace(/_/g,'/')),o='';for(var i=0;i<b.length;i++)o+=String.fromCharCode(b.charCodeAt(i)^CH[i%5]);return decodeURIComponent(escape(o))}
function demo(s){return String(s||'').trim().replace(/^https?:\/\/umbra-agency\.github\.io\//,'').replace(/[?#].*$/,'').replace(/^\/+|\/+$/g,'')}
window.PREV_LINK={demo:demo,
 fai:function(S){var b=B[S.k],x={};
  function righe(v){return Array.isArray(v)?v.join('\n'):String(v||'')}
  ['A','B'].forEach(function(q){if(S[q].t!==b[q].t)x[q+'t']=S[q].t;if(righe(S[q].i)!==righe(b[q].i))x[q+'i']=righe(S[q].i)});if(S.pe!==b.per)x.pe=S.pe;if(S.fr!==b.frase)x.fr=S.fr;if(S.G.zona&&S.zona)x.zo=S.zona;if(S.dal)x.da=gg(S.dal);
  var a=[1,S.k,+S.fo||0,S.cl.n||'',S.cl.r||'',demo(S.demo).replace(/^lead\//,'~'),S.co,+S.A.p||0,+S.A.m||0,+S.A.x||0,+S.B.p||0,+S.B.m||0,+S.B.x||0,+S.gg||7,+S.ac||25,gg(S.en),gg(S.va),+S.pen||0,+S.max||0,GK.map(function(k){return S.G[k]?1:0}).join('')];
  for(var k in x){a.push(x);break}return su(JSON.stringify(a))},
 leggi:function(t){var a=JSON.parse(giu(t)),b=B[a[1]];if(a[0]!==1||!b)throw 0;var x=a[20]||{},G={};GK.forEach(function(k,i){G[k]=a[19][i]==='1'});
  function P(q,i){return {t:x[q+'t']||b[q].t,i:x[q+'i']?x[q+'i'].split('\n'):b[q].i,p:a[i],m:a[i+1],x:a[i+2]}}
  return {k:a[1],fo:a[2],n:a[3],r:a[4],demo:a[5].replace(/^~/,'lead/'),co:a[6],A:P('A',7),B:P('B',10),gg:a[13],ac:a[14],en:dt(a[15]),va:dt(a[16]),pen:a[17],max:a[18],G:G,pe:x.pe||b.per,fr:x.fr||b.frase,zona:x.zo||'',dal:dt(x.da),f:(b.f||[]).concat(window.PREV_FUORI),cosa:b.cosa}}};
})();
