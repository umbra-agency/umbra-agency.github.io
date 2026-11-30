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

/* ===== più foto, più movimento ===== */
(function(){
  var d=document,U=window.U||{},R=U.reduce,io=function(el,cb,th){if(!('IntersectionObserver' in window)){cb(true);return}new IntersectionObserver(function(es){es.forEach(function(e){cb(e.isIntersecting,e)})},{threshold:th||0}).observe(el)};
  /* le foto rimandate si caricano solo quando servono */
  function load(p,cb){if(!p.hasAttribute('data-defer')){if(cb)cb();return}p.removeAttribute('data-defer');var im=p.querySelector('img');
    p.querySelectorAll('source').forEach(function(x){x.srcset=x.getAttribute('data-srcset')});
    if(cb){im.addEventListener('load',cb,{once:true});im.addEventListener('error',cb,{once:true})}
    im.srcset=im.getAttribute('data-srcset');im.src=im.getAttribute('data-src')}
  /* foto dell'hero che si danno il cambio */
  d.querySelectorAll('[data-slides]').forEach(function(h){
    var ps=[].slice.call(h.querySelectorAll('.slides picture')),dots=h.querySelector('.dots'),k=0,t=null,vis=true;
    if(dots)dots.innerHTML=ps.map(function(_,i){return '<button type="button" aria-label="Foto '+(i+1)+'"></button>'}).join('');
    var bs=dots?[].slice.call(dots.children):[];
    function go(n){n=(n+ps.length)%ps.length;load(ps[n]);load(ps[(n+1)%ps.length]);ps[k].classList.remove('on');if(bs[k])bs[k].classList.remove('on');k=n;ps[k].classList.add('on');if(bs[k]){void bs[k].offsetWidth;bs[k].classList.add('on')}clearTimeout(t);if(!R&&vis)t=setTimeout(function(){go(k+1)},6000)}
    bs.forEach(function(b,i){b.onclick=function(){go(i)}});
    io(h,function(v){vis=v;if(v){clearTimeout(t);if(!R)t=setTimeout(function(){go(k+1)},6000)}else clearTimeout(t)});
    ps[0].classList.add('on');if(bs[0])bs[0].classList.add('on');if(!R)t=setTimeout(function(){go(1)},6000);
  });
  /* nastri che scorrono solo quando si vedono */
  d.querySelectorAll('.ribbon').forEach(function(r){io(r,function(v){r.classList.toggle('off',!v)})});
  /* manifesto: parola per parola */
  d.querySelectorAll('.manif h2').forEach(function(h){var i=0;h.innerHTML=h.textContent.trim().split(/\s+/).map(function(w){return '<span class="w" style="--i:'+(i++)+'">'+w+'</span>'}).join(' ');var m=h.closest('.manif');io(m,function(v){if(v)m.classList.add('in')},.3)});
  /* promesse: la foto a sinistra segue la riga che si legge */
  d.querySelectorAll('.sp').forEach(function(sp){var ps=sp.querySelectorAll('.sp__img picture'),cap=sp.querySelector('.sp__img .cap');
    sp.querySelectorAll('.sp__list>div').forEach(function(row,i){io(row,function(v){if(!v)return;ps.forEach(function(p,j){p.classList.toggle('on',j===i)});if(cap)cap.textContent=row.querySelector('b').textContent},.55)})});
  /* virtual tour: più stanze, si trascina per guardarsi intorno e intanto si muove da solo */
  d.querySelectorAll('.tour').forEach(function(t){
    var ps=[].slice.call(t.querySelectorAll('picture')),bs=[].slice.call(t.querySelectorAll('.rooms button')),k=0,S=[],dir=-1,down=false,x0=0,y0=0,sx=0,sy=0,vis=false,last=0,idle=0;
    function size(){var W=t.clientWidth,H=t.clientHeight;ps.forEach(function(p,i){var im=p.querySelector('img'),r=(+im.getAttribute('height')||667)/(+im.getAttribute('width')||1000),w=Math.max(H/r*1.02,W*1.22),h=w*r;
      var o=S[i]||{x:-(w-W)/2,fy:bs[i]?+bs[i].getAttribute('data-y'):.5};o.w=w;o.h=h;o.mx=w-W;o.my=h-H;if(o.y==null||!o.touched)o.y=-o.my*o.fy;S[i]=o;im.style.setProperty('--w',w+'px');im.style.setProperty('--h',h+'px');im.draggable=false;put(i)})}
    function put(i){var o=S[i],im=ps[i].querySelector('img');o.x=Math.max(-o.mx,Math.min(0,o.x));o.y=Math.max(-o.my,Math.min(0,o.y));im.style.setProperty('--tx',o.x.toFixed(1)+'px');im.style.setProperty('--ty',o.y.toFixed(1)+'px')}
    function room(n){bs.forEach(function(b,i){b.setAttribute('aria-pressed',i===n)});load(ps[n],function(){k=n;ps.forEach(function(p,i){p.classList.toggle('on',i===n)})})}
    bs.forEach(function(b,i){b.addEventListener('click',function(e){e.stopPropagation();room(i);idle=0});b.addEventListener('pointerdown',function(e){e.stopPropagation()})});
    t.addEventListener('dragstart',function(e){e.preventDefault()});
    t.addEventListener('pointerdown',function(e){down=true;x0=e.clientX;y0=e.clientY;sx=S[k].x;sy=S[k].y;t.classList.add('drag','used');try{t.setPointerCapture(e.pointerId)}catch(_){}});
    t.addEventListener('pointermove',function(e){if(!down)return;S[k].x=sx+(e.clientX-x0);if(e.pointerType==='mouse'){S[k].y=sy+(e.clientY-y0);S[k].touched=true}put(k)});
    function up(){if(!down)return;down=false;idle=performance.now()+2500;t.classList.remove('drag')}
    t.addEventListener('pointerup',up);t.addEventListener('pointercancel',up);
    io(t,function(v){vis=v});addEventListener('resize',size);size();room(0);
    if(!R)(function f(ts){var dt=last?Math.min(50,ts-last):16;last=ts;if(vis&&!down&&ts>idle){var o=S[k];if(o&&o.mx>2){if(o.x<=-o.mx+1)dir=1;else if(o.x>=-1)dir=-1;o.x+=dir*dt*.045;put(k)}}requestAnimationFrame(f)})(0);
  });
})();
