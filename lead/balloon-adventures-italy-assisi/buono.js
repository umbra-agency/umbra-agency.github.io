/* La pagina: il bruciatore, il buono che si scrive, il messaggio. Il disegno sta in paese.js, pallone.js e volo.js */
(function(){
'use strict';
var $=function(i){return document.getElementById(i)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))},Q=new URLSearchParams(location.search),de=document.documentElement;

/* ---- che giorno è: fino a Natale c'è la promo, dal 26 dicembre i prezzi pieni. ?giorno=2026-12-26 per guardarla com'è dopo ---- */
var OGGI=/^\d{4}-\d\d-\d\d$/.test(Q.get('giorno')||'')?B.dt(Q.get('giorno')):new Date(),promo=OGGI<new Date(2026,11,26),
    PZ={singolo:{o:205,p:220,t:'Volo singolo',s:'per una persona'},coppia:{o:400,p:410,t:'Volo di coppia',s:'per due persone'}};
function prezzo(k){return promo?PZ[k].o:PZ[k].p}

/* ---- quello che si sceglie ---- */
var st={tipo:'coppia',per:'',da:'',telo:'tutti',frase:'',mia:false},S=null,P=null,m=null;
var FR=promo?['Quest\'anno ti porto in alto.','Volevo metterla sotto l\'albero. Non ci stava.','Tu porta la sciarpa. Al resto pensa il vento.','Quando sei su guarda giù, che ti saluto.']
            :['Quest\'anno ti porto in alto.','Volevo impacchettarla. Non ci stava.','Tu porta la sciarpa. Al resto pensa il vento.','Quando sei su guarda giù, che ti saluto.'];
st.frase=FR[0];
function nomeTelo(){return(st.per.trim()||'Giulia').toUpperCase()}
function persone(){return st.tipo==='coppia'?2:1}

if(!promo){$('t1').textContent='Regala'}

/* ---- singolo o di coppia: gli stessi due bottoni nel volo e nel buono ---- */
$$('.bi').forEach(function(g){g.innerHTML=['singolo','coppia'].map(function(k){return'<button type="button" data-v="'+k+'"><span>'+PZ[k].t+'</span><b>'+prezzo(k)+' €</b>'+(promo?'<s aria-label="invece di '+PZ[k].p+' €">'+PZ[k].p+' €</s>':'')+'</button>'}).join('');
  g.addEventListener('click',function(e){var b=e.target.closest('button');if(b){st.tipo=b.dataset.v;aggiorna('tipo')}})});
$('pz').innerHTML=['singolo','coppia'].map(function(k){return'<div><dt>'+PZ[k].t+'</dt><dd><b>'+prezzo(k)+' €</b>'+(promo?'<s>'+PZ[k].p+' €</s>':'')+'</dd></div>'}).join('')+(promo?'<div><dt>Prezzi</dt><dd>promo di Natale</dd></div>':'')+'<div><dt>Il buono</dt><dd>digitale, vale 12 mesi</dd></div>';

/* ================= il volo ================= */
var vo=$('volo'),br=$('br'),di=$('di'),ti=$('ti'),an=$('an'),h1=vo.querySelector('h1'),ultimo='',detto='';
S=VOLO.scena($('dietro'),$('davanti'),{natale:promo,fermo:U.reduce,
  misure:function(){var W=vo.clientWidth,H=vo.clientHeight,tel=W<821||W/H<.95,b=h1.offsetTop+h1.offsetHeight,as=h1.querySelector('.as');return{W:W,H:H,T:b+4,T2:h1.offsetTop+as.offsetTop+as.offsetHeight+2,Z:tel?$('pa').offsetTop:H-90,vuoto:[0,0,tel?W:W*.5,b]}},
  quota:quota,
  arrivo:function(){vo.classList.add('arr');lascia();if(navigator.vibrate)try{navigator.vibrate([18,50,18])}catch(e){}detto='';di.textContent=''}});
