/* Umbra · US base CANDLE: an evening as long as one candle. Drag the hour: the candle burns down, the course changes, the window outside gets dark at the real time.
   BIZ.c = {steps:[[name,desc],…],from:hour of the first plate,len:hours,wax,wall,hold:'stick'|'dish'|'glass',seats,unit,ask:[…],msg,days} */
(function(){
'use strict';
var $=W.$,Z=BIZ,c=Z.c,RM=U.reduce,S={d:B.iso(W.next(c.days,c.ahead==null?2:c.ahead))},P,m,N=c.steps.length,t=0,tt=0,cur=-1,soon=!!Z.soon,auto=!RM;
function hour(k){return Math.round((c.from+k*c.len)*12)/12}
function step(k){return Math.min(N-1,Math.floor(k*N+1e-6))}
function show(){var i=step(t),x=c.steps[i];$('hh').textContent=W.clock(hour(t));if(i!==cur){cur=i;$('cn').textContent=c.label?c.label(i):(c.lb||'Course')+' '+W.w(i+1)+' of '+W.w(N);$('ct').textContent=x[0];$('cx').textContent=x[1]||'';var b=$('co');if(!RM){b.classList.remove('in');b.offsetHeight;b.classList.add('in')}B.$$('#dl i').forEach(function(q,j){q.className=j<=i?'on':''})}$('tr').value=t;$('tr').setAttribute('aria-valuetext',W.clock(hour(t))+', '+x[0])}
$('dl').innerHTML=c.steps.map(function(){return '<i></i>'}).join('');
$('tr').oninput=function(){auto=false;t=+this.value;show()};
B.$$('[data-st]').forEach(function(b){b.onclick=function(){auto=false;t=Math.min(1,(Math.max(0,cur+ +b.dataset.st)+.5)/N);show()}});
show();
/* the form */
var G=soon?[]:[{id:'d',t:c.askD||'Which evening?',tipo:'data',val:S.d,min:B.iso(W.today())}];G=G.concat(c.ask||[{id:'n',t:'How many of you?',tipo:'num',min:1,max:c.seats||8,val:2,u:'seats'},{id:'a',t:'Anything we shouldn’t cook?',tipo:'testo',ph:'Allergies, or “we eat everything”',len:90}]);G.push({id:'nm',t:'Your name',tipo:'testo',len:40,ac:'name'});
function fill(q){return q.replace('{day}',soon?'':B.data(S.d||B.iso(W.today()))).replace('{from}',W.clock(c.from)).replace('{end}',W.clock(c.from+c.len)).replace(/\{\?(\w+):([^}]*)\}/g,function(z,k,v){return S[k]?v.replace('$',S[k]):''}).replace(/\{(\w+)\}/g,function(z,k){var v=k==='N'?W.cap(W.w(S.n)):S[k];return v==null?'':typeof v==='number'?W.w(v):String(v)})}
function up(){$('sum').innerHTML=W.E(fill(c.sum||'{day}. We light it at {from}.')).replace(W.E(W.clock(c.from)),'<em>'+W.clock(c.from)+'</em>');if(m)m.agg()}
P=B.passi($('ps'),{stato:S,gruppi:G,on:function(){if(P)up()}});
m=W.msg($('mg'),{sub:c.sub||(soon?'Opening list':'Reservations'),btn:c.send,subject:function(){return fill(c.subj||Z.short+(soon?', opening list':', {day}'))},text:function(){return fill(c.msg)+(S.nm?'\n\n'+S.nm:'')}});up();
/* ================= the candle ================= */
function hx(h){return [1,3,5].map(function(i){return parseInt(h.substr(i,2),16)/255})}
var ph=innerWidth<940,F='uniform vec3 wall,wax,tab,met;uniform float k,lit,hold,cx,by,H0,day,smo;'+
'float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*no(p);p=p*2.03+vec2(17.3,9.1);a*=.5;}return s;}'+
'float bx(vec2 p,vec2 b,float r){vec2 d=abs(p)-b+r;return length(max(d,0.))+min(max(d.x,d.y),0.)-r;}'+
'void main(){float A=u_res.x/u_res.y;vec2 v=gl_FragCoord.xy/u_res;vec2 p=vec2((v.x-cx)*A,v.y-by);float T=u_time,px=1.4/u_res.y;'+
'float w=.034,h=H0*(1.-k*.8)+.012;float fk=1.+.05*sin(T*11.3)+.04*sin(T*7.1+1.)+.05*(no(vec2(T*5.,3.))-.5);'+
'vec2 f0=vec2(0.,h+.052);float d=length((p-f0)*vec2(1.,.86));vec3 gw=vec3(1.,.66,.30);'+
'float pl=fb(v*vec2(3.*A,3.)+4.);vec3 c=wall*(.40+.10*pl+.26*day);c+=(wall*gw*(1.45*exp(-d*3.1)+.8*exp(-d*8.))+mix(wall,gw,.62)*.36*exp(-d*7.)+gw*.2*exp(-d*15.))*fk*lit;'+
/* table */
'float ty=-.004;if(p.y<ty){float y=(ty-p.y);float gr=fb(vec2(p.x*3.+7.,p.y*60.));vec3 q=tab*(.34+.22*gr+.2*day);float dx=length(vec2(p.x*.72,y*2.3));q+=tab*gw*(1.7*exp(-dx*4.6)+.9*exp(-dx*12.))*fk*lit;float rf=exp(-abs(p.x)*16.)*smoothstep(.36,.0,y);q+=mix(tab,wax,.4)*gw*rf*.42*fk*lit;q*=mix(1.,.36,smoothstep(.13,.02,length(vec2(p.x*(hold<.5?1.1:.72),(y-.008)*5.)))*.9);c=q;}'+
/* holder */
'if(hold<.5){float s=bx(p-vec2(0.,-.052),vec2(.016,.058),.01);s=min(s,bx(p-vec2(0.,-.006),vec2(.046,.011),.009));s=min(s,length((p-vec2(0.,-.058))*vec2(1.,1.25))-.026);s=min(s,bx(p-vec2(0.,-.112),vec2(.074,.009),.008));float n=clamp(p.x/.05,-1.,1.);vec3 q=met*(.34+.8*pow(1.-abs(n+.25),3.)+.5*pow(max(0.,1.-abs(n-.62)*2.6),2.))*(.45+.75*lit*exp(-(h-p.y)*1.7)+.3*day);c=mix(c,q,smoothstep(px,-px,s));}'+
'else if(hold<1.5){float s=bx(p-vec2(0.,-.004),vec2(.1,.007),.006);s=min(s,bx(p-vec2(0.,.004),vec2(.044,.012),.006));vec3 q=met*(.5+.5*pow(1.-abs(p.x/.1+.2),2.))*(.4+.9*lit*exp(-h*1.6)+.3*day);c=mix(c,q,smoothstep(px,-px,s));}'+
/* wax: body, melted edge, drips */
'float ed=.0025*(no(vec2(p.x*60.,2.))-.5);float s=bx(p-vec2(0.,h*.5),vec2(w,h*.5+ed),.007);for(int i=0;i<4;i++){float g=float(i),x0=(h1(vec2(g,4.))-.5)*1.9*w,L=(.05+.16*h1(vec2(g,9.)))*smoothstep(.04+g*.16,.5+g*.17,k);float dr=bx(p-vec2(x0,h-L*.5),vec2(.0052+.002*h1(vec2(g,2.)),L*.5+.004),.005);dr=min(dr,length((p-vec2(x0,h-L))*vec2(1.,.8))-.0078*step(.004,L));s=min(s,mix(dr,s,step(L,.004)));}'+
'if(s<px*2.){float n=clamp(p.x/w,-1.,1.);float b=.5+.42*(1.-n*n)-.12*n;float tr=exp(-(h-p.y)*13.)*lit;vec3 q=wax*b*(.38+.36*day+.5*lit*exp(-(h-p.y)*3.));q+=mix(wax,gw,.55)*tr*.95*fk;q=mix(q,q*vec3(1.05,.9,.7),.4*tr);q+=.05*(1.-smoothstep(0.,.004,abs(s+.003)))*lit;c=mix(c,q,smoothstep(px,-px,s));}'+
'float wk=bx(p-vec2(.0012*sin((p.y-h)*150.),h+.011),vec2(.0017,.013),.001);c=mix(c,mix(vec3(.07,.05,.04),vec3(1.,.4,.1),smoothstep(h+.018,h+.026,p.y)*lit),smoothstep(px,-px,wk));'+
/* flame */
'if(lit>.01){vec2 q=p-vec2(0.,h+.012);float sw=(no(vec2(T*1.7,q.y*9.-T*2.6))-.5)*.05*smoothstep(0.,.1,q.y);q.x-=sw;float y=q.y/(.098*fk);float wd=.0168*sqrt(max(0.,y))*(1.-y)*2.35*(1.+.4*(1.-y));float e=abs(q.x)-wd;float in1=smoothstep(.004,-.006,e)*step(0.,y)*smoothstep(1.02,.94,y);vec3 fc=mix(vec3(1.,.55,.12),vec3(1.,.93,.66),smoothstep(.0,-.011,e));fc=mix(vec3(.30,.36,.95),fc,smoothstep(.02,.24,y));c=mix(c,fc*1.12,in1*lit*mix(.62,1.,smoothstep(.02,.26,y)));}'+
'if(smo>.01&&p.y>h){float y=p.y-h-.02;float x=p.x-(.012*sin(y*26.-T*1.6)+.03*(no(vec2(y*5.-T*.5,1.))-.5))*smoothstep(0.,.2,y);float a=exp(-abs(x)*(120./(1.+y*13.)))*smoothstep(0.,.02,y)*smoothstep(.42,.05,y);c+=vec3(.55,.56,.6)*a*smo*.5;}'+
'c+=(h1(gl_FragCoord.xy+fract(T))-.5)*.016;gl_FragColor=vec4(c,1.);}';
var cs=getComputedStyle(document.documentElement);function v(n,f){return hx((cs.getPropertyValue(n)||f).trim())}
var ui={wall:v('--wall','#3a2a34'),wax:hx(c.wax||'#f2e6cf'),tab:hx(c.tab||'#6b4730'),met:hx(c.met||'#c99a4a'),k:0,lit:1,hold:{stick:0,dish:1,none:2}[c.hold||'stick'],cx:.7,by:.4,H0:.34,day:0,smo:0},cv=$('cv'),sh;
function place(){ph=innerWidth<940;ui.cx=ph?(c.px||.76):(c.dx||.68);ui.by=ph?.395:.3;ui.H0=ph?.27:.46}place();addEventListener('resize',place);
sh=U.shader(cv,F,{uniforms:ui,dpr:1.4});
var day=1;function light(){var h=c.from+tt*c.len,e=W.pos(B.dt(S.d||B.iso(W.today())),h)[0];return U.clamp((e+7)/16,0,1)}
(function f(){if(auto&&!RM&&tt<.34&&scrollY<innerHeight*.5){t=Math.min(.34,t+.0011);show()}tt+=(t-tt)*(RM?1:.09);ui.k=tt;var end=tt>.985?1:0;ui.lit+=((1-end)-ui.lit)*(RM?1:.12);ui.smo+=(end-ui.smo)*(RM?1:.05);ui.day=light();if(RM){if(sh)sh.draw()}else requestAnimationFrame(f)})();
if(RM)$('tr').addEventListener('input',function(){tt=t;ui.k=t;ui.day=light();if(sh)sh.draw()});
})();
