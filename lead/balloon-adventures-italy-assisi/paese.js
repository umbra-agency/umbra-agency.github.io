/* Il paesaggio, disegnato come un manifesto di viaggio: tinte piatte e sfumature a spruzzo.
   Ogni disegno riceve le luci L (prima dell'alba oppure a sole alto) e lavora in unità sue; chi lo usa lo scala.
   PAESE.assisi(c,L) · PAESE.valle(c,L,x0,x1) · PAESE.monti(c,L,x0,x1) · PAESE.ulivo(c,L,o) */
(function(){
'use strict';
var P=window.PAESE={};
/* casuale ma sempre uguale */
var rnd=P.rnd=function(s){return function(){s|=0;s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
var lerp=function(a,b,t){return a+(b-a)*t},cl=function(v,a,z){return v<a?a:v>z?z:v};
function hex(h){return[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]}
var mix=P.mix=function(a,b,t){a=hex(a);b=hex(b);return'#'+[0,1,2].map(function(i){return('0'+Math.round(lerp(a[i],b[i],t)).toString(16)).slice(-2)}).join('')};

/* ---- lo spruzzo: un campo di puntini a densità crescente, uguale per tutte le tinte ---- */
var N=128,LIV=20,campo=null,mat={},pul=0;
/* i retini servono solo mentre si prepara un disegno: dopo un po' si buttano */
P.libera=function(){for(var k in mat)mat[k].width=mat[k].height=0;mat={}};
function base(){var r=rnd(7),i;campo=[];var v=new Float32Array(N*N);for(i=0;i<v.length;i++)v[i]=r();
  for(var k=1;k<LIV;k++){var q=document.createElement('canvas');q.width=q.height=N;var x=q.getContext('2d'),d=x.createImageData(N,N),s=k/LIV;for(i=0;i<v.length;i++)if(v[i]<s)d.data[i*4+3]=255;x.putImageData(d,0,0);campo.push(q)}}
function trama(c,col,den){if(!campo)base();var k=cl(Math.round(den*LIV),0,LIV);if(!k)return null;if(k===LIV)return col;var id=col+k;
  if(!mat[id]){clearTimeout(pul);pul=setTimeout(P.libera,2600);var q=document.createElement('canvas');q.width=q.height=N;var x=q.getContext('2d');x.drawImage(campo[k-1],0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,N,N);mat[id]=q}
  var p=c.createPattern(mat[id],'repeat');if(p.setTransform&&P.grana!==1)p.setTransform(new DOMMatrix().scale(P.grana));return p}
P.grana=1;
/* sfuma dentro un tracciato: densità da d0 a d1 lungo la linea (x0,y0) → (x1,y1) */
var sfuma=P.sfuma=function(c,path,col,x0,y0,x1,y1,d0,d1,n){n=n||18;c.save();if(path)c.clip(path);var dx=x1-x0,dy=y1-y0,l=Math.hypot(dx,dy)||1,ux=dx/l,uy=dy/l,B=4000;
  for(var i=-1;i<=n;i++){var t=cl((i+.5)/n,0,1),p=trama(c,col,lerp(d0,d1,t));if(!p)continue;var a=i<0?-B:i*l/n,b=i>=n?B:(i+1)*l/n+.3;c.fillStyle=p;c.beginPath();
    c.moveTo(x0+ux*a-uy*B,y0+uy*a+ux*B);c.lineTo(x0+ux*b-uy*B,y0+uy*b+ux*B);c.lineTo(x0+ux*b+uy*B,y0+uy*b-ux*B);c.lineTo(x0+ux*a+uy*B,y0+uy*a-ux*B);c.fill()}
  c.restore()};
function poli(p){var q=new Path2D();p.forEach(function(a,i){i?q.lineTo(a[0],a[1]):q.moveTo(a[0],a[1])});q.closePath();return q}
/* linea morbida per i punti dati, chiusa sotto fino a y=giu; quota() dà la y della stessa linea */
function tang(p,i){var a=p[Math.max(0,i-1)],b=p[Math.min(p.length-1,i+1)];return(b[1]-a[1])/(b[0]-a[0])}
var cresta=P.cresta=function(c,p){c.moveTo(p[0][0],p[0][1]);for(var i=0;i<p.length-1;i++){var a=p[i],b=p[i+1],h=(b[0]-a[0])/3;c.bezierCurveTo(a[0]+h,a[1]+tang(p,i)*h,b[0]-h,b[1]-tang(p,i+1)*h,b[0],b[1])}};
var colle=P.colle=function(p,giu){var q=new Path2D(),n=p.length-1;cresta(q,p);q.lineTo(p[n][0],giu);q.lineTo(p[0][0],giu);q.closePath();return q};
var quota=P.quota=function(p,x){if(x<=p[0][0])return p[0][1];for(var i=0;i<p.length-1;i++)if(x<=p[i+1][0]){var a=p[i],b=p[i+1],h=b[0]-a[0],t=(x-a[0])/h,t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*a[1]+(t3-2*t2+t)*h*tang(p,i)+(-2*t3+3*t2)*b[1]+(t3-t2)*h*tang(p,i+1)}return p[p.length-1][1]};
function R(c,col,x,y,w,h){c.fillStyle=col;c.fillRect(x,y,w,h)}
function F(c,col,p){c.fillStyle=col;c.fill(p)}
function arco(c,col,x,y,w,h){c.fillStyle=col;c.beginPath();c.moveTo(x,y+h);c.lineTo(x,y+w/2);c.arc(x+w/2,y+w/2,w/2,Math.PI,0);c.lineTo(x+w,y+h);c.fill()}
function merli(c,col,x,y,w,n,h){var s=w/(2*n-1);c.fillStyle=col;for(var i=0;i<n;i++)c.fillRect(x+i*2*s,y-h,s,h+.3)}

/* ---- le due luci ---- */
P.NOTTE={n:0,mu:'#6a69ab',mu2:'#5a5b9e',lu:'#8d86c0',te:'#3a3c7e',te2:'#474888',om:'#2a2f70',fi:'#2b2f6c',ac:'#ffd98c',qa:.42,
  co:'#22376c',co2:'#1a2b5e',col:'#2f4b7c',ul:'#1c3560',ull:'#3a5d86',ci:'#142350',st:'#4a5c94',
  mo:'#1c2a69',mo2:'#2a3b83',mol:'#3d4c97',lon:'#4a559f',lon2:'#6a68ab',va:['#1b3560','#203e69','#264972','#1d3a5c','#2c4f74'],vb:'#122448',cas:'#6a69ab'};
P.GIORNO={n:1,mu:'#e9b9a6',mu2:'#dba696',lu:'#ffe6bd',te:'#bf6f57',te2:'#d08562',om:'#a9727a',fi:'#96606d',ac:'#96606d',qa:0,
  co:'#7c9a62',co2:'#527c5d',col:'#c3bf77',ul:'#4c7759',ull:'#9db77c',ci:'#2f5a4c',st:'#f3d9b0',
  mo:'#8883b6',mo2:'#a795bb',mol:'#ffe0b4',lon:'#b9a9c9',lon2:'#dcbfc6',va:['#8aa765','#a3b56b','#c5b86c','#7a9c63','#b9ab63'],vb:'#4f7a58',cas:'#edc2aa'};

/* ================= ASSISI: il colle con la Basilica a sinistra, il paese che sale, la Rocca in cima ================= */
var DAV=P.DAV=[[-420,40],[-250,8],[-120,-18],[-40,-48],[10,-70],[60,-82],[150,-98],[260,-104],[380,-104],[480,-94],[580,-80],[700,-84],[860,-112],[1060,-146],[1500,-158],[2300,-120],[3800,-90]],
    CIMA=P.CIMA=[[-420,40],[-250,0],[-120,-30],[-20,-70],[60,-104],[150,-150],[230,-206],[290,-230],[345,-226],[430,-192],[520,-174],[640,-186],[780,-226],[940,-270],[1300,-296],[2200,-250],[3800,-170]];

function finestre(c,L,r,x,y,w,h,cols,rows,ww,hh){for(var j=0;j<rows;j++)for(var i=0;i<cols;i++){var on=r()<L.qa;c.fillStyle=on?L.ac:L.fi;c.fillRect(x+w*(i+.5)/cols-ww/2,y+h*(j+.5)/rows-hh/2,ww,hh)}}
/* una casa: facciata in ombra, spigolo a est preso dal sole, tetto a capanna o a falda */
function casa(c,L,r,x,y,w,h,t){var m=r()<.5?L.mu:L.mu2,sl=Math.max(1.6,w*.2),te=r()<.55?L.te:L.te2;
  R(c,m,x,y-h,w,h+7);R(c,L.lu,x+w-sl,y-h,sl,h+7);
  if(t===0){F(c,te,poli([[x-1,y-h],[x+w*.5,y-h-w*.3],[x+w+1,y-h]]));F(c,L.lu,poli([[x+w*.5,y-h-w*.3],[x+w+1,y-h],[x+w*.62,y-h-w*.22]]))}
  else if(t===1)F(c,te,poli([[x-1,y-h],[x+2.4,y-h-w*.24],[x+w-2.4,y-h-w*.24],[x+w+1,y-h]]));
  else{R(c,te,x-.8,y-h-1.7,w+1.6,2.2)}
  var cols=w>12?2:1+(r()<.5?1:0),rows=h>15?2:1;finestre(c,L,r,x+1,y-h+1.5,w-sl-1.6,h-1,cols,rows,1.7,2.6)}
function torre(c,L,x,y,w,h){R(c,L.mu,x,y-h,w,h);R(c,L.lu,x+w*.68,y-h,w*.32,h)}
function cipresso(c,col,lu,x,y,h){var w=h*.2;c.fillStyle=col;c.beginPath();c.moveTo(x,y-h);c.bezierCurveTo(x+w*.9,y-h*.55,x+w*.8,y-h*.12,x,y);c.bezierCurveTo(x-w*.8,y-h*.12,x-w*.9,y-h*.55,x,y-h);c.fill();
  if(lu){c.fillStyle=lu;c.beginPath();c.moveTo(x,y-h);c.bezierCurveTo(x+w*.9,y-h*.55,x+w*.8,y-h*.12,x+w*.1,y);c.bezierCurveTo(x+w*.5,y-h*.3,x+w*.35,y-h*.6,x,y-h);c.fill()}}
P.cipresso=cipresso;

P.assisi=function(c,L){var r=rnd(23),i,j,x,y;
  /* il colle dietro il paese */
  var cima=colle(CIMA,400);F(c,L.co2,cima);sfuma(c,cima,L.co,150,-60,470,-250,0,.75);sfuma(c,cima,L.col,330,-100,560,-240,0,.4);
  /* boschetti in alto, sulla cresta e a destra verso il Subasio */
  for(i=0;i<330;i++){x=420+r()*2400;y=quota(CIMA,x)+6+r()*r()*90;var s=2.4+r()*3.2;c.fillStyle=r()<.6?L.ul:L.ci;c.beginPath();c.ellipse(x,y,s*1.25,s,0,0,7);c.fill()}
  for(i=0;i<26;i++){x=196+r()*170;y=quota(CIMA,x)+3+r()*14;c.fillStyle=L.ul;c.beginPath();c.ellipse(x,y,3+r()*2,2.2+r(),0,0,7);c.fill()}

  /* la Rocca Maggiore: mastio, mura, camminamento fino alla torre poligonale */
  (function(){var y0=-226;
    F(c,L.mu2,poli([[226,-190],[226,-207],[272,-236],[272,-222]]));F(c,L.te,poli([[226,-207],[226,-209],[272,-238],[272,-235]]));
    torre(c,L,219,-184,11,32);merli(c,L.mu,218.4,-216,12.2,4,2.8);
    R(c,L.mu2,266,y0-18,78,26);sfuma(c,poli([[266,y0-18],[344,y0-18],[344,y0+8],[266,y0+8]]),L.lu,270,0,344,0,0,.8);merli(c,L.mu2,266,y0-18,78,14,3);
    torre(c,L,334,y0+6,13,32);merli(c,L.lu,334,y0-26,13,4,2.8);
    torre(c,L,290,y0+4,24,56);merli(c,L.mu,289,y0-52,26,5,3.4);R(c,L.fi,299,y0-42,2.2,5);R(c,L.fi,299,y0-26,2.2,5);
    torre(c,L,262,y0+6,10,30);merli(c,L.mu,261.5,y0-24,11,3,2.6)})();

  /* il paese: file di case dal fondo al fronte, con i campanili al loro posto */
  function fila(x0,x1,f,wmin,wmax,hmin,hmax,sal){for(var x=x0;x<x1;){var w=lerp(wmin,wmax,r()),h=lerp(hmin,hmax,r());if(r()>sal)casa(c,L,r,x,f(x),w,h,r()<.45?0:r()<.7?1:2);x+=w*lerp(.82,1.02,r())}}
  function g(k){return function(x){return lerp(quota(CIMA,x),quota(DAV,x),k)+(r()-.5)*4}}
  fila(262,470,g(.34),9,14,8,13,.1);
  /* San Rufino: campanile largo e cupola */
  torre(c,L,430,-150,17,50);R(c,L.te,428.6,-202,19.8,2.6);[0,1].forEach(function(k){arco(c,L.fi,433+k*5.6,-196,3.4,9)});R(c,L.fi,436,-180,3,5);
  c.fillStyle=L.te2;c.beginPath();c.arc(408,-160,12,Math.PI,0);c.fill();R(c,L.mu,396,-160,24,9);R(c,L.lu,412,-160,8,9);R(c,L.mu2,406.6,-178,2.8,6);
  fila(236,500,g(.5),9,15,9,14,.04);
  /* Torre del Popolo, sulla Piazza del Comune */
  torre(c,L,338,-128,11.5,72);merli(c,L.mu,337,-200,13.5,4,3.4);R(c,L.fi,341,-190,2,5);c.fillStyle=L.fi;c.beginPath();c.arc(342.4,-172,2.1,0,7);c.fill();
  /* Chiesa Nuova */
  c.fillStyle=L.te;c.beginPath();c.arc(374,-138,9,Math.PI,0);c.fill();R(c,L.mu,365,-138,18,8);R(c,L.lu,377,-138,6,8);R(c,L.mu2,372.9,-151,2.2,5);
  fila(214,520,g(.66),10,16,10,15,.02);
  fila(206,540,g(.8),10,17,10,16,.02);
  /* Santa Chiara: facciata a capanna, archi rampanti, campanile a punta */
  (function(){torre(c,L,496,-112,11,62);R(c,L.te,494.8,-175,13.4,2);F(c,L.te2,poli([[495,-175],[501.5,-196],[508,-175]]));F(c,L.lu,poli([[501.5,-196],[508,-175],[503.5,-175]]));arco(c,L.fi,499,-168,3.4,8);
    R(c,L.mu,452,-140,40,44);F(c,L.te2,poli([[450,-140],[456,-151],[490,-151],[494,-140]]));
    F(c,L.lu,poli([[440,-92],[440,-138],[451,-153],[462,-138],[462,-92]]));[-134,-126,-118,-110,-102].forEach(function(q){R(c,L.mu,440,q,22,3.2)});c.fillStyle=L.fi;c.beginPath();c.arc(451,-130,4.4,0,7);c.fill();c.fillStyle=L.lu;c.beginPath();c.arc(451,-130,1.7,0,7);c.fill();arco(c,L.fi,448.6,-106,4.8,12);
    [468,484].forEach(function(q){c.strokeStyle=L.lu;c.lineWidth=2.6;c.beginPath();c.moveTo(q,-128);c.quadraticCurveTo(q+13,-124,q+15,-94);c.stroke()})})();
  fila(196,440,function(x){return quota(DAV,x)-3},11,18,10,15,.05);
  /* le mura, con una porta */
  (function(){var p=[],k;for(k=262;k<=584;k+=14)p.push([k,quota(DAV,k)-9]);for(k=584;k>=262;k-=14)p.push([k,quota(DAV,k)+9]);F(c,L.mu2,poli(p));c.strokeStyle=L.lu;c.lineWidth=1.3;c.beginPath();for(k=262;k<=584;k+=14)k===262?c.moveTo(k,quota(DAV,k)-9):c.lineTo(k,quota(DAV,k)-9);c.stroke();var y0=quota(DAV,398);R(c,L.mu,388,y0-20,20,26);merli(c,L.mu,387,y0-20,22,5,3);R(c,L.lu,402,y0-20,6,26);arco(c,L.fi,393,y0-12,7,16)})();fila(512,560,function(x){return quota(DAV,x)-2},10,15,8,12,.1);

  /* ---- la Basilica e il Sacro Convento ---- */
  (function(){
    /* la piazza inferiore: portico lungo e basso */
    F(c,L.mu2,poli([[176,-92],[176,-117],[262,-113],[262,-92]]));F(c,L.te,poli([[175,-117],[176,-120],[262,-116],[263,-113]]));for(i=0;i<11;i++)arco(c,L.fi,179+i*7.5,-111+i*.3,4.8,16);
    /* navata: tetto lungo, finestre alte, contrafforti tondi */
    R(c,L.mu,78,-178,92,52);F(c,L.te,poli([[76,-178],[81,-193],[172,-193],[170,-178]]));sfuma(c,poli([[76,-178],[81,-193],[172,-193],[170,-178]]),L.te2,90,0,172,0,0,.9);
    [112,128,157].forEach(function(q){R(c,L.mu2,q,-176,7,50);R(c,L.lu,q+4.6,-176,2.4,50);F(c,L.te,poli([[q-.6,-176],[q+3.5,-181],[q+7.6,-176]]))});
    [121.6,165].forEach(function(q){arco(c,L.fi,q,-170,3.4,19)});
    /* la facciata guarda a est: è la prima cosa che il sole tocca */
    F(c,L.lu,poli([[170,-116],[170,-178],[180,-197],[190,-176],[190,-116]]));F(c,L.te,poli([[168.6,-177.6],[180,-199.4],[191.4,-175.6],[190.4,-174.4],[180,-196],[170,-176]]));
    c.fillStyle=L.fi;c.beginPath();c.arc(180,-166,5,0,7);c.fill();c.fillStyle=L.lu;c.beginPath();c.arc(180,-166,3.6,0,7);c.fill();c.fillStyle=L.fi;c.beginPath();c.arc(180,-166,1.7,0,7);c.fill();R(c,L.om,170,-150,20,1.4);arco(c,L.fi,176.6,-138,6.8,20);
    /* il transetto, verso di noi */
    F(c,L.mu,poli([[84,-124],[84,-176],[96,-194],[108,-176],[108,-124]]));F(c,L.te,poli([[82.4,-175],[96,-196.4],[109.6,-175],[108,-174],[96,-192.4],[84,-174]]));R(c,L.lu,103.6,-174,4.4,50);arco(c,L.fi,93,-172,5.6,25);R(c,L.mu,95.4,-172,.8,25);
    /* il campanile quadrato, piatto in cima */
    torre(c,L,138,-126,18,116);R(c,L.mu2,136.4,-244,21.2,3.4);R(c,L.te,137.6,-246,18.8,2);[0,1,2].forEach(function(k){arco(c,L.fi,140.4+k*4.7,-237,3,11)});[0,1].forEach(function(k){arco(c,L.fi,141.6+k*6.2,-218,3.6,10)});R(c,L.fi,145,-200,2.4,6);R(c,L.om,138,-222.6,18,1);R(c,L.om,138,-204,18,1);
    /* il convento: due piani di finestre sopra i grandi archi di sostegno */
    F(c,L.mu,poli([[16,-58],[16,-150],[166,-150],[166,-80]]));F(c,L.te,poli([[14,-150],[19,-158],[84,-158],[84,-150]]));F(c,L.te2,poli([[108,-150],[108,-155],[166,-155],[167.4,-150]]));
    for(j=0;j<2;j++)for(i=0;i<20;i++){var on=r()<L.qa*1.1;R(c,on?L.ac:L.fi,20.4+i*7.3,-145+j*9.4,2.3,4)}
    R(c,L.lu,16,-127.4,150,1.8);
    var an=12,pa=150/an;for(i=0;i<an;i++){var ax=16+i*pa+2.5,bas=lerp(-54,-80,i/an);arco(c,L.om,ax,-122,pa-4.4,122+bas);c.fillStyle=L.fi;c.beginPath();c.moveTo(ax,bas);c.lineTo(ax,-122+(pa-4.4)/2);c.arc(ax+(pa-4.4)/2,-122+(pa-4.4)/2,(pa-4.4)/2,Math.PI,Math.PI*1.5);c.lineTo(ax+(pa-4.4)/2,bas);c.fill();R(c,L.lu,16+(i+1)*pa-1.7,-122,1.7,122+bas+4)}
    /* il bastione tondo a ovest */
    R(c,L.mu2,2,-148,22,98);sfuma(c,poli([[2,-148],[24,-148],[24,-50],[2,-50]]),L.mu,2,0,24,0,0,1);R(c,L.lu,20.5,-148,3.5,98);F(c,L.te,poli([[0,-148],[13,-160],[26,-148]]));[0,1].forEach(function(k){arco(c,L.fi,6+k*7,-120,4.4,52)});for(i=0;i<3;i++)R(c,i===1&&L.qa?L.ac:L.fi,5+i*5.4,-141,2.2,4);R(c,L.lu,2,-127.4,22,1.8)
  })();

  /* il pendio davanti: uliveti a file, cipressi, la strada che sale */
  var dav=colle(DAV,420);F(c,L.co2,dav);sfuma(c,dav,L.co,0,60,120,-110,0,.8);sfuma(c,dav,L.col,300,40,560,-110,0,.34);
  c.strokeStyle=L.st;c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(-250,60);c.bezierCurveTo(-90,30,40,6,150,-10);c.bezierCurveTo(260,-26,330,-40,300,-58);c.bezierCurveTo(270,-74,210,-78,196,-96);c.stroke();
  for(j=0;j<9;j++)for(i=0;i<74;i++){x=-400+i*24+(j%2?12:0)+(r()-.5)*7;y=quota(DAV,x)+12+j*j*2.1+j*7+(r()-.5)*4;var dd=Math.abs(y-lerp(60,-60,cl((x+250)/560,0,1)));if(dd<7&&x>-240&&x<330)continue;if(r()<.12)continue;s=3+j*.42+r()*1.2;
    c.fillStyle=L.ci;c.beginPath();c.ellipse(x-s*.5,y+s*.85,s*1.5,s*.4,0,0,7);c.fill();c.fillStyle=L.ul;c.beginPath();c.ellipse(x-s*.5,y,s*.8,s*.68,0,0,7);c.ellipse(x+s*.55,y+s*.05,s*.8,s*.66,0,0,7);c.ellipse(x,y-s*.45,s*.85,s*.7,0,0,7);c.fill();c.fillStyle=L.ull;c.beginPath();c.ellipse(x+s*.22,y-s*.72,s*.5,s*.3,-.3,0,7);c.ellipse(x+s*.82,y-s*.14,s*.34,s*.24,-.3,0,7);c.fill()}
  [[-34,-44,26],[-26,-46,33],[-17,-50,28],[-7,-54,22],[196,-94,24],[204,-95,30],[213,-96,22],[262,-98,27],[270,-98,20],[404,-98,28],[412,-98,22],[520,-84,30],[529,-83,36],[539,-82,27],[548,-81,20]].forEach(function(q){cipresso(c,L.ci,L.n?L.ul:0,q[0],q[1]+5,q[2])});
};
})();
/* ================= L'ULIVO: chioma a cuscini, tronco contorto; con le lucine se è Natale =================
   PAESE.ulivo(c,L,seme) disegna in un riquadro 240 × 230 con il piede in (0,0). PAESE.lucine dà i punti dove stanno le luci */
(function(){'use strict';var P=window.PAESE;
P.NOTTE.tr='#1a2350';P.NOTTE.tr2='#35417f';P.NOTTE.bu='#0e1436';P.NOTTE.ch=['#16305a','#214768','#386680','#6596a4'];
P.GIORNO.tr='#6b5650';P.GIORNO.tr2='#a58f7b';P.GIORNO.bu='#3e2f38';P.GIORNO.ch=['#46705f','#658c73','#93b08d','#cfdab6'];
/* lo stesso ulivo, quando il bruciatore gli fa luce da vicino */
P.FUOCO={tr:'#5b3a45',tr2:'#e39a5b',bu:'#2a1838',ch:['#5a5a50','#8d8a58','#d0b066','#ffe19a']};
var LOB=[[-70,-104,46,34],[-34,-132,50,38],[16,-146,54,38],[62,-122,48,36],[84,-94,36,28],[-92,-80,30,24],[-8,-104,58,34],[42,-92,50,30],[-48,-84,40,26]];
P.ulivo=function(c,L,seme){var r=P.rnd(seme||5),i,j,k,q=LOB.map(function(l){return[l[0]+(r()-.5)*14,l[1]+(r()-.5)*12,l[2]*(.9+r()*.22),l[3]*(.9+r()*.22)]});
  /* tronco: largo, contorto, con il buco */
  c.fillStyle=L.tr;c.beginPath();c.moveTo(-36,5);c.bezierCurveTo(-20,-4,-27,-22,-19,-36);c.bezierCurveTo(-13,-50,-30,-66,-48,-88);c.lineTo(-37,-95);c.bezierCurveTo(-24,-78,-9,-74,-3,-62);c.bezierCurveTo(1,-76,-6,-94,2,-114);c.lineTo(13,-112);c.bezierCurveTo(8,-92,16,-80,12,-64);c.bezierCurveTo(24,-72,38,-80,47,-98);c.lineTo(57,-93);c.bezierCurveTo(46,-68,28,-60,22,-44);c.bezierCurveTo(15,-28,28,-8,42,5);c.bezierCurveTo(26,1,14,5,2,2);c.bezierCurveTo(-12,-1,-22,4,-36,5);c.fill();
  c.fillStyle=L.tr2;[[[12,0],[2,-16],[22,-34],[14,-58],[17,-58],[27,-34],[8,-16],[20,0]],[[-14,1],[-20,-14],[-6,-30],[-16,-56],[-12,-58],[-1,-30],[-14,-14],[-7,1]],[[28,3],[16,-12],[24,-30],[34,-58],[38,-58],[29,-30],[21,-12],[33,3]]].forEach(function(b){c.beginPath();c.moveTo(b[0][0],b[0][1]);c.bezierCurveTo(b[1][0],b[1][1],b[2][0],b[2][1],b[3][0],b[3][1]);c.lineTo(b[4][0],b[4][1]);c.bezierCurveTo(b[5][0],b[5][1],b[6][0],b[6][1],b[7][0],b[7][1]);c.fill()});
  c.fillStyle=L.bu;c.beginPath();c.ellipse(2,-24,4.2,9.5,.22,0,7);c.fill();
  function cusc(l,s,dx,dy){var p=new Path2D(),n=11,a,x,y,px,py;for(k=0;k<=n;k++){a=k/n*Math.PI*2;var w=1+.07*Math.sin(a*5+l[0]);x=l[0]+dx+Math.cos(a)*l[2]*s*w;y=l[1]+dy+Math.sin(a)*l[3]*s*w;if(!k)p.moveTo(x,y);else p.quadraticCurveTo((px+x)/2+Math.cos(a-Math.PI/n)*l[2]*s*.16,(py+y)/2+Math.sin(a-Math.PI/n)*l[3]*s*.16,x,y);px=x;py=y}p.closePath();return p}
  var tutto=new Path2D();q.forEach(function(l){var p=cusc(l,1,0,0);tutto.addPath(p);c.fillStyle=L.ch[0];c.fill(p)});
  q.forEach(function(l){var p=cusc(l,.94,2,-2);c.fillStyle=L.ch[1];c.save();c.clip(tutto);c.fill(p);c.restore();P.sfuma(c,p,L.ch[0],l[0]+l[2]*.1,l[1]-l[3]*.1,l[0]-l[2]*.6,l[1]+l[3]*.9,0,1,10);P.sfuma(c,p,L.ch[2],l[0]-l[2]*.1,l[1]+l[3]*.2,l[0]+l[2]*.7,l[1]-l[3]*.8,0,.95,10)});
  /* foglie: tocchi corti, chiari in alto a destra, scuri sotto */
  q.forEach(function(l){for(j=0;j<30;j++){var a=r()*7,d=Math.sqrt(r())*1.02,x=l[0]+Math.cos(a)*l[2]*d,y=l[1]+Math.sin(a)*l[3]*d,lu=(Math.cos(a)*.6-Math.sin(a)*.9)*d;c.fillStyle=lu>.25?L.ch[3]:lu<-.35?L.ch[0]:L.ch[2];c.save();c.translate(x,y);c.rotate((r()-.5)*1.6-.5);c.beginPath();c.ellipse(0,0,4.6,1.35,0,0,7);c.fill();c.restore()}});
};
/* le lucine: tre giri di filo intorno alla chioma */
P.fili=[[[-98,-70],[-60,-44],[10,-58],[102,-78]],[[-86,-104],[-40,-74],[34,-88],[96,-112]],[[-58,-136],[-20,-108],[30,-122],[70,-142]]];
P.lucine=(function(){var o=[];P.fili.forEach(function(f,i){var n=[9,8,6][i];for(var k=0;k<=n;k++){var t=k/n,u=1-t;o.push([u*u*u*f[0][0]+3*u*u*t*f[1][0]+3*u*t*t*f[2][0]+t*t*t*f[3][0],u*u*u*f[0][1]+3*u*u*t*f[1][1]+3*u*t*t*f[2][1]+t*t*t*f[3][1]+2.6,(i*3+k)%4])}});return o})();
P.filo=function(c,col){c.strokeStyle=col;c.lineWidth=1.1;P.fili.forEach(function(f){c.beginPath();c.moveTo(f[0][0],f[0][1]);c.bezierCurveTo(f[1][0],f[1][1],f[2][0],f[2][1],f[3][0],f[3][1]);c.stroke()})};
/* un ulivo piccolo per i campi lontani: tre cuscini e il piede */
P.ulivetto=function(c,L,x,y,s,r){c.fillStyle=L.tr;c.fillRect(x-s*.1,y-s*.5,s*.2,s*.55);c.fillStyle=L.ch[0];c.beginPath();c.ellipse(x-s*.34,y-s*.72,s*.5,s*.38,0,0,7);c.ellipse(x+s*.34,y-s*.76,s*.52,s*.4,0,0,7);c.ellipse(x,y-s*1.02,s*.56,s*.42,0,0,7);c.fill();c.fillStyle=L.ch[1];c.beginPath();c.ellipse(x+s*.05,y-s*1.06,s*.44,s*.3,0,0,7);c.ellipse(x+s*.42,y-s*.82,s*.36,s*.26,0,0,7);c.fill();c.fillStyle=L.ch[2];c.beginPath();c.ellipse(x+s*.2,y-s*1.16,s*.26,s*.15,-.3,0,7);c.ellipse(x+s*.54,y-s*.9,s*.2,s*.12,-.3,0,7);c.fill()};
})();
/* ================= IL RESTO: Subasio, monti lontani, Santa Maria degli Angeli, nebbia, veli, prato ================= */
(function(){'use strict';var P=window.PAESE,colle=P.colle,sfuma=P.sfuma,quota=P.quota;
P.NOTTE.bo='#17245c';P.GIORNO.bo='#6f7aa0';
P.NOTTE.neb=['#8d88c4','#7672b4','#5f5fa5'];P.GIORNO.neb=['#fff7ee','#fde6d8','#f5cfc6','#e3b4bd'];
P.NOTTE.pr=['#143049','#1b3f55','#295a68'];P.GIORNO.pr=['#237a43','#3f9a57','#a6cf6e'];
var SUB=P.SUB=[[-900,-40],[-520,-64],[-200,-98],[90,-160],[330,-248],[560,-304],[760,-318],[980,-300],[1240,-240],[1560,-172],[2000,-136],[2700,-120]];
/* il Subasio: la groppa larga e pelata, i boschi a mezza costa */
P.subasio=function(c,L){var r=P.rnd(31),m=colle(SUB,300),i;c.fillStyle=L.mo;c.fill(m);
  sfuma(c,m,L.mo2,0,-330,0,40,0,1);sfuma(c,colle(SUB.map(function(a){return[a[0],a[1]*.52+Math.sin(a[0]*.013)*14]}),300),L.bo,0,-190,0,10,.1,.62);
  /* le pieghe che scendono */
  [[430,-262,300,-60],[600,-296,560,-70],[770,-306,800,-60],[960,-284,1030,-50],[250,-196,120,-40]].forEach(function(q){var p=new Path2D();p.moveTo(q[0],q[1]);p.bezierCurveTo(q[0]-26,q[1]+80,q[2]+40,q[3]-90,q[2]-70,q[3]+60);p.lineTo(q[2]+46,q[3]+60);p.bezierCurveTo(q[2]+76,q[3]-70,q[0]+10,q[1]+90,q[0],q[1]);c.save();c.clip(m);sfuma(c,p,L.mo,q[2]-60,0,q[2]+70,0,.75,0,10);c.restore()});
  /* il filo di luce sulla cresta */
  c.strokeStyle=L.mol;c.lineWidth=L.n?3:1.8;c.beginPath();P.cresta(c,SUB);c.stroke()};
P.lontani=function(c,L){var a=colle([[-1400,-40],[-1000,-74],[-760,-52],[-520,-86],[-300,-60],[-60,-92],[160,-66],[420,-98],[700,-70],[960,-104],[1300,-64],[1700,-90]],200),b=colle([[-1400,-20],[-1100,-36],[-820,-24],[-560,-48],[-260,-28],[60,-44],[340,-26],[700,-52],[1050,-30],[1700,-44]],200);
  c.fillStyle=L.lon2;c.fill(a);sfuma(c,a,L.lon,0,20,0,-110,0,.8);c.fillStyle=L.lon;c.fill(b);sfuma(c,b,L.lon2,0,-60,0,20,0,.9)};
/* Santa Maria degli Angeli, giù in piano: spesso è solo la cupola a uscire dalla nebbia */
P.angeli=function(c,L){var R=function(k,x,y,w,h){c.fillStyle=k;c.fillRect(x,y,w,h)},i,te=L.n?'#8d8fae':'#4b4f95',te2=L.n?'#cdbcc4':'#6f70b0';
  R(L.mu2,-52,-40,122,46);c.fillStyle=L.te;c.beginPath();c.moveTo(-54,-40);c.lineTo(-48,-49);c.lineTo(66,-49);c.lineTo(72,-40);c.fill();
  R(L.mu,-74,-58,28,64);R(L.lu,-52,-58,6,64);c.fillStyle=L.mu;c.beginPath();c.moveTo(-77,-58);c.lineTo(-60,-70);c.lineTo(-43,-58);c.fill();R(L.n?'#ffd36b':'#d8b56a',-61.4,-82,3,12);c.fillStyle=L.n?'#ffd36b':'#d8b56a';c.beginPath();c.arc(-60,-84,2.1,0,7);c.fill();R(L.fi,-63,-30,6,34);[-70,-50.6].forEach(function(x){R(L.fi,x,-46,2.6,8)});
  R(L.mu,-20,-70,50,32);R(L.lu,16,-70,14,32);for(i=0;i<5;i++)R(L.fi,-16+i*9.4,-63,3.4,12);R(L.lu,-23,-73,56,3.4);
  c.fillStyle=te;c.beginPath();c.moveTo(-22,-73);c.bezierCurveTo(-22,-100,-8,-114,5,-116);c.bezierCurveTo(18,-114,32,-100,32,-73);c.fill();c.fillStyle=te2;c.beginPath();c.moveTo(12,-73);c.bezierCurveTo(16,-96,12,-108,5,-116);c.bezierCurveTo(18,-114,32,-100,32,-73);c.fill();
  c.strokeStyle=L.mu2;c.lineWidth=1;[-10,1,12].forEach(function(x){c.beginPath();c.moveTo(x*1.2,-73);c.quadraticCurveTo(x*1.1,-100,5,-116);c.stroke()});
  R(L.mu,.8,-127,8.4,12);R(L.lu,6,-127,3.2,12);c.fillStyle=te;c.beginPath();c.arc(5,-127,4.6,Math.PI,0);c.fill();R(L.mu,4.4,-140,1.2,9);R(L.mu,2.4,-137.4,5.2,1.1)};
/* una fila di nebbia che si ripete ogni 1100 punti: onde di carta, chiare dove prende il sole */
P.NEB=1100;
P.nebbia=function(c,L,seme){var r=P.rnd(seme),n=17,q=[],i,k,N=L.neb;for(i=0;i<n;i++)q.push([i*P.NEB/n+(r()-.5)*30,30+(r()-.5)*16,46+r()*52,16+r()*20]);
  c.fillStyle=N[0];c.fillRect(-10,30,P.NEB+20,400);
  q.forEach(function(e){for(k=-1;k<=1;k++){var x=e[0]+k*P.NEB;if(x<-130||x>P.NEB+130)continue;c.fillStyle=N[0];c.beginPath();c.ellipse(x,e[1],e[2],e[3],0,0,7);c.fill()}});
  /* l'ombra lunga sotto ogni cresta: strisce che si assottigliano */
  q.forEach(function(e,j){for(k=-1;k<=1;k++){var x=e[0]+k*P.NEB-e[2]*.25,y=e[1]+e[3]*.55,a=e[2]*(1.2+(j%3)*.3),b=5+(j%4)*2.4;if(x<-220||x>P.NEB+220)continue;var p=new Path2D();p.moveTo(x-a,y+b*.4);p.bezierCurveTo(x-a*.4,y-b,x+a*.5,y-b*.6,x+a,y+b*.2);p.bezierCurveTo(x+a*.4,y+b*1.5,x-a*.5,y+b*1.7,x-a,y+b*.4);sfuma(c,p,N[2],x+a,y-b,x-a*.6,y+b,.05,.62,9)}});
  var g=new Path2D();g.rect(-10,36,P.NEB+20,404);sfuma(c,g,N[1],0,40,0,96,0,.95,14);sfuma(c,g,N[2],0,92,0,230,0,.4,14)};
/* un ciuffo che passa davanti: base piatta, gobbe basse, punte sottili */
P.ciuffo=function(c,L,seme){var r=P.rnd(seme),i,p=new Path2D(),N=L.neb,g=[];for(i=0;i<7;i++){var t=(i+.5)/7,f=Math.sin(Math.PI*t);g.push([-150+300*t+(r()-.5)*16,-4-f*7*r(),34+f*26,5+f*(9+r()*13)])}
  p.moveTo(-196,2);p.bezierCurveTo(-120,-9,120,-9,196,0);p.bezierCurveTo(120,12,-110,13,-196,2);g.forEach(function(e){p.moveTo(e[0]+e[2],e[1]);p.ellipse(e[0],e[1],e[2],e[3],0,0,7)});
  c.fillStyle=N[0];c.fill(p,'nonzero');sfuma(c,p,N[1],30,-16,-30,12,0,.85,10);var q=new Path2D();q.moveTo(-150,6);q.bezierCurveTo(-60,-2,60,-1,130,3);q.bezierCurveTo(50,12,-70,12,-150,6);sfuma(c,q,N[2],120,0,-120,8,0,.7,8)};
/* il prato da cui si parte */
P.prato=function(c,L,x0,x1){var p=[],x,r=P.rnd(77),i;for(x=x0;x<=x1+60;x+=60)p.push([x,Math.sin(x*.011)*9+Math.sin(x*.027+1)*5]);var m=colle(p,700),G=L.pr;c.fillStyle=G[0];c.fill(m);sfuma(c,m,G[1],0,L.n?66:150,0,-14,0,.85);
  for(i=0;i<(x1-x0)*.5;i++){x=x0+r()*(x1-x0);var y=quota(p,x)+4+r()*r()*(L.n?52:230),h=3+y*.035+r()*3;c.strokeStyle=r()<.5?G[2]:G[1];c.lineWidth=1;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+1,y-h*.6,x+2+r()*3,y-h);c.stroke()}
  /* il muretto a secco */
  for(x=x0;x<x1;x+=7+r()*5){var y1=quota(p,x)+10,w=6+r()*5;if(Math.abs(((x+2000)%620)-320)<70)continue;for(i=0;i<2;i++){c.fillStyle=r()<.5?L.mu2:L.te2;c.beginPath();c.roundRect(x+(i?2:0),y1-4.6-i*4.4,w,4.2,1.4);c.fill()}}};
})();
