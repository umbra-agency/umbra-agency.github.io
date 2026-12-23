/* Fusion Motor · la tacca, i modelli, il messaggio */
(function(){
'use strict';
var $=function(i){return document.getElementById(i)},mix=D.mix,lim=D.lim,TAU=Math.PI*2,quieto=U.reduce,prova=/[?&]nointro/.test(location.search),WA='393297296139',ora=new Date();
function dolce(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2}

/* ---- le misure dei mezzi, in centimetri: valori tipici per quella ruota ---- */
var V={a:'#fdfbf7',a2:'#d5cdc3',a3:'#b7ada1',b:'#f4761b',b2:'#c94f08',molla:'#ffc928'};
var G={q6:{quad:1,k:.76,r:17,q:.53,wb:72,dz:-1},q6e:{quad:1,k:.76,r:17,q:.53,wb:72,dz:-1,el:1},q6m:{quad:1,k:.87,r:18.6,q:.52,wb:82.6,dz:-1.6,el:1},q7:{quad:1,k:1,r:21,q:.5,wb:95,dz:-2.4},
  q8:{quad:1,k:1.13,r:23.6,q:.49,wb:107.4,dz:-2.6},q8e:{quad:1,k:1.07,r:23.2,q:.49,wb:101.6,dz:-2.2,el:1},q8x:{quad:1,k:1.2,r:24.4,q:.48,wb:114,dz:-2},
  x10:{k:.81,rp:20,ra:20,qp:.68,qa:.68,wb:89,dz:-3,due:1},x10e:{k:.81,rp:20,ra:20,qp:.68,qa:.68,wb:89,dz:-3,el:1},x14:{k:.945,rp:23.3,ra:24.3,qp:.71,qa:.785,wb:104,dz:-5,due:1},
  p14:{k:1,rp:23.3,ra:24.3,qp:.71,qa:.785,wb:110,dz:-3},p17:{k:1.1,rp:26.8,ra:28.6,qp:.71,qa:.8,wb:121,dz:-2},p19:{k:1.155,rp:29.3,ra:31.1,qp:.735,qa:.815,wb:127,dz:0}};
Object.keys(G).forEach(function(k){G[k].v=V});

/* ---- i modelli del negozio. «da» e «a» sono l'altezza consigliata: stima nostra, da confermare con loro ---- */
var MOD=[
 {t:'quad',n:'Miniquad Vyper 50cc',r:'6',da:90,a:120,g:'q6'},
 {t:'quad',el:1,n:'Miniquad Vyper Elettrico 1000W',r:'6',da:90,a:120,g:'q6e',x:'3 velocità e retromarcia'},
 {t:'quad',el:1,n:'Miniquad Lion MAXI 1200w',r:'',da:108,a:136,g:'q6m'},
 {t:'quad',n:'Quad Tiger 125cc',r:'7',da:118,a:142,g:'q7'},
 {t:'quad',el:1,n:'Quad Kayo EA110 2.0 2100w',r:'8',da:130,a:168,g:'q8e'},
 {t:'quad',n:'Quad KRF Pentora Racing 125cc',r:'8',da:136,a:166,g:'q8'},
 {t:'quad',n:'Quad Renegade 125cc MAXI',r:'8',da:148,a:190,g:'q8x'},
 {t:'cross',n:'Minicross Dragon 50cc',r:'10',da:104,a:125,g:'x10'},
 {t:'cross',n:'Minicross Sasaby 50cc',r:'10',da:104,a:125,g:'x10'},
 {t:'cross',el:1,n:'Minicross Elettrica SaSa By 1000w',r:'10',da:104,a:125,g:'x10e'},
 {t:'cross',n:'Minicross Felix 50cc',r:'14/12',da:120,a:146,g:'x14'},
 {t:'cross',n:'Minicross 50cc 2 tempi KAYO KT50',r:'14/12',da:120,a:146,g:'x14'},
 {t:'pit',n:'Pitbike Lem Pro Race 110cc',r:'14/12',da:132,a:154,g:'p14'},
 {t:'pit',n:'Pitbike Thunder 110cc',r:'14/12',da:132,a:154,g:'p14'},
 {t:'pit',n:'Pitbike Thunder 125cc',r:'17/14',da:148,a:172,g:'p17'},
 {t:'pit',n:'Pitbike Kayo TT140-2',r:'19/16',da:160,a:190,g:'p19'}];
var NOMI={quad:['il quad','un quad','sul quad'],cross:['la minicross','una minicross','sulla minicross'],pit:['la pit bike','una pit bike','sulla pit bike']};
/* età media per altezza: anche questa è indicativa */
var ETA=[[99,3],[106,4],[113,5],[119,6],[125,7],[130,8],[135,9],[141,10],[147,11],[153,12],[159,13],[165,14],[170,15],[999,16]];
function eta(H){for(var i=0;i<ETA.length;i++)if(H<=ETA[i][0])return ETA[i][1]}
function sui(e){return e===16?'dai 16 anni in su':(e===8||e===11?'sugli ':'sui ')+e+' anni'}

var S={H:124,tipo:'quad',el:false,tuta:0,mod:null,scelto:null,casco:''},P,m;
function elet(){return S.el&&S.tipo!=='pit'}
function dentro(x,H){return H>=x.da&&H<=x.a}
function marg(x,H){return Math.min(H-x.da,x.a-H)}
/* il mezzo che si vede sotto al bambino: il più adatto, oppure il più vicino della stessa famiglia */
function principale(){var F=MOD.filter(function(x){return x.t===S.tipo&&!!x.el===elet()}),b=F[0];F.forEach(function(x){if(marg(x,S.H)>marg(b,S.H))b=x});return b}
/* due o tre modelli: prima quelli chiesti, poi l'altra alimentazione, poi le altre famiglie */
function lista(){var H=S.H,F=MOD.filter(function(x){return dentro(x,H)}).sort(function(a,b){return marg(b,H)-marg(a,H)}),o=[];
  function metti(f,q){var k=0;F.forEach(function(x){if(o.length<3&&k<q&&o.indexOf(x)<0&&f(x)){o.push(x);k++}})}
  var t0=S.cons?S.cons.t:S.tipo,e0=S.cons?S.cons.e:elet();                 /* se la misura non va, comanda il consiglio */
  metti(function(x){return x.t===t0&&!!x.el===e0},S.cons?2:3);metti(function(x){return x.t===t0},1);
  ['quad','cross','pit'].forEach(function(t){metti(function(x){return x.t===t&&!!x.el===e0},1)});metti(function(){return true},3);return o}
function tuta(){var t=D.TUTE[S.tuta];if(P&&/a$|F$/.test(P.st.chi)&&P.st.chi!=='io'&&!t.coda){t=Object.create(t);t.coda='#fdfbf7'}return t}

/* ================= LA SCENA ================= */
var cv=$('cv'),c=cv.getContext('2d'),fondo=document.createElement('canvas'),fig=document.createElement('canvas'),om=document.createElement('canvas'),fx=fig.getContext('2d'),ox=om.getContext('2d'),base=document.createElement('canvas'),bx=base.getContext('2d'),L={pronto:false,max:3},FERMO=false;
var A={Hv:124,s:0,q:1,dir:0,attesa:0,molla:1.5,vm:0,giro:0,xs:0,hop:1,vecchio:null,pop:1,via:0,colpo:0,sc:0,pol:[]};
function layout(){var h=$('mu').getBoundingClientRect(),s=$('st').getBoundingClientRect(),p=$('pa').getBoundingClientRect();
  L.W=h.width;L.H=h.height;L.gr=matchMedia('(min-width:900px) and (min-aspect-ratio:1/1)').matches;FERMO=false;L.d=Math.min(devicePixelRatio||1,L.W<700?L.max:Math.min(2,L.max));L.x0=s.left-h.left;L.x1=L.gr?s.right-h.left:L.W;L.terra=p.top-h.top;L.cima=s.top-h.top;L.pal=L.gr?42:35;
  cv.width=Math.round(L.W*L.d);cv.height=Math.round(L.H*L.d);fondo.width=base.width=cv.width;fondo.height=base.height=cv.height;FOTO={};
  L.ry=Math.max(0,(L.gr?40:L.cima-60));L.rh=L.terra+30-L.ry;L.rx=L.gr?Math.max(0,L.x0-60):0;L.rw=L.W-L.rx;
  fig.width=Math.round(L.rw*L.d);fig.height=Math.round(L.rh*L.d);om.width=Math.round(L.rw*L.d/2);om.height=Math.round(L.rh*L.d/2);
  var av=L.terra-L.cima-(L.gr?80:tw.offsetHeight-10),lar=(L.x1-L.x0-14)*(L.gr?.86:1);L.b=Math.min(av/190,lar/196);L.a=Math.max(L.b+(L.b-.55)/1.9,L.b*1.45);L.lento=L.b<1.5;L.lar=lar;L.pronto=true;dipingiFondo();A.s=scala(A.Hv)}
var LUN={quad:[124,192],cross:[141,168],pit:[172,199]};
function scala(H){var u=lim((H-90)/100,0,1);return Math.min(mix(L.a,L.b,u),L.lar/mix(LUN[S.tipo][0],LUN[S.tipo][1],Math.min(1,u*1.3)))}
function daY(y){var a=90,z=190,k;for(k=0;k<18;k++){var h=(a+z)/2;if(h*scala(h)<y)a=h;else z=h}return a}

/* il muro, l'ombra dei coppi, la terra: si dipinge una volta sola */
function dipingiFondo(){var x=fondo.getContext('2d'),W=L.W,H=L.H,T=L.terra,i,r=7;function rnd(){r=(r*16807)%2147483647;return r/2147483647}
  x.setTransform(L.d,0,0,L.d,0,0);x.fillStyle='#e15d0f';x.fillRect(0,0,W,T+4);
  /* sole di traverso */
  x.fillStyle='#ff8b33';x.globalAlpha=.3;x.beginPath();var lx=L.gr?L.x0:0,lw=L.gr?L.x1-L.x0:W;x.moveTo(lx+lw*.42,0);x.lineTo(lx+lw*1.12,0);x.lineTo(lx+lw*.74,T+4);x.lineTo(lx-lw*.02,T+4);x.fill();x.globalAlpha=1;
  /* intonaco */
  for(i=0;i<W*T/520;i++){var px=rnd()*W,py=rnd()*T,l=2+rnd()*9;x.strokeStyle=rnd()>.5?'#ffffff':'#7a2c00';x.globalAlpha=.035+rnd()*.05;x.lineWidth=.6+rnd()*1.1;x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+l*.5,py+rnd()*4-2,px+l,py+rnd()*3-1.5);x.stroke()}x.globalAlpha=1;
  if(L.gr)scarabocchio(x,parseFloat(getComputedStyle($('ti')).marginLeft)+6,Math.max(82,T*.16),Math.min(1.35,(L.x0-160)/420,(T*.53-70)/172));
  /* ombra del tetto: i coppi */
  var c1=L.gr?34:25,hb=L.gr?38:32;x.fillStyle='#9d3d06';x.beginPath();x.moveTo(0,0);x.lineTo(0,hb);for(i=0;i*c1<W+c1;i++){x.arc(i*c1+c1/2,hb,c1*.44,Math.PI,0,true);x.lineTo((i+1)*c1,hb)}x.lineTo(W,0);x.fill();
  /* schizzi di terra sul muro */
  for(i=0;i<W/5;i++){var d=Math.pow(rnd(),2.4)*(L.gr?90:58);x.fillStyle='#5c2f12';x.globalAlpha=.5*(1-d/100);x.beginPath();x.ellipse(rnd()*W,T-d,.6+rnd()*2.2,.6+rnd()*1.7,rnd()*3,0,TAU);x.fill()}x.globalAlpha=1;
  /* la terra: crosta chiara, zolle, sassi */
  var by=[];for(i=0;i<=W/7+2;i++)by.push(rnd()*2.6);
  function bordo(o){x.beginPath();x.moveTo(0,H+9);for(i=0;i<by.length;i++)x.lineTo(i*7,T+o+by[i]*(o?1.9:1));x.lineTo(W,H+9);x.fill()}
  x.fillStyle='#6d4a34';bordo(0);x.fillStyle='#2b211b';bordo(L.gr?11:8);
  for(i=0;i<W*(H-T)/900;i++){px=rnd()*W;py=T+14+rnd()*(H-T-14);var g=1.2+rnd()*rnd()*7;x.fillStyle=['#372b23','#231a15','#3f3128','#30251f'][Math.floor(rnd()*4)];x.beginPath();x.ellipse(px,py,g*1.5,g*.8,rnd()*.8-.4,0,TAU);x.fill()}
  for(i=0;i<W/42;i++){px=rnd()*W;py=T+12+rnd()*(H-T-20);g=1.6+rnd()*3.4;x.fillStyle='#54433a';x.beginPath();x.moveTo(px-g,py);x.lineTo(px-g*.4,py-g*.8);x.lineTo(px+g*.7,py-g*.6);x.lineTo(px+g,py+g*.2);x.lineTo(px,py+g*.6);x.fill()}
  /* lo stipite */
  var sy=L.gr?0:L.cima+5,sh=T-sy;x.fillStyle='#8f3500';x.globalAlpha=.42;x.fillRect(L.x0+L.pal,sy+6,L.gr?13:9,sh-6);x.globalAlpha=1;x.fillStyle='#2b211b';x.fillRect(L.x0,sy,L.pal,sh+3);x.fillStyle='#ffffff17';x.fillRect(L.x0+L.pal-3,sy,3,sh);if(!L.gr){x.fillStyle='#463830';x.fillRect(L.x0,sy,L.pal,3)}}

function scarabocchio(x,X,Y,k){if(k<.5)return;x.save();x.translate(X,Y);x.scale(k,k);x.strokeStyle='#fdfbf7';x.lineWidth=2.6;x.lineCap=x.lineJoin='round';x.globalAlpha=.62;
  ['M31 58C14 58 5 46 8 31C11 16 27 9 41 15C55 21 58 40 49 51C44 57 37 60 28 57','M70 28L86 21M73 44L91 47M63 61L75 74M41 70L43 88M17 65L8 80','M-1 50L-15 57M-3 33L-20 30M9 13L-1 -1M30 4L31 -13M52 9L60 -5',
   'M150 152C135 152 127 141 129 128C131 115 145 109 157 115C169 121 171 138 162 147C157 152 151 154 144 151','M246 153C231 153 223 142 225 129C227 116 241 110 253 116C265 122 267 139 258 148C253 153 247 155 240 152','M149 131L150 134M245 132L246 135',
   'M118 111C122 98 136 95 150 97L176 99C184 98 187 90 196 88C212 85 228 88 240 96C248 101 254 106 264 109','M205 88L198 67L188 65','M172 97L174 66M174 72L197 68M172 97L192 108L189 124','M174 66C162 65 156 56 159 46C162 36 176 33 184 39C192 45 191 58 183 64C180 66 177 67 172 66','M184 40L200 38M171 51L188 50',
   'M112 124C98 121 90 126 80 121M110 138C95 137 84 142 70 136M114 150C104 151 98 155 88 152','M58 164C96 159 140 166 184 161C222 158 262 165 306 160'].forEach(function(p){x.stroke(new Path2D(p))});x.restore()}

/* i centimetri sullo stipite e le tacche di quando era più piccolo */
function righello(){var s=A.s,x1=L.x0+L.pal,i,y;c.fillStyle='#fdfbf7';c.strokeStyle='#fdfbf7';c.textBaseline='middle';c.textAlign='right';c.font='600 '+(L.gr?13:10.5)+'px Tit,sans-serif';var top=L.gr?44:L.cima+12;
  c.beginPath();for(i=1;i<230;i++){y=L.terra-i*s;if(y<top)break;var l=i%10?(i%5?3.5:6.5):L.gr?13:9.5;c.moveTo(x1-1.5,y);c.lineTo(x1-1.5-l,y)}c.lineWidth=1;c.globalAlpha=.85;c.stroke();
  for(i=10;i<230;i+=10){y=L.terra-i*s;if(y<top+6)break;c.fillText(i,x1-(L.gr?17.5:13.5),y+.5)}
  c.textAlign='left';c.font='300 '+(L.gr?15:12)+'px Pla,cursive';[[96,3],[110,5],[122,7],[133,9],[144,11],[156,13],[167,15]].forEach(function(e){var a=lim((A.Hv-e[0]-4)/4,0,1)*lim(A.q*1.4-.4,0,1);if(!a)return;y=L.terra-e[0]*s;c.globalAlpha=a*.92;c.lineWidth=1.7;c.beginPath();c.moveTo(x1+8,y);c.quadraticCurveTo(x1+17,y-1.4,x1+27,y+.4);c.stroke();c.fillText(e[1]+' anni',x1+32,y)});
  /* la domanda, scritta col gesso: sopra la tacca se c'è posto, altrimenti di fianco */
  if(A.scritta>.01){var cima=L.terra-A.Hv*s-tw.offsetHeight+23,ty=cima-(L.gr?46:37),tx=x1+(L.gr?84:66),k=L.gr?1.35:1,lato=L.gr?ty<72:ty<L.cima+4;c.globalAlpha=A.scritta;c.font='300 '+(L.gr?25:18.5)+'px Pla,cursive';c.lineWidth=L.gr?2.2:1.8;c.lineCap='round';c.beginPath();
    if(lato){ty=L.terra-A.Hv*s-tw.offsetHeight*(L.gr?.62:.52);tx=L.x0+(L.gr?190:161);c.moveTo(tx-6,ty+2);c.quadraticCurveTo(tx-16,ty-3,tx-26,ty+3);c.moveTo(tx-19,ty-4);c.lineTo(tx-27,ty+3);c.lineTo(tx-18,ty+8)}
    else{c.moveTo(tx-8*k,ty+2);c.bezierCurveTo(tx-22*k,ty+3,tx-26*k,ty+14*k,tx-24*k,ty+(L.gr?25:29)*k);c.moveTo(tx-31*k,ty+(L.gr?18:22)*k);c.lineTo(tx-24*k,ty+(L.gr?26:30)*k);c.lineTo(tx-17*k,ty+(L.gr?20:24)*k)}
    c.stroke();c.fillText('Quanto è alto?',tx,ty);if(!lato){c.font='300 '+(L.gr?18:14.5)+'px Pla,cursive';c.fillText('Trascinate la tacca.',tx,ty+(L.gr?30:23))}}
  c.globalAlpha=1}

function posto(g){var p=g.quad?D.quadPunti(g):D.motoPunti(g),sp=(L.x1-L.x0-(L.gr?10:5))/A.s,li=sp-(p.davanti-p.dietro);return -p.dietro+(L.gr?lim(li*.55,1,70):li<34?lim(li*.8,1,27):Math.min(li*.62,96))}
function sbuffo(x,y,n,f){if(quieto)return;for(var i=0;i<n*2;i++){var z=i%2;A.pol.push(z?{x:x+Math.random()*8-4,y:y+1,vx:(Math.random()-.62)*150*f,vy:(30+Math.random()*85)*f,r:.5+Math.random()*.9,v:0,g:330,t:0,d:.3+Math.random()*.3,o:1,c:Math.random()>.5?'#4a2c1a':'#2b211b'}
    :{x:x+Math.random()*10-5,y:y+Math.random()*2,vx:(Math.random()-.55)*80*f,vy:(5+Math.random()*24)*f,r:1.2+Math.random()*1.9*f,v:8+Math.random()*9,g:20,t:0,d:.3+Math.random()*.4,o:.5,c:Math.random()>.5?'#d9a072':'#b9713f'})}}
function tra(w,v,q,H){var e=dolce(q),ex=mix(q,e,.4),ar=Math.sin(Math.PI*Math.pow(q,1.3)),f=function(a,z){return mix(a,z,e)},o={};
  o.anca=[mix(w.anca[0],v.anca[0],ex),f(w.anca[1],v.anca[1])+ar*H*.2-Math.sin(Math.PI*lim(q/.2,0,1))*H*.05];o.busto=f(w.busto,v.busto)+ar*.22;o.testa=f(w.testa,v.testa);
  o.manoV=[f(w.manoV[0],v.manoV[0]),f(w.manoV[1],v.manoV[1])+ar*H*.2];o.manoL=[f(w.manoL[0],v.manoL[0]),f(w.manoL[1],v.manoL[1])+ar*H*.24];
  o.piedeV={x:f(w.piedeV.x,v.piedeV.x),y:f(w.piedeV.y,v.piedeV.y)+ar*H*.17,a:f(w.piedeV.a,v.piedeV.a)-ar*.5};o.piedeL={x:f(w.piedeL.x,v.piedeL.x)+ar*H*.05,y:f(w.piedeL.y,v.piedeL.y)+ar*H*.3,a:f(w.piedeL.a,v.piedeL.a)-ar*.3};o.schiaccia=q<.1?1-q*10:0;
  if(q<.46){o.casco=0;var k=q/.46,t=[o.anca[0]+Math.sin(o.busto)*H*.4,o.anca[1]+H*.44];o.cascoXY=[mix(w.cascoXY[0],t[0],k),mix(w.cascoXY[1],t[1],k),mix(w.cascoXY[2],0,k)]}else o.casco=1;return o}

var FOTO={};
function foto(k){var g=G[k],o=FOTO[k],q=A.s*L.d;if(o&&q/o.q<1.25&&q/o.q>.7)return o;var p=g.quad?D.quadPunti(g):D.motoPunti(g),e=document.createElement('canvas');o=FOTO[k]={c:e,q:q,x:p.dietro-6,y:112*g.k,w:p.davanti-p.dietro+12,h:112*g.k+3};
  e.width=Math.ceil(o.w*q);e.height=Math.ceil(o.h*q);var x=e.getContext('2d');x.setTransform(q,0,0,-q,-o.x*q,o.y*q);D.mezzo(x,g,g.quad,{giro:0,molla:0,num:''});return o}
var t0=0;
function passo(dt){var d=trascino,g=G[S.mod.g];
  A.Hv+=(S.Hf-A.Hv)*(1-Math.pow(.5,dt*(d?90:26)));if(Math.abs(S.Hf-A.Hv)<.04)A.Hv=S.Hf;
  var so=scala(A.Hv);A.s+=(so-A.s)*(d?1:1-Math.pow(.5,dt*16));
  A.scritta+=((toccato?0:1)-A.scritta)*Math.min(1,dt*7);
  if(A.attesa>0){A.attesa-=dt;if(A.attesa<=0)A.dir=1}
  if(A.dir){A.q=lim(A.q+A.dir*dt/(A.dir>0?.66:.26),0,1);if(A.q===1&&A.dir>0){A.dir=0;atterra(1)}if(A.q===0&&A.dir<0)A.dir=0}
  if(A.hop<1){A.hop=Math.min(1,A.hop+dt/.52);if(A.hop===1)atterra(.8)}
  if(A.pop<1){A.pop=Math.min(1,A.pop+dt/.4);if(A.pop===1)A.vecchio=null}
  var rip=A.q>.95&&A.hop>=1?1.5:0;A.vm+=((rip-A.molla)*520-A.vm*13)*dt;A.molla=lim(A.molla+A.vm*dt,-4,7.5);
  A.xs+=((A.q<.5&&A.hop>=1?(L.gr?14:19):0)-A.xs)*(1-Math.pow(.5,dt*14));
  /* via! */
  if(A.via){A.via+=dt;A.vx=Math.min(520,(A.vx||0)+dt*1050);A.corsa+=A.vx*dt;A.giro-=A.vx*dt/(g.r||g.rp);A.sc=Math.min(1,A.sc+dt*9);var bx=posto(g)+A.corsa;if(A.via<.75)sbuffo(bx-(g.r||g.rp)*.4,1,3,1.5)}
  else A.sc=Math.max(0,A.sc-dt*4);
  if(A.colpo>0){A.colpo-=dt;A.giro-=dt*24;if(Math.random()<dt*60)sbuffo(posto(g)+A.xs-(g.r||g.rp)*.5,1,2,1.4)}
  A.pol=A.pol.filter(function(o){o.t+=dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.vy-=o.g*dt;o.vx*=1-dt*2;o.r+=o.v*dt;if(o.y<o.r*.3){o.y=o.r*.3;o.vx*=.7}return o.t<o.d})}
function atterra(f){A.vm=70*f;var g=G[S.mod.g],x=posto(g);sbuffo(x,1,5,f);sbuffo(x+g.wb,1,5,f)}

function figura(x,ora){var g=G[S.mod.g],H=A.Hv,B=D.corpo(H),q=g.quad,xv=posto(g)+A.xs+(A.corsa||0),st={giro:A.giro,molla:A.molla+(A.colpo>0?Math.sin(ora*.09)*.5:0),num:String(Math.round(S.H)),gas:A.via?1:0},t=tuta(),xm=L.pal/A.s+B.R*1.04+1.2;
  function mezzo(k,sy,x0){if(sy<=.01)return;var o=foto(k);x.save();x.translate(x0,0);x.scale(1+(1-Math.min(1,sy))*.12,sy);x.save();x.scale(1,-1);x.drawImage(o.c,o.x,-o.y,o.w,o.h);x.restore();D.targa(x,G[k],{molla:0,num:st.num});x.restore()}
  var sc=A.pop<1?(A.pop<.36?0:A.pop<.8?U.out((A.pop-.36)/.44)*1.09:mix(1.09,1,(A.pop-.8)/.2)):1,vs=A.pop<.34&&A.vecchio?1-A.pop/.34:0;
  if(A.q>=1&&A.hop>=1&&A.pop>=1){var p=D.posaSu(B,g,q,st,1-A.sc),im=A.via?Math.sin(Math.min(1,A.via/.5)*Math.PI)*.1:0;x.save();x.translate(xv,0);if(im){x.translate(0,g.r||g.rp);x.rotate(im);x.translate(0,-(g.r||g.rp))}D.inSella(x,B,p,t,g,q,st);
    if(!q&&p.sosp>=1&&!A.via){var fx=p.piedeV.x+H*.115,gy=p.sosp;x.strokeStyle='#ffc928';x.lineWidth=1.1;x.lineCap='butt';x.beginPath();x.moveTo(fx,.4);x.lineTo(fx,gy);x.moveTo(fx-3.4,.6);x.lineTo(fx+3.4,.6);x.moveTo(fx-3.4,gy);x.lineTo(fx+3.4,gy);x.stroke()}
    x.restore();return}
  var pv=D.posaSu(B,g,q,st,1);function sposta(o,d){o.anca[0]+=d;o.manoV[0]+=d;o.manoL[0]+=d;o.piedeV.x+=d;o.piedeL.x+=d;return o}
  if(A.hop<1){/* salta sul posto mentre sotto cambia il mezzo */
    var a=Math.sin(Math.PI*A.hop)*H*.3,z=D.posaSu(B,g,q,st,1);z.anca[1]+=a;z.manoV[1]+=a*.9;z.manoL[1]+=a*.9;z.manoV[0]-=a*.1;z.piedeV.y=z.anca[1]-H*mix(.34,.44,Math.abs(A.hop*2-1));z.piedeL.y=z.piedeV.y+3;z.piedeV.a=-.4;z.piedeL.a=-.4;if(A.hop>.86){var e=(A.hop-.86)/.14;z.piedeV.y=mix(z.piedeV.y,pv.piedeV.y,e);z.piedeL.y=mix(z.piedeL.y,pv.piedeL.y,e)}
    sposta(z,xv);D.bimbo(x,B,z,t,'dietro');if(vs)mezzo(A.vecchio.g,vs,xv);mezzo(S.mod.g,sc,xv);D.bimbo(x,B,z,t,'corpo');D.bimbo(x,B,z,t,'braccio');return}
  sposta(pv,xv);var w=D.posaMuro(B,xm,quieto?0:ora/1000);w.schiaccia=1;
  if(A.q<=0){if(vs)mezzo(A.vecchio.g,vs,xv);mezzo(S.mod.g,sc,xv);D.bimbo(x,B,w,t);return}
  var o=tra(w,pv,A.q,H);
  if(A.q>.74){D.bimbo(x,B,o,t,'dietro');mezzo(S.mod.g,sc,xv);D.bimbo(x,B,o,t,'corpo');D.bimbo(x,B,o,t,'braccio')}else{if(vs)mezzo(A.vecchio.g,vs,xv);mezzo(S.mod.g,sc,xv);D.bimbo(x,B,o,t)}}

function quadro(ora){var d=L.d,s=A.s,T=L.terra,g=G[S.mod.g];
  c.setTransform(1,0,0,1,0,0);c.drawImage(fondo,0,0);c.setTransform(d,0,0,d,0,0);righello();
  fx.setTransform(1,0,0,1,0,0);fx.clearRect(0,0,fig.width,fig.height);fx.setTransform(d*s,0,0,-d*s,(L.x0-L.rx)*d,(T-L.ry)*d);figura(fx,ora);
  /* l'ombra sul muro: la stessa figura, tinta e spostata */
  ox.setTransform(1,0,0,1,0,0);ox.globalCompositeOperation='copy';ox.drawImage(fig,0,0,om.width,om.height);ox.globalCompositeOperation='source-in';ox.fillStyle='#8f3500';ox.fillRect(0,0,om.width,om.height);
  c.save();c.beginPath();c.rect(L.x0+L.pal,0,L.W,T);c.clip();c.globalAlpha=.42;c.drawImage(om,L.rx+7*s,L.ry+4.5*s,L.rw,L.rh);c.restore();
  /* ombra a terra */
  var xv=posto(g)+A.xs+(A.corsa||0);c.fillStyle='#140d09';c.globalAlpha=.5;c.beginPath();c.ellipse(L.x0+(xv+g.wb/2)*s,T+3.5,(g.wb/2+(g.r||g.rp))*s*(A.pop<.5?.8:1),4.2,0,0,TAU);c.fill();if(A.q<.4){c.beginPath();c.ellipse(L.x0+L.pal+16*s,T+3,15*s,3.4,0,0,TAU);c.fill()}c.globalAlpha=1;
  if(FERMO){ruote(xv,g,T,s);bx.setTransform(1,0,0,1,0,0);bx.globalCompositeOperation='copy';bx.drawImage(cv,0,0);c.drawImage(fig,L.rx,L.ry,L.rw,L.rh);posa();return}
  c.drawImage(fig,L.rx,L.ry,L.rw,L.rh);
  A.pol.forEach(function(o){c.globalAlpha=o.o*(1-Math.pow(o.t/o.d,2));c.fillStyle=o.c;c.beginPath();c.arc(L.x0+o.x*s,T-o.y*s,o.r*s,0,TAU);c.fill()});c.globalAlpha=1;
  ruote(xv,g,T,s);posa()}
/* la misura delle ruote, scritta sotto le ruote */
function ruote(xv,g,T,s){var r=S.mod.r.split('/'),al=A.via?Math.max(0,1-A.via*4):lim((A.pop-.5)*3,0,1),y=T+(L.gr?27:22),xr=L.x0+xv*s,xf=xr+g.wb*s;if(S.mod.r&&al){c.globalAlpha=al;c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff';
    var f1='900 '+(L.gr?24:19)+'px Any,sans-serif',f2='600 '+(L.gr?15:13)+'px Tit,sans-serif';c.font=f1;if(r[1]){c.fillText(r[1],xr,y);c.fillText(r[0],xf,y)}else{c.fillText(r[0],xr,y);c.fillText(r[0],xf,y)}
    c.font=f2;c.fillStyle='#ffffffc4';var sr=xf-xr<148?'ruota':'misura ruota';c.fillText(sr,(xr+xf)/2,y);var wt=c.measureText(sr).width/2+8,wn=(L.gr?26:20);c.strokeStyle='#ffffff59';c.lineWidth=1;c.beginPath();c.moveTo(xr+wn,y);c.lineTo((xr+xf)/2-wt,y);c.moveTo((xr+xf)/2+wt,y);c.lineTo(xf-wn,y);c.stroke();c.globalAlpha=1}}
function posa(){tw.style.transform='translate3d(0,'+(L.terra-L.cima-A.Hv*A.s).toFixed(2)+'px,0)'}

var vivo=true,gira=false,via0=false;
function immobile(){return A.q>=1&&A.hop>=1&&A.pop>=1&&!A.via&&!A.dir&&A.attesa<=0&&!(A.colpo>0)&&!trascino&&!demo&&A.Hv===S.Hf&&!A.pol.length&&Math.abs(A.molla-1.5)<.02&&Math.abs(A.vm)<.6&&Math.abs(A.xs)<.05&&A.sc<=0&&Math.abs(A.s-scala(A.Hv))<.002&&Math.abs(A.scritta-(toccato?0:1))<.01}
var lenti=0,visti=0;
function ciclo(t){if(!vivo){gira=false;return}requestAnimationFrame(ciclo);var ve=t-t0,dt=Math.min(.04,ve/1000||.016);t0=t;passo(dt);
  if(immobile()){if(!FERMO){A.molla=1.5;A.vm=0;A.xs=0;FERMO=true;quadro(t);titolo()}else if(!elet()&&(visti=1-visti)){var d=L.d,y=Math.round(L.ry*d),h=Math.min(cv.height-y,Math.round(L.rh*d));c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.drawImage(base,0,y,cv.width,h,0,y,cv.width,h);c.drawImage(fig,L.rx*d,L.ry*d+Math.sin(t*.06)*.34*d)}return}
  FERMO=false;quadro(t);titolo();
  /* telefono lento: meno punti, stesso disegno */
  if(ve>38)lenti++;else if(lenti>0)lenti-=.5;if(lenti>14&&L.max>1.5){L.max=L.max>2?2:1.5;lenti=0;layout()}}
function parti(){if(!gira&&via0){gira=true;t0=performance.now();requestAnimationFrame(ciclo)}}
function subito(){FERMO=false;A.scritta=toccato?0:1;A.Hv=S.Hf;A.s=scala(A.Hv);A.q=1;A.dir=0;A.hop=1;A.pop=1;A.molla=1.5;A.vm=0;A.xs=0;A.vecchio=null;quadro(0);titolo()}

/* ---- il titolo cresce con lui: stessa larghezza, lettere più alte ---- */
var TI={};
function tara(){['r1','r2'].forEach(function(id){var e=$(id),o=e.style.cssText;e.style.cssText='display:inline-block;font-size:100px;letter-spacing:-.005em';TI[id]=[];for(var w=50;w<=150;w+=10){e.style.fontStretch=w+'%';TI[id].push(e.getBoundingClientRect().width)}e.style.cssText=o});TI.H=0}
function largo(id,f,W){var a=TI[id],v=W*100/f,i;if(v<=a[0])return 50;for(i=1;i<a.length;i++)if(v<=a[i])return 50+(i-1)*10+(v-a[i-1])/(a[i]-a[i-1])*10;return 150}
function titolo(){if(!TI.r1||Math.abs(TI.H-A.Hv)<.05)return;TI.H=A.Hv;var W=L.gr?$('ti').clientWidth-10:L.W-2*parseFloat(getComputedStyle($('ti')).marginLeft)-2,u=(A.Hv-90)/100,h=L.gr?999:$('ti').clientHeight,f1=W*100/TI.r1[6],f2=Math.min(W*100/TI.r1[0],W*100/TI.r2[0],(h-17)/1.76);if(f1>f2)f1=f2*.7;
  var f=mix(f1,f2,U.clamp(u*.92+.08,0,1));$('ti').style.fontSize=f.toFixed(2)+'px';$('r1').style.fontStretch=largo('r1',f,W).toFixed(1)+'%';$('r2').style.fontStretch=largo('r2',f,W).toFixed(1)+'%'}

/* ---- il gesto: si prende la tacca e si alza ---- */
var trascino=null,toccato=false,tw=$('tw'),tk=$('tk');
function tocca(){if(!toccato){toccato=true;tw.classList.remove('chi')}if(demo){demo=0;S.Hf=S.H;$('nn').textContent=S.H;insella(200)}}
function almuro(){A.attesa=0;if(A.via)return;if(quieto){A.q=1;return}A.hop=1;A.dir=-1}
function insella(ms){if(quieto){A.q=1;return}A.attesa=(ms||160)/1000}
function y2h(e){return L.lento?trascino.h+(trascino.y-e.clientY)/1.7:daY(L.terra-(e.clientY-$('mu').getBoundingClientRect().top)-trascino.d)}
function giu(e){tocca();var y=L.terra-(e.clientY-$('mu').getBoundingClientRect().top);trascino={d:y-A.Hv*scala(A.Hv),h:A.Hv,y:e.clientY,id:e.pointerId};tw.classList.add('giu');$('ve').setAttribute('aria-live','off');almuro();try{tw.setPointerCapture(e.pointerId)}catch(q){}tk.focus({preventScroll:true})}
tw.addEventListener('pointerdown',function(e){if(e.target.closest('.tq')||e.button)return;e.preventDefault();giu(e)});
tw.addEventListener('pointermove',function(e){if(!trascino)return;metti(y2h(e),true)});
['pointerup','pointercancel','lostpointercapture'].forEach(function(n){tw.addEventListener(n,function(){if(!trascino)return;trascino=null;tw.classList.remove('giu');S.Hf=S.H;$('ve').setAttribute('aria-live','polite');insella(180)})});
tk.addEventListener('keydown',function(e){var k={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1,PageUp:10,PageDown:-10}[e.key];if(e.key==='Home')k=90-S.H;if(e.key==='End')k=190-S.H;if(!k)return;e.preventDefault();tocca();metti(S.H+k)});
$('piu').onclick=function(){tocca();metti(S.H+1)};$('men').onclick=function(){tocca();metti(S.H-1)};
/* un tocco sullo stipite porta lì la tacca; sul mezzo dà un colpo di gas; sul bambino cambia completo */
$('st').addEventListener('click',function(e){if(e.target.closest('.tw'))return;var b=$('mu').getBoundingClientRect(),x=e.clientX-b.left-L.x0,y=L.terra-(e.clientY-b.top);if(A.via||A.q<1)return;
  if(x<L.pal+10){tocca();almuro();S.Hf=S.H;metti(Math.round(y/A.s));insella(520);return}
  var g=G[S.mod.g],p=g.quad?D.quadPunti(g):D.motoPunti(g),sx=(posto(g)+p.sella[0])*A.s;
  if(y>p.sella[1]*A.s&&Math.abs(x-sx)<26*A.s){cambiaTuta()}else if(y>0&&!quieto){A.colpo=.5;A.vm=-34}});
function cambiaTuta(){S.tuta=(S.tuta+1)%D.TUTE.length;if(!quieto&&A.q===1){A.vm=40}ridipingi()}
function vibra(n){if(navigator.vibrate&&trascino)try{navigator.vibrate(n)}catch(e){}}
function metti(h,fluido){h=lim(h,90,190);S.Hf=fluido?h:Math.round(h);var H=Math.round(h);if(H===S.H)return;S.H=H;aggiorna()}

/* ---- tutto quello che dipende dall'altezza ---- */
function aggiorna(){var pr=principale(),ca=S.mod&&S.mod!==pr&&S.mod.g!==pr.g;
  if(ca&&L.pronto&&!quieto){A.vecchio=S.mod;A.pop=0;if(A.q===1&&!A.dir&&!trascino&&!A.attesa)A.hop=0;vibra(12)}
  S.mod=pr;$('nn').textContent=S.H;tk.setAttribute('aria-valuenow',S.H);tk.setAttribute('aria-valuetext',S.H+' centimetri, '+sui(eta(S.H)));
  document.documentElement.style.setProperty('--wd',Math.round(mix(104,66,(S.H-90)/100))+'%');
  verdetto();if(P&&!S.annoSuo){P.st.anni=eta(S.H);P.ui.anni._p()}if(quieto&&L.pronto)subito();clearTimeout(S.tt);if(trascino||demo)S.tt=setTimeout(calmo,160);else calmo()}
/* le corsie, il casco e il messaggio si rifanno quando il dito si ferma, non a ogni centimetro */
function calmo(){griglia();casco();$('sn').firstElementChild.textContent='Il casco '+(S.H<150?'da bambino ':'')+'ce l\'ha già?';if(m){m.agg();sopra()}}
function verdetto(){var x=S.mod,H=S.H,g=G[x.g],ok=dentro(x,H),p=D.posaSu(D.corpo(H),g,g.quad,{molla:1.5},1),t='<b>'+H+' cm, '+sui(eta(H))+'.</b> ',pic=H<x.da,a=null;
  if(ok)t+=(x.r?'Ruota '+x.r+': ':'Versione maxi: ')+(g.quad?'arriva bene alle pedane e al manubrio.':p.stato==='pianta'?'appoggia tutto il piede a terra.':'tocca terra con le punte.');
  else if(pic){a=S.tipo==='pit'&&H>=104?'cross':'quad';t+=(p.sosp>=1?'Troppo alta: i piedi restano su di '+Math.max(1,Math.round(p.sosp))+' cm.':'È ancora grande per lui.');}
  else if(elet()&&MOD.some(function(y){return y.t===S.tipo&&!y.el&&dentro(y,H)})){a='sc';t+='In elettrico gli sta '+(S.tipo==='cross'?'stretta':'stretto')+'.'}
  else{a=S.tipo==='cross'?'pit':'quad';t+='Ormai gli sta stretta.'}
  if(a)t+=' <button type="button" class="lk" data-a="'+a+'">'+(a==='sc'?'Metto a scoppio':'Metto '+NOMI[a][0])+'</button>';
  $('ve').innerHTML=t;S.ok=ok;S.cons=!a?null:a==='sc'?{t:S.tipo,e:false}:{t:a,e:elet()&&MOD.some(function(y){return y.t===a&&y.el&&dentro(y,H)})};$('vai').textContent='Vedo i modelli per '+H+' cm';
  cv.setAttribute('aria-label','Un bambino alto '+H+' centimetri con il casco, '+NOMI[S.tipo][2]+(x.r?' con ruota '+x.r:'')+'. '+$('ve').textContent)}
$('ve').onclick=function(e){var b=e.target.closest('.lk');if(!b)return;var a=b.dataset.a;if(a==='sc')S.el=false;else{S.tipo=a;if(elet()&&!MOD.some(function(y){return y.t===a&&y.el&&dentro(y,S.H)}))S.el=false}tipi();aggiorna()};
function tipi(){S.suo=false;[].forEach.call($('sg').children,function(b){b.setAttribute('aria-pressed',b.dataset.t===S.tipo)});$('el').setAttribute('aria-pressed',elet());$('el').disabled=S.tipo==='pit';
  $('r2').textContent='Poi '+NOMI[S.tipo][0]+'.';if(L.pronto)tara()}
[].forEach.call($('sg').children,function(b){b.onclick=function(){if(S.tipo===b.dataset.t)return;S.tipo=b.dataset.t;tipi();aggiorna()}});
$('el').onclick=function(){S.el=!S.el;tipi();aggiorna()};

/* parte in un attimo, poi si scende ai modelli */
$('vai').onclick=function(e){e.preventDefault();tocca();if(quieto||A.via||A.q<1){U.scrollTo($('griglia'));return}
  A.via=.001;A.vx=0;A.corsa=0;setTimeout(function(){U.scrollTo($('griglia'))},430);setTimeout(function(){A.via=0;A.corsa=0;A.vx=0;A.sc=0;A.pol=[]},1700)};

/* ================= LA GRIGLIA ================= */
var CO=[];
function griglia(){var l=lista(),co=$('co'),H=S.H,k=l.map(function(x){return x.n}).join('|')+'|'+H;if(k===S.kl)return;S.kl=k;
  if(!S.suo||S.scelto!=='voi'&&l.indexOf(S.scelto)<0){S.scelto=l[0];S.suo=false}
  $('gt').textContent='Per '+H+'\u00a0cm, in\u00a0griglia sono in\u00a0'+['','uno','due','tre'][l.length]+'.';
  $('gl').textContent=(S.ok||!S.cons?'':H<S.mod.da?(S.tipo==='pit'?'La pit bike è ancora grande. ':'La minicross è ancora grande. '):S.cons.t===S.tipo?'In elettrico non c\'è la sua misura. ':'La minicross ormai gli sta stretta. ')+'Nomi e ruote sono quelli del negozio, le altezze sono indicative. Toccate quello che vi piace.';
  co.innerHTML='';CO=[];l.concat('voi').forEach(function(x){var b=document.createElement('button');b.type='button';b.setAttribute('role','radio');
    if(x==='voi'){b.className='cr cr--n';b.innerHTML='<span class="cr__t" style="margin:0"><b>Non lo so, consigliatemi voi</b></span><i></i>'}
    else{b.className='cr';b.innerHTML='<canvas></canvas><span class="cr__t" style="margin:0"><b>'+x.n+'</b><span>'+(x.r?'Ruota '+x.r+'<br>':'')+(x.el?(x.t==='cross'?'Elettrica':'Elettrico'):'A scoppio')+(x.x?', '+x.x:'')+'<br>'+(x.da<=90?'Fino a '+x.a+' cm':x.a>=190?'Da '+x.da+' cm in su':'Da '+x.da+' a '+x.a+' cm')+'</span></span><i></i>'}
    b.onclick=function(){S.scelto=x;S.suo=true;segna(x);m.agg();sopra()};co.appendChild(b);CO.push({x:x,b:b,c:b.querySelector('canvas'),k:0})});segna()}
function segna(nuovo){CO.forEach(function(o){var on=o.x===S.scelto;o.b.setAttribute('aria-checked',on);if(o.c){if(on&&nuovo&&!quieto){o.k=.001;anima(o)}else{o.k=on?1:0;o.m=undefined;corsia(o)}}})}
/* chi viene scelto: il cancelletto si abbassa, lui ci salta sopra e il mezzo avanza */
function anima(o){var p0=0,mo=0,vm=0,gi=false;requestAnimationFrame(function f(t){if(!p0)p0=t;var e=(t-p0)/1000,dt=.016;if(o.x!==S.scelto){o.k=0;corsia(o);return}
  o.k=Math.min(1,e/.36);if(o.k>=1&&!gi){gi=true;vm=62}vm+=((1.5-mo)*520-vm*13)*dt;if(o.k<1){mo=0;vm=0}else mo=lim(mo+vm*dt,-4,7);o.m=mo;corsia(o);if(e<1.15)requestAnimationFrame(f);else{o.m=1.5;corsia(o)}})}
function corsia(o){var cv=o.c,W=cv.clientWidth,H=cv.clientHeight;if(!W)return;var d=Math.min(devicePixelRatio||1,3),x=cv.getContext('2d'),on=o.k>0,g=G[o.x.g],T=H-17,pila=W<430&&H<230&&matchMedia('(max-width:759px)').matches,s=Math.min((T-8)/Math.max(148,S.H+12),(W*(pila?.6:1)-18)/208);if(cv.width!==Math.round(W*d)){cv.width=Math.round(W*d);cv.height=Math.round(H*d)}
  x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,W,H);var r=o.x.n.length*77+5;function rnd(){r=(r*16807)%2147483647;return r/2147483647}
  x.fillStyle='#2b211b';x.beginPath();x.moveTo(0,H);for(var i=0;i<=W/8+1;i++)x.lineTo(i*8,T+rnd()*2.4);x.lineTo(W,H);x.fill();
  var p=g.quad?D.quadPunti(g):D.motoPunti(g),zona=(W*(pila?.59:1)-8)/s,xv=-p.dietro+Math.max(4,(zona-(p.davanti-p.dietro)-14)/2),av=on?dolce(lim(o.k,0,1))*9:0,st={giro:-av/(g.r||g.rp),molla:on?(o.m===undefined?1.5:o.m):0,num:on?String(S.H):''};
  /* il cancelletto davanti alla ruota */
  var xc=(xv+p.davanti+4)*s+4,an=on?dolce(lim(o.k*1.4,0,1))*1.5:0;x.save();x.translate(xc,T+1);x.rotate(an);for(i=0;i<5;i++){x.fillStyle=i%2?'#fdfbf7':(on?'#211a16':'#e15d0f');x.fillRect(-2.5,-(i+1)*8.4*Math.max(.7,s),5,8.4*Math.max(.7,s))}x.restore();
  x.setTransform(d*s,0,0,-d*s,4*d,T*d);x.translate(xv+av,0);
  if(on&&(o.k>=.3)){var B=D.corpo(S.H),q=D.posaSu(B,g,g.quad,st,1),k=(o.k-.3)/.7,su=(1-k*k)*34;if(su>.1){q.anca[1]+=su;q.manoV[1]+=su;q.manoL[1]+=su;q.piedeV.y+=su*1.05;q.piedeL.y+=su*1.05}D.inSella(x,B,q,tuta(),g,g.quad,st)}else D.mezzo(x,g,g.quad,st)}

