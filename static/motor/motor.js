// Dibuja las escenas de TownClips en el navegador (WebGL2, sin librerias).
// Lee los mismos movimientos que usa Blender (bake) y los lugares, objetos y personajes de taller/empaquetar.py.
import { Azar, redondo } from './azar.js?v=3461a43450';

const COMUN = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D; precision highp sampler2DShadow;
`;

const V_ESCENA = COMUN + `
layout(location=0) in vec3 aP; layout(location=1) in vec4 aN; layout(location=2) in vec4 aC; layout(location=3) in vec2 aT;
uniform mat4 uVP, uM;
out vec3 vP; out vec3 vN; out vec4 vC; out vec2 vT; out float vR;
void main(){ vec4 p=uM*vec4(aP,1.); vP=p.xyz; vN=mat3(uM)*aN.xyz; vC=aC; vT=aT; vR=aN.w; gl_Position=uVP*p; }`;

const F_ESCENA = COMUN + `
in vec3 vP; in vec3 vN; in vec4 vC; in vec2 vT; in float vR;
uniform int uTipo; uniform vec4 uPar; uniform vec3 uC1,uC2,uC3; uniform sampler2D uTex, uNrm; uniform float uAl;
uniform vec3 uOjo, uSol, uSolC, uAmb, uSuelo, uNiebla; uniform vec3 uNieblaP; // inicio, escala, max
uniform sampler2DShadow uS0, uS1; uniform sampler2D uD0; uniform mat4 uL0, uL1; uniform vec3 uTinte; uniform vec4 uCorte; uniform vec2 uPant;
uniform int uNL, uNS; uniform vec4 uLp[32], uLd[32]; uniform vec3 uLc[32]; uniform mat4 uLm[4];
out vec4 o;
vec3 lin(vec3 c){ return mix(c/12.92, pow((c+.055)/1.055, vec3(2.4)), step(.04045,c)); }
float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*vn(p); p=p*2.03+7.1; a*=.5; } return s/.9375; }
const vec2 PD[12]=vec2[](vec2(-.33,-.41),vec2(-.84,-.07),vec2(-.70,.46),vec2(-.20,.62),vec2(.96,-.19),vec2(.47,-.48),
  vec2(.52,.77),vec2(.19,-.89),vec2(.51,.06),vec2(-.32,-.93),vec2(.90,.41),vec2(-.05,.12));
