/* Terra dei Bisonti · la scena: cielo, Trasimeno, valle, erba secca, bisonte, fiato.
   Il bisonte è un disegno fatto pelo per pelo, in pose separate (bruca.webp, testa.webp, guarda.webp).
   Misure in metri intorno al bisonte; la camera è a D metri da lui.
   Senza WebGL la stessa scena esce in 2D, ferma nel vento ma con lo stesso gioco. */
window.SCENA=function(cv,o){
'use strict';
var K=U.clamp,L=U.lerp,RM=U.reduce,gl=null,v2=false,g=null;
function ap(n){try{return cv.getContext(n,{alpha:false,antialias:false,depth:false,stencil:false,powerPreference:'high-performance'})}catch(e){return null}}
if(!/[?&]piatto/.test(location.search)){gl=ap('webgl2');v2=!!gl;if(!gl)gl=ap('webgl')}
if(!gl){g=cv.getContext('2d');document.documentElement.classList.add('nogl')}

/* stato: lo muove la pagina */
var S={D:22,q:0,testa:0,vicino:0,coltre:0,ora:[1,0,0],meta:[1,0,0],fiato:1,bruca:1,fumo:0,pronto:false,gl:!!gl,t:0};
var D0=22,D1=7.6,HC=1.32,W=0,H=0,dpr=1,tel=true,Z={},T={},NF=14,CG=7;
var RB=[-1.30,.95,2.55,1.97],RU=[-1.30,.97,1.60,1.87],RH=[-1.30,.95,1.15,1.97],TERRA=-.97;     // riquadri in metri: x, y in alto, larghezza, altezza
var NG=[[-.968,-.906],[-.898,-.915]],NU=o.narici||[[-.922,-.068],[-.805,-.074]];

/* ---- colori del cielo in tre momenti: alba, giorno, notte ---- */
var PAL={
 A:[[.765,.785,.745],[.420,.600,.720],[.030,.045,.085]],B:[[.880,.855,.735],[.610,.745,.800],[.060,.088,.150]],C:[[.960,.885,.690],[.855,.890,.855],[.140,.180,.250]],
 G:[[.34,.225,.070],[.10,.09,.06],[.17,.21,.29]],M:[[.765,.728,.592],[.520,.620,.680],[.090,.120,.180]],H:[[.655,.612,.468],[.420,.500,.470],[.060,.082,.125]],
 c1:[[.540,.495,.350],[.415,.470,.300],[.045,.062,.092]],c2:[[.435,.385,.250],[.365,.395,.215],[.034,.046,.068]],c3:[[.345,.295,.180],[.300,.310,.160],[.022,.030,.044]],
 L:[[.905,.858,.705],[.545,.690,.760],[.130,.170,.240]],F:[[.938,.882,.730],[.850,.875,.830],[.120,.155,.215]],disco:[[1,.975,.880],[1,1,1],[.93,.95,1]]};
function col(n){var a=PAL[n],m=S.ora,r=[0,0,0];for(var i=0;i<3;i++)for(var k=0;k<3;k++)r[k]+=a[i][k]*m[i];return r}
function css(c,a){return 'rgba('+Math.round(c[0]*255)+','+Math.round(c[1]*255)+','+Math.round(c[2]*255)+','+(a==null?1:a)+')'}

/* ---- i crinali: monti, riva opposta con l'isola, tre colline. Unità del paesaggio, x da -4.2 a 4.2 ---- */
var XM=4.2;
function sn(x,a,f,p){return a*Math.sin(x*f+p)}
var CR={
 M:function(x){return .20+sn(x,.115,.62,.55)+sn(x,.050,1.7,1.1)+sn(x,.022,3.9,.3)+sn(x,.009,9.1,2)},
 H:function(x){return -.055+sn(x,.050,.9,2.4)+sn(x,.026,2.3,.2)+sn(x,.010,6.7,1)},
 V1:function(x){return -.83+sn(x,.060,.8,.4)+sn(x,.034,2.1,2.2)},
 V2:function(x){return -1.20+sn(x,.085,.74,3.6)+sn(x,.030,2.7,.5)},
 V3:function(x){return -1.72+sn(x,.110,.66,5.0)+sn(x,.035,2.2,1.3)}};
var CASA=-1.52;
function crinale(c,f,X,Y,giu){c.beginPath();c.moveTo(X(-XM),giu);for(var x=-XM;x<=XM+.01;x+=.03)c.lineTo(X(x),Y(f(x)));c.lineTo(X(XM),giu);c.closePath();c.fill()}
function chiome(c,f,X,Y,k,n,r0,r1,sd,salta){var r=sd;function rn(){r=(r*16807)%2147483647;return r/2147483647}
  for(var i=0;i<n;i++){var x=-XM+rn()*XM*2,s=L(r0,r1,rn()),giu=rn()*rn()*.10;if(salta&&salta(x))continue;var y=f(x)-giu;c.beginPath();c.ellipse(X(x),Y(y+s*.55),s*k,s*k*.86,0,0,7);c.ellipse(X(x+s*.7),Y(y+s*.35),s*k*.7,s*k*.62,0,0,7);c.fill()}}
function cipresso(c,x,y,h,X,Y,k){c.beginPath();c.moveTo(X(x),Y(y+h));c.bezierCurveTo(X(x+h*.17),Y(y+h*.55),X(x+h*.15),Y(y+.02),X(x),Y(y-.02));c.bezierCurveTo(X(x-h*.15),Y(y+.02),X(x-h*.17),Y(y+h*.55),X(x),Y(y+h));c.fill()}
function casale(c,X,Y,luci){var x=CASA,y=CR.V2(CASA)-.02;function p(a){c.beginPath();a.forEach(function(q,i){c[i?'lineTo':'moveTo'](X(x+q[0]),Y(y+q[1]))});c.closePath();c.fill()}
  if(luci){[[-.105,.075],[-.035,.075],[.035,.075],[.15,.05],[.15,.135]].forEach(function(q){c.fillRect(X(x+q[0]),Y(y+q[1]+.030),X(.020)-X(0),Y(0)-Y(.030))});return}
  p([[-.15,-.06],[-.15,.135],[.08,.135],[.08,-.06]]);p([[-.17,.130],[-.035,.190],[.10,.130]]);                 // corpo e tetto
  p([[.07,-.06],[.07,.185],[.225,.185],[.225,-.06]]);p([[.055,.180],[.148,.232],[.24,.180]]);                   // la parte alta
  p([[-.10,.15],[-.10,.215],[-.075,.215],[-.075,.15]]);                                                     // camino
  [[-.235,.19],[-.285,.24],[-.33,.17],[.30,.21]].forEach(function(q){cipresso(c,x+q[0],y-.03,q[1]+.02,X,Y)})}
function isola(c,X,Y){c.beginPath();c.moveTo(X(.62),Y(-.415));c.bezierCurveTo(X(.80),Y(-.34),X(.98),Y(-.27),X(1.20),Y(-.265));c.bezierCurveTo(X(1.46),Y(-.27),X(1.62),Y(-.35),X(1.86),Y(-.415));c.closePath();c.fill();c.fillRect(X(1.30),Y(-.225),X(.035)-X(0),Y(0)-Y(.07))}

function rumore(){var n=256,out=new Uint8Array(n*n*4),r=77;function rn(){r=(r*16807)%2147483647;return r/2147483647}
  for(var ch=0;ch<4;ch++){var acc=new Float32Array(n*n),amp=.5,tot=0;for(var oc=0;oc<5;oc++){var m=6<<oc;if(oc>=4)m=128;var q=new Float32Array(m*m);for(var i=0;i<m*m;i++)q[i]=rn();
      for(var y=0;y<n;y++){var fy=y/n*m,j=fy|0;fy-=j;fy=fy*fy*(3-2*fy);var j1=(j+1)%m;for(var x=0;x<n;x++){var fx=x/n*m,k=fx|0;fx-=k;fx=fx*fx*(3-2*fx);var k1=(k+1)%m;
        acc[y*n+x]+=amp*((q[j*m+k]*(1-fx)+q[j*m+k1]*fx)*(1-fy)+(q[j1*m+k]*(1-fx)+q[j1*m+k1]*fx)*fy)}}tot+=amp;amp*=.55}
    for(i=0;i<n*n;i++)out[i*4+ch]=K((acc[i]/tot-.5)*1.75+.5,0,1)*255}return out}

/* ---- WebGL ---- */
var P={},buf;
function sh(t,s){var x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(x));return x}
function prog(n,fs){var p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,'attribute vec2 a;uniform vec2 uR;uniform vec4 uQ;varying vec2 v;void main(){v=a;vec2 p=uQ.xy+a*uQ.zw;gl_Position=vec4(p.x/uR.x*2.-1.,1.-p.y/uR.y*2.,0.,1.);}'));
  gl.attachShader(p,sh(gl.FRAGMENT_SHADER,'precision highp float;varying vec2 v;uniform float uT;uniform sampler2D tN;uniform vec2 uM;float n(vec2 p){return texture2D(tN,p).r;}'+
    'vec3 luce(vec3 c,float a){float l=dot(c,vec3(.30,.55,.15));c=mix(c,c*vec3(1.05,1.15,1.30)+a*.010,uM.x);return mix(c,l*vec3(.25,.335,.465)+l*l*vec3(.34,.42,.53),uM.y);}'+fs));
  gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))console.error(n,gl.getProgramInfoLog(p));P[n]={p:p,l:{}}}