/* ================= IL CASCO ================= */
function casco(){var cv=$('cc'),W=cv.clientWidth,H=cv.clientHeight,d=Math.min(devicePixelRatio||1,3);if(!W)return;cv.width=W*d;cv.height=H*d;var x=cv.getContext('2d'),R=W/3.8;x.setTransform(d*R,0,0,-d*R,W*d*.43,H*d*.47);
  x.fillStyle='#1c1511';x.beginPath();x.ellipse(.1,-1.78,1.45,.1,0,0,TAU);x.fill();D.casco(x,0,0,1,0,tuta(),0,1,String(S.H))}
$('cq').onclick=function(){cambiaTuta()};
[].forEach.call($('sn').querySelectorAll('button'),function(b){b.setAttribute('aria-pressed','false');b.onclick=function(){S.casco=S.casco===b.dataset.v?'':b.dataset.v;[].forEach.call($('sn').querySelectorAll('button'),function(y){y.setAttribute('aria-pressed',y.dataset.v===S.casco)});m.agg()}});
function ridipingi(){FERMO=false;casco();sopra();CO.forEach(function(o){if(o.c)corsia(o)});if(quieto&&L.pronto)quadro(0);fine(0)}

/* ================= LA RICHIESTA ================= */
var MG=(ora.getMonth()+1)*100+ora.getDate(),DATE=[];
if(MG>=1201&&MG<=1223)DATE.push({v:'per Natale',t:'Per Natale'});if(MG>=1215||MG<=105)DATE.push({v:'per la Befana',t:'Per la Befana'});
DATE.push({v:'per il compleanno',t:'Per il compleanno'},{v:'',t:'Senza fretta'});
P=B.passi($('ps'),{gruppi:[
  {id:'chi',t:'Chi ci sale?',op:[{v:'figlio',t:'Mio figlio'},{v:'figlia',t:'Mia figlia'},{v:'nipoteM',t:'Mio nipote'},{v:'nipoteF',t:'Mia nipote'},{v:'io',t:'Ci salgo io'}],val:'figlio'},
  {id:'anni',t:'Quanti anni ha?',tipo:'num',min:3,max:17,val:7,u:'anni',se:function(s){return s.chi!=='io'}},
  {id:'come',t:'Come lo prendete?',op:[{v:'casa',t:'Consegna a casa'},{v:'negozio',t:'Ritiro in negozio'}],val:'casa'},
  {id:'dove',t:'In che comune lo portiamo?',tipo:'testo',val:'',len:40,ph:'Per esempio Nola',ac:'address-level2',se:function(s){return s.come==='casa'}},
  {id:'quando',t:'Per quando vi serve?',op:DATE,val:''},
  {id:'nome',t:'Il vostro nome',tipo:'testo',val:'',len:40,ph:'Nome e cognome',ac:'name'}
],on:function(s,id){if(!P)return;if(id==='anni')S.annoSuo=true;if(id==='chi')ridipingi();if(m)m.agg();if(id&&id!=='dove'&&id!=='nome')sobbalzo()}});
/* si legge come lo direbbe un genitore al telefono */
function testo(){var s=P.st,H=S.H,io=s.chi==='io',f=s.chi==='figlia'||s.chi==='nipoteF',x=S.scelto,dv=s.dove.trim(),t='Buongiorno, ';
  t+=io?'cerco un mezzo per me, sono 1 metro e '+(H-100)+'.':{figlio:'mio figlio',figlia:'mia figlia',nipoteM:'mio nipote',nipoteF:'mia nipote'}[s.chi]+' ha '+s.anni+' anni ed è '+(f?'alta ':'alto ')+H+'\u00a0cm.';
  if(io&&H<100)t=t.replace(/sono 1 metro e .*\./,'sono '+H+' cm.');
  if(x==='voi')t+='\nCerco '+NOMI[S.tipo][1]+(S.tipo==='pit'?'':elet()?(S.tipo==='cross'?' elettrica':' elettrico'):' a scoppio')+' ma non so quale: che mi consigliate?';
  else t+='\nHo visto '+(x.t==='quad'?'il ':'la ')+x.n+(x.r?' ruota '+x.r:'')+': '+(io?'mi':f?'le':'gli')+' va bene di misura o che mi consigliate?';
  if(S.casco==='no')t+='\nServe anche il casco'+(io||H>=150?'.':' da bambino.');
  t+='\n'+(s.come==='casa'?'Consegnate a casa'+(dv?', a '+dv:'')+'?':'Vengo a ritirare in negozio.')+(s.quando?' Mi serve '+s.quando+'.':'');
  t+='\nMi mandate una foto e il prezzo?';
  if(s.nome.trim())t+='\n\n'+s.nome.trim();return t}
