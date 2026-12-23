#!/usr/bin/env node
/* luna.mjs elenco.csv [uscita.csv] [--us]   la pagina della luna con il nome di ogni location, tutte insieme.
   Colonne: nome, comune (o lat e lon), telefono (se c'è, le coppie chiedono la data da lì). Separatore , o ;
   Esce: nome, comune, link, sabato più bello, primo messaggio (senza link), messaggio dopo il sì. Chi ha un comune non trovato o doppio finisce in fondo, da guardare a mano.
   --us  location americane: città «Newport, RI» (oppure una colonna state), messaggi in inglese, ore e fusi di là. */
import fs from 'fs';import path from 'path';import {fileURLToPath} from 'url';
let R=path.dirname(fileURLToPath(import.meta.url));while(R!=='/'&&!fs.existsSync(R+'/lead/lib/cielo.js'))R=path.dirname(R);
if(R==='/')R='/home/claude/umbra-agency.github.io';
const A=process.argv.slice(2),US=A.includes('--us'),[inp,out]=A.filter(x=>x!=='--us');
if(!inp){console.log(fs.readFileSync(fileURLToPath(import.meta.url),'utf8').split('*/')[0].slice(23));process.exit(0)}
const D=R+(US?'/lead/moon/':'/lead/luna/'),window={};new Function('window',fs.readFileSync(R+'/lead/lib/cielo.js','utf8'))(window);new Function('window',US?fs.readFileSync(D+'spots.js','utf8')+fs.readFileSync(D+'places.js','utf8'):fs.readFileSync(D+'posti.js','utf8')+fs.readFileSync(D+'paesi.js','utf8'))(window);
const RE=['','Abruzzo','Basilicata','Calabria','Campania','Emilia-Romagna','Friuli','Lazio','Liguria','Lombardia','Marche','Molise','Piemonte','Puglia','Sardegna','Sicilia','Toscana','Trentino-Alto Adige','Umbria','Valle d’Aosta','Veneto'],ME=(US?'January February March April May June July August September October November December':'gennaio febbraio marzo aprile maggio giugno luglio agosto settembre ottobre novembre dicembre').split(' '),
 TZ={e:'America/New_York',c:'America/Chicago',d:'America/Denver',p:'America/Los_Angeles',z:'America/Phoenix',h:'Pacific/Honolulu',k:'America/Anchorage'};
const nudo=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’'`.]/g,'').replace(/\s*\([^)]*\)/g,'').replace(/\s+/g,' ').trim();
const us=p=>(p=p.split(','),{n:p[0],r:p[4],la:+p[1],lo:+p[2],m:+p[3]||0,z:p[5]});
const PO=US?[...window.POSTI.split('|').map(us),...window.PAESI.split('|').map(us)]:[...window.POSTI.split('|').map(p=>(p=p.split(','),{n:p[0],la:+p[1],lo:+p[2],m:+p[3]||0,r:''})),...window.PAESI.split('|').map(p=>(p=p.split(','),{n:p[0],la:+p[1],lo:+p[2],r:RE[+p[3]],m:+p[4]||0}))];PO.forEach(p=>p.k=nudo(p.n));
function csv(t){const s=(t.split('\n')[0].match(/;/g)||[]).length>(t.split('\n')[0].match(/,/g)||[]).length?';':',',O=[];let r=[''],q=0;for(const c of t.replace(/^\ufeff/,'')){if(c==='"')q=!q;else if(c===s&&!q)r.push('');else if(c==='\n'&&!q){O.push(r);r=['']}else if(c!=='\r')r[r.length-1]+=c}if(r.join(''))O.push(r);return O}
function ora(X,t){const s=X.ora(t);if(!US)return s;const [h,m]=s.split(':');return (h%12||12)+':'+m+(h<12?' am':' pm')}
/* il sabato con la luna quasi piena che sorge intorno al tramonto */
function bella(p,oggi=new Date()){const y=oggi.getFullYear()+(oggi.getMonth()>8?1:0),X=window.CIELO.fai(p.la,p.lo,US?TZ[p.z]:0),d=new Date(y,4,1,12);let b=null;while(d.getDay()!==6)d.setDate(d.getDate()+1);for(;d<new Date(y,10,1);d.setDate(d.getDate()+7)){const iso=`${y}-${String(d.getMonth()+1).padStart(2,0)}-${String(d.getDate()).padStart(2,0)}`,n=X.notte(iso);if(!n.sorge)continue;const q=X.fase(X.roma(y,d.getMonth()+1,d.getDate(),22,0)).q,k=(n.sorge-n.giu)/36e5;if(q<.8||k<-.75||k>2.6)continue;const v=q-(k<.12?.12-k:k>1.3?(k-1.3)*.3:0);if(!b||v>b.v)b={v,q,y,t:US?`Saturday, ${ME[d.getMonth()]} ${d.getDate()}`:`sabato ${d.getDate()} ${ME[d.getMonth()]}`,o:ora(X,n.sorge)}}return b}
const primo=(l,b)=>US?`Hi! We made something for couples picking a date with you: the moon${l?' over '+l:''}, every Saturday of ${b.y}. The best one is ${b.t}, up at ${b.o}. Want me to send it over?`:`Buongiorno! Vi abbiamo preparato una cosa per le coppie che stanno scegliendo la data da voi: la luna di ogni sabato del ${b.y}${l?' sopra '+l:''}. La più bella è ${b.t}, sorge alle ${b.o}. Ve la mando qui?`,
 dopo=u=>US?`Here it is: ${u}\nDrag the time and watch it come up. It’s free, share it with your couples. How do most of them ask about dates now, by phone or by email?`:`Eccola: ${u}\nSpostate l’ora e la vedete salire. È gratis, potete girarla alle coppie. Oggi la data ve la chiedono più per telefono o per messaggio?`;