function uni(p,k,x){var l=p.l[k];if(l===undefined)l=p.l[k]=gl.getUniformLocation(p.p,k);if(l===null)return;if(typeof x==='number')gl.uniform1f(l,x);else if(x.length===2)gl.uniform2f(l,x[0],x[1]);else if(x.length===3)gl.uniform3f(l,x[0],x[1],x[2]);else gl.uniform4f(l,x[0],x[1],x[2],x[3])}
var inuso=null;
function quad(n,Q,u,tx){var p=P[n],i;if(inuso!==p){gl.useProgram(p.p);inuso=p;uni(p,'uR',[W,H]);uni(p,'uT',S.t);uni(p,'uM',[S.ora[1],S.ora[2]]);lega(p,'tN',T.rum.t,0)}
  if(tx){i=1;for(var k in tx){lega(p,k,tx[k],i++)}}for(k in u)uni(p,k,u[k]);uni(p,'uQ',Q);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
function lega(p,k,t,i){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);var l=p.l[k];if(l===undefined)l=p.l[k]=gl.getUniformLocation(p.p,k);if(l!==null)gl.uniform1i(l,i)}
function pot(n){return (n&(n-1))===0}
function tex(im,w,h,rip,pre){var t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!pre);
  if(im instanceof Uint8Array)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,im);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);
  var mip=rip!==-1&&(v2||(pot(w)&&pot(h)));if(mip)gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,rip>0&&mip?gl.REPEAT:gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,rip===2&&mip?gl.REPEAT:gl.CLAMP_TO_EDGE);return t}