m=B.msg($('mg'),{wa:WA,nome:'Fusion Motor',sotto:'329 729 6139',invia:'Mando su WhatsApp',testo:testo});

/* sul bordo della scheda ci passa lui, con il modello scelto: a ogni risposta un piccolo sobbalzo */
var mc=$('mc'),SO={m:1.5,v:0,g:false};
function sopra(){var W=mc.clientWidth,H=mc.clientHeight,d=Math.min(devicePixelRatio||1,3);if(!W)return;if(mc.width!==Math.round(W*d)){mc.width=Math.round(W*d);mc.height=Math.round(H*d)}var x=mc.getContext('2d'),y=S.scelto&&S.scelto!=='voi'?S.scelto:S.mod,g=G[y.g],p=g.quad?D.quadPunti(g):D.motoPunti(g),s=Math.min((H-6)/Math.max(150,S.H+14),W*.6/200),B=D.corpo(S.H),st={giro:.3,molla:SO.m,num:String(S.H)};
  x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,W,H);x.setTransform(d*s,0,0,-d*s,(W-(p.davanti+10)*s)*d,H*d);D.inSella(x,B,D.posaSu(B,g,g.quad,st,1),tuta(),g,g.quad,st)}
function sobbalzo(){if(quieto){SO.m=1.5;sopra();return}SO.v=-46;if(SO.g)return;SO.g=true;var n=0;requestAnimationFrame(function f(){SO.v+=((1.5-SO.m)*520-SO.v*12)*.016;SO.m=lim(SO.m+SO.v*.016,-4,7);sopra();if(++n<70)requestAnimationFrame(f);else{SO.g=false;SO.m=1.5;sopra()}})}

