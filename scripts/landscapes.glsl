#version 300 es
precision highp float;
uniform vec2 uSize; uniform int uScene; out vec4 outColor;
#define PI 3.14159265
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 noised(vec2 x){vec2 i=floor(x),f=fract(x);vec2 u=f*f*f*(f*(f*6.-15.)+10.),du=30.*f*f*(f*(f-2.)+1.);
 float a=hash(i),b=hash(i+vec2(1,0)),c=hash(i+vec2(0,1)),d=hash(i+vec2(1,1));
 return vec3(a+(b-a)*u.x+(c-a)*u.y+(a-b-c+d)*u.x*u.y,du*(vec2(b-a,c-a)+(a-b-c+d)*u.yx));}
float noise(vec2 p){return noised(p).x;}
const mat2 M=mat2(.8,-.6,.6,.8);
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<6;i++){s+=a*noise(p);p=M*p*2.03;a*=.5;}return s;}
// Eroded mountains: fine detail fades where the slope is already steep.
float mountains(vec2 p,int n){float s=0.,a=1.;vec2 d=vec2(0);for(int i=0;i<n;i++){vec3 q=noised(p);d+=q.yz;s+=a*q.x/(1.+dot(d,d));a*=.5;p=M*p*2.;}return s;}
float crest(float x){float f=fract(x);return f<.68?smoothstep(0.,1.,f/.68)*.6+.4*f/.68:pow((1.-f)/.32,1.25);}
int lod=9;
float land(vec2 p){
 if(uScene==0){vec2 q=p*.055;q+=vec2(noise(q*.9)*1.5,noise(q*.7+9.)*1.1);float big=crest(q.x*.42+q.y*.62+.9*noise(q*.55+3.));
  float amp=.35+.9*noise(p*.028+4.);return big*7.5*amp+2.2*noise(p*.05)+crest(q.y*1.7-q.x*1.1+noise(q*2.)*1.2)*.75*amp;}
 if(uScene==1){float m=mountains(p*.030+vec2(1.3,7.),lod);float rise=smoothstep(26.,95.,p.y+18.*noise(p*.03));float side=smoothstep(12.,46.,abs(p.x+4.)-p.y*.05);return -3.+m*27.*rise+(side*smoothstep(-5.,40.,p.y))*11.*mountains(p*.07,lod);}
 if(uScene==2){float v=abs(p.x-7.*sin(p.y*.03));return 1.*v*.34*smoothstep(0.,26.,v)+16.*mountains(p*.032+vec2(4.,2.),min(lod,6))*smoothstep(3.,45.,v+p.y*.10)-2.;}
 if(uScene==3){float along=p.y*.048;return (5.+.15*clamp(p.y,0.,120.))*(1.-.55*abs(sin(along*PI+1.2*noise(p*.02))))*(.55+.75*noise(p*vec2(.03,.02)+4.))*1.25*mountains(p*vec2(.036,.03)+vec2(9.,3.),lod)+.02*p.y;}
 if(uScene==4){float h=26.*fbm(p*.022+vec2(3.,1.))+3.*fbm(p*.13);float step_=4.2;float k=h/step_,f=fract(k);h=mix(h,(floor(k)+smoothstep(.25,.6,f))*step_,.82);float river=abs(p.x+9.*sin(p.y*.045+.6)+5.*noise(p*.07));return h*smoothstep(3.,17.,river+3.*noise(p*.2))-1.+.5*fbm(p*.5);}
 if(uScene==5){return 30.*mountains(p*.029+vec2(2.,14.),lod)*smoothstep(-8.,70.,p.y+12.*noise(p*.05))-1.;}
 if(uScene==6){return 9.*noise(p*.025+2.)+3.5*noise(p*.06)+.05*p.y;}
 float bay=smoothstep(30.,75.,p.y+14.*noise(p*.04));float side=smoothstep(16.,40.,p.x*.9+p.y*.12+6.*noise(p*.05))*smoothstep(0.,22.,p.y);return -2.5+20.*mountains(p*.034+vec2(5.,5.),lod)*max(bay,side*.7);
}
bool wet(){return uScene==1||uScene==7;}
float trees(vec2 p,out float id){float best=0.;id=0.;for(int k=0;k<2;k++){vec2 q=p*(k==0?.85:1.15)+float(k)*13.7;vec2 c=floor(q);for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){vec2 g=c+vec2(i,j);float r=hash(g+float(k)*7.);vec2 o=g+.5+(vec2(hash(g+3.),hash(g+5.))-.5)*.8;float d=length(q-o);float h=(1.5+1.6*r)*max(0.,1.-d*1.75);if(h>best){best=h;id=r;}}}return best;}
bool wood(vec2 p){return true;}
float map(vec2 p,bool fine){float h=land(p);float id;if(uScene==2&&fine)h+=trees(p,id)*smoothstep(.33,.5,noise(p*.07)+.25);
 if(uScene==6&&fine){float t=trees(p*.8,id);h+=1.3*t*step(.66,noise(p*.09+7.))*step(.45,id)*step(24.,p.y);}
 if(uScene==3&&fine)h+=.8*trees(p*1.1,id)*step(.36,noise(p*.12+5.));
 if(uScene==5&&fine){h+=.95*trees(p*1.1,id)*smoothstep(8.5,5.,h)*step(.42,noise(p*.11+2.))*step(.3,id);}
 if(uScene==1&&fine&&h>-.2){h+=.8*trees(p*1.2,id)*smoothstep(9.,5.,h)*step(.3,noise(p*.1));}
 return h;}
