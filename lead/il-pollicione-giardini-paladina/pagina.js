/* La pagina intorno alla vasca: cartellini, anno, misure, messaggio. */
(function(){
'use strict';
var $=function(i){return document.getElementById(i)},ora=new Date(),WA='393667190401',P=window.PIANTE,S=null,Q=null,m=null,senza=[],
    MESI=B.L.it.mesi,NUM=['zero','un','due','tre','quattro','cinque','sei','sette','otto','nove','dieci','undici','dodici','tredici','quattordici','quindici','sedici','diciassette','diciotto','diciannove','venti'];

/* ---- le quattordici del catalogo: nome sul cartellino, casella della miniatura, singolare, plurale, femminile ---- */
var CAT=[
  {k:'ulivo',n:'Ulivo centenario',i:0,s:'ulivo centenario',p:'ulivi centenari'},
  {k:'acero',n:'Acero palmatum',i:2,s:'acero giapponese palmatum',p:'aceri giapponesi palmatum'},
  {k:'lager',n:'Lagerstroemia rosa',i:3,s:'lagerstroemia rosa',p:'lagerstroemie rosa',f:1},
  {k:'palchi',n:'Ulivo a palchetti',i:1,s:'ulivo a palchetti',p:'ulivi a palchetti'},
  {k:'camelia',n:'Camelia invernale',i:5,s:'camelia invernale',p:'camelie invernali',f:1},
  {k:'erbe',n:'Graminacee ornamentali',i:10,s:'graminacea ornamentale',p:'graminacee ornamentali',f:1},
  {k:'melograno',n:'Melograno esemplare',i:4,s:'melograno esemplare',p:'melograni esemplari'},
  {k:'carpino',n:'Carpino a spalliera',i:8,s:'carpino a spalliera',p:'carpini a spalliera'},
  {k:'dissectum',n:'Acero dissectum',i:6,s:'acero giapponese dissectum',p:'aceri giapponesi dissectum'},
  {k:'azalea',n:'Azalea japonica',i:9,s:'azalea japonica',p:'azalee japonica',f:2},
  {k:'sughera',n:'Sughera altissima',i:7,s:'sughera',p:'sughere',f:1},
  {k:'agave',n:'Agave americana',i:11,s:'agave americana',p:'agavi americane',f:2},
  {k:'lagerb',n:'Lagerstroemia bianca',i:12,s:'lagerstroemia bianca',p:'lagerstroemie bianche',f:1},
  {k:'bonsai',n:'Bonsai giapponese',i:13,s:'bonsai giapponese',p:'bonsai giapponesi'}],PER={};
CAT.forEach(function(c){PER[c.k]=c});
function casella(e,i){e.style.setProperty('--x',i%7);e.style.setProperty('--y',Math.floor(i/7))}
function quanti(n,c){return n===1?(c.f===2?'un\'':c.f?'una ':'un ')+c.s:NUM[n]+' '+c.p}
function anni(t){return Math.round(8+97*t)}
function eta(t){var a=anni(t);return a<45?0:a<100?1:2}
function unisci(a){return a.length<2?a.join(''):a.slice(0,-1).join(', ')+' e '+a[a.length-1]}

/* ---- cosa c'è nella vasca ---- */
function vive(){return S?S.piante.filter(function(p){return !p.via}):senza}
function elenco(){var c={},o=[];vive().forEach(function(p){var k=p.k;if(k==='ulivo')k+=eta(p.t);c[k]=(c[k]||0)+1});
  CAT.forEach(function(x){if(x.k==='ulivo'){[['ulivo centenario','ulivi centenari'],['ulivo adulto','ulivi adulti'],['ulivo giovane','ulivi giovani']].forEach(function(z,i){var n=c['ulivo'+(2-i)];if(n)o.push(quanti(n,{s:z[0],p:z[1]}))})}else if(c[x.k])o.push(quanti(c[x.k],x))});return o}

/* ---- cosa succede in quel mese: frasi per pianta, con il peso ---- */
var FATTI={
  acero:[[3.2,4.7,5,'spuntano le foglie dell\'acero'],[9.6,11,9,'l\'acero è rosso'],[11,3.2,2,'l\'acero dorme']],
  lager:[[5.9,9.2,8,'fiorisce la lagerstroemia'],[9.6,10.9,4,'la lagerstroemia è arancio'],[4.3,5,2,'si riveste la lagerstroemia']],
  lagerb:[[5.9,9.2,8,'fiorisce la lagerstroemia bianca'],[9.6,10.9,4,'la lagerstroemia è arancio']],
  camelia:[[10.2,1.95,8,'fiorisce la camelia']],
  azalea:[[3.3,5.1,9,'fiorisce l\'azalea']],
  melograno:[[4.9,7.3,6,'fiorisce il melograno'],[8.3,11.7,6,'il melograno è carico'],[3.4,4.4,2,'si riveste il melograno']],
  carpino:[[3.05,4.2,4,'il carpino rimette le foglie'],[10,11.4,5,'il carpino è d\'oro'],[11.4,2.8,2,'il carpino tiene le foglie secche']],
  dissectum:[[3.1,4.4,4,'il dissectum si riveste'],[9.7,11,6,'il dissectum è arancio'],[4.4,9.5,2,'il dissectum è bordeaux']],
  erbe:[[7.4,10.9,5,'le graminacee mettono la piuma'],[10.9,2.1,3,'le graminacee restano bionde'],[2.1,3.2,3,'le graminacee si tagliano a terra']],
  ulivo:[[11,3,4,'l\'ulivo resta verde'],[3,11,1,'l\'ulivo è d\'argento']],palchi:[[11,3,4,'l\'ulivo resta verde'],[3,11,1,'l\'ulivo è d\'argento']],
  sughera:[[11,3,3,'la sughera resta verde']],bonsai:[[11,3,2,'il bonsai resta verde']],agave:[[0,12,.5,'l\'agave non cambia mai']]};
function succede(v){var o=[],ya={};vive().forEach(function(p){(FATTI[p.k]||[]).forEach(function(f){var in_=f[0]<=f[1]?v>=f[0]&&v<f[1]:v>=f[0]||v<f[1];if(in_&&!ya[f[3]]){ya[f[3]]=1;o.push(f)}})});
  if(!vive().length)return'la vasca è vuota, scegli una pianta';o.sort(function(a,b){return b[2]-a[2]});var t=o.slice(0,2).map(function(f){return f[3]});
  if(S&&S.S.sera&&v>=5&&v<6)t=['di sera escono le lucciole'];if(innerWidth<900&&t.join(', ').length>(innerWidth<350?26:37))t.length=1;return t.join(', ')||'è tutto verde'}

/* ---- la riga dell'anno: un filo di colore per ogni specie piantata ---- */
var cal=$('cal'),anno=$('anno');
function rgb(c){return'rgb('+c.map(function(x){return Math.round(Math.pow(Math.max(0,Math.min(1,x*1.35)),1/2.2)*255)}).join()+')'}
function riga(){if(!P)return;var w=Math.max(1,cal.clientWidth),h=Math.max(1,cal.clientHeight),d=Math.min(2,devicePixelRatio||1);cal.width=w*d;cal.height=h*d;var g=cal.getContext('2d'),ks=[];vive().forEach(function(p){if(ks.indexOf(p.k)<0)ks.push(p.k)});if(!ks.length)return;
  ks.sort(function(a,b){return CAT.indexOf(PER[a])-CAT.indexOf(PER[b])});var N=96,hh=cal.height/ks.length;
  ks.forEach(function(k,j){var s=P.SP[k];for(var i=0;i<N;i++){var v=(i+.5)/N*12,de=s.den(v),c,q,al=1;
    if(k==='agave')c=P.lin('#7fa79d');else if(de[1]>.35){q=P.chiave(s.pal[1],v);c=[0,1,2].map(function(e){return P.mix(q[e],q[e+3],.35)})}else if(de[0]>.12||k==='erbe'){q=P.chiave(s.pal[0],v);c=[0,1,2].map(function(e){return P.mix(q[e],q[e+3],.5)});al=Math.min(1,.25+de[0])}else{c=[.5,.45,.38];al=.2}
    var xa=Math.round(i/N*cal.width),xb=Math.round((i+1)/N*cal.width),ya=Math.round(j*hh),yb=Math.round((j+1)*hh);g.globalAlpha=al;g.fillStyle=rgb(c);g.fillRect(xa,ya,xb-xa,yb-ya-(ks.length<9&&j<ks.length-1?1:0))}})}
var vm=10.3,ultimo='';
function mese(v,daSolo){vm=v;var i=Math.min(11,Math.floor(v)),t=MESI[i];$('me').textContent=t.charAt(0).toUpperCase()+t.slice(1);var c=succede(v);if(c!==ultimo){ultimo=c;$('cosa').textContent=c}anno.setAttribute('aria-valuetext',t+': '+c);if(daSolo)anno.value=Math.round(v*100);if(S)S.mese(v)}
anno.addEventListener('input',function(){avviso=0;fermaRacconto();mese(anno.value/100)});

/* ---- i cartellini ---- */
var ct=$('ct'),scelta='ulivo';
ct.innerHTML=CAT.map(function(c){return'<button type="button" data-k="'+c.k+'" aria-pressed="'+(c.k===scelta)+'"><i></i>'+c.n+'<em hidden></em></button>'}).join('');
CAT.forEach(function(c,i){casella(ct.children[i].firstChild,c.i)});
function conti(){CAT.forEach(function(c,i){var n=vive().filter(function(p){return p.k===c.k}).length,e=ct.children[i].lastChild;e.hidden=!n;e.textContent=n})}
function postoLibero(){var b=[.24,.2],bd=-1;for(var i=0;i<150;i++){var u=Math.random()*.86-.43,w=Math.random()*.8-.36,x=u*S.S.w,z=w*S.S.d,d=9;if(S.S.forma==='angolo'&&u<.08&&w<.1)continue;if(S.S.forma==='davanti'&&Math.abs(x+S.S.w*.1)<1.5)continue;vive().forEach(function(p){d=Math.min(d,Math.hypot(p.x-x,p.z-z)-p.o.s.prato*.55)});d-=w<-.2?.5:0;d+=w>0?.25:0;if(d>bd){bd=d;b=[u,w]}}return b}
var guida=0;   /* quante volte abbiamo già mostrato dove mettere il pollice */
ct.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;fermaRacconto();var k=b.dataset.k;
  if(!S){var c0=senza.length;senza=senza.filter(function(p){return p.k!==k});if(senza.length===c0)senza.push({k:k,t:1});segna();cambiato();return}
  if(k===scelta&&b._v){var q=S.S.impronta||postoLibero();S.impronta(null);S.aggiungi(k,q[0],q[1],k==='ulivo'?1:.85);piantata();cambiato();return}
  scelta=k;S.scegli(k);[].forEach.call(ct.children,function(x){x.setAttribute('aria-pressed',x===b);x._v=x===b});if(ct.scrollWidth>ct.clientWidth+4)ct.scrollTo({left:b.offsetLeft-ct.clientWidth/2+46,behavior:U.reduce?'auto':'smooth'});
  if(guida<4){S.impronta(postoLibero());$('quit').textContent=guida?'Metti qui il pollice':'Tieni premuto qui'}pop(null)});

