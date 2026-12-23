// Umbra · lettura di un sito aperto in Chrome: stato tecnico + contatti pubblici. Uso: (await import('https://umbra-agency.github.io/lead/_audit/a3.js')).c()
export async function r(w=2600){
await new Promise(z=>setTimeout(z,w));
const D=document,L=location,T=((D.body&&D.body.innerText)||''),H=D.documentElement.outerHTML;
const qa=s=>[...D.querySelectorAll(s)],q=s=>D.querySelector(s),un=a=>[...new Set(a)];
const meta=n=>(q(`meta[name="${n}"]`)||{}).content||'';
const hr=qa('a[href]').map(a=>a.getAttribute('href')||'');
const dig=s=>{let d=(s||'').replace(/%20|\D/g,'');if(d.startsWith('0039'))d=d.slice(4);else if(d.startsWith('39')&&d.length>10)d=d.slice(2);return d};
const isM=d=>/^3\d{8,9}$/.test(d);
const bad=/^(explore|p|reel|reels|stories|accounts|tv|about|share|sharer|popular)$/i;
const ig=un(hr.map(h=>(h.match(/instagram\.com\/(?:_u\/)?@?([A-Za-z0-9_.]{2,30})/i)||[])[1]).filter(x=>x&&!bad.test(x)).map(x=>x.toLowerCase().replace(/\.+$/,'')));
const fb=un(hr.map(h=>(h.match(/facebook\.com\/([A-Za-z0-9_.\-]{3,60})/i)||[])[1]).filter(x=>x&&!/^(sharer|share|tr|plugins|dialog|profile\.php|groups|policy|login)/i.test(x)));
const wa=un(hr.map(h=>(h.match(/(?:wa\.me\/|whatsapp\.com\/send\/?\?phone=|whatsapp:\/\/send\?phone=)(?:%2B|\+|00)?(\d{9,14})/i)||[])[1]).filter(Boolean).map(dig));
const waW=wa.length?1:(/wa\.me|api\.whatsapp|whatsapp:\/\//i.test(H)?2:0);
const tel=un(hr.filter(h=>/^tel:/i.test(h)).map(h=>dig(h.slice(4))).filter(d=>d.length>=8));
const mob=un([...T.matchAll(/(?<![\d.,])(?:\+39|0039)?[\s.\-\/()]{0,3}(3[2-9]\d[\s.\-\/]?\d{2,4}[\s.\-]?\d{2,4}[\s.\-]?\d{0,3})(?!\d)/g)].map(m=>dig(m[1])).filter(isM));
const em=un([...H.matchAll(/([A-Za-z0-9._%+\-]{2,40}@[A-Za-z0-9.\-]{3,40}\.[a-z]{2,6})/gi)].map(m=>m[1].toLowerCase()).filter(e=>!/\.(png|jpe?g|webp|svg|gif|js|css)$|sentry|wixpress|example|@2x|domain|godaddy|yoursite|email\./i.test(e)));
const yrs=[...T.matchAll(/(?:©|copyright|&copy;)\s*[^\n]{0,30}?((?:19|20)\d\d)(?:\s*[-–]\s*((?:19|20)\d\d))?/gi)].map(m=>+(m[2]||m[1])).filter(y=>y>1995&&y<2030);
const gen=(meta('generator')||(/wp-content/.test(H)?'WordPress':/wixstatic/.test(H)?'Wix':/squarespace/.test(H)?'Squarespace':/jimdo/i.test(H)?'Jimdo':/webflow/.test(H)?'Webflow':/framer/i.test(H)?'Framer':/cdn\.shopify/.test(H)?'Shopify':/joomla/i.test(H)?'Joomla':/prestashop/i.test(H)?'PrestaShop':'')).slice(0,22);
const trk=['_ga','_gid','_fbp','_gcl_au','_hjSession','_clck','__utma'].filter(c=>new RegExp('(^|; )'+c).test(D.cookie));
const vis=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>50&&r.height>20&&s.display!='none'&&s.visibility!='hidden'&&+s.opacity>0};
const ban=qa('div,section,aside,dialog,footer,form').some(e=>{const s=getComputedStyle(e);return (s.position=='fixed'||s.position=='sticky'||+s.zIndex>100)&&/cookie/i.test(e.textContent||'')&&vis(e)})||!!q('#iubenda-cs-banner,#CybotCookiebotDialog,.cky-consent-container,#onetrust-banner-sdk,#usercentrics-root,#didomi-host');
const nav=performance.getEntriesByType('navigation')[0]||{},res=performance.getEntriesByType('resource');
const kb=Math.round((res.reduce((a,x)=>a+(x.transferSize||x.encodedBodySize||0),0)+(nav.transferSize||0))/1024);
const big=res.filter(x=>(x.initiatorType=='img'||/\.(jpe?g|png|webp|gif)(\?|$)/i.test(x.name))&&(x.encodedBodySize||x.transferSize)>400000).length;
const imgs=qa('img'),c=re=>(T.match(re)||[]).length;
const cl=un(hr.filter(h=>/contatt|contact|kontakt/i.test(h)&&!/^(mailto|tel|javascript|#)/i.test(h)))[0]||'';
return {u:L.host.replace(/^www\./,'')+(L.pathname.length>1?L.pathname.slice(0,24):''),s:L.protocol=='https:'?1:0,err:/privacy error|errore di privacy|connessione non è privata|not private|ERR_[A-Z]|NET::|domain (is )?for sale|dominio (è )?in vendita|account suspended|sito in (costruzione|manutenzione)|under construction|coming soon/i.test(D.title+' '+T.slice(0,600))?1:0,t:D.title.slice(0,54),md:meta('description').length,h1:qa('h1').length,vp:q('meta[name=viewport]')?1:0,yr:yrs.length?Math.max(...yrs):0,gen,jq:((window.jQuery&&jQuery.fn&&jQuery.fn.jquery)||'').slice(0,6),pi:/\b(IT)?\s?\d{11}\b/.test(T)?1:0,ban:ban?1:0,trk:trk.join('+'),kb,big,na:imgs.filter(i=>!(i.alt||'').trim()).length+'/'+imgs.length,mix:qa('img[src^="http:"],script[src^="http:"],link[href^="http:"][rel=stylesheet],iframe[src^="http:"]').length,w:c(/\S+/g),lo:/lorem ipsum/i.test(T)?1:0,bk:c(/prenota|book now|book online|acquista|carrello|buchen/gi),wi:c(/invern|winter|ciaspol|\bsci\b|\bski\b|piste|skipass|\bneve\b|snow/gi),fo:qa('form').filter(f=>f.querySelector('input[type=email],textarea')).length,wa:wa.slice(0,2),waW,tel:tel.slice(0,3),mob:mob.slice(0,3),ig:ig.slice(0,2),fb:fb.slice(0,1),em:em.slice(0,2),cl:cl.slice(0,60)}}
export async function c(w){const o=await r(w);return JSON.stringify(o).replace(/[?=&]/g,'~').slice(0,980)}
