/* Umbra · US base DAY: an invitation on a table, in the real light of the place and the date they pick. Every hour of the day is worked out from the sunset.
   BIZ.d = {kind:'plan'|'beauty'|'vows'|'venue'|'flowers',on:[month,day],before:minutes from ceremony to sunset,shade:['palm'|'olive'|'oak'|'moss'|'pine'|'aspen'|'euca'|'maple'|'window'],
            ground:'linen'|'sand'|'plaster'|'stone'|'marble'|'oak',place,ask:[…],msg,rows} */
(function(){
'use strict';
var $=W.$,Z=BIZ,d=Z.d,RM=U.reduce,S={},P,m,X,C,touched=false,kind=d.kind||'plan';
function q15(h){return Math.round(h*4)/4}
function season(){var k=d.on||[6,19],t=W.today(),x=new Date(t.getFullYear(),k[0]-1,k[1],12);if(x-t<60*864e5)x=new Date(t.getFullYear()+1,k[0]-1,k[1],12);while(x.getDay()!==(d.wd==null?6:d.wd))x=W.add(x,1);return x}
S.d=B.iso(season());
function sun(){X=W.sun(B.dt(S.d));$('hr').min=d.from||10;$('hr').max=q15(X.set-.25);if(!touched)C=q15(X.set-(d.before==null?105:d.before)/60);C=Math.min(C,+$('hr').max);$('hr').value=C}
var DIR=['north','northeast','east','southeast','south','southwest','west','northwest'];
function from(h){var p=W.pos(B.dt(S.d),h);return [Math.max(0,Math.round(p[0])),DIR[Math.round(p[1]/45)%8]]}
function nm(){var a=$('n1').value.trim(),b=$('n2')?$('n2').value.trim():'';return a&&b?a+' & '+b:a||b||''}
/* ---- the day, worked backwards and forwards ---- */
function rows(){var s=from(C),g=Math.max(C+.6,X.set-.75),din=Math.max(q15(g+.6),q15(C+1.5)),R,n,a,go;
  if(kind==='beauty'){n=(P?P.st.n:null)||6;a=n>5?Math.ceil(n/4):1;var ready=C-1.5,you=ready-1.5,st=you-Math.ceil(n/a)*.75+.25;st=Math.floor(st*4)/4;R=[[st,'First brush',W.cap(W.w(n))+(n===1?' person':' people')+' in the chair, '+W.w(a)+(a===1?' artist.':' artists.')+' Coffee first.'],[you,'Your turn','An hour and a half, no rushing, phone in the other room.'],[ready,'Dress on','Everyone else is finished, so all the hands are free.'],[C-1,'First look',''],[C,'The ceremony','Sun from the '+s[1]+', '+s[0]+'° up.'],[g-.2,'Touch-up','Ten minutes before the light turns gold.'],[g,'Golden hour','The photographs you’ll frame happen between '+W.clock(g)+' and '+W.clock(X.set)+'.']]}
  else if(kind==='vows'){R=[[C-1,'I’m already there','Walking the aisle, checking the wind, finding the rings.'],[C-.25,'A quiet word with each of you','Vows in hand, breath in.'],[C,'The ceremony','Sun from the '+s[1]+', '+s[0]+'° up. I stand where nobody has to squint.'],[C+.42,'Married','Signatures while everyone finds a drink.'],[g,'Golden hour','You two, off with the photographer, until '+W.clock(X.set)+'.']]}
  else R=[[C-5,'Coffee, robes, music','Hair and makeup start here so nobody runs later.'],[C-1.75,'First look','Portraits done before the guests arrive.'],[C,'The ceremony','Sun from the '+s[1]+', '+s[0]+'° up. We turn the aisle so nobody squints.'],[C+.5,'Drinks','Guests that way, you this way.'],[g,'Golden hour','Twenty minutes, just the two of you. The sun is gone at '+W.clock(X.set)+'.'],[din,'Dinner','Candles lit, last light still in the sky.'],[din+1.5,'First dance','Dark since '+W.clock(X.dusk)+'. The good kind.'],[Math.min(23,din+3.75),'Last song','']];
  (d.rows||[]).forEach(function(q){var k=R.map(function(r){return r[1]}).indexOf(q[0]);if(k>=0){if(q[1]===null)R.splice(k,1);else{if(q[1])R[k][1]=q[1];if(q[2]!=null)R[k][2]=q[2]}}});
  (d.add||[]).forEach(function(q){R.push([(q[0]==='C'?C:q[0]==='S'?X.set:q[0]==='D'?din:0)+q[1],q[2],q[3]||''])});
  return R.sort(function(a,b){return a[0]-b[0]})}
/* color of the sky at an hour */
var KF=[[-14,'#26305c'],[-6,'#6a639c'],[-2,'#e3898a'],[1.5,'#ffb072'],[6,'#ffd59a'],[14,'#cfe3ee'],[35,'#a9d3ee'],[80,'#8fc6ec']];
function mix(a,b,t){return [1,3,5].map(function(i){var p=parseInt(a.substr(i,2),16),q=parseInt(b.substr(i,2),16);return Math.round(p+(q-p)*t)})}
function sky(h){var e=W.pos(B.dt(S.d),h)[0],k=0;while(k<KF.length-2&&e>KF[k+1][0])k++;return 'rgb('+mix(KF[k][1],KF[k+1][1],U.clamp((e-KF[k][0])/(KF[k+1][0]-KF[k][0]),0,1))+')'}
function fill(t){return t.replace('{names}',nm()||'us').replace('{day}',B.data(S.d)+', '+B.dt(S.d).getFullYear()).replace('{at}',W.clock(C)).replace('{gold}',W.clock(X.gold)).replace('{set}',W.clock(X.set)).replace('{place}',S.w||d.place).replace('{first}',W.clock(rows()[0][0])).replace(/\{(\w+)\}/g,function(z,k){var v=P&&P.st[k];return v==null?'':Array.isArray(v)?W.and(v.map(function(q){return String(q).toLowerCase()})):typeof v==='string'?v:String(v)})}
function say(){$('hh').textContent=W.clock(C);$('hr').setAttribute('aria-valuetext',W.clock(C));$('ss').textContent=fill(d.line||'Golden hour from {gold}, sunset at {set}.');var x=B.dt(S.d);
  $('cdd').innerHTML=W.E(B.data(S.d)+', '+B.dt(S.d).getFullYear());$('cdt').textContent=(d.at||'Ceremony at')+' '+W.clock(C);$('cdp').textContent=S.w||d.place;
  var R=rows(),a=R[0][0],z=R[R.length-1][0]+.4,g=[],i;for(i=0;i<=24;i++)g.push(sky(a+(z-a)*i/24)+' '+(i/24*100).toFixed(1)+'%');$('tl').style.setProperty('--sky','linear-gradient('+g.join(',')+')');
  $('tl').innerHTML=R.map(function(r){return '<li'+(r[1]==='Golden hour'?' class="g"':'')+'><b>'+W.clock(r[0]).replace(/ (.)M/,'<small> $1M</small>')+'</b><span><strong>'+W.E(r[1])+'</strong>'+(r[2]?'<em>'+W.E(r[2])+'</em>':'')+'</span></li>'}).join('');
  $('tls').innerHTML=W.E(fill(d.sum||'{day}. The sun sets at {set}, so this is how it runs.')).replace(W.E(W.clock(X.set)),'<i>'+W.clock(X.set)+'</i>');if(m)m.agg()}
$('hr').oninput=function(){touched=true;C=q15(+this.value);say()};
sun();
/* names go straight on the card */
[$('n1'),$('n2')].forEach(function(e){if(!e)return;function f(){var n=(e.value||e.placeholder).length;e.style.fontSize=n>8?'calc(1em * '+(Math.max(.4,8/n)).toFixed(3)+')':''}e.oninput=function(){f();say()};f()});
$('cd').addEventListener('click',function(e){if(e.target.closest('.nm'))return;var a=$('n1');if(!a.value)a.focus()});
P=B.passi($('ps'),{stato:S,gruppi:[{id:'d',t:d.askD||'What date?',tipo:'data',val:S.d,min:B.iso(W.today())}].concat(d.ask||[]),on:function(q,id){if(!P)return;if(!S.d)S.d=B.iso(season());if(id==='d')sun();say()}});
m=W.msg($('mg'),{sub:d.sub||'New inquiry',btn:d.send,subject:function(){return fill(d.subj||'{names}, {day}')},text:function(){return fill(d.msg)}});
say();

/* ================= light ================= */
function prog(cv,frag,tex){var g=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!g)return null;function sh(t,c){var s=g.createShader(t);g.shaderSource(s,c);g.compileShader(s);if(!g.getShaderParameter(s,g.COMPILE_STATUS)&&!g.isContextLost())console.error(g.getShaderInfoLog(s));return s}
  var p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));g.attachShader(p,sh(g.FRAGMENT_SHADER,'precision highp float;uniform vec2 u_res;uniform float u_time;'+frag));g.linkProgram(p);g.useProgram(p);var b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(p,0,'a');var l=g.getAttribLocation(p,'a');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
  if(tex){var t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.LUMINANCE,g.LUMINANCE,g.UNSIGNED_BYTE,tex);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.MIRRORED_REPEAT);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.MIRRORED_REPEAT)}
  var L={};function u(n,v){var k=L[n]||(L[n]=g.getUniformLocation(p,n));if(!k)return;if(typeof v==='number')g.uniform1f(k,v);else if(v.length===2)g.uniform2f(k,v[0],v[1]);else g.uniform3f(k,v[0],v[1],v[2])}
  function size(dp){var w=Math.max(1,Math.round(cv.clientWidth*dp)),h=Math.max(1,Math.round(cv.clientHeight*dp));if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}g.viewport(0,0,w,h);u('u_res',[w,h])}
  return {u:u,size:size,draw:function(){g.drawArrays(g.TRIANGLES,0,3)}}}
