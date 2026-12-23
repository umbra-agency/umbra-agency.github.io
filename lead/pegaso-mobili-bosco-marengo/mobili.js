/* I mobili del volantino, disegnati da noi con le sue misure. Un'unità = un metro.
   MOBILI(T,{noce,paglia}) → {tavolo(), sedia(), botte(), parete()}: geometrie pronte e materiali.
   Tutto è tornito, curvato e smussato qui dentro: nessun modello scaricato. */
window.MOBILI=function(T,TX){
'use strict';
var PI=Math.PI,seme=11;
function rnd(){seme=(seme*16807)%2147483647;return seme/2147483647}
function C(h){return new T.Color(h).convertSRGBToLinear()}

/* ---- il mucchio: tante superfici in una geometria sola, con le normali vere e la vena nel verso giusto ---- */
function Mucchio(){this.p=[];this.n=[];this.u=[];this.c=[];this.i=[];this.M=null;this.N=null;this.luce=null}
var V=Mucchio.prototype;
V.gira=function(m){this.M=m||null;this.N=m?new T.Matrix3().getNormalMatrix(m):null;return this};
V.metti=function(x,y,z,a,b,c,s,t){var v;if(this.M){v=new T.Vector3(x,y,z).applyMatrix4(this.M);x=v.x;y=v.y;z=v.z;v.set(a,b,c).applyMatrix3(this.N).normalize();a=v.x;b=v.y;c=v.z}
  this.p.push(x,y,z);this.n.push(a,b,c);this.u.push(s,t);var l=this.luce?this.luce(x,y,z,a,b,c):1;this.c.push(l,l,l)};
/* f(u,v) → [x,y,z,vena,traverso]; vs può essere un numero di passi o l'elenco delle v */
V.sup=function(nu,vs,f,segno){var o=this.p.length/3,e=1e-3,vv=vs,i,j;if(typeof vs==='number'){vv=[];for(j=0;j<=vs;j++)vv.push(j/vs)}
  function nor(u,v){var a=f(u+e,v),b=f(u-e,v),c=f(u,Math.min(1,v+e)),d=f(u,Math.max(0,v-e)),x1=a[0]-b[0],y1=a[1]-b[1],z1=a[2]-b[2],x2=c[0]-d[0],y2=c[1]-d[1],z2=c[2]-d[2];return[y1*z2-z1*y2,z1*x2-x1*z2,x1*y2-y1*x2]}
  for(j=0;j<vv.length;j++)for(i=0;i<=nu;i++){var u=i/nu,v=vv[j],q=f(u,v),n=nor(u,v),l=Math.hypot(n[0],n[1],n[2]);
    if(l<1e-10){n=nor(u,v<.5?v+.012:v-.012);l=Math.hypot(n[0],n[1],n[2])||1}
    l=segno/l;this.metti(q[0],q[1],q[2],n[0]*l,n[1]*l,n[2]*l,q[3]||0,q[4]||0)}
  for(j=0;j<vv.length-1;j++)for(i=0;i<nu;i++){var a=o+j*(nu+1)+i,b=a+1,c=a+nu+1,d=c+1;if(segno>0)this.i.push(a,b,c,b,d,c);else this.i.push(a,c,b,b,c,d)}return this};
/* asse smussata: centro, misure, raggio, verso della vena (0 x · 1 y · 2 z) */
V.asse=function(x,y,z,w,h,d,r,g,o){o=o||{};var L=[w/2,h/2,d/2],K=[x,y,z],ou=o.u!==undefined?o.u:rnd(),ov=o.v!==undefined?o.v:rnd(),me=this,seg=o.seg||1;r=Math.min(r,L[0]*.98,L[1]*.98,L[2]*.98);
  function S(l){var s=[-(l-r)-r,-(l-r)-r*.4142,-(l-r)],k;for(k=1;k<seg;k++)s.push(-(l-r)+2*(l-r)*k/seg);s.push(l-r,l-r+r*.4142,l);return s}
  for(var ax=0;ax<3;ax++)for(var sg=-1;sg<2;sg+=2){if(o.via&&o.via(ax,sg))continue;var a=(ax+1)%3,b=(ax+2)%3,Sa=S(L[a]),Sb=S(L[b]),b0=this.p.length/3;
    for(var j=0;j<Sb.length;j++)for(var i=0;i<Sa.length;i++){var q=[0,0,0],c=[0,0,0],n=[0,0,0],k,l=0;q[ax]=sg*L[ax];q[a]=Sa[i];q[b]=Sb[j];
      for(k=0;k<3;k++){c[k]=Math.max(-(L[k]-r),Math.min(L[k]-r,q[k]));n[k]=q[k]-c[k];l+=n[k]*n[k]}l=Math.sqrt(l)||1;for(k=0;k<3;k++){n[k]/=l;q[k]=c[k]+n[k]*r}
      var al=ax===g?a:(a===g?b:a),uv=o.uv?o.uv(q,ax,sg):[(ax===g?q[b]:q[g])+ou,q[al]+ov];if(o.def)o.def(q,n);
      me.metti(q[0]+K[0],q[1]+K[1],q[2]+K[2],n[0],n[1],n[2],uv[0],uv[1])}
    for(j=0;j<Sb.length-1;j++)for(i=0;i<Sa.length-1;i++){var A=b0+j*Sa.length+i,B=A+1,D=A+Sa.length,E=D+1;if(sg>0)this.i.push(A,B,D,B,E,D);else this.i.push(A,D,B,B,D,E)}}return this};
/* curva senza gobbe per i profili torniti */
function liscia(P){var n=P.length,h=[],s=[],m=[],i;for(i=0;i<n-1;i++){h[i]=P[i+1][0]-P[i][0];s[i]=(P[i+1][1]-P[i][1])/h[i]}m[0]=s[0];m[n-1]=s[n-2];
  for(i=1;i<n-1;i++)m[i]=s[i-1]*s[i]<=0?0:3*(h[i-1]+h[i])/((2*h[i]+h[i-1])/s[i-1]+(h[i]+2*h[i-1])/s[i]);
  return function(x){for(var k=0;k<n-2&&x>P[k+1][0];k++);var t=(x-P[k][0])/h[k];t=t<0?0:t>1?1:t;var t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*P[k][1]+(t3-2*t2+t)*h[k]*m[k]+(-2*t3+3*t2)*P[k+1][1]+(t3-t2)*h[k]*m[k+1]}}
/* tornio: P=[[altezza,raggio],…] */
V.tornio=function(x,y,z,P,nu,passi){var r=liscia(P),a=P[0][0],b=P[P.length-1][0],vs=[],k,j,ou=rnd(),ov=rnd();for(k=0;k<P.length-1;k++)for(j=0;j<passi;j++)vs.push((P[k][0]+(P[k+1][0]-P[k][0])*j/passi-a)/(b-a));vs.push(1);
  return this.sup(nu,vs,function(u,v){var h=a+(b-a)*v,q=r(h),t=u*2*PI;return[x+q*Math.cos(t),y+h,z+q*Math.sin(t),h+ou,u*.22+ov]},-1)};
/* sezione schiacciata che corre lungo una strada: montanti, stecche, traverse */
V.corre=function(strada,mis,su,nu,nv,q){var ou=rnd(),ov=rnd(),ex=2/(q||2),vs=[0,.006,.02,.05],k;for(k=1;k<nv;k++)vs.push(.05+.9*k/nv);vs.push(.95,.98,.994,1);
  function sg(c){return(c<0?-1:1)*Math.pow(Math.abs(c),ex)}
  var a0=strada(0),a1=strada(1),len=Math.hypot(a1[0]-a0[0],a1[1]-a0[1],a1[2]-a0[2]);
  return this.sup(nu,vs,function(u,v){var e=.002,p=strada(v),a=strada(Math.min(1,v+e)),b=strada(Math.max(0,v-e)),t=[a[0]-b[0],a[1]-b[1],a[2]-b[2]],l=Math.hypot(t[0],t[1],t[2]);t=[t[0]/l,t[1]/l,t[2]/l];
    var d=su[0]*t[0]+su[1]*t[1]+su[2]*t[2],N=[su[0]-d*t[0],su[1]-d*t[1],su[2]-d*t[2]];l=Math.hypot(N[0],N[1],N[2]);N=[N[0]/l,N[1]/l,N[2]/l];var B=[t[1]*N[2]-t[2]*N[1],t[2]*N[0]-t[0]*N[2],t[0]*N[1]-t[1]*N[0]],
      m=mis(v),f=v<.05?Math.sqrt(1-Math.pow(1-v/.05,2)):v>.95?Math.sqrt(Math.max(0,1-Math.pow((v-.95)/.05,2))):1,g=u*2*PI,c=sg(Math.cos(g))*m[0]*f,s=sg(Math.sin(g))*m[1]*f;
    return[p[0]+N[0]*c+B[0]*s,p[1]+N[1]*c+B[1]*s,p[2]+N[2]*c+B[2]*s,v*len+ou,u*(m[0]+m[1])*2.4+ov]},1)};
V.fatto=function(){var g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(this.u,2));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));g.setIndex(this.i);return g};
function liv(x,a,b){x=(x-a)/(b-a);x=x<0?0:x>1?1:x;return x*x*(3-2*x)}