/* ---- quello che scrive il pollice ---- */
var cre=$('cre'),popE=$('pop'),scelto=null,tCre=0;
function metti(e,x,y,su){var w=e.offsetWidth,W=$('tela').clientWidth;x=U.clamp(x-w/2,6,Math.max(6,W-w-6));e.style.transform='translate('+x.toFixed(1)+'px,'+Math.max(2,y-(su||0)-e.offsetHeight).toFixed(1)+'px)'}
function etichetta(p,fuori){var c=PER[p.k],s;if(fuori)s='Lascia qui per toglierla';else if(p.k==='ulivo')s='<b>'+(anni(p.t)<100?anni(p.t):'Oltre 100')+' anni</b> · '+['ulivo giovane','ulivo adulto','ulivo centenario'][eta(p.t)];else{var h=p.o.s.h*(.5+.5*p.t);s='<b>'+h.toFixed(1).replace('.',',')+' m</b> · '+c.n.toLowerCase()}
  if(cre._s!==s){cre._s=s;cre.innerHTML=s}var q=S.dove(p);metti(cre,q[0],q[1],12);cre.classList.add('on');clearTimeout(tCre)}
function via(ms){clearTimeout(tCre);tCre=setTimeout(function(){cre.classList.remove('on')},ms||1300)}
function pop(p){scelto=p;popE.classList.toggle('on',!!p);if(p){$('popn').textContent=PER[p.k].n;cre.classList.remove('on')}}
$('popt').onclick=function(){if(scelto){S.togli(scelto);pop(null);cambiato()}};
function piantata(){guida++;if(guida===1&&!secco)setTimeout(consiglia,1500)}
/* dopo la prima pianta: l'anno si muove un po' da solo, per dire che si puo' girare */
var avviso=0;
function consiglia(){if(!S||dove!==1||racc)return;avviso=1;ultimo='';$('cosa').textContent='adesso gira l\'anno';var v0=vm,t0=performance.now(),mio=vm;
  (function giro(t){if(!avviso)return;var k=Math.min(1,(t-t0)/2600);mio=v0+Math.sin(k*Math.PI*2)*.9*(1-k*.35)*(v0>10.9?-1:1);vm=Math.max(0,Math.min(11.99,mio));anno.value=Math.round(vm*100);S.mese(vm);if(k<1)requestAnimationFrame(giro);else{avviso=0;setTimeout(function(){if(!avviso)mese(vm)},900)}})(t0)}

