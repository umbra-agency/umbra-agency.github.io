/* Generatore di preventivi Umbra: modulo a sinistra, fogli A5 a destra, PDF vettoriale fatto nel browser. */
(function(){
'use strict';
var $=function(i){return document.getElementById(i)},BASE=window.PREV_BASE,GAR=window.PREV_GAR,WA='393514618847',WAT='351 461 8847';
var LUNA='M10 0A10 10 0 0 1 10 20A13.2 13.2 0 0 0 10 0Z';
/* ---------- date ---------- */
function iso(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function da(s){if(!s)return null;var p=s.slice(0,10).split('-');return new Date(+p[0],+p[1]-1,+p[2],12)}
function piu(d,n){var x=new Date(d);x.setDate(x.getDate()+n);return x}
function pasqua(y){var a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),n=Math.floor((h+l-7*m+114)/31),o=(h+l-7*m+114)%31;return new Date(y,n-1,o+1,12)}
/* in viaggio: quei giorni non si lavora e non si consegna */
var VIA=['2027-01-22','2027-01-26'];
function festa(d){var k=(d.getMonth()+1)+'-'+d.getDate();return iso(d)>=VIA[0]&&iso(d)<=VIA[1]||d.getDay()===0||d.getDay()===6||['1-1','1-6','4-25','5-1','6-2','8-15','11-1','12-8','12-25','12-26'].indexOf(k)>=0||iso(piu(pasqua(d.getFullYear()),1))===iso(d)}
function lavora(d,n){var x=new Date(d);while(n>0){x=piu(x,1);if(!festa(x))n--}return x}
var GS=['domenica','lunedì','martedì','mercoledì','giovedì','venerdì','sabato'],ME=['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'];
function g(d,anno){return d?GS[d.getDay()]+' '+(d.getDate()===1?'1°':d.getDate())+' '+ME[d.getMonth()]+(anno?' '+d.getFullYear():''):''}
function ora(s){var h=s.slice(11,13),m=s.slice(14,16);return (h==='01'?'all’1':'alle '+(+h))+(m==='00'?'':':'+m)}
/* ---------- testo ---------- */
function esc(s){return String(s==null?'':s).replace(/&(?!nbsp;)/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function forma(s){return String(s||'').replace(/\[([^\]|]*)\|([^\]|]*)\|([^\]]*)\]/g,function(_,a,b,c){return [a,b,c][S.fo]})}
function X(s){return esc(forma(s)).replace(/'/g,'’').replace(/(\d) €/g,'$1&nbsp;€')}
function eu(n){n=Math.round(+n||0);return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.')+'&nbsp;€'}
function pl(s){return s.replace(/&nbsp;/g,'\u00a0').replace(/&amp;/g,'&').replace(/<[^>]+>/g,'')}
function Ma(s){return s.charAt(0).toUpperCase()+s.slice(1)}
/* ---------- lo stato ---------- */
var S,pagine=[['br','In breve'],['cp','Computo'],['gr','Garanzie'],['pa','Pagamento'],['fu','Fuori dal prezzo']];
function nuovo(k){var b=JSON.parse(JSON.stringify(BASE[k])),o=new Date(),en=piu(o,16);while(festa(en))en=piu(en,1);var va=piu(en,7),t1=piu(o,7);while(festa(t1))t1=piu(t1,1);var t2=piu(t1,1);while(festa(t2))t2=piu(t2,1);var G={};Object.keys(GAR).forEach(function(q){G[q]=GAR[q].on||((b.g||[]).indexOf(q)>=0?1:0)});
 return {id:'p'+Date.now(),k:k,fo:S?S.fo:0,cl:S?S.cl:{n:'',r:'',d:''},num:'',nm:1,data:iso(o),h1:b.h1[0],h2:b.h1[1],fr:b.frase,co:'B',A:Object.assign(b.A,{i:b.A.i.join('\n')}),B:Object.assign(b.B,{i:b.B.i.join('\n')}),pe:b.per,v:b.v,gg:10,ac:25,en:iso(en),va:iso(va),dal:dopoFeste(o),demo:S?S.demo||'':'',mm:S?S.mm||'p':'p',pen:50,max:300,G:G,zona:'',t1:iso(t1)+'T16:00',t2:iso(t2)+'T11:30',se:window.PREV_SERVE.join('\n'),f:(b.f||[]).concat(window.PREV_FUORI),pg:{br:1,cp:1,gr:1,pa:1,fu:1}}}
/* fra Natale e l'Epifania non si comincia */
function dopoFeste(o){var m=o.getMonth(),g=o.getDate();if(m===11&&g>18||m===0&&g<7){var d=new Date(o.getFullYear()+(m===11?1:0),0,7,12);while(festa(d))d=piu(d,1);return iso(d)}return ''}
function sigla(n){var w=n.toUpperCase().normalize('NFD').replace(/[^A-Z0-9 ]/g,'').split(/\s+/).filter(function(x){return x&&['DI','DEL','DELLA','LA','IL','LO','DA','E','SRL','SNC','SAS'].indexOf(x)<0});if(!w.length)return 'UMB';return (w.length>=3?w[0][0]+w[1][0]+w[2][0]:w.length===2?w[0][0]+w[1].slice(0,2):w[0].slice(0,3)).slice(0,3)}
function numero(){var d=da(S.data)||new Date();return sigla(S.cl.n)+'-'+('0'+(d.getMonth()+1)).slice(-2)+'/'+d.getFullYear()}
function som(t){return S.v.reduce(function(a,v){return a+(t==='b'||v[0]==='ab'?+v[3]||0:0)},0)}
function acc(p){var t=S.ac>=35?50:10;return Math.round(p*S.ac/100/t)*t}
/* ---------- i fogli ---------- */
var Z,area=$('fogli'),fogli=[];
function um(c){return '<div class="um"><svg viewBox="0 0 20 20"><path d="'+LUNA+'" fill="'+(c||'#0b0b0d')+'"/></svg>umbra</div>'}
function foglio(html,cls){var o=document.createElement('div');o.className='fo';o.innerHTML='<section class="pg'+(cls?' '+cls:'')+'">'+html+'</section>';area.appendChild(o);var w=o.firstChild.offsetWidth,h=o.firstChild.offsetHeight,z=Math.min(1,(o.parentNode.clientWidth<470?o.parentNode.clientWidth:430)/w);o.style.width=(w*z)+'px';o.style.height=(h*z)+'px';o.firstChild.style.transform='scale('+z+')';fogli.push(o);return o.firstChild}
function pagina(k,h2,body){var L=X(S.cl.n||'Cliente')+' · Preventivo '+X(S.num);return foglio('<div class="hd">'+um()+'<span>'+L+'</span></div><div class="k">'+k+'</div><h2>'+h2+'</h2>'+(body||'')+'<div class="ft"><span>Umbra Agency · umbragency.it</span><span class="np"></span></div>')}
function libero(p){var f=p.querySelector('.ft'),z=p.getBoundingClientRect().width/p.offsetWidth,m=-1e9;[].forEach.call(p.children,function(c){if(c!==f&&!c.classList.contains('fi'))m=Math.max(m,c.getBoundingClientRect().bottom)});return ((f?f.getBoundingClientRect().top:p.getBoundingClientRect().bottom)-m)/z/3.7795}
/* mette i blocchi uno alla volta e gira pagina quando non ci stanno */
function scorri(k,h2,h3,cls,voci,coda,intro){var p=pagina(k,h2,(intro||'')+'<div class="'+cls+'"></div>'),c=p.querySelector('.'+cls),ft=p.querySelector('.ft'),n=0;voci.forEach(function(v){c.insertAdjacentHTML('beforeend',v);if(libero(p)<3&&n){c.removeChild(c.lastElementChild);p=pagina(k,h3,'<div class="'+cls+'"></div>');c=p.querySelector('.'+cls);ft=p.querySelector('.ft');n=0;c.insertAdjacentHTML('beforeend',v)}n++});(coda||[]).forEach(function(b){ft.insertAdjacentHTML('beforebegin',b);var e=ft.previousElementSibling;if(libero(p)<3){p.removeChild(e);p=pagina(k,h3,b);ft=p.querySelector('.ft');var q=p.querySelector('h2').nextElementSibling;q.style.marginTop='0'}});return p}
function mese(P){var x=+P.x||0,m=+P.m||0;if(!m)return 'una volta, nient’altro';if(!x)return 'una volta, poi <b>'+eu(m)+' al mese</b>';return 'una volta, <b>'+(x===1?'il primo mese compreso':x+' mesi compresi')+'</b>, poi '+eu(m)+' al mese'}
function piano(q){var P=S[q],bk=S.co===q,li=String(P.i).split('\n').filter(function(x){return x.trim()}).map(function(x){x=x.trim();return x[0]==='-'?'<div class="li n"><i></i>'+X(x.slice(1).trim())+'</div>':'<div class="li"><i></i>'+X(x)+'</div>'}).join('');return '<div class="pl'+(bk?' bk':'')+'"><div class="k">Proposta '+q+(bk?' · consigliata':'')+'</div><h3>'+X(P.t)+'</h3><div class="pr">'+eu(P.p)+'</div><div class="cn">'+mese(P)+'</div><div class="ul">'+li+'</div><div class="ac">Acconto <b>'+eu(acc(P.p))+'</b><br>Saldo <b>'+eu(P.p-acc(P.p))+'</b></div></div>'}
function tag(t){return t==='b'?'<span class="tg b">solo B</span>':'<span class="tg">A e B</span>'}
function metti(s){return forma(s).replace(/\{gg\}/g,S.gg).replace(/\{pen\}/g,S.pen).replace(/\{max\}/g,S.max).replace(/\{zona\}/g,esc(S.zona||'la zona da decidere insieme'))}
function dataOnline(){var d=da(S.en);if(!d)return null;var m=lavora(d,2),q=da(S.dal);if(q&&q>m){m=q;while(festa(m))m=piu(m,1)}return lavora(m,+S.gg||7)}
function pagCli(){return new URL('../proposta/',location.href).href.split(/[?#]/)[0]+'#'+window.PREV_LINK.fai(S)}
function slot(){var a=[];['t1','t2'].forEach(function(k){if(S[k]){var d=da(S[k]);a.push(GS[d.getDay()]+' '+(d.getDate()===1?'1°':d.getDate())+' '+ora(S[k]))}});return a}
function disegna(){area.innerHTML='';fogli=[];var C=S[S.co],O=S.co==='A'?'B':'A',D=S[O],cl=X(S.cl.n||'Nome del cliente'),r=X(S.cl.r),garL=Object.keys(GAR).filter(function(k){return S.G[k]}),lui=forma('[lei|te|voi]');
 /* copertina */
 var cos=BASE[S.k].cosa,art=cos.split(' ')[0];
 foglio('<img class="fi" alt="" src="'+eclissi()+'">'+um('#eceef0')+'<div class="cb"><div class="k">Preventivo '+X(S.num)+' · '+(da(S.data)?da(S.data).getDate()+' '+ME[da(S.data).getMonth()]+' '+da(S.data).getFullYear():'')+'</div><h1>'+X(S.h1)+'<br><i>'+X(S.h2)+'</i></h1><p class="in5">'+(r?r+', questo':'Questo')+' è il preventivo per '+X(cos)+'. Due proposte'+(S.pg.cp?', ogni voce con il suo prezzo':'')+(S.pg.gr&&garL.length?', e le garanzie con accanto cosa paghiamo noi.':'.')+'</p><div class="cg"><div><div class="k">Proposta '+S.co+' · consigliata</div><p>'+eu(C.p)+' '+mese(C).replace(/<\/?b>/g,'')+'.</p></div><div><div class="k">Proposta '+O+'</div><p>'+eu(D.p)+' '+mese(D).replace(/<\/?b>/g,'')+'.</p></div><div><div class="k">Per partire</div><p>Acconto di '+eu(acc(C.p))+', rimborsabile finché non è online.</p></div><div><div class="k">Online in</div><p>'+S.gg+' giorni lavorativi, da quando abbiamo i materiali.</p></div></div><div class="who"><div><b>Per '+cl+'</b>'+X(S.cl.d)+(S.cl.d&&r?', alla c.a. di ':r?'Alla c.a. di ':'')+r+'</div><div><b>Umbra Agency</b>di Matteo Tagliacollo, 45100 Rovigo<br>P.IVA 01694380294</div></div></div>','cv');
 function riga(a,s,p){return '<div><div><b>'+a+'</b>'+(s?'<small>'+s+'</small>':'')+'</div><p>'+p+'</p></div>'}
 if(S.pg.br)scorri('In breve','Per chi decide, <i>in una pagina.</i>','Per chi decide, <i>il resto.</i>','ch',[
  riga('Cosa facciamo','',X(S.fr)),riga('Quanto costa','','<b>'+eu(C.p)+' una volta</b> con la '+S.co+', quella che consigliamo. '+eu(D.p)+' con la '+O+'.'),
  riga('Ogni mese','',(+C.m?eu(C.m)+(+C.x?', dopo i primi '+C.x+' mesi':'')+'. Dentro ci sono server, aggiornamenti, piccole modifiche e assistenza.':'Niente. Si paga una volta sola.')),
  riga('Quando è online','',S.gg+' giorni lavorativi da quando arrivano foto, testi e accessi.'),
  riga('Come si paga','','Acconto alla conferma. Il saldo solo a lavoro online e approvato.'),
  riga(X('Se non [le|ti|vi] piace'),'','L’acconto torna indietro con una riga, finché non è online.')].concat(garL.length&&S.pg.gr?[riga('Le garanzie','',(garL.length===1?'Una, scritta.':Ma(['','','due','tre','quattro','cinque','sei','sette','otto'][garL.length])+', scritte.')+' Ognuna dice cosa paghiamo noi se non la manteniamo.')]:[]).concat([riga('E dopo','','La quota si ferma con 30 giorni di preavviso. Dominio, testi e foto restano '+X('[suoi|tuoi|vostri]')+'.')]));
 /* le due proposte */
 pagina('Le due proposte','Si sceglie <i>tra due.</i>','<div class="pls">'+piano('A')+piano('B')+'</div>'+(S.pe?'<p style="margin-top:4.2mm;font-size:10.7pt;line-height:1.43"><b>Perché la '+S.co+'.</b> '+X(S.pe)+'</p>':''));
 if(S.pg.cp)scorri('Il computo','Cosa c’è dentro, <i>e quanto pesa.</i>','Il resto <i>del computo.</i>','cp',S.v.map(function(v,i){return '<div><i class="n">'+(i+1)+'</i><b>'+X(v[1])+tag(v[0])+'</b><em>'+eu(v[3])+'</em><p>'+X(v[2])+'</p></div>'}).concat(['<div class="t"><i></i><b>Proposta A</b><em>'+eu(som('a'))+'</em></div>','<div class="t"><i></i><b>Proposta B, tutte le voci</b><em>'+eu(som('b'))+'</em></div>']));
 if(S.pg.gr&&garL.length)scorri('Le garanzie','Se non la manteniamo, <i>paghiamo noi.</i>','Le altre <i>garanzie.</i>','gr',garL.map(function(k,i){var q=GAR[k];return '<div><i class="n">'+(i+1)+'</i><div><h4>'+X(q.t)+'</h4><p>'+X(metti(q.p))+'</p><div class="al2"><div><span>'+q.l+'</span><p>'+X(metti(q.a))+'</p></div><div><span>'+X('A [lei|te|voi] chiediamo')+'</span><p>'+X(q.c)+'</p></div></div></div></div>'}));
 if(S.pg.pa){var rg=function(a,e,s){return '<div><b>'+a+'</b><em>'+e+'</em><span>'+s+'</span></div>'},en=da(S.en);
  scorri('Il pagamento, con la proposta '+S.co,'Quanto si paga, <i>e quando.</i>','Le regole <i>del pagamento.</i>','rw',[rg('Alla conferma'+(en?', entro '+g(en):''),eu(acc(C.p)),'Acconto, rimborsabile finché non è online'),rg('A lavoro online e approvato',eu(C.p-acc(C.p)),'Saldo')].concat(+C.x&&+C.m?[rg('Per '+C.x+' mesi','compresi','Server, assistenza e tutto quello che c’è nella '+S.co)]:[]).concat(+C.m?[rg(+C.x?'Dopo, solo se si continua':'Dal mese dopo',eu(C.m)+' al mese','Server, aggiornamenti, piccole modifiche e assistenza entro un giorno lavorativo')]:[]),
  ['<div class="bx"><div class="k">Detto prima</div><p><b>L’acconto è rimborsabile</b> finché il lavoro non è online: basta una riga.</p><p><b>Il saldo</b> si paga solo a lavoro online e approvato da '+lui+'. Dalla consegna ci sono cinque giorni lavorativi per chiedere correzioni: passati quelli, vale come approvato.</p><p><b>Sulla prima versione</b> sono compresi due giri di correzioni.</p></div>','<p class="nt">L’IVA non si applica: Umbra è in regime forfettario (art. 1, commi 54-89, legge 190/2014). Le cifre scritte sono quelle che si pagano.</p>'])}
 if(S.pg.fu)scorri('Costi senza sorprese','Fuori dal prezzo, <i>detto prima.</i>','Il resto, <i>detto prima.</i>','ch',S.f.map(function(q){return riga(X(q[0]),X(q[1]),X(q[2]))}));
 /* per partire */
 var ck=function(l){return '<div class="ck">'+l.map(function(t,i){return '<div><i>'+(i+1)+'</i><span>'+X(t)+'</span></div>'}).join('')+'</div>'},se=S.se.split('\n').filter(function(x){return x.trim()}),sl=slot(),do2=dataOnline();
 scorri('Per partire','Come si conferma, <i>e cosa ci serve.</i>','Per partire, <i>il resto.</i>','x0',['<div class="bx" style="margin-top:0"><div class="k">Per confermare</div>'+ck(['[Mi scrive|Mi scrivi|Mi scrivete] su WhatsApp «Confermo la '+S.co+'», oppure la '+O+'.','[Mi manda|Mi mandi|Mi mandate] ragione sociale, partita IVA e codice SDI o PEC.','[Le|Ti|Vi] arriva la fattura dell’acconto, con i dati per il bonifico.','Dai materiali partono i '+S.gg+' giorni lavorativi.'])+'</div>','<div class="bx"><div class="k">Cosa ci serve</div>'+ck(se)+'</div>'],
  ['<p class="nt">'+(da(S.va)?'Vale fino a '+g(da(S.va),1)+'. ':'')+(do2&&da(S.en)?'Con la conferma entro '+g(da(S.en))+' e i materiali nei due giorni dopo, è online entro '+g(do2)+'. Se slittano, la consegna slitta degli stessi giorni.':'')+(S.pg.pa?'':' L’IVA non si applica: regime forfettario (art. 1, commi 54-89, legge 190/2014).')+'</p>','<div class="cta"><h3>'+(sl.length?Ma(sl.join(' o '))+'?':'Ne parliamo venti minuti?')+'</h3><p>Bastano 20 minuti. '+X('[Mi risponda|Rispondimi|Rispondetemi]')+' su WhatsApp: <a href="https://wa.me/'+WA+'">'+WAT.replace(/ /g,'&nbsp;')+'</a></p></div>']);
 var tot=fogli.length;[].forEach.call(area.querySelectorAll('.np'),function(e,i){e.textContent=(i+2)+' / '+tot});
 fogli.forEach(function(o){o.classList.toggle('no',libero(o.firstChild)<(o.firstChild.classList.contains('cv')?-1:2))});controlli()}
/* la copertina: eclissi disegnata una volta, uguale a video e nel PDF */
var ecl=null;function eclissi(){if(ecl)return ecl;var k=5,c=document.createElement('canvas');c.width=148*k;c.height=210*k;var x=c.getContext('2d'),X0=118.2*k,Y0=18.6*k,R=39.7*k;x.fillStyle='#08080a';x.fillRect(0,0,c.width,c.height);[[-5,3.4,22,-4,.37],[-1.5,1,5,-1.4,.8],[-1.1,.7,1.6,-1,.75]].forEach(function(s){x.save();x.shadowColor='rgba(255,255,255,'+s[4]+')';x.shadowBlur=s[2]*k;x.shadowOffsetX=s[0]*k+4000;x.shadowOffsetY=s[1]*k;x.fillStyle='#fff';x.beginPath();x.arc(X0-4000,Y0,R+s[3]*k*.5,0,7);x.fill();x.restore()});x.fillStyle='#050506';x.beginPath();x.arc(X0,Y0,R,0,7);x.fill();x.strokeStyle='rgba(255,255,255,.17)';x.lineWidth=.2*k;x.stroke();return ecl=c.toDataURL('image/jpeg',.92)}
/* ---------- controlli e messaggio ---------- */
function messaggioPagina(){var sl=slot(),r=forma(S.cl.r),t=(S.fo===1?'Ciao':'Buongiorno')+(r?' '+r:'')+', '+forma('[le|ti|vi] ho messo il preventivo in una pagina');return pl(t+'.\n\n'+pagCli()+'\n\nC’è una meridiana: '+forma('[sposti|sposta|spostate] l’ombra sul giorno in cui [vorrebbe|vorresti|vorreste]')+' essere online, e sotto cambiano le date.\n\nI prezzi sono due, '+eu(S.A.p)+' o '+eu(S.B.p)+', e noi consigliamo la '+S.co+'. '+(sl.length?'Se ci sono domande ne parliamo venti minuti: meglio '+sl.join(' o ')+'?':'Se ci sono domande ne parliamo venti minuti.'))}
function messaggio(){if(S.mm!=='f'&&window.PREV_LINK)return messaggioPagina();var a=eu(S.A.p),b=eu(S.B.p),sl=slot(),r=forma(S.cl.r),t=S.fo===1?'Ciao'+(r?' '+r:'')+', ti mando':'Buongiorno'+(r?' '+r:'')+', '+forma('[le|ti|vi] mando');return pl(t+' il preventivo per '+forma(BASE[S.k].cosa)+'.\n\nSono due proposte: la A a '+a+' e la B a '+b+'. Noi consigliamo la '+S.co+', e dentro è scritto perché.'+(S.pg.gr&&Object.keys(S.G).some(function(k){return S.G[k]})?' Ci sono anche le garanzie, con cosa paghiamo noi se non le manteniamo.':'')+'\n\nQuando '+forma('[l’ha letto|l’hai letto|l’avete letto]')+' con calma ne parliamo venti minuti'+(sl.length?': meglio '+sl.join(' o ')+'?':'.'))}
function controlli(){var L=[],no=function(t){L.push([1,t])},ok=function(t){L.push([0,t])},oggi=new Date();oggi.setHours(0,0,0,0);
 if(!S.cl.n)no('Manca il nome dell’attività.');if(!S.cl.r)no('Manca il nome di chi lo legge.');if(S.mm!=='f'&&!S.demo)no('Manca la demo: nella pagina il telefono con il sito non si vede.');
 var a=som('a'),b=som('b');if(S.pg.cp){if(a!==+S.A.p)no('Le voci della A fanno '+pl(eu(a))+', il prezzo è '+pl(eu(S.A.p))+'. «Fai tornare i conti» sistema la prima voce.');if(b!==+S.B.p)no('Le voci della B fanno '+pl(eu(b))+', il prezzo è '+pl(eu(S.B.p))+'.');if(a===+S.A.p&&b===+S.B.p)ok('Il computo torna: '+pl(eu(a))+' e '+pl(eu(b))+'.')}
 if(+S.B.p<=+S.A.p)no('La B costa meno della A, o uguale.');
 var en=da(S.en),va=da(S.va);if(en&&festa(en))no('La conferma scade '+g(en)+', che è festa.');if(en&&en<oggi)no('La data per la conferma è già passata.');if(en&&va&&va<en)no('La validità finisce prima della data per la conferma.');
 ['t1','t2'].forEach(function(k){if(!S[k])return;var d=da(S[k]);if(festa(d))no('La telefonata di '+g(d)+' cade in un giorno di festa.');else if(d<oggi)no('La telefonata di '+g(d)+' è già passata.');else if(va&&d>va)no('La telefonata di '+g(d)+' è dopo la scadenza.')});
 if(S.G.zona&&S.pg.gr&&!S.zona)no('C’è l’esclusiva di zona ma manca la zona.');
 var lu=fogli.filter(function(o){return o.classList.contains('no')}).length;if(lu)no(lu===1?'Una pagina ha troppo testo: è quella bordata di arancio.':lu+' pagine hanno troppo testo: sono quelle bordate di arancio.');else ok(fogli.length+' pagine, il testo ci sta.');
 var esp=(S.G.data&&S.pg.gr?+S.max:0),ac=acc(S[S.co].p);$('esp').innerHTML='<b>Quanto rischi tu:</b> '+eu(ac)+' di acconto da rendere'+(esp?', '+eu(esp)+' di penale':'')+(S.G.fermo?', una quota mensile':'')+(S.G.trenta?', e con i trenta giorni tutto l’incassato, '+eu(S[S.co].p):'')+'.';
 var on=dataOnline();$('cal').innerHTML=on?'Con la conferma '+g(en)+' e i materiali in due giorni lavorativi, si consegna entro <b>'+g(on)+'</b>. Le feste e i giorni del viaggio (22–26 gennaio) sono già tolti.':'';
 $('con').innerHTML=L.sort(function(x,y){return y[0]-x[0]}).map(function(l){return '<p class="'+(l[0]?'no':'')+'"><i></i><span>'+esc(l[1])+'</span></p>'}).join('');$('msg').value=messaggio();$('apr').hidden=$('npg').hidden=S.mm==='f';
 var n=L.filter(function(l){return l[0]}).length;$('z7').textContent=n?(n===1?'una cosa da sistemare':n+' cose da sistemare'):'tutto a posto';
 $('z1').textContent=S.cl.n||'';$('z2').textContent=pl(eu(S.A.p)+' o '+eu(S.B.p));$('z3').textContent=S.v.length+' voci';$('z4').textContent=S.gg+' giorni, acconto '+S.ac+'%';$('z5').textContent=Object.keys(S.G).filter(function(k){return S.G[k]}).length+' su '+Object.keys(GAR).length;$('z6').textContent=slot().join(' o ')}
/* ---------- il modulo ---------- */
function leggi(k){return k.split('.').reduce(function(o,p){return o[p]},S)}function scrivi(k,v){var p=k.split('.'),u=p.pop();p.reduce(function(o,q){return o[q]},S)[u]=v}
var att=0;function dopo(){clearTimeout(att);pronto(0);att=setTimeout(function(){disegna();salva()},260)}
function riempi(){[].forEach.call(document.querySelectorAll('[data-k]'),function(e){var v=leggi(e.dataset.k);e.value=v==null?'':e.type==='number'||e.dataset.k==='num'?v:forma(v)});[].forEach.call(document.querySelectorAll('[data-s]'),function(e){[].forEach.call(e.children,function(b){b.classList.toggle('on',String(S[e.dataset.s])===b.dataset.v)})});[].forEach.call($('pre').children,function(b){b.classList.toggle('on',b.dataset.v===S.k)});
 $('pag').innerHTML=pagine.map(function(p){return '<button type="button" data-v="'+p[0]+'" class="'+(S.pg[p[0]]?'on':'')+'">'+p[1]+'</button>'}).join('');$('gar').innerHTML=Object.keys(GAR).map(function(k){var q=GAR[k];return '<label class="ga"><input type="checkbox" data-g="'+k+'"'+(S.G[k]?' checked':'')+'><b>'+X(q.t)+'</b><span>'+X(metti(q.a))+'</span></label>'}).join('');$('zo').hidden=!S.G.zona;qualeListino();voci()}
function voci(){$('voci').innerHTML=S.v.map(function(v,i){return '<div class="vo" data-i="'+i+'"><div class="g"><button type="button" class="'+(v[0]==='b'?'b':'')+'" data-a="t">'+(v[0]==='b'?'solo B':'A e B')+'</button><input data-a="1" value="'+esc(forma(v[1])).replace(/"/g,'&quot;')+'" aria-label="Voce"><input data-a="3" type="number" inputmode="numeric" value="'+v[3]+'" aria-label="Euro"><button type="button" data-a="x" aria-label="Togli">×</button></div><textarea data-a="2" aria-label="Cosa comprende">'+esc(forma(v[2]))+'</textarea></div>'}).join('')}
$('voci').addEventListener('input',function(e){var i=e.target.closest('.vo').dataset.i,a=e.target.dataset.a;S.v[i][a]=a==='3'?+e.target.value||0:e.target.value;dopo()});
$('voci').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var i=b.closest('.vo').dataset.i;if(b.dataset.a==='t')S.v[i][0]=S.v[i][0]==='b'?'ab':'b';else S.v.splice(i,1);voci();dopo()});
$('piu').onclick=function(){S.v.push(['b','Voce nuova','',0]);voci();dopo()};
/* il listino nuovo, da confermare: A 1.490 + 49 al mese, B 2.290 + 99, per partire 600 o 900 */
var LIS=['sito','location','tavola','shop'];
/* penale proporzionata al prezzo: 20/100 sotto i 500 €, 30/150 sotto i 1.000, poi 50/300 */
function pena(){var a=+S.A.p;S.pen=a<500?20:a<1000?30:50;S.max=a<500?100:a<1000?150:300}
function listino(n){var o=BASE[S.k];if(LIS.indexOf(S.k)<0)n=0;S.A.p=n?1490:o.A.p;S.A.m=n?49:o.A.m;S.B.p=n?2290:o.B.p;S.B.m=n?99:o.B.m;S.ac=n?40:25;pena();pari()}
function qualeListino(){[].forEach.call($('lis').children,function(b){b.classList.toggle('on',(b.dataset.v==='n')===(+S.A.p===1490&&+S.B.p===2290))});$('lis').parentNode.hidden=LIS.indexOf(S.k)<0}
$('lis').onclick=function(e){var b=e.target.closest('button');if(!b)return;listino(b.dataset.v==='n');riempi();dopo()};
function pari(){var d=+S.A.p-som('a'),i=S.v.findIndex(function(v){return v[0]==='ab'});if(i>=0)S.v[i][3]=Math.max(0,+S.v[i][3]+d);d=+S.B.p-som('b');i=S.v.findIndex(function(v){return v[0]==='b'});if(i>=0)S.v[i][3]=Math.max(0,+S.v[i][3]+d);}
$('tor').onclick=function(){pari();voci();dopo()};
document.addEventListener('input',function(e){var k=e.target.dataset&&e.target.dataset.k;if(k){scrivi(k,e.target.type==='number'?+e.target.value||0:e.target.value);if(k==='num')S.nm=0;if((k==='cl.n'||k==='data')&&S.nm){S.num=numero();document.querySelector('[data-k=num]').value=S.num}dopo()}});
document.addEventListener('change',function(e){var k=e.target.dataset&&e.target.dataset.g;if(k){S.G[k]=e.target.checked?1:0;$('zo').hidden=!S.G.zona;dopo()}});
document.addEventListener('click',function(e){var b=e.target.closest('[data-s] button');if(b){var s=b.parentNode.dataset.s;S[s]=s==='fo'?+b.dataset.v:b.dataset.v;riempi();dopo()}});
$('pag').onclick=function(e){var b=e.target.closest('button');if(!b)return;S.pg[b.dataset.v]=S.pg[b.dataset.v]?0:1;b.classList.toggle('on');dopo()};
$('pre').innerHTML=Object.keys(BASE).map(function(k){return '<button type="button" data-v="'+k+'">'+BASE[k].n+'</button>'}).join('');
$('pre').onclick=function(e){var b=e.target.closest('button');if(!b)return;S=nuovo(b.dataset.v);listino(1);S.num=numero();riempi();dopo()};
/* ---------- memoria ---------- */
var CH='umbra-preventivi';function tutti(){try{return JSON.parse(localStorage.getItem(CH)||'[]')}catch(e){return []}}
function salva(){try{var l=tutti().filter(function(x){return x.id!==S.id});if(S.cl.n)l.unshift(S);localStorage.setItem(CH,JSON.stringify(l.slice(0,60)))}catch(e){$('sal').textContent='qui non riesco a salvare'}elenco()}
function elenco(){var l=tutti();$('z8').textContent=l.length?String(l.length):'nessuno';$('arc').innerHTML=l.map(function(x){return '<button type="button" class="ghost" style="text-align:left" data-id="'+x.id+'"><b style="color:#fff;font-weight:640">'+esc(x.cl.n)+'</b><br>'+esc(x.num)+', '+pl(eu(x.A.p)+' o '+eu(x.B.p))+'</button>'}).join('')||'<p class="nota">Il primo si salva appena scrivi il nome del cliente.</p>'}
$('arc').onclick=function(e){var b=e.target.closest('button');if(!b)return;var x=tutti().filter(function(q){return q.id===b.dataset.id})[0];if(x){S=x;riempi();disegna();scrollTo(0,0);document.querySelector('.col').scrollTop=0}};
function copia(t,b){var o=b.textContent,f=function(){b.textContent='Copiato';setTimeout(function(){b.textContent=o},1500)};if(navigator.clipboard)navigator.clipboard.writeText(t).then(f,function(){vecchia()});else vecchia();function vecchia(){var a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy');f()}catch(e){}a.remove()}}
$('cop').onclick=function(){copia($('msg').value,this)};$('apr').onclick=function(){window.open(pagCli(),'_blank')};
$('lin').onclick=function(){copia(location.href.split('#')[0]+'#'+encodeURIComponent(JSON.stringify(S)),this)};
/* ---------- il PDF: legge i fogli e li riscrive come testo vero ---------- */
function carica(u){return new Promise(function(ok,no){if(document.querySelector('script[src="'+u+'"]'))return ok();var s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
function byte(u){return fetch(u).then(function(r){return r.arrayBuffer()})}
var FT={a4:[.878,.21],a6:[.878,.21],s:[.99,.31],i:[.99,.31],m:[1.025,.275]};
function quale(c){var f=c.fontFamily;return /Plex/.test(f)?'m':/Instrument/.test(f)?(c.fontStyle==='italic'?'i':'s'):(+c.fontWeight>=560?'a6':'a4')}
function colore(s){var m=s.match(/[\d.]+/g);return m&&{r:+m[0]/255,g:+m[1]/255,b:+m[2]/255,a:m[3]===undefined?1:+m[3]}}
function tondo(w,h,r){r=Math.min(r,w/2,h/2);return r<.05?'M0 0H'+w+'V'+h+'H0Z':'M'+r+' 0H'+(w-r)+'A'+r+' '+r+' 0 0 1 '+w+' '+r+'V'+(h-r)+'A'+r+' '+r+' 0 0 1 '+(w-r)+' '+h+'H'+r+'A'+r+' '+r+' 0 0 1 0 '+(h-r)+'V'+r+'A'+r+' '+r+' 0 0 1 '+r+' 0Z'}
function pdf(){var L;return Promise.all([carica('pdf-lib.min.js'),carica('fontkit.umd.min.js'),document.fonts.ready]).then(function(){L=window.PDFLib;return Promise.all([L.PDFDocument.create()].concat(Object.keys(FT).map(function(k){return byte('f/'+k+'.ttf')})))}).then(function(R){var doc=R[0],fo={};doc.registerFontkit(window.fontkit);return Promise.all(Object.keys(FT).map(function(k,i){return doc.embedFont(R[i+1],{subset:false}).then(function(f){fo[k]=f})})).then(function(){return doc.embedJpg(eclissi())}).then(function(img){
 doc.setTitle('Umbra · Preventivo '+S.num+(S.cl.n?' per '+S.cl.n:''));doc.setAuthor('Umbra Agency');doc.setLanguage('it');
 var W=148/25.4*72,H=210/25.4*72;fogli.forEach(function(o){var p=o.firstChild,b=p.getBoundingClientRect(),z=b.width/p.offsetWidth,k=W/b.width,pg=doc.addPage([W,H]),rgb=function(c){return L.rgb(c.r,c.g,c.b)};
  function R4(r){return {x:(r.left-b.left)*k,y:(r.top-b.top)*k,w:r.width*k,h:r.height*k}}
  function trac(d,x,y,o2){pg.drawSvgPath(d,Object.assign({x:x,y:H-y},o2))}
  (function giro(e){if(e.nodeType===3){testo(e);return}if(e.nodeType!==1)return;var c=getComputedStyle(e);if(c.display==='none')return;var r=R4(e.getBoundingClientRect()),n=e.tagName.toLowerCase();
   if(n==='img'){pg.drawImage(img,{x:0,y:0,width:W,height:H});return}
   if(n==='svg'){var q=e.querySelector('path'),cf=colore(getComputedStyle(q).fill);trac(q.getAttribute('d'),r.x,r.y,{color:rgb(cf),scale:r.w/20});return}
   var bg=colore(c.backgroundColor),pk=k*z,ra=c.borderTopLeftRadius.indexOf('%')>0?r.w/2:parseFloat(c.borderTopLeftRadius)*pk,bt=parseFloat(c.borderTopWidth)*pk,bb=parseFloat(c.borderBottomWidth)*pk,bl=parseFloat(c.borderLeftWidth)*pk;
   if(bg&&bg.a>0)trac(tondo(r.w,r.h,ra),r.x,r.y,{color:rgb(bg),opacity:bg.a});
   if(bt&&bb&&bl){var cb=colore(c.borderTopColor);trac(tondo(r.w-bt,r.h-bt,Math.max(0,ra-bt/2)),r.x+bt/2,r.y+bt/2,{borderColor:rgb(cb),borderWidth:bt})}
   else{if(bt)pg.drawRectangle({x:r.x,y:H-r.y-bt,width:r.w,height:bt,color:rgb(colore(c.borderTopColor))});if(bb)pg.drawRectangle({x:r.x,y:H-r.y-r.h,width:r.w,height:bb,color:rgb(colore(c.borderBottomColor))});if(bl)pg.drawRectangle({x:r.x,y:H-r.y-r.h,width:bl,height:r.h,color:rgb(colore(c.borderLeftColor))})}
   if(n==='a'){var an=doc.context.obj({Type:'Annot',Subtype:'Link',Rect:[r.x,H-r.y-r.h,r.x+r.w,H-r.y],Border:[0,0,0],A:{Type:'Action',S:'URI',URI:L.PDFString.of(e.href)}});pg.node.set(L.PDFName.of('Annots'),doc.context.obj([doc.context.register(an)]))}
   [].forEach.call(e.childNodes,giro)})(p);
  function testo(t){var s=t.nodeValue;if(!s.trim())return;var c=getComputedStyle(t.parentNode),f=quale(c),px=parseFloat(c.fontSize),sz=px*z*k,as=Math.round(FT[f][0]*px)*z*k,ls=c.letterSpacing==='normal'?0:parseFloat(c.letterSpacing)*z*k,co=colore(c.color),up=c.textTransform==='uppercase',re=px>19?/\S/g:/\S+/g,m,rg=document.createRange();
   if(ls)pg.pushOperators(L.setCharacterSpacing(ls));
   while((m=re.exec(s))){rg.setStart(t,m.index);rg.setEnd(t,m.index+m[0].length);var q=rg.getClientRects()[0];if(!q||!q.width)continue;var x=(q.left-b.left)*k,y=(q.top-b.top)*k+as;pg.drawText(up?m[0].toUpperCase():m[0],{x:x,y:H-y,size:sz,font:fo[f],color:rgb(co)})}
   if(ls)pg.pushOperators(L.setCharacterSpacing(0))}});
 return doc.save()})})}
var fatto=null;function nomeFile(){return 'Umbra - Preventivo - '+(S.cl.n||'bozza').replace(/[^0-9A-Za-zÀ-ÿ ._-]/g,'').trim()+'.pdf'}
function pronto(v){if(!v){fatto=null;$('b2').textContent='Prepara il PDF';$('b3').hidden=true}else{$('b2').textContent='Manda il PDF';$('b3').hidden=false}}
function giu(){var a=document.createElement('a');a.href=URL.createObjectURL(fatto);a.download=nomeFile();document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},6000)}
$('b2').onclick=function(){var t=this;if(fatto){var f=new File([fatto],nomeFile(),{type:'application/pdf'});if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f]}).catch(function(){});else giu();return}t.textContent='Un attimo…';clearTimeout(att);disegna();salva();pdf().then(function(b){fatto=new Blob([b],{type:'application/pdf'});pronto(1)},function(e){console.error(e);t.textContent='Non è riuscito, riprova'})};
$('b3').onclick=giu;
$('b1').onclick=function(){var v=document.body.dataset.v==='c'?'v':'c';document.body.dataset.v=v;this.textContent=v==='c'?'Anteprima':'Torna al modulo';if(v==='v'){disegna();scrollTo(0,0)}};
var lw=innerWidth;addEventListener('resize',function(){if(innerWidth!==lw){lw=innerWidth;disegna()}});
/* ---------- via ---------- */
/* #p=… apre qui un preventivo già mandato come pagina, per cambiarlo */
function daPagina(t){var L=window.PREV_LINK.leggi(t),n=nuovo(L.k);n.off=L.off;n.fo=L.fo;n.cl={n:L.n,r:L.r,d:''};n.demo=L.demo;n.co=L.co;['A','B'].forEach(function(q){n[q]={t:L[q].t,p:L[q].p,m:L[q].m,x:L[q].x,i:L[q].i.join('\n')}});n.pe=L.pe;n.fr=L.fr;n.gg=L.gg;n.ac=L.ac;if(L.en)n.en=L.en;if(L.va)n.va=L.va;n.dal=L.dal;n.pen=L.pen;n.max=L.max;n.G=L.G;Object.keys(n.G).forEach(function(k){n.G[k]=n.G[k]?1:0});n.zona=L.zona;n.pg.cp=0;n.h1='Due modi,';n.h2='uno si sceglie.';S=n;S.num=numero();return S}
try{if(/^#p=/.test(location.hash)){daPagina(location.hash.slice(3));history.replaceState(null,'',location.pathname)}else if(location.hash.length>3){S=JSON.parse(decodeURIComponent(location.hash.slice(1)));if(!S.cl||!S.A)S=null;history.replaceState(null,'',location.pathname)}}catch(e){S=null}
if(!S){S=tutti()[0]||null}if(S&&!S.mm)S.mm='p';if(!S){S=nuovo('sito');listino(1);S.num=numero()}
riempi();elenco();(document.fonts?document.fonts.ready:Promise.resolve()).then(function(){Promise.all(['400 14px Archivo','640 14px Archivo','400 30px "Instrument Serif"','italic 400 30px "Instrument Serif"','500 10px "Plex Mono"'].map(function(f){return document.fonts.load(f)})).then(disegna,disegna)});
window.__q={libero:function(){return fogli.map(function(o){return [o.firstChild.className,Math.round(libero(o.firstChild)*10)/10,o.className]})},stato:function(){return S},set:function(k,v){scrivi(k,v);riempi();disegna()},pdf:pdf,disegna:disegna,tipo:function(k){S=nuovo(k);S.num=numero();riempi();disegna()}};
})();
