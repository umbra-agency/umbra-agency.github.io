/* Fusion Motor · il bambino e i mezzi, disegnati in centimetri: x verso destra, y verso l'alto, la terra a zero.
   Sono disegni nostri e generici: servono a far vedere le misure, non ritraggono i modelli in vendita. */
(function(){
'use strict';
var D=window.D={},TAU=Math.PI*2,MEM={};
function P(s){return MEM[s]||(MEM[s]=new Path2D(s))}                       /* ogni tracciato si prepara una volta sola */
function lim(v,a,z){return v<a?a:v>z?z:v}
function mix(a,z,t){return a+(z-a)*t}
D.mix=mix;D.lim=lim;

/* colori comuni: la vernice dei mezzi cambia con «v» */
var K={gomma:'#211c1a',gomma2:'#3a322e',nero:'#2a2421',nero2:'#1c1816',grigio:'#8e9296',grigio2:'#63676b',met:'#c9cccf',met2:'#9ba0a4',lume:'#eef0f1',bianco:'#fdfbf7',bianco2:'#dcd4c9',bianco3:'#c4baae',ar:'#f4761b',ar2:'#c94f08'};
D.K=K;

function pieno(c,p,col){c.fillStyle=col;c.fill(typeof p==='string'?P(p):p)}
function riga(c,p,col,w,cap){c.strokeStyle=col;c.lineWidth=w;c.lineCap=cap||'round';c.lineJoin='round';c.stroke(typeof p==='string'?P(p):p)}
/* un velo più scuro (o più chiaro) lungo il bordo opposto alla luce */
function velo(c,s,dx,dy,col){var k='v'+dx+'_'+dy+s,q=MEM[k];if(!q){q=MEM[k]=new Path2D('M-300 -300H500V500H-300Z');q.addPath(P(s),new DOMMatrix([1,0,0,1,dx,dy]))}
  c.save();c.clip(P(s));c.fillStyle=col;c.fill(q,'evenodd');c.restore()}
function tondo(c,x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
function anello(c,x,y,r,w,col){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.arc(x,y,r,0,TAU);c.stroke()}
/* capsula rastremata: serve per braccia, gambe, tubi */
function cap(c,x1,y1,r1,x2,y2,r2){var a=Math.atan2(y2-y1,x2-x1),d=Math.hypot(x2-x1,y2-y1)||.001,b=Math.acos(lim((r1-r2)/d,-1,1));
  c.beginPath();c.arc(x1,y1,r1,a+b,a-b+TAU);c.arc(x2,y2,r2,a-b,a+b);c.closePath()}
function capP(c,x1,y1,r1,x2,y2,r2,col){cap(c,x1,y1,r1,x2,y2,r2);c.fillStyle=col;c.fill()}
/* tubo a spessore variabile lungo una curva: punti [x,y,raggio] */
function tubo(pt,n){var q=[],i,j;function cr(a,b,d,e,t){var t2=t*t,t3=t2*t;return .5*((2*b)+(-a+d)*t+(2*a-5*b+4*d-e)*t2+(-a+3*b-3*d+e)*t3)}
  for(i=0;i<pt.length-1;i++){var a=pt[i-1]||pt[i],b=pt[i],d=pt[i+1],e=pt[i+2]||d;for(j=0;j<(n||9);j++){var t=j/(n||9);q.push([cr(a[0],b[0],d[0],e[0],t),cr(a[1],b[1],d[1],e[1],t),cr(a[2],b[2],d[2],e[2],t)])}}
  q.push(pt[pt.length-1]);var su=[],giu=[];q.forEach(function(p,k){var o=q[Math.max(0,k-1)],z=q[Math.min(q.length-1,k+1)],l=Math.hypot(z[0]-o[0],z[1]-o[1])||1,nx=-(z[1]-o[1])/l,ny=(z[0]-o[0])/l;su.push([p[0]+nx*p[2],p[1]+ny*p[2]]);giu.unshift([p[0]-nx*p[2],p[1]-ny*p[2]])});
  return{p:new Path2D('M'+su.concat(giu).map(function(v){return v[0].toFixed(2)+' '+v[1].toFixed(2)}).join('L')+'Z'),asse:q}}
function tuboC(c,nome,pt,col,ombra,luce){var t=MEM[nome];if(!t){t=MEM[nome]=tubo(pt);
    var lato=function(f,g){var su=[],giu=[],A=t.asse;A.forEach(function(p,i){var o=A[Math.max(0,i-1)],z=A[Math.min(A.length-1,i+1)],l=Math.hypot(z[0]-o[0],z[1]-o[1])||1,nx=-(z[1]-o[1])/l,ny=(z[0]-o[0])/l,h=nx*-.5+ny*.86,cx=p[0]+nx*p[2]*f*h,cy=p[1]+ny*p[2]*f*h,r=p[2]*g*(.25+.75*Math.abs(h));su.push([cx+nx*r,cy+ny*r]);giu.unshift([cx-nx*r,cy-ny*r])});
      return new Path2D('M'+su.concat(giu).map(function(v){return v[0].toFixed(2)+' '+v[1].toFixed(2)}).join('L')+'Z')};t.o=lato(-.62,.42);t.l=lato(.46,.15)}
  pieno(c,t.p,col);pieno(c,t.o,ombra);pieno(c,t.l,luce)}

/* ---- ruote: raggio esterno r, q = quanto del raggio è cerchio ---- */
function tasselli(n,f,b){var k='t'+n+'_'+f+'_'+b;if(MEM[k])return MEM[k];var s='',i,a,w=TAU/n;function p(r,a){return(Math.cos(a)*r).toFixed(4)+' '+(Math.sin(a)*r).toFixed(4)}
  for(i=0;i<n;i++){a=i*w;s+=(i?'L':'M')+p(f,a)+'L'+p(1,a+w*.12)+'A1 1 0 0 1 '+p(1,a+w*.6)+'L'+p(f,a+w*.72)+'A'+f+' '+f+' 0 0 1 '+p(f,a+w)}return MEM[k]=new Path2D(s+'Z'+(b?'M'+b+' 0A'+b+' '+b+' 0 1 0 '+(-b)+' 0A'+b+' '+b+' 0 1 0 '+b+' 0Z':''))}
function fianco(n,r1,r2){var k='f'+n+'_'+r1;if(MEM[k])return MEM[k];var s='',i,a,w=TAU/n;function p(r,a){return(Math.cos(a)*r).toFixed(4)+' '+(Math.sin(a)*r).toFixed(4)}
  for(i=0;i<n;i++){a=i*w;s+='M'+p(r1,a+w*.1)+'L'+p(r2,a+w*.02)+'L'+p(r2,a+w*.62)+'L'+p(r1,a+w*.54)+'Z'}return MEM[k]=new Path2D(s)}
D.ruotaMoto=function(c,x,y,r,q,giro,o){o=o||{};c.save();c.translate(x,y);c.scale(r,r);
  c.save();c.rotate(giro||0);
  c.fillStyle=o.gomma||K.gomma;c.fill(tasselli(34,.94,.85),'evenodd');                       /* il centro resta aperto: tra i raggi si vede il muro */
  c.fillStyle=o.gomma2||K.gomma2;c.fill(fianco(34,.86,.945));c.restore();
  anello(c,0,0,(q+.86)/2,.86-q,o.gomma||'#262019');
  c.strokeStyle='#ffffff1c';c.lineWidth=.03;c.beginPath();c.arc(0,0,.8,1.9,3.5);c.stroke();
  c.save();c.rotate(giro||0);
  if(o.dietro)anello(c,0,0,.34,.075,o.dietro);
  /* raggi incrociati */
  c.lineWidth=.017;c.strokeStyle=o.raggi||'#d9dcde';c.beginPath();for(var i=0;i<32;i++){var a=i/32*TAU,s=i%2?1:-1,m=(i>>1)%2?.62:.4;c.moveTo(Math.cos(a+s*m)*.12,Math.sin(a+s*m)*.12);c.lineTo(Math.cos(a)*(q+.01),Math.sin(a)*(q+.01))}c.stroke();
  c.restore();
  anello(c,0,0,q-.012,.062,o.cerchio||'#b9bdc0');anello(c,0,0,q+.012,.02,'#00000055');
  c.strokeStyle='#ffffffb8';c.lineWidth=.022;c.beginPath();c.arc(0,0,q-.022,1.75,3.6);c.stroke();
  if(o.disco){c.save();c.rotate(giro||0);anello(c,0,0,.31,.085,'#aeb3b7');c.fillStyle='#4b4744';c.beginPath();for(i=0;i<14;i++){a=i/14*TAU;c.moveTo(Math.cos(a)*.31+.016,Math.sin(a)*.31);c.arc(Math.cos(a)*.31,Math.sin(a)*.31,.016,0,TAU)}c.fill();
    c.strokeStyle='#8b9094';c.lineWidth=.045;c.beginPath();for(i=0;i<4;i++){a=i/4*TAU+.4;c.moveTo(Math.cos(a)*.1,Math.sin(a)*.1);c.lineTo(Math.cos(a+.25)*.28,Math.sin(a+.25)*.28)}c.stroke();c.restore()}
  tondo(c,0,0,.135,'#6f7478');tondo(c,-.012,.014,.105,'#c5c9cc');tondo(c,0,0,.045,'#3a3532');
  c.restore()};
D.ruotaQuad=function(c,x,y,r,q,giro,o){o=o||{};c.save();c.translate(x,y);c.scale(r,r);
  c.save();c.rotate(giro||0);c.fillStyle=o.gomma||K.gomma;c.fill(tasselli(22,.92));c.fillStyle=o.gomma2||K.gomma2;c.fill(fianco(22,.8,.925));c.restore();
  if(o.lontana){c.restore();return}
  anello(c,0,0,(q+.8)/2,.8-q,'#262019');
  anello(c,0,0,.665,.018,'#ffffff14');c.strokeStyle='#ffffff24';c.lineWidth=.05;c.beginPath();c.arc(0,0,.71,1.85,3.4);c.stroke();
  tondo(c,0,0,q+.03,'#14110f');tondo(c,0,0,q,'#c9cdd0');
  c.save();c.beginPath();c.arc(0,0,q,0,TAU);c.clip();tondo(c,.05,-.06,q*.96,'#a4a9ad');tondo(c,-.02,.025,q*.9,'#dfe2e4');c.restore();
  c.save();c.rotate(giro||0);c.fillStyle='#3b3633';for(var i=0;i<5;i++){c.save();c.rotate(i/5*TAU);c.beginPath();c.moveTo(q*.42,-q*.13);c.lineTo(q*.8,-q*.24);c.arc(0,0,q*.835,-.29,.29);c.lineTo(q*.42,q*.13);c.closePath();c.fill();c.restore()}
  tondo(c,0,0,q*.34,'#8d9296');tondo(c,-.008,.01,q*.28,'#e6e8ea');for(i=0;i<4;i++){var a=i/4*TAU+.4;tondo(c,Math.cos(a)*q*.18,Math.sin(a)*q*.18,q*.055,'#5d6266')}tondo(c,0,0,q*.07,'#3b3633');c.restore();
  c.restore()};

/* il numero sulle tabelle: è l'altezza, scritta diritta anche se il foglio è capovolto */
D.numero=function(c,n,x,y,h,rot,col,larg){if(!n)return;c.save();c.translate(x,y);c.rotate(rot||0);c.scale(1,-1);c.font='900 '+h*1.36+'px Any,"Arial Black",sans-serif';c.textAlign='center';c.textBaseline='alphabetic';c.fillStyle=col;
  var w=c.measureText(n).width;if(larg)c.scale(Math.min(1.1,larg/w),1);c.fillText(n,0,h/2);c.restore()};

var TG={quad:[85,58.4,10.4,.36,21],moto:[16.6,58.2,10.6,-.2,23]};
D.targa=function(c,m,st){var t=m.quad?TG.quad:TG.moto;c.save();c.translate(0,m.dz-st.molla);c.scale(m.k,m.k);D.numero(c,st.num,t[0],t[1],t[2],t[3],K.nero,t[4]);c.restore()};
function molla(c,x1,y1,x2,y2,r,col,n){var a=Math.atan2(y2-y1,x2-x1),l=Math.hypot(x2-x1,y2-y1),i;c.save();c.translate(x1,y1);c.rotate(a);capP(c,0,0,r*.42,l,0,r*.42,K.grigio2);c.strokeStyle=col;c.lineWidth=r*.62;c.lineCap='round';c.beginPath();for(i=0;i<n;i++){var u=l*(.14+.72*i/(n-1));c.moveTo(u-r*.35,-r);c.lineTo(u+r*.35,r)}c.stroke();tondo(c,0,0,r*.75,K.met2);tondo(c,l,0,r*.75,K.met2);c.restore()}

/* ================= QUAD ================= */
var Q={
 paraf:'M118 53C120 59 114 65 105 68L86 76C79 78.5 72 77 68 73.5L60 63C62 57 65.5 51 66 45L61 31C66 29 71 32 74 37.5C78 45.5 86 49 95.5 49C105 49 111 48 118 53Z',
 paraf2:'M112 63L86 76C79 78.5 72 77 68 73.5L64.5 69C74 70 84 68 92 63.5C99 59.6 108 57 118.4 55.4C118.4 58.6 116 61.4 112 63Z',
 parar:'M31 51L25 61C15 65 1 67 -13 68.5L-30 66C-29 60 -25 55.5 -18.5 52.5C-12 49.5 -6 48.6 0 48.6C9 48.6 17 45 21 38L26.5 28.5C31.5 33 34 43 31 51Z',
 parar2:'M31 51L25 61C15 65 1 67 -13 68.5L-30 66C-29.6 63.4 -28.6 61 -27 59C-12 61 6 59 17 54C23 51 27 46.6 29.6 38.4C31.6 42.6 32.4 47 31 51Z',
 sella:'M66 75C55 73.4 46 65 35 64.6C23 64.4 13 70 1 72.6L-13 74.4C-17 74.4 -17.6 70 -14.6 68.4C2 66.4 18 62 27 57L49 57C56 59.6 62 66 68 73.5Z',
 fianc:'M68 73.5C62 71 56 66 52 61L47 57L50 47C55 44 61 43.4 66 45C65.4 51 62 57 60 63Z',
 carter:'M33 25C31 32 33 40 39 43L56 44C62 43 66 37 65.6 31C65 26 61 22.6 55 22.6L40 22.6C36.6 22.6 34 23.4 33 25Z',
 batt:'M33 27C33 24.6 34.6 23 37 23L60 23C62.6 23 64.4 24.6 64.6 27L66 45C62 51 58 55 53 57L36 57C33.6 57 32 55.6 32 53Z',
 faro:'M116.6 56.4C115.6 60 112 62.8 107 64.8L99.6 67.8C100.6 63.6 104 60 109 58.2C111.6 57.2 114 56.6 116.6 56.4Z'
};
D.quadDietro=function(c,m,st){var k=m.k;
  /* le ruote dall'altra parte: appena spostate, più scure */
  D.ruotaQuad(c,m.wb+3.4*k,m.r+1.2*k,m.r*.97,m.q,st.giro,{lontana:1,gomma:'#191513',gomma2:'#2b2421'});D.ruotaQuad(c,3.4*k,m.r+1.2*k,m.r*.97,m.q,st.giro,{lontana:1,gomma:'#191513',gomma2:'#2b2421'});
  c.save();c.translate(0,m.dz-st.molla);c.scale(k,k);
  /* manubrio lontano */
  riga(c,'M72 91C76 95 72 97 66 96.4','#3a3431',2);riga(c,'M67 96.6L60 95.4','#1c1816',3.4);
  c.restore()};
D.quad=function(c,m,st){var k=m.k,v=m.v;
  c.save();c.translate(0,m.dz-st.molla);c.scale(k,k);
  /* telaio, bracci, ammortizzatori */
  riga(c,'M74 60L67 24L35 24L29 44L20 60',K.nero2,3);riga(c,'M35 24L46 52L66 50',K.nero2,2.4);
  c.restore();
  var ay=m.r-m.dz+st.molla;                                           /* i mozzi restano a terra, il corpo si abbassa */
  c.save();c.translate(0,m.dz-st.molla);c.scale(k,k);ay/=k;
  riga(c,new Path2D('M73 27L95 '+(ay-1)),K.nero,2.8);riga(c,new Path2D('M76 35L94 '+(ay+3)),K.nero,2.4);
  molla(c,89,ay+5,80,53,2.7,v.molla,7);
  var br=new Path2D('M36 31L36 24L3 '+(ay-3)+'L-4 '+(ay-3)+'L-4 '+(ay+3)+'L4 '+(ay+3)+'Z');pieno(c,br,K.met2);riga(c,new Path2D('M35 30L3 '+(ay+2.4)),K.lume,.7);
  molla(c,14,ay+5,27,55,2.5,v.molla,7);
  if(m.el){pieno(c,Q.batt,'#4a423d');velo(c,Q.batt,-1.6,2,'#332c28');[30,34.5,39,43.5].forEach(function(y){riga(c,'M37 '+y+'H61','#5e5550',1)});
    pieno(c,'M52 54L42.6 41H48L45.4 29L56.4 43.4H50.6Z',v.b);
    tondo(c,24,28,8.6,K.grigio2);tondo(c,23.4,28.8,7.2,K.met);for(var i=0;i<12;i++){var a=i/12*TAU;riga(c,new Path2D('M'+(23.4+Math.cos(a)*3.4)+' '+(28.8+Math.sin(a)*3.4)+'L'+(23.4+Math.cos(a)*6.4)+' '+(28.8+Math.sin(a)*6.4)),K.grigio,.7)}tondo(c,23.4,28.8,2.6,K.grigio2);
    riga(c,'M28 34C31 39 34 38 36 44',v.b,1.7)}
  else{tuboC(c,'q_sc',[[66,40,2],[71,36,2],[68,28,2],[56,24.6,2],[38,27,2],[27,38,2],[18,46,2]],K.met,'#7f8488','#ffffff');
    pieno(c,Q.carter,K.grigio);velo(c,Q.carter,-1.4,1.8,K.grigio2);
    for(i=0;i<6;i++)riga(c,'M'+(55+i*2.3)+' '+(42+i*.5)+'L'+(53.4+i*2.3)+' '+(52+i*.5),i%2?'#6d7175':'#b3b7ba',1.6,'butt');
    tondo(c,45,33,8.4,K.grigio2);tondo(c,44.6,33.6,7.4,K.met);anello(c,44.6,33.6,5,.7,K.grigio);tondo(c,44.6,33.6,2.2,K.grigio2);tondo(c,58,31,4.6,K.grigio2);tondo(c,57.7,31.4,3.8,'#b5b9bc');
    for(i=0;i<6;i++){a=i/6*TAU;tondo(c,44.6+Math.cos(a)*6.3,33.6+Math.sin(a)*6.3,.55,K.grigio2)}}
  c.restore();
  /* il paraurti sta in mezzo, la ruota gli passa davanti */
  c.save();c.translate(0,m.dz-st.molla);c.scale(k,k);riga(c,'M84 29L114 31C122 32 124 38 122.6 46L118 55',K.nero,2.8);riga(c,'M113.6 32L115.4 45.4L122 45.4',K.nero,2.2);riga(c,'M116 32.4C120.4 33.6 122 38 121.4 43','#6a605a',.8);c.restore();
  /* ruote vicine */
  D.ruotaQuad(c,0,m.r,m.r,m.q,st.giro);D.ruotaQuad(c,m.wb,m.r,m.r,m.q,st.giro);
  c.save();c.translate(0,m.dz-st.molla);c.scale(k,k);
  /* marmitta che spunta dietro */
  if(!m.el){pieno(c,'M-2 53L-19 56.4C-21 56.6 -22 55 -22 53C-22 50.6 -21 49 -19 48.8L-2 47Z',K.met);velo(c,'M-2 53L-19 56.4C-21 56.6 -22 55 -22 53C-22 50.6 -21 49 -19 48.8L-2 47Z',0,2,K.met2);riga(c,'M-19.6 55.6L-19.6 49.6',K.nero,1.6)}
  /* paraurti e maniglione */
  riga(c,'M-16 63C-27 62 -33.6 58.6 -34 52.4C-34.2 47.4 -29 46.4 -20 48.4',K.nero,2.4);riga(c,'M-30 58.4C-32 56.6 -33 54.6 -33 52.4','#6a605a',.7);
  /* sella */
  pieno(c,Q.sella,K.nero);velo(c,Q.sella,0,-1.6,'#4c433e');velo(c,Q.sella,0,2.6,K.nero2);riga(c,'M49 60.6C38 58.6 28 62 16 66.6','#ffffff26',.7);
  /* plastiche */
  pieno(c,Q.fianc,v.b);velo(c,Q.fianc,-2,2,v.b2);
  pieno(c,Q.parar,v.a);velo(c,Q.parar,-1.4,2.6,v.a2);pieno(c,Q.parar2,v.a);riga(c,'M-27 59C-12 61 6 59 17 54C23 51 27 46.6 29.6 38.4',v.a3,.7);
  pieno(c,'M8 62.6L-8 65.2L-13 61.6L3 60.4Z',v.b);pieno(c,'M12.4 61.8L16.6 60.4L10 58.8L6 60.2Z',K.nero);
  pieno(c,Q.paraf,v.a);velo(c,Q.paraf,-1.6,2.8,v.a2);pieno(c,Q.paraf2,v.a);riga(c,'M64.5 69C74 70 84 68 92 63.5C99 59.6 108 57 118.4 55.4',v.a3,.7);
  pieno(c,'M66.6 47.6L62.6 34C66 33.6 69 36 71 40C73 44 76 47.6 80 50C75 51 70 50 66.6 47.6Z',v.b);
  pieno(c,Q.faro,'#fff3c9');velo(c,Q.faro,-1.4,1.2,'#f0cf7a');riga(c,Q.faro,K.nero,1);
  tondo(c,-28.6,63,1.7,'#d5261a');
  D.numero(c,st.num,TG.quad[0],TG.quad[1],TG.quad[2],TG.quad[3],K.nero,TG.quad[4]);
  /* pedana e paratacco */
  pieno(c,'M27 24L69 24L72 28L70 20.6C69.6 19.4 68.8 19 67.6 19L28.6 19C27 19 26 20 26 21.4Z',K.nero);riga(c,'M29 22.6H67','#6b615b',1.1);for(i=0;i<9;i++)riga(c,'M'+(31+i*4.2)+' 24V25.2',K.met2,1.3,'butt');
  riga(c,'M58 26L66 28.6',K.met,1.6);
  /* piantone, manubrio, tabella */
  riga(c,'M76.6 75L71 89',K.nero2,3.2);var cu='M78 74.6L88.6 77C88 83 86 89 82.4 94.6C81.6 96 80 96.2 78.8 95.2L73.4 90.6Z';pieno(c,cu,v.a);velo(c,cu,-1.6,1.6,v.a2);pieno(c,'M80.6 80L85.6 81.2C84.8 85.4 83.4 89.2 81.2 92.4L77 88.8Z',K.nero);
  riga(c,'M71 88C73.4 93 70.4 95.4 64 94.6',K.met2,2.3);tondo(c,71.6,91.6,2.9,K.nero2);tondo(c,71.2,92.2,1.6,'#57504b');
  c.restore()};
/* quello che sta davanti alla mano: la manopola e la leva */
D.quadManopola=function(c,m,st){c.save();c.translate(0,m.dz-st.molla);c.scale(m.k,m.k);riga(c,'M65.6 94.8L57 93.4',K.nero2,3.6);riga(c,'M66 92.6L58.6 90.2',K.met,1);c.restore()};
D.quadPunti=function(m){var k=m.k;return{sella:[31*k,64.6*k+m.dz],mano:[61*k,94*k+m.dz],piede:[49*k,25.2*k+m.dz],dietro:-32*k,davanti:123*k}};

/* ================= MINICROSS E PIT BIKE ================= */
var M={
 coda:'M16 70C4 73 -8 76 -19 79.6L-32 83.4C-34.6 84 -35 81 -32.6 79.8C-23 75 -14 70 -7 65.4C0 61.8 8 60.6 17 61.4L26 66Z',
 coda2:'M16 70C4 73 -8 76 -19 79.6L-32 83.4C-33.6 83.8 -34.4 82.8 -34.2 81.7C-24 78.6 -13 74.8 -4 71.4C4 68.6 13 67 24 66.4Z',
 lato:'M37 62C27 65 15 69 5 70C0 69.6 -2.6 67 -3.6 63.6L1 54.6C8 49 18 46 28 45L37 48.6Z',
 sella:'M71 83C62 81.4 54 74.4 46 71C34 67.6 20 71.4 4 75.6L-5 77.4C-8.4 77.2 -8.4 73.8 -5 72.6C8 69.4 22 65.2 36 62.8L52 63.6C60 67.6 67 74 74 79.4Z',
 serb:'M80 83.4C74 86.4 66 84.6 60 79.4L48 67.4L45.6 61C52 55 58 49 64.6 45L72 42.4C77.4 46 83 56 88.6 69.6L90.4 76.6C88.4 80.4 84.6 83 80 83.4Z',
 serb2:'M88.6 69.6L90.4 76.6C88.4 80.4 84.6 83 80 83.4C74 86.4 66 84.6 60 79.4L56 75.4C66 76 76 72.4 82.6 56.6C84.8 60.6 86.8 65 88.6 69.6Z',
 paraf:'M69 57.6C75 63.4 84 67 94.6 67C108.6 67 122.6 61.6 135.4 53.4C137.6 52 137 49.8 134.4 50.4C122 55.4 108.6 59.4 96.6 59.4C88 59.4 80.4 56.4 74 52.4C70.6 51 67.4 55 69 57.6Z',
 paraf2:'M69 57.6C75 63.4 84 67 94.6 67C108.6 67 122.6 61.6 135.4 53.4C136.4 52.8 136.8 52 136.7 51.3C124 57.6 110 62.6 96 62.6C86 62.6 77 59.4 69.4 53.8C68.4 55 68.2 56.6 69 57.6Z',
 carter4:'M39 24C36 31 37 38.4 43.6 41.6L60 43C64.4 41 66.6 36 65.6 30C64.6 24.6 60.6 21.4 54 21.4L44 21.4C41.4 21.4 39.8 22 39 24Z',
 carter2:'M36 24C33.6 30 34.6 37 40 40.4L56 41C61 40.4 63.4 36 63 30.6C62.4 25 58.6 21.6 53 21.6L42 21.6C38.6 21.6 36.8 22 36 24Z',
 batt:'M43 27C43 24.6 44.6 23 47 23L64 23C67 23 69 24.4 70.4 27L77 40C77.6 41.6 77.4 43 76 44L62 56L46 58C43.6 58 42.4 56.6 42.4 54Z'
};
/* k: grandezza · rp, ra: raggio ruota dietro e davanti · qp, qa: cerchio · dz: quanto si abbassa la sella */
D.motoDietro=function(c,m,st){var k=m.k;c.save();c.translate(0,m.dz-st.molla);c.scale(k,k);
  riga(c,'M74 88C78 94.6 76 98.4 70 98.4','#3a3431',2.1);riga(c,'M70.6 98.6L63 97.4','#1c1816',3.5);c.restore()};
D.moto=function(c,m,st){var k=m.k,v=m.v,i,a,B=m.dz-st.molla;
  var fx=m.wb,fy=m.ra,tx=75*k,ty=85*k+B,ux=tx-fx,uy=ty-fy;                /* la forcella va dal mozzo alla piastra */
  function su(t,o){var l=Math.hypot(ux,uy),nx=-uy/l,ny=ux/l;return[fx+ux*t+nx*(o||0)*k,fy+uy*t+ny*(o||0)*k]}
  function lin(t1,t2,o,w,col,cp){var p=su(t1,o),q=su(t2,o);riga(c,new Path2D('M'+p[0]+' '+p[1]+'L'+q[0]+' '+q[1]),col,w*k,cp)}
  /* ruote */
  D.ruotaMoto(c,0,m.rp,m.rp,m.qp,st.giro,{disco:1});D.ruotaMoto(c,m.wb,m.ra,m.ra,m.qa,st.giro*m.rp/m.ra,{dietro:'#8b8f92'});
  c.save();c.translate(0,B);c.scale(k,k);var ay=(m.rp-B)/k;
  /* telaio e ammortizzatore */
  riga(c,'M79 78L45 40L40 26L60 22L72 32L81 68',K.nero2,3.6);riga(c,'M50 64L6 66L38 40',K.nero2,2.6);riga(c,'M78.4 77L46 41','#5a514c',.8);
  molla(c,33,36,42,60,3,v.molla,8);
  /* forcellone */
  var fo='M46 41L45.4 31L6 '+(ay-3.4).toFixed(2)+'L-6 '+(ay-3.4).toFixed(2)+'L-6 '+(ay+3).toFixed(2)+'L6 '+(ay+3.6).toFixed(2)+'Z',pf=new Path2D(fo);pieno(c,pf,K.met2);c.save();c.clip(pf);riga(c,new Path2D('M46 40L6 '+(ay+2.6)+'L-8 '+(ay+2)),K.lume,2.4);c.restore();
  tondo(c,0,ay,2.8,K.grigio2);tondo(c,0,ay,1.5,K.lume);tondo(c,43.6,35.4,3,K.grigio2);tondo(c,43.6,35.4,1.5,K.met);
  /* motore */
  if(m.el){pieno(c,M.batt,'#4a423d');velo(c,M.batt,-1.6,2,'#332c28');[30,35,40,45].forEach(function(y){riga(c,'M49 '+y+'H'+(64+(y-30)*.42),'#5e5550',1.1)});
    pieno(c,'M61.6 53L52 40.6H57.4L54.6 28.6L65.8 43H60Z',v.b);
    tondo(c,42,30.6,9,K.grigio2);tondo(c,41.4,31.4,7.7,K.met);for(i=0;i<12;i++){a=i/12*TAU;riga(c,new Path2D('M'+(41.4+Math.cos(a)*3.6)+' '+(31.4+Math.sin(a)*3.6)+'L'+(41.4+Math.cos(a)*6.8)+' '+(31.4+Math.sin(a)*6.8)),K.grigio,.8)}tondo(c,41.4,31.4,2.7,K.grigio2);
    riga(c,'M44 39C44 46 40 48 43 54',v.b,1.8)}
  else if(m.due){/* due tempi: cilindro in piedi e marmitta a pancia */
    tuboC(c,'m_2t',[[62,45,1.9],[71,45,2.7],[80,40.6,4.4],[81,29.6,5.6],[70,20.6,5.8],[56,17.6,4.6],[43,20.4,3],[34,30,2],[26,41,1.9]],K.met,'#7f8488','#ffffff');
    pieno(c,'M32 41.4L-9 52C-11.4 52.6 -12.6 54.6 -12.4 57C-12.2 59.4 -10.4 60.6 -8 60L30 50Z',K.met);velo(c,'M32 41.4L-9 52C-11.4 52.6 -12.6 54.6 -12.4 57C-12.2 59.4 -10.4 60.6 -8 60L30 50Z',-.8,3,K.met2);riga(c,'M-8.6 53L-7 59.4',K.nero,2.2);
    c.save();c.translate(55,40);c.rotate(-.2);for(i=0;i<7;i++)riga(c,'M-8 '+(2+i*2.5)+'H8',i%2?'#7b7f83':'#c3c6c9',1.7,'butt');pieno(c,'M-6.4 19L6.4 19L4.4 24L-4.4 24Z',K.grigio);riga(c,'M0 24V28',K.lume,1.2);riga(c,'M0 27.4C-2 31 -6 31 -10 30','#1c1816',1);c.restore();
    pieno(c,M.carter2,K.grigio);velo(c,M.carter2,-1.4,1.8,K.grigio2);tondo(c,46,31,8.2,K.grigio2);tondo(c,45.6,31.6,7.2,K.met);anello(c,45.6,31.6,4.8,.7,K.grigio);tondo(c,45.6,31.6,2.1,K.grigio2);for(i=0;i<5;i++){a=i/5*TAU+.3;tondo(c,45.6+Math.cos(a)*6.1,31.6+Math.sin(a)*6.1,.55,K.grigio2)}}
  else{/* quattro tempi: cilindro sdraiato in avanti */
    tuboC(c,'m_4t',[[76,33,1.8],[83,30,2],[87,36,2],[82,43,2],[70,45.4,2],[56,44.4,2],[42,46,2.1],[31,49,2.3]],K.met,'#7f8488','#ffffff');
    pieno(c,M.carter4,K.grigio);velo(c,M.carter4,-1.4,1.8,K.grigio2);
    c.save();c.translate(61,34);c.rotate(.14);for(i=0;i<6;i++)riga(c,'M'+(2+i*2.3)+' -7.6V7.6',i%2?'#7b7f83':'#c3c6c9',1.6,'butt');pieno(c,'M15 -7L20 -5.6C21.4 -5 21.8 -4 21.8 -2.6V3.4C21.8 5 21.2 6 20 6.4L15 7.4Z',K.met2);tondo(c,18.6,.4,2.4,K.grigio2);c.restore();
    tondo(c,49.4,31.6,8.9,K.grigio2);tondo(c,49,32.2,7.9,K.met);anello(c,49,32.2,5.3,.7,K.grigio);tondo(c,49,32.2,2.3,K.grigio2);tondo(c,60.4,29.6,4.6,K.grigio2);tondo(c,60.1,30,3.8,'#b5b9bc');for(i=0;i<6;i++){a=i/6*TAU;tondo(c,49+Math.cos(a)*6.7,32.2+Math.sin(a)*6.7,.55,K.grigio2)}
    riga(c,'M43 34L36.6 50.6L41 53',K.met2,1.7);
    var ma='M33 44.4L-10 54.4C-12.6 55 -13.8 57.6 -13.6 60.4C-13.4 63 -11.6 64.6 -9 64L31 55Z';pieno(c,ma,K.met);velo(c,ma,-.8,3.4,K.met2);riga(c,'M-9.8 55.6L-8 63.2',K.nero,2.4);riga(c,'M26.6 47.4L25.4 55.2',K.nero,1.2)}
  /* pedana */
  riga(c,'M46 27L58 24.6L60.6 26.4',K.met2,1.4);
  /* plastiche */
  pieno(c,M.coda,v.a);velo(c,M.coda,-1,2.4,v.a2);pieno(c,M.coda2,v.a);
  pieno(c,M.lato,v.a);velo(c,M.lato,-1.6,2.2,v.a2);D.numero(c,st.num,TG.moto[0],TG.moto[1],TG.moto[2],TG.moto[3],K.nero,TG.moto[4]);
  pieno(c,M.sella,K.nero);velo(c,M.sella,0,-1.5,'#4c433e');velo(c,M.sella,0,2.4,K.nero2);
  c.restore();
  /* forcella: stelo chiaro sotto, fodero scuro sopra, paramolla bianco davanti */
  lin(0,.62,0,3.3,K.met);lin(.02,.6,.9,.8,'#ffffff');lin(.46,1.05,0,5.4,K.nero);lin(.47,1.04,1.3,1,'#6a605a');
  c.save();c.translate(0,B);c.scale(k,k);
  pieno(c,M.serb,v.b);velo(c,M.serb,-1.8,2.6,v.b2);pieno(c,M.serb2,v.a);velo(c,M.serb2,-1.2,1.6,v.a2);riga(c,'M56 75.4C66 76 76 72.4 82.6 56.6',v.a3,.6);pieno(c,'M58 57.6L69 49.6L72.4 53.4L62.6 61.6Z',K.nero);
  tondo(c,70.6,84.6,2.4,K.nero2);
  pieno(c,M.paraf,v.a);velo(c,M.paraf,0,3,v.a2);pieno(c,M.paraf2,v.a);
  c.restore();
  lin(.46,.66,0,5.4,K.nero);lin(.47,.66,1.3,1,'#6a605a');
  var g1=su(.02,-2.8),g2=su(.42,-3.2),g3=su(.44,-.6),g4=su(.02,-.2);pieno(c,new Path2D('M'+g1+'L'+g2+'L'+g3+'L'+g4+'Z'),v.a);var w1=su(.03,-2.6),w2=su(.42,-3);riga(c,new Path2D('M'+w1+'L'+w2),v.a3,.6*k);
  tondo(c,fx,fy,3.6*k,K.grigio2);tondo(c,fx,fy,2*k,K.lume);
  c.save();c.translate(0,B);c.scale(k,k);
  riga(c,'M70.6 84.4L80.4 88.4',K.grigio2,3);riga(c,'M76.6 71.6L86 75.6',K.grigio2,3);
  /* tabella davanti e manubrio */
  pieno(c,'M81 96.4L85 95.4L92.6 78.6L87.6 77.2C84 82 80.6 89 81 96.4Z',v.a);velo(c,'M81 96.4L85 95.4L92.6 78.6L87.6 77.2C84 82 80.6 89 81 96.4Z',-1.4,.8,v.a2);
  riga(c,'M75 88C77.4 93.6 74.4 96.8 68 96.4',K.met2,2.4);tondo(c,76,93,2.8,K.nero2);tondo(c,75.6,93.6,1.5,'#57504b');
  c.restore()};
D.motoManopola=function(c,m,st){c.save();c.translate(0,m.dz-st.molla);c.scale(m.k,m.k);riga(c,'M69.4 96.6L60.6 95.2',K.nero2,3.7);riga(c,'M70 94.4L62 91.6',K.met,1);c.restore()};
D.motoPedana=function(c,m,st){c.save();c.translate(0,m.dz-st.molla);c.scale(m.k,m.k);pieno(c,'M36 24.4H47V27.6H36Z',K.nero2);for(var i=0;i<4;i++)riga(c,'M'+(37.6+i*2.6)+' 27.6V28.6',K.met2,1.2,'butt');c.restore()};
D.motoPunti=function(m){var k=m.k;return{sella:[31*k,68.6*k+m.dz],mano:[64.6*k,96*k+m.dz],piede:[42*k,28.6*k+m.dz],dietro:-35*k,davanti:Math.max(137*k,m.wb+m.ra)}};

/* ================= IL BAMBINO ================= */
/* misure in centimetri a partire dall'altezza: da piccoli la testa pesa di più, crescendo si allungano gambe e braccia */
D.corpo=function(H){var u=lim((H-90)/100,0,1),hh=mix(19.4,23.2,u),T=H*(.27+.062*Math.pow(u,.7));
  return{H:H,u:u,hh:hh,R:hh/2,busto:T,collo:H*.505-hh-T,cav:H*.045,stinco:H*.225,coscia:H*.225,anca:H*.495,braccio:H*mix(.158,.172,u),avam:H*mix(.142,.15,u),
    rC:H*mix(.066,.052,u),rG:H*mix(.047,.04,u),rS:H*mix(.05,.045,u),rK:H*mix(.04,.036,u),petto:H*mix(.078,.066,u),vita:H*mix(.07,.057,u),rSp:H*mix(.047,.04,u),rGo:H*mix(.037,.031,u),rP:H*mix(.03,.025,u),piede:H*mix(.176,.166,u)}};
/* due segmenti e un giunto: dove sta il ginocchio, dove sta il gomito */
function giunto(ax,ay,bx,by,l1,l2,verso){var dx=bx-ax,dy=by-ay,d=Math.hypot(dx,dy)||.001,m=l1+l2-.01;if(d>m){bx=ax+dx/d*m;by=ay+dy/d*m;d=m;dx=bx-ax;dy=by-ay}
  var a=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-a*a));return{x:ax+dx/d*a-dy/d*h*verso,y:ay+dy/d*a+dx/d*h*verso,bx:bx,by:by}}
D.giunto=giunto;
D.TUTE=[
 {n:'blu',a:'#2b5bdc',a2:'#1b3f9f',a3:'#5f8af2',p:'#212a4a',p2:'#141a31',b:'#ffffff',lente:'#ffc928',lente2:'#f08a1c',guanto:'#151a2c'},
 {n:'giallo',a:'#ffc928',a2:'#dc9c0a',a3:'#ffe07f',p:'#2f2a27',p2:'#1d1917',b:'#ffffff',lente:'#8fd4ff',lente2:'#2f7fd0',guanto:'#1d1917',coda:'#fdfbf7'},
 {n:'verde',a:'#2fae5b',a2:'#1b7f3e',a3:'#6fd592',p:'#25302a',p2:'#161e19',b:'#ffffff',lente:'#ffc928',lente2:'#f08a1c',guanto:'#161e19'},
 {n:'fucsia',a:'#e23b86',a2:'#ad1f5e',a3:'#ff80b5',p:'#352735',p2:'#211721',b:'#ffffff',lente:'#8fe0ff',lente2:'#3a7fe0',guanto:'#211721',coda:'#fdfbf7'}];

function stivale(c,B,ax,ay,kx,ky,a,t,lont){var H=B.H,s=H/118,an=Math.atan2(ky-ay,kx-ax)-Math.PI/2,bi=lont?'#d3cbc0':'#fdfbf7',bi2=lont?'#a99f93':'#cfc6ba',ne=lont?'#1a1512':'#241f1c';
  /* gambale */
  c.save();c.translate(ax,ay);c.rotate(an);c.scale(s,s);var g='M-5 -1.6C-6 5 -6.4 11 -6 17.6L5.6 17.6C6.6 11 6 5 5.4 0C4.4 -4 -4 -4.6 -5 -1.6Z';pieno(c,g,bi);velo(c,g,1.8,0,bi2);
  pieno(c,'M5.6 17.6C6.4 12.6 6.2 7.6 5.6 3L2.6 4L2.8 17.6Z',t.a);riga(c,'M-5.6 11.6L4.8 12.6',ne,1.5,'butt');riga(c,'M-5.4 5.6L4.8 6.6',ne,1.5,'butt');pieno(c,'M-1.6 10.6H1.4V13.8H-1.6Z',K.met);pieno(c,'M-1.6 4.6H1.4V7.8H-1.6Z',K.met);c.restore();
  /* piede: la suola sta «cav» sotto la caviglia */
  c.save();c.translate(ax,ay);c.rotate(a);c.scale(s,s);var y0=-B.cav/s,l=B.piede/s;
  var f='M-6 '+(y0+1.6)+'C-6.6 '+(y0+5)+' -5.4 1.6 -4 2.2L4.4 2.2C6.4 0 '+(l*.5)+' -.6 '+(l*.62)+' '+(y0+3.8)+'C'+(l*.7)+' '+(y0+2.6)+' '+(l*.71)+' '+(y0+1.6)+' '+(l*.69)+' '+(y0+1.2)+'Z';pieno(c,f,bi);velo(c,f,-1,2,bi2);
  riga(c,'M-4.4 -1.4L5.2 -.8',ne,1.5,'butt');pieno(c,'M-6.4 '+y0+'H'+(l*.68)+'C'+(l*.72)+' '+(y0+.4)+' '+(l*.72)+' '+(y0+2)+' '+(l*.68)+' '+(y0+2.2)+'L3 '+(y0+1.9)+'L-6.4 '+(y0+2.6)+'Z',ne);pieno(c,'M'+(l*.68)+' '+(y0+2.2)+'C'+(l*.66)+' '+(y0+3.8)+' '+(l*.58)+' '+(y0+4.8)+' '+(l*.5)+' '+(y0+5.2)+'L'+(l*.47)+' '+(y0+2.1)+'Z',t.a);c.restore()}

function gamba(c,B,hx,hy,p,t,lont){var g=giunto(hx,hy,p.x,p.y,B.coscia,B.stinco,1),pa=lont?t.p2:t.p,pb=lont?'#0c0f1a':t.p2;
  capP(c,hx,hy,B.rC,g.x,g.y,B.rG,pa);capP(c,g.x,g.y,B.rG*1.02,mix(g.x,g.bx,.62),mix(g.y,g.by,.62),B.rS*.92,pa);
  if(!lont){var l=Math.hypot(g.x-hx,g.y-hy)||1,nx=-(g.y-hy)/l,ny=(g.x-hx)/l;c.save();cap(c,hx,hy,B.rC,g.x,g.y,B.rG);c.clip();capP(c,hx-nx*B.rC*.95,hy-ny*B.rC*.95,B.rC*.62,g.x-nx*B.rG*.95,g.y-ny*B.rG*.95,B.rG*.6,pb);
      c.strokeStyle=t.b;c.lineWidth=B.rG*.34;c.beginPath();c.moveTo(hx+nx*B.rC*.1,hy+ny*B.rC*.1);c.lineTo(g.x+nx*B.rG*.1,g.y+ny*B.rG*.1);c.stroke();c.restore();
    /* ginocchiera */
    var a=Math.atan2(g.by-g.y,g.bx-g.x);c.save();c.translate(g.x,g.y);c.rotate(a);c.scale(B.rG,B.rG);pieno(c,'M-.55 .5C-.6 1.1 .1 1.28 .9 1.12C1.3 1 1.5 .8 1.5 .5C.9 .3 .1 .2 -.55 .5Z',t.a);c.restore()}
  stivale(c,B,g.bx,g.by,g.x,g.y,p.a||0,t,lont);return g}

function braccio(c,B,sx,sy,h,t,lont){var g=giunto(sx,sy,h[0],h[1],B.braccio,B.avam+B.H*.028,-1),ma=lont?t.a2:t.a,mb=lont?'#0f2560':t.a2;
  var fx=mix(g.x,g.bx,.82),fy=mix(g.y,g.by,.82);
  capP(c,sx,sy,B.rSp,g.x,g.y,B.rGo,ma);capP(c,g.x,g.y,B.rGo,fx,fy,B.rP*1.06,ma);
  if(!lont){var d=Math.hypot(fx-g.x,fy-g.y)||1,nx=-(fy-g.y)/d,ny=(fx-g.x)/d,s=ny>0?1:-1;c.save();cap(c,g.x,g.y,B.rGo,fx,fy,B.rP*1.06);c.clip();capP(c,g.x-nx*s*B.rGo*.9,g.y-ny*s*B.rGo*.9,B.rGo*.55,fx-nx*s*B.rP,fy-ny*s*B.rP,B.rP*.55,mb);c.restore();
    var e=Math.hypot(g.x-sx,g.y-sy)||1,mx=-(g.y-sy)/e,my=(g.x-sx)/e,z=my>0?1:-1;c.save();cap(c,sx,sy,B.rSp,g.x,g.y,B.rGo);c.clip();capP(c,sx-mx*z*B.rSp,sy-my*z*B.rSp,B.rSp*.5,g.x-mx*z*B.rGo,g.y-my*z*B.rGo,B.rGo*.5,mb);
    c.strokeStyle=t.b;c.lineWidth=B.rGo*.5;c.beginPath();c.moveTo(mix(sx,g.x,.38)-mx*9,mix(sy,g.y,.38)-my*9);c.lineTo(mix(sx,g.x,.38)+mx*9,mix(sy,g.y,.38)+my*9);c.stroke();c.restore()}
  /* guanto */
  var a=Math.atan2(g.by-g.y,g.bx-g.x);c.save();c.translate(fx,fy);c.rotate(a);var q=B.rP*1.18;c.scale(q,q);pieno(c,'M-.5 -1.05L.6 -1.15C1.6 -1.2 2.5 -.9 2.6 -.1C2.7 .8 1.9 1.2 .8 1.1L-.5 1Z',lont?'#0b0d16':t.guanto);if(!lont){pieno(c,'M-.5 -1.05L.05 -1.1L.05 1.05L-.5 1Z',t.b);riga(c,'M1.1 -.6C1.7 -.6 2.1 -.4 2.2 0',t.a,.3)}c.restore();return g}

/* la testa, di profilo: capelli corti, un sorriso */
var CODA='M-.72 .3C-1.02 .42 -1.4 .3 -1.56 -.06C-1.72 -.44 -1.62 -.9 -1.82 -1.24C-1.44 -1.16 -1.14 -.86 -1.06 -.5C-1 -.26 -.86 -.16 -.7 -.12Z';
D.testa=function(c,x,y,R,a,schiaccia,coda){c.save();c.translate(x,y);c.rotate(-(a||0));c.scale(R,R);
  if(coda){pieno(c,CODA,'#4a2b1a');velo(c,CODA,.1,-.08,'#6d4329');pieno(c,'M-.94 .36C-1.04 .24 -1.04 0 -.96 -.12L-.8 -.06L-.8 .32Z',coda)}
  var v='M-.86 .1C-.86 .72 -.4 1 .06 1C.56 1 .86 .66 .88 .22C.9 .08 .92 0 1 -.14C1.06 -.24 1 -.3 .9 -.32C.94 -.4 .95 -.46 .9 -.52C.92 -.62 .9 -.7 .84 -.78C.76 -.96 .56 -1.02 .36 -.98C.12 -.92 -.1 -.76 -.26 -.52C-.6 -.44 -.86 -.2 -.86 .1Z';
  pieno(c,v,'#f2b48c');velo(c,v,.1,.16,'#dc9a70');
  tondo(c,.5,-.36,.17,'#ec8f6d');
  c.fillStyle='#2b1a12';c.beginPath();c.ellipse(.6,.02,.066,.115,0,0,TAU);c.fill();tondo(c,.622,.06,.025,'#fff');
  riga(c,'M.48 .25C.56 .31 .66 .31 .73 .27','#4a2c1c',.06);riga(c,'M.6 -.56C.68 -.62 .78 -.6 .84 -.52','#8c4a33',.055);
  var k=lim(schiaccia||0,0,1),h='M.9 .28C.86 .42 .74 .48 .6 .44C.42 .4 .24 .44 .16 .32C.12 .2 .12 .1 .04 .04C-.06 -.04 -.18 0 -.2 -.14C-.22 -.3 -.24 -.42 -.34 -.56C-.6 -.6 -.84 -.4 -.94 -.12C-1.06 .2 -1 .58 -.74 .8C-.52 .98 -.3 1.03 -.1 1.03C.4 1.06 .92 .8 .9 .28Z';
  pieno(c,h,'#4a2b1a');velo(c,h,.09,-.13,'#6d4329');
  /* il ciuffo: dritto da solo, piegato quando la tacca lo schiaccia */
  c.save();c.translate(-.06,.98);c.rotate(k*1.15);pieno(c,'M-.16 -.04C-.1 .1 -.14 .22 -.26 .3C-.02 .32 .16 .2 .2 0Z','#4a2b1a');c.restore();
  c.fillStyle='#f2b48c';c.beginPath();c.ellipse(-.06,-.12,.135,.19,0,0,TAU);c.fill();c.fillStyle='#d08e66';c.beginPath();c.ellipse(-.05,-.12,.065,.11,0,0,TAU);c.fill();
  c.restore()};

/* il casco da cross, di profilo: visiera, mentoniera, mascherina */
var CA={guscio:'M-.7 -1.02C-1.12 -.86 -1.36 -.36 -1.34 .18C-1.32 .9 -.78 1.42 -.02 1.42C.56 1.42 1 1.14 1.16 .7L1.06 .5L.36 .52C.2 .2 .2 -.2 .4 -.5L1.24 -.52C1.42 -.54 1.6 -.6 1.68 -.76C1.7 -1.06 1.5 -1.26 1.2 -1.3C.7 -1.36 .3 -1.28 -.02 -1.16C-.24 -1.08 -.46 -1.1 -.7 -1.02Z',
 visiera:'M-.3 1.34C-.1 1.54 .3 1.62 .7 1.5L1.98 1.12C2.12 1.06 2.1 .92 1.96 .92L1.14 .82C.98 1.06 .7 1.2 .36 1.22Z',
 fascia:'M-1.34 .34C-1.3 .72 -1.14 1 -.92 1.18L.24 .82C.18 .6 .2 .4 .26 .28Z',
 ment:'M.4 -.5L1.24 -.52C1.42 -.54 1.6 -.6 1.68 -.76C1.7 -1.06 1.5 -1.26 1.2 -1.3C1 -1.33 .8 -1.33 .62 -1.31C.86 -1.1 .84 -.86 .52 -.78C.4 -.74 .34 -.62 .4 -.5Z'};
D.casco=function(c,x,y,R,a,t,coda,grande,num){c.save();c.translate(x,y);c.rotate(-(a||0));c.scale(R,R);
  if(coda){c.save();c.translate(-.34,-.5);pieno(c,CODA,'#4a2b1a');velo(c,CODA,.1,-.08,'#6d4329');c.restore()}
  if(grande){/* il cinturino, allacciato */riga(c,'M-.42 -1C-.3 -1.4 0 -1.62 .3 -1.56C.52 -1.5 .62 -1.36 .66 -1.2','#15100d',.2);riga(c,'M-.42 -1C-.3 -1.4 0 -1.62 .3 -1.56C.52 -1.5 .62 -1.36 .66 -1.2',t.a,.13);anello(c,.06,-1.56,.1,.045,K.met);anello(c,.2,-1.57,.1,.045,K.met2)}
  pieno(c,'M.3 .54C.1 .2 .14 -.24 .4 -.54L1.1 -.56L1.12 .54Z','#1b1614');
  pieno(c,CA.guscio,'#fdfbf7');velo(c,CA.guscio,.1,.16,'#cfc6ba');
  pieno(c,CA.fascia,t.a);velo(c,CA.fascia,.1,.1,t.a2);
  if(grande){pieno(c,'M-1.33 .36C-1.29 .6 -1.2 .8 -1.08 .97L-.98 .93C-1.1 .76 -1.18 .58 -1.21 .39Z',t.a3);riga(c,'M-.86 1.17L.22 .87','#1b1614',.035);pieno(c,'M-.62 1.3C-.44 1.38 -.24 1.41 -.04 1.42L.2 1.02L-.1 1.1Z','#1b1614');riga(c,'M-.36 1.27L-.12 1.21','#6a605a',.05);
    c.save();c.globalAlpha=.75;riga(c,'M-1.12 .62C-1.02 .9 -.8 1.12 -.54 1.23','#ffffff',.045);c.restore();riga(c,'M-.98 -.86C-.6 -1 -.36 -.98 -.06 -1.1','#a99f93',.03)}
  pieno(c,CA.ment,t.a);velo(c,CA.ment,-.05,.14,t.a2);riga(c,'M1.12 -.86L1.42 -.88','#1b1614',.09);riga(c,'M1.1 -1.06L1.38 -1.07','#1b1614',.09);
  if(grande){riga(c,'M.62 -.66L1.24 -.68',t.a3,.045);tondo(c,.62,-.98,.055,'#1b1614');tondo(c,.62,-.98,.025,K.met)}
  if(grande&&num){D.numero(c,num,-.62,-.46,.36,-.12,'#211a16',.94);pieno(c,'M-.98 -.7L-.5 -.86L-.52 -.93L-.92 -.8Z','#2a2421')}
  else{pieno(c,'M-.62 -.5L-.28 -.62L-.34 -.76L-.72 -.62Z','#2a2421');pieno(c,'M-.74 -.24L-.34 -.38L-.38 -.52L-.8 -.38Z','#2a2421')}
  /* mascherina e elastico */
  pieno(c,'M-1.36 .08C-1.36 .2 -1.35 .32 -1.32 .42L.4 .36V.02Z','#26201d');pieno(c,'M-1.0 .16L-.3 .14V.26L-1.0 .29Z','#fdfbf7');
  if(grande){riga(c,'M-1.33 .12L.36 .06',t.a,.028);riga(c,'M-1.31 .37L.36 .32',t.a,.028);pieno(c,'M-.2 .33L.02 .32V.08L-.2 .09Z','#57504b')}
  pieno(c,'M.34 .56L1.02 .6C1.14 .6 1.2 .52 1.2 .4L1.18 -.3C1.18 -.44 1.1 -.54 .98 -.54L.42 -.5C.26 -.3 .22 .3 .34 .56Z','#26201d');
  if(grande)riga(c,'M.38 .5L1.02 .54C1.1 .54 1.14 .49 1.14 .4','#57504b',.03);
  var l='M.5 .44L.98 .47C1.05 .47 1.08 .42 1.08 .34L1.06 -.24C1.06 -.36 1 -.42 .92 -.42L.54 -.38C.42 -.2 .4 .2 .5 .44Z';pieno(c,l,t.lente);velo(c,l,-.1,.2,t.lente2);pieno(c,'M.62 .42L.76 .43L.62 -.36L.54 -.34C.46 -.2 .46 -.06 .47 .06Z','#ffffff8c');
  if(grande){pieno(c,'M.82 .43L.88 .44L.74 -.38L.68 -.37Z','#ffffff66');pieno(c,'M1.06 -.24L1.3 -.44L1.22 -.54L.98 -.5Z','#3a322e')}
  pieno(c,CA.visiera,t.a);velo(c,CA.visiera,-.02,.14,t.a2);riga(c,'M.3 1.4L1.5 1.06',t.a3,.07);tondo(c,-.02,1.28,.09,'#fdfbf7');
  if(grande){riga(c,'M.5 1.44L1.72 1.08',t.a2,.03);pieno(c,'M.62 1.22L1.02 1.12L1.12 1.02L.8 1.08Z','#1b1614');anello(c,-.02,1.28,.09,.025,'#a99f93');riga(c,'M-.06 1.25L.02 1.31','#8d8379',.025)}
  c.restore()};

/* posa: anca [x,y], busto e testa (inclinazione in avanti), mani e piedi vicini (V) e lontani (L), casco 0 = in mano, 1 = in testa.
   parti: 'dietro' (gamba e braccio lontani), 'corpo', 'braccio' (l'ultimo, sopra la manopola). Senza parte: tutto. */
D.bimbo=function(c,B,p,t,parte){
  var S=[p.anca[0]+Math.sin(p.busto)*B.busto,p.anca[1]+Math.cos(p.busto)*B.busto],cx=S[0]+Math.sin(p.busto*.6)*B.collo+B.R*.14,cy=S[1]+Math.cos(p.busto*.6)*B.collo+B.R;
  if(!parte||parte==='dietro'){gamba(c,B,p.anca[0]+.6,p.anca[1],p.piedeL,t,1);braccio(c,B,S[0]+B.rSp*.35,S[1]-B.rSp*.6,p.manoL,t,1)}
  if(!parte||parte==='corpo'){
    capP(c,S[0]+B.petto*.05,S[1]-B.petto*.1,B.R*.52,cx-B.R*.16,cy-B.R*.55,B.R*.38,'#d99a72');
    var ax=p.anca[0],ay=p.anca[1],n=[Math.cos(p.busto),-Math.sin(p.busto)],q=[Math.sin(p.busto),Math.cos(p.busto)],pt=function(u,w){return[ax+q[0]*u*B.busto+n[0]*w,ay+q[1]*u*B.busto+n[1]*w]},f=function(u,w){var o=pt(u,w);return o[0].toFixed(2)+' '+o[1].toFixed(2)};
    var pp=new Path2D('M'+f(-.12,-B.vita)+'C'+f(.3,-B.vita*1.08)+' '+f(.7,-B.petto*1.12)+' '+f(.98,-B.petto*.8)+'C'+f(1.08,-B.petto*.56)+' '+f(1.1,B.petto*.1)+' '+f(1.02,B.petto*.56)+'C'+f(.8,B.petto*1.16)+' '+f(.4,B.vita*1.16)+' '+f(-.1,B.vita)+'Z');
    pieno(c,pp,t.a);c.save();c.clip(pp);c.fillStyle=t.a2;c.beginPath();[[-.2,-B.vita*1.5],[1.2,-B.petto*1.7],[1.2,-B.petto*.75],[.5,-B.petto*.5],[-.2,-B.vita*.2]].forEach(function(o,i){var z=pt(o[0],o[1]);c[i?'lineTo':'moveTo'](z[0],z[1])});c.fill();
    c.strokeStyle=t.b;c.lineWidth=B.petto*.34;c.beginPath();var z1=pt(.46,-B.petto*1.5),z2=pt(.6,B.petto*1.6);c.moveTo(z1[0],z1[1]);c.lineTo(z2[0],z2[1]);c.stroke();c.restore();
    /* colletto */
    var k1=pt(1.05,-B.petto*.46),k2=pt(1.02,B.petto*.5);c.strokeStyle=t.b;c.lineWidth=B.petto*.26;c.lineCap='round';c.beginPath();c.moveTo(k1[0],k1[1]);c.lineTo(k2[0],k2[1]);c.stroke();
    gamba(c,B,p.anca[0],p.anca[1],p.piedeV,t,0);
    if(p.casco<1)D.testa(c,cx,cy,B.R,p.testa,p.schiaccia,t.coda);else D.casco(c,cx-B.R*.02,cy-B.R*.02,B.R*1.06,p.testa,t,t.coda);
    if(p.cascoXY)D.casco(c,p.cascoXY[0],p.cascoXY[1],B.R*1.06,p.cascoXY[2],t)}
  if(!parte||parte==='braccio')braccio(c,B,S[0],S[1]-B.rSp*.55,p.manoV,t,0);
  return{spalla:S,testa:[cx,cy]}};

/* in piedi contro il muro, casco in mano */
D.posaMuro=function(B,x,t){var o=Math.sin((t||0)*1.7)*.4;return{anca:[x+B.H*.012,B.anca],busto:.03,testa:-.06,manoV:[x+B.H*.06,B.anca-B.H*.01+o*.4],manoL:[x+B.H*.1,B.anca-B.H*.01+o*.4],piedeV:{x:x-B.H*.012,y:B.cav,a:0},piedeL:{x:x+B.H*.05,y:B.cav,a:0},casco:0,schiaccia:1,cascoXY:[x+B.H*.1,B.anca-B.H*.1+o*.4,.45]}};

/* seduto: il busto si piega finché le mani arrivano al manubrio, i piedi vanno a terra (giu=1) o sulle pedane (giu=0).
   Torna anche quanto manca ai piedi per toccare. */
D.posaSu=function(B,m,quad,st,giu){var q=quad?D.quadPunti(m):D.motoPunti(m),dy=-st.molla,H=B.H,A=B.braccio+B.avam+H*.028,hx=q.sella[0],hy=q.sella[1]+dy+H*.05,mx=q.mano[0],my=q.mano[1]+dy,b,d,i,Sx,Sy;
  function dist(b){Sx=hx+Math.sin(b)*B.busto;Sy=hy+Math.cos(b)*B.busto-B.rSp*.55;return Math.hypot(mx-Sx,my-Sy)}
  for(i=0;i<16&&dist(.17)<A*.56;i++)hx-=m.k;                                  /* troppo alto: si siede più indietro */
  for(b=st.gas?.36:.17;b<.72&&dist(b)>A*.9;b+=.02);for(i=0;i<12&&dist(b)>A*.95;i++)hx+=m.k;
  var L=(B.coscia+B.stinco)*.992,px=quad?q.piede[0]:hx+H*.05,h=hy-Math.sqrt(Math.max(1,L*L-Math.pow(px-hx,2))),a=0,y=B.cav,sosp=0,stato='pianta',palla=H*.085;
  if(h>B.cav){for(a=0;a>-1;a-=.03){y=B.cav*Math.cos(a)+palla*Math.sin(-a);if(y>=h)break}stato='punta';if(a<=-.99){stato='su';sosp=h-y;y=h;a=-.62}}
  var gr={x:px,y:y,a:a},pe={x:q.piede[0]-H*.03,y:q.piede[1]+dy+B.cav,a:.02},g=quad?0:giu;
  function mz(o,z,t){return{x:mix(o.x,z.x,t),y:mix(o.y,z.y,t),a:mix(o.a,z.a,t)}}
  var pv=mz(pe,gr,g),pl=mz({x:pe.x+3,y:pe.y+1,a:pe.a},{x:gr.x+H*.03,y:gr.y,a:gr.a},g);
  return{anca:[hx,hy],busto:b,testa:-.04+b*.12,manoV:[mx,my],manoL:[mx+5*m.k,my+2*m.k],piedeV:pv,piedeL:pl,casco:1,stato:stato,sosp:sosp,arriva:dist(b)<=A*1.02}};

/* tutto insieme, nell'ordine giusto */
D.inSella=function(c,B,p,t,m,quad,st){D.bimbo(c,B,p,t,'dietro');
  if(quad){D.quadDietro(c,m,st);D.quad(c,m,st);D.bimbo(c,B,p,t,'corpo');D.quadManopola(c,m,st)}
  else{D.motoDietro(c,m,st);D.moto(c,m,st);D.motoPedana(c,m,st);D.bimbo(c,B,p,t,'corpo');D.motoManopola(c,m,st)}
  D.bimbo(c,B,p,t,'braccio')};
D.mezzo=function(c,m,quad,st){if(quad){D.quadDietro(c,m,st);D.quad(c,m,st);D.quadManopola(c,m,st)}else{D.motoDietro(c,m,st);D.moto(c,m,st);D.motoPedana(c,m,st);D.motoManopola(c,m,st)}};
})();