function cambiato(){vecchio=true;conti();riga();mese(vm);if(m)m.agg()}

/* ---- la vasca ---- */
function avvia(){
  S=window.SCENA&&SCENA($('cv'),{
    cambio:function(){if(S)cambiato();if(tolte&&vive().length){tolte=null;$('sv').textContent='Svuota'}},
    tocco:function(){fermaRacconto();avviso=0;pop(null)},
    cresce:function(p){etichetta(p)},
    sposta:function(p,f){etichetta(p,f)},
    lascia:function(p){if(p){etichetta(p);via(1500);piantata()}else cre.classList.remove('on')},
    tocca:function(p){pop(p)},
    piena:function(){$('cosa').textContent=ultimo='la vasca è piena, togline una'},
    luce:function(){},
    quadro:function(){var i=S&&S.S.impronta,q=$('qui');if(i&&dove===1&&!racc){var a=S.punto(i[0],i[1],0);q.hidden=false;q.style.transform='translate('+a[0].toFixed(1)+'px,'+a[1].toFixed(1)+'px)'}else q.hidden=true;
      if(scelto){if(scelto.via)pop(null);else{var b=S.dove(scelto);metti(popE,b[0],b[1],10)}}
      if(dove===2&&S){var w=S.punto(0,.5,0),d=S.punto(.5,0,0);$('qw').style.transform='translate('+(w[0]-$('qw').offsetWidth/2).toFixed(1)+'px,'+(w[1]-16).toFixed(1)+'px)';$('qd').style.transform='translate('+Math.min($('tela').clientWidth-$('qd').offsetWidth-5,d[0]-$('qd').offsetWidth/2).toFixed(1)+'px,'+(d[1]-15).toFixed(1)+'px)'}}
  });
  if(!S){INIZIO.forEach(function(q){senza.push({k:q[0],t:q[3]})});segna();$('tela').querySelector('.cmd').hidden=$('mq').hidden=$('sv').hidden=$('fo2').hidden=$('lc').hidden=$('lt').hidden=true;return}
}
function segna(){[].forEach.call(ct.children,function(b){b.setAttribute('aria-pressed',senza.some(function(p){return p.k===b.dataset.k}))})}
var INIZIO=[['ulivo',-.25,-.1,1],['acero',.27,-.16,.95],['lager',.38,.16,.75],['camelia',.02,-.3,.75],['erbe',-.37,.31,.8],['erbe',-.2,.38,.7]],LIBERO=[.07,.22];

