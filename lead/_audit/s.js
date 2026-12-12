export default async function(){await new Promise(r=>setTimeout(r,2500));
for(let i=0;i<6;i++){scrollBy(0,innerHeight);await new Promise(r=>setTimeout(r,350))}scrollTo(0,0);
const T=document.body.innerText;const D=document;
const imgs=[...D.images].filter(i=>i.naturalWidth>=560&&i.naturalHeight>=300&&!/logo|icon|sprite|banner-cookie|placeholder|avatar/i.test(i.src)&&/^https?:/.test(i.currentSrc||i.src)).map(i=>{let c=i.closest('a,article,li,div');let t='';for(let k=0;k<4&&c;k++){t=(c.innerText||'').trim();if(t.length>15)break;c=c.parentElement}return {s:i.currentSrc||i.src,w:i.naturalWidth,t:t.replace(/\s+/g,' ').slice(0,110)}});
const seen=new Set();const im=imgs.filter(x=>{const k=x.s.split('?')[0];if(seen.has(k))return false;seen.add(k);return true}).slice(0,10);
const bg=[...D.querySelectorAll('section,div,header')].map(e=>getComputedStyle(e).backgroundImage).filter(b=>/url\(/.test(b)&&!/gradient|svg|data:/.test(b)).map(b=>(b.match(/url\("?([^")]+)/)||[])[1]).filter(Boolean).filter((v,i,a)=>a.indexOf(v)==i).slice(0,4);
const bgx=null;const addr=(T.match(/(via|viale|piazza|piazzale|corso|contr[àa]|borgo|largo|riviera|stradella|strada)\s[^\n,]{2,40},?\s*\d{0,4}[^\n]{0,10}\s?\d{5}\s[A-Za-zÀ-ù' ]{2,30}/i)||[''])[0];
const mails=[...new Set((T+D.documentElement.innerHTML).match(/[\w.+-]+@[\w-]+\.[\w.]{2,6}/g)||[])].filter(m=>!/sentry|wixpress|example|\.png|\.jpg|domain\./i.test(m)).slice(0,3);
const piva=(T.match(/(?:p\.?\s*iva|partita\s*iva|c\.f\.\s*e\s*p\.?\s*iva|vat)[^0-9]{0,25}(\d{11})/i)||[])[1]||'';
const tels=[...new Set([...D.querySelectorAll('a[href^="tel:"]')].map(a=>a.getAttribute('href').replace('tel:','').replace(/\s/g,'')))].slice(0,3);
const ps=[...D.querySelectorAll('p,h1,h2,h3')].map(p=>p.innerText.trim().replace(/\s+/g,' ')).filter(t=>t.length>40&&t.length<500&&!/cookie|privacy|©|copyright/i.test(t));
const nav=[...D.querySelectorAll('nav a,header a')].map(a=>a.innerText.trim()).filter(t=>t&&t.length<30).filter((v,i,a)=>a.indexOf(v)==i).slice(0,14);
const prices=(T.match(/€\s?[\d.]{5,}|[\d.]{5,}\s?€/g)||[]).slice(0,8);
const so=[...new Set([...D.querySelectorAll('a[href*="facebook.com"],a[href*="instagram.com"]')].map(a=>a.href.split('?')[0]))].slice(0,3);const wa=[...new Set([...D.querySelectorAll('a[href*="wa.me"],a[href*="whatsapp"]')].map(a=>(a.href.match(/(\d{9,13})/)||[''])[0]))].filter(Boolean).slice(0,2);window.__u=JSON.stringify({ti:D.title.slice(0,80),so,wa,addr,mails,piva,tels,nav,prices,ps:ps.slice(0,8),im,bg});return window.__u.length}