$('ri').onclick=function(){vo.classList.remove('arr');S.ricomincia()};
VOLO.qui=S;
function frase(a,s){var n=st.per.trim()||'Giulia';
  if(a<.03)return s.premuto?'Si scalda l\'aria. Un attimo e si stacca.':'La fiamma scalda e '+n+' sale.\nPoi il nome lo metti tu.';
  if(!s.premuto&&s.v<-.006)return'Se lasci, scende piano. Ripremi e risali.';
  return a<.17?'Sotto restano gli ulivi.':a<.34?'Eccola, sul colle: Assisi.':a<.58?'La Basilica, la Rocca e dietro il Subasio.':a<.8?'Qui c\'è la nebbia. Ancora un\u00a0po\'.':'Fuori. È uscito il sole.'}
function quota(a,s){var k=(a*500|0)+(s.premuto?'p':'')+(s.v<-.006?'g':'')+st.per;if(k===ultimo)return;ultimo=k;
  vo.style.setProperty('--v',Math.max(0,Math.min(1,(a-.032)/.1)).toFixed(3));vo.classList.toggle('su',a>.045);vo.classList.toggle('giorno',a>.62);an.style.strokeDashoffset=(314.2*(1-a)).toFixed(1);
  if(vo.classList.contains('arr'))return;var f=s.scende?'Si torna sul prato.':frase(a,s),t=s.scende?'Giù.':a<.03&&!s.premuto?(U.reduce?'Tocca la fiamma.':'Tieni premuto.'):s.premuto?'Si sale.':'Ripremi.';if(f!==detto){detto=f;di.textContent=f}if(ti.textContent!==t)ti.textContent=t}
function premi(){if(S.s.premuto)return;S.s.scende=false;S.premi();br.classList.add('giu','gia');var tg=document.querySelector('.u-tag');if(tg)tg.classList.remove('is-open');if(navigator.vibrate)try{navigator.vibrate(12)}catch(e){}suona(true);if(U.reduce)br.classList.remove('giu')}
function lascia(){if(S)S.lascia();br.classList.remove('giu');suona(false)}
br.addEventListener('pointerdown',function(e){if(e.button)return;e.preventDefault();br.focus({preventScroll:true});try{br.setPointerCapture(e.pointerId)}catch(q){}premi()});
['pointerup','pointercancel','lostpointercapture'].forEach(function(t){br.addEventListener(t,lascia)});
br.addEventListener('keydown',function(e){if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)premi()}});br.addEventListener('keyup',lascia);br.addEventListener('blur',lascia);
br.addEventListener('contextmenu',function(e){e.preventDefault()});
/* si può premere anche sul disegno: il dito che scorre la pagina invece la scorre */
(function(){var d=$('davanti'),tm=0,x=0,y=0;d.addEventListener('contextmenu',function(e){e.preventDefault()});
  d.addEventListener('pointerdown',function(e){if(e.button)return;x=e.clientX;y=e.clientY;clearTimeout(tm);tm=setTimeout(premi,e.pointerType==='mouse'?0:150)});
  d.addEventListener('pointermove',function(e){if(Math.abs(e.clientX-x)+Math.abs(e.clientY-y)>14&&e.pointerType!=='mouse'){clearTimeout(tm);if(S.s.premuto)lascia()}});
  ['pointerup','pointercancel','pointerleave'].forEach(function(t){d.addEventListener(t,function(){clearTimeout(tm);lascia()})})})();
addEventListener('blur',lascia);document.addEventListener('visibilitychange',function(){if(document.hidden)lascia()});
if('ResizeObserver' in window){var pw=0,ph=0;new ResizeObserver(function(){var w=vo.clientWidth,h=vo.clientHeight;if(w===pw&&h===ph)return;pw=w;ph=h;S.misura();tuttiIQuadri()}).observe(vo)}