/* la stessa vasca passa dalla parete verde al foglio delle misure: al suo posto resta l'ultima immagine */
var dove=1,seraPrima=0;
function trasloca(n){if(n===dove||!S)return;var da=$(dove===1?'ps1':'ps2'),a=$(n===1?'ps1':'ps2'),f=da.querySelector('.fermo'),cv=$('cv');pop(null);cre.classList.remove('on');S.render();f.width=cv.width;f.height=cv.height;f.getContext('2d').drawImage(cv,0,0);f.hidden=false;
  a.appendChild($('tela'));a.querySelector('.fermo').hidden=true;dove=n;$('tela').classList.toggle('pianta',n===2);if(n===2){seraPrima=S.S.sera;S.sera(0);fermaRacconto()}else S.sera(seraPrima);S.vista(n===2?'pianta':'gioco')}
U.onScroll(function(){if(!S)return;function l(e){var r=e.getBoundingClientRect();return Math.abs((r.top+r.bottom)/2-innerHeight/2)}trasloca(l($('ps2'))<l($('ps1'))?2:1)});

/* sera e acqua */
function sera(b){$('bS').setAttribute('aria-pressed',b);$('gi').classList.toggle('sera',b);if(S)S.sera(b);mese(vm)}
$('bS').onclick=function(){fermaRacconto();sera(this.getAttribute('aria-pressed')!=='true')};
var tA=0;$('bA').onclick=function(){fermaRacconto();if(!S)return;S.acqua();$('bA').setAttribute('aria-pressed',true);clearTimeout(tA);tA=setTimeout(function(){$('bA').setAttribute('aria-pressed',false)},U.reduce?700:6500)};
/* svuota, e se ci ripensi rimetti */
var tolte=null;
$('sv').onclick=function(){fermaRacconto();avviso=0;pop(null);if(!S)return;if(tolte){var L=tolte;tolte=null;L.forEach(function(q){S.aggiungi(q.k,q.u,q.v,q.t)});$('sv').textContent='Svuota';S.impronta(null)}
  else{var a=vive();if(!a.length)return;var L2=a.map(function(p){return{k:p.k,u:p.u,v:p.v,t:p.t}});a.forEach(S.togli);tolte=L2;$('sv').textContent='Rimetti';S.impronta([.02,.08])}cambiato()};