vec3 sunDir(){vec3 s=uScene==0?vec3(-.42,.17,.9):uScene==1?vec3(.55,.42,.62):uScene==2?vec3(-.75,.42,.55):uScene==3?vec3(.18,.10,1.):uScene==4?vec3(-.8,.45,-.1):uScene==5?vec3(.85,.38,.1):uScene==6?vec3(.35,.16,.95):vec3(-.16,.27,1.);return normalize(s);}
vec3 skyTop(){return uScene==0?vec3(.20,.26,.50):uScene==1?vec3(.13,.33,.66):uScene==2?vec3(.42,.58,.66):uScene==3?vec3(.16,.13,.40):uScene==4?vec3(.12,.33,.66):uScene==5?vec3(.10,.25,.52):uScene==6?vec3(.30,.44,.62):vec3(.006,.014,.045);}
vec3 skyLow(){return uScene==0?vec3(1.05,.50,.27):uScene==1?vec3(.78,.86,.92):uScene==2?vec3(.86,.88,.78):uScene==3?vec3(.98,.50,.60):uScene==4?vec3(.88,.80,.70):uScene==5?vec3(.80,.87,.95):uScene==6?vec3(1.05,.74,.40):vec3(.05,.085,.17);}
vec3 sunCol(){return uScene==0?vec3(3.6,1.7,.75):uScene==1?vec3(2.8,2.4,1.9):uScene==2?vec3(3.,2.5,1.6):uScene==3?vec3(2.8,1.15,.85):uScene==4?vec3(3.3,2.5,1.75):uScene==5?vec3(3.,2.7,2.3):uScene==6?vec3(3.6,2.1,.9):vec3(.42,.5,.68);}
vec3 sky(vec3 d){float y=max(d.y,0.);vec3 s=sunDir();float m=max(dot(d,s),0.);
 vec3 c=mix(skyLow(),skyTop(),1.-exp(-y*(uScene==3?4.2:uScene==7?7.:5.)));
 if(uScene!=7){c+=sunCol()*(.10*pow(m,6.)+.16*pow(m,60.));}
 else{c+=vec3(.12,.16,.25)*(.5*pow(m,30.)+.9*pow(m,400.));float disc=smoothstep(.99925,.99935,m);vec2 q=(d.xy/d.z-s.xy/s.z)*60.;c=mix(c,vec3(1.5,1.42,1.25)*(.72+.38*fbm(q*1.6+4.)),disc);
  vec2 g=d.xy/d.z*190.;vec2 i=floor(g);float r=hash(i);vec2 o=fract(g)-.5-(vec2(hash(i+1.),hash(i+2.))-.5)*.6;c+=(1.-disc)*vec3(.9,.95,1.1)*step(.965,r)*smoothstep(.16*(.4+2.*fract(r*913.)),.0,length(o))*(.25+1.3*fract(r*331.))*smoothstep(.04,.3,y);}
 // Thin clouds on a high plane.
 if(d.y>.01){vec2 p=d.xz/(d.y+.06)*vec2(.55,1.1);float f=fbm(p*1.2+vec2(3.7*float(uScene),0)+fbm(p*2.)*.7);float cv=smoothstep(uScene==1||uScene==4?.53:.49,.82,f)*smoothstep(.0,.13,d.y);if(uScene==7)cv*=.12;if(uScene==5)cv*=.55;
  vec3 lit=mix(skyLow()*1.05,sunCol()*.42+.18,.35+.65*pow(m,2.));c=mix(c,lit,cv*.75);}
 // The sun last, so clouds don't gray it.
 if(uScene==0||uScene==3||uScene==6)c+=vec3(1.,.72,.42)*(3.5*smoothstep(.99955,.9999,m)+.9*pow(m,1800.)+.28*pow(m,220.));
 return c;}