/* ================= LE FOTOGRAFIE ================= */
var UP='https://fusionmotor.it/wp-content/uploads/2024/03/';
[['Mini-Quad.jpg','Miniquad','Dai 3 ai 6 anni','quad',106,'q6',0],['Quad.png','Quad','Dai 6 anni agli adulti','quad',136,'q7',2],['Mini-Cross-2.jpg','Minicross','Ruota 10 e 14/12','cross',116,'x10',3],['Pit-Bike.jpeg','Pit bike','Ruota 14/12, 17/14 e 19/16','pit',152,'p17',1]
].forEach(function(r){var b=document.createElement('button'),f=document.createElement('figure'),k=document.createElement('canvas'),im=new Image();b.type='button';f.appendChild(k);
  im.width=600;im.height=600;im.loading='lazy';im.decoding='async';im.referrerPolicy='no-referrer';im.alt=r[1]+' in vendita da Fusion Motor';im.onload=function(){f.classList.add('ok')};im.onerror=function(){im.remove()};im.src=UP+r[0];f.appendChild(im);
  b.appendChild(f);b.insertAdjacentHTML('beforeend','<b>'+r[1]+'</b><span>'+r[2]+'</span>');$('fg').appendChild(b);b._d=function(){var W=k.clientWidth,H=k.clientHeight,d=Math.min(devicePixelRatio||1,3),g=G[r[5]],p=g.quad?D.quadPunti(g):D.motoPunti(g),s=W*.93/196,l=(p.davanti-p.dietro)*s,x=k.getContext('2d'),B=D.corpo(r[4]),st={giro:.2,molla:1.5,num:String(r[4])};if(!W)return;k.width=W*d;k.height=H*d;x.setTransform(d,0,0,d,0,0);x.fillStyle='#e15d0f';x.fillRect(0,0,W,H);x.fillStyle='#ff8b33';x.globalAlpha=.3;x.beginPath();x.moveTo(W*.5,0);x.lineTo(W,0);x.lineTo(W*.72,H);x.lineTo(W*.1,H);x.fill();x.globalAlpha=1;x.fillStyle='#2b211b';x.fillRect(0,H*.87,W,H);
    x.setTransform(d*s,0,0,-d*s,d*((W-l)/2-p.dietro*s),H*.87*d);D.inSella(x,B,D.posaSu(B,g,g.quad,st,1),D.TUTE[r[6]],g,g.quad,st)};
  b.onclick=function(){S.tipo=r[3];S.el=false;S.H=r[4];S.Hf=r[4];tipi();S.kl='';aggiorna();U.scrollTo(0)}});