var NO='float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*no(p);p=p*2.03+vec2(17.3,9.1);a*=.5;}return s;}';
function hx(h){return [1,3,5].map(function(i){return parseInt(h.substr(i,2),16)/255})}
/* the surface, drawn once */
var GK={linen:0,sand:1,plaster:2,stone:3,marble:4,oak:5},cs=getComputedStyle(document.documentElement),gc=(cs.getPropertyValue('--wall')||'#e9e2d4').trim(),
SF=NO+'uniform vec3 col;uniform float kd,dp;void main(){vec2 q=gl_FragCoord.xy/dp,p=q/600.;vec3 c=col;float g=h1(gl_FragCoord.xy)-.5;'+
 'if(kd<.5){float a=no(vec2(q.x*.62,q.y*.05+no(vec2(q.x*.5,3.))*4.)),b=no(vec2(q.x*.05+no(vec2(q.y*.5,7.))*4.,q.y*.62));float w=mix(a,b,step(.5,fract((floor(q.x*.5)+floor(q.y*.5))*.5)));c*=.93+.12*w;c*=.97+.06*fb(p*2.2);}'+
 'else if(kd<1.5){float r=sin(p.y*34.+p.x*7.+fb(p*2.1)*11.);float r2=sin((p.y+.006)*34.+(p.x+.004)*7.+fb((p+.004)*2.1)*11.);c*=.955+(r-r2)*.22+.05*fb(p*5.);c+=g*.075;c*=1.-.1*step(.985,h1(floor(q*.7)));}'+
 'else if(kd<2.5){float f=fb(p*vec2(2.4,3.1)+fb(p*4.)*1.2);c*=.93+.13*f;c+=(no(q*.5)-.5)*.022+g*.012;}'+
 'else if(kd<3.5){float b=fb(vec2(p.x*1.1+fb(p*2.)*.5,p.y*8.5));c*=.88+.22*b;float h=smoothstep(.66,.8,no(vec2(p.x*46.,p.y*110.)))*smoothstep(.5,.62,fb(vec2(p.x*4.,p.y*18.)+3.));c*=1.-.22*h;c+=g*.02;}'+
 'else if(kd<4.5){float f=fb(p*1.7+vec2(fb(p*2.6+4.),fb(p*2.2+9.))*1.6);float v=smoothstep(.055,.0,abs(f-.5));float v2=smoothstep(.02,.0,abs(fb(p*4.+f*2.)-.52));c*=1.-.1*v-.05*v2;c*=.97+.05*fb(p*3.);}'+
 'else{float k=p.x*4.2,i=floor(k),f=fract(k);float gr=fb(vec2(p.x*52.+i*7.,p.y*2.6+i*5.)),kn=fb(vec2(p.x*9.+i*3.,p.y*1.4+i*9.));c*=.82+.12*h1(vec2(i,2.))+.22*gr-.08*smoothstep(.55,.8,kn);c*=1.-.5*smoothstep(.985,1.,f)-.2*smoothstep(.015,0.,f);}'+
 'gl_FragColor=vec4(c,1.);}',s0=prog($('gr'),SF),dp=Math.min(2,devicePixelRatio||1);
