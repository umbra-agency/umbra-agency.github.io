/* La giuria: scheda, codice con i voti, tavolo dell'oste e buste. I voti viaggiano nel codice, non su un server. */
(function(){
var d=document,$=function(i){return d.getElementById(i)},B=d.body,KH='bg27h',KG='bg27g',WA='393299167230';
var LS={g:function(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},s:function(k,v){try{if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var CR=[['Com’è fuori','La forma, la glassa, la frutta che si vede.'],['Il profumo','Appena tagliato: cioccolato, miele, pepe.'],['Al morso','Morbido o duro, e la frutta secca.'],['L’equilibrio','Il dolce e il pepe vanno d’accordo?']];
var GU=['pepe','miele','cioccolato','frutta secca','canditi'],PA=['poco','così così','buono','molto buono','come a casa'];
var MA='<svg viewBox="0 0 60 76" aria-hidden="true"><path d="M30 3C44 18 53 32 53 47 53 63 43 73 30 73S7 63 7 47C7 32 16 18 30 3Z"/><path d="M30 14c-3 16-3 34 0 50M20 26c-4 12-4 24-1 34M40 26c4 12 4 24 1 34"/></svg>';
var POS=['Primo','Secondo','Terzo'];
function vg(n){return (Math.round(n*10)/10).toFixed(1).replace('.',',').replace(',0','')}
function base(){return /^http/.test(location.protocol)&&!/^(127|localhost)/.test(location.hostname)?location.origin+location.pathname:'https://umbra-agency.github.io/lead/barbino-giuria/'}

/* i voti in tre lettere per pampepato: quattro punti da 1 a 5 e il sapore che resta */
function cod(v){return v.map(function(x){return ('0'+(((x[0]*6+x[1])*6+x[2])*6+x[3]).toString(36)).slice(-2)+(x[4]||0)}).join('')}
function dec(s){if(!s||s.length%3)return null;var o=[];for(var i=0;i<s.length;i+=3){var n=parseInt(s.substr(i,2),36),g=+s.charAt(i+2);if(isNaN(n)||n>1295||isNaN(g)||g>5)return null;o.push([Math.floor(n/216),Math.floor(n/36)%6,Math.floor(n/6)%6,n%6,g])}return o}

/* dati di prova */
function prova(){var r=(function(s){return function(){s=(s*16807+11)%2147483647;return s/2147483647}})(23),f=[3.1,4.55,3.5,2.7,3.9,4.2,3.3];
  return {prova:1,n:7,nomi:['Fratelli Conti','Nonna Ines','Marta','Il sor Gino','Zia Franca','Piero e Lucia','Rosanna'],dec:0,voti:['Paola','Fabrizio','Elena','Sergio'].map(function(n,i){return{n:n,id:'p'+i,v:f.map(function(m,q){return [0,1,2,3].map(function(){return Math.max(1,Math.min(5,Math.round(m+(r()-.5)*1.9)))}).concat([1+(q*2+(r()<.6?0:1+Math.floor(r()*4)))%5])})}})}}
var S=LS.g(KH);if(!S||!S.voti||!S.n)S=prova();
function salva(){LS.s(KH,S)}

/* ——— classifica: media, poi i cinque, poi il morso; se è ancora pari decide l'oste ——— */
function conta(){var r=[];for(var i=0;i<S.n;i++){var t=0,k=0,c=0,mo=0,g=[0,0,0,0,0];S.voti.forEach(function(v){var x=v.v[i];if(!x||!x[0])return;k++;for(var j=0;j<4;j++){t+=x[j];if(x[j]===5)c++}mo+=x[2];if(x[4])g[x[4]-1]++});r.push({n:i+1,nome:(S.nomi[i]||'').trim(),m:k?t/k:0,k:k,c:c,mo:k?mo/k:0,g:g})}
  return r.sort(function(a,b){return b.m-a.m||b.c-a.c||b.mo-a.mo||(b.n===S.dec)-(a.n===S.dec)||a.n-b.n})}
function pari(a,b){return a&&b&&a.k&&b.k&&Math.abs(a.m-b.m)<1e-9&&a.c===b.c&&Math.abs(a.mo-b.mo)<1e-9}
function resta(x){var m=Math.max.apply(0,x.g);if(!m)return '';return 'In bocca resta '+{pepe:'il pepe',miele:'il miele',cioccolato:'il cioccolato','frutta secca':'la frutta secca',canditi:'il candito'}[GU[x.g.indexOf(m)]]+'.'}

function qr(el,t,l){var q=qrcode(0,l||'M');q.addData(t);q.make();var n=q.getModuleCount(),p='';for(var r=0;r<n;r++)for(var c=0;c<n;c++)if(q.isDark(r,c)){var e=c;while(e<n&&q.isDark(r,e))e++;p+='M'+c+' '+r+'h'+(e-c)+'v1h-'+(e-c)+'z';c=e}
  el.innerHTML='<svg viewBox="0 0 '+n+' '+n+'" shape-rendering="crispEdges" aria-hidden="true"><path d="'+p+'" fill="#0F2A21"/></svg>'}

/* ————————————————— tavolo dell'oste ————————————————— */
function tavolo(tutto){
  $('prova').hidden=!S.prova;$('prova').style.display=S.prova?'':'none';$('qn').textContent=S.n;$('qm').disabled=S.n<=2;$('qp').disabled=S.n>=24;
  if(tutto!==false){var h='';for(var i=0;i<S.n;i++)h+='<li><b>'+(i+1)+'</b><input data-i="'+i+'" maxlength="26" autocomplete="off" aria-label="Chi ha portato il numero '+(i+1)+'" placeholder="Di chi è?" value="'+esc(S.nomi[i]||'')+'"></li>';$('nm').innerHTML=h}
  qr($('qr1'),base()+'#g='+S.n);
  $('gi').innerHTML=S.voti.map(function(v,i){return '<li><span>'+esc(v.n)+'</span><button type="button" data-x="'+i+'" aria-label="Togli il voto di '+esc(v.n)+'">×</button></li>'}).join('');
  $('gn').textContent=S.voti.length?S.voti.length===1?'Una scheda arrivata.':S.voti.length+' schede arrivate.':'Ancora nessuna. La prima compare qui.';
  var c=conta(),ok=c.filter(function(x){return x.k}).length>=1;$('b3').disabled=!ok;
  $('cla').innerHTML=c.map(function(x){return '<li><b>'+x.n+'</b><span>'+esc(x.nome||'senza nome')+'</span><i>'+(x.k?vg(x.m)+' su 20':'—')+'</i></li>'}).join('');
  var p=$('pari');if(pari(c[0],c[1])){var e=c.filter(function(x){return pari(x,c[0])||x===c[0]});p.hidden=false;p.innerHTML='<span>Sono pari il '+e.map(function(x){return x.n}).join(' e il ')+'. Decide l’oste: chi vince?</span><div class="btns">'+e.map(function(x){return '<button class="btn '+(S.dec===x.n?'lav':'out')+'" type="button" data-dec="'+x.n+'">Il '+x.n+'</button>'}).join('')+'</div>'}else p.hidden=true;
}
/* al primo voto vero spariscono i dati di prova; i nomi già scritti dall'oste restano */
function vero(n){if(!S.prova)return;var P=prova().nomi;S={n:S.mio?S.n:n,nomi:S.nomi.map(function(x,i){return S.mio&&x!==P[i]?x:''}),voti:[],dec:0}}
$('nm').addEventListener('input',function(e){var i=e.target.dataset.i;if(i==null)return;S.nomi[i]=e.target.value;if(S.prova)S.mio=1;salva();tavolo(false)});
$('qm').onclick=function(){S.n--;if(S.prova)S.mio=1;salva();tavolo()};$('qp').onclick=function(){S.n++;if(S.prova)S.mio=1;salva();tavolo()};
$('zero').onclick=function(){S={n:7,nomi:[],voti:[],dec:0};salva();tavolo();$('nm').querySelector('input').focus()};
$('gi').addEventListener('click',function(e){var b=e.target.closest('[data-x]');if(!b)return;S.voti.splice(+b.dataset.x,1);salva();tavolo(false)});
$('pari').addEventListener('click',function(e){var b=e.target.closest('[data-dec]');if(!b)return;S.dec=+b.dataset.dec;salva();tavolo(false)});
$('cond').onclick=function(){var t='La scheda per la giuria del pampepato. Si apre e si vota: '+base()+'#g='+S.n;if(navigator.share)navigator.share({text:t}).catch(function(){});else open('https://wa.me/?text='+encodeURIComponent(t),'_blank','noopener')};
$('qui').onclick=function(){scheda(S.n,1,1)};$('b1').onclick=function(){scheda(S.n,1,1)};$('b2').onclick=$('b3').onclick=function(){buste()};

/* ————————————————— la scheda ————————————————— */
var G=null,P3=null,tm=0;
function vuoti(n){var o=[];for(var i=0;i<n;i++)o.push([0,0,0,0,0]);return o}
function scheda(n,qui,nuova){n=Math.max(1,Math.min(24,n||7));var g=nuova?null:LS.g(KG);
  if(!g||g.qui)g={n:n,nome:'',id:Math.random().toString(36).slice(2,6),v:vuoti(n),i:0,k:0};while(g.v.length<n)g.v.push([0,0,0,0,0]);g.n=n;g.qui=qui?1:0;G=g;B.dataset.v='scheda';scrollTo(0,0);
  if(!P3&&window.TRE)P3=TRE.pampepato($('pp'));
  if(G.i>=G.n)chiusura();else passo(true)}
function tieni(){if(!G.qui)LS.s(KG,G)}
function passo(salto){clearTimeout(tm);var x=G.v[G.i],k=G.k;$('sk').classList.remove('fine');$('sq').textContent=(G.i+1)+' di '+G.n;$('ind').textContent=G.i||G.k?'Indietro':'Esci';$('sal').style.visibility='';
  var h='';for(var i=0;i<G.n;i++)h+='<i class="'+(i===G.i?'o':G.v[i][0]?'f':'')+'"></i>';$('pal').innerHTML=h;$('nf').innerHTML='numero<b>'+(G.i+1)+'</b>';
  if(k<4){$('dm').innerHTML='<h2>'+CR[k][0]+'</h2><p id="cs">'+CR[k][1]+'</p><div class="ma" role="group" aria-label="'+CR[k][0]+', da una a cinque mandorle">'+[1,2,3,4,5].map(function(q){return '<button type="button" data-q="'+q+'" class="'+(x[k]>=q?'s':'')+'" aria-label="'+q+' su 5, '+PA[q-1]+'">'+MA+'</button>'}).join('')+'</div><div class="es"><span>poco</span><span>come a casa</span></div>'}
  else $('dm').innerHTML='<h2>Cosa resta in bocca?</h2><p>Una cosa sola, la prima che senti.</p><div class="gu">'+GU.map(function(g,q){return '<button type="button" data-g="'+(q+1)+'" aria-pressed="'+(x[4]===q+1)+'">'+g+'</button>'}).join('')+'</div>';
  if(P3)P3.vai(G.i+1,k,salto)}
$('dm').addEventListener('click',function(e){var b=e.target.closest('button');if(!b||tm&&b.dataset.b)return;var x=G.v[G.i];
  if(b.dataset.q){var q=+b.dataset.q;x[G.k]=q;[].forEach.call($('dm').querySelectorAll('.ma button'),function(z){z.className=+z.dataset.q<=q?'s':''});$('cs').textContent=q+' su 5: '+PA[q-1]+'.'}
  else if(b.dataset.g){x[4]=+b.dataset.g;[].forEach.call($('dm').querySelectorAll('.gu button'),function(z){z.setAttribute('aria-pressed',z===b)})}else return;
  tieni();clearTimeout(tm);tm=setTimeout(avanti,U.reduce?250:620)});
function avanti(){tm=0;if(G.k<4)G.k++;else{G.k=0;G.i++}if(G.rip){if(G.k===0){G.rip=0;G.i=G.n}}tieni();if(G.i>=G.n)chiusura();else passo()}
$('ind').onclick=function(){clearTimeout(tm);if($('sk').classList.contains('fine')){G.i=G.n-1;G.k=4;passo(true);return}if(G.k)G.k--;else if(G.i){G.i--;G.k=4}else{casa();return}passo(true)};
$('sal').onclick=function(){clearTimeout(tm);G.v[G.i]=[0,0,0,0,0];G.i++;G.k=0;tieni();if(G.i>=G.n)chiusura();else passo()};
function lista(){return '<ul class="ri">'+G.v.slice(0,G.n).map(function(x,i){return '<li><button type="button" data-r="'+i+'"><b>N. '+(i+1)+'</b><span>'+(x[0]?x[4]?GU[x[4]-1]:'':'non assaggiato')+'</span><b>'+(x[0]?x[0]+x[1]+x[2]+x[3]+' su 20':'—')+'</b></button></li>'}).join('')+'</ul>'}
function pieno(){return G.v.some(function(x){return x[0]&&x[3]})}
function chiusura(fatto){$('sk').classList.add('fine');$('sq').textContent='';$('sal').style.visibility='hidden';$('ind').textContent='Indietro';var f=$('fi');f.scrollTop=0;
  /* chi ha lasciato a metà un pampepato non lo falsa: si conta solo se è completo */
  G.v.forEach(function(x){if(!(x[0]&&x[1]&&x[2]&&x[3]))x[0]=x[1]=x[2]=x[3]=x[4]=0});tieni();
  if(!fatto){f.innerHTML='<div class="in"><h2>Fatto. Chi sei?</h2><p>Il nome serve solo all’oste, per sapere chi ha già votato.</p><input id="gnm" maxlength="18" autocomplete="given-name" placeholder="Il tuo nome" aria-label="Il tuo nome" value="'+esc(G.nome)+'"><button class="btn leg" type="button" id="gok">'+(G.qui?'Aggiungi il voto':'Chiudi la scheda')+'</button><p>I tuoi voti, se vuoi cambiarne uno:</p>'+lista()+'</div>';
    var n=$('gnm'),b=$('gok');function ag(){b.disabled=!n.value.trim()||!pieno()}n.oninput=function(){G.nome=n.value;tieni();ag()};ag();
    b.onclick=function(){G.nome=n.value.trim();tieni();if(G.qui){aggiungi({n:G.nome,id:G.id,v:G.v.slice(0,G.n)});arrivo(G.nome)}else chiusura(1)}}
  else{var u=base()+'#v='+encodeURIComponent(G.nome.replace(/~/g,''))+'~'+G.id+'~'+cod(G.v.slice(0,G.n));
    f.innerHTML='<div class="in"><h2>Fallo inquadrare all’oste.</h2><div class="qr" id="qr2" role="img" aria-label="Il codice con i tuoi voti"></div><p>Dentro ci sono i tuoi voti. Appena lo inquadra, sei nella giuria.</p><a class="btn out" target="_blank" rel="noopener" href="https://wa.me/'+WA+'?text='+encodeURIComponent('I voti di '+G.nome+' per il pampepato: '+u)+'">Oppure mandalo su WhatsApp</a><button class="lnk" type="button" id="gca" style="justify-self:center">Cambia un voto</button></div>';qr($('qr2'),u,'L');$('gca').onclick=function(){chiusura()}}}
$('fi').addEventListener('click',function(e){var b=e.target.closest('[data-r]');if(!b)return;G.i=+b.dataset.r;G.k=0;G.rip=1;passo(true)});

/* ————————————————— un voto arriva ————————————————— */
function aggiungi(v){if(S.prova&&!(G&&G.qui))vero(v.v.length);if(v.v.length>S.n)S.n=Math.min(24,v.v.length);var k=-1;S.voti.forEach(function(x,i){if(x.id===v.id)k=i});if(k>=0)S.voti[k]=v;else S.voti.push(v);salva()}
function arrivo(n){B.dataset.v='arrivo';$('ah').textContent=n?'Il voto di '+n+' c’è.':'Questo codice non è completo.';$('ap').textContent=n?(S.voti.length===1?'È la prima scheda.':'Le schede arrivate sono '+S.voti.length+'.'):'Fallo inquadrare un’altra volta, da più vicino.';tavolo()}
$('ab').onclick=function(){casa(1)};
function casa(t){B.dataset.v='casa';try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}tavolo();porta($('cu'),d.querySelector('.hero'));if(window.TRE)TRE.modo='casa';if(t)requestAnimationFrame(function(){$('tavolo').scrollIntoView()});else scrollTo(0,0)}

/* ————————————————— le buste ————————————————— */
var C3=window.TRE?TRE.cucchiara($('cu')):null,bu=null;
function porta(c,dove){if(c.parentNode!==dove)dove.insertBefore(c,dove.firstChild)}
function buste(){var c=conta().filter(function(x){return x.k});if(!c.length)return;B.dataset.v='buste';scrollTo(0,0);$('vb').classList.remove('finito','pronta');bu={c:c,i:Math.min(3,c.length)-1};porta($('cu'),$('bv'));if(window.TRE)TRE.modo='fine';if(C3)C3.incidi('',0);busta()}
function busta(){var x=bu.c[bu.i],p=bu.i;bu.f=0;$('bq').textContent=p?POS[p]+' posto':'La cucchiara va a…';$('eg').textContent=p+1;$('env').className='env';$('env').setAttribute('aria-label','Apri la busta del '+POS[p].toLowerCase()+' posto');$('e1').textContent=x.n;$('e2n').textContent='numero '+x.n;$('e2').textContent=x.nome||'Numero '+x.n;$('bd').textContent='';$('bn').textContent='Apri la busta';$('bn').style.visibility=''}
function tocca(){if(!bu)return;var x=bu.c[bu.i];if(bu.f===0){bu.f=1;$('env').classList.add('a');$('bn').style.visibility='hidden';var a=U.reduce?0:1;setTimeout(function(){if(!bu||bu.f!==1)return;$('env').classList.add('b');bu.f=2;if(!bu.i)$('vb').classList.add('pronta');setTimeout(function(){if(!bu||bu.f!==2)return;$('bd').textContent=vg(x.m)+' su 20. '+resta(x);if(bu.i){$('bn').textContent=bu.i===1?'L’ultima busta':'La seconda busta';$('bn').style.visibility='';bu.f=3}else setTimeout(vince,a*1500)},a*700)},a*1900)}
  else if(bu.f===3){bu.i--;busta()}}
$('env').onclick=tocca;$('bn').onclick=tocca;
function vince(){if(!bu||bu.v)return;bu.v=1;var x=bu.c[0],n=x.nome||'Numero '+x.n;$('vb').classList.add('finito');$('vh').textContent='Vince '+n+'.';$('vp').textContent='Numero '+x.n+', '+vg(x.m)+' su 20. '+resta(x);
  var al=[];for(var i=0;i<S.n;i++){var q=(S.nomi[i]||'').trim();if(q&&q!==x.nome)al.push(q)}al.sort(function(a,b){return a.localeCompare(b,'it')});$('vg').textContent=al.length?'Grazie a '+al.join(', ')+'.':'';if(C3){C3.spingi(.024);C3.attesa=700;C3.incidi(n,2300);C3.attesa=0}}
$('bx').onclick=function(){bu=null;if(C3)C3.incidi($('nome').value.trim(),0);casa(1)};
/* la foto da pubblicare, 1080 per 1350 */
$('im').onclick=function(){if(!C3||!bu)return;var b=this,x=bu.c[0],n=x.nome||'Numero '+x.n,c=d.createElement('canvas'),g=c.getContext('2d'),cv=$('cu');c.width=1080;c.height=1350;var gr=g.createRadialGradient(540,520,60,540,560,900);gr.addColorStop(0,'#2c6550');gr.addColorStop(.6,'#16382C');gr.addColorStop(1,'#0c231b');g.fillStyle=gr;g.fillRect(0,0,1080,1350);
  TRE.modo='foto';cv.style.cssText='width:1080px;height:1350px;max-width:none;max-height:none';C3.posa();C3.U3.render();g.drawImage(cv,0,0,cv.width,cv.height,0,0,1080,1350);cv.style.cssText='';TRE.modo='fine';C3.U3.render();
  g.textAlign='center';g.fillStyle='#E6BE8A';g.font='600 46px Mirza,Georgia,serif';g.fillText('Torneo della cucchiara di legno 2027',540,1100);g.fillStyle='#F3EFE2';var f=132;g.font='700 '+f+'px Mirza,Georgia,serif';while(g.measureText(n).width>960&&f>50){f-=4;g.font='700 '+f+'px Mirza,Georgia,serif'}g.fillText(n,540,1206);g.font='400 40px Mirza,Georgia,serif';g.fillStyle='#C9D3C6';g.fillText('Barbino vini e liquori, Terni',540,1284);
  c.toBlob(function(bl){var fi=null;try{fi=new File([bl],'cucchiara-2027.png',{type:'image/png'})}catch(e){}if(fi&&navigator.canShare&&navigator.canShare({files:[fi]}))navigator.share({files:[fi]}).catch(function(){});else{var a=d.createElement('a');a.href=URL.createObjectURL(bl);a.download='cucchiara-2027.png';d.body.appendChild(a);a.click();a.remove();var o=b.textContent;b.textContent='Salvata';setTimeout(function(){b.textContent=o},1600)}window.__foto=c},'image/png')};

/* il nome di prova sulla cucchiara */
var nt=0;$('nome').addEventListener('input',function(){clearTimeout(nt);var v=this.value.trim();nt=setTimeout(function(){if(C3)C3.incidi(v,Math.min(1500,380+v.length*90))},380)});
function prima(){if(C3&&B.dataset.v==='casa'){C3.attesa=500;C3.incidi($('nome').value.trim(),1900);C3.attesa=0}}
(d.fonts&&d.fonts.load?d.fonts.load('700 40px Mirza'):Promise.resolve()).then(function(){if(d.documentElement.classList.contains('u3d'))addEventListener('umbra:intro-end',prima);else prima()},prima);

/* le strade: #g=7 scheda della giuria, #v=… un voto inquadrato */
function strada(){var h=location.hash;if(/^#g=/.test(h))scheda(parseInt(h.slice(3),10));else if(/^#v=/.test(h)){var p=h.slice(3).split('~'),n='',v=dec(p[2]);try{n=decodeURIComponent(p[0]||'')}catch(e){}if(v&&n){G=null;aggiungi({n:n.slice(0,18),id:p[1],v:v});arrivo(n.slice(0,18))}else arrivo('');try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}}
addEventListener('hashchange',strada);tavolo();strada();
window.__bg={S:function(){return S},conta:conta,cod:cod,dec:dec,scheda:scheda,buste:buste,tocca:tocca,vince:vince,ultima:function(){buste();if(bu){bu.i=0;busta()}},P:function(){return P3},C:C3,G:function(){return G},casa:casa};
})();