if(gl){
  gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  prog('cielo','uniform vec2 uR;uniform float uHz,uK,uX,uFin,uOf;uniform sampler2D tC;uniform vec3 cA,cB,cC,cG,cM,cH,c1,c2,c3,cL,cF,cD;uniform vec4 uS;'+
   'float h1(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}'+
   'void main(){vec2 p=v*uR;float x=(p.x-uX)/uK,y=(uHz-p.y)/uK,no=uM.y;'+
   'float t=clamp(y/2.7,0.,1.);vec3 c=mix(cC,cB,smoothstep(0.,.36,t));c=mix(c,cA,smoothstep(.22,1.,t));'+
   'float w=n(vec2(x*.040+uT*.0011,y*.17+.2))*.6+n(vec2(x*.10-uT*.0016,y*.44+.6))*.4;c+=(w-.5)*.13*mix(vec3(1.,.95,.84),vec3(.25,.3,.4),no);'+
   'if(no>.02&&y>-.1){vec2 q=floor(p/11.);float h=h1(q);vec2 f=fract(p/11.)-vec2(.2+.6*h1(q+3.1),.2+.6*h1(q+7.7));float s=step(.80,h)*exp(-dot(f,f)*(170.+260.*h1(q+1.3)))*(.45+.75*h1(q+5.))*(.8+.2*sin(uT*1.7+h*60.));c+=s*no*smoothstep(-.05,.5,y)*vec3(.92,.95,1.);}'+
   'vec2 d=vec2(x,y)-uS.xy;float r=length(d);c+=cG*(exp(-r*1.55)*.50+exp(-r*5.5)*.62)*uS.z;c=mix(c,cD,smoothstep(uS.w,uS.w*.86,r)*min(1.,uS.z)*.92);'+
   'vec4 a=texture2D(tC,vec2(x/8.4+.5,(.7-y)/3.6)),b=vec4(0.);if(y<-1.06)a=vec4(1.);if(y>.68)a=vec4(0.);float y2=y-uOf;vec2 ub=vec2(x/8.4+.5,.5+(-.7-y2)/3.2);if(y2<-.73)b=texture2D(tC,ub);'+
   'float nb=n(vec2(x*.065+uT*.0036,y*.33+.1))*.62+n(vec2(x*.17-uT*.0052,y*.76))*.38;'+
   'c=mix(c,mix(cM,cF,smoothstep(.30,-.04,y)*.80),a.r*(.62+.2*no));'+
   'c=mix(c,cF,exp(-pow((y+.03)/.15,2.))*.60*smoothstep(.15,.75,nb+.1));'+
   'float lz=clamp((-.205-y)/.62,0.,1.);vec3 l=mix(mix(cF,cL,.45),cL,lz);l+=(n(vec2(x*.22+uT*.002,y*8.))-.5)*.10*(1.-.6*no)+(n(vec2(x*.8-uT*.008,y*24.))-.5)*.055*(1.-.6*no);'+
   'float sc=exp(-pow((x-uS.x)/(.15+.42*lz),2.)),br=smoothstep(.56,.84,n(vec2(x*1.7+uT*.018,y*34.-uT*.012)));l+=cG*sc*(.35+1.7*br)*uS.z*.85;c=mix(c,l,smoothstep(-.200,-.212,y));'+
   'c=mix(c,mix(cH,cF,.22+.50*smoothstep(.10,-.26,y)*nb),a.g*(.86));'+
   'c=mix(c,cF,smoothstep(-.50,-.80,y)*.62*smoothstep(.22,.78,nb));'+
   'c=mix(c,mix(c1,cF,.30+.45*smoothstep(-.80,-1.15,y)*nb),a.b);'+
   'c=mix(c,cF,smoothstep(-.92,-1.18,y)*.66*smoothstep(.25,.75,nb));'+
   'c=mix(c,mix(c2,cF,.16+.52*smoothstep(-1.12,-1.62,y2)*nb),b.r);'+
   'c=mix(c,cF,smoothstep(-1.40,-1.72,y2)*.58*smoothstep(.28,.78,nb));'+
   'c=mix(c,mix(c3,cF,.10+.50*smoothstep(-1.7,-2.4,y2)*nb),b.g);'+
   'c+=vec3(1.,.70,.30)*b.b*1.15*uFin;'+
   'c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)*.012;gl_FragColor=vec4(c,1.);}');
  prog('erba','uniform sampler2D tG;uniform vec4 uU;uniform float uV,uFo,uA,uSd;uniform vec3 cF,uTi,uOm;'+                      // uU: u0, du, dv, -
   'void main(){float tv=v.y*uU.z,k=max(0.,1.-tv),u=uU.x+v.x*uU.y;float s=(n(vec2(u*.23+uT*.055,uSd))-.5)*.030+(n(vec2(u*1.1+uT*.12,uSd+.37))-.5)*.010;u+=s*uV*k*k;'+
   'vec4 c=texture2D(tG,vec2(u,min(tv,.985)));if(tv>.985)c.rgb*=mix(1.,.72,min(1.,(tv-.985)*3.));c.rgb*=uTi;float o=(v.x-uOm.x)/uOm.y;c.rgb*=1.-uOm.z*exp(-o*o);'+
   'c.rgb=luce(c.rgb,c.a);c.rgb=mix(c.rgb,cF*c.a,uFo);gl_FragColor=c*uA;}');
  prog('stelo','uniform sampler2D tG;uniform vec4 uU;uniform float uV,uFo,uA,uSd;uniform vec3 cF,uTi;'+
   'void main(){float k=1.-v.y;float s=(n(vec2(uT*.045+uSd,uSd))-.5)*.5+sin(uT*1.3+uSd*9.)*.03;float x=v.x-s*uV*k*k;if(x<0.||x>1.)discard;vec4 c=texture2D(tG,vec2(uU.x+x*uU.y,v.y));c.rgb*=uTi;c.rgb=luce(c.rgb,c.a);c.rgb=mix(c.rgb,cF*c.a,uFo);gl_FragColor=c*uA;}');
  prog('bisonte','uniform sampler2D tB,tH,tU,tP,tF;uniform vec4 rB,rH,rU,uF;uniform vec2 uGr;uniform float uMi,uTe,uVi,uRe,uFo,uA,uBr,uOr,uHaB,uHaU,uHaH,uBa;uniform sampler2D tO;uniform vec4 rO;uniform vec3 cF;'+
   'vec4 S(sampler2D t,vec4 r,vec2 q){vec2 u=vec2((q.x-r.x)/r.z,(r.y-q.y)/r.w);vec2 e=step(vec2(.001),u)*step(u,vec2(.999));return texture2D(t,clamp(u,.001,.999))*e.x*e.y;}'+
   'vec4 A(vec2 u,vec2 f){if(u.x<.004||u.y<.004||u.x>.996||u.y>.996)return vec4(0.);return texture2D(tH,(f+u)*uGr);}'+
   'vec2 M(vec2 u){vec2 e=vec2(.6/58.,.6/99.);return (texture2D(tF,(uF.xy+clamp(u,e,1.-e))*uGr).rg*2.-1.)*vec2(56./345.,56./591.);}'+   // quanto si sposta ogni pelo fino alla posa dopo
   'void main(){vec2 q=vec2(rB.x-.04+v.x*(rB.z+.08),rB.y+.05-v.y*(rB.w+.07));'+
   'vec2 d=q-vec2(.02,.16);q-=d*uRe*.0125*exp(-dot(d,d)/.42);'+                                                                    // respiro
   'float te=smoothstep(-.42,-.95,q.x)*smoothstep(.62,.02,q.y);if(uBr!=0.){float a=uBr*te,co=cos(a),si=sin(a);vec2 r=q-vec2(-.52,.20);q=vec2(-.52,.20)+vec2(co*r.x-si*r.y,si*r.x+co*r.y);}'+
   'float mh=1.-smoothstep(-.32,-.16,q.x);'+
   'if(uVi>0.){vec2 pu=vec2((q.x-rU.x)/rU.z,(rU.y-q.y)/rU.w);float f=texture2D(tP,clamp(pu,.01,.99)).r;float on=n(q*vec2(.55,.8)+vec2(-uT*.075,uT*.03))-.5,o2=n(q*vec2(1.7,2.3)+vec2(-uT*.16,0.))-.5;q+=vec2(on*.022+o2*.009,on*.007)*smoothstep(.22,.75,f)*uVi;'+
     'vec2 eo=(q-vec2(-.965,.335))/vec2(.055,.05);float em=exp(-dot(eo,eo));q+=vec2(-.018,.012)*uOr*em;}'+                          // un orecchio che scatta
   'vec4 c=S(tB,rB,q)*uHaB;if(uTe>0.){vec2 u=vec2((q.x-rH.x)/rH.z,(rH.y-q.y)/rH.w),m=M(u);m=M(u-m*uMi);vec4 h=mix(A(u-m*uMi,uF.xy),A(u+m*(1.-uMi),uF.zw),uMi);c=mix(c,h,mh*uTe*uHaH);}'+
   'if(uVi>0.){float mu=(1.-smoothstep(.10,.27,q.x))*smoothstep(-.895,-.80,q.y);vec4 k=S(tU,rU,q);'+
     'if(uBa>.01){vec2 uo=vec2((q.x-rO.x)/rO.z,(rO.y-q.y)/rO.w);if(uo.x>0.&&uo.x<1.&&uo.y>0.&&uo.y<1.){vec2 b=min(uo,1.-uo);float m=smoothstep(0.,.18,min(b.x,b.y));vec4 h=mix(texture2D(tO,vec2(uo.x*.5,uo.y)),texture2D(tO,vec2(.5+uo.x*.5,uo.y)),smoothstep(.5,1.,uBa));k=mix(k,h,m*smoothstep(0.,.45,uBa));}}'+
     'c=mix(c,k,mu*uVi*uHaU);}'+
   'c.rgb=luce(c.rgb,c.a);float fo=uFo*(.55+.9*n(q*.16+vec2(uT*.006,.3)));c.rgb=mix(c.rgb,cF*c.a,clamp(fo,0.,1.));gl_FragColor=c*uA;}');
  prog('nebbia','uniform vec4 uB;uniform float uA,uSd,uMo;uniform vec3 cF;'+                                                      // uMo 0: banco, 1: sbuffo, 2: bagliore, 3: ombra, 4: coltre
   'void main(){float a;if(uMo<.5){float m=n(vec2(v.x*uB.x+uT*uB.y+uSd,v.y*uB.z+uSd))*.62+n(vec2(v.x*uB.x*2.7-uT*uB.y*1.4,v.y*uB.z*2.1+uSd))*.38;a=smoothstep(uB.w,uB.w+.42,m)*smoothstep(0.,.42,v.y)*smoothstep(1.,.52,v.y);}'+
   'else if(uMo<1.5){vec2 q=v*2.-1.;float r=length(q);a=smoothstep(1.,.05,r);a*=smoothstep(.21,.75,n(v*.24+vec2(uSd,uSd*1.7+uT*.03))+.30*(1.-r));}'+
   'else if(uMo<2.5){vec2 q=v*2.-1.;float r=length(q);a=pow(max(0.,1.-r),2.2);gl_FragColor=vec4(cF*a*uA,0.);return;}'+
   'else if(uMo<3.5){vec2 q=v*2.-1.;a=smoothstep(1.,.0,length(q));a*=a;}'+
   'else if(uMo<4.5){float m=n(vec2(v.x*uB.x*.34+uT*.045,v.y*.85+uSd))*.62+n(vec2(v.x*uB.x*.9-uT*.03,v.y*2.1+.2))*.38;a=smoothstep(1.02-uA*1.25,1.45-uA*1.25,m+.25);gl_FragColor=vec4(cF*(.90+.16*m)*a,a);return;}else a=1.;'+
   'gl_FragColor=vec4(cF,1.)*a*uA;}');
  T.rum={t:tex(rumore(),256,256,2,false)};
  /* crinali in una tela: rosso, verde, blu sono tre maschere, sopra le prime, sotto le altre */
  (function(){var c=document.createElement('canvas');c.width=2048;c.height=1024;var x=c.getContext('2d'),X=function(a){return (a/XM*.5+.5)*2048};x.fillStyle='#000';x.fillRect(0,0,2048,1024);x.globalCompositeOperation='lighter';
    var kx=2048/8.4,Y1=function(b){return (.7-b)/1.8*512},Y2=function(b){return 512+(-.7-b)/1.6*512};
    x.save();x.beginPath();x.rect(0,0,2048,511);x.clip();
    x.fillStyle='#f00';crinale(x,CR.M,X,Y1,560);
    x.fillStyle='#0f0';x.save();x.beginPath();x.rect(0,0,2048,Y1(-.205));x.clip();crinale(x,CR.H,X,Y1,560);x.restore();unione(x,function(q){q.fillStyle='#0f0';chiome(q,CR.H,X,Y1,kx,260,.008,.020,91)},0,Y1(-.18));isola(x,X,Y1);
    x.fillStyle='#00f';crinale(x,CR.V1,X,Y1,560);unione(x,function(q){q.fillStyle='#00f';chiome(q,CR.V1,X,Y1,kx,330,.014,.036,17)},0,511);x.restore();
    x.save();x.beginPath();x.rect(0,513,2048,511);x.clip();
    x.fillStyle='#f00';unione(x,function(q){q.fillStyle='#f00';crinale(q,CR.V2,X,Y2,1100);chiome(q,CR.V2,X,Y2,kx,150,.022,.052,53,function(a){return Math.abs(a-CASA)<.42});casale(q,X,Y2)},513,1024);
    x.fillStyle='#0f0';unione(x,function(q){q.fillStyle='#0f0';crinale(q,CR.V3,X,Y2,1100);chiome(q,CR.V3,X,Y2,kx,95,.035,.085,29)},513,1024);
    x.fillStyle='#00f';casale(x,X,Y2,true);x.restore();
    function unione(x,f,y0,y1){var t=document.createElement('canvas');t.width=2048;t.height=1024;var q=t.getContext('2d');q.save();q.beginPath();q.rect(0,y0,2048,y1-y0);q.clip();f(q);q.restore();x.globalCompositeOperation='lighten';x.drawImage(t,0,0);x.globalCompositeOperation='lighter'}
    T.cri={t:tex(c,2048,1024,0,false)}})();
  cv.addEventListener('webglcontextlost',function(e){e.preventDefault();S.perso=true});cv.addEventListener('webglcontextrestored',function(){location.reload()});
}
/* ---- immagini ---- */
function carica(n,f,rip,poi){var im=new Image();im.decoding='async';im.onload=function(){T[n]={im:im,w:im.naturalWidth,h:im.naturalHeight,t:gl?tex(im,im.naturalWidth,im.naturalHeight,rip,true):null,da:S.t};if(poi)poi();if(RM)disegna()};im.src=f}
carica('erba','erba.webp',1);carica('bruca','bruca.webp',0,function(){S.pronto=true;if(o.pronto)o.pronto();carica('guarda','guarda.webp',0);carica('testa','testa.webp',0);carica('fino','finocchio.webp',0);if(gl){carica('moto','moto.png',-1);carica('pelo','pelo.webp',0);carica('occhio','occhio.webp',0)}});

