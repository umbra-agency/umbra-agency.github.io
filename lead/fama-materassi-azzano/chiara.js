/* Chiara e chi ci sta sopra: il disegno e gli snodi.
   Misure in centimetri. Pavimento a y = 0, verso l'alto y è negativa, la poltrona guarda a destra.
     var S = Chiara(svg, {chi:'lei', alt:162, colore:'#eba63a'});
     S.posa({b:0..1 schienale, f:0..1 piedi, l:0..1 alzapersona, t:secondi, ...});                        */
window.Chiara=function(svg,o){
'use strict';
o=o||{};
var NS='http://www.w3.org/2000/svg',uid='c'+(Chiara.n=(Chiara.n||0)+1),PI=Math.PI,E={};

/* ---------- attrezzi ---------- */
function n(t,a,p){var e=document.createElementNS(NS,t);for(var k in a)if(a[k]!=null)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
function f1(v){return Math.round(v*100)/100}
function lerp(a,b,t){return a+(b-a)*t}
function mix(a,b,t){return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]}
function cl(v,a,z){return v<a?a:v>z?z:v}
function map(v,a,z){return cl((v-a)/(z-a),0,1)}
function dolce(t){return t*t*(3-2*t)}
function add(a,b,k){k=k==null?1:k;return [a[0]+b[0]*k,a[1]+b[1]*k]}
function sub(a,b){return [a[0]-b[0],a[1]-b[1]]}
function len(a){return Math.sqrt(a[0]*a[0]+a[1]*a[1])}
function uni(a){var l=len(a)||1;return [a[0]/l,a[1]/l]}
function su(g){g*=PI/180;return [-Math.sin(g),-Math.cos(g)]}          /* direzione «in su» piegata all'indietro di g gradi */
function dav(g){g*=PI/180;return [Math.cos(g),-Math.sin(g)]}          /* direzione «in avanti» con la stessa piega */
function giu(g){g*=PI/180;return [Math.sin(g),Math.cos(g)]}           /* gamba che pende (0) e che si stende (90) */
function rot(p,g,c){g*=PI/180;var s=Math.sin(g),k=Math.cos(g),x=p[0]-c[0],y=p[1]-c[1];return [c[0]+x*k-y*s,c[1]+x*s+y*k]}
function loc(v,g,p){var a=rot(v,g,[0,0]);return [a[0]+p[0],a[1]+p[1]]}
function pt(p){return f1(p[0])+' '+f1(p[1])}

/* curva chiusa morbida che passa per i punti */
function morbida(P,k){k=k==null?1:k;var N=P.length,s='M'+pt(P[0]);for(var i=0;i<N;i++){var a=P[(i-1+N)%N],b=P[i],c=P[(i+1)%N],d=P[(i+2)%N];
  s+='C'+pt([b[0]+(c[0]-a[0])/6*k,b[1]+(c[1]-a[1])/6*k])+' '+pt([c[0]-(d[0]-b[0])/6*k,c[1]-(d[1]-b[1])/6*k])+' '+pt(c)}return s+'Z'}
function aperta(P,k){k=k==null?1:k;var N=P.length,s='M'+pt(P[0]);for(var i=0;i<N-1;i++){var a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(N-1,i+2)];
  s+='C'+pt([b[0]+(c[0]-a[0])/6*k,b[1]+(c[1]-a[1])/6*k])+' '+pt([c[0]-(d[0]-b[0])/6*k,c[1]-(d[1]-b[1])/6*k])+' '+pt(c)}return s}
/* curva chiusa dove i punti tirano ma non sono toccati: per braccia e gambe */
function liscia(P){var N=P.length,m=mix(P[N-1],P[0],.5),s='M'+pt(m);for(var i=0;i<N;i++)s+='Q'+pt(P[i])+' '+pt(mix(P[i],P[(i+1)%N],.5));return s+'Z'}
/* un arto: catena di snodi con il suo spessore; fuori gira tondo, dentro fa la piega */
function arto(P,R,piatto){var L=[],D=[],N=P.length,i,k,d=[];for(i=0;i<N-1;i++)d.push(uni(sub(P[i+1],P[i])));
  function lato(s){var o=[];for(i=0;i<N;i++){var a=d[Math.max(0,i-1)],b=d[Math.min(N-2,i)],na=[a[1]*s,-a[0]*s],nb=[b[1]*s,-b[0]*s];
      if(i===0||i===N-1){o.push(add(P[i],i?na:nb,R[i]));continue}
      var cr=(a[0]*b[1]-a[1]*b[0])*s,an=Math.acos(cl(a[0]*b[0]+a[1]*b[1],-1,1));
      if(an<.12){o.push(add(P[i],uni(add(na,nb)),R[i]));continue}
      if(cr>0){var q=Math.max(2,Math.ceil(an/.38));for(k=0;k<=q;k++){var g=k/q,v=uni([na[0]*Math.sin((1-g)*an)+nb[0]*Math.sin(g*an),na[1]*Math.sin((1-g)*an)+nb[1]*Math.sin(g*an)]);o.push(add(P[i],v,R[i]))}}
      else{var h=R[i]*Math.tan(an/2),l1=len(sub(P[i],P[i-1])),l2=len(sub(P[i+1],P[i]));h=Math.min(h,l1*.8,l2*.8);
        var x=add(add(P[i],na,R[i]),a,-h);o.push(add(x,a,-Math.min(4,l1*.2)));o.push(x);o.push(add(x,b,Math.min(4,l2*.2)))}}
    return o}
  L=lato(1);D=lato(-1).reverse();
  function capo(c,v,r){var o=[];for(k=1;k<4;k++){var g=-PI/2+k*PI/4;o.push([c[0]+r*1.06*(v[0]*Math.cos(g)-v[1]*Math.sin(g)*-1*-1),c[1]+r*1.06*(v[1]*Math.cos(g)+v[0]*Math.sin(g))])}return o}
  var z=d[N-2],a0=d[0];
  return liscia(L.concat(piatto?[L[L.length-1],D[0]]:capo(P[N-1],z,R[N-1])).concat(D).concat(capo(P[0],[-a0[0],-a0[1]],R[0])))}
/* gomito e ginocchio: dove sta lo snodo tra due punti */
function piega(A,T,l1,l2,s){var v=sub(T,A),d=cl(len(v),Math.abs(l1-l2)+.5,l1+l2-.3),u=uni(v),x=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-x*x));
  return {k:[A[0]+u[0]*x-u[1]*h*s,A[1]+u[1]*x+u[0]*h*s],t:add(A,u,d)}}
function met(e,k,v){var m=e._v||(e._v={});if(m[k]!==v){m[k]=v;e.setAttribute(k,v)}}
function D(e,v){met(e,'d',v)}
function T(e,v){met(e,'transform',v)}

/* ---------- colori: dal tessuto escono luce, ombra e cucitura ---------- */
function rgb(h){h=h.replace('#','');return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]}
function hex(c){return '#'+c.map(function(v){return ('0'+Math.round(cl(v,0,255)).toString(16)).slice(-2)}).join('')}
function tinta(a,b,t){a=rgb(a);b=rgb(b);return hex([0,1,2].map(function(i){return a[i]+(b[i]-a[i])*t}))}
function tinte(c){var r=rgb(c),lum=(r[0]*.3+r[1]*.59+r[2]*.11)/255,sc=tinta(c,hex([r[0]*.42,r[1]*.24,r[2]*.22+18]),1);
  return {'--ch':c,'--chl':tinta(c,'#fff6df',lum>.7?.5:.3),'--chll':tinta(c,'#fffaf0',lum>.7?.72:.52),'--cho':tinta(c,sc,.36),'--choo':tinta(c,sc,.66),'--chc':tinta(c,sc,.86)}}
var FER=[];
function ferma(g,s){var e=n('stop',{offset:s[0]},g),v=/^var\((--\w+)\)$/.exec(s[1]);if(v)FER.push([e,v[1]]);else e.style.stopColor=s[1];if(s[2]!=null)e.style.stopOpacity=s[2]}
function scriviColori(m){for(var k in m)svg.style.setProperty(k,m[k]);FER.forEach(function(f){if(m[f[1]])f[0].style.stopColor=m[f[1]]})}
function colore(c){scriviColori(tinte(c))}
Chiara.tinte=tinte;Chiara.rgb=rgb;