vec3 fogIn(vec3 c,float t,vec3 d,vec3 o){float den=uScene==3?.0088:uScene==2?.0052:uScene==0?.0065:uScene==7?.008:uScene==6?.0062:uScene==5?.0026:.0045;
 float y=o.y+d.y*t*.5;float a=1.-exp(-pow(t*den*(1.+1.2*exp(-max(y,0.)*.12)),1.35));vec3 s=sunDir();float m=max(dot(d,s),0.);vec3 f=mix(skyLow(),skyTop(),uScene==5||uScene==1?.35:uScene==4?.3:uScene==3?.42:.12)*(uScene==7?.8:.92)+sunCol()*.12*pow(m,5.);return mix(c,f,a);}
float march(vec3 o,vec3 d,float far,int n,bool fine){float t=.3;for(int i=0;i<n;i++){vec3 p=o+d*t;float h=p.y-map(p.xz,fine&&t<110.);if(h<.0009*t)return t;if(t>far||(p.y>75.&&d.y>0.))break;t+=max(h*(uScene==4?.22:uScene==3?.14:.32),.0012*t);}return -1.;}
float shade(vec3 p,vec3 s){float r=1.,t=.25;for(int i=0;i<70;i++){vec3 q=p+s*t;float h=q.y-map(q.xz,t<9.);if(h<0.)return 0.;r=min(r,(uScene==0?22.:14.)*h/t);t+=clamp(h*.5,.12,3.);if(t>75.||q.y>45.)break;}return smoothstep(0.,1.,r);}
vec3 surface(vec3 p,vec3 d,float t){lod=9;vec2 e=vec2(max(.0012*t,.012),0);bool fine=t<110.;
 vec3 n=normalize(vec3(map(p.xz-e.xy,fine)-map(p.xz+e.xy,fine),2.*e.x,map(p.xz-e.yx,fine)-map(p.xz+e.yx,fine)));
 vec2 E=vec2(1.1,0);vec3 g=normalize(vec3(land(p.xz-E.xy)-land(p.xz+E.xy),2.2,land(p.xz-E.yx)-land(p.xz+E.yx)));
 vec3 s=sunDir();vec3 c=vec3(.3);float spec=0.,var=fbm(p.xz*.7),wrap=0.;
 if(uScene==0){vec2 q=p.xz;float rp=sin((q.x*.9+q.y*1.6+1.6*noise(q*.5)+.4*noise(q*2.))*9.);float fade=exp(-t*.035);n=normalize(n+vec3(.16,0,.24)*rp*fade*smoothstep(.75,.95,g.y));c=vec3(.66,.36,.18)*(.9+.2*var);c*=1.+(hash(floor(q*90.))-.5)*.22*exp(-t*.12);wrap=.12;}
 else if(uScene==1||uScene==7){c=mix(vec3(.20,.19,.18),vec3(.33,.30,.27),var);c*=.75+.5*fbm(p.xz*vec2(3.,3.)+p.y*2.);float id;trees(p.xz*1.2,id);float green=smoothstep(.62,.85,g.y)*smoothstep(12.,7.,p.y+3.*var);c=mix(c,mix(vec3(.035,.075,.035),vec3(.10,.13,.045),id),green);float snow=smoothstep(.55,.78,n.y+.1*var)*smoothstep(12.,17.,p.y+4.*var);if(uScene==1)c=mix(c,vec3(.85,.88,.93),snow);}
 else if(uScene==2){float id;float h=trees(p.xz,id);c=mix(vec3(.018,.05,.024),vec3(.075,.13,.035),id*.8+.2*var)*(.35+.55*h);float meadow=1.-smoothstep(.33,.5,noise(p.xz*.07)+.25);c=mix(c,vec3(.17,.23,.06)*(.55+.5*var+.6*fbm(p.xz*vec2(5.,3.))*exp(-t*.02))*(1.+.5*step(.93,hash(floor(p.xz*7.)))*exp(-t*.05)),meadow);wrap=.2;}
 else if(uScene==3){c=mix(vec3(.07,.06,.11),vec3(.17,.14,.20),var);float id;trees(p.xz*1.2,id);c=mix(c,vec3(.05,.07,.06),smoothstep(.6,.85,g.y)*smoothstep(14.,8.,p.y));}
 else if(uScene==4){float y=p.y+.8*fbm(p.xz*.2)+.15*noise(p.xz*3.);float b=noise(vec2(y*1.9,3.)),b2=noise(vec2(y*6.,9.));c=mix(vec3(.50,.17,.075),vec3(.78,.42,.22),b);c=mix(c,vec3(.86,.62,.42),smoothstep(.72,.9,b2)*.6);c*=.72+.5*fbm(vec2((p.x+p.z)*.8,y*5.));float flat_=smoothstep(.82,.95,g.y);c=mix(c,vec3(.56,.28,.15)*(.8+.4*var),flat_*.7);c=mix(c,vec3(.13,.15,.06),flat_*smoothstep(.58,.68,noise(p.xz*1.7))*.8);}
 else if(uScene==5){c=mix(vec3(.13,.14,.16),vec3(.26,.26,.28),var)*(.7+.6*fbm(p.xz*4.+p.y));float snow=smoothstep(.42,.66,n.y+.16*(var-.5)+.1*fbm(p.xz*3.));c=mix(c,vec3(.90,.92,.96),snow);spec=snow*.25;float id;float tr=trees(p.xz*1.1,id)*smoothstep(8.5,5.,land(p.xz))*step(.42,noise(p.xz*.11+2.))*step(.3,id);if(tr>.12)c=mix(vec3(.03,.055,.045),vec3(.8),.55*smoothstep(.35,.7,noise(p.xz*5.+p.y*3.))*smoothstep(.2,.7,n.y));else n=normalize(n+vec3(noised(p.xz*vec2(.9,1.6)).yz*.10,0).xzy);}
 else {vec2 q=p.xz;float id;float tr=1.3*trees(q*.8,id)*step(.66,noise(q*.09+7.))*step(.45,id)*step(24.,q.y);vec2 cell=floor(vec2(q.x*.035+q.y*.012+.6*noise(q*.03)+.45,q.y*.04-q.x*.014+.5*noise(q*.04)+.2));float r=hash(cell+3.);c=mix(vec3(.62,.42,.11),vec3(.42,.40,.10),smoothstep(.45,.75,r));c=mix(c,vec3(.72,.55,.22),step(.8,r));float a=r*3.;float row=sin(dot(q,vec2(cos(a),sin(a)))*7.);c*=1.+.22*row*exp(-t*.02);c*=.75+.5*fbm(q*vec2(9.,5.));if(tr>.1)c=vec3(.045,.065,.02);wrap=.3;}
 float nl=dot(n,s);float sh=nl>-wrap?shade(p+n*.03*max(1.,t*.05),s):0.;float dif=max((nl+wrap)/(1.+wrap),0.)*sh;
 float occ=.45+.55*clamp((n.y+.3)*.8,0.,1.);
 vec3 amb=mix(skyTop(),skyLow(),.35)*(.55+.45*n.y)*occ*(uScene==7?1.6:.95);vec3 back=skyLow()*.16*max(dot(n,normalize(vec3(-s.x,0.,-s.z))),0.);
 vec3 r=c*(sunCol()*dif+amb+back);vec3 hv=normalize(s-d);r+=sunCol()*spec*pow(max(dot(n,hv),0.),30.)*sh;
 if(uScene==0||uScene==6){r+=sunCol()*c*.35*pow(max(dot(d,s),0.),4.)*pow(1.-abs(dot(n,d)),2.)*sh;}
 if(uScene==7){vec2 k=p.xz*2.2;vec2 i=floor(k);float l=step(.93,hash(i))*smoothstep(3.2,.2,p.y)*step(-.3,p.y);r+=vec3(1.6,.85,.32)*l*smoothstep(.4,.1,length(fract(k)-.5))*2.2;}
 return r;}
