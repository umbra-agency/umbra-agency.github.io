/* stile 2 · «Domande» */
(function(){'use strict';
var A=window.GUIDA,G=A.G,K=A.K,T=A.T,t=A.t,esc=A.esc,d=document,de=d.documentElement,app=d.getElementById('app');
d.body.classList.add('p-'+G.pal);A.tzms=30000;
var fatte=['arr'],th,primo=true,tocchi=0;
function Q(){var q=[['arr',T('A che ora possiamo arrivare?','What time can we arrive?')],['wifi',T('Qual è la password del Wi-Fi?',"What's the Wi-Fi password?")],['dove',T('Come arriviamo?','How do we get there?')],['park',T('Dove parcheggiamo?','Where do we park?')],['casa',T('Cosa troviamo in casa?',"What's in the house?")]];
  if(G.colaz)q.push(['colaz',T('E la colazione?','What about breakfast?')]);
  q.push(['zona',T('Cosa c\'è da vedere?','What is there to see?')],['regole',T('Ci sono regole?','Any house rules?')],['aiuto',T('E se serve aiuto?','What if we need help?')],['parte',T('Cosa facciamo prima di partire?','What do we do before leaving?')]);return q}
function m(html,c){return '<div class="m h '+(c||'')+'">'+html+'</div>'}
function foto(a){a=a.filter(function(i){return G.foto[i]});if(!a.length)return '';return '<div class="m h f n'+a.length+'">'+a.map(function(i){return '<button type="button" class="g-ph" data-foto data-lb="'+i+'" aria-label="'+T('Apri la foto','Open photo')+'">'+A.im(i,'',G.nome)+'</button>'}).join('')+'</div>'}
function R(id){
  if(id==='arr')return [m('<div class="or2"><div><span>Check-in</span><b>'+(G.ci.es?A.es(K.hci(),1):K.hci())+'</b></div><div><span>Check-out</span><b>'+(G.co.es?A.es(G.co.v,1):G.co.v)+'</b></div></div>'+T('Vi aspettiamo '+K.ci()+'. Il giorno della partenza la camera va lasciata '+K.co()+'.','We expect you '+K.ci()+'. On departure day please leave the room '+K.co()+'.'),'w'),m('<p>'+K.doc()+'</p>')];
  if(id==='wifi')return [m(T('Eccola. Vale in tutta la casa.','Here it is. It works throughout the house.')),m(K.wifi(),'wf')];
  if(id==='dove')return [m('<address class="k-ind">'+K.ind()+'</address>'+K.maps(),'w'),m(K.how(),'w')];
  if(id==='park')return [m(K.park(),'w')];
  if(id==='casa')return [m('<h4>'+esc(t(G.cam))+' · '+esc(t(G.tipo))+'</h4>'+K.fatti().replace(/<div><dt>[^<]*<\/dt><dd>[^<]*·[^<]*<\/dd><\/div>/,'')+K.chips(),'w'),G.serv.length?m('<h4>'+T('In camera','In the room')+'</h4>'+K.serv(),'w'):'',foto([1,2,3])];
  if(id==='colaz')return [m(K.colaz())];
  if(id==='zona')return [m('<h4>'+esc(t(G.z.t))+'</h4><p>'+esc(t(G.z.intro))+'</p>','w'),m(K.near(6),'w'),G.z.bl.length?m(K.bl(),'w'):''];
  if(id==='regole')return [m(K.regole(),'w'),m(K.tassa())];
  if(id==='aiuto')return [m(K.aiuto(),'w'),m(K.rif())];
  if(id==='parte')return [m(T('Check-out '+K.co()+'. Prima di chiudere la porta:','Check-out '+K.co()+'. Before you close the door:')+K.parte(),'w'),m(T('Grazie di essere stati nostri ospiti.','Thank you for staying with us.'))];
  return []}
function dom(html){var x=d.createElement('div');x.innerHTML=html;return [].slice.call(x.children)}
function chiedi(id,subito){var q=Q().filter(function(x){return x[0]===id})[0];if(!q)return;
  var ex=th.querySelector('[data-q="'+id+'"]');if(ex){th.scrollTo({top:ex.offsetTop-10});return}
  if(fatte.indexOf(id)<0)fatte.push(id);
  var g=d.createElement('div');g.className='m g';g.setAttribute('data-q',id);g.textContent=q[1];th.appendChild(g);
  var parts=dom(R(id).join(''));
  if(subito){parts.forEach(function(p){p.style.animation='none';th.appendChild(p)});g.style.animation='none';return}
  var ty=d.createElement('div');ty.className='ty';ty.innerHTML='<i></i><i></i><i></i>';th.appendChild(ty);
  requestAnimationFrame(function(){th.scrollTo({top:g.offsetTop-10})});
  setTimeout(function(){ty.remove();parts.forEach(function(p,i){p.style.animationDelay=(i*130)+'ms';th.appendChild(p)});th.scrollTo({top:g.offsetTop-10})},620);dock()}
function dock(){var q=Q(),h=q.map(function(x){return '<button type="button" class="q'+(fatte.indexOf(x[0])>=0?' fatta':'')+'" data-ask="'+x[0]+'">'+x[1]+'</button>'}).join('');
  app.querySelector('.qs').innerHTML=h}
function render(){
  var n=G.foto.length;
  app.className='s2';
  app.innerHTML=A.rib()+'<header class="bar"><div class="av'+(n?' g-ph':'')+'" data-foto>'+(n?A.im(0,'',G.nome,1):esc(G.nome.replace(/^(B&B|Il|La|Le|I|Lo)\s+/i,'').charAt(0)))+'</div><div class="bar-t"><b>'+esc(G.nome)+'</b><span>'+T('Risponde subito, a ogni ora','Answers right away, at any hour')+'</span></div>'+A.lg()+'</header>'+
   '<main class="th" id="th" aria-live="polite"></main><footer class="dock"><p>'+T('Toccate una domanda','Tap a question')+'</p><div class="qs"></div></footer>';
  th=d.getElementById('th');
  th.innerHTML='<div class="day">'+esc(G.comune)+' · '+esc(t(G.z.t))+'</div>'+m(T('Benvenuti! Qui '+esc(G.nome)+' risponde subito, a qualsiasi ora: toccate una domanda qui sotto.','Welcome! Here '+esc(G.nome)+' answers right away, at any hour: tap a question below.'))+foto([0,1,2])+
    (G.benvHost?m('<p class="clamp">'+esc(t(G.benv))+'</p>'+(A.lang()==='it'&&G.benv[0].length>230?'<button type="button" class="piu">'+T('Leggi tutto','Read more')+'</button>':'')):'');
  var f=fatte.slice();f.forEach(function(id){chiedi(id,true)});dock();
  if(primo){th.scrollTop=0}else{th.scrollTop=th.scrollHeight}}
app.addEventListener('click',function(e){var b=e.target.closest('[data-ask]');if(b){primo=false;chiedi(b.getAttribute('data-ask'));tocchi++;if(tocchi===2)setTimeout(A.teaser,5200);return}
  var p=e.target.closest('.piu');if(p){p.previousElementSibling.classList.remove('clamp');p.remove()}});
render();A.on(function(){primo=false;render()});
})();
