/* Il volo. Due tele: dietro (cielo, monti, Assisi, campi, nebbia) e davanti (ulivo, mongolfiera, veli, cartellini),
   così il titolo sta in mezzo e la mongolfiera gli passa davanti.
   VOLO.scena(dietro,davanti,o)  il volo vero, con il bruciatore     VOLO.quadro(tela,o)  la stessa scena ferma, per il buono */
(function(){
'use strict';
/* i telefoni un po' vecchi non hanno roundRect */
var RC=window.CanvasRenderingContext2D&&CanvasRenderingContext2D.prototype;if(RC&&!RC.roundRect)RC.roundRect=function(x,y,w,h,r){r=Math.min(r,w/2,h/2);this.moveTo(x+r,y);this.arcTo(x+w,y,x+w,y+h,r);this.arcTo(x+w,y+h,x,y+h,r);this.arcTo(x,y+h,x,y,r);this.arcTo(x,y,x+w,y,r);this.closePath()};
var V=window.VOLO={},P=window.PAESE,B=window.PALLONE,TAU=Math.PI*2;
function cl(v,a,z){return v<a?a:v>z?z:v}
function lerp(a,b,t){return a+(b-a)*t}
function liscio(v,a,z){var t=cl((v-a)/(z-a),0,1);return t*t*(3-2*t)}
/* curva morbida che passa per i punti senza sbordare */
function curva(k){var n=k.length,d=[],m=[],i;for(i=0;i<n-1;i++)d.push((k[i+1][1]-k[i][1])/(k[i+1][0]-k[i][0]));m[0]=d[0];m[n-1]=d[n-2];for(i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:(d[i-1]+d[i])/2;
  for(i=0;i<n-1;i++){if(!d[i]){m[i]=m[i+1]=0;continue}var a=m[i]/d[i],b=m[i+1]/d[i],s=a*a+b*b;if(s>9){s=3/Math.sqrt(s);m[i]=s*a*d[i];m[i+1]=s*b*d[i]}}
  return function(x){if(x<=k[0][0])return k[0][1];if(x>=k[n-1][0])return k[n-1][1];for(i=0;i<n-2&&x>k[i+1][0];)i++;var h=k[i+1][0]-k[i][0],t=(x-k[i][0])/h,t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*k[i][1]+(t3-2*t2+t)*h*m[i]+(-2*t3+3*t2)*k[i+1][1]+(t3-t2)*h*m[i+1]}}
function rgb(h){return[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]}
function mx(a,b,t){return'rgb('+Math.round(lerp(a[0],b[0],t))+','+Math.round(lerp(a[1],b[1],t))+','+Math.round(lerp(a[2],b[2],t))+')'}
function mx3(a,b,t){return[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)]}

/* ---- disegni preparati una volta sola, nelle due luci ---- */
var ST={};
function strato(id,x0,y0,w,h,s,L,fn,gr){var k=[id,L.n,s.toFixed(3),w|0,x0|0].join('|');if(ST[k])return ST[k];var c=document.createElement('canvas');c.width=Math.ceil(w*s);c.height=Math.ceil(h*s);var x=c.getContext('2d');x.scale(s,s);x.translate(-x0,-y0);var g=P.grana;P.grana=(gr||1.5)/s;fn(x,L);P.grana=g;return ST[k]={c:c,x:x0,y:y0,w:w,h:h}}
function posa(c,S,x,y,k,al){if(al<.005)return;c.globalAlpha=al;c.drawImage(S.c,x+S.x*k,y+S.y*k,S.w*k,S.h*k);c.globalAlpha=1}
function due(c,id,b,s,q,luce,x,y,k,fn){if(luce<.995)posa(c,strato(id,b[0],b[1],b[2],b[3],s*q,P.NOTTE,fn),x,y,k,1);if(luce>.005)posa(c,strato(id,b[0],b[1],b[2],b[3],s*q,P.GIORNO,fn),x,y,k,luce)}

/* ---- il cielo: fasce piatte che si stringono attorno al sole che nasce ---- */
var CN=['#141f5c','#18256a','#1d2c78','#243687','#2c4297','#3d4ca0','#5a5cab','#7f72b1','#ab88b0','#d6a2a6','#f0b79c'].map(rgb),
    CM=['#2a4598','#3c56a8','#586ab6','#7c7fbf','#a391c0','#c7a0b8','#e3aead','#f5bd9f','#fdcb96','#ffd99b','#ffe6b0'].map(rgb),
    CG=['#4a7cc9','#5f8fd3','#7aa4dc','#99b8e0','#bacbe0','#dbd5d9','#f3d3c6','#fbcdae','#ffcf9b','#ffdc9f','#ffeab9'].map(rgb),
    AN=[0,560,450,360,292,240,200,168,142,120,100],RG=[0,740,620,512,420,340,272,212,160,116,78];
function cielo(c,v){var u=v.u,e=v.luce,R0=1000*u*Math.max(1,v.W/v.H*1.5),sx=v.sole[0],cy=lerp(v.HY+R0,v.sole[1],e),n=CN.length,i;
  function ra(i){return lerp(R0+AN[i]*u*v.kc,RG[i]*u*v.kc,e)}
  c.save();c.beginPath();c.rect(0,0,v.W,Math.min(v.H,v.HY+60*u));c.clip();
  for(i=0;i<n;i++){var k=e<.5?mx3(CN[i],CM[i],e*2):mx3(CM[i],CG[i],e*2-1);c.fillStyle=mx(k,k,0);c.beginPath();if(i)c.arc(sx,cy,ra(i)+.8,0,TAU);else c.rect(0,0,v.W,v.H);if(i<n-1)c.arc(sx,cy,ra(i+1),0,TAU,true);c.fill()}
  if(e>.3){c.fillStyle='#fffdf0';c.beginPath();c.arc(sx,cy,31*u*v.kc,0,TAU);c.fill()}
  c.restore()}
/* stelle d'oro a otto punte, come sulla volta della Basilica */
function stella(c,x,y,r){c.beginPath();for(var i=0;i<16;i++){var a=i*TAU/16,q=i%2?r*.42:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.fill()}
function stelle(c,v){var al=cl(1-v.luce*2.4,0,1);if(al<.02)return;var u=v.u,pa=58*u,r=P.rnd(12),nx=Math.ceil(v.W/pa)+1,ny=Math.ceil((v.HY-150*u)/pa),i,j;c.fillStyle='#ffd98c';
  for(j=0;j<ny;j++)for(i=0;i<nx;i++){var x=(i+(j%2?.5:0))*pa+(r()-.5)*16*u,y=(j+.45)*pa+(r()-.5)*14*u,k=r(),b=v.vuoto;if(b&&x>b[0]&&x<b[2]&&y>b[1]&&y<b[3])continue;c.globalAlpha=al*(.55+.45*Math.sin(v.t*(.8+k)+k*9))*(1-y/v.HY*.6);stella(c,x,y-v.c*.012,(1.5+k*1.7)*u)}c.globalAlpha=1}

/* uno stormo che passa verso il sole */
function stormo(c,v){var al=liscio(v.luce,.12,.4)*(1-v.velo);if(al<.02||v.stormo===false)return;var u=v.u,L=v.W+260*u,x0=((v.t*17*u+v.W*.2)%L)-130*u,y0=v.HY-(v.tel?150:210)*u,i;if(v.stormo){x0=v.stormo[0];y0=v.stormo[1]}c.strokeStyle=mx(rgb('#1b2459'),rgb('#5a4a82'),v.luce);c.lineCap='round';c.lineWidth=1.5*u;c.globalAlpha=al*.85;c.beginPath();
  for(i=0;i<9;i++){var r=Math.ceil(i/2),s=i%2?1:-1,x=x0-r*17*u+Math.sin(v.t*.9+i)*3*u,y=y0+s*r*9*u+Math.sin(v.t*1.3+i*2)*3*u-r*3*u,w=(6.2-r*.35)*u,f=Math.sin(v.t*7.5+i*1.1)*.5+.25;c.moveTo(x-w,y-w*f);c.quadraticCurveTo(x-w*.4,y-w*.32,x,y);c.quadraticCurveTo(x+w*.4,y-w*.32,x+w,y-w*f)}c.stroke();c.globalAlpha=1}

/* ---- la piana: campi in prospettiva vera, si aprono sotto mentre si sale ---- */
var DI=[60,42,30,22,16.5,12.5,9.6,7.4,5.8,4.5,3.5,2.75,2.15,1.7,1.35],VN=P.NOTTE.va.map(rgb),VG=['#7db463','#a8c765','#d8c964','#66a35d','#ccb25a'].map(rgb),ON=rgb('#5b5f9f'),OG=rgb('#e6c3b4');
function hash(a,b){var s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)}
function piana(c,v,da,al){var u=v.u,j,i;for(j=0;j<DI.length-1;j++){var D1=DI[j],D2=DI[j+1];if(D1>da||D1<=al)continue;var y1=v.HY+v.c/D1,y2=v.HY+v.c/D2;if(y1>v.H)break;if(y2-y1<.35)continue;
    var Dm=(D1+D2)/2,lo=Math.min(Dm,24)*105*u*v.kf,vel=cl(Dm/46,0,.56),i0=Math.floor((v.cam-v.W*.56*D1)/lo)-1,i1=Math.ceil((v.cam+v.W*.56*D1)/lo)+1;
    for(i=i0;i<=i1;i++){var h=hash(i,j+3),k=Math.floor(h*5),off=(hash(j,7)-.5)*lo,X1=i*lo+off,X2=X1+lo,xa=v.W/2+(X1-v.cam)/D1,xb=v.W/2+(X2-v.cam)/D1,xc=v.W/2+(X2-v.cam)/D2,xd=v.W/2+(X1-v.cam)/D2;if(Math.max(xb,xc)<0||Math.min(xa,xd)>v.W)continue;
      var co=mx3(VN[k],VG[k],v.luce),ha=mx3(ON,OG,v.luce);c.fillStyle=mx(co,ha,vel);c.beginPath();c.moveTo(xa-.5,y1-.4);c.lineTo(xb+.5,y1-.4);c.lineTo(xc+.5,y2+.4);c.lineTo(xd-.5,y2+.4);c.fill();
      /* filari */
      if(h>.62&&y2-y1>5){c.strokeStyle=mx(mx3(rgb('#122448'),rgb('#5d8a59'),v.luce),ha,vel);c.lineWidth=cl(9/Dm,.5,2.2)*u;c.beginPath();for(var s=1;s<6;s++){var w=s/6;c.moveTo(lerp(xa,xb,w),y1);c.lineTo(lerp(xd,xc,w),y2)}c.stroke()}}}
  /* alberi lungo i campi e qualche casale */
  ALB.forEach(function(a){if(a[1]>da||a[1]<=al)return;var y=v.HY+v.c/a[1],x=v.W/2+(a[0]*u*v.kf-v.cam)/a[1],k=u*v.kf/a[1];if(y>v.H+60||x<-40||x>v.W+40||k<.012)return;var ha=cl(a[1]/46,0,.6),sc=mx(mx3(rgb('#142350'),rgb('#3f6f55'),v.luce),mx3(ON,OG,v.luce),ha);
    if(a[2]===2){c.fillStyle=mx(mx3(rgb('#6a69ab'),rgb('#f0c8ae'),v.luce),mx3(ON,OG,v.luce),ha);c.fillRect(x-70*k,y-62*k,140*k,64*k);c.fillStyle=mx(rgb('#3a3c7e'),rgb('#bf6f57'),v.luce);c.beginPath();c.moveTo(x-80*k,y-60*k);c.lineTo(x-50*k,y-96*k);c.lineTo(x+50*k,y-96*k);c.lineTo(x+80*k,y-60*k);c.fill();if(v.luce<.5){c.fillStyle='#ffd98c';c.fillRect(x-16*k,y-40*k,18*k,22*k)}}
    else if(a[2])P.cipresso(c,sc,0,x,y,150*k);else{c.fillStyle=sc;c.beginPath();c.ellipse(x,y-40*k,54*k,42*k,0,0,TAU);c.fill()}})}
var ALB=(function(){var r=P.rnd(41),o=[],i,g,X,D;for(g=0;g<17;g++){D=3+Math.pow(r(),1.4)*20;X=(r()-.5)*D*430;var n=2+Math.floor(r()*4),t=r()<.5?1:0;if(g%4===1)o.push([X-230,D*1.01,2]);for(i=0;i<n;i++)o.push([X+i*(t?62:104),D*(1-.004*i),t])}return o.sort(function(a,b){return b[1]-a[1]})})();

/* ---- tutto quello che sta dietro il titolo ---- */
V.dietro=function(c,v){var u=v.u,q=v.q,L=v.luce,x,y,i;
  cielo(c,v);stelle(c,v);
  var kA=v.as,sA=v.asMax,BA=[-420,-300,Math.ceil((v.W+70*u)/v.asMin)+440,540],hS=v.W/v.asMin;
  due(c,'lont',[-hS*.55,-120,hS*1.5,170],sA*.8,q,L,v.ax+v.W*.1-v.ax*.2,v.HY+v.c/60,kA,P.lontani);
  piana(c,v,99,v.dA);
  due(c,'sub',[-hS*.5,-330,hS*1.9,440],sA*.8,q,L,v.ax+v.sx*u,v.HY+v.c/v.dS,kA*v.kS,P.subasio);
  /* la piana dietro il colle, davanti al Subasio: una striscia di foschia */
  if(v.neb>.01)nebbia(c,v,v.dn.slice(0,1));
  stormo(c,v);
  due(c,'ass',BA,sA,q,L,v.ax,v.ay,kA,P.assisi);
  piana(c,v,v.dA,0);
  if(v.neb>.01)nebbia(c,v,v.dn.slice(1,2));
  /* Santa Maria degli Angeli esce dalla nebbia */
  if(v.angeli){x=v.angeli[0];y=v.angeli[1];due(c,'ang',[-84,-146,168,160],v.angeli[2],q,L,x,y,v.angeli[2],P.angeli)}
  if(v.neb>.01)nebbia(c,v,v.dn.slice(2));
  /* il prato e gli ulivi da cui si è partiti */
  var yE=v.HY+v.c/2.4-9*u;if(yE<v.H+20*u&&v.prato){
    [[-300,2.05,3],[-96,2.5,9],[250,2.2,5],[430,1.75,3],[-560,1.7,5],[-820,1.9,9],[690,2,9],[-1100,1.6,3],[980,1.7,5],[-1400,2,9]].forEach(function(t){var X=v.bx0+(t[0]*u-v.cam)/t[1],Y=v.HY+v.c/t[1],k=.92/t[1]*u;if(X<-140*k||X>v.W+140*k||Y-200*k>v.H)return;due(c,'ul'+t[2],[-124,-206,248,216],.6*u,q,v.lp,X,Y,k,function(a,l){P.ulivo(a,l,t[2])});if(v.fuoco>.02&&Math.abs(t[0])<600)posa(c,strato('uf'+t[2],-124,-206,248,216,.6*u*q,P.FUOCO,function(a,l){P.ulivo(a,l,t[2])}),X,Y,k,v.fuoco*.5*(1-L)/(1+Math.abs(t[0])/260))});
    var pw=v.W/u+120,ph=v.tel?360:260;due(c,'prato',[-pw/2,-24,pw,ph],u,q,v.lp,v.W/2-v.cam/2.4*.3,yE,u,function(a,l){P.prato(a,l,-pw/2,pw/2)});
    /* ombra della mongolfiera e luce della fiamma sull'erba */
    var yG=v.HY+v.c,qo=cl(1-(v.by-yG)/(-240*u),0,1);c.fillStyle='rgba(8,14,44,'+(.42*qo).toFixed(3)+')';c.beginPath();c.ellipse(v.bx,yG+1,46*v.bs*(.7+.3*qo),6*v.bs,0,0,TAU);c.fill();
    if(v.fuoco>.02){c.save();c.beginPath();c.rect(0,yE-3*u,v.W,v.H);c.clip();alone(c,v.bx,yG,330*v.bs*.8,v.fuoco*.5*qo*(1-L));c.restore()}}
  var ro=4*L*(1-L);if(ro>.02){c.fillStyle='rgba(255,138,120,'+(.1*ro).toFixed(3)+')';c.fillRect(0,0,v.W,v.H)}
  if(v.velo>.01){c.fillStyle='rgba(255,236,226,'+v.velo.toFixed(3)+')';c.fillRect(0,0,v.W,v.H)}};
var AL=null;
function alone(c,x,y,r,al){if(al<.01)return;if(!AL){AL=document.createElement('canvas');AL.width=AL.height=256;var a=AL.getContext('2d'),g=a.createRadialGradient(128,128,4,128,128,128);g.addColorStop(0,'rgba(255,190,96,1)');g.addColorStop(.35,'rgba(255,150,80,.5)');g.addColorStop(1,'rgba(255,120,80,0)');a.fillStyle=g;a.fillRect(0,0,256,256)}c.save();c.globalCompositeOperation='lighter';c.globalAlpha=cl(al,0,1);c.drawImage(AL,x-r,y-r*.62,r*2,r*1.24);c.restore()}
function nebbia(c,v,ds){ds.forEach(function(d){d=Math.round(d*10)/10;var y=v.HY+(v.c-v.hf)/d,k=cl(5.2/d,.42,1.9)*v.u*v.kn,w=P.NEB*k,S=strato('neb'+(d*10|0),0,-34,P.NEB,230,cl(5.2/d,.4,1)*v.u*v.q*.62,P.GIORNO,function(a,l){P.nebbia(a,l,d*10|0)}),o=((v.t*(9/d)*v.u+d*137*v.u-v.cam/d)%w+w)%w;if(y>v.H+40)return;for(var x=-o;x<v.W;x+=w)posa(c,S,x,y,k,v.neb)})}

/* ---- quello che sta davanti al titolo ---- */
V.davanti=function(c,v){var u=v.u,q=v.q,L=v.luce,al=v.albero,i;
  if(al&&al[1]-190*al[2]<v.H){var X=al[0],Y=al[1],k=al[2];
    /* il regalo sotto l'albero */
    if(v.regalo)regalo(c,v.stretto?X-56*k:X-66*k,v.stretto?v.HY+v.c+1:Y+5*k,v.stretto?k*.8:k,v);
    due(c,'ulG',[-124,-206,248,216],k,q,v.lp,X,Y,k,function(a,l){P.ulivo(a,l,5)});
    if(v.fuoco>.02)posa(c,strato('ufG',-124,-206,248,216,k*q,P.FUOCO,function(a,l){P.ulivo(a,l,5)}),X,Y,k,v.fuoco*.62*(1-L));
    if(v.natale){c.save();c.translate(X,Y);c.scale(k,k);P.filo(c,'#0c1436');P.lucine.forEach(function(p,n){var f=.72+.28*Math.sin(v.t*2.1+n*1.7);c.globalAlpha=.2*f;c.fillStyle=LU[p[2]];c.beginPath();c.arc(p[0],p[1],9,0,TAU);c.fill();c.globalAlpha=1;c.beginPath();c.arc(p[0],p[1],2.7*(.86+.14*f),0,TAU);c.fill()});c.restore()}}
  /* chi resta a terra saluta */
  if(v.saluta){var yS=v.HY+v.c/.97;if(yS<v.H+70*u)figura(c,v.bx0-(104*u+v.cam)/.97,yS+2*u,54*u,v)}
  /* le corde, finché si tocca terra */
  if(v.corde>.01){var yg=v.HY+v.c;c.strokeStyle='rgba(220,214,240,'+(v.corde*.8).toFixed(2)+')';c.lineWidth=1.1*u;[-1,1].forEach(function(s){c.beginPath();c.moveTo(v.bx+s*24*v.bs,v.by-34*v.bs);c.quadraticCurveTo(v.bx+s*50*v.bs,yg-14*v.bs,v.bx+s*66*v.bs,yg+1);c.stroke()})}
  if(v.fuoco>.02&&L<.9)alone(c,v.bx,v.by-150*v.bs,250*v.bs,v.fuoco*.3*(1-L));
  c.save();c.translate(v.bx,v.by);c.rotate(v.rot);c.scale(v.bs,v.bs);B.disegna(c,{luce:L,fuoco:v.fuoco,valvola:v.valvola,telo:v.telo,nome:v.nome,persone:v.persone,giro:v.giro,giroNome:v.giro-.1,inclina:v.inc,t:v.t,q:cl(Math.ceil(v.bs*q*2)/2,1,4),braccia:v.braccia,fine:v.fine});c.restore();
  v.veli.forEach(function(w){var y=v.by-150*v.bs+(v.c-w.c*v.kc2)/w.d*w.v;if(y<-60||y>v.H+60)return;var x=v.W*w.x-(v.cam/w.d)*.6,k=w.s*u*v.kn,G=w.g?liscio(L,.1,.75):0,fn=function(a,l){P.ciuffo(a,l,w.n)};if(G<1)posa(c,strato('ciu'+w.n,-200,-46,400,92,1.1*u*q,P.NOTTE,fn),x,y,k,w.a*(1-G));if(G)posa(c,strato('ciu'+w.n,-200,-46,400,92,1.1*u*q,P.GIORNO,fn),x,y,k,w.a*G)});
  if(v.nomi)v.nomi.forEach(function(n){cartellino(c,v,n)})};
var LU=['#ffd98c','#ff8a76','#9be8b0','#fff6e0'];
function regalo(c,x,y,k,v){var F=v.fuoco,r=mx3(rgb('#8c2b49'),rgb('#ff6a4a'),F*.8);c.save();c.translate(x,y);c.scale(k,k);c.fillStyle='rgba(8,14,44,.4)';c.beginPath();c.ellipse(1,1,24,4,0,0,TAU);c.fill();c.fillStyle=mx(r,r,0);c.fillRect(-17,-22,34,22);c.fillStyle=mx(r,[255,190,150],.28);c.fillRect(-19,-27,38,7);c.fillStyle='#fff2dc';c.fillRect(-3,-27,6,27);c.beginPath();c.moveTo(0,-27);c.bezierCurveTo(-18,-44,-22,-26,0,-27);c.bezierCurveTo(18,-44,22,-26,0,-27);c.fill();c.restore()}
function figura(c,x,y,h,v){var F=v.fuoco,L=v.luce,t=v.t,co=mx3(mx3(rgb('#5b3f86'),rgb('#ffb35c'),F*.7),rgb('#2c4297'),L),b=Math.sin(t*4.4)*.5;c.save();c.translate(x,y);c.fillStyle='rgba(8,14,44,.4)';c.beginPath();c.ellipse(0,1,h*.26,h*.05,0,0,TAU);c.fill();
  c.fillStyle='#141b48';c.fillRect(-h*.11,-h*.34,h*.085,h*.34);c.fillRect(h*.03,-h*.34,h*.085,h*.34);
  c.fillStyle=mx(co,co,0);c.beginPath();c.moveTo(-h*.17,-h*.26);c.bezierCurveTo(-h*.16,-h*.6,-h*.14,-h*.7,0,-h*.71);c.bezierCurveTo(h*.14,-h*.7,h*.16,-h*.6,h*.17,-h*.26);c.fill();
  c.strokeStyle=mx(co,co,0);c.lineWidth=h*.085;c.lineCap='round';c.beginPath();c.moveTo(h*.1,-h*.62);c.quadraticCurveTo(h*.24,-h*.7,h*(.26+b*.07),-h*.94);c.stroke();c.beginPath();c.moveTo(-h*.11,-h*.62);c.lineTo(-h*.17,-h*.38);c.stroke();
  var pe=mx3(mx3(rgb('#7a6592'),rgb('#ffcf9c'),F*.8),rgb('#e9b795'),L);c.fillStyle=mx(pe,pe,0);c.beginPath();c.arc(h*(.265+b*.075),-h*.98,h*.045,0,TAU);c.fill();c.beginPath();c.arc(0,-h*.82,h*.105,0,TAU);c.fill();
  c.fillStyle='#d13c44';c.beginPath();c.arc(0,-h*.85,h*.112,Math.PI,0);c.fill();c.beginPath();c.arc(0,-h*.97,h*.035,0,TAU);c.fill();c.fillStyle='#f4efff';c.fillRect(-h*.09,-h*.735,h*.18,h*.055);c.restore()}
/* i nomi dei posti: un cartellino con il filo */
function cartellino(c,v,n){if(n.a<.02)return;var f=v.fs;c.save();c.globalAlpha=n.a;c.font='700 '+f+'px '+V.testo;var w=c.measureText(n.t).width,bw=w+f*1.3,bh=f*1.85,x=n.x,y=n.y-n.h,bx=cl(x-bw*(n.p==null?.5:n.p),8,v.W-bw-8);c.strokeStyle='#fff';c.lineWidth=1.5;c.beginPath();c.moveTo(x,n.y);c.lineTo(x,y);c.stroke();c.fillStyle='#fff';c.beginPath();c.arc(x,n.y,2.6,0,TAU);c.fill();c.beginPath();c.roundRect(bx,y-bh,bw,bh,3);c.fill();c.fillStyle='#1b2864';c.textBaseline='middle';c.fillText(n.t,bx+f*.65,y-bh*.48);c.restore()}
V.testo='Mul,Mulish,system-ui,sans-serif';

/* ================= le inquadrature: dal prato (0) a sopra la nebbia (1) =================
   Z = dove comincia la plancia in basso, T = dove finisce il titolo */
V.inquadra=function(W,H,T,Z,vuoto,T2){var tel=W<821||W/H<.95,u=tel?W/390:Math.max(.46,H/844),K={tel:tel,W:W,H:H,u:u,vuoto:vuoto};
  /* schermo basso: la mongolfiera sale di fianco a «da sopra», così resta grande */
  if(tel){var u2=Math.min(u,Z/636),sb0=Math.min((Z-T-20)/B.alto,W*.6/B.largo),px=.5,fa=1;if(T2&&sb0<.96*u){sb0=Math.min((Z-T2-20)/B.alto,.98*u,W*.6/B.largo);px=.62;fa=cl(.55+.45*sb0/u,.8,1)}var b0=Z-22*u2,h0=b0-40*sb0;K.u2=u2;
    K.bx=curva([[0,W*px],[.3,W*Math.max(.56,px)],[.52,W*.71],[.76,W*.66],[1,W*.55]]);K.by=curva([[0,b0],[.05,b0-10*u2],[.3,Z*.84],[.52,Z*.63],[.76,Z*.66],[1,Z*.69]]);K.bs=curva([[0,sb0],[.52,Math.min(sb0,.68*u2)],[1,.86*u2]]);
    K.HY=curva([[0,h0],[.3,Z*.79],[.52,Z*.64],[.76,Z*.62],[1,Z*.63]]);K.c=curva([[0,40*sb0],[.1,150*u],[.3,560*u],[.52,980*u],[1,1900*u]]);
    K.as=curva([[0,.6*u],[.52,.73*u],[1,.6*u]]);K.asMax=.73*u;K.asMin=.6*u;K.ax=curva([[0,-4*u],[.52,-10*u],[1,10*u]]);K.ay=curva([[0,h0+5*u],[.3,Z*.93],[.52,Z*1.0],[1,Z*1.0]]);
    K.albero=function(v){return[W*(px>.5?.965:.9)+(-v.cam)/.8,v.HY+v.c/.8,1.02*u*fa]};K.bx0=W*px;K.stretto=px>.5;K.cam=curva([[0,0],[.3,30*u],[1,150*u]]);K.sole=curva([[0,1.12],[.42,1.0],[1,.41]]);K.sX=.9;K.kS=1;K.sx=20;K.kc=1;K.kf=1;K.kn=1;K.kc2=u;K.fs=12.5;K.ang=[.845,.6*u]}
  else{var sb=Math.min(1.95*u,(H-150*u)/B.alto,W*.42/B.largo),b1=H-92*u,h1=b1-44*sb;K.u2=u;
    K.bx=curva([[0,W*.7],[.3,W*.72],[.52,W*.79],[.76,W*.77],[1,W*.73]]);K.by=curva([[0,b1],[.05,b1-12*u],[.3,H*.82],[.52,H*.62],[.76,H*.63],[1,H*.66]]);K.bs=curva([[0,sb],[.52,1.2*u],[1,1.42*u]]);
    K.HY=curva([[0,h1],[.3,H*.74],[.52,H*.62],[.76,H*.56],[1,H*.56]]);K.c=curva([[0,40*sb],[.1,190*u],[.3,640*u],[.52,1150*u],[1,2300*u]]);
    K.as=curva([[0,1.02*u],[.52,1.3*u],[1,.94*u]]);K.asMax=1.3*u;K.asMin=.94*u;K.ax=curva([[0,W*.24],[.52,W*(H<540?.4:.27)],[1,W*.4]]);K.ay=curva([[0,h1+6*u],[.3,H*.92],[.52,H*.99],[1,H*.93]]);
    K.albero=function(v){return[W*.7+(300*u-v.cam)/.8,v.HY+v.c/.8,1.75*u]};K.bx0=W*.7;K.cam=curva([[0,0],[.3,40*u],[1,220*u]]);K.sole=curva([[0,1.12],[.45,1.08],[1,.42]]);K.sX=.93;K.kS=1;K.sx=-140;K.kc=1.25;K.kf=1.5;K.kn=1.35;K.kc2=u*1.2;K.fs=14;K.ang=[.9,.95*u]}
  var h1f=K.HY(1),c1=K.c(1)-(K.tel?430:600)*u,ay=K.ay(1);K.dn=(K.tel?[ay-88*u,ay-30*u,ay-6*u,ay+46*u,ay+108*u,ay+182*u,ay+262*u]:[ay-128*u,ay-34*u,ay+2*u,ay+62*u]).map(function(y){return c1/Math.max(24,y-h1f)});
  return K};
/* le nuvole che si attraversano salendo: quota, posto, vicinanza */
var VELI=[{c:640,x:.02,d:1.1,s:.7,n:1,g:0,v:1,a:.42},{c:760,x:.98,d:1,s:.8,n:2,g:0,v:1,a:.36},{c:1120,x:.12,d:.9,s:1.25,n:3,g:1,v:1,a:.86},{c:1260,x:.86,d:.8,s:1.5,n:4,g:1,v:1,a:.9},{c:1400,x:.3,d:.72,s:1.9,n:5,g:1,v:1,a:.92}];
V.vista=function(K,a,s){var v={W:K.W,H:K.H,u:K.u,q:s.q||2,t:s.t||0,luce:s.luce!=null?s.luce:liscio(a,.2,.88),HY:K.HY(a),c:K.c(a),cam:K.cam(a),as:K.as(a),asMax:K.asMax,asMin:K.asMin,ax:K.ax(a),ay:K.ay(a),bx:K.bx(a),by:K.by(a),bs:K.bs(a),bx0:K.bx0,kS:K.kS,sx:K.sx,kc:K.kc,kf:K.kf,kn:K.kn,kc2:K.kc2,fs:K.fs,vuoto:K.vuoto,prato:true,
    fuoco:s.fuoco||0,valvola:s.valvola||0,telo:s.telo,nome:s.nome,persone:s.persone,natale:s.natale,regalo:true,saluta:s.persone===1,braccia:a>.93,rot:s.rot||0,veli:VELI,fine:s.fine,
    tel:K.tel,dn:K.dn,dA:7,dS:14,lp:0,hf:(K.tel?430:600)*K.u,neb:liscio(a,.6,.82),velo:.66*liscio(a,.58,.7)*(1-liscio(a,.74,.9)),corde:1-liscio(a,.004,.03),giro:.1+.1*Math.sin((s.t||0)*.23)+a*.5*0,inc:lerp(.13,-.05,liscio(a,0,.7))};
  v.by+=(s.ondeggia||0)*K.u;v.sole=[K.W*K.sX,K.sole(a)*K.H*(K.tel?.92:1)];v.albero=K.albero(v);v.stretto=K.stretto;
  var yn=v.HY+(v.c-v.hf)/K.dn[2];v.angeli=a>.6?[K.W*K.ang[0],yn+12*K.u,K.ang[1]]:null;
  if(s.cartelli!==false){var k=v.as,b=function(x,y){return[v.ax+x*k,v.ay+y*k]},p1=b(147,-246),p2=b(302,-286);
    v.nomi=[{t:'Basilica di San Francesco',x:p1[0],y:p1[1],h:(K.tel?17:26)*K.u,p:.46,a:liscio(a,.33,.39)*(1-liscio(a,.58,.63))},{t:'Rocca Maggiore',x:p2[0],y:p2[1],h:(K.tel?26:24)*K.u,p:.86,a:liscio(a,.42,.48)*(1-liscio(a,.58,.63))}];
    if(v.angeli)v.nomi.push({t:'Santa Maria degli Angeli',x:v.angeli[0]+5*v.angeli[2],y:v.angeli[1]-142*v.angeli[2],h:(K.tel?20:26)*K.u,p:.8,a:liscio(a,.9,.98)})}
  return v};

/* ================= il manifesto del buono: la stessa scena, ferma, con ASSISI scritto dietro al pallone ================= */
function tela(cv,W,H,q){if(cv.width!==Math.round(W*q)||cv.height!==Math.round(H*q)){cv.width=Math.round(W*q);cv.height=Math.round(H*q)}var c=cv.getContext('2d');c.setTransform(q,0,0,q,0,0);c.clearRect(0,0,W,H);return c}
V.quadro=function(cv,o){var W=cv.clientWidth,H=cv.clientHeight;if(!W||!H)return;var q=Math.min(2,devicePixelRatio||1),c=tela(cv,W,H,q),u=Math.min(W/326,H/376),L=o.luce==null?.66:o.luce,sb=.665*u,
  v={W:W,H:H,u:u,q:q,t:o.t||1.7,luce:L,HY:H-128*u,c:1500*u,cam:0,as:.52*u,asMax:.52*u,asMin:.52*u,ax:W/2-158*u,ay:H-4*u,bx:W/2+42*u,by:H-86*u,bs:sb,bx0:W/2,kS:1,sx:24,kc:.8,kf:1,kn:.9,kc2:u,fs:11,prato:false,fuoco:o.fuoco||0,valvola:o.valvola||0,telo:o.telo,nome:o.nome,persone:o.persone,braccia:true,rot:0,veli:[],stormo:[W/2-66*u,H-196*u],dn:[14,7.6,5.4,4.1,3.1,2.3],dA:7,dS:12,lp:0,hf:860*u,neb:1,velo:0,corde:0,giro:.14,inc:-.03,sole:[W/2+140*u,H-168*u],fine:true};
  V.dietro(c,v);
  /* il nome della città, grande, dietro al pallone */
  var f=100*u;c.font='700 '+f+'px '+B.carattere;var w=c.measureText('ASSISI').width,k=Math.min(1.5,(W-30*u)/w);f*=k;c.font='700 '+f+'px '+B.carattere;c.fillStyle='#fff';c.textAlign='center';c.textBaseline='alphabetic';c.fillText('ASSISI',W/2,18*u+f*.72);c.textAlign='left';
  V.davanti(c,v)};
/* la cantina: il muro rosso ad anelli e il calice. Nel vino il paesaggio si vede capovolto, come succede guardando attraverso un bicchiere */
var RI=null,RIK='';
function riflesso(o,q){var k=o.telo+'|'+o.nome+'|'+o.persone+'|'+q;if(k===RIK)return RI;RIK=k;var S=230,cv=document.createElement('canvas');cv.width=cv.height=S*q;var c=cv.getContext('2d');c.scale(q,q);var u=.62,
  v={W:S,H:S,u:u,q:q,t:1.7,luce:.8,HY:146,c:1500*u,cam:0,as:.4,asMax:.4,asMin:.4,ax:0,ay:206,bx:122,by:150,bs:.41,bx0:115,kS:1,sx:24,kc:.9,kf:1,kn:.9,kc2:u,fs:10,prato:false,fuoco:0,valvola:0,telo:o.telo,nome:o.nome,persone:o.persone,rot:0,veli:[],stormo:false,dn:[],dA:7,dS:12,lp:0,hf:860*u,neb:0,velo:0,corde:0,giro:.14,inc:-.03,sole:[62,92],fine:true};
  V.dietro(c,v);V.davanti(c,v);return RI=cv}
V.cantina=function(cv,o){var W=cv.clientWidth,H=cv.clientHeight;if(!W||!H)return;var q=Math.min(W<821?2:1.5,devicePixelRatio||1),c=tela(cv,W,H,q),k=o.k,x=o.x,y=o.y,i,an=[1500,470,378,296,224,160],co=['#a81f30','#b12633','#ba2d38','#c3343d','#ca3841','#d13c44'];
  for(i=0;i<an.length;i++){c.fillStyle=co[i];if(!i){c.fillRect(0,0,W,H);continue}c.beginPath();c.arc(x,y+118*k,an[i]*k*1.12,0,TAU);c.fill()}
  c.save();c.translate(x,y);c.scale(k,k);P.grana=1.5/(k*q);
  function coppa(m){var p=new Path2D(),e=m||0;p.moveTo(-74+e,0);p.bezierCurveTo(-92+e,58,-114+e,108,-104+e,152);p.bezierCurveTo(-95+e,198,-50,232-e,-7,244-e);p.lineTo(7,244-e);p.bezierCurveTo(50,232-e,95-e,198,104-e,152);p.bezierCurveTo(114-e,108,92-e,58,74-e,0);p.closePath();return p}
  /* ombra e piede */
  c.fillStyle='rgba(70,6,22,.34)';c.beginPath();c.ellipse(16,382,104,10,0,0,TAU);c.fill();
  c.fillStyle='rgba(255,240,236,.3)';c.beginPath();c.ellipse(0,374,74,12,0,0,TAU);c.fill();c.strokeStyle='rgba(255,250,246,.85)';c.lineWidth=2;c.stroke();
  var st=new Path2D('M-7 243C-4 262 -4.6 300 -4.4 330C-4.6 352 -12 364 -30 369L30 369C12 364 4.6 352 4.4 330C4.6 300 4 262 7 243Z');c.fillStyle='rgba(255,236,232,.42)';c.fill(st);c.fillStyle='rgba(255,255,255,.7)';c.fillRect(1.2,256,1.8,86);
  c.fillStyle='rgba(255,226,222,.16)';c.fill(coppa());
  /* il vino */
  var liv=o.livello,yl=lerp(240,96,liv);var on=o.onda||0;if(liv>.01){c.save();c.clip(coppa(5));c.beginPath();c.moveTo(-130,yl-130*on);c.lineTo(130,yl+130*on);c.lineTo(130,300);c.lineTo(-130,300);c.clip();c.fillStyle='#6d1024';c.fillRect(-130,yl-30,260,240);c.save();c.translate(0,168);c.rotate(Math.PI);c.globalAlpha=.96;c.drawImage(riflesso(o,Math.min(2.5,Math.ceil(k*q*2)/2)),-108,-84,216,216);c.restore();
      c.globalCompositeOperation='multiply';c.fillStyle='#cf405c';c.fillRect(-130,yl-30,260,240);c.globalCompositeOperation='source-over';var g=coppa(5);P.sfuma(c,g,'#4c0a1d',-52,166,-108,184,0,.95,12);P.sfuma(c,g,'#4c0a1d',60,166,110,180,0,.85,12);P.sfuma(c,g,'#4c0a1d',0,206,0,246,0,.8,10);c.restore();
    /* il pelo del vino */
    var m=0;c.save();c.clip(coppa(5));var hw=110;(function(){var a=[[0,74],[50,90],[96,103],[130,107],[152,104],[190,86],[220,54],[240,14]];for(var j=0;j<a.length-1;j++)if(yl<=a[j+1][0]){var t=(yl-a[j][0])/(a[j+1][0]-a[j][0]);hw=lerp(a[j][1],a[j+1][1],t)-4.5;break}})();c.fillStyle='#96203a';c.beginPath();c.ellipse(0,yl,hw,Math.max(2,hw*.115),Math.atan(on),0,TAU);c.fill();c.strokeStyle='#ff9c8c';c.lineWidth=1.4;c.stroke();c.restore();
    }
  /* il vetro: contorno, orlo, riflessi */
  c.strokeStyle='rgba(255,248,244,.9)';c.lineWidth=2.4;c.stroke(coppa());c.fillStyle='rgba(255,240,236,.12)';c.beginPath();c.ellipse(0,0,74,9.5,0,0,TAU);c.fill();c.stroke();
  c.fillStyle='rgba(255,255,255,.82)';c.fill(new Path2D('M-80 40C-90 70 -99 100 -95 138C-93 156 -86 172 -78 182C-86 150 -88 118 -82 84C-80 68 -76 54 -72 42Z'));c.fillStyle='rgba(255,255,255,.55)';c.fill(new Path2D('M84 62C94 92 98 118 95 142C93 154 90 162 86 168C89 140 88 104 78 66Z'));
  c.restore();P.grana=1};

/* l'atterraggio: pieno giorno, prato verde, cesto a terra */
V.atterra=function(cv,o){var W=cv.clientWidth,H=cv.clientHeight;if(!W||!H)return;var q=Math.min(2,devicePixelRatio||1),c=tela(cv,W,H,q),tel=W<821,u=tel?H/360:H/430,sb=(tel?.86:1.04)*u,giu=(o.alto||0)*u,by=H-34*u,HY=by-40*sb,bx=tel?W*.62:W*.66,
  v={W:W,H:H,u:u,q:q,t:o.t||2.2,luce:1,HY:HY,c:40*sb,cam:0,as:.62*u,asMax:.62*u,asMin:.62*u,ax:tel?-6*u:W*.12,ay:HY+4*u,bx:bx-giu*.35,by:by-giu,bs:sb,bx0:bx,kS:.8,tel:tel,sx:40,kc:.9,kf:1,kn:1,kc2:u,fs:12,prato:true,fuoco:0,valvola:0,telo:o.telo,nome:o.nome,persone:o.persone,natale:false,regalo:false,saluta:o.persone===1,braccia:true,rot:0,veli:[],dn:[],dA:7,dS:14,lp:1,hf:0,neb:0,velo:0,corde:giu>1?0:1,giro:.12+giu*.0012,inc:.12,sole:[W*(tel?.16:.4),HY-250*u],fine:true};
  V.dietro(c,v);V.davanti(c,v)};

/* ================= il volo vero ================= */
V.scena=function(die,dav,o){
  var S={a:0,v:0,calore:.16,valvola:0,premuto:false,arrivato:false,telo:'tutti',nome:'GIULIA',persone:2,natale:o.natale,fermo:!!o.fermo},K=null,q=1,qs=1,W=0,H=0,somma=0,conta=0,vista=true,prec=0,t0=performance.now(),spinta=0,giro=0,xd=die.getContext('2d'),xa=dav.getContext('2d'),nf=0;
  function misura(){var m=o.misure();W=m.W;H=m.H;if(!qs||qs===1)qs=q=Math.min(W<821?2:1.5,devicePixelRatio||1);tele();K=V.inquadra(W,H,m.T,m.Z,m.vuoto,m.T2)}
  function tele(){[die,dav].forEach(function(c){c.width=Math.round(W*q);c.height=Math.round(H*q)})}
  function stato(t){return{q:qs,t:t,fuoco:S.calore,valvola:S.valvola,telo:S.telo,nome:S.nome,persone:S.persone,natale:S.natale,ondeggia:S.a>.012&&!S.fermo?Math.sin(t*1.1)*2.4*Math.min(1,S.a*8):0,rot:S.a>.012&&!S.fermo?Math.sin(t*.7)*.012+S.v*.02:0}}
  function disegna(t,solo){var v=V.vista(K,S.a,stato(t));if(!solo){xd.setTransform(q,0,0,q,0,0);V.dietro(xd,v)}xa.setTransform(q,0,0,q,0,0);xa.clearRect(0,0,W,H);V.davanti(xa,v)}
  /* il calore si accumula e il pallone risponde in ritardo, come quelli veri; se si lascia, scende piano */
  function passo(dt){if(S.scende){S.calore+=(.16-S.calore)*Math.min(1,dt*3);S.valvola*=Math.exp(-dt*9);S.v=-.5*Math.min(1,.25+S.a*2);S.a=Math.max(0,S.a+S.v*dt);if(!S.a){S.v=0;S.scende=false}return}var su=S.premuto||spinta>0;if(spinta>0)spinta-=dt;S.valvola+=((su?1:0)-S.valvola)*(1-Math.exp(-dt*(su?18:11)));
    S.calore+=((su?1:.16)-S.calore)*(1-Math.exp(-dt*(su?3.4:1.05)));
    var meta=S.arrivato?0:(S.calore-.43)*.36;S.v+=(meta-S.v)*(1-Math.exp(-dt*(meta>S.v?2.1:1.5)));
    if(!S.arrivato){S.a+=S.v*dt;if(S.a<=0){S.a=0;if(S.v<0)S.v=0}if(S.a>=1){S.a=1;S.v=0;S.arrivato=true;if(o.arrivo)o.arrivo()}}}
  function gira(ora){if(S.fermo)return;requestAnimationFrame(gira);if(!vista||document.hidden){prec=0;return}var dt=prec?Math.min(.12,(ora-prec)/1000):.016,mosso=S.premuto||spinta>0||S.valvola>.02||Math.abs(S.v)>.0005||S.calore>.2;
    /* telefono lento: si abbassa la definizione delle tele, non la fluidità */
    if(mosso&&prec){somma+=ora-prec;if(++conta===36){if(somma/conta>30&&q>1){q=Math.max(1,q-.5);tele()}somma=conta=0}}
    prec=ora;nf++;var a0=S.a;passo(dt);
    /* da fermi bastano la metà dei fotogrammi davanti e uno su sei dietro */
    if(mosso||S.a!==a0)disegna((ora-t0)/1000);else if(nf%2===0)disegna((ora-t0)/1000,nf%6!==0);if(o.quota)o.quota(S.a,S)}
  misura();
  var A={s:S,premi:function(){if(S.fermo){var p=[0,.5,1],i=0;while(i<2&&p[i]<=S.a+.01)i++;S.a=p[i];S.calore=.16;if(S.a===1&&!S.arrivato){S.arrivato=true;if(o.arrivo)o.arrivo()}disegna(1.7);if(o.quota)o.quota(S.a,S);return}S.premuto=true},lascia:function(){S.premuto=false},soffio:function(s){spinta=s},
    set:function(k,v){S[k]=v;if(S.fermo)disegna(1.7)},ricomincia:function(){S.arrivato=false;S.v=0;if(S.fermo){S.a=0;disegna(1.7);if(o.quota)o.quota(0,S)}else S.scende=true},misura:function(){misura();disegna((performance.now()-t0)/1000)},
    mostra:function(a,x){S.a=a;for(var k in x||{})S[k]=x[k];disegna(1.7);if(o.quota)o.quota(a,S)},
    /* i disegni si preparano prima del dito, uno alla volta */
    prepara:function(fatto){var c=document.createElement('canvas');c.width=c.height=2;var x=c.getContext('2d'),l=[.3,.5,.62,.72,.85,1],i=0;(function giro(){if(i>=l.length){if(fatto)fatto();return}var v=V.vista(K,l[i++],{q:qs,t:1,fuoco:.9,valvola:1,telo:S.telo,nome:S.nome,persone:1,natale:S.natale});V.dietro(x,v);V.davanti(x,v);setTimeout(giro,60)})()}};
  new IntersectionObserver(function(e){vista=e[0].isIntersecting}).observe(die);
  disegna(0);if(o.quota)o.quota(0,S);if(!S.fermo)requestAnimationFrame(gira);
  return A};
})();
