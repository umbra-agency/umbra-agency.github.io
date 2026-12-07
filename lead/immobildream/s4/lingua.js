/* Immobildream · scelta della lingua (IT, EN, FR, ES, DE) e banner cookie d'esempio.
   La pagina resta scritta in italiano: nelle altre lingue si traducono i testi a vista con i dizionari
   s4/<lingua>-<pagina>.js (window.IDR_EN, IDR_FR, IDR_ES, IDR_DE). Quelli che non sono già nella pagina
   si caricano solo quando servono (window.IDR_LNG). I valori dei moduli restano in italiano,
   quindi stima e CRM non cambiano. */
(function(){
  var d=document,W=window,CFG=W.IDR_LNG||null,EN=null,RX=[],lang='it',busy=false;
  var NAMES={it:'Italiano',en:'English',fr:'Français',es:'Español',de:'Deutsch'};
  function dict(l){var u=l.toUpperCase();return W['IDR_'+u]?[W['IDR_'+u],W['IDR_'+u+'_RX']||[]]:null}
  var LIST=(CFG&&CFG.list)||['en','fr','es','de'].filter(function(l){return dict(l)});
  function load(l,cb){if(dict(l))return cb();if(!CFG)return;var s=d.createElement('script');s.src=CFG.base+l+'-'+CFG.page+'.js?v='+(CFG.v||1);
    s.onload=function(){if(dict(l))cb()};d.head.appendChild(s)}
  var orig=new WeakMap(),ATTR=['alt','placeholder','aria-label','title'];
  function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function put(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  function norm(s){return s.replace(/\s+/g,' ').trim()}
  function tr(s){var k=norm(s);if(!k)return null;if(EN&&EN.hasOwnProperty(k))return EN[k];
    for(var i=0;i<RX.length;i++){if(RX[i][0].test(k))return k.replace(RX[i][0],RX[i][1])}return null}
  function skip(n){for(var p=n.parentNode;p&&p!==d.body;p=p.parentNode){var t=p.nodeName;if(t=='SCRIPT'||t=='STYLE'||t=='NOSCRIPT'||(p.classList&&(p.classList.contains('lng')||p.classList.contains('bq')))||p.id=='bq')return true}return false}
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
  function walk(root){if(root.nodeType==3){doText(root);return}if(root.nodeType!=1)return;var t=root.nodeName;if(t=='SCRIPT'||t=='STYLE'||root.id=='bq'||(root.classList&&root.classList.contains('bq')))return;doEl(root);
    if(isBlk(root)&&doBlk(root))return;for(var c=root.firstChild;c;c=c.nextSibling)walk(c)}
  function undo(){d.querySelectorAll('.w').forEach(function(x){var p=x.closest('.sw')||x.parentNode;var o=blk.get(p);if(o&&p.innerHTML===o.en)p.innerHTML=o.it});
    var w=d.createTreeWalker(d.body,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT),n;
    while((n=w.nextNode())){if(n.nodeType==3){var o=orig.get(n);if(o&&n.nodeValue===o.en)n.nodeValue=o.it}
      else for(var i=0;i<ATTR.length;i++){var k='data-it-'+ATTR[i];if(n.hasAttribute(k)){n.setAttribute(ATTR[i],n.getAttribute(k));n.removeAttribute(k);n.removeAttribute(k+'-en')}}}}
  var mo=new MutationObserver(function(ms){if(lang=='it'||busy)return;busy=true;
    for(var i=0;i<ms.length;i++){var m=ms[i];if(m.type=='characterData')doText(m.target);
      else if(m.type=='attributes')doEl(m.target);
      else for(var j=0;j<m.addedNodes.length;j++)walk(m.addedNodes[j])}busy=false});
  var T0=d.title,meta=d.querySelector('meta[name=description]'),M0=meta?meta.content:'';
  function show(l){var v=d.querySelector('.lng__v'),s=d.querySelector('.lng select');if(v)v.textContent=l.toUpperCase();if(s)s.value=l}
  function apply(l){if(lang!='it'){mo.disconnect();undo();d.title=T0;if(meta)meta.content=M0;EN=null;RX=[]}
    lang=l;put('idr-lang',l);d.documentElement.lang=l;show(l);
    if(l!='it'){var x=dict(l);EN=x[0];RX=x[1];busy=true;walk(d.body);busy=false;d.title=tr(T0)||T0;if(meta)meta.content=tr(M0)||M0;
      mo.observe(d.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTR})}}
  function set(l){if(l==lang)return;if(l=='it'||LIST.indexOf(l)<0){apply('it');return}load(l,function(){apply(l)})}

  var css=d.createElement('style');css.textContent=
   '.lng{position:relative;display:inline-flex;align-items:center;border:1px solid currentColor;border-radius:2px;font:700 12px/1 Manrope,system-ui,sans-serif;letter-spacing:.06em;flex:none}'+
   '.lng__l{display:flex;align-items:center;gap:7px;padding:9px 10px;cursor:pointer}.lng__l::before{content:"";width:13px;height:13px;border:1.5px solid currentColor;border-radius:50%;box-sizing:border-box;background:linear-gradient(currentColor,currentColor) 50% 0/1.5px 100% no-repeat,linear-gradient(currentColor,currentColor) 0 50%/100% 1.5px no-repeat;opacity:.8}'+
   '.lng__l::after{content:"";width:5px;height:5px;border-right:1.5px solid currentColor;border-bottom:1.5px solid currentColor;transform:translateY(-2px) rotate(45deg)}'+
   '.lng select{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;font-size:16px;border:0}'+
   '.nav .lng{margin-left:12px}'+
   '.ck-b{position:fixed;left:16px;right:16px;bottom:16px;z-index:3000;max-width:560px;margin:0 auto;background:#fff;color:#1a1c1f;border-radius:8px;box-shadow:0 30px 80px -20px #0008;padding:18px 18px 16px;font:500 14px/1.5 Manrope,system-ui,sans-serif;transform:translateY(130%);transition:transform .6s cubic-bezier(.2,.8,.2,1)}'+
   '.ck-b.on{transform:none}.ck-b h4{margin:0 0 6px;font:700 15px/1.3 Manrope,system-ui,sans-serif}.ck-b p{margin:0 0 12px}.ck-b a{color:inherit}'+
   '.ck-b .ck-r{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}.ck-b button{font:700 13px/1 Manrope,system-ui,sans-serif;padding:11px 14px;border-radius:4px;border:1px solid #1a1c1f;background:#fff;color:#1a1c1f;cursor:pointer}'+
   '.ck-b button.ok{background:#1a1c1f;color:#fff}.ck-b .ck-o{display:none;margin:0 0 12px;padding:10px 12px;background:#f3f1ec;border-radius:6px}.ck-b.open .ck-o{display:block}'+
   '.ck-b label{display:flex;gap:8px;align-items:center;margin:4px 0}.ck-b small{display:block;color:#6d6f74;font-size:12px;margin-top:10px}';
  d.head.appendChild(css);

  function ready(){
    if(LIST.length){var nav=d.querySelector('header.nav');if(nav){var g=d.createElement('div');g.className='lng';
        g.innerHTML='<span class="lng__l" aria-hidden="true"><span class="lng__v">IT</span></span><select aria-label="Lingua · Language">'+
          ['it'].concat(LIST).map(function(l){return '<option value="'+l+'">'+l.toUpperCase()+' · '+NAMES[l]+'</option>'}).join('')+'</select>';
        nav.appendChild(g);g.querySelector('select').addEventListener('change',function(){set(this.value)})}
      var m=location.search.match(/[?&]lang=([a-z]{2})/),want=m?m[1]:get('idr-lang');if(want&&want!='it'&&LIST.indexOf(want)>=0)setTimeout(function(){set(want)},50)}
    /* banner cookie d'esempio */
    if(get('idr-ck'))return;
    var c=d.createElement('div');c.className='ck-b';c.setAttribute('role','dialog');c.setAttribute('aria-label','Cookie e privacy');
    c.innerHTML='<h4>Cookie e privacy</h4><p>Usiamo cookie tecnici e, solo con il suo consenso, cookie di statistica e di marketing (Google e Facebook). <a href="#" onclick="return false">Informativa privacy e cookie</a></p>'+
      '<div class="ck-o"><label><input type="checkbox" checked disabled> Tecnici, sempre attivi</label><label><input type="checkbox" class="s"> Statistica (Google Analytics)</label><label><input type="checkbox" class="m"> Marketing (Facebook, Google Ads)</label></div>'+
      '<div class="ck-r"><button type="button" data-a="no">Rifiuta</button><button type="button" data-a="pers">Personalizza</button><button type="button" class="ok" data-a="si">Accetta</button></div>'+
      '<small>Esempio del banner che si apre sul sito vero.</small>';
    d.body.appendChild(c);setTimeout(function(){c.classList.add('on')},2500);
    c.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var a=b.getAttribute('data-a');
      if(a=='pers'){if(c.classList.contains('open')){a='salva'}else{c.classList.add('open');b.firstChild.nodeValue=(lang!='it'&&tr('Salva le scelte'))||'Salva le scelte';return}}
      put('idr-ck',a);c.classList.remove('on');setTimeout(function(){c.remove()},700)});
  }
  if(d.readyState=='loading')d.addEventListener('DOMContentLoaded',ready);else ready();
})();