/* ---- misure e camera ---- */
var qual=1;
function misura(){W=cv.clientWidth||innerWidth;H=cv.clientHeight||innerHeight;tel=W<821;dpr=Math.min(devicePixelRatio||1,tel?1.7:1.5)*qual;var w=Math.round(W*dpr),h=Math.round(H*dpr);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
  Z.vh=tel?H*.38:H;Z.vt=H-Z.vh;                                                                                    // la fascia che resta in alto mentre si compila
  if(tel){Z.s0=Math.min((W-58)/2.42,.31*H/1.9);Z.hz0=.330*H;Z.yF=.735*H;Z.cx=.5*W;D1=7.6;Z.xh1=.475*W;Z.hz1=Z.vt+.29*Z.vh;Z.pe1=.15*Z.vh;Z.sB=.60*Z.vh;Z.xhB=.60*W;Z.k=100*H/844;Z.uxB=.10*W;Z.of=0}
  else{Z.s0=Math.min(.54*H/1.9,.42*W/2.42);Z.hz0=.46*H;Z.yF=.88*H;Z.cx=.71*W;D1=9;Z.xh1=.56*W;Z.hz1=.46*H;Z.pe1=0;Z.sB=1.8*Z.s0;Z.xhB=.29*W;Z.k=Math.max(100*H/844,W/8.2);Z.uxB=-.20*W;Z.of=.30}
  Z.f=Z.s0*D0;Z.pe0=Z.yF-Z.hz0-HC*Z.s0;if(!tel)Z.pe1=Z.pe0;Z.xh0=Z.cx-.56*Z.s0}
