/* Il paesaggio: un manifesto di montagna che cambia con la temperatura. Canvas 2D, niente immagini.
     MONTE.tavola(T)              colori della scena a T gradi (da +8 a -16)
     MONTE.scena({W,H,fx,fy})     prepara le forme → {dipingi(ctx,T), davanti…}
     MONTE.skirama(ctx,W,H,…)     la carta dei negozi, vista da sud */
(function(){
'use strict';
var M=window.MONTE={};
function hx(c){return[parseInt(c.substr(1,2),16),parseInt(c.substr(3,2),16),parseInt(c.substr(5,2),16)]}
function rgb(a){return'rgb('+Math.round(a[0])+','+Math.round(a[1])+','+Math.round(a[2])+')'}
function mis(a,b,t){return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]}
M.mis=function(a,b,t){return rgb(mis(hx(a),hx(b),t))};
function caso(s){s=s||7;return function(){s=(s*16807)%2147483647;return(s-1)/2147483646}}

/* ---- dal sole a meno sedici: ogni riga è un'ora del manifesto ---- */
var K=[8,2,-3.6,-5,-5.9,-6.9,-10,-13,-16],TV={
  c1:['#ffdd00','#ffe500','#ffe838','#fdf6d2','#e3eef2','#9cc7d8','#3d7c96','#0c384b','#00151d'],     /* cielo in alto */
  c2:['#fff07a','#fff187','#fff6bd','#fefbee','#f8fbfb','#e8f3f5','#a4c9d6','#3a7892','#0f4358'],     /* cielo all'orizzonte */
  so:['#fffbe0','#fffbe0','#fffdf0','#fffef8','#ffffff','#ffffff','#e8f2f5','#9ec2d0','#6f9fb3'],     /* sole */
  l1:['#ffffff','#ffffff','#ffffff','#fdfeff','#fbfdfe','#f6fafb','#cfe2ea','#7fb0c4','#5b92aa'],     /* roccia e neve in luce */
  o1:['#7cc3da','#82c5db','#93cbdd','#97c7d8','#93c0d2','#8cb6c8','#3d7a94','#1a4d63','#0a2d3f'],     /* e in ombra */
  l2:['#fffadc','#fffbe2','#fffdf1','#f9faf4','#eef5f7','#dbeaf0','#8fbacb','#3f7d97','#1f5870'],     /* catena lontana */
  o2:['#bfe0df','#bfe1e0','#c5e0e2','#c6dfe5','#c1dae4','#b3cfdb','#6296ac','#235d75','#113f54'],
  bo:['#0f4c62','#0f4c62','#124d62','#144f66','#154f68','#17506a','#0f3d51','#07293a','#031a25'],     /* bosco */
  bn:['#ffffff','#ffffff','#ffffff','#fafcfd','#f7fbfc','#f2f8fa','#c4dbe5','#7eacc0','#6699b0'],     /* neve sul bosco */
  n1:['#ffffff','#ffffff','#ffffff','#fdfeff','#fcfeff','#fbfdfe','#e6f0f4','#c3dae4','#b4d0dc'],     /* pendio in luce */
  n2:['#bfe3ef','#c3e4ef','#cfe8ef','#cee4ec','#cde2ea','#cbdfe8','#a5c6d5','#77a6ba','#6096ad'],     /* pendio in ombra */
  om:['#74bdd8','#7bc0d9','#8cc6da','#90c0d1','#92bdce','#93b9ca','#6f9fb4','#4a7f97','#35708a'],     /* ombra della figura */
  fi:['#0d2f40','#0d2f40','#0d2f40','#0d2f40','#0d2f40','#0d2f40','#ffcf00','#ffe500','#ffe500']      /* finestre */
};
Object.keys(TV).forEach(function(k){TV[k]=TV[k].map(hx)});
M.tavola=function(T){var i=0,o={},k;while(i<K.length-2&&T<K[i+1])i++;var t=(T-K[i])/(K[i+1]-K[i]);t=t<0?0:t>1?1:t;for(k in TV)o[k]=mis(TV[k][i],TV[k][i+1],t);o.i=i;o.t=t;
  var L=o.c1.map(function(v){v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});o.lum=.2126*L[0]+.7152*L[1]+.0722*L[2];o.notte=Math.max(0,Math.min(1,(-9-T)/6));return o};

/* ---- monti ---- */
/* cresta: valli e cime alternate, prima una valle. Ombra a sinistra di ogni cima, costole di roccia a destra */
function cresta(P,R,o){var b=new Path2D(),s=new Path2D(),i,j,n=P.length;b.moveTo(P[0][0],o.fondo);P.forEach(function(q){b.lineTo(q[0],q[1])});b.lineTo(P[n-1][0],o.fondo);b.closePath();
  for(i=1;i<n-1;i++){if(!(P[i][1]<P[i-1][1]&&P[i][1]<=P[i+1][1]))continue;var a=i-1;while(a>0&&P[a-1][1]>P[a][1])a--;var K0=P[i],V0=P[a],V1=P[i+1],h=(o.fondo-K0[1])*(o.giu||.62)*(.75+R()*.5),x=K0[0],y=K0[1],m=6,w=Math.max(8,(V1[0]-V0[0])*.5);
    s.moveTo(V0[0],V0[1]);for(j=a+1;j<=i;j++)s.lineTo(P[j][0],P[j][1]);
    for(j=1;j<=m;j++){x=K0[0]+w*(.13*j+(j%2?.24:-.14)+(R()-.5)*.2);y=K0[1]+h*j/m*(.86+R()*.2);s.lineTo(x,y)}
    s.lineTo(K0[0]-w*.12,y-h*(.10+R()*.14));s.lineTo(K0[0]-w*.30,y+h*(.02+R()*.12));s.lineTo(V0[0]+w*.10,V0[1]+(y-V0[1])*(.55+R()*.2));s.lineTo(V0[0]+w*.16,V0[1]+(y-V0[1])*.3);s.closePath();
    /* costole sul lato in luce */
    for(j=0;j<(o.costole||2);j++){if(R()<.32)continue;var u=.22+.36*j+R()*.16,rx=K0[0]+(V1[0]-K0[0])*u,ry=K0[1]+(V1[1]-K0[1])*u,l=h*(.12+R()*.24),g=w*(.12+R()*.10);if(V1[1]-K0[1]<10)continue;s.moveTo(rx,ry+2);s.lineTo(rx+g*1.3,ry+l*.38);s.lineTo(rx+g*.9,ry+l*.58);s.lineTo(rx+g*1.7,ry+l);s.lineTo(rx-g*.1,ry+l*.66);s.lineTo(rx+g*.1,ry+l*.40);s.lineTo(rx-g*.4,ry+l*.24);s.closePath()}}
  return{b:b,s:s}}
/* abete: palchi a punta, carichi di neve a destra */
function abete(D,N,O,x,y,h,R){var n=h>70?7:h>34?5:4,i,w=h*.27,y0=y-h;D.rect(x-h*.022,y-h*.1,h*.044,h*.12);
  for(i=0;i<n;i++){var t0=i/n,t1=(i+1.35)/n,a=y0+h*.93*t0*.98,b=y0+h*.93*Math.min(1,t1*.96),q=w*(.16+.84*Math.min(1,(i+1)/n))*(.94+R()*.12),c=q*(.10+.1*R());
    D.moveTo(x,a-h*.02);D.lineTo(x+q,b);D.lineTo(x+q*.62,b-h*.018);D.lineTo(x+q*.34,b+h*.022);D.lineTo(x,b-h*.012);D.lineTo(x-q*.34,b+h*.022);D.lineTo(x-q*.62,b-h*.018);D.lineTo(x-q,b);D.closePath();
    N.moveTo(x+q*.02,a);N.lineTo(x+q*.98,b-h*.004);N.lineTo(x+q*.70,b-h*.030);N.lineTo(x+q*.50,b-h*.006);N.lineTo(x+q*.30,b-h*.052);N.lineTo(x+c*.4,b-h*.024);N.lineTo(x-q*.10,b-h*.075);N.closePath();
    O.moveTo(x-q*.94,b-h*.004);O.lineTo(x-q*.40,b-h*.055);O.lineTo(x-q*.44,b-h*.018);O.lineTo(x-q*.62,b-h*.026);O.closePath()}}

/* il profilo a denti del Resegone, da sinistra a destra, in millesimi */
var DENTI=[[-160,392],[-96,300],[-60,322],[-14,262],[18,292],[62,214],[92,244],[128,168],[158,204],[196,128],[226,168],[262,74],[292,122],[330,20],[364,84],[392,58],[424,118],[458,84],[492,150],[530,116],[564,184],[604,150],[640,214],[684,186],[722,250],[772,222],[816,284],[872,262],[930,318],[990,300],[1060,352],[1160,392]];
M.scena=function(o){var W=o.W,H=o.H,fx=o.fx,fy=o.fy,tel=W<820,R=caso(23),S={},k=Math.max(W/980,H/1180),base=H*.60,i,x;
  /* catena lontana */
  var P=[],w=tel?64:110;for(x=-w,i=0;x<W+w*2;x+=w*(.5+R()*.35),i++)P.push([x,H*(tel?.445:.46)-(i%2?H*(.035+R()*.075):-H*.012)]);S.lon=cresta(P,R,{fondo:H*.66,giu:.5,costole:1});
  /* il Resegone */
  var kx=tel?k*.80:W*.00074,ky=tel?k*.74:H*.00078,ox=tel?fx-330*kx+W*.17:fx-W*.20,oy=H*(tel?.352:.268);S.res=cresta(DENTI.map(function(p){return[ox+p[0]*kx,oy+p[1]*ky]}),R,{fondo:H*.70,giu:tel?.40:.42,costole:2});
  /* contrafforti: una fila bassa davanti, rompe la parete */
  P=[];w=tel?58:104;for(x=-w,i=0;x<W+w*2;x+=w*(.42+R()*.38),i++)P.push([x,H*(tel?.520:.525)-(i%2?H*(.030+R()*.052):-H*.006)]);S.con=cresta(P,R,{fondo:H*.64,giu:.42,costole:1});
  /* colline di bosco */
  function collina(y0,a,f,ph){return function(x){return y0+Math.sin(x*f+ph)*a+Math.sin(x*f*2.7+ph*2)*a*.35}}
  var c1=collina(H*.585,H*.018,6/W,1.2),b1=new Path2D();b1.moveTo(-30,H);for(x=-30;x<W+30;x+=3){b1.lineTo(x,c1(x))}b1.lineTo(W+30,H);b1.closePath();S.b1=b1;
  var bt=new Path2D(),bn=new Path2D(),bo=new Path2D();for(x=-14;x<W+20;x+=(tel?8:12)+R()*(tel?6:9)){var hh=H*(.028+R()*.026);abete(bt,bn,bo,x,c1(x)+H*.012,hh,R)}S.at=bt;S.an=bn;S.ao=bo;
  /* pendio di mezzo, con la traccia battuta */
  var m=new Path2D();m.moveTo(-10,H*.640);m.bezierCurveTo(W*.18,H*.600,W*.36,H*.618,W*.52,H*.640);m.bezierCurveTo(W*.70,H*.664,W*.86,H*.628,W+10,H*.604);m.lineTo(W+10,H);m.lineTo(-10,H);m.closePath();S.m=m;
  var mo=new Path2D();mo.moveTo(-10,H*.655);mo.bezierCurveTo(W*.16,H*.622,W*.30,H*.640,W*.46,H*.668);mo.bezierCurveTo(W*.30,H*.668,W*.14,H*.676,-10,H*.712);mo.closePath();mo.moveTo(W+10,H*.640);mo.bezierCurveTo(W*.86,H*.652,W*.76,H*.684,W*.66,H*.700);mo.bezierCurveTo(W*.80,H*.700,W*.92,H*.700,W+10,H*.690);mo.closePath();S.mo=mo;
  /* abeti vicini */
  var t2=new Path2D(),n2=new Path2D(),o2=new Path2D(),L=tel?[[.035,.690,.105],[.135,.672,.072],[.965,.655,.082],[.885,.640,.054],[1.02,.69,.12]]:[[.022,.700,.25],[.082,.690,.155],[.132,.682,.105],[.95,.70,.15],[.905,.675,.10],[1.0,.76,.22],[.865,.665,.07],[.41,.672,.075],[.385,.665,.055]];
  L.forEach(function(q){abete(t2,n2,o2,W*q[0],H*q[1],H*q[2],R)});S.t2=t2;S.n2=n2;S.o2=o2;
  /* pendio davanti */
  var y=fy-H*.052,g=new Path2D();g.moveTo(-10,y+H*.030);g.bezierCurveTo(W*.16,y+H*.004,W*.34,y-H*.012,fx,y+H*.004);g.bezierCurveTo(fx+W*.18,y+H*.022,W*.86,y+H*.040,W+10,y+H*.022);g.lineTo(W+10,H+10);g.lineTo(-10,H+10);g.closePath();S.g=g;
  var go=new Path2D();go.moveTo(W+10,y+H*.050);go.bezierCurveTo(W*.80,y+H*.070,W*.66,y+H*.085,W*.50,y+H*.150);go.bezierCurveTo(W*.36,y+H*.205,W*.16,y+H*.215,-10,y+H*.300);go.lineTo(-10,H+10);go.lineTo(W+10,H+10);go.closePath();S.go=go;
  var gl=new Path2D();gl.moveTo(W+10,y+H*.115);gl.bezierCurveTo(W*.82,y+H*.130,W*.64,y+H*.175,W*.46,y+H*.225);gl.bezierCurveTo(W*.30,y+H*.265,W*.12,y+H*.29,-10,y+H*.375);gl.lineTo(-10,H+10);gl.lineTo(W+10,H+10);gl.closePath();S.gl=gl;
  /* il rifugio e la seggiovia */
  var rx=S.rx=tel?W*.115:W*.245,ry=S.ry=H*(tel?.642:.668),r=S.r=H*(tel?.030:.036);
  S.sole=function(T){var t=Math.max(0,Math.min(1,(8-T)/17));return{x:W*(tel?.70:.70)+t*W*.05,y:H*(tel?.275:.20)+t*t*H*.36,r:H*(tel?.060:.078)}};
  S.seg=[[rx+r*1.4,ry-r*.6],[W*(tel?.40:.47),H*(tel?.560:.565)],[W*(tel?.70:.70),H*(tel?.500:.485)],[W*1.06,H*(tel?.415:.395)]];
  S.stelle=[];for(i=0;i<(tel?60:120);i++)S.stelle.push([R()*W,R()*H*.48,.5+R()*1.1,R()*6]);
  /* il cielo si muove con il sole: si ridipinge. Monti, bosco e neve sono fermi: una tela per ogni ora, e tra due ore si sfuma */
  S.dipingi=function(c,T,q){var t=M.tavola(T);S.cielo(c,T,t);[t.i,t.i+1].forEach(function(n,j){if(j&&t.t<.004)return;var L=S.ore[n];if(!L){L=S.ore[n]=document.createElement('canvas');L.width=Math.round(W*q);L.height=Math.round(H*q);var y=L.getContext('2d');y.scale(q,q);S.terra(y,M.tavola(K[n]))}c.globalAlpha=j?t.t:1;c.drawImage(L,0,0,W,H)});c.globalAlpha=1;return t};S.ore=[];
  S.cielo=function(c,T,t){var G=c.createLinearGradient(0,0,0,H*.62),sl=S.sole(T);G.addColorStop(0,rgb(t.c1));G.addColorStop(.38,rgb(mis(t.c1,t.c2,.30)));G.addColorStop(1,rgb(t.c2));c.fillStyle=G;c.fillRect(0,0,W,H);
    /* sole a cerchi, come in stampa */
    var a=1-Math.max(0,Math.min(1,(-7-T)/3));if(a>0){[[3.5,.16],[2.35,.24],[1.55,.36],[1,1]].forEach(function(z){c.globalAlpha=a*z[1];c.fillStyle=rgb(t.so);c.beginPath();c.arc(sl.x,sl.y,sl.r*z[0],0,7);c.fill()});c.globalAlpha=1}
    if(t.notte>0){c.fillStyle='#fff';S.stelle.forEach(function(z){c.globalAlpha=t.notte*(.35+.5*Math.abs(Math.sin(z[3])));c.beginPath();c.arc(z[0],z[1],z[2],0,7);c.fill()});c.globalAlpha=1}};
  S.terra=function(c,t){var G,q;c.fillStyle=rgb(t.l2);c.fill(S.lon.b);c.fillStyle=rgb(t.o2);c.fill(S.lon.s);
    c.fillStyle=rgb(t.l1);c.fill(S.res.b);c.fillStyle=rgb(t.o1);c.fill(S.res.s);
    c.fillStyle=rgb(mis(t.l1,t.c2,.22));c.fill(S.con.b);c.fillStyle=rgb(mis(t.o1,t.o2,.45));c.fill(S.con.s);
    /* foschia ai piedi della roccia */
    G=c.createLinearGradient(0,H*.47,0,H*.60);q=mis(t.c2,t.l1,.35);G.addColorStop(0,rgb(q).replace('rgb','rgba').replace(')',',0)'));G.addColorStop(1,rgb(q).replace('rgb','rgba').replace(')',',.85)'));c.fillStyle=G;c.fillRect(0,H*.47,W,H*.16);
    c.fillStyle=rgb(t.bo);c.fill(S.b1);c.fill(S.at);c.fillStyle=rgb(t.bn);c.fill(S.an);
    c.fillStyle=rgb(t.n1);c.fill(S.m);c.fillStyle=rgb(t.n2);c.fill(S.mo);
    S.rifugio(c,t);
    c.fillStyle=rgb(t.bo);c.fill(S.t2);c.fillStyle=rgb(mis(t.bo,t.n2,.35));c.fill(S.o2);c.fillStyle=rgb(t.bn);c.fill(S.n2);
    c.fillStyle=rgb(t.n1);c.fill(S.g);c.fillStyle=rgb(mis(t.n1,t.n2,.42));c.fill(S.go);c.fillStyle=rgb(mis(t.n1,t.n2,.78));c.fill(S.gl)};
  S.rifugio=function(c,t){var x=S.rx,y=S.ry,r=S.r,w=r*1.35,h=r*.86;c.fillStyle=rgb(mis(t.n2,t.o1,.4));c.beginPath();c.moveTo(x-w,y);c.lineTo(x-w*2.3,y+r*.36);c.lineTo(x+w*.5,y+r*.36);c.lineTo(x+w,y);c.closePath();c.fill();
    c.fillStyle=rgb(mis(t.bo,[125,62,34],.55*(1-t.notte*.6)));c.fillRect(x-w,y-h,w*2,h+2);c.fillStyle='rgba(0,21,29,.35)';c.fillRect(x-w,y-h,w*.62,h+2);
    c.fillStyle=rgb(t.fi);[[-.80],[-.18],[.42]].forEach(function(q){c.fillRect(x+q[0]*w,y-h*.62,w*.30,h*.36)});
    c.fillStyle=rgb(t.bn);c.beginPath();c.moveTo(x-w*1.22,y-h*.92);c.lineTo(x-w*.02,y-h-r*.98);c.lineTo(x+w*1.22,y-h*.92);c.lineTo(x+w*1.16,y-h*.74);c.lineTo(x,y-h-r*.66);c.lineTo(x-w*1.16,y-h*.74);c.closePath();c.fill();
    c.beginPath();c.moveTo(x-w*1.0,y-h*.98);c.lineTo(x,y-h-r*.90);c.lineTo(x+w*1.0,y-h*.98);c.closePath();c.fill();
    c.fillStyle=rgb(t.bo);c.fillRect(x+w*.38,y-h-r*.98,r*.24,r*.46);c.fillStyle=rgb(t.bn);c.fillRect(x+w*.34,y-h-r*1.06,r*.32,r*.12)};
  /* pezzi che si muovono: seggiole e fumo del camino */
  S.vivo=function(c,t,s){var q=S.seg,i,n=q.length;c.strokeStyle=rgb(mis(t.bo,t.c2,.10));c.lineWidth=tel?.9:1.2;c.beginPath();c.moveTo(q[0][0],q[0][1]);for(i=1;i<n;i++){var a=q[i-1],b=q[i];c.quadraticCurveTo((a[0]+b[0])/2,(a[1]+b[1])/2+H*.008,b[0],b[1])}c.stroke();
    c.lineWidth=tel?1.8:2.6;for(i=1;i<n-1;i++){c.beginPath();c.moveTo(q[i][0],q[i][1]-H*.004);c.lineTo(q[i][0],q[i][1]+H*(tel?.052:.070));c.moveTo(q[i][0]-H*.008,q[i][1]);c.lineTo(q[i][0]+H*.008,q[i][1]);c.stroke()}
    var N=tel?7:9;for(i=0;i<N;i++){var u=((i/N+s*.006)%1)*(n-1),j=Math.min(n-2,Math.floor(u)),v=u-j,A=q[j],Z=q[j+1],mx=(A[0]+Z[0])/2,my=(A[1]+Z[1])/2+H*.008,x=(1-v)*(1-v)*A[0]+2*v*(1-v)*mx+v*v*Z[0],y=(1-v)*(1-v)*A[1]+2*v*(1-v)*my+v*v*Z[1],l=H*(tel?.0095:.0125);
      c.strokeStyle=c.fillStyle=rgb(mis(t.bo,t.c2,.06));c.lineWidth=tel?.9:1.2;c.beginPath();c.moveTo(x,y);c.lineTo(x,y+l*1.5);c.stroke();c.fillRect(x-l*.62,y+l*1.5,l*1.24,l*.42);c.fillRect(x-l*.62,y+l*.95,l*.24,l*.7)}
    /* fumo */
    for(i=0;i<5;i++){var e=((s*.11+i/5)%1),fxx=S.rx+S.r*.62,fyy=S.ry-S.r*1.98;c.globalAlpha=.55*(1-e);c.fillStyle=rgb(mis(t.c2,[255,255,255],.55));c.beginPath();c.arc(fxx-e*S.r*(1.3+1.6*t.notte)-Math.sin(e*7+i)*2,fyy-e*S.r*2.3,S.r*(.12+e*.42),0,7);c.fill()}c.globalAlpha=1};
  return S};
/* ---- la carta dei negozi: si guarda da sud, i negozi stanno dove sono davvero ---- */
/* coordinate su 1000 x 860: longitudine e latitudine; il Cadore è più a est di così, perciò sta oltre le nuvole */
var CC={sole:'#ffe500',cielo:'#fff3a0',luce:'#ffffff',ombra:'#8fcadd',terra:'#eaf5f9',piega:'#cfe6ee',bosco:'#0f4c62',bosco2:'#1d6a82',lago:'#2b86ab',lagoO:'#1c6a8c',dol:'#fff1b0',dolO:'#7fbdd2'};
/* un filare di abeti lungo un arco: da x1 a x2, base che si incurva di g */
function filare(c,x1,x2,y,g,h,R,col){var x,u,s=h*.36;c.fillStyle=col;c.beginPath();for(x=x1;x<x2;x+=s*(.8+R()*.5)){u=(x-x1)/(x2-x1);var b=y-Math.sin(u*Math.PI)*g,k=h*(.62+R()*.6)*(.55+.45*Math.sin(u*Math.PI)),w=k*.30;c.moveTo(x,b-k);c.lineTo(x+w*.62,b-k*.46);c.lineTo(x+w*.36,b-k*.46);c.lineTo(x+w,b+2);c.lineTo(x-w,b+2);c.lineTo(x-w*.36,b-k*.46);c.lineTo(x-w*.62,b-k*.46);c.closePath()}c.fill()}
function poggio(c,x,y,w,h,col,om){c.fillStyle=col;c.beginPath();c.moveTo(x-w*.62,y+h);c.bezierCurveTo(x-w*.40,y+h*.1,x-w*.18,y-h*.35,x+w*.02,y-h*.32);c.bezierCurveTo(x+w*.26,y-h*.30,x+w*.44,y+h*.2,x+w*.64,y+h);c.closePath();c.fill();if(om){c.fillStyle=om;c.beginPath();c.moveTo(x-w*.62,y+h);c.bezierCurveTo(x-w*.40,y+h*.1,x-w*.18,y-h*.35,x+w*.02,y-h*.32);c.bezierCurveTo(x-w*.10,y+h*.1,x-w*.14,y+h*.5,x-w*.10,y+h);c.closePath();c.fill()}}
function cima(c,x,y,w,h,R,o){o=o||{};var tr=o.torre?1:0,j=function(a){return a*(R()-.5)},L=(tr?[[-.5,0],[-.40,-.34],[-.30,-.40],[-.27,-.78],[-.14,-.84],[-.10,-.70],[-.03,-1],[.09,-.98],[.13,-.66],[.24,-.74],[.30,-.50],[.38,-.36],[.5,0]]:[[-.5,0],[-.37,-.25],[-.24,-.55],[-.13,-.70],[0,-1],[.09,-.78],[.21,-.60],[.36,-.27],[.5,0]]).map(function(p,i,A){var e=i===0||i===A.length-1;return[x+p[0]*w+(e?0:j(w*.05)),y+p[1]*h+(e?0:j(h*.08))]}),i,m=tr?6:4,n=L.length;
  c.fillStyle=o.l||CC.luce;c.beginPath();c.moveTo(L[0][0],L[0][1]);for(i=1;i<n;i++)c.lineTo(L[i][0],L[i][1]);c.closePath();c.fill();
  c.fillStyle=o.o||CC.ombra;c.beginPath();c.moveTo(L[0][0],L[0][1]);for(i=1;i<=m;i++)c.lineTo(L[i][0],L[i][1]);
  var X=L[m][0],Y=L[m][1];[[.06,.18],[-.03,.36],[.08,.55],[-.01,.76],[.07,1]].forEach(function(q){c.lineTo(X+q[0]*w+j(w*.03),Y+q[1]*(y-Y))});c.closePath();c.fill();
  if(tr){c.beginPath();c.moveTo(L[9][0],L[9][1]);c.lineTo(L[9][0]-w*.02,L[9][1]+h*.3);c.lineTo(L[9][0]+w*.03,L[9][1]+h*.5);c.lineTo(L[8][0]-w*.02,y);c.lineTo(L[8][0]-w*.05,L[8][1]+h*.3);c.lineTo(L[8][0],L[8][1]);c.closePath();c.fill()}
  else{c.beginPath();c.moveTo(L[6][0],L[6][1]+2);c.lineTo(L[6][0]+w*.03,L[6][1]+h*.18);c.lineTo(L[6][0]+w*.01,L[6][1]+h*.34);c.lineTo(L[6][0]-w*.05,L[6][1]+h*.2);c.closePath();c.fill()}
  if(o.nudo)return;
  /* il bosco ai piedi, poi un dosso di neve che lo appoggia a terra */
  var b=o.b||24;filare(c,x-w*.50,x+w*.52,y-h*.02,h*.13,b*1.05,R,CC.bosco2);filare(c,x-w*.54,x+w*.56,y+h*.07,h*.10,b,R,CC.bosco);poggio(c,x,y+h*.12,w*1.04,h*.20+8,CC.terra,CC.piega)}
/* dosso con il suo bosco, per la parte bassa */
function dosso(c,x,y,w,h,R,b){poggio(c,x,y,w,h,CC.luce,CC.ombra);filare(c,x-w*.40,x+w*.44,y+h*.22,h*.42,b,R,CC.bosco2);filare(c,x-w*.50,x+w*.52,y+h*.52,h*.36,b*1.1,R,CC.bosco);poggio(c,x,y+h*.78,w*1.05,h*.42,CC.terra,CC.piega)}
function nube(c,x,y,w,R){var i,n=6,P=[];for(i=0;i<n;i++){var u=i/(n-1);P.push([x-w/2+u*w,y,w*(.10+.11*Math.sin(u*Math.PI)+R()*.03)])}[[0,w*.05,'#cfe8f0'],[0,0,'#ffffff']].forEach(function(q){c.fillStyle=q[2];c.beginPath();P.forEach(function(p){c.moveTo(p[0]+p[2],p[1]+q[1]);c.arc(p[0],p[1]+q[1],p[2],0,7)});c.rect(x-w/2,y+q[1]-w*.02,w,w*.11);c.fill()})}
M.carta=function(c,W,H){var R=caso(41),kx=W/1000,ky=H/860,G,i;c.save();c.scale(kx,ky);
  G=c.createLinearGradient(0,0,0,250);G.addColorStop(0,CC.sole);G.addColorStop(1,CC.cielo);c.fillStyle=G;c.fillRect(0,0,1000,470);
  /* in fondo, le Retiche */
  [[-10,190,190,104],[116,186,210,124],[250,188,220,136],[404,186,250,168],[560,182,230,142],[690,180,220,150],[806,186,190,112]].forEach(function(p){cima(c,p[0],p[1],p[2],p[3],R,{nudo:1,l:'#fffdf0',o:'#b4dce5'})});
  c.fillStyle=CC.terra;c.beginPath();c.moveTo(-10,170);c.lineTo(830,164);c.lineTo(830,430);c.lineTo(1010,430);c.lineTo(1010,870);c.lineTo(-10,870);c.closePath();c.fill();
  filare(c,-10,830,184,3,20,R,CC.bosco2);
  /* la Valtellina: fondovalle bianco e l'Adda */
  c.fillStyle='#fff';c.beginPath();c.moveTo(-10,206);c.bezierCurveTo(220,190,420,182,830,176);c.lineTo(830,204);c.bezierCurveTo(560,232,340,268,-10,282);c.closePath();c.fill();
  c.strokeStyle=CC.lago;c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(830,186);c.bezierCurveTo(620,196,520,220,330,244);c.bezierCurveTo(260,252,200,244,150,250);c.stroke();
  /* le Orobie, due file */
  [[196,362,150,128],[300,360,150,96],[392,356,170,116],[492,352,170,132],[590,356,170,124],[690,352,180,142],[780,358,130,104]].forEach(function(p){cima(c,p[0],p[1],p[2],p[3],R)});
  [[372,428,180,84],[474,424,186,98],[580,432,176,88],[688,428,196,112]].forEach(function(p){cima(c,p[0],p[1],p[2],p[3],R,{b:26})});
  /* il lago: due rami, uno va a Lecco */
  function lago(){c.beginPath();c.moveTo(128,240);c.bezierCurveTo(164,234,176,258,160,280);c.bezierCurveTo(138,314,134,352,124,392);c.bezierCurveTo(130,452,150,506,172,560);c.bezierCurveTo(178,588,158,596,144,578);c.bezierCurveTo(116,530,98,470,90,430);c.bezierCurveTo(66,500,30,560,-14,600);c.lineTo(-14,548);c.bezierCurveTo(30,500,64,440,74,384);c.bezierCurveTo(84,330,96,284,128,240);c.closePath()}
  c.fillStyle=CC.piega;c.save();c.translate(-8,8);lago();c.fill();c.restore();c.fillStyle=CC.lago;lago();c.fill();c.save();lago();c.clip();c.fillStyle=CC.lagoO;c.beginPath();c.moveTo(128,232);c.bezierCurveTo(100,290,96,340,92,392);c.bezierCurveTo(98,470,130,540,150,600);c.lineTo(60,600);c.lineTo(-20,640);c.lineTo(-20,540);c.bezierCurveTo(40,490,60,420,66,360);c.closePath();c.fill();c.strokeStyle='#ffffff66';c.lineWidth=3;c.beginPath();[[116,306,26],[106,350,20],[118,424,18],[136,504,18],[28,548,24]].forEach(function(q){c.moveTo(q[0],q[1]);c.quadraticCurveTo(q[0]+q[2]/2,q[1]-5,q[0]+q[2],q[1])});c.stroke();c.restore();
  /* Grigna, monti in mezzo, Presolana */
  cima(c,212,486,124,130,R,{b:22});[[404,536,190,84],[512,524,176,80],[752,504,200,150]].forEach(function(p){cima(c,p[0],p[1],p[2],p[3],R,{b:26})});
  /* il Resegone, con i suoi denti */
  var D=[[188,612],[206,580],[216,586],[232,546],[244,560],[264,512],[278,534],[292,498],[308,526],[324,514],[340,548],[356,538],[374,574],[388,568],[414,612]],S=cresta(D,R,{fondo:616,giu:.9,costole:0});c.fillStyle=CC.luce;c.fill(S.b);c.fillStyle=CC.ombra;c.fill(S.s);filare(c,190,410,598,8,24,R,CC.bosco2);filare(c,184,414,612,7,26,R,CC.bosco);poggio(c,300,620,236,30,CC.terra,CC.piega);
  /* il Serio, da Clusone a Nembro */
  c.strokeStyle='#fff';c.lineWidth=24;c.beginPath();c.moveTo(660,470);c.bezierCurveTo(640,540,560,590,500,650);c.bezierCurveTo(456,700,440,780,452,880);c.stroke();c.strokeStyle=CC.lago;c.lineWidth=5.5;c.stroke();
  /* colline verso la pianura */
  [[244,672,230,46,24],[640,640,220,58,28],[884,652,240,66,30],[86,700,260,48,26],[396,672,150,40,22]].forEach(function(p){dosso(c,p[0],p[1],p[2],p[3],R,p[4])});
  [[320,752,270,52,28],[620,744,250,56,30],[150,786,300,48,30],[800,752,280,62,32],[980,764,240,60,32]].forEach(function(p){dosso(c,p[0],p[1],p[2],p[3],R,p[4])});
  c.strokeStyle='#fff';c.lineWidth=22;c.beginPath();c.moveTo(470,690);c.bezierCurveTo(448,740,444,800,452,880);c.stroke();c.strokeStyle=CC.lago;c.lineWidth=5.5;c.stroke();
  c.fillStyle='#fff';c.beginPath();c.moveTo(-10,836);c.bezierCurveTo(200,806,380,838,520,822);c.bezierCurveTo(700,806,860,836,1010,812);c.lineTo(1010,870);c.lineTo(-10,870);c.closePath();c.fill();
  /* la Val Camonica: l'Oglio scende fino al lago d'Iseo */
  c.strokeStyle='#fff';c.lineWidth=24;c.beginPath();c.moveTo(872,470);c.bezierCurveTo(850,540,800,590,744,650);c.stroke();c.strokeStyle=CC.lago;c.lineWidth=5.5;c.stroke();
  function iseo(){c.beginPath();c.moveTo(752,640);c.bezierCurveTo(772,652,756,684,742,704);c.bezierCurveTo(730,724,736,744,716,762);c.bezierCurveTo(700,776,676,784,664,772);c.bezierCurveTo(660,756,690,742,696,720);c.bezierCurveTo(702,692,716,650,752,640);c.closePath()}
  c.fillStyle=CC.piega;c.save();c.translate(-6,7);iseo();c.fill();c.restore();c.fillStyle=CC.lago;iseo();c.fill();c.save();iseo();c.clip();c.fillStyle=CC.lagoO;c.beginPath();c.moveTo(752,630);c.bezierCurveTo(712,664,714,716,700,740);c.bezierCurveTo(690,756,676,764,670,790);c.lineTo(640,790);c.lineTo(690,640);c.closePath();c.fill();c.restore();
  /* oltre le nuvole, le Dolomiti */
  c.save();c.beginPath();c.rect(816,0,200,500);c.clip();c.fillStyle=G;c.fillRect(800,0,220,300);
  [[892,234,112,112],[956,234,150,176]].forEach(function(p){cima(c,p[0],p[1],p[2],p[3],R,{torre:1,nudo:1,l:CC.dol,o:CC.dolO})});c.fillStyle=CC.terra;c.fillRect(800,226,220,300);filare(c,806,1010,232,4,26,R,CC.bosco2);cima(c,952,372,190,84,R,{b:26});c.restore();
  [[832,86,116],[822,136,128],[834,184,120],[824,232,126],[812,286,140],[822,336,120],[800,386,132],[786,434,96],[798,490,140],[968,508,180],[884,526,220]].forEach(function(p){nube(c,p[0],p[1],p[2],R)});
  c.restore()};
M.rgb=rgb;M.mis3=mis;M.hx=hx;M.caso=caso;M.cresta=cresta;M.abete=abete;
})();