$('vai').onclick=function(e){e.preventDefault();U.scrollTo($('manda'))};$('mq').onclick=function(e){e.preventDefault();U.scrollTo($('misure'))};

/* ---- misure e richiesta ---- */
var tG=0;
Q=B.passi($('pm'),{dove:{comune:'#pd',quando:'#pd',nome:'#pd'},gruppi:[
  {id:'forma',t:'Dove sta il giardino?',op:[{v:'dietro',t:'Dietro casa'},{v:'angolo',t:'Ad angolo'},{v:'davanti',t:'Davanti, con il vialetto'}],val:'dietro'},
  {id:'w',t:'Quanto è largo?',tipo:'cursore',min:5,max:26,val:9,f:function(v){return v+' m'}},
  {id:'d',t:'Quanto è profondo?',tipo:'cursore',min:4,max:22,val:7,f:function(v){return v+' m'}},
  {id:'sotto',t:'E per terra?',op:[{v:'isole',t:'Isole di prato e ghiaia'},{v:'prato',t:'Prato dappertutto'}],val:'isole'},
  {id:'piu',t:'Cosa aggiungiamo?',tipo:'piu',op:[{v:'acqua',t:'Irrigazione'},{v:'luci',t:'Luci per la sera'},{v:'cura',t:'Manutenzione programmata'}],val:[]},
  {id:'comune',t:'In che comune è?',tipo:'testo',val:'',len:40,ph:'Per esempio Dalmine',ac:'address-level2'},
  {id:'quando',t:'Quando ti troviamo?',op:[{v:'in settimana, la mattina',t:'In settimana, la mattina'},{v:'in settimana, il pomeriggio',t:'In settimana, il pomeriggio'},{v:'il sabato',t:'Il sabato'}],val:'il sabato'},
  {id:'nome',t:'Come ti chiami?',tipo:'testo',val:'',len:40,ph:'Nome e cognome',ac:'name'}
],on:function(st,id){if(!Q)return;
  if(S&&(id==='w'||id==='d'||id==='forma'||id==='sotto')){vecchio=true;S.misura(st.w,st.d,st.forma,st.sotto)}
  if(S&&id==='piu'&&dove===2){if(st.piu.indexOf('acqua')>=0&&Q._p.indexOf('acqua')<0)S.acqua();if(st.piu.indexOf('luci')>=0&&Q._p.indexOf('luci')<0){S.sera(1);clearTimeout(tG);tG=setTimeout(function(){if(dove===2)S.sera(0)},3600)}}
  Q._p=st.piu.slice();quote();if(m)m.agg()}});
