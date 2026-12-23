/* La nicchia in cantina: dieci bottiglie, una per anniversario. La polvere si toglie col dito. */
(function(){
var T=window.THREE;window.CANTINA=function(cv,o){
  var U3=T&&U.three(cv,{alpha:false,fov:34,exposure:1.12,dpr:1.8});if(!U3)return null;
  var sc=U3.scene,cam=U3.camera,R=U3.renderer,PI=Math.PI,cl=U.clamp,lp=U.lerp;R.setClearColor(0x0d0806,1);
  function col(h){return new T.Color(h).convertSRGBToLinear()}
  function rnd(s){return function(){s=(s*16807+11)%2147483647;return s/2147483647}}
  function tela(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;return c}
  sc.environment=U.env(T,R,'#3a2a20','#0b0604',[[-8,6,6,2,12,5.5],[8,5,7,1.4,10,2.6],[-2,-3,8,5,2,1.4]]);

  /* mattoni */
  function mattoni(){var c=tela(1024,1024),x=c.getContext('2d'),r=rnd(17),C=['#7d4a37','#8c5743','#6d3f30','#97664f','#80503f','#60382b','#8f5f4d'],i,j;x.fillStyle='#75675a';x.fillRect(0,0,1024,1024);for(i=0;i<9000;i++){x.fillStyle=r()<.5?'rgba(40,24,14,.18)':'rgba(230,210,180,.16)';x.fillRect(r()*1024,r()*1024,2+r()*3,2)}
    for(j=0;j<14;j++)for(i=-1;i<5;i++){var w=1024/4.5,h=1024/14,px=i*w+(j%2?w/2:0),py=j*h;x.fillStyle=C[Math.floor(r()*C.length)];x.beginPath();var q=5;x.moveTo(px+q+r()*3,py+q);x.lineTo(px+w-q-r()*3,py+q+r()*3);x.lineTo(px+w-q,py+h-q-r()*3);x.lineTo(px+q,py+h-q);x.closePath();x.fill();
      for(var k=0;k<46;k++){x.fillStyle=r()<.55?'rgba(30,12,6,'+r()*.3+')':'rgba(255,214,176,'+r()*.18+')';x.fillRect(px+q+r()*(w-2*q),py+q+r()*(h-2*q),2+r()*12,1+r()*3)}}
    var t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t}
  var tm=mattoni(),NW=4.62,NS=3.5,NP=8.6,mur=new T.MeshStandardMaterial({map:tm,bumpMap:tm,bumpScale:.16,roughness:.95,envMapIntensity:.55});
  var sh=new T.Shape();sh.moveTo(-26,-14);sh.lineTo(26,-14);sh.lineTo(26,34);sh.lineTo(-26,34);sh.closePath();var bu=new T.Path();bu.moveTo(-NW,0);bu.lineTo(NW,0);bu.lineTo(NW,NS);bu.absarc(0,NS,NW,0,PI,false);bu.lineTo(-NW,0);sh.holes.push(bu);
  var gw=new T.ShapeGeometry(sh,40),uv=gw.attributes.uv,p=gw.attributes.position,i,j;for(i=0;i<uv.count;i++)uv.setXY(i,p.getX(i)/8.4,p.getY(i)/8.4);var muro=new T.Mesh(gw,mur);sc.add(muro);
  /* l'arco: mattoni di taglio */
  var r0=rnd(5),AR=31;for(i=0;i<AR;i++){var a=PI*(i+.5)/AR,gx=new T.BoxGeometry(1.42,PI*NW/AR*.93,.5),pq=gx.attributes.position,vq;for(vq=0;vq<pq.count;vq++)if(pq.getX(vq)>0)pq.setY(vq,pq.getY(vq)*1.3);var m=new T.Mesh(gx,new T.MeshStandardMaterial({color:col(['#84503c','#6f4233','#93604a','#7b4c3b'][Math.floor(r0()*4)]),roughness:.93,envMapIntensity:.5}));m.position.set(Math.cos(a)*(NW+.68),NS+Math.sin(a)*(NW+.68),.02+r0()*.09);m.rotation.z=a;sc.add(m)}
  /* dentro la nicchia: più si va in fondo più è buio */
  (function(){var P=[],V=[],C=[],I=[],q=[],n=44,z=10;q.push([-NW,0]);for(i=0;i<=n;i++){var a=PI-PI*i/n;q.push([Math.cos(a)*NW,NS+Math.sin(a)*NW])}q.push([NW,0]);var L=0;for(i=0;i<q.length;i++){if(i)L+=Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]);for(j=0;j<=z;j++){P.push(q[i][0],q[i][1],-NP*j/z);V.push(L/8.4,j/z*NP/8.4);var b=Math.pow(1-j/z,1.7)*.9+.04;C.push(b,b*.95,b*.9)}}
    for(i=0;i<q.length-1;i++)for(j=0;j<z;j++){var k=i*(z+1)+j;I.push(k,k+1,k+z+1,k+1,k+z+2,k+z+1)}var g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(V,2));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();
    sc.add(new T.Mesh(g,new T.MeshStandardMaterial({map:tm,vertexColors:true,roughness:.96,side:T.DoubleSide,envMapIntensity:.4})));var f=new T.Mesh(new T.PlaneGeometry(NW*2,NS+NW),new T.MeshBasicMaterial({color:0x050302}));f.position.set(0,(NS+NW)/2,-NP);sc.add(f)})();
  /* il ripiano di pietra */
  var pi=new T.Mesh(new T.BoxGeometry(12.6,.62,11.4),new T.MeshStandardMaterial({color:col('#a08a70'),roughness:.9,envMapIntensity:.5}));pi.position.set(0,-.31,-4.3);sc.add(pi);

  /* polvere: si posa su ciò che guarda in alto, e cresce con gli anni */
  var uP={pol:{value:0}};
  function impolvera(m,k){m.onBeforeCompile=function(s){s.uniforms.pol=uP.pol;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWp;varying vec3 vWn;').replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nvWp=(modelMatrix*vec4(transformed,1.)).xyz;vWn=normalize(mat3(modelMatrix)*objectNormal);');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float pol;varying vec3 vWp;varying vec3 vWn;float hs(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}float no(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),f.x),f.y),f.z);}')
      .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nfloat pz=no(vWp*2.3)*.5+no(vWp*7.)*.3+no(vWp*23.)*.2;float pd=clamp(pol*'+k.toFixed(2)+'*(.42+.85*max(0.,vWn.y))*(.35+1.25*pz),0.,.93);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.36,.3,.235),pd);roughnessFactor=mix(roughnessFactor,1.,pd);').replace('#include <clearcoat_normal_fragment_maps>','#include <clearcoat_normal_fragment_maps>')
      .replace('material.clearcoat = clearcoat;','material.clearcoat = clearcoat*(1.-pd);');};return m}
  var PR=[[0,.66],[.22,.6],[.45,.38],[.66,.1],[.8,0],[.92,.02],[.99,.12],[1,.24],[1,4.55],[.99,4.8],[.94,5.05],[.82,5.32],[.64,5.56],[.49,5.78],[.415,6.05],[.39,6.4],[.385,7.22],[.43,7.25],[.44,7.45],[.4,7.5],[0,7.5]].map(function(v){return new T.Vector2(v[0],v[1])});
  var gb=new T.LatheGeometry(PR,72),vetro=impolvera(new T.MeshPhysicalMaterial({color:col('#12200f'),roughness:.1,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.5}),1.05),caps=impolvera(new T.MeshStandardMaterial({color:col('#6d1626'),roughness:.4,metalness:.35}),.8);
  var et=o.etichetta,te=new T.CanvasTexture(et);te.encoding=T.sRGBEncoding;te.anisotropy=8;var me=new T.MeshStandardMaterial({map:te,roughness:.88,envMapIntensity:.6}),AC=2.36,gl=new T.CylinderGeometry(1.008,1.008,2.62,64,1,true,-AC/2,AC),gc=new T.CylinderGeometry(.402,.412,1.18,48),gd=new T.CylinderGeometry(.452,.452,.34,48);
  function bot(){var g=new T.Group(),a=new T.Mesh(gb,vetro),l=new T.Mesh(gl,me),c=new T.Mesh(gc,caps),d=new T.Mesh(gd,caps);l.position.y=2.42;c.position.y=6.62;d.position.y=7.36;g.add(a,l,c,d);g.userData.l=l;sc.add(g);return g}
  var PO=[null,[0,3],[-1,2],[1,2],[-2,1],[0,1],[2,1],[-3,0],[-1,0],[1,0],[3,0]].map(function(v){return v?new T.Vector3(v[0]*1.04,1.02+v[1]*1.78,-.35):null}),B0=[],r1=rnd(23);
  for(i=0;i<=10;i++){var g=bot();g.userData.q=i?0:1;g.userData.g=r1()*6;B0.push(g)}

  /* la candela, sul ripiano */
  var can=new T.Group(),cera=new T.Mesh(new T.CylinderGeometry(.4,.43,1,32),new T.MeshStandardMaterial({color:col('#f1e2c4'),emissive:col('#e08a3a'),emissiveIntensity:.35,roughness:.6}));can.add(cera);var pia=new T.Mesh(new T.CylinderGeometry(.8,.66,.16,40),new T.MeshStandardMaterial({color:col('#7d5b33'),roughness:.45,metalness:.7}));pia.position.y=.08;can.add(pia);
  var fc=tela(64,128),fx=fc.getContext('2d'),fg=fx.createRadialGradient(32,84,2,32,74,46);fg.addColorStop(0,'#fff');fg.addColorStop(.22,'#ffe7a6');fg.addColorStop(.5,'rgba(255,164,58,.75)');fg.addColorStop(1,'rgba(255,110,20,0)');fx.fillStyle=fg;fx.beginPath();fx.moveTo(32,4);fx.bezierCurveTo(44,48,58,70,52,96);fx.bezierCurveTo(48,122,16,122,12,96);fx.bezierCurveTo(6,70,20,48,32,4);fx.fill();
  var fi=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(fc),blending:T.AdditiveBlending,transparent:true,depthWrite:false}));can.add(fi);var hc=tela(128,128),hx=hc.getContext('2d'),hg=hx.createRadialGradient(64,64,0,64,64,64);hg.addColorStop(0,'rgba(255,176,84,.55)');hg.addColorStop(.4,'rgba(255,140,50,.16)');hg.addColorStop(1,'rgba(255,120,40,0)');hx.fillStyle=hg;hx.fillRect(0,0,128,128);
  var al=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(hc),blending:T.AdditiveBlending,transparent:true,depthWrite:false}));can.add(al);sc.add(can);
  var lu=new T.PointLight(0xffab5e,2,30,1.7);sc.add(lu);var l2=new T.PointLight(0xffb468,1.2,60,1.4);sc.add(l2);sc.add(new T.AmbientLight(0x4a4258,.34));

  /* ragnatele negli angoli, dopo qualche anno */
  var rc=tela(256,256),rx=rc.getContext('2d');rx.strokeStyle='rgba(225,214,200,.75)';rx.lineWidth=1;for(i=0;i<9;i++){var an=i/8*PI/2;rx.beginPath();rx.moveTo(0,0);rx.lineTo(Math.cos(an)*250,Math.sin(an)*250);rx.stroke()}for(j=1;j<11;j++){rx.beginPath();for(i=0;i<9;i++){an=i/8*PI/2;var rr=j*23*(1-.04*(i%2));rx[i?'quadraticCurveTo':'moveTo'].apply(rx,i?[Math.cos(an-PI/32)*rr*.9,Math.sin(an-PI/32)*rr*.9,Math.cos(an)*rr,Math.sin(an)*rr]:[Math.cos(an)*rr,Math.sin(an)*rr])}rx.stroke()}
  var rag=new T.Mesh(new T.PlaneGeometry(3.6,3.6),new T.MeshBasicMaterial({map:new T.CanvasTexture(rc),transparent:true,opacity:0,depthWrite:false}));rag.position.set(-2.1,5.9,.02);rag.rotation.z=-.2;sc.add(rag);

  var ann=0,vis=0,F=new T.Vector3(),Q0=new T.Quaternion().setFromEuler(new T.Euler(-PI/2,0,0)),Q1=new T.Quaternion(),ray=new T.Raycaster(),m2=new T.Vector2(),tf=0,sg=1;
  var api={U3:U3,te:te,vai:function(a){ann=a},lab:function(){return B0[Math.round(cl(ann,0,10))].userData.l},
    tocca:function(x,y){var r=cv.getBoundingClientRect();m2.set((x-r.left)/r.width*2-1,1-(y-r.top)/r.height*2);ray.setFromCamera(m2,cam);var h=ray.intersectObject(api.lab(),false)[0];return h?h.uv:null},
    riquadro:function(){var b=api.lab(),v=new T.Vector3(),x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,w=cv.clientWidth,h=cv.clientHeight;[[-1,-1.31],[1,-1.31],[-1,1.31],[1,1.31]].forEach(function(p){v.set(p[0],p[1],.45);b.localToWorld(v);v.project(cam);var X=(v.x+1)/2*w,Y=(1-v.y)/2*h;x0=Math.min(x0,X);x1=Math.max(x1,X);y0=Math.min(y0,Y);y1=Math.max(y1,Y)});return [x0,y0,x1-x0,y1-y0]}};
  var pr=0;
  U3.frame(function(t){var dt=Math.min(.05,t-pr);pr=t;var w=cv.clientWidth,h=cv.clientHeight,tel=w<820,as=w/h,hv,cx,cy,k,px,py;
    /* larghezza del mondo in vista: la nicchia intera, più un po' di muro */
    hv=tel?Math.max(11.2/as,21):15.6;cam.position.set(tel?1.35:-4.4,tel?4.2-hv*.17:4.35,hv/(2*Math.tan(17*PI/180)));cam.lookAt(cam.position.x,cam.position.y,0);cam.position.x+=Math.sin(t*.21)*.12;
    var D=cam.position.z,s=tel?h/hv*(1.98):h/hv*1.72,zf=D*(1-(h/hv)/s);           /* s: pixel per unità della bottiglia davanti */
    k=1/s;px=tel?w*.69:w*.79;py=tel?h*.405:h*.6;                                  /* dove sta il centro dell'etichetta, in pixel */
    F.set(cam.position.x+(px-w/2)*k,cam.position.y-(py-h/2)*k-2.42,zf);
    vis=lp(vis,ann,1-Math.exp(-dt*4));uP.pol.value=Math.pow(vis/10,.8)*1.05;rag.material.opacity=cl((vis-3)/6,0,1)*.4;
    for(i=0;i<=10;i++){var b=B0[i],q=b.userData.q,tg=cl(ann-i+1,0,2),z=b.userData.s===undefined?1:b.userData.s;
      /* chi salta un anno intero non passa davanti: esce e rientra dalla pila */
      if(tg===2&&q<.02){z-=dt*4.5;if(z<=0){q=2;z=1}}else if(tg===0&&q>1.98){q=0;z=0}else{q+=cl(tg-q,-dt*1.9,dt*1.9);z=Math.min(1,z+dt*3.6)}
      b.userData.q=q;b.userData.s=z;b.scale.setScalar(q<.02?Math.max(.001,z*z*(3-2*z)):1);var e;
      if(q<=1){e=q*q*(3-2*q);if(PO[i])b.position.lerpVectors(PO[i],F,e);else b.position.set(F.x,F.y-(1-e)*22,F.z);b.position.z+=Math.sin(e*PI)*1.2*(PO[i]?1:0);b.quaternion.copy(Q0).slerp(Q1,PO[i]?cl(e*1.25-.25,0,1):1);b.visible=true}
      else{e=q-1;e=e*e;b.position.set(F.x+e*3,F.y-e*20,F.z+e*1.5);b.quaternion.copy(Q1);b.visible=e<.98}
      b.rotation.y+=q>.6?(-.16+.1*Math.sin(t*.5))*cl((q-.6)/.4,0,1):0;b.rotation.z+=q>.5?-.035*cl(q,0,1):0;b.userData.l.visible=q>.02}
    var fl=1+.05*Math.sin(t*11)+.04*Math.sin(t*17.3)+.03*Math.sin(t*5.1),hh=2.5-vis*.12;can.position.set(tel?-3.35:-3.95,0,1);if(!tel)can.position.y=0;cera.scale.y=hh;cera.position.y=.16+hh/2;fi.position.set(Math.sin(t*3)*.03,.16+hh+.62,0);fi.scale.set(.72*fl,1.5*fl,1);al.position.copy(fi.position);al.scale.setScalar(8.4*fl);
    lu.position.set(can.position.x+.5,can.position.y+hh+1.2,can.position.z+1.6);lu.intensity=2.1*fl;l2.position.set(F.x-3.4*(tel?1:1.5),F.y+7.4,F.z+4.6);l2.intensity=.72*fl;can.visible=true});
  return api};
})();
