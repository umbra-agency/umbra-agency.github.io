/* Osteria del Castello · cuore della bottega: prodotti, carrello che resta, riepilogo, messaggi.
   DEMO Umbra: assortimento e prezzi sono d'esempio, nessun pagamento, nessun dato inviato o salvato (solo il carrello, sul telefono di chi guarda). */
(function(){
var d=document,WA='393501614227',KEY='odc.carrello.v1',SPED=9.9,GRATIS=90;
var GG=['domenica','lunedì','martedì','mercoledì','giovedì','venerdì','sabato'],MM=['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'];
var CATS=[['tutti','Tutto'],['regali','Buoni regalo'],['serate','Posti alle serate'],['natale','Natale'],['dispensa','Dispensa'],['cantina','Cantina']];
var SH={e:'Arriva per email o su WhatsApp',s:'Ritiro in osteria o spedizione',r:'Solo ritiro in osteria'};
var P=[
{id:'buono-valore',c:'regali',ic:'buono',n:'Buono regalo a valore',k:'Si spende a tavola',ol:'Quanto vale',o:[{l:'50 €',pr:50},{l:'100 €',pr:100},{l:'150 €',pr:150}],sh:'e',d:'Un buono da spendere in osteria: un pranzo, una cena, una serata a tema. Arriva per email o su WhatsApp, pronto da stampare o da girare a chi volete.',x:['Vale dodici mesi','Si può usare in più volte','Due righe di dedica? Scrivetele nelle note']},
{id:'buono-cena',c:'regali',ic:'buono',n:'Buono «Una cena per due»',k:'Dall’antipasto al dolce',pr:90,sh:'e',d:'Due coperti e il percorso della casa, dall’antipasto al dolce, con acqua, caffè e il vino dell’osteria. Chi lo riceve sceglie la sera e prenota su WhatsApp.',x:['Vale dodici mesi','Si prenota con un messaggio']},
{id:'buono-serata',c:'regali',ic:'ticket',n:'Buono «Due posti a una serata»',k:'La serata la sceglie chi lo riceve',pr:80,sh:'e',d:'Due posti a una delle serate a tema dell’anno: bagna cauda, olio nuovo, blues sotto le stelle. Chi riceve il regalo guarda il calendario e sceglie.',x:['Vale per una serata a scelta','Se la serata costa di più, la differenza si paga in osteria']},
{id:'posto-natale',c:'serate',ic:'stella',n:'Pranzo di Natale, 25 dicembre',k:'Caparra a persona',pr:20,sh:'e',d:'Fermate il posto al pranzo di Natale: venerdì 25 dicembre dalle 12:30, sette portate, 50 € a persona con acqua, caffè e un quarto di vino. Qui si lascia la caparra, il resto si paga a tavola.',x:['Prezzo del pranzo: 50 € a persona','La caparra si scala dal conto','La conferma arriva su WhatsApp']},
{id:'posto-serata',c:'serate',ic:'ticket',n:'Un posto alla prossima serata',k:'Caparra a persona',ol:'Quale serata',o:[{l:'Bagna cauda',pr:15},{l:'Pranzo di Pasqua',pr:15}],sh:'e',d:'Le serate si riempiono in fretta: con la caparra il posto è vostro. Il resto si paga la sera stessa.',x:['La caparra si scala dal conto','Data e menù arrivano con la conferma']},
{id:'cesto-confine',c:'natale',ic:'cesto',n:'Cesto «Il Confine»',k:'Quattro cose buone',pr:45,sh:'s',d:'Un vasetto di sugo d’arrosto, uno di bagna cauda, l’olio nuovo da 25 cl e una bottiglia di rosso. Metà Piemonte, metà Liguria, in una cassetta sola.',x:['Con il biglietto scritto a mano','Si ritira in osteria o arriva a casa']},
{id:'cesto-tavolata',c:'natale',ic:'cesto',n:'Cesto «La Tavolata»',k:'Per una famiglia intera',pr:85,sh:'s',d:'Il panettone fatto in casa, due bottiglie, sugo d’arrosto, bagna cauda, olio nuovo e nocciole. Quello che serve per fare festa in sei.',x:['Con il biglietto scritto a mano','Per le aziende: scriveteci quanti ne servono']},
{id:'panettone',c:'natale',ic:'panettone',n:'Panettone fatto in casa',k:'750 g',pr:28,sh:'s',d:'Lo stesso che chiude il pranzo di Natale. In osteria arriva con la crema chantilly; a casa, con quello che piace a voi.',x:['Si prenota: ne facciamo pochi per volta']},
{id:'plin',c:'dispensa',ic:'plin',n:'Agnolotti del plin da cuocere a casa',k:'500 g · freschi',pr:16,sh:'r',d:'Chiusi a mano, con il pizzicotto. Tre minuti in acqua che bolle, poi burro e salvia oppure il nostro sugo d’arrosto.',x:['Bastano per tre o quattro persone','Freschi: si ritirano in osteria']},
{id:'sugo',c:'dispensa',ic:'vasetto',n:'Sugo d’arrosto',k:'Vasetto da 200 g',pr:9,sh:'s',d:'Il fondo dell’arrosto, quello che in osteria va sui plin. Si scalda e si versa: basta per quattro piatti.'},
{id:'bagna',c:'dispensa',ic:'bagna',n:'Bagna cauda pronta',k:'Vasetto da 200 g',pr:11,sh:'s',d:'Aglio, acciughe e olio, già cotti piano. Si scalda nel tegamino, si mettono le verdure intorno e si intinge tutti insieme.'},
{id:'panissa',c:'dispensa',ic:'panissa',n:'Panissa da friggere',k:'400 g · fresca',pr:6,sh:'r',d:'Farina di ceci già cotta e tagliata a bastoncini: a casa si frigge in due minuti.',x:['Fresca: si ritira in osteria']},
{id:'olio',c:'dispensa',ic:'olio',n:'Olio nuovo',k:'Bottiglia da 50 cl',pr:17,sh:'s',d:'L’extravergine della stagione, quello della cena dell’olio nuovo di novembre.'},
{id:'tre-vini',c:'cantina',ic:'vini',n:'Tre vini di confine',k:'Tre bottiglie da 75 cl',pr:42,sh:'s',d:'Un Ormeasco di Pornassio, un Pigato e un Dolcetto: due dal versante ligure, uno dal Piemonte. Le etichette le scegliamo con voi.'},
{id:'bottiglia',c:'cantina',ic:'vino',n:'Una bottiglia dalla carta',k:'75 cl',ol:'Quale vino',o:[{l:'Dolcetto',pr:12},{l:'Ormeasco di Pornassio',pr:14},{l:'Pigato',pr:15}],sh:'s',d:'I vini che versiamo a tavola, da portare a casa o da mettere sotto l’albero.'}
];
var byId={};P.forEach(function(p){byId[p.id]=p});

/* l'anno dell'osteria: le serate pubblicate nell'ultimo anno (x = mese d'esempio) */
var EX=' Il mese, qui, è un esempio.';
var ANNO=[
 {n:'Gennaio',ev:[{t:'Bagna cauda',x:1,w:'D’inverno.'+EX,d:'Il tegame al centro, le verdure intorno, e si intinge tutti insieme.'}]},
 {n:'Febbraio'},
 {n:'Marzo',ev:[{t:'Pranzo di Pasqua',p:'domenica 28 marzo',w:'Pasqua 2027 è domenica 28 marzo.',d:'Il pranzo della festa, con il menù scritto qui qualche settimana prima.'}]},
 {n:'Aprile'},{n:'Maggio'},
 {n:'Giugno',ev:[{t:'Serata ligure',x:1,w:'D’estate.'+EX,d:'Una cena dall’altra parte del confine: i piatti della Liguria, a un passo da qui.'}]},
 {n:'Luglio'},
 {n:'Agosto',ev:[{t:'Blues sotto le stelle',k:'San Lorenzo',p:'San Lorenzo, 10 agosto',w:'La notte di San Lorenzo, il 10 agosto.',d:'Si cena e si ascolta il blues, con un occhio al cielo.'},{t:'Ferragosto con tango dal vivo',k:'Ferragosto',p:'15 agosto',w:'Il 15 agosto.',d:'La tavolata di Ferragosto, con il tango suonato dal vivo.'}]},
 {n:'Settembre'},{n:'Ottobre'},
 {n:'Novembre',ev:[{t:'Cena dell’olio nuovo',w:'A novembre, quando arriva l’olio nuovo.',d:'Una cena costruita intorno all’olio appena franto.'}]},
 {n:'Dicembre',ev:[{t:'Pranzo di Natale',p:'venerdì 25 dicembre',w:'Venerdì 25 dicembre, dalle 12:30 alle 16.',d:'Sette portate, 50 € con acqua, caffè e un quarto di vino.',l:1}]}
];
/* il menù vero del pranzo di Natale (i titoli dei gruppi e le spiegazioni sono nostri) */
var NATALE=[
 {g:'Per cominciare',p:[{n:'Insalata russa'},{n:'Battuta di fassona e tartufo nero',q:'cos’è la fassona?',a:'La razza bovina piemontese: carne magra e tenera. Battuta vuol dire tagliata al coltello e servita cruda.'},{n:'Baccalà mantecato, panissa e pesto di sedano',q:'cos’è la panissa?',a:'Farina di ceci cotta come una polenta, poi tagliata e fritta. Viene dalla Liguria.'}]},
 {g:'I primi',p:[{n:'Agnolotti del plin con sugo d’arrosto',q:'cosa sono i plin?',a:'Agnolotti piccoli, chiusi con un pizzicotto: in piemontese, «plin».'},{n:'Risotto con crema di cipolle rosse, taleggio e nocciole'}]},
 {g:'Il secondo',p:[{n:'Arrosto della vena con patate fondant al fondo bruno di manzo'}]},
 {g:'Il dolce',p:[{n:'Panettone fatto in casa con crema chantilly'}]}
];

function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function eur(n){return (Math.round(n*100)%100?n.toFixed(2).replace('.',','):String(Math.round(n)))+' €'}
function giorno(x){return GG[x.getDay()]+' '+x.getDate()+' '+MM[x.getMonth()]}
function prossimi(n,da){var a=[],t=new Date();for(var i=da||0;i<n+(da||0);i++)a.push(giorno(new Date(t.getFullYear(),t.getMonth(),t.getDate()+i)));return a}
function wa(t){return 'https://wa.me/'+WA+'?text='+encodeURIComponent(t)}

/* icone al tratto: un solo disegno, ogni versione le veste a modo suo */
var IC={
buono:'<rect x="7" y="17" width="50" height="32" rx="4"/><path d="M23 17v32M23 17c-7-9-15-2-9 2 3 2 9-2 9-2Zm0 0c7-9 15-2 9 2-3 2-9-2-9-2ZM33 31h16M33 39h10"/>',
ticket:'<path d="M7 19h50v8a5 5 0 0 0 0 10v8H7v-8a5 5 0 0 0 0-10Z"/><path d="M41 22v20" stroke-dasharray="3 4"/><path d="m23 25 2.3 4.7 5.2.7-3.8 3.6.9 5.2-4.6-2.5-4.6 2.5.9-5.2-3.8-3.6 5.2-.7Z"/>',
stella:'<path d="m32 9 6 13.5 14.5 1.6-10.8 9.8 3 14.3L32 41l-12.7 7.2 3-14.3-10.8-9.8L26 22.5Z"/><path d="M32 49v8M22 57h20"/>',
cesto:'<path d="M10 30h44l-5 24H15Z"/><path d="M19 30a13 15 0 0 1 26 0M17 39h30M19 47h26M27 30v24M37 30v24"/><path d="M26 22v-8h5v6M40 24a4 4 0 0 1 6 2"/>',
panettone:'<path d="M17 31c-5-5-3-13 4-15 3-6 11-7 15-2 6-3 12 1 12 8 4 2 4 7 0 9Z"/><path d="M17 31h31l-3 23H20ZM26 31l1 23M32.500 31v23M39 31l-1 23M27 22h.1M36 20h.1M41 26h.1M31 26h.1"/>',
plin:'<path d="M5 24h14l4 7-4 7H5l-3-7ZM32 13h14l4 7-4 7H32l-3-7ZM33 37h14l4 7-4 7H33l-3-7Z"/><path d="M12 27v8M39 16v8M40 40v8M56 30h.1M22 50h.1"/>',
vasetto:'<path d="M21 9h22v7H21ZM20 16h24c3 3 5 6 5 11v23a5 5 0 0 1-5 5H20a5 5 0 0 1-5-5V27c0-5 2-8 5-11Z"/><path d="M21 31h22v14H21ZM26 38h12"/>',
bagna:'<path d="M9 27h46c0 11-9 18-23 18S9 38 9 27Z"/><path d="M22 44l-3 11h26l-3-11M30 55c-2-3 2-4 2-7 2 3 4 4 2 7M23 20c-2-3 2-5 0-8M32 20c-2-3 2-5 0-8M41 20c-2-3 2-5 0-8"/>',
panissa:'<path d="M6 32 36 15l5 9L11 41ZM18 47l30-17 5 9-30 17Z"/><path d="M46 12h.1M55 21h.1M8 52h.1"/>',
olio:'<path d="M26 6h9v9l6 7v31a3 3 0 0 1-3 3H23a3 3 0 0 1-3-3V22l6-7Z"/><path d="M26 11h9"/><ellipse cx="30.500" cy="38" rx="5" ry="7"/><path d="M30.500 31c3-5 7-5 9-4"/>',
vino:'<path d="M27 5h10v13c0 5 7 7 7 16v21a3 3 0 0 1-3 3H23a3 3 0 0 1-3-3V34c0-9 7-11 7-16Z"/><path d="M27 11h10M20 38h24v11H20Z"/>',
vini:'<path d="M9 16h6v8c0 3 4 5 4 10v19a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V34c0-5 4-7 4-10ZM29 8h6v10c0 4 5 6 5 12v23a2 2 0 0 1-2 2H26a2 2 0 0 1-2-2V30c0-6 5-8 5-12ZM49 16h6v8c0 3 4 5 4 10v19a2 2 0 0 1-2 2H47a2 2 0 0 1-2-2V34c0-5 4-7 4-10Z"/><path d="M5 39h14M24 37h16M45 39h14"/>'
};
function icon(k){return '<svg class="ic" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(IC[k]||IC.vasetto)+'</svg>'}

/* carrello: resta sul telefono (localStorage), e se il telefono non lo permette resta finché la pagina è aperta */
var mem=[],subs=[];
function load(){try{var v=JSON.parse(localStorage.getItem(KEY)||'null');if(Array.isArray(v))mem=v}catch(e){}
  mem=mem.filter(function(x){var p=x&&byId[x.id];return p&&x.q>0&&(!p.o||p.o[x.o|0])}).map(function(x){return{id:x.id,o:x.o|0,q:Math.min(20,x.q|0)}});return mem}
function save(){try{localStorage.setItem(KEY,JSON.stringify(mem))}catch(e){}subs.forEach(function(f){f()})}
function add(id,o,q){o=o|0;q=q||1;var f=mem.filter(function(x){return x.id===id&&x.o===o})[0];if(f)f.q=Math.min(20,f.q+q);else mem.push({id:id,o:o,q:q});save()}
function qty(i,dl){var x=mem[i];if(!x)return;x.q+=dl;if(x.q<1)mem.splice(i,1);else if(x.q>20)x.q=20;save()}
function rm(i){mem.splice(i,1);save()}
function clear(){mem=[];save()}
function lines(){return mem.map(function(x){var p=byId[x.id],o=p.o?p.o[x.o]:null,u=o?o.pr:p.pr;return{p:p,ol:o?o.l:'',q:x.q,unit:u,tot:u*x.q}})}
function count(){return mem.reduce(function(a,x){return a+x.q},0)}
function flags(){var L=lines();return{vuoto:!L.length,digit:L.length>0&&L.every(function(l){return l.p.sh==='e'}),ritiro:L.some(function(l){return l.p.sh==='r'})}}
function totals(mode){var L=lines(),sub=0,fis=0;L.forEach(function(l){sub+=l.tot;if(l.p.sh!=='e')fis+=l.tot});var sp=mode==='sped'&&fis>0?(fis>=GRATIS?0:SPED):0;return{sub:sub,sped:sp,tot:sub+sp,manca:Math.max(0,GRATIS-fis)}}
load();
try{addEventListener('storage',function(e){if(e.key===KEY){load();subs.forEach(function(f){f()})}})}catch(e){}

/* il messaggio dell'ordine, pulito, pronto per WhatsApp */
function ordine(st){var L=lines(),t=totals(st.mode),s='Buongiorno! Vorrei ordinare dalla bottega dell’Osteria del Castello:\n';
  L.forEach(function(l){s+='• '+l.q+' × '+l.p.n+(l.ol?' ('+l.ol+')':'')+': '+eur(l.tot)+'\n'});
  s+=st.mode==='sped'?'Spedizione a: '+[st.via,[st.cap,st.citta].filter(Boolean).join(' ')].filter(Boolean).join(', ')+' ('+(t.sped?eur(t.sped):'gratis')+')\n':st.mode==='ritiro'?'Ritiro in osteria: '+(st.quando||'da concordare')+'\n':'Buoni e conferme: su questo numero\n';
  s+='Totale: '+eur(t.tot)+'\nNome: '+(st.nome||'');if(st.note)s+='\nNote: '+st.note;return s}

/* riepilogo e cassa dimostrativa. flow 'steps' = un passo per volta; 'page' = tutto in una pagina */
function checkout(root,opt){
  opt=opt||{};var st={step:0,mode:'ritiro',nome:'',quando:'',via:'',cap:'',citta:'',note:'',done:null},NAMES=['Carrello','Consegna','Pagamento'];
  function hLines(){var L=lines();if(!L.length)return '<div class="co-empty">'+icon('cesto')+'<p>Il carrello è vuoto.</p><p class="co-sm">Quello che scegliete resta qui anche se chiudete la pagina.</p>'+(opt.shop?'<a class="btn" href="'+opt.shop+'"'+(opt.shop.charAt(0)==='#'?' data-close':'')+'>Andate in bottega</a>':'')+'</div>';
    return '<ul class="co-lines">'+L.map(function(l,i){return '<li><span class="co-ic">'+icon(l.p.ic)+'</span><div class="co-n"><b>'+esc(l.p.n)+'</b><small>'+(l.ol?esc(l.ol)+(l.ol.indexOf('€')<0?' · '+eur(l.unit):''):eur(l.unit))+'</small></div><div class="co-q"><button type="button" data-q="'+i+',-1" aria-label="Uno in meno: '+esc(l.p.n)+'">−</button><output>'+l.q+'</output><button type="button" data-q="'+i+',1" aria-label="Uno in più: '+esc(l.p.n)+'">+</button></div><b class="co-t">'+eur(l.tot)+'</b></li>'}).join('')+'</ul>'}
  function fix(){var f=flags();if(f.digit)st.mode='email';else{if(st.mode==='email'||(f.ritiro&&st.mode==='sped'))st.mode='ritiro'}return f}
  function hTot(){var t=totals(st.mode),f=flags();if(f.vuoto)return '';return '<dl class="co-tot"><div><dt>Subtotale</dt><dd>'+eur(t.sub)+'</dd></div><div><dt>'+(st.mode==='sped'?'Spedizione':st.mode==='ritiro'?'Ritiro in osteria':'Invio per email o WhatsApp')+'</dt><dd>'+(t.sped?eur(t.sped):'gratis')+'</dd></div><div class="co-big"><dt>Totale</dt><dd>'+eur(t.tot)+'</dd></div></dl>'+(st.mode==='sped'&&t.sped?'<p class="co-sm">Ancora '+eur(t.manca)+' e la spedizione è gratis.</p>':'')}
  function md(v,t,s,off){return '<label class="co-mode'+(off?' off':'')+'"><input type="radio" name="co-mode" value="'+v+'"'+(st.mode===v?' checked':'')+(off?' disabled':'')+'><span><b>'+t+'</b><small>'+s+'</small></span></label>'}
  function inp(k,l,ph,ac,extra){return '<label class="co-f'+(extra||'')+'"><span>'+l+'</span><input data-f="'+k+'" value="'+esc(st[k])+'" placeholder="'+ph+'" autocomplete="'+ac+'"></label>'}
  function hDeliv(){var f=fix(),h='';
    if(f.digit)h+='<p class="co-info">Buoni e posti non si spediscono: arrivano per email o su WhatsApp, pronti da stampare.</p>';
    else{h+='<div class="co-modes" role="radiogroup" aria-label="Come li volete ricevere">'+md('ritiro','Ritiro in osteria','Via Castello 2, Alto. Gratis.')+md('sped','Spedizione a casa',f.ritiro?'Non si può: nel carrello c’è un prodotto fresco, che si ritira in osteria.':'9,90 €, gratis sopra i 90 €. Corriere in 2-3 giorni.',f.ritiro)+'</div>';
      if(st.mode==='ritiro'){var gg=prossimi(6,1);if(!st.quando)st.quando=gg[0];h+='<label class="co-f"><span>Quando passate</span><select data-f="quando">'+gg.map(function(g){return '<option'+(g===st.quando?' selected':'')+'>'+g+'</option>'}).join('')+'</select></label>'}
      else h+=inp('via','Via e numero','Via Roma 1','street-address')+'<div class="co-2">'+inp('cap','CAP','17031','postal-code')+inp('citta','Città','Albenga','address-level2')+'</div>'}
    h+=inp('nome','A che nome','Nome e cognome','name')+'<label class="co-f"><span>Note</span><textarea data-f="note" placeholder="Una dedica per il buono, un’allergia, un orario…">'+esc(st.note)+'</textarea></label>';return h}
  function hPay(){return '<div class="co-card" aria-hidden="true"><i></i><b>•••• •••• •••• ••••</b><span>Nome sulla carta</span><span>MM/AA</span></div><p class="co-info"><b>Cassa dimostrativa.</b> Qui si collega il pagamento con carta, quando il sito è vostro. In questa prova non si paga, non parte nessun ordine e i dati che scrivete non vengono salvati né inviati.</p>'}
  function ok(){return st.nome.trim().length>1&&(st.mode!=='sped'||(st.via.trim()&&st.citta.trim()))}
  function hActs(){var dis=ok()?'':' disabled';return '<div class="co-acts"><button type="button" class="btn" data-go="done"'+dis+'>Concludete l’ordine di prova</button><a class="btn ghost'+(ok()?'':' is-off')+'" data-wa target="_blank" rel="noopener" href="'+wa(ordine(st))+'">Mandatelo su WhatsApp</a></div><p class="co-sm" data-hint>'+(ok()?'Il tasto WhatsApp funziona davvero: apre la chat dell’osteria con l’ordine già scritto.':'Scrivete il nome'+(st.mode==='sped'?' e l’indirizzo':'')+' per andare avanti.')+'</p>'}
  function hDone(){var o=st.done;return '<div class="co-done"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="28"/><path d="m20 33 8 8 16-18"/></svg><h3>Ordine di prova n. '+o.n+'</h3><p>'+esc(o.nome)+', in un sito vero adesso vi arriverebbe l’email di conferma, e in osteria suonerebbe il telefono con il vostro ordine.</p><pre class="co-msg">'+esc(o.txt)+'</pre><p class="co-sm">Nessun pagamento, nessun dato salvato: il carrello è stato svuotato.</p><button type="button" class="btn" data-go="0">Tornate al carrello</button></div>'}
  function head(i){return opt.flow==='page'?'<h3 class="co-h"><i>'+(i+1)+'</i>'+NAMES[i]+'</h3>':''}
  function render(){var f=flags(),h='';
    if(st.done){root.innerHTML=hDone();return}
    if(opt.flow==='page'){h='<div class="co-main"><section>'+head(0)+hLines()+'</section>'+(f.vuoto?'':'<section>'+head(1)+hDeliv()+'</section><section>'+head(2)+hPay()+'</section>')+'</div>'+(f.vuoto?'':'<aside class="co-side"><div data-tot>'+hTot()+'</div><div data-acts>'+hActs()+'</div></aside>')}
    else{if(f.vuoto)st.step=0;
      h='<ol class="co-steps">'+NAMES.map(function(n,i){return '<li'+(i===st.step?' class="on" aria-current="step"':i<st.step?' class="ok"':'')+'><button type="button" data-go="'+i+'"'+(i>st.step||f.vuoto?' disabled':'')+'>'+n+'</button></li>'}).join('')+'</ol><div class="co-body">';
      if(st.step===0)h+=hLines();else if(st.step===1)h+=hDeliv();else h+='<pre class="co-msg">'+esc(ordine(st))+'</pre>'+hPay();
      h+='</div>'+(f.vuoto?'':'<div class="co-foot"><div data-tot>'+hTot()+'</div>'+(st.step===0?'<button type="button" class="btn" data-go="1">Scegliete la consegna</button>':st.step===1?'<div data-acts><button type="button" class="btn" data-go="2"'+(ok()?'':' disabled')+'>Andate al pagamento</button><p class="co-sm" data-hint>'+(ok()?'':'Scrivete il nome'+(st.mode==='sped'?' e l’indirizzo':'')+' per andare avanti.')+'</p></div>':'<div data-acts>'+hActs()+'</div>')+'</div>')}
    root.innerHTML=h;if(opt.onRender)opt.onRender(st)}
  function soft(){var t=root.querySelector('[data-tot]'),a=root.querySelector('[data-acts]');if(t)t.innerHTML=hTot();
    if(a){if(opt.flow==='page'||st.step===2)a.innerHTML=hActs();else{var b=a.querySelector('button'),hi=a.querySelector('[data-hint]');b.disabled=!ok();hi.textContent=ok()?'':'Scrivete il nome'+(st.mode==='sped'?' e l’indirizzo':'')+' per andare avanti.'}}}
  root.addEventListener('click',function(e){var b=e.target.closest('[data-q],[data-go],[data-wa]');if(!b)return;
    if(b.hasAttribute('data-wa')){if(!ok())e.preventDefault();return}
    if(b.hasAttribute('data-q')){var a=b.getAttribute('data-q').split(',');qty(+a[0],+a[1]);return}
    var g=b.getAttribute('data-go');
    if(g==='done'){if(!ok())return;st.done={n:'P-'+String(1000+Math.floor(Math.random()*9000)),nome:st.nome.trim(),txt:ordine(st)};st.nome=st.via=st.cap=st.citta=st.note='';st.step=0;clear();render();root.scrollTop=0;if(root.parentNode)root.parentNode.scrollTop=0;return}
    st.done=null;st.step=+g;render();root.scrollTop=0});
  root.addEventListener('input',function(e){var k=e.target.getAttribute('data-f');if(k){st[k]=e.target.value;soft()}});
  root.addEventListener('change',function(e){if(e.target.name==='co-mode'){st.mode=e.target.value;render()}});
  subs.push(function(){if(!st.done)render()});render();
  return{render:render,state:st,reset:function(){st.done=null;st.step=0;render()}}}

function tavolo(o){return 'Buongiorno! Vorrei prenotare un tavolo all’Osteria del Castello.\n• Giorno: '+o.g+'\n• Ora: '+o.h+'\n• Siamo in: '+o.n+'\n• Nome: '+o.nome+(o.note?'\n• Note: '+o.note:'')}
function serata(m,e,n,nome){var me=m.n.toLowerCase();return e?'Buongiorno! Vorrei un posto per «'+e.t+'» ('+(e.p||me)+').\n• Siamo in: '+n+'\n• Nome: '+nome:'Buongiorno! Avvisatemi quando esce la serata di '+me+'.\n• Nome: '+nome}
function natale(a,b,al,nome){return 'Buongiorno! Vorrei prenotare il pranzo di Natale (venerdì 25 dicembre, 12:30).\n• Adulti: '+a+(b?'\n• Bambini: '+b:'')+(al?'\n• Allergie o richieste: '+al:'')+'\n• Nome: '+nome}
function giorniA(){var t=new Date(),n=new Date(2026,11,25);return Math.round((n-new Date(t.getFullYear(),t.getMonth(),t.getDate()))/864e5)}

window.ODC={WA:WA,P:P,byId:byId,CATS:CATS,SH:SH,ANNO:ANNO,NATALE:NATALE,esc:esc,eur:eur,icon:icon,wa:wa,prossimi:prossimi,
  add:add,qty:qty,rm:rm,clear:clear,lines:lines,count:count,totals:totals,flags:flags,on:function(f){subs.push(f)},
  checkout:checkout,msg:{tavolo:tavolo,serata:serata,natale:natale,ordine:ordine},giorniA:giorniA,
  price:function(p){return p.o?'da '+eur(Math.min.apply(null,p.o.map(function(x){return x.pr}))):eur(p.pr)}};
})();

/* Osteria del Castello · V1 · interfaccia */
(function(){
var d=document,O=window.ODC,U=window.U,esc=O.esc,eur=O.eur,WAIT='Scrivete il nome: qui compare il messaggio, già scritto.';
function $(s,r){return (r||d).querySelector(s)}
function $$(s,r){return [].slice.call((r||d).querySelectorAll(s))}
function stp(el,min,max,v,on){var o=$('output',el),b=$$('button',el);function set(x){v=Math.max(min,Math.min(max,x));o.textContent=v;on(v)}b[0].onclick=function(){set(v-1)};b[1].onclick=function(){set(v+1)};on(v)}
function openD(x){if(x.open)return;x.classList.remove('bye');x.showModal()}
function closeD(x){if(!x.open)return;if(U.reduce){x.close();return}x.classList.add('bye');setTimeout(function(){x.classList.remove('bye');x.close()},250)}
d.addEventListener('click',function(e){var c=e.target.closest('[data-close]');if(c){var dl=c.closest('dialog');if(dl)closeD(dl)}else if(e.target.nodeName==='DIALOG')closeD(e.target)});
d.addEventListener('cancel',function(e){e.preventDefault();closeD(e.target)},true);
/* le ancore della stessa pagina scorrono, senza ricaricare */
var here=location.pathname.replace(/index\.html$/,'');
d.addEventListener('click',function(e){var a=e.target.closest('a[href*="#"]');if(!a||a.getAttribute('href').charAt(0)==='#')return;var u;try{u=new URL(a.href)}catch(x){return}
  if(u.pathname.replace(/index\.html$/,'')===here&&u.hash){var t=d.getElementById(u.hash.slice(1));if(t){e.preventDefault();U.scrollTo(t)}}});

/* carrello: un cassetto uguale in tutte le pagine */
var cart=d.createElement('dialog');cart.id='cart';cart.setAttribute('data-native','');cart.setAttribute('aria-label','Carrello');
cart.innerHTML='<div class="cart-h"><h2>Il carrello</h2><button type="button" class="dx" data-close aria-label="Chiudi il carrello">×</button></div><div id="co"></div>';
d.body.appendChild(cart);
var co=O.checkout($('#co'),{flow:'steps',shop:$('#scaffale')?'#scaffale':'bottega.html?nointro'});
var toast=d.createElement('div');toast.className='toast';toast.setAttribute('role','status');toast.innerHTML='<span></span><button type="button">Apri il carrello</button>';d.body.appendChild(toast);var tt;
function say(t){$('span',toast).textContent=t;toast.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('on')},3600)}
$('button',toast).onclick=function(){toast.classList.remove('on');openD(cart)};
$$('[data-cart]').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();co.reset();openD(cart)})});
var last=O.count();
function badges(){var n=O.count();$$('.badge').forEach(function(b){b.textContent=n;b.classList.toggle('on',n>0);if(n>last){b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')}});$$('[data-cart]').forEach(function(b){b.setAttribute('aria-label','Carrello: '+n+(n===1?' prodotto':' prodotti'))});last=n}
O.on(badges);badges();

/* HOME ------------------------------------------------------------ */
var sky=$('#sky');
if(sky){var sh=U.shader(sky,[
'uniform float u_s;uniform vec2 u_m;',
'float h1(float n){return fract(sin(n*127.1)*43758.5453);}',
'float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}',
'float rg(float x){return n1(x)*.55+n1(x*2.7+9.1)*.3+n1(x*6.3+2.7)*.15;}',
'float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}',
'void main(){vec2 uv=gl_FragCoord.xy/u_res;float a=u_res.x/u_res.y;vec2 p=vec2((uv.x-.5)*a,uv.y);float s=u_s;',
' float hy=a<1.?.60:.50;',
' vec3 top=mix(vec3(.085,.105,.145),vec3(.04,.05,.075),s),hor=mix(vec3(.66,.42,.20),vec3(.17,.18,.24),s);',
' vec3 col=mix(hor,top,smoothstep(hy-.06,hy+.42,uv.y));',
' vec2 sc=vec2(a<1.?.12:.2*a,hy-.01-s*.1);',
' col+=vec3(1.,.66,.2)*exp(-length((p-sc)*vec2(.9,1.8))*3.)*(.8-.65*s);',
' vec2 g=vec2(p.x,uv.y)*(a<1.?46.:74.);vec2 id=floor(g);float r=h2(id);',
' float st=step(.955,r)*smoothstep(.34,.0,length(fract(g)-.5-(vec2(h2(id+3.),h2(id+7.))-.5)*.6));',
' st*=.5+.5*sin(u_time*(.8+r*2.5)+r*60.);col+=st*smoothstep(hy+.10,hy+.34,uv.y)*(.5+.5*s);',
' for(int i=0;i<5;i++){float f=float(i),dd=f/4.;',
'  float x=p.x*(.9+f*.5)+f*17.3+u_m.x*(.012+.02*f);',
'  float y=hy-.03-dd*.25+rg(x)*(.19-.02*f)-s*.035*f;',
'  float m=smoothstep(y+.003,y-.003,uv.y);',
'  vec3 lc=mix(vec3(.40,.37,.40),vec3(.075,.092,.115),pow(dd,.75));',
'  lc=mix(lc,lc*vec3(.5,.56,.72),s*.7);',
'  lc+=vec3(.55,.30,.08)*(1.-dd)*.22*(1.-s)*smoothstep(y-.22,y,uv.y);',
'  float fg=n1(p.x*1.4+u_time*.025*(f+1.)+f*4.)*.6+.2;',
'  lc=mix(lc,vec3(.52,.50,.53)*(1.-.45*s),fg*(1.-smoothstep(y-.15-.03*f,y-.01,uv.y))*.5*(1.-dd*.75));',
'  col=mix(col,lc,m);}',
' col+=(h2(gl_FragCoord.xy+fract(u_time))-.5)*.02;gl_FragColor=vec4(col,1.);}'].join('\n'),{uniforms:{u_s:0,u_m:[0,0]},dpr:1.5});
  if(sh){U.onScroll(function(y){sh.set('u_s',U.clamp(y/(innerHeight*.9),0,1))});
    if(U.fine)addEventListener('pointermove',function(e){sh.set('u_m',[e.clientX/innerWidth-.5,e.clientY/innerHeight-.5])},{passive:true})}
  var col=$('.colle');if(col&&!U.reduce)U.onScroll(function(y){if(y<innerHeight)col.style.translate='0 '+(y*.06).toFixed(1)+'px'})}
var cd=$('#cd');if(cd){var gg=O.giorniA();cd.textContent=gg>1?'Al pranzo di Natale mancano '+gg+' giorni':gg===1?'Il pranzo di Natale è domani':gg===0?'Il pranzo di Natale è oggi':'Guardate le serate dell’anno'}
var vet=$('.vet');if(vet)vet.innerHTML=['panettone','buono-valore','plin','cesto-confine','tre-vini'].map(function(id){var p=O.byId[id];return '<a class="vc" href="bottega.html?nointro#p='+id+'"><span class="ph">'+O.icon(p.ic)+'</span><b>'+esc(p.n)+'</b><span>'+O.price(p)+'</span></a>'}).join('');

var bk=$('#bk');
if(bk){var days=O.prossimi(12,0),B={g:days[1],h:'20:00',n:2,nome:'',note:''},go=$('#bkgo'),sum=$('#bksum');
  function chips(box,arr,lab,key){box.innerHTML=arr.map(function(v,i){return '<button type="button" class="chip" aria-pressed="'+(B[key]===v)+'">'+lab(v,i)+'</button>'}).join('');
    box.onclick=function(e){var b=e.target.closest('.chip');if(!b)return;var i=$$('.chip',box).indexOf(b);B[key]=arr[i];$$('.chip',box).forEach(function(c,j){c.setAttribute('aria-pressed',j===i)});upd()}}
  function upd(){var ok=B.nome.trim().length>1;sum.textContent=ok?O.msg.tavolo(B):WAIT;go.classList.toggle('is-off',!ok);go.setAttribute('aria-disabled',!ok);go.href=ok?O.wa(O.msg.tavolo(B)):'#bk'}
  chips($('#bkd'),days,function(v,i){var a=v.split(' ');return i===0?'oggi':i===1?'domani':a[0].slice(0,3)+' '+a[1]},'g');
  chips($('#bkh'),['12:30','13:00','13:30','19:30','20:00','20:30'],function(v){return v},'h');
  stp($('#bkn'),1,16,2,function(v){B.n=v;upd()});
  $('#bknm').oninput=function(){B.nome=this.value;upd()};$('#bknt').oninput=function(){B.note=this.value.trim();upd()};
  go.addEventListener('click',function(e){if(go.classList.contains('is-off')){e.preventDefault();e.stopPropagation();$('#bknm').focus()}},true)}

var str=$('#str');
if(str){var R=[{k:'Albenga',o:'Albenga SV',t:'circa 40 min',s:'r',d:'Dal mare si risale la Val Pennavaira: Cisano sul Neva, Castelbianco, Nasino e poi Alto, in cima alla valle.'},
  {k:'Ormea',o:'Ormea CN',t:'circa 45 min',s:'l',d:'Da Ormea si sale verso Caprauna, si passa il colle e si scende ad Alto.'},
  {k:'Cuneo',o:'Cuneo',t:'circa 2 h',s:'l',d:'Mondovì, Ceva, poi la statale 28 fino a Ormea. Da lì Caprauna e Alto.'},
  {k:'Genova',o:'Genova',t:'circa 1 h 45',s:'r',d:'Autostrada fino ad Albenga, poi su per la Val Pennavaira fino ad Alto.'}],cur=-1;
  str.innerHTML=R.map(function(r){return '<button type="button" class="chip" aria-pressed="false">Da '+r.k+'</button>'}).join('');
  function pick(i){cur=i;var r=R[i];$$('.chip',str).forEach(function(c,j){c.setAttribute('aria-pressed',j===i)});
    $('#viat').textContent=r.t;$('#viad').textContent=r.d;$('#viam').href='https://www.google.com/maps/dir/?api=1&origin='+encodeURIComponent(r.o)+'&destination='+encodeURIComponent('Via Castello 2, 12070 Alto CN');
    $$('.prof .rt').forEach(function(p){p.classList.remove('on')});setTimeout(function(){$('.prof .rt.'+r.s).classList.add('on')},40)}
  str.onclick=function(e){var b=e.target.closest('.chip');if(b)pick($$('.chip',str).indexOf(b))};pick(0)}
var hrs=$('.hrs');if(hrs){var k=(new Date().getDay()+6)%7,rw=$$('div',hrs)[k];if(rw)rw.classList.add('oggi')}

/* SERATE ---------------------------------------------------------- */
var ring=$('.ring');
if(ring){var Y=O.ANNO,ms=$$('.m',ring),ptr=$('.ptr'),ych=$('#ych'),ygo=$('#ygo'),ysum=$('#ysum'),now=new Date(),qm=parseInt((/[?&]m=(\d+)/.exec(location.search)||[])[1],10),
    cm=qm>=0&&qm<12?qm:(now<new Date(2026,11,26)?11:now.getMonth()),sub=0,rot=cm*30,ppl=2,nm='';
  function ev(){var m=Y[cm];return m.ev?m.ev[sub]:null}
  function yupd(){var ok=nm.length>1,t=O.msg.serata(Y[cm],ev(),ppl,nm);ysum.textContent=ok?t:WAIT;ygo.classList.toggle('is-off',!ok);ygo.href=ok?O.wa(t):'#yc'}
  function paint(){var m=Y[cm],e=ev(),me=m.n.toLowerCase();
    $('#rm').textContent=m.n;$('#rt').textContent=m.ev?(m.ev.length>1?'Due serate':m.ev[0].t):'La data esce qui';
    $('#ym').innerHTML=esc(m.n)+(e&&e.x?' <span class="pill">mese d’esempio</span>':'');$('#yt').textContent=e?e.t:'La serata di '+me+' non è ancora uscita.';
    $('#yw').textContent=e?e.w:'La data esce qui.';$('#yd').textContent=e?e.d:'Lasciate il nome: appena c’è la data, vi scriviamo noi.';
    ych.hidden=!(m.ev&&m.ev.length>1);ych.innerHTML='';
    if(!ych.hidden)m.ev.forEach(function(x,i){var b=d.createElement('button');b.type='button';b.className='chip';b.textContent=x.k;b.setAttribute('aria-pressed',i===sub);b.onclick=function(){sub=i;paint()};ych.appendChild(b)});
    $('#yl').hidden=!(e&&e.l);$('#ypb').hidden=!e;ygo.textContent=e?'Tenetemi un posto':'Avvisatemi';yupd()}
  function pickM(i){var dl=((i-cm)%12+12)%12;if(dl>6)dl-=12;rot+=dl*30;cm=i;sub=0;ptr.style.setProperty('--rot',rot+'deg');ms.forEach(function(b,j){b.setAttribute('aria-pressed',j===i)});paint()}
  ms.forEach(function(b,i){b.onclick=function(){pickM(i)}});
  stp($('#yst'),1,20,2,function(v){ppl=v;yupd()});$('#ynm').oninput=function(){nm=this.value.trim();yupd()};
  ygo.addEventListener('click',function(e){if(ygo.classList.contains('is-off')){e.preventDefault();e.stopPropagation();$('#ynm').focus()}},true);
  ptr.style.setProperty('--rot',rot+'deg');ms[cm].setAttribute('aria-pressed','true');paint()}
var np=$('#np');
if(np){var N={a:2,b:0,al:'',nm:''},ngo=$('#ngo'),ncap=$('#ncap');
  function nupd(){var ok=N.nm.length>1,t=O.msg.natale(N.a,N.b,N.al,N.nm);$('#ntot').textContent=eur(N.a*50);$('#nd').textContent=N.a+(N.a===1?' adulto':' adulti')+(N.b?' e '+N.b+(N.b===1?' bambino':' bambini'):'');
    $('#nsum').textContent=ok?t:WAIT;ngo.classList.toggle('is-off',!ok);ngo.href=ok?O.wa(t):'#np';ncap.textContent='Oppure fermate '+(N.a===1?'il posto':'i '+N.a+' posti')+' con la caparra: '+eur(N.a*20)}
  stp($('#nsa'),1,20,2,function(v){N.a=v;nupd()});stp($('#nsb'),0,10,0,function(v){N.b=v;nupd()});
  $('#nal').oninput=function(){N.al=this.value.trim();nupd()};$('#nnm').oninput=function(){N.nm=this.value.trim();nupd()};
  ngo.addEventListener('click',function(e){if(ngo.classList.contains('is-off')){e.preventDefault();e.stopPropagation();$('#nnm').focus()}},true);
  ncap.onclick=function(){O.add('posto-natale',0,N.a);say('Caparra nel carrello')}}

/* BOTTEGA --------------------------------------------------------- */
var sc=$('#scaffale');
if(sc){var BIG={'buono-valore':1,'panettone':1,'plin':1},cat='tutti',fl=$('#filtri'),pd=$('#pd'),cp=null,co2=0,cq=1;
  fl.innerHTML=O.CATS.map(function(c){return '<button type="button" class="chip" data-c="'+c[0]+'" aria-pressed="'+(c[0]===cat)+'">'+c[1]+'</button>'}).join('');
  function grid(){var L=O.P.filter(function(p){return cat==='tutti'||p.c===cat});
    sc.innerHTML=L.map(function(p,i){var big=BIG[p.id]&&(cat==='tutti'||i===0);return '<button type="button" class="pc'+(big?' big':'')+'" style="--i:'+i+'" data-p="'+p.id+'"><span class="ph">'+O.icon(p.ic)+'</span><span class="tx"><b>'+esc(p.n)+'</b><small>'+esc(p.k)+'</small><span class="pr">'+O.price(p)+'<i>'+(p.sh==='r'?'solo ritiro':p.sh==='e'?'per email':'ritiro o spedizione')+'</i></span></span></button>'}).join('')}
  fl.onclick=function(e){var b=e.target.closest('.chip');if(!b)return;cat=b.getAttribute('data-c');$$('.chip',fl).forEach(function(c){c.setAttribute('aria-pressed',c===b)});grid()};
  function pdBtn(){var u=cp.o?cp.o[co2].pr:cp.pr;$('#pdadd').textContent='Mettete nel carrello · '+eur(u*cq)}
  function openP(id){var p=O.byId[id];if(!p)return;cp=p;co2=p.o?Math.min(1,p.o.length-1):0;cq=1;
    $('#pdph').innerHTML=O.icon(p.ic);$('#pdn').textContent=p.n;$('#pdk').innerHTML=esc(p.k)+' · '+O.price(p)+' <span class="pill">prezzo d’esempio</span>';$('#pdd').textContent=p.d;
    $('#pdx').innerHTML=(p.x||[]).map(function(x){return '<li>'+esc(x)+'</li>'}).join('');$('#pdsh').textContent=O.SH[p.sh];
    var ob=$('#pdo');ob.hidden=!p.o;if(p.o){$('#pdol').textContent=p.ol;$('#pdoc').innerHTML=p.o.map(function(o,i){return '<button type="button" class="chip" aria-pressed="'+(i===co2)+'">'+esc(o.l)+(o.l.indexOf('€')<0?' · '+eur(o.pr):'')+'</button>'}).join('')}
    $('#pdq output').textContent=1;pdBtn();openD(pd);pd.scrollTop=0}
  $('#pdoc').onclick=function(e){var b=e.target.closest('.chip');if(!b)return;co2=$$('.chip',this).indexOf(b);$$('.chip',this).forEach(function(c,i){c.setAttribute('aria-pressed',i===co2)});pdBtn()};
  stp($('#pdq'),1,12,1,function(v){cq=v;if(cp)pdBtn()});
  $('#pdadd').onclick=function(){O.add(cp.id,co2,cq);closeD(pd);say('Nel carrello: '+(cq>1?cq+' × ':'')+(cp.n.length>26?cp.n.slice(0,24)+'…':cp.n))};
  sc.onclick=function(e){var b=e.target.closest('[data-p]');if(b)openP(b.getAttribute('data-p'))};
  grid();var hp=/#p=([\w-]+)/.exec(location.hash);
  if(hp){if(d.documentElement.classList.contains('u3d'))addEventListener('umbra:intro-end',function(){setTimeout(function(){openP(hp[1])},700)});else setTimeout(function(){openP(hp[1])},450)}}
})();
