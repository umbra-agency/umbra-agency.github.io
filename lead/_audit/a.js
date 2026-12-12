export default async function(){await new Promise(r=>setTimeout(r,3000));
const D=document,L=location,T=(D.body?D.body.innerText:'')||'';
const q=s=>D.querySelector(s),qa=s=>[...D.querySelectorAll(s)];
const meta=n=>(q(`meta[name="${n}"]`)||{}).content||'';
const vis=e=>{if(!e)return false;const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>50&&r.height>20&&s.display!='none'&&s.visibility!='hidden'&&+s.opacity>0};
const cmpSel=['#iubenda-cs-banner','#CybotCookiebotDialog','.cky-consent-container','#cmplz-cookiebanner-container','.cmplz-cookiebanner','#onetrust-banner-sdk','#cookie-law-info-bar','#cliSettingsPopup','#BorlabsCookieBox','#didomi-host','#usercentrics-root','#cookie-notice','#moove_gdpr_cookie_info_bar','.cc-window','.cookie-bar','#cookie-bar','#cookiebanner','#cookie-banner','.cookie-banner','#axeptio_overlay','.klaro','#tarteaucitronRoot','#lgcookieslaw_banner','.real-cookie-banner','#rcb-consent','.termly-styles-root','#qc-cmp2-container','.fc-consent-root','#cookieConsent','.cookieconsent','#gdpr-cookie-message','.gdpr-banner','[id*="cookie" i][class*="banner" i]','[class*="cookie-consent" i]','[id*="cookie-consent" i]','[aria-label*="cookie" i]'];
let cmp=cmpSel.find(s=>{try{return qa(s).some(e=>vis(e)||e.shadowRoot)}catch(e){return false}})||'';
if(!cmp){const cand=qa('div,section,aside,dialog,footer').filter(e=>{const s=getComputedStyle(e);return (s.position=='fixed'||s.position=='sticky'||+s.zIndex>100)&&vis(e)&&/cookie/i.test(e.innerText||'')&&/(accett|consent|rifiut|accept|ok\b|chiudi|personalizz)/i.test(e.innerText||'')});if(cand.length)cmp='generic'}
const scripts=qa('script[src]').map(s=>s.src).join(' ');
const html=D.documentElement.outerHTML;
const cmpScript=/iubenda|cookiebot|cookieyes|complianz|onetrust|cookie-law-info|borlabs|didomi|usercentrics|cookie-notice|axeptio|klaro|termly|quantcast|consentmanager|cookiefirst|osano|lgcookieslaw|cookie-script/i.test(scripts+html.slice(0,200000));
const ck=D.cookie;const trk=['_ga','_gid','_fbp','_gcl_au','_hjSession','_clck','_uetsid','__utma','_tt_','IDE'].filter(c=>new RegExp('(^|; )'+c).test(ck));
const res=performance.getEntriesByType('resource');const nav=performance.getEntriesByType('navigation')[0]||{};
const bytes=res.reduce((a,r)=>a+(r.transferSize||r.encodedBodySize||0),0)+(nav.transferSize||0);
const imgs=res.filter(r=>r.initiatorType=='img'||/\.(jpe?g|png|webp|gif)(\?|$)/i.test(r.name));
const bigImgs=imgs.filter(r=>(r.encodedBodySize||r.transferSize)>400000).length;
const trkReq=res.filter(r=>/google-analytics\.com|googletagmanager\.com\/gtag|connect\.facebook\.net|hotjar|clarity\.ms|doubleclick/.test(r.name)).map(r=>r.name.split('/')[2]);
let lcp=0,cls=0;try{new PerformanceObserver(l=>{l.getEntries().forEach(e=>lcp=Math.max(lcp,e.startTime))}).observe({type:'largest-contentful-paint',buffered:true});new PerformanceObserver(l=>{l.getEntries().forEach(e=>{if(!e.hadRecentInput)cls+=e.value})}).observe({type:'layout-shift',buffered:true});}catch(e){}
await new Promise(r=>setTimeout(r,300));
const years=[...T.matchAll(/(?:©|copyright|&copy;)\s*(?:\d{4}\s*[-–]\s*)?(\d{4})/gi)].map(m=>+m[1]).filter(y=>y>1995&&y<2030);
const piva=/(p\.?\s*iva|partita\s*iva|c\.?\s*f\.?\s*e\s*p\.?\s*iva|vat)[^0-9]{0,25}(IT)?\s?\d{11}/i.test(T)||/\b(IT)?\d{11}\b/.test(T.slice(-3000));
const links=qa('a[href]');
const priv=links.some(a=>/privacy|cookie/i.test(a.textContent+a.href));
const tel=links.some(a=>/^tel:/i.test(a.getAttribute('href')));const wa=links.some(a=>/wa\.me|whatsapp/i.test(a.href));
const forms=qa('form').filter(f=>f.querySelector('input[type=email],textarea')).length;
const h1=qa('h1').map(h=>h.innerText.trim().replace(/\s+/g,' ').slice(0,60));
const ld=qa('script[type="application/ld+json"]').map(s=>{try{const j=JSON.parse(s.textContent);return [].concat(j['@graph']||j).map(x=>x['@type']).flat().join('/')}catch(e){return '?'}}).join(',');
const gen=meta('generator')||(/wp-content/.test(html)?'WordPress':/wix\.com|wixstatic/.test(html)?'Wix':/squarespace/.test(html)?'Squarespace':/jimdo/.test(html)?'Jimdo':/webflow/.test(html)?'Webflow':/framer/.test(html)?'Framer':/shopify/.test(html)?'Shopify':/joomla/i.test(html)?'Joomla':'');
const mixed=qa('img[src^="http:"],script[src^="http:"],link[href^="http:"][rel=stylesheet],iframe[src^="http:"]').length;
const noalt=qa('img').filter(i=>!i.alt||!i.alt.trim()).length;
const words=(T.match(/\S+/g)||[]).length;
const errPage=/privacy error|errore di privacy|la connessione non è privata|your connection is not private|ERR_|NET::/i.test(D.title+T.slice(0,500));
return JSON.stringify({u:L.href,p:L.protocol.replace(':',''),err:errPage,t:D.title.slice(0,90),tl:D.title.length,md:meta('description').length,h1n:h1.length,h1:h1.slice(0,2),vp:!!q('meta[name=viewport]'),lang:D.documentElement.lang,can:!!q('link[rel=canonical]'),og:!!q('meta[property="og:image"]'),ld,gen:gen.slice(0,40),jq:(window.jQuery&&jQuery.fn&&jQuery.fn.jquery)||'',cmp,cmpScript,trk,trkReq:[...new Set(trkReq)],kb:Math.round(bytes/1024),req:res.length,bigImgs,load:Math.round(nav.loadEventEnd||0),dcl:Math.round(nav.domContentLoadedEventEnd||0),lcp:Math.round(lcp),cls:+cls.toFixed(3),yr:years.length?Math.max(...years):0,piva,priv,tel,wa,forms,mixed,noalt,imgs:qa('img').length,words})}
export async function c(){const o=JSON.parse(await (await import('./a.js')).default());const m={_ga:'GA',_gid:'GA',__utma:'GA',_fbp:'FB',_gcl_au:'GAds',_hjSession:'HJ',_clck:'MS',_uetsid:'MS',_tt_:'TT',IDE:'DC'};const trk=[...new Set(o.trk.map(x=>m[x]))].join('+');const tr=[...new Set(o.trkReq.map(h=>/facebook/.test(h)?'fb':/hotjar/.test(h)?'hj':/clarity/.test(h)?'ms':/doubleclick/.test(h)?'dc':'g'))].join('+');return [location.hostname.replace(/^www\./,''),o.p+(location.hostname.startsWith('www.')?'W':''),o.err?1:0,o.tl,o.md,o.h1n,o.vp?1:0,o.can?1:0,o.ld?1:0,o.og?1:0,(o.gen||'-').replace(/[|,]/g,' ').slice(0,18),o.jq||'-',o.cmp?1:(o.cmpScript?2:0),trk||'-',tr||'-',o.kb,o.req,o.bigImgs,o.load,o.lcp,o.cls,o.yr,o.piva?1:0,o.priv?1:0,o.tel?1:0,o.wa?1:0,o.forms,o.mixed,o.noalt+'/'+o.imgs,o.words].join('|')}
