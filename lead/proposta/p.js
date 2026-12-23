/* Il preventivo da toccare: la meridiana, le date, i due prezzi. La stessa pagina in italiano (lead/proposta/) e in inglese (us/quote/), secondo la lingua di <html>. */
(function(){
'use strict';
var $=function(i){return document.getElementById(i)},P=window.P,WA='393514618847',MAIL='info@umbragency.it',de=document.documentElement,EN=de.lang==='en';
/* le parole, in italiano e per gli americani: la pagina è la stessa */
var TX=EN?{
 pezzo:'<h1>Part of the link <i>is missing.</i></h1><p style="max-width:34ch">This page opens from the full link we sent you. If it broke along the way, write to us and we’ll send it again.</p><p><a class="b2" href="mailto:'+MAIL+'">Write to us</a></p>',
 titolo:function(n){return 'Umbra · The quote for '+(n||'you')},
 h1:'When do you want to be <i>live?</i>',so:'Slide the shadow to a day. Every date below moves with it.',
 una:'once, and that’s it',poi:function(m,x){return 'once'+(x?', first '+(x===1?'month':x+' months')+' included':'')+', then '+eu(m)+' a month'},
 noi:'the one we’d pick',sh:'You’ve already <i>seen it.</i>',rs:'Open it again',np:'Every promise comes with what happens if we break it.',zona:'the area we agree on',
 no:function(f){return 'The price you see is the price you pay.'+(f?' This quote is good through '+f+'.':'')+' Umbra Agency, Rovigo, Italy.'},b2:'Let’s talk first',
 oggi:'today',domani:'tomorrow',entro:'by',online:'Live on ',giorno:function(d){return ME[d.getMonth()]+' '+d.getDate()},
 p1:function(a){return 'Your yes, and a <b>'+a+'</b> deposit. You can have it back any time before launch.'},
 p2:'Photos, text, logins. Send whatever you have, we’ll sort it out.',p3:'The first full version, on your phone. We fix it together.',
 p4:function(s,m,x){return 'You’re live. The other <b>'+s+'</b> is due only if you’re happy with it.'+(m?' Then <b>'+m+'</b> a month'+(x?', after the first '+(x===1?'one':x):'')+': hosting, updates, small changes. Stop any time with 30 days’ notice.':'')},
 ms:function(c,t,n,p,m,g){return 'Hi Umbra, we’ll take option '+c+' (“'+t+'”) for '+n+': '+p+' once'+(m?', then '+m+' a month':'')+'. We’d like to be live on '+g+'.'},
 m2:function(n){return 'Hi Umbra, I read the quote for '+n+'. I’d like to talk before we decide. When works for you?'},m3:function(n){return 'Hi Umbra, the quote for '+n+' ran out. Can you send a new one?'},
 fh:'That’s the <i>whole thing.</i>',scelgo:function(c){return 'We’ll take '+c},la:function(c,m){return 'option '+c+(m?', then '+m+'/mo':'')},
 sc:['It ran out. <i>We’ll redo it.</i>','Ask for a new one','Expired','was good through ','Renew it'],sito:'The website of ',apre:'Opening…',ogg:'Quote for ',copiato:'Copied. Paste it in our DMs.'
}:{
 pezzo:'<h1>Qui manca <i>un pezzo.</i></h1><p style="max-width:34ch">Il preventivo si apre dal link intero che vi abbiamo mandato. Se si è spezzato nel messaggio, scriveteci e lo rimandiamo.</p><p><a class="b2" href="https://wa.me/'+WA+'">Scrivere su WhatsApp</a></p>',
 titolo:function(n){return 'Umbra · Il preventivo per '+(n||'voi')},
 h1:'Quando [lo vuole|lo vuoi|lo volete] <i>online?</i>',so:'[Sposti|Sposta|Spostate] l’ombra sul giorno. Qui sotto cambiano le date, e cosa serve prima.',
 una:'una volta, nient’altro',poi:function(m,x){return 'una volta'+(x?', '+(x===1?'il primo mese compreso':x+' mesi compresi'):'')+', poi '+eu(m)+' al mese'},
 noi:'la consigliamo',sh:'È quello che [ha|hai|avete] <i>già visto.</i>',rs:'[Lo riapra|Riaprilo|Riapritelo] qui',np:'Per ogni promessa c’è scritto cosa succede se non la manteniamo.',zona:'la zona da decidere insieme',
 no:function(f){return 'Le cifre scritte sono quelle che si pagano: l’IVA non si applica, Umbra è in regime forfettario (art. 1, commi 54-89, legge 190/2014).'+(f?' Il preventivo vale fino a '+f+'.':'')+' Umbra Agency, Rovigo.'},b2:'Prima ne vorrei parlare',
 oggi:'oggi',domani:'domani',entro:'entro',online:'Online ',giorno:function(d){return n1(d)+' '+ME[d.getMonth()]},
 p1:function(a){return 'Il [suo|tuo|vostro] sì e l’acconto di <b>'+a+'</b>. Torna indietro finché il sito non è online.'},
 p2:'Foto, testi e accessi. Quelli che [ha|hai|avete] già: a metterli in ordine pensiamo noi.',p3:'La prima versione, sul [suo|tuo|vostro] telefono. Si corregge insieme.',
 p4:function(s,m,x){return 'Online. Il saldo è <b>'+s+'</b>, e si paga solo se [le|ti|vi] va bene.'+(m?' Poi <b>'+m+'</b> al mese'+(x?', dopo '+(x===1?'il primo':'i primi '+x):'')+': server, aggiornamenti, piccole modifiche. Si ferma con 30 giorni di preavviso.':'')},
 ms:function(c,t,n,p,m,g){return (P.fo===1?'Ciao':'Buongiorno')+', confermo la proposta '+c+' («'+t+'») per '+n+': '+p+' una volta'+(m?', poi '+m+' al mese':'')+'. Vorrei essere online '+g+'.'},
 m2:function(n){return (P.fo===1?'Ciao':'Buongiorno')+', ho letto il preventivo per '+n+'. Prima di decidere vorrei parlarne: quando possiamo sentirci?'},m3:function(n){return (P.fo===1?'Ciao':'Buongiorno')+', il preventivo per '+n+' è scaduto: me lo aggiornate?'},
 fh:'[Le|Ti|Vi] torna <i>tutto?</i>',scelgo:function(c){return 'Scelgo la '+c},la:function(c,m){return 'la '+c+(m?', poi '+m+' al mese':'')},
 sc:['È scaduto. <i>Si rifà.</i>','Chiedere quello nuovo','Scaduto','valeva fino a ','Aggiornarlo'],sito:'Il sito di ',apre:'Si apre…',ogg:'',copiato:''
};
if(!P){document.title='Umbra';$('M').innerHTML='<div class="w vu">'+TX.pezzo+'</div>';return}
/* ---------- parole ---------- */
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function F(s){return String(s||'').replace(/\[([^\]|]*)\|([^\]|]*)\|([^\]]*)\]/g,function(_,a,b,c){return [a,b,c][P.fo]})}
function X(s){return esc(F(s)).replace(/'/g,'’').replace(/(\d) €/g,'$1\u00a0€')}
function eu(n){n=Math.round(+n||0);var s=String(n).replace(/\B(?=(\d{3})+(?!\d))/g,EN?',':'.');return EN?'$'+s:s+'\u00a0€'}
function Ma(s){return s.charAt(0).toUpperCase()+s.slice(1)}
/* ---------- giorni ---------- */
function iso(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function da(s){if(!s)return null;var p=s.split('-');return new Date(+p[0],+p[1]-1,+p[2],12)}
function piu(d,n){var x=new Date(d);x.setDate(x.getDate()+n);return x}
function pasqua(y){var a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),n=Math.floor((h+l-7*m+114)/31),o=(h+l-7*m+114)%31;return new Date(y,n-1,o+1,12)}
/* le feste degli americani si aggiungono alle nostre */
function feUSA(d){var m=d.getMonth(),g=d.getDate(),w=d.getDay();return m===6&&g===4||m===4&&w===1&&g>24||m===8&&w===1&&g<8||m===10&&w===4&&g>21&&g<29||m===10&&w===5&&g>22&&g<30}
/* in viaggio: quei giorni non si lavora e non si consegna */
var VIA=['2027-01-22','2027-01-26'];
function festa(d){var k=(d.getMonth()+1)+'-'+d.getDate();return iso(d)>=VIA[0]&&iso(d)<=VIA[1]||EN&&feUSA(d)||d.getDay()===0||d.getDay()===6||['1-1','1-6','4-25','5-1','6-2','8-15','11-1','12-8','12-25','12-26'].indexOf(k)>=0||iso(piu(pasqua(d.getFullYear()),1))===iso(d)}
function va(d,n){var s=n<0?-1:1,x=new Date(d);n=Math.abs(n);while(n>0){x=piu(x,s);if(!festa(x))n--}return x}
var GS=EN?['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']:['domenica','lunedì','martedì','mercoledì','giovedì','venerdì','sabato'],ME=EN?['January','February','March','April','May','June','July','August','September','October','November','December']:['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'];
function n1(d){return d.getDate()===1?'1°':d.getDate()}
function gio(d){return EN?GS[d.getDay()]+', '+ME[d.getMonth()]+' '+d.getDate():GS[d.getDay()]+' '+n1(d)+' '+ME[d.getMonth()]}
var OGGI=new Date();OGGI.setHours(12,0,0,0);
var T0=new Date(OGGI);while(festa(T0))T0=piu(T0,1);
var FINE=da(P.va),scaduto=FINE&&FINE<OGGI&&iso(FINE)!==iso(OGGI);
var DAL=da(P.dal),M0=va(T0,2);if(DAL&&DAL>M0){M0=DAL;while(festa(M0))M0=piu(M0,1)}var O0=va(M0,P.gg),O1;if(FINE&&!scaduto){var u=new Date(FINE);while(festa(u))u=piu(u,-1);O1=va(va(u,2),P.gg);if(O1<O0)O1=O0}else O1=piu(O0,28);
if((O1-O0)/864e5<12)O1=piu(O0,14);while(festa(O1))O1=piu(O1,1);
var G=[];for(var d=new Date(O0),i=0;d<=O1||iso(d)===iso(O1);d=piu(d,1),i++)G.push({d:new Date(d),f:festa(d)});
var N=G.length-1,AP=50*Math.PI/180;function ang(i){return -AP+2*AP*i/N}
function idx(d){var s=iso(d);for(var i=0;i<=N;i++)if(iso(G[i].d)===s)return i;return -1}
var en=da(P.en),sel=-1;if(en&&!scaduto){var m1=va(en<T0?T0:en,2);sel=idx(va(m1<M0?M0:m1,P.gg))}if(sel<0)sel=Math.round(N*.45);while(G[sel].f)sel=Math.min(N,sel+1);
var co=P.co==='A'?'A':'B';
/* acconto a cifra tonda: ai 50 quando si chiede più di un terzo (1.490 → 600, 2.290 → 900) */
function acc(p){var t=P.ac>=35?50:10;return Math.round(p*P.ac/100/t)*t}
/* ---------- scritte ferme ---------- */
document.title=TX.titolo(P.n);$('nm').textContent=P.n||'';
$('h1').innerHTML=F(TX.h1);$('so').textContent=F(TX.so);
var UP='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M13 5l7 7-7 7"/></svg>',SI='<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M1.5 7.6l3.6 3.7L12.5 2.8"/></svg>',NO='<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M2.5 7h9"/></svg>';
function mese(q){return +q.m?TX.poi(+q.m,+q.x||0):TX.una}
$('la').innerHTML=['A','B'].map(function(k){var q=P[k];return '<button type="button" class="lt al" data-k="'+k+'"><span class="t"><span>'+k+'. '+X(q.t)+'</span><span>'+(P.co===k?TX.noi:'')+'</span></span><span class="p"><b>'+eu(q.p)+'</b><span>'+mese(q)+'</span></span><ul><div>'+q.i.filter(function(r){return r.trim()}).map(function(r){r=r.trim();var no=r[0]==='-';return '<li'+(no?' class="no"':'')+'>'+(no?NO:SI)+'<span>'+X(no?r.slice(1).trim():r)+'</span></li>'}).join('')+'</div></ul></button>'}).join('');
$('pe').textContent=F(P.pe).replace(/'/g,'’');
$('si').hidden=!P.demo;$('sh').innerHTML=F(TX.sh);$('rn').textContent=P.n;$('rs').textContent=F(TX.rs);
function metti(s){return F(s).replace(/&nbsp;/g,' ').replace(/\{gg\}/g,P.gg).replace(/\{pen\}/g,P.pen).replace(/\{max\}/g,P.max).replace(/\{zona\}/g,P.zona||TX.zona)}
var K=Object.keys(P.G).filter(function(k){return P.G[k]});
$('np').textContent=K.length?TX.np:'';
$('gr').innerHTML=K.map(function(k){var q=window.PREV_GAR[k];return '<div><dt>'+X(q.t)+'</dt><dd>'+X(metti(q.p))+' <b>'+X(q.l)+'.</b> '+X(metti(q.a))+'</dd></div>'}).join('');$('gr').hidden=!K.length;
$('fu').innerHTML=P.f.map(function(q){return '<div><dt>'+X(q[0])+'</dt><dd><b>'+Ma(X(q[1]))+'.</b> '+X(q[2])+'</dd></div>'}).join('');
$('no').textContent=TX.no(FINE?gio(FINE)+(EN?', ':' ')+FINE.getFullYear():'');$('b2').textContent=TX.b2;
/* ---------- quello che cambia ---------- */
var pr={};function scrivi(id,h){if(pr[id]===h)return;var e=$(id)||document.querySelector('[data-i="'+id+'"]');if(!e)return;e.innerHTML=h;if(pr[id]!=null){e.classList.remove('ca');void e.offsetWidth;e.classList.add('ca')}pr[id]=h}
$('ol').innerHTML=[1,2,3,4].map(function(k){return '<li><time data-i="t'+k+'"></time><p data-i="p'+k+'"></p></li>'}).join('');
function quando(d,pre){var s=iso(d);return s===iso(OGGI)?TX.oggi:s===iso(piu(OGGI,1))?TX.domani:(pre?TX.entro+' ':'')+gio(d)}
function aggiorna(){var O=G[sel].d,M=va(O,-P.gg),Y=va(M,-2),V=va(M,Math.max(1,Math.min(7,P.gg-2))),q=P[co],a=acc(q.p);if(Y<T0)Y=T0;
 var me1=+q.m?eu(q.m):'';$('gs').textContent=TX.online+GS[O.getDay()];scrivi('gi',TX.giorno(O));
 scrivi('t1',Ma(quando(Y,1)));scrivi('p1',F(TX.p1(eu(a))));scrivi('t2',Ma(quando(M,1)));scrivi('p2',F(TX.p2));scrivi('t3',Ma(gio(V)));scrivi('p3',F(TX.p3));scrivi('t4',Ma(gio(O)));scrivi('p4',F(TX.p4(eu(q.p-a),me1,+q.x||0)));
 [].forEach.call(document.querySelectorAll('.lt'),function(b){b.setAttribute('aria-pressed',b.dataset.k===co)});
 var ms=TX.ms(co,F(q.t),P.n,eu(q.p),me1,gio(O)).replace(/\u00a0/g,' ');
 function va1(t){return EN?'mailto:'+MAIL+'?subject='+encodeURIComponent(TX.ogg+P.n)+'&body='+encodeURIComponent(t):'https://wa.me/'+WA+'?text='+encodeURIComponent(t)}
 if(scaduto){ms=TX.m3(P.n);$('fh').innerHTML=TX.sc[0];$('b1').innerHTML=TX.sc[1]+UP;$('b1').href=va1(ms);$('b3').textContent=TX.sc[2];$('b4').textContent=TX.sc[3]+gio(FINE);$('b5').textContent=TX.sc[4]}
 else{$('fh').innerHTML=F(TX.fh);scrivi('b1',TX.scelgo(co)+UP);$('b1').href=va1(ms);scrivi('b3',eu(q.p));$('b4').textContent=TX.la(co,me1);$('b5').textContent=TX.scelgo(co)}
 $('b5').href=EN?'#fi':$('b1').href;if($('ms'))$('ms').textContent=ms;
 $('b2').href=va1(TX.m2(P.n));$('pri').disabled=!pross(-1);$('dop').disabled=!pross(1)}
if($('b6'))$('b6').onclick=function(){var t=$('ms').textContent,b=this;function ok(){b.textContent=TX.copiato}if(navigator.clipboard)navigator.clipboard.writeText(t).then(ok,function(){});else{var a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy');ok()}catch(e){}a.remove()}};
function pross(s){for(var i=sel+s;i>=0&&i<=N;i+=s)if(!G[i].f)return i+1;return 0}
$('la').onclick=function(e){var b=e.target.closest('.lt');if(b&&b.dataset.k!==co){co=b.dataset.k;aggiorna()}};
/* ---------- la meridiana ---------- */
var FI=Math.PI/4,cv=$('cv'),qu=$('qu'),me=$('me'),gl=null,th=-1.35,tv=0,tt=ang(sel),vx=.34,geo={},pronta=0,partita=0;
function sole(t){var H=Math.atan(Math.tan(t)/Math.cos(FI));return {x:-Math.sin(H),y:Math.cos(FI)*Math.cos(H),z:Math.sin(FI)*Math.cos(H),k:Math.tan(H)/Math.sin(FI)}}
/* il muro: a mezzogiorno è freddo, verso sera si scalda. Lo stesso colore va nel disegno e nella pagina */
function muro(t){var a=Math.min(1,Math.abs(t)/AP),k=a*a*.9;return [232+5*k,229-4*k,223-17*k]}
function misura(){var a=me.getBoundingClientRect(),w=qu.clientWidth,U=w/(2*Math.sin(AP)*1.115);qu.style.height=Math.round(24+U*1.21)+'px';var b=qu.getBoundingClientRect();
 geo={W:a.width,H:me.getBoundingClientRect().height,gx:b.left-a.left+b.width/2,gy:b.top-a.top+20,U:U,qx:b.left-a.left,qy:b.top-a.top,qw:b.width,qh:b.height,D:Math.min(2,window.devicePixelRatio||1)}}
function incidi(){var q=geo,D=q.D,c=document.createElement('canvas');c.width=Math.round(q.qw*D);c.height=Math.round(q.qh*D);var x=c.getContext('2d'),U=q.U,cx=q.qw/2,cy=20,bl='#fff';x.scale(D,D);x.fillStyle='#000';x.fillRect(0,0,q.qw,q.qh);x.strokeStyle=x.fillStyle=bl;x.lineCap='butt';
 function pt(r,a){return [cx+r*U*Math.sin(a),cy+r*U*Math.cos(a)]}
 function arco(r,w,o){x.globalAlpha=o;x.lineWidth=w;x.beginPath();x.arc(cx,cy,r*U,Math.PI/2-AP-.03,Math.PI/2+AP+.03);x.stroke()}
 function raggio(a,r0,r1,w,o){x.globalAlpha=o;x.lineWidth=w;x.beginPath();x.moveTo.apply(x,pt(r0,a));x.lineTo.apply(x,pt(r1,a));x.stroke()}
 function lungo(t,r,a,f,sp){x.font=f;x.textAlign='center';x.textBaseline='middle';var L=t.split(''),w=L.map(function(l){return x.measureText(l).width+sp}),tot=w.reduce(function(s,v){return s+v},0),an=a-tot/2/(r*U);L.forEach(function(l,i){var b=an+w[i]/2/(r*U);an+=w[i]/(r*U);var p=pt(r,b);x.save();x.translate(p[0],p[1]);x.rotate(-b);x.fillText(l,0,0);x.restore()})}
 arco(.8,1.1,.8);arco(.925,1.1,.8);arco(.945,.8,.5);
 var gr=U>240?1.25:1,me0=-1,ms=[];
 G.forEach(function(g,i){var a=ang(i),lu=g.d.getDay()===1;if(g.f){var p=pt(.8625,a);x.globalAlpha=.55;x.beginPath();x.arc(p[0],p[1],1.3*gr,0,7);x.fill()}else raggio(a,.8,.925,lu?1.9:1,lu?1:.7);
  if(lu||i===0&&N>6&&g.d.getDay()<4){raggio(a,.16,.735,.8,.42);x.globalAlpha=1;var q2=pt(1.015,a);x.save();x.translate(q2[0],q2[1]);x.rotate(-a*.55);x.font='400 '+22*gr+'px "Instrument Serif"';x.textAlign='center';x.textBaseline='middle';x.fillText(String(g.d.getDate()),0,1);x.restore()}
  if(g.d.getMonth()!==me0){me0=g.d.getMonth();ms.push([i,i,me0])}else ms[ms.length-1][1]=i});
 x.globalAlpha=.86;ms.forEach(function(m){if(m[1]-m[0]>=6)lungo(ME[m[2]],1.135,(ang(m[0])+ang(m[1]))/2,'560 '+12.5*gr+'px Archivo',1.3*gr)});
 x.globalAlpha=.8;lungo('LVCEM DEMONSTRAT VMBRA',.655,0,'400 '+14.5*gr+'px "Instrument Serif"',2.6*gr);
 return c}
var VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}',FS=['precision highp float;uniform vec2 uR,uG,uV;uniform float uD,uU;uniform vec3 uS,uM;uniform vec4 uQ;uniform sampler2D uT;',
'float h2(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}',
'float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}',
'float in1(vec2 p){return ns(p*.021)*1.5+ns(p*.063+9.)*.75+ns(p*vec2(.19,.15)+3.)*.3+ns(p*.8)*.07;}',
/* distanza fra una retta (o,d) e il segmento a-b: x distanza, y quanto lontano sulla retta, z dove sul segmento */
'vec3 rs(vec3 o,vec3 d,vec3 a,vec3 b){vec3 ba=b-a,oa=o-a;float bb=dot(ba,ba),bd=dot(ba,d),bo=dot(ba,oa),dd=dot(d,oa),s=clamp((bo-dd*bd)/max(bb-bd*bd,1e-5),0.,1.),t=max(s*bd-dd,0.);return vec3(length(oa+d*t-ba*s),t,s);}',
'float te(vec2 px){vec2 q=(px-uQ.xy)/uQ.zw;if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)return 0.;return texture2D(uT,q).r;}',
'vec3 ferro(vec3 n,vec3 v,float lu){vec3 r=reflect(-v,n),h=normalize(uS+v);float cielo=smoothstep(-.2,.9,r.y),mu=smoothstep(.25,-.7,r.z);vec3 c=vec3(.055,.056,.063)+vec3(.20,.215,.25)*cielo*.55+uM*.17*mu+vec3(.13)*max(dot(n,uS),0.);return c+vec3(1.,.95,.86)*(pow(max(dot(n,h),0.),90.)*lu+pow(max(dot(n,h),0.),14.)*.1);}',
'void main(){vec2 px=vec2(gl_FragCoord.x,uR.y*uD-gl_FragCoord.y)/uD,p=(px-uG)/uU;p.y=-p.y;float un=.6/(uU*uD);',
/* intonaco e incisioni */
' float h0=in1(px),hx=in1(px+vec2(1.6,0.)),hy=in1(px+vec2(0.,1.6));vec2 g=vec2(hx-h0,-(hy-h0));float ed=.55/uD+.25,e0=te(px);vec2 ge=vec2(te(px+vec2(ed,0.))-te(px-vec2(ed,0.)),-(te(px+vec2(0.,ed))-te(px-vec2(0.,ed))));',
' vec3 n=normalize(vec3(-g*.16+ge*.34,1.));float dif=clamp(dot(n,uS)/uS.z,.55,1.32);',
/* ombre: asta, sfera, rosetta, gronda con i coppi */
' vec3 A=vec3(0.),B=vec3(0.,-.5515,.5515),o=vec3(p,0.);float sr=.0088;vec3 q=rs(o,uS,A,B);float r0=mix(.0165,.0105,q.z),w=max(q.y*sr,un);float om=(1.-smoothstep(r0-w,r0+w,q.x))*min(1.,r0/w*1.15);',
' float tb=dot(B-o,uS),db=length(o+uS*tb-B),wb=max(tb*sr,un);om=max(om,1.-smoothstep(.034-wb,.034+wb,db));vec2 pr=p+uS.xy*(.024/uS.z);om=max(om,1.-smoothstep(.078-.006,.078+.006,length(pr)));',
' float sx=px.x-150.*(-uS.x/uS.z),c=fract(sx/58.)*2.-1.,bordo=58.+11.*sqrt(max(0.,1.-c*c));float gr=1.-smoothstep(-6.5,6.5,px.y-bordo);float lu=(1.-om)*(1.-gr);',
' vec3 am=vec3(.585,.6,.655),base=uM*mix(vec3(1.),vec3(.40,.385,.40),e0*.93);float giu=smoothstep(uR.y,uR.y-120.,px.y);vec3 col=base*(am*(1.+(dif-1.)*.25*giu)+(1.-am)*lu*mix(1.,dif,giu));',
/* il ferro */
' vec3 v=normalize(vec3(uV,1.));vec2 pp=p+uV*.024;float rr=length(pp);float al=1.-smoothstep(.078-un,.078+un,rr);if(al>0.){vec3 nn=normalize(vec3(pp*(9.*smoothstep(.052,.078,rr)-5.*smoothstep(.03,.034,rr)*smoothstep(.042,.036,rr)),1.));col=mix(col,ferro(nn,v,.5),al);}',
' q=rs(o,v,A,B);r0=mix(.0165,.0105,q.z);al=1.-smoothstep(r0-un,r0+un,q.x);if(al>0.){vec3 ax=normalize(B-A),la=o+v*q.y-(A+(B-A)*q.z),pv=normalize(v-ax*dot(v,ax));float m=clamp(q.x/r0,0.,1.);vec3 nn=normalize(la/r0+pv*sqrt(1.-m*m));col=mix(col,ferro(nn,v,.8),al);}',
' tb=dot(B-o,v);db=length(o+v*tb-B);al=1.-smoothstep(.034-un,.034+un,db);if(al>0.){float m=min(db,.034);vec3 nn=normalize(o+v*(tb+sqrt(.034*.034-m*m))-B);col=mix(col,ferro(nn,v,1.),al);}',
' gl_FragColor=vec4(col+(h2(gl_FragCoord.xy)-.5)/255.,1.);}'].join('\n');
var UL={},tex;
function apri(){var c;try{c=cv.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:true})||cv.getContext('experimental-webgl')}catch(e){}if(!c||/[?&]senza3d/.test(location.search))return false;
 function sh(t,s){var o=c.createShader(t);c.shaderSource(o,s);c.compileShader(o);if(!c.getShaderParameter(o,c.COMPILE_STATUS)){console.error(c.getShaderInfoLog(o));return null}return o}
 var a=sh(c.VERTEX_SHADER,VS),b=sh(c.FRAGMENT_SHADER,FS);if(!a||!b)return false;var p=c.createProgram();c.attachShader(p,a);c.attachShader(p,b);c.linkProgram(p);if(!c.getProgramParameter(p,c.LINK_STATUS))return false;c.useProgram(p);
 var bu=c.createBuffer();c.bindBuffer(c.ARRAY_BUFFER,bu);c.bufferData(c.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),c.STATIC_DRAW);var l=c.getAttribLocation(p,'a');c.enableVertexAttribArray(l);c.vertexAttribPointer(l,2,c.FLOAT,false,0,0);
 ['uR','uG','uV','uD','uU','uS','uM','uQ','uT'].forEach(function(k){UL[k]=c.getUniformLocation(p,k)});tex=c.createTexture();gl=c;return true}
