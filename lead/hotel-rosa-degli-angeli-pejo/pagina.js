/* La pagina: chi c'è in fila, i giorni scelti per loro, il messaggio. */
(function(){
'use strict';
var $=function(i){return document.getElementById(i)},d=document,WA='393483167156',GG=['sab 13','dom 14','lun 15','mar 16','mer 17','gio 18','ven 19','sab 20'],largo=matchMedia('(min-width:900px)'),
    G=null,P=null,m=null,zona=-1,scelto=4,seme=10,ban={},palco=$('palco'),righe=[],mosso=false;
var CI=['zero','un','due','tre','quattro','cinque','sei','sette','otto','nove'];

/* ———— la famiglia di partenza: quattro omini d'esempio. l: 0 mai provato, 1 se la cava, 2 scia bene ———— */
var V=null,FAM=[{id:1,t:'g',l:1,k:0},{id:2,t:'g',l:0,k:1},{id:3,t:'b',e:7,l:1,k:2},{id:4,t:'b',e:4,l:0,k:3}];
/* gli stessi colori della pista: qui servono anche senza 3D */
var VS=[{c:'#fff6ee',k:'#728c3a',v:'barba'},{c:'#f0b23a',k:'#8c2f62',v:'trecce'},{c:'#2f8a8a',k:'#fff6ee',v:'pompon'},{c:'#e77f95',k:'#fff6ee',v:'orecchie'},{c:'#6fa9c9',k:'#f0b23a',v:'cresta'},{c:'#fff6ee',k:'#2f8a8a',v:'pompon'},{c:'#c2542f',k:'#fff6ee',v:'orecchie'},{c:'#a9bd6b',k:'#fff6ee',v:'cresta'},{c:'#c2542f',k:'#fff6ee',v:'baffi'},{c:'#fff6ee',k:'#8c2f62',v:'ciuffo'}];
function abito(t){var L=t==='g'?[0,1,8,9,5,7,4]:[2,3,4,6,7,5];for(var i=0;i<L.length;i++)if(!FAM.some(function(p){return p.k===L[i]}))return L[i];return L[FAM.length%L.length]}

/* ———— parole ———— */
function e2(L){return L.length<2?(L[0]||''):L.slice(0,-1).join(', ')+' e '+L[L.length-1]}
function anni(L){var a=L.slice().sort(function(x,y){return y-x}),z=a.filter(function(x){return x>0}),q=z.length?e2(z)+(z[z.length-1]===1?' anno':' anni'):'';return a.length>z.length?(q?q+' e di pochi mesi':'pochi mesi'):q}
function eta(e){return e===0?'Pochi mesi':e===1?'1 anno':e+' anni'}
/* età → «il bimbo di 4 anni», «i ragazzi di 15 e 13 anni»; dai tredici in su sono ragazzi */
function figli(L,art){return[[L.filter(function(x){return x>=13}),'ragazzo','ragazzi'],[L.filter(function(x){return x<13}),'bimbo','bimbi']].filter(function(q){return q[0].length}).map(function(q){var n=q[0].length;
  return(art?(n===1?'il ':'i '):(n===1?'un ':CI[n]+' '))+(n===1?q[1]:q[2])+' di '+anni(q[0])})}
function grandi(){return FAM.filter(function(p){return p.t==='g'})}
function bimbi(){return FAM.filter(function(p){return p.t==='b'})}
function sugli(l){return FAM.filter(function(p){return !(p.t==='b'&&p.e<3)&&(l===undefined||p.l===l)})}
function slitta(){return FAM.filter(function(p){return p.t==='b'&&p.e<3})}
/* detto = quanti adulti sono già stati nominati nella stessa frase */
function chi(L,detto){var g=L.filter(function(p){return p.t==='g'}).length,tg=grandi().length,b=L.filter(function(p){return p.t==='b'}).map(function(p){return p.e}),o=[];
  if(g)o.push(detto?(g===1?(tg-detto===1?'l\'altro adulto':'un altro adulto'):(tg-detto===g?'gli altri ':'altri ')+CI[g]+' adulti'):g===1?(tg===1?'l\'adulto':'un adulto'):(g===tg?'i ':'')+CI[g]+' adulti');
  return e2(o.concat(figli(b,true)))}
function Ma(s){return s.charAt(0).toUpperCase()+s.slice(1)}
function vb(L,s,p){return L.length===1?s:p}
function siamo(){var g=grandi().length,b=bimbi().map(function(p){return p.e}),n=FAM.length;if(n===1)return'una persona adulta';
  return e2([g===1?'un adulto':CI[g]+' adulti'].concat(figli(b,false)))}

/* ———— le attività vere dell'hotel: come si leggono e come finiscono nel messaggio ———— */
var AT={cocktail:['Cocktail di benvenuto','il cocktail di benvenuto'],mini:['Miniclub con merenda','il miniclub'],baby:['Baby dance','la baby dance'],risv:['Risveglio muscolare','il risveglio muscolare'],fiaba:['La fiaba vicino al caminetto','la fiaba vicino al caminetto'],
  cucina:['inCucina Mamme&Bimbi','il corso inCucina Mamme&Bimbi'],cinema:['Cinema con pop corn','la serata cinema con pop corn'],pisc:['Piscina coperta','la piscina'],pbim:['Piscina per bimbi','la piscina per bimbi'],caldo:['Sauna, bagno turco, idromassaggio','sauna, bagno turco e idromassaggio'],
  pizza:['Pazza Pizza Party Pejo','il Pazza Pizza Party'],bosco:['Gli animali del bosco','la passeggiata alla scoperta degli animali del bosco'],candela:['Cena a lume di candela','la cena a lume di candela'],degu:['Degustazione di prodotti locali','la degustazione di prodotti locali'],esc:['Escursione','un\'escursione']};
function giorni(){var b=bimbi(),n0=sugli(0),n1=sugli().length-n0.length,sl=slitta(),pic=b.some(function(p){return p.e<=8}),gio=b.some(function(p){return p.e>=3&&p.e<=12}),ha=b.length>0,pp=b.filter(function(p){return p.e<=8});
  return[
   ['Si arriva','Check-in dalle 15 alle 20. L\'auto va al coperto, voi al cocktail di benvenuto e poi a cena.',['cocktail']],
   ['Primo giorno sugli sci',(n0.length?(n0.length>1&&!n1?'Tutti dallo spazzaneve, con il maestro.':Ma(chi(n0))+' '+vb(n0,'comincia','cominciano')+' dallo spazzaneve, con il maestro.'+(n1?' Chi sa già sciare va sulle piste di Pejo 3000.':'')):'Tutti dietro al maestro, sulle piste di Pejo 3000.')+(sl.length?' '+Ma(chi(sl))+' '+vb(sl,'resta','restano')+' al caldo in ludoteca.':'')+(pic?' La sera si balla.':''),(ha?['mini']:[]).concat(pic?['baby']:[])],
   ['Gambe sveglie','Risveglio muscolare per i grandi, poi sci. Al ritorno c\'è la merenda'+(pic?', e la sera la fiaba vicino al caminetto.':'.'),['risv'].concat(pic?['fiaba']:[])],
   [gio?'Mani in pasta':'Discese e cinema',(gio?'Dopo gli sci si cucina insieme, al corso inCucina Mamme&Bimbi. ':'Si scia finché le gambe tengono. ')+'La sera cinema con pop corn.',(gio?['cucina']:[]).concat(['cinema'])],
   ['Tutti a mollo','Dopo gli sci piscina coperta'+(pp.length?', e quella piccola per '+chi(pp):'')+'. Per i grandi anche idromassaggio, bagno turco e sauna.'+(ha?' La sera Pazza Pizza Party Pejo.':''),['pisc'].concat(pp.length?['pbim']:[],['caldo'],ha?['pizza']:[])],
   [ha?'Nel bosco':'Fuori pista a piedi',(ha?'Passeggiata alla scoperta degli animali del bosco.':'Un\'escursione nel Parco dello Stelvio.')+' La sera si cena a lume di candela.',[ha?'bosco':'esc','candela']],
   ['Ultime curve','Un altro giorno di sci, la seconda merenda della settimana e una degustazione di prodotti locali per i grandi.',['degu']],
   ['Si riparte','Colazione a buffet, check-out dalle 10. '+(n0.length?Ma(chi(n0))+' non '+vb(n0,'aveva','avevano')+' mai sciato: adesso sì.':'Le tracce restano qui.'),[]]]}
var BREVE=['Si arriva: cocktail di benvenuto, poi cena.','Primo giorno con il maestro, a Pejo 3000.','Dopo gli sci, la fiaba vicino al caminetto.','Si cucina con inCucina Mamme&Bimbi, poi cinema e pop corn.','Piscina coperta, poi Pazza Pizza Party Pejo.','Gli animali del bosco, poi cena a lume di candela.','Merenda, degustazione e baby dance.','Colazione a buffet e si riparte. Chi portate voi?'];

/* ———— disegni piccoli: caschi, sci, bandierine ———— */
function casco(v){var k=v.v,s='<svg viewBox="0 0 40 40" aria-hidden="true">',or='stroke="#2b1420" stroke-opacity=".22"';
  if(k==='orecchie')s+='<circle cx="10.5" cy="9" r="5" fill="'+v.c+'"/><circle cx="29.5" cy="9" r="5" fill="'+v.c+'"/><circle cx="10.5" cy="9" r="2.5" fill="#fff6ee"/><circle cx="29.5" cy="9" r="2.5" fill="#fff6ee"/>';
  if(k==='pompon')s+='<circle cx="20" cy="6" r="4.8" fill="'+v.k+'" '+or+'/>';if(k==='cresta')s+='<path d="M12.5 11 15 3.5l4 5 3.4-6.5 3.4 6.5 3.7-3L30 12Z" fill="'+v.k+'"/>';
  s+='<path d="M8 22a12 13.5 0 0 0 24 0Z" fill="#e9bd8c"/><circle cx="12.6" cy="29.4" r="2" fill="#de6058" opacity=".5"/><circle cx="27.4" cy="29.4" r="2" fill="#de6058" opacity=".5"/>';
  if(k==='barba')s+='<path d="M9 26c2 9 6.500 11 11 11s9-2 11-11c-4 3-7 3.600-11 3.600S13 29 9 26Z" fill="#5b3a22"/>';if(k==='baffi')s+='<path d="M20 29.500c-3-1.600-7-.4-8 2.500 3 .9 6.500.5 8-1.200 1.500 1.700 5 2.100 8 1.200-1-2.900-5-4.100-8-2.500Z" fill="#fffaf4" '+or+'/>';
  if(k==='trecce')s+='<path d="M7.500 26v11M32.500 26v11" stroke="#6b4426" stroke-width="4.600" stroke-linecap="round" stroke-dasharray=".1 4.400"/>';if(k==='ciuffo')s+='<circle cx="7.600" cy="28" r="3.400" fill="#fffaf4" '+or+'/><circle cx="32.400" cy="28" r="3.400" fill="#fffaf4" '+or+'/>';
  s+='<path d="M4.500 23a15.500 16 0 0 1 31 0Z" fill="'+v.c+'" '+or+'/>'+(k==='cresta'?'':'<path d="M17.400 7.300h5.200V20h-5.200Z" fill="'+v.k+'"/>')+'<rect x="6.500" y="18.500" width="27" height="10" rx="5" fill="#fff6ee" '+or+'/><rect x="8.700" y="20.400" width="22.600" height="6.200" rx="3.100" fill="#ee9a3c"/><path d="M12 20.400h7l-3 6.200h-5Z" fill="#ffd9a0"/>';
  if(k!=='barba'&&k!=='baffi')s+='<path d="M17 31.200q3 2.300 6 0" fill="none" stroke="#7c3f2a" stroke-width="1.500" stroke-linecap="round"/>';return s+'</svg>'}
var SCI=[[27,30,7,4,33,30,53,4],[26,30,18,4,34,30,42,4],[25,30,25,4,35,30,35,4]];
function sci(l){var q=SCI[l];return'<svg viewBox="0 0 60 34" aria-hidden="true"><path d="M'+q[0]+' '+q[1]+'L'+q[2]+' '+q[3]+'M'+q[4]+' '+q[5]+'L'+q[6]+' '+q[7]+'" stroke="currentColor" stroke-width="6.500" stroke-linecap="round"/></svg>'}
var BD='<svg viewBox="0 0 17 21" aria-hidden="true"><path d="M3 1v19" stroke="#59452d" stroke-width="2.200" stroke-linecap="round"/><path d="M4.100 2.200 15.400 6.600 4.100 11.400Z"/></svg>';

/* ———— chi c'è in fila ———— */
function pers(id){return FAM.filter(function(p){return p.id===id})[0]}
function nome(p){return p.t==='g'?'Grande':eta(p.e)}
function pezzi(){var h=FAM.map(function(p){return'<button type="button" data-id="'+p.id+'" aria-pressed="'+(p.id===scelto)+'">'+casco(VS[p.k])+'<span>'+nome(p)+'</span></button>'}).join(''),pieno=FAM.length>=9?' disabled':'';
  $('ch').innerHTML=h+'<button type="button" class="piu" data-piu="g"'+pieno+'>+ Grande</button><button type="button" class="piu" data-piu="b"'+pieno+'>+ Bimbo</button>'}
function scheda(){var p=pers(scelto),h='';if(!p){$('ed').hidden=true;return}$('ed').hidden=false;var nb=p.t==='b',neo=nb&&p.e<3,ul=p.t==='g'&&grandi().length===1;
  h='<div class="ed__t">'+(nb?'<label for="et">Quanti anni ha?</label><output id="ev" for="et">'+eta(p.e)+'</output>':'<b>Un grande</b>'+(ul?'':'<button type="button" class="via" id="via">Togli dalla fila</button>'))+'</div>';
  if(nb)h+='<input type="range" id="et" min="0" max="17" step="1" value="'+p.e+'" style="--k:'+p.e/17*100+'%">';
  h+='<div class="lv" id="lv" role="group" aria-label="Sugli sci"'+(neo?' hidden':'')+'>'+['Mai provato','Se la cava','Scia bene'].map(function(t,i){return'<button type="button" data-l="'+i+'" aria-pressed="'+(p.l===i)+'">'+sci(i)+t+'</button>'}).join('')+'</div>';
  if(nb)h+='<p class="ed__n" id="en"'+(neo?'':' hidden')+'>Sotto i tre anni qui si sta sullo slittino. Se si può già provare con gli sci ve lo diciamo noi.</p><button type="button" class="via" id="via">Togli dalla fila</button>';
  $('ed').innerHTML=h;
  if(nb)$('et').addEventListener('input',function(){p.e=+this.value;this.style.setProperty('--k',p.e/17*100+'%');$('ev').textContent=eta(p.e);$('lv').hidden=p.e<3;$('en').hidden=p.e>=3;var b=$('ch').querySelector('[data-id="'+p.id+'"] span');if(b)b.textContent=nome(p);tutto()});
  $('lv').onclick=function(e){var b=e.target.closest('button');if(!b)return;p.l=+b.dataset.l;[].forEach.call(this.children,function(x){x.setAttribute('aria-pressed',x===b)});tutto()};
  if($('via'))$('via').onclick=function(){var i=FAM.indexOf(p);FAM.splice(i,1);scelto=(FAM[i]||FAM[i-1]||FAM[0]).id;pezzi();scheda();tutto()}}
$('ch').onclick=function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.piu){if(FAM.length>=9)return;var t=b.dataset.piu,p={id:++seme,t:t,l:0,k:abito(t)};if(t==='b')p.e=6;var i=FAM.length;if(t==='g')for(i=0;i<FAM.length&&FAM[i].t==='g';i++);FAM.splice(i,0,p);scelto=p.id}else scelto=+b.dataset.id;pezzi();scheda();tutto();
  var a=$('ch').querySelector('[aria-pressed=true]');if(a&&e.detail===0)a.focus()};
