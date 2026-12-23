/* Umbra · US bases, shared logic. Loads after u2.js, b4.js and the page's BIZ.
   W.sun(date)    real sunrise, sunset, golden hour for BIZ.lat/BIZ.lng (local time, daylight saving included)
   W.msg(node,…)  the message the guest sends: text, email or copy. No phone on file = the number stays empty
   W.visit()      address, map, Instagram, sample hours */
(function(){
'use strict';
var d=document,W=window.W={},Z=window.BIZ||{},R=Math.PI/180;
W.$=function(i){return d.getElementById(i)};
W.E=B.esc;
W.and=function(a){return a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1]};
W.clock=function(h){var m=Math.round(h*60);m=((m%1440)+1440)%1440;var H=Math.floor(m/60),M=m%60;return (H%12||12)+':'+(M<10?'0':'')+M+(H<12?' AM':' PM')};
W.short=function(h){return W.clock(h).replace(':00','')};
W.words=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'];
W.w=function(n){return W.words[n]||String(n)};
/* how a guest says the name (no “The” after “Hi”), and choices inside a sentence: lower case unless they are proper names */
W.hi=Z.hi||String(Z.short||Z.name||'').replace(/^The /,'');W.lo=function(s){return Z.keep?s:s.toLowerCase()};
W.cap=function(s){return s.charAt(0).toUpperCase()+s.slice(1)};
W.today=function(){var x=new Date();x.setHours(12,0,0,0);return x};
W.add=function(x,n){var y=new Date(x);y.setDate(y.getDate()+n);return y};
/* next date, from n days ahead, that falls on one of the given weekdays (0 = Sunday) */
function feast(x){var k=(x.getMonth()+1)*100+x.getDate();return k>=1224&&k<=1226||k>=1231||k===101}
W.next=function(days,n){var x=W.add(W.today(),n||0),k=0;while((feast(x)||days&&days.indexOf(x.getDay())<0)&&k++<24)x=W.add(x,1);return x};

/* ---- sun ---- */
function nth(y,m,k){var x=new Date(y,m,1,12),g=(7-x.getDay())%7;return 1+g+7*(k-1)}
W.tz=function(x){var o=Z.tz==null?-5:Z.tz;if(Z.dst===false)return o;var y=x.getFullYear(),v=(x.getMonth()+1)*100+x.getDate();return v>=300+nth(y,2,2)&&v<1100+nth(y,10,1)?o+1:o};
function jd(x){var y=x.getFullYear(),m=x.getMonth()+1,g=x.getDate(),a=Math.floor((14-m)/12),Y=y+4800-a,M=m+12*a-3;return g+Math.floor((153*M+2)/5)+365*Y+Math.floor(Y/4)-Math.floor(Y/100)+Math.floor(Y/400)-32045.5}
W.pos=function(x,h){var n=jd(x)+(h-W.tz(x))/24-2451545,L=280.46+.9856474*n,g=(357.528+.9856003*n)*R,l=(L+1.915*Math.sin(g)+.02*Math.sin(2*g))*R,e=(23.439-4e-7*n)*R,ra=Math.atan2(Math.cos(e)*Math.sin(l),Math.cos(l)),de=Math.asin(Math.sin(e)*Math.sin(l)),
  st=(280.46061837+360.98564736629*n+(Z.lng||-73))*R,H=st-ra,la=(Z.lat||41)*R,el=Math.asin(Math.sin(la)*Math.sin(de)+Math.cos(la)*Math.cos(de)*Math.cos(H)),az=Math.atan2(-Math.sin(H),Math.tan(de)*Math.cos(la)-Math.sin(la)*Math.cos(H));
  return [el/R,((az/R)%360+360)%360]};
var memo={};
W.sun=function(x){var k=B.iso(x);if(memo[k])return memo[k];function cr(a,z,v){var f=function(h){return W.pos(x,h)[0]-v},s=.1;for(var h=a;h<z;h+=s){if(f(h)*f(h+s)<=0){var p=h,q=h+s;for(var i=0;i<18;i++){var m=(p+q)/2;if(f(p)*f(m)<=0)q=m;else p=m}return (p+q)/2}}return null}
  var no=12.5,best=-99;for(var h=10;h<15;h+=.05){var v=W.pos(x,h)[0];if(v>best){best=v;no=h}}
  return memo[k]={noon:no,top:best,rise:cr(2,no,-.833),set:cr(no,23.9,-.833),gold:cr(no,23.9,6),am:cr(2,no,6),dawn:cr(1,no,-6),dusk:cr(no,24.6,-6)}};

/* real phase of the moon: 0 new, .5 full */
W.moon=function(x){var p=((jd(x)+.8-2451550.1)/29.530588853)%1;p=(p+1)%1;var l=(1-Math.cos(p*2*Math.PI))/2;return {p:p,lit:l,n:l<.03?'No moon':l>.97?'Full moon':Math.abs(l-.5)<.12?'Half moon':l<.5?(p<.5?'Young moon':'Thin moon, late'):(p<.5?'Nearly full moon':'Full moon, just past')}};

/* ---- the message ---- */
W.msg=function(n,c){n.classList.add('b-msg','w-msg');
  n.innerHTML='<div class="b-msg__h"><i>'+W.E((c.name||Z.short||Z.name||'U').replace(/^The /,'').charAt(0))+'</i><span><b>'+W.E(c.name||Z.short||Z.name)+'</b><small>'+W.E(c.sub||'')+'</small></span></div><div class="b-msg__b"><p></p></div><div class="b-msg__f"><a class="b-msg__go">'+W.E(c.btn||'Send as a text')+'</a><a class="w-mail">Email it</a><button type="button">Copy</button></div>';
  var p=B.$('p',n),a=B.$$('a',n),b=B.$('button',n);b.onclick=function(){B.copia(c.text(),b)};
  function up(){var t=c.text();p.textContent=t;a[0].href='sms:'+(Z.sms||'')+'?&body='+encodeURIComponent(t);a[1].href='mailto:'+(Z.mail||'')+'?subject='+encodeURIComponent(c.subject?c.subject():Z.name)+'&body='+encodeURIComponent(t)}
  up();return {agg:up}};

/* ---- visit ---- */
W.visit=function(){var n=W.$('visit');if(!n)return;var q=[Z.addr,Z.city,Z.state].filter(Boolean).join(', '),ig=(Z.ig||'').replace('@','');
  var m=B.$('[data-map]',n),i=B.$('[data-ig]',n);if(m){m.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(Z.name+', '+q);m.target='_blank';m.rel='noopener'}if(i){i.href='https://www.instagram.com/'+ig+'/';i.target='_blank';i.rel='noopener';i.textContent='@'+ig}};
W.kb=function(){addEventListener('keydown',function(){d.documentElement.classList.add('kb')});addEventListener('pointerdown',function(){d.documentElement.classList.remove('kb')},true)};
/* titles never break the page: shrink until the longest line fits */
W.fit=function(el,min){function f(){el.style.fontSize='';var s=parseFloat(getComputedStyle(el).fontSize),k=0;while(el.scrollWidth>el.clientWidth+1&&s>(min||26)&&k++<60){s*=.965;el.style.fontSize=s+'px'}}f();addEventListener('resize',f);if(d.fonts&&d.fonts.ready)d.fonts.ready.then(f)};
B.$$('[data-fit]').forEach(function(e){W.fit(e)});
W.visit();W.kb();
})();