/* ---------- tela ---------- */
svg.setAttribute('preserveAspectRatio','xMidYMax meet');
var defs=n('defs',{},svg);
function sfuma(id,x1,y1,x2,y2,st,u){var g=n('linearGradient',{id:uid+id,x1:x1,y1:y1,x2:x2,y2:y2,gradientUnits:u?'userSpaceOnUse':null},defs);st.forEach(function(s){ferma(g,s)});return 'url(#'+uid+id+')'}
function tondo(id,st,a){a=a||{};a.id=uid+id;var g=n('radialGradient',a,defs);st.forEach(function(s){ferma(g,s)});return 'url(#'+uid+id+')'}
var G={
  cus:tondo('cus',[[0,'var(--chll)'],[.34,'var(--chl)'],[.7,'var(--ch)'],[1,'var(--cho)']],{cx:.7,cy:.26,r:.86,fx:.74,fy:.2}),
  gus:sfuma('gus',1,0,0,.4,[[0,'var(--ch)'],[1,'var(--cho)']]),
  fia:sfuma('fia',.2,0,.32,1,[[0,'var(--cho)'],[.2,'var(--ch)'],[.62,'var(--ch)'],[1,'var(--cho)']]),
  bra:sfuma('bra',.3,0,.42,1,[[0,'var(--chll)'],[.28,'var(--chl)'],[.6,'var(--ch)'],[1,'var(--cho)']]),
  ped:sfuma('ped',0,0,0,1,[[0,'var(--chl)'],[.45,'var(--ch)'],[1,'var(--cho)']]),
  omb:tondo('omb',[[0,'#0a1330',.62],[.6,'#0a1330',.34],[1,'#0a1330',0]]),
  met:sfuma('met',0,0,0,1,[[0,'#c9d2e6'],[.5,'#7f8cab'],[1,'#4e5a7c']])
};
G.lam=tondo('lam',[[0,'#fff0c4',.62],[.35,'#ffe9b0',.3],[1,'#ffe9b0',0]]);
G.tv=tondo('tv',[[0,'#d6ecff',.8],[.3,'#9ccaff',.42],[.62,'#6ea4f2',.17],[1,'#4f86e0',0]],{gradientUnits:'userSpaceOnUse',cx:142,cy:-60,r:235});
G.gat=sfuma('gat',.6,0,.3,1,[[0,'#ffffff'],[.5,'#fffaf0'],[1,'#ddd7e4']]);
G.cuc=sfuma('cuc',0,0,1,0,[[0,'#2f5799'],[.12,'#3864ac'],[1,'#4a7ac6']]);
G.par=sfuma('par',0,0,1,0,[[0,'#fffaf0'],[.55,'#fdeecb'],[1,'#e3c894']]);
E.root=n('g',{},svg);
E.dietro=n('g',{},E.root);
if(o.stanza)stanza();
if(o.metro)metro();
function metro(){var g=E.dietro,h,l;
  n('rect',{x:-900,y:-8,width:1800,height:300,style:'fill:var(--pav2)'},g);n('path',{d:'M-900 -8H900',style:'stroke:var(--lin2)','stroke-width':1.2},g);
  /* la porta della cucina, con la moka già pronta */
  n('rect',{x:80,y:-212,width:900,height:205,fill:G.cuc},g);n('rect',{x:80,y:-9.4,width:900,height:3,fill:'#23407c'},g);
  n('path',{d:'M108 -77H400V-71H108ZM114 -71H118V-8H114Z',fill:'#7fa3de'},g);n('path',{d:'M108 -77H400',stroke:'#b4cdf5','stroke-width':1.2},g);
  var k=n('g',{transform:'translate(134 -77)'},g);
  n('path',{d:'M-8.4 0L-6.6 -11H6.6L8.4 0Z',fill:'#d6deee'},k);n('path',{d:'M-6.8 -13.4L-9 -25.6H8L6.8 -13.4Z',fill:'#e9eef8'},k);n('path',{d:'M-7 -13.8H7V-10.8H-7Z',fill:'#aab7d2'},k);n('path',{d:'M-9 -25.6L-12.4 -26.4 -8.4 -21.6Z',fill:'#d6deee'},k);
  n('path',{d:'M-7.6 -26L-2 -29.4H2.4L7.4 -26Z',fill:'#c3cee3'},k);n('circle',{cx:.2,cy:-31,r:1.9,fill:'#1c2750'},k);n('path',{d:'M8 -24.4H13.2C14.4 -24.4 15 -23.6 14.8 -22.4L13.4 -13.6',fill:'none',stroke:'#1c2750','stroke-width':2.4,'stroke-linecap':'round','stroke-linejoin':'round'},k);
  n('path',{d:'M-2 -13.4V-25.6M3.4 -13.4L4 -25.6M-1.6 0L-1.4 -10.8M3.6 0L3 -10.8',stroke:'#aab7d2','stroke-width':.6,fill:'none'},k);
  E.vap=n('path',{fill:'none',stroke:'#fff','stroke-width':1.6,'stroke-linecap':'round',opacity:.5},k);
  n('path',{d:'M74 -3.6V-218H980V-206H88V-3.6Z',fill:'#fffdf7'},g);n('path',{d:'M74 -3.6V-218H980M88 -3.6V-206H980M77.6 -3.6V-214.4H980',fill:'none',style:'stroke:var(--lin2)','stroke-width':.8},g);
  for(h=100;h<=200;h++){l=h%10===0?9:h%5===0?6:3.2;if(h>=140||h%10===0)n('path',{d:'M88 '+-h+'h-'+l,stroke:'#17234a','stroke-width':h%10?.4:.8,opacity:h%10?.5:.9},g)}
  E.tac=n('g',{},E.dietro);
  n('path',{d:'M-2 0H36',stroke:'#e2503f','stroke-width':1.3,'stroke-dasharray':'3.2 2.6'},E.tac);
  E.pomo=n('g',{style:'cursor:ns-resize'},E.tac);n('circle',{cx:43,cy:0,r:17,fill:'#000',opacity:0},E.pomo);n('circle',{cx:43.5,cy:1,r:8.4,fill:'#17234a',opacity:.25},E.pomo);n('circle',{cx:43,cy:0,r:8.2,fill:'#e2503f',stroke:'#fffdf7','stroke-width':1.5},E.pomo);n('path',{d:'M43 -5L46.2 -1.4H39.8ZM43 5L46.2 1.4H39.8Z',fill:'#fffdf7',stroke:'#fffdf7','stroke-width':.8,'stroke-linejoin':'round'},E.pomo);
  E.num=n('text',{x:58,y:6,'font-size':18,fill:'#fff6e0',style:'font-family:var(--h)'},E.tac)}
function stanza(){var g=E.dietro,i;
  /* pavimento, battiscopa, tappeto */
  n('rect',{x:-480,y:-430,width:1120,height:430,style:'fill:var(--muro)'},g);n('rect',{x:-480,y:-9,width:1120,height:340,style:'fill:var(--pav)'},g);
  n('rect',{x:-480,y:-15.5,width:1120,height:6.5,style:'fill:var(--zoc)'},g);n('path',{d:'M-480 -9.2H640',stroke:'#0b1a3f','stroke-width':1,opacity:.35},g);
  n('ellipse',{cx:4,cy:6.5,rx:104,ry:9.6,style:'fill:var(--tap)'},g);n('ellipse',{cx:4,cy:6.2,rx:97,ry:8,fill:'none',style:'stroke:var(--tapl)','stroke-width':.9},g);n('ellipse',{cx:4,cy:5.9,rx:90,ry:6.5,fill:'none',style:'stroke:var(--tapl)','stroke-width':.5},g);
  /* lampada da lettura */
  E.alone=n('circle',{cx:-70,cy:-104,r:104,fill:G.lam},g);
  n('ellipse',{cx:-70,cy:-3.4,rx:12,ry:2.4,fill:'#101c40',opacity:.35},g);
  n('path',{d:'M-81 -4.6C-81 -7 -59 -7 -59 -4.6L-59 -3.6C-59 -1.6 -81 -1.6 -81 -3.6Z',fill:'#e9dfc8'},g);
  n('path',{d:'M-70 -5.6V-104',stroke:'#e9dfc8','stroke-width':1.7,'stroke-linecap':'round'},g);
  E.para=n('path',{d:'M-77 -122.6C-76.8 -123.6 -76 -124 -75 -124H-65C-64 -124 -63.2 -123.6 -63 -122.6L-55 -99.8C-54.6 -98.6 -55.2 -97.8 -56.4 -97.8H-83.6C-84.8 -97.8 -85.4 -98.6 -85 -99.8Z',fill:G.par},g);
  E.paro=n('path',{d:'M-77 -122.6C-76.8 -123.6 -76 -124 -75 -124H-65C-64 -124 -63.2 -123.6 -63 -122.6L-55 -99.8C-54.6 -98.6 -55.2 -97.8 -56.4 -97.8H-83.6C-84.8 -97.8 -85.4 -98.6 -85 -99.8Z',fill:'#33467c',opacity:0},g);
  n('path',{d:'M-62.4 -97.8V-89.6',stroke:'#e9dfc8','stroke-width':.5},g);n('circle',{cx:-62.4,cy:-88.6,r:1.2,fill:'#e9dfc8'},g);
  /* orologio */
  var q=E.oro=n('g',{transform:'translate(-26 -157)'},g);n('circle',{cx:.8,cy:1.6,r:12.6,fill:'#0b1a3f',opacity:.22},q);n('circle',{r:12.4,fill:'#fff9ec'},q);n('circle',{r:11.4,fill:'none',stroke:'#e2503f','stroke-width':1.5},q);
  for(i=0;i<12;i++)n('path',{d:'M0 -9V'+(i%3?-8.2:-7),stroke:'#1f2f63','stroke-width':i%3?.6:1.1,'stroke-linecap':'round',transform:'rotate('+i*30+')'},q);
  E.lan1=n('path',{d:'M0 1V-5',stroke:'#1f2f63','stroke-width':1.5,'stroke-linecap':'round'},q);E.lan2=n('path',{d:'M0 1.4V-7.6',stroke:'#1f2f63','stroke-width':1,'stroke-linecap':'round'},q);n('circle',{r:1,fill:'#e2503f'},q)}
E.ombra=n('ellipse',{cx:0,cy:1.5,rx:62,ry:5.5,fill:G.omb},E.root);
E.base=n('g',{},E.root);
E.cavo=n('g',{fill:'none','stroke-linecap':'round'},E.root);if(o.stanza&&!o.vuota){E.filo=n('path',{stroke:'#0e1a3c','stroke-width':2},E.cavo);E.filol=n('path',{stroke:'#5b75ad','stroke-width':.55,opacity:.8},E.cavo)}

