(function(){
'use strict';
var $=function(i){return document.getElementById(i)},de=document.documentElement,X=CIELO.fai(43.5247,13.6173),RM=U.reduce,FERMO=RM||/[?&]nointro/.test(location.search),
    ora=new Date(),FINE=X.roma(2027,1,31,23,59),promo=+ora<=FINE,G={},GI=['dom','lun','mar','mer','gio','ven','sab'],MB=['gen','feb','mar','apr','mag','giu','lug','ago','set','ott','nov','dic'];
function piu(iso,n){var d=B.dt(iso);d.setDate(d.getDate()+n);return B.iso(d)}
function maiu(s){return s.charAt(0).toUpperCase()+s.slice(1)}
function tra(v,a,z){return v<a?a:v>z?z:v}

/* ==== un giorno a Sirolo: alba, tramonto, la luna che esce dal mare ==== */
function zero(f,a,b){for(var i=0;i<32;i++){var c=(a+b)/2;f(c)<0?a=c:b=c}return (a+b)/2}
function giorno(iso){if(G[iso])return G[iso];var p=iso.split('-').map(Number),h=function(a,b){return X.roma(p[0],p[1],p[2],a,b||0)};
  var g=G[iso]={iso:iso,alba:zero(function(t){return X.sole(t).al+.83},h(3),h(11)),tram:zero(function(t){return -(X.sole(t).al+.83)},h(13),h(22,40)),mezzo:h(12,15),su:[],ser:null},f=X.fase(h(21));
  g.az=X.sole(g.alba).az;g.q=f.q;g.cresce=f.cresce;
  for(var t=h(0)-15*36e5;t<h(23,50)+3*36e5;t+=6e5)if(X.luna(t).al<-.83&&X.luna(t+6e5).al>=-.83){var m=zero(function(x){return X.luna(x).al+.83},t,t+6e5);g.su.push({t:m,az:X.luna(m).az});if(m>g.tram-100*6e4&&m<h(23,30))g.ser=m}
  g.alta=X.luna(g.tram).al>4;
  g.K=[[0,g.alba-52*6e4],[150,g.alba],[420,g.alba+95*6e4],[560,g.mezzo],[690,g.tram-75*6e4],[800,g.tram+6*6e4],[1000,g.tram+175*6e4]];return g}
function tempo(g,v){var K=g.K;for(var i=1;i<K.length;i++)if(v<=K[i][0])return K[i-1][1]+(K[i][1]-K[i-1][1])*(v-K[i-1][0])/(K[i][0]-K[i-1][0]);return K[K.length-1][1]}
function valore(g,t){var K=g.K;if(t<=K[0][1])return 0;for(var i=1;i<K.length;i++)if(t<=K[i][1])return K[i-1][0]+(K[i][0]-K[i-1][0])*(t-K[i-1][1])/(K[i][1]-K[i-1][1]);return 1000}

/* ==== le scelte ==== */
var oggi=B.iso(ora),domani=piu(oggi,1),primo=+ora<giorno(oggi).alba?oggi:domani;
var CAM=[{k:'Standard',v:'corte',s:'sul giardino',d:'la camera standard'},{k:'Deluxe',v:'deluxe',s:'sul giardino',d:'la deluxe',f:'deluxe-01_a88fc7f240dac6013342bd6b5e76b97b.jpg'},{k:'Deluxe con patio',r:'Deluxe\ncon patio',v:'patio',s:'sul patio',d:'la deluxe con patio',f:'patio-01_dc981207838cdc4ecf07dfd3be95c6da.jpg'},{k:'Deluxe vista mare',r:'Deluxe\nvista mare',v:'mare',s:'sul mare',d:'la deluxe vista mare',f:'vista-mare-01_541197b08154ecd055de9e89b09b9a36.jpg'}];
var SPA=[{k:'',t:'Per ora no'},{k:'esclusiva',t:'Spa in esclusiva serale',s:'per due',m:'la Spa in esclusiva serale'},{k:'dinner',t:'Dinner and Spa',m:'il pacchetto Dinner and Spa'},{k:'magia',t:'Magia di Coppia',m:'il pacchetto Magia di Coppia'},{k:'tempo',t:'Tempo Insieme',m:'il pacchetto Tempo Insieme'},{k:'fuga',t:'Fuga Wellness',m:'il pacchetto Fuga Wellness'},{k:'day',t:'Day Spa',m:'la Day Spa'},{k:'party',t:'Party Spa',s:'fino a 8-10 persone',m:'il Party Spa'}];
var S={cam:3,arr:null,notti:2,pers:2,spa:''},nome='',nota='';
function piena(i){var a=giorno(piu(i,-1)).q,b=giorno(i).q,c=giorno(piu(i,1)).q;return b>.97&&b>=a&&b>c}
var PIENE=[];for(var i=2;i<130&&PIENE.length<2;i++){var dd=piu(oggi,i);if(piena(dd))PIENE.push(dd)}
S.arr=PIENE[0]||piu(oggi,7);

/* ==== la finestra ==== */
var F=window.FIN?FIN($('cv'),$('ri')):null,cur={g:giorno(primo),v:190,ap:FERMO?1:0,ex:0,exm:0,vista:'mare'},K=[-9,-9,-9,-9,-9,-9,-9],TW={},vis=true,sporco=true,ultimo=0,passo=33,lento=false,med=[],mosso=false,BG=null,P0='';
if(F){F.u.uE=[0,.95];F.u.uVe=1;F.u.uH=86;F.u.uFo=.8;F.u.uCa=0;F.u.uOg=0;F.u.uOy=0;F.u.uK=K;F.u.uAp=cur.ap;F.u.uP=[1,.62,0,0]}else de.classList.add('nogl');
function anima(k,da,a,ms,f,poi){TW[k]={da:da,a:a,ms:ms,t0:performance.now(),f:f,poi:poi}}
function molle(q){return q<.5?4*q*q*q:1-Math.pow(-2*q+2,3)/2}
function luce(){var g=cur.g,t=tempo(g,cur.v),s=X.sole(t),l=X.luna(t),su=null,i;for(i=0;i<g.su.length;i++)if(g.su[i].t<=t+12e5)su=g.su[i];
  var u=F?F.u:{},f=X.fase(t),dz=(s.az-g.az+540)%360-180,P=LUCE(u,{al:s.al,mattina:s.az<180,daz:dz},{al:l.al,daz:su?l.az-su.az:90,q:f.q,cresce:f.cresce});
  if(F){u.uP=[cur.vista==='mare'?1:0,cur.vista==='mare'?.62:.30,u.uP[2],cur.vista==='mare'?0:.30+.95*tra(1-Math.abs(s.al-3)/11,0,1)];u.uH=cur.vista==='mare'?86:46}
  if(P.muro!==P0){P0=P.muro;var r=de.style;r.setProperty('--muro',P.muro);r.setProperty('--tx',P.chiaro?'#f6f0e5':'#262526');r.setProperty('--tx2',P.chiaro?'#dccfbe':P.Y<.36?'#262526':'#4a4541');r.setProperty('--ln',P.chiaro?'#f6f0e54d':'#26252647');r.setProperty('--bri',P.chiaro?.62:1);de.classList.toggle('chiaro',P.chiaro);
    document.querySelector('meta[name=theme-color]').content=P.muro}
  if(BG){var n=tra((6-s.al)/14,0,1),dx=tra(-dz/60,-1,1);BG.luce({sx:s.al>0?-6-dx*6:4,sy:s.al>0?8+10*tra(1-s.al/40,0,1):12,f:P.chiaro?.62:.34})}
  /* sole o luna sul cursore */
  var k=(t-g.tram)/6e4,no=k>14||t<g.alba-6*6e4;de.style.setProperty('--so',no?'radial-gradient(circle at 36% 34%,#fffdf2 0 34%,#e4dfcf 70%,#bdb7a8)':'');de.style.setProperty('--al',no?'#cfd6ff38':'#ffb45a90');
  var or=X.ora(t);$('oo').textContent=or;var fr=mosso?frase(g,t):U.fine?'Trascinate il sole.':'Spostate il sole col dito.';if($('of').textContent!==fr)$('of').textContent=fr;$('ora').setAttribute('aria-valuetext',or+', '+frase(g,t));sporco=true}
function frase(g,t){var m=(t-g.alba)/6e4,k=(t-g.tram)/6e4,p=g.iso===primo?'':GI[B.dt(g.iso).getDay()]+' '+B.dt(g.iso).getDate()+' '+MB[B.dt(g.iso).getMonth()]+': ',f,mare=cur.vista==='mare';
  if(m<-30)f='è ancora buio.';else if(m<-7)f='il cielo si schiarisce.';else if(m<4)f=mare?'il sole esce dal mare.':'esce il sole.';else if(m<38)f=mare?'il sole è appena uscito dal mare.':'la prima luce in giardino.';else if(m<100)f='la luce entra in camera.';
  else if(k<-150)f='giorno pieno.';else if(k<-60)f='pomeriggio.';else if(k<-4)f='il sole ci scende alle spalle.';
  else if(g.ser&&g.q>.5&&(t-g.ser)/6e4>-5&&(t-g.ser)/6e4<38)f=mare?'la luna esce dal mare.':'sorge la luna.';else if(k<24)f='il cielo diventa rosa.';else if(k<62)f=mare?'viene sera.':'si accendono le luci.';else f=g.ser&&t>g.ser||g.alta?'notte, con la luna.':'notte, si vedono le stelle.';return p?p+f:maiu(f)}
function giro(t){requestAnimationFrame(giro);
  for(var k in TW){var w=TW[k],q=Math.min(1,(t-w.t0)/w.ms);if(q<0)q=0;w.f(w.da+(w.a-w.da)*(w.lin?q:molle(q)),q);if(q>=1){delete TW[k];if(w.poi)w.poi()}sporco=true}
  if(!F||!vis||document.hidden)return;
  if(!RM&&!lento){var mx=cur.exm+.07*Math.sin(t*.00031);if(Math.abs(mx-cur.ex)>.0004)cur.ex+=(mx-cur.ex)*.06}
  if(!sporco&&(RM||lento||t-ultimo<passo))return;
  /* un telefono che fatica ridisegna solo quando si tocca qualcosa */
  if(ultimo&&!lento){med.push(t-ultimo);if(med.length>14){med.shift();var s=med.slice().sort(function(a,b){return a-b})[7];if(s>120)lento=true;else if(s>46&&!F.basso){F.basso=true;F.scala(1);med=[]}}}
  ultimo=t;sporco=false;var r=$('ri').getBoundingClientRect(),c=(r.top+r.height/2-innerHeight/2)/innerHeight;F.u.uCa=cera*(RM?1:.93+.05*Math.sin(t*.0113)+.04*Math.sin(t*.0231+2)+.02*Math.sin(t*.047));F.u.uE[0]=cur.ex;F.u.uE[1]=.95+.22*tra(c,-1,1);F.u.uAp=cur.ap;if(F.disegna()&&!cur.pronta){cur.pronta=true;de.classList.add('viva')}}
function ridimensiona(){if(F){F.misura();sporco=true}piccola()}
/* sul telefono, mentre si sceglie, la finestra si fa piu' piccola e resta tutta in vista */
var PAE=$('pa'),PK=1;function piccola(){var k=1;if(innerWidth<900){var r=PAE.getBoundingClientRect(),vis=innerHeight*.44,ap=$('ri').offsetHeight,h=PAE.offsetHeight,top=PAE.parentNode.getBoundingClientRect().top+(PAE._n||0),su=tra((vis-h-top)/170,0,1);k=1-(1-tra((vis-(h-ap-58)-4)/(ap+50),.5,1))*U.out(su);de.style.setProperty('--st',su>.02?1:0)}if(Math.abs(k-PK)>.001){PK=k;PAE.style.setProperty('--k',k.toFixed(4))}}
function natura(){var s=PAE.style.position;PAE.style.position='relative';PAE.style.top='0';PAE._n=PAE.getBoundingClientRect().top-PAE.parentNode.getBoundingClientRect().top;PAE.style.position=s;PAE.style.top=''}
function vaiA(v,ms){anima('v',cur.v,v,FERMO&&!mosso?1:ms||1500,function(x){cur.v=x;$('ora').value=x;luce()})}
function sassi(n){for(var i=0;i<7;i++)(function(i){var on=i<n;if(on&&K[i]<-5){K[i]=.9;var w={da:0,a:1,ms:RM?1:620,t0:performance.now()+i*30,lin:1,f:function(x){K[i]=x<.52?.9*(1-x*x/.2704):x<.80?.10*(1-Math.pow((x-.66)/.14,2)):x<1?.022*(1-Math.pow((x-.90)/.10,2)):0}};TW['k'+i]=w}else if(!on&&K[i]>-5){delete TW['k'+i];K[i]=-9;sporco=true}})(i)}
/* si chiude la tenda, cambia quello che c'e' fuori, si riapre */
function apri(v){if(v===cur.vista&&cur.ap>.9)return;$('ri').style.setProperty('--fi','url(finestra-'+v+'.webp)');if(!F){cur.vista=v;luce();return}
  anima('t',cur.ap,0,RM?1:430,function(x){cur.ap=x},function(){F.vista(v,function(){cur.vista=v;luce();anima('t',cur.ap,1,RM?1:1050,function(x){cur.ap=x})})})}

/* il dito: sulla riga o direttamente sulla finestra */
function tocca(){if(!mosso){mosso=true}delete TW.v}
$('ora').addEventListener('input',function(){tocca();cur.v=+this.value;luce()});
(function(){var c=$('cv'),p=null;c.addEventListener('pointerdown',function(e){p={x:e.clientX,v:cur.v,m:false};try{c.setPointerCapture(e.pointerId)}catch(q){}});
  c.addEventListener('pointermove',function(e){if(!p)return;var d=e.clientX-p.x;if(!p.m&&Math.abs(d)<5)return;p.m=true;tocca();cur.v=tra(p.v+d/c.clientWidth*820,0,1000);$('ora').value=cur.v;cur.exm=tra(d/c.clientWidth,-.5,.5)*.36;luce()});
  ['pointerup','pointercancel'].forEach(function(t){c.addEventListener(t,function(){p=null;cur.exm=0})});
  if(U.fine)addEventListener('pointermove',function(e){if(!p)cur.exm=(e.clientX/innerWidth-.5)*.34},{passive:true});
  addEventListener('deviceorientation',function(e){if(e.gamma==null||p||U.fine)return;cur.exm=tra(e.gamma/38,-1,1)*.30},{passive:true})})();
/* se il telefono toglie la memoria al disegno vivo, torna la finestra ferma */
$('cv').addEventListener('webglcontextlost',function(e){e.preventDefault();F=null;de.classList.remove('viva');de.classList.add('nogl')});
if('IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;ultimo=0;sporco=true},{rootMargin:'40px'}).observe($('cv'));
addEventListener('resize',ridimensiona);addEventListener('load',ridimensiona);

/* ==== titolo ==== */
$('t1').textContent=(primo===oggi?'Oggi':'Domani')+' il sole esce';$('t2').textContent='dal mare alle '+X.ora(giorno(primo).alba)+'.';

/* ==== quattro finestre ==== */
$('qf').innerHTML=CAM.map(function(c,i){return'<button type="button" aria-pressed="false" data-i="'+i+'"><i style="background-image:url(finestra-'+c.v+'.webp)"></i><b>'+c.k+'</b><small>'+c.s+'</small></button>'}).join('');
$('qf').onclick=function(e){var b=e.target.closest('button');if(!b)return;S.cam=+b.dataset.i;data(false);apri(CAM[S.cam].v);foto();tutto()};
/* la camera vera, se la fotografia arriva */
function foto(){var c=CAM[S.cam],f=$('fv');f.hidden=true;f.innerHTML='';if(!c.f)return;var im=new Image();im.referrerPolicy='no-referrer';im.decoding='async';im.alt=maiu(c.d)+' del San Michele';im.width=600;im.height=400;im.onload=function(){if(CAM[S.cam]!==c)return;f.innerHTML='';f.appendChild(im);f.insertAdjacentHTML('beforeend','<figcaption>'+maiu(c.d)+', in fotografia.</figcaption>');f.hidden=false};im.src='https://sanmichelesirolo.it/media/zoo/images/'+c.f}

/* ==== i giorni, con la luna di ogni notte ==== */
function lunetta(q,cr){var k=(Math.abs(1-2*q)*8).toFixed(2);return'<svg viewBox="-9.5 -9.5 19 19" aria-hidden="true"><circle class="lo" r="8"/><path class="lx" d="M0-8A8 8 0 0 1 0 8A'+k+' 8 0 0 '+(q<.5?0:1)+' 0-8Z"'+(cr?'':' transform="scale(-1 1)"')+'/></svg>'}
(function(){var h='',m=-1;for(var i=1;i<=120;i++){var k=piu(oggi,i),d=B.dt(k),g=giorno(k);if(d.getMonth()!==m){m=d.getMonth();h+='<span>'+B.L.it.mesi[m]+'</span>'}
    h+='<button type="button" data-d="'+k+'" class="'+(d.getDay()%6===0||d.getDay()===5?'we':'')+'" aria-pressed="false" aria-label="'+B.data(d)+(piena(k)?', luna piena':'')+'"><i>'+GI[d.getDay()]+'</i><b>'+d.getDate()+'</b>'+lunetta(g.q,g.cresce)+'</button>'}
  $('st').innerHTML=h;$('lu').innerHTML='<span>Luna piena</span>'+PIENE.map(function(k){var d=B.dt(k);return'<button type="button" class="ch" data-d="'+k+'" aria-pressed="false">'+lunetta(1,true)+'<span>'+GI[d.getDay()]+' '+d.getDate()+' '+MB[d.getMonth()]+'</span></button>'}).join('')})();
function scegli(e){var b=e.target.closest('button');if(!b)return;S.arr=b.dataset.d;data(true);tutto();if(this.id==='lu')mostra(true)}
$('st').onclick=scegli;$('lu').onclick=scegli;
function mostra(l){var b=$('st').querySelector('[data-d="'+S.arr+'"]');if(b)$('st').scrollTo({left:b.offsetLeft-$('st').clientWidth/2+b.offsetWidth/2,behavior:l&&!RM?'smooth':'auto'})}
/* la finestra passa al giorno scelto; se la luna esce dal mare quella sera, si va a vederla */
function data(vai){var g=giorno(S.arr),n=cur.g!==g;cur.g=g;mosso=true;if(vai)vaiA(g.ser&&g.q>.55?valore(g,g.ser+22*6e4):190,n?1900:1200);else if(n)luce()}
function serata(g){var o=X.ora,s='<b>'+maiu(B.data(g.iso))+'.</b> ';
  if(g.q>.975&&g.ser){var d=(g.ser-g.tram)/6e4;s+='Luna piena: esce dal mare alle '+o(g.ser)+(Math.abs(d)<14?', mentre il sole tramonta.':d>0?', '+Math.round(d/5)*5+' minuti dopo il tramonto.':', prima ancora del tramonto.')}
  else if(g.ser&&g.q>.5)s+='La luna esce dal mare alle '+o(g.ser)+'.';else if(g.alta)s+='Al tramonto, alle '+o(g.tram)+', la luna è già in cielo.';else s+='In prima serata non c\'è luna: si vedono più stelle.';
  return s+' La mattina dopo il sole esce alle '+o(giorno(piu(g.iso,1)).alba)+'.'}

/* ==== notti, persone, Spa ==== */
var FO=['M4 17C5 8 17 4 28 6c10 2 17 8 15 15-2 8-13 11-23 10C10 30 3 25 4 17Z','M5 20C4 11 13 5 24 5c11 0 20 6 20 14 0 9-10 13-21 13C13 32 6 28 5 20Z','M3 18C6 9 16 7 26 7c12 0 19 5 19 12 0 8-9 12-20 12C13 31 1 27 3 18Z'];
$('sa').innerHTML=[1,2,3,4,5,6,7].map(function(n){return'<button type="button" data-n="'+n+'" aria-pressed="false" aria-label="'+(n===1?'una notte':n+' notti')+'"><svg viewBox="0 0 48 38" preserveAspectRatio="xMidYMid meet"><path d="'+FO[n%3]+'"/><path class="v" d="M'+(9+n)+' 24Q22 '+(12+n)+' 38 '+(20-n%4)+'"/></svg></button>'}).join('');
$('sa').onclick=function(e){var b=e.target.closest('button');if(!b)return;S.notti=+b.dataset.n;sassi(S.notti);data(false);tutto()};
var PE=['','da soli','in due','in tre','in quattro'];
$('qu').innerHTML=[1,2,3,4].map(function(n){return'<button type="button" class="ch" data-n="'+n+'" aria-pressed="false">'+maiu(PE[n])+'</button>'}).join('');
$('qu').onclick=function(e){var b=e.target.closest('button');if(!b)return;S.pers=+b.dataset.n;tutto()};
$('co').innerHTML=SPA.map(function(s){return'<button type="button" class="ch" data-k="'+s.k+'" aria-pressed="false"><span>'+s.t+(s.s?' <small>'+s.s+'</small>':'')+'</span></button>'}).join('');
$('co').onclick=function(e){var b=e.target.closest('button');if(!b)return;S.spa=b.dataset.k;data(false);oggetto(S.spa);if(S.spa==='esclusiva'||S.spa==='dinner'||S.spa==='magia'){var g=cur.g;if(tempo(g,cur.v)<g.tram+30*6e4)vaiA(valore(g,g.tram+64*6e4),1900)}tutto()};
/* sul davanzale: candela, calici, asciugamani, tazze, corbezzolo */
var OGG={esclusiva:1,dinner:2,party:2,fuga:3,day:3,tempo:4,magia:5},cera=0;
function oggetto(k){if(!F)return;var n=OGG[k]||0,u=F.u;function metti(){u.uOg=n;if(!n){u.uOy=0;sporco=true;return}TW.o={da:.5,a:0,ms:RM?1:560,t0:performance.now(),f:function(x,q){u.uOy=.5*(1-Math.min(1,q*1.12))*(1-Math.min(1,q*1.12));}};anima('c',cera,n===1?1:0,RM?1:1500,function(x){cera=x})}
  if(n===u.uOg)return;if(!cur.ogg){F.oggetti('davanzale.webp',function(){cur.ogg=true;metti()});return}if(cera&&n!==1)anima('c',cera,0,RM?1:300,function(x){cera=x});metti()}

/* ==== il messaggio ==== */
function periodo(){var a=B.dt(S.arr),z=B.dt(piu(S.arr,S.notti)),sa=a.getFullYear()===z.getFullYear(),sm=sa&&a.getMonth()===z.getMonth(),G2=B.L.it.G,M=B.L.it.mesi;
  return'da '+G2[a.getDay()]+' '+a.getDate()+(sm?'':' '+M[a.getMonth()])+(sa?'':' '+a.getFullYear())+' a '+G2[z.getDay()]+' '+z.getDate()+' '+M[z.getMonth()]}
function anno(){return B.dt(piu(S.arr,S.notti)).getFullYear()}
var NU=['','una persona','due persone','tre persone','quattro persone'];
function spa(){return SPA.filter(function(s){return s.k===S.spa})[0]}
function ogg(){return CAM[S.cam].k+', '+periodo()+' '+anno()}
function testo(){var s=spa(),uno=S.pers===1,r='Buongiorno,\n'+(uno?'vorrei':'vorremmo')+' prenotare '+CAM[S.cam].d+' per '+NU[S.pers]+', '+periodo()+' '+anno()+' ('+(S.notti===1?'una notte':S.notti+' notti')+').';
  if(s.k==='party')r+='\nCi interessa anche il Party Spa: quanti possiamo essere?';else if(s.k)r+='\n'+(uno?'Mi':'Ci')+' piacerebbe anche '+s.m+'.';
  if(nota.trim())r+='\n'+nota.trim();
  r+=promo?'\n'+(uno?'Ho':'Abbiamo')+' il codice XMAS10: '+(uno?'mi':'ci')+' dite disponibilità e prezzo con i due sconti del 10%?':'\n'+(uno?'Mi':'Ci')+' dite disponibilità e prezzo?';
  return r+'\n\nGrazie'+(nome.trim()?',\n'+nome.trim():'')}
function mancano(){var f=B.dt('2027-01-31'),o=B.dt(oggi),n=Math.round((f-o)/864e5);return n>1?'mancano '+n+' giorni':n===1?'manca un giorno':'è l\'ultimo giorno'}
function segna(r,k,v,a){[].forEach.call($(r).querySelectorAll('button'),function(b){b.setAttribute(a||'aria-pressed',String(b.dataset[k])===String(v))})}
function tutto(){segna('qf','i',S.cam);segna('sa','n',S.notti);segna('st','d',S.arr);segna('lu','d',S.arr);segna('qu','n',S.pers);segna('co','k',S.spa);[].forEach.call($('sa').children,function(b){b.classList.toggle('su',+b.dataset.n<=S.notti)});
  $('gd').innerHTML=serata(giorno(S.arr));$('nn').innerHTML='<b>'+(S.notti===1?'Una notte':S.notti+' notti')+'</b>, fino a '+B.data(piu(S.arr,S.notti))+'. Un sasso per notte.';
  $('og').textContent=ogg();var t=testo();$('ms').textContent=t;$('mg').href='mailto:info@sanmichelesirolo.it?subject='+encodeURIComponent(ogg())+'&body='+encodeURIComponent(t.replace(/\n/g,'\r\n'));
  if(BG){var s=spa();BG.agg({camera:CAM[S.cam].r||CAM[S.cam].k,date:maiu(periodo()),resto:(S.notti===1?'Una notte':S.notti+' notti')+', '+(S.pers===1?'per uno':'per '+['','','due','tre','quattro'][S.pers])+(s.k?'. '+s.t:'')+'.',mancano:mancano()})}}
$('mc').onclick=function(){B.copia(testo(),this)};
B.passi($('ps'),{gruppi:[{id:'nome',t:'Il vostro nome',tipo:'testo',val:'',len:40,ph:'Nome e cognome',ac:'name'},{id:'nota',t:'Altro da dirci?',s:'Un anniversario, un orario di arrivo, un\'allergia.',tipo:'area',val:'',len:240}],on:function(s){nome=s.nome||'';nota=s.nota||'';if($('og').textContent)tutto()}});

/* ==== il biglietto: c'e' fino al 31 gennaio ==== */
if(promo){if(U.fine)$('bs').textContent='Trascinate lungo la riga tratteggiata, da sinistra a destra.';BG=BIGLIETTO($('cb'),$('bb'),{fatto:function(ok){$('bs').innerHTML=ok?'<b>Copiato.</b> Incollate XMAS10 nel campo dedicato quando prenotate.':'Il codice è <b>XMAS10</b>: va nel campo dedicato quando prenotate.';$('ba').hidden=false}});
  $('ba').innerHTML='<a class="bt" href="https://booking.passepartout.cloud/booking?oidPortale=10800&lingua=it" target="_blank" rel="noopener">Prenoto sul sito</a><a class="bt bt--l" href="#email">Scrivo l\'email</a>'}
else{$('codice').hidden=true;$('pr').hidden=true;$('dp').textContent='La prenotazione online è sempre aperta.';$('vai2').textContent='Leggo l\'email';$('vai2').href='#email'}

/* ==== le fotografie stanno sul loro sito: se una non arriva, al suo posto c'e' un disegno ==== */
[['images/sirolo.jpg','Le Due Sorelle','','l','due-sorelle','#6fa3bd'],['images/giardino-rid.jpg','Il giardino','con vista panoramica','','giardino','#6d7a55'],['images/spa-rid.jpg','La Spa','anche in esclusiva, la sera','','spa','#3a3a4c'],['images/piscina-rid.jpg','La piscina','','','piscina','#2fa9cf'],['images/colazione-rid.jpg','La colazione','','','colazione','#dcc3a4']
].forEach(function(r){var f=document.createElement('figure'),d=document.createElement('div'),im=new Image();f.className=r[3];d.style.background=r[5];im.loading='lazy';im.decoding='async';im.referrerPolicy='no-referrer';im.alt=r[1]+' del San Michele Relais & Spa';im.width=r[3]?1680:800;im.height=r[3]?637:1000;
  im.onerror=function(){im.onerror=null;im.alt=r[1]+', disegno';im.src='disegno-'+r[4]+'.webp'};im.src='https://sanmichelesirolo.it/'+r[0];d.appendChild(im);f.appendChild(d);f.insertAdjacentHTML('beforeend','<figcaption>'+r[1]+(r[2]?'<small>'+r[2]+'</small>':'')+'</figcaption>');$('fg').appendChild(f)});

/* ==== si comincia ==== */
$('vai').onclick=function(){var h=$('scelta').querySelector('h2').getBoundingClientRect().top+scrollY;U.scrollTo(h-(innerWidth<900?innerHeight*.44+24:90))};
natura();addEventListener('resize',natura);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){natura();piccola()});U.onScroll(piccola);ridimensiona();luce();tutto();foto();mostra(false);sassi(S.notti);if(FERMO)for(i=0;i<7;i++)if(i<S.notti){delete TW['k'+i];K[i]=0}
if(F)F.vista('mare',function(){luce()});var viste=false;function altre(){if(viste||!F)return;viste=true;['patio','deluxe','corte'].forEach(function(v,i){setTimeout(function(){F.prepara(v)},i*500)});setTimeout(function(){new Image().src='davanzale.webp'},1600)}U.onScroll(function(y){if(y>40)altre()});
requestAnimationFrame(giro);
if(!FERMO){cur.v=70;luce();var asp=setInterval(function(){if(!de.classList.contains('is-in')||de.classList.contains('u3d')||(F&&!cur.pronta))return;clearInterval(asp);
  anima('t',0,1,2600,function(x){cur.ap=x});TW.v={da:70,a:190,ms:4200,t0:performance.now()+500,f:function(x){cur.v=x;$('ora').value=x;luce()}}},120)}
window.PAG={cur:cur,S:S,F:F,vaiA:vaiA,luce:luce,giorno:giorno,valore:valore,testo:testo,ogg:ogg,BG:function(){return BG},tutto:tutto,apri:apri,data:data,tocca:tocca,TW:TW};
})();
