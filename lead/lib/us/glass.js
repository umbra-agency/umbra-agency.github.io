/* Umbra · US base GLASS: the drink colors the wall, the glass bends the words behind it and changes shape with the pour.
   BIZ.g = {pours:[{n,w,d,c,g,k,p}],from,to,h,days,ask,areas}   g: coupe martini flute wine rocks highball pint copita sake   k: peel olive cherry wheel bubbles foam ice cube */
(function(){
'use strict';
var $=W.$,Z=BIZ,g=Z.g,RM=U.reduce,soon=!!Z.soon,PO=g.pours,cur=0,sum=W.today(),box=$('gl');
function hx(h){return [1,3,5].map(function(i){return parseInt(h.substr(i,2),16)})}
function rgb(c,m){return 'rgb('+c.map(function(v){return Math.round(U.clamp(v*(m==null?1:m),0,255))}).join(',')+')'}
function mixc(a,b,k){return a.map(function(v,i){return v+(b[i]-v)*k})}
function wall(p){var c=hx(p.b||p.c);return p.b?c:c}
function lum(c){var q=c.map(function(v){v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*q[0]+.7152*q[1]+.0722*q[2]}
$('ch').innerHTML=PO.map(function(p,i){return '<button type="button" data-i="'+i+'" aria-pressed="'+(!i)+'"><i style="background:'+p.c+'"></i>'+W.E(p.n)+'</button>'}).join('');
var col=wall(PO[0]).slice(),liq=hx(PO[0].c),ink=null,t0=-9;
function text(){var p=PO[cur];$('dn').textContent=p.n;$('dd').textContent=p.d;B.$$('#ch button').forEach(function(b,i){b.setAttribute('aria-pressed',i===cur)});var d=lum(wall(p))<.24;box.style.setProperty('--gx',d?'#fff6e6':'#1c120a');box.style.setProperty('--gy',d?'#1c120a':'#fff6e6');if(!U3)box.style.background=rgb(wall(p))}
function pick(i){if(i===cur)return;cur=i;t0=performance.now();text();var b=B.$$('#ch button')[i],c=$('ch');if(c.scrollWidth>c.clientWidth)c.scrollTo({left:b.offsetLeft-c.clientWidth/2+b.offsetWidth/2,behavior:RM?'auto':'smooth'});if(P&&P.st.f.indexOf(PO[i].n)<0){P.st.f=[PO[i].n];P.set('f',P.st.f)}}
$('ch').onclick=function(e){var b=e.target.closest('button');if(b){auto=false;pick(+b.dataset.i)}};
var auto=!RM;if(auto)setInterval(function(){if(auto&&scrollY<innerHeight*.3&&!document.hidden)pick((cur+1)%PO.length)},5200);
$('cv').addEventListener('click',function(){auto=false;pick((cur+1)%PO.length)});

/* the evening */
var P,m,H=[],h;for(h=g.from||17;h<=(g.to||23);h+=(g.step||1))H.push({v:h,t:W.short(h)});
var G=[];if(!soon)G.push({id:'d',t:'Which '+(g.from<16?'day?':'night?'),tipo:'data',val:B.iso(W.next(g.days,2)),min:B.iso(sum)},{id:'h',t:'What time?',op:H,val:g.h||20});
G.push({id:'n',t:'How many of you?',tipo:'num',min:1,max:g.max||12,val:g.n||2});if(g.areas)G.push({id:'a',t:g.askA||'Where?',op:g.areas.map(function(v){return{v:v,t:v}}),val:g.areas[0]});
G.push({id:'f',t:g.ask||'First round, already poured?',s:'Pick up to three. We’ll have them moving when you sit down.',tipo:'piu',max:3,op:PO.map(function(p){return{v:p.n,t:p.n,i:'<i class="dot" style="background:'+p.c+'"></i>',p:p.p?'$'+p.p:''}}),val:[PO[0].n]});
P=B.passi($('ps'),{gruppi:G,on:function(){if(!P)return;if(!P.st.d&&!soon)P.st.d=B.iso(sum);if(m)m.agg();head()}});
function head(){var q=P.st;$('sum').innerHTML=soon?(q.n<2?'You':W.cap(W.w(q.n)))+' on the <em>opening list</em>.':(q.n<2?'Just you':W.cap(W.w(q.n))+' of you')+', '+B.data(q.d)+', <em>'+W.short(q.h)+'</em>.'}
m=W.msg($('mg'),{sub:soon?'Opening list':(g.sub||'At the bar'),subject:function(){var q=P.st;return soon?'Opening list, '+q.n:'Seats for '+q.n+', '+B.data(q.d)+' at '+W.short(q.h)},text:function(){var q=P.st,f=q.f.map(function(x){var y=PO.filter(function(p){return p.n===x})[0]||{};var l=/^[A-ZÀ-Þ][^A-Z]*$/.test(x)?x.toLowerCase():x;return y.a||((/^[aeiou0-9]/i.test(l)&&!/^\d/.test(l)?'an ':'a ')+l)}),me=q.n<2;
  return soon?'Hi '+W.hi+'! Please put '+(me?'me on the opening list':'us on the opening list, '+W.w(q.n)+' of us')+(q.a?', '+W.lo(q.a):'')+'.'+(f.length?'\n\n'+(me?'I':'We')+' already know the first '+(g.fr?'glass':me?'one':'round')+': '+W.and(f)+'.':'')+'\n\nText '+(me?'me':'us')+' when the doors open?'
   :'Hi '+W.hi+'! '+(me?'Just me':W.cap(W.w(q.n))+' of us')+' on '+B.data(q.d)+' at '+W.short(q.h)+(q.a?', '+W.lo(q.a):'')+'.'+(f.length?'\n\n'+(g.fr||'First '+(me?'one':'round'))+': '+W.and(f)+'.':'')+'\n\nCan you hold it for '+(me?'me':'us')+'?'}});head();

/* ---------- words on the wall ---------- */
var bg=$('bg'),bx=bg.getContext('2d'),BW=0,BH=0,SC=1,slide=0,U3=null,dirty=true;
function size(){SC=Math.min(1.5,devicePixelRatio||1);BW=Math.round(bg.clientWidth*SC);BH=Math.round(bg.clientHeight*SC);bg.width=BW;bg.height=BH;dirty=true}
function paint(sl){var tel=bg.clientWidth<821,p=PO[cur],w=(p.w||p.n).toUpperCase===undefined?p.n:(p.w||p.n),up=(Z.gcase==='none')?w:w.toUpperCase(),dk=lum(col)<.24;bx.fillStyle=rgb(col);bx.fillRect(0,0,BW,BH);
 var q=bx.createRadialGradient(BW*(tel?.5:.66),BH*.36,0,BW*(tel?.5:.66),BH*.36,Math.max(BW,BH)*.62);q.addColorStop(0,'rgba(255,255,255,'+(dk?.12:.3)+')');q.addColorStop(1,'rgba(0,0,0,'+(dk?.22:.06)+')');bx.fillStyle=q;bx.fillRect(0,0,BW,BH);
 var fs=(tel?BW*.4:BH*.27)*(Z.gs||1),lh=fs*(Z.gl||.88);bx.font=(Z.hw||700)+' '+fs+'px Hd';bx.textBaseline='alphabetic';bx.textAlign='left';var tw=bx.measureText(up+' ').width,n=Math.ceil(BH*(tel?.74:1)/lh)+1;bx.fillStyle=dk?rgb(mixc(col,[255,255,255],.13)):rgb(col,.83);
 for(var r=0;r<n;r++){var y=lh*(r+.86)-(tel?0:lh*.1),dir=r%2?1:-1,x=-((r*.37%1)*tw)+dir*sl*tw*.5;while(x>0)x-=tw;for(;x<BW;x+=tw)bx.fillText(up,x,y)}dirty=false}
size();addEventListener('resize',size);if(document.fonts)document.fonts.load((Z.hw||700)+' 100px Hd').then(function(){dirty=true});

/* ---------- the glass ---------- */
var SH={
 coupe:{o:[[0,0],[.62,0],[.65,.03],[.6,.06],[.22,.1],[.07,.2],[.05,.5],[.05,1.15],[.09,1.36],[.3,1.46],[.7,1.62],[.98,1.9],[1.07,2.18],[1.06,2.34]],i:[[0,1.48],[.3,1.53],[.67,1.68],[.93,1.94],[1.02,2.18],[1.02,2.33]],l:2.13},
 martini:{o:[[0,0],[.62,0],[.65,.03],[.6,.06],[.22,.1],[.07,.2],[.05,.5],[.05,1.25],[.08,1.42],[.3,1.66],[.7,2.08],[1.05,2.45],[1.19,2.6]],i:[[0,1.47],[.27,1.7],[.66,2.11],[1,2.46],[1.14,2.6]],l:2.4},
 flute:{o:[[0,0],[.5,0],[.53,.03],[.48,.06],[.17,.1],[.055,.22],[.045,.5],[.045,.95],[.08,1.12],[.24,1.4],[.36,1.9],[.39,2.5],[.36,3.1],[.33,3.42]],i:[[0,1.2],[.2,1.43],[.32,1.9],[.35,2.5],[.32,3.1],[.3,3.41]],l:2.96},
 wine:{o:[[0,0],[.6,0],[.63,.03],[.58,.06],[.2,.1],[.06,.22],[.05,.5],[.05,1.05],[.1,1.24],[.45,1.42],[.8,1.78],[.9,2.2],[.82,2.7],[.64,3.16],[.58,3.32]],i:[[0,1.29],[.42,1.46],[.76,1.8],[.86,2.2],[.78,2.7],[.605,3.16],[.55,3.31]],l:2.12},
 rocks:{o:[[0,0],[.7,0],[.78,.03],[.81,.1],[.83,.6],[.85,1.2],[.87,1.7],[.87,1.78]],i:[[0,.25],[.66,.26],[.75,.32],[.78,.6],[.8,1.2],[.825,1.77]],l:1.12,s:1.32},
 highball:{o:[[0,0],[.48,0],[.55,.03],[.575,.1],[.585,.8],[.6,1.7],[.615,2.6],[.615,2.76]],i:[[0,.2],[.44,.21],[.52,.27],[.54,.8],[.555,1.7],[.575,2.75]],l:2.34,s:1.12},
 pint:{o:[[0,0],[.55,0],[.62,.03],[.645,.1],[.68,.7],[.76,1.6],[.86,2.5],[.89,2.9],[.89,2.98]],i:[[0,.16],[.5,.17],[.59,.22],[.63,.7],[.71,1.6],[.81,2.5],[.845,2.97]],l:2.42,s:1.05},
 copita:{o:[[0,0],[.48,0],[.53,.025],[.545,.07],[.53,.13],[.44,.19],[.35,.27],[.36,.36],[.47,.5],[.66,.72],[.82,1.02],[.875,1.34],[.83,1.72],[.71,2.16],[.6,2.6],[.55,3.02],[.56,3.26]],i:[[0,.5],[.3,.56],[.55,.74],[.755,1.03],[.822,1.34],[.778,1.72],[.66,2.16],[.553,2.6],[.505,3.02],[.516,3.25]],l:1.34},
 sake:{o:[[0,0],[.42,0],[.48,.03],[.5,.1],[.56,.5],[.68,1.02],[.79,1.42],[.8,1.48]],i:[[0,.2],[.38,.21],[.46,.27],[.51,.5],[.63,1.02],[.75,1.47]],l:1.12,s:1.7}};
text();
U3=window.THREE&&U.three($('cv'),{alpha:true,fov:20,exposure:1,dpr:1.75});
if(!U3){paint(0);addEventListener('resize',function(){paint(0)});return}
(function(){
 var T=U3.T,sc=U3.scene,cam=U3.camera,cv=$('cv'),re=U3.renderer;re.toneMapping=T.NoToneMapping;re.outputEncoding=T.LinearEncoding;
 var NO=84,NI=54,SG=112;
 function smooth(a,n){return new T.CatmullRomCurve3(a.map(function(q){return new T.Vector3(q[0],q[1],0)}),false,'centripetal').getSpacedPoints(n-1).map(function(p){return [Math.max(0,p.x),p.y]})}
 for(var k in SH){var s=SH[k],z=s.s||1;['o','i'].forEach(function(j){s[j]=s[j].map(function(q){return [q[0]*z,q[1]*z]})});s.l*=z;s.O=smooth(s.o,NO);s.I=smooth(s.i,NI);s.top=s.o[s.o.length-1][1]}
 function geo(n){var b=new T.BufferGeometry(),ix=[];b.setAttribute('position',new T.BufferAttribute(new Float32Array(n*(SG+1)*3),3));b.setAttribute('normal',new T.BufferAttribute(new Float32Array(n*(SG+1)*3),3));for(var i=0;i<SG;i++)for(var j=0;j<n-1;j++){var a=i*n+j,c=a+n;ix.push(a,c,a+1,c,c+1,a+1)}b.setIndex(ix);b.n=n;return b}
 var SI=[],CO=[];for(var i=0;i<=SG;i++){SI.push(Math.sin(i/SG*Math.PI*2));CO.push(Math.cos(i/SG*Math.PI*2))}
 function rev(b,P){var p=b.attributes.position.array,q=b.attributes.normal.array,n=b.n,N=[];for(var j=0;j<n;j++){var a=P[Math.max(0,j-1)],c=P[Math.min(n-1,j+1)],dx=c[0]-a[0],dy=c[1]-a[1],l=Math.hypot(dx,dy)||1;N.push([dy/l,-dx/l])}
  for(var i=0,k=0;i<=SG;i++)for(j=0;j<n;j++,k+=3){p[k]=P[j][0]*SI[i];p[k+1]=P[j][1];p[k+2]=P[j][0]*CO[i];q[k]=N[j][0]*SI[i];q[k+1]=N[j][1];q[k+2]=N[j][0]*CO[i]}b.attributes.position.needsUpdate=b.attributes.normal.needsUpdate=true;b.boundingSphere=new T.Sphere(new T.Vector3(0,1.6,0),4)}
 function cut(P,l){var o=[],r=0;for(var j=0;j<P.length;j++){if(P[j][1]>=l){var a=P[Math.max(0,j-1)],b=P[j],t=U.clamp((l-a[1])/Math.max(1e-4,b[1]-a[1]),0,1);r=a[0]+(b[0]-a[0])*t;break}o.push(P[j])}while(o.length<NI)o.push([r,l]);return [o,r]}
 var tx=new T.CanvasTexture(bg);tx.minFilter=T.LinearFilter;tx.generateMipmaps=false;
 var S={bg:{value:tx},res:{value:new T.Vector2(1,1)},col:{value:new T.Vector3(1,1,1)},y:{value:.3},t:{value:0},cl:{value:0}};
 var ENV='float env(vec3 r){float a=smoothstep(.5,.56,r.x)*smoothstep(.9,.84,r.x)*smoothstep(-.55,-.4,r.y)*smoothstep(.95,.7,r.y);float b=smoothstep(-.62,-.68,r.x)*smoothstep(-.93,-.88,r.x)*smoothstep(-.7,-.5,r.y)*smoothstep(.9,.6,r.y)*.75;float c=smoothstep(.8,.93,r.y)*.7;return a+b+c;}';
 var VS='varying vec3 n,v,w;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);w=position;gl_Position=projectionMatrix*p;}';
 var K=new T.Group();sc.add(K);function mesh(q,m,o){var x=new T.Mesh(q,m);x.renderOrder=o;x.frustumCulled=false;K.add(x);return x}
 var gO=geo(NO),gL=geo(NI);
 /* the drink: clear ones let the words through, cloudy ones keep them */
 var ml=new T.ShaderMaterial({uniforms:S,vertexShader:VS,fragmentShader:'uniform sampler2D bg;uniform vec2 res;uniform vec3 col;uniform float y,cl;varying vec3 n,v,w;'+ENV+'void main(){vec3 m=normalize(n);vec2 q=gl_FragCoord.xy/res;float z=clamp(dot(m,v),0.,1.);vec2 o=-m.xy*vec2(.42*res.y/res.x*.5,.17)*(1.-z*.12);vec3 b=vec3(texture2D(bg,q+o*.97).r,texture2D(bg,q+o).g,texture2D(bg,q+o*1.03).b);float th=.25+1.25*pow(z,.8);vec3 c=b*pow(col,vec3(th));c+=col*pow(1.-z,2.2)*.42;c+=col*smoothstep(.15,.95,-m.y)*(.26+.3*y);vec3 op=col*(.62+.42*z)+.05*z;c=mix(c,op,cl);c+=vec3(env(reflect(-v,m)))*.2;c*=mix(1.,.8,pow(1.-z,6.));gl_FragColor=vec4(c,1.);}'});
 mesh(gL,ml,1);
 var su=new T.Mesh(new T.CircleGeometry(1,72),new T.ShaderMaterial({uniforms:S,transparent:true,depthTest:false,vertexShader:'varying vec2 u;void main(){u=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 col;varying vec2 u;void main(){float r=length(u);vec3 c=mix(col*1.12+.1,col*.74,smoothstep(.2,1.,r))+smoothstep(.93,.985,r)*.4*smoothstep(1.01,.985,r);gl_FragColor=vec4(c,.94);}'}));su.rotation.x=-Math.PI/2;su.renderOrder=2;K.add(su);
 var mg='uniform sampler2D bg;uniform vec2 res;uniform vec3 col;varying vec3 n,v,w;'+ENV;
 mesh(gO,new T.ShaderMaterial({uniforms:S,vertexShader:VS,side:T.BackSide,transparent:true,depthWrite:false,fragmentShader:mg+'void main(){vec3 m=-normalize(n);float z=clamp(dot(m,v),0.,1.),e=env(reflect(-v,m))*.4;float f=pow(1.-z,3.);gl_FragColor=vec4(vec3(1.),clamp(e*.5+f*.22,0.,.6));}'}),0);
 mesh(gO,new T.ShaderMaterial({uniforms:S,vertexShader:VS,transparent:true,depthWrite:false,fragmentShader:mg+'void main(){vec3 m=normalize(n);float z=clamp(dot(m,v),0.,1.),f=pow(1.-z,2.6),e=env(reflect(-v,m));vec2 q=gl_FragCoord.xy/res;vec3 b=texture2D(bg,q-m.xy*vec2(.05*res.y/res.x,.05)*pow(1.-z,1.4)).rgb;float bo=smoothstep(.36,.1,z);vec3 c=mix(b*(1.-.36*bo),vec3(1.),clamp(e*.9,0.,1.));float a=clamp(e*.86+bo*.94+f*.3,0.,1.);gl_FragColor=vec4(c,a);}'}),6);
 var lip=new T.Mesh(new T.TorusGeometry(1,.011,8,90),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.72,depthWrite:false}));lip.rotation.x=Math.PI/2;lip.renderOrder=7;K.add(lip);
 var om=new T.Mesh(new T.PlaneGeometry(4.8,2),new T.ShaderMaterial({uniforms:S,transparent:true,depthWrite:false,vertexShader:'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 col;varying vec2 u;void main(){float r=length(u);float a=smoothstep(1.,.12,r);float k=smoothstep(.5,.0,length((u-vec2(.26,.0))*vec2(1.2,1.5)));gl_FragColor=vec4(mix(vec3(.06,.03,.02),min(col*1.3,vec3(1.)),k*.8),a*.36*(1.-k*.2));}'}));om.rotation.x=-Math.PI/2;om.position.y=-.004;om.renderOrder=-1;K.add(om);
 /* what goes in it */
 function lit(c,x){return new T.ShaderMaterial(Object.assign({uniforms:{c:{value:new T.Color(c)}},vertexShader:VS,side:T.DoubleSide,fragmentShader:'uniform vec3 c;varying vec3 n,v,w;void main(){vec3 m=normalize(n);if(!gl_FrontFacing)m=-m;float d=.5+.5*dot(m,normalize(vec3(.5,.8,.6)));float s=pow(max(dot(reflect(-normalize(vec3(.5,.8,.6)),m),v),0.),28.);gl_FragColor=vec4(c*(.5+.62*d)+s*.4,1.);}'},x||{}))}
 var X={};function put(k,o){o.visible=false;o.renderOrder=4;o.traverse(function(q){q.renderOrder=4;q.frustumCulled=false});K.add(o);X[k]=o;return o}
 (function(){var p=[],ix=[],n=60;for(var i=0;i<=n;i++){var t=i/n,a=t*5.2,r=.17+.05*t;for(var j=0;j<2;j++){var w=(j?.075:-.075);p.push(Math.cos(a)*(r+w*.35),t*.62-.2+w,Math.sin(a)*(r+w*.35))}if(i<n){var q=i*2;ix.push(q,q+1,q+2,q+1,q+3,q+2)}}var b=new T.BufferGeometry();b.setAttribute('position',new T.Float32BufferAttribute(p,3));b.setIndex(ix);b.computeVertexNormals();var g0=new T.Group();g0.add(new T.Mesh(b,lit(g.peel||'#f0a030')));put('peel',g0)})();
 (function(){var a=new T.Group(),st=new T.Mesh(new T.CylinderGeometry(.012,.012,1.5,8),lit('#d8d2c4'));a.add(st);[-.42,-.18].forEach(function(y){var o=new T.Mesh(new T.SphereGeometry(.13,20,16),lit('#8b9a3a'));o.scale.set(1,1.18,1);o.position.y=y;a.add(o);var r=new T.Mesh(new T.SphereGeometry(.045,12,10),lit('#b8322a'));r.position.set(0,y+.13,.03);a.add(r)});put('olive',a)})();
 (function(){var a=new T.Group(),o=new T.Mesh(new T.SphereGeometry(.15,24,18),lit('#5a0b1c'));a.add(o);var c=new T.CatmullRomCurve3([new T.Vector3(0,.13,0),new T.Vector3(.08,.45,0),new T.Vector3(.3,.72,.05)]);a.add(new T.Mesh(new T.TubeGeometry(c,16,.01,6),lit('#4a2a18')));put('cherry',a)})();
 (function(){var c=document.createElement('canvas');c.width=c.height=256;var x=c.getContext('2d'),A=g.wheel||['#f6d648','#fff3b8'];x.translate(128,128);x.fillStyle=A[0];x.beginPath();x.arc(0,0,126,0,7);x.fill();x.fillStyle='#fffbe8';x.beginPath();x.arc(0,0,112,0,7);x.fill();for(var i=0;i<9;i++){x.save();x.rotate(i*.698);x.fillStyle=A[0];x.beginPath();x.moveTo(0,-10);x.quadraticCurveTo(34,-60,27,-101);x.quadraticCurveTo(0,-112,-27,-101);x.quadraticCurveTo(-34,-60,0,-10);x.fill();x.restore()}var tt=new T.CanvasTexture(c),a=new T.Group(),f=new T.CylinderGeometry(.34,.34,.05,48),mm=new T.MeshBasicMaterial({map:tt});a.add(new T.Mesh(f,[lit(A[0]),mm,mm]));put('wheel',a)})();
 function ice(w,h){var e=new T.BoxGeometry(w,h,w,10,10,10),p=e.attributes.position,q=new T.Vector3();for(var i=0;i<p.count;i++){q.fromBufferAttribute(p,i);var a=[q.x/(w/2),q.y/(h/2),q.z/(w/2)],l=Math.pow(Math.pow(Math.abs(a[0]),8)+Math.pow(Math.abs(a[1]),8)+Math.pow(Math.abs(a[2]),8),1/8),n=Math.sin(q.x*9+q.y*7)*.012;p.setXYZ(i,q.x/l*(1+n),q.y/l*(1+n),q.z/l*(1+n))}e.computeVertexNormals();return new T.Mesh(e,new T.ShaderMaterial({uniforms:S,vertexShader:VS,transparent:true,depthWrite:false,fragmentShader:mg+'void main(){vec3 m=normalize(n);float z=clamp(dot(m,v),0.,1.),e=env(reflect(-v,m));vec2 q=gl_FragCoord.xy/res;vec3 b=texture2D(bg,q-m.xy*.09).rgb;vec3 c=mix(b*mix(vec3(1.),col,.45),vec3(1.),.24+.3*pow(1.-z,2.));c+=e*.5;gl_FragColor=vec4(c,.72+.28*pow(1.-z,2.));}'}))}
 (function(){var a=new T.Group();a.add(ice(1.02,1));put('cube',a);var b=new T.Group();[[-.14,0,.12,.3],[.16,.52,-.06,.9],[-.1,1.02,-.08,.5]].forEach(function(q){var i=ice(.5,.5);i.position.set(q[0],q[1],q[2]);i.rotation.set(q[3],q[3]*2,.2);b.add(i)});put('ice',b)})();
 var fo=new T.Mesh(new T.LatheGeometry([[0,.42],[.6,.41],[.9,.36],[1,.24],[1,0]].map(function(q){return new T.Vector2(q[0],q[1])}),72),new T.ShaderMaterial({uniforms:{c:{value:new T.Color(g.foam||'#fff4dc')}},vertexShader:VS,fragmentShader:'uniform vec3 c;varying vec3 n,v,w;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}void main(){vec3 m=normalize(n);float d=.5+.5*dot(m,normalize(vec3(.4,.8,.5)));vec2 q=floor(vec2(atan(w.x,w.z)*34.,w.y*60.));gl_FragColor=vec4(min(c*(.93+.12*d)*(.975+.04*h(q)),vec3(1.)),1.);}'}));put('foam',fo);
 var NB=64,bp=new Float32Array(NB*3),bs=[],bg2=new T.BufferGeometry();for(i=0;i<NB;i++)bs.push([Math.random(),Math.random()*6.28,Math.random(),.25+Math.random()*.6]);bg2.setAttribute('position',new T.BufferAttribute(bp,3));var bt=document.createElement('canvas');bt.width=bt.height=32;(function(x){x.strokeStyle='rgba(255,255,255,.95)';x.lineWidth=4;x.beginPath();x.arc(16,16,11,0,7);x.stroke();x.fillStyle='rgba(255,255,255,.5)';x.beginPath();x.arc(12,11,4,0,7);x.fill()})(bt.getContext('2d'));var bu=new T.Points(bg2,new T.PointsMaterial({map:new T.CanvasTexture(bt),size:.09,transparent:true,depthTest:false,depthWrite:false,opacity:.85}));bu.renderOrder=3;bu.frustumCulled=false;bu.visible=false;K.add(bu);
 /* state */
 var A=SH[PO[0].g||'coupe'],O=A.O.map(function(q){return q.slice()}),I=A.I.map(function(q){return q.slice()}),L=A.l,Tp=A.top,pt=0,mx=0,inc=0,vx=0,hgt=A.top,shown=-1,sw=0,lvl=RM?1:0,lr=1;
 addEventListener('pointermove',function(e){mx=e.clientX/innerWidth-.5},{passive:true});
 U3.frame(function(t){var dt=Math.min(.05,t-pt);pt=t;var p=PO[cur],D=SH[p.g||'coupe'],e=RM?1:1-Math.exp(-dt*6.5),mv=0;
  for(var j=0;j<NO;j++){O[j][0]+=(D.O[j][0]-O[j][0])*e;var d=(D.O[j][1]-O[j][1])*e;O[j][1]+=d;mv+=Math.abs(d)}for(j=0;j<NI;j++){I[j][0]+=(D.I[j][0]-I[j][0])*e;I[j][1]+=(D.I[j][1]-I[j][1])*e}L+=(D.l-L)*e;Tp+=(D.top-Tp)*e;hgt+=(D.top-hgt)*e;
  if(shown!==cur){shown=cur;if(!RM)lvl=0}lvl+=(1-lvl)*(RM?1:1-Math.exp(-dt*3.2));
  var base=I[0][1]+.02,now=base+(L-base)*(.06+.94*lvl),c=cut(I,now);lr=c[1];rev(gO,O);rev(gL,c[0]);su.position.y=now;su.scale.set(lr*.995,lr*.995,1);var ri=O[NO-1][0];lip.scale.set(ri,ri,1);lip.position.y=O[NO-1][1];
  var w=wall(p),q=hx(p.c),k=RM?1:1-Math.exp(-dt*5),ch=0;for(j=0;j<3;j++){var dd=(w[j]-col[j])*k;col[j]+=dd;ch+=Math.abs(dd);liq[j]+=(q[j]-liq[j])*k}
  S.col.value.set(Math.pow(liq[0]/255,.85),Math.pow(liq[1]/255,1.05),Math.pow(liq[2]/255,1.15));S.cl.value+=((p.o||0)-S.cl.value)*k;S.t.value=t;S.y.value=1-lum(liq);re.getDrawingBufferSize(S.res.value);
  var sl=RM?1:U.out(U.clamp((performance.now()-t0)/1100,0,1));if(dirty||ch>.05||sl!==sw){sw=sl;paint(1-sl);tx.needsUpdate=true}
  var ks=[].concat(p.k||[]);for(var n in X){var on=ks.indexOf(n)>=0;X[n].visible=on&&lvl>.25}var sc0=U.clamp((lvl-.25)*2,0,1);
  if(X.peel.visible){X.peel.position.set(ri*.78,Tp-.02,ri*.35);X.peel.rotation.set(.3,t*.12,-.35);X.peel.scale.setScalar(1.05*sc0)}if(X.olive.visible){X.olive.position.set(.1,now+.12,.02);X.olive.rotation.z=-.62;X.olive.scale.setScalar(sc0)}if(X.cherry.visible){X.cherry.position.set(.05,now-.12,.1);X.cherry.scale.setScalar(sc0)}
  if(X.wheel.visible){X.wheel.position.set(ri*.98,Tp+.02,0);X.wheel.rotation.set(Math.PI/2,.0,.25+Math.sin(t*.4)*.03);X.wheel.scale.setScalar(sc0)}if(X.cube.visible){X.cube.position.y=now-.22+Math.sin(t*1.1)*.012;X.cube.rotation.y=.5+t*.05;X.cube.scale.setScalar((D.s||1)*.92*sc0)}if(X.ice.visible){X.ice.position.y=now-1.28+Math.sin(t*1.2)*.012;X.ice.rotation.y=t*.06;X.ice.scale.setScalar(sc0*(D.s||1))}
  if(X.foam.visible){X.foam.position.y=now-.02;X.foam.scale.set(lr*.99,.92*sc0,lr*.99)}
  bu.visible=ks.indexOf('bubbles')>=0;if(bu.visible){for(j=0;j<NB;j++){var b=bs[j],yy=(b[2]+t*b[3]*.32)%1,h=base+(now-base)*yy,r=0;for(var z=0;z<NI;z++)if(I[z][1]>=h){r=I[z][0];break}r*=.86*b[0];bp[j*3]=Math.sin(b[1]+Math.sin(t*2+j)*.06)*r;bp[j*3+1]=h;bp[j*3+2]=Math.cos(b[1])*r}bg2.attributes.position.needsUpdate=true}
  var ve=RM?0:Math.min(.12,mv*.004);vx+=((ve-inc)*46-0)*dt;vx*=Math.exp(-dt*3);inc+=vx*dt;su.rotation.y=inc*.7;
  var a=cv.clientWidth/cv.clientHeight,tel=cv.clientWidth<821,H=Math.max(2.5,hgt),dist=tel?Math.max((H+.7)/(.46*2*.1763),(2.5)/(2*.1763*a)):(H+.9)/(.74*2*.1763);cam.position.set(RM?0:mx*.8,H*.5+dist*.16,dist);var ly=tel?H*.5-dist*.1763*.3:H*.5-dist*.1763*.04;cam.lookAt(tel?0:-dist*.1763*a*.34,ly,0);K.rotation.y=t*.05});
})();
})();
