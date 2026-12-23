/* La cucchiara con il nome inciso a fuoco, e il pampepato che si taglia mentre si vota. */
(function(){
var T=window.THREE,X=window.TRE={};if(!T)return;
var cl=U.clamp,lp=U.lerp,PI=Math.PI;
function sm(x,a,b){x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)}
function rnd(s){return function(){s=(s*16807+11)%2147483647;return s/2147483647}}
function tela(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;return c}

/* ———————————————— la cucchiara ———————————————— */
X.cucchiara=function(cv){
  var U3=U.three(cv,{fov:26,exposure:1.04,dpr:2});if(!U3)return null;
  var sc=U3.scene,cam=U3.camera,R=U3.renderer;
  sc.environment=U.env(T,R,'#ffe9c6','#20382e',[[-6,7,6,9,5,4.6],[7,2,4,3,10,1.5],[0,-6,6,12,2,.6]]);
  var so=new T.DirectionalLight(0xffecd0,1.5);so.position.set(-4.5,3.4,4.2);sc.add(so);
  var YB=-1.1,A=1.32,B=1.08,EX=2.2,TIP=YB-A,TOP=4.6;
  function larg(y){var L=1-Math.pow(Math.abs((y-YB)/A),EX),wb=L>0?B*Math.sqrt(L):0,wh=y>YB?(.205+.03*sm(y,1.4,3.6))*sm(y,YB,YB+.8):0,k=.2*sm(y,YB,YB+.7),d=k?Math.max(0,k-Math.abs(wb-wh)):0;return Math.max(wb,wh)+(k?d*d/(4*k):0)}
  function alto(y,s,su){var m=1-sm(y,YB+.5,YB+A+.5),L=Math.max(0,1-Math.pow(Math.abs((y-YB)/A),EX)),q=L*s*s,o=.085*Math.pow(s,.55)*Math.min(1,L*7);
    return (su?lp(.155*s,o-.4*Math.pow(q,.9),m):lp(-.155*s,-o-.5*Math.pow(q,.75),m))-(y>.3?.035*(y-.3)*(y-.3):0)}
  var NY=210,NT=72,P=[],UV=[],F=[],D=[],i,j;
  for(i=0;i<=NY;i++){var t=i/NY,y=TIP+(TOP-TIP)*(1-Math.cos(t*PI/2)),w=larg(y);for(j=0;j<=NT;j++){var a=j/NT*2*PI,c=Math.cos(a),s=Math.sin(a);P.push(w*c,y,alto(y,Math.abs(s),s>=0));UV.push(w*c/2.4+.5,(y-TIP)/(TOP-TIP))}}
  for(i=0;i<NY;i++)for(j=0;j<NT;j++){var k=i*(NT+1)+j,n=k+NT+1;(j<NT/2?F:D).push(k,k+1,n,k+1,n+1,n)}
  var g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(UV,2));g.setIndex(F.concat(D));g.computeVertexNormals();
  /* la cucitura dove il giro si chiude */
  var N=g.attributes.normal;for(i=0;i<=NY;i++){var p=i*(NT+1),q=p+NT,v=new T.Vector3(N.getX(p)+N.getX(q),N.getY(p)+N.getY(q),N.getZ(p)+N.getZ(q)).normalize();N.setXYZ(p,v.x,v.y,v.z);N.setXYZ(q,v.x,v.y,v.z)}
  g.addGroup(0,F.length,0);g.addGroup(F.length,D.length,1);

  /* il legno: venature lungo il manico, che diventano anelli dove la conca lo scava */
  var W=768,H=Math.round(W*(TOP-TIP)/2.4),PX=W/2.4,leg=tela(W,H),x=leg.getContext('2d'),r=rnd(41);
  var gr=x.createLinearGradient(0,0,W,0);gr.addColorStop(0,'#c98f50');gr.addColorStop(.35,'#dfae70');gr.addColorStop(.7,'#d29c5d');gr.addColorStop(1,'#bf8446');x.fillStyle=gr;x.fillRect(0,0,W,H);
  for(i=0;i<150;i++){var x0=r()*W,am=6+r()*16,fa=r()*9;x.beginPath();for(j=0;j<=60;j++){var yy=j/60*H,xx=x0+Math.sin(j*.11+fa)*am+Math.sin(j*.043+fa*2)*am*1.4;j?x.lineTo(xx,yy):x.moveTo(xx,yy)}x.strokeStyle=r()<.7?'rgba(120,68,24,'+(.05+r()*.13)+')':'rgba(255,226,172,'+(.05+r()*.12)+')';x.lineWidth=.8+r()*3.4;x.stroke()}
  var cx=W/2,cy=(TOP-YB)*PX;x.save();x.beginPath();x.ellipse(cx,cy,B*PX*.99,A*PX*.99,0,0,7);x.clip();
  for(i=1;i<17;i++){x.beginPath();for(j=0;j<=90;j++){var an=j/90*2*PI,rr=i/16.5,wx=1+.05*Math.sin(an*3+i*.5)+.03*Math.sin(an*7+i),xx=cx+18+Math.cos(an)*B*PX*rr*.95*wx,yy=cy-30+Math.sin(an)*A*PX*rr*1.12*wx;j?x.lineTo(xx,yy):x.moveTo(xx,yy)}x.strokeStyle='rgba(118,64,22,'+(i%3?.12:.24)+')';x.lineWidth=i%3?2:4.5;x.stroke()}x.restore();
  for(i=0;i<2600;i++){x.fillStyle='rgba(92,50,16,'+(.05+r()*.16)+')';x.fillRect(r()*W,r()*H,1,3+r()*13)}
  function fuoco(t2,px,py,rot,size,peso){x.save();x.translate(px,py);x.rotate(rot);x.font=(peso||700)+' '+size+'px Mirza,Georgia,serif';x.textAlign='center';x.textBaseline='middle';x.shadowColor='rgba(110,52,12,.9)';x.shadowBlur=9;x.fillStyle='#41200b';x.fillText(t2,0,0);x.restore()}
  function scritte(){
    var tx='TORNEO DELLA CUCCHIARA DI LEGNO',M=tx.length,a0=PI*.86,a1=PI*.14,k2;            /* gira sotto, dentro il bordo */
    for(k2=0;k2<M;k2++){var an=a0+(a1-a0)*(k2/(M-1)),ex=B*PX*.855,ey=A*PX*.875,px=cx+Math.cos(an)*ex,py=cy+Math.sin(an)*ey,tg=Math.atan2(-Math.cos(an)*ey,Math.sin(an)*ex);fuoco(tx[k2],px,py,tg,33,600)}
    fuoco('2027',cx,cy-A*PX*.7,0,44,600);
    fuoco('BARBINO VINI E LIQUORI',cx,(TOP-2.45)*PX,-PI/2,46,600);tex.needsUpdate=true}
  var tex=new T.CanvasTexture(leg);tex.encoding=T.sRGBEncoding;tex.anisotropy=8;

  /* il nome: una maschera sola, il ferro la scopre nel materiale */
  var NW=1.94,NH=1.16,nc=tela(1024,Math.round(1024*NH/NW)),nx=nc.getContext('2d'),nt=new T.CanvasTexture(nc);nt.anisotropy=8;
  var u={tB:{value:nt},pB:{value:0},nB:{value:1},tt:{value:0}},righe=[];
  var mf=new T.MeshPhysicalMaterial({map:tex,roughness:.66,metalness:0,clearcoat:.1,clearcoatRoughness:.5,envMapIntensity:.8,side:T.DoubleSide}),mr=new T.MeshPhysicalMaterial({map:tex,roughness:.6,envMapIntensity:.8,side:T.DoubleSide});
  mf.onBeforeCompile=function(s){for(var k in u)s.uniforms[k]=u[k];
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vO;').replace('#include <begin_vertex>','#include <begin_vertex>\nvO=position.xy;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D tB;uniform float pB,nB,tt;varying vec2 vO;float brace;')
      .replace('#include <map_fragment>','#include <map_fragment>\nbrace=0.;vec2 q=vec2(vO.x/'+NW.toFixed(3)+'+.5,(vO.y-('+(YB+.02).toFixed(3)+'))/'+NH.toFixed(3)+'+.5);if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){vec4 mB=texture2D(tB,q);float o=(floor((1.-q.y)*nB)+q.x)/nB,P=pB*1.06;float f=smoothstep(o,o+.018,P);brace=mB.r*f*(1.-smoothstep(.0,.13,P-o))*step(pB,.9999);mB*=f;diffuseColor.rgb*=mix(vec3(1.),vec3(.56,.36,.2),mB.g*.9);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.03,.011,.004),mB.r*.95);}')
      .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vec3(3.2,.82,.1)*brace*(.75+.25*sin(tt*37.));')};
  var cuc=new T.Mesh(g,[mf,mr]);

  /* l'ombra sul muro */
  var oc=tela(384,896),ox=oc.getContext('2d'),so2=oc.height/(TOP-TIP+1.4);ox.shadowColor='rgba(0,0,0,.95)';ox.shadowBlur=44;ox.shadowOffsetX=2000;ox.beginPath();
  for(i=0;i<=80;i++){y=TIP+(TOP-TIP)*i/80;ox[i?'lineTo':'moveTo'](192-2000+larg(y)*so2,oc.height-(y-TIP+.7)*so2)}for(i=80;i>=0;i--){y=TIP+(TOP-TIP)*i/80;ox.lineTo(192-2000-larg(y)*so2,oc.height-(y-TIP+.7)*so2)}ox.fill();
  var om=new T.Mesh(new T.PlaneGeometry(384/so2,oc.height/so2),new T.MeshBasicMaterial({map:new T.CanvasTexture(oc),transparent:true,opacity:.5,depthWrite:false}));om.position.set(.42,(TIP+TOP)/2-.5,-1.3);

  /* faville e fumo */
  var NF=70,fp=new Float32Array(NF*3),fv=[],fg=new T.BufferGeometry();for(i=0;i<NF;i++){fp[i*3+1]=99;fv.push({v:0,x:0,y:0,z:0})}fg.setAttribute('position',new T.BufferAttribute(fp,3));
  var pt=tela(32,32),pp=pt.getContext('2d'),pg=pp.createRadialGradient(16,16,0,16,16,16);pg.addColorStop(0,'#fff');pg.addColorStop(.3,'#ffb65a');pg.addColorStop(1,'#ff5a0000');pp.fillStyle=pg;pp.fillRect(0,0,32,32);
  var fa2=new T.Points(fg,new T.PointsMaterial({map:new T.CanvasTexture(pt),size:.085,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));fa2.frustumCulled=false;
  var fc=tela(64,64),fx=fc.getContext('2d'),fgr=fx.createRadialGradient(32,32,0,32,32,32);fgr.addColorStop(0,'rgba(226,232,224,.5)');fgr.addColorStop(1,'rgba(226,232,224,0)');fx.fillStyle=fgr;fx.fillRect(0,0,64,64);
  var fum=[],ft=new T.CanvasTexture(fc);for(i=0;i<14;i++){var sp=new T.Sprite(new T.SpriteMaterial({map:ft,transparent:true,opacity:0,depthWrite:false}));sp.userData={v:0};fum.push(sp)}

  var per=new T.Group(),gi=new T.Group();gi.add(cuc);per.add(om,gi,fa2);fum.forEach(function(s){per.add(s)});per.position.y=7;[om,gi,fa2].forEach(function(o){o.position.y-=7});sc.add(per);
  var osc=.026,ot=0,ry=0,rv=0,tira=0,giu=null,ini=0,dur=1500,vuoto=true;
  cv.addEventListener('pointerdown',function(e){giu=[e.clientX,ry];try{cv.setPointerCapture(e.pointerId)}catch(z){}});
  cv.addEventListener('pointermove',function(e){if(giu)tira=giu[1]+(e.clientX-giu[0])/170});
  ['pointerup','pointercancel'].forEach(function(n){cv.addEventListener(n,function(){if(giu){osc=Math.min(.034,.012+Math.abs(ry)*.02);ot=0}giu=null})});

  function dividi(n){var w=n.split(/\s+/);if(w.length<2||n.length<8)return [n];var b=null,k;for(k=1;k<w.length;k++){var a=w.slice(0,k).join(' '),z=w.slice(k).join(' '),m=Math.max(a.length,z.length);if(!b||m<b[0])b=[m,[a,z]]}return b[1]}
  function disegna(n){righe=n?dividi(n):[];nx.globalCompositeOperation='source-over';nx.shadowBlur=0;nx.fillStyle='#000';nx.fillRect(0,0,nc.width,nc.height);u.nB.value=righe.length||1;
    var hh=nc.height/(righe.length||1),fz=righe.length>1?hh*1.02:hh*.78;righe.forEach(function(q){nx.font='700 '+fz+'px Mirza,Georgia,serif';fz=Math.min(fz,fz*(nc.width*(righe.length>1?.84:.9))/nx.measureText(q).width)});
    nx.textAlign='center';nx.textBaseline='alphabetic';nx.font='700 '+fz+'px Mirza,Georgia,serif';
    /* rosso: il segno; verde: la bruciatura intorno */
    [['#0f0',26],['#0f0',12],['#ff0',0]].forEach(function(z){nx.shadowColor='#0f0';nx.shadowBlur=z[1];nx.fillStyle=z[0];righe.forEach(function(q,k){nx.fillText(q,nc.width/2,hh*(k+.5)+fz*(righe.length>1?(k?.24:.32):.27))})});nt.needsUpdate=true}
  X.modo='casa';
  var api={cv:cv,U3:U3,
    incidi:function(n,ms){vuoto=!n;disegna(n);dur=ms||1700;if(ms===0||U.reduce){u.pB.value=n?1:0;ini=0}else{u.pB.value=0;ini=n?performance.now()+(api.attesa||0):0}},
    fermo:function(){return !ini},spingi:function(a){osc=a;ot=0},posa:function(){osc=0;tira=0;ry=0}};
  var prima=0;
  U3.frame(function(t){var dt=Math.min(.05,t-prima);prima=t;u.tt.value=t;ot+=dt;
    var w=cv.clientWidth,h=cv.clientHeight,tel=w<820,fin=X.modo==='fine',hu=fin?(tel?5.7:5.5):tel?6.7:4.7,by=fin?(tel?.36:.35):tel?.31:.53;
    if(!tel&&!fin)hu=Math.max(4.4,Math.min(5.4,7.4/(w/h)));
    if(X.modo==='foto'){hu=4.5;by=.385}
    var d=hu/(2*Math.tan(cam.fov*PI/360)),cy2=YB-hu*(by-.5)*-1;cy2=YB+hu*(by-.5);
    cam.position.set(0,cy2,d);cam.lookAt(0,cy2,0);
    per.position.x=!tel&&!fin?hu*w/h*.2:0;
    per.rotation.z=osc*Math.cos(ot*1.5)*Math.exp(-ot*.13)+.008*Math.sin(t*.7);
    if(!giu)tira*=Math.exp(-dt*2.2);ry=lp(ry,cl(tira,-1.25,1.25),1-Math.exp(-dt*9));
    gi.rotation.y=ry+.13*Math.sin(t*.55)-.05;gi.rotation.x=-.03+.02*Math.sin(t*.43);om.position.x=.42+ry*.12;
    if(ini){var p=cl((performance.now()-ini)/dur,0,1);u.pB.value=p;
      if(p>0&&p<1){var L=righe.length,k=Math.min(L-1,Math.floor(p*L)),ux=p*L-k,px=(ux-.5)*NW*.96,py=YB+.02+(.5-(k+.5)/L)*NH,z=.12;
        for(var q=0;q<3;q++){var f=fv[Math.floor(Math.random()*NF)];if(f.v<=0){f.v=.35+Math.random()*.6;var o=fv.indexOf(f)*3;fp[o]=px;fp[o+1]=py-7+(Math.random()-.5)*.3/L;fp[o+2]=z;f.x=(Math.random()-.35)*1.5;f.y=Math.random()*1.7+.2;f.z=Math.random()*1.2}}
        if(Math.random()<.22){for(q=0;q<fum.length;q++)if(fum[q].userData.v<=0){fum[q].userData.v=1;fum[q].position.set(px,py-7+.1,z+.1);break}}}
      if(p>=1)ini=0}
    for(var q=0;q<NF;q++){var f=fv[q];if(f.v>0){f.v-=dt;f.y-=dt*3.4;fp[q*3]+=f.x*dt;fp[q*3+1]+=f.y*dt;fp[q*3+2]+=f.z*dt;if(f.v<=0)fp[q*3+1]=99}}fg.attributes.position.needsUpdate=true;
    fum.forEach(function(s,i){var v=s.userData;if(v.v>0){v.v-=dt*.5;s.position.y+=dt*.62;s.position.x+=Math.sin(t*1.7+i)*dt*.12;var e=1-v.v;s.scale.setScalar(.2+e*.95);s.material.opacity=Math.max(0,.4*Math.sin(Math.min(1,v.v*1.02)*PI))}else s.material.opacity=0})});
  function carica(){scritte();if(!vuoto&&righe.length)disegna(righe.join(' '))}
  if(document.fonts&&document.fonts.load)Promise.all([document.fonts.load('700 40px Mirza'),document.fonts.load('600 40px Mirza')]).then(carica,carica);else carica();
  return api};

/* ———————————————— il pampepato ———————————————— */
X.pampepato=function(cv){
  var U3=U.three(cv,{fov:30,exposure:1.02,dpr:2,shadows:true});if(!U3)return null;
  var sc=U3.scene,cam=U3.camera,R=U3.renderer;sc.environment=U.env(T,R,'#ffe6c2','#152019',[[-5,7,4,7,5,7],[7,4,3,3,8,3],[0,3,-9,12,3,2]]);
  var so=new T.DirectionalLight(0xffe7c4,2.1);so.position.set(-3.4,6,3.2);so.castShadow=true;so.shadow.mapSize.set(1024,1024);var s0=so.shadow.camera;s0.left=s0.bottom=-3.2;s0.right=s0.top=3.2;s0.near=1;s0.far=14;so.shadow.radius=5;so.shadow.bias=-.0006;sc.add(so);
  function col(h){return new T.Color(h).convertSRGBToLinear()}
  /* dentro: cioccolato, mandorle, nocciole, noci, canditi, uvetta */
  function dentro(seme){var c=tela(640,512),x=c.getContext('2d'),r=rnd(seme),i;x.fillStyle='#3a1c10';x.fillRect(0,0,640,512);for(i=0;i<5200;i++){x.fillStyle=r()<.55?'rgba(18,7,3,'+r()*.5+')':'rgba(128,72,38,'+r()*.34+')';x.beginPath();x.arc(r()*640,r()*512,1+r()*4.4,0,7);x.fill()}
    var K=[['#f3dfb6','#a86c34'],['#ecd3a0','#8d5426'],['#dcb67c','#7d4a22'],['#e98a24','#b85c12'],['#5d8f3a','#3c6424'],['#c8342a','#8c1d16'],['#1d0c12','#0b0406'],['#f7ead0','#c79a5c']];
    for(i=0;i<74;i++){var k=K[r()<.62?Math.floor(r()*3):3+Math.floor(r()*5)],a=r()*640,b=r()*512,w=13+r()*27,h=w*(.42+r()*.4),an=r()*3.2;x.save();x.translate(a,b);x.rotate(an);x.beginPath();if(k===K[3]||k===K[4]||k===K[5]){w*=.62;x.rect(-w,-w*.7,w*2,w*1.4)}else x.ellipse(0,0,w,h,0,0,7);x.fillStyle=k[0];x.fill();x.lineWidth=3.4;x.strokeStyle=k[1];x.stroke();
      if(k===K[0]||k===K[1]){x.beginPath();x.moveTo(-w*.7,0);x.quadraticCurveTo(0,h*.22,w*.7,0);x.lineWidth=1.7;x.strokeStyle='rgba(168,108,52,.65)';x.stroke()}if(k===K[2]){x.beginPath();x.arc(0,0,h*.36,0,7);x.fillStyle='rgba(120,70,30,.4)';x.fill()}x.restore()}
    var t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=6;return t}
  function nz(a,b,c,s){return Math.sin(a*2.1+s)*Math.sin(b*2.7+s*1.7)*Math.sin(c*2.3+s*.6)+.5*Math.sin(a*5.3+s*2.2)*Math.sin(b*4.7+s)*Math.sin(c*5.9+s*1.3)+.22*Math.sin(a*11+s)*Math.sin(b*12.7)*Math.sin(c*10.3+s*3)}
  var RR=1.3,HH=.98;
  function punto(s,a,k){var e=s*PI/2,r=RR*Math.pow(Math.sin(e),.86)*(1+k.o*Math.cos(a*2+k.s)),y=HH*k.h*Math.pow(Math.max(0,Math.cos(e)),.72),x=r*Math.sin(a),z=r*Math.cos(a),n=nz(x,y*1.3,z,k.s)*.085*(s<.98?1:.4);var l=Math.hypot(x,y+.35,z)||1;return [x+x/l*n,Math.max(0,y+(y>0?(y+.35)/l*n:0)),z+z/l*n]}
  function settore(a0,a1,k,pieno){var g=new T.BufferGeometry(),P=[],UV=[],I0=[],I1=[],n=Math.max(8,Math.round((a1-a0)*13)),m=30,i,j;
    for(i=0;i<=n;i++)for(j=0;j<=m;j++){var p=punto(j/m,a0+(a1-a0)*i/n,k);P.push(p[0],p[1],p[2]);UV.push(i/n*4,j/m*2)}
    for(i=0;i<n;i++)for(j=0;j<m;j++){var q=i*(m+1)+j,z=q+m+1;I0.push(q,q+1,z,q+1,z+1,z)}
    if(!pieno)[a0,a1].forEach(function(a,w){var b=P.length/3,c0=Math.sin(a),c1=Math.cos(a);for(j=0;j<=m;j++){var p=punto(j/m,a,k);for(var h=0;h<=6;h++){P.push(p[0]*h/6,p[1],p[2]*h/6);UV.push((p[0]*c0+p[2]*c1)*h/6/1.5+w*.34+.05,p[1]/1.2+.05)}}
      for(j=0;j<m;j++)for(var h=0;h<6;h++){var q=b+j*7+h;w?I1.push(q,q+1,q+7,q+1,q+8,q+7):I1.push(q,q+7,q+1,q+1,q+7,q+8)}});
    g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(UV,2));g.setIndex(I0.concat(I1));g.computeVertexNormals();g.addGroup(0,I0.length,0);g.addGroup(I0.length,I1.length,1);return g}
  var glassa=new T.MeshPhysicalMaterial({color:col('#2f150b'),roughness:.44,clearcoat:.55,clearcoatRoughness:.34,envMapIntensity:.9,side:T.DoubleSide});
  /* il morso: tre bocconi tolti alla punta della fetta */
  var um={mo:{value:0},zu:{value:new T.Vector3(.1,.75,.12)},zd:{value:new T.Vector3(-.14,.45,.3)},zt:{value:new T.Vector3(.16,.2,.32)}};
  function morde(mat){mat.onBeforeCompile=function(s){for(var k in um)s.uniforms[k]=um[k];s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vO;').replace('#include <begin_vertex>','#include <begin_vertex>\nvO=position;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float mo;uniform vec3 zu,zd,zt;varying vec3 vO;').replace('#include <clipping_planes_fragment>','if(distance(vO,zu)<.52*mo||distance(vO,zd)<.42*mo||distance(vO,zt)<.44*mo)discard;')
      .replace('#include <map_fragment>','#include <map_fragment>\nif(!gl_FrontFacing)diffuseColor.rgb=vec3(.055,.021,.011)+.05*step(.72,fract(sin(dot(floor(vO*19.),vec3(12.98,78.2,37.7)))*437.5))*vec3(6.,4.,2.);')};mat.customProgramCacheKey=function(){return 'morde'};return mat}
  var glF=morde(glassa.clone());

  /* la carta paglia e il tavolo */
  var tc=tela(1024,512),tx=tc.getContext('2d'),r=rnd(9),i;tx.fillStyle='#5b3a20';tx.fillRect(0,0,1024,512);for(i=0;i<5;i++){tx.fillStyle=['#6a4526','#5a381e','#64411f','#553419','#694427'][i];tx.fillRect(0,i*104,1024,101)}for(i=0;i<900;i++){tx.fillStyle=r()<.6?'rgba(28,14,5,'+r()*.22+')':'rgba(214,160,98,'+r()*.12+')';tx.fillRect(r()*1024,r()*512,60+r()*320,1+r()*2)}
  var tt=new T.CanvasTexture(tc);tt.encoding=T.sRGBEncoding;tt.anisotropy=8;tt.wrapS=tt.wrapT=T.MirroredRepeatWrapping;tt.repeat.set(1.4,2.4);sc.fog=new T.Fog(new T.Color('#0F2A21'),9.4,14);var tav=new T.Mesh(new T.PlaneGeometry(22,22),new T.MeshStandardMaterial({map:tt,roughness:.72,envMapIntensity:.5}));tav.rotation.x=-PI/2;tav.position.set(0,-.02,0);tav.receiveShadow=true;sc.add(tav);
  var cg=new T.CircleGeometry(1.86,90),cp=cg.attributes.position;for(i=1;i<cp.count;i++){var a=Math.atan2(cp.getY(i),cp.getX(i)),q=1+.012*Math.sin(a*34)+.02*Math.sin(a*3);cp.setXY(i,cp.getX(i)*q,cp.getY(i)*q)}
  var carta=new T.Mesh(cg,new T.MeshStandardMaterial({color:col('#d9bd86'),roughness:.94,envMapIntensity:.7}));carta.rotation.x=-PI/2;carta.position.y=.004;carta.receiveShadow=true;sc.add(carta);

  /* lo stecchino con il numero */
  var ban=new T.Group(),st=new T.Mesh(new T.CylinderGeometry(.018,.012,1.1,8),new T.MeshStandardMaterial({color:col('#e3c389'),roughness:.7}));st.position.y=.5;st.castShadow=true;var bc=tela(320,192),bx=bc.getContext('2d'),bt=new T.CanvasTexture(bc);bt.encoding=T.sRGBEncoding;
  var bg=new T.PlaneGeometry(.78,.47,12,1);for(i=0;i<bg.attributes.position.count;i++){var bxx=bg.attributes.position.getX(i)+.39;bg.attributes.position.setX(i,bxx);bg.attributes.position.setZ(i,.035*Math.sin(bxx*7))}bg.computeVertexNormals();
  var bm=new T.Mesh(bg,new T.MeshStandardMaterial({map:bt,roughness:.8,side:T.DoubleSide}));bm.position.set(0,.84,0);bm.castShadow=true;ban.add(st,bm);
  function numero(n){bx.fillStyle='#f6efdc';bx.fillRect(0,0,320,192);bx.fillStyle='#8f1f0e';bx.font='700 178px Mirza,Georgia,serif';bx.textAlign='center';bx.textBaseline='alphabetic';bx.fillText(n,160,153);bt.needsUpdate=true}

  /* le briciole */
  var bri=new T.Group(),bgm=new T.MeshStandardMaterial({color:col('#3b1c10'),roughness:.85}),mgm=new T.MeshStandardMaterial({color:col('#ecd3a0'),roughness:.7});r=rnd(77);
  for(i=0;i<46;i++){var bs=.018+r()*r()*.075,me=new T.Mesh(new T.DodecahedronGeometry(bs,0),i%6?bgm:mgm),an=r()*6.3,rd=r()*.62;me.position.set(Math.cos(an)*rd*.72,bs*.7,1.32+Math.sin(an)*rd*.6);me.rotation.set(r()*3,r()*3,r()*3);me.scale.y=.7;me.castShadow=true;bri.add(me)}sc.add(bri);

  var ap=.44,tutto=new T.Group();sc.add(tutto);var cor=null,fet=null,cimo=[],st0={k:0},ph={ap:0,mo:0,vi:0,br:0},ing=1,dir=1,vec=null;
  function crea(n){var r=rnd(n*7919+3),k={s:n*1.37+.4,h:.88+r()*.26,o:(r()-.5)*.07},g=new T.Group(),te=dentro(n*101+7),mi=new T.MeshStandardMaterial({map:te,roughness:.7,envMapIntensity:.75,side:T.DoubleSide}),mf=morde(mi.clone());
    var c=new T.Mesh(settore(ap,2*PI-ap,k),[glassa,mi]),f=new T.Mesh(settore(-ap,ap,k),[glF,mf]);[c,f].forEach(function(m){m.castShadow=m.receiveShadow=true;g.add(m)});
    /* le mandorle in cima, diverse per ognuno */
    var ma=new T.MeshStandardMaterial({color:col(['#e9cb93','#dcb278','#f0dbb0'][n%3]),roughness:.62}),mg=new T.SphereGeometry(.12,14,10);mg.scale(1,.42,.62);var q=[0,5,4,7,0,3,6][n%7];for(var i=0;i<q;i++){var a=ap+.5+(2*PI-2*ap-1)*(q>1?i/(q-1):.5),p=punto(.42,a,k),m=new T.Mesh(mg,ma);m.position.set(p[0],p[1]+.012,p[2]);m.rotation.set(0,a+PI/2,0);m.rotation.z=-.42;m.castShadow=true;g.add(m)}
    var bp=punto(.12,PI,k),b2=ban;b2.position.set(bp[0],bp[1]-.12,bp[2]-.1);b2.rotation.set(-.05,-.28,.07);g.add(b2);g.userData={c:c,f:f,te:te};return g}
  var ora=0,api={U3:U3,
    vai:function(n,k,salto){if(n!==ora){if(vec){sc.remove(vec);vec=null}dir=n>ora?1:-1;if(tutto.children[0]){vec=tutto.children[0];var o=ban;vec.remove(o);tutto.remove(vec);sc.add(vec);vec.position.copy(tutto.position)}
        numero(n);var g=crea(n);fet=g.userData.f;tutto.add(g);ing=ora&&!salto&&!U.reduce?0:1;ora=n;ph.ap=ph.mo=ph.br=0;ph.vi=1}st0.k=k;if(salto||U.reduce){ph.ap=k>0?1:0;ph.mo=k>1?1:0;ph.vi=k>2?0:1;ph.br=k>1?1:0}},
    fermo:function(){return ing>=1}};
  if(document.fonts&&document.fonts.load)document.fonts.load('700 40px Mirza').then(function(){if(ora)numero(ora)},function(){});
  var pr=0;
  U3.frame(function(t){var dt=Math.min(.05,t-pr);pr=t;var k=st0.k,v=1-Math.exp(-dt*5.2),w=cv.clientWidth,h=cv.clientHeight,as=w/h;
    if(ing<1){ing=Math.min(1,ing+dt*1.5);var e=1-Math.pow(1-ing,3);tutto.position.x=dir*7*(1-e);if(vec){vec.position.x=-dir*7*e;if(ing>=1){sc.remove(vec);vec=null}}}else tutto.position.x=0;
    ph.ap=lp(ph.ap,k>0?1:0,v);ph.mo=lp(ph.mo,k>1?1:0,v*1.5);ph.vi=lp(ph.vi,k>2?0:1,v*1.6);ph.br=lp(ph.br,k>1?1:0,v);um.mo.value=ph.mo;
    if(fet){var e2=ph.ap*ph.ap*(3-2*ph.ap);fet.position.set(-.82*e2,0,1.5*Math.sin(ph.ap*PI/2)+.22*e2);fet.rotation.y=1.62*e2;fet.visible=ph.vi>.03;fet.scale.setScalar(Math.max(.001,ph.vi))}
    bri.visible=ph.br>.02&&ing>=1;bri.scale.set(ph.br,ph.br,1);bri.position.set(-.05,0,.2);
    var d=Math.max(7.6,6.7/Math.min(1.1,as)*1.02)-ph.ap*.5,al=.52+ph.ap*.12;
    cam.position.set(Math.sin(t*.22)*.45+.3,.35+d*Math.sin(al),d*Math.cos(al)+.3);cam.lookAt(0,.42,.3+ph.ap*.22);ban.rotation.y=-.28+.06*Math.sin(t*1.3)});
  return api};
})();
