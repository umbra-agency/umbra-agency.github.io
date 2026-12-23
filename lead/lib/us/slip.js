/* Umbra · US base SLIP: the order prints itself. Items on the board, a paper slip that grows line by line, one text at the end.
   BIZ.s = {paper:'thermal'|'check'|'kraft',board:[{n,i:[[name,desc,price],…]}],start:[[cat,item],…],hero:[lines],from,to,party:'…',pick:'Pickup',mode} */
(function(){
'use strict';
var $=W.$,Z=BIZ,s=Z.s,RM=U.reduce,soon=!!Z.soon,sum=W.today(),Q={},ORD=[],P,m;
function money(n){return '$'+(n%1?n.toFixed(2):n)}
function it(k){var a=k.split('.');return s.board[a[0]].i[a[1]]}
/* ---- paper ---- */
var no=String(100+((sum.getDate()*37+Z.short.length*13)%800)),th=s.paper!=='check';
function row(a,b,c){return '<li'+(c?' class="'+c+'"':'')+'><span>'+W.E(a)+'</span>'+(b!=null?'<i>'+W.E(b)+'</i>':'')+'</li>'}
function headL(){var d=new Date();return [row(Z.short,null,'big'),row(Z.addr||Z.city+', '+Z.state,null,'c'),row(B.T('mesi')[d.getMonth()].slice(0,3)+' '+d.getDate()+', '+W.clock(d.getHours()+d.getMinutes()/60),'No. '+no,'sm'),row('',null,'hr')]}
function print(ul,html,ms){var t=document.createElement('template');t.innerHTML=html;var L=[].slice.call(t.content.children),i=0;(function nx(){if(i>=L.length)return;var e=L[i++];ul.appendChild(e);if(!RM){var h=e.offsetHeight;e.style.height='0px';e.offsetHeight;e.classList.add('pr');e.style.height=h+'px';setTimeout(function(){e.classList.remove('pr');e.style.height=''},190)}if(RM||!ms)nx();else setTimeout(nx,ms)})()}
/* the first slip: it welcomes them */
var hs=$('hs');if(hs){var hr=new Date().getHours(),gr=hr<11?'Good morning':hr<17?'Good afternoon':'Good evening',LL=headL().concat([row(soon?(s.when||'Opening soon'):gr,null,'c up')],(s.hero||[]).map(function(q){return row(q[0],q[1]==null?null:typeof q[1]==='number'?money(q[1]):q[1])}),[row('',null,'hr'),row(s.bye||'See you at the counter',null,'c')]);B.vista(hs,function(){print(hs,LL.join(''),RM?0:150)},.05)}
/* ---- the board ---- */
$('bd').innerHTML=s.board.map(function(g,a){return '<div class="bd__g"><h3>'+W.E(g.n)+'</h3><ul>'+g.i.map(function(x,b){return '<li><button type="button" data-k="'+a+'.'+b+'" aria-label="Add '+W.E(x[0])+'"><b>'+W.E(x[0])+'</b><i>'+(typeof x[2]==='number'?money(x[2]):W.E(x[2]))+'</i><span>'+W.E(x[1]||'')+'</span><em aria-hidden="true">+</em></button></li>'}).join('')+'</ul></div>'}).join('');
function total(){return ORD.reduce(function(t,k){var p=it(k)[2];return t+(typeof p==='number'?p*Q[k]:0)},0)}
function count(){return ORD.reduce(function(t,k){return t+Q[k]},0)}
var sl=$('sl');
function lines(){return ORD.map(function(k){var x=it(k),p=x[2];return '<li data-k="'+k+'"><span>'+(Q[k]>1?Q[k]+' × ':'')+W.E(x[0])+'</span><i>'+(typeof p==='number'?money(p*Q[k]):'')+'</i><button type="button" class="rm" data-r="'+k+'" aria-label="Take off one '+W.E(x[0])+'">−</button></li>'}).join('')}
function foot(){return row('',null,'hr')+row('Sample total',money(total()),'tot')}
function draw(k){sl.innerHTML=headL().join('')+(ORD.length?lines()+foot():row('Tap the board. It prints here.',null,'c dim'));if(k&&!RM){var e=sl.querySelector('li[data-k="'+k+'"]');if(e){e.classList.add('nw')}}
  B.$$('#bd button').forEach(function(b){var q=Q[b.dataset.k]||0;b.classList.toggle('on',q>0);b.querySelector('em').textContent=q||'+'});var n=count();$('mini').hidden=!n;$('mn1').textContent=n+(n===1?' thing':' things')+' on your slip';$('mn2').textContent=money(total());if(m)m.agg()}
function add(k,q){Q[k]=(Q[k]||0)+q;if(Q[k]<=0){delete Q[k];ORD=ORD.filter(function(x){return x!==k})}else if(ORD.indexOf(k)<0)ORD.push(k);draw(q>0?k:null);if(q>0&&!RM){var mi=$('mini');mi.classList.remove('hop');mi.offsetHeight;mi.classList.add('hop')}}
$('bd').onclick=function(e){var b=e.target.closest('button');if(b)add(b.dataset.k,1)};
sl.onclick=function(e){var b=e.target.closest('.rm');if(b)add(b.dataset.r,-1)};
$('mini').onclick=function(){U.scrollTo($('done'))};
/* ---- when, who ---- */
var H=[],h;for(h=s.from||7;h<=(s.to||14);h+=.5)H.push(h);var now=new Date(),nh=now.getHours()+now.getMinutes()/60,g0=[];
if(!soon){if(s.party)g0.push({id:'k',t:'What’s this for?',op:[{v:'a',t:s.pick||'Pickup'},{v:'b',t:s.party}],val:'a'});
g0.push({id:'d',t:'Which day?',tipo:'data',val:B.iso(W.next(s.days,1)),min:B.iso(sum)},{id:'h',t:s.askH||'Ready at',tipo:'cursore',min:s.from||7,max:s.to||14,step:.25,val:s.h||((s.from||7)+1.5),f:W.clock});
if(s.party)g0.push({id:'n',t:'For how many?',tipo:'num',min:5,max:200,step:5,val:20,u:'people',se:function(q){return q.k==='b'}})}
g0.push({id:'nm',t:soon?'Who should we text?':'Name for the order',tipo:'testo',ph:soon?'Your name':'So we can call it out',len:32,ac:'name'});
P=B.passi($('ps'),{gruppi:g0,on:function(){if(!P)return;if(!P.st.d&&!soon)P.st.d=B.iso(sum);if(m)m.agg()}});
m=W.msg($('mg'),{sub:soon?'Opening list':(s.sub||'Orders'),btn:soon?'Text to get on the list':'Text the order',subject:function(){return soon?'Tell me when you open':'Order for '+B.data(P.st.d)},text:function(){var q=P.st,L=ORD.map(function(k){return Q[k]+' × '+it(k)[0]}).join('\n'),nm=q.nm?', name’s '+q.nm:'';
  if(soon)return 'Hi '+W.hi+'! Text me when you open'+(q.nm?'. I’m '+q.nm:'')+'.'+(L?'\n\nFirst thing I want:\n'+L:'')+'\n\nSee you on day one.';
  if(q.k==='b')return 'Hi '+W.hi+'! We’re feeding '+q.n+' people on '+B.data(q.d)+' at '+W.clock(q.h)+nm+'.'+(L?'\n\nWe’re thinking:\n'+L+'\n\nCan you scale that up and tell us the price?':'\n\nWhat would you suggest?');
  return 'Hi '+W.hi+'! For '+B.data(q.d)+' at '+W.clock(q.h)+nm+':\n\n'+(L||'(tap a few things on the board)')+'\n\nIs that okay?'}});
(s.start||[]).forEach(function(q){var k=q[0]+'.'+q[1];Q[k]=q[2]||1;ORD.push(k)});draw();m.agg();
/* the small slip follows while they are at the board */
if('IntersectionObserver' in window){var bv=false,dv=false,mi=$('mini'),up=function(){mi.classList.toggle('off',!bv||dv)};new IntersectionObserver(function(e){bv=e[0].isIntersecting;up()},{rootMargin:'-30% 0px -10% 0px'}).observe($('bd'));new IntersectionObserver(function(e){dv=e[0].isIntersecting;up()},{rootMargin:'0px 0px -30% 0px'}).observe($('done'));up()}
/* the paper leans with the scroll */
if(!RM){var a=0,v=0,tg=0;U.onScroll(function(y,vy){tg=U.clamp(vy*.12,-5,5)});(function f(){v+=(tg-a)*.06;v*=.86;a+=v;tg*=.9;document.documentElement.style.setProperty('--ln',a.toFixed(2)+'deg');requestAnimationFrame(f)})()}
})();