Q._p=[];
function mq(){var s=Q.st,a=s.w*s.d*(s.forma==='angolo'?1-.46*.46:1);return a<100?Math.round(a):Math.round(a/5)*5}
function quote(){var s=Q.st;$('mq').textContent=s.w+' × '+s.d+' m, cambia';$('qw').textContent=s.w+' m';$('qd').textContent=s.d+' m'}
quote();
var fotoFatta=false,MC={wa:WA,nome:'Il Pollicione',sotto:'366 719 0401, il numero del vivaio',invia:'Mando su WhatsApp',testo:function(){var s=Q.st,e=elenco(),t='Buongiorno, ho composto il mio giardino sulla vostra pagina.\n',ag=[];
  t+={dietro:'È dietro casa',angolo:'È ad angolo, intorno alla casa',davanti:'È davanti a casa, con il vialetto'}[s.forma]+(s.comune.trim()?(/^a/i.test(s.comune.trim())?', ad ':', a ')+s.comune.trim():'')+': largo '+s.w+' metri e profondo '+s.d+', circa '+mq()+' metri quadri.\n';
  t+=e.length?'Ci ho messo '+unisci(e)+(s.sotto==='prato'?', con il prato dappertutto':'')+'.\n':(s.sotto==='prato'?'Vorrei il prato dappertutto. ':'')+'Le piante vorrei sceglierle con voi.\n';
  if(s.piu.indexOf('acqua')>=0)ag.push('l\'irrigazione');if(s.piu.indexOf('luci')>=0)ag.push('le luci per la sera');if(s.piu.indexOf('cura')>=0)ag.push('la manutenzione programmata');
  if(ag.length)t+='Mi '+(ag.length>1||ag[0].slice(0,2)==='le'?'interessano':'interessa')+' anche '+unisci(ag)+'.\n';
  if(fotoFatta)t+='Vi mando anche la foto del disegno.\n';
  return t+'Possiamo vederci sul posto? Mi trovate '+s.quando+'.'+(s.nome.trim()?'\n\n'+s.nome.trim():'')}};
m=B.msg($('mg'),MC);$('mg').querySelector('.b-msg__h i').textContent='P';

/* ---- via: la vasca parte già piena; con l'apertura le piante spuntano ad aprile e l'anno corre fino a novembre ---- */
var racc=0,secco=U.reduce||/nointro/.test(location.search);
function fermaRacconto(){if(!racc)return;racc=0;if(S){S.piante.forEach(function(p){p.attesa=false});mese(10.3,true)}}
document.fonts.load('400 40px Rak').then(parti,parti);
function parti(){avvia();
  if(S){ct.children[0]._v=true;
    if(secco){INIZIO.forEach(function(q){S.aggiungi(q[0],q[1],q[2],q[3],true)});mese(10.3,true);S.mese(10.3,true);S.impronta(LIBERO)}
    else{racc=1;INIZIO.forEach(function(q){S.aggiungi(q[0],q[1],q[2],q[3]).attesa=true});mese(3.6,true);S.mese(3.6,true);S.impronta(LIBERO);S.render();
      var h=document.documentElement;setTimeout(function(){if(h.classList.contains('u3d'))S.dormi(true)},700);
      var asp=setInterval(function(){if(!h.classList.contains('is-in')||h.classList.contains('u3d'))return;clearInterval(asp);S.dormi(false);
        S.piante.slice().forEach(function(p,i){setTimeout(function(){p.attesa=false},350+i*230)});
        setTimeout(function(){var t0=performance.now();(function giro(t){if(!racc)return;var k=Math.min(1,(t-t0)/4200),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;mese(3.6+6.7*e,true);if(k<1)requestAnimationFrame(giro);else racc=0})(t0)},2000)},90)}
    S.prepara(CAT.map(function(c){return c.k}))}
  else mese(10.3,true);
  cambiato()}
addEventListener('resize',riga);

