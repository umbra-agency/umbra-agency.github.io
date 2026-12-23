/* Il biglietto: carta disegnata su tela, si strappa lungo i fori e la matrice si piega sotto il dito.
   BIGLIETTO(tela, bottone, {fatto}) → {agg(testi), luce(l), strappato} */
(function(){
'use strict';
var VW=412,VH=612,X0=36,Y0=20,TW=340,TH=356,SH=126,Y1=Y0+TH;
window.BIGLIETTO=function(cv,bt,o){
  var c=cv.getContext('2d'),S=1,RM=window.U&&U.reduce,txt=null,ill=null,sopra=null,sotto=null,omb=null,t=0,amp=0,giu=0,fatto=false,presa=null,corsa=null,vista=false,toccato=false,L={sx:-5,sy:13,f:.34,tinta:'#f6f0e4',notte:0},vib=0;
  function rnd(s){var v=Math.sin(s*127.1)*43758.5453;return v-Math.floor(v)}
  function tela(w,h){var x=document.createElement('canvas');x.width=Math.ceil(w*S);x.height=Math.ceil(h*S);var g=x.getContext('2d');g.scale(S,S);return [x,g]}
  function carta(w,h,seme){var q=tela(w,h),g=q[1],i;g.fillStyle=L.tinta;g.fillRect(0,0,w,h);
    for(i=0;i<w*h/95;i++){var x=rnd(i+seme)*w,y=rnd(i*1.7+seme+3)*h,a=rnd(i*2.3+seme)*6.28,l=2+rnd(i*3.1)*6;g.strokeStyle=rnd(i*5.7)>.5?'rgba(120,95,60,.055)':'rgba(255,255,255,.28)';g.lineWidth=.6;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}
    return q}
  /* i fori e i denti dello strappo: gli stessi sopra e sotto */
  function fori(g,y,w){g.save();g.globalCompositeOperation='destination-out';for(var x=17.5;x<w-14;x+=8.45){g.beginPath();g.arc(x,y,2.05,0,7);g.fill()}
    g.beginPath();g.arc(0,y,10,0,7);g.fill();g.beginPath();g.arc(w,y,10,0,7);g.fill();g.restore()}
  function denti(g,su,w,h){g.save();g.globalCompositeOperation='destination-out';g.beginPath();var y0=su?h:0,k=su?-1:1;g.moveTo(0,y0-k*3);for(var x=0;x<=w;x+=1.6){var n=(rnd(x*3.1+7)*.9+rnd(Math.floor(x/8.45)*5.3)*1.3)*(su?1:.8);g.lineTo(x,y0+k*n)}g.lineTo(w,y0-k*3);g.closePath();g.fill();g.restore()}
  function riga(g,s,x,y,mx,f,passo){if(s.indexOf('\n')>0){g.font=f;s.split('\n').forEach(function(q,i){g.fillText(q,x,y+i*passo)});return s.split('\n').length}var p=s.split(' '),r='',n=0;g.font=f;p.forEach(function(q){var z=r?r+' '+q:q;if(g.measureText(z).width>mx&&r){g.fillText(r,x,y+n*passo);n++;r=q}else r=z});g.fillText(r,x,y+n*passo);return n+1}
  function stampa(){if(!txt)return;var w=cv.clientWidth;if(!w)return;S=w/VW*Math.min(2.6,Math.max(1,window.devicePixelRatio||1));cv.width=Math.round(VW*S);cv.height=Math.round(VH*S);
    var H='Fah,Optima,sans-serif',M='Mul,system-ui,sans-serif',I='#2b2a2b',q=carta(TW,TH,11),g=q[1];
    if(ill)g.drawImage(ill,TW-226,6,232,232*ill.height/ill.width);
    g.fillStyle=I;g.textBaseline='alphabetic';g.font='400 15px '+H;g.fillText('San Michele',22,34);g.font='400 12px '+M;g.fillText('Relais & Spa, Sirolo',22,51);
    var n=riga(g,txt.camera,22,211,TW-44,'300 34px '+H,37);
    g.font='600 14.5px '+M;var y=211+n*37-8;y+=riga(g,txt.date,22,y,TW-44,'600 14.5px '+M,20)*20;g.font='400 14.5px '+M;y+=riga(g,txt.resto,22,y,TW-44,'400 14.5px '+M,20)*20;
    g.strokeStyle='rgba(43,42,43,.28)';g.lineWidth=.8;g.beginPath();g.moveTo(22,TH-43.5);g.lineTo(TW-22,TH-43.5);g.stroke();
    g.font='400 13.5px '+M;g.fillText('Entro il 31 gennaio 2027',22,TH-22);g.font='700 13.5px '+M;g.textAlign='right';g.fillText(txt.mancano,TW-22,TH-22);g.textAlign='left';
    denti(g,true,TW,TH);fori(g,TH,TW);sopra=q[0];
    q=carta(TW,SH,71);g=q[1];g.fillStyle=I;g.font='300 47px '+H;var s='XMAS10',x=21,i;for(i=0;i<s.length;i++){g.fillText(s[i],x,72);x+=g.measureText(s[i]).width+3.2}
    g.font='400 13.5px '+M;g.fillText('Il codice da scrivere quando prenotate',22,100);g.textAlign='right';g.font='400 17px '+H;g.fillText('10%',TW-22,49);g.fillText('+ 10%',TW-22,71);g.textAlign='left';
    denti(g,false,TW,SH);fori(g,0,TW);sotto=q[0];
    /* ombra morbida, pronta una volta sola */
    q=tela(TW+80,120);g=q[1];g.shadowColor='#000';g.shadowBlur=26*S;g.shadowOffsetX=0;g.shadowOffsetY=400*S;g.fillStyle='#000';g.fillRect(40,40-400,TW,40);omb=q[0];disegna()}
  function ombra(x,y,w,h,a){if(!omb)return;c.save();c.globalAlpha=a;var k=omb.height,m=omb.width;/* tre fette: bordo, corpo, bordo */
    c.drawImage(omb,0,0,m,k*.5,x-40,y-40,w+80,60);c.drawImage(omb,0,k*.5-1,m,2,x-40,y+20,w+80,Math.max(1,h-40));c.drawImage(omb,0,k*.5,m,k*.5,x-40,y+h-20,w+80,60);c.restore()}
  function disegna(){if(!sopra)return;c.setTransform(S,0,0,S,0,0);c.clearRect(0,0,VW,VH);
    ombra(X0+L.sx*.7,Y0+L.sy*.7,TW,TH-6,L.f);
    var k=t*TW,A=amp;
    /* la matrice sotto: a fette, quelle strappate scendono e si piegano */
    c.save();if(giu>0){c.translate(X0+TW*.5,Y1+SH*.5);c.rotate(-.040*giu);c.translate(-X0-TW*.5,-Y1-SH*.5);c.translate(-2*giu,44*giu)}
    if(t>=1&&A<.4){ombra(X0+L.sx*(.7+giu*.5),Y1+L.sy*(.7+giu*.5),TW,SH,L.f);c.drawImage(sotto,X0,Y1,TW,SH)}
    else{var w=Math.max(2,Math.round(2*S)),n=sotto.width,x,X=Math.round(X0*S);ombra(X0+Math.min(k,TW)*.06+L.sx*.7,Y1+L.sy*.7+A*.34*t,TW-k*.06,SH-4,L.f*(1-.25*t));
      /* in pixel veri, cosi' fra una fetta e l'altra non restano righe */
      c.setTransform(1,0,0,1,0,0);
      for(x=0;x<n;x+=w){var q=Math.min(w,n-x),a=Math.max(0,k-x/S)/TW,dy=A*Math.pow(a,1.4),pe=A*1.4*Math.pow(a,.4)/TW,sc=1-.12*pe,y=(Y1+dy)*S,h=SH*S*sc;
        c.drawImage(sotto,x,0,q,sotto.height,X+x,y,q,h);
        if(pe>.02){c.fillStyle='rgba(40,28,14,'+Math.min(.20,pe*.55).toFixed(3)+')';c.fillRect(X+x,y+2*S,q,h-2*S)}}
      c.setTransform(S,0,0,S,0,0)}
    c.restore();
    c.drawImage(sopra,X0,Y0,TW,TH);
    /* il dito che mostra come si fa */
    if(!toccato&&vista&&!fatto&&!RM){var u=(performance.now()/2600)%1.35;if(u<1){var e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2,xx=X0+14+e*(TW-28),al=Math.sin(Math.min(1,u*1.02)*Math.PI);c.fillStyle='rgba(43,42,43,'+(.13*al).toFixed(3)+')';c.beginPath();c.arc(xx,Y1+3,19,0,7);c.fill();c.strokeStyle='rgba(43,42,43,'+(.55*al).toFixed(3)+')';c.lineWidth=1.4;c.stroke()}}}
  var gira=false;function giro(){gira=false;var vivo=false,n=performance.now();
    if(corsa){var q=Math.min(1,(n-corsa.t0)/corsa.ms);corsa.f(q);vivo=true;if(q>=1){var z=corsa.poi;corsa=null;if(z)z()}}
    if(!toccato&&vista&&!fatto&&!RM)vivo=true;
    disegna();if(vivo)parti()}
  function parti(){if(!gira){gira=true;requestAnimationFrame(giro)}}
  function corri(ms,f,poi){corsa={t0:performance.now(),ms:RM?1:ms,f:f,poi:poi};parti()}
  function molla(q){return 1+2.2*Math.pow(q-1,3)+1.2*Math.pow(q-1,2)}
  function finisci(){if(fatto)return;fatto=true;api.strappato=true;var t1=t,a1=Math.max(amp,18);corri(260*(1-t1)+60,function(q){t=t1+(1-t1)*q;amp=a1+(44-a1)*q},function(){if(navigator.vibrate)try{navigator.vibrate(14)}catch(e){}corri(640,function(q){amp=44*Math.pow(1-q,2);giu=molla(q)},function(){amp=0;giu=1})})}
  function copia(){var ok=function(v){return function(){if(o.fatto)o.fatto(v)}};
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText('XMAS10').then(ok(true),ok(false));else{var a=document.createElement('textarea'),v=false;a.value='XMAS10';a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();try{v=document.execCommand('copy')}catch(e){}a.remove();ok(v)()}}
  function strappa(){if(fatto)return;toccato=true;copia();var t1=t;corri(620*(1-t1)+80,function(q){var e=q<.5?2*q*q:1-Math.pow(-2*q+2,2)/2;t=t1+(1-t1)*e;amp=Math.max(amp,34*e)},finisci)}
  function pos(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)/r.width*VW,(e.clientY-r.top)/r.height*VH]}
  cv.addEventListener('pointerdown',function(e){if(fatto){copia();return}var p=pos(e);presa={x:p[0],y:p[1],mx:p[0],dx:0,vicino:Math.abs(p[1]-Y1)<SH};try{cv.setPointerCapture(e.pointerId)}catch(q){}});
  cv.addEventListener('pointermove',function(e){if(!presa||fatto)return;var p=pos(e),d=p[0]-presa.mx;presa.mx=p[0];presa.dx+=Math.abs(d);if(!presa.vicino)return;if(presa.dx>5)toccato=true;
    if(d>0){t=Math.min(1,t+d/(TW*.80));var h=Math.floor(t*39);if(h!==vib){vib=h;if(navigator.vibrate&&h%2)try{navigator.vibrate(5)}catch(q){}}}
    amp=20*Math.min(1,t*3)+Math.max(0,Math.min(46,(p[1]-presa.y)*.8));parti()});
  function lascia(e){if(!presa||fatto){presa=null;return}var p=presa;presa=null;if(e.type==='pointercancel'){return}if(p.dx<6||t>.62){strappa();return}var a=amp;corri(420,function(q){amp=a+(16*Math.min(1,t*3)-a)*U.out(q)})}
  cv.addEventListener('pointerup',lascia);cv.addEventListener('pointercancel',lascia);bt.addEventListener('click',strappa);
  if('IntersectionObserver' in window)new IntersectionObserver(function(e){vista=e[0].isIntersecting;if(vista)parti()},{threshold:.35}).observe(cv);
  var im=new Image();im.onload=function(){ill=im;stampa()};im.src='corbezzolo.webp';
  if(document.fonts&&document.fonts.load)Promise.all([document.fonts.load('300 34px Fah'),document.fonts.load('400 15px Fah'),document.fonts.load('400 14px Mul'),document.fonts.load('700 14px Mul')]).then(stampa,stampa);
  addEventListener('resize',stampa);
  var api={strappato:false,agg:function(x){txt=x;stampa()},luce:function(l){for(var k in l)L[k]=l[k];parti()},carta:function(k){if(L.tinta!==k){L.tinta=k;stampa()}},strappa:strappa,_:function(a,b,d){t=a;amp=b;giu=d;toccato=true;disegna()}};return api};
})();
