/* stile 3 · «Plancia» */
(function(){'use strict';
var A=window.GUIDA,G=A.G,K=A.K,T=A.T,t=A.t,esc=A.esc,d=document,de=d.documentElement,app=d.getElementById('app');
d.body.classList.add('p-'+G.pal);A.tzms=20000;
var aperto=null,visti=0;
function saluto(){var h=A.ora();return h<5?T('Buonanotte','Good night'):h<13?T('Buongiorno','Good morning'):h<18?T('Buon pomeriggio','Good afternoon'):T('Buonasera','Good evening')}
function adesso(){var h=A.ora();
  if(h>=6&&h<11)return G.colaz?['colaz',T('<b>Adesso:</b> è l\'ora della colazione.','<b>Now:</b> it\'s breakfast time.')]:['zona',T('<b>Oggi:</b> ecco cosa c\'è da vedere qui vicino.','<b>Today:</b> here\'s what to see nearby.')];
  if(h>=11&&h<15)return ['zona',T('<b>Oggi:</b> ecco cosa c\'è da vedere qui vicino.','<b>Today:</b> here\'s what to see nearby.')];
  if(h>=15&&h<21)return ['arrivo',T('<b>In arrivo?</b> Indirizzo, strada e parcheggio sono qui.','<b>Arriving?</b> Address, route and parking are here.')];
  return ['aiuto',T('<b>Stasera:</b> i numeri utili, se servono.','<b>Tonight:</b> useful numbers, in case you need them.')]}
function S(){return {
 wifi:['Wi-Fi',function(){return '<p class="k-p">'+T('Vale in tutta la casa.','It works throughout the house.')+'</p>'+K.wifi()}],
 orari:[T('Orari','Times'),function(){return K.orari()}],
 arrivo:[T('Come arrivare','Getting here'),function(){return '<address class="k-ind">'+K.ind()+'</address>'+K.maps()+K.how()+'<h3>'+T('Parcheggio','Parking')+'</h3>'+K.park()}],
 park:[T('Parcheggio','Parking'),function(){return K.park()}],
 casa:[T('La casa','The house'),function(){return K.casa()}],
 colaz:[T('Colazione','Breakfast'),function(){return K.colaz()}],
 zona:[t(G.z.t),function(){return '<p>'+esc(t(G.z.intro))+'</p>'+K.near()+K.bl()}],
 regole:[T('Regole della casa','House rules'),function(){return K.regole()+'<h3>'+T('Rifiuti','Waste')+'</h3>'+K.rif()+'<h3>'+T('Imposta di soggiorno','Tourist tax')+'</h3>'+K.tassa()}],
 aiuto:[T('Se serve aiuto','If you need help'),function(){return K.aiuto()}],
 parte:[T('Prima di partire','Before you leave'),function(){return '<p class="k-p">Check-out '+K.co()+'.</p>'+K.parte()}],
 foto:[T('La casa in foto','The house in photos'),function(){return '<div class="sh-f">'+G.foto.map(function(p,i){return '<button type="button" class="g-ph" data-foto data-lb="'+i+'">'+A.im(i,'',G.nome)+'</button>'}).join('')+'</div>'}]}}
function tl(id,c,html,i){return '<button type="button" class="tl '+c+'" data-s="'+id+'" style="--i:'+i+'">'+html+'</button>'}
function ini(){return G.nome.replace(/^(B&B|BnB|Il|La|Le|I|Lo|L'|Agriturismo|Masseria|Villa|Casa|Tenuta|Trulli|Trullo|Dimora|Palazzo)\s+/i,'').charAt(0).toUpperCase()}
function render(){
  var n=G.foto.length,i=0,ad=adesso(),nr=G.z.near.slice(0,3),h='';
  h+=A.rib()+'<header class="top'+(n?'':' nofoto')+'" data-foto data-l="'+esc(ini())+'"><div class="g-ph">'+(n?A.im(0,'',G.nome,1):'')+'</div>'+A.lg()+'<div class="top-t"><span>'+saluto()+T(', siete a ',', you are in ')+esc(G.comune)+'</span><h1>'+esc(G.nome)+'</h1></div></header>'+
   '<button type="button" class="ora" data-s="'+ad[0]+'"><i></i><span>'+ad[1]+'</span></button><main class="gr">';
  h+=tl('wifi','w2 col wf','<span>Wi-Fi</span><div class="wfr"><b>'+A.es(esc(G.rete))+'</b><u>'+T('Password','Password')+'</u></div>',i++);
  h+=tl('orari','','<span>Check-in</span><div><div class="big">'+G.ci.v+'</div>'+(G.ci.es?'<small>'+A.es(T('dalle','from'))+'</small>':(G.ci.a?'<small>'+T('fino alle ','until ')+G.ci.a+'</small>':'<small>'+T('da quest\'ora','from this time')+'</small>'))+'</div>',i++);
  h+=tl('orari','','<span>Check-out</span><div><div class="big">'+G.co.v+'</div>'+(G.co.es?'<small>'+A.es(T('entro','by'))+'</small>':'<small>'+T('entro quest\'ora','by this time')+'</small>')+'</div>',i++);
  h+=tl('arrivo','w2','<span>'+T('Come arrivare','Getting here')+'</span><div><div class="mid">'+esc(G.via||G.comune)+'</div><small>'+esc((G.loc?G.loc+', ':'')+G.comune+' ('+G.prov+')')+' · '+T('strada, aeroporto, parcheggio','route, airport, parking')+'</small></div>',i++);
  if(n>=3)h+='<button type="button" class="tl w2 ft" data-s="foto" style="--i:'+(i++)+'">'+[0,1,2].map(function(k){return '<div class="g-ph" data-foto>'+A.im(k,'',G.nome)+'</div>'}).join('')+'<em>'+n+T(' foto',' photos')+'</em></button>';
  h+=tl('zona','w2','<span>'+esc(t(G.z.t))+T(' · qui vicino',' · nearby')+'</span><ul class="nr3">'+nr.map(function(p){return '<li><b>'+esc(p.n)+'</b><em>'+esc(t(p.d))+'</em></li>'}).join('')+'</ul>',i++);
  h+=tl('casa','','<span>'+T('La casa','The house')+'</span><div><div class="mid">'+esc(t(G.cam))+'</div><small>'+esc(t(G.tipo))+(G.chips.length?' · '+esc(G.chips.slice(0,2).map(t).join(', ')):'')+'</small></div>',i++);
  if(G.colaz)h+=tl('colaz','','<span>'+T('Colazione','Breakfast')+'</span><div><div class="mid">'+A.es('8:00–10:00',1)+'</div><small>'+esc(t(G.colaz).split(':')[0])+'</small></div>',i++);
  else h+=tl('park','','<span>'+T('Parcheggio','Parking')+'</span><div><div class="mid">'+(G.park?esc(t(G.park).split(/[,;]/)[0]):T('Dove lasciare l\'auto','Where to park'))+'</div></div>',i++);
  h+=tl('regole','','<span>'+T('Regole','Rules')+'</span><div><div class="mid">'+A.es(T('Silenzio dalle 22','Quiet from 10 pm'),1)+'</div><small>'+T('rifiuti, imposta di soggiorno','waste, tourist tax')+'</small></div>',i++);
  h+=tl('aiuto','sos','<span>'+T('Emergenze','Emergencies')+'</span><div><div class="big">112</div><small>'+T('e i numeri utili','and useful numbers')+'</small></div>',i++);
  h+=tl('parte','w2','<span>'+T('Prima di partire','Before you leave')+'</span><div><div class="mid" id="pt">'+ptx()+'</div><div class="pg" style="--p:'+(K.fatte()/A.PART.length)+'"><i></i></div></div>',i++);
  h+='<a class="wa3" href="'+A.wa()+'" target="_blank" rel="noopener">'+T('Scriveteci su WhatsApp','Message us on WhatsApp')+'</a></main>'+
   '<footer class="ft3"><b>'+esc(G.nome)+'</b> · '+esc(G.comune)+' ('+esc(G.prov)+') · CIN '+esc(G.cin)+'<br>'+T('Anteprima preparata da Umbra. ','Preview prepared by Umbra. ')+(n?T(G.fonte==='registro'?'Foto dal registro regionale delle strutture ricettive, usate solo per questa anteprima. ':'Foto dal sito della struttura, usate solo per questa anteprima. ',G.fonte==='registro'?'Photos from the regional accommodation register, used for this preview only. ':'Photos from the property website, used for this preview only. '):'')+T('Informazioni sulla zona da fonti pubbliche.','Area information from public sources.')+'</footer>'+
   '<div class="sh-bd" id="bd"></div><section class="sh" id="sh" role="dialog" aria-modal="false" aria-labelledby="sh-t"><div class="sh-h"><h2 id="sh-t"></h2><button type="button" id="sh-x" aria-label="'+T('Chiudi','Close')+'">×</button></div><div class="sh-b" id="sh-b"></div></section>';
  app.className='s3';app.innerHTML=h;if(aperto)apri(aperto,1)}
function ptx(){var f=K.fatte(),n=A.PART.length;return f===0?T('5 cose da fare','5 things to do'):f>=n?T('Tutto fatto, buon viaggio','All done, safe travels'):T(f+' di '+n+' fatte',f+' of '+n+' done')}
function apri(id){var s=S()[id];if(!s)return;aperto=id;var sh=d.getElementById('sh');d.getElementById('sh-t').textContent=s[0];d.getElementById('sh-b').innerHTML=s[1]();d.getElementById('sh-b').scrollTop=0;
  sh.setAttribute('aria-modal','true');sh.classList.add('on');d.getElementById('bd').classList.add('on');d.body.style.overflow='hidden'}
function chiudi(){aperto=null;var sh=d.getElementById('sh');if(!sh)return;sh.setAttribute('aria-modal','false');sh.classList.remove('on');d.getElementById('bd').classList.remove('on');d.body.style.overflow='';visti++;if(visti>=2)A.teaser()}
app.addEventListener('click',function(e){var b=e.target.closest('[data-s]');if(b){apri(b.getAttribute('data-s'));return}if(e.target.id==='sh-x'||e.target.id==='bd')chiudi()});
d.addEventListener('keydown',function(e){if(e.key==='Escape'&&aperto&&!d.getElementById('g-lb'))chiudi()});
addEventListener('guida:ck',function(){var p=d.getElementById('pt');if(p){p.textContent=ptx();p.nextElementSibling.style.setProperty('--p',K.fatte()/A.PART.length)}});
function go(){de.classList.add('is-in')}
render();A.on(render);
if(de.classList.contains('u3d'))addEventListener('umbra:intro-end',go);else requestAnimationFrame(function(){requestAnimationFrame(go)});setTimeout(go,15000);
})();