/* ---- la foto da mandare: la vasca, le misure, le piante ---- */
function carta(){var W=1080,H=1350,c=document.createElement('canvas'),g=c.getContext('2d'),s=Q.st,v=S.S.vista;c.width=W;c.height=H;g.fillStyle='#008169';g.fillRect(0,0,W,H);
  S.S.vista='gioco';g.drawImage(S.foto(W,830,{x:.93,su:.94,giu:.9},0),0,215);S.S.vista=v;S.vivo();
  g.fillStyle='#fff';g.textBaseline='alphabetic';g.font='104px Rak,Georgia,serif';g.fillText('Il mio giardino',64,142);g.font='500 37px Rad,sans-serif';g.fillText(s.w+' × '+s.d+' metri, circa '+mq()+' metri quadri'+(s.comune.trim()?', '+s.comune.trim():''),66,204);
  g.fillStyle='#33211a';g.fillRect(0,1052,W,298);g.fillStyle='#fff';g.font='500 35px Rad,sans-serif';var r=unisci(elenco()).split(' '),l='',y=1122;r[0]=(r[0]||'').replace(/^./,function(x){return x.toUpperCase()});r.forEach(function(p,i){if(g.measureText(l+p).width>W-130&&y<1240){g.fillText(l,64,y);y+=48;l=''}l+=p+' '});g.fillText(l.trim()+'.',64,y);
  g.fillStyle='#ecd9b0';g.font='46px Rak,Georgia,serif';g.fillText('Il Pollicione, Paladina',64,1312);return c}
/* ---- dal foglio al prato: lo stesso giardino, a matita e acquerello e poi vero ---- */
var vecchio=true;
function schizzo(c,o){var W=o.width,H=o.height,g=o.getContext('2d'),p=document.createElement('canvas'),q=p.getContext('2d'),i,x,y;p.width=Math.round(W/11);p.height=Math.round(H/11);q.drawImage(c,0,0,p.width,p.height);
  g.globalAlpha=1;g.fillStyle='#f8f6ee';g.fillRect(0,0,W,H);g.globalAlpha=.5;g.imageSmoothingQuality='high';g.drawImage(p,3,2,W,H);g.globalAlpha=1;
  var a=c.getContext('2d').getImageData(0,0,W,H).data,d=g.getImageData(0,0,W,H),b=d.data,L=new Float32Array(W*H);
  for(i=0;i<W*H;i++){var k=a[i*4+3]/255;L[i]=k*(.3*a[i*4]+.59*a[i*4+1]+.11*a[i*4+2])+(1-k)*236}
  for(y=1;y<H-1;y++)for(x=1;x<W-1;x++){i=y*W+x;var gx=L[i-W+1]+2*L[i+1]+L[i+W+1]-L[i-W-1]-2*L[i-1]-L[i+W-1],gy=L[i+W-1]+2*L[i+W]+L[i+W+1]-L[i-W-1]-2*L[i-W]-L[i-W+1],m=Math.min(1,Math.max(0,Math.sqrt(gx*gx+gy*gy)-46)/250);
    if(m>0){var r=Math.sin(x*12.9898+y*78.233)*43758.5453;r-=Math.floor(r);m*=.62+.5*r;m=Math.min(.86,m);b[i*4]+=(52-b[i*4])*m;b[i*4+1]+=(58-b[i*4+1])*m;b[i*4+2]+=(56-b[i*4+2])*m}}
  g.putImageData(d,0,0)}
function confronta(){if(!S||!vecchio)return;vecchio=false;var v=S.S.vista;S.S.vista='gioco';var c=S.foto(1080,830,{x:.9,su:.84,giu:.88},0),n=S.foto(1080,860,{x:.94,su:.94,giu:.94},1),g=$('c2').getContext('2d');S.S.vista=v;S.vivo();g.fillStyle='#008169';g.fillRect(0,0,1080,830);g.drawImage(c,0,0);schizzo(c,$('c1'));g=$('c3').getContext('2d');g.clearRect(0,0,1080,860);g.drawImage(n,0,0)}
B.confronto($('cf'));
if('IntersectionObserver' in window)new IntersectionObserver(function(e){if(e[0].isIntersecting)confronta()},{rootMargin:'260px'}).observe($('lc'));
if('IntersectionObserver' in window)new IntersectionObserver(function(e){if(e[0].isIntersecting)confronta()},{rootMargin:'260px'}).observe($('c3'));
$('foto').onclick=function(){if(!S)return;fotoFatta=true;m.agg();carta().toBlob(function(b){var f;try{f=new File([b],'il-mio-giardino.jpg',{type:'image/jpeg'})}catch(e){}
  if(f&&navigator.canShare&&navigator.canShare({files:[f]})&&!U.fine){navigator.share({files:[f]}).catch(function(){});return}
  if(!U.fine){var u=URL.createObjectURL(b),v=document.createElement('div');v.className='ve0';v.innerHTML='<p>Tieni premuto sulla foto per salvarla, poi mandacela.</p><img alt="Il giardino composto, con misure e piante"><button type="button">Chiudi</button>';v.querySelector('img').src=u;v.querySelector('button').onclick=function(){v.remove();URL.revokeObjectURL(u)};document.body.appendChild(v);v.querySelector('button').focus();return}
  var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='il-mio-giardino.jpg';a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},4000)},'image/jpeg',.92)};

