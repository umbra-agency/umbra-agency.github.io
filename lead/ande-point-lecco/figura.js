/* La figura della pagina di Ande Point: uno scheletro di pochi punti vestito a strati, disegnato su canvas 2D.
   Misure in millesimi dell'altezza di una donna adulta, piedi a y = 0, la testa verso l'alto (y negativa), guarda a destra.
     F.nuova('donna'|'uomo'|'bambino')   stato della figura
     F.passo(f,dt,aria)                  muove molle, respiro, capelli
     F.disegna(ctx,f)                    disegna nel punto (0,0) del contesto
     F.capo(ctx,chi,capo)                un capo da solo, come su un manichino invisibile
   Ogni colore è una coppia: in luce, in ombra. La luce arriva da destra in alto. */
(function(){
'use strict';
var F=window.FIGURA={},TAU=Math.PI*2,PI=Math.PI;
function L(a,b,t){return a+(b-a)*t}
function C(v){return v<0?0:v>1?1:v}
function V(x,y){return{x:x,y:y}}
function mix(A,B,t){return V(L(A.x,B.x,t),L(A.y,B.y,t))}

/* ---------- inchiostri ---------- */
var I=F.inchiostri={
  notte:['#0d2f40','#00151d'],petrolio:['#1c5068','#0c3142'],blu:['#2b86ab','#175a78'],ghiaccio:['#d9e8ef','#9dbdcd'],neve:['#ffffff','#a9c8d8'],
  giallo:['#ffe500','#e2a400'],rosso:['#ea3b24','#ab1d25'],nero:['#1a2a33','#050f14'],grigio:['#b9c8d0','#8299a6'],
  pelle:['#f0b98f','#c9805a'],pelleU:['#e4a679','#b7734c'],pelleB:['#f5c39c','#d18b66'],castano:['#6d3a1f','#40200f'],scuro:['#3a261c','#1d120c'],biondo:['#c98a3a','#91581c'],oro:['#ffb300','#e07a00']};

/* ---------- corpi ---------- */
F.corpi={
  donna:{h:1000,anca:520,busto:282,spN:69,spF:60,ba:29,br:150,av:130,co:230,st:227,cav:62,testa:1.03,tx:10,ty:-112,
    wB:[[0,26],[.25,22],[.5,18],[.62,20],[1,12.5]],wG:[[0,42],[.18,45],[.5,31],[.64,31],[1,18]],
    wT:[[-.10,14,14],[-.03,54,50],[.05,71,67],[.18,60,55],[.38,43,41],[.6,53,57],[.72,57,66],[.86,60,60],[.93,58,54],[.985,33,31],[1.05,21,21]]},
  uomo:{h:1060,anca:548,busto:308,spN:86,spF:75,ba:31,br:163,av:142,co:243,st:240,cav:62,testa:1.08,tx:10,ty:-114,
    wB:[[0,34],[.25,30],[.5,23],[.62,26],[1,16]],wG:[[0,46],[.18,49],[.5,35],[.64,35],[1,20]],
    wT:[[-.10,15,15],[-.03,56,52],[.05,75,70],[.18,63,58],[.38,57,55],[.6,68,68],[.72,75,75],[.86,79,74],[.93,76,70],[.985,42,38],[1.05,27,27]]},
  bambino:{h:716,anca:346,busto:208,spN:51,spF:45,ba:23,br:103,av:90,co:149,st:147.4,cav:50,testa:1.0,tx:8,ty:-88,
    wB:[[0,22],[.25,19],[.5,16],[.62,17],[1,12]],wG:[[0,33],[.2,34],[.5,25],[.64,25],[1,16]],
    wT:[[-.11,12,12],[-.03,42,39],[.05,55,51],[.18,51,47],[.38,45,43],[.6,48,48],[.72,50,50],[.86,50,48],[.93,47,43],[.985,29,27],[1.05,19,19]]}
};
/* ---------- guardaroba d'esempio ---------- */
F.armadio={
  donna:{pelle:I.pelle,capelli:I.castano,termico:I.ghiaccio,calza:I.rosso,termicoB:I.rosso,pile:I.neve,pileB:I.blu,giacca:I.rosso,giaccaB:I.notte,giaccaC:I.neve,pantaloni:I.petrolio,pantaloniB:I.giallo,bretelle:I.rosso,guanti:I.giallo,guantiB:I.notte,berretto:I.giallo,berrettoB:I.neve,casco:I.neve,cascoB:I.giallo,lente:I.oro,montatura:I.notte,scarponi:I.neve,scarponiB:I.giallo,sci:I.giallo,sciB:I.notte},
  uomo:{pelle:I.pelleU,capelli:I.scuro,termico:I.grigio,calza:I.blu,termicoB:I.giallo,pile:I.giallo,pileB:I.notte,giacca:I.blu,giaccaB:I.notte,giaccaC:I.giallo,pantaloni:I.nero,pantaloniB:I.blu,bretelle:I.giallo,guanti:I.nero,guantiB:I.giallo,berretto:I.rosso,berrettoB:I.giallo,casco:I.nero,cascoB:I.giallo,lente:I.oro,montatura:I.neve,scarponi:I.nero,scarponiB:I.giallo,sci:I.rosso,sciB:I.neve},
  bambino:{pelle:I.pelleB,capelli:I.biondo,termico:I.neve,calza:I.neve,termicoB:I.blu,pile:I.rosso,pileB:I.neve,giacca:I.giallo,giaccaB:I.blu,giaccaC:I.neve,pantaloni:I.blu,pantaloniB:I.neve,bretelle:I.giallo,guanti:I.rosso,guantiB:I.neve,berretto:I.neve,berrettoB:I.rosso,casco:I.rosso,cascoB:I.neve,lente:I.oro,montatura:I.notte,scarponi:I.rosso,scarponiB:I.neve,sci:I.blu,sciB:I.giallo}
};
F.capi=['termico','pantaloni','pile','giacca','berretto','guanti','maschera','casco','sci'];

/* ---------- geometria ---------- */
function gomito(S,H,a,b,s){var dx=H.x-S.x,dy=H.y-S.y,d=Math.hypot(dx,dy)||.001,m=a+b-.6,n=Math.abs(a-b)+6,k;
  if(d>m){k=m/d;dx*=k;dy*=k;d=m;H.x=S.x+dx;H.y=S.y+dy}else if(d<n){k=n/d;dx*=k;dy*=k;d=n;H.x=S.x+dx;H.y=S.y+dy}
  var q=(a*a-b*b+d*d)/(2*d),h=Math.sqrt(Math.max(0,a*a-q*q));return V(S.x+dx/d*q-dy/d*h*s,S.y+dy/d*q+dx/d*h*s)}
function largo(W,t){if(t<=W[0][0])return[W[0][1],W[0][2]===undefined?W[0][1]:W[0][2]];for(var i=1;i<W.length;i++)if(t<=W[i][0]){var a=W[i-1],b=W[i],u=(t-a[0])/(b[0]-a[0]);u=u*u*(3-2*u);
    var ar=a[2]===undefined?a[1]:a[2],br=b[2]===undefined?b[1]:b[2];return[L(a[1],b[1],u),L(ar,br,u)]}
  a=W[W.length-1];return[a[1],a[2]===undefined?a[1]:a[2]]}
/* luce: da destra, dall'alto, e un po' verso chi guarda */
var LX=.64,LY=-.42,LZ=.64;
function taglio(nx,ny,s){var nl=nx*LX+ny*LY,R=Math.hypot(nl,LZ),f=Math.atan2(nl,LZ);if(s>=R)return[1,1];var a=Math.acos(s/R),p=f-a,q=f+a;return[p>-PI/2?Math.sin(p):-1,q<PI/2?Math.sin(q):1]}
/* un tubo lungo tre punti: larghezze per t da 0 a 1 (il gomito è a .5), lato u da -1 a 1 */
function tubo(A,B,Z,W,o){o=o||{};var r=o.r===undefined?.42:o.r,rh=r*.5,P=[],T=o.T||(o.dritto?[0,.06,.12,.2,.3,.4,.5,.6,.7,.8,.88,.94,1]:[0,.08,.17,.26,.33,.39,.44,.48,.52,.56,.61,.67,.74,.83,.92,1]),
    P1=mix(B,A,r),P2=mix(B,Z,r),t0=o.da||0,t1=o.a===undefined?1:o.a,i,n,q,e=o.e||0,tb={p:[]};
  T=T.filter(function(t){return t>t0&&t<t1});T.unshift(t0);T.push(t1);
  if(o.trap){T=[];for(i=0;i<=o.trap*4;i++)T.push(L(t0,t1,i/(o.trap*4)))}
  function cen(t){if(t<.5-rh)return V(A.x+(B.x-A.x)*t*2,A.y+(B.y-A.y)*t*2);if(t>.5+rh)return V(B.x+(Z.x-B.x)*(t-.5)*2,B.y+(Z.y-B.y)*(t-.5)*2);if(!rh)return V(B.x,B.y);q=(t-.5+rh)/(2*rh);var a=mix(P1,B,q),b=mix(B,P2,q);return mix(a,b,q)}
  for(i=0;i<T.length;i++){var t=T[i],c=cen(t),c1=cen(t-.012),c2=cen(t+.012),dx=c2.x-c1.x,dy=c2.y-c1.y,d=Math.hypot(dx,dy)||1;dx/=d;dy/=d;
    var w=largo(W,t),wl=w[0]+e,wr=w[1]+e;if(o.trap){var g=1+(o.gonfio||.09)*Math.abs(Math.sin((t-t0)/(t1-t0)*PI*o.trap));wl*=g;wr*=g}
    var k=taglio(dy,-dx,o.s===undefined?.33:o.s);P.push({t:t,x:c.x,y:c.y,nx:dy,ny:-dx,tx:dx,ty:dy,l:wl,r:wr,u1:k[0],u2:k[1]})}
  tb.p=P;n=P.length;
  var la=Math.hypot(A.x-B.x,A.y-B.y)||1,lz=Math.hypot(Z.x-B.x,Z.y-B.y)||1,ex=(A.x-B.x)/la+(Z.x-B.x)/lz,ey=(A.y-B.y)/la+(Z.y-B.y)/lz,el=Math.hypot(ex,ey);
  if(el>.25){ex/=el;ey/=el;tb.in={x:ex,y:ey,f:el};for(i=0;i<n;i++){var pp=P[i],sg=pp.nx*ex+pp.ny*ey>0?1:-1,qx=pp.nx*sg,qy=pp.ny*sg,cr=qx*ey-qy*ex;if(Math.abs(cr)<.02)continue;var kk=-((pp.x-B.x)*ey-(pp.y-B.y)*ex)/cr;if(kk>0){if(sg>0)pp.r=Math.min(pp.r,kk*.985+1);else pp.l=Math.min(pp.l,kk*.985+1)}}}
  function at(p,u){var w=u<0?p.l:p.r;return V(p.x+p.nx*u*w,p.y+p.ny*u*w)}
  var out=[],a,j,z;for(i=0;i<n;i++)out.push(at(P[i],-1));
  z=P[n-1];if(o.capZ)for(j=1;j<6;j++){a=j/6*PI;out.push(V(z.x+(-z.nx*Math.cos(a)*(a<PI/2?z.l:z.r)+z.tx*Math.sin(a)*z.l*o.capZ),z.y+(-z.ny*Math.cos(a)*(a<PI/2?z.l:z.r)+z.ty*Math.sin(a)*z.l*o.capZ)))}
  for(i=n-1;i>=0;i--)out.push(at(P[i],1));
  z=P[0];if(o.capA)for(j=5;j>0;j--){a=j/6*PI;out.push(V(z.x+(-z.nx*Math.cos(a)*(a<PI/2?z.l:z.r)-z.tx*Math.sin(a)*z.l*o.capA),z.y+(-z.ny*Math.cos(a)*(a<PI/2?z.l:z.r)-z.ty*Math.sin(a)*z.l*o.capA)))}
  tb.out=out;tb.capA=o.capA;tb.capZ=o.capZ;
  /* ombre: due fasce, ai lati del terminatore */
  var s1=[],s2=[],h1=false,h2=false;
  z=P[0];if(o.capA){var ka=1.08*o.capA;s1.push(V(z.x-z.tx*z.l*ka-z.nx*z.l*.22,z.y-z.ty*z.l*ka-z.ny*z.l*.22),V(z.x-z.tx*z.l*ka*.86-z.nx*z.l*.72,z.y-z.ty*z.l*ka*.86-z.ny*z.l*.72),V(z.x-z.tx*z.l*ka*.45-z.nx*z.l*1.04,z.y-z.ty*z.l*ka*.45-z.ny*z.l*1.04))}
  for(i=0;i<n;i++){s1.push(at(P[i],-1.06));if(P[i].u1>-.98)h1=true}
  z=P[n-1];if(o.capZ)s1.push(V(z.x+z.tx*z.l*o.capZ-z.nx*z.l*.2,z.y+z.ty*z.l*o.capZ-z.ny*z.l*.2));
  for(i=n-1;i>=0;i--)s1.push(at(P[i],Math.max(-1.06,P[i].u1)));
  for(i=0;i<n;i++){s2.push(at(P[i],1.06));if(P[i].u2<.98)h2=true}for(i=n-1;i>=0;i--)s2.push(at(P[i],Math.min(1.06,P[i].u2)));
  tb.om=[];if(h1)tb.om.push(s1);if(h2)tb.om.push(s2);tb.trap=o.trap;tb.t0=t0;tb.t1=t1;return tb}
/* un punto sulla stoffa: t lungo il tubo, u di traverso */
function su(tb,t,u){var P=tb.p,i=1;while(i<P.length-1&&P[i].t<t)i++;var a=P[i-1],b=P[i],k=(t-a.t)/((b.t-a.t)||1);k=k<-.6?-.6:k>1.6?1.6:k;
  var w=u<0?L(a.l,b.l,k):L(a.r,b.r,k);return V(L(a.x,b.x,k)+L(a.nx,b.nx,k)*u*w,L(a.y,b.y,k)+L(a.ny,b.ny,k)*u*w)}
function curva(p,P,chiusa){var n=P.length,i,a,b;if(chiusa===false){p.moveTo(P[0].x,P[0].y);for(i=1;i<n-1;i++){a=P[i];b=P[i+1];p.quadraticCurveTo(a.x,a.y,(a.x+b.x)/2,(a.y+b.y)/2)}p.lineTo(P[n-1].x,P[n-1].y);return p}
  a=P[n-1];b=P[0];p.moveTo((a.x+b.x)/2,(a.y+b.y)/2);for(i=0;i<n;i++){a=P[i];b=P[(i+1)%n];p.quadraticCurveTo(a.x,a.y,(a.x+b.x)/2,(a.y+b.y)/2)}p.closePath();return p}
function retta(p,P){p.moveTo(P[0].x,P[0].y);for(var i=1;i<P.length;i++)p.lineTo(P[i].x,P[i].y);p.closePath();return p}
/* contorno del tubo: fianchi curvi, bocche dritte */
function sagoma(tb){if(tb._s)return tb._s;var p=new Path2D(),P=tb.out,n=tb.p.length,i,a,b;
  if(tb.capA&&tb.capZ){curva(p,P);return tb._s=p}
  p.moveTo(P[0].x,P[0].y);for(i=1;i<P.length;i++){a=P[i];b=P[i+1];var spigolo=(!tb.capZ&&(i===n-1||i===n))||!b;if(spigolo)p.lineTo(a.x,a.y);else p.quadraticCurveTo(a.x,a.y,(a.x+b.x)/2,(a.y+b.y)/2)}
  p.closePath();return tb._s=p}
/* due passate: la stoffa in luce, poi la stessa stoffa in ombra dentro le fasce scure */
function stoffa(c,tb,dip,occ){var s=sagoma(tb),i;c.save();c.clip(s);dip(0);
  for(i=0;i<tb.om.length;i++){c.save();c.clip(retta(new Path2D(),tb.om[i]));dip(1);c.restore()}
  if(occ)occ.forEach(function(o){c.save();c.translate(o.dx,o.dy);c.clip(o.s);c.translate(-o.dx,-o.dy);dip(1);c.restore()});c.restore()}
function pieno(c,tb){c.fill(sagoma(tb))}
function fascia(c,tb,t1,t2,u1,u2,col){var P=[],i,n=6,m=t2-t1>.12?Math.ceil((t2-t1)/.05):1;for(i=0;i<=n;i++)P.push(su(tb,t1,L(u1,u2,i/n)));for(i=1;i<m;i++)P.push(su(tb,L(t1,t2,i/m),u2));for(i=n;i>=0;i--)P.push(su(tb,t2,L(u1,u2,i/n)));for(i=m-1;i>0;i--)P.push(su(tb,L(t1,t2,i/m),u1));c.fillStyle=col;c.fill(retta(new Path2D(),P))}
function linea(c,tb,Q,col,w){var P=Q.map(function(q){return su(tb,q[0],q[1])});c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke(curva(new Path2D(),P,false))}
/* anello di traverso: una cucitura che gira intorno */
function anello(c,tb,t,col,w,sag){var P=[],i;for(i=-4;i<=4;i++){var u=i/4;P.push(su(tb,t+(sag||.02)*(1-u*u),u*1.02))}c.strokeStyle=col;c.lineWidth=w;c.lineCap='butt';c.stroke(curva(new Path2D(),P,false))}
/* grinza: larga sul bordo, a punta verso il centro */
function grinza(c,tb,t,u,lun,col,sp){var a=su(tb,t-sp,u),b=su(tb,t+sp,u),z=su(tb,t+sp*.4,u-lun),m=su(tb,t+sp*.1,u-lun*.55);c.fillStyle=col;c.beginPath();c.moveTo(a.x,a.y);c.quadraticCurveTo(m.x,m.y,z.x,z.y);c.quadraticCurveTo(m.x+(b.x-a.x)*.3,m.y+(b.y-a.y)*.3,b.x,b.y);c.closePath();c.fill()}
function pieghe(c,tb,A,B,Z,col,f){var e=tb.in;if(!e||e.f<.34)return;var P=tb.p,i=0;while(i<P.length-1&&P[i].t<.5)i++;var q=P[i],u=q.nx*e.x+q.ny*e.y>0?1:-1,o=su(tb,.5,u*1.02),z=su(tb,.5,-u*(.05+.5*C(e.f-.4))),px=-e.y,py=e.x,w=(q.l+q.r)*.5*.11*(f||1);
  /* una grinza sola: parte dall'incavo e muore oltre il centro */
  c.fillStyle=col;c.beginPath();c.moveTo(o.x+px*w*2.4,o.y+py*w*2.4);c.quadraticCurveTo(L(o.x,z.x,.3)+px*w*.7,L(o.y,z.y,.3)+py*w*.7,z.x,z.y);c.quadraticCurveTo(L(o.x,z.x,.3)-px*w*.7,L(o.y,z.y,.3)-py*w*.7,o.x-px*w*2.4,o.y-py*w*2.4);c.closePath();c.fill()}
function largoA(tb,t){var P=tb.p,i=0;while(i<P.length-1&&P[i].t<t)i++;return Math.min(P[i].l,P[i].r)>4?(P[i].l+P[i].r)/2:20}


/* ---------- stato ---------- */
var CH={px:0,py:0,inc:0,spa:0,te:0,tx:0,anx:0,any:0,afx:0,afy:0,pnx:0,pny:0,pfx:0,pfy:0,ko:0,bast:.55};
/* mani: misure in lunghezze di braccio dalla spalla; piedi: millesimi dal centro */
F.pose={
  riposo:{px:6,py:0,inc:-.02,spa:.05,te:0,tx:0,anx:-.47,any:.04,afx:-.05,afy:.60,gn:-1,gf:-1,pnx:-40,pny:0,pfx:56,pfy:-9,ko:0,pugno:1},
  freddo:{px:0,py:15,inc:.07,spa:0,te:.2,tx:3,anx:.40,any:.40,afx:-.30,afy:.43,gn:1,gf:-1,pnx:-34,pny:0,pfx:36,pfy:-9,ko:-9,davanti:1},
  su:{px:0,py:-14,inc:-.05,spa:0,te:-.26,tx:0,anx:-.22,any:-.84,afx:.30,afy:-.84,gn:1,gf:-1,pnx:-46,pny:0,pfx:54,pfy:-9,ko:0},
  apre:{px:0,py:-6,inc:-.04,spa:0,te:-.1,tx:0,anx:-.74,any:.42,afx:.74,afy:.38,gn:1,gf:-1,pnx:-52,pny:0,pfx:60,pfy:-9,ko:0},
  testa:{px:0,py:4,inc:.02,spa:0,te:.06,tx:0,anx:.13,any:-.66,afx:.20,afy:-.68,gn:-1,gf:1,pnx:-48,pny:0,pfx:56,pfy:-9,ko:0},
  mani:{px:2,py:4,inc:.03,spa:0,te:.24,tx:0,anx:.42,any:.44,afx:.16,afy:.44,gn:1,gf:-1,pnx:-48,pny:0,pfx:56,pfy:-9,ko:0,davanti:1},
  occhi:{px:0,py:2,inc:-.02,spa:0,te:.02,tx:0,anx:.30,any:-.30,afx:.18,afy:-.36,gn:-1,gf:1,pnx:-48,pny:0,pfx:56,pfy:-9,ko:0},
  pronta:{px:-22,py:58,inc:.34,spa:.02,te:-.24,bast:.62,tx:4,anx:.30,any:.62,afx:.44,afy:.50,gn:1,gf:1,pnx:-48,pny:0,pfx:44,pfy:-14,ko:34,pugno:1,davanti:1},
  discesa:{px:-64,py:142,inc:.84,spa:.02,te:-.58,bast:1.12,tx:8,anx:.46,any:.60,afx:.60,afy:.44,gn:1,gf:1,pnx:-52,pny:0,pfx:34,pfy:-20,ko:74,pugno:1,davanti:1},
  dritto:{px:0,py:0,inc:-.01,spa:0,te:0,tx:0,anx:-.10,any:.955,afx:.12,afy:.955,gn:1,gf:-1,pnx:-30,pny:0,pfx:34,pfy:-5,ko:0},
  saluto:{px:4,py:-4,inc:-.04,spa:.06,te:-.05,tx:0,anx:-.47,any:.04,afx:.56,afy:-.72,gn:-1,gf:-1,pnx:-50,pny:0,pfx:58,pfy:-9,ko:0,pugno:1}
};
F.nuova=function(chi){var f={chi:chi||'donna',k:{},v:{},z:{},p:{},q:{},t:0,scatto:0,posa:'riposo',per:0,scr:0,salto:0,vs:0,gn:1,gf:-1,neve:0,batt:2.4,ria:0,mira:0,tremo:0,vento:0,tr:[]},i;
  F.capi.forEach(function(g){f.k[g]=f.z[g]=g==='termico'?1:0;f.v[g]=0});for(i in CH){f.p[i]=F.pose.riposo[i]||0;f.q[i]=0}
  for(i=0;i<8;i++)f.tr.push({a:0,v:0});f.pugno=1;f.davanti=0;return f};
/* mette o toglie un capo, con il gesto che ci va */
F.metti=function(f,g,su,subito){var z=su?1:0;if(f.z[g]===z)return;f.z[g]=z;if(subito){f.k[g]=z;f.v[g]=0;return}
  var G={pantaloni:'riposo',pile:'su',giacca:'apre',berretto:'testa',guanti:'mani',maschera:'occhi',casco:'testa',termico:'su'}[g];if(G){f.gesto=G;f.gt=su?.34:.2}
  f.q.py+=su?170:-90;if(g==='sci'||g==='pantaloni')f.vs=-430};
F.passo=function(f,dt,a){a=a||{};f.t+=dt;var i,g,k,c;
  /* i capi arrivano con una molla appena elastica */
  F.capi.forEach(function(g){var K=f.z[g]?260:190,D=f.z[g]?19:24;f.v[g]+=((f.z[g]-f.k[g])*K-f.v[g]*D)*dt;f.k[g]+=f.v[g]*dt});
  if(f.gt>0)f.gt-=dt;
  var nome=f.gt>0?f.gesto:f.posa,P=F.pose[nome]||F.pose.riposo;
  for(i in CH){var z=P[i]||0;if(i==='te')z+=(f.mira||0)*(nome==='riposo'?1:.45);k=/^a/.test(i)?210:150;c=/^a/.test(i)?21:19;f.q[i]+=((z-f.p[i])*k-f.q[i]*c)*dt;f.p[i]+=f.q[i]*dt}
  f.gn=P.gn;f.gf=P.gf;f.pugno=P.pugno?1:0;f.davanti=P.davanti?1:0;
  /* salto */
  f.vs+=1700*dt;f.salto+=f.vs*dt;if(f.salto>0){if(f.vs>240)f.q.py+=f.vs*.35;f.salto=0;f.vs=0}
  /* scrollata */
  if(f.scr>0)f.scr=Math.max(0,f.scr-dt*1.5);
  /* respiro e palpebre */
  f.ria=(f.ria+dt/(a.freddo>.5?2.1:3.1))%1;f.batt-=dt;if(f.batt<-.13)f.batt=1.8+((f.t*7.3)%1)*3;
  f.tremo=(a.freddo||0);f.vento=a.vento||0;
  /* treccia e pompon: ogni pezzo segue quello prima */
  var spinta=-(f.q.px*.0016+f.q.te*.32)-Math.sin(f.scr*26)*f.scr*1.5,vt=f.vento;
  for(i=0;i<8;i++){k=f.tr[i];var m=-(vt*.36*(1+.35*i))-Math.sin(f.t*(1.6+vt*5)-i*.62)*(.035+vt*.10)+(i?f.tr[i-1].a*.42:0)+spinta*(.5+i*.12);k.v+=((m-k.a)*(74-i*4)-k.v*8.5)*dt;k.a+=k.v*dt}
};

/* ---------- ossa ---------- */
function ossa(f){var b=F.corpi[f.chi],p=f.p,s=b.anca/508,br=b.br+b.av,tr=f.tremo*Math.sin(f.t*58)*2.6,sc=Math.sin(f.scr*38)*f.scr,re=Math.sin(f.ria*TAU),o={b:b,s:s};
  var y0=f.salto,O=o.P=V(p.px*s+tr*.5+sc*7,-b.anca+p.py*s+y0*.0),inc=p.inc+sc*.10,co=Math.cos(inc),si=Math.sin(inc);
  function R(x,y){return V(O.x+x*co-y*si,O.y+x*si+y*co)}
  o.inc=inc;o.N=R(3,-b.busto-re*1.6);var im=inc*.45;o.M=V(O.x-3*s*Math.cos(im)+b.busto*.5*Math.sin(im),O.y-3*s*Math.sin(im)-b.busto*.5*Math.cos(im));
  var a=p.spa+sc*.12;
  o.SN=R(-b.spN+5,-b.busto*.885-re*2.4+a*b.spN);o.SF=R(b.spF-2,-b.busto*.915-re*2.4-a*b.spF);
  o.AN=R(-b.ba,3);o.AF=R(b.ba-2,-3);
  o.HN=V(o.SN.x+p.anx*br+tr*1.4-sc*46,o.SN.y+p.any*br+re*-1.5-Math.abs(sc)*20);o.HF=V(o.SF.x+p.afx*br+tr*1.4-sc*46,o.SF.y+p.afy*br-re*1.5-Math.abs(sc)*20);
  o.EN=gomito(o.SN,o.HN,b.br,b.av,f.gn);o.EF=gomito(o.SF,o.HF,b.br,b.av,f.gf);
  o.PN=V(p.pnx*s,p.pny-b.cav);o.PF=V(p.pfx*s,p.pfy-b.cav);
  o.KN=gomito(o.AN,o.PN,b.co,b.st,-1);o.KF=gomito(o.AF,o.PF,b.co,b.st,-1);
  o.te=p.te+inc*.55+sc*.16+tr*.004;var ct=Math.cos(o.te*.6),st=Math.sin(o.te*.6),hx=b.tx+p.tx,hy=b.ty;o.H=V(o.N.x+hx*ct-hy*st,o.N.y+hx*st+hy*ct+b.busto*0);return o}

/* ---------- pezzi ---------- */
function entra(c,f,g,o,fn,forza){var k=forza?1:f.k[g];if(k<.02)return;var e=1-k,d={pantaloni:[0,210,0],pile:[20,-270,.10],giacca:[-230,-70,-.34],berretto:[30,-230,.5],guanti:[0,130,0],maschera:[190,-70,.25],casco:[10,-260,-.3],termico:[0,-160,0]}[g]||[0,0,0],Q=/berretto|maschera|casco/.test(g)?o.H:o.M;
  if(Math.abs(e)<.002){fn();return}
  c.save();c.globalAlpha*=C(k*2.4);c.translate(Q.x+d[0]*e,Q.y+d[1]*e);c.rotate(d[2]*e);c.scale(1+.16*e,1-.12*e+(e<0?-.5*e:0));c.translate(-Q.x,-Q.y);fn();c.restore()}
function piatto(c,tb,m){stoffa(c,tb,function(o){c.fillStyle=m[o];c.fillRect(-900,-1600,1800,2200)})}
function tinta(c,m,o){c.fillStyle=m[o];c.fillRect(-900,-1600,1800,2200)}

function braccio(o,lato,e,opt){var S=o['S'+lato],E=o['E'+lato],H=o['H'+lato],W=o.b.wB;return tubo(S,E,H,W,Object.assign({e:e,capA:.85,r:.36},opt||{}))}
function gamba(o,lato,W,opt){return tubo(o['A'+lato],o['K'+lato],o['P'+lato],W,Object.assign({capA:.7,r:.4},opt||{}))}
function torso(o,e,da,a,W){var b=o.b,w=W||b.wT;return tubo(o.P,o.M,o.N,w,{e:e||0,da:da,a:a,r:.6,T:[-.14,-.08,-.02,.04,.1,.18,.26,.34,.42,.5,.58,.66,.74,.8,.86,.9,.94,.97,1,1.03,1.06,1.1]})}

function mano(c,o,lato,m,pugno,spec){var E=o['E'+lato],H=o['H'+lato],a=Math.atan2(H.y-E.y,H.x-E.x),s=o.b.wB[4][1]/12.5,k=lato==='N'?1:-1;c.save();c.translate(H.x,H.y);c.rotate(a);c.scale(s,s*k*(spec||1));
  function forma(){c.beginPath();if(pugno){c.moveTo(-4,-11);c.bezierCurveTo(8,-17,28,-17,33,-7);c.bezierCurveTo(37,3,32,14,20,16);c.bezierCurveTo(10,17,2,14,-4,11)}
    else{c.moveTo(-4,-11);c.bezierCurveTo(8,-15,22,-15,32,-12);c.bezierCurveTo(45,-10,58,-5,59,0);c.bezierCurveTo(59,5,46,7,36,10);c.bezierCurveTo(24,14,8,13,-4,11)}c.closePath()}
  c.fillStyle=m[0];forma();c.fill();c.save();forma();c.clip();c.fillStyle=m[1];c.beginPath();c.ellipse(20,17*(Math.cos(a)*k>0?1:-1),46,12,0,0,TAU);c.fill();c.restore();
  c.fillStyle=m[0];c.beginPath();if(pugno){c.moveTo(4,4);c.bezierCurveTo(10,0,24,0,27,4);c.bezierCurveTo(28,9,16,11,6,11)}else{c.moveTo(8,8);c.bezierCurveTo(16,14,26,23,33,21);c.bezierCurveTo(37,18,30,11,24,7)}c.closePath();c.fill();
  c.strokeStyle=m[1];c.lineWidth=2.2;c.lineCap='round';c.beginPath();if(pugno){c.moveTo(14,-13);c.lineTo(16,-4);c.moveTo(23,-12);c.lineTo(25,-3)}else{c.moveTo(36,-2);c.lineTo(54,-1);c.moveTo(35,4);c.lineTo(48,4.5)}c.stroke();c.restore()}
function guanto(c,o,lato,m,mb,pugno){var E=o['E'+lato],H=o['H'+lato],a=Math.atan2(H.y-E.y,H.x-E.x),s=o.b.wB[4][1]/12.5*1.06,k=lato==='N'?1:-1;c.save();c.translate(H.x,H.y);c.rotate(a);c.scale(s,s*k);
  function forma(){c.beginPath();if(pugno){c.moveTo(-6,-18);c.bezierCurveTo(12,-26,38,-25,44,-10);c.bezierCurveTo(49,6,40,22,24,23);c.bezierCurveTo(10,24,0,20,-6,17)}
    else{c.moveTo(-6,-18);c.bezierCurveTo(10,-23,30,-23,44,-19);c.bezierCurveTo(62,-15,74,-7,73,2);c.bezierCurveTo(72,10,56,13,44,16);c.bezierCurveTo(26,20,8,20,-6,17)}c.closePath()}
  c.fillStyle=m[0];forma();c.fill();c.save();forma();c.clip();c.fillStyle=m[1];c.beginPath();c.ellipse(26,25*(Math.cos(a)*k>0?1:-1),62,18,0,0,TAU);c.fill();c.restore();
  c.fillStyle=m[0];c.beginPath();if(pugno){c.moveTo(4,4);c.bezierCurveTo(14,-3,34,-2,37,5);c.bezierCurveTo(38,14,20,17,6,17)}else{c.moveTo(8,12);c.bezierCurveTo(20,19,34,33,43,30);c.bezierCurveTo(49,25,40,15,30,9)}c.closePath();c.fill();
  c.strokeStyle=m[1];c.lineWidth=2.6;c.lineCap='round';c.beginPath();if(pugno){c.moveTo(6,4.5);c.bezierCurveTo(16,-2,32,-1,36,5)}else{c.moveTo(12,12);c.lineTo(27,20)}c.stroke();
  /* polsino */
  c.fillStyle=mb[0];c.beginPath();c.moveTo(-30,-23);c.lineTo(-2,-19);c.lineTo(-2,18);c.lineTo(-30,22);c.quadraticCurveTo(-35,0,-30,-23);c.closePath();c.fill();c.save();c.clip();c.fillStyle=mb[1];c.fillRect(-40,(Math.cos(a)*k>0?5:-26),50,21);c.restore();c.restore()}

function scarpone(c,o,lato,A){var P=o['P'+lato],K=o['K'+lato],s=o.s*(o.b===F.corpi.bambino?1.1:1),m=A.scarponi,mb=A.scarponiB,inc=C((K.x-P.x)/(o.b.st||1)+.12)*.55;c.save();c.translate(P.x,P.y);c.scale(s,o.b.cav/62);
  var x=inc*118;function forma(){c.beginPath();c.moveTo(-34+x,-112);c.quadraticCurveTo(-4+x,-126,29+x,-116);c.bezierCurveTo(33+x*.6,-74,34+x*.2,-42,40,-22);c.bezierCurveTo(56,-10,84,-6,96,10);c.bezierCurveTo(103,20,104,40,103,62);c.lineTo(-42,62);c.bezierCurveTo(-50,40,-46,14,-41,-10);c.bezierCurveTo(-38+x*.4,-46,-38+x*.7,-80,-34+x,-112);c.closePath()}
  forma();c.fillStyle=m[0];c.fill();c.save();forma();c.clip();c.fillStyle=m[1];c.beginPath();c.moveTo(-60,-130);c.lineTo(-20+x,-130);c.bezierCurveTo(-20+x*.6,-60,-20,-20,-14,14);c.bezierCurveTo(6,26,60,30,110,36);c.lineTo(110,70);c.lineTo(-60,70);c.closePath();c.fill();
  c.fillStyle='#0b2632';c.fillRect(-60,50,180,16);
  c.strokeStyle=m[1];c.lineWidth=3;c.beginPath();c.moveTo(-44+x*.4,-34);c.quadraticCurveTo(0,-26,42,-20);c.stroke();
  /* le leve */
  c.strokeStyle=mb[0];c.lineWidth=8;c.lineCap='round';c.beginPath();c.moveTo(-2+x*.75,-88);c.lineTo(30+x*.66,-84);c.moveTo(0+x*.5,-58);c.lineTo(34+x*.42,-54);c.moveTo(20,-4);c.lineTo(50,-10);c.moveTo(40,20);c.lineTo(70,8);c.stroke();
  c.restore();c.restore()}

function calzino(c,o,lato,A){var P=o['P'+lato],s=o.s*1.1,m=A.termicoB;c.save();c.translate(P.x,P.y);c.scale(s,o.b.cav/62);function q(){c.beginPath();c.moveTo(-23,-34);c.lineTo(24,-34);c.bezierCurveTo(24,-6,34,14,58,28);c.bezierCurveTo(80,38,82,62,62,62);c.lineTo(-22,62);c.bezierCurveTo(-34,58,-30,24,-24,4);c.closePath()}q();c.fillStyle=m[0];c.fill();c.save();q();c.clip();c.fillStyle=m[1];c.beginPath();c.moveTo(-50,-40);c.lineTo(-8,-40);c.bezierCurveTo(-8,10,0,40,80,48);c.lineTo(80,70);c.lineTo(-50,70);c.closePath();c.fill();c.fillStyle='#fff';c.beginPath();c.ellipse(74,52,20,24,.2,0,TAU);c.fill();c.fillRect(-40,-36,80,12);c.restore();c.restore()}

/* ---------- testa: tre volti, stessa luce ---------- */
function testa(c,f,o){var A=F.armadio[f.chi],b=o.b,s=b.testa,chi=f.chi,m=A.pelle,cp=A.capelli,fr=f.tremo,k=f.k;c.save();c.translate(o.H.x,o.H.y);c.rotate(o.te);c.scale(s,s);
  var bimbo=chi==='bambino',uomo=chi==='uomo';
  function viso(){c.beginPath();
    if(bimbo){c.moveTo(-34,-30);c.bezierCurveTo(-20,-56,22,-60,38,-38);c.bezierCurveTo(44,-26,44,-14,42,-6);c.bezierCurveTo(47,6,47,22,40,36);c.bezierCurveTo(32,54,14,62,0,59);c.bezierCurveTo(-18,56,-36,40,-40,18);c.bezierCurveTo(-42,0,-42,-16,-34,-30)}
    else if(uomo){c.moveTo(-32,-32);c.bezierCurveTo(-18,-56,22,-60,37,-40);c.bezierCurveTo(43,-29,44,-20,41,-10);c.bezierCurveTo(44,0,45,8,43,18);c.bezierCurveTo(42,34,38,48,30,58);c.bezierCurveTo(22,68,6,68,-4,63);c.bezierCurveTo(-20,55,-34,42,-38,20);c.bezierCurveTo(-42,0,-40,-18,-32,-32)}
    else{c.moveTo(-31,-30);c.bezierCurveTo(-18,-55,20,-60,35,-40);c.bezierCurveTo(41,-29,42,-20,40,-10);c.bezierCurveTo(43,0,44,8,41,18);c.bezierCurveTo(38,34,31,46,22,56);c.bezierCurveTo(15,63,5,63,-3,58);c.bezierCurveTo(-18,49,-32,36,-36,16);c.bezierCurveTo(-39,-2,-38,-18,-31,-30)}
    c.closePath()}
  if(bimbo&&f.codini){[[-50,14,-.25,1],[47,8,.55,.72]].forEach(function(q,i){c.save();c.translate(q[0],q[1]);c.rotate(q[2]-(f.tr[2]?f.tr[2].a*.5:0));c.scale(q[3],q[3]);c.fillStyle=cp[i?0:1];c.beginPath();c.moveTo(-4,-4);c.bezierCurveTo(-30,6,-30,52,-8,74);c.bezierCurveTo(-6,64,0,64,4,70);c.bezierCurveTo(22,50,22,8,4,-4);c.closePath();c.fill();c.fillStyle=A.giacca[0];c.beginPath();c.ellipse(0,-1,9,7,0,0,TAU);c.fill();c.restore()})}
  /* orecchio */
  if(uomo||bimbo){c.fillStyle=m[1];c.beginPath();c.ellipse(-39,3,9,15,-.15,0,TAU);c.fill()}
  viso();c.fillStyle=m[0];c.fill();c.save();viso();c.clip();
  /* piano in ombra: tempia, guancia, sotto il mento */
  c.fillStyle=m[1];c.beginPath();c.moveTo(-60,-60);c.lineTo(-22,-60);c.bezierCurveTo(-14,-34,-24,-12,-20,8);c.bezierCurveTo(-17,26,-8,40,8,50);c.bezierCurveTo(18,54,26,52,34,46);c.lineTo(40,80);c.lineTo(-60,80);c.closePath();c.fill();
  /* freddo sulle guance e sul naso */
  c.globalAlpha*=.16+.5*fr;c.fillStyle='#e8402a';c.beginPath();c.ellipse(-5,20,15,10,.15,0,TAU);c.ellipse(39,18,8,9,0,0,TAU);c.fill();c.beginPath();c.ellipse(31,12,7*fr+3,6*fr+3,0,0,TAU);c.fill();c.restore();
  /* naso */
  c.fillStyle=m[1];c.beginPath();if(bimbo){c.moveTo(27,4);c.quadraticCurveTo(33,12,31,16);c.quadraticCurveTo(26,20,20,16);c.quadraticCurveTo(24,12,27,4)}else if(uomo){c.moveTo(24,-12);c.quadraticCurveTo(31,4,35,14);c.quadraticCurveTo(34,21,24,21);c.quadraticCurveTo(18,20,17,15);c.quadraticCurveTo(23,6,24,-12)}else{c.moveTo(25,-10);c.quadraticCurveTo(31,4,34,12);c.quadraticCurveTo(33,18,25,18.5);c.quadraticCurveTo(20,18,19,14);c.quadraticCurveTo(24,6,25,-10)}c.closePath();c.fill();
  /* occhi: seguono la manopola */
  var ch=f.batt<0?1:0,oy=f.mira*6,ink='#1c1210',strizza=fr>.6?.45:0;
  function occhio(x,y,w,h){c.save();c.translate(x,y);var ap=(1-ch)*(1-strizza);if(ap>.2){c.save();c.beginPath();c.ellipse(0,1,w,h*ap,0,0,TAU);c.fillStyle='#fff';c.fill();c.clip();c.fillStyle=ink;c.beginPath();c.ellipse(w*.24,1+oy*.5,h*.86,h*.95,0,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(w*.24+h*.35,-h*.3+oy*.5,h*.26,0,TAU);c.fill();c.restore()}
    c.strokeStyle=ink;c.lineCap='round';c.lineWidth=uomo?3:3.6;c.beginPath();c.moveTo(-w-1.5,1.5-h*.2*ap);c.quadraticCurveTo(-w*.1,-h*1.35*ap+1,w+1,0);c.stroke();c.restore()}
  if(bimbo){occhio(4,-3,8.4,7);occhio(34,-3,5.6,6.6)}else{occhio(4,-5,8.6,5.4);occhio(33.5,-6,5.4,5)}
  /* sopracciglia: il freddo le alza al centro */
  c.strokeStyle=cp[1];c.lineCap='round';c.lineWidth=uomo?5.4:bimbo?3.2:3.6;var g=fr*5;c.beginPath();if(bimbo){c.moveTo(-6,-17+g*.4);c.quadraticCurveTo(4,-22,13,-19-g);c.moveTo(28,-19-g);c.quadraticCurveTo(34,-21,39,-17+g*.3)}else{c.moveTo(-8,-17+g*.5);c.quadraticCurveTo(3,-23,16,-19-g);c.moveTo(28,-19-g);c.quadraticCurveTo(34,-22,40,-17+g*.3)}c.stroke();
  /* barba */
  if(uomo){c.fillStyle=cp[0];c.beginPath();c.moveTo(-40,-6);c.bezierCurveTo(-40,26,-26,56,-4,70);c.bezierCurveTo(12,78,30,70,38,50);c.bezierCurveTo(43,38,43,28,40,26);c.bezierCurveTo(34,24,30,24,26,25);c.bezierCurveTo(16,24,6,26,0,32);c.bezierCurveTo(-12,34,-26,20,-29,-4);c.closePath();c.fill();c.save();c.clip();c.fillStyle=cp[1];c.beginPath();c.moveTo(-60,-20);c.lineTo(-30,-10);c.bezierCurveTo(-28,26,-10,50,16,60);c.lineTo(40,64);c.lineTo(30,90);c.lineTo(-60,90);c.closePath();c.fill();c.restore()}
  /* bocca */
  var by=uomo?37:bimbo?37:36,bx=uomo?22:21;
  if(fr>.5){c.fillStyle='#6b1512';c.beginPath();c.ellipse(bx,by,9.5,4.6,.02,0,TAU);c.fill();c.fillStyle='#fff';var d=Math.sin(f.t*70)*.8;c.fillRect(bx-7.5,by-3+d,15,2.6);c.fillRect(bx-6.5,by+.8-d,13,2.2)}
  else if(uomo){c.strokeStyle='#7e2a20';c.lineWidth=4;c.beginPath();c.moveTo(bx-10,by-1);c.quadraticCurveTo(bx+2,by+5,bx+11,by-2);c.stroke()}
  else if(bimbo){c.fillStyle='#8d2018';c.beginPath();c.moveTo(bx-12,by-3);c.quadraticCurveTo(bx+1,by+1,bx+13,by-4);c.quadraticCurveTo(bx+4,by+13,bx-4,by+8);c.quadraticCurveTo(bx-10,by+4,bx-12,by-3);c.fill();c.fillStyle='#fff';c.beginPath();c.moveTo(bx-9,by-2);c.quadraticCurveTo(bx+1,by+1.2,bx+10,by-3);c.lineTo(bx+7,by+2);c.quadraticCurveTo(bx,by+4,bx-6,by+2);c.closePath();c.fill()}
  else{c.fillStyle='#c8281e';c.beginPath();c.moveTo(bx-13,by-4);c.bezierCurveTo(bx-6,by-4,bx-1,by-5,bx+2,by-3);c.bezierCurveTo(bx+5,by-5,bx+9,by-5,bx+13,by-6);c.bezierCurveTo(bx+9,by+6,bx-4,by+9,bx-13,by-4);c.fill();c.fillStyle='#fff';c.beginPath();c.moveTo(bx-9,by-2.6);c.quadraticCurveTo(bx+2,by-1,bx+10,by-3.6);c.quadraticCurveTo(bx+4,by+3,bx-3,by+1.6);c.closePath();c.fill()}
  /* capelli */
  c.fillStyle=cp[0];
  if(uomo){c.beginPath();c.moveTo(-44,10);c.bezierCurveTo(-56,-24,-50,-66,-8,-76);c.bezierCurveTo(24,-82,50,-62,44,-28);c.bezierCurveTo(40,-40,34,-46,22,-46);c.bezierCurveTo(4,-44,-14,-44,-26,-32);c.bezierCurveTo(-32,-22,-32,-10,-31,2);c.closePath();c.fill();c.save();c.clip();c.fillStyle=cp[1];c.beginPath();c.moveTo(-60,-60);c.bezierCurveTo(-30,-50,-30,-20,-26,10);c.lineTo(-60,20);c.closePath();c.fill();c.restore()}
  else if(bimbo){c.beginPath();c.moveTo(-46,34);c.bezierCurveTo(-60,0,-58,-62,-6,-74);c.bezierCurveTo(-4,-82,8,-88,14,-84);c.bezierCurveTo(8,-80,8,-76,12,-75);c.bezierCurveTo(44,-70,52,-44,45,-18);c.bezierCurveTo(42,-26,40,-30,38,-32);c.bezierCurveTo(34,-24,28,-22,24,-32);c.bezierCurveTo(18,-22,8,-22,4,-31);c.bezierCurveTo(-4,-20,-14,-18,-18,-26);c.bezierCurveTo(-28,-14,-34,6,-32,32);c.closePath();c.fill();c.save();c.clip();c.fillStyle=cp[1];c.beginPath();c.moveTo(-70,-60);c.bezierCurveTo(-36,-50,-34,-10,-30,40);c.lineTo(-70,50);c.closePath();c.fill();c.restore();
    if(k.maschera<.5){c.fillStyle=m[1];[[-10,14],[-3,10],[-4,18],[38,11],[36,17]].forEach(function(q){c.beginPath();c.arc(q[0],q[1],1.5,0,TAU);c.fill()})}}
  else{c.beginPath();c.moveTo(12,-46);c.bezierCurveTo(-6,-42,-24,-30,-29,-8);c.bezierCurveTo(-32,8,-32,22,-28,36);c.bezierCurveTo(-32,48,-42,50,-48,40);c.bezierCurveTo(-60,6,-62,-66,4,-76);c.bezierCurveTo(38,-78,52,-50,44,-16);c.bezierCurveTo(40,-32,30,-44,12,-46);c.closePath();c.fill();c.save();c.clip();c.fillStyle=cp[1];c.beginPath();c.moveTo(-70,-70);c.bezierCurveTo(-40,-60,-36,-20,-34,50);c.lineTo(-70,60);c.closePath();c.fill();c.strokeStyle=cp[1];c.lineWidth=2.4;c.beginPath();c.moveTo(10,-74);c.quadraticCurveTo(12,-60,12,-46);c.moveTo(-2,-66);c.bezierCurveTo(-26,-54,-36,-34,-38,-6);c.moveTo(24,-66);c.bezierCurveTo(34,-56,38,-44,40,-32);c.stroke();c.restore();
    c.fillStyle=A.termicoB[0];c.beginPath();c.arc(-29,29,3.6,0,TAU);c.fill()}
  c.restore()}

function berretto(c,f,o,solo){var A=F.armadio[f.chi],m=A.berretto,mb=A.berrettoB,s=o.b.testa,w=f.tr[1].a;c.save();c.translate(o.H.x,o.H.y);c.rotate(o.te);c.scale(s,s);
  if(solo){c.fillStyle='#00151d';c.globalAlpha=.55;c.beginPath();c.ellipse(-2,-17,46,9,-.12,0,TAU);c.fill();c.globalAlpha=1}
  /* pompon */
  c.save();c.translate(-3,-104);c.rotate(-w*.9);c.translate(0,-15);var i,r=24;c.fillStyle=mb[0];c.beginPath();for(i=0;i<=46;i++){var a=i/46*TAU,q=r+(i%2?2.6:-.8)+Math.sin(i*5.1)*1.1;c[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}c.closePath();c.fill();c.save();c.clip();c.fillStyle=mb[1];c.beginPath();c.ellipse(-13,8,22,25,.5,0,TAU);c.fill();c.restore();c.restore();
  function cupola(){c.beginPath();c.moveTo(-53,-20);c.bezierCurveTo(-58,-66,-34,-108,0,-109);c.bezierCurveTo(36,-109,55,-72,49,-32);c.closePath()}
  cupola();c.fillStyle=m[0];c.fill();c.save();cupola();c.clip();c.fillStyle=m[1];c.beginPath();c.moveTo(-70,0);c.lineTo(-70,-120);c.lineTo(-16,-120);c.bezierCurveTo(-34,-90,-36,-50,-30,0);c.closePath();c.fill();
  /* trecce della maglia */
  c.strokeStyle=m[1];c.lineWidth=2.6;c.beginPath();[-34,-12,10,30].forEach(function(x){c.moveTo(x*1.12,-30);c.quadraticCurveTo(x*1.15,-78,x*.3,-110)});c.stroke();
  c.fillStyle=mb[0];c.beginPath();c.moveTo(-60,-52);c.quadraticCurveTo(0,-68,60,-62);c.lineTo(60,-72);c.quadraticCurveTo(0,-80,-60,-64);c.closePath();c.fill();c.restore();
  /* risvolto */
  function risv(){c.beginPath();c.moveTo(-58,-10);c.quadraticCurveTo(-2,-26,53,-24);c.quadraticCurveTo(58,-36,53,-50);c.quadraticCurveTo(-2,-54,-57,-38);c.quadraticCurveTo(-62,-24,-58,-10);c.closePath()}
  risv();c.fillStyle=m[0];c.fill();c.save();risv();c.clip();c.fillStyle=m[1];c.fillRect(-70,-60,38,60);c.strokeStyle=m[1];c.lineWidth=2.4;c.beginPath();for(i=-6;i<=6;i++){var x=i*8.8-1;c.moveTo(x,-54);c.lineTo(x-1,-8)}c.stroke();c.restore();
  c.strokeStyle=m[1];c.lineWidth=2.6;c.beginPath();c.moveTo(-57,-38);c.quadraticCurveTo(-2,-54,53,-50);c.stroke();c.restore()}

function maschera(c,f,o,solo){var A=F.armadio[f.chi],m=A.lente,q=A.montatura,s=o.b.testa,cs=f.k.casco>.5&&!solo,fas=A.giacca;c.save();c.translate(o.H.x,o.H.y);c.rotate(o.te);c.scale(s,s);
  /* elastico */
  var ex=cs?-60:-54,ey=cs?-14:-12;c.fillStyle=q[0];c.beginPath();c.moveTo(-8,-17);c.quadraticCurveTo(-34,-24,ex,ey-10);c.quadraticCurveTo(ex-4,ey,ex+1,ey+9);c.quadraticCurveTo(-34,4,-8,8);c.closePath();c.fill();c.save();c.clip();c.fillStyle=q[1];c.fillRect(ex-8,-50,24,80);c.strokeStyle=fas[0];c.lineWidth=5;c.beginPath();c.moveTo(-6,-5);c.quadraticCurveTo(-34,-11,ex-4,ey);c.stroke();c.restore();
  function lente(z){c.beginPath();c.moveTo(-13-z,-6);c.bezierCurveTo(-15-z,-24-z,2,-31-z,20,-31-z);c.bezierCurveTo(38,-31-z,51+z,-27-z,52+z,-12);c.bezierCurveTo(53+z,4,49+z,17+z,40,17+z);c.bezierCurveTo(34,17+z,33,8+z*.6,27,8+z*.6);c.bezierCurveTo(19,8+z*.6,15,19+z,4,19+z);c.bezierCurveTo(-8,19+z,-12-z,10,-13-z,-6);c.closePath()}
  lente(6);c.fillStyle=q[0];c.fill();c.save();lente(6);c.clip();c.fillStyle=q[1];c.beginPath();c.moveTo(-40,-50);c.lineTo(-10,-50);c.quadraticCurveTo(-16,0,8,40);c.lineTo(-40,40);c.closePath();c.fill();c.restore();
  lente(0);c.fillStyle=m[0];c.fill();c.save();lente(0);c.clip();
  /* nella lente ci sono il cielo e le cime */
  c.fillStyle='#ffe500';c.fillRect(-20,-14,80,40);c.fillStyle=m[1];c.fillRect(-20,-34,80,12);
  c.fillStyle='#fff';c.beginPath();c.moveTo(-16,16);c.lineTo(-2,-4);c.lineTo(6,4);c.lineTo(18,-12);c.lineTo(30,3);c.lineTo(38,-5);c.lineTo(56,14);c.lineTo(56,26);c.lineTo(-16,26);c.closePath();c.fill();
  c.fillStyle='#1c5068';c.beginPath();c.moveTo(18,-12);c.lineTo(8,3);c.lineTo(14,6);c.lineTo(10,20);c.lineTo(24,20);c.lineTo(20,2);c.closePath();c.moveTo(-2,-4);c.lineTo(-14,14);c.lineTo(-4,20);c.lineTo(0,4);c.closePath();c.moveTo(38,-5);c.lineTo(32,5);c.lineTo(36,18);c.lineTo(42,18);c.closePath();c.fill();
  c.globalAlpha*=.75;c.fillStyle='#fff';c.beginPath();c.moveTo(34,-34);c.lineTo(43,-34);c.lineTo(31,-8);c.lineTo(25,-10);c.closePath();c.fill();c.restore();c.restore()}

function casco(c,f,o){var A=F.armadio[f.chi],m=A.casco,mb=A.cascoB,s=o.b.testa;c.save();c.translate(o.H.x,o.H.y);c.rotate(o.te);c.scale(s,s);
  /* sottogola */
  c.strokeStyle='#0b2632';c.lineWidth=4;c.beginPath();c.moveTo(-31,30);c.quadraticCurveTo(-14,60,6,64);c.stroke();
  function gus(){c.beginPath();c.moveTo(-26,42);c.bezierCurveTo(-46,46,-54,30,-56,10);c.bezierCurveTo(-70,-46,-46,-104,4,-106);c.bezierCurveTo(46,-106,64,-66,56,-28);c.bezierCurveTo(38,-38,14,-40,-14,-32);c.bezierCurveTo(-24,-28,-25,-14,-22,6);c.bezierCurveTo(-20,20,-18,34,-26,42);c.closePath()}
  gus();c.fillStyle=m[0];c.fill();c.save();gus();c.clip();c.fillStyle=m[1];c.beginPath();c.moveTo(-80,60);c.lineTo(-80,-120);c.lineTo(-18,-120);c.bezierCurveTo(-40,-86,-44,-40,-36,0);c.lineTo(-30,60);c.closePath();c.fill();
  c.fillStyle=mb[0];c.beginPath();c.moveTo(14,-112);c.bezierCurveTo(30,-90,36,-64,34,-34);c.lineTo(46,-30);c.bezierCurveTo(50,-66,42,-92,30,-112);c.closePath();c.fill();
  c.fillStyle='#0b2632';[[-22,-80,-.9],[-4,-90,-.5],[-34,-60,-1.2]].forEach(function(q){c.save();c.translate(q[0],q[1]);c.rotate(q[2]);c.beginPath();c.ellipse(0,0,11,3.6,0,0,TAU);c.fill();c.restore()});
  c.fillStyle='#0b2632';c.beginPath();c.ellipse(-39,14,13,24,-.06,0,TAU);c.fill();c.fillStyle='#244a5b';c.beginPath();c.ellipse(-37,12,8,16,-.06,0,TAU);c.fill();c.restore();c.restore()}

function treccia(c,f,o){if(f.chi!=='donna')return;var m=F.armadio.donna.capelli,s=o.b.testa,te=o.te,X=-40,Y=42,x=o.H.x+(X*Math.cos(te)-Y*Math.sin(te))*s,y=o.H.y+(X*Math.sin(te)+Y*Math.cos(te))*s,i,a,P=[V(x,y)],D=[];
  for(i=0;i<8;i++){a=PI/2+.16-i*.012-f.tr[i].a*-1;x+=Math.cos(a)*21;y+=Math.sin(a)*21;P.push(V(x,y));D.push(a)}
  for(i=0;i<8;i++){a=D[i];var w=15-i*.75,p=mix(P[i],P[i+1],.5);c.save();c.translate(p.x,p.y);c.rotate(a);
    if(i<7){[1,-1].forEach(function(l){c.fillStyle=l>0?m[1]:m[0];c.beginPath();c.moveTo(-15,l*2);c.bezierCurveTo(-10,l*w*1.1,8,l*w*1.15,15,l*w*.2);c.bezierCurveTo(8,-l*w*.35,-6,-l*w*.4,-15,l*2);c.fill()})}
    else{c.fillStyle='#ffe500';c.fillRect(-13,-8,9,16);c.fillStyle=m[0];c.beginPath();c.moveTo(-4,-7);c.bezierCurveTo(12,-13,28,-4,38,2);c.bezierCurveTo(24,8,8,11,-4,7);c.closePath();c.fill();c.fillStyle=m[1];c.beginPath();c.moveTo(-4,2);c.bezierCurveTo(10,8,24,4,38,2);c.bezierCurveTo(24,8,8,11,-4,7);c.closePath();c.fill()}
    c.restore()}}

/* ---------- capi del busto ---------- */
function largheTorso(b,e,pers){return b.wT.map(function(q){var t=q[0],x=pers?pers(t):0;return[t,q[1]+e+x,q[2]+e+x]})}
function maniche(c,o,lato,e,m,dip,opt){var tb=braccio(o,lato,e,opt);stoffa(c,tb,function(k){tinta(c,m,k);if(dip)dip(tb,k);if(!tb.trap)pieghe(c,tb,o['S'+lato],o['E'+lato],o['H'+lato],m[1],.8)});return tb}

function giaccaTorso(b){var B=b===F.corpi.bambino,U=b===F.corpi.uomo,T=b.wT,g=U?1.18:B?.86:1;return [[-.15,T[2][1]+(B?15:16),T[2][2]+(B?14:15)],[-.02,T[2][1]+13,T[2][2]+13],[.18,T[3][1]+15,T[3][2]+15],[.36,T[4][1]+(U||B?19:12),T[4][2]+(U||B?19:12)],[.6,T[5][1]+18,T[5][2]+18],[.74,T[6][1]+17,T[6][2]+15],[.86,T[7][1]+13,T[7][2]+13],[.93,T[8][1]+11,T[8][2]+10],[.99,40*g,38*g],[1.11,36*g,35*g]]}

function corpo(c,f,o,sol,fase){var A=F.armadio[f.chi],b=o.b,k=f.k,chi=f.chi,B=chi==='bambino',U=chi==='uomo',nudo=!sol,occ,brN;
  /* profilo del braccio vicino: fa ombra sul busto */
  brN=braccio(o,'N',k.giacca>.5||sol==='giacca'?17:k.pile>.5?9:1);
  occ=[{s:sagoma(brN),dx:-13,dy:12},{s:sagoma(brN),dx:9,dy:16}];
  var tg=new Path2D();tg.ellipse(o.H.x+2,o.H.y+22,46*b.testa,50*b.testa,o.te,0,TAU);var oct=[{s:tg,dx:-14,dy:22}];
  if(nudo&&fase!==2){
    /* collo */
    var co=tubo(V(o.N.x,o.N.y+16),mix(o.N,o.H,.4),V(o.H.x-6*b.testa,o.H.y+22*b.testa),[[0,b.wT[10][1]+3],[.4,b.wT[10][1]],[1,b.wT[10][1]-1]],{r:.4});stoffa(c,co,function(q){tinta(c,A.pelle,q)},oct)}
  if((nudo&&fase!==2)||sol==='termico')entra(c,f,'termico',o,function(){
    var t=torso(o,1,-.08,1.06);stoffa(c,t,function(q){tinta(c,A.termico,q);
      if(B)for(var i=2;i<14;i++)if(i%2)fascia(c,t,-.06+i*.078,-.06+i*.078+.039,-1.1,1.1,A.termicoB[q]);
      if(!B){linea(c,t,[[1.02,-.5],[.93,-.62],[.8,-.8],[.7,-1]],A.termicoB[q],2.6);linea(c,t,[[1.02,.6],[.93,.7],[.8,.85],[.72,1]],A.termicoB[q],2.6);linea(c,t,[[.36,-.8],[.55,-.55],[.66,-.05],[.66,.5],[.58,.98]],A.termicoB[q],2.2)}
      if(!B){fascia(c,t,-.2,.30,-1.1,1.1,A.calza[q]);fascia(c,t,.265,.30,-1.1,1.1,A.termico[1]);linea(c,t,[[.33,-1],[.325,0],[.33,1]],A.termico[1],3)}
      fascia(c,t,1.0,1.08,-1.1,1.1,A.termicoB[q])},occ.concat(oct))},sol);
  if((nudo&&fase!==2)||sol==='pantaloni')entra(c,f,'pantaloni',o,function(){
    var W=[[-.13,6,6],[-.05,b.wT[1][1]+9,b.wT[1][2]+9],[.05,b.wT[2][1]+14,b.wT[2][2]+14],[.18,b.wT[3][1]+9,b.wT[3][2]+9],[.36,b.wT[4][1]+5,b.wT[4][2]+5],[.45,b.wT[4][1]+6,b.wT[4][2]+6]],t=torso(o,0,-.13,.40,W);
    if(sol){var bo=[];for(var i=0;i<=12;i++){var a=i/12*TAU;bo.push(V(su(t,.40,0).x+Math.cos(a)*(W[4][1]+1),su(t,.40,0).y+Math.sin(a)*9))}c.fillStyle='#041a24';c.fill(curva(new Path2D(),bo))}
    stoffa(c,t,function(q){tinta(c,A.pantaloni,q);fascia(c,t,.335,.41,-1.1,1.1,A.pantaloniB[q]);linea(c,t,[[.33,.26],[.12,.27],[.02,.22]],A.pantaloni[1],2.6);linea(c,t,[[.27,.5],[.14,.72]],A.pantaloniB[q],3.4);linea(c,t,[[.27,-.12],[.14,-.36]],A.pantaloniB[q],3.4);
      grinza(c,t,.0,-.98,-.9,A.pantaloni[1],.02);grinza(c,t,.02,.98,.8,A.pantaloni[1],.02)},nudo?occ:null)},sol);
  /* bretelle: spariscono sotto il pile */
  if(nudo&&fase!==1&&k.pile<.6&&k.giacca<.6)entra(c,f,'pantaloni',o,function(){var tt=torso(o,2,-.08,1.06);c.save();c.clip(sagoma(tt));[[-.42,-.62],[.60,.66]].forEach(function(u){linea(c,tt,[[.36,u[0]],[.6,L(u[0],u[1],.4)],[.85,u[1]],[1.02,u[1]*.9]],A.bretelle[0],11);linea(c,tt,[[.36,u[0]-.07],[.6,L(u[0],u[1],.4)-.07],[.85,u[1]-.07],[1.02,u[1]*.9-.07]],A.bretelle[1],3.4);var p=su(tt,.415,u[0]);c.fillStyle='#fff';c.fillRect(p.x-7,p.y-5,14,10)});c.restore()});
  if(fase===1)return;
  if((nudo&&k.giacca<.985)||sol==='pile')entra(c,f,'pile',o,function(){
    var T=b.wT,W=[[-.02,T[2][1]+4,T[2][2]+4],[.06,T[2][1]+5,T[2][2]+5],[.18,T[3][1]+8,T[3][2]+8],[.38,T[4][1]+11,T[4][2]+11],[.6,T[5][1]+10,T[5][2]+9],[.72,T[6][1]+9,T[6][2]+8],[.86,T[7][1]+7,T[7][2]+7],[.93,T[8][1]+6,T[8][2]+6],[.99,T[9][1]+3,T[9][2]+3],[1.10,T[10][1]+8,T[10][2]+8]],t=torso(o,0,.0,1.10,W);
    if(sol)bocca(c,t,1.10,W[9][1],A.pile);
    stoffa(c,t,function(q){tinta(c,A.pile,q);
      /* pelo: puntini radi */
      c.fillStyle=A.pile[1];c.globalAlpha=.5;for(var i=0;i<70;i++){var r=(Math.sin(i*127.1)*43758.5)%1,s=(Math.sin(i*311.7)*9631.3)%1;r=Math.abs(r);s=Math.abs(s);var p=su(t,.04+r*.92,-.9+s*1.8);c.beginPath();c.ellipse(p.x,p.y,3.4,1.5,.6,0,TAU);c.fill()}c.globalAlpha=1;
      fascia(c,t,-.02,.045,-1.1,1.1,A.pileB[q]);fascia(c,t,1.05,1.12,-1.1,1.1,A.pileB[q]);
      linea(c,t,[[1.12,.2],[.95,.25],[.74,.27]],A.pileB[q],7);linea(c,t,[[.74,.27],[.70,.27]],'#fff',5);
      fascia(c,t,.66,.80,-.52,-.12,A.pileB[q]);linea(c,t,[[.80,-.52],[.80,-.12]],A.pile[1],2.4)},nudo?occ.concat(oct):null)},sol);
  if(nudo||sol==='giacca')entra(c,f,'giacca',o,function(){
    var W=giaccaTorso(b),t=torso(o,0,-.15,1.11,W);
    /* cappuccio dietro la nuca */
    if(!sol||1){var cx=su(t,1.02,-.3),hh=o.b.testa;c.save();c.translate(o.N.x-10*hh,o.N.y-34*hh);c.rotate(o.inc-.1);c.fillStyle=A.giaccaB[1];c.beginPath();c.ellipse(0,8,58*hh,42*hh,-.12,0,TAU);c.fill();c.fillStyle=A.giaccaB[0];c.beginPath();c.ellipse(8,6,50*hh,33*hh,-.12,0,TAU);c.fill();c.fillStyle='#00151d';c.beginPath();c.ellipse(9,3,38*hh,23*hh,-.12,0,TAU);c.fill();c.restore()}
    stoffa(c,t,function(q){tinta(c,A.giacca,q);var g=A.giacca,gb=A.giaccaB,gc=A.giaccaC,i;
      if(B){fascia(c,t,.72,1.16,-1.1,1.1,gb[q]);fascia(c,t,.655,.72,-1.1,1.1,gc[q]);for(i=0;i<8;i++)anello(c,t,-.09+i*.105,i>6?gb[1]:g[1],3.2,-.016)}
      else if(U){c.fillStyle=gb[q];var P=[su(t,1.2,-1.1),su(t,.72,-1.1),su(t,.66,-.5),su(t,.62,.25),su(t,.68,1.1),su(t,1.2,1.1)];c.fill(retta(new Path2D(),P));linea(c,t,[[.72,-1.1],[.66,-.5],[.62,.25],[.68,1.1]],gc[q],6);linea(c,t,[[.52,-.52],[.40,-.62]],gb[q],5);linea(c,t,[[.52,.62],[.40,.76]],gb[q],5)}
      else{for(i=0;i<9;i++)if(i!==4)anello(c,t,-.10+i*.108,g[1],3,-.018);fascia(c,t,.325,.385,-1.1,1.1,gb[q]);var f1=su(t,.355,.25);c.fillStyle='#ffe500';c.fillRect(f1.x-10,f1.y-8,20,16);
        fascia(c,t,.80,.845,-1.1,1.1,gc[q]);fascia(c,t,.845,.885,-1.1,1.1,gb[q])}
      /* collo alto e cerniera */
      fascia(c,t,1.0,1.16,-1.1,1.1,(U?gb:B?gb:g)[q]);linea(c,t,[[.995,-1],[.985,0],[.995,1]],g[1],2.6);
      linea(c,t,[[1.16,.20],[1,.24],[.8,.27],[.5,.25],[.2,.26],[-.17,.24]],q?'#062330':'#0d2f40',B?6:7);linea(c,t,[[1.16,.20],[1,.24],[.8,.27],[.5,.25],[.2,.26],[-.17,.24]],U||B?gc[q]:'#ffe500',2.2);
      /* tasche */
      linea(c,t,[[.24,.52],[.08,.68]],gb[q],5.4);linea(c,t,[[.24,-.16],[.08,-.36]],gb[q],5.4);
      fascia(c,t,-.18,-.135,-1.1,1.1,gb[q])},nudo?occ.concat(oct):null)},sol)}
function bocca(c,t,k,w,m){var p=su(t,k,0);c.fillStyle='#00151d';c.beginPath();c.ellipse(p.x+1,p.y+1,w+1,w*.3,0,0,TAU);c.fill()}

function arto(c,f,o,lato,sol){var A=F.armadio[f.chi],k=f.k,b=o.b,B=f.chi==='bambino',U=f.chi==='uomo',nudo=!sol,gu=k.guanti>.02,pg=f.pugno&&(lato==='N'||k.sci>.5);
  if(nudo&&k.guanti<.6)mano(c,o,lato,A.pelle,pg);
  if(nudo||sol==='termico')entra(c,f,'termico',o,function(){maniche(c,o,lato,1,A.termico,function(tb,q){if(B)for(var i=0;i<14;i++)if(i%2)fascia(c,tb,i*.075,i*.075+.037,-1.1,1.1,A.termicoB[q]);fascia(c,tb,.94,1.02,-1.1,1.1,A.termicoB[q]);if(!B)linea(c,tb,[[.02,.2],[.3,.3],[.5,.1],[.94,.2]],A.termicoB[q],2.2)})},sol);
  if((nudo&&k.giacca<.985)||sol==='pile')entra(c,f,'pile',o,function(){maniche(c,o,lato,8,A.pile,function(tb,q){fascia(c,tb,.925,1.02,-1.1,1.1,A.pileB[q]);c.fillStyle=A.pile[1];c.globalAlpha=.5;for(var i=0;i<22;i++){var r=Math.abs((Math.sin(i*71.3)*4375.5)%1),s=Math.abs((Math.sin(i*31.7)*9631.3)%1),p=su(tb,r*.9,-.9+s*1.8);c.beginPath();c.ellipse(p.x,p.y,3.2,1.4,.6,0,TAU);c.fill()}c.globalAlpha=1},{a:.985})},sol);
  if(gu&&(nudo))entra(c,f,'guanti',o,function(){guanto(c,o,lato,A.guanti,A.guantiB,pg)});
  if(nudo||sol==='giacca')entra(c,f,'giacca',o,function(){
    var n=U?0:B?6:7;maniche(c,o,lato,U?16:17,A.giacca,function(tb,q){var g=A.giacca,gb=A.giaccaB,gc=A.giaccaC,i;
      if(n)for(i=1;i<n;i++)anello(c,tb,i/n*.97,g[1],3,.012);
      if(U){fascia(c,tb,-.2,.17,-1.1,1.1,gb[q]);fascia(c,tb,.17,.195,-1.1,1.1,gc[q]);linea(c,tb,[[.62,-.3],[.74,-.3]],gb[q],5)}
      if(B){fascia(c,tb,-.2,.20,-1.1,1.1,gb[q]);fascia(c,tb,.20,.27,-1.1,1.1,gc[q])}
      if(!U&&!B){fascia(c,tb,.17,.215,-1.1,1.1,gc[q]);fascia(c,tb,.215,.26,-1.1,1.1,gb[q])}
      fascia(c,tb,.915,1.02,-1.1,1.1,gb[q])},n?{trap:n,gonfio:.10}:{})},sol)}

function gambaIntera(c,f,o,lato,sol){var A=F.armadio[f.chi],k=f.k,b=o.b,B=f.chi==='bambino',nudo=!sol;
  if(nudo||sol==='termico'){var tb=gamba(o,lato,b.wG);stoffa(c,tb,function(q){tinta(c,A.calza,q);if(B)for(var i=-5;i<20;i++)if(i%2)fascia(c,tb,i*.056,i*.056+.028,-1.1,1.1,A.termicoB[q]);else;if(!B)linea(c,tb,[[0,.55],[.4,.5],[.55,.35],[1,.4]],A.calza[1],2.6);if(sol)fascia(c,tb,.95,1.04,-1.1,1.1,B?A.termicoB[q]:A.termico[q])})}
  if(nudo){if(f.scalzo)calzino(c,o,lato,A);else scarpone(c,o,lato,A)}
  if(nudo||sol==='pantaloni')entra(c,f,'pantaloni',o,function(){var W=[[0,b.wG[0][1]+14],[.22,b.wG[1][1]+15],[.5,b.wG[2][1]+17],[.7,b.wG[3][1]+17],[1,b.wG[4][1]+(B?22:25)]],t=gamba(o,lato,W,{a:1.06});
    stoffa(c,t,function(q){tinta(c,A.pantaloni,q);linea(c,t,[[.0,-.62],[.3,-.66],[.5,-.6],[1.02,-.66]],A.pantaloniB[q],B?9:7);
      linea(c,t,[[.40,.95],[.44,.2],[.43,-.5]],A.pantaloni[1],2.6);linea(c,t,[[.60,.95],[.585,.2],[.6,-.5]],A.pantaloni[1],2.6);
      pieghe(c,t,o['A'+lato],o['K'+lato],o['P'+lato],A.pantaloni[1],1);grinza(c,t,.84,.98,.9,A.pantaloni[1],.014);grinza(c,t,.89,-.98,-.8,A.pantaloni[1],.014);
      fascia(c,t,1.015,1.09,-1.1,1.1,A.pantaloni[1]);linea(c,t,[[.84,-.66],[1.02,-.66]],'#fff',2)})},sol)}

/* sci: piantati nella neve o ai piedi */
F.sciPiantati=function(c,f,a){var A=F.armadio[f.chi],b=F.corpi[f.chi],h=b.h*(f.chi==='bambino'?.92:.99),m=A.sci,mb=A.sciB,x=f.p.px*0-(b.spN+b.br*.83);if(a<.02)return;c.save();c.globalAlpha*=a;
  /* bastoncini */
  [[-58,-.045],[-40,.03]].forEach(function(q){c.save();c.translate(x+q[0],8);c.rotate(q[1]);c.strokeStyle='#0b2632';c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,-b.h*.66);c.stroke();c.strokeStyle=A.giaccaB[0];c.lineWidth=13;c.beginPath();c.moveTo(0,-b.h*.66);c.lineTo(0,-b.h*.60);c.stroke();c.strokeStyle='#0b2632';c.lineWidth=3.4;c.beginPath();c.ellipse(-7,-b.h*.625,8,19,.2,0,TAU);c.stroke();c.fillStyle='#0b2632';c.beginPath();c.ellipse(0,-46,19,4.6,0,0,TAU);c.fill();c.restore()});
  [[11,.012,1],[-13,-.006,0]].forEach(function(q){c.save();c.translate(x+q[0],10);c.rotate(q[1]);var w=13;
    function s(){c.beginPath();c.moveTo(-w,0);c.lineTo(-w*.86,-h*.45);c.lineTo(-w*1.08,-h*.88);c.bezierCurveTo(-w*1.1,-h*.96,-w*.5,-h*.995,0,-h);c.bezierCurveTo(w*.5,-h*.995,w*1.1,-h*.96,w*1.08,-h*.88);c.lineTo(w*.86,-h*.45);c.lineTo(w,0);c.closePath()}
    s();c.fillStyle=m[0];c.fill();c.save();s();c.clip();c.fillStyle=m[1];c.fillRect(-w*1.3,-h,w*.95,h);c.fillStyle=mb[0];c.fillRect(-30,-h*.86,60,h*.045);c.fillRect(-30,-h*.79,60,h*.012);c.fillRect(-30,-h*.20,60,h*.05);c.fillStyle=mb[1];c.fillRect(-30,-h*.86,18,h*.045);c.fillRect(-30,-h*.20,18,h*.05);c.restore();
    c.fillStyle='#0b2632';c.fillRect(-w*.8,-h*.50,w*1.6,34);c.fillRect(-w*.8,-h*.40,w*1.6,26);c.fillStyle='#ff5a3c';c.fillRect(-w*.35,-h*.49,w*.7,9);c.restore()});
  c.restore()};
function sciAiPiedi(c,f,o,lato,k){var A=F.armadio[f.chi],m=A.sci,mb=A.sciB,P=o['P'+lato],b=o.b,l=b.h*.40,l2=b.h*.50,y=P.y+b.cav+3,e=1-k,g=f.pend||0;c.save();c.globalAlpha*=C(k*2);c.translate(P.x+16,y+70*e);c.rotate(g);
  c.beginPath();c.moveTo(-l,-3);c.lineTo(l2*.86,-5);c.bezierCurveTo(l2*.95,-7,l2,-20,l2*1.03,-32);c.lineTo(l2*1.055,-29);c.bezierCurveTo(l2*1.03,-8,l2*.97,8,l2*.86,8);c.lineTo(-l,9);c.quadraticCurveTo(-l-8,3,-l,-3);c.closePath();c.fillStyle=m[1];c.fill();
  c.beginPath();c.moveTo(-l,-3);c.lineTo(l2*.86,-5);c.bezierCurveTo(l2*.95,-7,l2,-20,l2*1.03,-32);c.lineTo(l2*1.05,-30);c.bezierCurveTo(l2*1.02,-14,l2*.96,2,l2*.86,2.5);c.lineTo(-l,3.5);c.closePath();c.fillStyle=m[0];c.fill();
  c.fillStyle=mb[0];c.fillRect(l2*.50,-4.6,l2*.12,7);c.fillRect(l2*.66,-4.8,8,7);c.fillRect(-l*.86,-3.2,l*.16,6.4);
  c.fillStyle='#0b2632';c.fillRect(-52,-13,26,12);c.fillRect(66,-12,24,10);c.restore()}
function bastoncino(c,f,o,lato){var H=o['H'+lato],E=o['E'+lato],b=o.b,a=f.p.bast+(lato==='F'?.05:0),l=b.h*.60,hx=H.x+Math.cos(Math.atan2(H.y-E.y,H.x-E.x))*16,hy=H.y+Math.sin(Math.atan2(H.y-E.y,H.x-E.x))*16;c.save();c.globalAlpha*=C(f.k.sci*2);c.translate(hx,hy);c.rotate(a);c.strokeStyle='#0b2632';c.lineCap='round';c.lineWidth=6;c.beginPath();c.moveTo(0,-26);c.lineTo(0,l);c.stroke();c.strokeStyle=F.armadio[f.chi].giaccaC[0];c.lineWidth=12;c.beginPath();c.moveTo(0,-26);c.lineTo(0,8);c.stroke();c.fillStyle='#0b2632';c.beginPath();c.ellipse(0,l-34,18,4.6,0,0,TAU);c.fill();c.restore()}

/* neve che si posa su testa e spalle */
function posata(c,f,o){var n=f.neve;if(n<.04)return;var b=o.b,s=b.testa,su1=f.k.casco>.5?-106:f.k.berretto>.5?-107:-77,w=(f.k.casco>.5?52:f.k.berretto>.5?44:44);c.fillStyle='#fff';
  c.save();c.translate(o.H.x,o.H.y);c.rotate(o.te);c.scale(s,s);if(f.k.berretto<.5||f.k.casco>.5){c.beginPath();c.moveTo(-w*.86,su1+24);c.bezierCurveTo(-w*.8,su1-2-14*n,-w*.2,su1-6-18*n,4,su1-4-18*n);c.bezierCurveTo(w*.4,su1-4-17*n,w*.86,su1+2-10*n,w*.9,su1+26);c.bezierCurveTo(w*.6,su1+8,w*.2,su1+5,2,su1+4);c.bezierCurveTo(-w*.4,su1+5,-w*.6,su1+12,-w*.86,su1+24);c.fill()}
  else{c.beginPath();c.ellipse(-3,-137-3*n,17+5*n,6+8*n,0,0,TAU);c.fill()}c.restore();
  var e=f.k.giacca>.5?17:f.k.pile>.5?9:1;[['N',-1],['F',1]].forEach(function(q){var S=o['S'+q[0]],r=b.wB[0][1]+e,G=C((o['E'+q[0]].y-S.y)/b.br*1.5-.25);if(G<.1)return;c.globalAlpha=G;c.beginPath();c.moveTo(S.x-r*.92,S.y-r*.34);c.bezierCurveTo(S.x-r*.7,S.y-r*(1.0+.5*n),S.x+r*.5,S.y-r*(1.05+.55*n),S.x+r*.95,S.y-r*.62);c.bezierCurveTo(S.x+r*.3,S.y-r*.86,S.x-r*.3,S.y-r*.80,S.x-r*.92,S.y-r*.34);c.fill()});c.globalAlpha=1}

F.bocca=function(f){var o=ossa(f),s=o.b.testa,te=o.te,X=48,Y=36;return V(o.H.x+(X*Math.cos(te)-Y*Math.sin(te))*s,o.H.y+(X*Math.sin(te)+Y*Math.cos(te))*s+f.salto)};
F.punti=function(f){var o=ossa(f);['P','N','M','SN','SF','HN','HF','PN','PF','H'].forEach(function(k){o[k]=V(o[k].x,o[k].y+f.salto)});return o};
F.disegna=function(c,f){var o=ossa(f),k=f.k,sc=k.sci;c.save();c.translate(0,f.salto);
  if(sc>.02)sciAiPiedi(c,f,o,'F',sc);
  gambaIntera(c,f,o,'F');
  if(!f.davanti){if(sc>.5)bastoncino(c,f,o,'F');arto(c,f,o,'F')}
  if(sc>.02)sciAiPiedi(c,f,o,'N',sc);
  corpo(c,f,o,0,1);
  gambaIntera(c,f,o,'N');
  corpo(c,f,o,0,2);
  testa(c,f,o);
  entra(c,f,'casco',o,function(){casco(c,f,o)});
  if(k.casco<.6)entra(c,f,'berretto',o,function(){berretto(c,f,o)});
  entra(c,f,'maschera',o,function(){maschera(c,f,o)});
  /* il collo della giacca copre il mento */
  if(f.davanti){if(sc>.5)bastoncino(c,f,o,'F');arto(c,f,o,'F')}
  treccia(c,f,o);
  if(sc>.5)bastoncino(c,f,o,'N');
  arto(c,f,o,'N');
  posata(c,f,o);
  c.restore()};

/* un capo da solo */
F.capo=function(c,chi,g){var f=F.nuova(chi),b=F.corpi[chi],p=f.p,s,i;for(i in F.pose.apre)if(i in p)p[i]=F.pose.apre[i];p.anx=-.36;p.any=.90;p.afx=.36;p.afy=.90;p.pnx=-54;p.pfx=62;p.pfy=-4;p.spa=.02;p.inc=0;p.px=0;p.te=0;f.t=1;F.capi.forEach(function(q){f.k[q]=0});f.k[g]=1;var o=ossa(f);
  if(g==='giacca'||g==='pile'||g==='termico'){if(g==='termico'){gambaIntera(c,f,o,'F',g);gambaIntera(c,f,o,'N',g);bocchette(c,o)}arto(c,f,o,'F',g);corpo(c,f,o,g);arto(c,f,o,'N',g)}
  else if(g==='pantaloni'){gambaIntera(c,f,o,'F',g);gambaIntera(c,f,o,'N',g);corpo(c,f,o,g)}
  else if(g==='berretto'){o.te=-.08;berretto(c,f,o,1)}
  else if(g==='maschera'){o.te=-.06;maschera(c,f,o,1)}
  else if(g==='guanti'){var A=F.armadio[chi];o.EN=V(-40,-190);o.HN=V(-44,-120);o.EF=V(46,-184);o.HF=V(52,-114);guanto(c,o,'F',A.guanti,A.guantiB,0);guanto(c,o,'N',A.guanti,A.guantiB,0)}};
function bocchette(){}
F.ossa=ossa;
})();
