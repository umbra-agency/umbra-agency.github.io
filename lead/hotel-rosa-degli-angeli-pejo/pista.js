/* La pista di legno: il maestro davanti, la famiglia in fila dietro, un giorno per porta.
   PISTA(canvas) → {famiglia(lista), giorno(k), posa(si), guarda(vista), scegli(i), prendi(x,y), tira(x,y), lascia(), su:{…}} */
(function(){
var T=window.THREE,PI=Math.PI,cl=U.clamp,lp=U.lerp;
function sm(x,a,b){x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)}
function rnd(s){return function(){s=(s*16807+11)%2147483647;return s/2147483647}}
function tela(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;return c}

window.PISTA=function(cv,opz){
  opz=opz||{};if(!T)return null;
  var U3=U.three(cv,{alpha:true,fov:22,dpr:2,shadows:true});if(!U3)return null;
  var R=U3.renderer,sc=U3.scene,cam=U3.camera,RM=U.reduce,su={};
  R.toneMapping=T.NoToneMapping;
  function C(h){return new T.Color(h).convertSRGBToLinear()}
  function S(h,r,x){return new T.MeshStandardMaterial(Object.assign({color:C(h),roughness:r,metalness:0,envMapIntensity:.5},x||{}))}

  /* ———— luce: sole basso da sinistra, ombre lilla ———— */
  sc.environment=U.env(T,R,'#f6dfe6','#8d6a86',[[-7,8,6,8,6,3.4],[8,5,3,3,9,1.6],[0,11,1,12,5,1.8]]);
  sc.add(new T.HemisphereLight(0xe6daf4,0xc7a6c0,.34));
  var sole=new T.DirectionalLight(0xfff1dc,.80);sole.position.set(-7,10.5,6.5);sole.castShadow=true;sole.shadow.mapSize.set(2048,2048);
  (function(c){c.left=-8.4;c.right=8.4;c.top=8.4;c.bottom=-8.4;c.near=1;c.far=34})(sole.shadow.camera);
  sole.shadow.bias=-.0006;sole.shadow.normalBias=.03;sole.shadow.radius=3;sc.add(sole);

  /* ———— il terreno: una terrazza in alto, la pista, lo spiazzo davanti all'hotel ———— */
  var INC,HW=5,ZA=-5.4,ZB=6.5,ZL=ZB-ZA,FONDO=-.5,TAB=[],DROP=3.9;
  (function(){var s=0,i,a=[];for(i=0;i<=400;i++){var v=i/400;a.push(s);s+=sm(v,.12,.23)*(1-sm(v,.66,.80))}for(i=0;i<=400;i++)TAB.push((1-a[i]/a[400])*DROP)})();
  function rumore(x,z){return(Math.sin(x*1.31+z*.73)+Math.sin(x*-.87+z*1.57+1.3)+Math.sin(x*2.3-z*.41+2.1)*.6+Math.sin(z*2.7+x*1.9)*.4)/3}
  function alt(x,z){var v=cl((z-ZA)/ZL,0,1),q=v*400,i=Math.floor(q),f=q-i,b=i>=400?TAB[400]:lp(TAB[i],TAB[i+1],f),u=Math.abs(x)/HW,
      on=sm(v,.2,.3)*(1-sm(v,.66,.76));
    return .32+b+.07*Math.sin(v*PI*9)*on+sm(u,.62,1)*(.42+.3*rumore(x*.9,z*.8))*(1-.5*sm(v,.78,1))+rumore(x,z)*.07*sm(u,.5,.8)}
  function norm(x,z,o){var e=.06;o.set(alt(x-e,z)-alt(x+e,z),2*e,alt(x,z-e)-alt(x,z+e)).normalize();return o}
  function tondo(x,z){var r=1.15,ax=Math.abs(x),az=Math.abs(z),X=HW-r,Z=ZB-r;if(ax<=X||az<=Z)return[x,z];var p=(ax-X)/r,q=(az-Z)/r;return[Math.sign(x)*(X+r*p*Math.sqrt(1-q*q/2)),Math.sign(z)*(Z+r*q*Math.sqrt(1-p*p/2))]}

  /* la neve disegnata una volta: ombre morbide, righe del gatto delle nevi, orme nel bosco */
  var neve=tela(2048,2048),nx=neve.getContext('2d'),K=2048/ZL;
  function px(x){return 1024+x*K}function pz(z){return(z-ZA)*K}
  (function(){var r=rnd(7),i,g;nx.fillStyle='#fffdfc';nx.fillRect(0,0,2048,2048);
    for(i=0;i<90;i++){var a=r()*2048,b=r()*2048,q=60+r()*190;g=nx.createRadialGradient(a,b,0,a,b,q);g.addColorStop(0,'rgba(214,200,232,'+(.10+r()*.12)+')');g.addColorStop(1,'rgba(214,200,232,0)');nx.fillStyle=g;nx.fillRect(a-q,b-q,q*2,q*2)}
    /* la pista battuta */
    var bat=tela(2048,2048),bx=bat.getContext('2d');bx.fillStyle='#fff';bx.fillRect(0,0,2048,2048);bx.strokeStyle='#cfc2e2';bx.lineWidth=5.2;
    for(i=0;i<140;i++){var x0=px(-3.6)+i*(7.2*K/140);bx.beginPath();bx.moveTo(x0,pz(-5));for(var z=-5;z<=5;z+=.2)bx.lineTo(x0+Math.sin(z*1.1)*7,pz(z));bx.stroke()}
    bx.globalCompositeOperation='destination-in';g=bx.createLinearGradient(px(-3.7),0,px(3.7),0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.07,'rgba(0,0,0,1)');g.addColorStop(.93,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');bx.fillStyle=g;bx.fillRect(0,0,2048,2048);
    g=bx.createLinearGradient(0,pz(-4.9),0,pz(4.6));g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.06,'rgba(0,0,0,1)');g.addColorStop(.9,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');bx.fillStyle=g;bx.fillRect(0,0,2048,2048);
    nx.globalAlpha=.8;nx.drawImage(bat,0,0);nx.globalAlpha=1;
    /* orme di lepre */
    nx.fillStyle='rgba(176,158,206,.62)';[[-4.5,-1.8,.35,16],[4.35,.6,-2.9,13]].forEach(function(o){var x=o[0],z=o[1],a=o[2];for(i=0;i<o[3];i++){a+=(r()-.5)*.4;x+=Math.sin(a)*.27;z+=Math.cos(a)*.27;if(Math.abs(x)<3.7)a+=x>0?.5:-.5;
      nx.save();nx.translate(px(x),pz(z));nx.rotate(-a);[[-7,-4,5,11],[7,-4,5,11],[-2,14,4,6],[3,22,4,6]].forEach(function(q){nx.beginPath();nx.ellipse(q[0],q[1],q[2],q[3],0,0,7);nx.fill()});nx.restore()}})})();
  (function(){var r=rnd(77),i;nx.strokeStyle='rgba(176,160,206,.5)';nx.lineWidth=.1*K;nx.setLineDash([9,5]);[[0,0],[.42,.1]].forEach(function(o){nx.beginPath();nx.moveTo(px(5),pz(5.02+o[0]));nx.bezierCurveTo(px(4.6),pz(5.1+o[0]),px(4.2),pz(5.35+o[0]),px(3.2),pz(5.62+o[0]));nx.stroke()});nx.setLineDash([]);
    /* dalla porta dell'hotel alla pista, a piedi */
    nx.fillStyle='rgba(170,152,202,.5)';for(i=0;i<17;i++){var t=i/16,x=lp(-2.5,1.5,t),z=5.75+Math.sin(t*3)*.28-t*.95,a=Math.atan2(4,-.95+.84*Math.cos(t*3));nx.save();nx.translate(px(x),pz(z)+(i%2?9:-9));nx.rotate(a*.2);nx.beginPath();nx.ellipse(0,0,10,5.4,0,0,7);nx.fill();nx.restore()}})();
  var tn=new T.CanvasTexture(neve);tn.encoding=T.sRGBEncoding;tn.anisotropy=8;

  var NXs=84,NZs=104,bordo=[];
  (function(){var P=[],V=[],I=[],i,j,k;for(j=0;j<=NZs;j++)for(i=0;i<=NXs;i++){var q=tondo(-HW+2*HW*i/NXs,ZA+ZL*j/NZs);P.push(q[0],alt(q[0],q[1]),q[1]);V.push((px(q[0]))/2048,1-pz(q[1])/2048);if(i<NXs&&j<NZs){k=j*(NXs+1)+i;I.push(k,k+NXs+1,k+1,k+1,k+NXs+1,k+NXs+2)}}
    var g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(V,2));g.setIndex(I);g.computeVertexNormals();
    var m=new T.Mesh(g,S('#ffffff',.93,{map:tn,envMapIntensity:.16}));m.receiveShadow=true;m.castShadow=true;sc.add(m);
    function p(i,j){var k=(j*(NXs+1)+i)*3;bordo.push([P[k],P[k+1],P[k+2]])}
    for(i=0;i<NXs;i++)p(i,NZs);for(j=NZs;j>0;j--)p(NXs,j);for(i=NXs;i>0;i--)p(i,0);for(j=0;j<NZs;j++)p(0,j)})();

  /* il fianco: legno multistrato, un foglio chiaro e uno scuro */
  function legno(w,h,a,b,seme,fili){var c=tela(w,h),x=c.getContext('2d'),r=rnd(seme||3),i;x.fillStyle=a;x.fillRect(0,0,w,h);for(i=0;i<(fili||90);i++){var y=r()*h,am=1+r()*2.6,f=r()*9;x.beginPath();for(var k=0;k<=40;k++)x[k?'lineTo':'moveTo'](k/40*w,y+Math.sin(k*.21+f)*am+Math.sin(k*.07+f*2)*am*2);x.strokeStyle=b;x.globalAlpha=.03+r()*.1;x.lineWidth=.5+r()*1.8;x.stroke()}x.globalAlpha=1;return c}
  function tex(c,rx,ry){var t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;if(rx){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry||1)}return t}
  (function(){var c=tela(1024,512),x=c.getContext('2d'),r=rnd(19),i,H=512,n=13;for(i=0;i<n;i++){x.fillStyle=i%2?'#c08c59':'#e8c896';x.fillRect(0,i*H/n,1024,H/n+1);for(var k=0;k<120;k++){x.fillStyle=i%2?'rgba(92,52,22,'+(.05+r()*.16)+')':'rgba(166,112,58,'+(.04+r()*.13)+')';x.fillRect(r()*1024,i*H/n+r()*H/n,i%2?3+r()*9:30+r()*120,1+r()*1.6)}x.fillStyle='rgba(70,38,18,.5)';x.fillRect(0,i*H/n,1024,2)}
    var t=tex(c);t.wrapS=T.RepeatWrapping;var P=[],V=[],I=[],s=0,N=bordo.length,HT=2.6;for(i=0;i<=N;i++){var p=bordo[i%N],o=bordo[(i-1+N)%N];if(i)s+=Math.hypot(p[0]-o[0],p[2]-o[2]);P.push(p[0],p[1],p[2],p[0],FONDO,p[2]);V.push(s/6,(p[1]-FONDO)/HT,s/6,0);if(i<N)I.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2)}
    t.wrapT=T.RepeatWrapping;var g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(V,2));g.setIndex(I);g.computeVertexNormals();var m=new T.Mesh(g,S('#ffffff',.72,{map:t,side:T.DoubleSide}));m.castShadow=m.receiveShadow=true;sc.add(m)})();
  /* la base, del loro marrone, con il nome della settimana inciso */
  function rr(w,h,r){var s=new T.Shape();s.moveTo(-w+r,-h);s.lineTo(w-r,-h);s.quadraticCurveTo(w,-h,w,-h+r);s.lineTo(w,h-r);s.quadraticCurveTo(w,h,w-r,h);s.lineTo(-w+r,h);s.quadraticCurveTo(-w,h,-w,h-r);s.lineTo(-w,-h+r);s.quadraticCurveTo(-w,-h,-w+r,-h);return s}
  var BH=.62,base=new T.Mesh(new T.ExtrudeGeometry(rr(HW+.2,ZB+.2,1.3),{depth:BH,bevelEnabled:true,bevelSize:.06,bevelThickness:.06,bevelSegments:4,curveSegments:22}),S('#6b5236',.5,{map:tex(legno(512,512,'#ffffff','#2a1a0c',5,140),.12,.12)}));
  base.material.map.offset.set(.46,.2);base.rotation.x=PI/2;base.position.y=FONDO;base.castShadow=base.receiveShadow=true;sc.add(base);

  /* il nome dell'hotel, intarsiato nel fronte della base */
  (function(){var c=tela(2048,128),x=c.getContext('2d'),m=new T.MeshStandardMaterial({transparent:true,roughness:.6,envMapIntensity:.3,depthWrite:false});
    INC=function(){x.clearRect(0,0,2048,128);x.font='900 88px Cou,Georgia,serif';x.textAlign='center';x.textBaseline='middle';var t='Hotel Rosa degli Angeli, Pejo Fonti';x.fillStyle='rgba(28,14,4,.75)';x.fillText(t,1024,65);x.fillStyle='#f1d3a4';x.fillText(t,1024,69);if(m.map)m.map.dispose();m.map=tex(c);m.needsUpdate=true};INC();
    var p=new T.Mesh(new T.PlaneGeometry(9.6,.6),m);p.position.set(0,FONDO-BH/2-.005,ZB+.2+.066);p.receiveShadow=true;sc.add(p)})();
  var om=new T.Mesh(new T.PlaneGeometry(60,60),new T.ShadowMaterial({opacity:.34,color:C('#2c0c1d')}));om.rotation.x=-PI/2;om.position.y=FONDO-BH-.07;om.receiveShadow=true;sc.add(om);

  /* ———— unire i pezzi in una sola maglia con i colori per punto ———— */
  var vv=new T.Vector3(),qq=new T.Quaternion(),mm=new T.Matrix4();
  function M(x,y,z,rx,ry,rz,sx,sy,sz){return new T.Matrix4().compose(new T.Vector3(x||0,y||0,z||0),new T.Quaternion().setFromEuler(new T.Euler(rx||0,ry||0,rz||0)),new T.Vector3(sx||1,sy===undefined?(sx||1):sy,sz===undefined?(sx||1):sz))}
  function fondi(L){var P=[],N=[],Q=[],I=[],o=0,n3=new T.Matrix3();L.forEach(function(q){var g=q[0],m=q[1],c=C(q[2]),p=g.attributes.position,n=g.attributes.normal,ix=g.index,i;if(m)n3.getNormalMatrix(m);
      for(i=0;i<p.count;i++){vv.fromBufferAttribute(p,i);if(m)vv.applyMatrix4(m);P.push(vv.x,vv.y,vv.z);vv.fromBufferAttribute(n,i);if(m)vv.applyMatrix3(n3).normalize();N.push(vv.x,vv.y,vv.z);var k=q[3]?q[3](p,i,c):c;Q.push(k.r,k.g,k.b)}
      if(ix)for(i=0;i<ix.count;i++)I.push(ix.getX(i)+o);else for(i=0;i<p.count;i++)I.push(i+o);o+=p.count});
    var g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(Q,3));g.setIndex(I);return g}
  function tor(p,n,a,b){return new T.LatheGeometry(p.map(function(q){return new T.Vector2(q[0],q[1])}),n||28,a||0,b||PI*2)}
  var VERN=new T.MeshStandardMaterial({vertexColors:true,roughness:.46,envMapIntensity:.42});
  function ombra(m){m.castShadow=m.receiveShadow=true;return m}

  /* ———— gli abeti torniti ———— */
  (function(){var tier=[[0,.16],[.5,.16],[.525,.2],[.5,.25],[.25,.66],[.4,.66],[.42,.7],[.395,.745],[.18,1.08],[.29,1.08],[.305,1.115],[.285,1.15],[.03,1.64],[0,1.65]],gA=tor(tier,26);gA.computeVertexNormals();
    var bi=C('#fffafc'),ve=C('#728c3a');
    function neveSu(p,i,c){var y=p.getY(i),r=Math.hypot(p.getX(i),p.getZ(i)),t=y<.66?(y-.2)/.46:y<1.08?(y-.7)/.38:(y-1.12)/.5;return t>.42?bi:c}
    var tr=new T.CylinderGeometry(.075,.09,.2,12),tip=[['#617a30'],['#4e652a'],['#3f5529'],['#a9793f']],r=rnd(31),pos=[];
    /* fitti ai lati e in alto, mai in pista e mai davanti alle porte */
    var posti=[[-4.35,-3.5,1.05],[-3.85,-4.35,.9],[-4.4,-2.35,.92],[-3.75,-2.9,.72],[-4.5,-1.15,1.0],[-4.05,-.5,.7],[-4.45,.25,.95],[-4.5,2.0,.86],[-4.05,2.75,.7],[-4.5,3.2,.84],
      [4.3,-3.6,1.0],[3.85,-4.3,.84],[4.45,-2.5,1.04],[3.9,-1.95,.68],[4.4,-1.2,.86],[4.5,-.1,1.04],[4.1,.7,.7],[4.5,1.35,.92],[4.1,2.2,.62],[4.5,3.0,.98],[3.95,3.75,.7],[4.45,4.35,.8],[-2.9,-4.85,.72],[2.9,-4.85,.66]];
    tip.forEach(function(t,k){var L=posti.filter(function(_,i){return (i*7+3)%11<4?k===0:(i*7+3)%11<7?k===1:(i*7+3)%11<10?k===2:k===3});if(!L.length)return;
      var g=fondi([[gA,null,t[0],neveSu],[tr,M(0,.08,0),'#8a6238']]),im=new T.InstancedMesh(g,VERN,L.length);L.forEach(function(p,i){mm.compose(new T.Vector3(p[0],alt(p[0],p[1])-.04,p[1]),qq.setFromEuler(new T.Euler(0,r()*6,0)),new T.Vector3(p[2],p[2]*(.96+r()*.16),p[2]));im.setMatrixAt(i,mm)});im.castShadow=im.receiveShadow=true;sc.add(im)})})();

  /* ———— le montagne: triangoli di legno dipinti, con la punta bianca ———— */
  (function(){function monte(x,z,w,h,c,s,ry){var g=new T.Group(),sh=new T.Shape(),r=.12;sh.moveTo(-w,0);sh.lineTo(w,0);sh.lineTo(w*.06+.05,h-.06);sh.quadraticCurveTo(w*.06,h,w*.06-.06,h-.05);sh.lineTo(-w,0);
      var m=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:s,bevelEnabled:true,bevelSize:.035,bevelThickness:.035,bevelSegments:3}),S(c,.55,{map:tex(legno(256,256,'#ffffff','#5a2c20',w*100|0,60),.4,.4)}));
      var hh=h*.36,k=(h-hh)/h,cx=w*.06,L=lp(-w,cx,k),D=lp(w,cx,k),n=new T.Shape(),i,N=5;n.moveTo(L,h-hh);for(i=1;i<N;i++)n.lineTo(lp(L,D,i/N),h-hh+(i%2?-.2:.17)*(.6+h*.14));n.lineTo(D,h-hh);n.lineTo(cx+.05,h-.055);n.quadraticCurveTo(cx,h+.005,cx-.055,h-.05);n.lineTo(L,h-hh);
      var b=new T.Mesh(new T.ExtrudeGeometry(n,{depth:s+.03,bevelEnabled:true,bevelSize:.04,bevelThickness:.03,bevelSegments:3}),S('#fffafb',.6));b.position.z=-.015;
      ombra(m);ombra(b);g.add(m,b);g.position.set(x,alt(x,ZA+.6)-.12,z);g.rotation.y=ry||0;sc.add(g)}
    monte(-2.35,-5.25,1.75,2.5,'#c98a93',.34,.05);monte(1.35,-5.3,2.2,3.3,'#b5607a',.36,-.03);monte(-.55,-4.95,1.25,1.75,'#e4aaa4',.32,.02);monte(3.35,-5.05,1.3,1.95,'#d99a8f',.32,-.08)})();

  /* ———— le porte dei giorni: pannello che si gira quando la fila passa ———— */
  var GG=opz.giorni||['sab 13','dom 14','lun 15','mar 16','mer 17','gio 18','ven 19','sab 20'],ZG=[],PORTE=[];
  (function(){var z0=-3.6,z1=3.3;GG.forEach(function(_,k){ZG.push(lp(z0,z1,k/(GG.length-1)))})})();
  function pannello(t,a,b){var c=tela(320,140),x=c.getContext('2d');x.fillStyle=a;x.fillRect(0,0,320,140);x.fillStyle=b;x.font='900 78px Cou,Georgia,serif';x.textAlign='center';x.textBaseline='middle';x.fillText(t,160,76);return tex(c)}
  var GP=new T.BoxGeometry(1.32,.56,.05),palo=new T.CylinderGeometry(.03,.03,1.1,10);
  GG.forEach(function(t,k){var lato=k%2?1:-1,x=lato*3.22,z=ZG[k],g=new T.Group(),pn=new T.Group(),LG=S('#d9b483',.7),
      a=new T.MeshStandardMaterial({roughness:.6,envMapIntensity:.4}),b=new T.MeshStandardMaterial({roughness:.6,envMapIntensity:.4});
    function vesti(){a.map=pannello(t,'#fffaf6','#772852');b.map=pannello(t,'#772852','#fffaf6');a.needsUpdate=b.needsUpdate=true}vesti();
    var m=ombra(new T.Mesh(GP,[LG,LG,LG,LG,a,b])),p1=ombra(new T.Mesh(palo,S('#f0b23a',.5))),p2=p1.clone();p1.position.set(-.56,.55,-.1);p2.position.set(.56,.55,-.1);
    /* il retro si legge dritto quando il pannello ribalta in avanti */
    b.map.center.set(.5,.5);b.map.rotation=PI;
    pn.add(m);pn.position.y=1.0;pn.rotation.x=-.3;g.add(p1,p2,pn);g.position.set(x,alt(x,z)-.05,z);g.rotation.y=-lato*.08;sc.add(g);PORTE.push({g:g,pn:pn,f:0,v:0,vesti:function(){vesti();b.map.center.set(.5,.5);b.map.rotation=PI}})});

  su.alt=alt;su.U3=U3;su.sc=sc;su.cam=cam;su.C=C;su.S=S;su.M=M;su.fondi=fondi;su.tor=tor;su.ombra=ombra;su.VERN=VERN;su.tela=tela;su.tex=tex;su.rnd=rnd;su.sm=sm;su.ZG=ZG;su.PORTE=PORTE;su.HW=HW;su.ZA=ZA;su.ZB=ZB;su.legno=legno;su.rr=rr;su.norm=norm;su.FONDO=FONDO;su.BH=BH;su.GG=GG;su.sole=sole;
  if(window.PISTA2)window.PISTA2(su,opz);
  return su.api||su};
})();