var piatto;function prepara(){misura();cv.width=Math.round(geo.W*geo.D);cv.height=Math.round(geo.H*geo.D);var t=incidi();piatto=t;inc=null;if(gl){gl.viewport(0,0,cv.width,cv.height);gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,gl.LUMINANCE,gl.UNSIGNED_BYTE,t);[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(function(k){gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE)});gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)}pronta=1;disegna()}
function disegna(){if(!pronta)return;var s=sole(th),m=muro(th),q=geo;de.style.setProperty('--tx',Math.max(-2.3,Math.min(2.3,s.k)).toFixed(3));de.style.setProperty('--muro','rgb('+m.map(Math.round).join(',')+')');
 if(gl){gl.uniform2f(UL.uR,q.W,cv.height/q.D);gl.uniform2f(UL.uG,q.gx,q.gy);gl.uniform2f(UL.uV,vx,-.16);gl.uniform1f(UL.uD,q.D);gl.uniform1f(UL.uU,q.U);gl.uniform3f(UL.uS,s.x,s.y,s.z);gl.uniform3f(UL.uM,Math.round(m[0])/255,Math.round(m[1])/255,Math.round(m[2])/255);gl.uniform4f(UL.uQ,q.qx,q.qy,q.qw,q.qh);gl.drawArrays(gl.TRIANGLES,0,3)}
 else due(s,m)}