function camera(){var u=K((D0-S.D)/(D0-D1),0,1),eu=u*u*(3-2*u),q=S.q,s=L(Z.f/S.D,Z.sB,q);Z.D=Z.f/s;Z.s=s;Z.hz=L(Z.hz0,Z.hz1,q);Z.pe=L(Z.pe0-(tel?.056:.02)*H*eu,Z.pe1,q);var xh=L(L(Z.xh0,Z.xh1,eu),Z.xhB,q);Z.X=xh+.62*s;Z.ux=.5*W+Z.uxB*q;Z.kk=Z.k*(1+.07*eu*(1-q));Z.yT=Z.hz+Z.pe+HC*s;Z.camx=(.5*W-Z.X)/s}
function mx(x){return Z.X+x*Z.s}function my(y){return Z.yT-(y-TERRA)*Z.s}

/* ---- file d'erba: distanza dal bisonte, scarto, altezza ---- */
var FILE=[[14,.13,1.0],[11,.61,1.1],[8.4,.37,.95],[6.2,.83,1.12],[4.5,.22,1.0],[3.1,.55,1.08],[2,.91,.95],[1.05,.41,.98],[-.62,.07,.92],[-1.6,.68,1.0],[-2.8,.29,1.08],[-4.2,.87,.98],[-5.8,.48,1.1],[-7.6,.16,1.0],[-9.6,.75,1.06],[-11.8,.34,.96],[-14,.02,1.05]];
var STELI=[[-16.4,-.37,1,.60],[-17.3,.165,3,.56],[-13.2,-.66,3,.60],[-12.0,.52,0,.60],[-9.4,-1.05,2,.62],[-8.4,.88,1,.60],[-4.6,-1.62,0,.60],[-2.4,1.75,2,.62],[-6.2,-2.6,3,.70],[-3.4,2.9,0,.62]];
var fiati=[],fase=0,tFi=0,bru=0,fumi=[];
function sbuffo(n,forte){var N=S.testa>.5?NU:NG,p=N[n%2],u=S.testa>.5;var lento=u&&Math.random()<.3,g=(lento?.20:u?.50:.30)*(.7+.6*Math.random()),an=lento?4.1+Math.random()*.7:u?3.22+Math.random()*.62:3.15+Math.random()*.4;fiati.push({x:p[0]+Math.cos(an)*.035,y:p[1]+Math.sin(an)*.035,vx:Math.cos(an)*g,vy:Math.sin(an)*g,r:.017+Math.random()*.012,e:0,v:1.8+Math.random()*1.5,s:Math.random(),a:(.55+Math.random()*.4)*forte})}