function somma(){var n0=sugli(0),s=sugli().length;$('tot').innerHTML=FAM.length===1?'C\'è <b>una persona adulta</b>.'+(n0.length?' Parte da zero.':''):'Siete in '+FAM.length+': <b>'+siamo()+'</b>. '+(n0.length?(n0.length===s&&s>1?'Partite tutti da zero: si comincia insieme.':n0.length===1?'Parte da zero '+chi(n0)+'.':'Partono da zero '+chi(n0)+'.'):'Nessuno parte da zero.')}
function veste(p){return V?(p.k<8?V.VESTI[p.k]:V.NONNI[p.k-8]):null}
function lista(){return FAM.map(function(p){return{id:p.id,t:p.t,e:p.e,l:p.l,v:veste(p)}})}
function tutto(){somma();settimana();if(G){G.famiglia(lista());G.scegli(scelto)}if(m)m.agg();posta();foto()}

/* ———— la settimana ———— */
(function(){$('gg').innerHTML=GG.map(function(t){return'<li><h3><i>'+t+'</i><span></span></h3><p></p><div class="bd"></div></li>'}).join('');righe=[].slice.call($('gg').children)})();
function settimana(){giorni().forEach(function(g,k){var r=righe[k],c=r._c,n=JSON.stringify(g);if(c===n)return;r._c=n;r.querySelector('h3 span').textContent=g[0];r.querySelector('p').textContent=g[1];
    r.querySelector('.bd').innerHTML=g[2].map(function(a){return'<button type="button" data-a="'+a+'" aria-pressed="'+!!ban[a]+'">'+BD+'<span>'+AT[a][0].replace('&','&amp;')+'</span></button>'}).join('');r.querySelector('.bd').hidden=!g[2].length})}
