/* Immobildream · pulsante IT/EN e banner cookie d'esempio.
   La pagina resta scritta in italiano: in inglese si traducono i testi a vista con il dizionario
   window.IDR_EN (s4/en-*.js). I valori dei moduli restano in italiano, quindi stima e CRM non cambiano. */
(function(){
  var d=document,EN=window.IDR_EN,RX=window.IDR_EN_RX||[],lang='it',busy=false;
  var orig=new WeakMap(),ATTR=['alt','placeholder','aria-label','title'];
  function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function put(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  function norm(s){return s.replace(/\s+/g,' ').trim()}
  function tr(s){var k=norm(s);if(!k)return null;if(EN&&EN.hasOwnProperty(k))return EN[k];
    for(var i=0;i<RX.length;i++){if(RX[i][0].test(k))return k.replace(RX[i][0],RX[i][1])}return null}
  function skip(n){for(var p=n.parentNode;p&&p!==d.body;p=p.parentNode){var t=p.nodeName;if(t=='SCRIPT'||t=='STYLE'||t=='NOSCRIPT'||(p.classList&&p.classList.contains('lng'))||p.id=='bq')return true}return false}
  function doText(n){if(skip(n))return;var v=n.nodeValue,o=orig.get(n);
    if(o!==undefined&&v===o.en)return; /* già tradotto */
    var e=tr(v);if(e==null)return;var lead=v.match(/^\s*/)[0],tail=v.match(/\s*$/)[0];
    var en=lead+e+tail;orig.set(n,{it:v,en:en});n.nodeValue=en}
  function doEl(el){for(var i=0;i<ATTR.length;i++){var a=ATTR[i];if(!el.hasAttribute||!el.hasAttribute(a))continue;var v=el.getAttribute(a),k='data-it-'+a;
      if(el.getAttribute(k+'-en')===v)continue;var e=tr(v);if(e==null)continue;el.setAttribute(k,v);el.setAttribute(k+'-en',e);el.setAttribute(a,e)}}
  /* titoli spezzati parola per parola (casa.js): si traduce la frase intera e si rifanno le parole */
  var blk=new WeakMap();
  function isBlk(el){return el.querySelector&&el.children.length&&el.querySelector(':scope > .wo > .w, :scope > .w')&&!el.querySelector(':scope > :not(.wo):not(.w)')}
  function doBlk(el){var o=blk.get(el);if(o&&el.innerHTML===o.en)return true;var tx=norm(el.textContent),e=tr(tx);if(e==null)return false;
    var wo=!!el.querySelector('.wo'),i=0,h=e.split(/\s+/).map(function(w){w=w.replace(/&/g,'&amp;').replace(/</g,'&lt;');var s='<span class="w" style="--i:'+(i++)+'">'+w+'</span>';return wo?'<span class="wo" aria-hidden="true">'+s+'</span>':s}).join(' ');
    var it=el.innerHTML;el.innerHTML=h;blk.set(el,{it:it,en:el.innerHTML});return true}
  function walk(root){if(root.nodeType==3){doText(root);return}if(root.nodeType!=1)return;var t=root.nodeName;if(t=='SCRIPT'||t=='STYLE'||root.id=='bq')return;doEl(root);
    if(isBlk(root)&&doBlk(root))return;for(var c=root.firstChild;c;c=c.nextSibling)walk(c)}
  function undo(){d.querySelectorAll('.w').forEach(function(x){var p=x.closest('.sw')||x.parentNode;var o=blk.get(p);if(o&&p.innerHTML===o.en)p.innerHTML=o.it});
    var w=d.createTreeWalker(d.body,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT),n;
    while((n=w.nextNode())){if(n.nodeType==3){var o=orig.get(n);if(o&&n.nodeValue===o.en)n.nodeValue=o.it}
      else for(var i=0;i<ATTR.length;i++){var k='data-it-'+ATTR[i];if(n.hasAttribute(k)){n.setAttribute(ATTR[i],n.getAttribute(k));n.removeAttribute(k);n.removeAttribute(k+'-en')}}}}
  var mo=new MutationObserver(function(ms){if(lang!='en'||busy)return;busy=true;
    for(var i=0;i<ms.length;i++){var m=ms[i];if(m.type=='characterData')doText(m.target);
      else if(m.type=='attributes')doEl(m.target);
      else for(var j=0;j<m.addedNodes.length;j++)walk(m.addedNodes[j])}busy=false});
  var T0=d.title,meta=d.querySelector('meta[name=description]'),M0=meta?meta.content:'';
  function set(l){if(!EN)return;lang=l;put('idr-lang',l);d.documentElement.lang=l;
    if(l=='en'){busy=true;walk(d.body);busy=false;d.title=tr(T0)||T0;if(meta)meta.content=tr(M0)||M0;
      mo.observe(d.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTR})}
    else{mo.disconnect();undo();d.title=T0;if(meta)meta.content=M0}
    var b=d.querySelectorAll('.lng button');for(var i=0;i<b.length;i++)b[i].setAttribute('aria-pressed',b[i].getAttribute('data-l')==l)}

  var css=d.createElement('style');css.textContent=
   '.lng{display:inline-flex;border:1px solid currentColor;border-radius:2px;overflow:hidden;font:700 12px/1 Manrope,system-ui,sans-serif;letter-spacing:.06em;flex:none}'+
   '.lng button{all:unset;cursor:pointer;padding:9px 10px;opacity:.45;transition:opacity .3s}.lng button:hover{opacity:.8}.lng button[aria-pressed=true]{opacity:1;box-shadow:inset 0 -2px 0 currentColor}'+
   '.lng button+button{border-left:1px solid currentColor}'+
   '.nav .lng{margin-left:12px}'+
   '.ck-b{position:fixed;left:16px;right:16px;bottom:16px;z-index:3000;max-width:560px;margin:0 auto;background:#fff;color:#1a1c1f;border-radius:8px;box-shadow:0 30px 80px -20px #0008;padding:18px 18px 16px;font:500 14px/1.5 Manrope,system-ui,sans-serif;transform:translateY(130%);transition:transform .6s cubic-bezier(.2,.8,.2,1)}'+
   '.ck-b.on{transform:none}.ck-b h4{margin:0 0 6px;font:700 15px/1.3 Manrope,system-ui,sans-serif}.ck-b p{margin:0 0 12px}.ck-b a{color:inherit}'+
   '.ck-b .ck-r{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}.ck-b button{font:700 13px/1 Manrope,system-ui,sans-serif;padding:11px 14px;border-radius:4px;border:1px solid #1a1c1f;background:#fff;color:#1a1c1f;cursor:pointer}'+
   '.ck-b button.ok{background:#1a1c1f;color:#fff}.ck-b .ck-o{display:none;margin:0 0 12px;padding:10px 12px;background:#f3f1ec;border-radius:6px}.ck-b.open .ck-o{display:block}'+
   '.ck-b label{display:flex;gap:8px;align-items:center;margin:4px 0}.ck-b small{display:block;color:#6d6f74;font-size:12px;margin-top:10px}';
  d.head.appendChild(css);

  function ready(){
    if(EN){var nav=d.querySelector('header.nav');if(nav){var g=d.createElement('div');g.className='lng';g.setAttribute('role','group');g.setAttribute('aria-label','Lingua / Language');
        g.innerHTML='<button type="button" data-l="it" aria-pressed="true" title="Italiano"><span>IT</span></button><button type="button" data-l="en" aria-pressed="false" title="English"><span>EN</span></button>';
        nav.appendChild(g);g.addEventListener('click',function(e){var b=e.target.closest('button');if(b)set(b.getAttribute('data-l'))})}
      var want=/[?&]lang=en/.test(location.search)?'en':get('idr-lang');if(want=='en')setTimeout(function(){set('en')},50)}
    /* banner cookie d'esempio */
    if(get('idr-ck'))return;
    var c=d.createElement('div');c.className='ck-b';c.setAttribute('role','dialog');c.setAttribute('aria-label','Cookie e privacy');
    c.innerHTML='<h4>Cookie e privacy</h4><p>Usiamo cookie tecnici e, solo con il suo consenso, cookie di statistica e di marketing (Google e Facebook). <a href="#" onclick="return false">Informativa privacy e cookie</a></p>'+
      '<div class="ck-o"><label><input type="checkbox" checked disabled> Tecnici, sempre attivi</label><label><input type="checkbox" class="s"> Statistica (Google Analytics)</label><label><input type="checkbox" class="m"> Marketing (Facebook, Google Ads)</label></div>'+
      '<div class="ck-r"><button type="button" data-a="no">Rifiuta</button><button type="button" data-a="pers">Personalizza</button><button type="button" class="ok" data-a="si">Accetta</button></div>'+
      '<small>Esempio del banner che si apre sul sito vero.</small>';
    d.body.appendChild(c);setTimeout(function(){c.classList.add('on')},2500);
    c.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var a=b.getAttribute('data-a');
      if(a=='pers'){if(c.classList.contains('open')){a='salva'}else{c.classList.add('open');b.firstChild.nodeValue=lang=='en'?'Save choices':'Salva le scelte';return}}
      put('idr-ck',a);c.classList.remove('on');setTimeout(function(){c.remove()},700)});
  }
  if(d.readyState=='loading')d.addEventListener('DOMContentLoaded',ready);else ready();
})();