/* ---- materiali ---- */
function noce(tono,x){return new T.MeshPhysicalMaterial(Object.assign({color:C(tono||'#ffffff'),map:TX.noce,bumpMap:TX.noce,bumpScale:.0016,roughness:.44,clearcoat:.22,clearcoatRoughness:.36,envMapIntensity:.85,vertexColors:true},x||{}))}
function paglia(){return new T.MeshStandardMaterial({map:TX.paglia,bumpMap:TX.paglia,bumpScale:.004,roughness:.78,envMapIntensity:.8,vertexColors:true})}

/* ---- il tavolo: telaio 92×92, due ante da 100×100 una sull'altra ---- */
var SP=.0225,Y0=.735;
function tavolo(){var t=new Mucchio(),P=[[0,.0185],[.010,.0235],[.045,.0310],[.085,.0265],[.104,.0190],[.112,.0190],[.121,.0290],[.134,.0290],[.143,.0190],[.151,.0205],[.170,.0240],[.300,.0345],[.395,.0385],[.450,.0345],[.478,.0260],[.491,.0220],[.499,.0220],[.508,.0350],[.522,.0350],[.531,.0235],[.541,.0235],[.549,.0345],[.561,.0375],[.574,.0345],[.583,.0270],[.591,.0270],[.602,.0350]],q=.4225,k,s;
  t.luce=function(x,y,z){var in_=Math.max(Math.abs(x),Math.abs(z));return .56+.44*liv(y,.735,.36)+.0*in_};
  for(k=0;k<4;k++){var x=k&1?q:-q,z=k&2?q:-q;t.tornio(x,0,z,P,22,3);t.asse(x,.6685,z,.078,.137,.078,.004,1)}
  for(s=-1;s<2;s+=2){t.asse(0,.683,s*(q+.012),.775,.100,.021,.002,0);t.asse(s*(q+.012),.683,0,.021,.100,.775,.002,2);
    t.asse(0,.6345,s*(q+.0235),.775,.011,.011,.005,0);t.asse(s*(q+.0235),.6345,0,.011,.011,.775,.005,2)}
  function anta(sp,dentro){var m=new Mucchio();m.asse(0,sp/2,0,1,sp,1,.0095,0,{seg:2,uv:function(p,ax,sg){if(ax===1)return dentro(p,sg);return ax===0?[p[2]*.5+.3,p[1]+.44]:[p[0]+.5,p[1]+.13]}});
    /* il filetto scuro che gira tutto intorno al piano */
    return m.fatto()}
  /* sotto: sopra la sua faccia corre la metà sinistra; l'altra anta, girata, le si specchia accanto come una pagina */
  return{telaio:t.fatto(),
    bassa:anta(SP,function(p){return[.5+p[0],.5+p[2]]}),
    alta:anta(SP,function(p,sg){return sg>0?[.5+p[0],.5-p[2]]:[.5+p[0],.5+p[2]]}),
    SP:SP,Y0:Y0}}

