/* La finestra: strombo, davanzale, tende di lino, sassi, mare e cielo calcolati. Le vedute sono fogli di luce
   (colore · tre soli · quarto sole, cielo, lampade · sagoma, fondale, distanza) che qui si riaccendono all'ora scelta.
   FIN(canvas, riquadro) → {u, vista, disegna, tieni}. Senza WebGL ritorna null e la pagina usa le immagini ferme. */
(function(){
'use strict';
var FR=`precision highp float;
uniform vec2 uR,uE;uniform float uT,uLa,uSt,uAp,uVe,uH,uFo,uEx,uCa,uOg,uOy;uniform vec4 uB,wS,uM,uP;
uniform sampler2D tA,tN,tO;uniform vec3 g0,g1,g2,g3,g4,uS,uL,cS,cA,uLM,cM,uMu,uAm;uniform float uK[7];
#define TX .52
#define TY .7078
#define V0 .2
#define DC 6.2
#define ZF .56
#define ZC .27
#define FW .026
float A;
vec4 nt(vec2 x){vec2 i=floor(x),f=x-i;f=f*f*(3.-2.*f);return texture2D(tN,(i+f+.5)/256.);}
float fb(vec2 x){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*nt(x).r;x=mat2(1.6,1.2,-1.2,1.6)*x+7.3;a*=.5;}return v;}

/* ---- cielo ---- */
vec3 cielo(float h){h=max(h,0.);vec3 c=mix(g0,g1,smoothstep(0.,.08,h));c=mix(c,g2,smoothstep(.04,.24,h));c=mix(c,g3,smoothstep(.18,.52,h));return mix(c,g4,smoothstep(.42,.98,h));}
vec3 alone(vec2 uv){vec2 d=(uv-uS.xy)*vec2(1.,1.361);float r=length(d);float a=1.-.62*smoothstep(.24,.42,uS.y);return cS*uS.z*a*(.26*exp(-r*r*40.)+.11*exp(-r*4.6)+.13*exp(-d.x*d.x*1.5-d.y*d.y*34.));}
vec3 lunare(vec2 uv){vec2 d=(uv-uM.xy)*vec2(1.,1.361);float r=length(d);return cM*uM.z*(.26*exp(-r*r*70.)+.085*exp(-r*5.));}
vec3 alto(vec2 uv){
  float h=uv.y-V0;vec3 c=cielo(h)+alone(uv)+lunare(uv);
  vec2 k=vec2(uv.x*TX,1.)/(h*TY+.085);k.x+=uT*.007;
  float n=fb(k*vec2(.55,.9)+vec2(3.,uT*.002)),m=fb(k*vec2(.26,.30)+11.);
  float z=smoothstep(.50,.84,n*.70+m*.44)*smoothstep(.01,.12,h)*uFo;
  vec2 d=(uv-uS.xy)*vec2(.8,1.361);float v=exp(-dot(d,d)*1.7);
  c=mix(c,c*.70+cielo(h*.3)*.32+cS*(.035+.30*v)*max(uS.z,.10),z*.66);
  if(uSt>.01){vec2 g=uv*vec2(30.,40.8),i=floor(g),f=g-i;vec4 r=texture2D(tN,(i+.5)/256.);
    float s=smoothstep(.10,.0,length(f-.2-.6*r.xy))*pow(r.z,6.)*(.72+.28*sin(uT*(1.+3.*r.w)+r.x*40.));c+=vec3(.92,.95,1.)*s*uSt*smoothstep(.02,.25,h)*(1.-z)*.55;}
  if(uM.z>.001){vec2 e=(uv-uM.xy)*vec2(1.,1.361)/.068;float r=length(e);
    if(r<1.12){vec3 q=vec3(e,sqrt(max(0.,1.-r*r)));float l=smoothstep(-.05,.18,dot(q,vec3(sin(uM.w),0.,-cos(uM.w))));
      float ma=fb(e*1.7+vec2(4.3,1.7)),mb=fb(e*4.+9.);float a=1.04-.46*smoothstep(.44,.62,ma)-.18*mb;
      c=mix(c,cM*3.1*a*(.70+.30*q.z)*l+c*.6*(1.-l),smoothstep(1.03,.95,r)*min(1.,uM.z*1.6));}}
  if(uS.z>.001){vec2 e=(uv-uS.xy)*vec2(1.,1.361)/.052;float r=length(e);float a=1.-.45*smoothstep(.24,.42,uS.y);c+=(cS*.75+vec3(.55,.40,.16)*length(cS)*.5)*(1.55*smoothstep(1.05,.86,r)*(1.-.30*r*r))*uS.z+cS*.55*a*exp(-r*1.0)*uS.z;}
  return c;}

/* ---- mare: un piano visto dall'alto, tre misure d'onda, fondale dal foglio ---- */
float scia(vec3 d,vec3 l,vec2 s,float v){vec3 h=normalize(l-d);vec2 q=h.xz/max(h.y,.05)+s;return exp(-dot(q,q)/(2.*v))/(v*60.);}
vec3 mare(vec2 uv,vec3 al,float dep,float so,float sk){
  float y=max(V0-uv.y,.0012),z=uH/(y*TY),x=uv.x*TX*z;vec3 d=normalize(vec3(uv.x*TX,-y*TY,1.));
  float mp=z*z*TY/(uH*uB.w);vec2 w=vec2(x,z),s=vec2(0.);float r=.0010,k;
  k=clamp(1.25-mp/19.,0.,1.);s+=k*.085*(nt(w/21.+vec2(uT*.055,-uT*.035)).rg-.5);r+=(1.-k)*.0011;
  k=clamp(1.25-mp/7.,0.,1.);s+=k*.17*(nt(w/7.7+vec2(-uT*.05,-uT*.12)).gb-.5);r+=(1.-k)*.0040;
  k=clamp(1.25-mp/2.7,0.,1.);s+=k*.25*(nt(w/2.9+vec2(uT*.20,-uT*.27)).br-.5);r+=(1.-k)*.0080;
  k=clamp(1.25-mp/1.1,0.,1.);s+=k*.30*(nt(w/vec2(1.5,1.05)+vec2(-uT*.35,-uT*.42)).gr-.5);r+=(1.-k)*.0060;
  float vv=fb(w/vec2(260.,95.)+uT*.004);s*=.62+.85*vv;
  vec3 n=normalize(vec3(-s.x,1.,-s.y));float co=clamp(dot(-d,n),.03,1.),f=.02+.90*pow(1.-co,5.);vec3 e=reflect(d,n);
  float h=max(e.y,.004)/max(e.z,.05)/TY;vec2 ru=vec2(e.x/max(e.z,.05)/TX,V0+h);
  vec3 ri=cielo(h*.8+.02)+alone(ru)*.5+lunare(ru)*.5;
  float m=dep*dep*28.;vec3 tr=exp(-m*vec3(1.30,.30,.17)),lu=cS*so*.62+cA*sk+cM*uM.z*.08;
  vec3 c=al*tr*lu*.92+vec3(.007,.090,.190)*(1.-tr)*lu*(.78+.40*vv);
  /* risacca: due righe di schiuma che salgono, poi il bordo */
  float q=sqrt(m),b=fb(w*.16+3.),fr=fract(q*1.5+uT*.080+b*.55),sp=smoothstep(.78,.96,fr)*(1.-smoothstep(.96,1.,fr));
  sp*=exp(-m*1.15)*smoothstep(.34,.66,nt(w*.55+uT*.12).r+.22*b);sp+=.85*smoothstep(.12,.0,m-.05*sin(uT*.7+x*.05)-.05*b)*step(.0001,m);
  c=mix(c,vec3(.86,.88,.88)*lu*1.05,clamp(sp,0.,1.)*.85);
  c=c*(1.-f)+ri*f;
  c+=cS*uS.z*scia(d,uL,s,r)*(.22+.78*f)*mix(.35,1.,so);
  if(uM.z>.001)c+=cM*uM.z*scia(d,uLM,s,r*1.25)*(.26+.74*f)*mix(1.05,.42,smoothstep(.22,.46,uM.y));
  /* due barche a pescare, lontane, di notte */
  if(uSt>.05){vec2 a=(uv-vec2(-.13,V0-.011))*vec2(1.,1.3),g=(uv-vec2(.60,V0-.018))*vec2(1.,1.3);
    float l=exp(-dot(a,a)*7e4)+.8*exp(-dot(g,g)*6e4)+.20*exp(-a.x*a.x*3e4+a.y*24.)*step(a.y,0.)+.18*exp(-g.x*g.x*2.6e4+g.y*20.)*step(g.y,0.);c+=vec3(1.,.70,.34)*l*uSt*.9;}
  return mix(c,cielo(.012)+alone(vec2(uv.x,V0+.01))*.5,exp(-y*44.)*.62);}

/* ---- quello che c'e' fuori ---- */
vec3 fuori(vec2 uv){
  float mk=smoothstep(.30,.95,uv.y)*mix(1.,smoothstep(-.42,-.05,uv.x),uP.x);
  vec2 t=uv+mk*uVe*vec2(.0060*sin(uT*.9+uv.y*5.),.0045*sin(uT*1.25+uv.x*7.));
  t=clamp(vec2(t.x*.5+.5,.5-t.y*.5),.0015,.9985)*.5;
  vec3 al=texture2D(tA,t).rgb,s1=texture2D(tA,t+vec2(.5,0.)).rgb,s2=texture2D(tA,t+vec2(0.,.5)).rgb,dd=texture2D(tA,t+.5).rgb;
  al*=al;s1*=s1*1.3;s2*=s2*vec3(1.3,1.2,1.);float so=dot(s1,wS.xyz)+s2.r*wS.w,la=s2.b/(1.002-s2.b);
  float ta=smoothstep(.03,.97,dd.r);vec3 c=vec3(0.);
  if(ta<.999)c=uv.y>V0?alto(uv):mare(uv,al,dd.g,so,s2.g);
  if(ta>.001){vec3 q=al*(cS*so+cM*uM.z*(.55*s1.r+.35*s1.g+.03)+cA*s2.g*(1.+uP.w)+vec3(1.,.58,.25)*la*uLa*1.6);
    vec3 hz=cielo(.03)+alone(vec2(uv.x,V0+.05))*.7;q=mix(q,hz,clamp(dd.b*uP.y,0.,1.));c=mix(c,q,ta);}
  return c;}

/* ---- tende: x va da 0 (muro) a 1 (orlo), le pieghe si stringono quando si aprono ---- */
vec4 tenda(vec2 c,float g){
  float y=(A-c.y)/(2.*A),w=mix(1.03,.205,uAp)*(1.+.42*uAp*y*y)+uVe*(.018*sin(uT*.8+y*3.+g)+.030*y*y*sin(uT*1.27-y*4.+g*2.));
  float x=(1.+c.x*g)/w,ph=x*37.+1.5*sin(y*2.3+g*1.7)*(1.-.6*x)+1.7*sin(x*7.+g)+uVe*.9*sin(uT*1.1-y*5.+g)*y;
  float de=mix(.36,1.25,uAp)*(.55+.45*y+.25*sin(x*17.+g*3.));
  return vec4(x,(cos(ph)+.30*cos(ph*2.+1.1+g))*de,sin(ph)*.5+.5,y);}
float copre(vec2 c){return max(smoothstep(1.03,.97,tenda(c,1.).x),smoothstep(1.03,.97,tenda(c,-1.).x))*smoothstep(-A+.02,-A+.06,c.y);}
/* il sole che entra: passa dal telaio, poi dalla tenda */
float entra(vec3 P){
  if(uL.z<.05)return 0.;vec2 k=uL.xy/uL.z,f=P.xy+k*(ZF-P.z),d=abs(f)-vec2(1.-FW,A-FW);float s=.010+.05*(ZF-P.z);
  float v=smoothstep(s,-s,max(d.x,d.y));if(v>.001&&P.z<ZC)v*=1.-.66*copre(P.xy+k*(ZC-P.z));return v;}
/* la candela, quando e' accesa */
#define OX .53
vec3 cera(vec3 P,vec3 N){if(uCa<.002)return vec3(0.);vec3 l=vec3(OX+.004,-A+.25,.03)-P;float d=dot(l,l);return uCa*vec3(1.,.50,.18)*max(dot(N,l)/sqrt(d),0.)/(d*9.+.22);}
vec3 lino(vec2 c,float g,vec4 t,vec3 O,vec2 uv){
  float th=sqrt(1.+t.y*t.y),tr=exp(-.46*th),be=smoothstep(.962,.966,t.w);tr*=1.-.45*be;
  vec2 d=(uv-uS.xy)*vec2(1.,1.361);float so=smoothstep(.02,.30,uL.z)*clamp(uL.z*1.2,0.,1.);
  vec3 die=cA*.95+cS*so*(.24+.95*exp(-dot(d,d)*5.))+cM*uM.z*.10;
  float tr2=1.+.05*(nt(vec2(c.x*uB.z*.8,t.w*9.)).r-.5)+.05*(nt(vec2(c.x*9.,c.y*uB.z*.8)).g-.5);
  vec3 a=vec3(.92,.87,.79);
  vec3 q=O*.26*exp(-.42*th)+a*tr2*(die*tr*(.72+.42*t.z)+uAm*(.26+.60*t.z)*(1.-.25*be)+cera(vec3(c,ZC),vec3(-g*.25,-.1,-1.))*.9);
  return q*(1.-.22*smoothstep(.955,.962,t.w)*(1.-be));}

/* ---- sette sassi di San Michele ---- */
vec3 SC(int i){if(i==0)return vec3(-.590,.050,.00);if(i==1)return vec3(-.330,.058,.02);if(i==2)return vec3(-.462,.044,.225);if(i==3)return vec3(-.062,.048,-.01);if(i==4)return vec3(-.195,.045,.235);if(i==5)return vec3(.196,.054,.03);return vec3(.070,.043,.245);}
vec3 SR(int i){if(i==0)return vec3(.108,.050,.080);if(i==1)return vec3(.122,.058,.090);if(i==2)return vec3(.094,.044,.068);if(i==3)return vec3(.110,.048,.078);if(i==4)return vec3(.090,.045,.064);if(i==5)return vec3(.106,.054,.078);return vec3(.088,.043,.062);}
vec3 pietra(vec2 x){float v=fb(x*3.),g=nt(x*46.).r,l=abs(fb(x*vec2(3.2,1.7)+4.)-.47);return vec3(.70,.665,.595)*(.86+.20*v+.07*g)*(1.-.07*smoothstep(.035,.0,l));}
float aces(float x){return x*(2.51*x+.03)/(x*(2.43*x+.59)+.14);}
vec3 vedi(vec3 c){c*=uEx;c=clamp(vec3(aces(c.r),aces(c.g),aces(c.b)),0.,1.);return pow(c,vec3(1./2.2));}

void main(){
  vec2 px=gl_FragCoord.xy;A=uB.w/uB.z;vec2 p=(px-uB.xy)/uB.z,r=(p-uE)/DC;float un=1./uB.z;
  vec3 C=vec3(0.);
  float mo=smoothstep(un,-un,max(abs(p.x)-1.,abs(p.y)-A));
  if(mo>0.){
    vec2 q=p+r*ZF;
    vec2 uv=(q-vec2(uE.x,uE.y-.95)*.34)*vec2(1.,1./1.361)/1.05*max(1.,A/1.361);
    float df=max(abs(q.x)-1.,abs(q.y)-A),dt=df+FW;
    vec3 O=vec3(0.);
    if(df<un*1.5){O=fuori(uv);
      /* telaio scuro, con il filo di luce sul bordo interno */
      float fm=smoothstep(-un,un,dt);vec3 fc=vec3(.045,.045,.048)*(uAm*.9+cA*.10)+(cA*.05+cS*.05*smoothstep(0.,.3,uL.z))*smoothstep(FW*.40,.0,dt);
      C=mix(O,fc,fm);}
    float ms=smoothstep(-un,un,df);
    if(ms>0.){
      float a=abs(r.x)<1e-4?1e4:(sign(r.x)-p.x)/r.x,b=abs(r.y)<1e-4?1e4:(sign(r.y)*A-p.y)/r.y,z=min(a,b);z=clamp(z,0.,ZF);
      vec3 P=vec3(p+r*z,z),N=a<b?vec3(-sign(r.x),0.,0.):vec3(0.,-sign(r.y),0.);bool dav=N.y>.5;
      vec3 al=dav?pietra(P.xz*1.4+3.)*(1.+.40*uLa):vec3(.80,.775,.71)*(.97+.06*fb(P.zy*9.));
      float so=max(0.,dot(N,uL))*entra(P),g=z/ZF;
      vec3 E=uAm*(1.-.42*g)+cA*(.10+.62*g*g)+cS*so+cera(P,N);
      if(dav){vec3 e=reflect(normalize(vec3(r,1.)),N);E+=cA*.12*g;}
      C=mix(C,al*E*(1.-.30*exp(-abs(a-b)*9.)),ms);
    }
    /* tende */
    vec2 c=p+r*ZC;
    if(c.y>-A+.028&&abs(c.x)<1.){
      vec4 t=tenda(c,1.),s=tenda(c,-1.);float w=.9/(uB.z*.3);
      float ma=smoothstep(1.+w,1.-w,t.x),mb=smoothstep(1.+w,1.-w,s.x),fo=smoothstep(-A+.028,-A+.028+2.*un,c.y-.012*(ma>mb?t.z:s.z));
      C*=1.-.20*max(smoothstep(1.35,1.,t.x),smoothstep(1.35,1.,s.x))*step(.5,ms);
      if(ma>0.)C=mix(C,lino(c,1.,t,O,uv),ma*fo);
      if(mb>0.)C=mix(C,lino(c,-1.,s,O,uv),mb*fo);
    }
    /* bagliore del sole e della luna nell'occhio */
    vec2 h=(uv-uS.xy)*vec2(1.,1.361);C+=cS*uS.z*(1.-.55*smoothstep(.24,.42,uS.y))*(.070*exp(-dot(h,h)*9.)+.032*exp(-length(h)*2.2))*mix(.40,1.,uP.x);
  }
  /* il muro: il colore e' quello della pagina, qui prende solo un po' di grana e di luce */
  vec2 bo=min(px,uR-px)/uB.z*3.2;float mb=smoothstep(0.,1.,min(bo.x,bo.y));
  float dw=length(max(abs(p)-vec2(1.,A),0.));
  float gr=(nt(px*.42).r-.5)*.020+(fb(px/uB.z*2.6)-.5)*.055;
  float lu=.055*exp(-dw*5.5)+.012*exp(-dw*38.);
  vec3 W=uMu*(1.+mb*(gr+lu*(.5+.9*uP.z)));
  {vec2 k=p-vec2(OX+.12,-A+.30);W+=mb*uCa*vec3(.34,.18,.07)*exp(-dot(k,k)*1.5)*(.35+.65*uMu);}
  /* ombra sotto il davanzale */
  float ys=-A-.108;if(p.y<ys&&abs(p.x)<1.25)W*=1.-.34*mb*exp((p.y-ys)*8.)*smoothstep(1.12,.95,abs(p.x));
  vec3 D=mix(W,vedi(C),mo);
  /* davanzale di pietra: piano e fronte */
  float zh=(-A-p.y)/(abs(r.y)<1e-5?-1e-5:r.y);
  vec2 f=p+r*(-.17);float fm=smoothstep(un,-un,abs(f.x)-1.075)*smoothstep(-A+un,-A-un,f.y)*smoothstep(-A-.088-un,-A-.088+un,f.y);
  float tm=(zh>-.17&&zh<=.02)?smoothstep(un,-un,abs(p.x+r.x*zh)-1.075):0.;tm*=smoothstep(un*1.5,-un*.5,p.y+A);
  if(tm>0.){vec3 P=vec3(p.x+r.x*zh,-A,zh);vec3 E=uAm*.98+cA*.09+cS*max(0.,uL.y)*entra(P)+cera(P,vec3(0.,1.,0.));E+=uAm*uLa*.45;D=mix(D,vedi(pietra(P.xz*1.4+3.)*E),tm);}
  if(fm>0.){float yy=(f.y+A)/-.088;vec3 E=uAm*(.86-.22*yy)+cA*.05*smoothstep(.16,.0,yy)+cS*.16*smoothstep(.12,.0,yy)*entra(vec3(f.x,-A,-.15))+uAm*uLa*.35;D=mix(D,vedi(pietra(vec2(f.x*1.4+3.,f.y*1.4-.2))*E),fm);}
  /* sassi: una notte, un sasso */
  if(p.y<-A+.42&&p.y>-A-.12&&p.x<.42&&p.x>-.82){
    vec3 o=vec3(uE,-DC),d=vec3(r,1.);float tb=1e9;int ib=-1;vec3 nb=vec3(0.);
    /* ombre sul davanzale */
    float z2=zh;if(z2>-.17&&z2<ZF){vec3 P=vec3(p.x+r.x*z2,-A,z2);float om=1.,sh=1.;
      for(int i=0;i<7;i++){if(uK[i]<-5.)continue;vec3 c=SC(i),R=SR(i);vec2 e=(P.xz-c.xz)/(R.xz*1.18);float al=uK[i]*4.;om*=1.-.62*exp(-dot(e,e)*1.5)/(1.+al*al*4.);
        if(uL.z>.05){vec3 oc=(P-vec3(c.x,-A+c.y+uK[i],c.z))/R,dl=uL/R;float a=dot(dl,dl),b=dot(oc,dl),g=b*b-a*(dot(oc,oc)-1.);sh*=1.-smoothstep(-.10,.25,g/a)*step(b,0.);}}
      float so=max(0.,uL.y)*entra(P);vec3 E=uAm+cA*.12+cS*so;float k=(dot(uAm+cA*.12,vec3(.33))*om+dot(cS,vec3(.33))*so*sh*mix(om,1.,.5))/max(1e-4,dot(E,vec3(.33)));D*=pow(clamp(k,0.,1.),.56);}
    for(int i=0;i<7;i++){if(uK[i]<-5.)continue;vec3 c=SC(i),R=SR(i);c.y=-A+c.y+uK[i];vec3 oc=(o-c)/R,dd=d/R;float a=dot(dd,dd),b=dot(oc,dd),g=b*b-a*(dot(oc,oc)-1.);
      if(g>0.){float t=(-b-sqrt(g))/a;if(t<tb){tb=t;ib=i;nb=normalize((oc+dd*t)/R);}}}
    if(ib>=0){vec3 P=o+d*tb;float k=float(ib);vec2 x=P.xy*7.+k*3.7;float v=fb(x*1.3),ve=abs(fb(x*vec2(.9,2.2)+k*5.)-.5);
      nb=normalize(nb+.34*(vec3(nt(x*.55+k).r,nt(x*.55+k+9.).g,.5)-.5)+.12*(vec3(nt(x*3.).r,nt(x*3.+9.).g,.5)-.5));
      vec3 al=(ib==2||ib==5?vec3(.250,.245,.240):ib==1?vec3(.66,.635,.585):vec3(.79,.765,.71))*(.80+.26*v+.10*nt(P.xy*70.+k*9.).r)*(ib==2||ib==5?1.+1.5*smoothstep(.020,.0,ve):1.-.10*smoothstep(.030,.0,ve));
      float h=clamp((P.y+A)/.11,0.,1.);vec3 E=uAm*(.62+.38*max(0.,-nb.z))*(.55+.45*h)+cA*(.10+.55*max(0.,nb.z)+.30*max(0.,nb.y))*(.5+.5*h)+cS*max(0.,dot(nb,uL))*entra(P);
      E+=cera(P,nb)+uAm*uLa*.75;
      D=vedi(al*E);}
  }
  if(uOg>.5){
    vec2 q=vec2((p.x-OX)/.30*.5+.5,1.-(p.y+A-.285-uOy)/.40*.5-.5);
    if(q.x>.004&&q.x<.996&&q.y>.004&&q.y<.996){
      vec2 t=vec2((uOg-1.+q.x)/5.,q.y/5.);float vi=smoothstep(.45,.0,uOy);
      vec3 al=texture2D(tO,t).rgb,s3=texture2D(tO,t+vec2(0.,.2)).rgb,s4=texture2D(tO,t+vec2(0.,.4)).rgb,k=texture2D(tO,t+vec2(0.,.6)).rgb,om=texture2D(tO,t+vec2(0.,.8)).rgb;
      al*=al;s3*=s3*1.3;float sk=s4.r*s4.r*1.4,ro=s4.g*s4.g*1.4,la=s4.b*s4.b;la=la/(1.002-la);float a=smoothstep(.02,.98,k.r)*vi,lu=k.b*k.b;
      vec3 P=vec3(OX,-A+.1,.02);float en=entra(P),so=dot(s3,wS.xyz)*en;
      /* ombra sul davanzale e sotto l'oggetto */
      if(p.y<-A+.02){float bd=smoothstep(.0,.16,q.x)*smoothstep(1.,.84,q.x)*smoothstep(1.,.95,q.y),sh=mix(1.,min(1.,(dot(om,wS.xyz)+wS.w)*1.10),step(.05,uL.z)*en),am=dot(uAm+cA*.12,vec3(.33)),su=dot(cS,vec3(.33))*max(0.,uL.y)*en;D*=mix(1.,pow(clamp((am*min(1.,k.g*1.07)+su*sh)/max(1e-4,am+su),0.,1.),.62*vi),bd);}
      vec3 E=cS*so+cA*sk*.85+cM*uM.z*sk*.25+uAm*ro*(1.2+1.9*uLa)+vec3(1.,.50,.18)*la*uCa*1.5;
      vec3 c=vedi(al*E+(cS*lu*en*.7+(cA+cM*uM.z)*lu*.25));D=mix(D,c,a);
    }
    if(uOg<1.5&&uCa>.002){vec2 f=(p-vec2(OX+.004,-A+.226+uOy))/vec2(.0165,.047);float b=clamp(f.y*.5+.5,0.,1.);f.x+=(.42*sin(uT*8.3)+.30*sin(uT*13.7+1.))*b*b*.55;
      float w=mix(1.05,.18,smoothstep(.25,1.,b))*smoothstep(-1.,-.55,f.y);float d=length(vec2(f.x/max(w,.05),(f.y+.12)*.92)),v=smoothstep(1.,.35,d);
      vec3 c=mix(vec3(1.,.55,.16),vec3(1.,.95,.74),smoothstep(.15,.75,v));c=mix(c,vec3(.30,.42,.95),smoothstep(-.45,-.95,f.y)*.55);D=mix(D,c,v*min(1.,uCa*1.6));
      vec2 g=p-vec2(OX+.004,-A+.236+uOy);D+=uCa*vec3(1.,.62,.26)*(.26*exp(-dot(g,g)*150.)+.12*exp(-length(g)*7.));}
    if(uOg>3.5&&uOg<4.5){vec2 v=p-vec2(OX,-A);float s=0.;for(int i=0;i<2;i++){vec2 c=i==0?vec2(-.105,.085):vec2(.095,.125);vec2 k=v-c;float h=k.y;if(h>0.&&h<.44){float n=fb(vec2(k.x*13.+float(i)*7.,h*9.-uT*.55)),x=k.x+(n-.47)*.34*h-.02*sin(uT*.6+h*9.)*h*4.;s+=exp(-x*x/(.0008+h*h*.055))*smoothstep(0.,.05,h)*smoothstep(.44,.06,h)*smoothstep(.25,.70,n);}}
      D=mix(D,vedi((uAm*.55+cA*.75+cS*.10*max(uS.z,0.))),clamp(s*.42,0.,.5)*smoothstep(.3,.0,uOy));}
  }
  D+=(fract(sin(dot(px,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;
  gl_FragColor=vec4(D,1.);}`;

window.FIN=function(cv,box){
  var gl;try{gl=cv.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:false,powerPreference:'high-performance'})}catch(e){}
  if(!gl)return null;
  function sh(t,s){var x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS)){console.error(gl.getShaderInfoLog(x));return null}return x}
  var a=sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'),b=sh(gl.FRAGMENT_SHADER,FR);if(!a||!b)return null;
  var pr=gl.createProgram();gl.attachShader(pr,a);gl.attachShader(pr,b);gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return null;gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);var at=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,2,gl.FLOAT,false,0,0);
  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);
  function tex(u,rep){var t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,t);var w=rep?gl.REPEAT:gl.CLAMP_TO_EDGE;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);return t}
  /* rumore sempre uguale */
  var N=new Uint8Array(262144),r=77;for(var i=0;i<N.length;i++){r=(r*16807)%2147483647;N[i]=r>>8&255}
  tex(1,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,256,256,0,gl.RGBA,gl.UNSIGNED_BYTE,N);
  tex(2);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([0,0,0,0]));
  var loc={},u={tA:3,tN:1,tO:2},INT={tA:1,tN:1,tO:1},TEX={},ora=null,SC=1.5,lento=0,W=0,H=0,rett=[0,0,1,1],t0=performance.now();
  function L(k){return loc[k]||(loc[k]=gl.getUniformLocation(pr,k))}
  function misura(){var d=Math.max(1,Math.min(SC,window.devicePixelRatio||1)),cw=cv.offsetWidth,ch=cv.offsetHeight,bw=box.offsetWidth,bh=box.offsetHeight;W=Math.round(cw*d);H=Math.round(ch*d);
    if(!W||!H)return false;if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}gl.viewport(0,0,W,H);
    rett=[(box.offsetLeft+bw/2)*d,H-(box.offsetTop+bh/2)*d,bw/2*d,bh/2*d];return true}
  var api={u:u,gl:gl,
    misura:misura,
    /* carica un foglio di luce; quando c'e' chiama ok */
    vista:function(nome,ok){if(TEX[nome]){if(TEX[nome].ok){ora=nome;if(ok)ok()}else TEX[nome].cb=ok;return}
      var o=TEX[nome]={ok:false,cb:ok},im=new Image();im.decoding='async';im.onload=function(){o.t=tex(3);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);o.ok=true;if(o.cb){ora=nome;o.cb()}else if(ora&&TEX[ora].t){gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,TEX[ora].t)}};im.src=nome+'.webp'},
    prepara:function(nome){if(!TEX[nome])api.vista(nome,null)},
    oggetti:function(src,ok){var im=new Image();im.onload=function(){tex(2);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);if(ok)ok()};im.src=src},
    scala:function(s){SC=s;misura()},
    disegna:function(){if(!ora||(!W&&!misura()))return false;gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,TEX[ora].t);
      gl.uniform2f(L('uR'),W,H);gl.uniform1f(L('uT'),api.t!=null?api.t:(performance.now()-t0)/1000);gl.uniform4f(L('uB'),rett[0],rett[1],rett[2],rett[3]);
      for(var k in u){var v=u[k];if(INT[k])gl.uniform1i(L(k),v);else if(typeof v==='number')gl.uniform1f(L(k),v);else if(k==='uK')gl.uniform1fv(L('uK[0]')||L('uK'),v);else if(v.length===2)gl.uniform2f(L(k),v[0],v[1]);else if(v.length===3)gl.uniform3f(L(k),v[0],v[1],v[2]);else gl.uniform4f(L(k),v[0],v[1],v[2],v[3])}
      gl.drawArrays(gl.TRIANGLES,0,3);return true}};
  return api};

