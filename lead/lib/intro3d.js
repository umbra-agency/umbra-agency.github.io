/* Umbra · intro 3D condivisa (i puntini che formano l'anello, poi «Benvenuti»)
   Uso, come primo elemento del <body>:
     <script>window.UMBRA_INTRO={name:"Nome attività"}</script>
     <script src="../lib/intro3d.js"></script>
   Opzioni: lang ("it" | "en" | "de"), hi, sub, status. Si salta con un tocco o con ?nointro.
   Finché l'intro è aperta, <html> ha la classe u3d: l'apertura del kit u2 aspetta. */
(function(){
  var C=window.UMBRA_INTRO||{},d=document,de=d.documentElement,me=d.currentScript;
  if(/[?&]nointro/.test(location.search)||!d.body)return;
  var TX={it:{st:"Stiamo aprendo l'anteprima riservata a",sk:'Tocca per saltare',ey:'Umbra presenta',hi:'Benvenuti,',sub:'La vostra anteprima è pronta. Guardatela.'},
          en:{st:'Opening the private preview for',sk:'Tap to skip',ey:'Umbra presents',hi:'Welcome,',sub:'Your preview is ready. Take a look.'},
          de:{st:'Wir öffnen die private Vorschau für',sk:'Tippen zum Überspringen',ey:'Umbra präsentiert',hi:'Willkommen,',sub:'Ihre Vorschau ist fertig. Schauen Sie sie an.'}};
  var X=TX[C.lang]||TX.it,NAME=C.name||'';
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  de.classList.add('u3d');
  var st=d.createElement('style');
  st.textContent='html.u3d .u-intro{display:none!important}html.u3d.js .li{transform:translateY(115%)!important}html.u3d.js .fx{opacity:0!important}'+
  '#uPortal{position:fixed;inset:0;z-index:99999;background:#050508;transition:opacity 1s ease;cursor:pointer;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#F4F2EC;line-height:1.4;text-transform:none;letter-spacing:0}'+
  '#uPortal.u-out{opacity:0;pointer-events:none}#uPortal canvas{position:absolute;inset:0;width:100%;height:100%}'+
  '#uPortal .u-ui{position:absolute;left:0;right:0;bottom:9vh;display:flex;flex-direction:column;align-items:center;gap:13px;pointer-events:none}'+
  '#uPortal .u-brand{font-family:Georgia,serif;font-size:20px;letter-spacing:.02em}'+
  '#uPortal .u-status{color:#A5A2B0;font-size:14.5px;text-align:center;padding:0 20px}#uPortal .u-status b{color:#F4F2EC;font-weight:600}'+
  '#uPortal .u-track{width:min(320px,70vw);height:2px;background:rgba(238,240,246,.12);border-radius:2px;overflow:hidden}'+
  '#uPortal .u-fill{height:100%;width:0%;background:linear-gradient(90deg,#8f93a5,#EEF0F6);transition:width .18s linear}'+
  '#uPortal .u-pct{font-family:Georgia,serif;font-size:17px;color:#EEF0F6}'+
  '#uPortal .u-skip{position:absolute;top:24px;right:28px;color:#77747f;font-size:12.5px;letter-spacing:.16em;text-transform:uppercase}'+
  '#uPortal .u-flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;transition:opacity .5s ease}'+
  '#uPortal .u-welcome{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0;transform:scale(.96);transition:opacity .8s ease,transform .8s ease;pointer-events:none;text-align:center;padding:0 20px}'+
  '#uPortal .u-welcome.u-on{opacity:1;transform:none}'+
  '#uPortal .u-eyebrow{font-size:13px;font-weight:600;letter-spacing:.3em;text-transform:uppercase;color:#A5A2B0;margin-bottom:20px}'+
  '#uPortal .u-h1{font-family:Georgia,serif;font-weight:500;font-size:clamp(38px,7vw,74px);line-height:1.1;letter-spacing:-.02em;margin:0;color:#F4F2EC}'+
  '#uPortal .u-shine{background:linear-gradient(115deg,#8b8fa0 0%,#EEF0F6 30%,#fff 50%,#EEF0F6 62%,#8b8fa0 100%);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:uShine 3.5s ease-in-out infinite}'+
  '@keyframes uShine{0%,100%{background-position:12% 0}50%{background-position:88% 0}}'+
  '#uPortal .u-sub{color:#A5A2B0;font-size:17px;margin:16px 0 0}';
  d.head.appendChild(st);
  var portal=d.createElement('div');portal.id='uPortal';portal.setAttribute('role','presentation');
  portal.innerHTML='<div class="u-flash"></div><div class="u-ui"><svg width="34" height="34" viewBox="0 0 32 32" fill="none" aria-hidden="true"><circle cx="16" cy="16" r="14" stroke="url(#uG)" stroke-width="1.6"/><path d="M16 3.5a12.5 12.5 0 0 1 0 25 15.5 15.5 0 0 0 0-25z" fill="url(#uG)"/><defs><linearGradient id="uG" x1="4" y1="4" x2="28" y2="28"><stop stop-color="#EEF0F6"/><stop offset="1" stop-color="#C3C6D3"/></linearGradient></defs></svg>'+
    '<div class="u-brand">Umbra</div><div class="u-status">'+esc(C.status||X.st)+' <b>'+esc(NAME)+'</b></div><div class="u-track"><div class="u-fill"></div></div><div class="u-pct">0%</div></div>'+
    '<div class="u-skip">'+X.sk+'</div><div class="u-welcome"><div class="u-eyebrow">'+X.ey+'</div><div class="u-h1">'+esc(C.hi||X.hi)+'<br><span class="u-shine">'+esc(NAME)+'.</span></div><p class="u-sub">'+esc(C.sub||X.sub)+'</p></div>';
  d.body.appendChild(portal);
  var fill=portal.querySelector('.u-fill'),pct=portal.querySelector('.u-pct'),ui=portal.querySelector('.u-ui'),welcome=portal.querySelector('.u-welcome'),flash=portal.querySelector('.u-flash'),done=false;
  de.style.overflow='hidden';
  function finish(){if(done)return;done=true;portal.classList.add('u-out');de.style.overflow='';de.classList.remove('u3d');
    try{window.dispatchEvent(new Event('umbra:intro-end'))}catch(e){}
    setTimeout(function(){portal.style.display='none'},1100)}
  function showWelcome(){ui.style.display='none';welcome.classList.add('u-on');setTimeout(finish,2400)}
  portal.addEventListener('click',finish);
  setTimeout(finish,14000);
  function plain(){var p=0,iv=setInterval(function(){p+=4;if(p>=100){p=100;clearInterval(iv);showWelcome()}fill.style.width=p+'%';pct.textContent=p+'%'},60)}
  function run(){
    var T=window.THREE,reduced=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,renderer;
    if(!T||reduced){plain();return}
    try{renderer=new T.WebGLRenderer({antialias:true})}catch(e){plain();return}
    var scene=new T.Scene();scene.fog=new T.FogExp2(0x050508,.045);
    var camera=new T.PerspectiveCamera(60,innerWidth/innerHeight,.1,100);camera.position.set(0,0,8.5);
    renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,2));portal.insertBefore(renderer.domElement,portal.firstChild);
    var N=5200,R=innerWidth<innerHeight?1.55:2.35,tube=.1,start=new Float32Array(N*3),target=new Float32Array(N*3),pos=new Float32Array(N*3),i;
    function rnd(){return Math.random()*2-1}
    for(i=0;i<N;i++){var v=new T.Vector3(rnd(),rnd(),rnd()).normalize().multiplyScalar(6+Math.random()*9);
      start[i*3]=v.x;start[i*3+1]=v.y;start[i*3+2]=v.z;
      var a=Math.random()*Math.PI*2,b=Math.random()*Math.PI*2,tr=tube*Math.sqrt(Math.random());
      target[i*3]=(R+tr*Math.cos(b))*Math.cos(a);target[i*3+1]=(R+tr*Math.cos(b))*Math.sin(a);target[i*3+2]=tr*Math.sin(b)}
    pos.set(start);
    var geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(pos,3));
    var mat=new T.PointsMaterial({color:0xdfe2ec,size:.035,transparent:true,opacity:.95,blending:T.AdditiveBlending,depthWrite:false});
    var ring=new T.Points(geo,mat);ring.rotation.x=.32;scene.add(ring);
    var M=900,dpos=new Float32Array(M*3);
    for(i=0;i<M;i++){dpos[i*3]=rnd()*18;dpos[i*3+1]=rnd()*18;dpos[i*3+2]=-6-Math.random()*24}
    var dgeo=new T.BufferGeometry();dgeo.setAttribute('position',new T.BufferAttribute(dpos,3));
    scene.add(new T.Points(dgeo,new T.PointsMaterial({color:0x8f93a5,size:.02,transparent:true,opacity:.5,depthWrite:false})));
    var t0=performance.now(),CONV=2600,THRU=1200;
    function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
    (function frame(){
      if(done){renderer.dispose();try{renderer.forceContextLoss()}catch(e){}return}
      var t=performance.now()-t0,p=Math.min(1,t/CONV),e=ease(p);
      for(var i=0;i<N*3;i++)pos[i]=start[i]+(target[i]-start[i])*e;
      geo.attributes.position.needsUpdate=true;
      ring.rotation.z+=.0016+.004*(1-p);
      var s=Math.round(p*100);fill.style.width=s+'%';pct.textContent=s+'%';
      if(t<CONV){camera.position.z=8.5-1.3*e}
      else if(t<CONV+THRU){var q=ease((t-CONV)/THRU);camera.position.z=7.2-9.2*q;camera.rotation.z=.10*q;mat.opacity=.95*(1-q*.55);if(q>.72)flash.style.opacity=(q-.72)/.28}
      else{flash.style.opacity=0;showWelcome();return}
      renderer.render(scene,camera);requestAnimationFrame(frame);
    })();
    addEventListener('resize',function(){if(done)return;camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
  }
  /* three.js: quello già nella pagina, altrimenti quello del kit */
  function boot(){if(window.THREE){run();return}
    var s=d.createElement('script');s.src=C.three||(me&&me.src?me.src.replace(/intro3d\.js.*$/,'three.min.js'):'three.min.js');s.onload=run;s.onerror=run;d.head.appendChild(s)}
  if(window.THREE)run();else if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',boot);else boot();
})();