function ground(){if(!s0)return;s0.size(dp);s0.u('col',hx(gc));s0.u('kd',GK[d.ground||'linen']);s0.u('dp',dp);s0.draw()}ground();
/* what grows outside the window throws the shadow */
var seed=1+(d.seed||3)*131;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
function leafs(){var N=1024,c=document.createElement('canvas');c.width=c.height=N;var x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,N,N);x.fillStyle=x.strokeStyle='#fff';x.lineCap='round';
 function el(px,py,a,l,w){x.save();x.translate(px,py);x.rotate(a);x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(l*.45,-w,l,0);x.quadraticCurveTo(l*.45,w,0,0);x.fill();x.restore()}
 function lobe(px,py,a,l,k,dp2){x.save();x.translate(px,py);x.rotate(a);x.beginPath();for(var i=0;i<=60;i++){var t=i/60*Math.PI*2,r=k==='maple'?l*(.34+.36*Math.pow(Math.abs(Math.cos(t*2.5)),1.6)):l*.36*(1+.26*Math.cos(t*7)),X2=l*.5+Math.cos(t)*r*(k==='maple'?1:1.35),Y2=Math.sin(t)*r*(k==='maple'?1:.72);i?x.lineTo(X2,Y2):x.moveTo(X2,Y2)}x.fill();x.lineWidth=3;x.beginPath();x.moveTo(-4,0);x.lineTo(l*.3,0);x.stroke();x.restore()}
 function stem(px,py,a,L,k,dep){var n=Math.round(L/ (k==='olive'?15:k==='euca'?24:k==='pine'?9:k==='aspen'?26:24)),cv2=(rnd()-.5)*.9,X2=px,Y2=py,A=a;x.lineWidth=dep?3.2:5.5;for(var i=0;i<n;i++){var st=L/n,nx=X2+Math.cos(A)*st,ny=Y2+Math.sin(A)*st;x.lineWidth=Math.max(1.4,(dep?3.4:6)*(1-i/n));x.beginPath();x.moveTo(X2,Y2);x.lineTo(nx,ny);x.stroke();X2=nx;Y2=ny;A+=cv2/n+(rnd()-.5)*.06;var t=i/n;if(t<.06)continue;
   if(k==='olive'){[1,-1].forEach(function(s){el(X2,Y2,A+s*(.5+rnd()*.4),44+rnd()*26,6.6)})}
   else if(k==='euca'){[1,-1].forEach(function(s){x.save();x.translate(X2,Y2);x.rotate(A+s*(1+rnd()*.4));x.beginPath();x.ellipse(24,0,23*(1.05-.5*t),18*(1.05-.5*t),0,0,7);x.fill();x.restore()})}
   else if(k==='pine'){for(var j=0;j<7;j++){var g=A+(rnd()-.5)*2;x.lineWidth=1.9;x.beginPath();x.moveTo(X2,Y2);x.lineTo(X2+Math.cos(g)*(46+rnd()*18),Y2+Math.sin(g)*(46+rnd()*18));x.stroke()}}
   else if(k==='aspen'){for(j=0;j<2;j++){g=rnd()*6.3;var l=14+rnd()*22,ax=X2+Math.cos(g)*l,ay=Y2+Math.sin(g)*l;x.lineWidth=1.5;x.beginPath();x.moveTo(X2,Y2);x.lineTo(ax,ay);x.stroke();x.save();x.translate(ax,ay);x.rotate(g+(rnd()-.5));x.beginPath();x.moveTo(0,0);x.bezierCurveTo(2,-20,26,-22,36,0);x.bezierCurveTo(26,22,2,20,0,0);x.fill();x.restore()}}
   else{[1,-1].forEach(function(s){if(rnd()>.2)lobe(X2,Y2,A+s*(.6+rnd()*.7),(k==='maple'?74:62)*(.7+rnd()*.5),k)})}
   if(!dep&&k!=='pine'&&rnd()>.62)stem(X2,Y2,A+(rnd()>.5?1:-1)*(.5+rnd()*.5),L*(.34+rnd()*.2),k,1);if(!dep&&k==='pine'&&i%9===4)stem(X2,Y2,A+(i%2?1:-1)*(.7+rnd()*.3),L*(1-t)*.5,k,1)}}
 function palm(px,py,a,L){var ex=px+Math.cos(a)*L,ey=py+Math.sin(a)*L+L*.16,mx=px+Math.cos(a)*L*.5,my=py+Math.sin(a)*L*.5-L*.1;x.lineWidth=7;x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(mx,my,ex,ey);x.stroke();for(var i=4;i<=70;i++){var t=i/70,q=1-t,bx=q*q*px+2*q*t*mx+t*t*ex,by=q*q*py+2*q*t*my+t*t*ey,an=Math.atan2(2*q*(my-py)+2*t*(ey-my),2*q*(mx-px)+2*t*(ex-mx)),l=L*.42*Math.pow(Math.sin(Math.PI*(t*.8+.14)),.7);[1,-1].forEach(function(s){el(bx,by,an+s*(.95-.55*t)+(rnd()-.5)*.1,l*(.86+rnd()*.24),L*.0135)})}}
 (d.shade||['olive']).forEach(function(k){var i;
  if(k==='window'){x.fillStyle='#fff';x.fillRect(0,0,N,N);x.fillStyle='#000';var w=N*.21,h=N*.2;for(i=0;i<2;i++)for(var j=0;j<4;j++)x.fillRect(N*.26+i*(w+16),N*.06+j*(h+16),w,h);x.fillStyle='#fff';return}
  if(k==='palm'){palm(-30,N*.02,.36,N*.98);palm(N*.02,-40,.95,N*.86);palm(N+30,N*.55,2.72,N*.7);palm(N*.55,-60,1.5,N*.52);palm(-40,N*.62,-.1,N*.46);return}
  if(k==='moss'){for(i=0;i<5;i++)stem(rnd()*N,-10,1.57+(rnd()-.5)*1.5,N*(.3+rnd()*.3),'oak');stem(-20,N*.1,.3,N*.9,'oak');for(i=0;i<46;i++){var mx=rnd()*N,my=rnd()*N*.42,ml=N*(.1+rnd()*.26);for(j=0;j<7;j++){x.lineWidth=2+rnd()*3;x.beginPath();x.moveTo(mx+(rnd()-.5)*22,my);x.bezierCurveTo(mx+(rnd()-.5)*40,my+ml*.3,mx+(rnd()-.5)*30,my+ml*.7,mx+(rnd()-.5)*10,my+ml*(.7+rnd()*.3));x.stroke()}}return}
  var M=k==='pine'?7:k==='aspen'?9:7;for(i=0;i<M;i++){var e=i%4,p=rnd(),L=N*(.42+rnd()*.42);if(e===0)stem(-12,p*N*.7,(rnd()-.4)*1.1,L,k);else if(e===1)stem(p*N,-12,1.57+(rnd()-.5)*1.3,L,k);else if(e===2)stem(N+12,p*N*.8,3.14+(rnd()-.5)*1.1,L*.9,k);else stem(N*(.1+p*.8),N+12,-1.57+(rnd()-.5)*1.1,L*.62,k)}});
 return c}