function vita(dt){S.t+=dt;for(var i=0;i<3;i++)S.ora[i]+=(S.meta[i]-S.ora[i])*(1-Math.exp(-dt*1.6));
  var gi=S.ora[1];fase+=dt/(S.testa>.5?3.9:4.6);if(fase>1)fase-=1;S.re=fase<.42?Math.sin(fase/.42*Math.PI*.5):Math.cos((fase-.42)/.58*Math.PI*.5)*1;                             // dentro, poi fuori piano
  S.re=S.re*2-1;S.fase=fase;
  if(fase>.44&&fase<.74&&S.fiato>0&&(S.testa>.93||S.testa<.06)){tFi-=dt;if(tFi<=0){tFi=.055;sbuffo((S.t*1000|0),S.fiato*(1-.8*gi));}}
  for(i=fiati.length;i--;){var f=fiati[i];f.e+=dt;if(f.e>f.v){fiati.splice(i,1);continue}var k=Math.exp(-dt*2.1);f.vx*=k;f.vy=f.vy*k+dt*.135;f.x+=f.vx*dt-dt*.018;f.y+=f.vy*dt;f.r+=dt*(.150-.03*f.e)}
  /* bruca: strappi piccoli e irregolari */
  bru=S.bruca*(Math.sin(S.t*1.05)*.012+Math.max(0,Math.sin(S.t*2.3+Math.sin(S.t*.7)*2))*.022*(.5+.5*Math.sin(S.t*.43)));
  /* un orecchio che scatta, un battito di ciglia */
  var or=(S.t%7.3);S.or=or<.42?Math.sin(or/.42*Math.PI*3)*(1-or/.42):0;var ba=(S.t+2)%5.6;S.ba=ba<.26?Math.sin(ba/.26*Math.PI):0;
  if(S.fumo>.02&&Math.random()<dt*7)fumi.push({x:(Math.random()-.5)*.008,y:0,e:0,v:3.4+Math.random()*1.6,s:Math.random()});
  for(i=fumi.length;i--;){f=fumi[i];f.e+=dt;if(f.e>f.v)fumi.splice(i,1);else{f.y+=dt*.075;f.x+=dt*(.012+.022*f.e/f.v)}}}

function disegna(){if(!W||S.perso)return;camera();if(gl)conGL();else in2D()}
function sole(){var m=S.ora,x=tel?-1.12:-.46;return [x*m[0]+(tel?-.5:-.2)*m[1]+(tel?-1.12:-1.0)*m[2],(tel?.115:.13)*m[0]+3.2*m[1]+(tel?.62:.80)*m[2],Math.max(0,m[0]-m[1]*.4)*1.0+m[1]*.35+m[2]*.75,.125*m[0]+.05*m[1]+.105*m[2]]}

function conGL(){inuso=null;gl.viewport(0,0,cv.width,cv.height);
  if(tel&&S.q>.98){gl.enable(gl.SCISSOR_TEST);gl.scissor(0,0,cv.width,Math.ceil((Z.vh+3)*dpr))}else gl.disable(gl.SCISSOR_TEST);
  var cF=col('F'),cG=col('G'),so=sole(),m=S.ora,fo=m[0]*1+m[1]*.42+m[2]*.62,i,r,D,s,y,a,R;
  gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  quad('cielo',[0,0,W,H],{uHz:Z.hz,uK:Z.kk,uX:Z.ux,uFin:m[2],uOf:Z.of,cA:col('A'),cB:col('B'),cC:col('C'),cG:cG,cM:col('M'),cH:col('H'),c1:col('c1'),c2:col('c2'),c3:col('c3'),cL:col('L'),cF:cF,cD:col('disco'),uS:so},{tC:T.cri.t});
  if(S.fumo>.02||fumi.length){var cx=Z.ux+(CASA-.088)*Z.kk,cy=Z.hz-(CR.V2(CASA)+Z.of+.20)*Z.kk;fumi.forEach(function(f){var q=f.e/f.v,R=(.022+.11*q)*Z.kk;quad('nebbia',[cx+f.x*Z.kk*4-R,cy-f.y*Z.kk-R,R*2,R*2],{uMo:1,uSd:f.s,uA:.55*(1-q)*Math.min(1,q*8)*S.fumo,cF:[.93,.94,.92]})})}
  /* le finestre accese, di notte */
  if(m[2]>.03){gl.blendFunc(gl.ONE,gl.ONE);[[-.035,.09,.34],[.15,.11,.24],[-.035,.05,.95]].forEach(function(q,j){R=q[2]*Z.kk;quad('nebbia',[Z.ux+(CASA+q[0])*Z.kk-R,Z.hz-(CR.V2(CASA)+Z.of+q[1])*Z.kk-R,R*2,R*2],{uMo:2,uA:m[2]*(j===2?.16:.42),cF:[.95,.56,.20]})});gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)}
  if(T.erba){
    /* terra sotto l'erba, dalla fila più lontana in giù */
    D=Z.D+FILE[0][0];y=Z.hz+Z.pe+HC*Z.f/D;var te=[.40,.32,.175];if(m[2]>0)te=te.map(function(c,j){return L(c,[.05,.062,.085][j],m[2])});quad('nebbia',[0,y-2,W,H-y+4],{uMo:5,uA:1,cF:te.map(function(c,j){return L(c,cF[j],.25*fo)})});
    for(i=0;i<FILE.length;i++){r=FILE[i];if(r[0]<0)break;filo(r,cF,fo)}
  }
  /* banchi di nebbia dietro di lui */
  y=Z.hz+Z.pe+HC*Z.f/(Z.D+9);quad('nebbia',[0,y-1.1*Z.kk,W,1.55*Z.kk],{uMo:0,uB:[W/Z.kk*.055,.0052,.30,.44-.10*m[0]],uSd:.31,uA:.80*fo*(1-.35*S.q),cF:cF});
  bisonte(cF,fo);
  /* il fiato, controluce */
  var cb=[.985*m[0]+.93*m[1]+.52*m[2],.955*m[0]+.94*m[1]+.60*m[2],.860*m[0]+.93*m[1]+.74*m[2]];
  for(i=0;i<fiati.length;i++){var f=fiati[i],q=f.e/f.v;a=Math.min(1,f.a*Math.min(1,f.e*3.6)*(1-q)*Math.sqrt(1-q)*.95)*K(1.3-Z.D/24,.5,1);R=f.r*Z.s;if(R<1)continue;quad('nebbia',[mx(f.x)-R,my(f.y)-R,R*2,R*2],{uMo:1,uSd:f.s,uA:a,cF:cb})}
  if(T.erba){var v=[];for(i=0;i<FILE.length;i++)if(FILE[i][0]<0)v.push([FILE[i][0],0,FILE[i]]);if(T.fino)STELI.forEach(function(t){if(t[0]<0)v.push([t[0],1,t])});v.sort(function(a,b){return b[0]-a[0]});
    v.forEach(function(e){if(e[1])stelo(e[2],cF,fo);else filo(e[2],cF,fo)})}
  /* luce che entra nell'obiettivo */
  if(m[0]>.03){gl.blendFunc(gl.ONE,gl.ONE);R=Z.kk*2.7;quad('nebbia',[Z.ux+so[0]*Z.kk-R,Z.hz-so[1]*Z.kk-R*.9,R*2,R*2],{uMo:2,uA:.62*m[0],cF:[.46,.33,.13]});gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)}
  /* nebbia bassa davanti, si apre avvicinandosi */
  a=K((Z.D-9)/13,0,1)*m[0]*.62;if(a>.01)quad('nebbia',[0,Z.yT-1.15*Z.s,W,1.9*Z.s],{uMo:0,uB:[W/Z.kk*.045,.0085,.22,.50],uSd:.77,uA:a,cF:cF});
  if(S.coltre>.005)quad('nebbia',[0,0,W,H],{uMo:4,uSd:.5,uA:S.coltre,uB:[W/H,0,0,0],cF:cF});
}
function filo(r,cF,fo){var D=Z.D+r[0];if(D<2.5)return;var s=Z.f/D,y=Z.hz+Z.pe+HC*s,h=.8*s*r[2],al=K((D-2.5)/1.3,0,1);if(y-h*.62>H+4)return;
  var pu=3.2*s,dx=Z.camx/3.2,su=h*.55,lo=K((D-13)/30,0,.62)*fo,vic=r[0]<0?K((9-D)/7,0,1):0,t=r[0]<0?1.02-.10*vic:.98;
  var b=r[0]>-3.2&&r[0]<1.5;quad('erba',[0,y-h,W,h+su],{uU:[r[1]-W*.5/pu+dx,W/pu,(h+su)/h,0],uV:1.15,uSd:r[1],uFo:lo,uA:al,cF:cF,uTi:[t,t*.985,t*.95],uOm:[(Z.X+.12*Z.s)/W,1.25*Z.s/W,b?(r[0]<0?.50:.34)*(1-.4*S.ora[1]):0]},{tG:T.erba.t})}
