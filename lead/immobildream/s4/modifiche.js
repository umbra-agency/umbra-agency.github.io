/* Immobildream · Area modifiche (bozza dimostrativa).
   Dà un numero a ogni testo e un nome a ogni foto della pagina, e ci applica le modifiche salvate dall'Area modifiche.
   In questa bozza le modifiche stanno solo nel browser di chi le fa: nessun altro le vede. Va caricato prima degli altri script. */
(function(){
  var W=window,d=document,me=d.currentScript,PG=me&&me.getAttribute('data-p'),IMG=me?me.src.replace(/modifiche\.js.*$/,'img/'):'',boz=/[?&]bozza=1/.test(location.search);
  function get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}}
  var M=(get(boz?'idr-mod-bozza':'idr-mod')||{})[PG]||{},MT=M.t||{},MI=M.i||{},FT=get('idr-foto')||{},T={},n=0;
  var FUORI='script,style,noscript,svg,iframe,template,.mq,.ribbon,.lng,.ck-b,.card,.nws,.cap,.wincap,[aria-hidden="true"],header .wm';
  function url(v){return /^foto:/.test(v)?FT[v.slice(5)]:IMG+v+'-1200.webp'}
  function reg(k,node){var v=node.nodeValue,o=v.trim(),p=node.parentElement;T[k]={o:o,n:node,p:p,a:v.match(/^\s*/)[0],z:v.match(/\s*$/)[0]};
    p.setAttribute('data-e',p.hasAttribute('data-e')?p.getAttribute('data-e')+','+k:k);
    var m=MT[k];if(m&&m.o===o){node.nodeValue=T[k].a+m.n+T[k].z;T[k].v=m.n}}
  function testi(r,pre){var w=d.createTreeWalker(r,NodeFilter.SHOW_TEXT,null),L=[],x;while((x=w.nextNode()))L.push(x);
    L.forEach(function(x){if(!/[A-Za-zÀ-ÿ0-9]/.test(x.nodeValue)||x.parentElement.closest(FUORI)||x.parentElement.hasAttribute('data-e')&&pre)return;reg(pre+(n++),x)})}
  testi(d.body,'t');
  function nome(i){var s=i.getAttribute('data-src')||i.getAttribute('src')||'',m=s.match(/([^\/]+?)(?:-\d+)?\.(?:webp|jpe?g|png|avif)(?:\?|$)/);return m&&/img\/|foto\//.test(s)?m[1]:''}
  [].forEach.call(d.images,function(i){var k=nome(i);if(!k)return;i.setAttribute('data-f',k);var u=MI[k]&&url(MI[k]);if(!u)return;
    var q=i.parentNode.nodeName=='PICTURE'?i.parentNode.querySelectorAll('source'):[];[].forEach.call(q,function(s){s.remove()});
    i.removeAttribute('srcset');i.removeAttribute('data-srcset');if(i.hasAttribute('data-src'))i.setAttribute('data-src',u);else i.src=u});
  /* le domande di «Vendere» e «Lavora con noi» le scrive uno script più in basso: si numerano dopo */
  d.addEventListener('DOMContentLoaded',function(){var f=d.getElementById('faq');n=0;if(f&&!f.querySelector('[data-e]'))testi(f,'q');W.IDR_MOD.pronto=true;d.dispatchEvent(new CustomEvent('idr-mod'))});
  W.IDR_MOD={pagina:PG,testi:T,url:url,bozza:boz};
  if(!boz&&(Object.keys(MT).length||Object.keys(MI).length||get('idr-news'))){
    d.addEventListener('DOMContentLoaded',function(){var b=d.createElement('div');b.style.cssText='position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:2147482000;background:#17171A;color:#fff;font:600 13.5px/1.4 Manrope,system-ui,sans-serif;padding:10px 14px;border-radius:4px;display:flex;gap:14px;align-items:center;box-shadow:0 20px 50px -20px #000;width:max-content;max-width:calc(100vw - 24px)';
      b.innerHTML='<span>Sta vedendo le sue modifiche di prova: le vede solo lei.</span><button type="button" style="font:inherit;color:#17171A;background:#fff;border:0;border-radius:3px;min-height:40px;padding:0 14px;cursor:pointer;flex:none">Torna com\'era</button>';
      b.querySelector('button').onclick=function(){try{['idr-mod','idr-news','idr-mod-bozza','idr-news-bozza','idr-foto','idr-storia'].forEach(function(k){localStorage.removeItem(k)})}catch(e){}location.reload()};d.body.appendChild(b)})}
})();
