/* Immobildream · banner dei cookie, su tutte le pagine.
   La scelta resta nel browser (idr-ck). «Preferenze cookie» nel piè di pagina lo riapre.
   Le informative sono quelle ufficiali di immobildream.it. */
(function(){
  var d=document,PV='https://www.immobildream.it/privacy.html',CK='https://www.immobildream.it/cookies-policy.html';
  function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function put(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  var css=d.createElement('style');css.textContent=
   '.ck-b{position:fixed;left:16px;right:16px;bottom:16px;z-index:3000;max-width:560px;margin:0 auto;background:#fff;color:#1a1c1f;border-radius:8px;box-shadow:0 30px 80px -20px #0008;padding:18px 18px 16px;font:500 14px/1.5 Manrope,system-ui,sans-serif;text-align:left;transform:translateY(140%);transition:transform .6s cubic-bezier(.2,.8,.2,1)}'+
   '.ck-b.on{transform:none}.ck-b h4{margin:0 0 6px;font:700 15px/1.3 Manrope,system-ui,sans-serif;color:#1a1c1f}.ck-b p{margin:0 0 12px;color:#1a1c1f;font:500 14px/1.5 Manrope,system-ui,sans-serif}.ck-b a{color:inherit;text-decoration:underline}'+
   '.ck-b .ck-r{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}.ck-b button{font:700 13px/1 Manrope,system-ui,sans-serif;padding:11px 14px;border-radius:4px;border:1px solid #1a1c1f;background:#fff;color:#1a1c1f;cursor:pointer}'+
   '.ck-b button.ok{background:#1a1c1f;color:#fff}.ck-b .ck-o{display:none;margin:0 0 12px;padding:10px 12px;background:#f3f1ec;border-radius:6px}.ck-b.open .ck-o{display:block}'+
   '.ck-b label{display:flex;gap:8px;align-items:center;margin:4px 0;color:#1a1c1f;font:500 14px/1.5 Manrope,system-ui,sans-serif}';
  d.head.appendChild(css);
  var c=null;
  function open(){
    if(c)return;
    var v=get('idr-ck')||'';
    c=d.createElement('div');c.className='ck-b';c.setAttribute('role','dialog');c.setAttribute('aria-label','Cookie e privacy');
    c.innerHTML='<h4>Cookie e privacy</h4><p>Usiamo cookie tecnici e, solo con il suo consenso, cookie di statistica e di marketing (Google e Facebook). <a href="'+PV+'" target="_blank" rel="noopener">Informativa privacy</a> · <a href="'+CK+'" target="_blank" rel="noopener">Cookie policy</a></p>'+
      '<div class="ck-o"><label><input type="checkbox" checked disabled> <span>Tecnici, sempre attivi</span></label><label><input type="checkbox" class="s"'+(/s/.test(v.split(':')[1]||'')||v=='si'?' checked':'')+'> <span>Statistica (Google Analytics)</span></label><label><input type="checkbox" class="m"'+(/m/.test(v.split(':')[1]||'')||v=='si'?' checked':'')+'> <span>Marketing (Facebook, Google Ads)</span></label></div>'+
      '<div class="ck-r"><button type="button" data-a="no">Rifiuta</button><button type="button" data-a="pers">Personalizza</button><button type="button" class="ok" data-a="si">Accetta</button></div>';
    d.body.appendChild(c);setTimeout(function(){c&&c.classList.add('on')},60);
    c.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var a=b.getAttribute('data-a');
      if(a=='pers'){if(!c.classList.contains('open')){c.classList.add('open');b.textContent='Salva le scelte';return}
        a='scelte:'+(c.querySelector('.s').checked?'s':'')+(c.querySelector('.m').checked?'m':'')}
      put('idr-ck',a);var x=c;c=null;x.classList.remove('on');setTimeout(function(){x.remove()},700)});
  }
  window.IDRCookie={open:open,scelta:function(){return get('idr-ck')}};
  d.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-ck]');if(a){e.preventDefault();open()}});
  function ready(){if(!get('idr-ck'))setTimeout(open,2200)}
  if(d.readyState=='loading')d.addEventListener('DOMContentLoaded',ready);else ready();
})();