/* ---- la sedia Savoy: faggio, tre stecche curve, seduta impagliata a quattro spicchi. Il davanti guarda +z ---- */
function sedia(){var m=new Mucchio(),s,F=[[0,.0130],[.020,.0165],[.058,.0190],[.098,.0165],[.114,.0130],[.120,.0130],[.127,.0200],[.138,.0200],[.145,.0135],[.158,.0155],[.290,.0208],[.340,.0208],[.363,.0148],[.370,.0148],[.377,.0215],[.390,.0215],[.397,.0168],[.408,.0195],[.445,.0195]];
  m.luce=function(x,y,z){return y<.44?.62+.38*liv(y,.44,.16):1};
  function zp(y){return y<.44?-.205+.025*y/.44:-.180-.086*Math.pow((y-.44)/.5,1.3)}function xp(y){return y<.44?.190-.010*y/.44:.180+.014*(y-.44)/.5}
  for(s=-1;s<2;s+=2){m.tornio(s*.200,0,.183,F,14,2);
    (function(s){m.corre(function(v){var y=.955*v;return[s*xp(y),y,zp(y)]},function(v){return v>.5?[.0168,.0172]:[.0165,.0165]},[1,0,0],12,14,2.3);
      [.135,.265].forEach(function(h){m.corre(function(v){return[s*(.200-.008*v),h,.183+(zp(h)-.183)*v]},function(v){var b=Math.sin(PI*v);return[.0085+.0035*b,.0085+.0035*b]},[0,1,0],8,6,2)})})(s)}
  m.corre(function(v){return[.200*(2*v-1),.205,.183]},function(v){var b=Math.pow(Math.sin(PI*v),2);return[.0085+.0075*b,.0085+.0075*b]},[0,1,0],10,10,2);
  m.corre(function(v){return[.186*(2*v-1),.200,zp(.2)]},function(){return[.0095,.0095]},[0,1,0],8,4,2);
  [[.572,.0185,.004],[.690,.0205,.007],[.838,.0370,.020]].forEach(function(q,k){m.corre(function(v){var u=2*v-1,y=q[0]+q[2]*(1-u*u);return[u*xp(q[0]),y,zp(q[0])-.026*(1-u*u)]},function(v){var u=2*v-1;return[q[1]*(k===2?.74+.26*Math.cos(u*PI/2):.86+.14*Math.cos(u*PI/2)),.0075]},[0,1,0],14,14,3.4)});
  var p=new Mucchio(),W=.452,D=.430,H=.038;p.luce=function(x,y,z,a,b){return b<-.3?.45:1};
  p.asse(0,.452,.003,W,H,D,.0178,0,{seg:7,uv:function(q){return[q[0]/W+.5,q[2]/D+.5]},def:function(q,n){var a=q[0]/(W/2),b=q[2]/(D/2),e=Math.max(Math.abs(a),Math.abs(b));if(n[1]>.5)q[1]-=.0085*(1-e*e);q[0]*=1-.115*(1-b)/2}});
  return{legno:m.fatto(),paglia:p.fatto()}}