var LFr=NO+'uniform sampler2D tx;uniform vec3 li,sh;uniform float ang,len,k,sc;uniform vec2 off,cc;float tp(vec2 p,float b){float e=.0011*exp2(b);return (texture2D(tx,p+vec2(e,e*.4),b).r+texture2D(tx,p+vec2(-e*.4,e),b).r+texture2D(tx,p+vec2(-e,-e*.4),b).r+texture2D(tx,p+vec2(e*.4,-e),b).r)*.25;}'+
 'void main(){vec2 v=(gl_FragCoord.xy-.5*u_res)/min(u_res.x,u_res.y);v.y=-v.y;float t=u_time;vec2 w=vec2(no(v*1.3+vec2(t*.21,0.))-.5,no(v*1.3+vec2(9.,t*.17))-.5)+.35*vec2(no(v*4.+vec2(t*.6,2.))-.5,no(v*4.+vec2(5.,t*.5))-.5);float c=cos(ang),s=sin(ang);vec2 p=mat2(c,-s,s,c)*v;p.y/=len;'+
 'vec2 a=p*.58*sc+off+w*.034+.5,b=p*.4*sc-off.yx*.7+w*.05+vec2(.5,.46);float A=smoothstep(.12,.92,tp(a,1.9)),Bb=smoothstep(.2,1.,tp(b,3.4));float o=1.-(1.-A*.9)*(1.-Bb*.34);vec2 z=(v-cc)*vec2(2.1,1.7);o*=1.-.66*exp(-dot(z,z)*1.6);vec3 q=mix(li,sh,o*k);q*=1.-.1*dot(v,v)*.5;gl_FragColor=vec4(q,1.);}',L1=prog($('lf'),LFr,leafs());