/* ---- il piede d'acciaio e i bracci che sollevano ---- */
E.leva1=n('path',{fill:'none',stroke:'#5c6889','stroke-width':3.4,'stroke-linecap':'round'},E.base);
E.leva2=n('path',{fill:'none',stroke:'#465172','stroke-width':3.4,'stroke-linecap':'round'},E.base);
E.pist1=n('path',{fill:'none',stroke:'#e8edf8','stroke-width':2.4,'stroke-linecap':'round'},E.base);
E.pist2=n('path',{fill:'none',stroke:'#2a3354','stroke-width':5.4,'stroke-linecap':'round'},E.base);
n('path',{d:'M-34 -1.6H30',stroke:'#39456a','stroke-width':3.2,'stroke-linecap':'round',fill:'none'},E.base);
n('path',{d:'M-34 -2.6H30',stroke:'#8b98ba','stroke-width':.8,'stroke-linecap':'round',fill:'none'},E.base);

/* ---- schienale: guscio dietro la persona, tre cuscini davanti al suo fianco ---- */
E.corpo1=n('g',{},E.root);E.sch1=n('g',{},E.corpo1);
E.guscio=n('path',{fill:G.gus},E.sch1);
E.pers=n('g',{},E.root);
E.ferri=n('path',{fill:'none',stroke:'#5c6889','stroke-width':2.2,'stroke-linecap':'round','stroke-linejoin':'round'},E.root);
E.ponte=n('path',{style:'fill:var(--choo)'},E.root);
E.ped=n('path',{fill:G.ped},E.root);E.pedc=n('path',{fill:'none',style:'stroke:var(--chc)','stroke-width':.7,opacity:.6,'stroke-linecap':'round'},E.root);E.pedl=n('path',{fill:'none',style:'stroke:var(--chll)','stroke-width':.8,opacity:.75,'stroke-linecap':'round'},E.root);
E.corpo2=n('g',{},E.root);E.sch2=n('g',{},E.corpo2);
E.cus=[0,1,2].map(function(i){var g=n('g',{},E.sch2),cp=n('clipPath',{id:uid+'k'+i},defs);return {k:n('path',{},cp),o:n('path',{style:'fill:var(--chc)',opacity:i?.42:0,'clip-path':i?'url(#'+uid+'k'+(i-1)+')':null},g),p:n('path',{fill:G.cus},g),b:n('path',{fill:'none',style:'stroke:var(--chc)','stroke-width':.55,opacity:.5,'stroke-linecap':'round'},g),l:n('path',{fill:'none',style:'stroke:var(--chll)','stroke-width':1.3,opacity:.8,'stroke-linecap':'round'},g),w:n('path',{fill:'none',style:'stroke:var(--chc)','stroke-width':.6,opacity:.45,'stroke-linecap':'round'},g)}});

/* ---- seduta, fianco, bracciolo ---- */
E.sed=n('path',{fill:G.ped},E.corpo2);
E.sedl=n('path',{fill:'none',style:'stroke:var(--chc)','stroke-width':.6,opacity:.5,'stroke-linecap':'round'},E.corpo2);
E.fia=n('path',{fill:G.fia},E.corpo2);
E.fiac=n('g',{fill:'none',style:'stroke:var(--chc)','stroke-width':.6,'stroke-linecap':'round',opacity:.55},E.corpo2);
E.brao=n('path',{style:'fill:var(--chc)',opacity:.42},E.corpo2);
E.bra=n('path',{fill:G.bra},E.corpo2);
E.brac=n('g',{fill:'none','stroke-linecap':'round'},E.corpo2);

/* forme fisse del corpo */
var FIA=[[-35.5,-47],[-37,-30],[-36,-14],[-31,-8.6],[-10,-7.6],[14,-7.6],[29,-8.4],[33.6,-13],[35,-28],[35,-46],[0,-50]];
D(E.fia,morbida(FIA));
n('path',{d:'M24.5 -44C26.4 -32 26.4 -20 25 -8.6'},E.fiac);
n('path',{d:'M-34.4 -12.6C-14 -10.8 12 -10.8 33 -12.6'},E.fiac);
var BRA=[[-39.5,-51],[-36,-58.6],[-24,-61.6],[-6,-62],[14,-62.4],[29,-63.6],[38.6,-61.4],[42.6,-54.4],[41,-46.6],[34.6,-42.6],[25,-43.4],[8,-45],[-14,-45],[-32,-44]];
D(E.bra,morbida(BRA));
D(E.brao,morbida(BRA.map(function(p){return [p[0]-.6,p[1]+3.4]})));
n('path',{d:'M-34 -57.4C-20 -60.4 2 -60 16 -60.4 26 -61 32 -61.6 37 -58.6',style:'stroke:var(--chll)','stroke-width':1.5,opacity:.85},E.brac);
n('path',{d:'M38.6 -47.6C33 -44.4 27 -45.4 24.4 -49.4 22 -53.4 24 -59 29.4 -62.6',style:'stroke:var(--chc)','stroke-width':.65,opacity:.55},E.brac);
n('path',{d:'M27.6 -58.4C30 -56 31 -53.4 30.4 -50.4M24.4 -51C20 -50 15 -50.4 11 -52.4',style:'stroke:var(--chc)','stroke-width':.6,opacity:.4},E.brac);
E.sopra=n('g',{},E.root);
if(o.vuota||o.stanza){E.gat=n('g',{},E.sopra);E.gk=gatto(E.gat)}
if(o.stanza||o.cartellino){
  E.spago=n('path',{fill:'none',stroke:'#fff6e0','stroke-width':.7},E.sopra);
  E.cart=n('g',{},E.sopra);
  n('path',{d:'M-16.4 9.4C-17.4 9.4 -18.2 10.2 -18.2 11.4V23.4C-18.2 24.6 -17.4 25.4 -16.2 25.4H16.2C17.4 25.4 18.2 24.6 18.2 23.4V11.4C18.2 10.2 17.4 9.4 16.4 9.4H5L1.4 5.6C.6 4.8 -.6 4.8 -1.4 5.6L-5 9.4Z',fill:'#0b1a3f',opacity:.28,transform:'translate(.9 1.3)'},E.cart);
  n('path',{d:'M-16.4 9.4C-17.4 9.4 -18.2 10.2 -18.2 11.4V23.4C-18.2 24.6 -17.4 25.4 -16.2 25.4H16.2C17.4 25.4 18.2 24.6 18.2 23.4V11.4C18.2 10.2 17.4 9.4 16.4 9.4H5L1.4 5.6C.6 4.8 -.6 4.8 -1.4 5.6L-5 9.4Z',fill:'#fff9ec'},E.cart);
  n('circle',{cy:8.4,r:1.25,fill:'#c9b78e'},E.cart);
  E.nome=n('text',{x:0,y:20.8,'text-anchor':'middle','font-size':9.4,fill:'#1f2f63',style:'font-family:var(--h)'},E.cart);E.nome.textContent='Chiara';
}

/* ---- chi ci sta sopra ---- */
var LEI={pelle:'#f3c4a3',pelleo:'#dd9a78',capo:'#fbf8ff',capoo:'#cfcbe6',sopra:'#e2503f',soprao:'#b5342f',sopral:'#f27a62',sotto:'#1f2f63',sottoo:'#131f47',sottol:'#33488a',calza:'#f0d9c4',calzao:'#d2b196',cia:'#f59a9a',ciao:'#d96f78',col:'#fff7ea',occ:'#1c2750',
      busto:[[-10,-9],[-11.6,0],[-11.4,12],[-11.4,26],[-10,37],[-6,44],[0,47],[5.4,45],[10,38.6],[14.4,30.4],[13,21.4],[15.4,11],[15,1],[10,-8],[0,-11]]},
    LUI={pelle:'#eeb691',pelleo:'#cf8c66',capo:'#fbf8ff',capoo:'#c9c6dc',sopra:'#2f7a63',soprao:'#1e5849',sopral:'#4d9c82',sotto:'#6d5a4c',sottoo:'#4b3c33',sottol:'#8a7464',calza:'#2b3a68',calzao:'#1d2850',cia:'#b23a3a',ciao:'#8a2830',col:'#fff7ea',occ:'#2a2320',
      busto:[[-9.6,-9],[-10.8,0],[-10.4,14],[-11.4,28],[-10.4,38],[-6,45],[0,48],[5.6,46],[9.6,39],[11.6,30],[14.6,20],[18,10],[17.4,0],[11,-8.4],[0,-11]]};