/* ---- la botte: ventiquattro doghe, quattro cerchi, sei ripiani da quattro bottiglie ---- */
function botte(){var H=.92,Rb=.325,Re=.258,A=52.5*PI/180,Y1=.135,Y2=.803,N=24,TH=.024,m=new Mucchio(),f=new Mucchio(),d=new Mucchio(),b=new Mucchio(),c=[new Mucchio(),new Mucchio(),new Mucchio()],k,j;
  function R(y){var t=(y-H/2)/(H/2);return Rb-(Rb-Re)*t*t}
  function doga(a0,a1,y0,y1,nv){var ou=rnd(),ov=rnd(),g=.0035;m.sup(6,nv,function(u,v){var t=a0+g+(a1-a0-2*g)*u,y=y0+(y1-y0)*v,q=2*u-1,r=R(y)-.0042*Math.pow(Math.abs(q),5);return[r*Math.sin(t),y,r*Math.cos(t),y+ou,u*.085+ov]},1)}
  for(k=0;k<N;k++){var a0=(k-.5)*2*PI/N,a1=a0+2*PI/N,am=(a0+a1)/2;if(am>PI)am-=2*PI;if(Math.abs(am)<A){doga(a0,a1,0,Y1,4);doga(a0,a1,Y2,H,4)}else doga(a0,a1,0,H,22)}
  /* spessore delle doghe intorno alla bocca, bordo in alto, fondo e interno */
  for(k=-1;k<2;k+=2)(function(s){m.sup(2,16,function(u,v){var y=Y1+(Y2-Y1)*v,r=R(y)-TH*u;return[s*r*Math.sin(A),y,r*Math.cos(A),y+.3,u*.03+.2]},s)})(k);
  m.sup(24,1,function(u,v){var t=-A+2*A*u,r=R(Y1)-TH*2*v;return[r*Math.sin(t),Y1,r*Math.cos(t),u*.6,v*.05+.4]},1);
  m.sup(48,1,function(u,v){var t=2*PI*u,r=R(H)-.004-TH*v;return[r*Math.sin(t),H,r*Math.cos(t),u*1.6,v*.03+.6]},1);
  d.luce=function(x,y,z){return .30+.35*liv(z,-.3,.2)};
  d.sup(36,12,function(u,v){var t=A+(2*PI-2*A)*u,y=.02+(H-.05)*v,r=R(y)-TH;return[r*Math.sin(t),y,r*Math.cos(t),y+.1,u*1.4]},-1);
  d.sup(24,1,function(u,v){var t=-A+2*A*u,r=R(Y2)-TH*2*v;return[r*Math.sin(t),Y2,r*Math.cos(t),u*.6,v*.05+.4]},-1);
  m.sup(48,6,function(u,v){var t=2*PI*u,r=(R(H)-TH)*(v+.0001);return[r*Math.sin(t),H-.020,r*Math.cos(t),r*Math.sin(t)+.5,r*Math.cos(t)*1.0+.5]},1);
  m.sup(48,1,function(u,v){var t=2*PI*u,r=R(H)-TH-.0002;return[r*Math.sin(t),H-.020+.020*v,r*Math.cos(t),u,v*.02]},-1);
  /* i cerchi di ferro */
  [[.012,.048],[.082,.118],[.820,.856],[.880,.912]].forEach(function(q){f.sup(64,[0,.12,.5,.88,1],function(u,v){var t=2*PI*u,y=q[0]+(q[1]-q[0])*v,r=R(y)+(v<.05||v>.95?.0002:.0042);return[r*Math.sin(t),y,r*Math.cos(t),u,v]},1);
    [.10,.17].forEach(function(o){var t=-.62+o,y=(q[0]+q[1])/2,r=R(y)+.0042,M=new T.Matrix4().makeRotationY(t).multiply(new T.Matrix4().makeTranslation(0,y,r)).multiply(new T.Matrix4().makeRotationX(PI/2));f.gira(M).tornio(0,0,0,[[0,.0052],[.0018,.0046],[.0034,.0001]],10,2).gira()})});
  /* ripiani con i colli appoggiati negli incavi */
  var ZF=Rb*Math.cos(A)-.012,PX=.107,PB=[[0,.0001],[.0005,.0330],[.006,.0372],[.018,.0380],[.180,.0380],[.200,.0360],[.226,.0230],[.244,.0155],[.262,.0142],[.302,.0138]],PC=[[0,.0149],[.004,.0153],[.052,.0150],[.054,.0162],[.060,.0162],[.0605,.0001]];
  for(j=0;j<6;j++){var y=Y1+.006+j*.111,w=2*Math.sqrt(Math.pow(R(y)-TH,2)-ZF*ZF)-.004;
    d.asse(0,y+.004,-.02,w*.98,.012,.40,.002,0);
    (function(y,w){function su(x){var h=.030;for(var q=0;q<4;q++){var e=x-(q-1.5)*PX;if(Math.abs(e)<.0178)h=Math.min(h,.030-Math.sqrt(.0178*.0178-e*e)*.98)}return h}
      var ou=rnd(),ov=rnd();m.luce=function(x,yy,z,a,b){return .9};
      m.sup(150,1,function(u,v){var x=(u-.5)*w;return[x,y+.010+su(x)*v,ZF,x+ou,v*.03+ov]},1);m.sup(150,1,function(u,v){var x=(u-.5)*w;return[x,y+.010+su(x),ZF-.016*v,x+ou,v*.02+ov]},1);m.luce=null})(y,w);
    for(k=0;k<4;k++){var x=(k-1.5)*PX,M=new T.Matrix4().makeTranslation(x,y+.010+.0305+.0005,ZF-.262+(rnd()-.5)*.010).multiply(new T.Matrix4().makeRotationX(PI/2));b.gira(M).tornio(0,0,0,PB,20,3).gira();
      M=M.clone().multiply(new T.Matrix4().makeTranslation(0,.2445,0));c[(j*7+k*5)%3].gira(M).tornio(0,0,0,PC,16,2).gira()}}
  return{legno:m.fatto(),dentro:d.fatto(),ferro:f.fatto(),vetro:b.fatto(),capsule:c.map(function(x){return x.fatto()})}}