float sombra(vec3 P, vec3 N){
  float ang=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832;
  mat2 R=mat2(cos(ang),sin(ang),-sin(ang),cos(ang));
  vec3 q=(uL0*vec4(P+N*.03,1.)).xyz*.5+.5;
  vec2 e=abs(q.xy-.5);
  if(max(e.x,e.y)<.48){
    float zb=0.,nb=0.;                                   // cuanto mas lejos lo que tapa, mas suave el borde
    for(int i=0;i<12;i++){ float d=textureLod(uD0,q.xy+R*PD[i]*.0045,0.).r; if(d<q.z-.0002){ zb+=d; nb+=1.; } }
    if(nb<.5) return 1.;
    float r=clamp((q.z-zb/nb)*400.*.0175/60.,.00025,.006);
    float s=0.; for(int i=0;i<12;i++) s+=texture(uS0,vec3(q.xy+R*PD[i]*r,q.z-.00008-r*.02));
    return s/12.;
  }
  q=(uL1*vec4(P+N*.15,1.)).xyz*.5+.5; e=abs(q.xy-.5);
  if(max(e.x,e.y)>.495) return 1.;
  float s=0.; for(int i=0;i<12;i++) s+=texture(uS1,vec3(q.xy+R*PD[i]*.0005,q.z-.0006));
  return s/12.;
}
// sombra de una lampara del techo: 4 lamparas comparten el mapa grande, una en cada cuarto
float foco(int i, vec3 P, vec3 N, float S){
  vec4 q=uLm[i]*vec4(P+N*.08,1.); if(q.w<.35) return 1.;
  vec3 s=q.xyz/q.w; if(max(abs(s.x),abs(s.y))>.96) return 1.;
  vec2 b=vec2(i&1,i>>1)*.5, u=(s.xy*.5+.5)*.5+b, lo=b+.002, hi=b+.498; float z=s.z*.5+.5, zr=q.w, zb=0., nb=0.;
  float ang=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832;
  mat2 R=mat2(cos(ang),sin(ang),-sin(ang),cos(ang)); float k=.5/(2.*3.732*zr), rb=S*.45*k;
  for(int j=0;j<12;j++){ float d=textureLod(uD0,clamp(u+R*PD[j]*rb,lo,hi),0.).r; float zl=36./(60.3-(d*2.-1.)*59.7); if(zl<zr-.12){ zb+=zl; nb+=1.; } }
  if(nb<.5) return 1.; zb/=nb;
  float r=clamp(S*(zr-zb)/zb*.6*k,.0003,.03), t=0.; for(int j=0;j<12;j++) t+=texture(uS0,vec3(clamp(u+R*PD[j]*r,lo,hi),z-.00012));
  return t/12.;
}
vec3 bulto(vec3 N, float h){                               // relieve a partir de una altura (en studs)
  vec3 px=dFdx(vP), py=dFdy(vP), r1=cross(py,N), r2=cross(N,px); float d=dot(px,r1);
  return normalize(abs(d)*N-sign(d)*(dFdx(h)*r1+dFdy(h)*r2)+N*1e-9);
}
void main(){
  if(dot(uCorte,vec4(vP,1.))<0.) discard;
  vec3 N=normalize(vN), V=uOjo-vP; float dist=length(V); V/=dist;
  if(dot(N,V)<0.) N=-N;
  vec3 a=lin(vC.rgb)*uTinte, luz=vec3(0); float emi=vC.a*vC.a*16., al=uAl;
  if(uTipo==5){ o=vec4(a*emi,al); return; }
  if(uTipo==8){ o=vec4(texture(uTex,gl_FragCoord.xy/uPant).rgb*vec3(.92,.95,.98),1.); return; }
  if(uTipo==9){ float f=texture(uTex,vT).a; o=vec4(vec3(2.5),f); return; }
  if(uTipo==1) a*=texture(uTex,vT).rgb;
  else if(uTipo==2){
    vec2 t=vP.xy/uPar.x+uPar.zw; a=texture(uTex,vec2(t.x,-t.y)).rgb;
    if(N.z>.5){ vec3 n=texture(uNrm,vec2(t.x,-t.y)).rgb*2.-1.; N=normalize(vec3(n.xy*uPar.y,max(n.z,.2))); }
  } else if(uTipo==3){
    vec2 p=vec2(vP.x+vP.y,vP.z)*uPar.x; float fila=floor(p.y/.42); p.x+=mod(fila,2.)*.55;
    vec2 c=vec2(mod(p.x,1.1),mod(p.y,.42)); vec2 w=max(fwidth(vec2(vP.x+vP.y,vP.z)*uPar.x),vec2(1e-4));
    vec2 m=smoothstep(vec2(.035)-w*.5,vec2(.035)+w*.5,min(c,vec2(1.1,.42)-c));
    float cubre=clamp(1.5-max(w.x/1.1,w.y/.42)*2.,0.,1.);
    float jun=mix(.78,m.x*m.y,cubre);
    a=mix(uC3,mix(uC1,uC2,h21(vec2(floor(p.x/1.1),fila))),jun);
    if(cubre>.5) N=bulto(N,-.012*smoothstep(.0,.08,min(min(c.x,1.1-c.x),min(c.y,.42-c.y))));
  } else if(uTipo==4){
    vec2 q=abs(N.z)>.5?vP.xy:vec2(vP.x+vP.y,vP.z); float n=fbm(q*uPar.x*2.); a=mix(uC1,uC2,smoothstep(.35,.65,n));
    if(uPar.y>0.) a=mix(a,uC3,smoothstep(.27,.22,fbm(q*uPar.y)));
    if(uPar.z>0.) N=bulto(N,n*.02*uPar.z*2.);
  } else if(uTipo==10){
    vec3 q=vP*uPar.x+1e-4; vec2 w=max(fwidth(q.xy),vec2(1e-5)); vec2 f=abs(fract(q.xy*.5+.25)-.5)*2.-.5;   // cuadros suaves a lo lejos
    vec2 g=clamp(f/w,-.5,.5)*2.; a=mix(uC1,uC2,.5+.5*g.x*g.y);
  } else if(uTipo==6){
    vec4 f=texture(uTex,vT); float d=step(0.,vT.x)*step(vT.x,1.)*step(0.,vT.y)*step(vT.y,1.);
    a=mix(a,f.rgb,f.a*d); luz=f.rgb*f.a*d*uPar.x;
  }
  float nl=max(dot(N,uSol),0.), sh=nl>0.&&uSolC.r>0.?sombra(vP,N):0.;
  float bajo=(.5-.5*N.z)*exp(-max(vP.z,0.)*.22);
  vec3 amb=mix(uAmb,uSuelo,bajo*.75);
  vec3 H=normalize(V+uSol); float r=max(vR,.08), r2=r*r*r*r, nh=max(dot(N,H),0.), nv=max(dot(N,V),.05);
  float D=r2/(3.14159*pow(nh*nh*(r2-1.)+1.,2.)), k=(r+1.)*(r+1.)/8.;
  float F=.03+.97*pow(1.-max(dot(H,V),0.),5.), G=1./((nl*(1.-k)+k)*(nv*(1.-k)+k)*4.);
  float Fa=.03+(max(1.-r,.03)-.03)*pow(1.-nv,5.);
  vec3 c=a*(uSolC*nl*sh+amb)+uSolC*3.14159*nl*sh*D*F*G*.8+uAmb*Fa+a*emi+luz;
  for(int i=0;i<uNL;i++){                                   // lamparas
    vec3 l=uLp[i].xyz-vP; float d2=dot(l,l), d1=sqrt(d2); l/=d1; float cs=uLd[i].w>.5?max(dot(-l,uLd[i].xyz),0.):1., cl=dot(N,l);
    float S=sqrt(uLp[i].w*3.14159), an=S/(d1*2.+S); cl=max((cl+an*.35)/(1.+an*.35),0.);
    if(cs*cl<=0.) continue;
    float e=cs*cl/(d2+uLp[i].w); vec3 L=uLc[i]*e; if(i<uNS) L*=foco(i,vP,N,max(S,.6));
    vec3 lr=l*d1, R=reflect(-V,N); float rl=uLd[i].w>.5?S*.5:uLd[i].w<0.?0.:sqrt(uLp[i].w);      // reflejo: el punto de la lampara mas cercano al rayo
    vec3 cr=dot(lr,R)*R-lr; if(uLd[i].w>.5){ float pr=dot(R,-uLd[i].xyz); if(pr>.02) cr=R*(dot(lr,-uLd[i].xyz)/pr)-lr; }
    vec3 lp=normalize(lr+cr*min(1.,rl/max(length(cr),1e-3))), h=normalize(V+lp); float a2=r*r, q=min(1.,a2+rl/(2.*d1)), n2=max(dot(N,h),0.);
    float DD=a2*a2/(3.14159*pow(n2*n2*(a2*a2-1.)+1.,2.))*(a2/q)*(a2/q);
    c+=L*(a+3.14159*DD*(.03+.97*pow(1.-max(dot(h,V),0.),5.))/((cl*(1.-k)+k)*(nv*(1.-k)+k)*4.));
  }
  float f=uNieblaP.z*(1.-exp(-max(dist-uNieblaP.x,0.)/uNieblaP.y));
  o=vec4(mix(c,uNiebla,f),al);
}`;

const V_SOMBRA = COMUN + `layout(location=0) in vec3 aP; uniform mat4 uVP,uM; void main(){ gl_Position=uVP*uM*vec4(aP,1.); }`;
const F_SOMBRA = COMUN + `void main(){}`;
const V_PANT = COMUN + `out vec2 u; void main(){ vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2); u=p; gl_Position=vec4(p*2.-1.,1.,1.); }`;

const F_CIELO = COMUN + `in vec2 u; uniform mat3 uCam; uniform vec4 uProy; uniform sampler2D uTex; out vec4 o;
void main(){ vec2 n=u*2.-1.; vec3 d=normalize(uCam*vec3((n.x+uProy.z)/uProy.x,(n.y+uProy.w)/uProy.y,-1.));
  o=vec4(textureLod(uTex,vec2(.5+atan(d.x,d.y)/6.2831853,1.-clamp(asin(d.z)/1.5707963,.001,.999)),0.).rgb,1.); }`;

const PROF = `uniform sampler2D uProf; uniform vec4 uProy; uniform vec2 uCL;
float zl(vec2 t){ float d=textureLod(uProf,t,0.).r*2.-1.; return 2.*uCL.x*uCL.y/(uCL.y+uCL.x-d*(uCL.y-uCL.x)); }
vec3 vp(vec2 t){ float z=zl(t); vec2 n=t*2.-1.; return vec3((n+uProy.zw)/uProy.xy*z,-z); }`;

const F_AO = COMUN + `in vec2 u; out vec4 o; ${PROF}
void main(){ vec3 P=vp(u); float z=-P.z; if(z>120.){ o=vec4(1.); return; }
  vec2 px=1./vec2(textureSize(uProf,0));
  vec3 l=P-vp(u-vec2(px.x,0)),r=vp(u+vec2(px.x,0))-P,b=P-vp(u-vec2(0,px.y)),t=vp(u+vec2(0,px.y))-P;
  vec3 N=normalize(cross(abs(l.z)<abs(r.z)?l:r,abs(b.z)<abs(t.z)?b:t));
  float a0=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))*6.2832, s=0.;
  for(int i=0;i<16;i++){ float k=(float(i)+.5)/16., a=a0+float(i)*2.39996, R=2.2*k;
    vec2 q=u+vec2(cos(a),sin(a))*R*uProy.xy*.5/z; vec3 v=vp(q)-P; float d2=dot(v,v);
    s+=max(dot(v,N)-.03*z*.1,0.)/(d2+.05)*max(0.,1.-d2/7.); }
  o=vec4(clamp(1.-s/16.*2.6,0.,1.)); }`;

// sombra de contacto + desenfoque del fondo
const F_LENTE = COMUN + `in vec2 u; out vec4 o; ${PROF} uniform sampler2D uTex,uAO; uniform vec3 uFoco; // distancia, pixeles, alto
float coc(float z){ return min(uFoco.y*max(z-uFoco.x-.8,0.)/z*(uFoco.x+12.)/12.,uFoco.y*1.8); }
void main(){ vec3 c=texture(uTex,u).rgb; float z=zl(u);
  vec2 pa=1./vec2(textureSize(uAO,0)); float ao=0.,w=0.;
  for(int y=-2;y<2;y++) for(int x=-2;x<2;x++){ vec2 q=u+(vec2(x,y)+.5)*pa; float k=1./(.02+abs(zl(q)-z)/z); ao+=texture(uAO,q).r*k; w+=k; }
  float A=mix(1.,ao/w,.55);
  float r=coc(z);
  if(uFoco.y>.05&&r>.3){ vec2 px=1./vec2(textureSize(uTex,0)); vec3 s=c; float n=1.;
    for(int i=1;i<=28;i++){ float a=float(i)*2.39996,R=r*sqrt(float(i)/28.); vec2 q=u+vec2(cos(a),sin(a))*R*px;
      float k=smoothstep(R-1.,R+.5,coc(zl(q))); s+=min(texture(uTex,q).rgb,vec3(4.))*k; n+=k; } c=s/n; }
  o=vec4(c*A,1.); }`;

const F_BAJA = COMUN + `in vec2 u; out vec4 o; uniform sampler2D uTex; uniform float uUmbral;
void main(){ vec2 p=.5/vec2(textureSize(uTex,0)); vec3 c=vec3(0.);
  for(int i=0;i<4;i++){ vec3 s=texture(uTex,u+p*vec2(i&1,i>>1)*2.-p).rgb;
    if(uUmbral>0.){ s=min(s,vec3(8.)); float m=max(s.r,max(s.g,s.b)); s*=max(m-uUmbral,0.)/max(m,1e-4); } c+=s; }
  o=vec4(c*.25,1.); }`;
const F_SUBE = COMUN + `in vec2 u; out vec4 o; uniform sampler2D uTex;
void main(){ vec2 p=1./vec2(textureSize(uTex,0)); vec3 c=vec3(0.);
  for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++) c+=texture(uTex,u+vec2(x,y)*p).rgb*float((2-abs(x))*(2-abs(y)));
  o=vec4(c/16.,1.); }`;

// colores: igual que el compositor de blender_render.py
const F_COLOR = COMUN + `in vec2 u; out vec4 o; uniform sampler2D uTex,uBrillo; uniform vec3 uLift; uniform vec4 uP,uFlash; // brillo, saturacion, contraste, exposicion
vec3 srgb(vec3 c){ c=max(c,0.); return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c)); }
void main(){ vec3 c=texture(uTex,u).rgb*exp2(uP.w)+texture(uBrillo,u).rgb*uP.x; c=srgb(c);
  float M=max(c.r,max(c.g,c.b)); c=M-(M-c)*uP.y; c=max(c,0.);
  float d=uP.z*.5,a=1./(1.-2.*d); c=a*c-a*d+uLift; o=vec4(mix(clamp(c,0.,1.),uFlash.rgb,uFlash.a),1.); }`;
const F_GAUSS = COMUN + `in vec2 u; out vec4 o; uniform sampler2D uTex; uniform vec3 uDir; uniform int uLuz;
void main(){ vec2 p=uDir.xy/vec2(textureSize(uTex,0)); float s=0.,w=0.;
  for(int i=-10;i<=10;i++){ float k=exp(-.5*float(i*i)/(uDir.z*uDir.z)); vec3 c=texture(uTex,u+p*float(i)).rgb;
    s+=k*(uLuz==1?dot(c,vec3(.2126,.7152,.0722)):c.r); w+=k; } o=vec4(s/w); }`;
// el mismo retoque "vivid" de bounce/tools/grade.py
const F_VIVO = COMUN + `in vec2 u; out vec4 o; uniform sampler2D uTex,uBlur;
const vec3 W=vec3(.2126,.7152,.0722);
void main(){ vec3 x=texture(uTex,u).rgb; float L=dot(x,W), b=texture(uBlur,u).r;
  float Ln=clamp(L+.35*(L-b)*(1.-abs(2.*L-1.)),0.,1.); x*=(Ln+1e-4)/(L+1e-4);
  x+=.30*(x*x*(3.-2.*x)-x); x=pow(clamp((x-.012)/.988,0.,1.),vec3(.93));
  L=dot(x,W); float mx=max(x.r,max(x.g,x.b)),mn=min(x.r,min(x.g,x.b)),s=(mx-mn)/(mx+1e-4);
  float g=clamp((x.g-max(x.r,x.b))*4.,0.,1.); float k=1.05*(1.+.55*4.*s*(1.-s))-.3*g;
  x=L+(x-L)*k; x.r+=.1*g*x.g;
  float sky=clamp((x.b-max(x.r,x.g))*5.,0.,1.),w=.04*(1.-sky)*clamp(L*2.,0.,1.);
  x.r*=1.+w; x.b*=1.-w;
  o=vec4(clamp(x,0.,1.)+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.,1.); }`;

// ---------------------------------------------------------------- matrices (columnas)
const mul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = s; } return o; };
const mover = (x, y, z) => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]);
const escala = (x, y, z) => new Float32Array([x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1]);
const rot = (eje, a) => { const c = Math.cos(a), s = Math.sin(a);
  return new Float32Array(eje === 'X' ? [1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1] : eje === 'Y' ? [c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1] : [c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]); };
const euler = (e, orden) => { let m = null; for (const k of orden) { const r = rot(k, e['XYZ'.indexOf(k)]); m = m ? mul(r, m) : r; } return m; };
const resta = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norma = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l); };
const punto = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const conv = p => [p[0], -p[2], p[1]];                       // Roblox -> Blender
const lineal = v => v > .04045 ? ((v + .055) / 1.055) ** 2.4 : v / 12.92;
const hexlin = h => [1, 3, 5].map(i => lineal(parseInt(h.slice(i, i + 2), 16) / 255));
const I4 = mover(0, 0, 0);
const TIPO = { solid: 0, image: 1, suelo: 2, brick: 3, noise: 4, emit: 5, glass: 7, espejo: 8, damero: 10 };
const PISO = { park: [.28, .42, .10], playground: [.28, .42, .10], driveway: [.34, .40, .24], baseplate: [.10, .50, .07], baseplate_night: [.10, .50, .07], north_pole: [.80, .85, .95] };
export const AJUSTE = { cafeteria: { luz: .72 }, school_hall: { luz: .85 }, school_hall_night: { luz: .4 }, maze_hall: { amb: .85, luz: .4 }, maze_deadend: { luz: .4 }, maze_exit: { luz: .4 }, map_room: { amb: .82 }, doctor_office: { luz: .8 } };                                // retoque de luz por look, medido contra Blender
const AGARRE = {"controller":[0.0,0.025,-1.65],"mug":[0.0,-0.2,-1.6],"knife":[0.0,0.19,-2.25],"soda":[0.0,-0.25,-1.6],"toothbrush":[0.0,0.15,-2.0],"ticket":[0.0,-0.025,-1.6],"remote":[0.0,0.16,-1.9],"cookie":[0.0,0.175,-1.6],"pizza_slice":[0.0,0.175,-1.95],"homework":[0.0,0.19,-2.1],"pizza_box":[0.0,0.0,-2.45],"tray":[0.0,-0.025,-1.9],"marker":[0.0,-1.1,-1.6],"pool_noodle":[0.0,0.0,-1.7],"oven_mitt":[0.0,-0.25,-1.6],"mailbag":[0.0,-0.45,-1.6],"cereal_bowl":[0.0,-0.1,-2.05],"map_paper":[0.0,-0.325,-1.6],"pizza_box_open":[0.0,-1.05,-2.45],"note":[0.0,-0.5,-1.6],"potato_chip":[0.0,-0.4,-1.6],"soup_bowl":[0.0,-0.125,-2.05],"cream_pie":[0.0,-0.3,-2.2]}; // donde se agarra cada objeto (propinfo.grip), en espacio del brazo

// ---------------------------------------------------------------- archivos .tc (ver tc() en taller/empaquetar.py)
export async function abrir(r) {
  const b = await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(), u8 = new Uint8Array(b);
  const n = new DataView(b).getUint32(0, true), c = JSON.parse(new TextDecoder().decode(u8.subarray(4, 4 + n))); let q = 4 + n;
  const planos = (m, k) => { const a = new Int32Array(m * k), t = m * k;
    for (let j = 0; j < k; j++) { let s = 0; const p = q + j * m; for (let i = 0; i < m; i++) { const z = (u8[p + i] | u8[p + t + i] << 8 | u8[p + 2 * t + i] << 16 | u8[p + 3 * t + i] << 24) >>> 0; s += z & 1 ? -((z + 1) / 2) : z / 2; a[i * k + j] = s; } }
    q += t * 4; return a; };
  const { nv, ni, nt } = c, vb = new ArrayBuffer(nv * 28), f = new Float32Array(vb), o = new Uint8Array(vb), p = planos(nv, 3);
  for (let i = 0; i < nv; i++) { f[i * 7] = p[i * 3] / 1024; f[i * 7 + 1] = p[i * 3 + 1] / 1024; f[i * 7 + 2] = p[i * 3 + 2] / 1024; }
  for (const d of [12, 16]) { for (let j = 0; j < 4; j++) for (let i = 0; i < nv; i++) o[i * 28 + d + j] = u8[q + j * nv + i]; q += nv * 4; }
  const con = planos(nt, 1), t = planos(nt, 2);
  for (let i = 0; i < nt; i++) { f[con[i] * 7 + 5] = t[i * 2] / 8192; f[con[i] * 7 + 6] = t[i * 2 + 1] / 8192; }
  const ib = new Uint32Array(ni); let top = -1;
  for (let i = 0; i < ni; i++) { const v = top + 1 - (u8[q + i] | u8[q + ni + i] << 8 | u8[q + 2 * ni + i] << 16 | u8[q + 3 * ni + i] << 24); ib[i] = v; if (v > top) top = v; }
  return { ...c, vb: o, ib, f };
}

// ---------------------------------------------------------------- las mismas cuentas que bounce/render/sets.py
const cruza = (a, b, lo, hi) => { let t0 = 0, t1 = 1; for (let i = 0; i < 3; i++) { const d = b[i] - a[i]; if (Math.abs(d) < 1e-9) { if (a[i] < lo[i] || a[i] > hi[i]) return false; continue; }
  let u0 = (lo[i] - a[i]) / d, u1 = (hi[i] - a[i]) / d; if (u0 > u1) [u0, u1] = [u1, u0]; t0 = Math.max(t0, u0); t1 = Math.min(t1, u1); if (t0 > t1) return false; } return true; };
const antes = (c, t, m) => { const d = resta(t, c), n = Math.max(1e-6, Math.hypot(...d)); return t.map((v, i) => v - d[i] / n * m); };
const enClaves = (ks, t) => { if (t <= ks[0][0]) return ks[0]; let a = 0, b = ks.length - 1; if (t >= ks[b][0]) return ks[b];
  while (b - a > 1) { const m = (a + b) >> 1; if (ks[m][0] <= t) a = m; else b = m; } const p = ks[a], q = ks[b], u = (t - p[0]) / Math.max(1e-6, q[0] - p[0]); return p.map((v, i) => v + (q[i] - v) * u); };
const aCuadros = (ks, fps) => { const m = new Map(); for (const k of ks) { const f = redondo(k[0] * fps) + 1; m.set(f, [f, ...k.slice(1)]); } return [...m.values()].sort((a, b) => a[0] - b[0]); };
const visible = (vis, f, fps) => { if (!vis) return true; let v = vis[0][1]; for (const [t, x] of vis) if (redondo(t * fps) + 1 <= f) v = x; return v; };
const rad = g => g * Math.PI / 180;

export class Motor {
  constructor(canvas, W, H) {
    const gl = this.gl = canvas.getContext('webgl2', { antialias: false, alpha: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
    if (!gl) throw new Error('Este navegador no puede dibujar en 3D (WebGL2).');
    if (!gl.getExtension('EXT_color_buffer_float')) throw new Error('A este navegador le falta una parte para dibujar las luces.');
    gl.getExtension('OES_texture_float_linear');
    this.aniso = gl.getExtension('EXT_texture_filter_anisotropic');
    this.lienzo = canvas; this.medidas = {}; this.texs = new Map(); this.lugares = {}; this.gente = {}; this.caras = {}; this.listas = new Map();
    const P = (v, f) => this._prog(v, f);
    this.p = { escena: P(V_ESCENA, F_ESCENA), sombra: P(V_SOMBRA, F_SOMBRA), cielo: P(V_PANT, F_CIELO), ao: P(V_PANT, F_AO), lente: P(V_PANT, F_LENTE),
      baja: P(V_PANT, F_BAJA), sube: P(V_PANT, F_SUBE), color: P(V_PANT, F_COLOR), gauss: P(V_PANT, F_GAUSS), vivo: P(V_PANT, F_VIVO) };
    this.vacio = gl.createVertexArray();
    this.sombras = [4096, 2048].map(n => { const d = this._tex(n, n, gl.DEPTH_COMPONENT24, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, gl.NEAREST); return { d, f: this._fbo(null, d), n }; });
    this.compara = gl.createSampler();
    for (const [k, v] of [[gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.samplerParameteri(this.compara, k, v);
    this.medir(W, H);
  }

  // cambia el tamano del dibujo: chico para mirar, grande para guardar
  medir(W, H) {
    if (this.W === W && this.H === H) return;
    this.W = W; this.H = H; this.lienzo.width = W; this.lienzo.height = H;
    const k = W + 'x' + H; if (!this.medidas[k]) this.medidas[k] = this._destinos(); Object.assign(this, this.medidas[k]);
  }

  _prog(v, f) {
    const gl = this.gl, p = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) {
      const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h);
      if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h));
      gl.attachShader(p, h);
    }
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const u = { p };
    for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); }
    return u;
  }

  _tex(w, h, fi, f, t, filtro) {
    const gl = this.gl, x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x);
    gl.texImage2D(gl.TEXTURE_2D, 0, fi, w, h, 0, f, t, null);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, filtro], [gl.TEXTURE_MAG_FILTER, filtro], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    return x;
  }
  _fbo(color, prof) {
    const gl = this.gl, f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f);
    if (color) gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, color, 0); else { gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE); }
    if (prof) gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, prof, 0);
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw new Error('No se pudo preparar el dibujo.');
    return f;
  }
  _lienzo(w, h, hdr = true) {
    const gl = this.gl, t = hdr ? this._tex(w, h, gl.RGBA16F, gl.RGBA, gl.HALF_FLOAT, gl.LINEAR) : this._tex(w, h, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, gl.LINEAR);
    return { t, f: this._fbo(t), w, h };
  }
  _destinos() {
    const gl = this.gl, { W, H } = this, o = {};
    const ms = Math.min(4, gl.getInternalformatParameter(gl.RENDERBUFFER, gl.RGBA16F, gl.SAMPLES)[0] || 1);
    o.ms = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, o.ms);
    for (const [f, a] of [[gl.RGBA16F, gl.COLOR_ATTACHMENT0], [gl.DEPTH_COMPONENT24, gl.DEPTH_ATTACHMENT]]) {
      const r = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, r); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, ms, f, W, H);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, a, gl.RENDERBUFFER, r);
    }
    const t = this._tex(W, H, gl.RGBA16F, gl.RGBA, gl.HALF_FLOAT, gl.LINEAR), d = this._tex(W, H, gl.DEPTH_COMPONENT24, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, gl.NEAREST);
    o.hdr = { t, d, f: this._fbo(t, d), w: W, h: H };
    o.espejo = this._lienzo(W, H); o.espejo.p = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, o.espejo.p); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, W, H);
    gl.bindFramebuffer(gl.FRAMEBUFFER, o.espejo.f); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, o.espejo.p);
    o.ao = this._lienzo(W >> 1, H >> 1, false); o.lente = this._lienzo(W, H);
    o.brillo = []; for (let i = 1; i <= 6; i++) o.brillo.push(this._lienzo(W >> i, H >> i));
    o.color = this._lienzo(W, H, false); o.g1 = this._lienzo(W >> 2, H >> 2, false); o.g2 = this._lienzo(W >> 2, H >> 2, false);
    return o;
  }

  async _imagen(url, { dato = false, repite = false } = {}) {
    if (this.texs.has(url)) return this.texs.get(url);
    const p = (async () => {
      const r = await fetch(url); if (!r.ok) throw new Error('Falta ' + url);
      const b = await createImageBitmap(await r.blob(), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' });
      return this._sube(b, dato, repite);
    })();
    this.texs.set(url, p); const x = await p; this.texs.set(url, x); return x;
  }

  _sube(b, dato, repite) {
    const gl = this.gl, x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x);
    gl.texImage2D(gl.TEXTURE_2D, 0, dato ? gl.RGBA8 : gl.SRGB8_ALPHA8, gl.RGBA, gl.UNSIGNED_BYTE, b); gl.generateMipmap(gl.TEXTURE_2D);
    const w = repite ? gl.REPEAT : gl.CLAMP_TO_EDGE;
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, w); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, w);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    if (this.aniso) gl.texParameterf(gl.TEXTURE_2D, this.aniso.TEXTURE_MAX_ANISOTROPY_EXT, 16);
    return x;
  }

  _malla(vb, ib) {
    const gl = this.gl, v = gl.createVertexArray(); gl.bindVertexArray(v);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, vb, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, ib, gl.STATIC_DRAW);
    [[3, gl.FLOAT, false, 0], [4, gl.BYTE, true, 12], [4, gl.UNSIGNED_BYTE, true, 16], [2, gl.FLOAT, false, 20]].forEach(([n, t, nm, o], i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, t, nm, 28, o); });
    gl.bindVertexArray(null); return v;
  }
  _mallaDe(g, color, rug, emite = 0) {
    const n = g.verts.length, b = new ArrayBuffer(n * 28), f = new Float32Array(b), i8 = new Int8Array(b), u8 = new Uint8Array(b);
    for (let i = 0; i < n; i++) {
      f.set(conv(g.verts[i]), i * 7); const m = norma(conv(g.normals[i]));
      for (let k = 0; k < 3; k++) { i8[i * 28 + 12 + k] = Math.round(m[k] * 127); u8[i * 28 + 16 + k] = Math.round(color[k] * 255); }
      i8[i * 28 + 15] = rug * 127; u8[i * 28 + 19] = Math.min(255, Math.round(Math.sqrt(emite / 16) * 255)); f[i * 7 + 5] = g.uvs[i][0]; f[i * 7 + 6] = g.uvs[i][1];
    }
    const ib = new Uint32Array(g.faces.flat()); return { v: this._malla(b, ib), n: ib.length };
  }

  async _json(u) { const r = await fetch(this.base + u); if (!r.ok) throw new Error('Falta ' + u); return r.json(); }
  async _geo(u) { const r = await fetch(this.base + u); if (!r.ok) throw new Error('Falta ' + u); const g = await abrir(r); g.vao = this._malla(g.vb, g.ib); return g; }
  _una(mapa, k, f) { if (!mapa.has(k)) mapa.set(k, f().catch(e => { mapa.delete(k); throw e; })); return mapa.get(k); }

  lugar(n, look) {
    return this._una(this.listas, `lugar ${n} ${look}`, async () => {
      const ficha = await this._una(this.listas, 'ficha ' + n, () => this._json(`lugares/${n}.json`)), m = ficha.looks[look] || ficha.looks['-'];
      const geo = await this._una(this.listas, 'geo ' + m.geo, () => this._geo('lugares/' + m.geo));
      const cielo = await this._imagen(`${this.base}tex/cielo_${m.cielo}.webp`);
      return this.lugares[n + ' ' + look] = { ...m, nombre: n, geo, cielo, groups: await Promise.all(m.groups.map(g => this._grupo(g, geo.vao))) };
    });
  }
  async _grupo(g, vao) {
    const p = g.par, o = { vao, start: g.start, count: g.count, kind: g.kind, tipo: TIPO[g.kind], occ: g.occ ?? -1, cut: g.cut ?? -1, sombra: g.shadow && !['glass', 'espejo'].includes(g.kind) && !(g.kind === 'suelo' && g.par.tile === 9), par: [0, 0, 0, 0], al: p.al ?? 1, M: I4 };
    if (g.kind === 'suelo') o.par = [p.tile, (p.rel || 0) * .9, ...(p.tile < 2 ? [.5, .5] : [0, 0])];
    else if (g.kind === 'noise') o.par = [p.esc, p.pec || 0, p.rel || 0, 0]; else o.par[0] = p.esc || 0;
    if (p.c1) o.c = [p.c1, p.c2, p.c3 || p.c1];
    if (g.tex) o.tex = await this._imagen(this.base + g.tex, { repite: true });
    if (g.nrm) o.nrm = await this._imagen(this.base + g.nrm, { dato: true, repite: true });
    return o;
  }
  cosas() {
    return this._una(this.listas, 'cosas', async () => {
      const [m, geo] = await Promise.all([this._json('lugares/cosas.json'), this._geo('lugares/cosas.tc')]);
      for (const c of Object.values(m)) { const g = x => Promise.all(x.map(q => this._grupo(q, geo.vao))); c.g = await g(c.g); for (const a of c.alas || []) a.g = await g(a.g); }
      return this.caja = m;
    });
  }
  persona(n) {
    return this._una(this.listas, 'gente ' + n, async () => {
      const g = await this._geo(`gente/${n}/cuerpo.tc`);
      return this._arma(n, g, f => this._imagen(`${this.base}gente/${n}/${f}`), c => `${this.base}gente/${n}/caras/${c}.webp`);
    });
  }
  // la skin de Roblox del visitante (piel.js) entra como un personaje más, llamado n; la anterior con ese nombre se borra
  async viste(n, piel) {
    const gl = this.gl, ya = this.gente[n]; if (ya?.piel === piel.id) return;
    if (ya) { for (const k of ya.suyas) { gl.deleteTexture(this.texs.get(k)); this.texs.delete(k); } gl.bindVertexArray(ya.vao); const bs = [gl.getVertexAttrib(0, gl.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING), gl.getParameter(gl.ELEMENT_ARRAY_BUFFER_BINDING)]; gl.bindVertexArray(null); gl.deleteVertexArray(ya.vao); bs.forEach(b => gl.deleteBuffer(b)); }
    const de = k => `piel ${n} ${piel.id} ${k}`, suyas = Object.entries(piel.imgs).map(([k, b]) => { this.texs.set(de(k), this._sube(b)); return de(k); }), vao = this._malla(piel.vb, piel.ib);
    await this._arma(n, { ...piel, vao }, k => piel.imgs[k] ? this.texs.get(de(k)) : this._imagen(`${this.base}caras/neutral.webp`), () => de('cara'));
    Object.assign(this.gente[n], { piel: piel.id, suyas, vao });
  }
  async _arma(n, g, img, propia) {
    const partes = {}, acc = [];
    for (const [k, p] of Object.entries(g.partes)) partes[k] = { ...p, vao: g.vao, t: await img(p.tex) };
    for (const a of g.acc) acc.push({ ...a, vao: g.vao, t: a.tex ? await img(a.tex) : null });
    return this.gente[n] = { partes, acc, brillo: g.brillo || 0, propias: new Set(g.caras || []), propia, orden: Object.keys(partes).sort((a, b) => (partes[a].padre !== null) - (partes[b].padre !== null)) };
  }

  // peli = { fps, segs: [bake...] }: trae lo que hace falta y prepara cada escena
  async preparar(base, peli, aviso = () => { }, skins = {}) {
    this.base = base; this.peli = peli; for (const [n, p] of Object.entries(skins)) await this.viste(n, p);
    if (!this.bola) { this.bola = this._bola(); this._formas(); }
    aviso('Trayendo los lugares');
    await Promise.all(peli.segs.map(s => this.lugar(s.set, s.look || '-')));
    if (peli.segs.some(s => s.props?.length || Object.keys(s.held || {}).length)) await this.cosas();
    aviso('Trayendo los personajes');
    await Promise.all([...new Set(peli.segs.flatMap(s => Object.values(s.actors)))].map(n => this.gente[n] || this.persona(n)));
    const pide = new Map();
    for (const s of peli.segs) for (const f of s.frames) for (const [q, st] of Object.entries(f.actors)) if (st.face) { const a = this.gente[s.actors[q]], u = a.propias.has(st.face) ? a.propia(st.face) : `${base}caras/${st.face}.webp`; pide.set(a.propias.has(st.face) ? s.actors[q] + '/' + st.face : st.face, u); }
    await Promise.all([...pide].map(async ([k, u]) => { this.caras[k] = await this._imagen(u).catch(() => null); }));
    await document.fonts?.load('700 100px Fredoka').catch(() => { });
    this.cuadros = peli.segs.flatMap(s => { const e = this._escenario(s); return s.frames.map((f, i) => ({ s, e, f, i })); });
    return peli;
  }

  // lo que no cambia durante una escena: objetos, efectos, que se esconde en cada toma
  _escenario(s) {
    const fps = this.peli.fps, L = this.lugares[s.set + ' ' + (s.look || '-')], e = { L, props: [], efectos: [], tapa: new Map(), flash: [] }, movs = [];
    for (const p of s.props || []) {
      const kind = p.kind || 'box', q = { p, vis: p.vis, sc: p.scale ?? 1 };
      if (kind === 'frame' || kind === 'model') continue;
      if (kind === 'sign') { e.props.push(this._cartel(p)); continue; }
      if (kind === 'box') { const [x, y, z] = p.pos, [a, b, c] = p.size; q.g = [this._cajaDe(p.color || '#a3a2a5')]; q.M = mul(mul(mover(x, y, z + c / 2), rot('Z', rad(p.yaw || 0))), escala(a, b, c)); e.props.push(q); continue; }
      const c = this.caja[kind === 'lib' ? p.prop : kind === 'bus' ? 'bus' : 'bicho_' + String(p.style || 'turkey').split(':')[0]]; if (!c) continue;
      q.g = c.g; q.alas = c.alas; q.M = mul(mul(mover(...p.pos), rot('Z', rad(p.yaw || 0))), escala(q.sc, q.sc, q.sc));
      if (p.path?.length) {
        const z = p.pos[2]; let esc = q.sc; q.ks = aCuadros(p.path.map(k => { if (k.length > 6) esc = k[6]; return [k[0], k[1], k[2], k[3], k[4] ?? z, k[5] ?? 0, k[6] ?? esc]; }), fps);
        if (kind === 'turkey') { q.mov = movs.length; q.por = true; movs.push({ ks: p.path.map(k => [k[0], k[1], k[2], k[4] ?? z]), h: [1.6 * q.sc, 1.6 * q.sc, 1.9 * q.sc] }); }
      }
      e.props.push(q);
    }
    s.frames.forEach((fr, i) => {
      const c = fr.cam.pos, t = fr.cam.target, cut = fr.cut || 0; if (!t) return; if (!e.tapa.has(cut)) e.tapa.set(cut, { occ: new Set(), mov: new Set() }); const H = e.tapa.get(cut);
      L.occ.forEach((g, k) => { if (!H.occ.has(k) && cruza(c, antes(c, t, 1.2), g.lo, g.hi)) H.occ.add(k); });
      movs.forEach((m, k) => { if (H.mov.has(k)) return; const [, x, y, z] = enClaves(m.ks, i / fps), [hx, hy, hz] = m.h; if (Math.hypot(x - t[0], y - t[1]) < 3) return;
        if (Math.hypot(c[0] - x, c[1] - y, c[2] - z - hz) < 5 || cruza(c, antes(c, t, 2.4), [x - hx, y - hy, z], [x + hx, y + hy, z + 2 * hz])) H.mov.add(k); });
    });
    // efectos: el mismo azar que build_effects
    const R = new Azar(3), k = fps / 30;
    for (const x of s.effects || []) {
      const f0 = redondo(x.t * fps) + 1;
      if (x.kind === 'flash') e.flash.push(x);
      else if (x.kind === 'dust') {
        const n = x.n ?? 7, dur = Math.max(4, redondo((x.dur ?? .45) * fps));
        for (let i = 0; i < n; i++) { const a = 2 * Math.PI * i / n + R.uniform(-.35, .35), d = [Math.cos(a), Math.sin(a)], p = [x.pos[0] + d[0] * .45, x.pos[1] + d[1] * .45, x.pos[2] + .25], l = (x.spread ?? 2) * R.uniform(.75, 1.15), h = R.uniform(.35, .8);
          e.efectos.push({ que: 'polvo', f0, f1: f0 + dur, dur, a: p, b: [p[0] + d[0] * l, p[1] + d[1] * l, p[2] + h], s: (x.size ?? .55) * R.uniform(.75, 1.2) }); }
      } else if (x.kind === 'sparkle') {
        const n = x.n ?? 1, seq = [...Array(Math.max(1, redondo((x.hold ?? 3) * k))).fill(1), .55, .22], cada = (x.every ?? 4.5) * k;
        for (let i = 0; i < n; i++) { const f = f0 + redondo(i * cada + (i ? R.uniform(-1, 1) * k : 0)), v = i ? [0, 0, 0].map(() => R.uniform(-1, 1) * (x.area || 0)) : [0, 0, 0];
          e.efectos.push({ que: 'estrella', f0: f, f1: f + seq.length - 1, seq, a: x.pos.map((c, j) => c + v[j]), s: (x.size ?? .8) * (i ? R.uniform(.6, 1.1) : 1) }); }
      } else if (x.kind === 'impact') {
        const n = x.n ?? 7, fr = Math.max(1, redondo((x.frames ?? 2) * k)), suelo = x.style === 'ground', verts = [], faces = [];
        for (let i = 0; i < n; i++) { const a = 2 * Math.PI * (i + R.uniform(-.3, .3)) / n, sp = rad(R.uniform(18, 30)), o = verts.length;
          if (suelo) { for (let j = 0; j <= 5; j++) { const t = a - sp / 2 + sp * j / 5, w = .07 * Math.sin(Math.PI * j / 5) + .01; for (const r of [1 - w / 2, 1 + w / 2]) verts.push([Math.cos(t) * r, Math.sin(t) * r, 0]); } for (let j = 0; j < 5; j++) faces.push([o + 2 * j, o + 2 * j + 1, o + 2 * j + 3], [o + 2 * j, o + 2 * j + 3, o + 2 * j + 2]); }
          else { const c = Math.cos(a), q = Math.sin(a), w = .045; verts.push([c * .75, q * .75, 0], [c * 1.35 - q * w, q * 1.35 + c * w, 0], [c * 1.35 + q * w, q * 1.35 - c * w, 0]); faces.push([o, o + 1, o + 2]); } }
        e.efectos.push({ que: 'golpe', suelo, f0, f1: f0 + fr - 1, fr, a: [x.pos[0], x.pos[1], x.pos[2] + (suelo ? .06 : 0)], s: x.radius ?? 1.6, m: this._plana(verts, faces, [1, 1, 1], 2.2) });
      }
    }
    // hoyos (alguien hundido), bichos y panza
    e.hoyos = {}; e.bichos = {};
    for (const n of Object.keys(s.actors)) {
      let run = []; const ok = new Map(), cierra = () => { if (run.length && Math.min(...run.map(r => r[1])) < -.9) for (const [i] of run) { const l = s.frames[i].actors[n].loc; ok.set(i, this._piso(L, l[0], l[1])); } run = []; };
      s.frames.forEach((f, i) => { const st = f.actors[n]; if (st && st.loc[2] < -.08) run.push([i, st.loc[2]]); else cierra(); }); cierra();
      if (ok.size && s.frames[0].actors[n]?.sinks !== false) e.hoyos[n] = ok;
      if (s.frames.some(f => (f.actors[n]?.bug || 0) > 0)) e.bichos[n] = this._manchas(n, this.gente[s.actors[n]]);
    }
    return e;
  }

  // altura del piso alrededor de (x, y), como _ground_z
  _piso(L, x, y) {
    const k = Math.round(x * 4) + ',' + Math.round(y * 4); L.pisos ??= new Map(); if (L.pisos.has(k)) return L.pisos.get(k);
    const { f, ib } = L.geo;
    if (!L.bajos) { L.bajos = []; for (const g of L.groups) for (let i = g.start; i < g.start + g.count; i += 3) { const z = [0, 1, 2].map(j => f[ib[i + j] * 7 + 2]); if (Math.min(...z) < .6 && Math.max(...z) > -.6) L.bajos.push(i); } }
    let alto = 0;
    for (const [dx, dy] of [[1.9, 0], [-1.9, 0], [0, 1.9], [0, -1.9]]) { const X = x + dx, Y = y + dy; let m = -1;
      for (const i of L.bajos) { const a = ib[i] * 7, b = ib[i + 1] * 7, c = ib[i + 2] * 7, d = (f[b + 1] - f[c + 1]) * (f[a] - f[c]) + (f[c] - f[b]) * (f[a + 1] - f[c + 1]); if (Math.abs(d) < 1e-9) continue;
        const u = ((f[b + 1] - f[c + 1]) * (X - f[c]) + (f[c] - f[b]) * (Y - f[c + 1])) / d, v = ((f[c + 1] - f[a + 1]) * (X - f[c]) + (f[a] - f[c]) * (Y - f[c + 1])) / d; if (u < 0 || v < 0 || u + v > 1) continue;
        const z = u * f[a + 2] + v * f[b + 2] + (1 - u - v) * f[c + 2]; if (z <= .6 && z > m) m = z; }
      alto = Math.max(alto, m); }
    L.pisos.set(k, alto); return alto;
  }

  _manchas(n, av) {                                           // _bug_kit de blender_render.py
    const R = new Azar([...n].reduce((a, c) => a + c.codePointAt(0), 0) * 7919), out = [];
    for (const [parte, u0, u1, m] of [['Left Arm', 0, .4, 8], ['Torso', .25, .7, 10], ['Right Arm', .4, .8, 7], ['Left Leg', .5, .85, 5], ['Right Leg', .55, .9, 5], ['Head', .7, 1, 6]]) {
      const p = av.partes[parte]; if (!p) continue; const { lo, hi } = p, d = hi.map((v, i) => v - lo[i]), cab = parte === 'Head';
      for (let k = 0; k < m; k++) {
        let fz = (k + R.uniform(.1, .9)) / m; if (cab) fz = .25 + .5 * fz;
        const z = lo[2] + d[2] * (.06 + .88 * fz), c = cab ? R.choice(['left', 'right', 'back', 'front_side']) : R.choice(['front', 'front', 'left', 'right', 'back']);
        const fx = R.uniform(.15, .85), fy = R.uniform(.15, .85); let x = lo[0] + d[0] * fx, y = lo[1] + d[1] * fy; const r = R.uniform(.11, .2) * (cab ? .8 : 1), s = [r, r, r];
        if (c.startsWith('front')) { y = hi[1] + .01; s[1] = r * .3; if (cab) x = lo[0] + d[0] * R.choice([.12, .88]); } else if (c === 'back') { y = lo[1] - .01; s[1] = r * .3; } else if (c === 'left') { x = lo[0] - .01; s[0] = r * .3; } else { x = hi[0] + .01; s[0] = r * .3; }
        out.push({ parte, M: mul(mover(x, y, z), escala(...s)), u: u0 + (u1 - u0) * fz, oscura: R.random() < .3 });
      }
    }
    return out;
  }

  // ---- formas hechas a mano
  _suelta(m, extra) { return { vao: m.v, start: 0, count: m.n, tipo: 0, kind: 'solid', par: [0, 0, 0, 0], al: 1, M: I4, sombra: true, occ: -1, cut: -1, ...extra }; }
  _plana(verts, faces, color, emite = 0, rug = .5) {          // ya en ejes de Blender
    const n = verts.length, b = new ArrayBuffer(n * 28), f = new Float32Array(b), i8 = new Int8Array(b), u8 = new Uint8Array(b), N = verts.map(() => [0, 0, 0]);
    for (const [a, c, d] of faces) { const v = cruz(resta(verts[c], verts[a]), resta(verts[d], verts[a])); for (const i of [a, c, d]) for (let j = 0; j < 3; j++) N[i][j] += v[j]; }
    for (let i = 0; i < n; i++) { f.set(verts[i].slice(0, 3), i * 7); const m = norma(N[i]); for (let j = 0; j < 3; j++) { i8[i * 28 + 12 + j] = Math.round(m[j] * 127); u8[i * 28 + 16 + j] = Math.round(color[j] * 255); } i8[i * 28 + 15] = rug * 127; u8[i * 28 + 19] = Math.min(255, Math.round(Math.sqrt(emite / 16) * 255)); f[i * 7 + 5] = verts[i][3] || 0; f[i * 7 + 6] = verts[i][4] || 0; }
    const ib = new Uint32Array(faces.flat()); return this._suelta({ v: this._malla(u8, ib), n: ib.length }, { kind: emite ? 'emit' : 'solid', tipo: emite ? 5 : 0, sombra: !emite });
  }
  _cajaDe(hex, emite = 0) {
    const k = hex + emite; if (this.cajas[k]) return this.cajas[k]; const v = [], f = [];
    for (let e = 0; e < 3; e++) for (const s of [-1, 1]) { const o = v.length, a = (e + 1) % 3, b = (e + 2) % 3; for (const [p, q] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const c = [0, 0, 0]; c[e] = s / 2; c[a] = p / 2; c[b] = q / 2; v.push(c); } f.push(...(s > 0 ? [[o, o + 1, o + 2], [o, o + 2, o + 3]] : [[o, o + 2, o + 1], [o, o + 3, o + 2]])); }
    return this.cajas[k] = this._plana(v, f, [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255), emite);
  }
  _formas() {
    this.cajas = {}; const v = [[0, 0, 0]], f = [];
    for (let k = 0; k < 8; k++) { const r = k % 2 ? .16 : 1, a = Math.PI / 4 * k; v.push([r * Math.cos(a), r * Math.sin(a), 0]); f.push([0, 1 + k, 1 + (k + 1) % 8]); }
    this.estrella = this._plana(v, f, [1, 1, 1], 9);
    const e = (hex, emi = 0) => { const m = this._bola([1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255), .45, emi); return this._suelta(m, emi ? { tipo: 5, kind: 'emit', sombra: false } : {}); };
    this.mancha = [e('#5fd13f'), e('#3c9a2a')]; this.punta = this.mancha[0]; this.ala = e('#d9f7ff', .35);
    const R = new Azar(11), d = [[0, 0, .03]], c = []; for (let k = 0; k < 20; k++) { const a = Math.PI * k / 10; d.push([Math.cos(a) * R.uniform(.9, 1.1), Math.sin(a) * R.uniform(.9, 1.1), .03]); c.push([0, 1 + k, 1 + (k + 1) % 20]); }
    this.hoyo = { fondo: this._plana(d, c, [.106, .082, .071], 0, .95), trozos: [] };
    for (let k = 0; k < 14; k++) { const a = 2 * Math.PI * k / 14 + R.uniform(-.15, .15), s = [R.uniform(.36, .64), R.uniform(.24, .44), R.uniform(.12, .24)], g = R.choice(['#8a7f78', '#5c534d']), r = 1.05 + R.uniform(-.05, .12);
      this.hoyo.trozos.push([this._cajaDe(g), mul(mul(mover(r * Math.cos(a), r * Math.sin(a), .07), euler([R.uniform(-.5, .5), R.uniform(-.5, .5), a], 'XYZ')), escala(...s))]); }
  }
  _cartel(p) {                                                // sets._sign
    const s = p.size ?? 1, w = Math.max(2, .85 * p.text.length * s + 1), caja = (hex, emi, a, b, c, y) => ({ ...this._cajaDe(hex, emi), M: mul(mover(0, y, 0), escala(a, b, c)) });
    const cv = document.createElement('canvas'), x = cv.getContext('2d'); x.font = '700 160px Fredoka'; const an = Math.ceil(x.measureText(p.text).width) + 20; cv.width = an; cv.height = 240;
    x.font = '700 160px Fredoka'; x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(p.text, an / 2, 126);
    const gl = this.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, cv); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    const h = 240 / 160 * 1.15 * s, W = Math.min(w - .2, an / 160 * 1.15 * s), L = this._plana([[W / 2, .2, -h / 2, 0, 1], [-W / 2, .2, -h / 2, 1, 1], [-W / 2, .2, h / 2, 1, 0], [W / 2, .2, h / 2, 0, 0]], [[0, 1, 2], [0, 2, 3]], [1, 1, 1], 1);
    const s0 = p.show || 0, [px, py, pz] = p.pos;
    return { cartel: true, vis: p.vis, g: [caja('#111827', 1, w, .25, 1.7 * s, 0), caja(p.color || '#facc15', 1.5, w + .3, .2, 1.7 * s + .3, -.03), { ...L, tipo: 9, kind: 'letra', tex: t }],
      esc: aCuadros([[Math.max(0, s0 - .01), .001], [s0, .2], [s0 + .12, 1.2], [s0 + .22, 1]], this.peli.fps), pos: p.pos,
      ks2: p.drop ? aCuadros([[0, p.drop], [.2, 0], [.28, .7], [.36, 0], [.42, .25], [.48, 0]].map(([d, z]) => [s0 + d, pz + z]), this.peli.fps) : null };
  }
  _bola(color = [.933, .918, .902], rug = 1, emite = .35) {
    const verts = [], normals = [], uvs = [], faces = [], A = 20, B = 12;
    for (let j = 0; j <= B; j++) for (let i = 0; i <= A; i++) { const t = Math.PI * j / B, f = 2 * Math.PI * i / A, p = [Math.sin(t) * Math.cos(f), Math.cos(t), Math.sin(t) * Math.sin(f)]; verts.push(p); normals.push(p); uvs.push([0, 0]); }
    for (let j = 0; j < B; j++) for (let i = 0; i < A; i++) { const a = j * (A + 1) + i; faces.push([a, a + 1, a + A + 1], [a + 1, a + A + 2, a + A + 1]); }
    return this._mallaDe({ verts, normals, uvs, faces }, color, rug, emite);
  }

  _pose(st, orden, av) {
    const raiz = mul(mover(...st.loc), rot('Z', st.yaw)), M = {};
    for (const k of av.orden) {
      const p = av.partes[k], r = euler(st.joints[k] || [0, 0, 0], orden[k] || 'XYZ');
      M[k] = p.padre === null ? mul(mul(raiz, mover(p.c[0], p.c[1], p.c[2] + 3)), r)
        : mul(mul(mul(M[p.padre], mover(...p.pv)), r), mover(...resta(p.c, p.pv)));
    }
    return M;
  }

  _une(prog, n, tex, unidad) { const gl = this.gl; gl.activeTexture(gl.TEXTURE0 + unidad); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(prog[n], unidad); }
  _pasada(prog, dest, pon) {
    const gl = this.gl; gl.bindFramebuffer(gl.FRAMEBUFFER, dest ? dest.f : null); gl.viewport(0, 0, dest ? dest.w : this.W, dest ? dest.h : this.H);
    gl.useProgram(prog.p); gl.bindVertexArray(this.vacio); pon(prog); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  // todo lo que se ve en este cuadro, como una lista de piezas
  _piezas({ s, e, f, i }, ojo) {
    const fps = this.peli.fps, t = i / fps, F = i + 1, out = [], H = e.tapa.get(f.cut || 0), pon = (g, M, x) => out.push({ ...g, M, ...x });
    for (const g of e.L.groups) { if (H?.occ.has(g.occ)) continue; if (g.cut >= 0) { const c = e.L.cut[g.cut]; if (punto(resta(ojo, c.p), c.n) < c.m) continue; } out.push(g.niebla === undefined ? Object.assign(g, { niebla: true }) : g); }
    for (const q of e.props) {
      if (q.cartel) { if (!visible(q.vis, F, fps)) continue; const k = enClaves(q.esc, F)[1], p = [...q.pos]; if (q.ks2) p[2] = enClaves(q.ks2, F)[1]; const M = mul(mover(...p), escala(k, k, k)); for (const g of q.g) pon(g, mul(M, g.M)); continue; }
      if (q.por) { let v = true; for (const [tv, x] of q.vis || []) if (t + 1e-6 >= tv) v = x; if (!v || H?.mov.has(q.mov)) continue; } else if (!visible(q.vis, F, fps)) continue;
      let M = q.M; if (q.ks) { const [, x, y, yaw, z, pitch, k] = enClaves(q.ks, F); M = mul(mul(mover(x, y, z), euler([rad(pitch), 0, rad(yaw)], 'XYZ')), escala(k, k, k)); }
      for (const g of q.g) pon(g, M, { niebla: g.tipo !== 5 });
      for (const a of q.alas || []) { const A = mul(mul(M, mover(...a.p)), q.ks ? euler([0, rad(-a.lado * (30 + 25 * Math.sin(t * 2 * Math.PI * (q.p.flap ?? 7)))), rad(a.lado * 10)], 'XYZ') : I4); for (const g of a.g) pon(g, A, { niebla: g.tipo !== 5 }); }
    }
    for (const [n, st] of Object.entries(f.actors)) {
      if (st.vis === false) continue;
      const av = this.gente[s.actors[n]], M = this._pose(st, s.joint_order, av), base = { par: [0, 0, 0, 0], al: 1, sombra: true, kind: 'solid' };
      for (const k of av.orden) { const b = av.partes[k], c = st.face && (this.caras[av.propias.has(st.face) ? s.actors[n] + '/' + st.face : st.face]); out.push({ ...base, vao: b.vao, start: b.start, count: b.count, M: M[k], tipo: b.cara ? 6 : 1, tex: b.cara ? c || b.t : b.t, par: [av.brillo, 0, 0, 0] }); }
      for (const a of av.acc) out.push({ ...base, vao: a.vao, start: a.start, count: a.count, M: M[a.parte], tipo: a.t ? 1 : 0, tex: a.t });
      for (const [kind, t0, t1] of s.held?.[n] || []) if (t0 <= t && t <= t1 && M['Right Arm'] && this.caja[kind]) { const H = M['Right Arm'], l = AGARRE[kind], A = l ? mul(mul(H, mover(...l)), rot('X', -Math.PI / 2)) : H; for (const g of this.caja[kind].g) pon(g, A); }
      const g = st.girth || 0; if (g >= .03) { const b = av.partes.Torso; out.push({ ...base, vao: b.vao, start: b.start, count: b.count, M: mul(M.Torso, escala(1 + .22 * g, 1 + 1.25 * g, .92 - .05 * g)), tipo: 1, tex: b.t }); }
      if (e.hoyos[n]?.has(i)) { const r = 1.35 + .25 * Math.min(1, -st.loc[2] / 2) + .25 * g, A = mul(mover(st.loc[0], st.loc[1], e.hoyos[n].get(i)), escala(r, r, 1)); pon(this.hoyo.fondo, A, { sombra: false }); for (const [c, m] of this.hoyo.trozos) pon(c, mul(A, m)); }
      if (e.bichos[n] && st.bug > 0) this._bicho(e.bichos[n], st.bug, M, av, t, pon);
    }
    const mira = p => { const z = norma(resta(ojo, p)), x = norma(cruz([0, 0, 1], z)), y = cruz(z, x); return new Float32Array([...x, 0, ...y, 0, ...z, 0, ...p, 1]); };
    for (const q of e.efectos) {
      if (F < q.f0 || F > q.f1) continue;
      if (q.que === 'polvo') { const u = (F - q.f0) / q.dur, es = 1 - (1 - u) ** 3, k = q.s * Math.min(1, .45 + u / .25 * .55) * (u < .45 ? 1 : Math.max(0, 1 - (u - .45) / .55) ** 1.5); out.push(this._suelta(this.bola, { sombra: false, M: mul(mover(...q.a.map((v, j) => v + (q.b[j] - v) * es)), escala(k, k, k * .8)) })); }
      else if (q.que === 'estrella') { const k = q.s * q.seq[F - q.f0]; pon(this.estrella, mul(mira(q.a), escala(k, k, k))); }
      else { const k = q.s * (1 + .45 * (F - q.f0) / Math.max(1, q.fr - 1)); pon(q.m, mul(q.suelo ? mover(...q.a) : mira(q.a), escala(k, k, k)), { al: .85 }); }
    }
    return out;
  }
  _bicho(manchas, g, M, av, t, pon) {
    for (const m of manchas) if (Math.min(g, 1) >= m.u + 1e-3) pon(this.mancha[+m.oscura], mul(M[m.parte], m.M));
    const lim = v => Math.max(0, Math.min(1, v)), a = lim((g - 1.4) / .5), w = lim((g - 2.4) / .5), cab = av.partes.Head, tor = av.partes.Torso;
    if (a > .02 && cab) { const k = a < 1 ? a * (1 + .25 * Math.sin(Math.PI * a)) : 1; for (const x of [-1, 1]) { const P = mul(mul(mul(M.Head, mover(x * .35, (cab.lo[1] + cab.hi[1]) / 2 + .1, cab.hi[2] - .15)), euler([rad(-15), rad(x * 22), 0], 'XYZ')), escala(1, 1, k)); pon(this._cajaDe('#1f2937'), mul(mul(P, mover(0, 0, .75)), escala(.13, .13, 1.5))); pon(this.punta, mul(mul(P, mover(0, 0, 1.55)), escala(.2, .2, .2))); } }
    if (w > .02 && tor) for (const x of [-1, 1]) { const P = mul(mul(mul(M.Torso, mover(x * .25, tor.lo[1] - .15, tor.hi[2] - .35)), euler([0, rad(x * 28 * Math.sin(t * 2 * Math.PI * 7)), rad(x * 35)], 'XYZ')), escala(w, 1, w));
      [[2.6, 1.3, .35], [1.9, .9, -.75]].forEach(([L, W, z], j) => { const A = mul(mul(P, mover(x * (L / 2 + .1), 0, z)), rot('Y', rad(x * (j ? 15 : -18)))); pon(this.ala, mul(A, escala(L / 2, .025, W / 2))); pon(this._cajaDe('#7dd3fc'), mul(A, escala(L * .9, .07, .07))); }); }
  }

  _pinta(p, lista, transparente) {
    const gl = this.gl, hz = this.hz; let vao = null, nb = null;
    for (const q of lista) {
      const tr = q.al < 1 || q.tipo === 9; if (tr !== transparente) continue;
      if (q.vao !== vao) gl.bindVertexArray(vao = q.vao);
      const n = !!(q.niebla && hz && q.tipo !== 5); if (n !== nb) { nb = n; gl.uniform3f(p.uNieblaP, hz ? hz.start : 0, hz ? hz.scale : 1, n ? hz.max : 0); }
      gl.uniform1i(p.uTipo, q.tipo === 7 ? 0 : q.tipo); gl.uniform1f(p.uAl, q.al); gl.uniform4fv(p.uPar, q.par); gl.uniformMatrix4fv(p.uM, false, q.M);
      if (q.c) { gl.uniform3fv(p.uC1, q.c[0]); gl.uniform3fv(p.uC2, q.c[1]); gl.uniform3fv(p.uC3, q.c[2]); }
      if (q.tipo === 8) this._une(p, 'uTex', this.espejo.t, 0); else if (q.tex) this._une(p, 'uTex', q.tex, 0); if (q.nrm) this._une(p, 'uNrm', q.nrm, 1);
      const pega = q.tipo === 5 || q.tipo === 9; if (pega) { gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(-2, -8); }   // vidrios a ras del marco: siempre adelante (y las letras, igual que su cartel)
      gl.drawElements(gl.TRIANGLES, q.count, gl.UNSIGNED_INT, q.start * 4); if (pega) gl.disable(gl.POLYGON_OFFSET_FILL);
    }
  }

  dibujar(k) {
    const gl = this.gl, { W, H } = this, q = this.cuadros[k], { e: E, f } = q, L = E.L, lk = L.look, c = f.cam;
    // camara
    const d = norma(resta(c.target, c.pos)); let x = norma(cruz(d, [0, 0, 1])), y = cruz(x, d);
    const ro = c.roll * Math.PI / 180, cr = Math.cos(ro), sr = Math.sin(ro);
    [x, y] = [x.map((v, j) => v * cr + y[j] * sr), y.map((v, j) => v * cr - x[j] * sr)];
    const z = d.map(v => -v), e = c.pos, cerca = .3, lejos = 1500, fy = 1 / Math.tan(c.fov * Math.PI / 360), fx = fy * H / W, ox = 2 * c.sx * H / W, oy = 2 * c.sy;
    const vista = new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -punto(x, e), -punto(y, e), -punto(z, e), 1]);
    const proy = new Float32Array([fx, 0, 0, 0, 0, fy, 0, 0, ox, oy, (lejos + cerca) / (cerca - lejos), -1, 0, 0, 2 * lejos * cerca / (cerca - lejos), 0]);
    const VP = mul(proy, vista), P4 = [fx, fy, ox, oy], haySol = lk.sun.energy > 0;
    // sol
    const a = lk.sun.az * Math.PI / 180, el = lk.sun.elev * Math.PI / 180, sol = [-Math.sin(a) * Math.cos(el), Math.cos(a) * Math.cos(el), Math.sin(el)];
    const sx = norma(cruz([0, 0, 1], sol)), sy = cruz(sol, sx);
    const luz = (R, n) => { const paso = 2 * R / n, m = [c.target[0], c.target[1], 2], cx = Math.round(punto(sx, m) / paso) * paso, cy = Math.round(punto(sy, m) / paso) * paso, cz = punto(sol, m);
      return new Float32Array([sx[0] / R, sy[0] / R, -sol[0] / 200, 0, sx[1] / R, sy[1] / R, -sol[1] / 200, 0, sx[2] / R, sy[2] / R, -sol[2] / 200, 0, -cx / R, -cy / R, cz / 200, 1]); };
    const Ls = [luz(30, 4096), luz(150, 2048)], lista = this._piezas(q, e);
    // lamparas: las que hacen sombra y estan cerca de lo que se mira van primero (elegidas una vez por toma)
    const corte = f.cut || 0; if (E.corte !== corte || !E.lamp) { E.corte = corte; const t = c.target, lj = l => Math.hypot(...resta(l.p, t));
      const o = [...L.luces].sort((p, r) => lj(p) - lj(r)), con = haySol ? [] : o.filter(l => l.sombra && l.d[2] <= -.5 || l.sombra && l.tipo === 'POINT').sort((p, r) => r.w * (r.tipo === 'AREA' ? 4 : 1) / (4 + lj(r) ** 2) - p.w * (p.tipo === 'AREA' ? 4 : 1) / (4 + lj(p) ** 2)).slice(0, 4);
      E.lamp = [...con, ...o.filter(l => !con.includes(l))].slice(0, 32); E.nsom = con.length;
      E.lm = con.map(({ p }) => { const g = 1 / 3.732, n = .3, F = 60; return mul(new Float32Array([g, 0, 0, 0, 0, g, 0, 0, 0, 0, -(F + n) / (F - n), -1, 0, 0, -2 * F * n / (F - n), 0]), mover(-p[0], -p[1], -p[2])); }); }

    gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.depthMask(true);
    // 1. sombras
    let p = this.p.sombra; gl.useProgram(p.p); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.5, 2);
    const tapan = (V, sin) => { gl.uniformMatrix4fv(p.uVP, false, V); let vao = null; for (const g of lista) if (g.sombra && !(sin && g.kind === 'emit')) { if (g.vao !== vao) gl.bindVertexArray(vao = g.vao); gl.uniformMatrix4fv(p.uM, false, g.M); gl.drawElements(gl.TRIANGLES, g.count, gl.UNSIGNED_INT, g.start * 4); } };
    this.sombras.forEach((S, j) => {
      gl.bindFramebuffer(gl.FRAMEBUFFER, S.f); gl.viewport(0, 0, S.n, S.n); gl.clear(gl.DEPTH_BUFFER_BIT);
      if (haySol) tapan(Ls[j]); else if (!j) E.lm.forEach((m, i) => { gl.viewport((i & 1) * 2048, (i >> 1) * 2048, 2048, 2048); tapan(m, true); });
    });
    gl.disable(gl.POLYGON_OFFSET_FILL);
    // 2. escena
    p = this.p.escena; gl.useProgram(p.p);
    const solC = hexlin(lk.sun.color).map(v => v * lk.sun.energy / Math.PI), aj = AJUSTE[L.nombre] || {}, amb = hexlin(lk.ambient.color).map(v => v * lk.ambient.strength * (aj.amb || 1)), piso = PISO[L.nombre] || [.40, .38, .42];
    gl.uniform3fv(p.uSol, sol); gl.uniform3fv(p.uSolC, solC); gl.uniform3fv(p.uAmb, amb); gl.uniform3fv(p.uSuelo, piso.map((v, j) => v * (solC[j] * sol[2] * .75 + amb[j] * (haySol ? 1 : 1.6))));
    this._une(p, 'uS0', this.sombras[0].d, 4); gl.bindSampler(4, this.compara); this._une(p, 'uS1', this.sombras[1].d, 5); gl.bindSampler(5, this.compara); this._une(p, 'uD0', this.sombras[0].d, 6);
    gl.uniformMatrix4fv(p.uL0, false, Ls[0]); gl.uniformMatrix4fv(p.uL1, false, Ls[1]); gl.uniform1i(p.uNrm, 1); gl.uniform1i(p.uTex, 0); gl.uniform3f(p.uTinte, 1, 1, 1); gl.uniform2f(p.uPant, W, H);
    const N = E.lamp.length; gl.uniform1i(p.uNL, N); gl.uniform1i(p.uNS, E.nsom);
    if (N) { const P = new Float32Array(N * 4), D = new Float32Array(N * 4), C = new Float32Array(N * 3), kl = aj.luz || 1;
      E.lamp.forEach((l, i) => { const ar = l.tipo === 'AREA', w = l.w / (Math.PI ** 2 * (ar ? 1 : 4)) * kl; P.set([...l.p, ar ? l.area / Math.PI : l.r ** 2 + .05], i * 4); D.set([...l.d, ar ? 1 : 0], i * 4); C.set(l.c.map(v => v * w), i * 3); });
      gl.uniform4fv(p['uLp[0]'], P); gl.uniform4fv(p['uLd[0]'], D); gl.uniform3fv(p['uLc[0]'], C); if (E.nsom) { const m = new Float32Array(16 * E.nsom); E.lm.forEach((v, i) => m.set(v, i * 16)); gl.uniformMatrix4fv(p['uLm[0]'], false, m); } }
    this.hz = lk.haze; if (this.hz) gl.uniform3fv(p.uNiebla, hexlin(this.hz.color));
    const escena = (dest, V, ojo, ejes, corta, piezas) => {
      gl.bindFramebuffer(gl.FRAMEBUFFER, dest); gl.viewport(0, 0, W, H); gl.depthMask(true); gl.depthFunc(gl.LESS); gl.disable(gl.BLEND); gl.clear(gl.DEPTH_BUFFER_BIT | gl.COLOR_BUFFER_BIT);
      gl.useProgram(p.p); gl.uniformMatrix4fv(p.uVP, false, V); gl.uniform3fv(p.uOjo, ojo); gl.uniform4fv(p.uCorte, corta); this._pinta(p, piezas, false);
      gl.depthFunc(gl.LEQUAL); gl.depthMask(false); const o = this.p.cielo; gl.useProgram(o.p); gl.bindVertexArray(this.vacio); // cielo, y despues los vidrios
      gl.uniformMatrix3fv(o.uCam, false, ejes); gl.uniform4fv(o.uProy, P4); this._une(o, 'uTex', L.cielo, 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.useProgram(p.p); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); this._pinta(p, piezas, true); gl.disable(gl.BLEND);
    };
    const esp = lista.find(g => g.tipo === 8);
    if (esp) {                                                // espejo: la misma escena vista del otro lado
      if (!esp.plano) { const { f: V, ib } = L.geo, m = [0, 0, 0]; let n = [0, 0, 0], mayor = 0; for (let i = esp.start; i < esp.start + esp.count; i += 3) { const [A, B, C] = [0, 1, 2].map(j => [...V.subarray(ib[i + j] * 7, ib[i + j] * 7 + 3)]), v = cruz(resta(B, A), resta(C, A)), l = Math.hypot(...v); if (l > mayor * 1.01 || l > mayor * .99 && punto(v, resta([0, 0, 3], A)) > 0) { mayor = l; n = norma(v); m[0] = A[0]; m[1] = A[1]; m[2] = A[2]; } }
        if (punto(n, resta([0, 0, 3], m)) < 0) n = n.map(v => -v); L.groups.find(g => g.tipo === 8).plano = esp.plano = [...n, -punto(n, m)]; }
      const [nx, ny, nz, nd] = esp.plano, lado = nx * e[0] + ny * e[1] + nz * e[2] + nd;
      if (lado > .05) { const R = new Float32Array([1 - 2 * nx * nx, -2 * nx * ny, -2 * nx * nz, 0, -2 * nx * ny, 1 - 2 * ny * ny, -2 * ny * nz, 0, -2 * nx * nz, -2 * ny * nz, 1 - 2 * nz * nz, 0, -2 * nx * nd, -2 * ny * nd, -2 * nz * nd, 1]), re = v => { const h = punto(v, [nx, ny, nz]); return v.map((w, i) => w - 2 * h * esp.plano[i]); };
        escena(this.espejo.f, mul(VP, R), e.map((v, i) => v - 2 * lado * esp.plano[i]), [...re(x), ...re(y), ...re(z)], [nx, ny, nz, nd - .03], lista.filter(g => g.tipo !== 8)); }
      gl.useProgram(p.p); this._une(p, 'uTex', L.cielo, 0);
    }
    escena(this.ms, VP, e, [...x, ...y, ...z], [0, 0, 0, 1], lista);
    gl.depthMask(true); gl.depthFunc(gl.LESS); gl.bindSampler(4, null); gl.bindSampler(5, null);
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, this.ms); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, this.hdr.f);
    gl.blitFramebuffer(0, 0, W, H, 0, 0, W, H, gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT, gl.NEAREST);
    gl.disable(gl.DEPTH_TEST);
    // destello de foto (post._flash_alpha)
    let fa = 0, fc = [1, 1, 1]; for (const x of E.flash) { const dt = (q.i / this.peli.fps - x.t) * 30; if (dt < -1e-6 || dt > (x.frames ?? 30)) continue; const v = (x.peak ?? 1) * .5 ** (dt / Math.max(.1, x.half ?? 3)); if (v > fa) { fa = v; fc = [1, 3, 5].map(i => parseInt((x.color || '#ffffff').slice(i, i + 2), 16) / 255); } }
    // 3. lente, brillo y color
    const prof = o => { this._une(o, 'uProf', this.hdr.d, 2); gl.uniform4fv(o.uProy, P4); gl.uniform2f(o.uCL, cerca, lejos); };
    this._pasada(this.p.ao, this.ao, prof);
    const D = Math.hypot(...resta(c.target, c.pos)), alto = 2 * D / fy, T = lk.dof || [[1, 0]]; let px = T[T.length - 1][1];
    if (alto >= T[0][0]) px = T[0][1]; else for (let j = 1; j < T.length; j++) if (alto >= T[j][0]) { px = T[j - 1][1] + (T[j][1] - T[j - 1][1]) * (T[j - 1][0] - alto) / (T[j - 1][0] - T[j][0]); break; }
    this._pasada(this.p.lente, this.lente, o => { prof(o); this._une(o, 'uTex', this.hdr.t, 0); this._une(o, 'uAO', this.ao.t, 1); gl.uniform3f(o.uFoco, D, px * W / 540 / 2, H); });
    let de = this.lente; this.brillo.forEach((b, j) => { this._pasada(this.p.baja, b, o => { this._une(o, 'uTex', de.t, 0); gl.uniform1f(o.uUmbral, j ? 0 : lk.bloom_threshold); }); de = b; });
    gl.enable(gl.BLEND); gl.blendColor(0, 0, 0, .55); gl.blendFunc(gl.CONSTANT_ALPHA, gl.ONE_MINUS_CONSTANT_ALPHA);
    for (let j = this.brillo.length - 1; j > 0; j--) this._pasada(this.p.sube, this.brillo[j - 1], o => this._une(o, 'uTex', this.brillo[j].t, 0));
    gl.disable(gl.BLEND);
    this._pasada(this.p.color, this.color, o => { this._une(o, 'uTex', this.lente.t, 0); this._une(o, 'uBrillo', this.brillo[0].t, 1); gl.uniform4f(o.uP, lk.bloom, lk.sat, lk.contrast, lk.exposure); gl.uniform3fv(o.uLift, lk.lift || [0, 0, 0]); gl.uniform4f(o.uFlash, ...fc, fa >= .02 ? Math.min(1, fa) : 0); });
    const sg = .022 * W / 4;
    this._pasada(this.p.gauss, this.g1, o => { this._une(o, 'uTex', this.color.t, 0); gl.uniform1i(o.uLuz, 1); gl.uniform3f(o.uDir, 4 * sg / 4, 0, 4); });
    this._pasada(this.p.gauss, this.g2, o => { this._une(o, 'uTex', this.g1.t, 0); gl.uniform1i(o.uLuz, 0); gl.uniform3f(o.uDir, 0, sg / 4, 4); });
    this._pasada(this.p.vivo, null, o => { this._une(o, 'uTex', this.color.t, 0); this._une(o, 'uBlur', this.g2.t, 1); });
  }
}

// una palabra por vez, un poco abajo del medio (igual que bounce/tools/post.py, estilo "word")
// la marca de agua: arriba al centro, donde YouTube y TikTok no ponen botones
export function marca(ctx, W, H) {
  const px = 27 / 540 * W; ctx.save(); ctx.font = `600 ${px}px Fredoka`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.globalAlpha = .85;
  ctx.lineWidth = px * .2; ctx.strokeStyle = 'rgba(0,0,0,.7)'; ctx.strokeText('townclips.github.io', W / 2, .115 * H); ctx.fillStyle = '#fff'; ctx.fillText('townclips.github.io', W / 2, .115 * H); ctx.restore();
}
export function subtitulo(ctx, W, H, caps, t, fps) {
  const q = caps.find(c => c[0] <= t + 1e-6 && t + 1e-6 < c[1]); if (!q) return;
  const n = (t - q[0]) * 30, e = n < 3 ? .78 + .22 * (1 - (1 - Math.max(0, n / 3)) ** 2) : 1;
  ctx.save(); ctx.font = '700 100px Fredoka'; const h = ctx.measureText('H').actualBoundingBoxAscent;
  ctx.font = `700 ${100 * 34 / 540 * W * e / h}px Fredoka`; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
  const sw = 5 / 540 * W * e, y = .61 * H; ctx.lineWidth = sw * 2;
  ctx.shadowColor = 'rgba(0,0,0,.43)'; ctx.shadowBlur = sw * 2.2; ctx.shadowOffsetX = sw * .5; ctx.shadowOffsetY = sw * 1.2; ctx.strokeStyle = '#000'; ctx.strokeText(q[2], W / 2, y);
  ctx.shadowColor = 'transparent'; ctx.fillStyle = '#fff'; ctx.fillText(q[2], W / 2, y); ctx.restore();
}