/* ==== la luce di un'ora: colori del cielo, del sole, del muro ==== */
function lin(h){return [1,3,5].map(function(i){return Math.pow(parseInt(h.substr(i,2),16)/255,2.2)})}
function mix(a,b,t){return a.map(function(v,i){return v+(b[i]-v)*t})}
function esa(c){return '#'+c.map(function(v){return ('0'+Math.round(Math.max(0,Math.min(1,v))*255).toString(16)).slice(-2)}).join('')}
/* altezza del sole → cinque fasce di cielo (dall'orizzonte in su), sole, cielo che illumina, muro, esposizione, lampade, stelle */
var MAT=[[-16,'#141a31','#11172c','#0d1326','#0a0f20','#070b18',0,'#ffffff',.055,'#262833',3.0,1,1],
 [-11,'#2f2c42','#242845','#182040','#101833','#0a1126',0,'#ffffff',.09,'#2e3039',2.5,.9,.7],
 [-7,'#8a5650','#69546a','#434a74','#263560','#162447',0,'#ffffff',.17,'#3f3e47',1.9,.5,.22],
 [-4,'#dd8054','#bd7f7a','#7d749d','#455b93','#26407a',0,'#ffffff',.30,'#5c555a',1.5,.15,.03],
 [-1.5,'#f7955c','#ee9a8c','#b89bbb','#7187bd','#40629f',.25,'#ff6f30',.48,'#ab958a',1.22,0,0],
 [0,'#fda66c','#f6ab98','#cfaec6','#8aa1cf','#4f78b6',1.5,'#ff7436',.58,'#c0a494',1.1,0,0],
 [2.5,'#ffb984','#f8bfa6','#d6bccb','#93abd6','#5583c1',2.4,'#ff8f52',.68,'#d1b299',1.03,0,0],
 [6,'#fbdcb8','#f0d5c4','#cfcfda','#97b5dd','#5b90cd',2.9,'#ffb884',.80,'#d9c2a6',.95,0,0],
 [13,'#e9ebea','#d8e2e9','#b2cee7','#7fb0df','#4c8aca',3.1,'#ffddb6',.92,'#d2c6b1',.88,0,0],
 [28,'#e0ebf1','#c2dcec','#93c2e7','#60a0db','#387bc3',3.3,'#fff0d8',1.0,'#cbc3b0',.86,0,0],
 [70,'#d8eaf3','#b6d8ee','#7ebae7','#4d96d8','#2c70bc',3.4,'#fff6e6',1.05,'#c8c0ad',.84,0,0]];
