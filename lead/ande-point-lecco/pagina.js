/* Ande Point: il termometro, la discesa, la carta dei negozi, i cartellini e il messaggio. */
(function(){
'use strict';
var $=function(i){return document.getElementById(i)},F=window.FIGURA,M=window.MONTE,de=document.documentElement,ora=new Date(),fermo=U.reduce,prova=/nointro/.test(location.search);
function C(v,a,z){return v<a?a:v>z?z:v}
function L(a,b,t){return a+(b-a)*t}
function caso(){return Math.random()}

/* ================= i negozi: indirizzi, telefoni e orari (in minuti) ================= */
var MT=[570,750],ME=[540,750],MB=[540,720],PO=[900,1140],PD=[930,1140];
/* lunedì, da martedì a sabato, domenica → indice del giorno come in Date */
function sett(lun,g,dom){return[dom,lun,g,g,g,g,g]}
/* mo: dove sta il cartello (sotto, su, de = a destra) · dx: quanto si sposta · sx: chi scia si ferma a sinistra · tre: chiuso il 3 gennaio · fe: feste diverse */
var NEG=[
  {n:'Lecco',pr:'LC',via:'Viale Valsugana 17/A',tel:'0341 504819',la:45.862,lo:9.408,x:175,y:560,tre:1,h:[[ME,PO],[PO],[MT,PO],[MT,PO],[MT,PO],[MT,PO],[ME,PO]],t:[['lunedì','15-19'],['martedì-venerdì','9:30-12:30, 15-19'],['sabato e domenica','9-12:30, 15-19']]},
  {n:'Cremeno',pr:'LC',via:'Via IV Novembre 32',tel:'0341 209476',la:45.936,lo:9.470,x:282,y:468,mo:'de',sx:1,h:[[ME,PO],[],[MT,PO],[MT,PO],[MT,PO],[ME,PO],[ME,PO]],t:[['lunedì','chiuso'],['martedì-giovedì','9:30-12:30, 15-19'],['venerdì-domenica','9-12:30, 15-19']]},
  {n:'Morbegno',pr:'SO',via:'Via Garibaldi 79',tel:'0342 012109',la:46.135,lo:9.570,x:312,y:246,dx:-6,sx:1,tre:1,h:sett([PO],[MB,PO],[MB,PO]),t:[['lunedì','15-19'],['martedì-domenica','9-12, 15-19']]},
  {n:'Castione Andevenno',b:'Castione',pr:'SO',via:'Viale Bruno Tirelli 149',tel:'0342 237172',la:46.170,lo:9.797,x:512,y:206,mo:'su',dx:33,sx:1,fe:{'2026-12-26':'festa','2026-12-31':[[510,1140]]},h:sett([[510,1200]],[[510,1200]],[[510,1170]]),t:[['lunedì-sabato','8:30-20 continuato'],['domenica','8:30-19:30']]},
  {n:'Bianzone',pr:'SO',via:'Località Palazzetta, via Vescuf snc',tel:'0342 013552',la:46.187,lo:10.108,x:738,y:186,dx:-24,tre:1,h:sett([PO],[MB,PO],[MB,PO]),t:[['lunedì','15-19'],['martedì-domenica','9-12, 15-19']]},
  {n:'Clusone',pr:'BG',via:'Viale Europa 37',tel:'0346 28197',la:45.890,lo:9.948,x:608,y:510,dx:-5,h:[[[600,750],PO],[ME,PO],[ME,PO],[],[ME,PO],[ME,PO],[ME,PO]],t:[['mercoledì','chiuso'],['domenica','10-12:30, 15-19'],['gli altri giorni','9-12:30, 15-19']]},
  {n:'Nembro',pr:'BG',via:'Via Acqua dei Buoi 2',tel:'035 220884',la:45.745,lo:9.760,x:470,y:700,sx:1,tre:1,h:sett([PO],[MT,PO],[MT,PO]),t:[['lunedì','15-19'],['martedì-domenica','9:30-12:30, 15-19']]},
  {n:'Darfo',c:'Darfo Boario Terme',pr:'BS',via:'Via Cassiano Serventi 2',tel:'0364 1770401',la:45.880,lo:10.185,x:806,y:572,sx:1,h:sett([PO],[MT,[870,1140]],[MT,[870,1140]]),t:[['lunedì','15-19'],['martedì-domenica','9:30-12:30, 14:30-19']]},
  {n:'Calalzo di Cadore',b:'Calalzo',pr:'BL',via:'Via Nazionale 44',tel:'0435 880040',la:46.447,lo:12.383,x:905,y:239,dx:-4,h:sett([PO],[ME,PO],[MT,PD]),t:[['lunedì','15-19'],['martedì-sabato','9-12:30, 15-19'],['domenica','9:30-12:30, 15:30-19']]},
  {n:'Peaio',c:'Peaio di Vodo di Cadore',pr:'BL',via:'Via Antelao 1',tel:'0435 1960920',la:46.410,lo:12.262,x:862,y:462,tre:1,h:sett([PO],[ME,PO],[MT,PD]),t:[['lunedì','15-19'],['martedì-sabato','9-12:30, 15-19'],['domenica','9:30-12:30, 15:30-19']]}
];
var FESTE={'12-25':1,'12-26':1,'12-31':1,'01-01':1,'01-06':1,'04-25':1,'05-01':1,'06-02':1,'08-15':1,'11-01':1,'12-08':1};
function hm(m){return Math.floor(m/60)+(m%60?':'+('0'+m%60).slice(-2):'')}
/* orari di un giorno: elenco, vuoto se chiuso, 'festa' se non lo sappiamo */
function orari(N,d){var s=B.iso(d),o=N.h[d.getDay()];if(N.fe&&N.fe[s])return N.fe[s];
  if(s==='2026-12-25'||s==='2026-12-26'||s==='2027-01-01')return[];if(s==='2027-01-03'&&N.tre)return[];
  if(s==='2026-12-31')return o.length?[[o[0][0],840]]:[];
  if(FESTE[s.slice(5)])return'festa';return o}
function piu(n){return new Date(ora.getFullYear(),ora.getMonth(),ora.getDate()+n,12)}
function stato(N){var t=ora.getHours()*60+ora.getMinutes(),o=orari(N,ora),i,ch='';if(o==='festa')return{l:'',t:'oggi è festa: meglio una telefonata'};
  for(i=0;i<o.length;i++){if(t<o[i][0])return{l:'no',t:(i?'riapre':'apre')+' alle '+hm(o[i][0])};if(t<o[i][1])return{l:'ok',t:'aperto fino alle '+hm(o[i][1])}}
  for(i=1;i<12;i++){var d=piu(i),q=orari(N,d);if(q==='festa')ch=ch||', il '+d.getDate()+' chiedi';else if(q.length)return{l:'no',t:'apre '+(i===1?'domani':i<7?B.T('G')[d.getDay()]:B.data(d))+' alle '+hm(q[0][0])+ch}}
  return{l:'no',t:'chiuso'}}
/* i prossimi giorni in cui è aperto, con le mezze giornate giuste */
function giorni(N){var r=[],i,t=ora.getHours()*60+ora.getMinutes();for(i=0;i<20&&r.length<5;i++){var d=piu(i),o=orari(N,d);if(o==='festa'||!o.length)continue;
    if(o[0][1]-o[0][0]>480)o=[[o[0][0],780],[780,o[0][1]]];                 /* orario continuato: mattina e pomeriggio */
    if(!i)o=o.filter(function(q){return q[1]-t>30});if(o.length)r.push({d:d,i:i,o:o})}return r}

/* ================= stato della pagina ================= */
var S={chi:'donna',n:0,g:0,m:'',capi:['giacca','pantaloni'],taglia:'M',alt:122,sesso:'bambino',nome:''};
var CAPI=[['termico','intimo termico'],['pile','pile'],['giacca','giacca'],['pantaloni','pantaloni'],['guanti','guanti'],['berretto','berretto'],['maschera','maschera']],
    UNO={termico:'Mi serve l\'intimo termico',pile:'Mi serve un pile',giacca:'Mi serve una giacca',pantaloni:'Mi servono i pantaloni da sci',guanti:'Mi servono i guanti',berretto:'Mi serve un berretto',maschera:'Mi serve una maschera'},
    LUNGO={pantaloni:'pantaloni da sci'};

/* ================= il manifesto ================= */
var mf=$('mf'),cv=$('cv'),cv2=$('cv2'),x=cv.getContext('2d'),x2=cv2.getContext('2d'),tm=$('tm'),tk=$('tk'),tn=$('tn'),
    SG=[[5,'pantaloni',['pantaloni']],[1,'pile',['pile']],[-3,'giacca',['giacca']],[-6,'berretto',['berretto']],[-9,'guanti',['guanti']],[-12,'maschera',['maschera']],[-15,'casco e sci',['casco','sci']]],
    FR=['Con il solo intimo termico resti in camerino.','C\'è il sole: pantaloni da sci e maglia termica.','Quasi zero: sopra ci va il pile.','Sotto zero serve la giacca.','Nevica: berretto fin sulle orecchie.','Le dita si gelano per prime: guanti.','Tira vento: con la maschera ci vedi.','Casco e sci: adesso può scendere.'],
    SC={donna:1,uomo:.945,bambino:1.24},W=0,H=0,d=1,fx=0,fy=0,fs=.3,sc=null,fondo=document.createElement('canvas'),fc=fondo.getContext('2d'),oc=document.createElement('canvas'),o1=oc.getContext('2d'),os=document.createElement('canvas'),o2=os.getContext('2d'),ow=0,oh=0,ox=0,oy=0,
    Tz=3,Tv=3,Tf=99,tav=null,lv=-1,f=F.nuova('donna'),tempo=0,vis=true,tira=null,toccata=false,corsa=null,demo=null,FL=[],FV=[],PZ=[],FI=[],posN=0,posD=-1,LD=[],tcap=0,passo=16;
F.capi.forEach(function(g){f.k[g]=f.z[g]=g==='termico'?1:0});

function misura(){W=mf.clientWidth;H=mf.clientHeight;d=Math.min(2,window.devicePixelRatio||1,Math.sqrt(3.4e6/(W*H)));var r=mf.getBoundingClientRect(),tel=W<900,tb=$('tb').getBoundingClientRect().bottom-r.top,ct=$('tc').getBoundingClientRect().top-r.top,a,z;
  if(tel){fy=ct-(H<700?8:14);a=tb+(H<700?2:8);fs=(fy-a)/1086;fx=W*(W<600?.405:.44);a=tb+14;z=H-ct+12}
  else{fy=H*.87;fs=Math.min((fy-H*.075)/1086,W*.00062);fx=W*.615;a=H*.12;z=H*.11}
  tm.style.top=a+'px';tm.style.bottom=z+'px';var th=H-a-z,kd=tk.offsetHeight;passo=(th-kd*.62-34)/24;tm._y=function(T){return kd*.5+(8-T)*passo};
  [cv,cv2,fondo].forEach(function(c){c.width=Math.round(W*d);c.height=Math.round(H*d)});
  sc=M.scena({W:W,H:H,fx:fx,fy:fy});Tf=99;scala();fiocchi();termometro(th);LD=[];posD=-1;clearTimeout(misura.t);misura.t=setTimeout(appoggi,60)}
function scala(){var s=fs*SC[f.chi];f.s=s;ow=Math.ceil(1240*s*d);oh=Math.ceil(1400*s*d);oc.width=os.width=ow;oc.height=os.height=oh;ox=ow*.46;oy=oh-120*s*d}
function fiocchi(){FL=[];FV=[];var i,n=W<900?120:230;for(i=0;i<n;i++)FL.push({x:caso()*W,y:caso()*H,z:caso(),p:caso()*6});for(i=0;i<(W<900?16:26);i++)FV.push({x:caso()*W,y:caso()*H,z:caso(),p:caso()*6})}

/* il termometro: smalto, tacche, colonna rossa, cartelli degli strati */
function termometro(h){var w=$('tp').clientWidth,cx=w*.66,s='<svg viewBox="0 0 '+w+' '+h+'" aria-hidden="true">',t,y,kd=tk.offsetHeight,fine=h-w*.42;
  for(t=8;t>=-16;t--){y=tm._y(t);var l=t%5===0;s+='<path d="M'+(cx-w*.17)+' '+y.toFixed(1)+'h-'+(l?w*.17:w*.10)+'" stroke="#00151d" stroke-width="'+(l?2:1.1)+'"/>';if(l)s+='<text x="'+(w*.10)+'" y="'+(y-3.5).toFixed(1)+'" font-size="'+(w*.235).toFixed(1)+'" font-weight="800" fill="#00151d" style="font-family:var(--f)">'+Math.abs(t)+'</text>'}
  s+='<path d="M'+cx+' '+(w*.36)+'V'+fine+'" stroke="#d5e5eb" stroke-width="'+(w*.19)+'" stroke-linecap="round"/><path id="col" d="" stroke="#ea3b24" stroke-width="'+(w*.19)+'" fill="none"/><circle cx="'+cx+'" cy="'+fine+'" r="'+(w*.215)+'" fill="#ea3b24"/><circle cx="'+(cx-w*.06)+'" cy="'+(fine-w*.06)+'" r="'+(w*.05)+'" fill="#fff" opacity=".8"/></svg>';
  $('tp').innerHTML=s;tm._f=fine;tm._cx=cx;$('te').innerHTML=SG.map(function(g){return'<li style="top:'+tm._y(g[0]).toFixed(1)+'px">'+g[1]+'</li>'}).join('');lv=-1;vicini()}
function gradi(T){var n=Math.round(T);return(n<0?'−'+(-n):n)+'°'}
function manopola(){var y=tm._y(Tv);tk.style.transform='translateY('+y.toFixed(1)+'px)';$('th').style.top=(y-14)+'px';var c=$('col');if(c)c.setAttribute('d','M'+tm._cx+' '+tm._f+'V'+Math.min(tm._f,y).toFixed(1));
  var g=gradi(Tv);if(tn.textContent!==g){tn.textContent=g;tk.setAttribute('aria-valuenow',Math.round(Tv))}}

/* gli strati: arrivano da soli quando il freddo passa la loro tacca */
function strati(subito){var n=0,i;for(i=0;i<SG.length;i++)if(Tv<=SG[i][0]+(i<lv?.35:0))n=i+1;if(n===lv)return;var prima=lv;lv=n;
  SG.forEach(function(g,i){g[2].forEach(function(k){var on=i<n&&!(k==='berretto'&&n>=7);F.metti(f,k,on,subito)});var li=$('te').children[i];if(li)li.classList.toggle('su',i<n)});
  $('dx').textContent=FR[n];tk.setAttribute('aria-valuetext',gradi(Tv)+', '+(n?SG[n-1][1]:'intimo termico'));
  if(!corsa)$('vai').textContent=n>=7?(S.chi==='donna'?'Falla scendere in negozio':'Fallo scendere in negozio'):'Scelgo il negozio';
  if(prima>=0&&!subito){if(tira&&navigator.vibrate)try{navigator.vibrate(8)}catch(e){}if(n>prima)sbuffo(n)}
  cv.setAttribute('aria-label',(S.chi==='donna'?'Una sciatrice':S.chi==='uomo'?'Uno sciatore':'Un bambino')+' davanti alle montagne con '+['intimo termico'].concat(SG.slice(0,n).map(function(g){return g[1]})).join(', '))}
function sbuffo(n){var y=[.3,.3,.62,.68,.95,.55,.9,.05][n]||.5,i;for(i=0;i<12;i++){var a=caso()*6.28;PZ.push({x:fx+Math.cos(a)*fs*120,y:fy-y*1000*f.s+Math.sin(a)*fs*90,vx:Math.cos(a)*(50+caso()*70),vy:Math.sin(a)*(40+caso()*60)-30,r:1.2+caso()*2.6,v:.5+caso()*.4,t:0,g:160})}}

/* aria: quanta neve e quanto vento a questa temperatura */
function neve(){return Tv>-2.5?0:Tv>-12?C((-2.5-Tv)/8,0,1):L(1,.42,C((-12-Tv)/3,0,1))}
function vento(){return Tv>-5?0:Tv>-12.5?C((-5-Tv)/6.5,0,1):L(1,.10,C((-12.5-Tv)/2.4,0,1))}
function brividi(){if(lv<0||lv>=7||Tv>3.4)return 0;var a=lv?SG[lv-1][0]:8,b=SG[lv][0],u=(a-Tv)/(a-b);return C((u-.5)/.45,0,1)}

/* dove si ferma la neve: sulle lettere del titolo, sui bottoni, sul termometro */
function appoggi(){if(!de.classList.contains('is-in')&&!fermo){clearTimeout(misura.t);misura.t=setTimeout(appoggi,400);return}LD=[];var R=mf.getBoundingClientRect(),h1=$('ti'),st=getComputedStyle(h1),px=parseFloat(st.fontSize),c=document.createElement('canvas'),b=h1.getBoundingClientRect(),y0=b.top-R.top-6,hh=Math.ceil(b.height+px*.3);c.width=Math.ceil(W);c.height=hh;var q=c.getContext('2d',{willReadFrequently:true});q.font=st.fontWeight+' '+px+'px '+st.fontFamily;q.textBaseline='alphabetic';
  var am=q.measureText('H'),ch=(am.actualBoundingBoxAscent||px*.72)+4,as=am.fontBoundingBoxAscent||px*.95,ds=am.fontBoundingBoxDescent||px*.25,righe=[];
  [].forEach.call(h1.querySelectorAll('.li'),function(l){var dy=l.getBoundingClientRect().top-l.parentNode.getBoundingClientRect().top,n=l.firstChild,s=n.nodeValue,i,r=document.createRange(),top=1e9,bot=0;for(i=0;i<s.length;i++){r.setStart(n,i);r.setEnd(n,i+1);var k=r.getBoundingClientRect(),bl=k.top-dy-R.top-y0+(k.height-(as+ds))/2+as;q.fillText(s[i].toUpperCase(),k.left-R.left,bl);top=Math.min(top,bl-ch);bot=Math.max(bot,bl)}righe.push([Math.max(0,Math.floor(top)),Math.min(hh,Math.ceil(bot))])});
  var D=q.getImageData(0,0,c.width,hh).data,w=c.width;
  righe.forEach(function(r){var xx,yy,run=null,py=0;function chiudi(){if(run&&run.y.length>=6)LD.push(run);run=null}
    for(xx=0;xx<w;xx++){for(yy=r[0];yy<r[1];yy++)if(D[(yy*w+xx)*4+3]>110)break;if(yy>=r[1]||yy>r[0]+(r[1]-r[0])*.62){chiudi();continue}if(run&&Math.abs(yy-py)>1.6)chiudi();if(!run)run={x:xx,y:[],m:Math.min(11,px*.15),s:caso()*9};run.y.push(yy+y0);py=yy}chiudi()});
  [['chi',7,8],['vai',7,10]].forEach(function(e){var r=$(e[0]).getBoundingClientRect(),n=Math.round(r.width-e[1]*2),y=[],i;for(i=0;i<n;i++)y.push(r.top-R.top+.5);LD.push({x:r.left-R.left+e[1],y:y,m:e[2],s:caso()*9,l:1})});
  var p=$('tp').getBoundingClientRect(),n=Math.round(p.width*.8),y=[],i,rr=p.width/2;for(i=0;i<n;i++){var u=(i-n/2);y.push(p.top-R.top+rr-Math.sqrt(Math.max(0,rr*rr-u*u))+.5)}LD.push({x:p.left-R.left+p.width*.1,y:y,m:11,s:2});posD=-1}
var ca=document.createElement('canvas'),cc=ca.getContext('2d');
function calotte(a){if(Math.abs(a-posD)<.012)return;posD=a;if(ca.width!==cv2.width||ca.height!==cv2.height){ca.width=cv2.width;ca.height=cv2.height}cc.setTransform(1,0,0,1,0,0);cc.clearRect(0,0,ca.width,ca.height);if(a<.02)return;cc.setTransform(d,0,0,d,0,0);
  [1,0].forEach(function(om){cc.fillStyle=om?'rgba(74,127,151,.55)':'#fff';LD.forEach(function(l){var n=l.y.length,h=Math.min(n*.42,l.m)*a,i,u,e;if(h<.6)return;cc.beginPath();cc.moveTo(l.x-.8,l.y[0]+1.6+om);for(i=0;i<n;i+=(n>60?3:1)){u=(i+.5)/n;e=Math.pow(1-Math.pow(Math.abs(2*u-1),l.l?14:2.8),.55);cc.lineTo(l.x+i,l.y[i]+om*1.2-h*e*(1+.24*Math.sin(l.s+i*.16)+.12*Math.sin(l.s*3+i*.39)))}cc.lineTo(l.x+n+.8,l.y[n-1]+1.6+om);
      for(i=n-1;i>=0;i-=(n>60?3:1)){u=l.l?1.2*(Math.sin(l.s+i*.09)+Math.sin(i*.23+l.s*2)+1.4)*a:0;cc.lineTo(l.x+i,l.y[i]+1.3+u+om)}cc.closePath();cc.fill()})})}
function crolla(){if(posN>.1)LD.forEach(function(l){var i,n=l.y.length;for(i=0;i<n;i+=6)if(caso()<.8)PZ.push({x:l.x+i,y:l.y[i]-3,vx:(caso()-.5)*30,vy:-10-caso()*30,r:1.4+caso()*2.6*posN,v:.7+caso()*.5,t:0,g:620})});posN=0}

/* un fotogramma */
function quadro(dt){var i,p,n=neve(),v=vento(),fr=brividi(),b;tempo+=dt;
  /* fondo in memoria: si ridipinge solo se cambia il freddo */
  if(Math.abs(Tv-Tf)>.02||!tav){fc.setTransform(d,0,0,d,0,0);tav=sc.dipingi(fc,Tv,d);Tf=Tv;mf.style.setProperty('--tx',tav.lum<.175?'#ffe500':'#00151d');mf.classList.toggle('notte',Tv<-9.4)}
  x.setTransform(1,0,0,1,0,0);x.drawImage(fondo,0,0);x.setTransform(d,0,0,d,0,0);sc.vivo(x,tav,tempo);
  /* fiocchi lontani */
  if(n>0){x.fillStyle='#fff';for(i=0;i<FL.length*n;i++){p=FL[i];if(p.z>.55)continue;x.globalAlpha=.55+p.z*.5;x.beginPath();x.arc(p.x,p.y,.8+p.z*1.8,0,7);x.fill()}x.globalAlpha=1}
  var s=f.s;
  if(!corsa||corsa.t<.72){
    o1.setTransform(1,0,0,1,0,0);o1.clearRect(0,0,ow,oh);o1.setTransform(s*d,0,0,s*d,ox,oy);F.sciPiantati(o1,f,1-C(f.k.sci*1.6,0,1));F.disegna(o1,f);
    if(tav.notte>0){o1.setTransform(1,0,0,1,0,0);o1.globalCompositeOperation='source-atop';o1.fillStyle='rgba(0,26,48,'+(.17*tav.notte)+')';o1.fillRect(0,0,ow,oh);o1.globalCompositeOperation='source-over'}
    o2.setTransform(1,0,0,1,0,0);o2.globalCompositeOperation='source-over';o2.clearRect(0,0,ow,oh);o2.drawImage(oc,0,0);o2.globalCompositeOperation='source-in';o2.fillStyle=M.rgb(tav.om);o2.fillRect(0,0,ow,oh);
    b=C((8-Tv)/20,0,1);x.save();x.translate(fx,fy);x.transform(1,0,L(.58,.92,b),-L(.23,.29,b),0,0);x.globalAlpha=L(.85,.6,tav.notte);x.drawImage(os,-ox/d,-oy/d,ow/d,oh/d);x.restore();
    x.drawImage(oc,fx-ox/d,fy-oy/d,ow/d,oh/d)}
  else discesa(dt);
  /* fiato */
  if(!corsa&&Tv<1.5&&!fermo){var r0=f._r===undefined?f.ria:f._r;if(r0<.45&&f.ria>=.45){b=F.bocca(f);for(i=0;i<5;i++)FI.push({x:fx+b.x*s+i*2.2,y:fy+b.y*s,vx:24+i*7+caso()*8,vy:-7-caso()*7,r:2+i*.9,t:-i*.05,v:1.1+caso()*.5})}f._r=f.ria}
  for(i=FI.length-1;i>=0;i--){p=FI[i];p.t+=dt;if(p.t<0)continue;if(p.t>p.v){FI.splice(i,1);continue}b=p.t/p.v;p.x+=(p.vx*(1-b*.7)-v*95*b)*dt;p.y+=p.vy*dt;x.globalAlpha=(1-b)*C((1.5-Tv)/7,.25,.8);x.fillStyle='#fff';x.beginPath();x.arc(p.x,p.y,p.r+b*11*(W<900?1:1.5),0,7);x.fill()}x.globalAlpha=1;
  /* fiocchi di mezzo e pezzi di neve */
  for(i=0;i<FL.length;i++){p=FL[i];p.x+=(Math.sin(tempo*.9+p.p)*9-v*(120+p.z*330))*dt;p.y+=(20+p.z*52+v*46)*dt;if(p.y>H+6){p.y=-6;p.x=caso()*(W+160*v)}if(p.x<-8)p.x+=W+16}
  if(n>0){x.fillStyle='#fff';for(i=0;i<FL.length*n;i++){p=FL[i];if(p.z<=.55)continue;x.globalAlpha=.95;x.beginPath();if(v>.5)x.ellipse(p.x,p.y,1.4+p.z*2.6,.9+p.z*1.1,-.28,0,7);else x.arc(p.x,p.y,.9+p.z*1.6,0,7);x.fill()}x.globalAlpha=1}
  var davanti=n>0||PZ.length||posN>.02;if(davanti||x2._s){x2.setTransform(1,0,0,1,0,0);x2.clearRect(0,0,cv2.width,cv2.height)}x2._s=davanti;
  /* neve che si posa: piano piano, e se torna caldo se ne va */
  if(!corsa){if(n>.12)posN=Math.min(1,posN+dt*.075*n*(1+2*(1-posN)));else posN=Math.max(0,posN-dt*.8);if(n>.2)f.neve=Math.min(1,f.neve+dt*.05*n);else f.neve=Math.max(0,f.neve-dt*.5);
    if(f.neve>.5&&!S.detto&&!tira&&lv<7){S.detto=1;$('dx').textContent=(S.chi==='donna'?'Toccala':'Toccalo')+': si scuote la neve di dosso.'}
    if(f.neve>.97&&!f.scr&&!(f.gt>0))scrolla()}
  calotte(posN);if(posN>.02&&ca.width)x2.drawImage(ca,0,0);
  x2.setTransform(d,0,0,d,0,0);x2.fillStyle='#fff';
  if(n>0)for(i=0;i<FV.length*n;i++){p=FV[i];p.x+=(Math.sin(tempo*.7+p.p)*14-v*(330+p.z*330))*dt;p.y+=(52+p.z*62+v*70)*dt;if(p.y>H+12){p.y=-12;p.x=caso()*(W+260*v)}if(p.x<-20)p.x+=W+40;x2.globalAlpha=.82;x2.beginPath();if(v>.4)x2.ellipse(p.x,p.y,5+p.z*7,2.2+p.z*1.8,-.25,0,7);else x2.arc(p.x,p.y,2.4+p.z*3,0,7);x2.fill()}
  for(i=PZ.length-1;i>=0;i--){p=PZ[i];p.t+=dt;if(p.t>p.v){PZ.splice(i,1);continue}p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;x2.globalAlpha=C((1-p.t/p.v)*2.2,0,1);x2.beginPath();x2.arc(p.x,p.y,p.r,0,7);x2.fill()}x2.globalAlpha=1}
function scrolla(){f.scr=1;var P=F.punti(f),i;for(i=0;i<54;i++){var q=i%3?(i%2?P.SN:P.SF):P.H,a=-2.9+caso()*2.7;PZ.push({x:fx+q.x*f.s+(caso()-.5)*26,y:fy+q.y*f.s-(i%3?6:22*f.s*3),vx:Math.cos(a)*(60+caso()*150),vy:Math.sin(a)*(40+caso()*130),r:1.3+caso()*3.2*(W<900?1:1.5),v:.7+caso()*.6,t:0,g:420})}f.neve=0}

function anima(ms){requestAnimationFrame(anima);var vero=(ms-(anima.t||ms))/1000,dt=Math.min(.036,vero);if(!vis||document.hidden||!sc||!dt){anima.t=ms;return}
  if(!tira&&!demo&&!corsa&&!(f.gt>0)&&!f.scr&&!PZ.length&&neve()<.05&&Math.abs(Tz-Tv)<.02&&!f.salto&&(anima.n=!anima.n))return;anima.t=ms;
  if(demo){demo.t+=dt;var q=demo.p,i=0,t=demo.t;while(i<q.length&&t>q[i][0]){t-=q[i][0];i++}if(i>=q.length){demo=null;suggerisci()}else Tz=L(i?q[i-1][1]:demo.da,q[i][1],U.ease(t/q[i][0]))}
  Tv+=(Tz-Tv)*(1-Math.pow(tira?.0000001:.00004,dt));if(Math.abs(Tz-Tv)<.004)Tv=Tz;
  strati();manopola();
  var P=tm._y(Tv)+tm.offsetTop,hx=tm.offsetLeft-fx,hy=P-(fy-880*f.s);f.mira=C(Math.atan2(hy,hx)*.36,-.26,.34);
  var fr=brividi();f.posa=corsa?f.posa:lv>=7?'pronta':fr>.42?'freddo':'riposo';F.passo(f,dt,{freddo:fr,vento:vento()});if(corsa)regia(Math.min(.12,vero));
  quadro(dt)}
function suggerisci(){if(toccata)return;$('th').classList.add('on');vicini()}
function vicini(){var y=tm._y(Tz),on=$('th').classList.contains('on');SG.forEach(function(g,i){$('te').children[i].classList.toggle('vi',on&&Math.abs(tm._y(g[0])-y)<(W<900?40:56))})}
function toccato(){toccata=true;demo=null;$('th').classList.remove('on');[].forEach.call($('te').children,function(l){l.classList.remove('vi')})}

/* dito, tocco, tastiera */
tk.addEventListener('pointerdown',function(e){e.preventDefault();tk.focus({preventScroll:true});toccato();tira={y:e.clientY,T:Tz};try{tk.setPointerCapture(e.pointerId)}catch(q){}});
tk.addEventListener('pointermove',function(e){if(tira){Tz=C(tira.T-(e.clientY-tira.y)/passo,-16,8);if(fermo)subito()}});
['pointerup','pointercancel','lostpointercapture'].forEach(function(t){tk.addEventListener(t,function(){tira=null})});
$('tp').addEventListener('click',function(e){toccato();var r=tm.getBoundingClientRect();Tz=C(8-(e.clientY-r.top-tk.offsetHeight*.5)/passo,-16,8);if(fermo)subito()});
tk.addEventListener('keydown',function(e){var k={ArrowDown:-1,ArrowLeft:-1,ArrowUp:1,ArrowRight:1,PageDown:-4,PageUp:4}[e.key];if(e.key==='Home')Tz=8;else if(e.key==='End')Tz=-16;else if(k)Tz=C(Math.round(Tz)+k,-16,8);else return;e.preventDefault();toccato();if(fermo)subito()});
cv.addEventListener('click',function(e){var r=cv.getBoundingClientRect(),u=(e.clientX-r.left-fx)/f.s,w=(e.clientY-r.top-fy)/f.s;if(Math.abs(u)>330||w>60||w<-1200)return;toccato();if(f.neve>.12||posN>.3)scrolla();else{f.gesto='saluto';f.gt=1.2;f.vs=-300}});
function subito(){Tv=Tz;strati(true);manopola();f.posa=lv>=7?'pronta':'riposo';for(var i=0;i<90;i++)F.passo(f,1/60,{});f.batt=2;quadro(0)}

/* chi vestiamo */
function vesti(v,da){if(v===S.chi)return;S.chi=v;var g=F.nuova(v);F.capi.forEach(function(k){g.k[k]=g.z[k]=f.z[k]});g.posa=f.posa;g.codini=v==='bambino'&&S.sesso==='bambina';for(var i in f.p){g.p[i]=f.p[i]}f=g;f.vs=-460;f.q.py=-120;scala();
  for(i=0;i<34;i++){var a=-Math.PI*caso();PZ.push({x:fx+(caso()-.5)*300*f.s,y:fy-4,vx:Math.cos(a)*(50+caso()*150),vy:Math.sin(a)*(70+caso()*190),r:1.5+caso()*3.6,v:.5+caso()*.5,t:0,g:520})}
  [].forEach.call($('chi').children,function(b){b.setAttribute('aria-pressed',b.dataset.v===v)});var l=lv;lv=-1;strati(true);lv=l;if(fermo)subito();persona()}
[].forEach.call($('chi').children,function(b){b.onclick=function(){vesti(b.dataset.v)}});

/* ================= la discesa: finisce di vestirsi, parte, e la neve copre lo schermo ================= */
$('vai').addEventListener('click',function(e){e.preventDefault();e.stopPropagation();if(corsa)return;toccato();if(fermo){U.scrollTo($('dove'));return}
  crolla();corsa={t:0,x:fx,y:fy,s:f.s,g:0};mf.classList.add('via')});
function regia(dt){var c=corsa;c.t+=dt;Tz=-16;Tv+=(Tz-Tv)*(1-Math.pow(.0002,dt));f.posa=c.t<.62?'pronta':'discesa';if(c.t>.66&&!c.v){c.v=1;f.vs=-260}
  if(c.t>1.36&&!c.w){c.w=1;valanga(function(){document.documentElement.style.scrollBehavior='auto';scrollTo(0,$('dove').getBoundingClientRect().top+scrollY-6);mf.classList.remove('via');corsa=null;Tz=Tv=-15.4;f.posa='pronta';f.pend=0;arriva()})}}
function discesa(dt){var c=corsa,u=C((c.t-.72)/.95,0,1.25),e=Math.pow(u,1.9),i,tel=W<900,X=fx+Math.sin(u*2.35)*W*(tel?.16:.10)-e*W*(tel?.02:.10),Y=fy+e*H*(tel?.62:.62),k=f.s*(1+e*(tel?2.7:2.2)),a=.10+.16*Math.sin(u*2.6);
  /* la scia: spruzzi dietro gli sci, sempre più grossi */
  for(i=0;i<2+u*9;i++){var z=-Math.PI*(.52+caso()*.46),g=(130+u*620)*(.4+caso());PZ.push({x:X+(60-caso()*330)*k,y:Y+(8-caso()*60*u)*k,vx:Math.cos(z)*g,vy:Math.sin(z)*g*.8,r:(1.6+caso()*5)*(1+u*3.4),v:.45+caso()*.5,t:0,g:700})}
  if(u>.08){var pn=[],q;for(i=0;i<13;i++){q=i/12;var o=Math.sin(i*2.7+tempo*9)*.5+.5;pn.push([X+(70-q*(330+190*u))*k,Y+(12-Math.pow(q,.85)*(34+235*u)*(.5+.5*o)+q*q*30)*k,(9+q*(26+62*u))*k*(.7+.55*o)])}
    [['#cfe3ec',1],['#ffffff',0]].forEach(function(z){x.fillStyle=z[0];x.beginPath();pn.forEach(function(p){x.moveTo(p[0]+p[2],p[1]+z[1]*p[2]*.22);x.arc(p[0],p[1]+z[1]*p[2]*.22,p[2],0,7)});x.fill()})}
  x.save();x.translate(X,Y);x.globalAlpha=.42;x.fillStyle=M.rgb(tav.om);x.beginPath();x.ellipse(-90*k,14*k,430*k,34*k,a,0,7);x.fill();x.globalAlpha=1;x.rotate(a);x.scale(k,k);F.disegna(x,f);x.restore()}
/* neve sull'obiettivo: copre, si cambia pagina sotto, poi scivola giù */
function valanga(pieno){var c=document.createElement('canvas');c.className='vg';document.body.appendChild(c);var q=Math.min(1.5,d),w=innerWidth,h=innerHeight,y=c.getContext('2d'),Z=[],Q=[],i,j,t=0,p=0,fatto=0;c.width=w*q;c.height=h*q;
  for(i=0;i<5;i++){var b=document.createElement('canvas'),z=b.getContext('2d'),n=9,P=[[120,120,62]];b.width=b.height=260;for(j=0;j<n;j++){var a=j/n*6.283+caso()*.4,r=44+caso()*16;P.push([122+Math.cos(a)*r,120+Math.sin(a)*r*.9,30+caso()*22])}
    [['#bfd9e4',11],['#e3eff4',5],['#ffffff',0]].forEach(function(o){z.fillStyle=o[0];z.beginPath();P.forEach(function(q){z.moveTo(q[0]+q[2],q[1]+o[1]);z.arc(q[0],q[1]+o[1],q[2],0,7)});z.fill()});Z.push(b)}
  var nx=w<900?4:8,ny=w<900?8:5;for(i=0;i<nx*ny*2;i++){var k=i%(nx*ny);Q.push({x:(k%nx+.5+(caso()-.5)*.9)*w/nx,y:(Math.floor(k/nx)+.5+(caso()-.5)*.9)*h/ny,r:w/nx*(.75+caso()*.55),t:(i<nx*ny?.02:.12)+caso()*.24,a:(caso()-.5)*.7,z:Z[i%5],v:0,g:.5+caso()*1.1})}
  setTimeout(function(){if(!fatto){fatto=1;pieno()}c.remove()},4200);
  (function giro(ms){if(!c.isConnected)return;var dt=Math.min(.12,(ms-(p||ms))/1000);p=ms;t+=dt;y.setTransform(q,0,0,q,0,0);y.clearRect(0,0,w,h);
    var bi=t<.30?0:t<.42?(t-.30)/.12:t<.56?1:1-(t-.56)/.22;if(bi>0){y.globalAlpha=C(bi,0,1);y.fillStyle='#fff';y.fillRect(0,0,w,h);y.globalAlpha=1}
    Q.forEach(function(o){if(t<o.t)return;var e=C((t-o.t)/.10,0,1),u=t-.58;if(u>0){o.v+=dt*h*2.6*o.g;o.y+=o.v*dt;e*=C(1.15-u*.9,0,1)}if(o.y-o.r>h||e<=0)return;y.save();y.translate(o.x,o.y);y.rotate(o.a);y.scale(e*o.r/100,e*o.r/100);y.drawImage(o.z,-122,-120);y.restore()});
    if(t>.46&&!fatto){fatto=1;pieno()}if(t<1.75)requestAnimationFrame(giro);else c.remove()})(0)}

/* apertura: prima il sole, poi il freddo comincia a scendere da solo */
misura();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(misura);
addEventListener('resize',function(){if(mf.clientWidth!==W||Math.abs(mf.clientHeight-H)>2)misura()});
(function(){var c=$('gr'),g=document.createElement('canvas'),z,i;g.width=g.height=160;z=g.getContext('2d');var D=z.createImageData(160,160);for(i=0;i<D.data.length;i+=4){var v=caso()<.5?0:255;D.data[i]=D.data[i+1]=D.data[i+2]=v;D.data[i+3]=caso()*17}z.putImageData(D,0,0);c.style.backgroundImage='url('+g.toDataURL()+')';c.style.backgroundSize='110px'})();
if(fermo||prova){Tz=Tv=-3.5;strati(true);manopola();for(var k0=0;k0<80;k0++)F.passo(f,1/60,{});f.batt=2;suggerisci();if(fermo){subito();document.fonts.ready.then(function(){setTimeout(subito,150)});addEventListener('resize',subito)}}
else{strati(true);manopola();var asp=setInterval(function(){if(!de.classList.contains('is-in')||de.classList.contains('u3d'))return;clearInterval(asp);if(!toccata)demo={t:0,da:3,p:[[.7,3],[1.5,-.3],[.9,-.3],[1.4,-3.6]]}},120)}
if('IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(mf);
if(!fermo)requestAnimationFrame(anima);

/* ================= la carta e il quadro ================= */
var ca1=$('ca'),cm=$('cm'),cs=$('cs'),mx=cm.getContext('2d'),sx=cs.getContext('2d'),mW=0,mH=0,md=1,P3=null,via=null,mv=false,ST=NEG.map(stato),pos={x:0,y:0},trac=[],PM=[];
function casetta(c,X,Y,s,a){c.fillStyle='#00151d2e';c.beginPath();c.ellipse(X-s*.2,Y+s*.05,s*1.05,s*.2,0,0,7);c.fill();c.fillStyle='#7d3e22';c.fillRect(X-s*.72,Y-s*.72,s*1.44,s*.76);c.fillStyle='#4d2413';c.fillRect(X-s*.72,Y-s*.72,s*.5,s*.76);c.fillStyle=a?'#ffe500':'#0c3142';c.fillRect(X-s*.08,Y-s*.52,s*.24,s*.28);c.fillRect(X+s*.30,Y-s*.52,s*.24,s*.28);c.fillStyle='#a9c8d8';c.beginPath();c.moveTo(X-s*1.02,Y-s*.58);c.lineTo(X,Y-s*1.36);c.lineTo(X+s*1.02,Y-s*.58);c.closePath();c.fill();c.fillStyle='#fff';c.beginPath();c.moveTo(X-s*1.02,Y-s*.68);c.lineTo(X,Y-s*1.48);c.lineTo(X+s*1.02,Y-s*.68);c.lineTo(X+s*.86,Y-s*.60);c.lineTo(X,Y-s*1.18);c.lineTo(X-s*.86,Y-s*.60);c.closePath();c.fill()}
function punto(i){var N=NEG[i];return{x:N.x/1000*mW,y:N.y/860*mH}}
function posto(i){var p=punto(i),o=(mW<600?9.5:15)*2.1;return{x:p.x+(NEG[i].sx?-o*1.1:o),y:p.y+2}}
function cartaMisura(){mW=ca1.clientWidth;mH=ca1.clientHeight;md=Math.min(2,window.devicePixelRatio||1);[cm,cs].forEach(function(c){c.width=Math.round(mW*md);c.height=Math.round(mH*md)});M.carta(mx,cm.width,cm.height);mx.setTransform(md,0,0,md,0,0);var s=mW<600?9.5:15;NEG.forEach(function(N,i){var p=punto(i);casetta(mx,p.x,p.y,s,ST[i].l==='ok')});if(!via)pos=posto(S.n);omino(0)}
NEG.forEach(function(N,i){var b=B.el('button','pt'+(N.mo?' '+N.mo:''),'<i class="led '+ST[i].l+'"></i>'+(N.b||N.n));b.type='button';b.style.left='calc('+(N.x/10)+'% + var(--k)*'+(N.dx||0)+'px)';b.style.top=(N.y/8.6)+'%';b.setAttribute('aria-pressed',i===S.n);b.onclick=function(){scegli(i)};ca1.appendChild(b);N.el=b});
[['Lago di Como',117,360,'l',-79],['Valtellina',90,226,'',-3],['Resegone',306,640,'g',0],['Cadore',932,44,'',0],['Lago d\'Iseo',711,712,'l g',-64]].forEach(function(q){var e=B.el('i','n'+(q[3]?' '+q[3]:''),q[0]);e.setAttribute('aria-hidden','true');e.style.left=q[1]/10+'%';e.style.top=q[2]/8.6+'%';if(q[4])e.style.transform='translate(-50%,-50%) rotate('+q[4]+'deg)';ca1.appendChild(e)});
/* chi scia sulla carta è la persona scelta in alto */
function persona3(){P3=F.nuova(S.chi);P3.codini=S.chi==='bambino'&&S.sesso==='bambina';['pantaloni','pile','giacca','guanti','maschera','casco'].forEach(function(g){P3.k[g]=P3.z[g]=1});for(var i=0;i<50;i++)F.passo(P3,1/60,{});P3.batt=2}
function omino(dt){sx.setTransform(1,0,0,1,0,0);sx.clearRect(0,0,cs.width,cs.height);if(!P3)return;sx.setTransform(md,0,0,md,0,0);var s=(mW<600?mW/6500:.094)*SC[S.chi]*(S.chi==='bambino'?.86:1),i,p,verso=1,a=0;
  if(via){via.t+=dt;var u=C(via.t/via.ms,0,1),e=U.ease(u),A=via.a,Z=via.z,K=via.k,px=pos.x,py=pos.y;pos.x=(1-e)*(1-e)*A.x+2*e*(1-e)*K.x+e*e*Z.x;pos.y=(1-e)*(1-e)*A.y+2*e*(1-e)*K.y+e*e*Z.y;var ddx=pos.x-px,ddy=pos.y-py;if(Math.abs(ddx)>.05)via.v=ddx>0?1:-1;verso=via.v||1;a=C(Math.atan2(ddy,Math.abs(ddx)||1),-.5,.75);trac.push([pos.x,pos.y,1]);
    if(caso()<.8)PM.push({x:pos.x-verso*10,y:pos.y-2,vx:-verso*(10+caso()*30),vy:-10-caso()*30,t:0,v:.5,r:1+caso()*2});
    if(u>=1){via=null;P3.posa='riposo';F.metti(P3,'sci',0);for(i=0;i<16;i++)PM.push({x:pos.x,y:pos.y-2,vx:verso*(20+caso()*70),vy:-15-caso()*50,t:0,v:.55,r:1.2+caso()*2.4})}}
  if(trac.length>1){sx.lineCap='round';[-1.7,1.7].forEach(function(o){sx.strokeStyle='#ea3b24';sx.lineWidth=mW<600?1.5:2.2;for(i=1;i<trac.length;i++){if(trac[i].stop)continue;sx.globalAlpha=C(trac[i][2],0,1);sx.beginPath();sx.moveTo(trac[i-1][0],trac[i-1][1]+o);sx.lineTo(trac[i][0],trac[i][1]+o);sx.stroke()}});sx.globalAlpha=1;if(!via){for(i=0;i<trac.length;i++)trac[i][2]-=dt*.55;if(trac[0][2]<=0)trac=[]}}
  sx.fillStyle='#00151d33';sx.beginPath();sx.ellipse(pos.x-6,pos.y+1.5,s*230,s*48,0,0,7);sx.fill();
  sx.save();sx.translate(pos.x,pos.y);if(verso<0)sx.scale(-1,1);sx.rotate(a*.7);sx.scale(s,s);F.sciPiantati(sx,P3,1-C(P3.k.sci*1.6,0,1));F.disegna(sx,P3);sx.restore();
  sx.fillStyle='#fff';for(i=PM.length-1;i>=0;i--){p=PM[i];p.t+=dt;if(p.t>p.v){PM.splice(i,1);continue}p.vy+=150*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;sx.globalAlpha=1-p.t/p.v;sx.beginPath();sx.arc(p.x,p.y,p.r,0,7);sx.fill()}sx.globalAlpha=1}
function vaiA(i,da){var A=da||{x:pos.x,y:pos.y},Z=posto(i);if(fermo){pos.x=Z.x;pos.y=Z.y;omino(0);return}var D=Math.hypot(Z.x-A.x,Z.y-A.y);if(D<3)return;trac=[];via={t:0,ms:(520+D*2.1)/1000,a:A,z:Z,k:{x:(A.x+Z.x)/2+(Z.y-A.y)*.18,y:Math.min(A.y,Z.y)+Math.abs(A.y-Z.y)*.35-D*.10}};P3.posa='discesa';F.metti(P3,'sci',1,true);P3.gt=0}
function arriva(){pos.x=mW*.5;pos.y=-10;vaiA(S.n,{x:mW*.52,y:-12});mv=true}
(function g3(ms){requestAnimationFrame(g3);var dt=Math.min(.034,(ms-(g3.t||ms))/1000);g3.t=ms;if(!mv||!dt||!P3||fermo||document.hidden)return;F.passo(P3,dt,{});omino(dt)})(0);
if('IntersectionObserver' in window)new IntersectionObserver(function(e){mv=e[0].isIntersecting}).observe(ca1);

/* il quadro: come quello degli impianti, luce verde e luce rossa */
var ne=$('ne');
function quadroNeg(){ne.innerHTML=NEG.map(function(N,i){var s=ST[i],su=i===S.n;return'<li class="'+(su?'su':'')+'"><button type="button" class="nb" data-i="'+i+'" aria-expanded="'+su+'"><i class="led '+s.l+'"></i><b>'+N.n+'</b><span>'+s.t+'</span></button>'+(su?'<div class="nb__d">'+N.via+', '+(N.c||N.n)+'\u00a0('+N.pr+')<dl>'+N.t.map(function(t){return'<dt>'+t[0]+'</dt><dd>'+t[1]+'</dd>'}).join('')+'</dl><div><a href="tel:+39'+N.tel.replace(/\D/g,'')+'">Chiama '+N.tel+'</a><a href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('Ande Point '+N.via+' '+(N.c||N.n))+'" target="_blank" rel="noopener">Strada</a></div></div>':'')+'</li>'}).join('');
  NEG.forEach(function(N,i){N.el.setAttribute('aria-pressed',i===S.n)})}
ne.addEventListener('click',function(e){var b=e.target.closest('.nb');if(b)scegli(+b.dataset.i,b)});
function scegli(i,da){if(i===S.n)return;var y=da?da.getBoundingClientRect().top:0;S.n=i;S.g=0;quadroNeg();vaiA(i);if(da){var b=ne.querySelectorAll('.nb')[i];scrollBy(0,b.getBoundingClientRect().top-y);b.focus({preventScroll:true})}quando();scrivi()}

(function(){var s=B.iso(ora);if(s<='2027-01-03'&&s>='2026-12-01')$('fes').textContent='Feste: 24\u00a0dicembre aperto, 25 e 26 chiuso, 31\u00a0dicembre continuato fino alle\u00a014, 1\u00a0gennaio chiuso. Domenica 3\u00a0gennaio chiusi Lecco, Morbegno, Bianzone, Nembro e Peaio. Castione Andevenno il\u00a031 resta aperto fino alle\u00a019; per il\u00a026 chiedi al negozio.';else $('fes').textContent='Nei giorni di festa gli orari possono cambiare: meglio una telefonata.'})();
/* il più vicino: la posizione resta sul telefono */
$('geo').onclick=function(){var v=$('vic');v.hidden=false;if(!navigator.geolocation){v.textContent='Il telefono non dà la posizione: scegli dalla carta.';return}v.textContent='Cerco il più vicino…';
  navigator.geolocation.getCurrentPosition(function(p){var a=p.coords,m=null;NEG.forEach(function(N,i){var r=Math.PI/180,u=Math.sin((N.la-a.latitude)*r/2),w=Math.sin((N.lo-a.longitude)*r/2),k=2*6371*Math.asin(Math.sqrt(u*u+Math.cos(a.latitude*r)*Math.cos(N.la*r)*w*w));if(!m||k<m.k)m={i:i,k:k}});
    var N=NEG[m.i];v.textContent=N.n+', circa '+Math.max(1,Math.round(m.k))+' km in linea d\'aria. La posizione resta sul tuo telefono.';if(m.i!==S.n)scegli(m.i)},function(){v.textContent='Senza la posizione non posso dirlo: scegli dalla carta o dal quadro.'},{timeout:9000,maximumAge:6e5})};

/* gruppi di scelte, con la forma dei blocchi comuni */
function gruppo(nodo,t,cb){var w=B.el('fieldset','b-g'),l=B.el('legend','b-g__t',t),b=B.el('div','b-op');w.appendChild(l);w.appendChild(b);nodo.appendChild(w);var api={el:w,set:function(op,v){b.innerHTML='';op.forEach(function(o){var q=B.el('button','b-o','<span>'+o.t+(o.s?'<small>'+o.s+'</small>':'')+'</span>');q.type='button';q.setAttribute('aria-pressed',String(o.v)===String(v));q.onclick=function(){[].forEach.call(b.children,function(z){z.setAttribute('aria-pressed',z===q)});cb(o.v)};b.appendChild(q)})}};return api}
var GG=[],gG=gruppo($('qn'),'Quando passi?',function(v){S.g=+v;mezza();scrivi()}),gM=gruppo($('qn'),'A che ora?',function(v){S.m=v;scrivi()});
var BR=['dom','lun','mar','mer','gio','ven','sab'],MS=['gen','feb','mar','apr','mag','giu','lug','ago','set','ott','nov','dic'];
$('ore').textContent=BR[ora.getDay()]+' '+ora.getDate()+' '+MS[ora.getMonth()]+', ore '+ora.getHours()+':'+('0'+ora.getMinutes()).slice(-2);
function quando(){GG=giorni(NEG[S.n]);if(S.g>=GG.length)S.g=0;gG.set(GG.map(function(g,i){return{v:i,t:g.i===0?'Oggi':g.i===1?'Domani':BR[g.d.getDay()]+' '+g.d.getDate()+' '+MS[g.d.getMonth()]}}),S.g);mezza()}
function mezza(){var g=GG[S.g],op=g?g.o.map(function(o){var tardi=o[1]===840;return{v:tardi?'prima delle 14':o[0]<780?'in mattinata':'nel pomeriggio',t:o[0]<780?'Mattina':'Pomeriggio',s:'dalle '+hm(o[0])+' alle '+hm(o[1])}}):[{v:'in mattinata',t:'Mattina'},{v:'nel pomeriggio',t:'Pomeriggio'}];if(!op.some(function(o){return o.v===S.m}))S.m=op[0].v;gM.set(op,S.m)}

/* ================= lo stender e i cartellini ================= */
var TL={};
function tela(b,g){var c=b.querySelector('canvas'),k=Math.min(2,window.devicePixelRatio||1),w=c.clientWidth||86,h=c.clientHeight||172,key=S.chi+g+w;if(c._k===key)return;c._k=key;c.width=Math.round(w*k);c.height=Math.round(h*k);
  var z=TL[S.chi+g];if(!z){var u=/guanti|berretto|maschera/.test(g)?1.7:1.15,o=tela.o||(tela.o=document.createElement('canvas'));o.width=620*u;o.height=1240*u;var y=o.getContext('2d',{willReadFrequently:true});y.translate(310*u,1200*u);y.scale(u,u);F.capo(y,S.chi,g);var D=y.getImageData(0,0,o.width,o.height).data,a=o.width,e=0,l=o.height,m=0,i,j;for(j=0;j<o.height;j+=2)for(i=0;i<o.width;i+=2)if(D[(j*o.width+i)*4+3]>40){if(i<a)a=i;if(i>e)e=i;if(j<l)l=j;if(j>m)m=j}
    z=document.createElement('canvas');z.width=e-a+6;z.height=m-l+6;z.getContext('2d').drawImage(o,3-a,3-l);TL[S.chi+g]={c:z,x:0,y:0,w:z.width,h:z.height};z=TL[S.chi+g];o.width=o.height=1}
  var q=c.getContext('2d'),s=Math.min(c.width*.94/z.w,c.height*.96/z.h),W1=z.w*s,H1=z.h*s,basso=/guanti|berretto|maschera/.test(g);if(basso)s=Math.min(s,c.height*(g==='maschera'?.72:.96)/z.h),W1=z.w*s,H1=z.h*s;q.imageSmoothingQuality='high';var X0=(c.width-W1)/2,Y0=basso?c.height-H1-4*k:3*k,t=document.createElement('canvas'),v=t.getContext('2d'),i,e=1.7*k*(w>120?1.25:1);t.width=c.width;t.height=c.height;v.drawImage(z.c,z.x,z.y,z.w,z.h,X0,Y0,W1,H1);v.globalCompositeOperation='source-in';v.fillStyle='#00151d';v.fillRect(0,0,t.width,t.height);
  for(i=0;i<16;i++)q.drawImage(t,Math.cos(i/16*6.283)*e,Math.sin(i/16*6.283)*e);q.drawImage(z.c,z.x,z.y,z.w,z.h,X0,Y0,W1,H1)}
var GRU='<svg viewBox="0 0 64 46" aria-hidden="true"><path d="M32 7v9c0 5 6 4 6 9 0 3-3 5-6 6" fill="none" stroke="#00151d" stroke-width="3.2" stroke-linecap="round"/><path d="M8 44 32 31 56 44" fill="none" stroke="#00151d" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
CAPI.forEach(function(c,i){var b=B.el('button','cx',(i<4?GRU:'')+'<canvas></canvas><span class="ct" aria-hidden="true"><span><b></b>provo</span></span><em>'+c[1]+'</em>');b.type='button';b.dataset.g=c[0];b.onclick=function(){var k=S.capi.indexOf(c[0]);if(k>=0)S.capi.splice(k,1);else S.capi.push(c[0]);b.setAttribute('aria-pressed',k<0);scrivi()};b.setAttribute('aria-pressed',S.capi.indexOf(c[0])>=0);$(i<4?'s1':'s2').appendChild(b)});
var CX=[].slice.call(document.querySelectorAll('.cx'));
var pronto={};
function vicino(id,fn){if(pronto[id]){fn();return}if(!('IntersectionObserver' in window)){pronto[id]=1;fn();return}if(vicino[id])return;vicino[id]=new IntersectionObserver(function(e){if(e[0].isIntersecting){vicino[id].disconnect();pronto[id]=1;fn()}},{rootMargin:'900px 0px'});vicino[id].observe($(id))}
function stender(){vicino('s1',function(){CX.forEach(function(b){tela(b,b.dataset.g)})})}
function cartellini(){var m=S.chi==='bambino'?S.alt:S.taglia;CX.forEach(function(b){var t=b.querySelector('.ct b'),pic=/berretto|maschera/.test(b.dataset.g)||m==='?';t.className=pic||S.chi==='bambino'?'pic':'';t.textContent=pic?(m==='?'&&!/berretto|maschera/.test(b.dataset.g)?'?':'✓'):m})}

/* taglia, altezza, nome */
var ps=$('ps'),gC=gruppo($('pc'),'Per chi è?',function(v){vesti(v)}),gT=gruppo(ps,'Che taglia?',function(v){S.taglia=v;cartellini();scrivi()}),gS=gruppo(ps,'Bambino o bambina?',function(v){S.sesso=v;f.codini=v==='bambina'&&S.chi==='bambino';alt();if(P3)P3.codini=f.codini;scrivi()}),
    wA=B.el('div','b-g','<label class="b-g__t" for="al"><span id="alt1"></span><output class="b-g__v" id="alo"></output></label><input class="b-r" type="range" id="al" min="92" max="170" step="1">'),wN=B.el('div','b-g','<label class="b-g__t" for="no">Il tuo nome</label><input class="b-in" id="no" type="text" maxlength="40" placeholder="Nome" autocomplete="given-name">');
var mz=B.el('canvas','mt');mz.setAttribute('role','img');mz.setAttribute('aria-label','Un bambino appoggiato al metro disegnato sul muro');wA.insertBefore(mz,wA.lastChild);ps.appendChild(wA);ps.appendChild(wN);
var P4=F.nuova('bambino');P4.posa='dritto';P4.scalzo=1;for(var k4=0;k4<90;k4++)F.passo(P4,1/60,{});P4.batt=2;
function metro(){var w=mz.clientWidth,h=mz.clientHeight,k=Math.min(2,window.devicePixelRatio||1),c=mz.getContext('2d'),t,y,u=(h-22)/176;if(!w)return;P4.codini=S.sesso==='bambina';if(mz.width!==Math.round(w*k)){mz.width=Math.round(w*k);mz.height=Math.round(h*k)}c.setTransform(k,0,0,k,0,0);c.clearRect(0,0,w,h);var g=h-8,X=Math.min(w*.47,200),rw=46;
  c.fillStyle='#00151d';c.fillRect(0,g,w,3.5);c.fillStyle='#fff';c.fillRect(6,g-176*u,rw,176*u);c.strokeStyle='#00151d';c.lineWidth=2;c.strokeRect(6,g-176*u,rw,176*u);c.fillStyle='#00151d';c.font='800 13px Nat,sans-serif';
  for(t=5;t<176;t+=5){y=g-t*u;var l=t%20===0?13:t%10===0?10:6;c.fillRect(6+rw-l,y-.7,l,1.5);if(t%20===0&&t>=20)c.fillText(t,t<100?16:10,y+4.5)}
  var o=F.ossa(P4),top=-(o.H.y-77*o.b.testa),s=S.alt*u/top;y=g-S.alt*u;
  c.save();c.globalAlpha=.16;c.fillStyle='#00151d';c.beginPath();c.ellipse(X-8,g+1,58*s*2.2,4,0,0,7);c.fill();c.restore();c.save();c.translate(X,g);c.scale(s,s);F.disegna(c,P4);c.restore();
  /* il libro in testa */
  var hx=X+o.H.x*s;c.fillStyle='#ea3b24';c.fillRect(hx-34,y-12,64,11);c.fillStyle='#fff';c.fillRect(hx-28,y-9.5,58,6);c.strokeStyle='#00151d';c.lineWidth=1.8;c.strokeRect(hx-34,y-12,64,11);
  c.strokeStyle='#ea3b24';c.lineWidth=2.5;c.setLineDash([6,5]);c.beginPath();c.moveTo(12+rw,y-1);c.lineTo(hx-34,y-1);c.stroke();c.setLineDash([]);
  c.fillStyle='#ea3b24';c.beginPath();c.moveTo(7+rw,y-1);c.lineTo(17+rw,y-7);c.lineTo(17+rw,y+5);c.closePath();c.fill()}
function alt(){$('alo').textContent=S.alt+' cm';$('al').value=S.alt;$('al').style.setProperty('--f',(S.alt-92)/78*100+'%');$('alt1').textContent=S.sesso==='bambina'?'Quanto è alta?':'Quanto è alto?';metro()}
$('al').addEventListener('input',function(){S.alt=+this.value;alt();cartellini();scrivi()});$('no').addEventListener('input',function(){S.nome=this.value;scrivi()});
gT.set(['XS','S','M','L','XL','XXL'].map(function(t){return{v:t,t:t}}).concat([{v:'?',t:'Non lo so'}]),S.taglia);gS.set([{v:'bambino',t:'Bambino'},{v:'bambina',t:'Bambina'}],S.sesso);alt();
/* quando cambia la persona cambiano capi, taglia, omino sulla carta e messaggio */
function persona(){var b=S.chi==='bambino';gC.set([{v:'donna',t:'Donna'},{v:'uomo',t:'Uomo'},{v:'bambino',t:'Bambino'}],S.chi);gT.el.hidden=b;gS.el.hidden=wA.hidden=!b;if(b)metro();stender();cartellini();var p=via;persona3();if(p){P3.posa='discesa';F.metti(P3,'sci',1,true)}else if(mW)omino(0);scrivi()}

/* ================= il messaggio ================= */
function elenco(a){return a.length<2?a.join(''):a.slice(0,-1).join(', ')+' e '+a[a.length-1]}
function testo(){var N=NEG[S.n],g=GG[S.g],b=S.chi==='bambino',k=CAPI.filter(function(c){return S.capi.indexOf(c[0])>=0}).map(function(c){return c[0]}),t='Ciao! Ho visto la collezione da sci HYRA e vorrei provarla.\n',mis=k.some(function(q){return!/berretto|maschera/.test(q)});
  t+=b?(S.sesso==='bambina'?'È per una bambina alta ':'È per un bambino alto ')+S.alt+' cm. ':'È per '+(S.chi==='donna'?'una donna':'un uomo')+(S.taglia==='?'?', la taglia la vediamo insieme. ':', taglia '+S.taglia+'. ');
  t+=k.length===0?'Vorrei vedere un po\' tutto.':k.length===7?'Parto da zero: mi serve tutto, dall\'intimo termico alla maschera.':k.length===1?UNO[k[0]]+'.':'Mi servono '+elenco(k.map(function(q){return LUNGO[q]||(q==='termico'?'intimo termico':q)}))+'.';
  if(g)t+='\nPasso al negozio di '+N.n+' '+(g.i===0?'oggi':g.i===1?'domani':B.data(g.d))+', '+S.m+'.';
  var uno=k.length===1&&!/pantaloni|guanti/.test(k[0]);t+=k.length===0||k.length===7?' Va bene?':b?(uno?' L\'avete della misura giusta?':' Li avete della misura giusta?'):S.taglia==='?'||!mis?(uno?' L\'avete?':' Li avete?'):(uno?' L\'avete in quella taglia?':' Li avete in quella taglia?');
  if(S.nome.trim())t+='\n\n'+S.nome.trim();return t}
var m=B.msg($('mg'),{wa:'393517894598',nome:'Ande',sotto:'assistenza clienti, 351 789 4598',invia:'Mando su WhatsApp',testo:testo});
function scrivi(){if(!m)return;m.agg();var N=NEG[S.n];$('alt').innerHTML='Fai prima a voce? <a href="tel:+39'+N.tel.replace(/\D/g,'')+'">'+(N.b||N.n)+', '+N.tel+'</a>. Oppure per email: <a href="mailto:customer@ande.it?subject='+encodeURIComponent('Collezione HYRA: vorrei provarla a '+N.n)+'&body='+encodeURIComponent(testo())+'">customer@ande.it</a>'}
quadroNeg();quando();cartaMisura();persona();
addEventListener('resize',function(){if(ca1.clientWidth!==mW||ca1.clientHeight!==mH)cartaMisura();stender();if(S.chi==='bambino')metro()});if(document.fonts)document.fonts.ready.then(function(){if(ca1.clientHeight!==mH)cartaMisura();stender()});

/* ================= 1978: le prime due lettere si incontrano ================= */
var nm=$('nm'),nb=nm.querySelectorAll('b'),ni=nm.querySelectorAll('i');
if(!fermo)U.onScroll(function(){var r=nm.getBoundingClientRect(),vh=innerHeight;if(r.top>vh*1.2||r.bottom<-vh*.4)return;var h=nm.offsetHeight/2,p=C((vh*.62-(r.top+0))/(vh*.42),0,1),e=U.ease(p),w=nb[0].offsetWidth,k=1+e*Math.min(1,nm.parentNode.clientWidth/(w+nb[1].offsetWidth)*.9-1);
  nm.style.transformOrigin='0 0';[0,1].forEach(function(i){ni[i].style.opacity=C(1-e*1.7,0,1);ni[i].style.transform='translateX('+(e*60)+'px)'});
  nb[0].style.transformOrigin=nb[1].style.transformOrigin='0 0';nb[0].style.transform='scale('+k+')';nb[1].style.transform='translate('+(w*k*e)+'px,'+(-h*e)+'px) scale('+k+')'});
/* la famiglia al completo, di notte: donna, uomo e bambino */
var fa=$('fam'),fz=fa.getContext('2d'),fW=0,fH=0,fD=1,fv=false,TRE=[],fN=[],fB=document.createElement('canvas');
[['uomo',['berretto','guanti'],'riposo'],['donna',['berretto','guanti'],'riposo'],['bambino',['berretto','guanti'],'saluto']].forEach(function(q){var g=F.nuova(q[0]);['pantaloni','pile','giacca'].concat(q[1]).forEach(function(k){g.k[k]=g.z[k]=1});g.posa=q[2];g.neve=.55;g.ria=caso();g.t=caso()*9;for(var i=0;i<60;i++)F.passo(g,1/60,{});g.batt=2;TRE.push(g)});
function famMisura(){fW=fa.clientWidth;fH=fa.clientHeight;fD=Math.min(2,window.devicePixelRatio||1);fa.width=fB.width=Math.round(fW*fD);fa.height=fB.height=Math.round(fH*fD);var c=fB.getContext('2d'),R=M.caso(77),tel=fW<900,i,a=new Path2D(),b=new Path2D(),o=new Path2D();c.setTransform(fD,0,0,fD,0,0);
  c.fillStyle='#fff';for(i=0;i<(tel?40:110);i++){c.globalAlpha=.25+R()*.55;c.beginPath();c.arc(R()*fW,R()*fH*.8,.5+R()*1.1,0,7);c.fill()}c.globalAlpha=1;
  /* dosso lontano con il bosco, poi la neve davanti */
  var y=fH*(tel?.80:.80);c.fillStyle='#0b3042';c.beginPath();c.moveTo(0,fH);c.lineTo(0,y-fH*.04);c.bezierCurveTo(fW*.25,y-fH*.12,fW*.55,y-fH*.02,fW,y-fH*.13);c.lineTo(fW,fH);c.closePath();c.fill();
  for(i=0;i<(tel?16:34);i++){var u=(i+R()*.6)/(tel?16:34),yy=y-fH*(.045+.06*Math.sin(u*5.2+.4)*.5);M.abete(a,b,o,u*fW,yy+fH*.02,fH*(.10+R()*.10)*(tel?.8:u<.5?.42:.9),R)}c.fillStyle='#062231';c.fill(a);c.fillStyle='#5b8ca2';c.fill(b);
  c.fillStyle='#c6dce6';c.beginPath();c.moveTo(0,fH);c.lineTo(0,y+fH*.05);c.bezierCurveTo(fW*.22,y-fH*.03,fW*.45,y+fH*.03,fW*.70,y-fH*.005);c.bezierCurveTo(fW*.84,y-fH*.02,fW*.94,y+fH*.01,fW,y+fH*.03);c.lineTo(fW,fH);c.closePath();c.fill();
  c.fillStyle='#8fb5c6';c.beginPath();c.moveTo(0,fH);c.lineTo(0,y+fH*.15);c.bezierCurveTo(fW*.30,y+fH*.05,fW*.55,y+fH*.17,fW,y+fH*.09);c.lineTo(fW,fH);c.closePath();c.fill();
  fN=[];for(i=0;i<(tel?46:120);i++)fN.push({x:caso()*fW,y:caso()*fH,z:caso(),p:caso()*6});famiglia(0)}
function famiglia(dt){var tel=fW<900,s=tel?fH*.000755:fH*.00072,y=fH*(tel?.905:.90),X=tel?[.305,.865,.60]:[.665,.90,.795],i,p;fz.setTransform(1,0,0,1,0,0);fz.clearRect(0,0,fa.width,fa.height);fz.drawImage(fB,0,0);fz.setTransform(fD,0,0,fD,0,0);
  TRE.forEach(function(g,i){var q=s*(i===2?1.06:1),yy=y+(i===2?fH*.035:0);fz.fillStyle='rgba(20,70,95,.42)';fz.beginPath();fz.ellipse(X[i]*fW-70*q,yy+2*q,250*q,24*q,0,0,7);fz.fill();fz.save();fz.translate(X[i]*fW,yy);fz.scale(q,q);F.sciPiantati(fz,g,1);F.disegna(fz,g);fz.restore()});
  fz.fillStyle='#fff';for(i=0;i<fN.length;i++){p=fN[i];p.y+=(16+p.z*34)*dt;p.x+=Math.sin(p.p+p.y*.02)*8*dt-4*dt;if(p.y>fH+4){p.y=-4;p.x=caso()*fW}if(p.x<-4)p.x=fW+4;fz.globalAlpha=.5+p.z*.5;fz.beginPath();fz.arc(p.x,p.y,.8+p.z*(tel?1.7:2.4),0,7);fz.fill()}fz.globalAlpha=1}
vicino('fam',famMisura);addEventListener('resize',function(){if(pronto.fam&&(fa.clientWidth!==fW||Math.abs(fa.clientHeight-fH)>2))famMisura()});
if(!fermo){if('IntersectionObserver' in window)new IntersectionObserver(function(e){fv=e[0].isIntersecting}).observe(fa);(function g4(ms){requestAnimationFrame(g4);if(!fv||!fW||document.hidden||(g4.n=!g4.n))return;var dt=Math.min(.05,(ms-(g4.t||ms))/1000);g4.t=ms;TRE.forEach(function(g){F.passo(g,Math.min(dt,.034),{})});famiglia(dt)})(0)}
/* per le prove e per la foto di anteprima */
window.ANDE={negozi:function(){return NEG.map(function(N,i){return{n:N.n,x:N.x,y:N.y,el:N.el,posto:posto(i)}})},T:function(t){toccato();Tz=t},stato:function(){return{T:Tv,lv:lv,testo:testo()}},neve:function(n){posN=n;f.neve=n}};
})();
