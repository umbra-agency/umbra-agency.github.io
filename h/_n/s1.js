/* stile 1 · «Racconto» */
(function(){'use strict';
var A=window.GUIDA,G=A.G,K=A.K,T=A.T,t=A.t,esc=A.esc,d=document,de=d.documentElement,app=d.getElementById('app');
d.body.classList.add('p-'+G.pal);
function sec(id,html){return '<section class="sec" id="'+id+'">'+html+'</section>'}
function plate(i){return G.foto[i]?'<figure class="plate g-ph" data-foto>'+A.im(i,'',G.nome)+'</figure>':''}
function ini(){return G.nome.replace(/^(B&B|BnB|Il|La|Le|I|Lo|L'|Agriturismo|Masseria|Villa|Casa|Tenuta|Trulli|Trullo|Dimora|Palazzo)\s+/i,'').charAt(0).toUpperCase()}
function render(){
  var n=G.foto.length,w=G.nome.split(' '),h1=w.map(function(x,i){return '<span class="w" style="--i:'+i+'"><span>'+esc(x)+'</span></span>'}).join(' ');
  var tabs=[['benvenuti',T('Benvenuti','Welcome')],['arrivo',T('Arrivo','Arrival')],['casa',T('Casa','House')],['wifi','Wi-Fi'],['dintorni',T('Dintorni','Nearby')],['utili',T('Utili','Useful')],['partenza',T('Partenza','Departure')]];
  var h=A.rib()+
  '<header class="hero'+(n?'':' nofoto')+'" data-foto data-l="'+esc(ini())+'"><div class="hero-ph g-ph">'+(n?A.im(0,'',G.nome,1):'')+'</div>'+
  '<div class="hero-top"><span>'+esc(t(G.z.t))+'</span>'+A.lg()+'</div>'+
  '<div class="hero-tx"><h1'+(G.nome.length>22?' class="lungo"':'')+'>'+h1+'</h1><p class="hero-sub">'+T('La guida del vostro soggiorno a ','Your stay guide in ')+esc(G.comune)+'</p>'+
  '<div class="hero-or"><div><span>Check-in</span><b>'+(G.ci.es?A.es(G.ci.v):G.ci.v)+'</b></div><div><span>Check-out</span><b>'+(G.co.es?A.es(G.co.v,1):G.co.v)+'</b></div></div></div></header>'+
  '<nav class="tabs" aria-label="'+T('Capitoli','Chapters')+'">'+tabs.map(function(x){return '<a href="#'+x[0]+'">'+x[1]+'</a>'}).join('')+'</nav><main>'+
  sec('benvenuti','<p class="lead rv">'+esc(t(G.benv))+'</p><div class="rv">'+K.fatti()+K.chips()+'</div>')+plate(1)+
  sec('arrivo','<h2 class="rv">'+T("L'<i>arrivo</i>","The <i>arrival</i>")+'</h2><p class="when rv">Check-in '+K.ci()+'</p><div class="rv">'+K.arrivo()+'</div><h3 class="rv">'+T('Parcheggio','Parking')+'</h3><div class="rv">'+K.park()+'</div><p class="k-nota rv">'+K.doc()+'</p>')+
  sec('casa','<h2 class="rv">'+T('La <i>casa</i>','The <i>house</i>')+'</h2><p class="when rv">'+esc(t(G.cam))+' · '+esc(t(G.tipo))+'</p>'+(G.serv.length?'<div class="rv">'+K.serv()+'</div>':'')+
     (G.colaz?'<h3 class="rv">'+T('Colazione','Breakfast')+'</h3><div class="rv">'+K.colaz()+'</div>':'')+'<h3 class="rv">'+T('Regole della casa','House rules')+'</h3><div class="rv">'+K.regole()+'</div>')+
  '<section class="sec wifi" id="wifi"><h2 class="rv">Wi-Fi</h2><p class="when rv">'+T('Vale in tutta la casa','Works throughout the house')+'</p><div class="rv">'+K.wifi()+'</div></section>'+
  (n>=3?'<div class="strip" aria-label="'+T('Foto','Photos')+'">'+G.foto.map(function(p,i){return '<button type="button" class="g-ph" data-foto data-lb="'+i+'" aria-label="'+T('Apri la foto ','Open photo ')+(i+1)+'">'+A.im(i,'',G.nome+' '+(i+1))+'</button>'}).join('')+'</div>':plate(2))+
  sec('dintorni','<h2 class="rv">'+esc(t(G.z.t))+'</h2><p class="when rv">'+esc(t(G.z.sub))+'</p><p class="rv">'+esc(t(G.z.intro))+'</p><div class="rv">'+K.near()+'</div><div class="rv">'+K.bl()+'</div>')+
  sec('utili','<h2 class="rv">'+T('Cose <i>utili</i>','Good to <i>know</i>')+'</h2><p class="when rv">'+T('Da tenere a portata di mano','Keep these handy')+'</p><div class="rv">'+K.aiuto()+'</div><h3 class="rv">'+T('Rifiuti','Waste')+'</h3><div class="rv">'+K.rif()+'</div><h3 class="rv">'+T('Imposta di soggiorno','Tourist tax')+'</h3><div class="rv">'+K.tassa()+'</div>')+
  sec('partenza','<h2 class="rv">'+T('La <i>partenza</i>','The <i>departure</i>')+'</h2><p class="when rv">Check-out '+K.co()+'</p><div class="rv">'+K.parte()+'</div><p class="fine rv">'+T('Grazie di essere stati nostri ospiti.','Thank you for staying with us.')+'</p>')+
  '</main><footer class="foot"><b>'+esc(G.nome)+'</b>'+esc(G.comune)+' ('+esc(G.prov)+') · CIN '+esc(G.cin)+
  '<p>'+T('Anteprima preparata da Umbra. ','Preview prepared by Umbra. ')+(G.foto.length?T(G.fonte==='registro'?'Foto dal registro regionale delle strutture ricettive, usate solo per questa anteprima. ':'Foto dal sito della struttura, usate solo per questa anteprima. ',G.fonte==='registro'?'Photos from the regional accommodation register, used for this preview only. ':'Photos from the property website, used for this preview only. '):'')+T('Informazioni sulla zona da fonti pubbliche.','Area information from public sources.')+'</p></footer>';
  app.className='s1';app.innerHTML=h;wire()}
var io;
function wire(){
  if(io)io.disconnect();io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
  app.querySelectorAll('.rv').forEach(function(e){io.observe(e)});
  app.querySelectorAll('.tabs a').forEach(function(a){a.addEventListener('click',function(ev){ev.preventDefault();var e=d.getElementById(a.getAttribute('href').slice(1));if(e)scrollTo({top:e.getBoundingClientRect().top+scrollY-46,behavior:'smooth'})})});
  tick()}
var ras=0;function tick(){ras=0;var y=scrollY,vh=innerHeight,hero=app.querySelector('.hero');if(hero&&y<vh*1.2)hero.style.setProperty('--sy',y.toFixed(0));
  app.querySelectorAll('.plate').forEach(function(p){var r=p.getBoundingClientRect();if(r.bottom<-50||r.top>vh+50)return;var c=1-Math.min(1,Math.max(0,(vh-r.top)/(vh*.62)));p.style.setProperty('--c',c.toFixed(3))});
  var cur='',ids=['benvenuti','arrivo','casa','wifi','dintorni','utili','partenza'];ids.forEach(function(id){var e=d.getElementById(id);if(e&&e.getBoundingClientRect().top<vh*.4)cur=id});
  app.querySelectorAll('.tabs a').forEach(function(a){var on=a.getAttribute('href')==='#'+cur;if(on!==a.classList.contains('on')){a.classList.toggle('on',on);if(on&&a.parentNode.scrollWidth>a.parentNode.clientWidth)a.parentNode.scrollTo({left:a.offsetLeft-60,behavior:'smooth'})}})}
addEventListener('scroll',function(){if(!ras)ras=requestAnimationFrame(tick)},{passive:true});addEventListener('resize',function(){if(!ras)ras=requestAnimationFrame(tick)});
function go(){de.classList.add('is-in')}
render();A.on(function(){var y=scrollY;render();scrollTo(0,y)});
if(de.classList.contains('u3d'))addEventListener('umbra:intro-end',go);else requestAnimationFrame(function(){requestAnimationFrame(go)});setTimeout(go,15000);
})();