var CH=LEI;
G.sop=sfuma('sop',.75,0,.2,1,[[0,'var(--pl)'],[.45,'var(--ps)'],[1,'var(--po)']]);
G.got=sfuma('got',.3,0,.6,1,[[0,'var(--gl)'],[.5,'var(--gs)'],[1,'var(--go)']]);
G.pel=sfuma('pel',.8,0,.2,1,[[0,'var(--sk)'],[.6,'var(--sk)'],[1,'var(--sko)']]);
G.cap=sfuma('cap',.6,0,.35,1,[[0,'#ffffff'],[.45,'var(--ca)'],[1,'var(--cao)']]);
G.cal=sfuma('cal',0,0,.3,1,[[0,'var(--cz)'],[.5,'var(--cz)'],[1,'var(--czo)']]);
G.cia=sfuma('cia',0,0,.3,1,[[0,'var(--ci)'],[.55,'var(--ci)'],[1,'var(--cio)']]);
E.gL=n('g',{},E.pers);
E.stL=n('path',{style:'fill:var(--czo)'},E.gL);E.piL=n('g',{},E.gL);E.goL=n('path',{style:'fill:var(--go)'},E.gL);
E.brL=n('path',{style:'fill:var(--po)'},E.pers);
E.maL=n('g',{},E.pers);
E.st=n('path',{fill:G.cal},E.pers);E.pi=n('g',{},E.pers);E.go=n('path',{fill:G.got},E.pers);E.gof=n('path',{fill:'none',style:'stroke:var(--go)','stroke-width':.8,'stroke-linecap':'round',opacity:.7},E.pers);
E.collo=n('path',{style:'fill:var(--sko)'},E.pers);
E.bus=n('g',{},E.pers);
E.testa=n('g',{},E.pers);
E.libro=n('g',{},E.pers);
E.bro=n('path',{style:'fill:var(--po)',opacity:.5},E.pers);
E.ma=n('g',{},E.pers);
E.br=n('path',{fill:G.sop},E.pers);E.brp=n('path',{fill:'none',style:'stroke:var(--po)','stroke-width':.7,'stroke-linecap':'round',opacity:.7},E.pers);
E.col=n('path',{fill:'#fff9ee'},E.pers);E.cob=n('path',{fill:'none',stroke:'#dccdb4','stroke-width':.5,'stroke-linecap':'round'},E.pers);

function mano(g,sc){var c=sc?'--sko':'--sk';
  n('path',{d:'M-3.4 -3.4C-.6 -4.2 2 -4.4 4.4 -3.8 7.4 -3.2 9.8 -2 10 -.2 10.2 1.8 8 3.2 5 3.7 1.8 4.2 -1.4 4 -3.4 3.4Z',style:'fill:var('+c+')'},g);
  if(!sc)n('path',{d:'M9.6 -.9C8 -.9 6.6 -.7 5.4 -.4M9.3 1C7.8 1.1 6.6 1.2 5.4 1.3',fill:'none',style:'stroke:var(--sko)','stroke-width':.5,'stroke-linecap':'round'},g);
  var q=n('g',{},g);n('path',{d:'M-.8 -3.2C.4 -5.6 2.6 -7.4 4.2 -7 5.8 -6.4 5.4 -4.2 3.8 -2.2 2.8 -1 1.2 -.6 0 -1',style:'fill:var('+c+')'},q);
  if(!sc)n('path',{d:'M4 -2.6C3.2 -1.4 2 -.8 .8 -.9',fill:'none',style:'stroke:var(--sko)','stroke-width':.5,'stroke-linecap':'round'},q);return q}
E.pol=mano(E.ma);mano(E.maL,1);
function piede(g,sc){while(g.firstChild)g.removeChild(g.firstChild);
  n('path',{d:'M-4.6 -3C-5.8 .6 -6 4 -4.4 5.6L7 5.6C8 2 5 -1 3.8 -3Z',style:'fill:var('+(sc?'--czo':'--cz')+')'},g);
  n('path',{d:'M-6.4 5.2C-2 5.6 8 5.4 16.4 5 17.4 5.4 17.4 7 16.2 7.2L-5.6 7.2C-7 7 -7.2 5.6 -6.4 5.2Z',fill:sc?'#c9b9a4':'#f3e6d2'},g);
  n('path',{d:'M.4 5.6C.6 1.6 3 -1.4 6.6 -1.6 11.6 -1.8 16.6 1 17 5.2 12 5.8 6 5.9 .4 5.6Z',fill:sc?null:G.cia,style:sc?'fill:var(--cio)':null},g);
  if(CH===LEI){[[7.4,-2.6,2.7],[9.9,-2.2,2.4],[8.4,-4.4,2.3],[6,-4,2.1],[10.2,-3.8,1.8]].forEach(function(c){n('circle',{cx:c[0],cy:c[1],r:c[2],fill:sc?'#d8d3e6':'#fff'},g)})}
  else n('path',{d:'M3.4 .4L15.4 4.4M5.8 -1.2L4 5.4M10.4 -.8L9 5.4M14.4 1L13.6 5.2M2 3L10 5.4',fill:'none',stroke:'#f3dfb6','stroke-width':.55,opacity:.8},g)}

/* ---- la testa, di profilo, con la faccia che cambia ---- */
var V={};
function testa(){var g=E.testa,q;while(g.firstChild)g.removeChild(g.firstChild);V={};
  if(CH===LEI){
    V.capd=n('path',{d:'M-6 -14C-14 -14 -19 -7 -17.4 .4 -16.6 6.4 -12.4 11.6 -6.4 12 -2 12 0 8 0 4Z',style:'fill:var(--cao)'},g)}
  V.orecL=null;
  V.viso=n('path',{fill:G.pel},g);
  V.gola=n('path',{fill:'none',style:'stroke:var(--sko)','stroke-width':.6,'stroke-linecap':'round',opacity:.65},g);
  V.gu=n('ellipse',{cx:4.6,cy:6.2,rx:3.7,ry:2.7,fill:'#ec6f5c',opacity:.36},g);
  V.boc=n('path',{fill:'#7a1f2b'},g);V.lin=n('path',{fill:'none',stroke:CH===LEI?'#c8323c':'#a04a3a','stroke-width':1,'stroke-linecap':'round'},g);
  V.bia=n('path',{fill:'#fff'},g);V.pup=n('ellipse',{rx:1.25,ry:1.55,fill:'#1c1a2e'},g);V.luc=n('circle',{r:.42,fill:'#fff'},g);
  V.pal=n('path',{style:'fill:var(--sk)'},g);V.cig=n('path',{fill:'none',stroke:'#3b2430','stroke-width':.85,'stroke-linecap':'round'},g);
  if(CH===LEI){
    /* la messa in piega */
    var R=[[9.6,-8],[9.8,-14.6],[4,-18.8],[-3.4,-20],[-10.4,-17.8],[-15.6,-12.6],[-17.8,-5.6],[-17,1.8],[-13,8],[-7,11],[-3.6,6.6],[-3.6,2],[-.6,-2],[3.4,-4.4]],d='M'+pt(R[0]);
    for(q=1;q<=R.length;q++){var a=R[q-1],b=R[q%R.length],l=len(sub(b,a)),fu=q<10;d+='A'+f1(l*(fu?.56:.8))+' '+f1(l*(fu?.56:.8))+' 0 0 '+(fu?0:q<11?0:1)+' '+pt(b)}
    n('path',{d:d+'Z',fill:G.cap},g);
    n('path',{d:'M5.6 -9.6C2.6 -13 -1.6 -13 -3.4 -10M-3.4 -15.4C-7.4 -16.6 -11 -14.4 -11.4 -10.8M-9.4 -7C-12.8 -7.4 -15 -4.8 -14 -1.6M-7 -1.8C-10.4 -1.2 -11.6 2.2 -9.6 4.8M-4.4 -5.4C-2.8 -7.6 0 -8.2 2 -6.8M2.4 -16.4C4.8 -16.6 6.8 -15.2 7.4 -13',fill:'none',style:'stroke:var(--cao)','stroke-width':1,'stroke-linecap':'round',opacity:.9},g);
    n('path',{d:'M-3.4 .2C-5.6 .6 -5.8 4 -4.2 5.6 -2.8 6.8 -.8 5.8 -.6 3.6 -.5 1.4 -1.6 0 -3.4 .2Z',fill:G.pel},g);n('path',{d:'M-3.6 1.8C-2.4 1.6 -1.9 2.8 -2.6 4',fill:'none',style:'stroke:var(--sko)','stroke-width':.6,'stroke-linecap':'round'},g);
    V.orc=n('circle',{cx:-2.6,cy:8,r:1.5,fill:'#fffdf6',stroke:'#d8cfe0','stroke-width':.3},g)}
  else{
    n('path',{d:'M-1.6 -3.4C-5 -5.4 -9.6 -4.4 -12.4 -1.4 -15 1.6 -14.8 6 -12 8.4 -9 10.8 -4.8 10.2 -2.6 7.8 -1.4 6.4 -4.2 -.6 -1.6 -3.4Z',fill:G.cap},g);
    n('path',{d:'M-6 -2.6C-8.6 -2.4 -10.6 -.4 -10.8 2.2M-5.4 1C-7.4 1.8 -8.6 4 -8 6.4M-11.4 5C-10.8 6.6 -9.4 7.8 -7.8 8',fill:'none',style:'stroke:var(--cao)','stroke-width':.9,'stroke-linecap':'round'},g);
    n('path',{d:'M-3.2 -1.4C-6 -1.2 -6.4 3.6 -4.6 6 -3 8 -.2 6.6 .2 3.8 .4 .8 -1 -1.6 -3.2 -1.4Z',fill:G.pel},g);n('path',{d:'M-3.6 .8C-2 .4 -1.2 2 -2 3.8M-3.4 4.6C-2.8 5 -2.2 5 -1.8 4.6',fill:'none',style:'stroke:var(--sko)','stroke-width':.65,'stroke-linecap':'round'},g);
    n('path',{d:'M-7.2 -7.6C-5.2 -10 -2 -11.2 1.6 -10.8',fill:'none',stroke:'#fff','stroke-width':1.7,'stroke-linecap':'round',opacity:.42},g)}
  V.sop=n('path',{fill:'none',stroke:CH===LEI?'#a9a2c4':'#e9e6f4','stroke-width':CH===LEI?1.15:2.1,'stroke-linecap':'round'},g);
  V.occ=n('g',{fill:'none','stroke-linecap':'round'},g);
  if(CH===LEI){n('path',{d:'M4 -1.4L-2.6 -.2',style:'stroke:var(--oc)','stroke-width':.95},V.occ);n('ellipse',{cx:7.5,cy:-.6,rx:4,ry:4.5,fill:'#fff','fill-opacity':.2,style:'stroke:var(--oc)','stroke-width':1.15},V.occ);n('path',{d:'M5.4 -2.6C5.8 -3.4 6.6 -4 7.4 -4',stroke:'#fff','stroke-width':.8,opacity:.8},V.occ)}
  else{n('path',{d:'M4.2 -1.6L-2.2 -.4',style:'stroke:var(--oc)','stroke-width':1},V.occ);n('rect',{x:4,y:-3.9,width:7.4,height:6.4,rx:2,fill:'#fff','fill-opacity':.18,style:'stroke:var(--oc)','stroke-width':1.15},V.occ);n('path',{d:'M5.4 -2.4L6.8 -2.6',stroke:'#fff','stroke-width':.8,opacity:.8},V.occ)}
  if(CH===LUI)V.baf=n('path',{fill:G.cap,style:'stroke:var(--cao)','stroke-width':.35},g)}