/* ================= IN FONDO: passa davanti al Vesuvio ================= */
var fi=$('fi'),fc=fi.getContext('2d'),fv=false,fg=false,fi0=0,fn=0;
function terreno(x){return 9+Math.sin(x*.021)*5+Math.sin(x*.0087+1)*6+Math.max(0,Math.cos((x-250)*.018))*13}
function fine(t){var W=fi.clientWidth,H=fi.clientHeight,d=Math.min(devicePixelRatio||1,2);if(!W)return;if(fi.width!==Math.round(W*d)){fi.width=Math.round(W*d);fi.height=Math.round(H*d)}
  var x=fc,s=H/215,g=G[S.mod.g],B=D.corpo(S.H),lu=W/s,tot=lu+320,X=quieto||!t?lu*.42:((t-fi0)/1000*150+170+lu*.12)%tot-170,i;x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,W,H);
  var vx=W*(W>800?.7:.62),vw=Math.min(W*.9,760),vh=H*.62,y0=H;
  function mo(l){x.beginPath();l.forEach(function(p,i){var q=p.map(function(v,j){return j%2?y0-vh*v:vx+vw*v});if(!i)x.moveTo(q[0],q[1]);else if(q.length===2)x.lineTo(q[0],q[1]);else x.bezierCurveTo(q[0],q[1],q[2],q[3],q[4],q[5])});x.fill()}
  x.fillStyle='#cf5209';mo([[-1.5,-.1],[-1.1,.12,-.72,.3,-.5,.56],[-.42,.68,-.36,.8,-.29,.86],[-.25,.89,-.2,.87,-.16,.8],[-.12,.72,-.08,.66,-.03,.7],[-.0,.8,.03,.94,.055,1.04],[.075,1.06],[.1,1.03],[.125,1.055],[.145,1.04],[.2,.84,.28,.62,.42,.42],[.64,.2,.95,.1,1.4,-.1]]);
  x.fillStyle='#bd4805';mo([[.11,1.03],[.125,1.055],[.145,1.04],[.2,.84,.28,.62,.42,.42],[.64,.2,.95,.1,1.4,-.1],[.4,-.1],[.36,.12,.27,.2,.25,.36],[.23,.52,.15,.62,.16,.78],[.15,.88,.12,.94,.11,1.03]]);mo([[-.225,.885],[-.2,.88,-.18,.84,-.16,.8],[-.12,.72,-.08,.66,-.03,.7],[-.05,.5,-.0,.3,.02,-.1],[-.1,-.1],[-.1,.1,-.16,.22,-.15,.38],[-.14,.56,-.2,.7,-.225,.885]]);
  x.fillStyle='#2b211b';x.beginPath();x.moveTo(0,H);for(i=0;i<=W+8;i+=8)x.lineTo(i,H-terreno(i/s)*s);x.lineTo(W+8,H);x.fill();
  var ya=terreno(X),yb=terreno(X+g.wb),st={giro:-X/(g.r||g.rp),molla:1.5+(t&&!quieto?Math.sin(X*.09)*1.4:0),num:String(S.H),gas:1},p=D.posaSu(B,g,g.quad,st,0);
  x.setTransform(d*s,0,0,-d*s,0,H*d);
  if(t&&!quieto)for(i=0;i<22;i++){var e=(t/1000*(2+i%5*.3)+i*.381)%1,zo=i%2,px=X-(g.r||g.rp)*.5-e*(zo?66+i*2:44),py=terreno(px)+(zo?Math.sin(e*Math.PI)*(9+i%7*2.4):e*12)+1.5;x.globalAlpha=zo?1:(1-e)*.55;x.fillStyle=zo?'#2b211b':i%4?'#e0a878':'#b9713f';x.beginPath();x.arc(px,py,zo?.7+i%3*.35:1.6+e*8,0,TAU);x.fill()}x.globalAlpha=1;
  x.translate(X,ya);x.rotate(Math.atan2(yb-ya,g.wb));D.inSella(x,B,p,tuta(),g,g.quad,st)}
