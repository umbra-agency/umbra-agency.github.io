/* La mongolfiera: spicchi veri che girano, il telo che si accende da dentro quando brucia la fiamma,
   il nome che si avvolge sulla fascia. Origine: centro del fondo del cesto, y verso l'alto negativa.
   PALLONE.disegna(c,o)   o={luce,fuoco,valvola,telo,nome,persone,giro,inclina,t,braccia,quieto} */
(function(){
'use strict';
var B=window.PALLONE={},P=window.PAESE,NG=20,R=107,H=246,BOCCA=-94,TAU=Math.PI*2;
B.alto=H-BOCCA+4;B.largo=R*2;
function cl(v,a,z){return v<a?a:v>z?z:v}
function hx(h){return[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]}
function mx(a,b,t){return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]}
function css(a){return'rgb('+(a[0]|0)+','+(a[1]|0)+','+(a[2]|0)+')'}
/* le quattro tinte loro: spenta prima dell'alba, di giorno, accesa dalla fiamma */
var TINTE={r:['#7d2a4c','#d13c44','#ff6a45'],b:['#25367f','#2c4297','#5f86ff'],v:['#1c5a57','#2c9651','#58d77c'],w:['#a9a5cf','#fff8ee','#ffeeb4']};
Object.keys(TINTE).forEach(function(k){TINTE[k]=TINTE[k].map(hx)});
/* i teli: per ogni spicchio e ogni fascia di stoffa dicono il colore. La fascia bianca del nome resta sempre */
B.teli={
  tutti:{n:'A colori',f:function(g,p){return'rwbwv'.charAt(((p<5?g-p:g+p)+100)%5)},g:'r',t:'b'},
  rosso:{n:'Rossa',f:function(g,p){return p<1?'r':((g+(p<5?-p:p)+100)%4)<2?'r':'w'},g:'r',t:'r'},
  blu:{n:'Blu',f:function(g,p){return p<1?'r':(g%2===0?(p>9?'r':'b'):p>9?'w':p<3?'b':'w')},g:'b',t:'b'},
  verde:{n:'Verde',f:function(g,p){var q=Math.abs((g%10)-5);return((p+(p<5?q:20-q))%4)<2?'v':'w'},g:'v',t:'v'}};
/* il profilo, dalla cima alla bocca */
var PR=[[0,0],[.012,.17],[.035,.31],[.07,.45],[.12,.6],[.18,.745],[.25,.875],[.33,.965],[.41,1],[.49,.985],[.58,.915],[.68,.79],[.78,.635],[.88,.46],[1,.245]];
function raggio(v){for(var i=0;i<PR.length-1;i++)if(v<=PR[i+1][0]){var a=PR[Math.max(0,i-1)],b=PR[i],d=PR[i+1],e=PR[Math.min(PR.length-1,i+2)],h=d[0]-b[0],t=(v-b[0])/h,m1=(d[1]-a[1])/(d[0]-a[0]||1)*h,m2=(e[1]-b[1])/(e[0]-b[0]||1)*h,t2=t*t,t3=t2*t;
  if(i===0)return b[1]+(d[1]-b[1])*Math.sqrt(t);return((2*t3-3*t2+1)*b[1]+(t3-2*t2+t)*m1+(-2*t3+3*t2)*d[1]+(t3-t2)*m2)}return PR[PR.length-1][1]}
var FA=[0,.055,.12,.19,.262,.475,.55,.625,.7,.775,.85,.925,1],FN=4;           /* le fasce orizzontali; la quinta è quella del nome */
var CAMP=[];FA.forEach(function(v,i){if(i){var p=[];for(var k=0;k<=4;k++){var q=FA[i-1]+(v-FA[i-1])*k/4;p.push([BOCCA-H*(1-q),raggio(q)*R])}CAMP.push(p)}});
B.raggio=raggio;

/* ---- il nome sulla fascia: si scrive una volta, poi si avvolge a colonne ---- */
var SC=null,SCK='';
B.carattere='Jos,"Josefin Sans",sans-serif';
function scritta(nome,tinta,q){var k=nome+'|'+tinta+'|'+q;if(k===SCK&&SC)return SC;SCK=k;var W=250,HH=50,c=document.createElement('canvas');c.width=W*q;c.height=HH*q;var x=c.getContext('2d');x.scale(q,q);x.fillStyle=tinta;x.textAlign='center';x.textBaseline='alphabetic';
  var righe=[nome];if(nome.length>13&&nome.indexOf(' ')>0){var m=nome.length/2,s=-1;for(var i=0;i<nome.length;i++)if(nome.charAt(i)===' '&&(s<0||Math.abs(i-m)<Math.abs(s-m)))s=i;righe=[nome.slice(0,s),nome.slice(s+1)]}
  var f=righe.length>1?24:40,larg=righe.length>1?212:204;function set(){x.font='700 '+f+'px '+B.carattere}set();
  while(f>7&&Math.max.apply(0,righe.map(function(r){return x.measureText(r).width}))>larg){f-=.5;set()}
  if(righe.length>1){x.fillText(righe[0],W/2,25-2+(f-22)*.2);x.fillText(righe[1],W/2,25+f*.92-1)}else x.fillText(nome,W/2,25+f*.36);
  SC=c;return c}
B.pulisci=function(){SCK=''};

/* ---- ombra e luce a spruzzo, preparate una volta per scala ---- */
var VELI={};
function sagoma(){var p=new Path2D(),i,v;for(i=0;i<=40;i++){v=i/40;p.lineTo(raggio(v)*R,BOCCA-H*(1-v))}for(i=40;i>=0;i--){v=i/40;p.lineTo(-raggio(v)*R,BOCCA-H*(1-v))}p.closePath();return p}
var SAG=null;
function velo(tipo,q){var k=tipo+q.toFixed(2);if(VELI[k])return VELI[k];var W=R*2+12,HH=H+12,c=document.createElement('canvas');c.width=Math.ceil(W*q);c.height=Math.ceil(HH*q);var x=c.getContext('2d');x.scale(q,q);x.translate(W/2,H+6-BOCCA-0);x.translate(0,0);
  SAG=SAG||sagoma();var g=P.grana;P.grana=1/q*Math.max(1,Math.round(q*.55));
  x.save();x.clip(SAG);
  function luna(col,cx,cy,r0,r1,d0,d1,inv){for(var i=0;i<16;i++){var a=i/16,b=(i+1)/16,ra=r0+(r1-r0)*a,rb=r0+(r1-r0)*b,d=d0+(d1-d0)*(a+b)/2,q2=new Path2D();q2.arc(cx,cy,rb,0,TAU);q2.arc(cx,cy,ra,0,TAU,true);P.sfuma(x,q2,col,0,0,1,0,d,d,1)}if(!inv){var q3=new Path2D();q3.arc(cx,cy,900,0,TAU);q3.arc(cx,cy,r1,0,TAU,true);P.sfuma(x,q3,col,0,0,1,0,d1,d1,1)}}
  var cy=BOCCA-H*.62;
  if(tipo==='notte'){luna('#10194f',34,cy-22,74,196,0,.78)}
  else if(tipo==='fuoco'){P.sfuma(x,SAG,'#fff6cf',0,BOCCA+4,0,BOCCA-H*.6,.95,0,16)}
  else{luna('#6a4f98',44,cy-14,66,190,0,.62);luna('#fff3cf',-66,cy+22,138,196,0,.85)}
  x.restore();P.grana=g;VELI[k]=c;return c}
B.velo=velo;

function persona(c,o,x,y,h,col,sc,br,luce,t){ /* testa, spalle, sciarpa che vola, un braccio */
  var pelle=css(mx(hx('#6d5a86'),hx('#e9b795'),Math.max(luce,o.fuoco*.8))),ve=css(mx(mx(hx(col),hx('#1a2459'),.55),hx(col),Math.max(luce,o.fuoco*.75)));
  c.fillStyle=ve;c.beginPath();c.moveTo(x-h*.27,y);c.bezierCurveTo(x-h*.3,y-h*.5,x-h*.16,y-h*.56,x,y-h*.57);c.bezierCurveTo(x+h*.16,y-h*.56,x+h*.3,y-h*.5,x+h*.27,y);c.fill();
  if(br){c.strokeStyle=ve;c.lineWidth=h*.15;c.lineCap='round';c.beginPath();c.moveTo(x+br*h*.2,y-h*.44);c.lineTo(x+br*h*.42,y-h*(.78+.05*Math.sin(t*5)));c.stroke();c.fillStyle=pelle;c.beginPath();c.arc(x+br*h*.45,y-h*(.86+.05*Math.sin(t*5)),h*.08,0,TAU);c.fill()}
  c.fillStyle=pelle;c.beginPath();c.arc(x,y-h*.76,h*.185,0,TAU);c.fill();
  c.fillStyle=css(mx(hx('#1b1f4a'),hx('#4a2c2a'),luce));c.beginPath();c.arc(x,y-h*.8,h*.19,Math.PI*1.02,-.02);c.fill();
  var s=css(mx(mx(hx(sc),hx('#1a2459'),.4),hx(sc),Math.max(luce,o.fuoco)));c.fillStyle=s;c.fillRect(x-h*.15,y-h*.62,h*.3,h*.1);
  var w=Math.sin(t*3.2+x);c.beginPath();c.moveTo(x-h*.1,y-h*.6);c.bezierCurveTo(x-h*.17,y-h*(.64+.04*w),x-h*.23,y-h*(.55-.04*w),x-h*.31,y-h*(.58+.05*w));c.lineTo(x-h*.3,y-h*(.49+.05*w));c.bezierCurveTo(x-h*.23,y-h*(.46-.04*w),x-h*.17,y-h*(.55+.03*w),x-h*.1,y-h*.51);c.fill()}
B.persona=persona;

/* il cesto di vimini, con l'orlo di cuoio */
function cesto(c,o){var L=o.luce,F=o.fuoco,a=css(mx(mx(hx('#4a3a63'),hx('#b57a45'),L),hx('#e0a45c'),F*.55)),b=css(mx(mx(hx('#2f2750'),hx('#8a5530'),L),hx('#a8683a'),F*.55)),k=css(mx(hx('#1d1a40'),hx('#5a2622'),L));
  var p=new Path2D('M-31 -36L31 -36L28 -2.5Q27.5 0 25 0L-25 0Q-27.5 0 -28 -2.5Z');c.fillStyle=a;c.fill(p);c.save();c.clip(p);c.fillStyle=b;
  for(var j=0;j<9;j++)for(var i=-9;i<10;i++)if((i+j)%2===0)c.fillRect(i*3.7-1.85,-32+j*3.7,3.7,1.9);
  c.globalAlpha=.5;c.fillRect(-32,-36,21,40);c.globalAlpha=1;c.restore();
  c.fillStyle=k;c.beginPath();c.roundRect(-32.6,-38.5,65.2,6,3);c.fill();c.fillRect(-27.5,-3,55,3.4);
  [-19.5,-1.1,17.3].forEach(function(x){c.fillRect(x,-34,2.2,33)})}

/* la fiamma: tre lingue una dentro l'altra */
function fiamma(c,x,y,h,w,t,k){var a=Math.sin(t*31+x)*.5+Math.sin(t*47+x*2)*.5,b=Math.sin(t*23+1)*.6+Math.sin(t*61)*.4;
  [['#ff8a3a',1,1],['#ffcf5a',.7,.8],['#fffbe6',.4,.55]].forEach(function(q,i){var hh=h*q[2]*(1+a*.07),ww=w*q[1]*(1+b*.09),dx=(a*2.2+b)*(1-i*.3)*k;c.fillStyle=q[0];c.beginPath();c.moveTo(x-ww*.34,y);c.bezierCurveTo(x-ww*1.05,y-hh*.3,x-ww*.42+dx,y-hh*.62,x+dx*1.6,y-hh);c.bezierCurveTo(x+ww*.42+dx,y-hh*.62,x+ww*1.05,y-hh*.3,x+ww*.34,y);c.fill()});
  c.fillStyle='#7fb4ff';c.beginPath();c.ellipse(x,y-1.5,w*.3,3,0,0,TAU);c.fill()}

B.disegna=function(c,o){
  var L=o.luce,F=o.fuoco,V=o.valvola||0,T=B.teli[o.telo]||B.teli.tutti,t=o.t||0,q=o.q||2,inc=o.inclina||0,giro=(o.giro||0),i,j,k,W=TAU/NG;
  function pt(th,y,r){return[Math.sin(th)*r,y-inc*r*Math.cos(th)]}
  /* il retro della bocca: da sotto si vede l'interno */
  var yb=BOCCA,rb=raggio(1)*R,int=css(mx(mx(hx('#141b4d'),hx('#7a4a6a'),L),hx('#ffdf7e'),Math.min(1,F*1.1)));
  /* cavi e telaio dietro */
  c.strokeStyle=css(mx(hx('#8c8ac0'),hx('#5a4660'),L));c.lineWidth=.7;c.beginPath();[-1,-.45,.45,1].forEach(function(s){c.moveTo(s*rb,yb);c.lineTo(s*20,-71)});c.stroke();
  /* gli spicchi */
  var i0=Math.floor((-Math.PI/2-giro)/W),gl=[],fv,cf,co;
  for(i=i0;i<i0+NG/2+2;i++){var a1=cl(giro+i*W,-Math.PI/2,Math.PI/2),a2=cl(giro+(i+1)*W,-Math.PI/2,Math.PI/2);if(a2-a1<.002)continue;var g=((i%NG)+NG)%NG;
    for(j=0;j<CAMP.length;j++){var ch=j===FN?'w':T.f(g,j),ti=TINTE[ch],pp=CAMP[j],vm=(FA[j]+FA[j+1])/2;
      fv=cl(F*(.5+.8*Math.pow(vm,1.3)),0,1);co=mx(mx(ti[0],ti[1],L),ti[2],fv);
      /* ogni spicchio è gonfio: il fianco verso il sole un filo più chiaro */
      var am=(a1+a2)/2,lat=.5+.5*Math.sin(am+.35);co=mx(co,[255,246,226],L*.1*lat);
      c.fillStyle=css(co);c.beginPath();for(k=0;k<pp.length;k++){var u=pt(a1,pp[k][0],pp[k][1]);k?c.lineTo(u[0],u[1]):c.moveTo(u[0],u[1])}for(k=pp.length-1;k>=0;k--){u=pt(a2+.006,pp[k][0]+(k===pp.length-1?.35:0),pp[k][1]);c.lineTo(u[0],u[1])}c.fill()}
    /* la piega scura accanto alla cucitura e il dorso chiaro */
    var s1=a1+(a2-a1)*.8,sA=a1+(a2-a1)*.22,sB=a1+(a2-a1)*.48;
    function striscia(x1,x2,col){c.fillStyle=col;c.beginPath();for(k=0;k<=26;k++){var v=k/26,y=BOCCA-H*(1-v),r=raggio(v)*R,w=pt(x1,y,r);k?c.lineTo(w[0],w[1]):c.moveTo(w[0],w[1])}for(k=26;k>=0;k--){v=k/26;y=BOCCA-H*(1-v);r=raggio(v)*R;w=pt(x2,y,r);c.lineTo(w[0],w[1])}c.fill()}
    striscia(s1,a2,'rgba(16,20,70,'+(.17-.05*F)+')');striscia(sA,sB,'rgba(255,255,255,'+(.07+.06*L+.05*F)+')')}
  /* il nome */
  if(o.nome){var tx=scritta(o.nome,{r:'#a8262f',b:'#22347f',v:'#1c6f3c'}[T.t],q),yn=BOCCA-H*(1-(FA[FN]+FA[FN+1])/2),rn=raggio(.38)*R*.995,TW=250,TH=50,st=o.fine?.6:1.2,gi=o.giroNome||0;
    for(var xx=-rn*.985;xx<rn*.985;xx+=st){var th=Math.asin(cl(xx/rn,-1,1)),th2=Math.asin(cl((xx+st)/rn,-1,1)),ux=(th-gi)/2.36*TW+TW/2,uw=(th2-th)/2.36*TW;if(ux<0||ux+uw>TW)continue;
      c.drawImage(tx,ux*q,0,Math.max(1,uw*q),TH*q,xx,yn-TH/2-inc*rn*Math.cos(th),st+.35,TH)}
    c.globalAlpha=1}
  /* luce e ombra a spruzzo sopra tutto */
  var vx=-R-6,vy=BOCCA-H-6;function posa(n,al){if(al<.01)return;c.globalAlpha=al;c.drawImage(velo(n,q),vx,vy,R*2+12,H+12);c.globalAlpha=1}
  posa('notte',(1-L)*(1-Math.min(1,F*1.15)*.86));posa('giorno',L*(1-F*.25)*.86);if(F>.04)posa('fuoco',Math.min(1,Math.pow(F,1.7)*1.05)*(1-L*.55));
  /* la gonna sotto la bocca */
  c.fillStyle=int;c.beginPath();c.ellipse(0,yb+1,rb,Math.max(1.6,rb*.13+Math.abs(inc)*rb*.7),0,0,TAU);c.fill();
  var gt=TINTE[T.g],gc=mx(mx(gt[0],gt[1],L),gt[2],F*.95);
  /* fiamma, davanti al buio della bocca */
  if(V>.02){c.save();fiamma(c,-5.6,-75,84*V,14*(.6+.4*V),t,1);fiamma(c,5.6,-75,78*V,14*(.6+.4*V),t+3,1);c.restore()}
  c.fillStyle=css(gc);c.beginPath();c.moveTo(-rb-.4,yb);c.quadraticCurveTo(0,yb+rb*.2+inc*-8,rb+.4,yb);c.lineTo(rb*.88,yb+9.5);c.quadraticCurveTo(0,yb+9.5+rb*.2,-rb*.88,yb+9.5);c.closePath();c.globalAlpha=V>.05?.72:1;c.fill();c.globalAlpha=1;
  /* cavi davanti, telaio, bruciatore */
  var ca=css(mx(hx('#b9b4dc'),hx('#4d3a55'),L));c.strokeStyle=ca;c.lineWidth=.8;c.beginPath();[-.88,-.3,.3,.88].forEach(function(s){c.moveTo(s*rb,yb+9.5);c.lineTo(s*26,-69)});c.stroke();
  /* chi sale */
  var n=o.persone||2,br=o.braccia?1:0;
  persona(c,o,n>1?19:14,-34,25,'#2c4297','#f2f0ff',V>.1?-1:0,L,t);           /* chi guida: la mano va al bruciatore */
  if(n>1){persona(c,o,-3.5,-34,26,'#2c9651','#ffd98c',br?1:0,L,t+2);persona(c,o,-18.5,-34,24,'#d13c44','#fff3e0',br?-1:0,L,t+1)}else persona(c,o,-11,-34,26,'#d13c44','#fff3e0',br?-1:0,L,t+1);
  c.strokeStyle=ca;c.lineWidth=1.7;c.beginPath();c.moveTo(-29,-37);c.lineTo(-24.5,-70);c.lineTo(24.5,-70);c.lineTo(29,-37);c.stroke();
  c.fillStyle=css(mx(hx('#9f9cc9'),hx('#6b6f86'),L));[-8.8,2.8].forEach(function(x){c.fillRect(x,-76,6,7)});c.fillRect(-12,-70.4,24,2.2);
  cesto(c,o)};
})();
