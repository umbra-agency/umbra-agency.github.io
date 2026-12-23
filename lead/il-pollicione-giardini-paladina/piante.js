/* Le piante del vivaio, costruite da codice: tronchi, foglie su cartoncini, fiori e frutti.
   Ogni pianta segue il mese: colore, foglie presenti, fioritura. Misure in metri. */
(function(){
'use strict';
var T=window.THREE;if(!T)return;
var PI=Math.PI,V3=T.Vector3;
function caso(s){return function(){s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function v(x,y,z){return new V3(x,y,z)}
function lin(h){var c=new T.Color(h).convertSRGBToLinear();return[c.r,c.g,c.b]}
function mix(a,b,t){return a+(b-a)*t}
function sat(x){return x<0?0:x>1?1:x}
function liscio(a,b,x){x=sat((x-a)/(b-a));return x*x*(3-2*x)}

/* ------------------------------------------------ rumore */
function h3(x,y,z){var s=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-Math.floor(s)}
function rum(x,y,z){var a=Math.floor(x),b=Math.floor(y),c=Math.floor(z),u=x-a,w=y-b,q=z-c;u=u*u*(3-2*u);w=w*w*(3-2*w);q=q*q*(3-2*q);
  function L(p,r,t){return p+(r-p)*t}
  return L(L(L(h3(a,b,c),h3(a+1,b,c),u),L(h3(a,b+1,c),h3(a+1,b+1,c),u),w),L(L(h3(a,b,c+1),h3(a+1,b,c+1),u),L(h3(a,b+1,c+1),h3(a+1,b+1,c+1),u),w),q)}

/* ------------------------------------------------ atlante delle foglie: rosso = luce, verde = forma, blu = tinta */
var CELLE=4,LATO=256,CE={ulivo:0,palmata:1,frastagliata:2,ovale:3,carpino:4,camelia:5,minuta:6,aghi:7,pannocchia:8,azalea:9,fiorecam:10,fioremel:11,piuma:12,terra:13,sughera:14,ago2:15};
function atlante(){
  var c=document.createElement('canvas');c.width=c.height=CELLE*LATO;var g=c.getContext('2d');g.fillStyle='rgb(150,0,110)';g.fillRect(0,0,c.width,c.height);
  function col(l,t){return 'rgb('+Math.round(sat(l)*255)+',255,'+Math.round(sat(t)*255)+')'}
  function cella(i,f){g.save();g.beginPath();g.rect(i%CELLE*LATO+3,Math.floor(i/CELLE)*LATO+3,LATO-6,LATO-6);g.clip();g.translate(i%CELLE*LATO,Math.floor(i/CELLE)*LATO);g.scale(LATO,LATO);f(caso(i*97+5));g.restore()}
  /* una foglia: due metà, una in luce e una in ombra, e la nervatura */
  function foglia(x,y,l,w,a,L,t,pancia){pancia=pancia||.45;g.save();g.translate(x,y);g.rotate(a);
    g.beginPath();g.moveTo(0,0);g.bezierCurveTo(w*.9,-l*pancia*.5,w*.8,-l*(pancia+.3),0,-l);g.bezierCurveTo(-w*.8,-l*(pancia+.3),-w*.9,-l*pancia*.5,0,0);g.fillStyle=col(L,t);g.fill();
    g.beginPath();g.moveTo(0,0);g.bezierCurveTo(w*.9,-l*pancia*.5,w*.8,-l*(pancia+.3),0,-l);g.closePath();g.fillStyle=col(L*.74,t+.04);g.fill();
    g.beginPath();g.moveTo(0,0);g.lineTo(0,-l*.92);g.lineWidth=Math.max(.0035,w*.06);g.strokeStyle=col(L*1.22,t);g.stroke();g.restore()}
  function rametto(x0,y0,x1,y1,w){g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo((x0+x1)/2+.02,(y0+y1)/2,x1,y1);g.lineWidth=w;g.lineCap='round';g.strokeStyle=col(.36,.2);g.stroke()}
  /* ulivo: rametti sottili, foglie strette a coppie, alcune mostrano il rovescio d'argento */
  cella(CE.ulivo,function(r){[[.5,.99,.52,.07,0],[.5,.86,.2,.3,-.6],[.5,.8,.82,.27,.6],[.5,.95,.12,.66,-1.05],[.5,.93,.9,.62,1.05]].forEach(function(q){rametto(q[0],q[1],q[2],q[3],.011);
      for(var i=1;i<=8;i++){var k=i/8,x=mix(q[0],q[2],k),y=mix(q[1],q[3],k);[-1,1].forEach(function(s){var ar=r()<.36;foglia(x,y,.15+.05*r(),.021+.007*r(),q[4]+s*(.62-.3*k)+(r()-.5)*.35,ar?.86+.14*r():.42+.26*r(),ar?.82+.18*r():.1+.3*r(),.5)})}
      foglia(q[2],q[3],.13,.02,q[4],.6,.3)})});
  /* acero palmato: stelle a sette punte */
  function stella(x,y,R,a,L,t,n,fine){for(var i=0;i<n;i++){var k=i-(n-1)/2,an=a+k*(n>5?.56:.66),l=R*(1-Math.abs(k)*.15-(Math.abs(k)>2?.14:0));foglia(x,y,l,R*(fine?.055:.155),an,L*(.9+.12*(i%2)),t,.42);
      if(fine)for(var j=2;j<7;j++)[-1,1].forEach(function(s){var d=l*j/7.4;foglia(x+Math.sin(an)*d,y-Math.cos(an)*d,R*.2*(1-j/9.5),R*.026,an+s*.62,L,t,.4)})}
    g.beginPath();g.moveTo(x,y);g.lineTo(x-Math.sin(a)*R*.55,y+Math.cos(a)*R*.55);g.lineWidth=.008;g.strokeStyle=col(.4,.7);g.stroke()}
  cella(CE.palmata,function(r){[[.5,.4,.33,0],[.24,.58,.27,-.7],[.77,.6,.27,.75],[.5,.86,.28,.15],[.2,.27,.22,-.35],[.8,.25,.22,.4],[.48,.62,.2,2.6]].forEach(function(q){stella(q[0],q[1],q[2],q[3]+(r()-.5)*.3,.52+.42*r(),r(),7)})});
  /* acero dissectum: pizzo che pende */
  cella(CE.frastagliata,function(r){[[.5,.36,.35,PI],[.26,.3,.3,PI+.35],[.75,.3,.3,PI-.35],[.36,.62,.32,PI+.12],[.66,.62,.32,PI-.12],[.5,.08,.26,PI]].forEach(function(q){stella(q[0],q[1],q[2],q[3]+(r()-.5)*.2,.5+.45*r(),r(),7,true)})});
  /* foglie ovali a coppie: lagerstroemia e melograno */
  cella(CE.ovale,function(r){[[.5,1,.5,.06,0],[.5,.72,.14,.34,-.8],[.5,.66,.86,.3,.8],[.5,.94,.12,.74,-1.2],[.5,.92,.88,.72,1.2]].forEach(function(q){rametto(q[0],q[1],q[2],q[3],.012);for(var i=1;i<=5;i++){var k=i/5,x=mix(q[0],q[2],k),y=mix(q[1],q[3],k);[-1,1].forEach(function(s){foglia(x,y,.165+.045*r(),.062+.014*r(),q[4]+s*(.9-.35*k)+(r()-.5)*.35,.5+.45*r(),r(),.4)})}foglia(q[2],q[3],.15,.055,q[4],.8,.6)})});
  /* carpino: foglie dentate con le nervature a pettine */
  cella(CE.carpino,function(r){[[.5,.5,.4,.02],[.25,.62,.34,-.75],[.76,.64,.34,.8],[.5,.98,.42,-.1],[.2,.3,.27,-.4],[.8,.3,.27,.45],[.13,.95,.3,-.9],[.87,.96,.3,.9]].forEach(function(q){var L=.5+.42*r(),t=r();foglia(q[0],q[1],q[2],q[2]*.36,q[3],L,t,.42);g.save();g.translate(q[0],q[1]);g.rotate(q[3]);g.lineWidth=.004;g.strokeStyle=col(L*.62,t);for(var i=1;i<8;i++){var y=-q[2]*i/9;g.beginPath();g.moveTo(0,y);g.lineTo(q[2]*.24,y-q[2]*.13);g.moveTo(0,y);g.lineTo(-q[2]*.24,y-q[2]*.13);g.stroke()}g.restore()})});
  /* camelia: foglie larghe e lucide, con il riflesso */
  cella(CE.camelia,function(r){[[.5,.55,.42,.05],[.22,.62,.36,-.85],[.78,.64,.36,.85],[.5,.99,.42,-.2],[.17,.3,.28,-.35],[.83,.3,.28,.4],[.14,.98,.3,-.8],[.86,.98,.3,.75]].forEach(function(q){var L=.36+.3*r();foglia(q[0],q[1],q[2],q[2]*.42,q[3],L,r()*.6,.45);g.save();g.translate(q[0],q[1]);g.rotate(q[3]);g.beginPath();g.ellipse(-q[2]*.11,-q[2]*.55,q[2]*.035,q[2]*.2,-.12,0,7);g.fillStyle=col(1,1);g.fill();g.restore()})});
  /* foglioline fitte: azalea, sughera giovane */
  cella(CE.minuta,function(r){for(var i=0;i<46;i++){var a=r()*2*PI,d=Math.sqrt(r())*.4;foglia(.5+Math.cos(a)*d,.52+Math.sin(a)*d,.13+.04*r(),.042,a+PI/2+(r()-.5)*1.1,.42+.55*r(),r(),.45)}});
  /* aghi a ciuffi per i palchi del bonsai */
  cella(CE.aghi,function(r){[[.5,.7],[.24,.74],[.77,.74],[.38,.5],[.64,.5],[.5,.95],[.14,.95],[.86,.95]].forEach(function(q){for(var i=0;i<26;i++){var a=(r()-.5)*2.7,l=.2+.12*r();g.beginPath();g.moveTo(q[0],q[1]);g.quadraticCurveTo(q[0]+Math.sin(a)*l*.6,q[1]-Math.cos(a)*l*.5,q[0]+Math.sin(a)*l,q[1]-Math.cos(a)*l);g.lineWidth=.011;g.lineCap='round';g.strokeStyle=col(.35+.6*r(),r());g.stroke()}})});
  /* lagerstroemia: pannocchia di petali increspati */
  cella(CE.pannocchia,function(r){for(var i=0;i<170;i++){var k=Math.pow(r(),.75),w=.44*Math.pow(1-k,.62)*Math.sqrt(Math.max(.12,1-Math.pow(1-k,5)*.7)),x=.5+(r()*2-1)*w*(.75+.4*Math.sin(k*19)),y=.95-k*.88,R=.03+.028*r();g.beginPath();for(var j=0;j<=12;j++){var a=j/12*2*PI,q=R*(1+.3*Math.sin(j*2.6+i));g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.fillStyle=col(.5+.5*r()*(1.1-Math.abs(x-.5)),r());g.fill()}});
  /* azalea: mazzetti di fiori a cinque petali */
  function fiore(x,y,R,n,L,t,cu,tc){for(var i=0;i<n;i++){var a=i/n*2*PI+x*9;g.beginPath();g.ellipse(x+Math.cos(a)*R*.52,y+Math.sin(a)*R*.52,R*.54,R*.4,a,0,7);g.fillStyle=col(L*(.8+.26*(i%2)),t);g.fill()}g.beginPath();g.arc(x,y,R*cu,0,7);g.fillStyle=col(L*.8,tc);g.fill()}
  cella(CE.azalea,function(r){[[.5,.5,.2],[.23,.36,.17],[.76,.34,.17],[.24,.7,.17],[.75,.71,.18],[.5,.15,.13],[.5,.86,.13],[.08,.54,.1],[.92,.54,.1]].forEach(function(q){fiore(q[0],q[1],q[2],5,.72+.28*r(),.15+.6*r(),.16,0)})});
  /* camelia: un fiore grande con il cuore giallo (tinta piena = giallo) */
  cella(CE.fiorecam,function(){fiore(.5,.5,.44,7,.96,.08,.1,.08);fiore(.5,.5,.3,6,.82,.12,.1,.1);for(var i=0;i<20;i++){var a=i/20*2*PI,d=.03+.07*(i%3)/2;g.beginPath();g.arc(.5+Math.cos(a)*d,.5+Math.sin(a)*d,.024,0,7);g.fillStyle=col(.95,1);g.fill()}});
  cella(CE.fioremel,function(r){[[.5,.5,.26],[.24,.72,.17],[.77,.7,.18]].forEach(function(q){fiore(q[0],q[1],q[2],6,.8+.2*r(),.4+.4*r(),.2,1)})});
  /* graminacee: la piuma */
  cella(CE.piuma,function(r){for(var i=0;i<150;i++){var k=i/150,y=.97-k*.92,w=.17*Math.sin(Math.min(1,k*1.25+.12)*PI*.92)+.015,s=i%2?1:-1,l=w*(.6+.5*r());g.beginPath();g.moveTo(.5,y);g.quadraticCurveTo(.5+s*l*.5,y-.05,.5+s*l,y-.02-.05*r());g.lineWidth=.009;g.strokeStyle=col(.6+.4*r(),r());g.stroke()}rametto(.5,1,.5,.1,.01)});
  /* foglie cadute, viste dall'alto */
  cella(CE.terra,function(r){for(var i=0;i<9;i++)stella(.16+.34*(i%3)+(r()-.5)*.12,.2+.31*Math.floor(i/3)+(r()-.5)*.12,.13+.04*r(),r()*6.3,.5+.45*r(),r(),5)});
  cella(CE.sughera,function(r){for(var i=0;i<30;i++){var a=r()*2*PI,d=Math.sqrt(r())*.38;foglia(.5+Math.cos(a)*d,.55+Math.sin(a)*d,.17+.05*r(),.066,a+PI/2+(r()-.5)*1.2,.36+.6*r(),r(),.42)}});
  cella(CE.ago2,function(r){for(var i=0;i<40;i++){var a=r()*2*PI,d=Math.sqrt(r())*.36;foglia(.5+Math.cos(a)*d,.52+Math.sin(a)*d,.11+.05*r(),.03,a+PI/2+(r()-.5),.4+.6*r(),r(),.45)}});
  var t=new T.CanvasTexture(c);t.anisotropy=4;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.canvas=c;return t}

/* ------------------------------------------------ raccoglitori di geometria */
function Foglie(r){this.r=r;this.P=[];this.C=[];this.N=[];this.U=[];this.D=[];this.I=[]}
/* c centro del gambo, su = verso la punta, n = faccia, N = normale morbida, tipo 0 foglie 1 fiori 2 frutti/pennacchi 3 a terra */
Foglie.prototype.carta=function(c,su,n,l,w,cella,N,ao,tipo,fase){var b=this.P.length/3,r=this.r,x=new V3().crossVectors(su,n).normalize(),u0=(cella%CELLE)/CELLE,v0=1-(Math.floor(cella/CELLE)+1)/CELLE,s=1/CELLE,m=.012*s*4,tq=r(),f=fase===undefined?r():fase;
  for(var j=0;j<2;j++)for(var i=0;i<2;i++){var a=(i-.5)*w,q=j*l;this.P.push(c.x+x.x*a+su.x*q,c.y+x.y*a+su.y*q,c.z+x.z*a+su.z*q);this.C.push(c.x,c.y,c.z);this.N.push(N.x,N.y,N.z);this.U.push(u0+m+(s-2*m)*i,v0+m+(s-2*m)*j);this.D.push(f,ao,tipo,tq)}
  this.I.push(b,b+1,b+3,b,b+3,b+2)};
/* nuvola di rametti su un ellissoide */
Foglie.prototype.nuvola=function(o){var r=this.r,c=v(o.c[0],o.c[1],o.c[2]),R=o.r,A=o.asse?v(o.asse[0],o.asse[1],o.asse[2]):null,n=o.n;
  for(var i=0;i<n;i++){var z=r()*2-1,a=r()*2*PI,q=Math.sqrt(1-z*z),d=v(q*Math.cos(a),z,q*Math.sin(a));if(o.sotto!==undefined&&d.y<o.sotto){d.y=o.sotto+(d.y-o.sotto)*.15;d.normalize()}
    var k=(o.vuoto||.55)+(1-(o.vuoto||.55))*Math.pow(r(),.6),g=1+(rum(d.x*2.2+c.x*3,d.y*2.2+c.y*3,d.z*2.2+c.z*3)-.5)*(o.mosso===undefined?.5:o.mosso),p=v(c.x+d.x*R[0]*k*g,c.y+d.y*R[1]*k*g,c.z+d.z*R[2]*k*g);
    var nl=v(d.x/R[0],d.y/R[1],d.z/R[2]).normalize(),N=nl.clone();if(A)N.lerp(p.clone().sub(A).normalize(),.45).normalize();
    var su=nl.clone().multiplyScalar(o.fuori===undefined?.8:o.fuori);su.y+=(o.alto===undefined?.55:o.alto);su.x+=(r()-.5)*.9;su.y+=(r()-.5)*.7;su.z+=(r()-.5)*.9;su.normalize();
    var f=v(r()-.5,r()-.5,r()-.5).add(nl.clone().multiplyScalar(o.piatte||.35)).cross(su).cross(su).negate().normalize(),l=o.l*(.75+.5*r()),ao=mix(.42,1,liscio(.5,1,k))*mix(.62,1,sat(d.y*.6+.55));
    p.addScaledVector(su,-l*.45);this.carta(p,su,f,l,l*(o.larg||1),o.cella,N,ao,o.tipo||0)}};
Foglie.prototype.geo=function(){var g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.P,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.N,3));g.setAttribute('uv',new T.Float32BufferAttribute(this.U,2));g.setAttribute('aC',new T.Float32BufferAttribute(this.C,3));g.setAttribute('aD',new T.Float32BufferAttribute(this.D,4));g.setIndex(this.I);return g};

function Solidi(){this.P=[];this.N=[];this.K=[];this.M=[];this.I=[]}
/* K colore lineare, M: x = tipo di superficie, y = luce propria di sera, z = 0..1 altezza lungo il ramo */
Solidi.prototype.punto=function(p,n,c,m,e,h){this.P.push(p.x,p.y,p.z);this.N.push(n.x,n.y,n.z);this.K.push(c[0],c[1],c[2]);this.M.push(m||0,e||0,h||0)};
Solidi.prototype.tubo=function(pts,rr,lati,c0,c1,m,o){o=o||{};var cu=new T.CatmullRomCurve3(pts),ns=o.seg||Math.max(4,pts.length*4),b=this.P.length/3,fr=cu.computeFrenetFrames(ns,false),n=new V3(),p=new V3(),ce=new V3();
  for(var j=0;j<=ns;j++){var t=j/ns;cu.getPoint(t,ce);var k=t*(rr.length-1),i0=Math.min(rr.length-2,Math.floor(k)),R=mix(rr[i0],rr[i0+1],k-i0);
    for(var i=0;i<=lati;i++){var a=i/lati*2*PI,ca=Math.cos(a),sa=Math.sin(a);n.set(0,0,0).addScaledVector(fr.normals[j],ca).addScaledVector(fr.binormals[j],sa);var g=1+(o.nodi?(rum(ca*1.6+pts[0].x*9,sa*1.6+pts[0].z*9,t*pts.length*o.nodi)-.5)*.5:0);p.copy(ce).addScaledVector(n,R*g);var q=o.ombra?1-o.ombra*(1-t)*(1-t):1;this.punto(p,n,[mix(c0[0],c1[0],t)*q,mix(c0[1],c1[1],t)*q,mix(c0[2],c1[2],t)*q],m,0,t);
      if(j<ns&&i<lati){var s=b+j*(lati+1)+i;this.I.push(s,s+lati+1,s+1,s+1,s+lati+1,s+lati+2)}}}};
/* tronco vecchio: tanti fusti fusi insieme, avvitati, con le radici che si allargano */
Solidi.prototype.ceppo=function(o){var nu=o.nu||72,nw=o.nv||34,b=this.P.length/3,P=[],K=[],r0=o.R,s=o.seme||1,i,j;
  for(j=0;j<=nw;j++){var t=j/nw,y=o.h*t,R=r0*(1-.22*liscio(0,.5,t)+o.svaso*Math.exp(-t*7.5)+(o.testa||.12)*liscio(.7,1,t)),cx=(o.piega||[0,0])[0]*t*t,cz=(o.piega||[0,0])[1]*t*t;
    for(i=0;i<=nu;i++){var th=i/nu*2*PI,a=th+o.avvita*t,l1=Math.abs(Math.cos(a*o.fusti/2+s)),l2=Math.abs(Math.cos(a*(o.fusti*1.5+.5)/1+s*2.3+t*2.4)),co=Math.cos(th),si=Math.sin(th),nz=rum(co*2.1+s*7,y*2.4/o.h+s,si*2.1),nf=rum(co*6+s,y*9/o.h,si*6);
      var am=.45+1.15*rum(co*1.5+s*3,s,si*1.5),f=1+o.solchi*(Math.pow(l1,.62)-.62)*(1+1.1*am*Math.exp(-t*6))+o.solchi*.42*(Math.pow(l2,.7)-.6)*(1+1.2*Math.exp(-t*7))+(nz-.5)*o.bozzi*(1+.7*Math.exp(-t*6))+(nf-.5)*o.bozzi*.4,q=R*f*(1-.62*liscio(.84,1,t)*(o.chiusa===undefined?1:o.chiusa));
      if(o.cavo){var dv=Math.hypot((((th-o.cavo[0]+PI)%(2*PI)+2*PI)%(2*PI)-PI)*1.3,(t-o.cavo[1])*2.4);q*=1-.42*Math.exp(-dv*dv*26)}
      P.push(v(cx+co*q,y+(j===nw?-.02:0),cz+si*q));var buio=mix(.34,1,liscio(.12,.75,l1))*mix(.72,1,liscio(.1,.6,l2))*mix(.8,1.12,nf);if(o.cavo&&dv<.2)buio*=mix(.16,1,sat(dv/.2));
      var mu=liscio(.58,.72,rum(co*1.7+9,y*2.2,si*1.7+4))*.55*(1-t*.7);K.push([mix(o.c0[0],o.c1[0],nz)*buio,mix(o.c0[1],o.c1[1],nz)*buio,mix(o.c0[2],o.c1[2],nz)*buio].map(function(x,e){return mix(x,o.muschio[e]*buio,mu)}))}}
  function at(j,i){return P[j*(nu+1)+((i%nu)+nu)%nu]}
  for(j=0;j<=nw;j++)for(i=0;i<=nu;i++){var e1=at(j,i+1).clone().sub(at(j,i-1)),e2=at(Math.min(nw,j+1),i).clone().sub(at(Math.max(0,j-1),i)),n=e2.cross(e1).normalize();this.punto(P[j*(nu+1)+i],n,K[j*(nu+1)+i],1,0,j/nw);if(j<nw&&i<nu){var q0=b+j*(nu+1)+i;this.I.push(q0,q0+nu+1,q0+1,q0+1,q0+nu+1,q0+nu+2)}}
  /* il coperchio */
  var ct=this.P.length/3,top=v((o.piega||[0,0])[0],o.h*1.02,(o.piega||[0,0])[1]);this.punto(top,v(0,1,0),o.c0,1,0,1);for(i=0;i<nu;i++)this.I.push(ct,b+nw*(nu+1)+i+1,b+nw*(nu+1)+i)};
Solidi.prototype.sfera=function(c,R,col,m,sy,e){var b=this.P.length/3,nu=12,nw=8;for(var j=0;j<=nw;j++)for(var i=0;i<=nu;i++){var a=i/nu*2*PI,t=j/nw*PI,n=v(Math.sin(t)*Math.cos(a),Math.cos(t),Math.sin(t)*Math.sin(a));this.punto(v(c.x+n.x*R,c.y+n.y*R*(sy||1),c.z+n.z*R),n,col,m||0,e||0,.9);if(j<nw&&i<nu){var s=b+j*(nu+1)+i;this.I.push(s,s+1,s+nu+1,s+1,s+nu+2,s+nu+1)}}};
/* scatola con gli spigoli smussati */
Solidi.prototype.scatola=function(x,y,z,w,h,d,col,m,e,sm){sm=sm===undefined?.02:sm;var X=w/2,Y=h/2,Z=d/2,S=Math.min(sm,X*.8,Y*.8,Z*.8),self=this;
  function faccia(a,b2,c2,d2,n){var b=self.P.length/3;[a,b2,c2,d2].forEach(function(p){self.punto(v(x+p[0],y+p[1],z+p[2]),v(n[0],n[1],n[2]).normalize(),col,m||0,e||0,(p[1]+Y)/h)});self.I.push(b,b+1,b+2,b,b+2,b+3)}
  var x1=X-S,y1=Y-S,z1=Z-S;
  faccia([-x1,-y1,Z],[x1,-y1,Z],[x1,y1,Z],[-x1,y1,Z],[0,0,1]);faccia([x1,-y1,-Z],[-x1,-y1,-Z],[-x1,y1,-Z],[x1,y1,-Z],[0,0,-1]);
  faccia([X,-y1,z1],[X,-y1,-z1],[X,y1,-z1],[X,y1,z1],[1,0,0]);faccia([-X,-y1,-z1],[-X,-y1,z1],[-X,y1,z1],[-X,y1,-z1],[-1,0,0]);
  faccia([-x1,Y,z1],[x1,Y,z1],[x1,Y,-z1],[-x1,Y,-z1],[0,1,0]);faccia([-x1,-Y,-z1],[x1,-Y,-z1],[x1,-Y,z1],[-x1,-Y,z1],[0,-1,0]);
  [1,-1].forEach(function(s){var f=s>0;function q(a,b2,c2,d2,n){f?faccia(a,b2,c2,d2,n):faccia(d2,c2,b2,a,n)}
    q([s*x1,-y1,Z],[s*X,-y1,z1],[s*X,y1,z1],[s*x1,y1,Z],[s,0,1]);q([s*X,-y1,-z1],[s*x1,-y1,-Z],[s*x1,y1,-Z],[s*X,y1,-z1],[s,0,-1]);
    q([s*X,y1,z1],[s*X,y1,-z1],[s*x1,Y,-z1],[s*x1,Y,z1],[s,1,0])});
  faccia([-x1,y1,Z],[x1,y1,Z],[x1,Y,z1],[-x1,Y,z1],[0,1,1]);faccia([x1,y1,-Z],[-x1,y1,-Z],[-x1,Y,-z1],[x1,Y,-z1],[0,1,-1])};
Solidi.prototype.geo=function(){var g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.P,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.N,3));g.setAttribute('aK',new T.Float32BufferAttribute(this.K,3));g.setAttribute('aM',new T.Float32BufferAttribute(this.M,3));g.setIndex(this.I);return g};

/* ramo dal tronco a una nuvola, con una curva naturale */
function ramo(S,a,b,r0,r1,c0,c1,m,su,r){var q=a.clone().lerp(b,.5);q.y+=su||0;q.x+=(r()-.5)*.16;q.z+=(r()-.5)*.16;S.tubo([a,q,b],[r0,mix(r0,r1,.55),r1],7,c0,c1,m,{seg:9,nodi:1.4})}

/* ------------------------------------------------ mesi: chiavi [mese, valore], il mese va da 0 (1° gennaio) a 12 */
function chiave(K,m){m=((m%12)+12)%12;var n=K.length,a=K[n-1],b=K[0],ma=a[0]-12,mb=b[0];for(var i=0;i<n;i++){if(K[i][0]<=m){a=K[i];ma=a[0];b=K[(i+1)%n];mb=b[0]+(i+1>=n?12:0)}}var t=sat((m-ma)/Math.max(1e-6,mb-ma));if(typeof a[1]==='number')return mix(a[1],b[1],t);return a[1].map(function(x,k){return mix(x,b[1][k],t)})}
function colori(L){return L.map(function(q){return[q[0],lin(q[1]).concat(lin(q[2]))]})}

/* ------------------------------------------------ le specie */
var CO={ulivo0:lin('#75624c'),ulivo1:lin('#b39c7d'),muschio:lin('#a2582a'),grigio0:lin('#6d6459'),grigio1:lin('#93887a'),acero0:lin('#5d4a3d'),acero1:lin('#7d6350'),lager0:lin('#a98468'),lager1:lin('#d3b596'),scuro0:lin('#4d4036'),scuro1:lin('#6b5a4a')};
var SP={};
function specie(k,o){o.k=k;SP[k]=o}

specie('ulivo',{nome:'Ulivo centenario',h:3.7,prato:1.95,luce:1.5,seme:11,
  fai:function(F,S,r){
    S.ceppo({h:1.5,R:.62,svaso:.62,fusti:5,avvita:1.05,solchi:.3,bozzi:.34,testa:.2,piega:[.08,.04],cavo:[1.25,.42],c0:CO.ulivo0,c1:CO.ulivo1,muschio:CO.muschio,seme:2.1,nu:84,nv:40});
    var N=[[-.72,2.05,.25,.78,.62,.74],[.62,2.1,.38,.78,.62,.72],[-.12,2.18,.72,.8,.66,.66],[.1,2.2,-.62,.86,.68,.7],[-.62,2.35,-.42,.72,.62,.68],[.72,2.4,-.32,.7,.62,.68],[-.3,2.86,.12,.82,.62,.78],[.4,2.9,.08,.74,.6,.7],[.02,3.12,-.12,.62,.48,.6]];
    N.forEach(function(q){ramo(S,v(q[0]*.36,1.28,q[2]*.36),v(q[0]*.92,q[1]-.12,q[2]*.92),.17,.05,CO.ulivo0,CO.ulivo1,1,.05,r);F.nuvola({c:q.slice(0,3),r:q.slice(3),n:150,l:.4,cella:CE.ulivo,asse:[0,2.1,0],alto:.62,fuori:.85,vuoto:.6,mosso:.62})})},
  den:function(){return[1,0,0,0]},
  pal:{0:colori([[0,'#587345','#b3c598'],[4,'#5e7f3e','#b6cb90'],[8,'#587740','#aec28c']])},
  testo:{}});

specie('palchi',{nome:'Ulivo a palchetti',h:3.7,prato:1.9,luce:1.6,seme:23,
  fai:function(F,S,r){
    S.ceppo({h:1.15,R:.46,svaso:.75,fusti:5,avvita:1.5,solchi:.3,bozzi:.3,testa:.12,piega:[-.12,.05],c0:CO.ulivo0,c1:CO.ulivo1,muschio:CO.muschio,seme:4.4,nu:76,nv:32});
    var B=[[-1.42,1.95,.3,.6],[1.35,1.72,.42,.6],[-.62,2.62,-.42,.56],[.86,2.48,-.42,.6],[.1,2.2,1.12,.58],[-.28,3.42,.1,.6],[.62,3.12,.22,.5],[-1.02,2.98,.5,.46],[.06,2.0,-1.2,.55]];
    B.forEach(function(q){var a=v(-.1+q[0]*.1,.98,q[2]*.12),g=v(q[0]*.55-.05,mix(1.1,q[1],.5)-.05,q[2]*.55),b=v(q[0],q[1]-.06,q[2]);var g1=a.clone().lerp(g,.55);g1.y+=.16;g1.x+=(r()-.5)*.26;g1.z+=(r()-.5)*.26;var g2=v(q[0]*.8+(r()-.5)*.2,q[1]-.36+(r()-.5)*.14,q[2]*.8+(r()-.5)*.2);S.tubo([a,g1,g,g2,b],[.19,.15,.105,.07,.03],9,CO.ulivo0,CO.ulivo1,1,{seg:22,nodi:2.2});
      F.nuvola({c:[q[0],q[1]+.03,q[2]],r:[q[3],q[3]*.4,q[3]],n:150,l:.27,cella:CE.ulivo,alto:.85,fuori:.55,vuoto:.5,sotto:-.12,mosso:.3})})},
  den:function(){return[1,0,0,0]},
  pal:{0:colori([[0,'#567042','#aec193'],[4,'#5c7d3d','#b2c88c'],[8,'#56743c','#a9be87']])},testo:{}});

specie('acero',{nome:'Acero giapponese',h:3.3,prato:1.7,luce:1.2,seme:31,caduche:1,
  fai:function(F,S,r){
    var FU=[[-.5,.2,1.05],[.48,.3,1.0],[.08,-.5,1.1],[-.05,.42,.8]];
    FU.forEach(function(q,i){var a=v((r()-.5)*.14,-.02,(r()-.5)*.14),m1=v(q[0]*.28,.55,q[1]*.28),m2=v(q[0]*.8,1.25*q[2],q[1]*.8),t=v(q[0]*1.05,2.25*q[2],q[1]*1.05);S.tubo([a,m1,m2,t],[.075,.058,.04,.016],8,CO.acero0,CO.acero1,1,{seg:16,nodi:.8})});
    var D=[[-1.02,1.5,.32,.6],[.98,1.42,.5,.6],[.12,1.36,1.0,.56],[-.35,1.62,-.98,.6],[.82,1.72,-.62,.58],[-.98,2.02,-.35,.52],[1.02,2.08,.05,.5],[-.28,2.02,.72,.58],[.42,2.36,.42,.54],[-.55,2.46,.05,.54],[.28,2.5,-.5,.52],[-.05,2.92,.05,.58],[.52,2.86,-.05,.34],[-.05,1.86,-.05,.5]];
    D.forEach(function(q){ramo(S,v(q[0]*.42,q[1]-.42,q[2]*.42),v(q[0]*.95,q[1]-.02,q[2]*.95),.026,.009,CO.acero0,CO.acero1,1,.1,r);
      for(var i=0;i<66;i++){var a=r()*2*PI,d=Math.sqrt(r()),x=q[0]+Math.cos(a)*d*q[3],z=q[2]+Math.sin(a)*d*q[3],y=q[1]+.13*(1-d*d)+(r()-.5)*.11,su=v(Math.cos(a)+(r()-.5)*.8,-.12+(r()-.5)*.35,Math.sin(a)+(r()-.5)*.8).normalize(),f=v((r()-.5)*.8,1,(r()-.5)*.8).cross(su).cross(su).negate().normalize(),l=.33*(.75+.5*r()),N=v(Math.cos(a)*d*.55+q[0]*.22,1,Math.sin(a)*d*.55+q[2]*.22).normalize(),p=v(x,y,z).addScaledVector(su,-l*.5);F.carta(p,su,f,l,l,CE.palmata,N,mix(.58,1,liscio(-.06,.1,y-q[1]))*mix(.75,1,d),0)}});
    for(var i=0;i<85;i++){var a=r()*2*PI,d=.25+1.45*Math.sqrt(r());F.carta(v(Math.cos(a)*d,.03+.02*r(),Math.sin(a)*d),v(Math.cos(a*3),.04,Math.sin(a*3)).normalize(),v(0,1,0),.36,.36,CE.terra,v(0,1,0),1,3)}},
  den:function(m){return[chiave([[2.7,0],[3.7,1],[10,1],[10.45,.86],[11.15,0]],m),0,0,chiave([[0,.5],[1.6,.0],[10,0],[10.5,.42],[11.2,1]],m)]},
  pal:{0:colori([[2.8,'#b9552f','#dcae55'],[3.7,'#9cb93f','#d6c257'],[4.8,'#64973a','#a5c653'],[8.2,'#6a9338','#b0bf4c'],[9.2,'#b07a26','#e2a53a'],[9.8,'#b3261c','#e55f2a'],[10.3,'#8a0420','#cc1a30'],[11.2,'#741320','#a5362c']]),3:colori([[0,'#6d2d1c','#9c5230'],[10,'#92071c','#d4202a'],[11.4,'#8c1f1c','#bd472a']])},testo:{}});

specie('dissectum',{nome:'Acero dissectum',h:1.55,prato:1.35,luce:.9,seme:47,caduche:1,
  fai:function(F,S,r){
    S.tubo([v(0,-.03,0),v(.1,.3,.03),v(-.08,.62,-.04),v(.06,.98,.03),v(0,1.2,0)],[.1,.075,.06,.045,.02],9,CO.scuro0,CO.scuro1,1,{seg:20,nodi:1});
    for(var i=0;i<9;i++){var a=i/9*2*PI+.2,R=.8+.2*r();S.tubo([v(.02,1.0,0),v(Math.cos(a)*R*.45,1.32,Math.sin(a)*R*.45),v(Math.cos(a)*R*.95,1.02,Math.sin(a)*R*.95),v(Math.cos(a)*R*1.12,.62,Math.sin(a)*R*1.12)],[.034,.026,.016,.006],6,CO.scuro0,CO.scuro1,1,{seg:12})}
    for(i=0;i<620;i++){var an=r()*2*PI,t=Math.pow(r(),.72),orlo=1.12+.62*rum(Math.cos(an)*2.1+5,3.3,Math.sin(an)*2.1+5),fi=t*orlo,sc=1+.15*Math.sin(an*5+1)+.09*Math.sin(an*11)+.1*Math.sin(fi*7+an*2),rd=Math.sin(Math.min(fi,1.5708))*1.16*sc,y=1.52-(1-Math.cos(Math.min(fi,1.45)))*1.02-(fi>1.45?(fi-1.45)*1.1:0)+(r()-.5)*.09,giu=v(Math.cos(an)*Math.cos(fi)*.9,-Math.sin(fi)-.12,Math.sin(an)*Math.cos(fi)*.9).add(v((r()-.5)*.5,(r()-.5)*.3,(r()-.5)*.5)).normalize(),n=v(Math.cos(an)*Math.sin(fi),Math.cos(fi)*.9+.25,Math.sin(an)*Math.sin(fi)).normalize(),k=.86+.16*r(),l=.34*(.8+.45*r()),f=n.clone().add(v((r()-.5)*.7,(r()-.5)*.7,(r()-.5)*.7)).cross(giu).cross(giu).negate().normalize();
      F.carta(v(Math.cos(an)*rd*k,y,Math.sin(an)*rd*k),giu.clone().negate(),f,-l,l*.95,CE.frastagliata,n,mix(.5,1,liscio(.86,1.0,k))*mix(1,.72,t),0)}
    for(i=0;i<50;i++){a=r()*2*PI;var d=.3+1.05*Math.sqrt(r());F.carta(v(Math.cos(a)*d,.03,Math.sin(a)*d),v(Math.cos(a*3),.04,Math.sin(a*3)).normalize(),v(0,1,0),.32,.32,CE.terra,v(0,1,0),1,3)}},
  den:function(m){return[chiave([[2.8,0],[3.7,1],[10.2,1],[10.6,.8],[11.2,0]],m),0,0,chiave([[0,.4],[1.5,0],[10.2,0],[11.2,1]],m)]},
  pal:{0:colori([[2.9,'#a8202f','#dd5a50'],[4.5,'#7a1a2c','#b83a48'],[7.5,'#641a2b','#9a3543'],[9.3,'#7d1620','#bb3a30'],[10.3,'#b0250f','#f0701e'],[11.2,'#7f2417','#ab4a28']]),3:colori([[0,'#6f2c20','#9a4e34'],[10,'#b0261a','#e2602c'],[11.4,'#96301f','#c25630']])},testo:{}});

function lager(k,nome,pal,seme){specie(k,{nome:nome,h:3.5,prato:1.5,luce:1.2,seme:seme,caduche:1,
  fai:function(F,S,r){
    var N=[],i,j;for(i=0;i<6;i++){var a=i/6*2*PI+.3;N.push([Math.cos(a)*(.74+.12*r()),2.2+.22*r(),Math.sin(a)*(.74+.12*r()),.5])}for(i=0;i<4;i++){a=i/4*2*PI+.9;N.push([Math.cos(a)*.42,2.78+.12*r(),Math.sin(a)*.42,.48])}N.push([.02,3.08,0,.42]);
    for(i=0;i<5;i++){a=i/5*2*PI+.5;var R=.62+.14*r();S.tubo([v(Math.cos(a)*.06,-.06,Math.sin(a)*.06),v(Math.cos(a)*R*.2,.62,Math.sin(a)*R*.2),v(Math.cos(a+.25)*R*.52,1.3,Math.sin(a+.25)*R*.52),v(Math.cos(a+.05)*R*1.0,2.15,Math.sin(a+.05)*R*1.0),v(Math.cos(a+.2)*R*1.05,2.7,Math.sin(a+.2)*R*1.05)],[.072,.058,.045,.026,.012],8,CO.lager0,CO.lager1,2,{seg:20,nodi:.4})}
    N.forEach(function(q){for(j=0;j<3;j++){var b=r()*2*PI;ramo(S,v(q[0]*.55,q[1]-.85,q[2]*.55),v(q[0]+Math.cos(b)*.3,q[1]+.1+.2*r(),q[2]+Math.sin(b)*.3),.026,.007,CO.lager0,CO.lager1,2,.08,r)}
      F.nuvola({c:q.slice(0,3),r:[q[3],q[3]*.82,q[3]],n:82,l:.33,cella:CE.ovale,asse:[0,2.1,0],alto:.35,vuoto:.45,mosso:.6});
      for(i=0;i<13;i++){var z=-.05+1.02*r(),bb=r()*2*PI,w=Math.sqrt(Math.max(0,1-z*z)),d=v(w*Math.cos(bb),z,w*Math.sin(bb)),fu=v(d.x+q[0]*.7,d.y*.8+.25,d.z+q[2]*.7).normalize(),p=v(q[0]+d.x*q[3]*.95,q[1]+d.y*q[3]*.8,q[2]+d.z*q[3]*.95),su=v(fu.x*.85+(r()-.5)*.5,.55+(r()-.5)*.5,fu.z*.85+(r()-.5)*.5).normalize(),l0=.4+.2*r();for(var h=0;h<2;h++){var f=v(Math.cos(bb+h*1.57),.35,Math.sin(bb+h*1.57)).cross(su).cross(su).negate().normalize();F.carta(p.clone().addScaledVector(su,-.12),su,f,l0,l0*1.02,CE.pannocchia,fu,mix(.72,1,sat(z)),1,r())}}})},
  den:function(m){return[chiave([[3.7,0],[4.6,1],[9.9,1],[10.3,.8],[10.95,0]],m),chiave([[5.7,0],[6.5,1],[8.4,1],[9.3,0]],m),0,0]},
  pal:{0:colori([[3.8,'#a8794a','#c9a45a'],[4.7,'#6b9a3e','#a9c65e'],[7,'#4f8038','#8bb055'],[9,'#7d8f36','#c0a840'],[9.8,'#cf6424','#efa53a'],[10.6,'#b8431f','#e0772c']]),1:pal},testo:{}})}
lager('lager','Lagerstroemia rosa',colori([[0,'#b80f5e','#ee6aa6']]),59);
lager('lagerb','Lagerstroemia bianca',colori([[0,'#cfc8b8','#fdfaf2']]),61);

specie('melograno',{nome:'Melograno',h:2.7,prato:1.5,luce:1.1,seme:67,caduche:1,
  fai:function(F,S,r){
    S.ceppo({h:.78,R:.2,svaso:.7,fusti:4,avvita:1.9,solchi:.26,bozzi:.3,testa:.2,piega:[.06,0],c0:CO.grigio0,c1:CO.grigio1,muschio:CO.grigio1,seme:7.7,nu:48,nv:24});
    var N=[[-.6,1.55,.2,.56],[.58,1.5,.32,.56],[.02,1.52,-.58,.56],[.02,1.62,.62,.5],[-.35,2.06,-.12,.56],[.36,2.1,.04,.54],[0,2.36,.05,.42]];
    N.forEach(function(q){ramo(S,v(.04+q[0]*.14,.68,q[2]*.14),v(q[0]*.85,q[1]-.02,q[2]*.85),.06,.014,CO.grigio0,CO.grigio1,1,.06,r);F.nuvola({c:q.slice(0,3),r:[q[3],q[3]*.8,q[3]],n:118,l:.27,cella:CE.ovale,asse:[0,1.6,0],alto:.35,vuoto:.45,mosso:.55});
      for(var i=0;i<5;i++){var a=r()*2*PI,z=-.35+1.1*r(),w=Math.sqrt(Math.max(.05,1-z*z)),d=v(w*Math.cos(a),z,w*Math.sin(a));F.carta(v(q[0]+d.x*q[3]*1.02,q[1]+d.y*q[3]*.84,q[2]+d.z*q[3]*1.02).add(v(0,-.08,0)),v(0,1,0).add(v((r()-.5)*.4,0,(r()-.5)*.4)).normalize(),d,.2,.2,CE.fioremel,d,1,1,(i+.5)/5)}})},
  frutti:function(r){var o=[];[[-.6,1.55,.2,.56],[.58,1.5,.32,.56],[.02,1.52,-.58,.56],[.02,1.62,.62,.5],[-.35,2.06,-.12,.56],[.36,2.1,.04,.54]].forEach(function(q){for(var i=0;i<4;i++){var a=r()*2*PI,z=-.5+.9*r(),w=Math.sqrt(1-z*z);o.push([q[0]+w*Math.cos(a)*q[3]*1.03,q[1]+z*q[3]*.85-.06,q[2]+w*Math.sin(a)*q[3]*1.03,.085+.02*r()])}});return o},
  den:function(m){return[chiave([[3.3,0],[4.2,1],[10,1],[10.5,.75],[11.1,0]],m),chiave([[4.8,0],[5.4,1],[6.8,1],[7.6,0]],m),chiave([[8,0],[8.8,1],[11.2,1],[11.8,0]],m),0]},
  pal:{0:colori([[3.4,'#b8703a','#cfb04a'],[4.4,'#6f9c38','#aac957'],[7,'#588c36','#92b850'],[9.4,'#86a03a','#c9c04a'],[10.3,'#b9811a','#dfae38'],[11,'#a8701e','#cf9634']]),1:colori([[0,'#d62c10','#ff7a2c']])},testo:{}});

specie('sughera',{nome:'Sughera',h:6.6,prato:2.1,luce:1.7,seme:71,
  fai:function(F,S,r){
    var su0=lin('#7d4631'),su1=lin('#96573c'),g0=lin('#73685b'),g1=lin('#a19380');
    S.ceppo({h:1.5,R:.27,svaso:.85,fusti:5,avvita:.5,solchi:.12,bozzi:.16,testa:.05,chiusa:0,piega:[-.05,.02],c0:su0,c1:su1,muschio:su1,seme:3.3,nu:48,nv:20});
    S.tubo([v(-.05,1.4,.02),v(-.1,2.4,0),v(.05,3.4,.04)],[.2,.315,.325,.32,.31,.29,.25],18,g0,g1,3,{seg:30,nodi:2});
    var N=[[-1.15,3.9,.4,.92],[1.1,3.85,.5,.95],[.1,3.8,1.1,.9],[.1,4.0,-1.1,.95],[-.95,4.7,-.55,.9],[1.0,4.75,-.45,.9],[-.35,4.95,.62,.95],[.5,5.3,.3,.9],[-.25,5.75,-.1,.85],[.3,5.0,-.6,.8]];
    N.forEach(function(q){S.tubo([v(.03+q[0]*.08,3.05,q[2]*.08),v(q[0]*.45,mix(3.1,q[1],.45),q[2]*.45),v(q[0]*.92,q[1]-.1,q[2]*.92)],[.16,.11,.04],8,g0,g1,3,{seg:12,nodi:2});F.nuvola({c:q.slice(0,3),r:[q[3],q[3]*.68,q[3]],n:170,l:.4,cella:CE.sughera,asse:[0,4.2,0],alto:.35,vuoto:.55,mosso:.6})})},
  den:function(){return[1,0,0,0]},pal:{0:colori([[0,'#33502b','#748c52'],[4,'#3f5f2e','#87a358'],[8,'#385629','#7b964f']])},testo:{}});

specie('carpino',{nome:'Carpino a spalliera',h:3.3,prato:1.15,luce:1.2,seme:83,caduche:1,dritta:1,
  fai:function(F,S,r){var can=lin('#b79a63');
    S.tubo([v(0,-.03,0),v(.01,1,0),v(0,2,0),v(0,3.12,0)],[.075,.06,.05,.02],9,CO.grigio0,CO.grigio1,2,{seg:18,nodi:.3});
    [1.72,2.18,2.64,3.1].forEach(function(y){S.tubo([v(-.98,y,0),v(0,y,0),v(.98,y,0)],[.017,.017,.017],6,can,can,2,{seg:4});[-1,1].forEach(function(s){S.tubo([v(0,y-.16,.02),v(s*.35,y-.02,.03),v(s*.92,y,.03)],[.026,.018,.008],6,CO.grigio0,CO.grigio1,1,{seg:8})})});
    [-.97,.97].forEach(function(x){S.tubo([v(x,1.66,0),v(x,2.4,0),v(x,3.16,0)],[.017,.017,.017],6,can,can,2,{seg:4})});
    for(var i=0;i<760;i++){var lato=r(),x,y,z,n;if(lato<.8){var s=r()<.5?-1:1;x=(r()*2-1)*1.0;y=1.6+r()*1.68;z=s*(.13+.07*r());n=v(x*.25,(y-2.4)*.25,s).normalize()}else if(lato<.9){x=(r()*2-1);y=3.2+.09*r();z=(r()*2-1)*.18;n=v(x*.2,1,z).normalize()}else{s=r()<.5?-1:1;x=s*(.98+.06*r());y=1.6+r()*1.65;z=(r()*2-1)*.17;n=v(s,.1,z).normalize()}
      var su=v((r()-.5)*1.3,.7+(r()-.5)*1.2,(r()-.5)*.5).add(n.clone().multiplyScalar(.35)).normalize(),f=n.clone().add(v((r()-.5)*.9,(r()-.5)*.9,(r()-.5)*.9)).cross(su).cross(su).negate().normalize(),l=.29*(.8+.4*r());F.carta(v(x,y,z).addScaledVector(su,-l*.5),su,f,l,l,CE.carpino,n,.7+.3*r(),0)}},
  den:function(m){return[chiave([[0,.52],[2.3,.42],[2.9,0],[3.1,.05],[3.9,1],[10.2,1],[11.4,.56]],m),0,0,0]},
  pal:{0:colori([[0,'#8a5a34','#b98a58'],[2.6,'#85603c','#b08a5c'],[3.1,'#9fbe4a','#c5da78'],[4.4,'#6c9d3a','#a8c95a'],[7.5,'#5b8b37','#93b653'],[9.4,'#87933a','#bda53c'],[10.3,'#b9761c','#dfa440'],[11.2,'#965a2a','#bf8648']])},testo:{}});

specie('camelia',{nome:'Camelia invernale',h:2,prato:1.2,luce:.9,seme:89,
  fai:function(F,S,r){
    for(var i=0;i<4;i++){var a=i*1.6;S.tubo([v(Math.cos(a)*.04,-.03,Math.sin(a)*.04),v(Math.cos(a)*.2,.5,Math.sin(a)*.2),v(Math.cos(a)*.28,1.2,Math.sin(a)*.28)],[.035,.028,.012],7,CO.grigio0,CO.grigio1,1,{seg:8})}
    [[0,.62,0,.74,.52,.74],[-.12,1.12,.08,.68,.52,.66],[.2,1.36,-.08,.5,.44,.5],[-.1,1.6,.05,.42,.34,.42]].forEach(function(q){F.nuvola({c:q.slice(0,3),r:q.slice(3),n:180,l:.25,cella:CE.camelia,asse:[0,.9,0],alto:.45,vuoto:.62,mosso:.35,piatte:.8})});
    for(i=0;i<78;i++){var y=.28+1.62*(i+.5)/78,b=i*2.39996,R=(y<1.15?.77:mix(.77,.16,liscio(1.1,2.02,y)))*(.94+.1*r()),d=v(Math.cos(b),mix(-.1,.7,y/1.95),Math.sin(b)).normalize(),su=v(-Math.sin(b),.4,Math.cos(b)).cross(d).cross(d).negate().normalize(),l=.2+.05*r();F.carta(v(Math.cos(b)*R,y,Math.sin(b)*R).addScaledVector(d,.03).addScaledVector(su,-l*.5),su,d,l,l,CE.fiorecam,d,1,1,r())}},
  den:function(m){return[1,chiave([[0,1],[1.2,.75],[2,0],[9.9,0],[10.8,.8],[11.4,1]],m),0,0]},pal:{0:colori([[0,'#1f4a26','#86a878'],[5,'#285a2a','#93b57c']]),1:colori([[0,'#dc3f78','#ffc12e']])},testo:{}});

specie('azalea',{nome:'Azalea japonica',h:.8,prato:1.1,luce:.7,seme:97,
  fai:function(F,S,r){
    [[0,.32,0,.62,.4,.62],[-.34,.26,.2,.4,.3,.4],[.36,.25,-.12,.4,.3,.4],[.1,.24,.4,.36,.28,.36]].forEach(function(q,k){F.nuvola({c:q.slice(0,3),r:q.slice(3),n:k?70:190,l:.2,cella:CE.minuta,asse:[0,.1,0],alto:.5,vuoto:.62,sotto:-.15,mosso:.3,piatte:.8});
      var n=k?15:46;for(var i=0;i<n;i++){var z=.02+.98*(i+.5)/n,b=i*2.39996+k,w=Math.sqrt(1-z*z),d=v(w*Math.cos(b),z,w*Math.sin(b)),su=v(-Math.sin(b),.3,Math.cos(b)).cross(d).cross(d).negate().normalize(),l=.21*(.8+.4*r());F.carta(v(q[0]+d.x*q[3]*1.03,q[1]+d.y*q[4]*1.05,q[2]+d.z*q[5]*1.03).addScaledVector(su,-l*.5),su,d,l,l,CE.azalea,d,1,1,r())}})},
  den:function(m){return[1,chiave([[3,0],[3.6,.85],[4,1],[4.7,.9],[5.2,0]],m),0,0]},pal:{0:colori([[0,'#6c5a34','#94894c'],[3,'#557d38','#8fb352'],[8,'#4c7636','#86aa50'],[10.5,'#5f6b38','#90934c']]),1:colori([[0,'#c9145f','#f67ab2']])},testo:{}});

specie('erbe',{nome:'Graminacee',h:1.35,prato:1.05,luce:.7,seme:101,
  steli:function(){var r=caso(777),o=[];for(var i=0;i<26;i++)o.push([i*2.39996,.02+.05*r(),1.18+.26*r(),.12+.62*Math.sqrt((i+.5)/26),.12+.1*r(),r()]);return o},
  fai:function(F,S,r){this.steli().forEach(function(q){var R=q[1]+q[3]*1.12,y=q[2]*(1-q[4]),su=v(Math.cos(q[0])*q[3]*1.5,q[2]*(1-3*q[4]),Math.sin(q[0])*q[3]*1.5).normalize(),l=.36+.12*r();for(var h=0;h<2;h++){var f=v(Math.cos(q[0]+h*1.57),0,Math.sin(q[0]+h*1.57)).cross(su).cross(su).negate().normalize();F.carta(v(Math.cos(q[0])*R,y-.04,Math.sin(q[0])*R),su,f,l,l*.62,CE.piuma,v(Math.cos(q[0])*.6,.8,Math.sin(q[0])*.6).normalize(),1,2,q[5])}})},
  fili:function(r){var o=this.steli().map(function(q){return q.concat([1])});for(var i=0;i<300;i++)o.push([r()*2*PI,.01+.11*Math.sqrt(r()),.72+.5*r(),.16+.6*r(),.26+.3*r(),r(),0]);return o},
  den:function(m){return[1,0,chiave([[0,1],[1.6,.7],[2.2,0],[7,0],[7.9,1]],m),0]},
  pal:{0:colori([[0,'#b39358','#dcc48c'],[2.2,'#ae9560','#d2bd86'],[3.2,'#8aa648','#b3c86a'],[5,'#6d9a40','#a6c463'],[8,'#8a9c48','#c0bd6c'],[9.6,'#b7974a','#dcc27a'],[10.6,'#bd9350','#e2c78a']]),2:colori([[0,'#a98d62','#dcc9a4'],[7,'#94645e','#cfa694'],[9,'#ae8b5e','#e6d3ad']])},testo:{}});

specie('agave',{nome:'Agave americana',h:1.1,prato:.95,luce:.75,seme:103,
  fai:function(F,S,r){var c0=lin('#4f7a76'),c1=lin('#8fb5ab'),ma=lin('#d3cd80'),sp=lin('#3b241c');
    for(var i=0;i<30;i++){var k=i/30,a=i*2.39996,inc=mix(1.32,.16,Math.pow(k,.8)),L=mix(.86,.98,k)*(.92+.16*r()),W=.118,b=S.P.length/3,ns=11,cs=[-1,-.82,-.35,0,.35,.82,1],y0=.02+.16*k;
      for(var j=0;j<=ns;j++){var t=j/ns,cur=inc-t*.5*(1-k*.6)+(t>.7?(t-.7)*.5*(1-k):0),rr=0,yy=0;for(var q=0;q<j;q++){var tq=(q+.5)/ns,cq=inc-tq*.5*(1-k*.6);rr+=Math.sin(cq)*L/ns;yy+=Math.cos(cq)*L/ns}
        var w=W*(t<.42?mix(.72,1,liscio(0,.42,t)):Math.pow(Math.max(0,1-(t-.42)/.58),.72))+.002,dx=Math.cos(a),dz=Math.sin(a),nx=-Math.cos(cur),ny=Math.sin(cur);
        cs.forEach(function(s,e){var u=s*w,al=(s*s)*w*.42,bordo=Math.abs(s)>.9,cc=t>.965?sp:bordo?ma:[0,1,2].map(function(z){return mix(c0[z],c1[z],mix(.15,.95,t)*(.8+.3*r()))*(1-.3*(1-Math.abs(s)))*mix(.5,1,liscio(0,.35,t+k*.3))});
          S.punto(v(dx*(rr+.03+nx*al)-dz*u,y0+yy+ny*al,dz*(rr+.03+nx*al)+dx*u),v(dx*nx-(-dz)*-s*.5,ny,dz*nx-dx*-s*.5*-1).add(v(-dz*-s*.45,0,dx*-s*.45)).normalize(),cc,4,0,t);if(j<ns&&e<cs.length-1){var g=b+j*cs.length+e;S.I.push(g,g+cs.length,g+1,g+1,g+cs.length,g+cs.length+1)}})}}},
  den:function(){return[0,0,0,0]},pal:{},testo:{}});

specie('bonsai',{nome:'Bonsai giapponese',h:2.1,prato:1.2,luce:.95,seme:107,
  fai:function(F,S,r){var va=lin('#2f3f46'),va2=lin('#46606a'),te=lin('#3f2d20');
    S.scatola(0,.17,0,1.02,.26,.66,va,5,0,.05);S.scatola(0,.295,0,1.1,.05,.74,va2,5,0,.022);S.scatola(-.36,.03,0,.18,.07,.6,va,5,0,.015);S.scatola(.36,.03,0,.18,.07,.6,va,5,0,.015);S.scatola(0,.312,0,.96,.03,.6,te,3,0,.01);
    S.tubo([v(-.06,.28,0),v(.2,.58,.05),v(-.12,.98,-.04),v(.14,1.34,.04),v(-.02,1.72,0)],[.15,.11,.09,.065,.03],10,CO.scuro0,CO.grigio1,3,{seg:28,nodi:2.4});
    [[.62,1.06,.12,.4],[-.62,1.28,.06,.38],[.5,1.52,-.18,.33],[-.36,1.66,.22,.3],[-.02,1.94,0,.36],[-.12,1.12,-.46,.32],[.16,1.36,.44,.28]].forEach(function(q){S.tubo([v(q[0]*.12,q[1]-.22,q[2]*.12),v(q[0]*.55,q[1]-.12,q[2]*.55),v(q[0]*.95,q[1]-.03,q[2]*.95)],[.045,.03,.012],7,CO.scuro0,CO.scuro1,3,{seg:8,nodi:1.5});F.nuvola({c:q.slice(0,3),r:[q[3],q[3]*.38,q[3]*.86],n:92,l:.19,cella:CE.aghi,alto:1,fuori:.35,vuoto:.45,sotto:-.05,mosso:.25})})},
  den:function(){return[1,0,0,0]},pal:{0:colori([[0,'#2c5534','#6f9a55'],[4,'#34653a','#86b25f'],[8,'#2f5c37','#789f58']])},testo:{}});

/* fili d'erba della pianta: strisce curve, stessi attributi delle foglie (cella piena) */
function filiGeo(L){var P=[],N=[],D=[],I=[];L.forEach(function(q){var a=q[0],b=P.length/3,ns=7,W=q[6]?.006:.012;for(var j=0;j<=ns;j++){var t=j/ns,x=q[1]+q[3]*(t*t*.9+t*.22),y=q[2]*t*(1-q[4]*t*t*(q[6]?1:1.35)),w=W*(q[6]?1:1-t*.88);[-1,1].forEach(function(s){P.push(Math.cos(a)*x-Math.sin(a)*s*w,y,Math.sin(a)*x+Math.cos(a)*s*w);N.push(Math.cos(a)*.5,.85,Math.sin(a)*.5);D.push(q[5],mix(.35,1,liscio(0,.45,t)),t,0)});if(j<ns)I.push(b+j*2,b+j*2+1,b+j*2+3,b+j*2,b+j*2+3,b+j*2+2)}});
  var g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('aD',new T.Float32BufferAttribute(D,4));g.setIndex(I);return g}

/* ------------------------------------------------ materiali */
var LUCE='uniform vec3 uSole,uSoleC,uCielo,uTerra,uFaro;uniform float uNotte,uNeve,uScala;uniform vec3 uBase;varying vec3 vW,vN;\n'+
 'float faretto(vec3 n,float morbido){vec3 l=uBase+vec3(.42,.06,.82)*uFaro.x-vW;float d=length(l);l/=max(d,.001);float nl=clamp((dot(n,l)+morbido)/(1.+morbido),0.,1.);return nl*uFaro.y/(1.+d*d*uFaro.z);}\n'+
 'vec3 illumina(vec3 a,vec3 n,float ao,float om,float av,float tr){float mo=tr>.1?1.35:.45;float d=dot(n,uSole),df=clamp((d+av)/(1.+av),0.,1.);vec3 c=a*(mix(uTerra,uCielo,n.y*.5+.5)*ao+uSoleC*df*om);vec3 V=normalize(cameraPosition-vW);c+=a*uSoleC*tr*om*pow(clamp(-dot(V,uSole)*.5+.5,0.,1.),2.)*ao;c+=a*vec3(1.,.66,.34)*faretto(n,mo)*uNotte*mix(.45,1.,ao);return c;}\n'+
 'vec4 uscita(vec3 c){c=max(c,0.)*1.12;float g=dot(c,vec3(.3,.55,.15));c=max(mix(vec3(g),c,1.12),0.);c=c*(1.+c*.19)/(1.+c);return vec4(pow(c,vec3(1./2.2)),1.);}\n';
var FV='#include <common>\n#include <shadowmap_pars_vertex>\nattribute vec3 aC;attribute vec4 aD;uniform vec4 uDen;uniform float uG,uT,uVento,uFase;uniform vec3 uA0[4],uB0[4],uA1[4],uB1[4];varying vec2 vUv;varying vec4 vD;varying vec3 vA,vB,vW,vN;\n'+
 'float presente(){float k=aD.z<.5?uDen.x:aD.z<1.5?uDen.y:aD.z<2.5?uDen.z:uDen.w;float p=smoothstep(0.,.1,k*1.1-aD.x);return p*smoothstep(aD.x*.5+.03,aD.x*.5+.38,uG);}\n'+
 'vec3 posto(){float k=presente();vec3 p=mix(aC,position,k);if(aD.z<2.5){float o=sin(uT*1.3+uFase+aC.x*1.4+aC.z)+.5*sin(uT*2.7+aC.y*2.+aD.x*6.3);p.xz+=vec2(.011,.008)*o*uVento*aC.y;p+=(position-aC)*.09*uVento*sin(uT*3.3+aD.x*40.+uFase);}return p;}\n';
function unif(x){return T.UniformsUtils.merge([T.UniformsLib.lights,x])}
var com=null;   /* luce comune a tutta la scena */
function comuni(){if(com)return com;com={uSole:{value:v(-.5,.72,.48).normalize()},uSoleC:{value:v(1.95,1.75,1.4)},uCielo:{value:v(.4,.5,.58)},uTerra:{value:v(.2,.19,.12)},uNotte:{value:0},uNeve:{value:0},uT:{value:0},uVento:{value:1},uAt:{value:null}};return com}
function lega(u){var c=comuni();for(var k in c)u[k]=c[k];return u}

function matFoglie(fase){var u=lega(unif({uDen:{value:new T.Vector4(1,0,0,0)},uG:{value:1},uFase:{value:fase||0},uA0:{value:[0,1,2,3].map(function(){return v(0,0,0)})},uB0:{value:[0,1,2,3].map(function(){return v(0,0,0)})},uA1:{value:[0,1,2,3].map(function(){return v(0,0,0)})},uB1:{value:[0,1,2,3].map(function(){return v(0,0,0)})},uBase:{value:v(0,0,0)},uFaro:{value:v(1,0,1)}}));
  var m=new T.ShaderMaterial({uniforms:u,lights:true,side:T.DoubleSide,extensions:{derivatives:true},
    vertexShader:FV+'void main(){vUv=uv;vD=aD;int i=int(aD.z+.5);vec3 a0=uA0[0],b0=uB0[0],a1=uA1[0],b1=uB1[0];if(i==1){a0=uA0[1];b0=uB0[1];a1=uA1[1];b1=uB1[1];}else if(i==2){a0=uA0[2];b0=uB0[2];a1=uA1[2];b1=uB1[2];}else if(i==3){a0=uA0[3];b0=uB0[3];a1=uA1[3];b1=uB1[3];}vA=mix(a0,a1,aD.x);vB=mix(b0,b1,aD.x);vec3 p=posto();vec3 objectNormal=normal;vec3 transformedNormal=normalMatrix*objectNormal;vec4 worldPosition=modelMatrix*vec4(p,1.);vW=worldPosition.xyz;vN=normalize(mat3(modelMatrix)*normal);\n#include <shadowmap_vertex>\ngl_Position=projectionMatrix*viewMatrix*worldPosition;}',
    fragmentShader:'#include <common>\n#include <packing>\n#include <lights_pars_begin>\n#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>\nuniform sampler2D uAt;varying vec2 vUv;varying vec4 vD;varying vec3 vA,vB;\n'+LUCE+
      'void main(){vec4 t=texture2D(uAt,vUv);float w=max(fwidth(t.g),.03);float a=(t.g-.4)/w+.5;if(a<.5)discard;float ti=clamp(t.b*.8+vD.w*.2,0.,1.);if(vD.z>.5&&vD.z<1.5)ti=t.b;vec3 al=mix(vA,vB,ti)*(.38+.86*t.r);vec3 n=normalize(vN);float om=getShadowMask();al=mix(al,vec3(.86,.9,.95),uNeve*smoothstep(.25,.8,n.y)*smoothstep(.25,.7,t.r)*(vD.z<.5?.85:.25));gl_FragColor=uscita(illumina(al,n,vD.y,om,.38,.5));}'});
  m.ombra=new T.ShaderMaterial({uniforms:u,side:T.DoubleSide,vertexShader:FV.replace('#include <shadowmap_pars_vertex>\n','')+'void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(posto(),1.);}',fragmentShader:'#include <packing>\nuniform sampler2D uAt;varying vec2 vUv;void main(){if(texture2D(uAt,vUv).g<.45)discard;gl_FragColor=packDepthToRGBA(gl_FragCoord.z);}'});return m}

function matFili(fase){var u=lega(unif({uG:{value:1},uFase:{value:fase||0},uTaglio:{value:1},uA:{value:v(0,0,0)},uB:{value:v(0,0,0)},uBase:{value:v(0,0,0)},uFaro:{value:v(1,0,1)}})),VV='attribute vec4 aD;uniform float uG,uT,uVento,uFase,uTaglio;vec3 posto(){vec3 p=position*vec3(1.,1.,1.);float k=uTaglio*smoothstep(aD.x*.3,aD.x*.3+.6,uG);p=vec3(p.x*mix(.4,1.,k),p.y*k,p.z*mix(.4,1.,k));float o=sin(uT*1.7+uFase+p.x*2.)+.6*sin(uT*3.1+aD.x*6.3);p.xz+=vec2(.05,.035)*o*uVento*aD.z*aD.z;return p;}\n';
  var m=new T.ShaderMaterial({uniforms:u,lights:true,side:T.DoubleSide,vertexShader:'#include <common>\n#include <shadowmap_pars_vertex>\nvarying vec4 vD;varying vec3 vW,vN;\n'+VV+'void main(){vD=aD;vec3 p=posto();vec3 objectNormal=normal;vec3 transformedNormal=normalMatrix*objectNormal;vec4 worldPosition=modelMatrix*vec4(p,1.);vW=worldPosition.xyz;vN=normalize(mat3(modelMatrix)*normal);\n#include <shadowmap_vertex>\ngl_Position=projectionMatrix*viewMatrix*worldPosition;}',
    fragmentShader:'#include <common>\n#include <packing>\n#include <lights_pars_begin>\n#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>\nuniform vec3 uA,uB;varying vec4 vD;\n'+LUCE+'void main(){vec3 al=mix(uA,uB,clamp(vD.x*.6+vD.z*.45,0.,1.));gl_FragColor=uscita(illumina(al,normalize(vN),vD.y,getShadowMask(),.5,.5));}'});
  m.ombra=new T.ShaderMaterial({uniforms:u,side:T.DoubleSide,vertexShader:VV+'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(posto(),1.);}',fragmentShader:'#include <packing>\nvoid main(){gl_FragColor=packDepthToRGBA(gl_FragCoord.z);}'});return m}

/* superfici: 0 liscio, 1 corteccia, 2 corteccia liscia, 3 sughero e scaglie, 4 foglia grassa, 5 ceramica, 6 legno, 7 intonaco, 8 vetro, 9 coppi */
var RUM='float h31(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float rum(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}\n';
function matSolidi(){var u=lega(unif({uBase:{value:v(0,0,0)},uFaro:{value:v(1,0,1)},uK:{value:1}}));
  return new T.ShaderMaterial({uniforms:u,lights:true,vertexShader:'#include <common>\n#include <shadowmap_pars_vertex>\nattribute vec3 aK,aM;varying vec3 vK,vM,vW,vN,vP;\nvoid main(){vK=aK;vM=aM;vP=position;vec3 objectNormal=normal;vec3 transformedNormal=normalMatrix*objectNormal;vec4 worldPosition=modelMatrix*vec4(position,1.);vW=worldPosition.xyz;vN=normalize(mat3(modelMatrix)*normal);\n#include <shadowmap_vertex>\ngl_Position=projectionMatrix*viewMatrix*worldPosition;}',
    fragmentShader:'#include <common>\n#include <packing>\n#include <lights_pars_begin>\n#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>\nuniform float uK;varying vec3 vK,vM,vP;\n'+LUCE+RUM+
     'void main(){vec3 al=vK,n=normalize(vN);float t=vM.x,ao=1.,lu=0.;'+
     'if(t>.5&&t<1.5){float r=rum(vP*vec3(13.,2.6,13.)),q=rum(vP*vec3(34.,7.,34.)),z=smoothstep(.3,.62,r);al*=.3+.72*z+.5*q;n=normalize(n+(vec3(r,q,r*q)-.35)*.75);}'+
     'else if(t>1.5&&t<2.5){float r=rum(vP*vec3(9.,5.,9.));al*=.84+.32*r;}'+
     'else if(t>2.5&&t<3.5){float r=rum(vP*vec3(11.,4.5,11.)),q=rum(vP*vec3(26.,12.,26.));al*=.5+.8*smoothstep(.15,.8,r)*(.55+.6*q);n=normalize(n+(vec3(q,r,q*r)-.35)*.7);}'+
     'else if(t>3.5&&t<4.5){float r=rum(vP*vec3(22.));al*=.9+.2*r;if(!gl_FrontFacing)n=-n;lu=.25;}'+
     'else if(t>4.5&&t<5.5){lu=.55;}'+
     'else if(t>5.5&&t<6.5){vec3 p=vP/uK;float lungo=abs(vP.x)>abs(vP.z)*1.0?1.:0.;vec3 s=lungo>.5?p*vec3(1.1,16.,16.):p*vec3(16.,16.,1.1);float r=rum(s),q=rum(s*vec3(3.1));al*=.74+.34*r+.18*q;}'+
     'else if(t>6.5&&t<7.5){float r=rum(vP*vec3(3.)),q=rum(vP*24.);al*=.93+.07*r+.05*q;ao=mix(.72,1.,smoothstep(0.,.5,vP.y));}'+
     'else if(t>8.5){bool lx=abs(vN.x)>abs(vN.z);float u=(lx?vP.z:vP.x)/.25,w=(lx?vP.x:vP.z)/.34,s=fract(u)*2.-1.,k=h31(vec3(floor(u),floor(w),2.)),c=fract(w);vec3 x=lx?vec3(0.,0.,1.):vec3(1.,0.,0.);if(n.y>.25){n=normalize(n+x*s*.95);al*=(.62+.6*k)*mix(.55,1.,smoothstep(1.,.62,abs(s)))*mix(.72,1.,smoothstep(0.,.16,c));al=mix(al,al*vec3(1.12,1.05,.86),h31(vec3(floor(u),floor(w),9.)));}}'+
     'float om=getShadowMask();al=mix(al,vec3(.88,.92,.97),uNeve*smoothstep(.55,.85,n.y)*(t>6.5?.9:t<.5?.6:.45));vec3 c=illumina(al,n,ao,om,t>.5&&t<4.5?.18:.05,0.);'+
     'if(lu>0.){vec3 V=normalize(cameraPosition-vW),H=normalize(V+uSole);c+=uSoleC*pow(max(dot(n,H),0.),42.)*lu*.32*om;}'+
     'if(t>7.5&&t<8.5){vec3 V=normalize(cameraPosition-vW);float f=pow(1.-abs(dot(V,n)),3.);c=mix(vec3(.05,.085,.1),uCielo*.9,.22+f*.6)*mix(1.,.12,uNotte);c+=vec3(1.5,.86,.36)*vM.y*uNotte*(.8+.35*rum(vP*vec3(1.4,2.,1.)));}'+
     'else c+=vec3(1.6,.95,.42)*vM.y*uNotte;gl_FragColor=uscita(c);}'})}

/* ------------------------------------------------ officina: geometrie una volta sola, poi copie */
var GEO={};
function geo(k){if(GEO[k])return GEO[k];var s=SP[k],r=caso(s.seme*7919+3),F=new Foglie(r),S=new Solidi();s.fai(F,S,r);var o={f:F.P.length?F.geo():null,s:S.P.length?S.geo():null};
  if(s.fili)o.l=filiGeo(s.fili(caso(s.seme+5)));
  if(s.frutti){var Z=new Solidi(),ro=lin('#b3271d'),co=lin('#c9492c');s.frutti(caso(s.seme+9)).forEach(function(q){var c=v(q[0],q[1],q[2]);Z.sfera(c,q[3],ro,5,.95);for(var i=0;i<5;i++){var a=i/5*2*PI;Z.tubo([v(c.x+Math.cos(a)*q[3]*.16,c.y-q[3]*.86,c.z+Math.sin(a)*q[3]*.16),v(c.x+Math.cos(a)*q[3]*.32,c.y-q[3]*1.3,c.z+Math.sin(a)*q[3]*.32)],[q[3]*.12,q[3]*.03],4,co,co,5,{seg:2})}});o.z=Z.geo()}
  return GEO[k]=o}

function Pianta(k,fase){var s=SP[k],g=geo(k),G=new T.Group(),o={k:k,s:s,g:G,mats:[],fase:fase||0};
  if(g.f){o.mf=matFoglie(fase);var f=new T.Mesh(g.f,o.mf);f.customDepthMaterial=o.mf.ombra;f.castShadow=f.receiveShadow=true;f.frustumCulled=false;G.add(f);o.mats.push(o.mf)}
  if(g.s){o.ms=matSolidi();var b=new T.Mesh(g.s,o.ms);if(k==='agave')o.ms.side=T.DoubleSide;b.castShadow=b.receiveShadow=true;G.add(b);o.mats.push(o.ms)}
  if(g.l){o.ml=matFili(fase);var l=new T.Mesh(g.l,o.ml);l.customDepthMaterial=o.ml.ombra;l.castShadow=l.receiveShadow=true;l.frustumCulled=false;G.add(l);o.mats.push(o.ml)}
  if(g.z){o.mz=matSolidi();o.z=new T.Mesh(g.z,o.mz);o.z.castShadow=o.z.receiveShadow=true;G.add(o.z);o.mats.push(o.mz)}
  /* il mese: densità e colori di adesso e di poco dopo, così ogni foglia cambia con il suo tempo */
  o.mese=function(m){var d=s.den(m);if(o.mf){o.mf.uniforms.uDen.value.set(d[0],d[1],d[2],d[3]);for(var i=0;i<4;i++){var p=s.pal[i];if(!p)continue;var a=chiave(p,m-.38),b=chiave(p,m+.38),U=o.mf.uniforms;U.uA0.value[i].set(a[0],a[1],a[2]);U.uB0.value[i].set(a[3],a[4],a[5]);U.uA1.value[i].set(b[0],b[1],b[2]);U.uB1.value[i].set(b[3],b[4],b[5])}}
    if(o.ml){p=chiave(s.pal[0],m);o.ml.uniforms.uA.value.set(p[0],p[1],p[2]);o.ml.uniforms.uB.value.set(p[3],p[4],p[5]);o.ml.uniforms.uTaglio.value=chiave([[0,1],[1.9,.95],[2.25,.22],[2.8,.24],[4.6,1]],m)}
    if(o.z)o.z.visible=d[2]>.02,o.zs=d[2],o.applica()};
  o.sc=1;o.cr=1;
  o.applica=function(){var c=o.cr,e=c<=0?0.0001:c;G.scale.setScalar(Math.max(.0001,o.sc*(.12+.88*(1-Math.pow(1-e,2.2)))));if(o.mf)o.mf.uniforms.uG.value=c;if(o.ml)o.ml.uniforms.uG.value=c;if(o.z){var q=(o.zs===undefined?1:o.zs)*sat((c-.7)/.3);o.z.visible=q>.02;o.z.scale.setScalar(1)}
    o.mats.forEach(function(m){m.uniforms.uBase.value.copy(G.position);m.uniforms.uFaro.value.set(o.sc*Math.min(1.7,.5+s.luce*.6),(2.5+s.h*.75),.42/(o.sc*o.sc*(.5+s.h*.5)))})};
  return o}

window.PIANTE={SP:SP,Pianta:Pianta,atlante:atlante,comuni:comuni,geo:geo,Solidi:Solidi,matSolidi:matSolidi,lin:lin,v:v,rum:rum,caso:caso,chiave:chiave,colori:colori,LUCE:LUCE,RUM:RUM,unif:unif,lega:lega,mix:mix,sat:sat,liscio:liscio,CE:CE};
})();
