/* Il cielo vero: dove sono sole e luna, a che ora sorgono e tramontano. Formule astronomiche brevi (Meeus, termini principali).
   CIELO.fai(lat,lon) → {sole(t),luna(t),notte('2027-06-12')}; gradi, azimut da nord in senso orario. Provato contro ephem: entro 0,3 gradi e un minuto (sorgere e tramonto: orlo in alto, con la rifrazione). */
(function(){
 var R=Math.PI/180,S=Math.sin,C=Math.cos,OB=23.4365*R;
 function gg(t){return t/864e5+2440587.5-2451545}
 function eq(l,b){return {ra:Math.atan2(S(l)*C(OB)-Math.tan(b)*S(OB),C(l)),de:Math.asin(S(b)*C(OB)+C(b)*S(OB)*S(l))}}
 function sl(d){var M=(357.5291+.98560028*d)*R;return eq((280.4665+.98564736*d+1.9146*S(M)+.02*S(2*M))*R,0)}
 function ln(d){var L=218.3165+13.17639648*d,D=(297.8502+12.19074912*d)*R,M=(357.5291+.98560028*d)*R,m=(134.9634+13.06499295*d)*R,F=(93.2721+13.2293502*d)*R;
  var l=L+6.2888*S(m)+1.274*S(2*D-m)+.6583*S(2*D)+.2136*S(2*m)-.1851*S(M)-.1143*S(2*F)+.0588*S(2*D-2*m)+.0572*S(2*D-M-m)+.0533*S(2*D+m)+.0459*S(2*D-M)+.041*S(m-M)-.0347*S(D)-.0304*S(M+m);
  var b=5.1282*S(F)+.2806*S(m+F)+.2777*S(m-F)+.1732*S(2*D-F)+.0554*S(2*D+F-m)+.0463*S(2*D-F-m)+.0326*S(2*D+F);return eq(l*R,b*R)}
 window.CIELO={fai:function(la,lo,tz){la*=R;
  /* tz ("America/New_York"): fuso di quel posto. Senza, vale l'ora italiana */
  var DF=tz&&new Intl.DateTimeFormat('en-US',{timeZone:tz,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric'});
  function fz(u){var p={};DF.formatToParts(new Date(u)).forEach(function(x){p[x.type]=+x.value});return Math.round((Date.UTC(p.year,p.month-1,p.day,p.hour%24,p.minute)-Math.floor(u/6e4)*6e4)/9e5)/4}
  function oriz(q,d,par){var H=(280.46062+360.98564737*d+lo)*R-q.ra,al=Math.asin(S(la)*S(q.de)+C(la)*C(q.de)*C(H)),az=Math.atan2(S(H),C(H)*S(la)-Math.tan(q.de)*C(la))/R+180;return {az:(az+360)%360,al:al/R-par*C(al)}}
  var X={sole:function(t){var d=gg(+t);return oriz(sl(d),d,0)},luna:function(t){var d=gg(+t);return oriz(ln(d),d,.95)},
   /* quanta luna è illuminata, e se cresce */
   fase:function(t){var d=gg(+t),s=sl(d),m=ln(d),e=Math.acos(S(s.de)*S(m.de)+C(s.de)*C(m.de)*C(s.ra-m.ra)),D=(297.8502+12.19074912*d)%360;return {q:(1-C(e))/2,cresce:((D+360)%360)<180}},
   /* i momenti di una sera: da mezzogiorno a mezzogiorno, ora italiana */
   notte:function(iso){var p=iso.split('-').map(Number),t0=X.roma(p[0],p[1],p[2],12,0),o={};
    function zero(f,a,b){for(var i=0;i<26;i++){var c=(a+b)/2;(f(a)<0)===(f(c)<0)?a=c:b=c}return (a+b)/2}
    function cerca(f,da,a,su){for(var t=da;t<a;t+=6e5){var x=f(t),y=f(t+6e5);if(su?x<0&&y>=0:x>=0&&y<0)return zero(f,t,t+6e5)}return null}
    var fine=t0+20*36e5;o.oro=cerca(function(t){return X.sole(t).al-6},t0,fine);o.giu=cerca(function(t){return X.sole(t).al+.83},t0,fine);o.blu=cerca(function(t){return X.sole(t).al+6},t0,fine);o.buio=cerca(function(t){return X.sole(t).al+12},t0,fine);
    o.sorge=cerca(function(t){return X.luna(t).al+.83},t0,fine,1);o.cala=cerca(function(t){return X.luna(t).al+.83},t0,fine);
    o.passa=function(az){return cerca(function(t){var g=X.luna(t).az-az;return g>180?g-360:g<-180?g+360:g},t0+3*36e5,fine,1)};return o},
   roma:function(y,m,d,h,mi){var u=Date.UTC(y,m-1,d,h,mi);if(DF)return u-fz(u-fz(u)*36e5)*36e5;return u-X.fuso(u-36e5)*36e5},
   /* ora legale: dall'ultima domenica di marzo all'ultima di ottobre, all'una UTC */
   fuso:function(u){if(DF)return fz(u);var y=new Date(u).getUTCFullYear();function ud(m){var x=new Date(Date.UTC(y,m+1,0,1));x.setUTCDate(x.getUTCDate()-x.getUTCDay());return +x}return u>=ud(2)&&u<ud(9)?2:1},
   ora:function(t){var x=new Date(Math.round(t/6e4)*6e4+X.fuso(t)*36e5);return x.getUTCHours()+':'+('0'+x.getUTCMinutes()).slice(-2)}};return X}}
})();