/* faccia: o bocca aperta, p palpebra chiusa, x/y pupilla, s sopracciglio, r sorriso, g occhiali che scivolano */
function faccia(o,p,x,y,s,r,g){var N=CH===LUI?1:0,j=o*2.6,nx=N?2.6:0,
    c='M2 -13'+(N?'C7 -12.8 9.8 -9.4 10 -5':'C7 -12.4 9.8 -9 10 -5')+'C10.2 -3.6 9.7 -2.8 10.1 -1.7C'+pt([11.4+nx*.3,.2])+' '+pt([13.8+nx,1.6])+' '+pt([14.7+nx,3.7])+'C'+pt([15.4+nx,5.4+N*.6])+' '+pt([13.6+nx*.6,6.3+N*.6])+' 11.3 6C11.1 6.7 11.3 7.1 12 7.7C12.5 8.3 11.8 8.9 10.8 '+f1(9.1+j*.12)
      +'C'+pt([12-o*.5,9.4+j])+' '+pt([12.3-o*.6,10.3+j])+' '+pt([11.4-o*.6,11.1+j])+'C'+pt([10.9-o*.6,11.7+j])+' '+pt([11.2-o*.7,12.3+j])+' '+pt([11-o*.7,13.3+j])+'C'+pt([10.6-o,16+j])+' '+pt([7.2-o,17+j*.9])+' '+pt([4,16.6+j*.7])+'C-1 16 -5.6 13.4 -7.4 9C-13.6 5.4 -14.6 -2 -11.8 -7C-9 -11.8 -3.6 -13.6 2 -13Z';
  D(V.viso,c);D(V.gola,'M'+pt([9.2-o*.8,15.4+j])+'C6.4 '+f1(17.2+j*.8)+' 2.4 17 -.8 14.6');
  if(o>.06)D(V.boc,'M'+pt([11.4,8.7])+'C9.6 '+f1(8.5)+' 8 '+f1(8.7-r*.3)+' 7.2 '+f1(9.2-r*.6)+'C7.6 '+f1(10+j*.8)+' 9.4 '+f1(10+j*1.05)+' '+pt([11-o*.5,9.6+j*.94])+'Z');else D(V.boc,'M0 0');
  met(V.boc,'opacity',N&&o<.3?0:1);
  D(V.lin,'M11.2 '+f1(8.9)+'C9.8 '+f1(9.3+r*.35)+' 8.2 '+f1(9.3+r*.25)+' 7 '+f1(9.2-r*1.5));met(V.lin,'opacity',N?0:f1(1-map(o,.1,.35)));
  D(V.bia,'M3.9 -.9C5 -2.9 7.9 -3.1 9 -1.3 8.4 .6 5.2 .9 3.9 -.9Z');
  met(V.pup,'cx',f1(7.2+x));met(V.pup,'cy',f1(-1.1+y));met(V.luc,'cx',f1(7.6+x));met(V.luc,'cy',f1(-1.7+y));
  var a=1-p;D(V.pal,'M3.4 '+f1(-.9)+'C4.2 -4.4 8.8 -4.4 9.6 -1.2 '+pt([8.4,-1.2+p*2.3-a*1.9])+' '+pt([5,-.9+p*2.5-a*2])+' 3.4 -.9Z');
  D(V.cig,'M3.5 -.9C'+pt([4.9,-.9+p*2-a*2.1])+' '+pt([8,-1.2+p*2-a*2.1])+' '+pt([9.4,-1.2+p*.2])+(p>.7?'M8.7 .2L9.7 1M6.8 .8L7.3 1.9M4.9 .5L4.7 1.6':''));
  var op=p>.92?0:1;met(V.bia,'opacity',op);met(V.pup,'opacity',op);met(V.luc,'opacity',op);
  D(V.sop,'M3 '+f1(-5.6-s*1.4)+'C4.6 '+f1(-7.4-s*2)+' 7.4 '+f1(-7.6-s*1.9)+' 9.2 '+f1(-6-s*1.1));
  T(V.occ,'translate('+pt([g*1.9,g*2.1])+') rotate('+f1(g*13)+' 4 0)');
  if(N)D(V.baf,'M12.8 '+f1(6.2)+'C14 '+f1(7.4+j*.2)+' 13.4 '+f1(9.2+j*.35)+' 11.6 '+f1(9.8+j*.3)+'C9.6 '+f1(10.6+j*.2)+' 7.4 '+f1(12-r)+' 4.2 '+f1(11.4-r*1.4)+'C5.4 '+f1(10.6-r)+' 6 '+f1(8.2)+' 8 7C9.8 5.9 11.6 5.7 12.8 6.2Z')}

function vesti(c){CH=c==='lui'?LUI:LEI;var m={'--sk':CH.pelle,'--sko':CH.pelleo,'--ca':CH.capo,'--cao':CH.capoo,'--ps':CH.sopra,'--po':CH.soprao,'--pl':CH.sopral,'--gs':CH.sotto,'--go':CH.sottoo,'--gl':CH.sottol,'--cz':CH.calza,'--czo':CH.calzao,'--ci':CH.cia,'--cio':CH.ciao,'--oc':CH.occ};
  scriviColori(m);
  piede(E.pi);piede(E.piL,1);testa();
  while(E.bus.firstChild)E.bus.removeChild(E.bus.firstChild);
  E.bup=n('path',{fill:G.sop},E.bus);
  E.bud=n('g',{},E.bus);
  if(CH===LEI){n('path',{d:aperta([[6.6,-41],[10.8,-31],[9.6,-21.4],[11.9,-11],[11.6,-1],[8.4,7]]),fill:'none',style:'stroke:var(--po)','stroke-width':.7,opacity:.8},E.bud);
    [[12.5,-30.4],[11.4,-21.4],[13.6,-11.4],[13.4,-2]].forEach(function(b){n('circle',{cx:b[0],cy:b[1],r:1.05,fill:'#fff7ea'},E.bud)});
    n('path',{d:'M-10.6 5C-4 9 6 8.6 12.4 5.4',fill:'none',style:'stroke:var(--po)','stroke-width':3,opacity:.55},E.bud);
    n('path',{d:'M3 -46C6.4 -46 9.6 -43.6 11.4 -39.4 8.6 -38.6 5.6 -40 3.6 -42.4Z',fill:'#e6d8c0'},E.bud)}
  else{n('path',{d:aperta([[7.4,-40],[8.4,-30],[11.2,-20],[14.4,-10],[14,0],[9.4,7.4]]),fill:'none',style:'stroke:var(--po)','stroke-width':.8,opacity:.85},E.bud);
    [[12.9,-20],[16.1,-10.4],[15.9,-1]].forEach(function(b){n('circle',{cx:b[0],cy:b[1],r:1.1,fill:'#e0b86c'},E.bud)});
    n('path',{d:'M-10 5C-3 9.4 8 9 14.4 5.4',fill:'none',style:'stroke:var(--po)','stroke-width':3,opacity:.55},E.bud);
    n('path',{d:'M-1.4 -48.6C3 -47.4 7.4 -46 10.4 -42 10.6 -38.6 10.2 -34.6 9 -31.6 6.4 -36.4 2.4 -40.6 -.6 -43.4 -2 -44.8 -2.2 -47 -1.4 -48.6Z',fill:'#fff7ea'},E.bud);
    n('path',{d:'M8.4 -44.4L10.8 -42.6 10.9 -35.4 9.6 -32.6 8.4 -37Z',fill:'#c8433c'},E.bud)}
  while(E.libro.firstChild)E.libro.removeChild(E.libro.firstChild);
  E.lib1=n('path',{fill:'#fdf6e6'},E.libro);E.libr=n('path',{fill:'none',stroke:'#cdbfa2','stroke-width':.45},E.libro);E.lib2=n('path',{fill:CH===LEI?'#1d8a83':'#d0583a'},E.libro);E.lib3=n('path',{fill:'#fdf3dc'},E.libro);E.lib4=n('path',{fill:'#000',opacity:.16},E.libro)}

