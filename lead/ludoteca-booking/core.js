/* Trottola · nucleo condiviso della piattaforma d'esempio.
   Un solo archivio (localStorage, con riserva in memoria) letto e scritto da tre facce:
   sito delle famiglie, gestionale dello staff, app delle famiglie.
   Nella versione vera questo file diventa il database (Postgres) con le sue API. */
(function(){
'use strict';
var T=window.T={},KEY='trottola-demo-v3';T.v=3;

/* ---------- date e formati ---------- */
var GG=['domenica','lunedì','martedì','mercoledì','giovedì','venerdì','sabato'],G3=['dom','lun','mar','mer','gio','ven','sab'];
var MM=['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'],M3=['gen','feb','mar','apr','mag','giu','lug','ago','set','ott','nov','dic'];
T.GG=GG;T.G3=G3;T.MM=MM;T.M3=M3;
function pad(n){return(n<10?'0':'')+n}
T.pad=pad;
T.iso=function(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
T.date=function(s){var p=s.split('-');return new Date(+p[0],p[1]-1,+p[2],12)};
T.today=function(){var d=new Date();d.setHours(12,0,0,0);return d};
T.add=function(d,n){var x=new Date(d.getTime());x.setDate(x.getDate()+n);x.setHours(12,0,0,0);return x};
T.days=function(a,b){return Math.round((T.date(b)-T.date(a))/864e5)};
T.min=function(h){var p=h.split(':');return p[0]*60+ +p[1]};
T.now=function(){var d=new Date();return pad(d.getHours())+':'+pad(d.getMinutes())};
T.fmt={
  day:function(s){var d=T.date(s);return GG[d.getDay()]+' '+d.getDate()+' '+MM[d.getMonth()]},
  short:function(s){var d=T.date(s);return G3[d.getDay()]+' '+d.getDate()+' '+M3[d.getMonth()]},
  dm:function(s){var d=T.date(s);return d.getDate()+' '+MM[d.getMonth()]},
  dow:function(s){return GG[T.date(s).getDay()]},
  eur:function(n){var r=Math.round(n*100)/100,s=Math.abs(r).toFixed(r%1?2:0).replace('.',',');s=s.replace(/\B(?=(\d{3})+(?!\d))/g,'.');return(r<0?'−':'')+s+' €'},
  when:function(s){var k=T.days(T.iso(T.today()),s);return k===0?'oggi':k===1?'domani':k===-1?'ieri':k>1?'tra '+k+' giorni':k+' giorni fa'}
};
T.esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};

/* ---------- catalogo d'esempio ---------- */
T.PKG={
  gioco:{id:'gioco',name:'Gioco libero',shape:'arco',per:15,min:10,max:30,
    blurb:'Sala riservata e tutta l\'area gioco per voi, con la merenda: succhi, pizzette e patatine.',
    incl:['Sala riservata per 2 ore e mezza','Tutta l\'area gioco','Merenda salata e bibite']},
  animata:{id:'animata',name:'Festa animata',shape:'tri',per:20,min:12,max:30,
    blurb:'Tutto il Gioco libero, più un animatore per l\'intera festa: giochi a squadre, baby dance e bolle giganti.',
    incl:['Tutto il Gioco libero','Un animatore per tutta la festa','Giochi a squadre e baby dance']},
  laboratorio:{id:'laboratorio',name:'Festa laboratorio',shape:'quad',per:23,min:8,max:16,
    blurb:'Un laboratorio a scelta in Atelier (slime, pizza o piccoli scienziati): ognuno porta a casa quello che ha fatto.',
    incl:['Atelier riservato per 2 ore e mezza','Laboratorio con tutti i materiali','Merenda salata e bibite']}
};
T.EXTRAS=[
  {id:'torta',name:'Torta con il nome',per:3,note:'pan di Spagna e crema, fragole o cioccolato'},
  {id:'animatore',name:'Un animatore in più',flat:70,note:'consigliato oltre i 20 bambini'},
  {id:'gadget',name:'Sacchetti regalo',per:3.5,note:'uno per ogni bambino, all\'uscita'},
  {id:'trucca',name:'Truccabimbi',flat:60,note:'un\'ora, colori adatti alla pelle dei bambini'},
  {id:'genitori',name:'Merenda per i genitori',flat:50,note:'fino a 15 adulti'}
];
T.EX={};T.EXTRAS.forEach(function(e){T.EX[e.id]=e});
T.ROOMS={aquilone:{id:'aquilone',name:'Sala Aquilone',cap:30},girandola:{id:'girandola',name:'Sala Girandola',cap:16},atelier:{id:'atelier',name:'Atelier',cap:16}};
T.ROOM_ORDER=['aquilone','girandola','atelier'];
T.LABS=[
  {key:'lego',dow:3,start:'17:00',end:'18:15',title:'Lego e robot',ages:'7-11 anni',seats:8,price:14,blurb:'Costruiamo un piccolo robot e gli insegniamo a muoversi.'},
  {key:'inglese',dow:5,start:'17:00',end:'18:00',title:'Inglese giocando',ages:'3-5 anni',seats:8,price:12,blurb:'Canzoni, carte e giochi di movimento, tutto in inglese.'},
  {key:'slime',dow:6,start:'10:30',end:'11:45',title:'Slime e colori',ages:'4-8 anni',seats:10,price:12,blurb:'Slime, glitter e colori sicuri: si porta a casa in un barattolo.'},
  {key:'chef',dow:0,start:'10:30',end:'12:00',title:'Piccoli chef',ages:'5-10 anni',seats:8,price:15,blurb:'Impastiamo, decoriamo e cuociamo i biscotti.',dec:'Biscotti di Natale'}
];
T.DEPOSIT=.3;T.LEAD=2; /* acconto 30%, si prenota con almeno 2 giorni di anticipo */
T.CLOSED=['12-24','12-25','12-31','01-01'];T.HOLI=['12-08','12-26','01-06','04-25','05-01','06-02','08-15','11-01'];
T.festivo=function(s){var g=T.date(s).getDay();return g===0||g===6||T.HOLI.indexOf(s.slice(5))>=0};
T.slots=function(s){var g=T.date(s).getDay();if(T.CLOSED.indexOf(s.slice(5))>=0)return[];if(T.festivo(s))return[['10:00','12:30'],['15:00','17:30'],['17:45','20:15']];if(g===1)return[];return[['16:30','19:00']]};
T.roomsFor=function(pkg,kids){return pkg==='laboratorio'?['atelier']:(kids<=16?['girandola','aquilone']:['aquilone'])};
function over(a1,a2,b1,b2){return T.min(a1)<T.min(b2)&&T.min(b1)<T.min(a2)}
T.busy=function(st,date,room,a,b,skip){
  for(var i=0;i<st.bookings.length;i++){var x=st.bookings[i];if(x.id!==skip&&x.state!=='annullata'&&x.date===date&&x.room===room&&over(a,b,x.start,x.end))return x}
  if(room==='atelier')for(i=0;i<st.labs.length;i++){var l=st.labs[i];if(l.date===date&&over(a,b,l.start,l.end))return l}
  return null};
T.freeRoom=function(st,date,sl,pkg,kids){var rs=T.roomsFor(pkg,kids);for(var i=0;i<rs.length;i++)if(!T.busy(st,date,rs[i],sl[0],sl[1]))return rs[i];return null};
T.dayInfo=function(st,date,pkg,kids){
  var t=T.iso(T.today()),sl=T.slots(date),out={date:date,slots:[],free:0};
  if(!sl.length){out.state='chiuso';return out}
  if(T.days(t,date)<T.LEAD){out.state='presto';return out}
  sl.forEach(function(s){var r=T.freeRoom(st,date,s,pkg,kids);out.slots.push({start:s[0],end:s[1],room:r});if(r)out.free++});
  out.state=!out.free?'pieno':(out.free===1&&sl.length>1)?'ultimi':'libero';return out};
T.price=function(pkg,kids,extras){var p=T.PKG[pkg],lines=[{l:p.name,q:kids+' × '+T.fmt.eur(p.per),v:p.per*kids}];
  (extras||[]).forEach(function(id){var e=T.EX[id];if(e)lines.push({l:e.name,q:e.per?kids+' × '+T.fmt.eur(e.per):'',v:e.per?e.per*kids:e.flat})});
  var tot=0;lines.forEach(function(x){tot+=x.v});tot=Math.round(tot*100)/100;var dep=Math.round(tot*T.DEPOSIT);
  return{lines:lines,total:tot,deposit:dep,balance:Math.round((tot-dep)*100)/100}};
T.labTitle=function(L,date){return L.dec&&T.date(date).getMonth()===11?L.dec:L.title};

/* ---------- archivio ---------- */
var mem=null,subs=[],emb=window.parent!==window;
T.embedded=emb;
function topGet(){try{return window.top.__trottola||null}catch(e){return null}}
function topSet(s){try{window.top.__trottola=s}catch(e){}}
T.load=function(){var s=null;
  try{var raw=localStorage.getItem(KEY);if(raw)s=JSON.parse(raw)}catch(e){s=null}
  if(!s)s=topGet()||mem;
  if(!s||s.v!==T.v||s.day!==T.iso(T.today())){s=T.seed(s);T.save(s,'seed',true)}
  mem=s;return s};
T.save=function(s,why,quiet){s.rev=(s.rev||0)+1;mem=s;topSet(s);
  try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}
  if(!quiet)T.tell({t:'trottola:changed',why:why||''})};
T.reset=function(){try{localStorage.removeItem(KEY)}catch(e){}topSet(null);mem=null;var s=T.seed(null);T.save(s,'reset');return s};
T.tell=function(m){if(emb){try{window.parent.postMessage(m,location.origin)}catch(e){}}};
T.on=function(f){subs.push(f)};
var pend=0;function fire(why){if(pend)return;pend=requestAnimationFrame(function(){pend=0;var s=T.load();subs.forEach(function(f){f(s,why)})})}
addEventListener('storage',function(e){if(e.key===KEY)fire('storage')});
addEventListener('message',function(e){if(e.origin!==location.origin||!e.data)return;var t=e.data.t;
  if(t==='trottola:changed')fire(e.data.why||'relay')});

/* ---------- azioni ---------- */
function nextId(st){var n=1200;st.bookings.forEach(function(b){var k=+b.id.slice(2);if(k>=n)n=k+1});return'F-'+n}
function note(st,kind,text){st.notices.unshift({id:'n'+Date.now()+Math.floor(Math.random()*999),ts:new Date().toISOString(),kind:kind,text:text,seen:false})}
T.book=function(st,o){
  var pr=T.price(o.pkg,o.kids,o.extras),id=nextId(st);
  if(!st.flags.visitor){
    st.bookings.forEach(function(b){if(b.fam==='me')b.fam='other'});
    st.labs.forEach(function(l){l.enrolled.forEach(function(e){if(e.fam==='me')e.fam='other'})});
    st.notices=[];st.flags.visitor=true;
    st.card={owner:o.child,code:st.card.code,total:10,used:0,log:[]}}
  st.family={parent:o.parent.split(' ')[0],full:o.parent,child:o.child,age:o.age};
  var b={id:id,fam:'me',src:'sito',pkg:o.pkg,date:o.date,start:o.start,end:o.end,room:o.room,kids:o.kids,age:o.age,child:o.child,parent:o.parent,
    phone:o.phone||'',allergy:o.allergy||'',extras:o.extras.slice(),total:pr.total,deposit:pr.deposit,paidDeposit:true,paidBalance:false,
    state:'acconto',created:new Date().toISOString(),rsvp:[],invited:Math.max(o.kids-1,1),checkin:[],seen:false};
  st.bookings.push(b);st.pay.push({d:T.iso(T.today()),amt:pr.deposit,kind:'acconto',ref:id,via:'online',who:o.parent});
  note(st,'acconto','Acconto di '+T.fmt.eur(pr.deposit)+' ricevuto: la festa di '+o.child+' è bloccata per '+T.fmt.day(o.date)+' alle '+o.start+'. Lo staff la conferma a breve.');
  st.flags.last=id;return b};
T.find=function(st,id){for(var i=0;i<st.bookings.length;i++)if(st.bookings[i].id===id)return st.bookings[i];return null};
T.findLab=function(st,id){for(var i=0;i<st.labs.length;i++)if(st.labs[i].id===id)return st.labs[i];return null};
T.confirm=function(st,id){var b=T.find(st,id);if(!b)return;
  if(!b.paidDeposit){b.paidDeposit=true;st.pay.push({d:T.iso(T.today()),amt:b.deposit,kind:'acconto',ref:b.id,via:'cassa',who:b.parent})}
  b.state='confermata';b.confirmedAt=new Date().toISOString();
  if(b.fam==='me')note(st,'conferma','La festa di '+b.child+' è confermata. Vi aspettiamo '+T.fmt.day(b.date)+' alle '+b.start+' in '+T.ROOMS[b.room].name+'.')};
T.payBalance=function(st,id){var b=T.find(st,id);if(!b||b.paidBalance)return;b.paidBalance=true;
  st.pay.push({d:T.iso(T.today()),amt:Math.round((b.total-b.deposit)*100)/100,kind:'saldo',ref:b.id,via:'cassa',who:b.parent})};
T.rsvp=function(st,id,r){var b=T.find(st,id);if(!b)return;b.rsvp.push({n:r.n,s:r.s,a:r.a||'',ts:new Date().toISOString(),fresh:true});
  if(b.fam==='me')note(st,'rsvp',r.n+(r.s==='si'?' viene':' non può venire')+' alla festa di '+b.child+(r.a?' (segnala: '+r.a+')':'')+'.')};
T.enroll=function(st,id,o){var l=T.findLab(st,id);if(!l||l.enrolled.length>=l.seats)return false;
  l.enrolled.push({child:o.child,age:o.age,parent:o.parent||'',fam:'me',present:false,ts:new Date().toISOString()});
  note(st,'lab','Iscrizione fatta: '+o.child+' a '+l.title+', '+T.fmt.day(l.date)+' alle '+l.start+'. Si paga all\'ingresso.');return true};
T.punch=function(st){var c=st.card;if(c.used>=c.total)return false;c.used++;c.log.unshift({d:T.iso(T.today()),t:T.now()});
  note(st,'ingresso','Ingresso registrato sulla tessera di '+c.owner+': ne restano '+(c.total-c.used)+'.');return true};
T.mine=function(st){return st.bookings.filter(function(b){return b.fam==='me'&&b.state!=='annullata'&&b.date>=T.iso(T.today())}).sort(function(a,b){return a.date<b.date?-1:a.date>b.date?1:T.min(a.start)-T.min(b.start)})};
T.myLabs=function(st){var t=T.iso(T.today()),out=[];st.labs.forEach(function(l){if(l.date>=t)l.enrolled.forEach(function(e){if(e.fam==='me')out.push({lab:l,e:e})})});
  return out.sort(function(a,b){return a.lab.date<b.lab.date?-1:1})};
T.allergies=function(b){var out=[];if(b.allergy)out.push({n:b.child,a:b.allergy,host:true});b.rsvp.forEach(function(r){if(r.s==='si'&&r.a)out.push({n:r.n,a:r.a})});return out};
T.counts=function(b){var si=0,no=0;b.rsvp.forEach(function(r){r.s==='si'?si++:no++});return{si:si,no:no,wait:Math.max(b.invited-si-no,0)}};

/* ---------- invito: link da girare (nella versione vera è un codice opaco risolto dal server) ---------- */
T.inviteData=function(b){var by=T.iso(T.add(T.date(b.date),-3)),t1=T.iso(T.add(T.today(),1)),last=T.iso(T.add(T.date(b.date),-1));if(by<t1)by=t1<last?t1:last<T.iso(T.today())?T.iso(T.today()):last;
  return{id:b.id,n:b.child,a:b.age,d:b.date,s:b.start,e:b.end,r:b.room,p:b.parent.split(' ')[0],by:T.fmt.dm(by)}};
T.inviteUrl=function(b,base){var j=JSON.stringify(T.inviteData(b)),u=btoa(unescape(encodeURIComponent(j))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  return new URL('?invito='+u,base).href};
T.readInvite=function(q){try{q=q.replace(/-/g,'+').replace(/_/g,'/');while(q.length%4)q+='=';return JSON.parse(decodeURIComponent(escape(atob(q))))}catch(e){return null}};

/* ---------- dati d'esempio, sempre attorno a oggi ---------- */
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
var KIDS=['Sofia','Tommaso','Aurora','Edoardo','Ginevra','Riccardo','Beatrice','Mattia','Alice','Lorenzo','Emma','Pietro','Vittoria','Gabriele','Anna','Francesco','Matilde','Andrea','Greta','Diego','Camilla','Nicolò','Bianca','Samuele','Chiara','Elia','Viola','Filippo','Noemi','Davide','Marta','Enea','Irene','Jacopo','Ludovica','Michele','Rebecca','Cesare','Ada','Giacomo'];
var PARENTS=['Marta','Luca','Chiara','Paolo','Elena','Davide','Sara','Marco','Valentina','Stefano','Federica','Alessandro','Silvia','Matteo','Laura','Simone','Giorgia','Fabio'];
var SUR=['Conti','Ferri','Galli','Moretti','Ricci','Marino','Greco','Bruno','Colombo','Rinaldi','Fontana','Serra','Villa','Caruso','Lombardi','Testa','Barbieri','Gatti','Pellegrini','Sala','Neri','Riva'];
var ALL=['arachidi','latte','glutine (celiachia)','uova','frutta a guscio','kiwi'];
T.seed=function(prev){
  var t0=T.today(),ts=T.iso(t0),R=rng(hash(ts+'trottola')),ri=function(a,b){return a+Math.floor(R()*(b-a+1))},pick=function(a){return a[Math.floor(R()*a.length)]};
  var st={v:T.v,day:ts,rev:0,bookings:[],labs:[],pay:[],notices:[],card:null,family:null,flags:{}},seq=1200;
  function guests(n,exclude){var out=[],used={};used[exclude]=1;while(out.length<n){var k=pick(KIDS);if(used[k]&&out.length<KIDS.length-2)continue;used[k]=1;out.push(k)}return out}
  /* laboratori: 4 settimane indietro, 3 avanti */
  for(var k=-28;k<=20;k++){(function(k){var d=T.add(t0,k),ds=T.iso(d),g=d.getDay();
    T.LABS.forEach(function(L){if(L.dow!==g||!T.slots(ds).length)return;
      var n=k<0?L.seats-ri(0,2):Math.max(0,Math.min(L.seats,Math.round(L.seats*(1.05-k*.045))-ri(0,2)));
      if(k>=5&&k<=9&&L.key==='slime')n=L.seats; /* uno pieno, per mostrare la lista d'attesa */
      var en=guests(n,'').map(function(c){return{child:c,age:ri(L.key==='inglese'?3:L.key==='lego'?7:4,L.key==='inglese'?5:L.key==='lego'?11:9),parent:pick(PARENTS)+' '+pick(SUR),fam:'other',present:k<0}});
      st.labs.push({id:'L-'+ds.replace(/-/g,'')+'-'+L.key,key:L.key,title:T.labTitle(L,ds),date:ds,start:L.start,end:L.end,ages:L.ages,seats:L.seats,price:L.price,blurb:L.blurb,room:'atelier',enrolled:en});
      if(k<0&&n)st.pay.push({d:ds,amt:n*L.price,kind:'lab',ref:'L-'+L.key,via:'cassa',who:T.labTitle(L,ds)})})})(k)}
  /* la festa della famiglia d'esempio: il sabato almeno 9 giorni dopo oggi */
  var dd=T.add(t0,9);while(dd.getDay()!==6)dd=T.add(dd,1);
  var famDate=T.iso(dd),fam={parent:'Marta',full:'Marta Bianchi',child:'Giulia',age:6};
  function mk(o){var pr=T.price(o.pkg,o.kids,o.extras);var b={id:'F-'+(seq++),fam:o.fam||'other',src:'seed',pkg:o.pkg,date:o.date,start:o.start,end:o.end,room:o.room,kids:o.kids,age:o.age,child:o.child,
    parent:o.parent,phone:'',allergy:o.allergy||'',extras:o.extras,total:pr.total,deposit:pr.deposit,paidDeposit:o.state!=='richiesta',paidBalance:false,state:o.state,created:o.created,rsvp:[],invited:o.kids-1,checkin:[],seen:true};
    st.bookings.push(b);return b}
  /* feste: un mese indietro, poco più di tre settimane avanti */
  for(k=-30;k<=24;k++){var d=T.add(t0,k),ds=T.iso(d),g=d.getDay(),we=T.festivo(ds);
    T.slots(ds).forEach(function(sl){T.ROOM_ORDER.forEach(function(room){
      if(ds===famDate&&sl[0]==='15:00'&&room==='aquilone')return;
      var p=room==='atelier'?(we?(sl[0]==='10:00'?0:.4):((g===2||g===4)?.3:0)):we?(sl[0]==='10:00'?(room==='aquilone'?.4:.45):room==='aquilone'?.85:.7):(room==='aquilone'?.3:.28);
      if(k>10)p*=Math.max(.14,1-(k-10)/13);if(k>=14&&k<=16)p*=.6;
      if(R()>=p)return;
      if(room==='atelier'&&T.busy(st,ds,'atelier',sl[0],sl[1]))return;
      var pkg=room==='atelier'?'laboratorio':(R()<.55?'animata':'gioco'),P=T.PKG[pkg];
      var kids=room==='girandola'?ri(Math.max(P.min,10),16):room==='atelier'?ri(8,16):ri(17,28);
      var ex=[];if(R()<.7)ex.push('torta');if(R()<.45)ex.push('gadget');if(kids>22&&R()<.5)ex.push('animatore');if(R()<.2)ex.push('trucca');if(R()<.25)ex.push('genitori');
      var state=k<0?'svolta':k===0?'confermata':k<=6?(R()<.82?'confermata':'acconto'):(R()<.55?'confermata':R()<.75?'acconto':'richiesta');
      var created=T.iso(T.add(d,-ri(9,38)));if(created>ts)created=T.iso(T.add(t0,-ri(0,3)));
      var child=pick(KIDS),b=mk({pkg:pkg,date:ds,start:sl[0],end:sl[1],room:room,kids:kids,age:ri(3,10),child:child,parent:pick(PARENTS)+' '+pick(SUR),extras:ex,state:state,created:created,allergy:R()<.1?pick(ALL):''});
      if(b.paidDeposit)st.pay.push({d:created,amt:b.deposit,kind:'acconto',ref:b.id,via:'online',who:b.parent});
      var ended=k<0||(k===0&&T.min(sl[1])<=T.min(T.now()));
      if(ended){b.paidBalance=true;st.pay.push({d:ds,amt:Math.round((b.total-b.deposit)*100)/100,kind:'saldo',ref:b.id,via:'cassa',who:b.parent})}
      if(k>=0&&k<=12){var yes=Math.round(kids*(k<=3?.82:.55)),no=ri(0,2);
        guests(yes+no,child).forEach(function(n,i){b.rsvp.push({n:n,s:i<yes?'si':'no',a:i<yes&&R()<.11?pick(ALL):''})});
        if(k===0&&T.min(sl[0])<=T.min(T.now()))b.checkin=b.rsvp.filter(function(r){return r.s==='si'}).map(function(r){return r.n}).slice(0,ended?99:Math.max(yes-2,0)).concat([child])}
    })})}
  /* la famiglia d'esempio dell'app */
  var gb=mk({fam:'me',pkg:'animata',date:famDate,start:'15:00',end:'17:30',room:'aquilone',kids:18,age:6,child:fam.child,parent:fam.full,extras:['torta','gadget'],state:'confermata',created:T.iso(T.add(t0,-5))});
  st.pay.push({d:gb.created,amt:gb.deposit,kind:'acconto',ref:gb.id,via:'online',who:gb.parent});
  guests(12,'Giulia').forEach(function(n,i){gb.rsvp.push({n:n,s:i<10?'si':'no',a:i===2?'arachidi':i===6?'latte':''})});
  var myLab=null;st.labs.forEach(function(l){if(!myLab&&l.key==='slime'&&l.date>ts&&l.enrolled.length<l.seats)myLab=l});
  if(myLab)myLab.enrolled.push({child:'Giulia',age:6,parent:fam.full,fam:'me',present:false});
  st.family=fam;
  st.card={owner:'Giulia',code:'TR-'+ri(2100,9800),total:10,used:3,log:[{d:T.iso(T.add(t0,-4)),t:'16:40'},{d:T.iso(T.add(t0,-11)),t:'17:05'},{d:T.iso(T.add(t0,-18)),t:'16:15'}]};
  st.notices=[
    {id:'n1',ts:new Date(T.add(t0,-4).getTime()).toISOString(),kind:'conferma',text:'La festa di Giulia è confermata. Vi aspettiamo '+T.fmt.day(famDate)+' alle 15:00 in Sala Aquilone.',seen:true},
    {id:'n2',ts:new Date(T.add(t0,-5).getTime()).toISOString(),kind:'acconto',text:'Acconto di '+T.fmt.eur(gb.deposit)+' ricevuto: la festa di Giulia è bloccata.',seen:true}];
  if(myLab)st.notices.unshift({id:'n0',ts:new Date(T.add(t0,-1).getTime()).toISOString(),kind:'lab',text:'Promemoria: '+myLab.title+' '+T.fmt.day(myLab.date)+' alle '+myLab.start+'. Portate un grembiulino.',seen:true});
  /* ingressi del gioco libero e tessere, giorni passati */
  for(k=-30;k<=0;k++){d=T.add(t0,k);g=d.getDay();if(!T.slots(T.iso(d)).length)continue;var n=T.festivo(T.iso(d))?ri(10,22):ri(4,12);if(k===0)n=Math.round(n*.6);
    st.pay.push({d:T.iso(d),amt:n*8,kind:'ingressi',ref:'',via:'cassa',who:n+' ingressi'});if(R()<.3)st.pay.push({d:T.iso(d),amt:70,kind:'tessera',ref:'',via:'cassa',who:'Tessera 10 ingressi'})}
  /* quello che il visitatore aveva già fatto resta, se è ancora nel futuro */
  if(prev&&prev.v===T.v&&prev.flags&&prev.flags.visitor){
    st.bookings.forEach(function(b){if(b.fam==='me')b.fam='other'});st.labs.forEach(function(l){l.enrolled.forEach(function(e){if(e.fam==='me')e.fam='other'})});
    (prev.bookings||[]).forEach(function(b){if(b.src==='sito'&&b.date>=ts){b.id='F-'+(seq++);st.bookings.push(b)}});
    (prev.labs||[]).forEach(function(pl){pl.enrolled.forEach(function(e){if(e.fam==='me'){var l=T.findLab(st,pl.id);if(l&&l.enrolled.length<l.seats)l.enrolled.push(e)}})});
    st.family=prev.family;st.card=prev.card;st.notices=(prev.notices||[]).slice(0,8);st.flags=prev.flags}
  return st};
})();
