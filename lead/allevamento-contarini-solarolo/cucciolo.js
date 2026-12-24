/* Il cucciolo. Ogni pelo è un nastro sottile con la radice sulla pelle: la forma è fatta di ellissoidi fusi,
   le ossa la muovono, la gravità, il movimento e il dito muovono il pelo.
   Vuole three.js (r128). CUCCIOLO(canvas,{on,fermo,carattere}) → comandi, oppure null senza WebGL.
     inquadra({x,y,h})   dove appoggia le zampe sullo schermo e quanto è alto, in punti
     fai(nome)           siedi, piedi, giu, inchino, zampa, pancia · inclina, salto, scrolla
     razza(0|1)          Maltese o Shih-Tzu, con il pelo che cambia dal naso alla coda
     lancia(v) guarda(x,y,z,secondi) medaglia(nome,cognome) luce(r,g,b) */
(function(){
'use strict';
window.CUCCIOLO=function(cv,o){
  var T=window.THREE;o=o||{};if(!T)return null;
  var r;try{r=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'})}catch(e){}
  if(!r)return null;
  r.setClearColor(0,0);
  var FERMO=!!o.fermo,PROVA=navigator.webdriver,ev=o.on||function(){},sc=new T.Scene(),cam=new T.PerspectiveCamera(24,1,.5,80),rad=new T.Object3D(),PI=Math.PI;sc.add(rad);
  var seme=7;function rnd(){seme|=0;seme=seme+0x6D2B79F5|0;var t=Math.imul(seme^seme>>>15,1|seme);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
  function clamp(v,a,z){return v<a?a:v>z?z:v}
  function ss(a,b,v){v=clamp((v-a)/(b-a),0,1);return v*v*(3-2*v)}
  function V(x,y,z){return new T.Vector3(x,y,z)}

  /* ---- le ossa, con i perni in posa seduta: [nome, padre, x, y, z] ---- */
  var OS=[['bacino',-1,0,.7,-.46],['petto',0,0,1.12,-.32],['collo',1,0,1.9,-.02],['testa',2,0,2.3,.14],['mascella',3,0,2.4,.8],
    ['orS',3,-.74,3.12,.34],['orD',3,.74,3.12,.34],['asS',1,-.38,1.4,.2],['zaS',7,-.38,.64,.4],['asD',1,.38,1.4,.2],['zaD',9,.38,.64,.4],
    ['coS',0,-.55,.78,-.42],['piS',11,-.8,.28,-.05],['coD',0,.55,.78,-.42],['piD',13,.8,.28,-.05],['cd1',0,0,.55,-1.02],['cd2',15,0,1.05,-1.4],['cd3',16,0,1.6,-1.5],
    ['paS',3,-.385,2.7,1.075],['paD',3,.385,2.7,1.075]],
    NO={},IX={},NODI=OS.map(function(q,i){var n=new T.Object3D();n.rotation.order='YXZ';NO[q[0]]=n;IX[q[0]]=i;return n}),MB=OS.map(function(){return new T.Matrix4()}),INV=[];
  OS.forEach(function(q,i){var n=NODI[i],p=q[1];if(p<0){rad.add(n);n.position.set(q[2],q[3],q[4])}else{NODI[p].add(n);n.position.set(q[2]-OS[p][2],q[3]-OS[p][3],q[4]-OS[p][4])}
    INV.push(new T.Matrix4().makeTranslation(-q[2],-q[3],-q[4]))});

  /* ---- la forma: zona, osso, centro, raggi, rotazione, pelo, sollevamento, quanto fitto ---- */
  var H=[0,2.72,.38],F=[],GR=[0,0,0,0,0,1,2,3,3,4,4,5,5,6,6,7,7,7,0,0];
  function f(z,b,c,ra,ro,l,s,q){var e=null;if(ro){var m=new T.Matrix4().makeRotationFromEuler(new T.Euler(ro[0],ro[1],ro[2])).elements;e=[m[0],m[1],m[2],m[4],m[5],m[6],m[8],m[9],m[10]]}F.push({z:z,b:b,g:GR[b],c:c,r:ra,R:e,l:l,s:s,q:q,m:Math.max(ra[0],ra[1],ra[2])})}
  function ft(z,b,x,y,k,ra,ro,l,s,q){f(z,b,[x+H[0],y+H[1],k+H[2]],ra,ro,l,s,q)}
  ft('cranio',3,0,.08,-.05,[1,.9,.9],null,.31,.62,2.7);
  [-1,1].forEach(function(a){
    ft('guancia',3,a*.44,-.26,.3,[.46,.42,.44],null,.29,.5,1.8);
    ft('baffo',3,a*.135,-.32,1,[.175,.148,.19],null,.13,.35,2.8);
    ft('arcata',3,a*.37,.21,.63,[.24,.12,.2],null,.17,.55,1.7);
    ft('orecchio',a<0?5:6,a*1.03,-.12,.06,[.16,.6,.36],[0,0,a*.2],.42,.25,1.9);
    f('gamba',a<0?7:9,[a*.38,1.05,.3],[.24,.5,.26],[-.16,0,0],.25,.4,1.9);
    f('gamba',a<0?8:10,[a*.38,.46,.44],[.19,.38,.21],[-.1,0,0],.22,.4,2);
    f('zampa',a<0?8:10,[a*.39,.17,.58],[.25,.17,.3],null,.13,.45,2.6);
    f('coscia',a<0?11:13,[a*.72,.55,-.18],[.36,.5,.55],null,.31,.45,1.8);
    f('zampa',a<0?12:14,[a*.82,.16,.38],[.23,.16,.38],null,.13,.45,2.4);
    [-.135,0,.135].forEach(function(d){f('dita',a<0?8:10,[a*.39+d,.12,.79-Math.abs(d)*.35],[.085,.1,.11],null,.09,.4,2.6);f('dita',a<0?12:14,[a*.82+d,.12,.68-Math.abs(d)*.35],[.08,.095,.11],null,.09,.4,2.2)})});
  ft('muso',3,0,-.28,.8,[.3,.225,.42],null,.17,.36,3.6);
  ft('canna',3,0,-.13,.74,[.145,.16,.44],null,.12,.36,7);
  ft('mento',4,0,-.455,.82,[.18,.105,.26],null,.15,.3,2);
  f('collo',2,[0,2,.02],[.56,.5,.52],null,.36,.5,.8);
  f('petto',1,[0,1.5,-.06],[.63,.7,.6],null,.44,.5,1.2);
  f('corpo',0,[0,.86,-.42],[.77,.74,.8],null,.34,.45,1.5);
  f('coda',15,[0,.78,-1.25],[.14,.38,.17],[-.62,0,0],.34,.42,2.4);
  f('coda',16,[0,1.32,-1.48],[.13,.36,.15],[-.16,0,0],.42,.42,3.4);
  f('coda',17,[0,1.8,-1.42],[.12,.33,.13],[.3,0,0],.5,.42,3.6);

  /* distanza dalla pelle (di un gruppo, o di tutto con g<0), normale e le due ossa più vicine */
  var KF=.085,pesi=new Float32Array(OS.length),Q={d:0,x:0,y:0,z:0,b0:0,b1:0,w:0,mn:0};
  function campo(x,y,z,gr){var s=0,gx=0,gy=0,gz=0,i,e,mn=9;for(i=0;i<pesi.length;i++)pesi[i]=0;
    for(i=0;i<F.length;i++){e=F[i];if(gr>=0&&e.g!==gr)continue;var a=x-e.c[0],b=y-e.c[1],c=z-e.c[2],q=e.m+.75;if(a*a+b*b+c*c>q*q)continue;
      var R=e.R,u=a,v=b,w=c;if(R){u=a*R[0]+b*R[1]+c*R[2];v=a*R[3]+b*R[4]+c*R[5];w=a*R[6]+b*R[7]+c*R[8]}
      var r0=e.r[0],r1=e.r[1],r2=e.r[2],n0=u/r0,n1=v/r1,n2=w/r2,k0=Math.sqrt(n0*n0+n1*n1+n2*n2)+1e-6,h0=n0/r0,h1=n1/r1,h2=n2/r2,k1=Math.sqrt(h0*h0+h1*h1+h2*h2)+1e-6,d=k0*(k0-1)/k1;
      if(d<mn)mn=d;if(d>.6)continue;var p=Math.exp(-d/KF);s+=p;pesi[e.b]+=p;h0/=k1;h1/=k1;h2/=k1;
      if(R){gx+=p*(h0*R[0]+h1*R[3]+h2*R[6]);gy+=p*(h0*R[1]+h1*R[4]+h2*R[7]);gz+=p*(h0*R[2]+h1*R[5]+h2*R[8])}else{gx+=p*h0;gy+=p*h1;gz+=p*h2}}
    if(!s){Q.d=9;Q.mn=9;return Q}
    Q.d=-KF*Math.log(s);var l=Math.sqrt(gx*gx+gy*gy+gz*gz)+1e-9;Q.x=gx/l;Q.y=gy/l;Q.z=gz/l;Q.mn=mn;
    var b0=0,b1=0,p0=-1,p1=-1;for(i=0;i<pesi.length;i++){if(pesi[i]>p0){p1=p0;b1=b0;p0=pesi[i];b0=i}else if(pesi[i]>p1){p1=pesi[i];b1=i}}
    Q.b0=b0;Q.b1=b1;Q.w=p1>0?p1/(p0+p1):0;return Q}

  /* ---- il verso del pelo ---- */
  var OC=[.385,-.02,.695],BOC=[[0,-.262],[.003,-.325],[.04,-.366],[.105,-.386],[.17,-.373],[.215,-.336]].map(function(q){var k=1.6;for(var i=0;i<60;i++){campo(q[0]+H[0],q[1]+H[1],k+H[2],0);if(Q.d<.004)break;k-=Math.min(.08,Math.max(.004,Q.d*.7))}return[q[0],q[1],k+.012]});
  function bocca(x,y,k){var m=9,i;x=Math.abs(x);for(i=1;i<BOC.length;i++){var a=BOC[i-1],b=BOC[i],u=b[0]-a[0],v=b[1]-a[1],w=b[2]-a[2],t=clamp(((x-a[0])*u+(y-a[1])*v+(k-a[2])*w)/(u*u+v*v+w*w),0,1),p=x-a[0]-u*t,q=y-a[1]-v*t,s=k-a[2]-w*t;m=Math.min(m,Math.sqrt(p*p+q*q+s*s))}return m}
  function verso(z,p,n){var x=p[0]-H[0],y=p[1]-H[1],k=p[2]-H[2],v,nu,cu,d;
    if(z==='cranio'||z==='arcata'){v=[x*1.1,(y+.05)+(y>0?.35:-.2),k-1.05];nu=ss(.1,-.6,k);v[1]=v[1]*(1-nu)-1.3*nu;v[2]*=1-nu*.7;if(y>.6){cu=1.4*Math.exp(-((x-.05)*(x-.05)+(k-.3)*(k-.3))/.09);v[0]+=cu*.8;v[2]+=cu*1.1}}
    else if(z==='guancia')v=[x*1.2,y-.35,(k-1.1)*.8];
    else if(z==='muso'||z==='baffo')v=[x*1.8,y+.02-.35,(k-1.3)*.8];
    else if(z==='canna')v=[x*2.4,.3,k-1.4];
    else if(z==='mento')v=[x*.8,-1,.25];
    else if(z==='orecchio')v=[x>0?.12:-.12,-1,.06];
    else if(z==='collo'||z==='petto')v=[p[0]*.5,-1,.12];
    else if(z==='corpo')v=[p[0]*.6,-1,-.25];
    else if(z==='coscia')v=[p[0]*.15,-1,.1];
    else if(z==='gamba')v=[(p[0]-(p[0]>0?.38:-.38))*.8,-1,0];
    else if(z==='zampa'||z==='dita')v=[(p[0]-(p[0]>0?.6:-.6))*.6,-.5,.7];
    else v=[p[0]*1.5+rnd()*.5-.25,1,p[1]>1.6?.35:p[1]>1.1?-.05:-.55];
    if(p[1]>2.2&&z!=='orecchio'){var ex=x-(x>0?OC[0]:-OC[0]),ey=y-OC[1],ek=k-OC[2],ed=Math.sqrt(ex*ex+ey*ey+ek*ek),ew=2.4*(1-ss(.22,.52,ed));v[0]+=ex/ed*ew;v[1]+=ey/ed*ew}
    d=v[0]*n[0]+v[1]*n[1]+v[2]*n[2];v[0]-=n[0]*d;v[1]-=n[1]*d;v[2]-=n[2]*d;d=Math.sqrt(v[0]*v[0]+v[1]*v[1]+v[2]*v[2])+1e-6;return[v[0]/d,v[1]/d,v[2]/d]}

  /* le macchie dello Shih-Tzu: 1 dove il pelo diventa castano. Più 2 dove la pancia è rosa */
  function macchia(p,b){var x=Math.abs(p[0]-H[0]),y=p[1]-H[1],k=p[2]-H[2],m=0,on=Math.sin(p[0]*5.3+p[1]*3.1)*.07+Math.sin(p[1]*7.7-p[2]*4.3)*.06;
    if(b>2&&b<7||b>17){m=ss(.12,.24,x+on*.6)*ss(-.62,-.3,y+on+x*.35);if(k>.62)m*=1-ss(.72,.92,k+on);if(y<-.06)m*=1-ss(.52,.7,k+on*.5)*(1-ss(.31,.43,x));if(b===5||b===6||b>17)m=1}
    else{var s=Math.sin(p[0]*1.9+1.2)+Math.sin(p[1]*2.3+p[2]*2.1)+on*4;m=ss(.35,.75,s)*ss(.1,-.25,p[2]);if(b===15)m=1}
    m=clamp(m,0,1);if(b===0&&p[2]>-.05&&Math.abs(p[0])<.5&&p[1]>.2&&p[1]<1.2)m=2;return m}

  /* ---- si piantano i peli, a ciocche ---- */
  var CIO=o.ciocche||4700,PER=9,N=0,MAX=CIO*PER+1040,CAMPI=[['iP',3],['iN',3],['iD',3],['iA',4],['iB',4],['iC',4]],DA=CAMPI.map(function(q){return new Float32Array(MAX*q[1])}),pel=new T.InstancedBufferGeometry();
  (function(){var iP=DA[0],iN=DA[1],iD=DA[2],iA=DA[3],iB=DA[4],iC=DA[5],area=0,i,j;F.forEach(function(e){var a=e.r;e.a=e.q*(a[0]*a[1]+a[1]*a[2]+a[0]*a[2]);area+=e.a});
    function direz(){var z=rnd()*2-1,a=rnd()*6.2832,s=Math.sqrt(1-z*z);return[s*Math.cos(a),s*Math.sin(a),z]}
    function posa(p,g,una){for(var k=una?1:0;k<2;k++){campo(p[0],p[1],p[2],g);p[0]-=Q.x*Q.d;p[1]-=Q.y*Q.d;p[2]-=Q.z*Q.d}campo(p[0],p[1],p[2],g)}
    function chiusa(p,n){var a=1;[.12,.3,.6].forEach(function(s){campo(p[0]+n[0]*s,p[1]+n[1]*s,p[2]+n[2]*s,-1);a*=clamp(.35+.65*Q.d/s,0,1)});return a}
    function lunga(e,p){var x=Math.abs(p[0]-H[0]),y=p[1]-H[1],k=p[2]-H[2],l=e.l;
      if(e.b===3||e.b===4){var d=Math.sqrt((x-OC[0])*(x-OC[0])+(y-OC[1])*(y-OC[1])+(k-OC[2])*(k-OC[2]));if(d<.225)return 0;var df=Math.sqrt((x-OC[0])*(x-OC[0])+(y-OC[1])*(y-OC[1]));if(df<.212&&k>.6)return 0;l*=.3+.7*ss(.22,.6,d);if(k>.6)l=Math.min(l,.095+Math.max(0,df-.2)*1.6);
        var qy=(y+.165)/(y>-.165?.125:.15),q=Math.sqrt(x*x/.036+qy*qy+(k-1.2)*(k-1.2)/.018);if(q<1)return 0;q=Math.sqrt(x*x+(y+.15)*(y+.15)+(k-1.2)*(k-1.2));l*=.7+.3*ss(.16,.45,q);
        if(k>.5&&y<-.1){var bm=bocca(p[0]-H[0],y,k);if(bm<.03)return 0;l=Math.min(l,.03+(bm-.03)*(y>-.36?1.15:1.8))}
        if(e.z==='cranio'&&y>.5){var cx=p[0]-H[0]-.05;l*=1+.3*ss(.5,.9,y)*ss(-.6,.2,k)+.75*Math.exp(-(cx*cx+(k-.3)*(k-.3))/.075)}}
      if(e.z==='corpo'||e.z==='coscia'){if(p[1]<.45)l*=.6;if(e.b===0&&p[2]>-.05&&Math.abs(p[0])<.45&&p[1]<1.15)l*=.42}
      return l}
    for(i=0;i<F.length;i++){var e=F[i],quanti=Math.round(CIO*e.a/area),fatti=0,prove=0;
      while(fatti<quanti&&prove<quanti*9){prove++;var q=direz(),R=e.R,u=q[0]*e.r[0],v=q[1]*e.r[1],w=q[2]*e.r[2];
        var p=R?[u*R[0]+v*R[3]+w*R[6],u*R[1]+v*R[4]+w*R[7],u*R[2]+v*R[5]+w*R[8]]:[u,v,w];p[0]+=e.c[0];p[1]+=e.c[1];p[2]+=e.c[2];
        campo(p[0],p[1],p[2],e.g);if(Q.mn<-.07)continue;posa(p,e.g);var L0=lunga(e,p);if(!L0||(p[1]<.05&&Q.y<-.8)||(e.q>2&&(e.z==='zampa'||e.z==='dita')&&Q.y<-.6))continue;fatti++;
        var n0=[Q.x,Q.y,Q.z],d0=verso(e.z,p,n0),ao=chiusa(p,n0),rl=(.82+rnd()*.36)*(e.b===3&&ao<.62?.38:1),rs=rnd();
        for(j=0;j<PER&&N<MAX;j++){var s=j?Math.min(.115,.05+L0*.22):0,c=[p[0]+(rnd()-.5)*2*s,p[1]+(rnd()-.5)*2*s,p[2]+(rnd()-.5)*2*s];if(j)posa(c,e.g,true);else campo(c[0],c[1],c[2],e.g);var L=j?lunga(e,c):L0;if(!L)continue;
          var k3=N*3,k4=N*4,n=[Q.x,Q.y,Q.z],dd=n[0]*d0[0]+n[1]*d0[1]+n[2]*d0[2],kc=Math.min(1,L*2.6);
          iP[k3]=c[0];iP[k3+1]=c[1];iP[k3+2]=c[2];iN[k3]=n[0];iN[k3+1]=n[1];iN[k3+2]=n[2];iD[k3]=d0[0]-n[0]*dd;iD[k3+1]=d0[1]-n[1]*dd;iD[k3+2]=d0[2]-n[2]*dd;
          iA[k4]=L*rl*(.8+rnd()*.4);iA[k4+1]=.8+rnd()*.5;iA[k4+2]=rnd();iA[k4+3]=ao;
          iB[k4]=Q.b0;iB[k4+1]=Q.b1;iB[k4+2]=Q.w;iB[k4+3]=macchia(c,Q.b0);
          iC[k4]=(p[0]-c[0])*kc;iC[k4+1]=(p[1]-c[1])*kc;iC[k4+2]=(p[2]-c[2])*kc;iC[k4+3]=clamp(e.s+(rs-.5)*.3,.08,.95);N++}}}
    /* le palpebre */
    [-1,1].forEach(function(a){for(i=0;i<520&&N<MAX;i++){var az=(rnd()-.5)*2.9,el=-.6+rnd()*1.7,n=[Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)],u=[n[0]*.5,1,-.2],dd=n[0]*u[0]+n[1]*u[1]+n[2]*u[2],k3=N*3,k4=N*4,c=[a*OC[0]+H[0],OC[1]+H[1],OC[2]+H[2]];
      for(j=0;j<3;j++){iP[k3+j]=c[j]+n[j]*.214;iN[k3+j]=n[j];iD[k3+j]=u[j]-n[j]*dd}
      iA[k4]=.07+rnd()*.05;iA[k4+1]=.75;iA[k4+2]=rnd();iA[k4+3]=.95;iB[k4]=iB[k4+1]=a<0?18:19;iB[k4+2]=0;iB[k4+3]=1;iC[k4+3]=.3;N++}});
    /* mescolati: se il telefono fatica se ne disegnano meno, senza buchi */
    var ord=new Uint32Array(N);for(i=0;i<N;i++)ord[i]=i;for(i=N-1;i>0;i--){var g=Math.floor(rnd()*(i+1)),h=ord[i];ord[i]=ord[g];ord[g]=h}
    CAMPI.forEach(function(q,k){var A=DA[k],m=q[1],Z=new Float32Array(N*m),a,b;for(i=0;i<N;i++){a=ord[i]*m;b=i*m;for(j=0;j<m;j++)Z[b+j]=A[a+j]}pel.setAttribute(q[0],new T.InstancedBufferAttribute(Z,m))});DA=null;
  })();

  /* ---- colori e luce, uguali per pelo e pelle ---- */
  var U0={B:{value:MB},uL:{value:V(-.42,.62,.72).normalize()},uL2:{value:V(.75,.35,-.6).normalize()},uGi:{value:V(1,1,1)},uT:{value:0},uPal:{value:0},uLar:{value:.0068},uRaz:{value:0},uTesta:{value:V(0,3,0)},uNaso:{value:V(H[0],H[1]-.1,H[2]+1.1)},uResp:{value:0},uCol:{value:0},uAp:{value:0},
    uVc:{value:V(0,0,0)},uWc:{value:V(0,0,0)},uCc:{value:V(0,1.5,0)},uVt:{value:V(0,0,0)},uWt:{value:V(0,0,0)},uCt:{value:V(0,2.7,.3)},
    uTo:{value:[new T.Vector4(0,-9,0,0),new T.Vector4(0,-9,0,0),new T.Vector4(0,-9,0,0)]},uTd:{value:[V(0,0,0),V(0,0,0),V(0,0,0)]},
    cA:{value:new T.Color('#fffdf7')},cB:{value:new T.Color('#c9925a')},cB2:{value:new T.Color('#5a3a26')},cR:{value:new T.Color('#f6cfc4')}};
  var LUCE='uniform vec3 uL,uL2,uGi,cA,cB,cB2,cR,uTesta,uNaso;uniform float uRaz;'+
   'float ombra(vec3 p){vec3 c=uTesta-p;float b=max(dot(c,uL),0.);float d=length(c-uL*b);return 1.-(1.-smoothstep(.55,1.55,d))*smoothstep(.5,1.6,b)*.75;}'+
   'float cambio(vec3 p){return smoothstep(0.,.16,uRaz*1.2-length(p-uNaso)/4.9);}'+
   'vec3 corto(vec3 p){float m=smoothstep(0.,.3,uRaz)*step(2.05,p.y)*step(.93,p.z);p.x*=1.+.1*m*smoothstep(.93,1.3,p.z);p.z=mix(p.z,.93+(p.z-.93)*.56,m);return p;}'+
   'vec3 luce(vec3 base,vec3 n,vec3 v,float occ,float om,float riga){float k=dot(n,uL)*.5+.5;k=k*k;float h=n.y*.5+.5;'+
   'vec3 amb=mix(vec3(.845,.875,.85),vec3(1.,1.,.985),h);occ=mix(.45,1.,occ);vec3 c=base*(amb*occ+vec3(.21,.19,.15)*k*om*(.3+.7*occ));'+
   'float bo=pow(1.-max(dot(n,v),0.),2.5);c+=base*vec3(.22,.23,.21)*bo*(.35+.65*max(dot(n,uL2),0.)+.25*h)*riga;return c*uGi;}';
  var TT=[0,.22,.45,.7,1],vt=[],ix=[];
  TT.forEach(function(t,i){vt.push(t,-1,0,t,1,0);if(i<TT.length-1){var a=i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}});
  pel.setAttribute('position',new T.Float32BufferAttribute(vt,3));pel.setIndex(ix);pel.instanceCount=N;
  var mp=new T.ShaderMaterial({uniforms:U0,side:T.DoubleSide,alphaToCoverage:true,
    vertexShader:'attribute vec3 iP,iN,iD;attribute vec4 iA,iB,iC;uniform mat4 B[20];uniform float uT,uPal,uLar,uResp,uCol,uAp;uniform vec3 uVc,uWc,uCc,uVt,uWt,uCt;uniform vec4 uTo[3];uniform vec3 uTd[3];varying vec3 vC;varying vec2 vS;'+LUCE+
    'void main(){float t=position.x,rn=iA.z;mat4 M=B[int(iB.x+.5)]*(1.-iB.z)+B[int(iB.y+.5)]*iB.z;mat3 R=mat3(M);float testa=step(2.5,iB.x)*step(iB.x,6.5)+step(17.5,iB.x),busto=step(iB.x,1.5);'+
    'float m=cambio(iP),fr=m*(1.-m)*4.;vec3 P=(M*vec4(iB.x>17.5?iP:corto(iP),1.)).xyz,N=normalize(R*iN),D=normalize(R*iD),C=R*iC.xyz;P+=N*uResp*busto;'+
    'float L=iA.x*(1.+fr*.5+m*testa*mix(0.,mix(.22,.6,step(iP.z,1.02)),step(iP.z,1.22)));if(iB.x>17.5)L*=smoothstep(.1,.55,uPal);'+
    'float fa=(1.-smoothstep(.05,.24,abs(iP.y-1.79-(iP.z*.22))))*step(iB.x,2.5)*step(.5,iB.x)*uCol;L*=1.-.72*fa;'+
    'vec3 j=fract(vec3(rn*17.3,rn*91.7,rn*53.1))-.5;vec3 d0=normalize(mix(D,N,clamp(iC.w+fr*.3,0.,1.))+j*.3);'+
    'vec3 g=vec3(0.,-1.,0.);g-=N*min(dot(g,N),0.);vec3 d1=normalize(d0+g*1.1*(.35+L)+D*.25);'+
    'vec3 a=d0*L*.5,b=(d0*.42+d1*.58)*L;b+=C*.85;'+
    'vec3 vel=mix(uVc+cross(uWc,P-uCc),uVt+cross(uWt,P-uCt),testa);float lv=length(vel);vel*=min(1.,7./(lv+.01));b-=vel*L*.085;'+
    'b+=vec3(sin(uT*1.7+P.x*2.1+P.y*1.3),.3*sin(uT*2.3+P.x*3.),cos(uT*1.3+P.y*2.))*L*.035;'+
    'for(int i=0;i<3;i++){vec3 e=P-uTo[i].xyz;float q=exp(-dot(e,e)*3.4)*uTo[i].w;b+=(uTd[i]*.95-N*.42)*L*q;a-=N*L*.22*q;}'+
    'b*=min(1.,L*1.04/(length(b)+1e-5));'+
    'vec3 X=P+2.*t*(1.-t)*a+t*t*b,Tn=normalize(2.*(1.-2.*t)*a+2.*t*b+1e-5);'+
    'vec3 q=normalize(cross(Tn,N)+1e-4);X+=q*sin(t*6.+rn*31.)*.02*L*t;'+
    'vec3 Vi=normalize(cameraPosition-X),S=normalize(cross(Tn,Vi));float w=uLar*iA.y*(1.-.9*pow(t,1.6));X+=S*position.y*w;'+
    'float ro=step(1.5,iB.w),mm=smoothstep(.22,.78,iB.w-2.*ro+(rn-.5)*.62)*m*step(.02,iB.w);vec3 base=mix(mix(cA,cR,ro*.55*(1.-t*.6)*uAp),mix(cB,cB2,clamp(t*.44+rn*.26-.17+step(4.5,iB.x)*step(iB.x,6.5)*.38*(1.-smoothstep(2.35,3.2,iP.y))+testa*.05,0.,1.)),mm)*(.955+.09*fract(rn*7.7));'+
    'vec3 n=normalize(N+Tn*.42*t);float occ=mix(iA.w,1.,.65*uAp)*mix(.77,1.,smoothstep(-.1,.8,t));'+
    'vC=luce(base,n,Vi,occ,ombra(P),smoothstep(.1,.9,t));vS=vec2(position.y,t);gl_Position=projectionMatrix*viewMatrix*vec4(X,1.);}',
    fragmentShader:'varying vec3 vC;varying vec2 vS;void main(){float a=1.-smoothstep(.72,1.,vS.y)*.85;gl_FragColor=vec4(vC*(1.-.07*min(1.,vS.x*vS.x)),a);}'});
  var me=new T.Mesh(pel,mp);me.frustumCulled=false;sc.add(me);

  /* la pelle sotto: riempie dove il pelo lascia vedere */
  (function(){var gp=[],gn=[],gb=[],gi=[],g0=new T.SphereGeometry(1,18,12);
    F.forEach(function(e){var base=gp.length/3,a=g0.attributes.position,R=e.R;for(var i=0;i<a.count;i++){var x=a.getX(i),y=a.getY(i),z=a.getZ(i),k=.965,u=x*e.r[0]*k,v=y*e.r[1]*k,w=z*e.r[2]*k,n0=x/e.r[0],n1=y/e.r[1],n2=z/e.r[2],l=Math.sqrt(n0*n0+n1*n1+n2*n2),P;n0/=l;n1/=l;n2/=l;
        if(R){P=[u*R[0]+v*R[3]+w*R[6]+e.c[0],u*R[1]+v*R[4]+w*R[7]+e.c[1],u*R[2]+v*R[5]+w*R[8]+e.c[2]];gn.push(n0*R[0]+n1*R[3]+n2*R[6],n0*R[1]+n1*R[4]+n2*R[7],n0*R[2]+n1*R[5]+n2*R[8])}
        else{P=[u+e.c[0],v+e.c[1],w+e.c[2]];gn.push(n0,n1,n2)}gp.push(P[0],P[1],P[2]);gb.push(e.b,macchia(P,e.b))}
      var id=g0.index.array;for(i=0;i<id.length;i++)gi.push(id[i]+base)});
    /* i cuscinetti sotto le zampe */
    [[8,-.39,.58],[10,.39,.58],[12,-.82,.42],[14,.82,.42]].forEach(function(q){[[0,-.05,.115,.1],[-.125,.13,.052,.055],[0,.175,.052,.058],[.125,.13,.052,.055]].forEach(function(c){var base=gp.length/3,a=g0.attributes.position;for(var i=0;i<a.count;i++){gp.push(q[1]+c[0]+a.getX(i)*c[2],.02+a.getY(i)*.04,q[2]+c[1]+a.getZ(i)*c[3]);gn.push(a.getX(i)*.6,a.getY(i),a.getZ(i)*.6);gb.push(q[0],9)}
      var id=g0.index.array;for(i=0;i<id.length;i++)gi.push(id[i]+base)})});
    var ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(gp,3));ge.setAttribute('normal',new T.Float32BufferAttribute(gn,3));ge.setAttribute('iBo',new T.Float32BufferAttribute(gb,2));ge.setIndex(gi);
    var pe=new T.Mesh(ge,new T.ShaderMaterial({uniforms:U0,vertexShader:'attribute vec2 iBo;uniform mat4 B[20];uniform float uResp,uAp;varying vec3 vC;'+LUCE+
      'void main(){mat4 M=B[int(iBo.x+.5)];vec3 P=(M*vec4(corto(position),1.)).xyz,n=normalize(mat3(M)*normal);P+=n*uResp*step(iBo.x,1.5);float cu=step(8.,iBo.y),ro=step(1.5,iBo.y)*(1.-cu),mm=(iBo.y-2.*ro)*(1.-cu)*cambio(position);'+
      'vec3 b=mix(mix(cA*.95,cR,ro*.85*uAp),mix(cB,cB2,.28),mm);b=mix(b,vec3(.33,.22,.22),cu);vC=luce(b,n,normalize(cameraPosition-P),mix(.62,.9,cu),ombra(P),cu*.6);gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}',
      fragmentShader:'varying vec3 vC;void main(){gl_FragColor=vec4(vC,1.);}'}));pe.frustumCulled=false;sc.add(pe)})();

  /* ---- occhi, palpebre, naso, bocca, lingua ---- */
  var te=NO.testa,HT=V(H[0]-OS[3][2],H[1]-OS[3][3],H[2]-OS[3][4]),mus=new T.Group(),NERO='#1b1413';te.add(mus);mus.position.set(0,HT.y,HT.z+.55);
  var MV='varying vec3 vN,vP,vO;void main(){vO=position;vN=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*p;}';
  var mo=new T.ShaderMaterial({uniforms:{uG:{value:V(0,0,1)},uGi:U0.uGi},vertexShader:MV,
    fragmentShader:'uniform vec3 uG,uGi;varying vec3 vN,vP;float bol(vec3 n,vec3 d,float r,float s){return smoothstep(r,r+s,dot(n,normalize(d)));}'+
    'void main(){vec3 n=normalize(vN),v=normalize(-vP);float a=dot(n,normalize(uG));vec3 c=mix(vec3(.028,.016,.012),vec3(.115,.062,.036),smoothstep(.55,.78,a)*(1.-smoothstep(.84,.92,a)));'+
    'c+=vec3(.17,.09,.05)*smoothstep(.5,.92,dot(n,normalize(uG+vec3(.2,-.72,-.2))))*(1.-smoothstep(.86,.95,a));'+
    'vec3 h=reflect(-v,n);c+=vec3(.95)*bol(n,vec3(-.34,.46,.82),.968,.012);c+=vec3(.5,.62,.58)*bol(n,vec3(.36,-.28,.88),.985,.01);'+
    'c+=vec3(.16,.22,.2)*smoothstep(.1,.9,h.y)*pow(1.-max(dot(n,v),0.),1.6);gl_FragColor=vec4(c*mix(vec3(1.),uGi,.6),1.);}'});
  var occ=[-1,1].map(function(a){var g=new T.Group();g.position.set(HT.x+a*OC[0],HT.y+OC[1],HT.z+OC[2]);te.add(g);
    g.add(new T.Mesh(new T.SphereGeometry(.2,40,28),mo));
    var b=new T.Mesh(new T.TorusGeometry(.181,.026,10,40),new T.MeshBasicMaterial({color:NERO}));b.position.set(a*.008,0,.06);b.rotation.y=a*.35;g.add(b);g.userData.b=b;
    var p=NO[a<0?'paS':'paD'],c=new T.Mesh(new T.SphereGeometry(.217,36,14,0,6.2832,0,1.5708),new T.ShaderMaterial({uniforms:U0,side:T.DoubleSide,vertexShader:'varying vec3 vC,vO;'+LUCE+'void main(){vO=position;vec4 P=modelMatrix*vec4(position,1.);vC=luce(mix(vec3(.95,.93,.91),mix(cB,cB2,.3),uRaz),normalize(mat3(modelMatrix)*normal),normalize(cameraPosition-P.xyz),.8,1.,0.);gl_Position=projectionMatrix*viewMatrix*P;}',fragmentShader:'varying vec3 vC,vO;void main(){gl_FragColor=vec4(mix(vec3(.10,.075,.07),vC,smoothstep(.018,.06,vO.y)),1.);}'})),
        k=new T.Mesh(new T.TorusGeometry(.216,.012,8,44),new T.MeshBasicMaterial({color:NERO}));k.rotation.x=PI/2;c.add(k);c.rotation.x=.78;p.add(c);return g});
  [-1,1].forEach(function(a){var c=new T.CatmullRomCurve3(BOC.map(function(q){return V(a*q[0],q[1],q[2]-.55)}));mus.add(new T.Mesh(new T.TubeGeometry(c,30,.0105,6),new T.MeshBasicMaterial({color:'#3b2a28'})))});
  var gN=new T.SphereGeometry(1,40,28);(function(){var a=gN.attributes.position;for(var i=0;i<a.count;i++){var x=a.getX(i),y=a.getY(i),z=a.getZ(i);x*=1+.22*y;if(y>0)y*=.82;a.setXYZ(i,x*.165,y*.125,z*.11)}gN.computeVertexNormals()})();
  var nas=new T.Mesh(gN,new T.ShaderMaterial({uniforms:{uGi:U0.uGi},vertexShader:MV,
    fragmentShader:'uniform vec3 uGi;varying vec3 vN,vP,vO;void main(){vec3 n=normalize(vN),v=normalize(-vP);vec3 c=vec3(.075,.06,.062)+vec3(.09,.08,.085)*max(n.y,0.);'+
    'float s=pow(max(dot(n,normalize(vec3(-.25,.85,.55)+v*.4)),0.),18.);c+=vec3(.62,.64,.63)*s;vec2 q=vec2(abs(vO.x)-.076,vO.y+.025);q=mat2(.86,.5,-.5,.86)*q;float b=length(q/vec2(.037,.025));c*=mix(.12,1.,smoothstep(.7,1.15,b));'+
    'c*=mix(.3,1.,smoothstep(.0,.014,abs(vO.x)+max(vO.y+.03,0.)));gl_FragColor=vec4(c*uGi,1.);}'}));
  nas.position.set(0,-.165,1.2-.55);mus.add(nas);
  var lin=new T.Group(),gL=new T.SphereGeometry(1,28,20);(function(){var a=gL.attributes.position;for(var i=0;i<a.count;i++){var x=a.getX(i),y=a.getY(i),z=a.getZ(i);x*=1-.12*y;z*=.9;a.setXYZ(i,x*.082,y*.115-.1,z*.03+.035*y*y)}gL.computeVertexNormals()})();
  lin.add(new T.Mesh(gL,new T.ShaderMaterial({uniforms:{uGi:U0.uGi},vertexShader:MV,fragmentShader:'uniform vec3 uGi;varying vec3 vN,vP,vO;void main(){vec3 n=normalize(vN);float k=n.y*.25+.75;vec3 c=mix(vec3(.96,.56,.58),vec3(.86,.38,.43),smoothstep(-.02,.0,vO.y))*k;c*=mix(.8,1.,smoothstep(.0,.016,abs(vO.x)));c+=vec3(.5)*pow(max(dot(n,normalize(vec3(-.3,.55,.8))),0.),26.);gl_FragColor=vec4(c*uGi,1.);}'})));
  var gol=new T.Mesh(new T.SphereGeometry(1,20,14),new T.MeshBasicMaterial({color:'#4a1f22'}));gol.scale.set(.085,.04,.05);gol.position.set(0,-.385,BOC[2][2]-.585);
  lin.position.set(0,-.385,BOC[2][2]-.562);lin.rotation.x=-.12;mus.add(lin);mus.add(gol);lin.visible=gol.visible=false;

  /* ---- collare e medaglia ---- */
  var col=new T.Group();NO.collo.add(col);col.position.set(0,1.79-OS[2][3],.02-OS[2][4]);col.rotation.x=.22;col.visible=false;
  var SM='uniform vec3 uGi,cS;varying vec3 vN,vP;void main(){vec3 n=normalize(vN);float k=dot(n,normalize(vec3(-.4,.7,.7)))*.5+.5;vec3 c=cS*(.42+.75*k*k);c+=vec3(.35)*pow(max(dot(n,normalize(vec3(-.35,.75,.65))),0.),30.);gl_FragColor=vec4(c*uGi,1.);}';
  function smalto(h){return new T.ShaderMaterial({uniforms:{uGi:U0.uGi,cS:{value:new T.Color(h)}},vertexShader:MV,fragmentShader:SM})}
  (function(){var t=new T.Mesh(new T.TorusGeometry(.73,.07,12,60),smalto('#0f6a49'));t.rotation.x=PI/2;t.scale.set(1,.98,.9);col.add(t)})();
  var tm=document.createElement('canvas');tm.width=tm.height=256;var tx=new T.CanvasTexture(tm);tx.anisotropy=4;
  var med=new T.Group();med.position.set(0,-.09,.77);col.add(med);
  var dis=new T.Mesh(new T.CylinderGeometry(.33,.33,.05,48),[smalto('#c99a3c'),new T.ShaderMaterial({uniforms:{uGi:U0.uGi,uM:{value:tx}},vertexShader:'varying vec2 vU;varying vec3 vN;void main(){vU=uv;vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 uGi;uniform sampler2D uM;varying vec2 vU;varying vec3 vN;void main(){vec4 m=texture2D(uM,vU);float s=smoothstep(.35,.0,abs(vU.x*.8+vU.y-1.05+vN.x*1.3));gl_FragColor=vec4((m.rgb+vec3(.16)*s)*uGi,1.);}'}),smalto('#c99a3c')]);
  dis.rotation.x=PI/2;dis.rotation.y=PI/2;dis.position.y=-.37;med.add(dis);
  (function(){var a=new T.Mesh(new T.TorusGeometry(.055,.016,8,22),smalto('#c99a3c'));a.position.y=-.03;med.add(a)})();
  function incidi(a,b){var c=tm.getContext('2d'),g=c.createRadialGradient(100,90,20,128,128,150);g.addColorStop(0,'#f6dc93');g.addColorStop(1,'#d9ab4c');c.fillStyle=g;c.fillRect(0,0,256,256);c.strokeStyle='#8a6420';c.lineWidth=7;c.beginPath();c.arc(128,128,108,0,7);c.stroke();c.fillStyle='#4a3208';c.textAlign='center';c.textBaseline='middle';
    var R=[a,b].filter(Boolean),y=R.length>1?[104,166]:[131];R.forEach(function(s,i){var q=i&&R.length>1?50:s.length<4?104:74;do{c.font='700 '+q+'px '+(o.carattere||'Georgia,serif');q-=2}while(c.measureText(s).width>(R.length>1?(i?160:182):188)&&q>14);c.fillText(s,128,y[i])});tx.needsUpdate=true}

  /* ---- la pallina, il tappeto, le ombre ---- */
  var RP=.33,pal=new T.Mesh(new T.SphereGeometry(RP,40,28),new T.ShaderMaterial({uniforms:{uGi:U0.uGi},vertexShader:'varying vec3 vN,vP,vO;void main(){vO=position;vN=normalize(mat3(modelMatrix)*normal);vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
    fragmentShader:'uniform vec3 uGi;varying vec3 vN,vP,vO;void main(){vec3 n=normalize(vN),v=normalize(cameraPosition-vP),o=normalize(vO);float r=smoothstep(.10,.125,abs(o.y+.18*sin(atan(o.z,o.x)*2.)));vec3 b=mix(vec3(1.,.97,.93),vec3(.98,.42,.30),r);float k=dot(n,normalize(vec3(-.42,.62,.72)))*.5+.5;'+
    'vec3 c=b*(.40+.70*k*k+.1*n.y);c+=vec3(.5)*pow(max(dot(n,normalize(normalize(vec3(-.42,.62,.72))+v)),0.),46.);c+=b*.12*pow(1.-max(dot(n,v),0.),2.);gl_FragColor=vec4(c*uGi,1.);}'}));
  sc.add(pal);var CASA=V(1.36,RP,1.45),pv=V(0,0,0),pst='terra';pal.position.copy(CASA);pal.rotation.set(.5,.3,-.5);
  var tap=new T.Mesh(new T.CircleGeometry(1,96),new T.ShaderMaterial({uniforms:{uGi:U0.uGi},vertexShader:'varying vec2 vU;void main(){vU=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'uniform vec3 uGi;varying vec2 vU;void main(){float r=length(vU),a=atan(vU.y,vU.x),g=r*13.,i=floor(g),f=fract(g);float pu=sin(a*(i*7.+5.)+f*2.6*(mod(i,2.)*2.-1.))*.5+.5;'+
    'vec3 c=mod(i,3.)<1.5?vec3(.737,.949,.867):vec3(.94,.99,.965);if(i>11.5)c=vec3(.09,.40,.28);else if(i>10.5)c=vec3(.95,1.,.98);float s=sqrt(max(0.,1.-pow(abs(f*2.-1.),2.4)));c*=mix(.86,1.,s)*mix(1.,mix(.90,1.03,pu),s*.8);float al=1.-smoothstep(.985,1.,r);gl_FragColor=vec4(c*uGi*al,al);}',transparent:true,premultipliedAlpha:true,depthWrite:false}));
  tap.rotation.x=-PI/2;tap.position.set(0,-.012,-.1);tap.scale.set(2.25,2.25,1);tap.renderOrder=-3;sc.add(tap);
  var OM=[];for(var q=0;q<9;q++)OM.push(new T.Vector4(0,0,1,0));
  var omb=new T.Mesh(new T.PlaneGeometry(16,16),new T.ShaderMaterial({uniforms:{O:{value:OM}},vertexShader:'varying vec2 vU;void main(){vec4 p=modelMatrix*vec4(position,1.);vU=p.xz;gl_Position=projectionMatrix*viewMatrix*p;}',
    fragmentShader:'uniform vec4 O[9];varying vec2 vU;void main(){float t=1.;for(int i=0;i<9;i++){vec2 d=(vU-O[i].xy-vec2(.12,-.06)*O[i].z)/O[i].z;t*=1.-O[i].w*exp(-dot(d,d)*1.5);}gl_FragColor=vec4(.008,.10,.065,(1.-t)*.92);}',transparent:true,depthWrite:false}));
  omb.rotation.x=-PI/2;omb.position.y=.002;omb.renderOrder=-2;sc.add(omb);

  /* ---- le pose: angoli delle ossa, seduto è zero ---- */
  var NB=18,D3=NB*3+3,POSE={},DEF={
    siedi:{},
    piedi:{bacino:[.78],as:[-.95],za:[.35],co:[.15],pi:[-.35],collo:[-.42],testa:[-.36],cd1:[-.5]},
    giu:{bacino:[.66],petto:[.42],as:[-2.1],za:[.4],co:[-.6],collo:[-.5],testa:[-.42],cd1:[.35],cd2:[.3],z:-.35},
    inchino:{bacino:[1.18],petto:[.22],as:[-2.3],za:[.3],co:[.05],pi:[-.5],collo:[-.72],testa:[-.6],cd1:[-1],z:-.4},
    zampa:{asD:[-1.42,0,.12],zaD:[.62],petto:[0,0,.07],collo:[0,0,-.04],testa:[.04,0,.1]},
    pancia:{bacino:[-.9,0,1.42],x:.76,z:.05,as:[-1.6,0,-.14],za:[1.25],co:[-.45,0,-.5],pi:[.7],petto:[-.1,0,.1],collo:[.1,0,-.28],testa:[.3,0,-.5],cd1:[-2.8,-1.2,0],cd2:[.15],cd3:[.2]}};
  Object.keys(DEF).forEach(function(n){var A=new Float32Array(D3),d=DEF[n];Object.keys(d).forEach(function(k){if(k==='x'||k==='y'||k==='z'){A[NB*3+'xyz'.indexOf(k)]=d[k];return}
    (IX[k]!==undefined?[k]:[k+'S',k+'D']).forEach(function(b,i){var v=d[k],j=IX[b]*3;A[j]=v[0]||0;A[j+1]=(v[1]||0)*(i?-1:1);A[j+2]=(v[2]||0)*(i?-1:1)})});POSE[n]=A});
  var X=new Float32Array(D3),Vx=new Float32Array(D3),AG=new Float32Array(D3),posa='siedi',RIG=95;
  function ag(b,a,v){AG[IX[b]*3+a]+=v}

  /* ---- lo stato ---- */
  var t=0,umore=.45,umT=.45,pal0=0,palT=0,batti=1.6,lingua=0,linT=0,yaw=0,pit=0,yv=0,pvt=0,tilt=0,tiT=0,tiv=0,tiF=0,suolo=0,wag=0,balzo=0,sg={x:0,y:0},
      fase='',fT=0,vel=0,dir=0,gal=0,scr=0,cal=0,sal=0,salV=0,piac=0,ferm=0,detto=false,riporti=0,rimb=0,sonno=0,tri=0,raz=0,razT=0,colT=0,colX=0,
      dito=null,uh=null,mira=null,miraT=0,casoT=6,caso=V(0,0,0),oH=V(0,0,0),oC=V(0,0,0),qH=new T.Quaternion(),qC=new T.Quaternion(),primo=true,
      sV=[V(0,0,0),V(0,0,0),V(0,0,0),V(0,0,0)],sW=[V(0,0,0),V(0,0,0),V(0,0,0),V(0,0,0)],eAR=[0,0,0,0,0,0,0,0],OCC=V(0,4.6,13.6),v1=V(0,0,0),v2=V(0,0,0),v3=V(0,0,0),v4=V(0,0,0),q1=new T.Quaternion(),q2=new T.Quaternion(),eu=new T.Euler(),dolly=0,doT=0;
  function vai(p){posa=p}
  function stato(p){fase=p;fT=0}

  function passo(d){t+=d;fT+=d;var i;AG.fill(0);
    /* umore, palpebre, lingua */
    umore+=(umT-umore)*(1-Math.exp(-d*3));batti-=d;if(batti<-.16)batti=1.8+Math.random()*3.6;
    var ch=Math.max(palT,batti<0?Math.sin(clamp(-batti/.16,0,1)*PI):0);pal0+=(ch-pal0)*(1-Math.exp(-d*(batti<0?60:11)));lingua+=(linT-lingua)*(1-Math.exp(-d*9));tri+=((sonno>0?1:0)-tri)*(1-Math.exp(-d*6));
    /* ansima quando è contento */
    var ans=lingua*Math.sin(t*15);ag('mascella',0,lingua*(.16+.05*ans));ag('testa',0,lingua*.012*ans);
    U0.uResp.value=.018*Math.sin(t*(2.1+lingua*9))*(1-.3*lingua);
    /* coda */
    var am=umore*(posa==='giu'?.55:1);wag+=(8+umore*9.5)*d;ag('cd1',2,Math.sin(wag)*.62*am);ag('cd2',2,Math.sin(wag-.7)*.42*am);ag('cd3',2,Math.sin(wag-1.4)*.4*am);ag('bacino',2,Math.sin(wag+.5)*.028*am*am);ag('petto',2,-Math.sin(wag+.2)*.018*am*am);
    /* corsa a balzi */
    var c=clamp(vel/7,0,1);if(c>.01){gal+=d*(9+vel*1.15);ag('bacino',0,c*.2*Math.sin(gal+.4));ag('petto',0,c*.16*Math.sin(gal+2.2));ag('collo',0,-c*.2*Math.sin(gal+.2));
      ag('asS',0,c*.95*Math.sin(gal+2.5));ag('asD',0,c*.95*Math.sin(gal+2.05));ag('zaS',0,c*.8*Math.max(0,Math.sin(gal+3.6)));ag('zaD',0,c*.8*Math.max(0,Math.sin(gal+3.15)));
      ag('coS',0,-c*.95*Math.sin(gal+2.9));ag('coD',0,-c*.95*Math.sin(gal+2.6));ag('piS',0,c*.4*Math.sin(gal+1.9));ag('piD',0,c*.4*Math.sin(gal+1.6));balzo=c*.34*Math.max(0,Math.sin(gal-.5))}else balzo*=Math.exp(-d*14);
    /* si scrolla */
    if(scr>0){scr-=d;var k=clamp(scr/.75,0,1),z=Math.sin(t*38)*k;ag('bacino',1,z*.10);ag('petto',1,z*.20);ag('petto',2,z*.10);ag('collo',1,-z*.18);ag('testa',2,Math.sin(t*38-.9)*.42*k);ag('testa',1,Math.sin(t*38-.5)*.22*k);ag('cd1',2,-z*.4)}
    /* la zampa che gratta l'aria quando gli si tocca la pancia */
    if(cal>0){cal-=d;var g=clamp(cal*3,0,1)*Math.sin(t*27);ag('coD',0,-.22+g*.34);ag('piD',0,g*.3)}
    /* salto sul posto */
    if(sal>0||salV){salV-=16*d;sal+=salV*d;if(sal<=0){sal=0;salV=0}}
    if(tiF>0){tiF-=d;if(tiF<=0)tiT=0}
    /* dove guarda */
    NODI[3].getWorldPosition(v1);var M=mira&&miraT>0?mira:pst==='volo'||pst==='mano'?pal.position:null,peso=1;if(miraT>0)miraT-=d;
    if(!M&&dito&&dito.su)M=dito.p;
    casoT-=d;if(casoT<0){casoT=1.4+Math.random()*2.6;if(caso.x||Math.random()<.5)caso.set(0,0,0);else caso.set((Math.random()-.5)*7,(Math.random()-.55)*2.4,0)}
    if(!M)M=v3.copy(OCC).add(caso);
    v4.set(M.x-v1.x,M.y-v1.y-.35,M.z-v1.z).normalize();q1.setFromRotationMatrix(NODI[1].matrixWorld);[2,3].forEach(function(j){q2.setFromEuler(eu.set(X[j*3],X[j*3+1],X[j*3+2],'YXZ'));q1.multiply(q2)});v4.applyQuaternion(q1.invert());
    var yT=clamp(Math.atan2(v4.x,Math.max(.08,v4.z)),-.9,.9),pT=clamp(-Math.atan2(v4.y,Math.sqrt(v4.x*v4.x+v4.z*v4.z)),-.45,.55);
    if(posa==='pancia')peso=.8;if(vel>1)peso=fase==='torna'?.25:.6;
    yv+=((yT*peso-yaw)*70-yv*13)*d;yaw+=yv*d;pvt+=((pT*peso-pit)*70-pvt*13)*d;pit+=pvt*d;tiv+=((tiT-tilt)*80-tiv*11)*d;tilt+=tiv*d;
    ag('collo',1,yaw*.32);ag('testa',1,yaw*.62);ag('collo',0,pit*.25);ag('testa',0,pit*.62);ag('testa',2,tilt);ag('collo',2,tilt*.25);
    sg.x=clamp(yT-yaw*.94,-.4,.4);sg.y=clamp(-(pT-pit*.87),-.32,.32);
    /* carezze */
    piac*=Math.exp(-d*.42);for(i=0;i<3;i++)U0.uTo.value[i].w*=Math.exp(-d*(i?3.2:dito&&dito.giu?1.2:4.5));
    var acc=dito&&dito.giu&&dito.tipo==='pelo';if(acc&&uh)carezza(uh,d*2.6);
    if(posa==='pancia'){ferm+=d;palT=acc?.86:0;if(ferm>2.9){ferm=0;vai('siedi');stato('via');umT=.6;palT=0;linT=0;ev('su')}}
    else palT=acc&&piac>.22?.95:sonno;
    if(fase==='via'&&fT>.75){stato('');scr=.75}
    if(!fase||fase==='via')doT=posa==='pancia'?1.05:0;
    caccia(d);
    /* molle delle pose */
    var B=POSE[posa],cc=2*Math.sqrt(RIG)*.72;for(i=0;i<D3;i++){Vx[i]+=((B[i]-X[i])*RIG-Vx[i]*cc)*d;X[i]+=Vx[i]*d}
    /* razza e collare */
    if(raz!==razT){raz=razT>raz?Math.min(razT,raz+d/1.25):Math.max(razT,raz-d/1.25);if(raz===razT)ev('razza',razT)}
    colX+=(colT-colX)*(1-Math.exp(-d*9));
    molle(d)}

  /* ---- riporto ---- */
  function caccia(d){var P=rad.position,b=pal.position,dx,dz,q,m;
    if(pst==='volo'){pv.y-=17*d;b.addScaledVector(pv,d);if(b.y<RP){b.y=RP;rimb++;if(pv.y<-1.2)pv.y*=-.56;else pv.y=0;pv.x*=1-4.4*d;pv.z*=1-4.4*d}
      if(b.z<-4.2){b.z=-4.2;pv.z=Math.abs(pv.z)*.45}if(b.z>2.2){b.z=2.2;pv.z*=-.4}m=largo(b.z);if(b.x>m){b.x=m;pv.x*=-.5}if(b.x<-m){b.x=-m;pv.x*=-.5}
      if(b.y<=RP+.01){pv.x*=Math.exp(-d*1.1);pv.z*=Math.exp(-d*1.1)}gira(d)}
    if(pst==='rientra'){dx=CASA.x-b.x;dz=CASA.z-b.z;q=1-Math.exp(-d*6);pv.set(dx*6,0,dz*6);b.x+=dx*q;b.z+=dz*q;b.y+=(RP-b.y)*(1-Math.exp(-d*14));gira(d);if(dx*dx+dz*dz<.0004){pst='terra';b.copy(CASA)}}
    if(!fase||fase==='via')return;
    if(fase==='punta'){if(fT>.4){stato('insegui');vai('piedi')}}
    else if(fase==='insegui'){dx=b.x-P.x;dz=b.z-P.z;q=Math.sqrt(dx*dx+dz*dz);dir=Math.atan2(dx,dz);volta(d,11);vel+=((q>1.5?8.4:4.2)-vel)*(1-Math.exp(-d*6));q=Math.min(q,vel*d);P.x+=Math.sin(rad.rotation.y)*q;P.z+=Math.cos(rad.rotation.y)*q;dx=b.x-P.x;dz=b.z-P.z;
      if(Math.sqrt(dx*dx+dz*dz)<1.22&&b.y<1.1&&rimb){stato('prendi');vai('inchino');vel=0}if(fT>6){pst='rientra';stato('torna');vai('piedi')}}
    else if(fase==='prendi'){dx=b.x-P.x;dz=b.z-P.z;if(pst!=='bocca')dir=Math.atan2(dx,dz);volta(d,14);if(fT>.2&&pst!=='bocca'){pst='bocca';ev('presa')}if(fT>.36){stato('torna');vai('piedi')}}
    else if(fase==='torna'){dx=-P.x;dz=-P.z;q=Math.sqrt(dx*dx+dz*dz);if(q>.5)dir=Math.atan2(dx,dz);else dir=0;volta(d,9);vel+=((q>1.6?7.6:Math.max(1.4,q*4))-vel)*(1-Math.exp(-d*7));m=Math.min(q,vel*d)*Math.max(q<.6?.4:0,Math.cos(rad.rotation.y-Math.atan2(dx,dz)));if(q>.02){P.x+=dx/q*m;P.z+=dz/q*m}
      if(q<.12){P.x=P.z=0;dir=0;vel=0;if(Math.abs(ang(rad.rotation.y))<.12){stato('posa');vai('inchino')}}}
    else if(fase==='posa'){dir=0;volta(d,12);vel=0;if(fT>.34&&pst==='bocca'){pst='rientra';riporti++;ev('riportata',riporti)}if(fT>.62){stato('');vai('siedi');doT=0;umT=1;linT=1;setTimeout(function(){if(!fase){umT=.55;linT=0}},4200)}}}
  function ang(a){while(a>PI)a-=2*PI;while(a<-PI)a+=2*PI;return a}
  function volta(d,k){rad.rotation.y=ang(rad.rotation.y+ang(dir-rad.rotation.y)*(1-Math.exp(-d*k)))}
  function gira(d){v2.set(pv.z,0,-pv.x);var l=v2.length();if(l>.01){q1.setFromAxisAngle(v2.multiplyScalar(1/l),l*d/RP);pal.quaternion.premultiply(q1)}}
  function largo(z){return Math.max(1.2,Math.min(3.4,(vista.l||1.9)*(13.6-z)/13.6-.45))}

  /* ---- il pelo resta indietro quando il cane si muove, poi molleggia ---- */
  function molle(d){monta();v1.setFromMatrixPosition(NODI[3].matrixWorld);v2.setFromMatrixPosition(NODI[1].matrixWorld);
    if(primo){oH.copy(v1);oC.copy(v2);NODI[3].matrixWorld.decompose(v4,qH,v3);NODI[1].matrixWorld.decompose(v4,qC,v3);primo=false}
    un(0,v1,oH,NODI[3],qH,d);un(1,v2,oC,NODI[1],qC,d);U0.uVt.value.copy(sV[0]);U0.uWt.value.copy(sW[0]);U0.uCt.value.copy(v1);U0.uVc.value.copy(sV[1]);U0.uWc.value.copy(sW[1]);U0.uCc.value.copy(v2);
    /* orecchie: pendono sempre verso terra e restano indietro */
    q2.copy(qH).invert();v3.set(0,-1,0).applyQuaternion(q2);v4.copy(sV[0]).applyQuaternion(q2);
    for(var j=0;j<2;j++){var a=j?1:-1,q=j*4,z=Math.atan2(v3.x,Math.max(.2,-v3.y))*.8-v4.x*.05-sW[0].z*.05+a*clamp(-v4.y*.13,0,.9),x=-Math.atan2(v3.z,Math.max(.2,-v3.y))*.6+v4.z*.05-sW[0].x*.05;
      z=a<0?clamp(z,-1.3,.14):clamp(z,-.14,1.3);x=clamp(x,-.9,.9);
      eAR[q+1]+=((z-eAR[q])*130-eAR[q+1]*10)*d;eAR[q]+=eAR[q+1]*d;eAR[q+3]+=((x-eAR[q+2])*130-eAR[q+3]*10)*d;eAR[q+2]+=eAR[q+3]*d}}
  function un(i,p,op,no,oq,d){var w=v4,v=v3;v.copy(p).sub(op).multiplyScalar(1/d);op.copy(p);q1.setFromRotationMatrix(no.matrixWorld);q2.copy(oq).invert().premultiply(q1);oq.copy(q1);var s=(q2.w<0?-2:2)/d;w.set(q2.x*s,q2.y*s,q2.z*s);
    if(v.length()>14)v.setLength(14);if(w.length()>16)w.setLength(16);var e=Math.exp(-d*12);
    sV[i+2].addScaledVector(v.sub(sV[i]),d*130).multiplyScalar(e);sV[i].addScaledVector(sV[i+2],d);sW[i+2].addScaledVector(w.sub(sW[i]),d*130).multiplyScalar(e);sW[i].addScaledVector(sW[i+2],d)}

  /* ---- ossa al loro posto, zampe a terra ---- */
  function monta(){var i;for(i=0;i<NB;i++)NODI[i].rotation.set(X[i*3]+AG[i*3],X[i*3+1]+AG[i*3+1],X[i*3+2]+AG[i*3+2]);
    NO.orS.rotation.x+=eAR[2];NO.orS.rotation.z+=eAR[0];NO.orD.rotation.x+=eAR[6];NO.orD.rotation.z+=eAR[4];
    var b=NODI[0];b.position.set(OS[0][2]+X[NB*3],OS[0][3]+X[NB*3+1],OS[0][4]+X[NB*3+2]);NO.paS.rotation.x=NO.paD.rotation.x=-1.62*(1-pal0);NO.paS.rotation.z=.4*tri;NO.paD.rotation.z=-.4*tri;
    rad.position.y=0;rad.updateMatrixWorld(true);var mn=9;for(i=0;i<F.length;i++){var e=F[i];if(e.z==='orecchio'||e.z==='coda'||e.z==='baffo')continue;var m=NODI[e.b].matrixWorld.elements,g=OS[e.b],x=e.c[0]-g[2],y=e.c[1]-g[3],z=e.c[2]-g[4],cy=m[1]*x+m[5]*y+m[9]*z+m[13],R=e.R,a0=m[1],a1=m[5],a2=m[9];
      if(R){var g0=a0*R[0]+a1*R[1]+a2*R[2],g1=a0*R[3]+a1*R[4]+a2*R[5],g2=a0*R[6]+a1*R[7]+a2*R[8];a0=g0;a1=g1;a2=g2}
      cy-=Math.sqrt(a0*a0*e.r[0]*e.r[0]+a1*a1*e.r[1]*e.r[1]+a2*a2*e.r[2]*e.r[2]);if(cy<mn)mn=cy}
    suolo=.01-mn;rad.position.y=suolo+balzo+sal;rad.updateMatrixWorld(true)}

  /* ---- misure e disegno ---- */
  var W=0,A=0,DPR=0,vista={x:0,y:0,h:0,l:1.9,s:100},QU=1;
  function misura(){var w=cv.clientWidth,h=cv.clientHeight,p=Math.min(o.dpr||2,window.devicePixelRatio||1)*QU;if(!w||!h)return false;if(w!==W||h!==A||p!==DPR){W=w;A=h;DPR=p;r.setPixelRatio(p);r.setSize(w,h,false);cam.aspect=w/h;punta()}return true}
  var QP=1;function fitta(){var l=clamp(vista.h*DPR/720,.52,1),k=Math.min(l,QP);pel.instanceCount=Math.round(N*k);U0.uLar.value=.0068*Math.pow(1/k,.72)}
  function inquadra(q){vista.x=q.x;vista.y=q.y;vista.h=q.h;if(W)punta()}
  function punta(){cam.position.copy(OCC);cam.lookAt(0,1.75,0);var s=(vista.h||A*.62)/4.15,f0=A/2/Math.tan(12*PI/180)/14.2;cam.zoom=s/f0*(1-dolly*.16);cam.clearViewOffset();cam.updateProjectionMatrix();cam.updateMatrixWorld();
    v1.set(0,0,0).project(cam);var px=(v1.x*.5+.5)*W,py=(-v1.y*.5+.5)*A,x=vista.h?vista.x:W/2,y=vista.h?vista.y:A*.86;cam.setViewOffset(W,A,px-x,py-y,W,A);cam.updateProjectionMatrix();vista.s=s;vista.l=(W/2)/s;fitta()}
  var PIEDI=[[0,.95,.62,0,.6,-.42],[1,.8,.42,0,1.4,0],[3,1,.3,0,2.7,.5],[8,.3,.72,-.39,.1,.6],[10,.3,.72,.39,.1,.6],[12,.36,.72,-.82,.1,.4],[14,.36,.72,.82,.1,.4]];
  function disegna(){if(!misura())return;if(Math.abs(doT-dolly)>.001){dolly+=(doT-dolly)*.08;punta()}monta();
    for(var i=0;i<OS.length;i++)MB[i].multiplyMatrices(NODI[i].matrixWorld,INV[i]);
    U0.uT.value=t;U0.uAp.value=clamp(X[2]/1.3,0,1);U0.uPal.value=pal0;var e=raz*raz*(3-2*raz),m=ss(0,.3,e);U0.uRaz.value=e;mus.scale.set(1+.1*m,1,1-.44*m);nas.scale.set(1.04,1+.04*m,(1-.12*m)/(1-.44*m));occ.forEach(function(g){g.scale.setScalar(1+.05*m);g.userData.b.scale.setScalar(1-.14*ss(.2,.6,pal0))});
    U0.uTesta.value.setFromMatrixPosition(NODI[3].matrixWorld).add(v1.set(0,.45,.2));
    lin.visible=gol.visible=lingua>.04;lin.scale.set(1,clamp(lingua*(1+.09*Math.sin(t*15)),.01,1.2),1);gol.scale.y=.04*lingua+.001;
    col.visible=colX>.02;if(col.visible){col.scale.setScalar(.6+.4*colX);med.rotation.x=clamp(-X[0]-X[3]-X[6]-sV[1].z*.05,-1.2,1.2)*.6-.22;med.rotation.z=clamp(-sV[1].x*.08,-.5,.5)+Math.sin(t*2.1)*.02}U0.uCol.value=colX;
    /* pupille */
    v1.set(sg.x*1.25,sg.y*1.25,1).normalize().transformDirection(NODI[3].matrixWorld).transformDirection(cam.matrixWorldInverse);mo.uniforms.uG.value.copy(v1);
    if(pst==='bocca'){v1.set(0,HT.y-.53,HT.z+1.12-.3*m);pal.position.copy(NODI[3].localToWorld(v1))}
    PIEDI.forEach(function(q,i){var b=OS[q[0]];v1.set(q[3]-b[2],q[4]-b[3],q[5]-b[4]).applyMatrix4(NODI[q[0]].matrixWorld);var h=Math.max(0,v1.y);OM[i].set(v1.x,v1.z,q[1]+h*.32,q[2]/(1+h*(i<3?.55:2.2)))});
    var h=Math.max(0,pal.position.y-RP);OM[7].set(pal.position.x,pal.position.z,.34+h*.3,pal.visible?.8/(1+h*1.1):0);
    r.render(sc,cam)}

  /* ---- il dito ---- */
  var ray=new T.Raycaster(),n2=new T.Vector2(),sf=new T.Sphere(V(0,0,0),1);
  function raggio(x,y){n2.set(x/W*2-1,1-y/A*2);ray.setFromCamera(n2,cam)}
  function tocca(x,y){if(!W)return null;raggio(x,y);var b=null,q;v1.copy(pal.position).project(cam);var px=(v1.x*.5+.5)*W,py=(-v1.y*.5+.5)*A;if(pst==='terra'&&Math.hypot(px-x,py-y)<vista.s*RP+16)return{tipo:'palla'};
    [[3,0,.45,.25,1.28],[1,0,.35,.15,.95],[0,0,.1,0,1.02]].forEach(function(s){sf.center.set(s[1],s[2],s[3]).applyMatrix4(NODI[s[0]].matrixWorld);sf.radius=s[4];q=ray.ray.intersectSphere(sf,v2);if(q){var d=q.distanceTo(cam.position);if(!b||d<b.d)b={tipo:'pelo',d:d,p:q.clone(),osso:s[0]}}});return b}
  function piano(x,y,z){raggio(x,y);var k=(z-ray.ray.origin.z)/ray.ray.direction.z;return V(0,0,0).copy(ray.ray.origin).addScaledVector(ray.ray.direction,k)}
  function scorri(){for(var i=2;i>0;i--){U0.uTo.value[i].copy(U0.uTo.value[i-1]);U0.uTd.value[i].copy(U0.uTd.value[i-1])}}
  function giu(x,y){var h=tocca(x,y);if(!h)return null;if(h.tipo==='palla'&&fase&&fase!=='via')return null;dito={giu:true,su:true,tipo:h.tipo,x:x,y:y,vx:0,vy:0,p:piano(x,y,3.2)};
    if(h.tipo==='palla'){pst='mano';vai('inchino');umT=1;linT=0;miraT=0;stato('');ferm=0;ev('mano')}
    else{scorri();U0.uTo.value[0].set(h.p.x,h.p.y,h.p.z,.55);U0.uTd.value[0].set(0,0,0);uh=h;carezza(h,1.4)}
    if(FERMO)scatta();return h.tipo}
  function muovi(x,y,dt){if(!dito){dito={giu:false,su:true,x:x,y:y,p:piano(x,y,3.2)};return}var dx=x-dito.x,dy=y-dito.y;dt=Math.max(.008,dt||.016);dito.vx=(dito.vx||0)*.6+dx/dt*.4;dito.vy=(dito.vy||0)*.6+dy/dt*.4;dito.x=x;dito.y=y;dito.p=piano(x,y,3.2);dito.su=true;
    if(!dito.giu)return;
    if(dito.tipo==='palla'){var p=piano(x,y,1.5);p.y=Math.max(RP,p.y);pal.position.copy(p);if(FERMO)disegna();return}
    var h=tocca(x,y);if(h&&h.tipo==='pelo'){var a=U0.uTo.value[0],b=U0.uTd.value[0];v3.copy(h.p).sub(v2.set(a.x,a.y,a.z));var l=v3.length();if(l>.32)scorri();
      if(l>.001)b.lerp(v3.multiplyScalar(1/l),.35);a.set(h.p.x,h.p.y,h.p.z,1);uh=h;carezza(h,Math.min(l,.5));if(FERMO)disegna()}}
  function carezza(h,l){piac=Math.min(1.6,piac+l*.085);ferm=0;umT=1;if(posa==='pancia'){cal=.45;linT=1;return}
    if(fase)return;tiT=clamp((h.p.x-rad.position.x)*.16,-.2,.2);tiF=.9;
    if(piac>.3&&!detto){detto=true;ev('carezza')}
    if(piac>1.02){vai('pancia');detto=false;tiT=0;linT=1;palT=0;if(FERMO)scatta();ev('pancia')}}
  function su(){if(!dito)return;var d=dito;d.giu=false;d.su=false;if(d.tipo==='palla'&&pst==='mano'){var k=1/vista.s,sp=Math.hypot(d.vx,d.vy);if(sp<120)lancia();else lancia({x:clamp(d.vx*k*.75,-7,7),y:clamp(-d.vy*k*.42,1.5,7),z:-clamp(3.5+Math.max(0,-d.vy)*k*.75,3.5,10)})}
    if(d.tipo==='pelo'){umT=.6;setTimeout(function(){if(!dito||!dito.giu){detto=false;if(posa!=='pancia'&&!fase)umT=.5}},1600)}d.tipo=''}
  function lancia(v){if(fase&&fase!=='via')return false;v=v||{x:(Math.random()<.5?-1:1)*(1+Math.random()*1.6),y:5.4,z:-6.5};if(pst!=='mano')pal.position.copy(CASA);umT=1;linT=0;miraT=0;ev('lancio');
    if(FERMO){riporti++;pal.position.copy(CASA);pst='terra';stato('');vai('siedi');linT=1;scatta();ev('riportata',riporti);return true}
    pst='volo';rimb=0;pv.set(v.x,v.y,v.z);stato('punta');vai('inchino');doT=1;return true}

  /* ---- fotogrammi ---- */
  var gira0=false,ult=0,vede=true,lenti=0,conta=0;
  function scatta(){doT=dolly=posa==='pancia'?1.05:0;if(W)punta();X.set(POSE[posa]);Vx.fill(0);AG.fill(0);raz=razT;colX=colT;lingua=linT;tri=sonno>0?1:0;pal0=Math.max(palT,sonno);disegna()}
  function giro(n){if(!gira0)return;requestAnimationFrame(giro);if(!vede){ult=n;return}if(PROVA&&n-ult<420)return;var d=Math.min(PROVA?.9:.24,(n-ult)/1000);ult=n;if(d<=0)return;conta++;
    /* telefono lento: meno peli, un poco più larghi */
    if(!PROVA&&conta>12&&conta<400){lenti=lenti?lenti*.93+d*.07:d;if(conta>50&&lenti>.027&&QU>.65){QU=QU>.9?.8:.62;QP=QU>.7?.66:.45;conta=13;lenti=0}}
    while(d>1e-4){var s=Math.min(d,1/55);passo(s);d-=s}disegna()}
  if('IntersectionObserver' in window)new IntersectionObserver(function(e){vede=e[0].isIntersecting},{rootMargin:'40px'}).observe(cv);
  addEventListener('resize',function(){if(FERMO)disegna()});
  incidi('','');
  return window.CUCCIOLO.vivo={T:T,no:NO,rad:rad,cam:cam,sc:sc,arredi:function(a,b,c){tap.visible=!!a;omb.visible=!!b;pal.visible=!!c},u:U0,n:N,r:r,vista:vista,disegna:disegna,inquadra:inquadra,tocca:tocca,giu:giu,muovi:muovi,su:su,lancia:lancia,passo:passo,scatta:scatta,
    parti:function(){if(FERMO){scatta();return}if(!gira0){gira0=true;ult=performance.now();requestAnimationFrame(giro)}},ferma:function(){gira0=false},
    fai:function(n){if(POSE[n]){if(fase&&fase!=='via')return;vai(n);ferm=0;stato('')}else if(n==='inclina'){tiT=(Math.random()<.5?-1:1)*.3;tiF=1.5}else if(n==='salto'){salV=4.6;sal=.001;umT=1}else if(n==='scrolla')scr=.75;if(FERMO)scatta()},
    guarda:function(x,y,z,s){mira=V(x,y,z);miraT=s||2},verso:function(x,y,s){if(W){mira=piano(x,y,4);miraT=s||1.2}},via:function(){if(dito&&!dito.giu)dito=null},sonno:function(v){sonno=v},
    arriva:function(x,z){if(FERMO)return;rad.position.x=x;rad.position.z=z;rad.rotation.y=Math.atan2(-x,-z);vel=7;X.set(POSE.piedi);primo=true;stato('torna');vai('piedi');umT=1;doT=0},umore:function(v){umT=v},lingua:function(v){linT=v},
    razza:function(v){razT=v?1:0;if(FERMO){raz=razT;disegna()}},
    medaglia:function(a,b){incidi(a,b);colT=a||b?1:0;if(FERMO){colX=colT;disegna()}},
    luce:function(a,b,c){U0.uGi.value.set(a,b,c);if(FERMO)disegna()},
    dove:function(x,y,z){v1.set(x,y,z).project(cam);return{x:(v1.x*.5+.5)*W,y:(-v1.y*.5+.5)*A}},
    stato:function(){return{posa:posa,fase:fase,palla:pst,piac:+piac.toFixed(2),riporti:riporti}}};
};
})();