function giraFine(t){if(!fv){fg=false;fi0=0;return}if(!fi0)fi0=t;if(fn=1-fn)fine(t);requestAnimationFrame(giraFine)}
if('IntersectionObserver' in window){new IntersectionObserver(function(e){fv=e[0].isIntersecting;if(fv&&!fg&&!quieto){fg=true;requestAnimationFrame(giraFine)}else if(fv)fine(0)}).observe(fi);
  new IntersectionObserver(function(e){vivo=e[0].isIntersecting;if(vivo&&!quieto)parti()}).observe($('mu'))}

/* ================= SI PARTE ================= */
var demo=0;S.Hf=S.H;A.scritta=1;A.corsa=0;
function tutto(){layout();tara();TI.H=0;if(quieto)subito();else{quadro(performance.now());titolo()}ridipingi();[].forEach.call($('fg').children,function(b){b._d()})}
tipi();aggiorna();m.agg();
if(!quieto&&!prova){demo=1;S.Hf=A.Hv=116;A.q=0}
tutto();
if(document.fonts)Promise.all(['900 20px Any','600 12px Tit','300 14px Pla'].map(function(f){return document.fonts.load(f)})).then(tutto,tutto);
/* si rifà solo se cambia davvero la misura: la barra del telefono che va e viene non conta */
var rz=0;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(function(){var e=$('mu');if(Math.abs(e.offsetWidth-L.W)>1||Math.abs(e.offsetHeight-L.H)>1)tutto()},140)});
/* la scena parte quando l'apertura è finita: la tacca sale da sola, poi lui salta su */
if(!quieto){var asp=setInterval(function(){var k=document.documentElement.classList;if(!k.contains('is-in')||k.contains('u3d'))return;clearInterval(asp);via0=true;parti();if(!demo)return;
  var q0=0;requestAnimationFrame(function f(t){if(!demo)return;if(!q0)q0=t;var e=lim((t-q0-650)/950,0,1);S.Hf=mix(116,124,dolce(e));$('nn').textContent=Math.round(S.Hf);if(e<1)requestAnimationFrame(f);else{demo=0;insella(320)}})},100)}
})();