$('gg').onclick=function(e){var b=e.target.closest('button');if(!b)return;var a=b.dataset.a;ban[a]=!ban[a];b.setAttribute('aria-pressed',ban[a]);segni();if(m)m.agg();posta()};
function presi(){var o=[];giorni().forEach(function(g){g[2].forEach(function(a){if(ban[a]&&o.indexOf(a)<0)o.push(a)})});return o}
function segni(){if(!G)return;var L=[];giorni().forEach(function(g,k){if(g[2].some(function(a){return ban[a]}))L.push(k)});G.bandiere(L)}

/* ———— il messaggio ———— */
function ad(L){return L.filter(function(p){return p.t==='g'}).length}
function testo(){var s=P?P.st:{cam:'boh',nome:''},n=FAM.length,b=bimbi(),L0=sugli(0),L1=sugli(1),L2=sugli(2),S=L0.length+L1.length+L2.length,sl=slitta(),t='Buongiorno, vi scrivo per la Smiling Family Week, da sabato 13 a sabato 20 marzo 2027.\n\n',x=[];
  t+=n===1?'È per una persona adulta.':'Siamo in '+n+': '+siamo()+'.';
  if(L0.length===S)x.push(S>1?'Nessuno di noi ha mai sciato.':'Non ho mai sciato.');
  else{var g0=ad(L0);if(L0.length)x.push(Ma(chi(L0))+' non '+vb(L0,'ha','hanno')+' mai sciato.');
    if(L1.length===S)x.push(S>1?'Sugli sci ce la caviamo tutti.':'Sugli sci me la cavo.');else if(L2.length===S)x.push(S>1?'Sciamo già bene tutti.':'Scio già bene.');
    else{var q=[];if(L2.length)q.push(chi(L2,g0)+' '+vb(L2,'scia','sciano')+' già bene');if(L1.length)q.push(chi(L1,g0+ad(L2))+' se la '+vb(L1,'cava','cavano'));x.push(Ma(q.join(', '))+'.')}}
  if(sl.length)x.push(Ma(chi(sl))+' per ora '+vb(sl,'sta','stanno')+' sullo slittino.');
  t+='\n'+x.join(' ');
  var f=presi().map(function(a){return AT[a][1]});if(f.length)t+='\nNon '+(n===1?'vorrei perdermi ':'vorremmo perderci ')+e2(f)+'.';
  if(n>1)t+='\n'+{insieme:'Vorremmo dormire tutti nella stessa camera.',due:'Ci servono due camere vicine.',boh:'Per le camere consigliateci voi.'}[s.cam];
  t+='\n\n'+(n===1?'Mi':'Ci')+' dite se c\'è posto'+(b.length?', quanto costa per noi e fino a che età i bimbi sono gratis?':' e quanto costa?');
  return t+'\n\nGrazie'+(s.nome.trim()?', '+s.nome.trim():'')}
