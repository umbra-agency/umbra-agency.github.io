/* Gli omini di legno: il maestro, i grandi, i bambini con l'età sul pettorale, chi ha meno di tre anni sullo slittino. */
(function(){
var T=window.THREE,PI=Math.PI,cl=U.clamp,lp=U.lerp;if(!T)return;
window.OMINI=function(W){
  var C=W.C,S=W.S,M=W.M,fondi=W.fondi,tor=W.tor,ombra=W.ombra,tela=W.tela,tex=W.tex,sm=W.sm,VERN=W.VERN,X={},cache={};
  var FL='#e9bd8c',MAR='#59452d';
  X.VESTI=[{g:'#728c3a',s:['#fff6ee','#f0b23a','#fff6ee'],p:'#4a3823',c:'#fff6ee',k:'#728c3a',x:'#f0b23a',v:'barba'},
    {g:'#8c2f62',s:['#f3b6b4','#fff6ee','#f3b6b4'],p:'#3a2a3f',c:'#f0b23a',k:'#8c2f62',x:'#f3b6b4',v:'trecce'},
    {g:'#f0b23a',s:['#fff6ee','#c2542f','#fff6ee'],p:'#2f6f72',c:'#2f8a8a',k:'#fff6ee',x:'#c2542f',v:'pompon'},
    {g:'#e77f95',s:['#fff6ee','#772852','#fff6ee'],p:'#772852',c:'#e77f95',k:'#fff6ee',x:'#fff6ee',v:'orecchie'},
    {g:'#6fa9c9',s:['#fff6ee','#f0b23a','#fff6ee'],p:'#33466b',c:'#6fa9c9',k:'#f0b23a',x:'#f0b23a',v:'cresta'},
    {g:'#2f8a8a',s:['#f0b23a','#fff6ee','#f0b23a'],p:'#59452d',c:'#fff6ee',k:'#2f8a8a',x:'#e77f95',v:'pompon'},
    {g:'#c2542f',s:['#ffe2b0','#fff6ee','#ffe2b0'],p:'#33466b',c:'#c2542f',k:'#fff6ee',x:'#6fa9c9',v:'orecchie'},
    {g:'#a9bd6b',s:['#fff6ee','#59452d','#fff6ee'],p:'#59452d',c:'#a9bd6b',k:'#fff6ee',x:'#c2542f',v:'cresta'}];
  X.NONNI=[{g:'#59452d',s:['#e6c391','#fff6ee','#e6c391'],p:'#33466b',c:'#c2542f',k:'#fff6ee',x:'#728c3a',v:'baffi'},
    {g:'#e6d9c6',s:['#8c2f62','#f0b23a','#8c2f62'],p:'#8c2f62',c:'#fff6ee',k:'#8c2f62',x:'#8c2f62',v:'ciuffo'}];
  X.MAESTRO={g:'#d6322b',s:['#fff6ee','#fff6ee','#fff6ee'],p:'#2a2230',c:'#d6322b',k:'#fff6ee',x:'#fff6ee',v:'maestro'};

  /* il corpo tornito, alto .835, e il suo vestito dipinto intorno */
  var PR=[[.0,0],[.2,0],[.288,.018],[.318,.07],[.326,.16],[.319,.28],[.301,.42],[.273,.56],[.236,.67],[.182,.76],[.11,.82],[0,.835]],BH=.835;
  function raggio(y){for(var i=2;i<PR.length;i++)if(y<=PR[i][1]){var a=PR[i-1],b=PR[i],t=(y-a[1])/Math.max(1e-4,b[1]-a[1]);return lp(a[0],b[0],t)}return .1}
  var gCorpo=tor(PR,40,PI);(function(){var p=gCorpo.attributes.position,u=gCorpo.attributes.uv,i;for(i=0;i<p.count;i++)u.setY(i,p.getY(i)/BH)})();
  function vestito(v){var c=tela(512,384),x=c.getContext('2d'),H=384,r=W.rnd(11),i;function Y(q){return H*(1-q)}
    x.fillStyle=v.g;x.fillRect(0,0,512,H);x.fillStyle=v.p;x.fillRect(0,Y(.3),512,H);x.fillStyle='rgba(0,0,0,.2)';x.fillRect(0,Y(.335),512,H*.035);
    /* le righe degli anni Settanta */
    v.s.forEach(function(q,k){x.fillStyle=q;x.fillRect(0,Y(.7-k*.062),512,H*.047)});
    x.fillStyle='rgba(0,0,0,.22)';x.fillRect(254,Y(.94),4,H*.6);x.fillStyle='#fff6ee';x.fillRect(251,Y(.86),10,16);
    if(v.v==='maestro'){x.fillStyle='#fff6ee';x.beginPath();x.arc(312,Y(.79),15,0,7);x.fill();x.fillStyle=v.g;x.beginPath();x.moveTo(312,Y(.79)-9);x.lineTo(322,Y(.79)+7);x.lineTo(302,Y(.79)+7);x.fill();
      x.fillStyle='#fff6ee';x.font='900 46px Cou,Georgia,serif';x.textAlign='center';x.fillText('MAESTRO',0,Y(.44));x.fillText('MAESTRO',512,Y(.44))}
    for(i=0;i<70;i++){x.fillStyle='rgba(60,30,10,'+(.03+r()*.05)+')';x.fillRect(r()*512,r()*H,1.4,30+r()*120)}
    return tex(c)}
  /* il pettorale, con l'età */
  var gPet=(function(){var p=[],i;for(i=0;i<=10;i++){var y=lp(.35,.735,i/10);p.push([raggio(y)+.013,y])}return tor(p,26,-1.08,2.16)})();
  function pettorale(n,v){var c=tela(384,256),x=c.getContext('2d');x.fillStyle='#fffaf4';x.fillRect(0,0,384,256);x.fillStyle=v.x==='#fff6ee'?v.g:v.x;x.fillRect(0,0,384,34);x.fillRect(0,232,384,24);
    x.fillStyle='#772852';x.font='900 '+(n>9?178:192)+'px Cou,Georgia,serif';x.textAlign='center';x.textBaseline='middle';x.fillText(n,192,143);return tex(c)}

  /* la testa: due guance e un sorriso, il resto sta sotto la maschera */
  var gTesta=new T.SphereGeometry(.245,34,26),tFaccia=(function(){var c=tela(512,256),x=c.getContext('2d');x.fillStyle=FL;x.fillRect(0,0,512,256);var i,r=W.rnd(5);for(i=0;i<60;i++){x.fillStyle='rgba(150,90,40,'+(.03+r()*.06)+')';x.fillRect(r()*512,r()*256,1.4,20+r()*90)}
    [[-29,1],[29,1]].forEach(function(q){var g=x.createRadialGradient(128+q[0],162,0,128+q[0],162,16);g.addColorStop(0,'rgba(222,96,88,.75)');g.addColorStop(.55,'rgba(222,96,88,.5)');g.addColorStop(1,'rgba(222,96,88,0)');x.fillStyle=g;x.fillRect(128+q[0]-20,140,40,44)});
    x.strokeStyle='#7c3f2a';x.lineWidth=4;x.lineCap='round';x.beginPath();x.arc(128,155,14.5,.36,PI-.36);x.stroke();return tex(c)})();
  var mFaccia=new T.MeshStandardMaterial({map:tFaccia,roughness:.55,envMapIntensity:.45});
  var gLente=tor([[.27,-.052],[.298,-.046],[.309,-.022],[.311,0],[.309,.022],[.298,.046],[.27,.052]],28,-1.0,2.0),gMont=tor([[.25,-.074],[.288,-.071],[.301,-.04],[.303,0],[.301,.04],[.288,.071],[.25,.074]],28,-1.12,2.24);
  var gFascia=tor([[.29,-.028],[.307,-.026],[.307,.026],[.29,.028]],32,1.04,PI*2-2.08),mLente=new T.MeshStandardMaterial({color:C('#ffb45e'),roughness:.13,metalness:.82,envMapIntensity:1.25});
  var gCasco=tor([[.25,-.052],[.284,-.052],[.293,-.015],[.291,.05],[.273,.122],[.236,.187],[.171,.242],[.09,.272],[0,.281]],34);
  /* la riga sul casco segue la calotta, un filo sopra */
  var gStr=(function(){var pr=[[.284,-.052],[.2935,-.012],[.291,.05],[.273,.122],[.236,.187],[.171,.242],[.09,.272],[.0,.281]],L=pr.concat(pr.slice(0,-1).reverse().map(function(q){return[-q[0],q[1]]})),c=new T.CatmullRomCurve3(L.map(function(q){return new T.Vector3(0,q[1],q[0])})),N=44,P=[],I=[],w=.042,i,j;
    for(i=0;i<=N;i++){var q=c.getPoint(i/N),k=1+.009/Math.max(.1,q.length());for(j=-1;j<=1;j++){var z=q.z*k,y=q.y*k,x=j*w,rz=Math.sqrt(Math.max(0,z*z-x*x*Math.min(1,Math.abs(z)*9)))*Math.sign(z);P.push(x,y-(1-Math.min(1,Math.abs(z)*9))*x*x*1.8,rz);if(i<N&&j<1){var a=i*3+j+1;I.push(a,a+3,a+1,a+1,a+3,a+4)}}}
    var g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();var n=g.attributes.normal,p=g.attributes.position;if(n.getY(66)<0){for(i=0;i<n.count;i++)n.setXYZ(i,-n.getX(i),-n.getY(i),-n.getZ(i));for(i=0;i<I.length;i+=3){var t=I[i];I[i]=I[i+1];I[i+1]=t}g.setIndex(I)}return g})();
  function pomp(s){var g=new T.IcosahedronGeometry(1,3),p=g.attributes.position,i,v=new T.Vector3();for(i=0;i<p.count;i++){v.fromBufferAttribute(p,i);var k=1+.13*Math.sin(v.x*13.1+v.y*7.7)*Math.sin(v.z*11.3+v.y*5.1);p.setXYZ(i,v.x*k,v.y*k,v.z*k)}g.computeVertexNormals();g.scale(s,s,s);return g}
  var P1=pomp(.105),SF=new T.SphereGeometry(1,18,14);
  function testaDi(v){var k=v.v,L=[],mc=M(0,.022,-.006,-.27);
    L.push([gCasco,mc,v.c]);if(k!=='cresta')L.push([gStr,M(0,.022,-.006,-.27),v.k]);
    L.push([gMont,M(0,.026,0),k==='maestro'?'#2a2230':'#fff6ee'],[gFascia,M(0,.03,-.004,-.02),k==='maestro'?'#2a2230':MAR]);
    if(k==='pompon')L.push([P1,M(0,.335,-.09),v.k]);
    if(k==='orecchie')[-1,1].forEach(function(s){L.push([SF,M(s*.165,.262,-.05,0,0,-s*.42,.088,.105,.05),v.c],[SF,M(s*.163,.258,-.022,0,0,-s*.42,.05,.066,.035),'#fff6ee'])});
    if(k==='cresta')[[.05,.306,.085],[-.075,.318,.098],[-.19,.262,.092],[-.27,.16,.075]].forEach(function(q,i){L.push([new T.ConeGeometry(q[2]*.62,q[2]*1.75,10),M(0,q[1],q[0]-.02,[.1,-.35,-.85,-1.35][i],0,0,.62,1,1),v.k])});
    if(k==='barba')L.push([SF,M(0,-.155,.075,.25,0,0,.182,.125,.165),'#5b3a22'],[SF,M(0,-.112,.232,0,0,0,.034,.02,.02),FL]);
    if(k==='baffi')[-1,1].forEach(function(s){L.push([SF,M(s*.055,-.118,.222,0,0,-s*.35,.068,.03,.032),'#fffaf4'])});
    if(k==='trecce')[-1,1].forEach(function(s){for(var i=0;i<4;i++)L.push([SF,M(s*(.225-.004*i),-.115-i*.078,.1+i*.012,0,0,0,.05-.004*i,.052,.05-.004*i),'#6b4426']);L.push([SF,M(s*.212,-.43,.142,0,0,0,.03,.05,.03),v.x])});
    if(k==='ciuffo')L.push([SF,M(0,-.14,-.2,0,0,0,.15,.13,.1),'#fffaf4'],[SF,M(-.2,-.06,.09,0,0,0,.05,.085,.06),'#fffaf4'],[SF,M(.2,-.06,.09,0,0,0,.05,.085,.06),'#fffaf4']);
    return fondi(L)}

  /* sciarpa, braccia, bastoncini, sci */
  var gSci=new T.TorusGeometry(.158,.058,12,30);
  function sciarpa(v){return fondi([[gSci,M(0,.755,0,PI/2,0,0,1.06,1.06,.84),v.x],[new T.BoxGeometry(.1,.24,.035),M(.1,.63,.222,-.22,.3,.14),v.x],[new T.BoxGeometry(.104,.05,.04),M(.117,.525,.25,-.22,.3,.14),v.g]])}
  var gBr=new T.CylinderGeometry(.07,.062,.31,16),gPo=new T.TorusGeometry(.06,.022,8,18),gBa=new T.CylinderGeometry(.0105,.0105,.78,8),gRo=new T.CylinderGeometry(.045,.05,.012,14);
  function braccio(v,bast,lato){var L=[[SF,M(0,0,0,0,0,0,.073),v.g],[gBr,M(0,-.155,0),v.g],[gPo,M(0,-.29,0,PI/2),'#fff6ee'],[SF,M(0,-.355,0,0,0,0,.08,.092,.084),v.x==='#fff6ee'?'#59452d':v.x]];
    if(bast){var q=M(0,-.36,.0,1.55,0,lato*.12),m=new T.Matrix4();L.push([gBa,m.clone().multiplyMatrices(q,M(0,-.27,0)),'#2a2230'],[gRo,m.clone().multiplyMatrices(q,M(0,-.58,0)),'#f0b23a'],[new T.CylinderGeometry(.02,.02,.13,10),m.clone().multiplyMatrices(q,M(0,.06,0)),'#2a2230'])}
    return fondi(L)}
  function lama(L,w){var N=22,s=new T.Shape(),i,p=[],t;function lar(t){return w*.5*(t<.05?Math.sqrt(1-Math.pow(1-t/.05,2))*.86+.14:1)*(1-.16*Math.sin(cl((t-.06)/.78,0,1)*PI))*(t>.88?Math.sqrt(Math.max(0,1-Math.pow((t-.88)/.12,2))):1)}
    for(i=0;i<=N;i++){t=i/N;p.push([lar(t),(t-.5)*L])}for(i=N;i>=0;i--){t=i/N;p.push([-lar(t),(t-.5)*L])}p.forEach(function(q,i){s[i?'lineTo':'moveTo'](q[0],q[1])});
    var g=new T.ExtrudeGeometry(s,{depth:.02,bevelEnabled:true,bevelSize:.008,bevelThickness:.008,bevelSegments:2}),a=g.attributes.position;
    for(i=0;i<a.count;i++){var x=a.getX(i),z=a.getY(i),y=a.getZ(i),k=z/L+.5;a.setXYZ(i,-x,y+.012+(k>.82?Math.pow((k-.82)/.18,2)*.13*L:0)+(k<.06?(.06-k)*.4*L:0),z)}g.computeVertexNormals();return g}
  function sci(v,L){var a=C(v.x),b=C(v.c==='#fff6ee'?v.g:v.c),w=C('#fffaf4');return fondi([[lama(L,.125),null,'#ffffff',function(p,i){var k=p.getZ(i)/L+.5;return k>.8?a:k>.76?w:k<.2?a:b}],
      [new T.BoxGeometry(.15,.1,.29,2,2,2),M(0,.092,-.01),'#2a2230'],[SF,M(0,.11,.1,0,0,0,.082,.07,.085),'#2a2230'],[new T.BoxGeometry(.13,.03,.06),M(0,.05,.19),v.x],[new T.BoxGeometry(.13,.04,.06),M(0,.055,-.19),v.x]])}
  /* lo slittino: due pattini, quattro assi */
  var gSl=(function(){var L=[],i;[-1,1].forEach(function(s){var c=new T.CatmullRomCurve3([new T.Vector3(s*.2,.02,-.42),new T.Vector3(s*.2,.02,0),new T.Vector3(s*.2,.03,.3),new T.Vector3(s*.2,.1,.44),new T.Vector3(s*.2,.24,.46),new T.Vector3(s*.2,.29,.38)]);L.push([new T.TubeGeometry(c,30,.026,8),null,'#b7452f']);[-.26,.16].forEach(function(z){L.push([new T.CylinderGeometry(.02,.02,.16,8),M(s*.2,.1,z),'#d9a866'])})});
    for(i=0;i<4;i++)L.push([new T.BoxGeometry(.105,.028,.8),M(-.165+i*.11,.19,-.03),'#e3b679']);L.push([new T.CylinderGeometry(.022,.022,.44,10),M(0,.28,.37,0,0,PI/2),'#d9a866']);return fondi(L)})();

  /* ———— uno di loro ———— */
  var gGa=new T.CylinderGeometry(.092,.082,1,16),su_=new T.Vector3(0,1,0),dv=new T.Vector3();
  function gamba(m,x0,y0,x1,y1,z){dv.set(x0-x1,y0-y1,0);var l=dv.length();m.scale.set(1,l,1);m.position.set((x0+x1)/2,(y0+y1)/2,z);m.quaternion.setFromUnitVectors(su_,dv.normalize())}
  X.fai=function(o){
    var v=o.v,g=new T.Group(),inc=new T.Group(),corpo=new T.Group(),testa=new T.Group(),q={g:g,inc:inc,o:o,v:v,te:testa};
    var mV=new T.MeshStandardMaterial({map:vestito(v),roughness:.52,envMapIntensity:.5});
    var tronco=ombra(new T.Mesh(gCorpo,mV)),sc=ombra(new T.Mesh(sciarpa(v),VERN)),pet=null;
    var tf=ombra(new T.Mesh(gTesta,mFaccia)),te=ombra(new T.Mesh(testaDi(v),VERN)),le=new T.Mesh(gLente,mLente);le.position.y=.026;testa.add(tf,te,le);testa.position.y=1.0;
    var bs=new T.Group(),bd=new T.Group();bs.position.set(-.235,.69,0);bd.position.set(.235,.69,0);corpo.add(tronco,sc,testa,bs,bd);
    var ss=new T.Group(),sd=new T.Group(),sl=ombra(new T.Mesh(gSl,VERN)),mG=S(v.p,.55),g1=ombra(new T.Mesh(gGa,mG)),g2=ombra(new T.Mesh(gGa,mG));inc.add(corpo,ss,sd,sl,g1,g2);g.add(inc);
    function cambia(gr,ge){while(gr.children.length){gr.children[0].geometry.dispose();gr.remove(gr.children[0])}gr.add(ombra(new T.Mesh(ge,VERN)))}
    q.mis=function(){                                                     /* misure e postura da età e livello */
      var b=o.t==='b',k=b?cl((o.e-3)/13,0,1):1,neo=b&&o.e<3,gr=b?(neo?lp(.4,.46,o.e/2):lp(.54,.97,Math.pow(k,.85))):1,la=b?(neo?.74:lp(.8,.97,k)):1,ca=b?(neo?.9:lp(.95,1,k)):1;
      q.neo=neo;q.L=neo?0:lp(.86,1.2,b?k:1);tronco.scale.set(la,gr,la);sc.scale.set(la,1,la);sc.position.y=(gr-1)*.8+(1-la)*.03;testa.scale.setScalar(ca);testa.position.y=.835*gr+.165*ca;
      bs.position.set(-.235*la,.69*gr,0);bd.position.set(.235*la,.69*gr,0);var bb=lp(.72,1,b?(neo?0:k):1);bs.scale.setScalar(bb);bd.scale.setScalar(bb);
      corpo.position.y=neo?.2:.245;corpo.position.z=neo?-.08:0;ss.visible=sd.visible=g1.visible=g2.visible=!neo;sl.visible=neo;
      var bast=!neo&&(!b||o.e>=8)&&o.l>0;if(q._b!==bast){q._b=bast;cambia(bs,braccio(v,bast,1));cambia(bd,braccio(v,bast,-1))}
      if(!neo&&q._L!==q.L){q._L=q.L;cambia(ss,sci(v,q.L));cambia(sd,sci(v,q.L))}
      if(b){if(!pet){pet=ombra(new T.Mesh(gPet,new T.MeshStandardMaterial({roughness:.7,envMapIntensity:.35})));corpo.add(pet)}if(q._e!==o.e){q._e=o.e;if(pet.material.map)pet.material.map.dispose();pet.material.map=pettorale(o.e,v);pet.material.needsUpdate=true}pet.scale.set(la,gr,la)}
      q.alto=corpo.position.y+testa.position.y+.3*ca};
    q.vesti=function(){mV.map=vestito(v);mV.needsUpdate=true;mG.color=C(v.p);q._e=-1;q.mis()};
    /* postura: a = apertura a spazzaneve, p = piega in curva, t = tempo, m = quanto si muove */
    q.apre=o.l===0?1:o.l===1?.45:0;q.stai=function(t,p,m,saluta){
      var meta=o.l===0?1:o.l===1?.42:0;q.apre+=(meta-q.apre)*.12;var A=q.apre*.5,dx=.105+Math.sin(A)*q.L*.445,ox=q.f||0;
      ss.position.set(-dx,0,0);sd.position.set(dx,0,0);ss.rotation.y=A;sd.rotation.y=-A;if(!q.neo){gamba(g1,-.125,.34,-dx,.13,-.02);gamba(g2,.125,.34,dx,.13,-.02)}
      var im=q.apre*(1-sm(q.neo?1:0,0,1)),on=Math.sin(t*3.1+ox*2.3),aa=q.neo?.55:lp(.5,1.32,im)+on*.05*(1+m*2.2*im),av=q.neo?-1.0:lp(-.98,-.22,im)+(o.t==='m'?0:0);
      bs.rotation.set(av+m*.1*Math.sin(t*6+ox),0,-aa);bd.rotation.set(av-m*.1*Math.sin(t*6+ox),0,aa);
      if(saluta){bd.rotation.set(-.2,0,2.5+Math.sin(t*7)*.28)}
      corpo.rotation.z=-p*.32;corpo.rotation.x=(q.neo?0:.05+m*.09)+(q.cade||0)*-.75;corpo.position.y=(q.neo?.2:.245)-(q.cade||0)*.12+(m>.02?Math.abs(Math.sin(t*9+ox*1.7))*.018*m:Math.sin(t*2.1+ox)*.006);
      testa.rotation.z=p*.2+Math.sin(t*1.3+ox*1.9)*.05;testa.rotation.y=Math.sin(t*.7+ox*2.7)*.16*(1-m)};
    q.mis();return q};
  return X};
})();