/* senza 3D: la stessa meridiana disegnata piatta */
var inc;function due(s,m){var x=cv.getContext('2d'),q=geo,D=q.D;x.setTransform(D,0,0,D,0,0);x.fillStyle='rgb('+m.map(Math.round).join(',')+')';x.fillRect(0,0,q.W,q.H);if(!inc||inc.w!==piatto.width){inc=document.createElement('canvas');inc.w=inc.width=piatto.width;inc.height=piatto.height;var y=inc.getContext('2d'),im=piatto.getContext('2d').getImageData(0,0,piatto.width,piatto.height),k=im.data;for(var i=0;i<k.length;i+=4){k[i+3]=k[i]*.62;k[i]=k[i+1]=36;k[i+2]=44}y.putImageData(im,0,0)}x.drawImage(inc,q.qx,q.qy,q.qw,q.qh);
 var L=1.103/Math.cos(th)*q.U,ex=q.gx+Math.sin(th)*L,ey=q.gy+Math.cos(th)*L,g=x.createLinearGradient(q.gx,q.gy,ex,ey);g.addColorStop(0,'rgba(33,30,48,.5)');g.addColorStop(1,'rgba(33,30,48,.34)');x.strokeStyle=g;x.lineWidth=q.U*.028;x.lineCap='round';x.beginPath();x.moveTo(q.gx,q.gy);x.lineTo(ex,ey);x.stroke();x.fillStyle='rgba(33,30,48,.36)';x.beginPath();x.arc(ex,ey,q.U*.036,0,7);x.fill();
 x.strokeStyle='#1b1b1f';x.lineWidth=q.U*.026;x.beginPath();x.moveTo(q.gx,q.gy);x.lineTo(q.gx-.19*q.U,q.gy+.47*q.U);x.stroke();x.fillStyle='#1b1b1f';x.beginPath();x.arc(q.gx,q.gy,q.U*.078,0,7);x.arc(q.gx-.19*q.U,q.gy+.47*q.U,q.U*.036,0,7);x.fill();x.fillStyle='rgba(33,30,48,.2)';x.fillRect(0,0,q.W,62)}