function stelo(r,cF,fo){var D=Z.D+r[0];if(D<1.7)return;var s=Z.f/D,y=Z.hz+Z.pe+HC*s,h=1.6*s*r[3],w=h*256/455,x=.5*W+(r[1]-Z.camx)*s-w*.5,al=K((D-1.7)/1.2,0,1);if(x>W||x+w<0)return;
  quad('stelo',[x,y-h,w,h],{uU:[r[2]*.25,.25,0,0],uV:.5,uSd:r[1]*.37+.4,uFo:K((D-14)/30,0,.5)*fo,uA:al*.94,cF:cF,uTi:[.62,.56,.50]},{tG:T.fino.t})}
function bisonte(cF,fo){if(!T.bruca)return;var al=K((S.t-T.bruca.da)*1.6,0,1);if(RM)al=1;
  quad('nebbia',[mx(-1.25),my(TERRA)-.20*Z.s,2.75*Z.s,.50*Z.s],{uMo:3,uA:.62*al*(1-.35*S.ora[1]),cF:[.10,.066,.034]});
  var f=K(S.testa,0,1)*(NF-1),a=Math.min(NF-2,Math.floor(f)),mi=f-a,b=a+1,ha=T.testa&&T.moto?1:0,hu=T.guarda?1:0;
  var te=ha?K(S.testa/.045,0,1):0,vi=hu?K(S.vicino,0,1):0;
  quad('bisonte',[mx(RB[0]-.04),my(RB[1]+.05),(RB[2]+.08)*Z.s,(RB[3]+.07)*Z.s],{rB:RB,rH:RH,rU:RU,uF:[a%CG,Math.floor(a/CG),b%CG,Math.floor(b/CG)],uGr:[1/CG,1/Math.ceil(NF/CG)],uMi:mi,uTe:te,uVi:vi,uRe:S.re||0,uFo:K((Z.D-6)/95,0,.26)*fo,uA:al,uBr:te>0?bru*(1-te):bru,uOr:S.or||0,uBa:T.occhio?S.ba||0:0,rO:o.occhio||[-.641,.337,.171,.139],uHaB:1,uHaU:hu,uHaH:ha,cF:cF},
    {tB:T.bruca.t,tH:(T.testa||T.bruca).t,tU:(T.guarda||T.bruca).t,tP:(T.pelo||T.rum).t,tO:(T.occhio||T.bruca).t,tF:(T.moto||T.rum).t})}