function posta(){$('em').href='mailto:info@hotelrosadegliangeli.it?subject='+encodeURIComponent('Smiling Family Week, 13-20 marzo 2027')+'&body='+encodeURIComponent(testo())}
P=B.passi($('ps'),{gruppi:[
  {id:'cam',t:'Come dormite?',op:[{v:'insieme',t:'Tutti insieme'},{v:'due',t:'Due camere vicine'},{v:'boh',t:'Consigliateci voi'}],val:'boh'},
  {id:'nome',t:'Il vostro nome',tipo:'testo',val:'',len:40,ph:'Nome e cognome',ac:'name'}
],on:function(s,id){if(m)m.agg();if(P){posta();if(id==='nome')foto()}}});
m=B.msg($('mg'),{wa:WA,nome:'Hotel Rosa degli Angeli',sotto:'il WhatsApp dell\'hotel',invia:'Mando su WhatsApp',testo:testo});
$('mg').querySelector('.b-msg__h i').innerHTML=casco({c:'#d6322b',k:'#fff6ee',v:'maestro'});

/* ———— la foto di gruppo da portarsi via: la scena in posa, più le scritte ———— */
var visto=false,tf=0;
function foto(){if(!G||!visto)return;clearTimeout(tf);tf=setTimeout(function(){var c=G.scatta(1080,1350);if(!c)return;var k=$('ft'),x=k.getContext('2d'),n=P.st.nome.trim().split(/\s+/)[0].slice(0,16),t=n?['La squadra','di '+n]:['Tutti in fila','dietro al maestro'],z=106;x.drawImage(c,0,0);
  x.textAlign='center';x.textBaseline='alphabetic';x.fillStyle='#fff';x.font='900 '+z+'px Cou,Georgia,serif';var w=Math.max(x.measureText(t[0]).width,x.measureText(t[1]).width);z=Math.floor(z*Math.min(1,960/w));x.font='900 '+z+'px Cou,Georgia,serif';x.fillText(t[0],540,40+z);x.fillText(t[1],540,40+z*2.02);
  x.fillStyle='#f7cfc8';x.font='700 40px Cab,system-ui,sans-serif';x.fillText('Smiling Family Week, 13-20 marzo 2027',540,40+z*2.02+58);$('fg').hidden=false},60)}
