/* Quello che si muove: la fila che segue le tracce, le porte, la foto di gruppo, l'inquadratura e il dito. */
(function(){
var T=window.THREE,PI=Math.PI,cl=U.clamp,lp=U.lerp;if(!T)return;
window.PISTA2=function(W,opz){
  var O=OMINI(W),sc=W.sc,cam=W.cam,C=W.C,S=W.S,M=W.M,alt=W.alt,sm=W.sm,tor=W.tor,fondi=W.fondi,ombra=W.ombra,tela=W.tela,tex=W.tex,VERN=W.VERN,ZG=W.ZG,cv=W.U3.renderer.domElement,RM=U.reduce,A=W.api={W:W};
  var DS=1.15,ZI=-4.05,ZF=4.25,tmp=new T.Vector3(),tm2=new T.Vector3();
  function rag(a){while(a>PI)a-=2*PI;while(a<-PI)a+=2*PI;return a}

  /* ———————————————— l'hotel giocattolo, in fondo alla pista ———————————————— */
  var luci=[],fumo=[];
  (function(){var g=new T.Group(),LW=1.42,H=1.26,HG=.7,D=1.4,c=tela(1024,740),x=c.getContext('2d'),e=tela(1024,740),y=e.getContext('2d'),k=1024/(LW*2),i,j,r=W.rnd(23);
    function X(q){return(q+LW)*k}function Y(q){return 740-q*k}
    x.fillStyle='#fbf3ea';x.fillRect(0,0,1024,740);y.fillStyle='#000';y.fillRect(0,0,1024,740);
    x.fillStyle='#8a5c37';x.fillRect(0,0,1024,Y(.5));for(i=0;i<34;i++){x.fillStyle=i%2?'rgba(60,32,14,.16)':'rgba(255,220,170,.08)';x.fillRect(0,i*17,1024,8)}for(i=0;i<160;i++){x.fillStyle='rgba(50,26,10,'+(.05+r()*.12)+')';x.fillRect(r()*1024,r()*Y(.5),30+r()*120,1.6)}
    function fin(a,b,w,h,scuri){x.fillStyle='#fff8ee';x.fillRect(X(a-w/2)-6,Y(b+h)-6,w*k+12,h*k+12);[[x,'#ffd68a'],[y,'#ffc46a']].forEach(function(q){q[0].fillStyle=q[1];q[0].fillRect(X(a-w/2),Y(b+h),w*k,h*k)});
      var gr=x.createLinearGradient(0,Y(b+h),0,Y(b));gr.addColorStop(0,'rgba(120,70,40,.5)');gr.addColorStop(.6,'rgba(120,70,40,.12)');x.fillStyle=gr;x.fillRect(X(a-w/2),Y(b+h),w*k,h*k);
      [x,y].forEach(function(q,n){q.fillStyle=n?'#000':'#fff8ee';q.fillRect(X(a)-3,Y(b+h),6,h*k);q.fillRect(X(a-w/2),Y(b+h*.52),w*k,6)});
      if(scuri){x.fillStyle='#728c3a';[-1,1].forEach(function(s){var u=X(a+s*(w/2+.052))-(s<0?.05:.05)*k;x.fillRect(u,Y(b+h)-4,.1*k,h*k+8);x.fillStyle='rgba(0,0,0,.2)';for(var n=0;n<6;n++)x.fillRect(u+4,Y(b+h)+n*h*k/6+4,.1*k-8,3);x.fillStyle='#728c3a'})}}
    for(j=0;j<2;j++)for(i=-2;i<=2;i++)fin(i*.52,.6+j*.38,.17,.24,true);[-.34,.34].forEach(function(a){fin(a,1.36,.16,.22,true)});fin(0,1.38,.18,.26,false);
    [-1.05,-.62,.62,1.05].forEach(function(a){fin(a,.1,.27,.26,false)});
    /* la porta */
    x.fillStyle='#59452d';x.fillRect(X(-.2),Y(.4),.4*k,.4*k);[[x,'#ffd68a'],[y,'#ffd07a']].forEach(function(q){q[0].fillStyle=q[1];q[0].fillRect(X(-.16),Y(.36),.145*k,.34*k);q[0].fillRect(X(.015),Y(.36),.145*k,.34*k)});
    /* l'insegna */
    x.fillStyle='#772852';x.fillRect(0,Y(.56),1024,.115*k);x.fillStyle='#fff6ee';x.font='900 37px Cou,Georgia,serif';x.textAlign='center';x.textBaseline='middle';x.fillText('Hotel Rosa degli Angeli',512,Y(.503));
    var sh=new T.Shape();sh.moveTo(-LW,0);sh.lineTo(LW,0);sh.lineTo(LW,H);sh.lineTo(0,H+HG);sh.lineTo(-LW,H);sh.lineTo(-LW,0);
    var corpo=ombra(new T.Mesh(new T.ExtrudeGeometry(sh,{depth:D,bevelEnabled:false}),S('#a9754a',.7)));corpo.position.z=-D;g.add(corpo);
    var fg=new T.ShapeGeometry(sh),p=fg.attributes.position,u=fg.attributes.uv;for(i=0;i<p.count;i++)u.setXY(i,(p.getX(i)+LW)/(2*LW),p.getY(i)*k/740);
    var mf=new T.MeshStandardMaterial({map:tex(c),emissiveMap:tex(e),emissive:new T.Color(1,1,1),emissiveIntensity:.0,roughness:.75,envMapIntensity:.35});luci.push(mf);var f=new T.Mesh(fg,mf);f.receiveShadow=true;f.position.z=.004;g.add(f);
    /* i balconi */
    var rc=tela(512,64),rx=rc.getContext('2d');rx.fillStyle='#6b4527';rx.fillRect(0,0,512,64);for(i=0;i<40;i++){rx.fillStyle='rgba(20,8,2,.5)';rx.fillRect(i*12.8,12,3.4,44)}rx.fillStyle='#8a5c37';rx.fillRect(0,0,512,9);rx.fillRect(0,57,512,7);var rt=tex(rc),lg=S('#6b4527',.7),rm=new T.MeshStandardMaterial({map:rt,roughness:.7,envMapIntensity:.35});
    [[.95,LW*2-.06],[1.325,1.36]].forEach(function(q){var b=ombra(new T.Mesh(new T.BoxGeometry(q[1],.13,.17),[lg,lg,S('#fffaf6',.9),lg,rm,lg]));b.position.set(0,q[0]-.035,.085);g.add(b)});
    /* il tetto e la sua neve */
    function falda(w,s,z0,z1,m,bv,up){var a=HG/LW,q=new T.Shape(),t=s*Math.sqrt(1+a*a);q.moveTo(-w,H-(w-LW)*a+up);q.lineTo(0,H+HG+up);q.lineTo(w,H-(w-LW)*a+up);q.lineTo(w,H-(w-LW)*a+up+t);q.lineTo(0,H+HG+up+t);q.lineTo(-w,H-(w-LW)*a+up+t);q.lineTo(-w,H-(w-LW)*a+up);
      var n=ombra(new T.Mesh(new T.ExtrudeGeometry(q,{depth:z1-z0,bevelEnabled:!!bv,bevelSize:bv,bevelThickness:bv,bevelSegments:4}),m));n.position.z=z0;g.add(n)}
    falda(LW+.2,.05,-D-.12,.3,S('#59452d',.7),.0,.0);falda(LW+.13,.07,-D-.05,.22,S('#fffbfc',.95,{envMapIntensity:.16}),.05,.1);
    var ca=ombra(new T.Mesh(new T.BoxGeometry(.2,.42,.2),S('#fbf3ea',.8)));ca.position.set(.68,H+.72,-.75);var cn=ombra(new T.Mesh(new T.BoxGeometry(.25,.07,.25),S('#fffbfc',.95)));cn.position.set(.68,H+.96,-.75);g.add(ca,cn);
    var fc=tela(64,64),fx=fc.getContext('2d'),gr=fx.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,244,246,.6)');gr.addColorStop(1,'rgba(255,244,246,0)');fx.fillStyle=gr;fx.fillRect(0,0,64,64);var ft=new T.CanvasTexture(fc);
    for(i=0;i<9;i++){var sp=new T.Sprite(new T.SpriteMaterial({map:ft,transparent:true,opacity:0,depthWrite:false}));sp.userData.f=i/9;sp.position.set(.68,H+1,-.75);g.add(sp);fumo.push(sp)}
    g.position.set(-3.08,alt(-3.0,5.3)-.03,5.5);g.rotation.y=.2;g.scale.setScalar(1.06);sc.add(g);A.hotel=g})();

  /* l'auto di chi arriva, con gli sci sul tetto */
  (function(){var s=new T.Shape(),g=new T.Group();s.moveTo(-.72,.16);s.lineTo(.74,.16);s.quadraticCurveTo(.8,.16,.8,.24);s.lineTo(.78,.38);s.quadraticCurveTo(.76,.45,.62,.47);s.lineTo(.42,.5);s.lineTo(.2,.76);s.quadraticCurveTo(.16,.8,.08,.8);s.lineTo(-.6,.8);s.quadraticCurveTo(-.7,.8,-.72,.7);s.lineTo(-.76,.3);s.quadraticCurveTo(-.77,.16,-.72,.16);
    var c=ombra(new T.Mesh(new T.ExtrudeGeometry(s,{depth:.52,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:4}),S('#2f8a8a',.4)));c.position.z=-.26;g.add(c);
    var v=new T.Shape();v.moveTo(-.6,.5);v.lineTo(.34,.5);v.lineTo(.15,.72);v.lineTo(-.58,.72);v.lineTo(-.6,.5);var vt=new T.Mesh(new T.ExtrudeGeometry(v,{depth:.635,bevelEnabled:false}),S('#2a2230',.2,{envMapIntensity:1}));vt.position.z=-.3175;g.add(vt);var mt=new T.Mesh(new T.BoxGeometry(.05,.24,.65),S('#2f8a8a',.4));mt.position.set(-.16,.61,0);g.add(mt);
    var L=[];[-.46,.46].forEach(function(x){[-.3,.3].forEach(function(z){L.push([new T.CylinderGeometry(.165,.165,.11,22),M(x,.165,z,PI/2),'#2a2230'],[new T.CylinderGeometry(.085,.085,.125,16),M(x,.165,z,PI/2),'#e8c896'])})});[-.45,-.02].forEach(function(x){L.push([new T.BoxGeometry(.04,.05,.56),M(x,.87,0),'#59452d'])});
    [[-.17,'#d6322b'],[-.07,'#f0b23a'],[.05,'#e77f95'],[.15,'#fff6ee']].forEach(function(q,i){L.push([new T.BoxGeometry(1.24-(i>1?.2:0),.025,.07),M(-.12,.91,q[0]),q[1]],[new T.BoxGeometry(.16,.025,.07),M(.55-(i>1?.1:0),.945,q[0],0,0,.42),q[1]])});
    g.add(ombra(new T.Mesh(fondi(L),VERN)));g.position.set(3.72,alt(3.7,4.98)+.01,4.98);g.rotation.y=PI+.32;g.scale.setScalar(.98);sc.add(g)})();

  /* la funivia che sale verso Pejo 3000 */
  var FA=new T.Vector3(4.74,2.95,3.72),FB=new T.Vector3(4.78,6.6,-4.4),cab=null;
  (function(){var L=[];[[FA,4.74,3.72],[FB,4.78,-4.4]].forEach(function(q){var y=alt(q[1],q[2]),h=q[0].y-y;L.push([new T.CylinderGeometry(.04,.065,h+.1,12),M(q[1],y+h/2-.05,q[2]),'#c08c59'],[new T.BoxGeometry(.52,.07,.12),M(q[1],q[0].y+.03,q[2]),'#59452d'],[new T.CylinderGeometry(.06,.06,.06,14),M(q[1]-.2,q[0].y-.02,q[2],0,0,PI/2),'#2a2230'],[new T.CylinderGeometry(.06,.06,.06,14),M(q[1]+.2,q[0].y-.02,q[2],0,0,PI/2),'#2a2230'])});
    [-.2,.2].forEach(function(o){var P=[],i;for(i=0;i<=20;i++){var t=i/20;P.push(new T.Vector3(lp(FA.x,FB.x,t)+o,lp(FA.y,FB.y,t)-Math.sin(t*PI)*.28,lp(FA.z,FB.z,t)))}L.push([new T.TubeGeometry(new T.CatmullRomCurve3(P),40,.013,6),null,'#3a2a3f'])});
    var pal=new T.Mesh(fondi(L),VERN);pal.receiveShadow=true;sc.add(pal);
    var g=new T.Group(),s=W.rr(.3,.2,.08),c=ombra(new T.Mesh(new T.ExtrudeGeometry(s,{depth:.62,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:3}),S('#d6322b',.4)));c.position.set(0,-.72,-.31);
    var v=new T.Mesh(new T.BoxGeometry(.675,.15,.56),S('#2a2230',.2,{envMapIntensity:1.1})),v2=new T.Mesh(new T.BoxGeometry(.5,.15,.69),v.material);v.position.y=v2.position.y=-.66;var b=new T.Mesh(new T.BoxGeometry(.68,.045,.69),S('#fff6ee',.5));b.position.y=-.8;
    var ap=ombra(new T.Mesh(fondi([[new T.CylinderGeometry(.018,.018,.42,8),M(0,-.26,0),'#2a2230'],[new T.BoxGeometry(.09,.06,.3),M(0,-.03,0),'#2a2230']]),VERN));g.add(c,v,v2,b,ap);sc.add(g);cab=g})();
  function funivia(){var f=(Math.sin(tt*.16-.6)*1.12+1)/2,t=lp(.06,.94,cl(f,0,1));cab.position.set(lp(FA.x,FB.x,t)-.2,lp(FA.y,FB.y,t)-Math.sin(t*PI)*.28-.02,lp(FA.z,FB.z,t));cab.rotation.z=Math.sin(tt*1.1)*.035}

  /* il cervo e la lepre, tra gli alberi */
  (function(){var SF=new T.SphereGeometry(1,20,14),L=[],m='#b06f3c',b='#fff1e0';
    L.push([SF,M(0,.62,0,0,0,.06,.36,.2,.18),m],[SF,M(.02,.55,0,0,0,.06,.28,.15,.15),b],[new T.CylinderGeometry(.075,.13,.42,14),M(.33,.86,0,0,0,-.42),m],[SF,M(.46,1.1,0,0,0,-.3,.17,.095,.09),m],[SF,M(.6,1.055,0,0,0,0,.042,.036,.04),'#2a2230'],[SF,M(-.36,.72,0,0,0,0,.065,.08,.06),b]);
    [[.22,.1],[.22,-.1],[-.24,.1],[-.24,-.1]].forEach(function(q){L.push([new T.CylinderGeometry(.045,.03,.56,10),M(q[0],.28,q[1]),m],[new T.CylinderGeometry(.034,.034,.08,10),M(q[0],.04,q[1]),'#2a2230'])});
    [-1,1].forEach(function(s){L.push([SF,M(.36,1.18,s*.11,s*.5,0,.3,.07,.035,.045),m]);var P=[[.38,1.17,s*.05],[.33,1.36,s*.12],[.36,1.55,s*.24],[.44,1.7,s*.27]].map(function(q){return new T.Vector3(q[0],q[1],q[2])});L.push([new T.TubeGeometry(new T.CatmullRomCurve3(P),16,.018,7),null,'#e8c896']);
      [[P[1],[.46,1.45,s*.13]],[P[2],[.26,1.68,s*.3]]].forEach(function(q){L.push([new T.TubeGeometry(new T.LineCurve3(q[0],new T.Vector3(q[1][0],q[1][1],q[1][2])),4,.015,6),null,'#e8c896'])})});
    var c=ombra(new T.Mesh(fondi(L),VERN));c.position.set(-4.12,alt(-4.12,1.18)-.02,1.18);c.rotation.y=-.35;c.scale.setScalar(.84);sc.add(c);A.cervo=c;
    L=[[SF,M(0,.17,0,0,0,.2,.2,.16,.14),'#cdb398'],[SF,M(.17,.31,0,0,0,0,.115,.105,.1),'#cdb398'],[SF,M(-.19,.2,0,0,0,0,.055,.055,.055),'#fffaf4'],[SF,M(.12,.5,.045,0,0,.25,.032,.14,.024),'#cdb398'],[SF,M(.12,.5,-.045,0,0,.12,.032,.14,.024),'#cdb398'],[SF,M(.285,.31,0,0,0,0,.018,.018,.018),'#c2542f'],[SF,M(.24,.345,.07,0,0,0,.017,.017,.017),'#2a2230'],[SF,M(.24,.345,-.07,0,0,0,.017,.017,.017),'#2a2230']];
    var l=ombra(new T.Mesh(fondi(L),VERN));l.position.set(3.62,alt(3.62,-.62),-.62);l.rotation.y=-2.2;l.scale.setScalar(1.05);sc.add(l);A.lepre=l})();

  /* ———————————————— le tracce: un nastro per sci, che cresce con la fila ———————————————— */
  var MX=1500,tx=new Float32Array(MX),tz=new Float32Array(MX),ts=new Float32Array(MX),n=0,nor=new T.Vector3();
  function Nastro(d,w,col,op){var p=new Float32Array(MX*6),ix=[],i;for(i=0;i<MX-1;i++)ix.push(i*2,i*2+2,i*2+1,i*2+1,i*2+2,i*2+3);var g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3).setUsage(T.DynamicDrawUsage));var no=new Float32Array(MX*6);for(i=0;i<MX*2;i++)no[i*3+1]=1;g.setAttribute('normal',new T.BufferAttribute(no,3));g.setIndex(ix);
    var m=new T.Mesh(g,new T.MeshLambertMaterial({color:C(col),transparent:true,opacity:op,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));m.frustumCulled=false;m.receiveShadow=true;m.renderOrder=2;sc.add(m);
    var at=g.attributes.position;return{m:m,d:d,w:w,g:g,p:p,lo:1e9,hi:-1,manda:function(){if(this.hi<this.lo)return;at.updateRange.offset=this.lo*6;at.updateRange.count=(this.hi-this.lo+1)*6;at.needsUpdate=true;this.lo=1e9;this.hi=-1},metti:function(k){this.lo=Math.min(this.lo,k);this.hi=Math.max(this.hi,k);var a=Math.max(0,k-1),b=Math.min(n-1,k+1),dx=tx[b]-tx[a],dz=tz[b]-tz[a],l=Math.hypot(dx,dz)||1,sx=dz/l,sz=-dx/l,q=[this.d-this.w,this.d+this.w],i;for(i=0;i<2;i++){var x=tx[k]+sx*q[i],z=tz[k]+sz*q[i],o=k*6+i*3;p[o]=x;p[o+1]=alt(x,z)+.014;p[o+2]=z}},via:function(){m.geometry.dispose();m.material.dispose();sc.remove(m)}}}
  function posa(k){fila.forEach(function(q){if(q.nas)q.nas.forEach(function(a){a.metti(k)})})}
  function segna(x,z){if(n){var d=Math.hypot(x-tx[n-1],z-tz[n-1]);if(d<.05||n>=MX)return;ts[n]=ts[n-1]+d}else ts[0]=0;tx[n]=x;tz[n]=z;n++;if(n>1)posa(n-2);posa(n-1)}
  function punto(s,o){if(s<=0){o.x=tx[0]-s*.96;o.z=tz[0];o.th=-1.5;o.k=0;return o}var a=0,b=n-1;if(s>=ts[b]){o.x=me.x;o.z=me.z;o.k=n;o.th=me.th;return o}while(b-a>1){var m=(a+b)>>1;if(ts[m]<=s)a=m;else b=m}var f=(s-ts[a])/Math.max(1e-5,ts[b]-ts[a]);o.x=lp(tx[a],tx[b],f);o.z=lp(tz[a],tz[b],f);var i=Math.max(0,a-2),j=Math.min(n-1,b+2);o.th=Math.atan2(tx[j]-tx[i],tz[j]-tz[i]);o.k=b;return o}

  /* ———————————————— la fila ———————————————— */
  var fila=[],me={x:0,z:0,th:0,v:0,f:0},lunga=0,CIMA=[[3.9,-5.02],[1.6,-5.02],[-.6,-4.97],[-1.8,-4.82],[-2.25,-4.52],[-1.8,-4.22],[-.8,-4.06]];
  function lung(q){return(q.neo?.86:q.L)*DS}
  function passo(){var s=0;fila.forEach(function(q,i){if(i)s+=(lung(fila[i-1])+lung(q))*.44+.14;q.gap=s;q.f=i});lunga=s}
  function nastri(q){if(q.nas)q.nas.forEach(function(a){a.via()});var d=q.neo?.2*DS:q.o.l===0?.24:q.o.l===1?.16:.115,w=q.neo?.026:q.o.l===0?.075:.034,o=q.neo?.55:q.o.l===0?.26:.42;q.nas=[Nastro(-d,w,'#a994c4',o),Nastro(d,w,'#a994c4',o)];q._l=q.o.l;for(var k=0;k<n;k++)q.nas.forEach(function(a){a.metti(k)})}
  function nuovo(o){var q=O.fai(o);q.g.scale.setScalar(DS);q.p={x:0,z:0,th:0};q.h=stato.posa?1:0;q.pi=0;q.arr=0;q.cade=0;q.cT=0;q.tc=2+Math.random()*3;sc.add(q.g);q.corda=new T.Mesh(gCor,mCor);q.corda.visible=false;sc.add(q.corda);return q}
  var gCor=new T.CylinderGeometry(.013,.013,1,6),mCor=S('#6b4426',.8),ca1=new T.Vector3(),ca2=new T.Vector3(),SU=new T.Vector3(0,1,0);
  function corde(){fila.forEach(function(q,i){var on=q.neo&&i>0&&q.h<.02&&!(q.arr>0);q.corda.visible=on;if(!on)return;ca1.set(0,.28,.37);q.g.localToWorld(ca1);ca2.set(0,fila[i-1].neo?.25:.5,fila[i-1].neo?-.4:-.28);fila[i-1].g.localToWorld(ca2);q.corda.position.copy(ca1).add(ca2).multiplyScalar(.5);ca2.sub(ca1);var l=ca2.length();q.corda.scale.set(1,l,1);q.corda.quaternion.setFromUnitVectors(SU,ca2.divideScalar(l))})}

  /* la foto di gruppo: davanti all'hotel, i più alti dietro se sono tanti */
  function largo(q){return(q.neo?.8:q.o.l===0?1.24:q.o.l===1?.98:.86)*DS*(q.o.t==='b'&&!q.neo?.86:1)}
  function schiera(){var F=fila.slice(1),mt=fila[0],R1=F,R2=[],XC=.35,Z1=5.93;if(F.length>4){var o=F.slice().sort(function(a,b){return b.alto-a.alto}),nn=Math.floor(F.length/2);R2=o.slice(0,nn);R1=F.filter(function(q){return R2.indexOf(q)<0});R2=F.filter(function(q){return R2.indexOf(q)>=0})}
    function riga(L,z,sp){var w=0;L.forEach(function(q){w+=largo(q)*sp});var x=XC-w/2;L.forEach(function(q){var l=largo(q)*sp;q.sx=x+l/2;q.sz=z+(q.neo?.12:0);x+=l});return w}
    var w1=riga(R1,Z1,.93),w2=R2.length?riga(R2,Z1-1.02,1):0,w=Math.max(w1,w2);mt.sx=XC-w/2-.62;mt.sz=Z1-.06;A.largo=w}

  var stato={posa:false,auto:null,tira:null,vista:'tutta',scelto:-1,festa:0},giorno=-1,mosso=false;
  A.stato=stato;A.fila=fila;A.me=me;

  A.famiglia=function(L,fermo){var ids=L.map(function(o){return o.id});
    if(!fila.length)fila.push(nuovo({t:'m',l:2,id:'m',v:O.MAESTRO}));
    for(var i=fila.length-1;i>0;i--)if(ids.indexOf(fila[i].o.id)<0){var q=fila[i];q.nas.forEach(function(a){a.via()});q.nas=null;fila.splice(i,1);sc.remove(q.corda);via.push(q);q.via=1}
    L.forEach(function(o,k){var q=fila.filter(function(a){return a.o.id===o.id})[0];
      if(!q){q=nuovo({t:o.t,e:o.e,l:o.l,id:o.id,v:o.v});q.arr=fermo?0:1;fila.push(q)}
      else if(q.o.t!==o.t||q.o.e!==o.e||q.o.l!==o.l){var ne=q.neo;q.o.t=o.t;q.o.e=o.e;q.o.l=o.l;q.mis();q.salto=q.salto>0?q.salto:.001;if(ne!==q.neo)q._l=-1}});
    fila.sort(function(a,b){return a===fila[0]?-1:b===fila[0]?1:ids.indexOf(a.o.id)-ids.indexOf(b.o.id)});
    passo();fila.forEach(function(q){if(q._l!==q.o.l)nastri(q)});schiera();if(RM)A.disegna()};
  var via=[];
  A.vesti=function(){fila.forEach(function(q){q.vesti()});W.PORTE.forEach(function(p){p.vesti()})};

  /* si parte dalla cima: la curva di attesa, lunga quanto dieci persone */
  function cima(){n=0;var c=new T.CatmullRomCurve3(CIMA.map(function(q){return new T.Vector3(q[0],0,q[1])})),L=c.getLength(),i,N=Math.ceil(L/.06),P=c.getSpacedPoints(N);P.forEach(function(p){segna(p.x,p.z)});me.x=tx[n-1];me.z=tz[n-1];me.th=1.4;me.v=0;me.f=1.2}

  /* meandro: la direzione dondola, la pista viene da sola */
  var OM=1.4,LA=8.4,XM=1.8;
  function fase(){var a=Math.acos(cl(-me.x/XM,-1,1));return me.th>=0?a:2*PI-a}
  function avanza(dt,thT,vT,gira){me.th+=cl(rag(thT-me.th),-gira*dt,gira*dt);me.v+=(vT-me.v)*Math.min(1,dt*7);var ds=me.v*dt;me.x+=Math.sin(me.th)*ds;me.z+=Math.cos(me.th)*ds;var sx0=lp(-2.25,.1,sm(me.z,1.9,3.5));if(me.x<sx0||me.x>2.25){me.x=cl(me.x,sx0,2.25);if(me.x>2?me.th>0:me.th<0)me.th*=.9}if(me.z>ZF){me.z=ZF;me.v*=.8}segna(me.x,me.z);return ds}
  function indietro(ds){var s=Math.max(ts[NC-1]||0,(n>1?ts[n-1]:0)-ds);while(n>NC&&ts[n-1]>s)n--;var i=Math.max(0,n-3);me.x=tx[n-1];me.z=tz[n-1];me.th=Math.atan2(tx[n-1]-tx[i],tz[n-1]-tz[i]);me.v=0;me.f=fase()}
  var NC=1;
  function muovi(dt){
    if(stato.tira){var q=stato.tira,dx=q.x-me.x,dz=q.z-me.z,d=Math.hypot(dx,dz);
      if(dz<-.22){indietro(Math.min(9,(-dz)*5+1)*dt);return}
      if(d<.1){me.v*=Math.exp(-dt*9);return}
      var t=cl(Math.atan2(dx,Math.max(dz,.06)),-1.44,1.44);avanza(dt,t,Math.min(5.4,d*4.6),8.5);me.f=fase()}
    else if(stato.auto!=null){var z=stato.auto;if(me.z>z+.12){indietro(Math.min(8,(me.z-z)*3+1.2)*dt);if(me.z<=z+.12)stato.auto=null;return}
      if(me.z>=z-.03){me.v*=Math.exp(-dt*6);if(me.v<.05)stato.auto=null;if(me.v>.3)avanza(dt,me.th*.98,0,3);return}
      var v=Math.min(3.5,.7+(z-me.z)*2.6),th=OM*Math.sin(me.f);if(me.z>2.55)th=cl(Math.atan2(1.05-me.x,Math.max(.2,(ZF-me.z)*1.2)),-1.35,1.35);if(Math.abs(rag(th-me.th))<.6)me.f+=me.v*dt*2*PI/LA;avanza(dt,th,v,5)}
    else if(me.v>.02){me.v*=Math.exp(-dt*3.2);if(me.v>.15)avanza(dt,me.th,me.v*.9,2)}}

  /* ———— la neve alzata nelle curve, e quella che scende ———— */
  var NP=260,pp=new Float32Array(NP*3),pv=[],pg=new T.BufferGeometry(),pi=0,i;for(i=0;i<NP;i++){pp[i*3+1]=-9;pv.push([0,0,0,0])}pg.setAttribute('position',new T.BufferAttribute(pp,3));
  var fc=tela(48,48),fx=fc.getContext('2d'),fg=fx.createRadialGradient(24,24,0,24,24,24);fg.addColorStop(0,'#fff');fg.addColorStop(.55,'rgba(255,255,255,.95)');fg.addColorStop(1,'rgba(255,255,255,0)');fx.fillStyle=fg;fx.fillRect(0,0,48,48);var ft=new T.CanvasTexture(fc);
  var sc2=tela(48,48),sx2=sc2.getContext('2d'),sg2=sx2.createRadialGradient(22,20,0,24,24,23);sg2.addColorStop(0,'#fff');sg2.addColorStop(.5,'#fbf7ff');sg2.addColorStop(.82,'#c4b2dc');sg2.addColorStop(1,'rgba(180,160,206,0)');sx2.fillStyle=sg2;sx2.fillRect(0,0,48,48);
  var spr=new T.Points(pg,new T.PointsMaterial({map:new T.CanvasTexture(sc2),size:.17,transparent:true,opacity:.96,depthWrite:false,color:0xffffff}));spr.frustumCulled=false;spr.renderOrder=4;sc.add(spr);
  function sbuffo(x,y,z,a,k,q){for(var i=0;i<q;i++){pi=(pi+1)%NP;pp[pi*3]=x+(Math.random()-.5)*.16;pp[pi*3+1]=y+.05;pp[pi*3+2]=z+(Math.random()-.5)*.16;var v=pv[pi],r=(.5+Math.random())*k;v[0]=Math.sin(a+(Math.random()-.5)*.9)*r;v[1]=.7+Math.random()*1.1*Math.min(1.4,k);v[2]=Math.cos(a+(Math.random()-.5)*.9)*r;v[3]=.7}}
  var NF=opz.fiocchi||110,fp=new Float32Array(NF*3),fo=[],fgg=new T.BufferGeometry();for(i=0;i<NF;i++){fp[i*3]=(Math.random()-.5)*17;fp[i*3+1]=Math.random()*11-1;fp[i*3+2]=(Math.random()-.5)*14;fo.push([.35+Math.random()*.4,Math.random()*9])}fgg.setAttribute('position',new T.BufferAttribute(fp,3));
  var fio=new T.Points(fgg,new T.PointsMaterial({map:ft,size:.115,transparent:true,opacity:.9,depthWrite:false,color:0xfff4f6}));fio.frustumCulled=false;fio.renderOrder=5;sc.add(fio);

  /* anello sotto chi si sta cambiando */
  var an=new T.Mesh(new T.RingGeometry(.62,.72,48),new T.MeshBasicMaterial({color:C('#772852'),transparent:true,opacity:0,depthWrite:false}));an.rotation.x=-PI/2;an.renderOrder=3;sc.add(an);

  /* i puntini sulla neve: la strada da fare, finché nessuno tocca il maestro */
  var NG=30,gu=new T.InstancedMesh(new T.CircleGeometry(.075,18),new T.MeshBasicMaterial({color:C('#772852'),transparent:true,opacity:0,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),NG),GP=[],gm=new T.Matrix4(),gq=new T.Quaternion(),gs=new T.Vector3(),gz=-99;gu.renderOrder=3;gu.frustumCulled=false;sc.add(gu);
  function strada(){if(Math.abs(gz-me.z)<.02&&GP.length)return;gz=me.z;GP=[];var x=me.x,z=me.z,th=me.th,f=me.f,s=0,k=0;for(var i=0;i<2600&&z<ZF-.1&&GP.length<NG;i++){var d=.02,t=OM*Math.sin(f);if(z>2.55)t=cl(Math.atan2(1.05-x,Math.max(.2,(ZF-z)*1.2)),-1.35,1.35);f+=d*2*PI/LA;th+=cl(rag(t-th),-.06,.06);x=cl(x+Math.sin(th)*d,-2.25,2.25);z+=Math.cos(th)*d;s+=d;if(s>.95+k*.44){GP.push([x,z]);k++}}}
  function guida(dt){var on=!mosso&&!stato.posa&&stato.auto==null&&me.v<.1&&stato.vista==='tutta'?1:0;gu.material.opacity+=(on*.9-gu.material.opacity)*Math.min(1,dt*(on?3:9));gu.visible=gu.material.opacity>.01;if(!gu.visible)return;if(on)strada();for(var i=0;i<NG;i++){var p=GP[i],w=Math.max(0,Math.sin(tt*3.4-i*.42));if(p){W.norm(p[0],p[1],su);gq.setFromUnitVectors(tmp.set(0,0,1),su);gs.setScalar(.72+w*w*.75);gm.compose(tm2.set(p[0],alt(p[0],p[1])+.02,p[1]),gq,gs)}else gm.makeScale(0,0,0);gu.setMatrixAt(i,gm)}gu.instanceMatrix.needsUpdate=true}

  /* ———————————————— inquadratura: ci sta sempre tutto ———————————————— */
  var vs={az:-.2,el:.6,x:0,y:1,z:0,s:7,fov:22,pronta:false},TUTTA=[];
  (function(){[[-5.25,-.95+W.FONDO-W.BH+.9,6.75],[5.25,W.FONDO-W.BH,6.75],[-5.25,W.FONDO-W.BH,6.75],[-5.2,4.7,-5.4],[5.2,4.7,-5.4],[-4.4,6.1,-3.6],[4.3,6.1,-3.6],[1.5,7.3,-5.2],[-2.3,6.5,-5.2],[3.4,6.0,-5.1]].forEach(function(q){TUTTA.push(new T.Vector3(q[0],q[1],q[2]))})})();
  function inquadra(P,az,el,m,fov){                     /* m = margini [su,destra,giù,sinistra] in frazione */
    var a=cam.aspect,tv=Math.tan(fov*PI/360),th=tv*a,ce=Math.cos(el),se=Math.sin(el),ca=Math.cos(az),sa=Math.sin(az),f=[-sa*ce,-se,-ca*ce],r=[ca,0,-sa],u=[-sa*se,ce,-ca*se],L=new T.Vector3(),d=30,i;
    P.forEach(function(p){L.add(p)});L.multiplyScalar(1/P.length);
    var sx=1-(m[1]+m[3]),sy=1-(m[0]+m[2]),ox=(m[3]-m[1]),oy=(m[2]-m[0]);
    for(i=0;i<7;i++){var x0=9,x1=-9,y0=9,y1=-9;P.forEach(function(p){var X=p.x-L.x,Y=p.y-L.y,Z=p.z-L.z,q=d+X*f[0]+Y*f[1]+Z*f[2],hx=(X*r[0]+Z*r[2])/(q*th),hy=(X*u[0]+Y*u[1]+Z*u[2])/(q*tv);x0=Math.min(x0,hx);x1=Math.max(x1,hx);y0=Math.min(y0,hy);y1=Math.max(y1,hy)});
      var cx=(x0+x1)/2-ox,cy=(y0+y1)/2-oy;L.x+=(r[0]*cx*th+u[0]*cy*tv)*d;L.y+=u[1]*cy*tv*d;L.z+=(r[2]*cx*th+u[2]*cy*tv)*d;d*=Math.max((x1-x0)/2/sx,(y1-y0)/2/sy)}
    return{az:az,el:el,x:L.x,y:L.y,z:L.z,s:d*tv,fov:fov}}
  var bersaglio=null,dito={x:0,y:0};function MG(k){var m=typeof opz.margini==='function'?opz.margini():opz.margini;return m&&m[k]}
  function mira(){var P=[],a=cam.aspect,v=stato.vista;
    if(v==='foto'){fila.forEach(function(q,i){var y=alt(q.sx,q.sz);P.push(new T.Vector3(q.sx-.5,y-.1,q.sz+.3),new T.Vector3(q.sx+.5,y-.1,q.sz+.3),new T.Vector3(q.sx,y+q.alto*DS+.12,q.sz))});return inquadra(P,.03,a>.95?.2:.17,MG('foto')||[.3,.04,.03,.04],40)}
    if(v==='segui'){var z=cl(me.z,-3.4,3.2),x=0;P.push(new T.Vector3(-4.0,alt(0,z-2.6)+2.2,z-2.6),new T.Vector3(4.0,alt(0,z-2.6)+2.2,z-2.6),new T.Vector3(-3.95,alt(0,z+1.9),z+1.9),new T.Vector3(3.95,alt(0,z+1.9),z+1.9));return inquadra(P,-.1,.5,MG('segui')||[.03,.01,.05,.01],30)}
    return inquadra(TUTTA,a>1.15?-.3:-.17,a>1.15?.56:.6,MG('tutta')||[.02,.03,.03,.03],22)}
  A.guarda=function(v,subito){stato.vista=v;if(subito||RM)vs.pronta=false;if(RM)A.disegna()};
  function ripresa(dt){var b=mira(),k=vs.pronta?1-Math.exp(-dt*(stato.vista==='segui'?3.4:2.7)):1,j;for(j in b)vs[j]=vs[j]+(b[j]-vs[j])*k;vs.pronta=true;
    metti(vs,vs.az+dito.x*.07,vs.el-dito.y*.03)}
  function metti(v,az,el){var tf=Math.tan(v.fov*PI/360),d=v.s/tf,ce=Math.cos(el);spr.material.size=.125/tf;fio.material.size=.046/tf;if(Math.abs(cam.fov-v.fov)>.001){cam.fov=v.fov;cam.updateProjectionMatrix()}cam.position.set(v.x+Math.sin(az)*ce*d,v.y+Math.sin(el)*d,v.z+Math.cos(az)*ce*d);cam.lookAt(v.x,v.y,v.z);cam.updateMatrixWorld()}

  /* ———————————————— ogni fotogramma ———————————————— */
  var qa=new T.Quaternion(),qb=new T.Quaternion(),mx=new T.Matrix4(),su=new T.Vector3(),fw=new T.Vector3(),rt=new T.Vector3(),wy=new T.Vector3(),p0={},p1={},tt=0;
  function base(x,z,th,o){W.norm(x,z,su);fw.set(Math.sin(th),0,Math.cos(th));rt.crossVectors(su,fw).normalize();fw.crossVectors(rt,su);mx.makeBasis(rt,su,fw);o.setFromRotationMatrix(mx);return o}
  function ognuno(q,i,dt){
    var Se=n>1?Math.max(ts[n-1],0)+Math.hypot(me.x-tx[n-1],me.z-tz[n-1]):0,s=Se-q.gap;punto(s,p0);punto(s-.34,p1);if(i===0){p0.x=me.x;p0.z=me.z;p0.th=me.th}
    var vel=(s-(q.ps===undefined?s:q.ps))/Math.max(dt,.001);q.ps=s;q.vv=(q.vv||0)+(vel-(q.vv||0))*Math.min(1,dt*8);var cur=rag(p0.th-p1.th),av=Math.abs(q.vv);
    q.pi+=(cl(cur*av*.42,-.85,.85)-q.pi)*Math.min(1,dt*9);
    /* chi parte da zero ondeggia, e ogni tanto finisce seduto */
    var neo=q.o.l===0&&!q.neo&&i>0,on=neo?Math.sin(tt*4.3+i*2)*.11*Math.min(1,av*.5):0;
    if(neo&&q.vv>1.6&&Math.abs(cur)>.3&&q.tc<=0&&!q.cT&&!stato.posa){q.cT=.001;q.tc=5+Math.random()*4;sbuffo(p0.x,alt(p0.x,p0.z),p0.z,p0.th,1.5,16)}
    q.tc-=dt;if(q.cT){q.cT+=dt/1.25;q.cade=W.sm(q.cT,0,.16)*(1-W.sm(q.cT,.62,1));if(q.cT>=1){q.cT=0;q.cade=0}}
    if(av>1.1&&Math.abs(cur)>.16&&q.h<.02&&Math.random()<dt*(neo?26:20)*Math.abs(cur)*2.2)sbuffo(p0.x,alt(p0.x,p0.z),p0.z,p0.th-Math.sign(cur)*1.2,Math.min(1.7,av*.42),2);
    /* tra la pista e la foto: li si prende e li si posa, uno per volta */
    var m=stato.posa?1:0,rit=stato.posa?i*.055:(fila.length-1-i)*.03;q.at=q.hm===m?(q.at||0)+dt:0;q.hm=m;if(RM)q.h=m;else if(q.at>rit)q.h=cl(q.h+(m?1:-1)*dt/.62,0,1);
    var e=q.h*q.h*(3-2*q.h),xx=lp(p0.x+Math.cos(p0.th)*on,q.sx,e),zz=lp(p0.z-Math.sin(p0.th)*on,q.sz,e),hy=lp(alt(p0.x,p0.z),alt(q.sx,q.sz),e)+Math.sin(q.h*PI)*1.5;
    base(p0.x,p0.z,p0.th+on*1.4,qa);if(q.h>0){base(q.sx,q.sz,(q.sx-.35)*-.055,qb);qa.slerp(qb,e)}
    /* salti: arrivo dall'alto, cambio di età, festa in fondo */
    if(q.arr>0){q.arr=Math.max(0,q.arr-dt/.55);var a=1-q.arr;hy+=a<.72?(1-Math.pow(a/.72,2))*3.4:Math.sin((a-.72)/.28*PI)*.22;if(a>=.72&&!q.tocco){q.tocco=1;sbuffo(xx,alt(xx,zz),zz,0,1.2,12)}}else q.tocco=0;
    if(q.salto>0){q.salto+=dt/.42;hy+=Math.sin(Math.min(1,q.salto)*PI)*.3;if(q.salto>=1)q.salto=0}
    if(stato.festa>0&&i>=0)hy+=Math.abs(Math.sin(tt*7+i*.9))*.34*Math.min(1,stato.festa);
    q.g.position.set(xx,hy,zz);q.g.quaternion.copy(qa);
    wy.set(0,1,0).applyQuaternion(qb.copy(qa).invert());q.inc.rotation.z=0;
    q.stai(tt+i*.37,-q.pi+Math.atan2(wy.x,wy.y)*2.3,Math.min(1,av*.32)*(1-e),(i===0&&(e>.5||(!mosso&&av<.2&&!stato.tira)))||stato.festa>.2&&i===0);
    q.inc.children[0].rotation.x+=Math.atan2(wy.z,wy.y)*.72;
    if(e>.5){tmp.set(q.sx,0,q.sz).project(cam);q.te.rotation.y+=cl((oc.x-tmp.x)*.62,-.75,.75)*(e-.5)*2*Math.min(1,Math.abs(oc.t>0?1:Math.abs(oc.x)+Math.abs(oc.y)));q.te.rotation.x=oc.y*.2*(e-.5)*2}else q.te.rotation.x=0;
    if(q.nas){var k=Math.max(0,Math.min(n,p0.k||0)-1);q.nas.forEach(function(a){a.g.setDrawRange(0,k*6);a.manda()})}}
  var oc={x:0,y:0,tx:0,ty:0,t:0};
  function sguardo(dt){oc.t-=dt;if(oc.t<0){oc.tx=0;oc.ty=0}var k=1-Math.exp(-dt*7);oc.x+=(oc.tx-oc.x)*k;oc.y+=(oc.ty-oc.y)*k}
  function guardaLi(e,q){var b=cv.getBoundingClientRect();if(!b.width)return;oc.tx=cl((e.clientX-b.left)/b.width*2-1,-1,1);oc.ty=cl((e.clientY-b.top)/b.height*2-1.1,-1,1.3);oc.t=q}
  addEventListener('pointerdown',function(e){guardaLi(e,2.4)},{passive:true});addEventListener('pointermove',function(e){if(e.pointerType==='mouse'||e.buttons)guardaLi(e,e.pointerType==='mouse'?4:1.6)},{passive:true});
  A.occhi=oc;
  function festaFine(){stato.festa=2.4;fila.forEach(function(q){var p=q.g.position;sbuffo(p.x,p.y,p.z,Math.random()*6,1.5,11)})}
  function passoT(dt){tt+=dt;
    if(!stato.posa)muovi(dt);
    var k=-1,j;for(j=0;j<ZG.length;j++)if(me.z>=ZG[j]-.04)k=j;if(k!==giorno){var pr=giorno;giorno=k;if(k>pr&&k>=0){var pg0=W.PORTE[k].g.position;sbuffo(pg0.x-.5,pg0.y,pg0.z,.4,.9,5);sbuffo(pg0.x+.5,pg0.y,pg0.z,-.4,.9,5)}if(k===ZG.length-1&&pr>=0&&k>pr)festaFine();if(opz.giorno)opz.giorno(k,k>pr)}
    if(stato.festa>0)stato.festa-=dt;
    W.PORTE.forEach(function(p,j){var m=j<=giorno?PI:0;p.v+=((m-p.f)*70-p.v*9)*dt;p.f+=p.v*dt;p.pn.rotation.x=-.3+p.f;if(p.b){p.bv=(p.bv||0)+((p.bs-p.b.scale.x)*120-(p.bv||0)*11)*dt;p.b.scale.setScalar(Math.max(.001,p.b.scale.x+p.bv*dt))}})}
  function quadro(dt){
    sguardo(dt);fila.forEach(function(q,i){ognuno(q,i,dt)});corde();
    for(var j=via.length-1;j>=0;j--){var q=via[j];q.via-=dt/.4;q.g.position.y+=dt*7;q.g.scale.setScalar(Math.max(.001,DS*Math.min(1,q.via*2)));if(q.via<=0){sc.remove(q.g);via.splice(j,1)}}
    for(j=0;j<NP;j++){var v=pv[j];if(v[3]>0){v[3]-=dt;v[1]-=5.2*dt;pp[j*3]+=v[0]*dt;pp[j*3+1]+=v[1]*dt;pp[j*3+2]+=v[2]*dt;if(v[3]<=0||pp[j*3+1]<alt(pp[j*3],pp[j*3+2])-.05){v[3]=0;pp[j*3+1]=-9}}}pg.attributes.position.needsUpdate=true;
    if(!RM){for(j=0;j<NF;j++){fp[j*3+1]-=fo[j][0]*dt;fp[j*3]+=Math.sin(tt*.6+fo[j][1])*.12*dt;if(fp[j*3+1]<-1.6)fp[j*3+1]=9.5}fgg.attributes.position.needsUpdate=true}
    fumo.forEach(function(s){var f=(s.userData.f+tt*.11)%1;s.position.y=2.2+f*1.5;s.position.x=.68+f*f*.5+Math.sin(tt*.8+f*5)*.05;s.scale.setScalar(.22+f*.7);s.material.opacity=.75*Math.sin(f*PI)*(1-f*.4)});
    var li=stato.posa?.55:W.sm(me.z,1.4,3.6)*.95;luci.forEach(function(m){m.emissiveIntensity+=(li-m.emissiveIntensity)*Math.min(1,dt*3)});
    var sq=stato.posa?fila.filter(function(q){return q.o.id===stato.scelto})[0]:null;an.material.opacity+=((sq?.85:0)-an.material.opacity)*Math.min(1,dt*9);if(sq){an.position.set(sq.g.position.x,alt(sq.sx,sq.sz)+.03,sq.g.position.z);an.scale.setScalar(sq.o.t==='b'?.86:1.02)}
    [A.cervo,A.lepre].forEach(function(a){if(a.y0===undefined)a.y0=a.position.y;a.salta=Math.max(0,(a.salta||0)-dt);a.position.y=a.y0+(a.salta>0?Math.abs(Math.sin(a.salta*5.9))*.62:0)});A.cervo.rotation.y=-.35+Math.sin(tt*.5)*.06;if(!A.lepre.salta)A.lepre.position.y=A.lepre.y0+Math.max(0,Math.sin(tt*1.1)-.93)*3.2;
    funivia();guida(dt);ripresa(dt);
    if(opz.presa&&fila[0]){tmp.copy(fila[0].g.position);tmp.y+=.85;tmp.project(cam);tm2.copy(fila[0].g.position);tm2.y+=1.85;tm2.project(cam);opz.presa((tmp.x+1)/2*cv.clientWidth,(1-tmp.y)/2*cv.clientHeight,(tm2.y-tmp.y)/2*cv.clientHeight)}}
  /* se il telefono fatica si scende di nitidezza, al massimo due volte */
  var mis={n:0,t:0,giri:RM||/nointro/.test(location.search)?2:0};
  function misura(dt){if(mis.giri>1||dt>.3||document.documentElement.classList.contains('u3d'))return;if(++mis.n>20)mis.t+=dt;if(mis.n<80)return;var m=mis.t/60,R=W.U3.renderer;mis.n=0;mis.t=0;mis.giri++;if(m<.037){mis.giri=2;return}
    R.setPixelRatio(mis.giri>1?1:Math.min(1.3,R.getPixelRatio()));R.setSize(cv.clientWidth,cv.clientHeight,false);var s=W.sole.shadow;s.mapSize.set(1024,1024);if(s.map){s.map.dispose();s.map=null}}
  var pt=0;W.U3.frame(function(t){var dt=Math.min(.34,Math.max(.001,t-pt));pt=t;if(!fila.length)return;misura(dt);var a=dt;while(a>0){var d=Math.min(.03,a);passoT(d);a-=d}quadro(dt)});
  A.disegna=function(corto){if(!fila.length)return;for(var i=0;i<(corto?5:40);i++)passoT(.03);vs.pronta=false;quadro(.03);quadro(.03);W.U3.render()};

  /* ———————————————— comandi ———————————————— */
  A.vai=function(k,subito){subito=subito||RM;stato.auto=k<=-1?ZI:Math.min(ZF,ZG[k]+(k===ZG.length-1?.55:.42));if(subito){for(var i=0;i<4000&&stato.auto!=null;i++)passoT(.02);me.v=0;fila.forEach(function(q){q.ps=undefined;q.vv=0;q.pi=0;q.cT=0;q.cade=0});W.PORTE.forEach(function(p,j){p.f=j<=giorno?PI:0;p.v=0});stato.festa=0}if(RM)A.disegna()};
  A.posa=function(si){stato.posa=si;if(si){schiera();stato.tira=null}if(RM)A.disegna()};
  A.scegli=function(id){stato.scelto=id};
  A.dove=function(){return giorno};
  var ray=new T.Raycaster(),nd=new T.Vector2(),diff={x:0,z:0};
  function suolo(cx,cy){var b=cv.getBoundingClientRect();nd.set((cx-b.left)/b.width*2-1,1-(cy-b.top)/b.height*2);ray.setFromCamera(nd,cam);var o=ray.ray.origin,d=ray.ray.direction,t=(2-o.y)/d.y,i;for(i=0;i<16;i++){var x=o.x+d.x*t,z=o.z+d.z*t,y=o.y+d.y*t;t+=(alt(cl(x,-5,5),cl(z,-5.4,6.4))-y)/d.y*.75}return{x:o.x+d.x*t,z:o.z+d.z*t}}
  A.prendi=function(x,y){var s=suolo(x,y);diff.x=me.x-s.x;diff.z=me.z-s.z;stato.auto=null;stato.tira={x:me.x,z:me.z};if(!mosso){mosso=true;if(opz.mossa)opz.mossa()}};
  A.tira=function(x,y){if(!stato.tira)return;var s=suolo(x,y);stato.tira.x=cl(s.x+diff.x,-2.6,2.6);stato.tira.z=cl(s.z+diff.z,-5,ZF+.3);if(RM)A.disegna(true)};
  A.lascia=function(){stato.tira=null};
  A.chi=function(x,y){var b=cv.getBoundingClientRect(),m=null,md=46;fila.forEach(function(q){tmp.copy(q.g.position);tmp.y+=q.alto*DS*.55;tmp.project(cam);var d=Math.hypot((tmp.x+1)/2*b.width-(x-b.left),(1-tmp.y)/2*b.height-(y-b.top));if(d<md){md=d;m=q}});return m?m.o.id:null};
  A.mosso=function(){mosso=true};
  /* a toccare gli animali, saltano */
  A.animale=function(x,y){var b=cv.getBoundingClientRect(),o=null;[A.lepre,A.cervo].forEach(function(a){tmp.copy(a.position);tmp.y+=.5;tmp.project(cam);if(Math.hypot((tmp.x+1)/2*b.width-(x-b.left),(1-tmp.y)/2*b.height-(y-b.top))<38)o=a});if(o)o.salta=1.6;return !!o};
  /* la foto ricordo: stessa scena, tutti in posa, le montagne dietro */
  A.scatta=function(w,h){if(!fila.length)return null;var R=W.U3.renderer,pr=R.getPixelRatio(),sz=R.getSize(new T.Vector2()),as=cam.aspect,hh=fila.map(function(q){return q.h}),sp=stato.posa,fe=stato.festa,li=luci.map(function(m){return m.emissiveIntensity}),vv=[an.visible,gu.visible,spr.visible],P=[];
    via.splice(0).forEach(function(q){sc.remove(q.g)});schiera();var gk=cl(6.3/(A.largo+1.5),1,1.4);fila.forEach(function(q){q.sx=.35+(q.sx-.35)*gk;q.sz=5.93-(5.93-q.sz)*gk;q.g.scale.setScalar(DS*gk)});stato.posa=true;stato.festa=0;an.visible=gu.visible=spr.visible=false;luci.forEach(function(m){m.emissiveIntensity=.7});
    fila.forEach(function(q,i){q.h=1;q.arr=0;q.salto=0;q.cT=0;q.cade=0;q.vv=0;q.pi=0;ognuno(q,i,.0001);var y=alt(q.sx,q.sz);P.push(new T.Vector3(q.sx-.62,-1.16,6.7),new T.Vector3(q.sx+.62,-1.16,6.7),new T.Vector3(q.sx,y+q.alto*DS*gk,q.sz))});
    P.push(new T.Vector3(1.5,7.35,-5.25),new T.Vector3(-2.4,6.55,-5.2),new T.Vector3(-4.75,-.8,6.77),new T.Vector3(4.75,-.8,6.77));
    cam.aspect=w/h;cam.updateProjectionMatrix();var b=inquadra(P,.04,.2,[.252,.025,.02,.025],43);metti(b,b.az,b.el);
    R.setPixelRatio(1);R.setSize(w,h,false);R.render(sc,cam);var c=tela(w,h),x=c.getContext('2d'),g=x.createRadialGradient(w*.5,h*.4,0,w*.5,h*.4,h*.7);g.addColorStop(0,'#8f3866');g.addColorStop(1,'#6d2349');x.fillStyle=g;x.fillRect(0,0,w,h);x.drawImage(cv,0,0,w,h);
    R.setPixelRatio(pr);R.setSize(sz.x,sz.y,false);cam.aspect=as;cam.updateProjectionMatrix();stato.posa=sp;stato.festa=fe;an.visible=vv[0];gu.visible=vv[1];spr.visible=vv[2];luci.forEach(function(m,i){m.emissiveIntensity=li[i]});
    schiera();fila.forEach(function(q,i){q.g.scale.setScalar(DS);q.h=hh[i];q.ps=undefined;ognuno(q,i,.0001)});ripresa(.0001);R.render(sc,cam);return c};
  if(U.fine)addEventListener('pointermove',function(e){dito.x+=((e.clientX/innerWidth*2-1)-dito.x)*.12;dito.y+=((e.clientY/innerHeight*2-1)-dito.y)*.12},{passive:true});
  A.cima=function(){cima();NC=n;fila.forEach(function(q){q.ps=undefined;q.vv=0;if(q.nas)for(var k=0;k<n;k++)q.nas.forEach(function(a){a.metti(k)})})};
  /* una bandierina sulla porta del giorno che piace */
  var bg=W.fondi([[new T.CylinderGeometry(.018,.018,.62,8),M(0,.31,0),'#59452d'],[(function(){var h=new T.Shape();h.moveTo(0,0);h.lineTo(.36,.12);h.lineTo(0,.25);h.lineTo(0,0);return new T.ExtrudeGeometry(h,{depth:.03,bevelEnabled:false})})(),M(.015,.36,-.015),'#f0b23a']]);
  W.PORTE.forEach(function(p){var b=ombra(new T.Mesh(bg,VERN));b.position.set(-.5,1.12,-.08);b.scale.setScalar(.001);p.g.add(b);p.b=b;p.bs=0});
  A.bandiere=function(L){W.PORTE.forEach(function(p,k){p.bs=L.indexOf(k)>=0?1:0})};
  cima();NC=n;A.VESTI=O.VESTI;A.NONNI=O.NONNI;
};
})();