var A0=[[80,[1,1,.99],[.70,.76,.87]],[35,[1,.998,.97],[.70,.75,.86]],[14,[1,.978,.915],[.73,.735,.81]],[6,[1,.93,.80],[.79,.70,.72]],[1.5,[1,.865,.72],[.82,.69,.71]],[-3,[.94,.84,.86],[.8,.7,.82]]];
function lt(e){var k=A0.length-2;while(k>0&&e>A0[k][0])k--;var a=A0[k],b=A0[k+1],t=U.clamp((a[0]-e)/(a[0]-b[0]),0,1);return [1,2].map(function(i){return a[i].map(function(v,j){return v+(b[i][j]-v)*t})})}
var hh=RM?C:C-3.2,sl=true,on=true,ph=innerWidth<821;
function frame(t){if(!L1)return;hh+=(C-hh)*(RM?1:touched?.12:.035);var p=W.pos(B.dt(S.d),hh),q=lt(p[0]),an=(p[1]-180)*.0085*(d.turn||1),le=U.clamp(1/Math.tan(Math.max(p[0],14)*Math.PI/180),.8,2.1);L1.size(Math.min(1,dp)*(ph?.8:.7));L1.u('u_time',t/1000);L1.u('li',q[0]);L1.u('sh',q[1]);L1.u('ang',an);L1.u('len',.7+le*.42);L1.u('k',(d.k||.82)*U.clamp((p[0]+2)/6,.25,1));L1.u('sc',d.sc||1);L1.u('off',[(d.ox||0)+an*.12,(d.oy||0)-.02*le]);var a=$('lf').getBoundingClientRect(),b=$('cd').getBoundingClientRect(),mn=Math.min(a.width,a.height);L1.u('cc',[(b.left+b.width/2-a.left-a.width/2)/mn,(b.top+b.height/2-a.top-a.height/2)/mn]);L1.draw();
  var r=$('cd').style,dx=-Math.sin((p[1]-180)*Math.PI/180),dy=.5+.5*Math.abs(Math.cos((p[1]-180)*Math.PI/180));r.setProperty('--sx',(-dx*9*le).toFixed(1)+'px');r.setProperty('--sy',(dy*8*le).toFixed(1)+'px');r.setProperty('--sb',(10+8*le).toFixed(0)+'px')}
if(RM){frame(9000);$('hr').addEventListener('input',function(){frame(9000)})}else{new IntersectionObserver(function(e){on=e[0].isIntersecting}).observe($('lf'));(function f(t){if(on)frame(t||0);requestAnimationFrame(f)})(0)}
var rz;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(function(){ph=innerWidth<821;ground()},160)});
})();
