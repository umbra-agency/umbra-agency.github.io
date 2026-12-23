/* La vasca: sabbia rastrellata a impronta, prato che cresce intorno alle piante, casa, anno, sera.
   Misure in metri. Il sole si abbassa d'inverno, di sera si accendono i faretti ai piedi delle piante. */
(function(){
'use strict';
window.SCENA=function(cv,opz){
  var P=window.PIANTE,U3=P&&window.THREE&&U.three(cv,{alpha:true,fov:21,dpr:1.75,shadows:true});if(!U3)return null;
  var T=U3.T,sc=U3.scene,cam=U3.camera,ren=U3.renderer,v=P.v,lin=P.lin,mix=P.mix,sat=P.sat,liscio=P.liscio,RM=U.reduce,C=P.comuni(),PI=Math.PI,NP=20;
  C.uAt.value=P.atlante();ren.shadowMap.autoUpdate=false;
  var S={w:9,d:7,forma:'dietro',sotto:'isole',mese:10.3,meseV:10.3,sera:0,seraV:0,acqua:0,vista:'gioco',yaw:-.34,yawV:-.34,scelta:'ulivo'},piante=[],on=opz||{},sporco=true;

  /* sole */
  var su=new T.DirectionalLight(0xffffff,1);su.castShadow=true;su.shadow.mapSize.set(2048,2048);su.shadow.bias=-.0009;su.shadow.normalBias=.035;sc.add(su);sc.add(su.target);
  function sole(m){var k=Math.cos((m-6)/12*2*PI),e=(41+15*k)*PI/180,a=-2.36+.12*k;C.uSole.value.set(Math.cos(e)*Math.cos(a+PI)*-.86,Math.sin(e),Math.cos(e)*.62).normalize();}

  /* ---------------- forma del giardino */
  var HD=1.12;                                                          // la fetta di casa dietro
  function casa(){return S.forma==='angolo'?{x0:-S.w/2,x1:-S.w/2+S.w*.46,z0:-S.d/2,z1:-S.d/2+S.d*.46}:null}
  function via(){return S.forma==='davanti'?{x0:-S.w*.1-.65,x1:-S.w*.1+.65,z0:-S.d/2,z1:S.d/2}:null}
  function dentro(x,z,m,mc){m=m||0;mc=mc===undefined?m:mc;if(Math.abs(x)>S.w/2-m||z>S.d/2-m||z<-S.d/2+(S.forma==='angolo'?m:mc))return false;var c=casa();if(c&&x<c.x1+mc&&z<c.z1+mc)return false;var y=via();if(y&&x>y.x0-m*.5&&x<y.x1+m*.5)return false;return true}
  function vicino(x,z,m,mc){if(dentro(x,z,m,mc))return[x,z];x=U.clamp(x,-S.w/2+m,S.w/2-m);z=U.clamp(z,-S.d/2+m,S.d/2-m);if(dentro(x,z,m,mc))return[x,z];var b=null,bd=1e9;for(var i=0;i<=24;i++)for(var j=0;j<=24;j++){var a=mix(-S.w/2+m,S.w/2-m,i/24),e=mix(-S.d/2+m,S.d/2-m,j/24);if(!dentro(a,e,m*.98,mc===undefined?m*.98:mc*.98))continue;var q=(a-x)*(a-x)+(e-z)*(e-z);if(q<bd){bd=q;b=[a,e]}}return b||[0,S.d/2-m]}

  /* ---------------- terreno: sabbia, prato, pacciamatura, neve, acqua, luci */
  var TERR='uniform vec4 uPl[20];uniform vec4 uCasa,uVia;uniform vec2 uDim;uniform float uPrato,uL;\n'+P.RUM+
   'float r2(vec2 p){return rum(vec3(p,4.7));}\n'+
   'float erba(vec2 p){float n=r2(p*1.7)*.7+r2(p*4.6)*.3,m=0.;for(int i=0;i<20;i++){vec4 q=uPl[i];if(q.w<=0.)continue;float d=distance(p,q.xy);m=max(m,smoothstep(-.12,.2,q.z*q.w-d+(n-.5)*1.05));}\n'+
   'vec2 e=uDim*.5-abs(p);float b=smoothstep(.12,.3,min(e.x,e.y)+(n-.5)*.16);m=max(m,uPrato*b)*smoothstep(.02,.16,min(e.x,e.y));\n'+
   'if(p.x<uCasa.z&&p.y<uCasa.w&&uCasa.z>-90.)m=0.;if(p.x>uVia.x&&p.x<uVia.z)m*=.0;return m;}\n';
  var uT0={uPl:{value:[]},uCasa:{value:new T.Vector4(-99,-99,-99,-99)},uVia:{value:new T.Vector4(99,0,99,0)},uDim:{value:new T.Vector2(9,7)},uPrato:{value:0},uL:{value:1},uErba0:{value:v(0,0,0)},uErba1:{value:v(0,0,0)},uImp:{value:new T.Vector4(0,0,1,0)},uBagna:{value:0},uFin:{value:[new T.Vector4(),new T.Vector4(),new T.Vector4()]},uLuci:{value:[]},uBase:{value:v(0,0,0)},uFaro:{value:v(1,0,1)}};
  for(var i=0;i<NP;i++){uT0.uPl.value.push(new T.Vector4(0,0,0,0));uT0.uLuci.value.push(new T.Vector4(0,0,0,0))}
  function conT(x){var u=P.lega(P.unif(x||{}));for(var k in uT0)u[k]=uT0[k];return u}
  var mTerra=new T.ShaderMaterial({uniforms:conT(),lights:true,extensions:{derivatives:true},
    vertexShader:'#include <common>\n#include <shadowmap_pars_vertex>\nvarying vec3 vW,vN;void main(){vec3 objectNormal=normal;vec3 transformedNormal=normalMatrix*objectNormal;vec4 worldPosition=modelMatrix*vec4(position,1.);vW=worldPosition.xyz;vN=vec3(0.,1.,0.);\n#include <shadowmap_vertex>\ngl_Position=projectionMatrix*viewMatrix*worldPosition;}',
    fragmentShader:'#include <common>\n#include <packing>\n#include <lights_pars_begin>\n#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>\n'+P.LUCE+TERR+
    'uniform vec3 uErba0,uErba1;uniform vec4 uImp,uLuci[20],uFin[3];uniform float uBagna;\n'+
    /* le creste del pollice: archi in alto, anse che scendono verso chi guarda */
    'float dito(vec2 p,float R){p/=R;p+=.2*vec2(r2(p*1.5+3.)-.5,r2(p*1.5+17.)-.5);float k=p.y>0.?mix(1.,.36,smoothstep(0.,.75,p.y)):1.02;return length(vec2(p.x*(1.12-.1*p.y),p.y*k))*R;}\n'+
    'float onda(vec2 p,out float qui){float la=.215*uL,F=dito(p-uDim*vec2(.06,-.08),uL*3.4),be=0.;qui=0.;for(int i=0;i<20;i++){vec4 q=uPl[i];if(q.w<=0.)continue;float d=distance(p,q.xy),a=d-(q.z*q.w*1.0+.62*uL*q.w);if(a<be){be=a;F=d;}}\n'+
    'vec2 im=p-uImp.xy;im.x*=1.32;float di=length(im)-uImp.z;if(uImp.w>0.&&di<0.){im.x*=.86;F=dito(im+vec2(0.,.12)*uImp.z,uImp.z*1.1);la*=.6;qui=smoothstep(0.,.14*uImp.z,-di)*uImp.w;}\n'+
    'float w=fwidth(F)/la;return (sin(F/la*6.2832)*.5+.5-.5)*(1.-smoothstep(.22,.5,w));}\n'+
    'void main(){vec2 p=vW.xz;float qui,q2,n=r2(p*2.3),g=rum(vec3(p*38./uL,1.)),h=onda(p,qui),h2=onda(p+normalize(uSole.xz)*.05*uL,q2);\n'+
    'vec3 sab=mix(vec3(.62,.47,.28),vec3(.76,.6,.38),n*.7+g*.3);float cr=clamp((h-h2)*1.9,-1.,1.);sab*=1.+cr*(.36+.3*qui)+h*(.2+.25*qui);sab*=mix(vec3(1.),vec3(.8,.7,.6),qui);\n'+
    'float m=erba(p);vec3 pr=mix(uErba0,uErba1,r2(p*3.1)*.6+rum(vec3(p*21.,2.))*.4)*.72;vec3 al=mix(sab,pr,m);\n'+
    'float mu=0.;vec3 fa=vec3(0.);for(int i=0;i<20;i++){vec4 q=uPl[i];if(q.w<=0.)continue;float d=distance(p,q.xy);mu=max(mu,smoothstep(0.,.16,q.z*.34*q.w-d+(n-.5)*.35));vec4 l=uLuci[i];float e=distance(p,l.xy);fa+=vec3(1.,.62,.3)*l.w/(1.+e*e*l.z)*(1.-.55*smoothstep(.0,.12,.1-e));}\n'+
    'vec3 co=mix(vec3(.13,.068,.036),vec3(.27,.15,.085),smoothstep(.3,.7,rum(vec3(p*17.,8.))));al=mix(al,co,mu);\n'+
    'al*=mix(1.,.58,uBagna*(1.-m*.4));float om=getShadowMask();al=mix(al,vec3(.86,.9,.96),uNeve*smoothstep(.15,.5,r2(p*1.3+7.)+.42-mu*.35)*.92);\n'+
    'vec2 e=uDim*.5-abs(p);float ao=mix(.62,1.,smoothstep(0.,.32*uL,min(e.x,e.y)));vec3 c=illumina(al,vec3(0.,1.,0.),ao,om,0.,0.);c+=al*fa*uNotte;\n'+
    'for(int i=0;i<3;i++){vec4 f=uFin[i];if(f.w<=0.)continue;vec2 k=f.z<.5?vec2(p.x-f.x,p.y-f.y):vec2(f.y-p.y,p.x-f.x);if(k.y>0.)c+=al*vec3(1.35,.78,.34)*uNotte*exp(-k.y*.62)*(1.-smoothstep(f.w*.42,f.w*.62+k.y*.5,abs(k.x)));}\n'+
    'gl_FragColor=uscita(c);}'});
  var terra=new T.Mesh(new T.PlaneGeometry(1,1),mTerra);terra.rotation.x=-PI/2;terra.receiveShadow=true;sc.add(terra);

  /* fili del prato: un triangolo l'uno, crescono dove dice la stessa funzione del terreno */
  var nF=innerWidth<821?6400:11000,gF=new T.BufferGeometry(),pb=[],pa=[],rr=P.caso(77);
  for(i=0;i<nF;i++){var bx=rr()-.5,bz=rr()-.5,ro=rr()*2*PI,q=rr();for(var j=0;j<3;j++){pb.push(bx,bz,q);pa.push(j===2?0:(j?1:-1),j===2?1:0,ro)}}
  gF.setAttribute('position',new T.Float32BufferAttribute(pb,3));gF.setAttribute('aA',new T.Float32BufferAttribute(pa,3));
  var mFili=new T.ShaderMaterial({uniforms:conT(),lights:true,side:T.DoubleSide,
    vertexShader:'#include <common>\n#include <shadowmap_pars_vertex>\nattribute vec3 aA;uniform float uT,uVento;varying vec3 vW,vN;varying vec2 vH;\n'+TERR+
    'void main(){vec2 p=position.xy*uDim;float m=erba(p);float s=smoothstep(.35,.95,m)*(.6+.75*position.z)*uL;vec2 d=vec2(cos(aA.z),sin(aA.z));vec3 o=vec3(p.x,0.,p.y);o.xz+=d*aA.x*.017*uL*step(.01,s);o.y+=aA.y*.15*s;float w=sin(uT*1.5+p.x*1.3+p.y*.9)+.5*sin(uT*2.9+p.y*2.3);o.xz+=aA.y*(vec2(d.y,-d.x)*.05+vec2(.022,.014)*w*uVento)*s;vH=vec2(aA.y,position.z);vec3 objectNormal=vec3(0.,1.,0.);vec3 transformedNormal=normalMatrix*objectNormal;vec4 worldPosition=vec4(o,1.);vW=o;vN=vec3(0.,1.,0.);\n#include <shadowmap_vertex>\ngl_Position=projectionMatrix*viewMatrix*worldPosition;if(s<.05)gl_Position=vec4(2.,2.,2.,1.);}',
    fragmentShader:'#include <common>\n#include <packing>\n#include <lights_pars_begin>\n#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>\n'+P.LUCE+'uniform vec4 uLuci[20],uFin[3];uniform vec3 uErba0,uErba1;varying vec2 vH;\n'+
    'void main(){vec3 al=mix(uErba0,uErba1,clamp(vH.x*.75+vH.y*.4-.1,0.,1.));al=mix(al,vec3(.86,.9,.96),uNeve*vH.x*.7);float om=getShadowMask();vec3 c=illumina(al,vec3(0.,1.,0.),.6+.4*vH.x,om,.1,.35);vec2 p=vW.xz;vec3 fa=vec3(0.);for(int i=0;i<20;i++){vec4 l=uLuci[i];if(l.w<=0.)continue;float e=distance(p,l.xy);fa+=vec3(1.,.66,.32)*l.w/(1.+e*e*l.z);}c+=al*fa*uNotte;for(int i=0;i<3;i++){vec4 f=uFin[i];if(f.w<=0.)continue;vec2 k=f.z<.5?vec2(p.x-f.x,p.y-f.y):vec2(f.y-p.y,p.x-f.x);if(k.y>0.)c+=al*vec3(1.35,.78,.34)*uNotte*exp(-k.y*.62)*(1.-smoothstep(f.w*.42,f.w*.62+k.y*.5,abs(k.x)));}gl_FragColor=uscita(c);}'});
  var prato=new T.Mesh(gF,mFili);prato.frustumCulled=false;prato.receiveShadow=true;sc.add(prato);

  /* ---------------- la vasca di legno, con i metri incisi sul bordo, e la casa */
  var mSol=P.matSolidi(),vasca=new T.Mesh(new T.BufferGeometry(),mSol);vasca.castShadow=vasca.receiveShadow=true;sc.add(vasca);
  var tm=document.createElement('canvas');tm.width=2048;tm.height=128;var tl=document.createElement('canvas');tl.width=2048;tl.height=128;
  function scritta(c){var t=new T.CanvasTexture(c);t.anisotropy=8;var m=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:t},uNotte:C.uNotte},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D t;uniform float uNotte;varying vec2 u;void main(){vec4 c=texture2D(t,u);gl_FragColor=vec4(c.rgb/max(c.a,.001)*mix(1.,.34,uNotte),c.a);}',polygonOffset:true,polygonOffsetFactor:-2});m.tex=t;return new T.Mesh(new T.PlaneGeometry(1,1),m)}
  var sMet=scritta(tm),sLat=scritta(tl);sc.add(sMet);sc.add(sLat);
  function incidi(c,mesh,len,h,lung){var g=c.getContext('2d'),k=c.width/len,H=c.height;g.clearRect(0,0,c.width,H);g.fillStyle=g.strokeStyle='#fff3d6';g.textAlign='center';g.textBaseline='middle';
    var passo=len>18?2:1,n=Math.round(len*2);for(var i=0;i<=n;i++){var x=U.clamp(i/2*k,3,c.width-3),it=i%2===0,l=it?H*.3:H*.16;g.globalAlpha=it?.95:.6;g.fillRect(x-(it?2.6:1.6),0,it?5.2:3.2,l)}g.globalAlpha=1;g.font='600 '+Math.round(H*.56)+'px Rak,Georgia,serif';for(i=passo;i<len-.4;i+=passo)g.fillText(i,i*k,H*.68);
    mesh.material.tex.needsUpdate=true}
  /* ombra morbida della vasca sul fondo della pagina */
  var mOm=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{b:{value:new T.Vector4(1,1,1,1)},r:{value:new T.Vector2(1,1)}},vertexShader:'varying vec2 p;void main(){p=(modelMatrix*vec4(position,1.)).xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec4 b;uniform vec2 r;varying vec2 p;float s(vec2 q,float r){vec2 d=abs(q-vec2(b.w*.05,b.z+b.w*.045))-b.xy+r;return length(max(d,0.))+min(max(d.x,d.y),0.)-r;}void main(){float d=s(p,.05*b.w)/b.w;vec2 u=gl_FragCoord.xy/r;u=min(u,1.-u);gl_FragColor=vec4(0.,.07,.05,.5*(1.-smoothstep(-.06,.15,d))*smoothstep(0.,.07,min(u.x,u.y)));}'}),om=new T.Mesh(new T.PlaneGeometry(1,1),mOm);om.rotation.x=-PI/2;sc.add(om);

  var fin=[];
  function costruisci(){
    var w=S.w,d=S.d,A=S.forma==='angolo',zd=A?-d/2:-d/2-HD,L=Math.max(w,d+(A?0:HD)),b=.034*L,alto=.024*L,fondo=.062*L,G=new P.Solidi(),le=lin('#8f5a30'),le2=lin('#a0683a'),cz=(zd+d/2)/2,pd=d/2-zd;
    S.L=L;S.b=b;S.alto=alto;S.fondo=fondo;S.cz=cz;S.pd=pd;mSol.uniforms.uK.value=L/9;
    uT0.uDim.value.set(w,d);uT0.uL.value=L/9;uT0.uPrato.value=S.sotto==='prato'?1:0;
    /* quattro assi */
    var hh=alto+fondo,yc=(alto-fondo)/2,sm=.12*b*2;
    G.scatola(0,yc,d/2+b/2,w+2*b,hh,b,le2,6,0,sm*.8);G.scatola(0,yc,zd-b/2,w+2*b,hh,b,le,6,0,sm*.8);G.scatola(-w/2-b/2+.004,yc-.003,cz,b-.012,hh-.012,pd+b*.7,le,6,0,sm*.5);G.scatola(w/2+b/2-.004,yc-.003,cz,b-.012,hh-.012,pd+b*.7,le2,6,0,sm*.5);
    /* casa: intonaco chiaro, persiane verdi, coppi */
    var in0=lin('#efe6d6'),in1=lin('#d9cdb8'),pv=lin('#2b4438'),pv2=lin('#1d3128'),tel=lin('#f7f3ea'),ve=lin('#1c2a2e'),co=lin('#ad6a4a'),co2=lin('#9c5c40'),las=lin('#cfc8b9'),leg=lin('#6b4227');fin=[];
    function porta(x,y0,z,lato,wl,hl,luce,pers){ /* lato 0 guarda chi guarda, 1 guarda a destra */
      function S1(dx,dy,dz,a,h,e,c,m,lu,s){if(lato)G.scatola(x+dz,y0+dy,z-dx,e,h,a,c,m,lu,s);else G.scatola(x+dx,y0+dy,z+dz,a,h,e,c,m,lu,s)}
      S1(0,hl/2,.0,wl+.16,hl+.12,.09,tel,0,0,.012);S1(0,hl/2,.035,wl,hl-.02,.05,ve,8,luce,.004);S1(0,hl/2,.06,.055,hl,.05,tel,0,0,.008);S1(0,hl*.36,.06,wl,.045,.045,tel,0,0,.008);
      if(pers)[-1,1].forEach(function(s){var px=s*(wl/2+.08+wl*.25);S1(px,hl/2,.07,wl*.5,hl+.02,.055,pv,0,0,.012);for(var k=0;k<13;k++)S1(px,.12+k*(hl-.22)/12,.1,wl*.5-.12,.05,.035,pv2,0,0,.008)});
      fin.push(lato?[x+.06,z,1,wl]:[x,z+.06,0,wl])}
    var H=3.02;
    if(!A){var W=Math.min(w-.3,Math.max(5.2,Math.min(9.6,w*.9))),xc=S.forma==='davanti'?0:-w*.02,zf=-d/2-.3;
      G.scatola(xc,H/2,(zf+zd+.05)/2,W,H,zf-zd-.05,in0,7,0,.03);G.scatola(xc,.16,(zf+zd)/2+.03,W+.06,.32,zf-zd,in1,7,0,.02);
      var n=W>6.8?2:1,pw=1.36;if(S.forma==='davanti'){var xv=-w*.1;G.scatola(xv,1.08,zf+.03,1.12,2.16,.08,tel,0,0,.012);G.scatola(xv,1.06,zf+.07,.94,2.06,.06,leg,6,0,.01);G.scatola(xv,1.72,zf+.105,.5,.42,.02,ve,8,.9,.004);G.scatola(xv+.36,1.02,zf+.13,.04,.18,.05,lin('#c9a24a'),5,0,.01);fin.push([xv,zf+.06,0,.7]);[-1,1].forEach(function(s){var x=xv+s*2.55;if(Math.abs(x-xc)<W/2-1.35)porta(x,.95,zf,0,1.15,1.25,.9,true)});G.scatola(xv,2.55,zf+.5,1.9,.09,1.05,leg,6,0,.02)}
      else for(var k=0;k<n;k++)porta(xc+(n===1?-W*.18:(k?1:-1)*W*.245),.05,zf,0,pw,2.2,1,true);
      if(S.forma!=='davanti'){G.scatola(xc,2.1,zf+.07,.12,.26,.12,ve,0,0,.02);G.scatola(xc,2.02,zf+.09,.09,.12,.09,lin('#fff1d0'),0,1.6,.02)}
      falda(G,xc-W/2-.24,xc+W/2+.24,zf+.42,H-.04,zd+.02,H+.6,co,0);
      G.scatola(xc,H-.11,zf+.35,W+.42,.1,.1,leg,6,0,.02);
      /* marciapiede a lastre */
      var nl=Math.round(W/1.1);for(k=0;k<nl;k++)G.scatola(xc-W/2+(k+.5)*W/nl,.0,-d/2+.2,W/nl-.035,.09,.92,k%2?las:lin('#d9d2c4'),7,0,.012)}
    else{var c=casa(),cw=c.x1-c.x0-.12,cd=c.z1-c.z0-.12,cx=c.x0+cw/2,cz1=c.z0+cd/2,x1=c.x0+cw,z1=c.z0+cd;
      G.scatola(cx,H/2,cz1,cw,H,cd,in0,7,0,.03);G.scatola(cx,.16,cz1,cw+.07,.32,cd+.07,in1,7,0,.02);
      porta(c.x0+cw*.5,.05,z1,0,Math.min(1.36,cw*.36),2.2,1,cw>2.9);porta(x1,cd>2.4?.05:.95,c.z0+cd*.5,1,Math.min(1.2,cd*.38),cd>2.4?2.2:1.2,1,cd>2.6);
      falda(G,c.x0,x1+.42,z1+.42,H-.04,c.z0,H+.85,co,1,c.z0);falda(G,c.z0,z1+.42,x1+.42,H-.04,c.x0,H+.85,co2,2,c.x0);G.tubo([v(x1+.43,H+.03,z1+.43),v((x1+.42+c.x0)/2,H+.03+.445,(z1+.42+c.z0)/2),v(c.x0,H+.93,c.z0)],[.11,.11,.11],9,co,co2,2,{seg:22,nodi:5});
      var a1=Math.round(cw/1.05);for(k=0;k<a1;k++)G.scatola(c.x0+(k+.5)*cw/a1,0,c.z1+.3,cw/a1-.035,.09,.84,k%2?las:lin('#d9d2c4'),7,0,.012);var a2=Math.round((cd+.84)/1.05);for(k=0;k<a2;k++)G.scatola(c.x1+.3,0,c.z0+(k+.5)*(cd+.84)/a2,.84,.09,(cd+.84)/a2-.035,k%2?lin('#d9d2c4'):las,7,0,.012)}
    if(S.forma==='davanti'){var y=via(),np=Math.round((d-.7)/.78);for(k=0;k<np;k++)G.scatola((y.x0+y.x1)/2,.0,-d/2+.82+(k+.5)*(d-.86)/np,1.2,.1,(d-.86)/np-.16,k%2?las:lin('#d9d2c4'),7,0,.014)}
    vasca.geometry.dispose();vasca.geometry=G.geo();
    terra.scale.set(w,pd,1);terra.position.set(0,0,cz);
    var c1=casa(),y1=via();uT0.uCasa.value.set(c1?c1.x0:-99,c1?c1.z0:-99,c1?c1.x1+.7:-99,c1?c1.z1+.7:-99);uT0.uVia.value.set(y1?y1.x0:99,0,y1?y1.x1:99,0);
    for(k=0;k<3;k++){var f=fin[k];uT0.uFin.value[k].set(f?f[0]:0,f?f[1]:0,f?f[2]:0,f?f[3]:0)}
    /* i metri */
    var fh=hh*.62;sMet.scale.set(w,fh,1);sMet.position.set(0,yc+hh*.02,d/2+b+.004);incidi(tm,sMet,w,fh);sLat.scale.set(d,fh,1);sLat.rotation.y=PI/2;sLat.position.set(w/2+b+.004,yc+hh*.02,0);incidi(tl,sLat,d,fh);
    om.scale.set(L*2.4,L*2.4,1);om.position.set(0,-fondo-.01,cz);mOm.uniforms.b.value.set(w/2+b,pd/2+b,cz,L);
    irrigatori();piante.forEach(posa);sporco=true}
  /* una falda di tetto con lo spessore: tipo 0 e 1 lungo x, 2 lungo z; taglio = displuvio verso l'angolo */
  function falda(G,a0,a1,b0,y0,b1,y1,col,tipo,vert){var gr=.09,tr=tipo>0;function p(a,b,y){return tipo===2?v(b,y,a):v(a,y,b)}
    var A=p(a0,b0,y0),B=p(a1,b0,y0),Cc=tr?null:p(a1,b1,y1),D=p(a0,b1,y1),n=(tipo===2?v(1,0,0):v(0,0,1)).multiplyScalar(y1-y0).add(v(0,Math.abs(b0-b1),0)).normalize(),base=G.P.length/3,up=n.clone().multiplyScalar(gr);
    function tri(q,nn,c,m){var b=G.P.length/3;q.forEach(function(x){G.punto(x,nn,c,m,0,0)});for(var i=1;i<q.length-1;i++)G.I.push(b,b+i,b+i+1)}
    var su=tr?[A,B,D]:[A,B,Cc,D];if(tipo===2)su=[A,D,B];su=su.map(function(x){return x.clone().add(up)});tri(su,n,col,9);
    var g=tipo===2?v(1,0,0):v(0,0,1),A2=A.clone().add(up),B2=B.clone().add(up);tri(tipo===2?[B,A,A2,B2]:[A,B,B2,A2],g,col.map(function(x){return x*.7}),9);
    if(!tr){tri([B,Cc,Cc.clone().add(up),B2],v(1,0,0),col.map(function(x){return x*.75}),9);tri([D,A,A2,D.clone().add(up)],v(-1,0,0),col.map(function(x){return x*.75}),9)}}

  /* ---------------- le piante messe */
  function posa(p){var q=vicino(p.u*S.w,p.v*S.d,.32,S.forma==='angolo'?Math.min(1.5,.32+p.o.s.h*.3*p.o.sc):Math.max(.75,p.o.s.h*.24*p.o.sc));p.x=q[0];p.z=q[1];p.o.g.position.set(p.x,p.su||0,p.z);
    if(p.o.s.dritta){var dx=Math.min(Math.abs(p.x+S.w/2),Math.abs(p.x-S.w/2)),dz=Math.min(Math.abs(p.z+S.d/2),Math.abs(p.z-S.d/2));p.o.g.rotation.y=dx<dz?PI/2:0}else p.o.g.rotation.y=p.rot;p.o.applica();sporco=true}
  function terreni(){for(var i=0;i<NP;i++){var p=piante[i],q=uT0.uPl.value[i],l=uT0.uLuci.value[i];if(!p){q.set(0,0,0,0);l.set(0,0,1,0);continue}var c=p.o.cr*(p.via?0:1),s=p.o.sc;q.set(p.x,p.z,p.o.s.prato*mix(.55,1,s),sat(c));l.set(p.x+.42*p.o.mats[0].uniforms.uFaro.value.x,p.z+.82*p.o.mats[0].uniforms.uFaro.value.x,1.5/(s*s*(.5+p.o.s.luce*.5)),1.15*sat(c)*(.6+.5*p.o.s.luce))}}
  function aggiungi(k,u,w,t,subito){if(piante.length>=NP)return null;var o=P.Pianta(k,piante.length*1.7+.3),p={k:k,u:u,v:w,o:o,t:t===undefined?.8:t,rot:(piante.length*2.1)%6.28,cr:subito||RM?1:0,tieni:false};o.sc=taglia(p.t);o.cr=p.cr;o.mese(S.meseV);sc.add(o.g);piante.push(p);posa(p);terreni();if(on.cambio)on.cambio();return p}
  function taglia(t){return mix(.5,1,sat(t))}
  function togli(p){if(p.via)return;p.via=true;if(RM){fine(p)}else p.fuori=1;if(on.cambio)on.cambio()}
  function fine(p){var i=piante.indexOf(p);if(i>=0)piante.splice(i,1);sc.remove(p.o.g);p.o.mats.forEach(function(m){m.dispose();if(m.ombra)m.ombra.dispose()});sporco=true}

  /* ---------------- pulviscolo: foglie che cadono, neve, lucciole, acqua */
  var NG=240,gp=new T.BufferGeometry(),gP=new Float32Array(NG*3),gC=new Float32Array(NG*4),gS=new Float32Array(NG),gr=[];for(i=0;i<NG;i++)gr.push({v:0});
  gp.setAttribute('position',new T.BufferAttribute(gP,3));gp.setAttribute('aCol',new T.BufferAttribute(gC,4));gp.setAttribute('aS',new T.BufferAttribute(gS,1));
  var mG=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uPx:{value:1}},vertexShader:'attribute vec4 aCol;attribute float aS;uniform float uPx;varying vec4 c;void main(){c=aCol;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=aS*uPx/-m.z;}',fragmentShader:'varying vec4 c;void main(){vec2 q=gl_PointCoord*2.-1.;float d=length(q),a=1.-smoothstep(.55,1.,d);if(c.a>1.)a=pow(max(0.,1.-d),2.2);gl_FragColor=vec4(c.rgb,a*min(c.a,1.));if(gl_FragColor.a<.01)discard;}'});
  var gran=new T.Points(gp,mG);gran.frustumCulled=false;sc.add(gran);var pros=0;
  function granello(o){var g=gr[pros];pros=(pros+1)%NG;for(var k in o)g[k]=o[k];g.v=1;g.e=0}
  function polvere(dt,t){var W=S.w/2,D=S.d/2;
    if(!RM){var m=S.meseV,cade=S.dm>.02&&m>10&&m<11.4;if(cade)piante.forEach(function(p){if(p.o.s.caduche&&Math.random()<dt*26){var c=P.chiave(p.o.s.pal[0],m),k=.4+.6*Math.random();granello({x:p.x+(Math.random()-.5)*2*p.o.sc,y:p.o.s.h*p.o.sc*(.5+.4*Math.random()),z:p.z+(Math.random()-.5)*2*p.o.sc,vx:.25,vy:-.75,vz:.12,o:Math.random()*6,s:.13,c:[Math.pow(mix(c[0],c[3],k),.45),Math.pow(mix(c[1],c[4],k),.45),Math.pow(mix(c[2],c[5],k),.45)],a:1,T:3.2,q:1})}});
      if(C.uNeve.value>.25&&Math.random()<dt*34*C.uNeve.value)granello({x:(Math.random()-.5)*S.w*1.05,y:4.6*S.L/9,z:(Math.random()-.5)*S.d*1.05,vx:.12,vy:-.9*S.L/9,vz:.05,o:Math.random()*6,s:.085*S.L/9,c:[.95,.97,1],a:.9,T:6,q:2});
      if(S.seraV>.6&&m>5&&m<6.6&&Math.random()<dt*9)granello({x:(Math.random()-.5)*S.w*.9,y:.3+1.3*Math.random(),z:(Math.random()-.5)*S.d*.9,vx:(Math.random()-.5)*.4,vy:.05,vz:(Math.random()-.5)*.4,o:Math.random()*6,s:.34*S.L/9,c:[.86,1,.42],a:1.5,T:2.6,q:3});
    }
    for(var i=0;i<NG;i++){var g=gr[i];if(!g.v){gS[i]=0;continue}g.e+=dt;if(g.q===4)g.vy-=5.4*dt;g.x+=(g.vx+(g.q<4?Math.sin(t*2.4+g.o)*.45:0))*dt;g.y+=g.vy*dt;g.z+=(g.vz+(g.q<4?Math.cos(t*1.9+g.o)*.3:0))*dt;if(g.y<.04){g.y=.04;if(g.q>1)g.e=Math.max(g.e,g.T-.05);else{g.vx=g.vz=0;g.vy=0}}var k=g.e/g.T;if(k>=1){g.v=0;gS[i]=0;continue}
      gP[i*3]=g.x;gP[i*3+1]=g.y;gP[i*3+2]=g.z;gC[i*4]=g.c[0];gC[i*4+1]=g.c[1];gC[i*4+2]=g.c[2];gC[i*4+3]=(g.q===3?1.001+.0:0)+(g.q===3?0:g.a*sat((1-k)*4)*sat(k*8));gS[i]=g.q===3?g.s*Math.sin(k*PI)*(.6+.4*Math.sin(t*9+g.o)):g.s*(g.q===1?.6+.4*Math.abs(Math.sin(t*5+g.o)):1)}
    gp.attributes.position.needsUpdate=gp.attributes.aCol.needsUpdate=gp.attributes.aS.needsUpdate=true;mG.uniforms.uPx.value=cv.height/(2*Math.tan(cam.fov*PI/360));mOm.uniforms.r.value.set(cv.width,cv.height)}

  /* irrigazione: getti a ventaglio, curvi perche' l'irrigatore gira mentre l'acqua vola */
  var gA=new T.BufferGeometry(),aa=[],ab=[],ai=[],NS=26;for(var ir=0;ir<4;ir++)for(var ge=0;ge<7;ge++){var b0=aa.length/3;for(j=0;j<=NS;j++)for(var la=0;la<2;la++){aa.push(j/NS,la*2-1,ge);ab.push(ir,(ge*37%11)/11)}for(j=0;j<NS;j++){var o0=b0+j*2;ai.push(o0,o0+1,o0+3,o0,o0+3,o0+2)}}
  gA.setAttribute('position',new T.Float32BufferAttribute(aa,3));gA.setAttribute('aI',new T.Float32BufferAttribute(ab,2));gA.setIndex(ai);
  var mAc=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{uT:C.uT,uNotte:C.uNotte,uL:uT0.uL,uIr:{value:[new T.Vector4(),new T.Vector4(),new T.Vector4(),new T.Vector4()]},uF:{value:0}},
    vertexShader:'attribute vec2 aI;uniform float uT,uL,uF;uniform vec4 uIr[4];varying float t,z,q;vec3 g(float s,vec4 o){float v=1.55*sqrt(uL)*(.62+.075*position.z)*uF,T=1.12*sqrt(uL),e=s*T,a=o.z+sin((uT-e*.55)*1.1+o.x)*o.w+position.z*.045;return vec3(o.x+cos(a)*v*e*1.55,.1+(2.75*sqrt(uL)*uF*e-2.45*e*e),o.y+sin(a)*v*e*1.55);}void main(){vec4 o=aI.x<.5?uIr[0]:aI.x<1.5?uIr[1]:aI.x<2.5?uIr[2]:uIr[3];t=position.x;q=aI.y;z=position.y;vec3 a=(viewMatrix*vec4(g(t,o),1.)).xyz,b=(viewMatrix*vec4(g(t+.03,o),1.)).xyz,d=normalize(b-a+vec3(1e-5));vec3 n=normalize(cross(d,vec3(0.,0.,1.)));gl_Position=projectionMatrix*vec4(a+n*position.y*(.012+.03*t)*uL,1.);if(uF<.02||o.w==0.)gl_Position=vec4(2.,2.,2.,1.);}',
    fragmentShader:'uniform float uT,uNotte,uF;varying float t,z,q;float h(float x){return fract(sin(x*91.7)*4375.5);}void main(){float x=t*17.-uT*13.+q*40.,i=floor(x),f=fract(x),k=mix(h(i),h(i+1.),f*f*(3.-2.*f));float a=(1.-z*z)*mix(.95,smoothstep(.35,.8,k),smoothstep(.12,.75,t))*(1.-smoothstep(.86,1.,t))*smoothstep(0.,.04,t)*uF;gl_FragColor=vec4(mix(vec3(.93,.98,1.),vec3(1.,.93,.8),uNotte*.6),a*.82);}'}),acq=new T.Mesh(gA,mAc);acq.frustumCulled=false;acq.renderOrder=5;sc.add(acq);
  function irrigatori(){var W=S.w/2-.28,D=S.d/2-.28,u=mAc.uniforms.uIr.value;u[0].set(-W,D,-.78,.62);u[1].set(W,D,-2.36,.62);u[2].set(W,-D+(S.forma==='angolo'?0:.7),2.36,.62);if(S.forma==='angolo')u[3].set(0,0,0,0);else u[3].set(-W,-D+.7,.78,.62)}

  /* i faretti: un puntino acceso ai piedi di ogni pianta */
  var gf=new T.BufferGeometry(),fP=new Float32Array(NP*3),fA=new Float32Array(NP);gf.setAttribute('position',new T.BufferAttribute(fP,3));gf.setAttribute('aA',new T.BufferAttribute(fA,1));
  var mf=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uPx:mG.uniforms.uPx,uNotte:C.uNotte,uL:uT0.uL},vertexShader:'attribute float aA;uniform float uPx,uNotte,uL;varying float a;void main(){a=aA*uNotte;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=.62*uL*uPx/-m.z*step(.01,a);}',fragmentShader:'varying float a;void main(){float d=length(gl_PointCoord*2.-1.);float g=pow(max(0.,1.-d),2.6);gl_FragColor=vec4(1.,.86,.6,min(1.,g*1.5+smoothstep(.2,.1,d))*a);}'});
  var far=new T.Points(gf,mf);far.frustumCulled=false;sc.add(far);

  /* ---------------- stagione e luce */
  var ERBA=P.colori([[0,'#6d7a44','#98a062'],[2.4,'#6b8a3c','#9cb458'],[4,'#43902c','#8cc944'],[6.5,'#4b8f2e','#9ac94a'],[8,'#518c31','#9bc04b'],[10,'#4c8a2f','#8fbd4a'],[11.5,'#5b7d38','#90a656']]);
  var NEVE=[[0,.42],[.45,.82],[1,.5],[1.5,0],[11.5,0]];
  function stagione(){var m=S.meseV,n=S.seraV;sole(m);var e=P.chiave(ERBA,m);uT0.uErba0.value.set(e[0],e[1],e[2]);uT0.uErba1.value.set(e[3],e[4],e[5]);C.uNeve.value=P.chiave(NEVE,m);if(C.uNeve.value<.06)gr.forEach(function(g){if(g.q===2&&g.v)g.T=Math.min(g.T,g.e+.35)});
    var fr=liscio(2.5,5.5,Math.abs(((m+6)%12)-6)<0?0:Math.min(m,12-m)),k=1-n;                        // d'inverno la luce e' piu' fredda
    C.uSoleC.value.set(mix(.085,mix(2.1,2.22,fr),k),mix(.115,mix(1.92,1.94,fr),k),mix(.2,mix(1.66,1.44,fr),k));C.uCielo.value.set(mix(.03,.36,k),mix(.052,.46,k),mix(.088,.56,k));C.uTerra.value.set(mix(.012,.22,k),mix(.018,.2,k),mix(.02,.12,k));C.uNotte.value=n;
    piante.forEach(function(p){p.o.mese(m);p.o.applica()});sporco=true;if(on.luce)on.luce(n,m)}

  /* ---------------- inquadratura: la vasca intera, sempre */
  var cm={d:30,x:0,y:0,z:0,p:.5,vero:false},tmp=new V();function V(){this.a=new T.Vector3()}
  function punti(){var o=[],w=S.w/2+S.b,z0=S.cz-S.pd/2-S.b,z1=S.d/2+S.b,H=S.forma==='angolo'?4.2:4.05;[[-w,z0],[w,z0],[-w,z1],[w,z1]].forEach(function(q){o.push([q[0],-S.fondo,q[1]],[q[0],S.alto,q[1]])});if(S.vista!=='pianta'){o.push([-S.w*.44,H,z0+S.b],[S.forma==='angolo'?0:S.w*.44,H,z0+S.b]);piante.forEach(function(p){if(p.via)return;var h=p.o.s.h*p.o.sc,r=p.o.s.h*.36*p.o.sc;o.push([p.x-r,h*.8,p.z],[p.x+r,h*.8,p.z],[p.x,h*1.02,p.z])})}else{o.push([-S.w*.46,3.5,z0+S.b],[S.forma==='angolo'?0:S.w*.46,3.5,z0+S.b]);piante.forEach(function(p){if(!p.via)o.push([p.x,p.o.s.h*p.o.sc,p.z])})}return o}
  function inquadra(asp,m){m=m||{};var pi=S.vista==='pianta'?1.33:.53,ya=S.vista==='pianta'?0:S.yawV,o=punti(),f=Math.tan(cam.fov*PI/360),pl=S.vista==='pianta',mx=m.x||(pl?.93:.965),su=m.su||(pl?.95:.97),giu=m.giu||(pl?.86:.95);
    var cp=Math.cos(pi),sp=Math.sin(pi),cy=Math.cos(ya),sy=Math.sin(ya),lo=1,hi=400,best;
    function prova(D){var x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(var i=0;i<o.length;i++){var X=o[i][0]-0,Y=o[i][1],Z=o[i][2]-S.cz,xr=X*cy-Z*sy,zr=X*sy+Z*cy,yv=Y*cp-zr*sp,dv=D-(Y*sp+zr*cp);if(dv<.5)return null;var a=xr/dv/f/asp,b=yv/dv/f;x0=Math.min(x0,a);x1=Math.max(x1,a);y0=Math.min(y0,b);y1=Math.max(y1,b)}return[x0,x1,y0,y1]}
    for(var k=0;k<26;k++){var D=(lo+hi)/2,r=prova(D);if(!r||r[1]-r[0]>2*mx||r[3]-r[2]>su+giu)lo=D;else{hi=D;best=r}}
    best=best||[-1,1,-1,1];return{D:hi,p:pi,ya:ya,ox:-(best[0]+best[1])/2,oy:-((best[2]+giu)+(best[3]-su))/2}}
  function mettiCam(q){var cp=Math.cos(q.p),sp=Math.sin(q.p);cam.position.set(Math.sin(q.ya)*cp*q.D,sp*q.D,S.cz+Math.cos(q.ya)*cp*q.D);cam.lookAt(0,0,S.cz);cam.near=Math.max(.5,q.D-40);cam.far=q.D+60;cam.updateProjectionMatrix();cam.projectionMatrix.elements[8]-=q.ox;cam.projectionMatrix.elements[9]-=q.oy;cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()}
  var qv=null;
  function ombre(){var L=S.L*.86;su.position.copy(C.uSole.value).multiplyScalar(60).add(v(0,0,S.cz));su.target.position.set(0,0,S.cz);var c=su.shadow.camera;if(c._L!==L){c._L=L;c.left=c.bottom=-L;c.right=c.top=L;c.near=20;c.far=110;c.updateProjectionMatrix()}ren.shadowMap.needsUpdate=true}

  /* ---------------- ogni fotogramma */
  var pt=0,cont=0,vel=0,lento=0,somma=0,quanti=0,fisso=RM||/[?&]nointro/.test(location.search);
  /* si misura a piante pronte, due finestre lente di fila prima di abbassare */
  function misuraTempo(d){if(fisso||!S.pronto||lento>2||d<=0||d>1.5)return;somma+=d;if(++quanti<12||somma<1.5)return;if(somma/quanti>.036){if(S.avviso){S.avviso=0;lento++;ren.setPixelRatio(Math.max(1,ren.getPixelRatio()*.78))}else S.avviso=1}else S.avviso=0;somma=quanti=0}
  U3.frame(function(t){misuraTempo(t-pt);var vero=Math.min(.7,Math.max(0,t-pt)),dt=Math.min(.09,Math.max(.001,t-pt));pt=t;C.uT.value=RM?0:t;C.uVento.value=RM?0:1;
    var a=S.meseV;if(RM)S.meseV=S.mese;else{var dif=S.mese-S.meseV;S.meseV+=dif*(1-Math.exp(-dt*9));if(Math.abs(dif)<.002)S.meseV=S.mese}
    S.dm=(S.meseV-a)/dt;var b=S.seraV;if(RM)S.seraV=S.sera;else{S.seraV+=(S.sera-S.seraV)*(1-Math.exp(-dt*3.2));if(Math.abs(S.sera-S.seraV)<.003)S.seraV=S.sera}
    if(a!==S.meseV||b!==S.seraV||S.primo!==1){S.primo=1;stagione()}
    if(!tr.gira&&Math.abs(vel)>.01){S.yaw+=vel*dt;vel*=Math.exp(-dt*4)}S.yaw=U.clamp(S.yaw,-1.02,1.02);S.yawV+=((S.yaw)+(RM||tr.gira||S.fermo?0:Math.sin(t*.32)*.022)-S.yawV)*(RM?1:1-Math.exp(-dt*12));
    for(var i=piante.length-1;i>=0;i--){var p=piante[i],o=p.o,mosso=false;if(p.attesa)continue;if(p.via){p.fuori-=dt*4.2;o.cr=Math.max(0,p.fuori);o.applica();mosso=true;if(p.fuori<=0){fine(p);continue}}
      else{if(p.tieni){p.t=Math.min(1,p.t+vero/2.4);o.sc+=(taglia(p.t)-o.sc)*(1-Math.exp(-dt*14));mosso=true;if(on.cresce)on.cresce(p)}else if(Math.abs(taglia(p.t)-o.sc)>.001){o.sc+=(taglia(p.t)-o.sc)*(1-Math.exp(-dt*8));mosso=true}
        if(o.cr<1){o.cr=Math.min(1,o.cr+Math.min(vero,.2)/(p.tieni?1.5:1.15));mosso=true}var su1=p.alza?.34:0;if(Math.abs((p.su||0)-su1)>.002){p.su=(p.su||0)+(su1-(p.su||0))*(1-Math.exp(-dt*16));o.g.position.y=p.su;mosso=true}
        if(mosso)o.applica()}if(mosso)sporco=true}
    var im=uT0.uImp.value;if(S.segno){S.segno.t-=dt;im.x=S.segno.x;im.y=S.segno.z;im.z=1.25*S.L/9;im.w=sat(S.segno.t*1.6);if(S.segno.t<=0||RM)S.segno=null}else im.w+=((S.impronta?1:0)-im.w)*(RM?1:1-Math.exp(-dt*7));if(S.impronta){im.x=S.impronta[0]*S.w;im.y=S.impronta[1]*S.d;im.z=1.12*S.L/9}
    if(S.acqua>0)S.acqua-=dt;mAc.uniforms.uF.value+=((S.acqua>0?1:0)-mAc.uniforms.uF.value)*(1-Math.exp(-dt*(S.acqua>0?2.6:4)));acq.visible=mAc.uniforms.uF.value>.02;uT0.uBagna.value+=((S.acqua>0?1:0)-uT0.uBagna.value)*(1-Math.exp(-dt*(S.acqua>0?.8:.22)));
    terreni();for(i=0;i<NP;i++){var l=uT0.uLuci.value[i];fP[i*3]=l.x;fP[i*3+1]=.07;fP[i*3+2]=l.y;fA[i]=piante[i]?sat(piante[i].o.cr*1.5-.5):0}gf.attributes.position.needsUpdate=gf.attributes.aA.needsUpdate=true;
    polvere(dt,t);
    var q=inquadra(cv.clientWidth/cv.clientHeight);if(!qv||RM)qv=q;else{var e=1-Math.exp(-dt*7);qv.D+=(q.D-qv.D)*e;qv.p+=(q.p-qv.p)*e;qv.ya+=(q.ya-qv.ya)*(1-Math.exp(-dt*24));qv.ox+=(q.ox-qv.ox)*e;qv.oy+=(q.oy-qv.oy)*e}mettiCam(qv);
    if(sporco||(!RM&&++cont%(4+4*lento)===0)){ombre();sporco=false}
    if(on.quadro)on.quadro(t)});
  function vivo(){sporco=true;if(RM)requestAnimationFrame(U3.render)}
  function tenuto(){if(!RM||!tr.giu)return;U3.render();requestAnimationFrame(tenuto)}

  /* ---------------- il pollice */
  var tr={},ray=new T.Raycaster(),pia=new T.Plane(v(0,1,0),0),ndc=new T.Vector2(),hit=v(0,0,0);
  function aTerra(e){var r=cv.getBoundingClientRect();ndc.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);cam.updateMatrixWorld();ray.setFromCamera(ndc,cam);return ray.ray.intersectPlane(pia,hit)?[hit.x,hit.z]:null}
  function schermo(x,y,z){var a=v(x,y,z);cam.updateMatrixWorld();a.project(cam);var r=cv.getBoundingClientRect();return[(a.x*.5+.5)*r.width,(-a.y*.5+.5)*r.height]}
  function sotto(e){var r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,b=null,bd=1e9;piante.forEach(function(p){if(p.via)return;var h=p.o.s.h*p.o.sc,a=schermo(p.x,0,p.z),c=schermo(p.x,h*.78,p.z),dx=c[0]-a[0],dy=c[1]-a[1],k=U.clamp(((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1),0,1),d=Math.hypot(x-a[0]-dx*k,y-a[1]-dy*k),lim=Math.max(15,Math.abs(schermo(p.x+p.o.s.h*.17*p.o.sc,0,p.z)[0]-a[0])*(.5+.9*k));if(d<lim&&d-k*6<bd){bd=d-k*6;b=p}});return b}
  function semina(e,quanto){var q=aTerra(e);if(!q)return null;var x=q[0],z=q[1];if(Math.abs(x)>S.w/2+.35||z>S.d/2+.35||z<-S.d/2-.2)return null;if(!dentro(x,z,.05)){var n=vicino(x,z,.4);if(Math.hypot(n[0]-x,n[1]-z)>1.1)return null;x=n[0];z=n[1]}
    if(piante.filter(function(p){return !p.via}).length>=NP-1){if(on.piena)on.piena();return null}S.impronta=null;S.segno={x:x,z:z,t:1.35};return aggiungi(S.scelta,x/S.w,z/S.d,quanto)}
  function vib(n){try{navigator.vibrate&&navigator.vibrate(n)}catch(x){}}
  cv.addEventListener('pointerdown',function(e){if(e.button||tr.giu)return;try{cv.setPointerCapture(e.pointerId)}catch(x){}if(on.tocco)on.tocco();tr={x:e.clientX,y:e.clientY,id:e.pointerId,t:performance.now(),yaw:S.yaw,giu:true};vel=0;var p=S.vista==='foto'?null:sotto(e);tr.p=p;tr.att=setTimeout(function(){if(!tr.giu||tr.gira||tr.muove)return;
      if(tr.p){tr.p.tieni=true;tr.cresciuta=true;vib(8);if(on.cresce)on.cresce(tr.p)}else{var n=semina(e,0);if(n){n.tieni=true;tr.p=n;tr.nuova=true;tr.cresciuta=true;vib(12)}}vivo();tenuto()},p?300:150)});
  addEventListener('pointermove',function(e){if(!tr.giu||e.pointerId!==tr.id)return;var dx=e.clientX-tr.x,dy=e.clientY-tr.y,d=Math.hypot(dx,dy);
    if(!tr.gira&&!tr.muove){if(d<(tr.cresciuta?16:9))return;clearTimeout(tr.att);if(e.pointerType==='touch'&&!tr.cresciuta&&Math.abs(dy)>Math.abs(dx)*1.15&&performance.now()-tr.t<(tr.p?170:1e9)){tr={};S.fermo=false;return}if(tr.p){tr.muove=true;tr.p.tieni=false;tr.p.alza=true;S.fermo=true;if(on.sposta)on.sposta(tr.p)}else{tr.gira=true;tr.x=e.clientX;tr.yaw=S.yaw;tr.px=e.clientX;tr.pt=performance.now()}}
    if(tr.gira){S.yaw=U.clamp(tr.yaw-(e.clientX-tr.x)/cv.clientWidth*2.1,-1.02,1.02);var n=performance.now();vel=-(e.clientX-tr.px)/cv.clientWidth*2.1/Math.max(.008,(n-tr.pt)/1000)*.6;tr.px=e.clientX;tr.pt=n;vivo()}
    if(tr.muove){var q=aTerra(e);if(q){var fuori=Math.abs(q[0])>S.w/2+.55||q[1]>S.d/2+.6||q[1]<-S.d/2-1.2;tr.fuori=fuori;var k=vicino(q[0],q[1],.32);tr.p.u=k[0]/S.w;tr.p.v=k[1]/S.d;posa(tr.p);if(on.sposta)on.sposta(tr.p,fuori);vivo()}}});
  function su2(e){if(!tr.giu||e.pointerId!==tr.id)return;clearTimeout(tr.att);var o=tr;tr={};S.fermo=false;if(o.p){o.p.tieni=false;o.p.alza=false}
    if(e.type==='pointercancel'){if(o.nuova&&performance.now()-o.t<420){togli(o.p)}vivo();return}
    if(o.muove){if(o.fuori)togli(o.p);if(on.lascia)on.lascia(o.fuori?null:o.p);if(on.cambio)on.cambio()}
    else if(o.gira){}
    else if(o.cresciuta){if(o.nuova&&o.p.t<.5)o.p.t=.62;if(on.lascia)on.lascia(o.p);if(on.cambio)on.cambio()}
    else if(o.p){if(on.tocca)on.tocca(o.p)}
    else{var n=semina({clientX:o.x,clientY:o.y},S.scelta==='ulivo'?1:.85);if(n){vib(10);if(on.lascia)on.lascia(n)}else if(on.tocca)on.tocca(null)}vivo()}
  addEventListener('pointerup',su2);addEventListener('pointercancel',su2);
  /* mentre si pianta o si sposta, la pagina non scorre */
  cv.addEventListener('touchmove',function(e){if((tr.cresciuta||tr.muove||tr.gira||(tr.p&&performance.now()-tr.t>140))&&e.cancelable)e.preventDefault()},{passive:false});
  cv.addEventListener('contextmenu',function(e){e.preventDefault()});

  costruisci();stagione();
  return{S:S,piante:piante,aggiungi:aggiungi,togli:togli,vivo:vivo,
    misura:function(w,d,f,s){S.w=w;S.d=d;S.forma=f||S.forma;S.sotto=s||S.sotto;costruisci();vivo()},
    mese:function(m,subito){S.mese=m;if(subito){S.meseV=m;stagione()}vivo()},
    sera:function(b,subito){S.sera=b?1:0;if(subito){S.seraV=S.sera;stagione()}vivo()},
    acqua:function(){S.acqua=RM?0:6.5;vivo()},
    scegli:function(k){S.scelta=k},impronta:function(q){S.impronta=q;vivo()},vista:function(x){S.vista=x;vivo()},gira:function(y){S.yaw=y;vivo()},bagnato:function(){return S.acqua>0},
    dove:function(p,h){return schermo(p.x,h===undefined?p.o.s.h*p.o.sc:h,p.z)},punto:function(u,w,h){return schermo(u*S.w,h||0,w*S.d)},
    foto:function(W,H,mar,sera){var sv=S.seraV;if(sera!==undefined){S.seraV=sera?1:0;stagione()}var w=cv.clientWidth,h=cv.clientHeight,c=document.createElement('canvas');c.width=W;c.height=H;var pr=ren.getPixelRatio();ren.setPixelRatio(1);ren.setSize(W,H,false);cam.aspect=W/H;piante.forEach(function(p){if(!p.via){p.attesa=false;p.o.cr=1;p.o.sc=taglia(p.t);p.o.applica()}});terreni();var iw=uT0.uImp.value.w;uT0.uImp.value.w=0;var q=inquadra(W/H,mar);mettiCam(q);mG.uniforms.uPx.value=H/(2*Math.tan(cam.fov*PI/360));mOm.uniforms.r.value.set(W,H);ombre();ren.render(sc,cam);c.getContext('2d').drawImage(cv,0,0);uT0.uImp.value.w=iw;ren.setPixelRatio(pr);ren.setSize(w,h,false);cam.aspect=w/h;if(sera!==undefined){S.seraV=sv;stagione()}mettiCam(qv);U3.render();return c},
    render:U3.render,
    dormi:function(b){cv.style.display=b?'none':''},prepara:function(L){var i=0,f=window.requestIdleCallback?function(g){requestIdleCallback(g,{timeout:700})}:function(g){setTimeout(g,60)};(function g(){if(i<L.length){P.geo(L[i++]);f(g)}else S.pronto=true})()}}};
})();