/* ---- il rumore del bruciatore: spento finché non lo si accende ---- */
var au=null,vol=null;
$('suo').onclick=function(){var on=this.getAttribute('aria-pressed')!=='true';this.setAttribute('aria-pressed',on);if(on&&!au){var C=window.AudioContext||window.webkitAudioContext;if(!C)return;au=new C();var n=au.sampleRate*2,b=au.createBuffer(1,n,au.sampleRate),d=b.getChannelData(0),l=0;for(var i=0;i<n;i++){var w=Math.random()*2-1;l=(l+.035*w)/1.035;d[i]=l*4.2+w*.1}
    var s=au.createBufferSource();s.buffer=b;s.loop=true;var f=au.createBiquadFilter();f.type='lowpass';f.frequency.value=900;var h=au.createBiquadFilter();h.type='highpass';h.frequency.value=70;vol=au.createGain();vol.gain.value=0;s.connect(f);f.connect(h);h.connect(vol);vol.connect(au.destination);s.start()}if(au){if(on)au.resume();else au.suspend()}};
function suona(on){if(au&&$('suo').getAttribute('aria-pressed')==='true')vol.gain.setTargetAtTime(on?.55:0,au.currentTime,on?.05:.12)}

/* ---- in cima compare il buono: la prima riga si scrive lì ---- */
$('fb').addEventListener('submit',function(e){e.preventDefault();document.activeElement&&document.activeElement.blur();U.scrollTo($('vc'))});

/* ================= il buono ================= */
var fP=$('fP'),fD=$('fD'),fF=$('fF'),n0=$('n0');
function alto(){fF.style.height='auto';fF.style.height=fF.scrollHeight+'px';var v=$('vc');v.style.setProperty('--ta',($('vs').offsetTop+1)+'px')}
/* la penna si stringe se il nome è lungo */
function stringi(i){var b=i.id==='n0'?27:27,n=i.value.length;i.style.fontSize=(n>13?Math.max(14.5,b*13/n):b)+'px'}
$('fr').innerHTML=FR.map(function(f){return'<button type="button">'+f.match(/[^.]+\.?/g).map(function(x){return'<span>'+B.esc(x.trim())+'</span>'}).join(' ')+'</button>'}).join('');
$('fr').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;st.frase=b.textContent;aggiorna('frase')});
var TE=['tutti','rosso','blu','verde'];
$('te').innerHTML=TE.map(function(k){return'<button type="button" data-v="'+k+'"><canvas aria-hidden="true"></canvas><span>'+PALLONE.teli[k].n+'</span></button>'}).join('');
$('te').addEventListener('click',function(e){var b=e.target.closest('button');if(b){st.telo=b.dataset.v;aggiorna('telo')}});
n0.addEventListener('input',function(){st.per=n0.value;fP.value=st.per;aggiorna('per')});
fP.addEventListener('input',function(){st.per=fP.value;n0.value=st.per;aggiorna('per')});
fD.addEventListener('input',function(){st.da=fD.value;aggiorna('da')});
fF.addEventListener('input',function(){st.frase=fF.value.replace(/\n+/g,' ');aggiorna('scritta')});