var SER=[[-16,'#141b33','#11182f','#0d1429','#0a1022','#070b19',0,'#ffffff',.055,'#3a312b',3.0,1,1],
 [-11,'#1f2c50','#202d52','#1e2a50','#172244','#0e1732',0,'#ffffff',.10,'#40362f',2.5,1,.75],
 [-7,'#3a4c7d','#4d568a','#585b91','#414f87','#25396c',0,'#ffffff',.19,'#4d423b',1.85,.9,.22],
 [-4,'#6173a6','#8c80ac','#a488b3','#717db6','#3d589b',0,'#ffffff',.33,'#615650',1.45,.6,.03],
 [-1.5,'#8f98c0','#c3a3bb','#c9a6c2','#8f97c8','#5270ae',.12,'#ff7a40',.50,'#a1938f',1.2,.3,0],
 [0,'#b2b2cc','#d8b8c2','#d2b5c8','#9ca6cf','#6080ba',.9,'#ff8f55',.60,'#b3a39a',1.08,.12,0],
 [3,'#cfccd8','#ddcacc','#c6bfd4','#96acd6','#5c86c2',2.0,'#ffab74',.72,'#c2b3a2',1.0,0,0],
 [7,'#dfdfe3','#d8dbe2','#b9c6de','#8bafdb','#588cca',2.8,'#ffcf9f',.84,'#c9bca8',.94,0,0],
 [14,'#e4eaed','#cfdfe9','#a9cae6','#78abdd','#4886c8',3.1,'#ffe4c0',.93,'#c9c0ad',.90,0,0],
 [28,'#e0ebf1','#c2dcec','#93c2e7','#60a0db','#387bc3',3.3,'#fff0d8',1.0,'#c8c0ad',.86,0,0],
 [70,'#d8eaf3','#b6d8ee','#7ebae7','#4d96d8','#2c70bc',3.4,'#fff6e6',1.05,'#c8c0ad',.84,0,0]];