/* ---- il catalogo e le fotografie dal loro sito ---- */
$('vl').innerHTML=['ulivo','palchi','melograno','bonsai','sughera','acero','lager'].map(function(k){return'<li>'+{ulivo:'Ulivo secolare Farga',palchi:'Ulivo a palchetti',melograno:'Melograno esemplare',bonsai:'Bonsai giapponese',sughera:'Sughere altissime',acero:'Aceri giapponesi',lager:'Lagerstroemie'}[k]+'<i data-i="'+PER[k].i+'"></i></li>'}).join('');
[].forEach.call($('vl').querySelectorAll('i'),function(e){casella(e,+e.dataset.i)});
var UP='https://www.ilpollicione.it/wp-content/uploads/';
function foto(d,src,alt,w,h){var im=new Image();im.loading='lazy';im.decoding='async';im.referrerPolicy='no-referrer';im.alt=alt;im.width=w;im.height=h;im.onerror=function(){im.remove();if(d.id==='f1'){d.style.backgroundImage='url(ulivo.webp)';$('vt').textContent='Quello vero ti aspetta in vivaio.'}else{var f=d.closest('figure')||d;f.remove();if(!$('lf').children.length)$('lf').hidden=true}};im.src=UP+src;d.appendChild(im)}
foto($('f1'),'2023/01/3.1-Ulivo-Centenaio-Leccino.jpg','Ulivo centenario Leccino in vivaio, con il tronco largo e scavato',720,960);
foto($('f2'),'2023/01/Vivaio-Il-pollicione-1.jpg','Il vivaio al tramonto: ulivi monumentali e, davanti, le yucche',2000,1500);
[['2022/11/Render-500.jpg','Sullo schermo','Il rendering di un giardino su un portatile',500,500],['2022/11/Realizzazione-500.jpg','Con le carriole','Un giardino in lavorazione: prato, carriole e un ulivo a palchetti',500,500],['2023/01/1-responsive.jpg','Finito','Un giardino finito: prato, lastre chiare, bossi e graminacee',500,900],['2023/02/IMG_0078-1-1-scaled.jpg','E l\'ulivo in fondo','Una piscina con il prato intorno e un ulivo sul fondo',2560,1920]
].forEach(function(r){var f=document.createElement('figure'),d=document.createElement('div');d.className='ft';f.appendChild(d);f.insertAdjacentHTML('beforeend','<figcaption>'+r[1]+'</figcaption>');$('lf').appendChild(f);foto(d,r[0],r[2],r[3],r[4])});

/* ---- aperti adesso? ---- */
(function(){var g=ora.getDay(),t=ora.getHours()*60+ora.getMinutes(),k=(ora.getMonth()+1)+'-'+ora.getDate(),x,a=g===6?840:900,A=g===6?'14':'15';
  if({'12-24':1,'12-25':1,'12-26':1,'12-31':1,'1-1':1,'1-6':1}[k])x='Nei giorni di festa gli orari possono cambiare: meglio un messaggio.';
  else if(t<720)x=t<540?'Stamattina siamo in vivaio dalle 9, su prenotazione.':'Adesso siamo in vivaio, su prenotazione: scrivici prima di partire.';
  else if(g===0)x='Oggi abbiamo chiuso a mezzogiorno. Domani pomeriggio apriamo alle 15.';
  else if(t<a)x='Oggi riapriamo alle '+A+'.';
  else if(t<1080)x='Adesso il vivaio è aperto, fino alle 18.';
  else x='Oggi abbiamo chiuso alle 18. '+(g===6?'Domani mattina ci siamo, su prenotazione.':'Domani pomeriggio apriamo alle '+(g===5?'14':'15')+'.');
  $('vivo').textContent=x})();

window.VASCA=function(){return S};
})();
