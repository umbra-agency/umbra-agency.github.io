/* Umbra · kit k7: componenti condivisi delle anteprime
   [data-k=open]  stato «aperto adesso» da data-hours (7 righe, 0 = domenica, ["18:00","01:00"])
   [data-k=week]  tabella degli orari con il giorno di oggi in evidenza
   [data-k=book]  prenotazione: giorno, ora, persone, nome, note → WhatsApp, email o DM Instagram
   [data-k=order] ordine: prodotti con quantità, totale, ritiro → stesso invio; evento «k:change»
   K.ics(ev)      scarica un promemoria per il calendario */
(function(){
  var d=document,K=window.K={};
  var DAYS=['domenica','lunedì','martedì','mercoledì','giovedì','venerdì','sabato'];
  var MON=['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'];
  K.DAYS=DAYS;K.MON=MON;
  K.$=function(s,r){return (r||d).querySelector(s)};
  K.$$=function(s,r){return [].slice.call((r||d).querySelectorAll(s))};
  K.eur=function(n){var s=(Math.round(n*100)/100).toFixed(n%1?2:0).replace('.',',');return s+' €'};
  K.day=function(dt){return DAYS[dt.getDay()]+' '+dt.getDate()+' '+MON[dt.getMonth()]};
  K.esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
  function el(tag,cls,html){var e=d.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}
  function cfgOf(node){var s=node.querySelector('script[type="application/json"]');try{return JSON.parse(s?s.textContent:node.getAttribute('data-cfg')||'{}')}catch(e){console.warn('k7: configurazione non valida',e);return{}}}

  /* avviso */
  var tt,toast;
  K.toast=function(msg){if(!toast){toast=el('div','k-toast');toast.setAttribute('role','status');d.body.appendChild(toast)}
    toast.textContent=msg;requestAnimationFrame(function(){toast.classList.add('is-on')});clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('is-on')},4200)};
  K.copy=function(t){if(navigator.clipboard&&navigator.clipboard.writeText)return navigator.clipboard.writeText(t).catch(function(){});
    var a=el('textarea');a.value=t;a.style.position='fixed';a.style.opacity='0';d.body.appendChild(a);a.select();try{d.execCommand('copy')}catch(e){}a.remove();return Promise.resolve()};

  /* invio: WhatsApp, poi email, poi DM Instagram con il testo copiato */
  K.send=function(to,text,subj){to=to||{};
    if(to.wa){window.open('https://wa.me/'+to.wa+'?text='+encodeURIComponent(text),'_blank','noopener');return}
    if(to.mail){location.href='mailto:'+to.mail+'?subject='+encodeURIComponent(subj||'Richiesta dal sito')+'&body='+encodeURIComponent(text);return}
    if(to.ig){K.copy(text).then(function(){K.toast('Messaggio copiato: incollatelo nella chat che si apre.');setTimeout(function(){window.open('https://ig.me/m/'+to.ig,'_blank','noopener')},700)});return}
    K.copy(text);K.toast('Messaggio copiato.')};

  /* orari */
  function mins(h){var p=h.split(':');return +p[0]*60+ +p[1]}
  function slotsOf(spec,day){return spec[(day+7)%7]||[]}
  K.status=function(spec,now){now=now||new Date();var dow=now.getDay(),m=now.getHours()*60+now.getMinutes(),i,s,o,c;
    // fasce di oggi
    s=slotsOf(spec,dow);for(i=0;i<s.length;i++){o=mins(s[i][0]);c=mins(s[i][1]);if(c<=o)c+=1440;if(m>=o&&m<c)return{on:true,text:'Aperto adesso · chiude alle '+s[i][1]}}
    // fasce di ieri che passano la mezzanotte
    s=slotsOf(spec,dow-1);for(i=0;i<s.length;i++){o=mins(s[i][0]);c=mins(s[i][1]);if(c<=o&&m<c)return{on:true,text:'Aperto adesso · chiude alle '+s[i][1]}}
    for(var k=0;k<8;k++){s=slotsOf(spec,dow+k);for(i=0;i<s.length;i++){o=mins(s[i][0]);if(k>0||o>m){return{on:false,text:'Chiuso adesso · apre '+(k===0?'oggi':k===1?'domani':DAYS[(dow+k)%7])+' alle '+s[i][0]}}}}
    return{on:false,text:'Chiuso'}};
  function mountOpen(n){var spec=JSON.parse(n.getAttribute('data-hours'));var paint=function(){var st=K.status(spec);n.classList.toggle('is-on',st.on);n.innerHTML='<i aria-hidden="true"></i><span>'+st.text+'</span>'};paint();setInterval(paint,60000)}
  function mountWeek(n){var spec=JSON.parse(n.getAttribute('data-hours')),today=new Date().getDay(),out='';
    [1,2,3,4,5,6,0].forEach(function(dw){var s=spec[dw]||[];out+='<div class="'+(dw===today?'is-today':'')+'"><span>'+DAYS[dw][0].toUpperCase()+DAYS[dw].slice(1)+'</span><span>'+(s.length?s.map(function(x){return x[0]+'–'+x[1]}).join(' · '):'chiuso')+'</span></div>'});n.innerHTML=out}

  /* scelte a pastiglia */
  function chips(list,onPick,cls){var w=el('div','k-chips '+(cls||''));list.forEach(function(it,ix){var b=el('button','k-chip',it.html||K.esc(it.label));b.type='button';b.setAttribute('aria-pressed','false');if(it.off)b.disabled=true;
      b.onclick=function(){K.$$('.k-chip',w).forEach(function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');onPick(it,ix)};w.appendChild(b)});return w}
  function stepper(min,max,val,on){var w=el('div','k-step'),m=el('button',null,'−'),o=el('output',null,String(val)),p=el('button',null,'+');m.type=p.type='button';m.setAttribute('aria-label','meno');p.setAttribute('aria-label','più');
    function set(v){val=Math.max(min,Math.min(max,v));o.textContent=val;on(val)}m.onclick=function(){set(val-1)};p.onclick=function(){set(val+1)};w.append(m,o,p);w._set=set;return w}
  function field(label,node){var w=el('div');var l=el('span','k-lab',K.esc(label));w.append(l,node);return w}
  function nextDays(n,closed,from){var out=[],t=new Date();t.setHours(12,0,0,0);if(from)t.setDate(t.getDate()+from);for(var i=0;out.length<n&&i<40;i++){var x=new Date(t);x.setDate(t.getDate()+i);
      var off=(closed||[]).indexOf(x.getDay())>-1;out.push({date:x,off:off,label:'',html:(i===0&&!from?'Oggi':i===1&&!from?'Domani':DAYS[x.getDay()].slice(0,3))+'<small>'+x.getDate()+' '+MON[x.getMonth()].slice(0,3)+'</small>'})}return out}

  /* prenotazione */
  function mountBook(n){var c=cfgOf(n),st={people:c.people?c.people[2]||2:2,name:'',notes:'',extra:{}};var f=el('div','k-form');
    var days=nextDays(c.days||10,c.closed,c.from);f.appendChild(field(c.dayLabel||'Che giorno',chips(days,function(it){st.day=it.date;paintSlots();upd()})));
    var slotBox=el('div');f.appendChild(field(c.slotLabel||'A che ora',slotBox));
    function paintSlots(){slotBox.innerHTML='';st.slot=null;var list=(c.slotsByDay&&st.day&&c.slotsByDay[st.day.getDay()])||c.slots||[];slotBox.appendChild(chips(list.map(function(s){return typeof s==='string'?{label:s}:s}),function(it){st.slot=it.label;upd()}))}
    paintSlots();
    if(c.people!==false){var pr=c.people||[1,12,2];f.appendChild(field(c.peopleLabel||'Quante persone',stepper(pr[0],pr[1],st.people,function(v){st.people=v;upd()})))}
    (c.extra||[]).forEach(function(g){f.appendChild(field(g.label,chips(g.options.map(function(o){return{label:o}}),function(it){st.extra[g.label]=it.label;upd()})))});
    var nm=el('input','k-in');nm.autocomplete='name';nm.placeholder=c.namePh||'Nome e cognome';nm.oninput=function(){st.name=nm.value.trim();upd()};f.appendChild(field('A che nome',nm));
    var nt=el('textarea','k-in');nt.placeholder=c.notesPh||'Allergie, seggiolone, un compleanno…';nt.oninput=function(){st.notes=nt.value.trim();upd()};f.appendChild(field('Note (facoltative)',nt));
    var sum=el('div','k-sum');sum.setAttribute('aria-live','polite');var btn=el('button','k-btn',K.esc(c.cta||'Invia la richiesta'));btn.type='button';var nb=el('p','k-note',K.esc(c.foot||''));
    f.append(sum,el('div','k-btns'),nb);f.children[f.children.length-2].appendChild(btn);
    function msg(){var L=[(c.intro||'Ciao! Vorrei prenotare')+(c.biz?' da '+c.biz:'')+':'];if(st.day)L.push('• Giorno: '+K.day(st.day));if(st.slot)L.push('• Ora: '+st.slot);if(c.people!==false)L.push('• Persone: '+st.people);
      Object.keys(st.extra).forEach(function(k){L.push('• '+k+': '+st.extra[k])});if(st.name)L.push('• Nome: '+st.name);if(st.notes)L.push('• Note: '+st.notes);return L.join('\n')}
    function upd(){var ok=st.day&&(st.slot||!(c.slots||c.slotsByDay))&&st.name.length>1;btn.disabled=!ok;sum.textContent=ok?msg():'Scegliete giorno'+((c.slots||c.slotsByDay)?', ora':'')+' e nome: qui compare il messaggio, già scritto.'}
    btn.onclick=function(){K.send(c.to,msg(),c.subj)};upd();n.appendChild(f)}

  /* ordine */
  function mountOrder(n){var c=cfgOf(n),q={},st={name:'',notes:''};var f=el('div','k-form');var groups={};(c.items||[]).forEach(function(it){(groups[it.group||'']=groups[it.group||'']||[]).push(it)});
    var list=el('div');Object.keys(groups).forEach(function(g){if(g)list.appendChild(el('h4','k-h3',K.esc(g)));var box=el('div','k-items');groups[g].forEach(function(it){q[it.id]=0;var r=el('div','k-item');
      r.innerHTML='<div><b>'+K.esc(it.name)+'</b> <span class="k-price k-mute">· '+K.eur(it.price)+(it.unit?' '+K.esc(it.unit):'')+'</span></div>';if(it.desc)r.appendChild(el('p',null,K.esc(it.desc)));
      var s=stepper(0,it.max||20,0,function(v){q[it.id]=v;upd()});s.setAttribute('aria-label',it.name);r.appendChild(s);it._s=s;box.appendChild(r)});list.appendChild(box)});
    f.appendChild(list);var tot=el('div','k-total','<span>Totale</span><span>0 €</span>');f.appendChild(tot);
    var days=nextDays(c.pickup&&c.pickup.days||8,c.pickup&&c.pickup.closed,c.pickup&&c.pickup.from);f.appendChild(field(c.dayLabel||'Quando passate a ritirare',chips(days,function(it){st.day=it.date;upd()})));
    if(c.pickup&&c.pickup.slots)f.appendChild(field(c.slotLabel||'In che momento',chips(c.pickup.slots.map(function(s){return{label:s}}),function(it){st.slot=it.label;upd()})));
    if(c.where)f.appendChild(field(c.whereLabel||'Dove',chips(c.where.map(function(s){return{label:s}}),function(it){st.where=it.label;upd()})));
    st.extra={};(c.extra||[]).forEach(function(g){f.appendChild(field(g.label,chips(g.options.map(function(o){return{label:o}}),function(it){st.extra[g.label]=it.label;upd()})))});
    var nm=el('input','k-in');nm.placeholder='Nome e cognome';nm.autocomplete='name';nm.oninput=function(){st.name=nm.value.trim();upd()};f.appendChild(field('A che nome',nm));
    var nt=el('textarea','k-in');nt.placeholder=c.notesPh||'Una dedica, un\'allergia, un orario preciso…';nt.oninput=function(){st.notes=nt.value.trim();upd()};f.appendChild(field('Note (facoltative)',nt));
    var sum=el('div','k-sum');sum.setAttribute('aria-live','polite');var btn=el('button','k-btn',K.esc(c.cta||'Invia l\'ordine'));btn.type='button';var bw=el('div','k-btns');bw.appendChild(btn);f.append(sum,bw,el('p','k-note',K.esc(c.foot||'')));
    function lines(){return(c.items||[]).filter(function(it){return q[it.id]>0}).map(function(it){return{it:it,n:q[it.id]}})}
    function total(){return lines().reduce(function(a,l){return a+l.n*l.it.price},0)}
    function msg(){var L=[(c.intro||'Ciao! Vorrei ordinare')+(c.biz?' da '+c.biz:'')+':'];lines().forEach(function(l){L.push('• '+l.n+' × '+l.it.name+' ('+K.eur(l.n*l.it.price)+')')});L.push('Totale indicativo: '+K.eur(total()));
      Object.keys(st.extra).forEach(function(k){L.push('• '+k+': '+st.extra[k])});
      if(st.where)L.push('• Dove: '+st.where);if(st.day)L.push('• Ritiro: '+K.day(st.day)+(st.slot?', '+st.slot:''));if(st.name)L.push('• Nome: '+st.name);if(st.notes)L.push('• Note: '+st.notes);return L.join('\n')}
    function upd(){var ls=lines(),t=total(),count=ls.reduce(function(a,l){return a+l.n},0);tot.lastChild.textContent=K.eur(t);
      var ok=ls.length&&st.day&&(!c.pickup||!c.pickup.slots||st.slot)&&(!c.where||st.where)&&st.name.length>1;btn.disabled=!ok;
      sum.textContent=ls.length?(ok?msg():'Manca ancora '+[!st.day&&'il giorno',c.pickup&&c.pickup.slots&&!st.slot&&'il momento',c.where&&!st.where&&'la sede',st.name.length<2&&'il nome'].filter(Boolean).join(', ')+'.'):'Scegliete cosa ordinare: qui compare il messaggio, già scritto.';
      n.dispatchEvent(new CustomEvent('k:change',{detail:{lines:ls,total:t,count:count,extra:st.extra}}))}
    n._set=function(id,v){(c.items||[]).forEach(function(it){if(it.id===id)it._s._set(v)})};n._get=function(){return q};
    btn.onclick=function(){K.send(c.to,msg(),c.subj)};upd();n.appendChild(f)}

  /* promemoria per il calendario */
  K.ics=function(ev){function z(dt){return dt.getFullYear()+String(dt.getMonth()+1).padStart(2,'0')+String(dt.getDate()).padStart(2,'0')+'T'+String(dt.getHours()).padStart(2,'0')+String(dt.getMinutes()).padStart(2,'0')+'00'}
    var t=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Umbra//anteprima//IT','BEGIN:VEVENT','UID:'+Date.now()+'@umbra','DTSTAMP:'+z(new Date()),'DTSTART:'+z(ev.start),'DTEND:'+z(ev.end||new Date(ev.start.getTime()+7200000)),'SUMMARY:'+ev.title,'LOCATION:'+(ev.loc||''),'DESCRIPTION:'+(ev.desc||'').replace(/\n/g,'\\n'),'END:VEVENT','END:VCALENDAR'].join('\r\n');
    var a=el('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/calendar'}));a.download=(ev.file||'promemoria')+'.ics';d.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500);K.toast('Promemoria scaricato: apritelo per aggiungerlo al calendario.')};

  function boot(){K.$$('[data-k=open]').forEach(mountOpen);K.$$('[data-k=week]').forEach(mountWeek);K.$$('[data-k=book]').forEach(mountBook);K.$$('[data-k=order]').forEach(mountOrder)}
  if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',boot);else boot();
})();
