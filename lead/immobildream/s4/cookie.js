/* Immobildream · banner dei cookie, su tutte le pagine (v2).
   La scelta resta nel browser (idr-ck, 6 mesi). «Preferenze cookie» nel piè di pagina lo riapre.
   Le informative sono le pagine /privacy/ e /cookie/ accanto a questa cartella. */
(function(){
  var d=document,me=d.currentScript&&d.currentScript.src||'';
  var base=me?me.replace(/s4\/cookie\.js.*$/,''):'../';
  var PV=base+'privacy/',CK=base+'cookie/',DUR=1000*60*60*24*182;
  function get(){try{var r=JSON.parse(localStorage.getItem('idr-ck')||'null');if(r&&r.t&&Date.now()-r.t<DUR)return r.v;}catch(e){}return null}
  function put(v){try{localStorage.setItem('idr-ck',JSON.stringify({v:v,t:Date.now()}))}catch(e){}}
  var css=d.createElement('style');css.textContent=
   '.ck-b{position:fixed;left:16px;right:16px;bottom:16px;z-index:2147483000;max-width:580px;margin:0 auto;background:#fff;color:#1a1c1f;border-radius:8px;box-shadow:0 30px 80px -20px #0009,0 0 0 1px #0000001a;padding:18px 18px 16px;font:500 14px/1.5 Manrope,system-ui,sans-serif;text-align:left;opacity:0;bottom:-40px;transition:opacity .35s ease,bottom .45s cubic-bezier(.2,.8,.2,1);pointer-events:auto;isolation:isolate}'+
   '.ck-b.on{opacity:1;bottom:16px}.ck-b *{pointer-events:auto}.ck-b h4{margin:0 0 6px;font:700 15px/1.3 Manrope,system-ui,sans-serif;color:#1a1c1f}.ck-b p{margin:0 0 12px;color:#1a1c1f;font:500 14px/1.5 Manrope,system-ui,sans-serif}.ck-b a{color:inherit;text-decoration:underline}'+
   '.ck-b .ck-r{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}.ck-b button{position:relative;z-index:1;font:700 14px/1 Manrope,system-ui,sans-serif;min-height:44px;padding:12px 16px;border-radius:4px;border:1px solid #1a1c1f;background:#fff;color:#1a1c1f;cursor:pointer;-webkit-appearance:none;appearance:none;touch-action:manipulation}'+
   '.ck-b button.ok{background:#D20000;border-color:#D20000;color:#fff}.ck-b .ck-o{display:none;margin:0 0 12px;padding:10px 12px;background:#f3f1ec;border-radius:6px}.ck-b.open .ck-o{display:block}'+
   '.ck-b label{display:flex;gap:10px;align-items:center;margin:6px 0;color:#1a1c1f;font:500 14px/1.45 Manrope,system-ui,sans-serif;cursor:pointer}.ck-b input{width:18px;height:18px;flex:none;accent-color:#D20000}'+
   '@media(max-width:520px){.ck-b{left:10px;right:10px}.ck-b.on{bottom:10px}.ck-b .ck-r button{flex:1 1 auto}}'+
   'button.ck-l{background:none;border:0;padding:0;margin:0;font:inherit;color:inherit;text-decoration:underline;cursor:pointer}';
  d.head.appendChild(css);
  var c=null;
  function chiudi(v){put(v);var x=c;c=null;if(!x)return;x.classList.remove('on');setTimeout(function(){x.parentNode&&x.parentNode.removeChild(x)},500);
    try{d.dispatchEvent(new CustomEvent('idr-consenso',{detail:v}))}catch(e){}}
  function open(){
    if(c)return;
    var v=get()||'',sel=v.indexOf('scelte:')==0?v.slice(7):'';
    c=d.createElement('div');c.className='ck-b';c.setAttribute('role','dialog');c.setAttribute('aria-label','Cookie e privacy');
    c.innerHTML='<h4>Cookie e privacy</h4><p>Usiamo cookie tecnici, necessari alle pagine, e, solo se li accetta, cookie di statistica (Google Analytics) e di pubblicità (Google e Meta). <a href="'+PV+'">Informativa privacy</a> · <a href="'+CK+'">Cookie policy</a></p>'+
      '<div class="ck-o"><label><input type="checkbox" checked disabled> <span>Tecnici, sempre attivi</span></label><label><input type="checkbox" class="s"'+(/s/.test(sel)||v=='si'?' checked':'')+'> <span>Statistica (Google Analytics)</span></label><label><input type="checkbox" class="m"'+(/m/.test(sel)||v=='si'?' checked':'')+'> <span>Pubblicità (Google Ads, Meta)</span></label></div>'+
      '<div class="ck-r"><button type="button" data-a="no">Rifiuta</button><button type="button" data-a="pers">Personalizza</button><button type="button" class="ok" data-a="si">Accetta</button></div>';
    d.body.appendChild(c);
    requestAnimationFrame(function(){requestAnimationFrame(function(){c&&c.classList.add('on')})});
    var bs=c.querySelectorAll('button[data-a]'),bc=c;
    for(var i=0;i<bs.length;i++)(function(b){
      function go(e){e.preventDefault();e.stopPropagation();if(c!==bc)return;var a=b.getAttribute('data-a');
        if(a=='pers'){if(!bc.classList.contains('open')){bc.classList.add('open');b.textContent='Salva le scelte';return}
          a='scelte:'+(bc.querySelector('.s').checked?'s':'')+(bc.querySelector('.m').checked?'m':'')}
        chiudi(a)}
      b.addEventListener('click',go);
    })(bs[i]);
    c.addEventListener('click',function(e){e.stopPropagation()});
  }
  window.IDRCookie={open:open,scelta:get,consente:function(k){var v=get()||'';return v=='si'||(v.indexOf('scelte:')==0&&v.indexOf(k)>6)}};
  function lega(){var l=d.querySelectorAll('[data-ck]');for(var i=0;i<l.length;i++){if(l[i].__ck)continue;l[i].__ck=1;
    l[i].addEventListener('click',function(e){e.preventDefault();e.stopPropagation();open()},true)}}
  d.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-ck]');if(a){e.preventDefault();open()}},true);
  function ready(){lega();if(!get())setTimeout(open,1200)}
  if(d.readyState=='loading')d.addEventListener('DOMContentLoaded',ready);else ready();
})();