function aggiorna(c){
  $$('.bi button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.v===st.tipo)});$$('[data-tipo]').forEach(function(e){e.textContent=PZ[st.tipo].t.toLowerCase()});
  $$('#te button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.v===st.telo)});$$('#fr button').forEach(function(b){b.setAttribute('aria-pressed',b.textContent===st.frase)});
  $('vv').innerHTML='vale un <b>volo in mongolfiera sopra Assisi</b>, '+PZ[st.tipo].s+', e poi la <b>degustazione in cantina</b>.';
  if(c!=='scritta')fF.value=st.frase;[fP,fD,n0].forEach(stringi);alto();
  if(S&&(c==='per'||c==='telo'||c==='tipo')){S.set('nome',nomeTelo());S.set('telo',st.telo);S.set('persone',persone())}
  if(c==='per'||c==='telo'||c==='tipo')quadri(c==='per'?260:420);
  if(m)m.agg()}

/* ---- i quadri fermi si ridisegnano solo se si stanno per vedere ---- */
var visti={},pronti={},giroQ=0,quota2=U.reduce?0:120;
function dis(k,x){var o={telo:st.telo,nome:nomeTelo(),persone:persone()};for(var i in x||{})o[i]=x[i];if(k==='mq')VOLO.quadro($('mq'),o);else if(k==='at'){o.alto=quota2;o.t=performance.now()/1000;VOLO.atterra($('at'),o)}else if(k==='cv')calice(o)}
/* quando cambia qualcosa il pallone del buono dà una fiammata */
function quadri(ms){['at','cv'].forEach(function(k){pronti[k]=false;if(visti[k]){pronti[k]=true;dis(k)}});if(!visti.mq){pronti.mq=false;return}
  var id=++giroQ,t0=performance.now();if(U.reduce){dis('mq');return}(function g(t){if(id!==giroQ)return;var p=Math.min(1,(t-t0)/ms),f=Math.sin(Math.PI*p);dis('mq',{t:t/1000,fuoco:f*.95,valvola:p<.7?Math.min(1,f*1.6):0});if(p<1)requestAnimationFrame(g);else dis('mq')})(t0)}
function tuttiIQuadri(){['mq','at','cv'].forEach(function(k){pronti[k]=false;if(visti[k]){pronti[k]=true;dis(k)}});if(fF)alto()}
['mq','at','cv'].forEach(function(k){new IntersectionObserver(function(e){visti[k]=e[0].isIntersecting;if(visti[k]&&!pronti[k]){pronti[k]=true;dis(k)}},{rootMargin:'500px 0px'}).observe($(k))});

/* ---- il calice si riempie quando ci si arriva ---- */
var liv=U.reduce?1:0,onda=0;
function calice(o){var s=$('cantina').getBoundingClientRect(),b=$('cb').getBoundingClientRect(),k=Math.min(b.height/(innerWidth<900?500:430),b.width/250,1.6);o.x=b.left-s.left+b.width/2;o.y=b.top-s.top+(b.height-392*k)*(innerWidth<900?.62:.5);o.k=k;o.livello=liv;o.onda=onda;VOLO.cantina($('cv'),o)}
B.vista($('cb'),function(){if(liv===1)return;var t0=performance.now();(function g(t){var p=Math.min(1,(t-t0)/2600);liv=U.out(Math.min(1,p/.72));onda=p<1?Math.sin(p*17)*.075*(1-p)*(1-p):0;dis('cv');if(p<1)requestAnimationFrame(g)})(t0)},.45);

/* un tocco sul bicchiere e il vino oscilla */
$('cv').addEventListener('click',function(){if(U.reduce||liv<1)return;var t0=performance.now();(function g(t){var p=Math.min(1,(t-t0)/1700);onda=Math.sin(p*20)*.13*(1-p)*(1-p);dis('cv');if(p<1)requestAnimationFrame(g)})(t0)});
/* un tocco sul manifesto e parte la fiamma */
$('mq').addEventListener('click',function(){quadri(700)});
/* in fondo si atterra */
B.vista($('at'),function(){if(!quota2)return;var t0=performance.now();(function g(t){var p=Math.min(1,(t-t0)/2600),e=1-Math.pow(1-p,2.2);quota2=120*(1-e)+(p>.9?Math.sin((p-.9)*31.4)*3.4*(1-p)*10:0);if(p>=1)quota2=0;dis('at');if(p<1)requestAnimationFrame(g)})(t0)},.55);

/* ---- per quando e le domande ---- */
var mm=(OGGI.getMonth()+1)*100+OGGI.getDate(),QU=promo?(mm===1225?[['Mi serve per oggi.','Per oggi'],['data','Più avanti']]:mm===1224?[['Mi serve per stasera.','Per stasera'],['Mi serve per domani, Natale.','Per domani'],['data','Più avanti']]:[['Mi serve per la vigilia.','Per la vigilia'],['Mi serve per Natale.','Per Natale'],['data','Più avanti']]):[['Mi serve appena potete.','Appena potete'],['data','Per un giorno preciso']],
    DO=['Quanto dura il volo?','A che ora si parte?','Da dove si parte?','Come ci si veste?','E se il tempo è brutto?','Possono salire i bambini?'];
P=B.passi($('ps'),{gruppi:[
  {id:'q',t:'Per quando ti serve il buono?',op:QU.map(function(q){return{v:q[0],t:q[1]}}),val:QU[promo&&mm!==1225?1:0][0]},
  {id:'g',t:'Quale giorno?',tipo:'data',val:'',min:B.iso(OGGI),se:function(s){return s.q==='data'}},
  {id:'d',t:'Vuoi chiederci qualcosa?',s:'Le domande finiscono nel messaggio.',tipo:'piu',op:DO.map(function(d){return{v:d,t:d}}),val:[]}
],on:function(){if(m)m.agg()}});

/* ---- il messaggio ---- */
function testo(){var s=P.st,per=st.per.trim(),da=st.da.trim(),fr=st.frase.trim(),t='Buongiorno, vorrei regalare un '+PZ[st.tipo].t.toLowerCase()+' in mongolfiera sopra Assisi, con la degustazione in cantina.\n'+(promo?'Il prezzo è quello della promo di Natale, '+prezzo(st.tipo)+' €.':'Il prezzo che ho visto è '+prezzo(st.tipo)+' €.');
  var r=[];if(per)r.push('Per '+per);if(fr)r.push('«'+fr+'»');if(da)r.push('Da '+da);
  if(per||da)t+='\n\nSul buono scrivete:\n'+r.join('\n');else t+='\n\nI nomi da scrivere sul buono ve li mando qui.'+(fr?'\nLa frase è questa:\n«'+fr+'»':'');
  if(st.telo!=='tutti')t+='\nLa mongolfiera del disegno la vorrei '+{rosso:'rossa',blu:'blu',verde:'verde'}[st.telo]+'.';
  t+='\n\n'+(s.q==='data'?(s.g?'Mi serve per '+B.data(s.g,{g:1})+'.':'Il giorno in cui mi serve ve lo dico qui.'):s.q)+'\nCome posso pagare, e quando mi arriva?';
  if(s.d.length===1)t+='\n\nHo anche una domanda: '+s.d[0].charAt(0).toLowerCase()+s.d[0].slice(1);
  else if(s.d.length>1)t+='\n\nHo anche '+['','','due','tre','quattro','cinque','sei'][s.d.length]+' domande:\n'+DO.filter(function(d){return s.d.indexOf(d)>=0}).map(function(d){return'- '+d}).join('\n');
  return t}
m=B.msg($('mg'),{wa:'393663140558',nome:'Balloon Adventures Italy',sotto:'366 314 0558',invia:'Mando su WhatsApp',testo:testo});
var agg=m.agg;m.agg=function(){agg();$('ma').href='mailto:info@balloonadventures.it?subject='+encodeURIComponent('Buono regalo, volo sopra Assisi')+'&body='+encodeURIComponent(testo())};

/* ---- la fotografia sta sul loro sito: se non arriva, la parete non si vede ---- */
(function(){var f=$('foto'),i=f.querySelector('img');function via(){f.hidden=true}i.addEventListener('error',via);if(i.complete&&!i.naturalWidth&&i.currentSrc)via()})();

/* ================= partenza ================= */
function teli(){$$('#te button').forEach(function(b){var c=b.querySelector('canvas'),q=Math.min(2,devicePixelRatio||1);c.width=58*q;c.height=92*q;var x=c.getContext('2d');x.scale(q,q);x.translate(29,90);x.scale(.255,.255);PALLONE.disegna(x,{luce:1,fuoco:0,valvola:0,telo:b.dataset.v,nome:'',persone:2,giro:.14,inclina:.02,t:1,q:1,fine:true})})}
aggiorna('tipo');aggiorna('telo');
document.fonts.load('700 40px Jos').then(function(){return document.fonts.ready}).then(function(){PALLONE.pulisci();S.misura();tuttiIQuadri()});
document.fonts.load('300 27px Pen').then(alto);
/* i disegni si preparano mentre c'è l'apertura; poi una fiammata da sola fa vedere il gesto */
setTimeout(function(){S.prepara(function(){teli()})},250);
if(!U.reduce&&!/nointro/.test(location.search)){var asp=setInterval(function(){if(!de.classList.contains('is-in')||de.classList.contains('u3d'))return;clearInterval(asp);setTimeout(function(){var tg=document.querySelector('.u-tag');if(tg)tg.classList.remove('is-open')},900);setTimeout(function(){if(!br.classList.contains('gia'))S.soffio(.24)},1500)},200)}
})();