if(o.stanza){
  var mo2=!window.CSS||!CSS.supports||CSS.supports('mix-blend-mode','multiply');
  E.notte=n('rect',{x:-480,y:-430,width:1120,height:761,fill:mo2?'#5563b2':'#0a1433',opacity:0,style:'mix-blend-mode:multiply'},E.root);E.not0=mo2?1:.5;
  E.tv=n('rect',{x:-480,y:-430,width:1120,height:761,fill:G.tv,opacity:0,style:'mix-blend-mode:screen'},E.root);
  E.ronf=[0,1,2].map(function(){var x=n('text',{'font-size':9,'text-anchor':'middle',fill:'#fff6e0',opacity:0,style:'font-family:var(--h)'},E.root);x.textContent='ronf';return x})}

/* ---- il gatto, quando il posto e' libero ---- */
function gatto(g){var k={};
  k.coda=n('path',{fill:'none',stroke:'#39436b','stroke-width':5.4,'stroke-linecap':'round'},g);k.punta=n('path',{fill:'none',stroke:'#fffaf0','stroke-width':5.4,'stroke-linecap':'round'},g);
  k.corpo=n('path',{fill:G.gat},g);
  var cp=n('clipPath',{id:uid+'gc'},defs);k.taglio=n('path',{},cp);var m=n('g',{'clip-path':'url(#'+uid+'gc)'},g);
  n('path',{d:'M-24 -6C-26 -14 -20 -22 -10 -22 -4 -22 -5 -14 -9 -10 -13 -6 -18 -2 -24 -1Z',fill:'#39436b'},m);n('path',{d:'M0 -22C6 -22 9 -18 7 -14 4 -11 -1 -13 -2 -17Z',fill:'#39436b'},m);
  n('path',{d:'M-16 -1.6C-12 -4.6 -6 -4.8 -2 -2.4',fill:'none',stroke:'#cfc9da','stroke-width':1,'stroke-linecap':'round'},g);
  n('path',{d:'M8 .8C6.4 -2.6 9 -4.4 12.4 -4 16 -4 18.6 -2.6 18 .2 17.4 1.8 9 2.2 8 .8Z',fill:'#fffdf8',stroke:'#cfc9da','stroke-width':.6},g);n('path',{d:'M12.4 1.2V-.8M15.2 1V-1',stroke:'#cfc9da','stroke-width':.6,'stroke-linecap':'round'},g);
  k.testa=n('g',{},g);var t=k.testa;
  n('path',{d:'M7.4 -20.4L7.2 -29.4C7.2 -30.6 8.4 -31 9.2 -30.2L14.6 -25.4Z',fill:'#39436b'},t);n('path',{d:'M9 -23L9 -27.6 12 -25Z',fill:'#f0a7a0'},t);
  n('path',{d:'M18.4 -26L23.4 -30.4C24.2 -31.2 25.4 -30.8 25.4 -29.6L25.6 -21Z',fill:'#fffdf8'},t);n('path',{d:'M20.6 -25.4L23.8 -28 24 -23.4Z',fill:'#f0a7a0'},t);
  n('path',{d:'M16.4 -27.6C23 -27.6 27.6 -23.4 27.4 -17.6 27.2 -12 22.6 -8.6 16.4 -8.6 10.2 -8.6 5.6 -12 5.4 -17.6 5.2 -23.4 9.8 -27.6 16.4 -27.6Z',fill:G.gat},t);
  n('path',{d:'M16.2 -27.6C9.8 -27.8 5.2 -23.4 5.4 -17.6 5.5 -15 6.6 -12.6 8.4 -11.2 12.4 -13 15.2 -17 16 -21.4 16.4 -23.6 16.6 -25.8 16.2 -27.6Z',fill:'#39436b'},t);
  k.och=n('path',{fill:'none',stroke:'#1c2136','stroke-width':1,'stroke-linecap':'round'},t);k.oss=n('path',{fill:'none',stroke:'#c9cfe6','stroke-width':1,'stroke-linecap':'round'},t);
  k.ap=n('g',{opacity:0},t);[[11.4,-18],[21.6,-18]].forEach(function(c){n('ellipse',{cx:c[0],cy:c[1],rx:2.1,ry:2.5,fill:'#f2b03f'},k.ap);n('ellipse',{cx:c[0]+.2,cy:c[1],rx:.75,ry:2.1,fill:'#1c2136'},k.ap)});
  n('path',{d:'M15.4 -15.2H18C18.4 -15.2 18.4 -14.8 18.2 -14.6L17 -13.5C16.8 -13.3 16.6 -13.3 16.4 -13.5L15.2 -14.6C15 -14.8 15 -15.2 15.4 -15.2Z',fill:'#e98f8a'},t);n('path',{d:'M16.7 -13.4V-12.4C15.8 -11.2 14.4 -11.4 13.8 -12.2M16.7 -12.4C17.6 -11.2 19 -11.4 19.6 -12.2',fill:'none',stroke:'#1c2136','stroke-width':.55,'stroke-linecap':'round'},t);
  n('path',{d:'M23 -14.4L30.6 -15.6M23 -12.8L30 -11.6M10.4 -14.4L2.6 -15.6M10.4 -12.8L3.4 -11.6',stroke:'#fffdf8','stroke-width':.4,'stroke-linecap':'round',opacity:.85},t);
  return k}
function gd0(a,b){return uni(sub(b,a))}
function posaGatto(k,s){var r=(s.gr||0)*.7,w=s.gw||0,c=s.gc||0,cp=morbida([[-20,.4],[-22.4,-8-r*.4],[-17,-17-r],[-6,-20-r],[5,-18.4-r],[13,-15-r*.5],[19,-8],[19.4,-1],[8,1],[-6,1]]);
  D(k.corpo,cp);D(k.taglio,cp);
  var q=[[-19,-3],[-26,-1],[-29,8],[-28+c*2,18],[-24+c*6,26],[-17+c*8,28-Math.abs(c)*2]];D(k.coda,aperta(q));D(k.punta,aperta([mix(q[4],q[5],.55),q[5]]));
  T(k.testa,'rotate('+f1(-r*.8+w*-4)+' 14 -10)');var a=1-w;met(k.ap,'opacity',w>.5?1:0);
  D(k.och,w>.5?'M0 0':'M19.4 -18C20.4 -16.6 22.8 -16.6 23.8 -18');D(k.oss,w>.5?'M0 0':'M9.2 -18C10.2 -16.6 12.6 -16.6 13.6 -18')}

/* i tre cuscini nel sistema dello schienale: v in avanti, u in su */
var CUS=[
  [[-3,31],[7,33.4],[16,30],[21.4,20],[20.6,8],[14,-.6],[2,-2.4],[-4,8]],
  [[-3,57],[7,60],[16,57.4],[21.6,48],[21,36],[15,27.4],[3,26],[-4,36]],
  [[-6,81],[4,84],[15,81.4],[22,72.6],[22.4,61],[17,53],[3,51],[-6,60]]];
var GUS=[[-3,-8],[-12,-6],[-14,14],[-14,40],[-12.6,62],[-9,77],[-2,82],[5,78],[6,50],[6,20],[5,-6]];
function L(p){return [p[0],-p[1]]}