$('torna').onclick=function(e){e.preventDefault();e.stopPropagation();$('vai').click()};
$('sf').onclick=function(){$('ft').toBlob(function(b){if(!b)return;var f=null;try{f=new File([b],'tutti-in-fila-pejo.jpg',{type:'image/jpeg'})}catch(e){}
  if(f&&navigator.canShare&&navigator.canShare({files:[f]})&&!U.fine){navigator.share({files:[f],text:'Smiling Family Week, 13-20 marzo 2027, Pejo Fonti'}).catch(function(){});return}
  var a=d.createElement('a');a.href=URL.createObjectURL(b);a.download='tutti-in-fila-pejo.jpg';a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},4000)},'image/jpeg',.9)};

/* ———— la didascalia sotto la pista ———— */
function dida(k){var t=!mosso?'<b>Trascinate il maestro giù per la pista.</b> Ogni porta che passate è un giorno.':'<b>'+GG[Math.max(0,k)]+'.</b> '+BREVE[Math.max(0,k)].replace('&','&amp;');if($('gd')._t!==t){$('gd')._t=t;$('gd').innerHTML=t}}

/* ———— la pista ———— */
function monta(){
  G=window.PISTA?PISTA($('cv'),{giorni:GG,
    margini:function(){return largo.matches?{tutta:[.05,.05,.06,.05],foto:[.42,.045,.1,.045],segui:[.05,.05,.06,.05]}:{tutta:[.012,.012,.012,.012],foto:[.5,.02,.03,.02],segui:[.21,.005,.0,.005]}},
    giorno:function(k){if(zona<1)dida(k);if(mosso&&zona<1&&navigator.vibrate&&k>=0)try{navigator.vibrate(9)}catch(e){}},
    mossa:function(){mosso=true;palco.classList.remove('fermo');dida(G.dove())},
    presa:function(x,y){$('presa').style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px)'}}):null;
  if(!G){dida(0);if(!$('gd')._t||d.documentElement.classList.contains('nogl')){$('gd').innerHTML='<b>Otto porte, da sabato a sabato.</b> In ognuna c\'è un giorno della vostra settimana.'}return}
  V=G;G.famiglia(lista(),true);G.scegli(scelto);window.PEJO=G;
  var fermo=U.reduce||/nointro/.test(location.search);G.vai(fermo?3:0,true);G.guarda('tutta',true);dida(3);zone();
  if(!fermo){var t=setInterval(function(){if(!d.documentElement.classList.contains('is-in'))return;clearInterval(t);setTimeout(function(){if(zona===0&&!mosso)G.vai(3)},420)},150)}
}
/* il dito sul maestro; il resto della pista lascia scorrere la pagina */
(function(){var p=$('presa'),on=false,kb=null;
  p.addEventListener('pointerdown',function(e){if(!G||zona>0)return;on=true;try{p.setPointerCapture(e.pointerId)}catch(q){}G.prendi(e.clientX,e.clientY);e.preventDefault()});
  p.addEventListener('pointermove',function(e){if(on)G.tira(e.clientX,e.clientY)});
  ['pointerup','pointercancel','lostpointercapture'].forEach(function(n){p.addEventListener(n,function(){if(on){on=false;G.lascia()}})});
  p.addEventListener('keydown',function(e){var s=/Down|Right/.test(e.key)?1:/Up|Left/.test(e.key)?-1:0;if(!s||!G)return;e.preventDefault();G.mosso();mosso=true;palco.classList.remove('fermo');kb=Math.max(0,Math.min(7,(G.stato.auto!=null&&kb!=null?kb:G.dove())+s));G.vai(kb)});
  $('cv').addEventListener('click',function(e){if(!G||G.animale(e.clientX,e.clientY)||zona!==1)return;var id=G.chi(e.clientX,e.clientY);if(id==null)return;var q=G.fila.filter(function(a){return a.o.id===id})[0];if(q)q.salto=.001;if(id==='m')return;scelto=id;pezzi();scheda();G.scegli(id)})})();

/* ———— dove siamo nella pagina: pista, foto di gruppo, settimana ———— */
var kk=-1,zg=-1;
function zone(){var vh=innerHeight,L=largo.matches,s=$('scena').getBoundingClientRect(),r1=$('chi').getBoundingClientRect().top,r2=$('settimana').getBoundingClientRect().top,lim=L?vh*.55:vh*.78,z=r2<lim?2:r1<lim?1:0;
  if(z!==zona)zona=z;if(G&&z!==zg){zg=z;$('presa').style.pointerEvents=z?'none':'';palco.classList.toggle('libera',z===0);if(z===0){G.posa(false);G.guarda('tutta')}
    if(z===1){G.posa(true);G.guarda('foto');G.scegli(scelto)}
    if(z===2){G.cima();G.posa(false);G.guarda(L?'tutta':'segui');kk=-1;G.mosso();if(!mosso){mosso=true;palco.classList.remove('fermo');dida(3)}}}
  if(z===2){var y=L?vh*.46:s.bottom+(vh-s.bottom)*.42,k=0;righe.forEach(function(r,i){if(r.getBoundingClientRect().top<y)k=i});if(k!==kk){kk=k;righe.forEach(function(r,i){r.classList.toggle('ok',i<=k)});if(G)G.vai(k)}}}
U.onScroll(zone);
B.vista($('messaggio'),function(){visto=true;foto()},.05);
[['vai','chi'],['parti','settimana']].forEach(function(q){$(q[0]).onclick=function(e){e.preventDefault();e.stopPropagation();var el=$(q[1]),t=el.getBoundingClientRect().top+scrollY-(largo.matches?0:$('scena').offsetHeight*.8-6);U.scrollTo(t)}});

/* ———— nella scatola: i pezzi, con quanti sono ———— */
var L1='#ded2ea',PZ=[
 ['per tutti','scuola sci e skipass','<path d="M30 8 58 72M70 8 42 72" stroke="#772852" stroke-width="7" stroke-linecap="round"/><path d="M30 8l4 9M70 8l-4 9" stroke="#f0b23a" stroke-width="7" stroke-linecap="round"/><rect x="60" y="34" width="32" height="24" rx="4" fill="#2f8a8a"/><rect x="60" y="34" width="32" height="7" rx="3.500" fill="#1f6b6b"/><circle cx="69" cy="49" r="4.500" fill="#fff6ee"/><path d="M77 47h11M77 52h8" stroke="#fff6ee" stroke-width="2.400" stroke-linecap="round"/><path d="M76 34c0-8-4-12-10-13" stroke="#59452d" stroke-width="2" fill="none"/>'],
 ['7×','notti in mezza pensione','<rect x="11" y="22" width="10" height="48" rx="4" fill="#c08c59"/><rect x="80" y="40" width="9" height="30" rx="4" fill="#c08c59"/><rect x="18" y="50" width="65" height="13" fill="#e3b679"/><rect x="23" y="36" width="24" height="16" rx="7" fill="#fff" stroke="#ded2ea" stroke-width="2"/><path d="M40 42h34a8 8 0 0 1 8 8v9H40Z" fill="#772852"/><path d="M40 47h41.500v4.500H40Z" fill="#e77f95"/><path d="M66 9a11 11 0 1 0 9 18 9.500 9.500 0 0 1-9-18Z" fill="#f0b23a"/>'],
 ['7×','colazioni a buffet','<ellipse cx="32" cy="67" rx="27" ry="5" fill="#ded2ea"/><path d="M49 45h4a7.500 7.500 0 0 1 0 15h-6" fill="none" stroke="#2f8a8a" stroke-width="5"/><path d="M14 38h36v12c0 9-7 15-14 15h-8c-7 0-14-6-14-15Z" fill="#2f8a8a"/><ellipse cx="32" cy="38" rx="18" ry="5" fill="#59452d"/><path d="M26 28c-4-5 4-7 0-13M38 28c-4-5 4-7 0-13" stroke="#cbb9da" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M57 66c0-15 9-25 21-25 9 0 16 6 17 14 0 4-5 6-8 3-3-4-7-5-11-3-5 2-6 7-7 12-1 4-12 5-12-1Z" fill="#e3a13e"/><path d="M66 71c1-9-1-14-6-18M71 58c0-6-2-11-6-14M79 54c1-5 0-10-2-13M88 57c2-4 2-9 0-12" stroke="#b06f18" stroke-width="2.200" fill="none" stroke-linecap="round"/>'],
 ['6×','cene','<circle cx="50" cy="42" r="26" fill="#fff" stroke="#ded2ea" stroke-width="3"/><circle cx="50" cy="42" r="17" fill="#f3ecf8"/><circle cx="43" cy="40" r="7" fill="#c08c59"/><circle cx="56" cy="37" r="7" fill="#d19c66"/><circle cx="51" cy="50" r="7" fill="#b27d49"/><path d="M58 47c4-3 8-2 9 1-4 2-7 2-9-1Z" fill="#728c3a"/><path d="M13 18v12c0 4 6 4 6 0V18M16 18v48" stroke="#59452d" stroke-width="3.400" fill="none" stroke-linecap="round"/><path d="M85 66V18c-6 4-7 16-5 25h5" stroke="#59452d" stroke-width="3.400" fill="#59452d" stroke-linecap="round" stroke-linejoin="round"/>'],
 ['1×','cena a lume di candela','<circle cx="50" cy="24" r="21" fill="#fbe3b1"/><path d="M50 8c7 9 8 14 0 20-8-6-7-11 0-20Z" fill="#f0b23a"/><path d="M50 17c3 4 3 7 0 10-3-3-3-6 0-10Z" fill="#fff6ee"/><path d="M50 28v5" stroke="#59452d" stroke-width="2"/><path d="M43 34h14v28H43Z" fill="#fff" stroke="#ded2ea" stroke-width="2"/><path d="M43 34h14c0 5-2 9-4 9s-2-4-4-4-6 1-6-5Z" fill="#ded2ea"/><path d="M27 62h46c-2 8-9 10-23 10s-21-2-23-10Z" fill="#772852"/><path d="M73 64c9-2 11 6 3 7" stroke="#772852" stroke-width="4" fill="none" stroke-linecap="round"/>'],
 ['1×','cocktail di benvenuto','<path d="M41 40 57 6" stroke="#d6322b" stroke-width="3.600" stroke-linecap="round"/><path d="M26 18h48L54 45v18h10v6H36v-6h10V45Z" fill="#ede4f3"/><path d="M33 27h34L50 45Z" fill="#ee7f56"/><circle cx="72" cy="17" r="11" fill="#f0b23a"/><circle cx="72" cy="17" r="8" fill="#ffd98c"/><path d="M72 9v16M64 17h16M66.500 11.500l11 11M77.500 11.500l-11 11" stroke="#f0b23a" stroke-width="1.700"/>'],
 ['2×','merende nel pomeriggio','<ellipse cx="50" cy="69" rx="38" ry="5" fill="#ded2ea"/><path d="M15 43 66 22c10 2 18 9 20 21v22H15Z" fill="#8a5a36"/><path d="M15 43 66 22c10 2 18 9 20 21Z" fill="#fff" stroke="#ded2ea" stroke-width="1.500"/><path d="M15 51h71v5H15Z" fill="#f7cfc8"/><path d="M15 43h71c0 6-5 5-7 2-3 6-9 6-12 0-4 7-10 6-13 0-3 5-9 5-12 0-4 6-9 5-12 0-5 5-15 4-15-2Z" fill="#fff"/><circle cx="64" cy="23" r="7" fill="#d6322b"/><path d="M64 17c2-4 5-5 8-5" stroke="#5f7631" stroke-width="2.600" fill="none" stroke-linecap="round"/>'],
 ['ogni giorno','miniclub, attività e merenda','<rect x="15" y="44" width="25" height="25" rx="4" fill="#f0b23a"/><rect x="43" y="44" width="25" height="25" rx="4" fill="#2f8a8a"/><rect x="29" y="16" width="25" height="25" rx="4" fill="#e77f95"/><path d="M27.500 49l2.200 4.700 5.100.7-3.700 3.600.9 5.100-4.500-2.500-4.500 2.500.9-5.100-3.700-3.600 5.100-.7Z" fill="#fff6ee"/><circle cx="55.500" cy="56.500" r="6.500" fill="none" stroke="#fff6ee" stroke-width="3.400"/><path d="M36 27v.1M47 27v.1" stroke="#772852" stroke-width="4" stroke-linecap="round"/><path d="M36.500 32q5 4 10 0" stroke="#772852" stroke-width="2.600" fill="none" stroke-linecap="round"/><circle cx="81" cy="58" r="11" fill="#d6322b"/><path d="M71 54c7 4 14 4 20 0M71 62c7-4 14-4 20 0" stroke="#fff6ee" stroke-width="2.600" fill="none"/>'],
 ['2×','piscine: una è per i bimbi','<circle cx="50" cy="35" r="19" fill="none" stroke="#fff" stroke-width="13"/><circle cx="50" cy="35" r="19" fill="none" stroke="#d6322b" stroke-width="12.500" stroke-dasharray="14.900 14.950" stroke-dashoffset="7"/><circle cx="50" cy="35" r="25.600" fill="none" stroke="#2b1420" stroke-opacity=".12" stroke-width="1.500"/><path d="M8 52c7-6 14-6 21 0s14 6 21 0 14-6 21 0 14 6 21 0v20H8Z" fill="#6fa9c9"/><path d="M8 61c7-6 14-6 21 0s14 6 21 0 14-6 21 0 14 6 21 0" fill="none" stroke="#fff" stroke-width="3" stroke-opacity=".75"/>'],
 ['4×','idromassaggio, bagno turco, sauna, docce sensoriali','<path d="M34 26c-5-6 5-9 0-17M50 24c-5-6 5-9 0-17M66 26c-5-6 5-9 0-17" stroke="#cbb9da" stroke-width="3.600" fill="none" stroke-linecap="round"/><path d="M24 38h52l-6 33H30Z" fill="#e3b679"/><path d="M37 38l2 33M50 38v33M63 38l-2 33" stroke="#c08c59" stroke-width="2"/><path d="M25.500 45h49l-1 6h-47ZM28.500 61h43l-1 6h-41Z" fill="#59452d"/><ellipse cx="50" cy="38" rx="26" ry="5" fill="#8fc0da"/><path d="M61 37 88 20" stroke="#c08c59" stroke-width="4.500" stroke-linecap="round"/>'],
 ['la sera','fiaba, cinema con pop corn, Pazza Pizza','<circle cx="50" cy="42" r="30" fill="#d08a35"/><circle cx="50" cy="42" r="25" fill="#ffd877"/><circle cx="36" cy="29" r="4.500" fill="#d6322b"/><circle cx="64" cy="57" r="4.500" fill="#d6322b"/><circle cx="61" cy="26" r="4" fill="#d6322b"/><path d="M33 55c4-3 8-2 8 1-4 2-7 1-8-1ZM70 45c0-4 4-6 6-4-1 4-3 5-6 4Z" fill="#5f7631"/><rect x="27" y="33" width="46" height="15" rx="7.500" fill="#fff6ee"/><rect x="30" y="36" width="40" height="9" rx="4.500" fill="#772852"/><path d="M36 36h11l-5 9h-9Z" fill="#b8577f"/><path d="M42 54q8 7 16 0" stroke="#7c3f2a" stroke-width="3" fill="none" stroke-linecap="round"/>'],
 ['1×','parcheggio coperto, e il wifi','<path d="M9 30 50 10l41 20v7L50 18 9 37Z" fill="#59452d"/><path d="M9 28 50 8l41 20-1.500 3.500L50 13 10.500 31.500Z" fill="#fff" stroke="#ded2ea" stroke-width="1.200"/><path d="M15 34v36M85 34v36" stroke="#8a5a36" stroke-width="4.500"/><path d="M26 63v-9c0-3 2-5 5-5.500l4-9.500c1-2.500 2-3.500 5-3.500h20c3 0 4 1 5 3.500l4 9.500c3 .5 5 2.500 5 5.500v9Z" fill="#2f8a8a"/><path d="M36 48l3.500-8c.5-1 1-1.500 2-1.500h17c1 0 1.500.5 2 1.500l3.500 8Z" fill="#2a2230"/><circle cx="33" cy="56" r="3" fill="#ffd98c"/><circle cx="67" cy="56" r="3" fill="#ffd98c"/><path d="M29 63h9v6h-9ZM62 63h9v6h-9Z" fill="#2a2230"/><path d="M42 57h16" stroke="#1f6b6b" stroke-width="3" stroke-linecap="round"/>']];
$('pz').innerHTML=PZ.map(function(p){return'<li><svg viewBox="0 0 100 80" fill="none" aria-hidden="true">'+p[2]+'</svg><b>'+p[0]+'</b><span>'+p[1]+'</span></li>'}).join('');

/* ———— le fotografie stanno sul loro sito ———— */
var UP='https://hotelrosadegliangeli.it/wp-content/uploads/',vg=$('vg');
[['2026/08/bambini-2.jpg','Bambini, foto dell\'Hotel Rosa degli Angeli','I bimbi hanno il miniclub, la ludoteca e la struttura gioco fuori.'],['2021/10/hotel-pejo-rosa-degli-angeli-camere-1024x678.jpg','Una camera dell\'hotel','Le camere, per dormire dopo gli sci.'],['2021/10/pejo-3000-1-1024x678.jpg','Pejo 3000','Pejo 3000: gli impianti sono vicini all\'hotel.']
].forEach(function(r){var f=d.createElement('figure'),im=new Image();im.width=1024;im.height=678;im.loading='lazy';im.decoding='async';im.referrerPolicy='no-referrer';im.alt=r[1];
  im.onerror=function(){f.remove();if(!vg.children.length)$('ve').hidden=true};im.src=UP+r[0];f.appendChild(im);f.insertAdjacentHTML('beforeend','<figcaption>'+r[2]+'</figcaption>');vg.appendChild(f)});

/* ———— si parte ———— */
pezzi();scheda();somma();settimana();m.agg();posta();dida(3);if(U.fine)$('sf').textContent='Salvo la foto';
var via=false;function su(){if(via)return;via=true;monta()}
if(d.fonts&&d.fonts.load)Promise.all([d.fonts.load('900 60px Cou'),d.fonts.load('600 16px Cab')]).then(su,su);setTimeout(su,1600);
addEventListener('resize',function(){zg=-1;zone()});
})();