/* ---- la stessa scena in 2D ---- */
function in2D(){var c=g;c.setTransform(dpr,0,0,dpr,0,0);var k=Z.kk,X=function(a){return Z.ux+a*k},Y=function(b){return Z.hz-b*k},Yo=function(b){return Y(b+Z.of)},gr=c.createLinearGradient(0,Y(2.7),0,Y(-.2)),cF=col('F'),so=sole(),m=S.ora,i;
  gr.addColorStop(0,css(col('A')));gr.addColorStop(.62,css(col('B')));gr.addColorStop(1,css(col('C')));c.fillStyle=gr;c.fillRect(0,0,W,H);
  if(m[2]>.05){c.fillStyle='#fff';for(i=0;i<90;i++){var a=Math.abs(Math.sin(i*127.1)*43758.5)%1,b=Math.abs(Math.sin(i*311.7)*43758.5)%1;c.globalAlpha=m[2]*(.3+.6*b);c.fillRect(a*W,b*Z.hz*.95,1.3,1.3)}c.globalAlpha=1}
  gr=c.createRadialGradient(X(so[0]),Y(so[1]),0,X(so[0]),Y(so[1]),k*2);gr.addColorStop(0,m[2]>.5?'rgba(190,210,250,.42)':'rgba(255,240,196,.95)');gr.addColorStop(1,'rgba(255,236,190,0)');c.globalAlpha=Math.min(1,so[2]);c.fillStyle=gr;c.fillRect(0,0,W,H);c.fillStyle=css(col('disco'));c.beginPath();c.arc(X(so[0]),Y(so[1]),so[3]*k,0,7);c.fill();c.globalAlpha=1;
  c.fillStyle=css(col('M'),.75);crinale(c,CR.M,X,Y,Y(-.21));c.fillStyle=css(col('L'));c.fillRect(0,Y(-.205),W,k*.8);c.fillStyle=css(col('H'),.85);c.save();c.beginPath();c.rect(0,0,W,Y(-.205));c.clip();crinale(c,CR.H,X,Y,Y(-.4));c.restore();isola(c,X,Y);
  velo(-.55,-.9);c.fillStyle=css(col('c1'));crinale(c,CR.V1,X,Y,H);chiome(c,CR.V1,X,Y,k,330,.014,.036,17);velo(-.85,-1.25);c.fillStyle=css(col('c2'));crinale(c,CR.V2,X,Yo,H);chiome(c,CR.V2,X,Yo,k,150,.022,.052,53,function(a){return Math.abs(a-CASA)<.42});casale(c,X,Yo);if(m[2]>.05){c.fillStyle='rgba(255,190,96,'+m[2]+')';casale(c,X,Yo,true)}
  velo(-1.3,-1.8);c.fillStyle=css(col('c3'));crinale(c,CR.V3,X,Yo,H);chiome(c,CR.V3,X,Yo,k,95,.035,.085,29);velo(-1.8,-2.6);
  function velo(a,b){var q=c.createLinearGradient(0,Y(a),0,Y(b));q.addColorStop(0,css(cF,0));q.addColorStop(1,css(cF,.62));c.fillStyle=q;c.fillRect(0,Y(a),W,H-Y(a))}
  function fila(r){var D=Z.D+r[0];if(D<2.5||!T.erba)return;var s=Z.f/D,y=Z.hz+Z.pe+HC*s,h=.8*s*r[2],w=3.2*s,x=-((r[1]*w)%w);c.globalAlpha=K((D-2.5)/1.3,0,1);for(;x<W;x+=w)c.drawImage(nt(T.erba),x,y-h,w+1,h);c.fillStyle=css(m[2]>.5?[.06,.07,.09]:[.27,.205,.11]);c.fillRect(0,y-h*.04,W,H-y+h*.04);c.globalAlpha=1}
  FILE.forEach(function(r){if(r[0]>0)fila(r)});
  if(T.bruca){var f=K(S.testa,0,1),fn=f>.97&&T.guarda;if(f<.02||!T.testa)img(nt(T.bruca),RB);else{var tg=fn?.02:-.24;c.save();c.beginPath();c.rect(mx(tg),0,W*3,H);c.clip();img(nt(T.bruca),RB);c.restore();
      if(fn)img(sfuma(),RU);else{c.save();c.beginPath();c.rect(-W*2,0,mx(tg)+W*2,H);c.clip();var n=Math.round(f*(NF-1)),w=T.testa.w/CG,h=T.testa.h/Math.ceil(NF/CG);c.drawImage(nt(T.testa),(n%CG)*w,Math.floor(n/CG)*h,w,h,mx(RH[0]),my(RH[1]),RH[2]*Z.s,RH[3]*Z.s);c.restore()}}}
  /* la testa alzata si fonde nel corpo con una sfumatura, senza cucitura */
  function sfuma(){var k=m[2]<.5?'sf':'sn';if(T.guarda[k])return T.guarda[k];var t=document.createElement('canvas'),w=T.guarda.w,h=T.guarda.h;t.width=w;t.height=h;var q=t.getContext('2d');q.drawImage(nt(T.guarda),3,3,w-6,h-6,3,3,w-6,h-6);var s=q.createLinearGradient(w*.875,0,w*.98,0);s.addColorStop(0,'#000');s.addColorStop(1,'rgba(0,0,0,0)');q.globalCompositeOperation='destination-in';q.fillStyle=s;q.fillRect(0,0,w,h);return T.guarda[k]=t}
  /* di notte le stesse immagini, passate nel blu */
  function nt(o){if(m[2]<.5)return o.im;if(o.no)return o.no;var t=document.createElement('canvas');t.width=o.w;t.height=o.h;var q=t.getContext('2d');q.drawImage(o.im,0,0);q.globalCompositeOperation='multiply';q.fillStyle='rgb(72,90,138)';q.fillRect(0,0,o.w,o.h);q.globalCompositeOperation='destination-in';q.drawImage(o.im,0,0);return o.no=t}
  function img(im,r){c.drawImage(im,mx(r[0]),my(r[1]),r[2]*Z.s,r[3]*Z.s)}
  fiati.forEach(function(f){var q=f.e/f.v,R=f.r*Z.s,a=f.a*(1-q)*(1-q)*.4;var z=c.createRadialGradient(mx(f.x),my(f.y),0,mx(f.x),my(f.y),R);z.addColorStop(0,'rgba(255,248,226,'+a+')');z.addColorStop(1,'rgba(255,248,226,0)');c.fillStyle=z;c.fillRect(mx(f.x)-R,my(f.y)-R,R*2,R*2)});
  FILE.forEach(function(r){if(r[0]<0)fila(r)});
  if(S.coltre>.005){c.fillStyle=css(cF,Math.min(1,S.coltre));c.fillRect(0,0,W,H)}}

/* ---- giro ---- */
var vis=true,pt=0,lenti=0,conta=0;
if('IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting},{rootMargin:'60px'}).observe(cv);
addEventListener('resize',function(){misura();disegna()});
misura();
if(RM){S.re=0;S.bruca=0;setTimeout(disegna,50)}
else requestAnimationFrame(function giro(t){var dt=Math.min(.06,(t-pt)/1000||0);
  /* finché c'è l'apertura di Umbra si prepara un fotogramma solo, poi si aspetta */
  if(document.documentElement.classList.contains('u3d')&&(S.caldo||!T.guarda||!T.erba||!T.testa||(gl&&!T.moto))){pt=t;requestAnimationFrame(giro);return}S.caldo=true;
  if(vis&&!document.hidden){if(cv.clientWidth!==W||cv.clientHeight!==H)misura();if(o.passo)o.passo(dt);vita(dt);disegna();
    /* se il telefono fatica si abbassa la risoluzione, non la fluidità */
    if(gl&&!S.nonmisurare&&pt&&t-pt<400){conta++;lenti+=(t-pt);if(conta===50){if(lenti/50>27&&qual>.5){qual*=.8;misura()}conta=0;lenti=0}}}
  pt=t;requestAnimationFrame(giro)});
S.disegna=disegna;S.Z=Z;S.D0=D0;S.vita=vita;S.d1=function(){return D1};S.misura=misura;return S};