/* ---------- la posa ---------- */
var F=[37,-44],st={};
function posa(s){for(var k in s)st[k]=s[k];s=st;var b=s.b||0,f=s.f||0,l=s.l||0;
  var lc=dolce(map(l,0,.74)),th=27*lc,rz=7*lc;
  function W(p){var q=rot(p,th,F);return [q[0],q[1]-rz]}
  var tb='translate(0 '+f1(-rz)+') rotate('+f1(th)+' '+F[0]+' '+F[1]+')';
  T(E.corpo1,tb);T(E.corpo2,tb);
  /* schienale */
  var al=8+56*b,B=[-29-2*b,-42+5*b],ts='translate('+pt(B)+') rotate('+f1(-al)+')';
  T(E.sch1,ts);T(E.sch2,ts);
  D(E.guscio,morbida(GUS.map(L)));
  CUS.forEach(function(C,i){var c=E.cus[i],q=C.map(function(p){return p.slice()});
    if(i===0){q[4][1]+=4*b;q[5][1]+=7*b;q[6][1]+=5*b}
    var mo=(s.mo||0)*(i===1?-1:1),pk=(s.pk&&s.pk[i])||0;
    if(mo||pk)q.forEach(function(p,j){if(j>1&&j<6)p[0]+=mo*1.1-pk*(j===3||j===4?6.4:3);if(j===2)p[1]+=pk*1.5+mo*.5;if(j===5)p[1]-=pk*1.4})
    var pl=q.map(L),mp=morbida(pl);D(c.p,mp);D(c.k,mp);if(i)D(c.o,morbida(q.map(function(p){return [p[0]+1,-(p[1]-3.6)]})));
    /* bordo cucito che corre dentro il profilo davanti */
    D(c.b,aperta([[q[1][0]+1,-(q[1][1]-2.6)],[q[2][0]-2.6,-(q[2][1]-2.4)],[q[3][0]-3.4,-(q[3][1]-.6)],[q[4][0]-3.4,-(q[4][1]+1)],[q[5][0]-1.8,-(q[5][1]+2.6)]]));
    D(c.l,aperta([[q[1][0]+3.4,-(q[1][1]-1.7)],[q[2][0]-1.1,-(q[2][1]-1.2)],[q[3][0]-1.5,-(q[3][1]+1.8)]]));
    D(c.w,'M'+pt([-1,-(C[0][1]-5)])+'q4 1.4 7 .2M'+pt([-1.6,-(C[0][1]-11)])+'q3.4 .6 6 -.8M'+pt([0,-(C[7][1]-1)])+'q3 -1.4 6.4 -.6')});
  /* piedi */
  var K=[38+1.5*b,-(47+3*f)],ps=lerp(4,89,f),dg=giu(ps),nr=[-dg[1],dg[0]];       /* nr: dietro il polpaccio */
  var P1=add(add(K,dg,lerp(4,8,f)),nr,lerp(10.4,11.4,f)),P2=add(P1,dg,lerp(31.5,35,f));
  P1=W(P1);P2=W(P2);var pd=uni(sub(P2,P1)),pn=[pd[1],-pd[0]];
  function Q(a,t,v){return add(add(a,pd,t),pn,v)}
  var PL=len(sub(P2,P1));
  D(E.ped,morbida([Q(P1,-2.4,-.6),Q(P1,.8,5),Q(P1,PL*.25,6.7),Q(P1,PL*.47,5.2),Q(P1,PL*.53,5.2),Q(P1,PL*.77,6.8),Q(P1,PL-.8,5.2),Q(P2,2.6,-.4),Q(P2,-.6,-5.8),Q(P1,PL*.5,-6.4),Q(P1,.6,-5.8)]));
  D(E.pedc,aperta([Q(P1,PL*.5,5),Q(P1,PL*.507,2.4),Q(P1,PL*.53,-1.4)])+aperta([Q(P1,0,-2.2),Q(P1,PL*.5,-3.4),Q(P2,-.6,-2.2)])+aperta([Q(P1,PL*.41,3.4),Q(P1,PL*.45,4.2)])+aperta([Q(P1,PL*.57,4.3),Q(P1,PL*.62,3.6)]));
  D(E.pedl,aperta([Q(P1,2,3.9),Q(P1,PL*.24,5.4),Q(P1,PL*.4,4.6)])+aperta([Q(P1,PL*.6,4.7),Q(P1,PL*.77,5.5),Q(P2,-2.6,4)]));
  var S1=W([33,-34]),S2=W([24,-30]);
  D(E.ponte,'M'+pt(W([34,-44]))+'L'+pt(Q(P1,1,3.6))+'L'+pt(Q(P1,1,-3))+'Q'+pt(add(mix(P1,S1,.5),[0,3+5*f]))+' '+pt(S1)+'Z');
  /* i ferri che spingono la pedana */
  var m1=W([22,-22]),m2=W([12,-30]),q1=Q(P1,PL*.2,-3),q2=Q(P1,PL*.62,-3),x1=add(mix(m1,q2,.5),[0,5*(1-f)]),x2=add(mix(m2,q1,.5),[0,8*f]);
  D(E.ferri,'M'+pt(m1)+'L'+pt(x1)+'L'+pt(q2)+'M'+pt(m2)+'L'+pt(x2)+'L'+pt(q1));
  /* seduta davanti */
  D(E.sed,morbida([[20,-46],[31,-47.5],[38,-46.6],[41,-41.6],[39.6,-35.4],[33,-32],[22,-32]]));
  D(E.sedl,'M38.8 -43.6C36.6 -38.6 34 -36 29 -34.6');
  /* bracci del sollevatore */
  var u1=W([20,-12]),u2=W([-14,-12]),u3=W([-6,-16]);
  D(E.leva1,'M18 -3L'+pt(u1));D(E.leva2,'M-20 -3L'+pt(u2));D(E.pist1,'M-28 -4L'+pt(u3));D(E.pist2,'M-28 -4L'+pt(mix([-28,-4],u3,.55)));
  met(E.ombra,'cx',f1(lerp(-2,-8*b+10*f,.8)-6*lc));met(E.ombra,'rx',f1(58+20*b+12*f));

  /* ============ la persona ============ */
  var alt=s.alt||162,kk=(alt-39.5)/122.5,kw=lerp(1,kk,.45),CO=40.5*kk,TI=37.5*kk,BU=44*kk,t=s.t||0,
      wp=s.wp!=null?s.wp:dolce(map(l,.2,.62)),wn=(s.wn!=null?s.wn:dolce(map(b,.76,.9)))*(1-wp),wv=(s.wv!=null?s.wv:dolce(map(b,.36,.5))*(1-dolce(map(b,.76,.9))))*(1-wp),wl=Math.max(0,1-wp-wn-wv);
  function M(a,c,d,e){return typeof a==='number'?a*wl+c*wv+d*wn+e*wp:[a[0]*wl+c[0]*wv+d[0]*wn+e[0]*wp,a[1]*wl+c[1]*wv+d[1]*wn+e[1]*wp]}
  var re=(s.re||0);                                                             /* respiro, da -1 a 1 */
  /* bacino: sulla seduta, alla distanza giusta dallo schienale */
  var hy=-50-1.6*b,dis=26.4-1*b,ar=al*PI/180,hx=B[0]+(dis-(B[1]-hy)*Math.sin(ar))/Math.cos(ar);
  var ls=dolce(map(l,.2,.74)),pp=dolce(map(l,.6,1)),Hs=W([hx+13*ls,hy]),A0,H,Kn,An,a;
  var sg=3+3*f+4*b,K0=[hx+CO*Math.cos(sg*PI/180),hy-CO*Math.sin(sg*PI/180)*.5+1.4],ps0=Math.acos(cl((-K0[1]-7)/TI,-1,1))*180/PI;if(isNaN(ps0))ps0=0;ps0=Math.max(2,ps0);
  var psi=lerp(ps0,89,Math.pow(f,.94)),A1=add(K0,giu(psi),TI);
  A0=[K0[0]+Math.sin(ps0*PI/180)*TI,Math.min(-7,K0[1]+Math.cos(ps0*PI/180)*TI)];
  var ap=[s.dx!=null?s.dx:A0[0]+2,-7],Hp=[ap[0]-1,-(7+(CO+TI)*.998)];
  if(l>0.001){var hm=mix(Hs,Hp,pp),arco=Math.sin(pp*PI);H=[hm[0]+arco*5,hm[1]+arco*3.4];An=mix(A0,ap,map(l,0,.3));Kn=piega(H,An,CO,TI,-1).k;An=[An[0],An[1]]}
  else{H=[hx,hy];Kn=K0;An=A1}
  a=al-1.4-1.2*b;if(l>0.001)a=lerp(a-th*.92,lerp(-30,1.5,dolce(map(l,.76,1))),dolce(map(l,.34,.8)));
  a+=(s.da||0);
  if(E.tac){T(E.tac,'translate(38 '+f1(-(s.alt||162))+')');var vt=(s.t||0)*2;D(E.vap,'M0 -36C'+pt([-3+Math.sin(vt)*2,-41])+' '+pt([3+Math.sin(vt+1)*2,-45])+' '+pt([Math.sin(vt+2)*2,-50]))}
  if(E.gk&&o.vuota){T(E.gat,'translate('+pt(W([-4,-61]))+')');posaGatto(E.gk,s)}
  else if(E.gk){var gp=s.gp||0;met(E.gat,'display',gp>.001?'inline':'none');if(gp>.001){
    /* dal tappeto alle gambe, con un salto */
    var su0=add(mix(Kn,An,.44),[gd0(Kn,An)[1]*6.6,-gd0(Kn,An)[0]*6.6]),g0=[168,-1],ge=dolce(gp),gx=lerp(g0[0],su0[0],ge),gy=lerp(g0[1],su0[1],ge)-Math.sin(gp*PI)*34,gi=Math.atan2(An[1]-Kn[1],An[0]-Kn[0])*180/PI,st1=Math.sin(gp*PI);
    T(E.gat,'translate('+f1(gx)+' '+f1(gy)+') rotate('+f1(gi*gp+Math.cos(gp*PI)*26*(gp<1?1:0)*Math.min(1,st1*2.4))+') scale('+f1(.86+st1*.12)+' '+f1(.86-st1*.08)+')');posaGatto(E.gk,s)}}
  /* cartellino e filo */
  if(E.cart){var an=W([20,-62.6]),ca=s.ca||0;T(E.cart,'translate('+pt(an)+') rotate('+f1(ca)+')');var r5=rot([0,7.4],ca,[0,0]);D(E.spago,'M'+pt([an[0]-1.6,an[1]+.4])+'L'+pt(add(an,r5))+'L'+pt([an[0]+1.6,an[1]+.4]))}
  if(E.filo&&s.presa){var pa=W([-12,-14]),pz=s.presa,df=s.dritto?'M'+pt(pa)+'C'+pt([pa[0]-6,10])+' '+pt([pz[0]-4,Math.max(12,pz[1]-26)])+' '+pt(pz):'M'+pt(pa)+'C'+pt([pa[0]-2,14])+' '+pt([lerp(pa[0],pz[0],.45),20])+' '+pt([lerp(pa[0],pz[0],.62),12])+'S'+pt([pz[0]-26,pz[1]+4])+' '+pt(pz);
    D(E.filo,df);D(E.filol,df)}
  var u=su(a),v=dav(a),S=add(H,u,BU),J=add(add(S,u,-4.4),v,.6),NK=add(S,u,3.4);
  /* testa */
  var ga=M(15-a*.12,-3-a*.2,-a*.86,2-a*.12)+(s.dg||0),hu=su(-ga),mid=uni(add(u,hu)),C=add(add(S,mid,9.6),hu,8.8);
  if(wn>0)C=add(C,dav(a),-2.2*wn);
  st.C=C;T(E.testa,'translate('+pt(C)+') rotate('+f1(ga)+')');
  faccia(cl(M(0,.12,.62,.2)+(s.dbo||0),0,1),cl(M(.5,.04,1,.1)+(s.dp||0),0,1),M(.9,1.1,0,.8)+(s.px||0),M(1.2,-.1,0,0)+(s.py||0),M(.1,.75,0,.6)+(s.ds||0),M(.7,.6,.2,1.2),M(.35,0,.2,0));
  D(E.collo,arto([add(S,u,-6),add(C,su(-ga),-6)],[6.4,6.4]));
  /* da dove esce il «ronf» */
  if(E.ronf)for(var ri=0;ri<3;ri++){var rt=((t*.24+ri/3)%1),re2=s.ron||0,bx=add(C,rot([15,7],ga,[0,0]));met(E.ronf[ri],'opacity',f1(re2*map(rt,0,.16)*(1-map(rt,.62,1))));if(re2>.01){T(E.ronf[ri],'translate('+pt([bx[0]+9+rt*40+Math.sin(rt*7+ri)*2.4,bx[1]-8-rt*31*(s.rs||1)])+') rotate('+f1(Math.sin(rt*6+ri*2)*9)+') scale('+f1(.72+rt*.75)+')')}}
  /* busto */
  T(E.bus,'translate('+pt(H)+') rotate('+f1(-a)+')');
  var bq=CH.busto.map(function(p,i){var g=(p[0]>9&&p[1]<32)?1:p[0]>9?.6:0;return [p[0]*kw+g*re*.75,-p[1]*(p[1]>0?kk:1)-(p[1]>30?re*.35:0)]});
  D(E.bup,morbida(bq));T(E.bud,'translate('+f1(re*.6)+' 0) scale('+f1(kw)+' '+f1(kk)+')');
  /* gambe */
  var gd=uni(sub(An,Kn)),fr=(l>0.001?0:-(psi-ps0)*.9)+(s.pf||0),fr2=(l>0.001?0:-(psi-ps0)*.9)+(s.pf2||0),st0=wp,lei=CH===LEI;
  function gamba(dx,dy,go,stp,pi,q){var h=add(H,[dx,dy]),k1=add(Kn,[dx,dy]),a1=add(An,[dx*.9,dy]);
    if(lei){var hem=add(k1,gd,lerp(17,20,st0)*kk);D(go,arto([h,k1,hem],[12*kw,lerp(8.8,11.6,st0)*kw,lerp(8.2,13.4,st0)*kw],1));
      D(stp,arto([add(k1,gd,6),add(k1,gd,TI*.42),add(a1,gd,2)],[5.4,5.6,3.5]))}
    else{D(go,arto([h,k1,add(a1,gd,-1.5)],[11.4*kw,8.2*kw,6.4*kw],1));D(stp,arto([add(a1,gd,-7),add(a1,gd,2)],[3.8,3.6]))}
    T(pi,'translate('+pt(a1)+') rotate('+f1(q)+')')}
  gamba(3.4,-.6,E.goL,E.stL,E.piL,fr2);gamba(0,0,E.go,E.st,E.pi,fr);
  if(lei){var hm2=add(Kn,gd,lerp(17,20,st0)*kk),nn=[gd[1],-gd[0]];D(E.gof,'M'+pt(add(add(hm2,gd,-1.6),nn,lerp(6.6,11,st0)*kw))+'L'+pt(add(add(hm2,gd,-1.6),nn,-lerp(6.6,11,st0)*kw)))}
  else D(E.gof,'M'+pt(mix(H,Kn,.75))+'L'+pt(mix(Kn,An,.8)));
  /* libro: in mano, poi sulla pancia, poi sotto braccio */
  var Bl=add(C,rot([31,20],ga*.4,[0,0])),Bp=add(add(H,u,17*kk),v,17.4+re*.8+(lei?0:2.4)),Bs=add(H,[17,-12]);
  var bp=M(Bl,Bp,Bp,Bs),br=M(16+ga*.5+(s.dl||0),-a+2,-a+2,8),lw=M(12,4.6,4.6,5),lh=11;
  T(E.libro,'translate('+pt(bp)+') rotate('+f1(br)+')');
  var w2=lw/2,pg=M(3.2,2.4,2.4,2);
  D(E.lib1,'M'+pt([-w2-pg*.55,-lh+1])+'L'+pt([w2,-lh+.4])+'L'+pt([w2,lh-.4])+'L'+pt([-w2-pg*.55,lh-1])+'Z');
  D(E.libr,'M'+pt([-w2-pg*.1,-lh+1.4])+'V'+f1(lh-1.4)+'M'+pt([-w2+pg*.25,-lh+1])+'V'+f1(lh-1));
  D(E.lib2,'M'+pt([-w2+pg*.4,-lh])+'Q'+pt([w2*.6,-lh-1])+' '+pt([w2+.8,-lh+.2])+'L'+pt([w2+.8,lh-.2])+'Q'+pt([w2*.6,lh+1])+' '+pt([-w2+pg*.4,lh])+'Z');
  D(E.lib3,'M'+pt([-w2+pg*.4+lw*.2,-lh+4])+'L'+pt([w2-lw*.16,-lh+4])+'V'+f1(-lh+9)+'L'+pt([-w2+pg*.4+lw*.2,-lh+9])+'Z');met(E.lib3,'opacity',f1(map(lw,6,10)));
  D(E.lib4,'M'+pt([w2-.8,-lh+.1])+'L'+pt([w2+.8,-lh+.2])+'V'+f1(lh-.2)+'L'+pt([w2-.8,lh-.1])+'Z');
  /* braccia */
  var OM=26*lerp(1,kk,.8),AV=22*lerp(1,kk,.8);
  function braccio(T0,p,q,gir,dx,dy){var j=add(J,[dx,dy]),r=piega(j,T0,OM,AV,1);D(p,arto([j,r.k,r.t],[6.6*kw,5.3*kw,4.1*kw]));
    var g=Math.atan2(r.t[1]-r.k[1],r.t[0]-r.k[0])*180/PI;T(q,'translate('+pt(add(r.t,uni(sub(r.t,r.k)),2.6-2.2*wn))+') rotate('+f1(g+gir)+')');return r}
  var brl=rot([-1,9.4],br,[0,0]),appo=W([5+3*b,-65.6]),pan=add(add(H,u,14*kk),v,18.8+re*.8+(lei?0:2.6)),
      spi=W([31,-66.5]),fia=add(add(H,u,6),v,9.5),lift=mix(spi,fia,dolce(map(l,.74,1)));
  var ob=M(add(bp,brl),appo,pan,lift),gm=M(-14,6,72,lerp(20,64,map(l,.74,1))),ci=s.ci||0;
  if(ci){ob=mix(ob,add(J,[35+(s.cx||0)*3.4,-23]),ci);gm=lerp(gm,-6+(s.cx||0)*17,ci)}
  var r1=braccio(ob,E.br,E.ma,gm,0,0);T(E.pol,'translate(1 -1) scale('+f1(cl(wl*1.6-.5+Math.max(map(l,.78,.9),ci)*wp*1.2,.01,1))+') translate(-1 1)');
  D(E.bro,arto([add(J,v,1.2),add(r1.k,[1.6,-.4]),add(mix(r1.k,r1.t,.8),[.6,1.2])],[6.4*kw,5.4*kw,4*kw]));
  /* polsino e piega del gomito */
  var pd1=uni(sub(r1.t,r1.k)),pn1=[-pd1[1],pd1[0]];
  D(E.brp,'M'+pt(add(add(r1.t,pd1,-1.2),pn1,3.7*kw))+'L'+pt(add(add(r1.t,pd1,-1.2),pn1,-3.7*kw))+aperta([add(r1.k,uni(add(uni(sub(J,r1.k)),pd1)),5),add(r1.k,uni(add(uni(sub(J,r1.k)),pd1)),2.2)]));
  /* colletto, sopra la spalla */
  var c1=add(add(S,u,4.6),v,-5.4),c2=add(add(S,u,lei?1.4:2.4),v,-6.6),c3=add(add(S,u,lei?-3.4:-.6),v,lei?1.4:.6),c4=add(add(S,u,-6.6),v,lei?9.6:8.8),c5=add(add(S,u,-1.4),v,8),c6=add(add(S,u,2.6),v,1.6);
  D(E.col,morbida([c1,c2,c3,c4,c5,c6],.9));D(E.cob,aperta([add(c2,u,-.4),add(c3,u,-.5),add(c4,u,-.6)]));
  var ob2=M(add(bp,rot([-3,7],br,[0,0])),add(add(H,u,16*kk),v,8),add(add(H,u,14*kk),v,8),mix(W([29,-66]),add(Bs,[-7,3]),dolce(map(l,.74,1))));
  braccio(ob2,E.brL,E.maL,M(-20,8,6,-30),3,-.8);
}
if(o.vuota)E.pers.style.display='none';
vesti(o.chi);
colore(o.colore||'#eba63a');
posa({b:0,f:0,l:0,t:0,alt:o.alt||162});
function luci(q){if(!E.notte)return;met(E.alone,'opacity',f1(q.l));met(E.paro,'opacity',f1((1-q.l)*.72));met(E.notte,'opacity',f1(q.n*E.not0));met(E.tv,'opacity',f1(q.t));met(E.notte,'display',q.n<.01?'none':'inline');met(E.tv,'display',q.t<.01?'none':'inline');
  if(q.o!=null){T(E.lan2,'rotate('+f1(q.o*360%360)+')');T(E.lan1,'rotate('+f1(q.o*30%360)+')')}}
return {posa:posa,colore:colore,luci:luci,vesti:function(c){vesti(c);posa({})},E:E,st:st,n:n};
};