vec3 scene(vec3 o,vec3 d){float far=uScene==4?210.:240.;lod=7;
 float tw=wet()&&d.y<0.?-o.y/d.y:-1.;float t=march(o,d,tw>0.?min(tw,far):far,uScene==4?520:uScene==3?900:420,true);
 if(t>0.&&(tw<0.||t<tw))return fogIn(surface(o+d*t,d,t),t,d,o);
 if(tw>0.&&tw<far){vec3 p=o+d*tw;vec2 q=p.xz;float k=uScene==7?1.:.55;float a=min(1.,14./tw);vec2 w=k*a*vec2(noise(q*vec2(1.4,3.2))-.5+.5*(noise(q*vec2(4.,9.))-.5),(noise(q*vec2(1.1,3.7)+7.)-.5)+.6*(noise(q*vec2(3.6,11.)+3.)-.5));
  vec3 n=normalize(vec3(w.x*.045,1.,w.y*.11));vec3 r=reflect(d,n);r.y=abs(r.y);float f=.03+.97*pow(1.-max(dot(n,-d),0.),5.);
  lod=6;float u=march(p+vec3(0,.05,0),r,200.,190,true);vec3 m=u>0.?fogIn(surface(p+r*u,r,u),u,r,p):sky(r);
  float depth=clamp(-land(q),0.,3.);vec3 body=uScene==7?vec3(.004,.010,.022):mix(vec3(.10,.17,.14),vec3(.012,.085,.115),smoothstep(0.,2.4,depth));
  vec3 c=mix(body,m,clamp(f*1.0+.06,0.,1.));if(uScene==7){vec3 s=sunDir();vec3 nn=normalize(vec3(w.x*.35,1.,w.y*.65));float g=pow(max(dot(reflect(d,nn),s),0.),260.);c+=vec3(1.1,1.,.8)*g*1.6;}
  return fogIn(c,tw,d,o);}
 return sky(normalize(vec3(d.x,max(d.y,.0),d.z)));}