/* ---------- il movimento ---------- */
var fermo=matchMedia('(prefers-reduced-motion:reduce)').matches,ul=0,vivo=0;
function passo(t){var dt=Math.min(.05,(t-ul)/1000||.016);ul=t;if(partita){tv+=((tt-th)*(tiro?150:38)-tv*(tiro?22:9.5))*dt;th+=tv*dt;if(fermo){th=tt;tv=0}}
 th=Math.max(-1.36,Math.min(1.36,th));disegna();if(!partita||Math.abs(tt-th)>.0004||Math.abs(tv)>.0004)requestAnimationFrame(passo);else{th=tt;disegna();vivo=0}}
function sveglia(){if(!vivo){vivo=1;ul=performance.now();requestAnimationFrame(passo)}}
function scegli(i){if(i<0||i>N||G[i].f)return;var c=i!==sel;sel=i;tt=ang(i);$('rg').value=i;if(c)aggiorna();sveglia()}
function vicino(a){var i=(a+AP)/(2*AP)*N,b=-1,m=1e9;G.forEach(function(g,k){if(!g.f&&Math.abs(k-i)<m){m=Math.abs(k-i);b=k}});return b}
var tiro=0,x0=0,y0=0;
function angolo(e){var a=me.getBoundingClientRect();return Math.atan2(e.clientX-a.left-geo.gx,Math.max(14,e.clientY-a.top-geo.gy))}
qu.addEventListener('pointerdown',function(e){tiro=1;x0=e.clientX;y0=e.clientY;try{qu.setPointerCapture(e.pointerId)}catch(_){}partita=1;scegli(vicino(angolo(e)))});
qu.addEventListener('pointermove',function(e){if(!tiro)return;var a=Math.max(-AP,Math.min(AP,angolo(e))),b=vicino(a);if(b!==sel){sel=b;aggiorna();if(navigator.vibrate)try{navigator.vibrate(4)}catch(_){}}tt=a;sveglia()});
['pointerup','pointercancel'].forEach(function(k){qu.addEventListener(k,function(){if(!tiro)return;tiro=0;tt=ang(sel);sveglia()})});
$('pri').onclick=function(){partita=1;scegli(pross(-1)-1)};$('dop').onclick=function(){partita=1;scegli(pross(1)-1)};
var rg=$('rg');rg.min=0;rg.max=N;rg.value=sel;rg.addEventListener('input',function(){var i=+rg.value;scegli(vicino(ang(i)))});
qu.tabIndex=0;qu.setAttribute('role','slider');qu.setAttribute('aria-label',document.documentElement.lang==='en'?'The day you want to be live':'Il giorno in cui essere online');qu.addEventListener('keydown',function(e){var s=e.key==='ArrowRight'||e.key==='ArrowUp'?1:e.key==='ArrowLeft'||e.key==='ArrowDown'?-1:0;if(s){e.preventDefault();partita=1;scegli(pross(s)-1)}});
var _ag=aggiorna;aggiorna=function(){_ag();qu.setAttribute('aria-valuemin',0);qu.setAttribute('aria-valuemax',N);qu.setAttribute('aria-valuenow',sel);qu.setAttribute('aria-valuetext',gio(G[sel].d))};
/* ---------- il loro sito, nel telefono ---------- */
$('ri').onclick=function(){var s=$('sc'),f=document.createElement('iframe'),z=s.clientWidth/390;f.title=TX.sito+P.n;f.src='../../'+P.demo.replace(/[^\w\-\/.]/g,'')+'/?nointro';f.style.width='390px';f.style.height=Math.ceil(s.clientHeight/z)+'px';f.style.transform='scale('+z+')';s.appendChild(f);this.querySelector('span').textContent=TX.apre};
/* ---------- via ---------- */
aggiorna();var W0=0;
function rifai(){if(Math.abs(innerWidth-W0)<1)return;W0=innerWidth;prepara()}
(document.fonts?Promise.all([document.fonts.load('400 22px "Instrument Serif"'),document.fonts.load('560 12px Archivo'),document.fonts.load('italic 400 40px "Instrument Serif"')]):Promise.resolve()).then(function(){W0=innerWidth;
 /* se la scheda grafica non risponde subito si parte piatti, e si riprova con una tela nuova */
 if(!apri()&&!/[?&]senza3d/.test(location.search)){var pv=0;setTimeout(function ri(){if(gl||pv++>3)return;var c=cv.cloneNode(false);cv.replaceWith(c);cv=c;if(apri())prepara();else{prepara();setTimeout(ri,900)}},700)}prepara();
 var t0=Date.now(),v=setInterval(function(){if(!de.classList.contains('u3d')||Date.now()-t0>14000){clearInterval(v);setTimeout(function(){partita=1;sveglia();$('ba').classList.add('su')},180)}},60)});
addEventListener('resize',rifai);if(document.fonts)document.fonts.ready.then(function(){if(pronta)prepara()});
addEventListener('scroll',function(){var y=scrollY,f=$('b1').getBoundingClientRect();$('ba').classList.toggle('su',f.top>innerHeight-10||f.bottom<0);if(gl&&y<geo.H){vx=.34-Math.min(1,y/geo.H)*.5;if(!vivo)disegna()}},{passive:true});
window.__m={vai:function(i){partita=1;scegli(i)},fine:function(){th=tt;tv=0;partita=1;disegna()},stato:function(){return {sel:sel,N:N,giorno:gio(G[sel].d),co:co,gl:!!gl}},ang:function(t){th=t;disegna()}};
})();
