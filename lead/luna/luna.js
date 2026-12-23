(function(){
'use strict';
var $=function(i){return document.getElementById(i)},RM=U.reduce,H36=36e5,ME=B.L.it.mesi,GI=B.L.it.G,LO='https://umbra-agency.github.io/lead/luna/';
var PO=window.POSTI.split('|').map(function(p){p=p.split(',');return{n:p[0],la:+p[1],lo:+p[2]}});
function nudo(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’'`]/g,'').trim()}
var oggi=new Date(),AN=oggi.getFullYear()+(oggi.getMonth()>8?1:0),X,S,posto=PO.filter(function(p){return p.n==='Ravello'})[0],ora=21,meta=21;

/* ——— i conti ——— */
function base(iso){var p=iso.split('-').map(Number);return X.roma(p[0],p[1],p[2],0,0)}
function ore(n,t){return (t-n.b)/H36}
function notte(iso){var n=X.notte(iso),p=iso.split('-').map(Number),f=X.fase(X.roma(p[0],p[1],p[2],22,0));n.iso=iso;n.b=base(iso);n.d=B.dt(iso);n.q=f.q;n.cr=f.cresce;n.hs=n.sorge?ore(n,n.sorge):null;n.hc=n.cala?ore(n,n.cala):null;n.hg=ore(n,n.giu);
  n.su=n.q>=.03&&n.hs!==null&&n.hs>n.hg-.75&&n.hs<25.2;n.gu=n.q>=.03&&n.hc!==null&&n.hc>n.hg-.2&&n.hc<26;return n}
function fase(n){return n.q<.03?'luna nuova':n.q>.965?'luna piena':n.q<.42?'una falce di luna':n.q<.6?'mezza luna':n.q<.72?'più di mezza luna':n.q<.88?'tre quarti di luna':'luna quasi piena'}
function M(s){return s.charAt(0).toUpperCase()+s.slice(1)}
function verso(a){return ['nord','nord est','est','sud est','sud','sud ovest','ovest','nord ovest'][Math.round(a/45)%8]}
function giorno(n,a){return GI[n.d.getDay()]+' '+n.d.getDate()+' '+ME[n.d.getMonth()]+(a?' '+n.d.getFullYear():'')}
function dice(n){var o=X.ora,s=' Il sole tramonta alle '+o(n.giu)+'.';
  if(n.q<.03)return '<b>Niente luna: è la notte delle stelle.</b>'+s;
  if(n.su)return '<b>'+M(fase(n))+', sorge alle '+o(n.sorge)+' verso '+verso(X.luna(n.sorge).az)+'.</b>'+s;
  if(n.gu)return '<b>'+M(fase(n))+', scende alle '+o(n.cala)+' verso '+verso(X.luna(n.cala).az)+'.</b>'+s;
  if(X.luna(n.giu+H36).al>0)return '<b>'+M(fase(n))+', già alta quando fa buio.</b>'+s;
  return '<b>Niente luna fino a tardi: si vedono le stelle.</b>'+s}
function inizio(n){return n.su?n.hs+(n.q>.8?.62:.9):n.gu?Math.max(n.hg+.5,n.hc-.7):n.hg+(n.q<.03?1.9:.8)}
function sabati(y){var L=[],d=new Date(y,4,1,12);while(d.getDay()!==6)d.setDate(d.getDate()+1);for(;d<new Date(y,10,1);d.setDate(d.getDate()+7))L.push(notte(B.iso(d)));return L}
function lunina(n){var r=20,k=(1-2*n.q)*r,s=n.cr?1:-1;return '<svg viewBox="-22 -22 44 44" aria-hidden="true"><circle r="21" fill="#1a2036"/>'+(n.q>.012?'<path fill="#fbf3dc" transform="rotate('+(n.cr?24:-24)+')" d="M0 '+-r+'A'+r+' '+r+' 0 0 '+(s>0?1:0)+' 0 '+r+'A'+Math.abs(k).toFixed(2)+' '+r+' 0 0 '+((k>0)===(s>0)?0:1)+' 0 '+-r+'Z"/>':'')+'</svg>'}
function momenti(n){var L=[],o=n.giu;if(n.oro)L.push([n.oro,'Mezz’ora d’oro','La luce più bella per le foto. Finisce quando il sole tocca l’orizzonte.']);L.push([o,'Il sole tramonta','Verso '+verso(X.sole(o).az)+'.']);if(n.blu)L.push([n.blu,'Finisce l’ora blu','L’ultima luce nel cielo: le candele cominciano a vedersi.']);
  if(n.su)L.push([n.sorge,'Sorge la luna','Verso '+verso(X.luna(n.sorge).az)+', '+(n.q>.88?'grande e arancione: conviene essere già fuori.':'bassa sull’orizzonte.'),1]);if(n.gu)L.push([n.cala,'La luna scende','Verso '+verso(X.luna(n.cala).az)+'. Poi restano le stelle.',1]);if(n.buio)L.push([n.buio,'È buio','Si vedono le stelle'+(n.q>.6&&!n.gu?', ma la luna ne copre parecchie.':'.')]);return L.sort(function(a,b){return a[0]-b[0]})}

/* ——— la pagina ——— */
function vai(h){meta=U.clamp(h,17,26);$('or').value=meta;segna()}
function segna(){$('hh').textContent=X.ora(S.b+meta*H36)}
function scegli(iso,h){S=notte(iso);$('da').value=iso;$('dt').textContent=GI[S.d.getDay()].slice(0,3)+' '+S.d.getDate()+' '+ME[S.d.getMonth()].slice(0,3)+' '+S.d.getFullYear();$('fr').innerHTML=dice(S);$('mi').innerHTML=momenti(S).map(function(r){return '<li'+(r[3]?' class="lu"':'')+'><button type="button" data-h="'+ore(S,r[0]).toFixed(3)+'"><b>'+X.ora(r[0])+'</b><span>'+r[1]+'<small>'+r[2]+'</small></span></button></li>'}).join('');$('tm').textContent=M(giorno(S))+', minuto per minuto.';
  B.$$('#sab button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.d===iso)});vai(h||inizio(S));try{history.replaceState(null,'',location.pathname+location.search+'#'+encodeURIComponent(posto.q||posto.n)+'/'+iso)}catch(e){}}
var LS=[],anno=0;
function lista(){anno=S.d.getFullYear();LS=sabati(anno);$('ts').textContent='I sabati del '+anno+', da maggio a ottobre.';$('sab').innerHTML=[4,5,6,7,8,9].map(function(m){return '<div><h3>'+M(ME[m])+'</h3><div>'+LS.filter(function(n){return n.d.getMonth()===m}).map(function(n){return '<button type="button" data-d="'+n.iso+'" aria-pressed="'+(n.iso===S.iso)+'" aria-label="'+giorno(n)+', '+fase(n)+(n.su?', sorge alle '+X.ora(n.sorge):'')+'">'+lunina(n)+n.d.getDate()+'<small>'+(n.su&&n.q>.35?X.ora(n.sorge):'')+'</small></button>'}).join('')+'</div></div>'}).join('');
  var b=migliore();$('tl').textContent=(b?(posto.q?'Da voi':'A '+posto.n)+' la più bella è '+giorno(b)+': '+fase(b)+', sorge alle '+X.ora(b.sorge)+', '+(b.hs<b.hg+.05?'mentre il sole tramonta.':b.hs<b.hg+1.2?'poco dopo il tramonto.':'quando si è a tavola.'):'')+' Sotto ogni giorno, l’ora in cui la luna si alza.'}
function migliore(){function v(n){var k=n.hs-n.hg;return n.q-(k<.12?.12-k:k>1.3?(k-1.3)*.3:0)}return LS.filter(function(n){return n.su&&n.q>.8&&n.hs<23.4}).sort(function(a,b){return v(b)-v(a)})[0]}
function metti(p){posto=p;X=CIELO.fai(p.la,p.lo);$('po').value=p.n}
$('sab').onclick=function(e){var b=e.target.closest('button');if(b){scegli(b.dataset.d);U.scrollTo(0)}};$('mi').onclick=function(e){var b=e.target.closest('button');if(b){vai(+b.dataset.h);U.scrollTo(0)}};
$('or').oninput=function(){meta=+this.value;segna()};
function cambia(iso){scegli(iso);if(S.d.getFullYear()!==anno)lista()}
function passo(k){var d=B.dt(S.iso);d.setDate(d.getDate()+k*7);cambia(B.iso(d))}$('me').onclick=function(){passo(-1)};$('pi').onclick=function(){passo(1)};$('da').onchange=function(){if(this.value)cambia(this.value)};$('da').onclick=function(){try{this.showPicker()}catch(e){}};
/* i posti */
var su=$('su'),po=$('po'),fi=[];
function sugg(){var q=nudo(po.value);fi=!q?[]:PO.filter(function(p){return nudo(p.n).indexOf(q)===0}).concat(PO.filter(function(p){return nudo(p.n).indexOf(q)>0})).slice(0,4);su.innerHTML=fi.map(function(p,i){return '<button type="button" data-i="'+i+'"'+(i?'':' class="k"')+'>'+p.n+'</button>'}).join('')+'<button type="button" data-i="-1">'+(q&&!fi.length?'Non c’è: usa la mia posizione':'Usa la mia posizione')+'</button>';su.classList.add('si')}
function prendi(p){metti(p);var i=S.iso;scegli(i);lista();su.classList.remove('si');po.blur()}
po.onfocus=function(){po.select();fi=[];su.innerHTML='<button type="button" data-i="-1">Usa la mia posizione</button>';su.classList.add('si')};po.oninput=sugg;po.onkeydown=function(e){if(e.key==='Enter'&&fi[0])prendi(fi[0])};po.onblur=function(){setTimeout(function(){su.classList.remove('si');po.value=posto.n},220)};
su.addEventListener('pointerdown',function(e){e.preventDefault()});su.onclick=function(e){var b=e.target.closest('button');if(!b)return;var i=+b.dataset.i;if(i>=0)return prendi(fi[i]);if(!navigator.geolocation){b.textContent='Il telefono non la dà';return}b.textContent='Un attimo…';navigator.geolocation.getCurrentPosition(function(g){var la=+g.coords.latitude.toFixed(2),lo=+g.coords.longitude.toFixed(2);prendi({n:'Dove sono',q:la+','+lo,la:la,lo:lo})},function(){b.textContent='Posizione non disponibile'})};
$('ma').onclick=function(){var b=this,u=LO+'#'+encodeURIComponent(posto.q||posto.n)+'/'+S.iso,t=M(giorno(S,1))+(posto.q?'':', '+posto.n)+': '+fase(S)+(S.su?', sorge alle '+X.ora(S.sorge):'')+'. '+u;if(navigator.share)navigator.share({text:t}).catch(function(){});else B.copia(t,b)};

/* ——— il cielo ——— */
var K=[[-18,'#050817','#131a38','#060c19','#26305e',.1],[-12,'#0b1232','#2a3158','#091221','#5a568e',.16],[-6,'#1c2a5c','#85597c','#0f1d31','#cc6670',.3],[-1.5,'#38497f','#ee8f6e','#1a2c3e','#ff8a5a',.55],[3,'#5775a8','#ffc88f','#26424c','#ffb56e',.85],[12,'#5a92c2','#f2e2c2','#2b4f55','#ffe2b0',1],[40,'#3f86c9','#cfe3ec','#2f5a60','#fff6e2',1.05]];
var U3=window.THREE&&U.three($('cv'),{alpha:false,fov:60,exposure:1,dpr:1.7}),scheda=0;
if(U3)(function(){
 var T=U3.T,sc=U3.scene,cam=U3.camera,cv=$('cv'),re=U3.renderer,R=Math.PI/180;re.toneMapping=T.NoToneMapping;re.outputEncoding=T.LinearEncoding;function col(h){return new T.Color(h)}
 var KC=K.map(function(k){return k.map(function(v,i){return i>0&&i<5?col(v):v})});function mix(i,h){for(var k=0;k<KC.length-2&&h>KC[k+1][0];k++);var a=KC[k],b=KC[k+1],t=U.clamp((h-a[0])/(b[0]-a[0]),0,1);return i===5?U.lerp(a[5],b[5],t):a[i].clone().lerp(b[i],t)}
 /* fino a 13 gradi il cielo è in scala, sopra si stringe perché la luna resti nel quadro */
 function gy(a){return a<13?a:13+Math.min(12,(a-13)*.36)}
 function dir(az,al,v){var x=az*R;al=gy(al)*R;return v.set(Math.sin(x)*Math.cos(al),Math.sin(al),-Math.cos(x)*Math.cos(al))}
 var Sx={top:{value:col('#fff')},hor:{value:col('#fff')},hof:{value:col('#fff')},deep:{value:col('#fff')},sol:{value:col('#fff')},dir:{value:new T.Vector3()},lun:{value:new T.Vector3()},cl:{value:col('#fff')},ll:{value:0},t:{value:0},luce:{value:1},ref:{value:null},tm:{value:new T.Matrix4()}};
 var UNI='uniform vec3 top,hor,hof,deep,sol,dir,lun,cl;uniform float t,luce,ll;',CIEL='vec3 cielo(vec3 d){float h=clamp(d.y,0.,1.);vec2 a=normalize(d.xz+1e-4),b=normalize(dir.xz+1e-4);float w=pow(dot(a,b)*.5+.5,1.9);vec3 c=mix(mix(hof,hor,w),top,pow(h,.44));float s=max(dot(d,dir),0.);c+=sol*(pow(s,1400.)*.8+pow(s,90.)*.2+pow(s,6.)*.15)*luce;float m=max(dot(d,lun),0.);c+=cl*(pow(m,900.)*.36+pow(m,80.)*.15+pow(m,10.)*.055)*ll;return c;}';
 var vol=new T.Mesh(new T.SphereGeometry(180,48,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:Sx,vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:UNI+'varying vec3 p;'+CIEL+'float ds(vec2 q){return fract(sin(dot(q,vec2(12.9,78.2)))*43758.5);}void main(){vec3 c=cielo(normalize(p));gl_FragColor=vec4(c+(ds(gl_FragCoord.xy)-.5)/160.,1.);}'}));vol.renderOrder=-3;sc.add(vol);
 function caso(i,k){var r=Math.sin(i*k)*43758.5453;return r-Math.floor(r)}
 function stelle(n,s,k){var p=[],g=new T.BufferGeometry();for(var i=0;i<n;i++){var az=caso(i+k,127.1)*6.283,el=.02+Math.pow(caso(i+k,311.7),1.2)*1.2;p.push(Math.sin(az)*150*Math.cos(el),Math.sin(el)*150,-Math.cos(az)*150*Math.cos(el))}g.setAttribute('position',new T.Float32BufferAttribute(p,3));var o=new T.Points(g,new T.PointsMaterial({color:'#ffffff',size:s,sizeAttenuation:false,transparent:true,opacity:0,depthWrite:false}));o.renderOrder=-2;sc.add(o);return o}
 var s1=stelle(1700,1.5,0),s2=stelle(260,2.7,5000);
 var LU={sole:{value:new T.Vector3()},q:{value:1},ti:{value:col('#fff')}},lu=new T.Mesh(new T.SphereGeometry(4.1,56,36),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:LU,vertexShader:'varying vec3 n,o;void main(){n=normalize(mat3(modelMatrix)*normal);o=position/4.1;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform vec3 sole,ti;uniform float q;varying vec3 n,o;float m(vec3 p,vec3 c,float r){return smoothstep(r,r*.45,distance(p,c));}float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}float r(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}'+
  'void main(){float l=smoothstep(-.02,.16,dot(n,sole));float x=m(o,vec3(-.3,.42,.85),.42)+m(o,vec3(.22,.34,.9),.3)+m(o,vec3(.45,.1,.88),.3)+m(o,vec3(-.52,.02,.82),.5)*.8+m(o,vec3(-.25,-.3,.9),.32)*.7+m(o,vec3(.68,.3,.66),.17);x*=.6+.7*r(o*5.);vec3 c=vec3(1.,.97,.9)*ti*(1.-.36*clamp(x,0.,1.))*(.88+.17*r(o*13.));gl_FragColor=vec4(c*(l*1.06+.03),l*q+(1.-l)*q*.16);}'}));lu.renderOrder=-1;sc.add(lu);
 /* isole basse all'orizzonte */
 var gi2=new T.BufferGeometry(),pi2=[],ix=[],N=720;for(var i=0;i<=N;i++){var a=i/N*Math.PI*2,h=Math.max(-.6,1.05*Math.sin(a*2+.7)+.62*Math.sin(a*5+2.1)+.28*Math.sin(a*13)+.12*Math.sin(a*31)-.55);pi2.push(Math.sin(a)*120,-1,-Math.cos(a)*120,Math.sin(a)*120,Math.max(-.4,h*2.1),-Math.cos(a)*120);if(i<N)ix.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2)}gi2.setAttribute('position',new T.Float32BufferAttribute(pi2,3));gi2.setIndex(ix);var im=new T.MeshBasicMaterial({side:T.DoubleSide}),iso=new T.Mesh(gi2,im);sc.add(iso);

 /* il pontile e il tavolo per due */
 var G=new T.Group();sc.add(G);function mt(h,r){return new T.MeshStandardMaterial({color:col(h),roughness:r||.85})}var leg=mt('#8b6b4c'),leg2=mt('#6d5239'),bia=mt('#f6f1e8',.9),fer=mt('#2b2d33',.6),ver=mt('#5f7a58');
 function box(a,b,c,m,x,y,z,p){var o=new T.Mesh(new T.BoxGeometry(a,b,c),m);o.position.set(x,y,z);(p||G).add(o);return o}function cil(a,b,c,m,x,y,z,p,n){var o=new T.Mesh(new T.CylinderGeometry(a,b,c,n||20),m);o.position.set(x,y,z);(p||G).add(o);return o}
 for(var i=0;i<46;i++){var tv=box(3.3+.1*(caso(i,9.7)-.5),.07,.215,i%3?leg:leg2,.05*(caso(i,3.1)-.5),.36,.8-i*.236);tv.rotation.y=.012*(caso(i,5.3)-.5)}box(.12,.16,11,leg2,-1.3,.24,-4.6);box(.12,.16,11,leg2,1.3,.24,-4.6);
 var glc=document.createElement('canvas');glc.width=glc.height=64;var gx=glc.getContext('2d'),gg=gx.createRadialGradient(32,32,0,32,32,32);gg.addColorStop(0,'#fff');gg.addColorStop(.15,'#ffe6b4');gg.addColorStop(.42,'rgba(255,184,92,.3)');gg.addColorStop(1,'rgba(255,160,70,0)');gx.fillStyle=gg;gx.fillRect(0,0,64,64);var glt=new T.CanvasTexture(glc),GL=[];
 function lume(s,x,y,z,p){var o=new T.Sprite(new T.SpriteMaterial({map:glt,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));o.scale.setScalar(s);o.position.set(x,y,z);(p||G).add(o);GL.push(o);return o}
 for(var i=0;i<5;i++)[-1.72,1.72].forEach(function(x){var z=-1.6-i*2.05;cil(.075,.085,1.5,leg2,x,.5,z);box(.17,.02,.17,fer,x,1.27,z);cil(.05,.05,.13,bia,x,1.34,z);lume(.85,x,1.47,z)});
 var ta=new T.Group();ta.position.set(0,.4,-6.4);G.add(ta);var P=[[.58,.74],[.61,.735],[.615,.7],[.6,.5],[.64,.2],[.69,0]].map(function(p){return new T.Vector2(p[0],p[1])}),tg=new T.LatheGeometry(P,72),tp=tg.attributes.position;for(var i=0;i<tp.count;i++){var y=tp.getY(i),a=Math.atan2(tp.getZ(i),tp.getX(i)),k=1+.055*Math.sin(a*11)*(1-y/.74);tp.setX(i,tp.getX(i)*k);tp.setZ(i,tp.getZ(i)*k)}tg.computeVertexNormals();var tov=new T.Mesh(tg,bia.clone());tov.material.side=T.DoubleSide;ta.add(tov);cil(.585,.585,.012,bia,0,.742,0,ta,60);
 [[-.24,.12],[.24,-.12]].forEach(function(q){cil(.15,.13,.012,bia,q[0]*1.25,.755,q[1],ta,28);var gl=new T.MeshStandardMaterial({color:col('#dfe9f2'),roughness:.15,transparent:true,opacity:.55});cil(.036,.02,.1,gl,q[0]*.75,.9,q[1]+.2,ta);cil(.004,.004,.09,gl,q[0]*.75,.8,q[1]+.2,ta)});
 [[-.05,.02,.2],[.07,-.05,.15]].forEach(function(q){cil(.022,.022,q[2],bia,q[0],.75+q[2]/2,q[1],ta);lume(.62,q[0],.79+q[2],q[1],ta)});for(var i=0;i<11;i++){var f=new T.Mesh(new T.IcosahedronGeometry(.03+.018*caso(i,7.7),1),i%3?mt(['#f3e3da','#e8c1b4','#d99f92'][i%3]):ver);f.position.set(-.02+.12*(caso(i,2.3)-.5),.79+.07*caso(i,4.9),-.17+.1*(caso(i,6.1)-.5));ta.add(f)}
 [-1,1].forEach(function(s){var c=new T.Group();box(.4,.035,.4,leg,0,.45,0,c);[[-.17,-.17],[.17,-.17],[-.17,.17],[.17,.17]].forEach(function(q){box(.032,.45,.032,leg,q[0],.225,q[1],c)});[-.17,.17].forEach(function(x){box(.032,.5,.032,leg,x,.7,.18,c)});[.62,.76,.92].forEach(function(y){box(.36,.05,.02,leg,0,y,.185,c)});c.position.set(s*.98,0,s*-.1);c.rotation.y=s*Math.PI/2+s*.14;ta.add(c)});
 var so=new T.DirectionalLight(0xffffff,1),lm=new T.DirectionalLight(0xcfd9ff,0),am=new T.HemisphereLight(0xffffff,0x223344,.7),pl=new T.PointLight(0xffb45e,0,5,1.6);pl.position.set(0,1.5,-6.3);G.add(pl);var fr=new T.DirectionalLight(0xffc48a,0);fr.position.set(-1.5,3,4);fr.target.position.set(0,.6,-6.4);G.add(fr,fr.target);sc.add(so,lm,am);

 /* il mare, con il riflesso vero */
 var RT=new T.WebGLRenderTarget(720,720);Sx.ref.value=RT.texture;var acq=new T.Mesh(new T.PlaneGeometry(520,520),new T.ShaderMaterial({uniforms:Sx,vertexShader:'uniform mat4 tm;varying vec4 q;varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;q=tm*p;gl_Position=projectionMatrix*viewMatrix*p;}',
  fragmentShader:UNI+'uniform sampler2D ref;varying vec4 q;varying vec3 w;'+CIEL+'vec2 on(vec2 p,vec2 d,float k,float s){return d*cos(dot(p,d)*k+t*s)*k;}'+
  'void main(){vec2 p=w.xz;float L=length(cameraPosition-w),f=1./(1.+L*L*.0009);vec2 g=on(p,vec2(.83,.55),.9,.7)*.017+on(p,vec2(-.6,.8),1.7,.95)*.012+on(p,vec2(.2,.98),3.1,1.3)*.008+on(p,vec2(-.93,.36),5.3,1.7)*.005+on(p,vec2(.5,-.86),9.1,2.4)*.003+on(p,vec2(.97,-.2),15.,3.1)*.0018;g*=mix(.42,1.,f);vec3 n=normalize(vec3(-g.x,1.,-g.y)),v=normalize(cameraPosition-w),r=reflect(-v,n);r.y=abs(r.y);float fr=.1+.9*pow(1.-max(dot(n,v),0.),3.2);vec3 s=cielo(normalize(r));vec4 b=texture2D(ref,q.xy/q.w+g*vec2(.6,1.25)*(.3+.7*f));s=mix(s,b.rgb/max(b.a,.001),clamp(b.a,0.,1.));'+
  'vec3 c=mix(deep*.8,s,clamp(fr+.12,0.,1.));float k=max(dot(r,lun),0.);c+=cl*vec3(1.05,1.,.9)*(pow(k,700.)*1.7+pow(k,80.)*.26)*ll;k=max(dot(r,dir),0.);c+=sol*(pow(k,300.)*1.2+pow(k,30.)*.16)*luce;float z=smoothstep(60.,230.,L);c=mix(c,mix(hof,hor,.4),z*.55);gl_FragColor=vec4(c,1.);}'}));acq.rotation.x=-Math.PI/2;sc.add(acq);
 var RC=new T.PerspectiveCamera(),bias=new T.Matrix4().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),pc=[new T.Plane(new T.Vector3(0,1,0),-.015)],no=[],mira=new T.Vector3(),sD=new T.Vector3(),pt=0,tr=0,gi=0,yaw=null,mv=0;
 cv.addEventListener('pointerdown',function(e){tr=e.clientX||1});addEventListener('pointermove',function(e){if(tr){gi-=(e.clientX-tr)*.0034;mv=4;tr=e.clientX}},{passive:true});['pointerup','pointercancel'].forEach(function(n){addEventListener(n,function(){tr=0})});
 function giro(a,b){return ((b-a+540)%360)-180}
 U3.frame(function(t){var dt=Math.min(.05,t-pt);pt=t;ora+=(meta-ora)*(RM?1:1-Math.exp(-dt*3.4));Sx.t.value=RM?2:t;var q=S.b+ora*H36,s=X.sole(q),l=X.luna(q),basso=U.clamp(1-l.al/9,0,1);
  Sx.top.value.copy(mix(1,s.al));Sx.hor.value.copy(mix(2,s.al));Sx.deep.value.copy(mix(3,s.al));Sx.sol.value.copy(mix(4,s.al));var li=mix(5,s.al),nt=U.clamp((-s.al-1)/9,0,1);
  Sx.hof.value.copy(Sx.hor.value).lerp(Sx.top.value,s.al<6?U.clamp((6-s.al)/14,0,.72):0);Sx.luce.value=U.clamp((s.al+9)/9,0,1);dir(s.az,Math.max(s.al,-.5),Sx.dir.value);if(s.al<0)Sx.dir.value.y=Math.sin(s.al*R);
  dir(l.az,l.al,Sx.lun.value);var su2=U.clamp((l.al+1.6)/1.6,0,1),chiaro=U.clamp(1-(s.al+2)/16,.34,1);Sx.ll.value=U.clamp((l.al+.6)/1.6,0,1)*Math.pow(S.q,1.15)*U.clamp((-s.al+1)/7,0,1);Sx.cl.value.set('#d5dcff').lerp(col('#ff9c52'),basso*.92);LU.ti.value.set('#ffffff').lerp(col('#ffa964'),Math.pow(basso,1.3));
  lu.visible=l.al>-3;lu.position.copy(Sx.lun.value).multiplyScalar(118);lu.lookAt(0,1.9,0);
  (function(){var a=s.az*R,b=s.al*R,c=l.az*R,d=l.al*R,sx=Math.sin(a-c)*Math.cos(b),up=Math.sin(b)*Math.cos(d)-Math.cos(b)*Math.sin(d)*Math.cos(a-c),fw=Math.sin(b)*Math.sin(d)+Math.cos(b)*Math.cos(d)*Math.cos(a-c),e=new T.Vector3(1,0,0).applyQuaternion(lu.quaternion),u=new T.Vector3(0,1,0).applyQuaternion(lu.quaternion),z=new T.Vector3(0,0,1).applyQuaternion(lu.quaternion);sD.set(0,0,0).addScaledVector(e,-sx*-1).addScaledVector(u,up).addScaledVector(z,-fw).normalize();LU.sole.value.copy(sD)})();
  LU.q.value=su2*chiaro;var os=Math.pow(U.clamp((-s.al-5)/9,0,1),1.4)*(1-.55*Sx.ll.value);s1.material.opacity=os*.8;s2.material.opacity=os;im.color.copy(Sx.deep.value).multiplyScalar(.62).lerp(Sx.hof.value,.34);
  so.color.copy(Sx.sol.value).lerp(col('#ffffff'),.3);so.intensity=li*.75*Sx.luce.value;so.position.copy(Sx.dir.value).multiplyScalar(20);so.position.y=Math.max(so.position.y,2);lm.intensity=Sx.ll.value*.95;lm.color.copy(Sx.cl.value);lm.position.copy(Sx.lun.value).multiplyScalar(20);am.color.copy(Sx.top.value).lerp(col('#ffffff'),.2+.35*(1-nt));am.groundColor.copy(Sx.deep.value);am.intensity=.26+li*.5+nt*.36;pl.intensity=nt*(1.7+.12*Math.sin(t*9)+.08*Math.sin(t*14.3));
  fr.intensity=.16+nt*.3;fr.color.set('#fff3e4').lerp(col('#ffb670'),nt);GL.forEach(function(o,i){o.material.opacity=nt*(.86+.1*Math.sin(t*7+i*2.1))});
  /* si guarda il tramonto, poi la luna; se non c'è, si resta a ovest */
  var mira2=s.al>-3.4||l.al<-6||S.q<.03?s.az:l.az;if(yaw===null)yaw=mira2;if(!tr){mv=Math.max(0,mv-dt);if(!mv)gi*=Math.exp(-dt*1.1)}yaw+=giro(yaw,mira2)*(RM?1:1-Math.exp(-dt*1.9));var a=yaw*R+gi,w=cv.clientWidth,h=cv.clientHeight,tel=w<900||scheda;
  cam.fov=tel?60:48;cam.aspect=w/h;if(tel)cam.clearViewOffset();else cam.setViewOffset(w,h,-w*.17,0,w,h);cam.updateProjectionMatrix();cam.position.set(0,1.9,0);var gu=(tel?(scheda?-3.4:-4.6):-1.2)*R;mira.set(Math.sin(a)*Math.cos(gu),1.9+Math.sin(gu),-Math.cos(a)*Math.cos(gu));cam.lookAt(mira);G.rotation.y=-a;
  var az=((a/R)%360+360)%360;if(!scheda){$('bu').textContent='verso '+verso(az);var fu=Math.abs(giro(az,l.az))>(tel?17:36)&&l.al>0;$('vs').textContent=fu&&s.al<-3.4?(giro(az,l.az)<0?'‹ la luna è a sinistra':'la luna è a destra ›'):''}
  RC.projectionMatrix.copy(cam.projectionMatrix);RC.position.set(0,-1.9,0);RC.up.set(0,-1,0);RC.lookAt(mira.x,-mira.y,mira.z);RC.updateMatrixWorld();RC.matrixWorldInverse.copy(RC.matrixWorld).invert();Sx.tm.value.copy(bias).multiply(RC.projectionMatrix).multiply(RC.matrixWorldInverse);
  acq.visible=vol.visible=false;re.clippingPlanes=pc;re.setRenderTarget(RT);re.setClearColor(0,0);re.clear();re.render(sc,RC);re.setRenderTarget(null);re.clippingPlanes=no;acq.visible=vol.visible=true});
})();

/* ——— la scheda, 1080 per 1920 ——— */
$('sv').onclick=function(){var b=this,d=document,c=d.createElement('canvas'),g=c.getContext('2d'),cv=$('cv');c.width=1080;c.height=1920;g.fillStyle='#05070F';g.fillRect(0,0,1080,1920);
  if(U3){scheda=1;var o=U3.renderer.getPixelRatio();U3.renderer.setPixelRatio(2);cv.style.cssText='width:540px;height:960px;max-width:none;max-height:none';ora=meta;U3.render();g.drawImage(cv,0,0,cv.width,cv.height,0,0,1080,1920);scheda=0;U3.renderer.setPixelRatio(o);cv.style.cssText='';U3.render()}
  var gr=g.createLinearGradient(0,1180,0,1920);gr.addColorStop(0,'rgba(5,7,15,0)');gr.addColorStop(.42,'rgba(5,7,15,.82)');gr.addColorStop(1,'rgba(5,7,15,.97)');g.fillStyle=gr;g.fillRect(0,1180,1080,740);
  g.textAlign='left';g.fillStyle='#EEF0F6';var f=118,n=posto.q?'Quella sera':posto.n;g.font='400 '+f+'px Istr,Georgia,serif';while(g.measureText(n).width>930&&f>60){f-=4;g.font='400 '+f+'px Istr,Georgia,serif'}g.fillText(n,74,1500);g.font='400 44px Geist,sans-serif';g.fillStyle='#A9AFBF';g.fillText(giorno(S,1)+', ore '+X.ora(S.b+meta*H36),76,1566);
  var r=[['Tramonto',X.ora(S.giu)]];if(S.su)r.push(['Sorge la luna',X.ora(S.sorge)]);else if(S.gu)r.push(['Scende la luna',X.ora(S.cala)]);r.push(['Luna',Math.round(S.q*100)+'%']);r.forEach(function(q,i){var x=76+i*(r.length>2?318:440);g.fillStyle='#A9AFBF';g.font='400 34px Geist,sans-serif';g.fillText(q[0],x,1662);g.fillStyle=i?'#F6E7C6':'#EEF0F6';g.font='400 74px Istr,Georgia,serif';g.fillText(q[1],x,1736)});
  g.fillStyle='#EEF0F6';g.font='italic 400 44px "Times New Roman",Georgia,serif';g.fillText('umbra',112,1842);g.beginPath();g.arc(88,1828,15,0,7);g.fill();g.fillStyle='#06080f';g.beginPath();g.arc(81.5,1828,14.5,0,7);g.fill();g.textAlign='right';g.fillStyle='#A9AFBF';g.font='400 30px Geist,sans-serif';g.fillText('Che luna ci sarà?',1004,1840);window.__sch=c;
  c.toBlob(function(bl){var fi=null,nm='luna-'+nudo(n).replace(/[^a-z]+/g,'-')+'-'+S.iso+'.png';try{fi=new File([bl],nm,{type:'image/png'})}catch(e){}if(fi&&navigator.canShare&&navigator.canShare({files:[fi]})&&!U.fine)navigator.share({files:[fi]}).catch(function(){});else{var a=d.createElement('a');a.href=URL.createObjectURL(bl);a.download=nm;d.body.appendChild(a);a.click();a.remove();var t=b.textContent;b.textContent='Salvata';setTimeout(function(){b.textContent=t},1600)}},'image/png')};

/* ——— si parte ——— */
(function(){var h=decodeURIComponent(location.hash.slice(1)).split('/'),p=null,i=/^\d{4}-\d\d-\d\d$/.test(h[1]||'')?h[1]:null,c=/^(-?[\d.]+),(-?[\d.]+)$/.exec(h[0]||'');if(c)p={n:'Dove sono',q:h[0],la:+c[1],lo:+c[2]};else if(h[0])p=PO.filter(function(x){return nudo(x.n)===nudo(h[0])})[0];metti(p||posto);
  if(!i){LS=sabati(AN);var b=migliore()||LS[7];i=b.iso}scegli(i);ora=meta-.55;lista()})();
window.__lu={scegli:scegli,vai:vai,metti:prendi,PO:PO,S:function(){return S},X:function(){return X},sabati:sabati};
})();