vec3 render(vec2 fc){vec2 p=(fc*2.-uSize)/uSize.x;vec3 o;float pitch,zoom;
 if(uScene==0){o=vec3(6.,0,-10.);pitch=-.06;zoom=1.9;}else if(uScene==1){o=vec3(-2.,2.4,-2.);pitch=.05;zoom=1.75;}else if(uScene==2){o=vec3(2.,0,-20.);pitch=-.08;zoom=1.9;}else if(uScene==3){o=vec3(0,0,-20.);pitch=-.03;zoom=2.;}else if(uScene==4){o=vec3(-3.,0,-12.);pitch=-.10;zoom=1.7;}else if(uScene==5){o=vec3(0,0,-14.);pitch=.05;zoom=1.8;}else if(uScene==6){o=vec3(0,0,-10.);pitch=-.08;zoom=2.1;}else{o=vec3(0,2.6,0);pitch=.10;zoom=1.75;}
 if(!wet())o.y=land(o.xz)+(uScene==3?7.:uScene==4?13.:uScene==2?9.:uScene==5?4.5:uScene==6?5.:3.4);
 vec3 d=normalize(vec3(p,zoom));float c=cos(pitch),s=sin(pitch);d=vec3(d.x,d.y*c+d.z*s,d.z*c-d.y*s);return scene(o,d);}
void main(){vec3 c=vec3(0);for(int i=0;i<2;i++)for(int j=0;j<2;j++)c+=min(render(gl_FragCoord.xy+vec2(i,j)*.5-.25),vec3(5.));c/=4.;
 // Film curve, a touch of contrast, a soft edge.
 c*=uScene==7?1.5:uScene==3||uScene==0?.82:.80;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));float l=dot(c,vec3(.3,.6,.1));c=mix(vec3(l),c,1.12);
 vec2 v=gl_FragCoord.xy/uSize-.5;c*=1.-.32*dot(v,v);c+=(hash(gl_FragCoord.xy)-.5)*.018;outColor=vec4(c,1.);}
