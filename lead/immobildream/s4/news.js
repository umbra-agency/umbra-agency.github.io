/* Immobildream · News. Gli articoli li scrive solo l'agenzia: chi visita le pagine li legge e basta, senza commenti.
   Dove appare un articolo lo dice «dove»: vendere, carriere, il nome della zona, oppure tutte (tutte le zone). */
(function(){
  var W=window,d=document,me=d.currentScript&&d.currentScript.src||'',B=me?me.replace(/s4\/news\.js.*$/,''):'../',IMG=B+'s4/img/';
  var ZN={vendere:'Vendere casa','carriere':'Lavora con noi','parioli-pinciano':'Parioli e Pinciano','prati-san-pietro':'Prati e San Pietro','centro-storico':'Centro storico','trieste-salario-coppede':'Trieste, Salario e Coppedè','vigna-clara-corso-francia':'Vigna Clara e Corso Francia',tutte:'Tutte le zone'};
  var A=[
   {id:'documenti-per-vendere',t:'I documenti da preparare prima di vendere casa',g:'2026-12-29',f:'sc-penna-oro',dove:['vendere','tutte'],s:"Averli pronti accorcia i tempi. Ecco quali servono e chi la aiuta a recuperarli.",
    x:["Quando si trova l'acquirente giusto, la differenza la fanno spesso i documenti: se sono pronti si va avanti, se mancano si aspetta.","Per l'incarico servono la planimetria, le visure aggiornate, le conformità catastali e urbanistiche, l'atto di provenienza e l'APE, l'attestato di prestazione energetica.","Li controlliamo insieme prima di cominciare. Se manca qualcosa, siamo a disposizione per aiutarla a recuperarlo."]},
   {id:'stima-online-e-valutazione',t:'Stima online e valutazione di persona: che differenza c\'è',g:'2026-12-29',f:'palazzo',dove:['vendere','tutte'],s:"La prima si fa in due minuti. La seconda guarda quello che un modulo non vede.",
    x:["La valutazione online è costruita sulle compravendite nella sua zona e le offre un valore minimo e uno massimo. È un buon punto di partenza, gratuito e senza impegno.","In seguito un nostro agente immobiliare senior verrà a vedere la casa. Osserva la luce, l'affaccio, il palazzo e il suo ingresso, lo stato degli ambienti, eventuali terrazzi, balconi, giardino e box auto.","È dalla visita che nasce una valutazione più precisa, insieme alla strategia per ottenerla."]},
   {id:'foto-video-virtual-tour',t:'Fotografie, video e virtual tour: come presentiamo una casa',g:'2026-12-29',f:'ps-fotografo2',dove:['vendere'],s:"Chi la guarda deve sentirsi già dentro. Ce ne occupiamo noi, a nostro carico.",
    x:["La prima visita, ormai, si fa sul telefono. Per questo le case che ci vengono affidate le fotografa un professionista, a nostro carico.","Oltre alle fotografie realizziamo il video e il virtual tour: l'acquirente passa da una stanza all'altra e capisce subito se la casa fa per lui.","Poi la pubblichiamo sui maggiori portali immobiliari nazionali e internazionali e sui social media, senza numero civico."]},
   {id:'parioli-il-piano-e-la-luce',t:'Ai Parioli il piano fa la differenza',g:'2026-12-29',f:'pa-attico-terrazzo',dove:['parioli-pinciano'],s:"Due appartamenti uguali nello stesso palazzo possono avere valori diversi.",
    x:["Un appartamento al terzo piano, luminoso e ben esposto, e uno al primo con gli affacci sul cortile, pur trovandosi nello stesso stabile, hanno valori di mercato diversi.","È uno dei primi aspetti che un agente immobiliare valuta quando entra in una casa ai Parioli o al Pinciano, insieme al terrazzo, al palazzo e ai documenti."]},
   {id:'prati-casa-e-studio',t:'Prati, la zona dove la casa è anche studio',g:'2026-12-29',f:'porta-casa',dove:['prati-san-pietro'],s:"Soffitti alti, portineria, ingresso di rappresentanza: che cosa guarda il professionista.",
    x:["Tra via Cola di Rienzo e piazza Cavour molti appartamenti dei palazzi umbertini sono adatti anche a studio.","Chi li cerca guarda l'ingresso, la portineria e il palazzo in cui riceverà i clienti, prima ancora della metratura. Al sopralluogo valutiamo anche questo."]},
   {id:'centro-storico-palazzo-antico',t:'Vendere in un palazzo storico: che cosa guarda chi compra',g:'2026-12-29',f:'pa-salotto-bianco',dove:['centro-storico'],s:"I soffitti, l'affaccio, il piano: in centro ogni casa fa storia a sé.",
    x:["In centro storico due case con la stessa metratura possono non avere niente in comune: un piano nobile con i soffitti dipinti e un ultimo piano con il terrazzo parlano ad acquirenti diversi.","Per questo la valutazione si fa di persona, rione per rione, guardando l'affaccio, il palazzo e lo stato di conservazione."]},
   {id:'coppede-la-nostra-sede',t:'Coppedè, il quartiere dove abbiamo la sede',g:'2026-12-29',f:'cp-ambasciatori',dove:['trieste-salario-coppede'],s:"Villini, torrette e la Fontana delle Rane: ogni casa va valutata una per una.",
    x:["La nostra sede è in via Dora 2, a pochi passi da piazza Mincio e dalla Fontana delle Rane.","I villini e i palazzi di Gino Coppedè furono costruiti tra il 1915 e il 1927: logge, torrette, saloni di rappresentanza. Nessuna casa è uguale all'altra, e va valutata una per una."]},
   {id:'vigna-clara-il-terrazzo',t:'Vigna Clara: quanto conta un terrazzo',g:'2026-12-29',f:'rv-terrazzo-tavolo',dove:['vigna-clara-corso-francia'],s:"Qui si vive all'aperto: uno spazio esterno può valere più di una stanza.",
    x:["A Vigna Clara si vive molto all'aperto: un terrazzo abitabile, un giardino privato o un balcone profondo possono valere più di una stanza in più.","Durante la visita ne valutiamo la superficie, l'esposizione e la riservatezza, insieme al comprensorio e ai posti auto."]},
   {id:'quattro-ruoli',t:'Quattro ruoli per lavorare con Immobildream',g:'2026-12-29',f:'cp-torri',dove:['carriere'],s:"Team leader, agente, consulente, nuove costruzioni: che cosa cambia.",
    x:["Cerchiamo team leader, agenti immobiliari, consulenti immobiliari e agenti per le nuove costruzioni. Ogni ruolo ha le sue domande, e il primo colloquio si fa online, in tre minuti.","L'agente acquisisce e vende in tutta Roma. Il consulente che inizia ha un'ampia zona riservata e l'Academy con un tutor. Il team leader porta o forma il suo gruppo e lo coordina."]},
   {id:'academy',t:"L'Academy: la formazione si fa in casa",g:'2026-12-29',f:'presidente-studio',dove:['carriere'],s:"Un tutor a disposizione e le prime acquisizioni con un collega esperto.",
    x:["Chi entra in Immobildream non viene lasciato solo: c'è un'Academy interna, con un tutor a disposizione.","Le prime acquisizioni si fanno affiancati da un collega esperto. Poi si lavora in autonomia, con il marchio e la segreteria di via Dora alle spalle."]},
   {id:'primo-colloquio',t:'Il primo colloquio online, spiegato bene',g:'2026-12-29',f:'pg-scrivania',dove:['carriere'],s:"Tre minuti, poche domande con parole sue. Poi ci si vede in via Dora.",
    x:["Si sceglie il ruolo e si risponde ad alcune domande sull'esperienza: incarichi acquisiti, vendite concluse, zone conosciute. Il curriculum si può allegare.","Le risposte arrivano alla direzione, che richiama per fissare un colloquio di persona in via Dora 2."]}
  ];
  function get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}}
  var boz=/[?&]bozza=1/.test(location.search),L=get(boz?'idr-news-bozza':'idr-news')||A,FT=get('idr-foto')||{};
  var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
  var M=['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'];
  function data(g){var p=String(g).split('-');return +p[2]+' '+M[p[1]-1]+' '+p[0]}
  function foto(f,w){return /^foto:/.test(f)?(FT[f.slice(5)]||''):IMG+f+'-'+(w||800)+'.webp'}
  function per(p){return L.filter(function(a){return a.dove.indexOf(p)>=0||(a.dove.indexOf('tutte')>=0&&p!='vendere'&&p!='carriere')}).sort(function(a,b){var x=a.dove.indexOf(p)>=0,y=b.dove.indexOf(p)>=0;return a.g<b.g?1:a.g>b.g?-1:y-x})}
  function carta(a,q){return '<a class="nws__c" href="'+B+'news/'+(boz?'?bozza=1':'')+'#'+encodeURIComponent(a.id)+'"><span class="nws__f"><img src="'+foto(a.f)+'" alt="" loading="lazy" decoding="async"></span><small>'+data(a.g)+'</small><b>'+esc(a.t)+'</b><span class="nws__s">'+esc(a.s)+'</span><i>Leggi <span aria-hidden="true">→</span></i></a>'}
  var css=d.createElement('style');css.textContent=
   '.nws{background:#fff;color:#17171A;padding:clamp(64px,8vw,120px) 0;position:relative;z-index:1}html:not([lang=it]) .nws{display:none}'+
   '.nws__w{max-width:1400px;margin:0 auto;padding:0 clamp(18px,4.4vw,72px)}'+
   '.nws__h{display:flex;flex-wrap:wrap;align-items:end;justify-content:space-between;gap:18px 40px;margin-bottom:clamp(28px,4vw,48px)}'+
   '.nws__k{font:700 12.5px/1.3 Manrope,system-ui,sans-serif;letter-spacing:.06em;color:#D20000;display:block;margin-bottom:12px}'+
   '.nws h2{font:400 clamp(36px,4.6vw,68px)/1.02 Caslon,"Libre Caslon Display",Georgia,serif;letter-spacing:-.012em;margin:0;max-width:16ch;color:#17171A;text-wrap:balance}'+
   '.nws__t{font:700 15px/1.3 Manrope,system-ui,sans-serif;color:#17171A;text-decoration:none;border-bottom:2px solid #D20000;padding-bottom:4px;white-space:nowrap}'+
   '.nws__g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(18px,2.4vw,36px)}'+
   '.nws__c{display:flex;flex-direction:column;color:#17171A;text-decoration:none;font:400 16px/1.55 Manrope,system-ui,sans-serif}'+
   '.nws__f{display:block;overflow:hidden;aspect-ratio:3/2;background:#EFECE6;margin-bottom:16px}.nws__f img{width:100%;height:100%;object-fit:cover;object-position:50% 30%;display:block;transition:transform .9s cubic-bezier(.16,1,.3,1)}.nws__c:hover img{transform:scale(1.045)}'+
   '.nws__c small{font:600 13px/1.3 Manrope,system-ui,sans-serif;color:#5d5f64}.nws__c b{font:400 clamp(23px,1.9vw,29px)/1.14 Caslon,"Libre Caslon Display",Georgia,serif;margin:8px 0 10px;text-wrap:balance}.nws__s{color:#4a4c51}.nws__c i{font-style:normal;font-weight:700;color:#D20000;margin-top:12px}'+
   '@media(max-width:860px){.nws__g{grid-template-columns:1fr;gap:30px}}';
  d.head.appendChild(css);
  W.IDR_NEWS={base:A,lista:L,nomi:ZN,per:per,carta:carta,foto:foto,data:data,esc:esc,img:IMG,bozza:boz};
  [].forEach.call(d.querySelectorAll('.nws[data-dove]'),function(s){var p=s.getAttribute('data-dove'),v=per(p).slice(0,3);if(!v.length){s.hidden=true;return}
    s.innerHTML='<div class="nws__w"><div class="nws__h"><div><span class="nws__k">News</span><h2>'+esc(s.getAttribute('data-titolo')||'Le ultime da Immobildream.')+'</h2></div><a class="nws__t" href="'+B+'news/?'+(boz?'bozza=1&':'')+'dove='+p+'">Tutte le news →</a></div><div class="nws__g">'+v.map(carta).join('')+'</div></div>'});
})();
