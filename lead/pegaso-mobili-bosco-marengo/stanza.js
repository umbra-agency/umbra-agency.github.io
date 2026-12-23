/* La stanza dell'apertura: il tavolo che si apre a libro, le sedie che si mettono da sole, il sole dalla finestra.
   STANZA(canvas,{zona,maniglia,on}) → {apri,posti,sedie,tira,molla,stato} · ritorna null senza WebGL */
window.STANZA=function(cv,o){
'use strict';
if(!window.THREE||!window.MOBILI)return null;
var T=THREE,RM=U.reduce,PI=Math.PI,cl=U.clamp,BASE=o.base||'';

/* ---- la finestra: il sole passa da due ante a vetri sulla parete di sinistra. Vale per tutto quello che c'è nella stanza ---- */
var SOLE=new T.Vector3(-.70,.62,.42).normalize(),FX=-3.1;
var inizio='getDirectionalDirectLightIrradiance( directionalLight, geometry, directLight );';
if(T.ShaderChunk.lights_fragment_begin.indexOf('finestra(')<0){
  T.ShaderChunk.lights_fragment_begin=T.ShaderChunk.lights_fragment_begin.replace(inizio,inizio+'\n directLight.color*=finestra(geometry.position);');
  T.ShaderChunk.lights_pars_begin+='\nfloat fas(float x,float a,float b,float s){return smoothstep(a-s,a+s,x)*(1.-smoothstep(b-s,b+s,x));}\n'+
  'float finestra(vec3 q){vec3 p=vec3(dot(viewMatrix[0].xyz,q),dot(viewMatrix[1].xyz,q),dot(viewMatrix[2].xyz,q))+cameraPosition;vec3 s=vec3('+SOLE.x.toFixed(5)+','+SOLE.y.toFixed(5)+','+SOLE.z.toFixed(5)+');'+
  'float k=('+FX.toFixed(2)+'-p.x)/s.x;vec2 w=p.zy+s.zy*k;float e=.045,m=fas(w.x,-.62,3.10,e)*fas(w.y,1.16,3.98,e);'+
  'm*=1.-fas(w.x,1.17,1.31,.03);m*=1.-fas(w.y,2.08,2.15,.03);m*=1.-fas(w.y,3.02,3.09,.03);return m;}';
}
/* dove la grafica la fa il processore si disegna solo quando serve, e l'ultimo disegno resta sulla tela */
var piano=(function(){try{var g=document.createElement('canvas').getContext('webgl'),e=g.getExtension('WEBGL_debug_renderer_info'),n=e?g.getParameter(e.UNMASKED_RENDERER_WEBGL):'',l=g.getExtension('WEBGL_lose_context');if(l)l.loseContext();return/swiftshader|llvmpipe|software|basic render/i.test(n)}catch(x){return false}})();
if(piano){var gc=cv.getContext;cv.getContext=function(k,a){return gc.call(cv,k,Object.assign({},a,{preserveDrawingBuffer:true}))}}
var S=U.three(cv,{alpha:true,fov:22,exposure:1.0,dpr:1.75,shadows:true});if(!S)return null;
var R=S.renderer,sc=S.scene,cam=S.camera,C=function(h){return new T.Color(h).convertSRGBToLinear()},LD=new T.TextureLoader(),AN=Math.min(8,R.capabilities.getMaxAnisotropy()),mancano=0,pronta=false;
R.shadowMap.type=T.PCFShadowMap;R.shadowMap.autoUpdate=false;
function tex(n,wr,rx,ry){mancano++;var t=LD.load(BASE+n,function(){mancano--;R.shadowMap.needsUpdate=true;if(RM)S.render()},undefined,function(){mancano--});t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=wr;t.anisotropy=AN;if(rx)t.repeat.set(rx,ry||rx);return t}
var TX={noce:tex('noce.webp',T.MirroredRepeatWrapping),paglia:tex('paglia.webp',T.MirroredRepeatWrapping)},M=MOBILI(T,TX);

/* ---- luce ---- */
sc.environment=U.env(T,R,'#fff3de','#8a5038',[[-8,6,4,7,7,5.5],[8,4,6,5,7,1.3],[0,9,-2,9,6,1.1]]);
var sole=new T.DirectionalLight(0xffe2b4,2.35);sole.position.copy(SOLE).multiplyScalar(7);sole.castShadow=true;sole.shadow.mapSize.set(2048,2048);var sk=sole.shadow.camera;sk.left=-2.5;sk.right=2.5;sk.top=2.1;sk.bottom=-2.1;sk.near=2;sk.far=13;sole.shadow.bias=-.0007;sole.shadow.normalBias=.012;sole.shadow.radius=2.6;sc.add(sole,sole.target);

/* ---- muro di calce, zoccolino, cotto a spina di pesce ---- */
var ZM=-1.62,cotto=tex('cotto.webp',T.RepeatWrapping,8.4,8.4);cotto.rotation=PI/4;
var pav=new T.Mesh(new T.PlaneGeometry(18,18),new T.MeshStandardMaterial({map:cotto,bumpMap:cotto,bumpScale:.006,roughness:.62,envMapIntensity:.55,color:C('#f3e4da')}));pav.rotation.x=-PI/2;pav.position.z=ZM+9;pav.receiveShadow=true;sc.add(pav);
var muro=new T.Mesh(new T.PlaneGeometry(26,14),new T.MeshStandardMaterial({map:tex('intonaco.webp',T.RepeatWrapping,9,5),roughness:1,envMapIntensity:.72,color:C('#ecd9b4')}));muro.position.set(0,7,ZM);muro.receiveShadow=true;sc.add(muro);
var zg=new M.Mucchio();zg.asse(0,.052,0,26,.104,.018,.005,0);var zoc=new T.Mesh(zg.fatto(),M.noce('#cfae90',{roughness:.5}));zoc.position.z=ZM+.009;zoc.receiveShadow=true;sc.add(zoc);
/* le ombre morbide dove gli oggetti toccano terra */
function sfuma(f){var c=document.createElement('canvas');c.width=c.height=128;var x=c.getContext('2d'),d=x.createImageData(128,128);for(var j=0;j<128;j++)for(var i=0;i<128;i++){var v=f(i/63.5-1,j/63.5-1);d.data[(j*128+i)*4]=28;d.data[(j*128+i)*4+1]=11;d.data[(j*128+i)*4+2]=6;d.data[(j*128+i)*4+3]=cl(v,0,1)*255}x.putImageData(d,0,0);return new T.CanvasTexture(c)}
function g2(x,y,s){return Math.exp(-(x*x+y*y)/(2*s*s))}
var OS=new T.MeshBasicMaterial({map:sfuma(function(x,y){var b=Math.max(Math.abs(x),Math.abs(y)),v=.50*(1-M.liv(b,.18,.98));[[-.62,-.62],[.62,-.62],[-.62,.62],[.62,.62]].forEach(function(p){v+=.5*g2(x-p[0],y-p[1],.085)});return v}),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1});
var OT=new T.MeshBasicMaterial({map:sfuma(function(x,y){return .62*(1-M.liv(Math.hypot(Math.max(0,Math.abs(x)-.35),Math.max(0,Math.abs(y)-.35)),.0,.62))}),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1});
var OP=new T.MeshBasicMaterial({map:sfuma(function(x,y){return .8*g2(x,y,.36)}),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
function macchia(m,w,h){var a=new T.Mesh(new T.PlaneGeometry(w,h),m);a.rotation.x=-PI/2;a.position.y=.0015;a.renderOrder=1;return a}

/* ---- il tavolo ---- */
var G=new T.Group(),t3=M.tavolo(),leg=M.noce('#f1dfcb'),pia=M.noce('#ffe3c8',{roughness:.46,clearcoat:.16,clearcoatRoughness:.30,envMapIntensity:.62}),SP=t3.SP,Y0=t3.Y0;sc.add(G);
function mm(g,m){var a=new T.Mesh(g,m);a.castShadow=a.receiveShadow=true;return a}
var tel=mm(t3.telaio,leg),bassa=mm(t3.bassa,pia),perno=new T.Group(),alta=mm(t3.alta,pia),omT=macchia(OT,1.5,1.5);bassa.position.y=Y0;perno.position.y=Y0+SP;alta.position.x=-.5;perno.add(alta);G.add(tel,bassa,perno,omT);
[-1,1].forEach(function(a){[-1,1].forEach(function(b){var p=macchia(OP,.17,.17);p.position.x=a*.4225;p.position.z=b*.4225;p.position.y=.002;G.add(p)})});
/* le misure scritte col gesso: una sull'anta di sopra, l'altra a metà tra le due facce di dentro */
function gesso(w,h,txt,m,gr){var c=document.createElement('canvas');c.width=w;c.height=h;var t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=AN;
  t.scrivi=function(){var x=c.getContext('2d'),y=h*.5,seme=5;x.clearRect(0,0,w,h);function r(){seme=(seme*16807)%2147483647;return seme/2147483647-.5}x.strokeStyle=x.fillStyle='#fff6e2';x.lineCap='round';x.font='400 '+Math.round(h*gr)+'px Bev, "Rockwell", Georgia, serif';x.textAlign='center';x.textBaseline='middle';var tw=x.measureText(txt).width/2+h*.16;
    function linea(x0,x1){for(var k=0;k<3;k++){x.globalAlpha=.5;x.lineWidth=h*.020;x.beginPath();x.moveTo(x0,y+r()*3);for(var q=1;q<=8;q++)x.lineTo(x0+(x1-x0)*q/8,y+r()*h*.02);x.stroke()}}
    linea(m,w/2-tw);linea(w/2+tw,w-m);x.globalAlpha=.9;x.lineWidth=h*.026;x.beginPath();x.moveTo(m+h*.10,y-h*.10);x.lineTo(m,y);x.lineTo(m+h*.10,y+h*.10);x.moveTo(w-m-h*.10,y-h*.10);x.lineTo(w-m,y);x.lineTo(w-m-h*.10,y+h*.10);x.stroke();
    x.globalAlpha=.94;x.fillText(txt,w/2,y+h*.03);
    /* la polvere: tanti buchini */
    x.globalCompositeOperation='destination-out';for(k=0;k<w*h/120;k++){x.globalAlpha=.55*Math.abs(r())*2;x.fillRect((r()+.5)*w,(r()+.5)*h,1.6,1.6)}x.globalCompositeOperation='source-over';x.globalAlpha=1;t.needsUpdate=true};var k;t.scrivi();return t}
var g1=gesso(768,300,'1 metro',30,.42),g22=gesso(1536,300,'2 metri',30,.56);
function scritta(t,w,h,u0,u1){var g=new T.PlaneGeometry(w,h),u=g.attributes.uv;for(var i=0;i<4;i++)u.setX(i,u0+(u1-u0)*u.getX(i));var a=new T.Mesh(g,new T.MeshStandardMaterial({map:t,transparent:true,depthWrite:false,roughness:1,envMapIntensity:.9,polygonOffset:true,polygonOffsetFactor:-2}));a.rotation.x=-PI/2;a.receiveShadow=true;return a}
var ZG=.20,s1=scritta(g1,.92,.36,0,1),s2=scritta(g22,.92,.36,0,.5),s3=scritta(g22,.92,.36,.5,1);
s1.position.set(0,SP+.0012,ZG);alta.add(s1);s2.position.set(.04,SP+.0012,ZG);bassa.add(s2);s3.rotation.set(PI/2,0,PI);s3.position.set(.04,-.0012,ZG);alta.add(s3);
if(document.fonts&&document.fonts.load)document.fonts.load('400 90px Bev').then(function(){g1.scrivi();g22.scrivi();if(RM)S.render()},function(){});

/* ---- le sedie ---- */
var sg=M.sedia(),ml=M.noce('#f0d6b8',{roughness:.40}),mp=M.pagliaM(),SED=[],k;
for(k=0;k<8;k++){var g=new T.Group();g.add(mm(sg.legno,ml),mm(sg.paglia,mp),macchia(OS,.70,.70));g.visible=false;sc.add(g);SED.push({g:g,on:false,x:0,z:0,r:0,vx:0,vz:0,vr:0,al:0,j:[[.03,.05],[-.02,-.07],[.05,.04],[.20,-.46],[-.03,-.06],[.06,.14],[.01,.05],[.05,-.10]][k],att:0})}
/* dove va ogni sedia: capotavola 0 e 1, dietro 2 4 6, davanti 3 5 7 */
var F1=[0],F2=[-.44,.44],F3=[-.655,.655,0];
function posto(i,n,a){var d=.15,q=SED[i],fila=i<2?0:i%2?1:-1,x,z,r;
  if(!fila){x=(i?1:-1)*(.5+.5*a+d+q.j[0]);z=0;r=i?-PI/2:PI/2}
  else{var na=fila<0?Math.max(1,Math.ceil((n-2)/2)):Math.max(1,Math.floor((n-2)/2)),L=na<2?F1:na<3?F2:F3,p=(i-(fila<0?2:3))/2;x=L[Math.min(p,L.length-1)];z=fila*(.5+d+q.j[0]);r=fila<0?0:PI}
  return[x,z,r+q.j[1]]}
function fuori(i){return i<2?[(i?1:-1)*3.4,.1]:i%2?[(i===3?-.6:i===5?1.5:.4),3.6]:[(i===2?-3.4:3.4),-1.15]}

/* ---- stato: th è l'angolo dell'anta (π chiusa, 0 aperta), t quanto è andata di là ---- */
var th=PI,om=0,t=0,modo='ferma',mira=0,ora=0,n=o.n||4,con=true,mosso=false,cadute=0,spinta=0,scossa=0,cg=null,vuole=0,aiuto=0,meta=false;
function daT(v){return Math.acos(cl(2*v-1,-1,1))}
function avvisa(e){if(o.on)o.on(e,{t:t,aperto:t>.5,n:n})}
function poggia(){var a=th<PI/2;th=a?0:PI;om=0;modo='ferma';t=a?1:0;vuole=t;avvisa('fermo')}
var A={
  apri:function(v){v=v?1:0;vuole=v;if(RM){th=v?0:PI;t=v;modo='ferma';scatto();avvisa('fermo');return}if(modo==='mano')return;if(Math.abs(t-v)<.002)return;aiuto=0;modo='va';mira=v;ora=0;cg=t;avvisa('parte')},
  tira:function(){modo='mano';mira=t;om=0;mosso=true;aiuto=0;avvisa('parte');return t},
  a:function(v){mira=cl(v,0,1);if(RM){t=mira;th=daT(t);scatto()}},
  molla:function(vel){if(modo!=='mano')return;t=mira;th=daT(t);modo='cade';om=cl(-(vel||0)*2.2,-5,5);if(t<.004||t>.996)poggia();if(RM){th=t>.5?0:PI;poggia();scatto()}},
  posti:function(v,subito){n=v;var c=0;SED.forEach(function(q,i){var on=con&&i<n;if(on&&!q.on){var f=fuori(i);if(!q.g.visible){q.x=f[0];q.z=f[1];q.r=posto(i,n,t)[2]}q.g.visible=true;q.att=RM||subito?0:c++*.085}else if(!on&&q.on)q.att=0;q.on=on});if(subito||RM)scatto()},
  sedie:function(v){con=v;A.posti(n)},
  accenna:function(){if(!mosso&&modo==='ferma'&&!RM&&!pigro&&t<.01){aiuto=.0001}},
  /* il dito si è spostato di dx punti da quando l'anta era a t0: dov'è adesso il bordo? */
  cerca:function(t0,dx){var W=cv.clientWidth,z=o.zona.getBoundingClientRect(),m=bordo(t0,W,z)+dx,a=0,b=1,i,c;for(i=0;i<16;i++){c=(a+b)/2;if(bordo(c,W,z)<m)a=c;else b=c}return(a+b)/2},
  stato:function(){return{pigro:pigro,t:t,aperto:vuole>.5,modo:modo,n:n,cadute:cadute}},
  render:function(){S.render()}};
function scatto(){SED.forEach(function(q,i){if(q.on){var p=posto(i,n,t);q.x=p[0];q.z=p[1];q.r=p[2];q.al=0;q.vx=q.vz=q.vr=0;q.att=0;q.g.visible=true}else q.g.visible=false;metti(q)});ante();R.shadowMap.needsUpdate=true;if(RM)S.render()}
function metti(q){q.g.position.set(q.x,q.al*.07,q.z);q.g.rotation.set(0,q.r,0);q.g.children[2].position.y=.0015-q.al*.07;q.g.children[2].scale.setScalar(1+q.al*.12)}
function ante(){var h=.25*(1-Math.cos(th));bassa.position.x=h-.5;perno.position.x=h;perno.rotation.z=th-PI;omT.scale.x=1+.62*t}

/* ---- la camera si mette da sola: prende la zona libera della pagina e ci fa stare tavolo e sedie ---- */
var px=100,W0=0,H0=0,larg=0;
/* quanto è grande la scena e da che parte si guarda, per un'apertura q: sul telefono, aperto, si guarda più di sbieco e il tavolo resta grande */
function quadro(q,W,z){var tel=W<900,e=q*q*(3-2*q),la=(con?1.10:.80)+(con?tel?.36:.42:tel?.34:.46)*e,al=(tel?1.66:1.78)+.10*e;return{s:Math.min(z.width/(2*la),z.height/al),y:tel?-.24-.20*e:-.30+.03*e}}
function bordo(q,W,z){var k=quadro(q,W,z);return k.s*((-.5+1.5*q)*Math.cos(k.y)-.10*Math.sin(k.y))}
function inquadra(dt,tt){var W=cv.clientWidth,H=cv.clientHeight,z=o.zona.getBoundingClientRect(),c=cv.getBoundingClientRect(),cx=z.left-c.left+z.width/2,cy=z.top-c.top+z.height/2,tel=W<900;
  var Q=quadro(t,W,z),s=Q.s;if(!larg||Math.abs(W-W0)>1||Math.abs(H-H0)>1||RM)larg=s;else larg+=(s-larg)*(1-Math.exp(-dt*5));W0=W;H0=H;px=larg;
  var fv=cam.fov*PI/360,D=H/(2*larg*Math.tan(fv)),ph=(tel?27:22)*PI/180,ym=Q.y+(RM?0:Math.sin(tt*.33)*.014),tx=.0,ty=.47,tz=.02;
  cam.position.set(tx+D*Math.cos(ph)*Math.sin(ym),ty+D*Math.sin(ph)+scossa,tz+D*Math.cos(ph)*Math.cos(ym));cam.lookAt(tx,ty+scossa,tz);
  cam.setViewOffset(W,H,W/2-cx,H/2-cy,W,H)}
/* la maniglia sta sul bordo libero dell'anta di sopra */
var pv=new T.Vector3();
function segui(){if(!o.maniglia)return;pv.set(perno.position.x+Math.cos(th),Y0+SP+Math.sin(th)*1+(th>PI/2?SP:0),.10).project(cam);var x=(pv.x*.5+.5)*cv.clientWidth,y=(-pv.y*.5+.5)*cv.clientHeight;o.maniglia.style.transform='translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0)'}

var prima=0,conta=0,somma=0,PR=R.getPixelRatio(),lenti=0,pigro=piano,rifai=3,tf=0,ult=0,svelti=0,reso=false,vero=R.render;
/* se la grafica è lenta si ridisegna solo quando qualcosa si muove; se è appena affaticata scende la risoluzione */
R.render=function(a,b){if(a===sc&&pigro&&rifai<=0)return;if(a===sc){rifai--;reso=true}vero.call(R,a,b)};
S.frame(function(tt){var gd=tt-prima;
  if(prima&&!RM){if(gd<.5){somma+=gd;if(++conta===40){if(somma/40>.030&&PR>1){PR=Math.max(1,PR-.4);R.setPixelRatio(PR)}conta=somma=0}}lenti=gd>.11?lenti+1:0;if(lenti>3&&pronta){pigro=true;svelti=0}else if(pigro&&reso){svelti=gd<.05?svelti+1:0;if(svelti>24&&!piano)pigro=false}reso=false}
  if(!pigro)tf=tt;
  var dt=Math.min(.3,Math.max(.001,gd)),mv=false,passi=Math.max(1,Math.ceil(dt/.012)),h=dt/passi,i,l0=larg,w0=W0+H0;prima=tt;
  if(aiuto>0&&(modo!=='ferma'||t>.2))aiuto=0;if(aiuto>0){aiuto+=dt;var a=aiuto/1.5;if(a>=1){aiuto=0;th=PI}else th=PI-.30*Math.pow(Math.sin(a*PI),1.4);t=(1+Math.cos(th))/2;mv=true}
  if(modo==='va'){ora+=dt/.62;var da=cg,m=mira?.60:.40,q=cl(ora,0,1);q=q*q*(3-2*q);var tv=da+(m-da)*q;if(mira?da>=m:da<=m)tv=da;var nt=daT(tv);om=(nt-th)/dt;th=nt;t=tv;if(ora>=1){modo='cade';om=mira?Math.min(om,-1.6):Math.max(om,1.6)}mv=true}
  else if(modo==='mano'){t+=(mira-t)*(1-Math.exp(-dt*20));if(Math.abs(mira-t)<.0004)t=mira;th=daT(t);mv=true}
  else if(modo==='cade'){for(i=0;i<passi&&modo==='cade';i++){om+=-10.5*Math.cos(th)*h;om*=1-.5*h;if(Math.abs(Math.cos(th))<.03&&Math.abs(om)<.2)om+=(th<PI/2?-1:1)*.5*h;th+=om*h;
      if(th<=0||th>=PI){var b=Math.abs(om),fine=th<=0;th=fine?0:PI;if(b>.9){om=-om*.20;scossa=-.004*Math.min(1,b/5);if(b>2){cadute++;avvisa('tocca')}}else poggia()}}
    if(modo==='cade')t=(1+Math.cos(th))/2;mv=true}
  if(mv&&(t>.5)!==meta){meta=t>.5;avvisa('meta')}
  scossa*=Math.exp(-dt*11);
  /* le sedie: chi sta a capotavola si scansa prima che l'anta scenda */
  var ar=U.map(t,0,.46);ar=ar*ar*(3-2*ar);
  SED.forEach(function(q,i){if(!q.g.visible)return;if(q.att>0){q.att-=dt;return}
    var p=q.on?posto(i,n,i<2?(i?ar:t):0):fuori(i).concat(q.r),dx=p[0]-q.x,dz=p[1]-q.z,dist=Math.hypot(dx,dz),dr=(p[2]-q.r)||0;while(dr>PI)dr-=2*PI;while(dr<-PI)dr+=2*PI;
    if(dist<.0008&&Math.abs(dr)<.001&&q.al<.003){q.al=0;if(!q.on)q.g.visible=false;if(q.f)return;q.f=true;metti(q);mv=true;return}q.f=false;
    var ks=q.on?6.2:5.2,v=1-Math.exp(-dt*ks),pas=Math.min(dist,dist*v+dt*.05),lim=dt*4.6;if(pas>lim)pas=lim;if(dist>0){q.x+=dx/dist*pas;q.z+=dz/dist*pas}q.r+=dr*v;
    var su=cl((dist-.05)/.35,0,1);q.al+=(su-q.al)*(1-Math.exp(-dt*(su>q.al?14:9)));if(!q.on&&dist<.25)q.g.visible=false;metti(q);mv=true});
  if(mv||!pronta){ante();R.shadowMap.needsUpdate=true}if(!pronta&&!mancano){pronta=true;R.shadowMap.needsUpdate=true;avvisa('pronta')}
  inquadra(dt,tf);segui();if(mv||Math.abs(larg-l0)>.02||W0+H0!==w0||R.shadowMap.needsUpdate)rifai=2;else if(pigro&&tt-ult>(piano?4:1.5)){rifai=1;ult=tt}});
cv.addEventListener('webglcontextrestored',function(){R.shadowMap.needsUpdate=true;rifai=3});
A.posti(n,true);
return A};
