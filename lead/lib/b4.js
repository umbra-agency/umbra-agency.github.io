/* Umbra · blocchi b4 (23/12/2026): la LOGICA che si ripete nelle demo. L'aspetto lo decide ogni pagina.
   Si carica dopo u2.js. Tutto si configura da JavaScript, niente file esterni.
     B.passi(nodo,{gruppi,on})     scelte: una, piu, num, cursore, data, testo → stato + ricalcolo
     B.msg(nodo,{wa,nome,testo})   il messaggio già scritto, con anteprima, invio WhatsApp e copia
     B.cal(nodo,{occupati,on})     calendario con date libere e occupate, arrivo e partenza
     B.piano(nodo,{ospiti,forma})  pianta con i tavoli e i posti, si ridisegna da sola
     B.conto(nodo,{cursori,calcola}) il conto del tempo con i numeri di chi legge
     B.giro(nodo,{stanze})         giro virtuale: foto da trascinare con punti da toccare
     B.confronto(nodo)             prima e dopo, con la maniglia
     B.storia(nodo,cb)             traccia ferma mentre si scorre (usa U.pin)
   Lingue: it, en, de. */
(function(){
  var d=document,B=window.B={},NS='http://www.w3.org/2000/svg';
  B.L={it:{mesi:['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'],g:['lun','mar','mer','gio','ven','sab','dom'],G:['domenica','lunedì','martedì','mercoledì','giovedì','venerdì','sabato'],invia:'Invia su WhatsApp',copia:'Copia il testo',copiato:'Copiato',prima:'mese prima',dopo:'mese dopo',libero:'libero',occ:'occupato',arrivo:'arrivo',part:'partenza',ora:'adesso',meno:'meno',piu:'più',cancella:'Cancella le date',mail:'Per email'},
       en:{mesi:['January','February','March','April','May','June','July','August','September','October','November','December'],g:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],G:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],invia:'Send as text',copia:'Copy text',copiato:'Copied',prima:'previous month',dopo:'next month',libero:'open',occ:'booked',arrivo:'arrival',part:'departure',ora:'now',meno:'less',piu:'more',cancella:'Clear dates',mail:'By email'},
       de:{mesi:['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'],g:['Mo','Di','Mi','Do','Fr','Sa','So'],G:['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'],invia:'Per WhatsApp senden',copia:'Text kopieren',copiato:'Kopiert',prima:'voriger Monat',dopo:'nächster Monat',libero:'frei',occ:'belegt',arrivo:'Anreise',part:'Abreise',ora:'jetzt',meno:'weniger',piu:'mehr',cancella:'Daten löschen',mail:'Per E-Mail'}};
  var lang=B.lang=(d.documentElement.lang||'it').slice(0,2);if(!B.L[lang])lang=B.lang='it';
  function T(k){return (B.L[B.lang]||B.L.it)[k]}
  B.T=T;
  B.$=function(s,r){return (r||d).querySelector(s)};
  B.$$=function(s,r){return [].slice.call((r||d).querySelectorAll(s))};
  B.esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
  B.el=function(t,c,h){var e=d.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
  B.svg=function(t,a,p){var e=d.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e};
  B.num=function(n){return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,B.lang==='en'?',':'.')};
  B.eur=function(n){var r=Math.round(n*100)/100,i=Math.floor(r),c=Math.round((r-i)*100);return B.num(i)+(c?(','+(c<10?'0':'')+c):'')+' €'};
  B.usd=function(n){return '$'+Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,',')};
  B.ore=function(m){m=Math.round(m);return m<60?m+' min':Math.floor(m/60)+' h'+(m%60?' '+(m%60<10?'0':'')+m%60:'')};
  B.iso=function(x){return x.getFullYear()+'-'+('0'+(x.getMonth()+1)).slice(-2)+'-'+('0'+x.getDate()).slice(-2)};
  B.dt=function(s){var p=s.split('-');return new Date(+p[0],p[1]-1,+p[2],12)};
  B.data=function(x,o){if(typeof x==='string')x=B.dt(x);o=o||{};var g=T('G')[x.getDay()],m=T('mesi')[x.getMonth()];
    if(B.lang==='en')return (o.g===false?'':g+', ')+m+' '+x.getDate()+(o.a?', '+x.getFullYear():'');
    if(B.lang==='de')return (o.g===false?'':g+', ')+x.getDate()+'. '+m+(o.a?' '+x.getFullYear():'');
    return (o.g===false?'':g+' ')+x.getDate()+' '+m+(o.a?' '+x.getFullYear():'')};
  B.riduci=window.U?U.reduce:matchMedia('(prefers-reduced-motion: reduce)').matches;
  B.vista=function(n,f,m){if(!('IntersectionObserver' in window)){f();return}var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){io.disconnect();f()}},{threshold:m||.3});io.observe(n)};
  B.anima=function(el,a,z,ms,f){if(B.riduci){el.textContent=f(z);return}var t0=performance.now(),id=el._an=(el._an||0)+1;(function s(t){if(el._an!==id)return;var p=Math.min(1,(t-t0)/ms),e=1-Math.pow(1-p,3);el.textContent=f(a+(z-a)*e);if(p<1)requestAnimationFrame(s)})(t0)};
  B.copia=function(t,b){function ok(){if(!b)return;var o=b.textContent;b.textContent=T('copiato');setTimeout(function(){b.textContent=o},1600)}
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,ok);else{var a=d.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';d.body.appendChild(a);a.select();try{d.execCommand('copy')}catch(e){}a.remove();ok()}};
  B.waLink=function(n,t){return 'https://wa.me/'+String(n).replace(/\D/g,'')+'?text='+encodeURIComponent(t)};

  /* ---- scelte ---- */
  B.passi=function(n,c){var st=c.stato||{},ui={},api={st:st};n.classList.add('b-passi');
    function fire(id){c.gruppi.forEach(function(g){if(ui[g.id]&&g.se)ui[g.id].hidden=!g.se(st)});if(c.on)c.on(st,id)}
    c.gruppi.forEach(function(g){var tipo=g.tipo||'una',w=B.el(tipo==='una'||tipo==='piu'?'fieldset':'div','b-g b-g--'+tipo+(g.cls?' '+g.cls:'')),head;w.dataset.id=g.id;
      if(tipo==='una'||tipo==='piu'){head=B.el('legend','b-g__t',g.t);w.appendChild(head)}else{head=B.el('label','b-g__t',g.t);head.htmlFor='b_'+g.id;w.appendChild(head)}
      if(g.s)w.appendChild(B.el('p','b-g__s',g.s));
      if(tipo==='una'||tipo==='piu'){if(tipo==='piu'&&!Array.isArray(st[g.id]))st[g.id]=(g.val||[]).slice();if(tipo==='una'&&st[g.id]===undefined)st[g.id]=g.val!==undefined?g.val:g.op[0].v;
        var bx=B.el('div','b-op');g.op.forEach(function(o){var b=B.el('button','b-o',(o.i||'')+'<span>'+o.t+(o.s?'<small>'+o.s+'</small>':'')+'</span>'+(o.p?'<em>'+o.p+'</em>':''));b.type='button';b.dataset.v=o.v;if(o.c)b.style.setProperty('--c',o.c);bx.appendChild(b)});
        function paint(){B.$$('.b-o',bx).forEach(function(b){var on=tipo==='una'?String(st[g.id])===b.dataset.v:st[g.id].map(String).indexOf(b.dataset.v)>=0;b.setAttribute('aria-pressed',on)})}
        bx.addEventListener('click',function(e){var b=e.target.closest('.b-o');if(!b)return;var v=g.op.filter(function(o){return String(o.v)===b.dataset.v})[0].v;
          if(tipo==='una')st[g.id]=v;else{var i=st[g.id].indexOf(v);if(i>=0)st[g.id].splice(i,1);else{if(g.max&&st[g.id].length>=g.max)st[g.id].shift();st[g.id].push(v)}}paint();fire(g.id)});
        w._p=paint;paint();w.appendChild(bx)}
      else if(tipo==='num'){if(st[g.id]===undefined)st[g.id]=g.val||g.min||0;var s=B.el('div','b-num','<button type="button" aria-label="'+T('meno')+'">−</button><output></output><button type="button" aria-label="'+T('piu')+'">+</button>'),o=B.$('output',s);o.id='b_'+g.id;
        w._p=function(){o.textContent=st[g.id]+(g.u?' '+g.u:'')};B.$$('button',s).forEach(function(b,i){b.onclick=function(){st[g.id]=Math.max(g.min||0,Math.min(g.max||99,st[g.id]+(i?1:-1)*(g.step||1)));w._p();fire(g.id)}});w._p();w.appendChild(s)}
      else if(tipo==='cursore'){if(st[g.id]===undefined)st[g.id]=g.val;var r=B.el('input','b-r');r.type='range';r.id='b_'+g.id;r.min=g.min;r.max=g.max;r.step=g.step||1;var ot=B.el('output','b-g__v');head.appendChild(ot);
        w._p=function(){r.value=st[g.id];ot.textContent=g.f?g.f(st[g.id]):st[g.id]+(g.u?' '+g.u:'');r.style.setProperty('--f',(st[g.id]-g.min)/(g.max-g.min)*100+'%')};r.addEventListener('input',function(){st[g.id]=+r.value;w._p();fire(g.id)});w._p();w.appendChild(r)}
      else{if(st[g.id]===undefined)st[g.id]=g.val||'';var i=B.el(tipo==='area'?'textarea':'input','b-in');if(tipo==='data'){i.type='date';if(g.min)i.min=g.min;if(g.max)i.max=g.max}else if(tipo!=='area')i.type=g.k||'text';i.id='b_'+g.id;i.placeholder=g.ph||'';if(g.len)i.maxLength=g.len;if(g.ac)i.autocomplete=g.ac;
        w._p=function(){i.value=st[g.id]};i.addEventListener('input',function(){st[g.id]=i.value;fire(g.id)});w._p();w.appendChild(i)}
      ui[g.id]=w;(c.dove&&c.dove[g.id]?B.$(c.dove[g.id]):n).appendChild(w)});
    api.set=function(id,v){st[id]=v;if(ui[id]&&ui[id]._p)ui[id]._p();fire(id)};api.ui=ui;api.fire=fire;fire();return api};

  /* ---- messaggio già scritto ---- */
  B.msg=function(n,c){n.classList.add('b-msg');var sms=c.sms;
    n.innerHTML='<div class="b-msg__h"><i>'+B.esc((c.nome||'U').slice(0,1))+'</i><span><b>'+B.esc(c.nome||'')+'</b><small>'+B.esc(c.sotto||'')+'</small></span></div><div class="b-msg__b"><p></p></div><div class="b-msg__f"><a class="b-msg__go" target="_blank" rel="noopener">'+(c.invia||T('invia'))+'</a><button type="button">'+T('copia')+'</button></div>';
    var p=B.$('p',n),a=B.$('a',n),b=B.$('button',n);b.onclick=function(){B.copia(c.testo(),b)};
    return {agg:function(){var t=c.testo();p.textContent=t;a.href=sms?'sms:'+sms+'?&body='+encodeURIComponent(t):c.mail&&!c.wa?'mailto:'+c.mail+'?subject='+encodeURIComponent(c.ogg||'')+'&body='+encodeURIComponent(t):B.waLink(c.wa,t)}}};

  /* ---- calendario ---- */
  B.cal=function(n,c){n.classList.add('b-cal');var oggi=new Date();oggi.setHours(12,0,0,0);var m0=c.da?B.dt(c.da):new Date(oggi),y=m0.getFullYear(),m=m0.getMonth(),A=null,Z=null,N=c.mesi||1,occ=(c.occupati||[]).map(function(r){return[B.dt(r[0]),B.dt(r[1])]});
    function pieno(x){return occ.some(function(r){return x>=r[0]&&x<r[1]})}
    function notte(a,b){for(var x=new Date(a);x<b;x.setDate(x.getDate()+1))if(pieno(x))return false;return true}
    function draw(){var h='';for(var k=0;k<N;k++){var f=new Date(y,m+k,1,12),s=(f.getDay()+6)%7,gg=new Date(y,m+k+1,0).getDate();h+='<div class="b-cal__m"><div class="b-cal__t"><b>'+T('mesi')[f.getMonth()]+' '+f.getFullYear()+'</b></div><div class="b-cal__g">'+T('g').map(function(x){return '<i>'+x+'</i>'}).join('');for(var i=0;i<s;i++)h+='<span></span>';
        for(var q=1;q<=gg;q++){var x=new Date(f.getFullYear(),f.getMonth(),q,12),no=x<oggi||pieno(x),cl=(no?' no':'')+(pieno(x)?' occ':'')+(A&&+x===+A?' a':'')+(Z&&+x===+Z?' z':'')+(A&&Z&&x>A&&x<Z?' in':''),fin=A&&!Z&&x>A&&pieno(x)&&notte(A,x);
          h+='<button type="button" class="b-d'+cl+(fin?' fin':'')+'" data-d="'+B.iso(x)+'"'+(no&&!fin?' disabled':'')+' aria-label="'+B.data(x)+(pieno(x)?', '+T('occ'):'')+'">'+q+(c.prezzo&&!no?'<small>'+c.prezzo(x)+'</small>':'')+'</button>'}h+='</div></div>'}
      box.innerHTML=h}
    n.innerHTML='<div class="b-cal__n"><button type="button" aria-label="'+T('prima')+'">‹</button><button type="button" aria-label="'+T('dopo')+'">›</button></div><div class="b-cal__c"></div>';
    var box=B.$('.b-cal__c',n),nv=B.$$('.b-cal__n button',n);nv[0].onclick=function(){if(y*12+m<=oggi.getFullYear()*12+oggi.getMonth())return;m--;if(m<0){m=11;y--}draw()};nv[1].onclick=function(){m++;if(m>11){m=0;y++}draw()};
    function out(){if(c.on)c.on(A?B.iso(A):null,Z?B.iso(Z):null,A&&Z?Math.round((Z-A)/864e5):0)}
    box.addEventListener('click',function(e){var b=e.target.closest('.b-d');if(!b||b.disabled)return;var x=B.dt(b.dataset.d);if(c.uno){A=x;Z=null}else if(!A||Z||x<=A){A=x;Z=null}else if(notte(A,x)&&(x-A)/864e5>=(c.min||1))Z=x;else{A=x;Z=null}draw();out()});
    draw();return {vai:function(a,b){A=a?B.dt(a):null;Z=b?B.dt(b):null;if(A){y=A.getFullYear();m=A.getMonth()}draw();out()},draw:draw}};

  /* ---- pianta dei tavoli ---- */
  B.piano=function(n,c){var W=c.w||640,H=c.h||420,s=B.svg('svg',{viewBox:'0 0 '+W+' '+H,role:'img'});s.classList.add('b-piano');n.appendChild(s);
    function posti(g,x,y,r,k,rs){for(var i=0;i<k;i++){var a=i/k*Math.PI*2-Math.PI/2;B.svg('circle',{cx:(x+Math.cos(a)*(r+rs*1.45)).toFixed(1),cy:(y+Math.sin(a)*(r+rs*1.45)).toFixed(1),r:rs,'class':'b-seat',style:'--i:'+i},g)}}
    return {disegna:function(o){while(s.firstChild)s.removeChild(s.firstChild);var ar=o.area||[26,26,W-52,H-52],sp=o.sposi?(o.sposi===true?2:o.sposi):0,osp=Math.max(0,o.ospiti-(o.dentro?sp:0)),forma=o.forma||'tondi',per=o.per||(forma==='lunghi'?18:9),nt=Math.ceil(osp/per),info={tavoli:nt+(sp?1:0),liberi:nt*per-osp};
        s.setAttribute('aria-label',info.tavoli+' tavoli, '+o.ospiti+' ospiti');if(o.sfondo)o.sfondo(s,ar);
        var top=ar[1]+(sp?64:0),hh=ar[3]-(sp?64:0),resto=osp;
        if(sp){var gs=B.svg('g',{'class':'b-tav b-tav--s'},s),cx=ar[0]+ar[2]/2,wd=Math.max(56,sp*22);B.svg('rect',{x:cx-wd/2,y:ar[1]+14,width:wd,height:22,rx:6,'class':'b-top'},gs);for(var i=0;i<sp;i++)B.svg('circle',{cx:cx-wd/2+wd/(sp)*(i+.5),cy:ar[1]+6,r:5.4,'class':'b-seat b-seat--s'},gs)}
        if(forma==='lunghi'){var rig=nt<=3?nt:Math.ceil(nt/2),col=nt<=3?1:2,cw=ar[2]/col,rh=Math.min(74,hh/rig);
          for(i=0;i<nt;i++){var k=Math.min(per,resto);resto-=k;var g=B.svg('g',{'class':'b-tav',style:'--n:'+i,'data-n':i+1},s),c0=i%col,r0=Math.floor(i/col),mezzo=Math.ceil(k/2),tw=Math.min(cw-26,mezzo*(cw>400?30:22)+12),x0=ar[0]+cw*c0+(cw-tw)/2,y0=top+rh*r0+rh/2+(hh-rh*rig)/2;
            B.svg('rect',{x:x0,y:y0-9,width:tw,height:18,rx:5,'class':'b-top'},g);for(var j=0;j<k;j++){var su=j<mezzo,jj=su?j:j-mezzo,tot=su?mezzo:k-mezzo;B.svg('circle',{cx:(x0+tw/tot*(jj+.5)).toFixed(1),cy:y0+(su?-17:17),r:Math.min(5.4,tw/mezzo/2.5),'class':'b-seat',style:'--i:'+j},g)}
            B.svg('text',{x:x0+tw/2,y:y0+3.6,'class':'b-nt'},g).textContent=i+1}}
        else{var best=null;for(var cc=1;cc<=nt;cc++){var rr=Math.ceil(nt/cc),cell=Math.min(ar[2]/(cc+(rr>1?.5:0)),hh/rr);if(!best||cell>best.cell)best={c:cc,r:rr,cell:cell}}if(!nt)return info;
          var ce=Math.min(best.cell,112),R=ce*.27,rs=Math.min(5.6,ce*.062),tw2=ce*(best.c+(best.r>1?.5:0)),th=ce*best.r,ox=ar[0]+(ar[2]-tw2)/2,oy=top+(hh-th)/2;
          for(i=0;i<nt;i++){k=Math.min(per,resto);if(nt-i===2&&resto<per+4&&resto>per)k=Math.ceil(resto/2);resto-=k;var r1=Math.floor(i/best.c),inriga=Math.min(best.c,nt-r1*best.c),c1=i%best.c,xx=ox+ce*(c1+.5+(r1%2?.5:0))+(best.c-inriga)*ce/2*(r1%2?.6:1),yy=oy+ce*(r1+.5);g=B.svg('g',{'class':'b-tav',style:'--n:'+i,'data-n':i+1},s);
            B.svg('circle',{cx:xx.toFixed(1),cy:yy.toFixed(1),r:R.toFixed(1),'class':'b-top'},g);posti(g,xx,yy,R,k,rs);B.svg('text',{x:xx.toFixed(1),y:(yy+3.8).toFixed(1),'class':'b-nt'},g).textContent=i+1}}
        if(o.sopra)o.sopra(s,ar);return info},svg:s}};

  /* ---- il conto ---- */
  B.conto=function(n,c){n.classList.add('b-conto');var v={};n.innerHTML='<div class="b-conto__k"></div><div class="b-conto__r"><div class="b-bar"><span>'+c.oggi+'</span><div><i></i><b></b></div></div><div class="b-bar b-bar--n"><span>'+c.dopo+'</span><div><i></i><b></b></div></div><div class="b-conto__g"></div></div>';
    var bars=B.$$('.b-bar',n),gr=B.$('.b-conto__g',n);
    var p=B.passi(B.$('.b-conto__k',n),{stato:v,gruppi:c.cursori.map(function(k){k.tipo='cursore';return k}),on:function(){var r=c.calcola(v),mx=Math.max(r.oggi,r.dopo,1),f=c.f||B.ore;[r.oggi,r.dopo].forEach(function(x,i){B.$('i',bars[i]).style.width=Math.max(2.5,x/mx*100)+'%';B.$('b',bars[i]).textContent=f(x)});gr.innerHTML=r.grandi.map(function(g){return '<div><strong>'+g[0]+'</strong><span>'+g[1]+'</span></div>'}).join('')}});return p};

  /* ---- giro virtuale ---- */
  B.giro=function(n,c){n.classList.add('b-giro');n.innerHTML='<div class="b-giro__v" tabindex="0" role="group" aria-label="'+B.esc(c.etichetta||'')+'"><div class="b-giro__i"></div><div class="b-giro__c"><b></b><span></span></div></div><div class="b-giro__n"></div>';
    var v=B.$('.b-giro__v',n),im=B.$('.b-giro__i',n),cap=B.$('.b-giro__c',n),nav=B.$('.b-giro__n',n),cur=-1,px=.5,tx=.5,drag=null,vis=true;
    nav.innerHTML=c.stanze.map(function(s,i){return '<button type="button" data-i="'+i+'">'+s.t+'</button>'}).join('');
    function vai(i){if(i===cur)return;cur=i;var s=c.stanze[i];px=tx=s.x||.5;var o=im.firstElementChild,f=B.el('div','b-giro__f');f.innerHTML='<img alt="'+B.esc(s.t)+'" draggable="false" src="'+s.img+'">'+(s.punti||[]).map(function(p,k){return '<button type="button" class="b-pt'+(p.vai!=null?' v':'')+'" style="left:'+p.x+'%;top:'+p.y+'%" data-k="'+k+'" aria-label="'+B.esc(p.t)+'"><i></i><span>'+p.t+'</span></button>'}).join('');im.appendChild(f);if(o){f.classList.add('en');setTimeout(function(){o.remove();f.classList.remove('en')},620)}
      cap.firstElementChild.textContent=s.t;cap.lastElementChild.textContent=s.d||'';B.$$('button',nav).forEach(function(b,k){b.setAttribute('aria-pressed',k===i);if(k===i&&cur>=0&&nav.scrollWidth>nav.clientWidth)nav.scrollTo({left:b.offsetLeft-nav.clientWidth/2+b.offsetWidth/2,behavior:'smooth'})});if(c.on)c.on(i)}
    nav.onclick=function(e){var b=e.target.closest('button');if(b)vai(+b.dataset.i)};
    im.addEventListener('click',function(e){var b=e.target.closest('.b-pt');if(!b)return;var p=c.stanze[cur].punti[+b.dataset.k];if(p.vai!=null)vai(p.vai);else{B.$$('.b-pt',im).forEach(function(x){if(x!==b)x.classList.remove('on')});b.classList.toggle('on');cap.lastElementChild.textContent=p.d||p.t}});
    v.addEventListener('pointerdown',function(e){if(e.target.closest('.b-pt'))return;drag={x:e.clientX,p:tx};v.classList.add('dr');try{v.setPointerCapture(e.pointerId)}catch(q){}});
    v.addEventListener('pointermove',function(e){if(drag)tx=Math.max(0,Math.min(1,drag.p-(e.clientX-drag.x)/v.clientWidth*1.1))});['pointerup','pointercancel'].forEach(function(t){v.addEventListener(t,function(){drag=null;v.classList.remove('dr')})});
    v.addEventListener('keydown',function(e){if(e.key==='ArrowRight')tx=Math.min(1,tx+.12);if(e.key==='ArrowLeft')tx=Math.max(0,tx-.12)});
    new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(v);
    (function f(t){if(vis){if(!drag&&!B.riduci&&!v._t)tx+=Math.sin(t/4200)*.00045;px+=(tx-px)*.1;var k=im.lastElementChild;if(k){var w=k.offsetWidth-v.clientWidth;k.style.transform='translate3d('+(-w*px).toFixed(1)+'px,0,0)'}}requestAnimationFrame(f)})(0);
    vai(0);return {vai:vai}};

  /* ---- prima e dopo ---- */
  B.confronto=function(n){n.classList.add('b-cf');var r=B.el('input');r.type='range';r.min=0;r.max=100;r.value=n.dataset.v||50;r.setAttribute('aria-label',n.dataset.l||'prima e dopo');n.appendChild(r);n.appendChild(B.el('i','b-cf__h'));function s(){n.style.setProperty('--x',r.value+'%')}r.addEventListener('input',s);s();
    if(!B.riduci)B.vista(n,function(){var t0=performance.now(),v0=+r.value,mosso=false;r.addEventListener('pointerdown',function(){mosso=true},{once:true});(function f(t){if(mosso)return;var p=(t-t0)/2200;if(p>1)return;r.value=v0+Math.sin(p*Math.PI*2)*22*(1-p*.4);s();requestAnimationFrame(f)})(t0)},.5)};

  B.storia=function(n,cb){if(window.U)U.pin(n,cb);else cb(1)};
})();
