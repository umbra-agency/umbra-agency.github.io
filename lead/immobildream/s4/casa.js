/* Immobildream v4 · comune alle tre pagine (dopo ../../lib/u2.js) */
(function(){
  var d=document,U=window.U||{reduce:false,fine:false};
  /* ?nointro resta attaccato passando da una pagina all'altra */
  if(/[?&]nointro/.test(location.search))d.querySelectorAll('a[href]').forEach(function(a){var h=a.getAttribute('href');if(/^(\.\.\/|\.\/|vendere|carriere)/.test(h)&&h.indexOf('?')<0){var p=h.split('#');a.setAttribute('href',p[0]+'?nointro'+(p[1]?'#'+p[1]:''))}});

  /* comparse: righe, blocchi e foto */
  var els=d.querySelectorAll('.rv,.ph');
  if('IntersectionObserver' in window&&!U.reduce){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.18,rootMargin:'0px 0px -6% 0px'});
    els.forEach(function(e){io.observe(e)});
  }else els.forEach(function(e){e.classList.add('in')});

  /* numeri che contano */
  var cs=d.querySelectorAll('[data-count]');
  function count(el){var to=+el.getAttribute('data-count'),t0=null,dur=1600;if(U.reduce){el.textContent=to;return}
    (function f(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/dur);el.textContent=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)})(performance.now())}
  if('IntersectionObserver' in window){var ic=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){count(e.target);ic.unobserve(e.target)}})},{threshold:.6});cs.forEach(function(e){e.textContent='0';ic.observe(e)})}

  /* galleria: trascina con il mouse, frecce, tastiera */
  d.querySelectorAll('.gal').forEach(function(g){
    var down=false,x0=0,s0=0,moved=0;
    if(U.fine){g.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;moved=0;x0=e.clientX;s0=g.scrollLeft;g.classList.add('drag')});
      addEventListener('pointermove',function(e){if(!down)return;moved=Math.abs(e.clientX-x0);g.scrollLeft=s0-(e.clientX-x0)});
      addEventListener('pointerup',function(){if(!down)return;down=false;g.classList.remove('drag')});
      g.addEventListener('click',function(e){if(moved>6){e.preventDefault();e.stopPropagation()}},true)}
    var nav=g.parentNode.querySelector('.gal-nav');
    if(nav)nav.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;g.scrollBy({left:(b.dataset.dir==='1'?1:-1)*g.clientWidth*.6,behavior:U.reduce?'auto':'smooth'})});
    g.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();g.scrollBy({left:(e.key==='ArrowRight'?1:-1)*g.clientWidth*.6,behavior:'smooth'})}});
  });

  /* pulsanti che seguono un poco il mouse */
  if(U.fine&&!U.reduce)d.querySelectorAll('.btn--o,.mag').forEach(function(b){
    b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.18).toFixed(1)+'px,'+((e.clientY-r.top-r.height/2)*.28).toFixed(1)+'px)'});
    b.addEventListener('pointerleave',function(){b.style.transform=''});
  });

  /* una domanda aperta alla volta */
  d.querySelectorAll('.faq').forEach(function(f){f.addEventListener('toggle',function(e){if(e.target.open)f.querySelectorAll('details[open]').forEach(function(x){if(x!==e.target)x.open=false})},true)});

  window.IM={esc:function(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}};
})();