const T=csv(fs.readFileSync(inp,'utf8')),H=T[0].map(h=>nudo(h)),i=(...k)=>H.findIndex(h=>k.some(x=>h===x||h.startsWith(x))),C={n:i('nome','name','struttura','villa','business','venue'),c:i('comune','paese','citta','city','luogo','town'),s:i('state','stato'),a:i('lat'),o:i('lon','lng'),t:i('tel','whatsapp','cell','phone')};
const e=s=>/[",;\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s,O=[],G=[];
for(const r of T.slice(1)){const n=(r[C.n]||'').trim();if(!n)continue;let co=(r[C.c]||'').trim(),st=US?((/,\s*([A-Z]{2})\b/.exec(co)||[])[1]||(C.s>=0?(r[C.s]||'').trim().toUpperCase():'')):'';const l=(US?co.split(',')[0]:co.replace(/\s*\([^)]*\)/g,'')).trim();let p=null,no='';
  if(C.a>=0&&r[C.a]&&r[C.o]){p={la:+r[C.a].replace(',','.'),lo:+r[C.o].replace(',','.'),m:0};let d=99;for(const x of PO){const k=(x.la-p.la)**2+((x.lo-p.lo)*.75)**2;if(k<d){d=k;p.z=x.z;p.m=x.m}}}
  else{const f=PO.filter(x=>x.k===nudo(l)&&(!st||x.r===st));p=f[0];if(!p)no=US?'città non trovata':'comune non trovato';else if(f.length>1)no=(US?'più città con questo nome: ':'più comuni con questo nome: ')+f.slice(0,6).map(x=>x.r||'capoluogo').join(', ')}
  if(!p){G.push([n,co,'','',no,'']);continue}
  let t=(r[C.t]||'').replace(/\D/g,'').replace(/^00/,'');if(US){if(t.length===10)t='1'+t}else if(t[0]==='0'||(t[0]==='3'&&t.length<=10))t='39'+t;if(t.length<11)t='';
  const u=`https://umbra-agency.github.io/lead/${US?'moon':'luna'}/#v=`+encodeURIComponent(n.replace(/[~/]/g,' ').replace(/ /g,'_')).replace(/['()]/g,c=>'%'+c.charCodeAt(0).toString(16))+`~${+p.la.toFixed(2)},${+p.lo.toFixed(2)}${p.m?'m':''}${US?p.z:''}${t?'~'+t:''}`,b=bella(p);
  (no?G:O).push([n,co,u,b?`${b.t}, ${b.o}`:'',no||primo(l,b),no?'':dopo(u)])}
const X=[['nome','comune','link','sabato più bello','primo messaggio','dopo il sì'],...O,...G].map(r=>r.map(e).join(',')).join('\n')+'\n';if(out)fs.writeFileSync(out,'\ufeff'+X);else process.stdout.write(X);console.error(`${O.length} pronte, ${G.length} da guardare a mano`);