[MAT,SER].forEach(function(T){T.forEach(function(r){for(var i=1;i<6;i++)r[i]=lin(r[i]);r[7]=lin(r[7]);r[9]=lin(r[9])})});
function tab(T,a){if(a<=T[0][0])return T[0];for(var i=1;i<T.length;i++)if(a<T[i][0]){var p=T[i-1],q=T[i],t=(a-p[0])/(q[0]-p[0]);return p.map(function(v,k){return Array.isArray(v)?mix(v,q[k],t):v+(q[k]-v)*t})}return T[T.length-1]}
function inv(y){y=Math.pow(Math.min(.985,y),1);var a=2.51-2.43*y,b=.03-.59*y,c=-.14*y;return (-b+Math.sqrt(b*b-4*a*c))/(2*a)}
var RAD=Math.PI/180;
/* s: {al,mattina,daz} sole (daz: gradi di azimut dall'alba) · m: {al,daz,q,cresce} luna → riempie u e ritorna i colori della pagina */
window.LUCE=function(u,s,m){
  var r=tab(s.mattina?MAT:SER,s.al),AZ0=7,wa=[.785,.753,.678].map(function(v){return Math.pow(v,2.2)});
  u.g0=r[1];u.g1=r[2];u.g2=r[3];u.g3=r[4];u.g4=r[5];u.cS=r[7].map(function(v){return v*r[6]});
  var me=[0,1,2].map(function(k){return .20*r[1][k]+.25*r[2][k]+.25*r[3][k]+.2*r[4][k]+.1*r[5][k]});
  u.cA=me.map(function(v){return v*.78+.02*r[8]});
  u.uEx=r[10];u.uSt=r[12];u.uLa=r[11];
  var az=(AZ0+s.daz)*RAD,al=Math.max(s.al,-.3)*RAD,ve=s.al*RAD;
  u.uL=[Math.sin(az)*Math.cos(al),Math.sin(al),Math.cos(az)*Math.cos(al)];
  var fr=Math.cos(az)>.12;u.uS=[fr?Math.tan(az)/.52:9,.2+(fr?Math.tan(ve)/Math.cos(az)/.7078:9),fr?Math.max(0,Math.min(1,(s.al+.9)/.9)):0];
  /* i quattro soli disegnati nel foglio: alba, mattina, mezzogiorno, pomeriggio */
  var d=s.daz,w=[0,0,0,0],K=[-6,24,62,135];if(d<=K[0])w[0]=1;else if(d>=K[3])w[3]=1;else for(var i=1;i<4;i++)if(d<K[i]){var t=(d-K[i-1])/(K[i]-K[i-1]);w[i-1]=1-t;w[i]=t;break}
  var f=Math.max(0,Math.min(1,(s.al+1)/2));u.wS=w.map(function(v){return v*f});
  /* luna */
  var vis=Math.max(0,Math.min(1,(m.al+.6)/.8)),maz=(AZ0+m.daz)*RAD,ml=Math.max(0,m.al)*RAD,mf=Math.cos(maz)>.15?1:0,notte=Math.max(0,Math.min(1,(-s.al+5)/9));
  u.uM=[mf?Math.tan(maz)/.52:9,.2+(mf?Math.tan(m.al*RAD)/Math.cos(maz)/.7078:9),vis*mf*(.25+.75*notte),0];
  /* fase: 0 nuova, pi piena; la luce viene da destra quando cala, da sinistra quando cresce */
  var ph=Math.acos(Math.max(-1,Math.min(1,1-2*m.q)));u.uM[3]=m.cresce?-(ph):ph;
  u.uLM=[Math.sin(maz)*Math.cos(ml),Math.sin(ml),Math.cos(maz)*Math.cos(ml)];
  var ba=Math.max(0,Math.min(1,m.al/9)),fo=(.10+.90*Math.pow(m.q,1.4))*(.10+.55*notte);u.cM=mix(lin('#ffb066'),lin('#f4f1e4'),ba).map(function(v){return v*fo});
  /* muro: il colore della pagina, e la luce della stanza che lo da' */
  var mu=r[9].map(function(v){return Math.pow(v,1/2.2)});u.uMu=mu;u.uAm=r[9].map(function(v,k){return inv(v)/wa[k]/r[10]});
  u.uP=[u.uP?u.uP[0]:1,u.uP?u.uP[1]:.55,Math.max(0,Math.min(1,(s.al+4)/8)),0];
  var Y=.2126*r[9][0]+.7152*r[9][1]+.0722*r[9][2];return {muro:esa(mu),Y:Y,chiaro:Y<.19,sera:r[11]}};
})();