/* ---- la parete Etna: 280 × 230 × 50, con il vano da 124 × 78 al centro. Il davanti della base è a z=0 ---- */
function parete(){var m=new Mucchio(),d=new Mucchio(),v=new Mucchio(),o=new Mucchio(),e=new Mucchio(),l=[new Mucchio(),new Mucchio(),new Mucchio()],k,s,ZS=-.135,YB=.575,YT=2.105;
  function A(M,x0,x1,y0,y1,z0,z1,g,r){return M.asse((x0+x1)/2,(y0+y1)/2,(z0+z1)/2,x1-x0,y1-y0,z1-z0,r||.003,g)}
  function pomo(x,y,z){o.gira(new T.Matrix4().makeTranslation(x,y,z).multiply(new T.Matrix4().makeRotationX(PI/2))).tornio(0,0,0,[[0,.013],[.003,.013],[.0045,.006],[.012,.0055],[.017,.0125],[.023,.0135],[.028,.0085],[.0295,.0001]],16,3).gira()}
  /* sportello con cornice e bugna; se arco, la bugna ha la testa a cappello */
  function anta(x0,x1,y0,y1,z,arco,vetro){var t=.058,g=.0022;x0+=g;x1-=g;y0+=g;y1-=g;A(m,x0,x0+t,y0,y1,z-.022,z,1);A(m,x1-t,x1,y0,y1,z-.022,z,1);A(m,x0+t,x1-t,y0,y0+t,z-.022,z,0);
    var a0=x0+t,a1=x1-t,b0=y0+t,b1=y1-t,xm=(a0+a1)/2,hw=(a1-a0)/2,ar=arco?Math.min(.075,hw*.42):0;
    function testa(x){if(!ar)return b1;var q=Math.abs((x-xm)/hw);return b1-ar*(q<.32?0:Math.pow((q-.32)/.68,1.55))}
    /* traversa alta, ritagliata sotto ad arco */
    var ou=rnd(),ov=rnd();m.sup(40,1,function(u,w){var x=a0+(a1-a0)*u,y=testa(x);return[x,y+(y1-y)*w,z,x+ou,(y+(y1-y)*w)+ov]},1);m.sup(40,1,function(u,w){var x=a0+(a1-a0)*u;return[x,testa(x),z-.02*w,x+ou,w*.02+ov]},-1);A(m,a0-.001,a1+.001,b1+.002,y1,z-.022,z-.0006,0);
    if(vetro){v.sup(1,1,function(u,w){return[a0+(a1-a0)*u,b0+(b1-b0)*w,z-.012,0,0]},1);
      var nr=vetro;A(m,xm-.006,xm+.006,b0,b1,z-.018,z-.005,1,.002);for(var q=1;q<nr;q++){var yy=b0+(b1-ar-b0)*q/nr;A(m,a0,a1,yy-.006,yy+.006,z-.018,z-.005,0,.002)}}
    else{var ou2=rnd(),ov2=rnd(),P=[0,.05,.12,1];m.sup(1,1,function(u,w){return[a0+(a1-a0)*u,b0+(b1-b0)*w,z-.017,b0+(b1-b0)*w+ou2,(a1-a0)*u+ov2]},1);
      /* bugna: sale dal fondo con uno smusso largo */
      var i0=.012,i1=.044;m.sup(28,[0,.0001,.5,1],function(u,w){var tt=u*4,L,x,y,W=w<=.0001?i0:i0+(i1-i0)*w,X0=a0+W,X1=a1-W,Y0=b0+W;function Y(x){return testa(x)-W}
        if(tt<1){x=X0+(X1-X0)*tt;y=Y0}else if(tt<2){x=X1;y=Y0+(Y(X1)-Y0)*(tt-1)}else if(tt<3){x=X1-(X1-X0)*(tt-2);y=Y(x)}else{x=X0;y=Y(X0)-(Y(X0)-Y0)*(Math.min(tt,4)-3)}
        return[x,y,z-(w===0?.017:.0145-.0125*w),y+ou2,x+ov2]},1);
      m.sup(28,1,function(u,w){var W=i1,x=a0+W+(a1-a0-2*W)*u,y0=b0+W,y=y0+(testa(x)-W-y0)*w;return[x,y,z-.002,y+ou2,x+ov2]},1)}}
  function cassetto(x0,x1,y0,y1,z){A(m,x0+.002,x1-.002,y0+.002,y1-.002,z-.022,z,0,.004);A(m,x0+.024,x1-.024,y0+.024,y1-.024,z-.004,z+.006,0,.0055)}
  /* piedi, zoccolo, base */
  [-1.30,-.70,.70,1.30].forEach(function(x){[-.055,-.42].forEach(function(z){m.tornio(x,0,z,[[0,.030],[.010,.040],[.034,.047],[.056,.040],[.066,.028],[.072,.030]],20,3)})});
  A(m,-1.375,1.375,.070,.118,-.49,-.004,0,.006);A(d,-1.365,1.365,.115,.545,-.485,-.028,0);
  A(m,-1.372,-1.330,.118,.540,-.03,-.006,1);A(m,1.330,1.372,.118,.540,-.03,-.006,1);A(m,-.690,-.640,.118,.540,-.03,-.004,1);A(m,.640,.690,.118,.540,-.03,-.004,1);
  A(m,-1.372,1.372,.118,.128,-.03,-.006,0);A(m,-1.372,1.372,.530,.542,-.03,-.006,0);A(m,-.012,.012,.128,.53,-.03,-.006,1);A(m,-.64,.64,.322,.334,-.03,-.006,0);
  anta(-1.330,-.690,.128,.530,-.001,true);anta(.690,1.330,.128,.530,-.001,true);pomo(-.722,.335,0);pomo(.722,.335,0);
  [[-.640,-.012],[.012,.640]].forEach(function(q){[[.128,.322],[.334,.530]].forEach(function(h){cassetto(q[0],q[1],h[0],h[1],-.001);var xm=(q[0]+q[1])/2,ym=(h[0]+h[1])/2;pomo(xm-.15,ym,.005);pomo(xm+.15,ym,.005)})});
  /* il piano che sporge */
  A(m,-1.392,1.392,.542,YB-.012,-.495,.012,0,.006);A(m,-1.400,1.400,YB-.016,YB+.012,-.5,.022,0,.011);var YV=YB+.012;
  /* torri: fianchi, fondo, vetrine */
  A(d,-1.36,1.36,YV,YT,-.497,-.482,0);
  [-1,1].forEach(function(q){var xa=q<0?-1.372:.622,xb=q<0?-.622:1.372,fuori=q<0?xa:xb,dentro=q<0?xb:xa;
    A(m,xa,xa+.026,YV,YT,-.49,ZS-.022,1);A(m,xb-.026,xb,YV,YT,-.49,ZS-.022,1);A(m,xa,xb,YT-.03,YT,-.49,ZS-.024,0);
    /* pilastrini davanti */
    A(m,q<0?xa:xb-.052,q<0?xa+.052:xb,YV,YT,ZS-.028,ZS-.004,1);A(m,q<0?xb-.074:xa,q<0?xb:xa+.074,YV,YT,ZS-.028,ZS-.004,1);
    var vx0=q<0?xa+.052:xa+.074,vx1=q<0?xb-.074:xb-.052;anta(vx0,vx1,YV+.004,YT-.004,ZS,true,4);pomo(q<0?vx1-.029:vx0+.029,1.25,ZS);
    [.96,1.33,1.70].forEach(function(y){A(d,xa+.026,xb-.026,y-.008,y+.008,-.482,ZS-.05,0)});
    /* colonnina tornita accanto al vano */
    m.tornio(q*.659,YV,ZS+.004,[[0,.030],[.040,.030],[.042,.020],[.054,.020],[.058,.028],[.072,.028],[.078,.017],[.10,.019],[.60,.0245],[.72,.0245],[1.36,.0180],[1.39,.0165],[1.396,.026],[1.410,.026],[1.415,.018],[1.428,.018],[1.434,.030],[1.518,.030]],20,4)});
  /* sopra il vano: tre sportelli, quello in mezzo a vetro */
  var YP=YV+.78;A(m,-.62,.62,YP,YP+.030,-.49,ZS-.006,0,.004);A(m,-.62,.62,YT-.03,YT,-.49,ZS-.024,0);A(m,-.62,-.598,YP+.03,YT,-.49,ZS-.024,1);A(m,.598,.62,YP+.03,YT,-.49,ZS-.024,1);A(d,-.215,-.200,YP+.03,YT,-.48,ZS-.024,1);A(d,.200,.215,YP+.03,YT,-.48,ZS-.024,1);
  A(m,-.62,.62,YP+.028,YP+.040,ZS-.028,ZS-.004,0);A(m,-.62,.62,YT-.012,YT,ZS-.028,ZS-.004,0);
  anta(-.612,-.208,YP+.04,YT-.012,ZS,true);anta(-.208,.208,YP+.04,YT-.012,ZS,true,2);anta(.208,.612,YP+.04,YT-.012,ZS,true);pomo(-.238,YP+.20,ZS);pomo(.238,YP+.20,ZS);
  A(d,-.20,.20,1.722,1.734,-.482,ZS-.05,0);
  /* cornice in tre passi, con la dentellatura */
  A(m,-1.376,1.376,YT,YT+.046,-.49,ZS+.000,0,.003);for(k=0;k<69;k++)A(m,-1.36+k*.04-.011,-1.36+k*.04+.011,YT+.047,YT+.066,ZS-.02,ZS+.012,0,.002);A(m,-1.378,1.378,YT+.046,YT+.068,-.49,ZS+.002,0,.002);
  m.sup(1,14,function(u,w){var t=w*PI/2;return[-1.386+2.772*u,YT+.068+.072*w,ZS+.012+.064*(1-Math.cos(t)),-1.4+2.8*u,w*.09]},1);
  [-1,1].forEach(function(q){m.sup(1,14,function(u,w){var t=w*PI/2,x=1.386+.012*(1-Math.cos(t));return[q*x,YT+.068+.072*w,-.49+(ZS+.012+.064*(1-Math.cos(t))+.49)*u,u*.4,w*.09]},-q)});
  A(m,-1.400,1.400,YT+.140,2.300,-.5,ZS+.092,0,.012);
  /* quello che si vede dietro i vetri: piatti, bicchieri, libri */
  function piatto(x,y,z,r,k){e.gira(new T.Matrix4().makeTranslation(x,y+r*.985,z).multiply(new T.Matrix4().makeRotationX(PI/2-.16))).tornio(0,0,0,[[0,.0001],[.0002,r*.55],[.003,r*.62],[.013,r*.97],[.0145,r],[.0135,r*.97],[.006,r*.60],[.005,.0001]],30,2).gira()}
  function calice(x,y,z){v.gira(new T.Matrix4().makeTranslation(x,y,z)).tornio(0,0,0,[[0,.030],[.003,.028],[.006,.005],[.075,.004],[.085,.012],[.110,.032],[.145,.037],[.175,.031]],18,3).gira()}
  function tazza(x,y,z){e.gira(new T.Matrix4().makeTranslation(x,y,z)).tornio(0,0,0,[[0,.020],[.006,.024],[.035,.040],[.066,.044],[.0665,.041],[.036,.036],[.010,.0001]],20,2).gira()}
  function libri(x0,x1,y,z){var x=x0;while(x<x1-.02){var w=.018+rnd()*.026,h=.16+rnd()*.10;A(l[Math.floor(rnd()*3)],x,x+w-.0015,y,y+h,z-.15,z,1,.002);x+=w}}
  [-1,1].forEach(function(q){var x=q*.985;piatto(x-.12,YV+.02,-.42,.105);piatto(x+.13,YV+.02,-.42,.105);tazza(x-.02,YV+.004,-.30);tazza(x+.15,YV+.004,-.29);piatto(x,.968,-.43,.125);piatto(x-.2,.968,-.42,.085);piatto(x+.2,.968,-.42,.085);
    [-.19,-.095,0,.095,.19].forEach(function(o,i){calice(x+o,1.338,-.33+(i%2)*.05)});libri(x-.26,x+.10,1.708,-.27);tazza(x+.18,1.708,-.30)});
  piatto(0,YP+.045,-.42,.12);piatto(-.02,1.734,-.42,.10);calice(-.13,1.734,-.32);calice(.13,1.734,-.32);tazza(.12,YP+.036,-.3);tazza(-.12,YP+.036,-.3);
  return{legno:m.fatto(),dentro:d.fatto(),vetro:v.fatto(),ottone:o.fatto(),ceramica:e.fatto(),libri:l.map(function(x){return x.fatto()}),vano:{x0:-.62,x1:.62,y0:YV,y1:YV+.78,z:-.40}}}

return{C:C,noce:noce,pagliaM:paglia,tavolo:tavolo,sedia:sedia,botte:botte,parete:parete,Mucchio:Mucchio,liv:liv};
};
