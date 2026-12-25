import { a as Je, b as ts } from "./print-layout.js";
import {
  A as be,
  B as hs,
  C as ls,
  D as Mt,
  E as mt,
  F as bt,
  G as cs,
  H as us,
  I as De,
  J as Bt,
  K as fs,
  L as We,
  M as qt,
  N as ps,
  O as ms,
  P as Zt,
  Q as ds,
  R as ws,
  S as vs,
  T as Be,
  U as xs,
  V as ys,
  X as gs,
  a as qe,
  b as Le,
  c as Nt,
  d as es,
  e as xe,
  f as Ot,
  g as Vt,
  h as Ie,
  i as ye,
  j as oe,
  k as _t,
  l as Xt,
  m as ss,
  n as is,
  o as as,
  p as ns,
  q as Qt,
  r as Yt,
  s as J,
  t as os,
  u as je,
  v as Wt,
  w as Et,
  x as $t,
  y as rs,
  z as ge,
} from "./three.module.js";
import { a as ve, c as Ze } from "./image-codec.js";
import { a as Ge, b as bs, c as Es, d as Ms } from "./pixel-buffer.js";
import "./cjs-interop.js";
var Ts = ["front", "back", "right", "left"],
  ks = {},
  Lt = {},
  Vs = (c) => xs[c]().then(ys),
  kt,
  _s = (c) =>
    new Promise((t, e) => {
      if (kt === void 0)
        try {
          ((kt = new Worker(new URL("unpack.js", document.baseURI), { type: "module" })),
            (kt.onmessage = ({ data: i }) => {
              if (i.t) return Lt[i.k]?.tree?.(i.t);
              i.o ? Lt[i.k]?.ok(i.o) : Lt[i.k]?.no(i.e);
            }),
            (kt.onerror = () => {
              kt = null;
              for (let i in Lt) Lt[i].no("helper");
            }));
        } catch {
          kt = null;
        }
      if (!kt) return e("helper");
      ((Lt[c] = { ok: t, no: e }), kt.postMessage(c));
    }),
  Rs = (c) =>
    (ks[c] ||= ts(c)
      .then(() => _s(c))
      .catch(() => Vs(c))
      .then((t) => {
        let e = new Ue(t);
        return (Lt[c] && (Lt[c].tree = (i) => (e.tree = i)), e);
      })
      .catch((t) => {
        throw (delete ks[c], t);
      })),
  Ue = class {
    constructor({ m: t, a: e, P: i, L: s, U: a, N: n, lo: r, hi: f, J: u, weave: h }) {
      ((this.weave = h),
        Object.assign(this, {
          kind: t.kind,
          half: t.half,
          size: t.size,
          center: t.center,
          chest: t.kind === "hoodie" ? [t.chest[0], t.chest[1] - 7] : t.chest,
          spine: t.spine,
          box: Ts.map((M) => t.box[M]),
          P: i,
          L: s,
          U: a,
          N: n,
          I: e.ix,
          lo: r,
          hi: f,
          bins: {},
        }));
      let m = (M, k, d) => new Mt(e[M], k, d),
        w = new $t(new J(), 2),
        v = (this.geo = new mt());
      (v.setAttribute("pos4", m("pos", 4, !0)),
        v.setAttribute("normal", m("nor", 4, !0)),
        v.setAttribute("flat2", m("uv", 2, !1)),
        v.setAttribute("ao", m("ao", 2, !0)));
      let x = new fs(e.ln, 6);
      if (
        (v.setAttribute("l1", new We(x, 4, 0)),
        v.setAttribute("l2", new We(x, 2, 4)),
        v.setIndex(m("ix", 1)),
        (v.boundingSphere = w),
        e.kp)
      ) {
        let M = (this.kit = new mt());
        (M.setAttribute("pos4", m("kp", 4, !0)),
          M.setAttribute("normal", m("kn", 4, !0)),
          M.setIndex(m("kx", 1)),
          (M.boundingSphere = w));
      }
      let b = (this.rim = new mt());
      for (let M in v.attributes) b.setAttribute(M, v.attributes[M]);
      (b.setIndex(new Mt(u, 1)), (b.boundingSphere = w));
    }
    warm() {
      (this.tree || !kt) && this.bvh;
    }
    get bvh() {
      if (!this._b) {
        let t = new mt();
        (t.setAttribute("position", new Mt(this.P, 3)),
          t.setIndex(new Mt(this.I.slice(), 1)),
          (this._g = t),
          (this._b = this.tree
            ? Be.deserialize(this.tree, t, { setIndex: !1 })
            : new Be(t, { indirect: !0 })));
      }
      return this._b;
    }
    hit(t) {
      let e = this.bvh.raycastFirst(t, Nt);
      if (!e) return null;
      let i = e.faceIndex * 3,
        s = this.I[i],
        a = this.I[i + 1],
        n = this.I[i + 2],
        r = this.L[s],
        [f, u, h] = this.bary3(s, a, n, e.point),
        m = this.U;
      return {
        side: r,
        p: e.point,
        u: m[s * 2] * f + m[a * 2] * u + m[n * 2] * h,
        v: m[s * 2 + 1] * f + m[a * 2 + 1] * u + m[n * 2 + 1] * h,
        back: e.face.normal.dot(t.direction) > 0,
      };
    }
    bary3(t, e, i, s) {
      let a = this.P,
        n = (f) => new J(a[f * 3], a[f * 3 + 1], a[f * 3 + 2]),
        r = new J();
      return (hs.getBarycoord(s, n(t), n(e), n(i), r), [r.x, r.y, r.z]);
    }
    bin(t) {
      if (this.bins[t]) return this.bins[t];
      let [e, i, s, a] = this.box[t],
        n = 1.5,
        r = Math.ceil((s - e) / n) + 1,
        f = Math.ceil((a - i) / n) + 1,
        u = Array.from({ length: r * f }, () => []),
        { I: h, U: m, L: w } = this;
      for (let v = 0; v < h.length; v += 3) {
        if (w[h[v]] !== t) continue;
        let x = 1e9,
          b = 1e9,
          M = -1e9,
          k = -1e9;
        for (let d = 0; d < 3; d++) {
          let E = m[h[v + d] * 2],
            S = m[h[v + d] * 2 + 1];
          ((x = Math.min(x, E)), (M = Math.max(M, E)), (b = Math.min(b, S)), (k = Math.max(k, S)));
        }
        for (let d = ((b - i) / n) | 0; d <= (((k - i) / n) | 0); d++)
          for (let E = ((x - e) / n) | 0; E <= (((M - e) / n) | 0); E++) u[d * r + E]?.push(v);
      }
      return (this.bins[t] = { B: u, w: r, h: f, s: n, x0: e, y0: i });
    }
    at(t, e, i, s = {}) {
      let a = this.bin(t),
        { I: n, U: r, P: f, N: u } = this,
        h = Math.floor((e - a.x0) / a.s),
        m = Math.floor((i - a.y0) / a.s),
        w = 1e9,
        v = -1,
        x,
        b = (k) => {
          let d = n[k],
            E = n[k + 1],
            S = n[k + 2],
            P = r[d * 2],
            R = r[d * 2 + 1],
            C = r[E * 2],
            D = r[E * 2 + 1],
            A = r[S * 2],
            _ = r[S * 2 + 1],
            $ = (D - _) * (P - A) + (A - C) * (R - _);
          if (Math.abs($) < 1e-9) return;
          let G = ((D - _) * (e - A) + (A - C) * (i - _)) / $,
            U = ((_ - R) * (e - A) + (P - A) * (i - _)) / $,
            W = 1 - G - U;
          if (G >= -1e-4 && U >= -1e-4 && W >= -1e-4) {
            ((w = -1), (v = k), (x = [G, U, W]));
            return;
          }
          let X = (P + C + A) / 3 - e,
            st = (R + D + _) / 3 - i,
            K = X * X + st * st;
          K < w && ((w = K), (v = k), (x = [G, U, W]));
        };
      for (let k = 0; k < 60 && w >= 0 && !(v >= 0 && k * a.s > Math.sqrt(w) + 3); k++)
        for (let d = m - k; d <= m + k && w >= 0; d++) {
          if (d < 0 || d >= a.h) continue;
          let E = Math.abs(d - m) === k ? 1 : 2 * k || 1;
          for (let S = h - k; S <= h + k && w >= 0; S += E)
            if (S >= 0 && S < a.w) {
              for (let P of a.B[d * a.w + S]) if ((b(P), w < 0)) break;
            }
        }
      if (((s.p ||= new J()), (s.n ||= new J()), (s.in = w < 0), v < 0)) return s;
      let M = null;
      if (!s.in) {
        let k = x.map((E) => Math.max(0, E)),
          d = k[0] + k[1] + k[2] || 1;
        ((x = k.map((E) => E / d)), (M = [e, i]));
        for (let E = 0; E < 3; E++)
          ((M[0] -= r[n[v + E] * 2] * x[E]), (M[1] -= r[n[v + E] * 2 + 1] * x[E]));
      }
      (s.p.set(0, 0, 0), s.n.set(0, 0, 0));
      for (let k = 0; k < 3; k++) {
        let d = n[v + k] * 3,
          E = x[k],
          S = Math.max(0, Math.min(1, E));
        ((s.p.x += f[d] * E),
          (s.p.y += f[d + 1] * E),
          (s.p.z += f[d + 2] * E),
          (s.n.x += u[d] * S),
          (s.n.y += u[d + 1] * S),
          (s.n.z += u[d + 2] * S));
      }
      if ((s.n.normalize(), M)) {
        let [k, d, E] = [n[v], n[v + 1], n[v + 2]],
          S = r[d * 2] - r[k * 2],
          P = r[d * 2 + 1] - r[k * 2 + 1],
          R = r[E * 2] - r[k * 2],
          C = r[E * 2 + 1] - r[k * 2 + 1],
          D = S * C - R * P || 1e-9,
          A = [0, 1, 2].map((W) => f[d * 3 + W] - f[k * 3 + W]),
          _ = [0, 1, 2].map((W) => f[E * 3 + W] - f[k * 3 + W]),
          $ = (W, X) => {
            let st = A.map((q, Y) => (q * W + _[Y] * X) / D),
              K = Math.hypot(...st) || 1;
            return st.map((q) => q / K);
          },
          G = $(C, -P),
          U = $(-R, S);
        ((s.p.x += G[0] * M[0] + U[0] * M[1]),
          (s.p.y += G[1] * M[0] + U[1] * M[1]),
          (s.p.z += G[2] * M[0] + U[2] * M[1]));
      }
      return s;
    }
  };
var Ke = {};
function Hs(c, t) {
  if (Ke[c]) return Ke[c];
  let { o: e, S: i, cm: s } = t || gs(c),
    a = new qt(e, i, i);
  return (
    (a.wrapS = a.wrapT = ye),
    (a.magFilter = _t),
    (a.minFilter = Xt),
    (a.generateMipmaps = !0),
    (a.anisotropy = 8),
    (a.needsUpdate = !0),
    (Ke[c] = { map: a, cm: s })
  );
}
var Ps = `
in vec2 flat2,ao; in vec4 l1; in vec2 l2;
uniform float uHalf; uniform mat4 uShadowM; uniform vec3 uLightDir;
out vec3 vP,vN,vW; out vec2 vU,vA,vX; out vec4 vL,vS; flat out int vLab;
void main(){ vLab=int(position4.w*32767.+.5); vP=position4.xyz*uHalf; vN=normal; vU=flat2/250.; vA=ao; vL=l1/vec4(5000.,100.,5000.,100.); vX=l2/vec2(5000.,100.);
  vec4 w=modelMatrix*vec4(vP,1.); vW=w.xyz; vec3 wn=mat3(modelMatrix)*normal; vS=uShadowM*vec4(w.xyz+wn*.5,1.); gl_Position=projectionMatrix*viewMatrix*w; }`
    .replace(/position4/g, "pos4")
    .replace(
      "in vec2 flat2",
      "in vec4 pos4; in vec3 normal; uniform mat4 modelMatrix,viewMatrix,projectionMatrix; in vec2 flat2",
    ),
  Ee = `
uniform mediump sampler2DShadow uShadow; uniform vec3 uKey,uEye; uniform float uShadowOn;
const vec2 PD[8]=vec2[8](vec2(-.33,-.94),vec2(.94,-.33),vec2(-.94,.33),vec2(.33,.94),vec2(-.45,-.22),vec2(.22,-.45),vec2(-.22,.45),vec2(.45,.22));
float shadow(vec4 s){ if(uShadowOn<.5) return 1.; float a=0.; vec3 q=s.xyz; if(q.x<0.||q.y<0.||q.x>1.||q.y>1.) return 1.; 
#ifdef LITE
  for(int i=4;i<7;i++) a+=texture(uShadow,vec3(q.xy+PD[i]*.0062,q.z)); return a/3.;
#else
  for(int i=0;i<8;i++) a+=texture(uShadow,vec3(q.xy+PD[i]*.0052,q.z)); return a*.125;
#endif
}
// a quiet photo studio: big box above left, fill on the right, light floor
vec3 room(vec3 n){ float u=n.y*.5+.5; vec3 a=mix(vec3(.200,.202,.212),vec3(.420,.425,.440),smoothstep(0.,1.,u)); a+=vec3(.150,.152,.160)*max(0.,dot(n,normalize(vec3(.90,.05,.42)))); return a; }
float box(vec3 r,vec3 d,float w){ return smoothstep(w,1.,dot(r,d)); }
vec3 toS(vec3 c){ return mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c)); }
vec3 toL(vec3 c){ return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c)); }
vec3 fin(vec3 c){ c*=1.09; vec3 k=max(c-.68,0.); return toS(min(c,.68)+k/(1.+k*2.3)); }`,
  Ss = `
uniform float uRaw; uniform vec4 uWake; const vec3 RAW=vec3(.78,.765,.735);
// uWake: the hem, the height of one row, how many rows are done, half the width
float since(vec3 p){ float r=(p.y-uWake.x)/uWake.y,n=floor(r),f=clamp(p.x/uWake.w*.5+.5,0.,1.); return uWake.z-(n+(mod(n,2.)<.5?f:1.-f)); }
vec2 stitch(vec2 u){ return vec2(floor(u.x/.62),floor(u.y/.50+abs(fract(u.x/.62)-.5)*1.5)); }
float wake(vec3 p,vec2 u){ vec2 c=stitch(u); float r=fract(sin(dot(c,vec2(12.989,78.233)))*43758.545); return max(1.-uRaw,step(.012+r*.055,since(p))); }`,
  zs = `precision highp float; precision highp int; 
in vec3 vP,vN,vW; in vec2 vU,vA,vX; in vec4 vL,vS; flat in int vLab; out vec4 frag;
uniform vec3 uBase,uSleeve,uTrim,uInk[3]; uniform int uKind; uniform float uGloss,uFuzz;
uniform sampler2D uFab,uPat; uniform float uFabCm,uPatCm,uPatOn,uPatFade,uLow; uniform vec2 uPatAt[4];
uniform sampler2D uArt0,uArt1,uArt2,uArt3,uSew0,uSew1,uSew2,uSew3; uniform vec4 uBox[4],uArtBox[4]; uniform ivec4 uHas; uniform float uSewn,uDye,uDyeW;
uniform mat3 uTurn; uniform float uAlpha;
${Ee}
${Ss}
#define FRONT 0
#define BACK 1
#define NECK 4
#define HEM 5
#define CR 6
#define CL 7
#define INS 8
vec4 art(int s,vec2 q,vec2 a,vec2 b){ return s==0?textureGrad(uArt0,q,a,b):s==1?textureGrad(uArt1,q,a,b):s==2?textureGrad(uArt2,q,a,b):textureGrad(uArt3,q,a,b); }
vec4 sew(int s,vec2 q){ return s==0?textureLod(uSew0,q,0.):s==1?textureLod(uSew1,q,0.):s==2?textureLod(uSew2,q,0.):textureLod(uSew3,q,0.); }
vec3 dx,dy,c1,c2; float idet;
vec3 grad(float a,float b){ return (a*c1+b*c2)*idet; }        // slope of any value, along the cloth
float px;
float gate(float p){ return clamp((p/px-2.4)/2.6,0.,1.); }          // fine detail fades before it can shimmer
void dash(float d,vec3 gd,float s,float at,inout vec3 H,inout float dk,inout float th,vec3 T,inout vec3 aniso){   // one row of stitches
#ifdef LITE
  float x0=(d-at)/.075; dk*=1.-.30*exp(-x0*x0*.35);
#else
  float w=.075,x=(d-at)/w,g=gate(.30); float m=exp(-x*x*.35); dk*=1.-.16*m; if(abs(x)<1.6&&g>0.){ float f=fract(s/.36),e=smoothstep(.02,.12,f)*smoothstep(.98,.86,f),r=max(0.,1.-x*x); H+=gd*(-x*1.4*e*step(abs(x),1.))*g; dk*=1.-.45*g*(1.-e*smoothstep(1.5,.7,abs(x))); th=max(th,e*smoothstep(1.1,.8,abs(x))*g); }
#endif
}
void main(){
  bool front=gl_FrontFacing; int lab=vLab; vec3 n0=normalize(vN);
  dx=dFdx(vP); dy=dFdy(vP); vec3 fn=n0; c1=cross(dy,fn); c2=cross(fn,dx); float det=dot(dx,c1); idet=sign(det)/max(abs(det),1e-9); px=max(length(dx),length(dy));
  vec3 gu=grad(dFdx(vU.x),dFdy(vU.x)),gv=grad(dFdx(vU.y),dFdy(vU.y)),gd=grad(dFdx(vL.x),dFdy(vL.x)),gh=grad(dFdx(vL.z),dFdy(vL.z)),gx=grad(dFdx(vX.x),dFdy(vX.x));
  float dG=vL.x,sG=vL.y,dH=vL.z,sH=vL.w; vec3 H=vec3(0.); float dk=1.,th=0.; vec3 an=vec3(0.);
  bool rib=((uKind==0||uKind==4)&&lab==NECK)||((uKind==1||uKind==3||uKind==4)&&(lab==HEM||lab==CR||lab==CL))||(uKind==3&&lab==NECK), trim=rib||(uKind==2&&(lab==NECK||lab==CR||lab==CL)),slv=lab==2||lab==3;
  bool plain=rib; if(!front){ rib=false; }
  // ---- colour of the cloth
  vec3 alb=trim?uTrim:slv?uSleeve:uBase; vec4 fab=texture(uFab,vU/uFabCm); float ink=0.;
  int side=lab<4?lab:0; vec2 pu=vU-(lab<4?uPatAt[lab]:vec2(0.));
  if(uPatOn>.5&&!plain&&lab!=INS){ vec2 pa=dFdx(pu),pb=dFdy(pu); if(lab==NECK&&(uKind==1||uKind==2)){ // the collar and the hood are wrapped round the neck. the collar joins at its opening; the hood takes a whole number of tiles, so it has no join
    float R=uKind==1?max(1.,floor(72.26/uPatCm+.5))*uPatCm/6.2832:7.6,r2=max(dot(vP.xz,vP.xz),4.); pu=vec2((uKind==1?atan(vP.x,vP.z):atan(-vP.x,-vP.z))*R,vP.y); pa=vec2((vP.z*dx.x-vP.x*dx.z)/r2*R,dx.y); pb=vec2((vP.z*dy.x-vP.x*dy.z)/r2*R,dy.y);
      if(uPatFade>3.5&&uKind==1) pu=vec2(abs(atan(vP.x,-vP.z))*11.5,vP.y-uPatAt[0].y); }                                                          // a spiral folds round the hood, the same on both halves
    vec2 pq=pu/uPatCm+.5; float in1=1.; if(uPatFade>2.5){ if(lab<4) in1=step(max(abs(pq.x-.5),abs(pq.y-.5)),.5); else if(uPatFade<3.5) in1=0.; } else if(uPatFade>0.){ // a fade runs once, from the hem up, and never starts again
      if(uPatFade<1.5||lab>3){ pq.y=(vP.y-uLow)/uPatCm; pa.y=dx.y; pb.y=dy.y; } else pq.y=(vU.y-uBox[lab].y)/uPatCm; pq.y=clamp(pq.y+.02,.02,.98); }
    vec4 m=textureGrad(uPat,pq,pa/uPatCm,pb/uPatCm)*in1; float on=1.; if(uDyeW>0.){ float y=(uDye-(vP.y+sin(vP.x*.35+vP.z*.2)*1.2+fab.a*2.))/uDyeW; on=smoothstep(0.,1.,y); } vec3 c=alb*(1.-m.r-m.g-m.b)+uInk[0]*m.r+uInk[1]*m.g+uInk[2]*m.b; alb=mix(alb,max(c,0.),on*uPatOn); }
  // ---- slope of the cloth: weave, ribs, seams, stitches
  float fine=gate(uFabCm/(uKind==0?16.:uKind==1?16.:20.));
  if(front&&!rib&&lab!=INS){ vec2 t=(fab.rg*255.-128.)/127.; H+=(gu*t.x+gv*t.y)*mix(.55,.9,uFuzz)*fine; dk*=mix(1.,.86+.2*fab.b,fine); }
  if(uRaw>0.){ float w=wake(vP,vU),ag=since(vP); alb=mix(RAW,alb,w); float am=w*exp(-max(ag,0.)*.62)*uRaw*(front?1.:0.); if(am>.01){ // the fresh stitches: a row of small v's, raised, with a shine along the yarn
    float a=fract(vU.x/.62)-.5,q=fract(vU.y/.50+abs(a)*1.5),c=cos(3.14159*q),g=gate(.5)*am; H+=(gv*2.+gu*sign(a)*2.4)*c*.42*g; dk*=mix(1.,.50+.62*sin(3.14159*q)*smoothstep(0.,.10,abs(a))*smoothstep(.5,.40,abs(a)),g); } dk*=1.-.34*exp(-abs(ag-.02)*26.)*uRaw; }
  alb*=1.+(fab.a-.5)*.045;
  if(rib){ float p=uKind==0||uKind==4?.32:.50,f=fract(vU.x/p),g=gate(p); H+=gu*(-sin(6.2832*f)*.85)*g; dk*=1.-.34*g*smoothstep(-.1,-1.,cos(6.2832*f)); dk*=1.-.05*(1.-g); }
  if(lab!=INS){ float w=max(.09,px*.6),g=exp(-dG*dG/(w*w)); dk*=1.-.50*g*min(1.,.13/w+.25); H+=gd*(-1.5*dG/.22*exp(-dG*dG/(.22*.22)))*.55*gate(.4);
    float pk=exp(-dG*.9)*(1.-exp(-dG*6.)); H+=gd*(sin(sG*3.1)*.5+sin(sG*7.3+1.)*.3)*pk*.13;                                                       // the cloth puckers along a seam
    if(front){
      if(uKind==0||uKind==4){ if(lab==NECK) dash(dG,gd,sG,.0,H,dk,th,gu,an); dash(dH,gh,sH,1.9,H,dk,th,gu,an); dash(dH,gh,sH,2.45,H,dk,th,gu,an); float hl=exp(-pow((dH-2.6)/.10,2.)); if(dH<5.5){ dk*=1.-.10*hl; H+=gh*(-(dH-2.6)/.10*hl)*.25; } }
      if(uKind==1&&!rib){ dash(dG,gd,sG,.35,H,dk,th,gu,an); dash(dG,gd,sG,.95,H,dk,th,gu,an); }
      if(uKind==2){ if(lab==NECK||lab==CR||lab==CL) dash(dG,gd,sG,.55,H,dk,th,gu,an); else dash(vX.x,gx,vX.y,.8,H,dk,th,gu,an); dash(dH,gh,sH,.7,H,dk,th,gu,an); if(lab==FRONT&&vP.z>0.){ float q=vP.x-.35; vec3 gq=grad(dx.x,dy.x)*sign(q); dash(abs(q),gq,vP.y,1.55,H,dk,th,gu,an); } }
      if(uKind==3&&!rib) dash(dG,gd,sG,.55,H,dk,th,gu,an);
    } }
  // ---- stickers
  vec4 A=vec4(0.); vec3 T3=vec3(0.); float emb=0.,lift=0.;
  if(front&&lab<4&&uHas[lab]>0){ vec4 b=uArtBox[lab]; vec2 z=1./(b.zw-b.xy),q=(vU-b.xy)*z,a=dFdx(vU)*z,c=dFdy(vU)*z; if(q.x>-.3&&q.x<1.3&&q.y>-.3&&q.y<1.3) A=art(lab,q,a,c);
#ifdef LITE
    vec3 ga=grad(dFdx(A.a),dFdy(A.a)); H=mix(H,H*.18,A.a)-ga*.16;
#else
    vec2 e=vec2(.10)*z; float ax=art(lab,q+vec2(e.x,0.),a,c).a-art(lab,q-vec2(e.x,0.),a,c).a,ay=art(lab,q+vec2(0.,e.y),a,c).a-art(lab,q-vec2(0.,e.y),a,c).a; 
    float near=art(lab,q+vec2(-.16,.22)*z,a*2.+vec2(.16*z.x,0.),c*2.+vec2(0.,.16*z.y)).a; dk*=1.-.30*near*(1.-A.a);                                 // it sits on the cloth and shades it
    H=mix(H,H*.18,A.a); H-=-(gu*ax+gv*ay)*-.95*mix(.45,1.,uSewn);
#endif
    if(uSewn>0.&&A.a>.01){ vec4 s=sew(lab,q); float an0=s.r*3.14159265; vec2 d=vec2(cos(an0),sin(an0)),pq=vec2(-d.y,d.x); float w=THREADW,t=dot(vU,pq)/w+s.g,l=dot(vU,d); float f=fract(t)*2.-1.,row=floor(t),g=clamp((w/px-1.7)/1.9,0.,1.)*uSewn; float sg=fract(l/1.05+fract(row*.37)+s.b*3.); float tip=smoothstep(.0,.07,sg)*smoothstep(1.,.93,sg);
      vec3 across=gu*pq.x+gv*pq.y; H+=across*(f*1.15)*g*A.a; dk*=mix(1.,(.62+.42*sqrt(max(0.,1.-f*f)))*mix(.80,1.,tip),g*A.a); T3=normalize(gu*d.x+gv*d.y+1e-6); emb=A.a*uSewn; } }
  vec3 n=normalize(n0-H*(front?1.:0.)); if(!front) n=-n0;
  mat3 R=mat3(1.);
  frag=vec4(0.); 
  // ---- to the room
  vec3 X=normalize(cross(dFdx(vW),dFdy(vW))); 
  vec3 wx=dFdx(vW),wy=dFdy(vW); 
  // the garment only turns, so its own axes carry the slope into the room
  n=normalize(uTurn*n); vec3 ng=normalize(uTurn*(front?n0:-n0)); T3=uTurn*T3;
  vec3 v=normalize(uEye-vW); float nv=clamp(dot(n,v),0.,1.);
  vec3 C=alb; float sa=A.a; if(sa>0.) C=mix(C,toL(clamp(A.rgb/max(sa,1e-3),0.,1.)),sa); if(th>0.&&sa<.5) C=mix(C,C*1.16+.02,th*.7);
  float occ=front?vA.x:vA.y; occ=mix(occ,1.,.05); float nl=dot(n,uKey),sh=shadow(vS); float ndg=dot(ng,uKey); sh=min(sh,smoothstep(-.12,.22,ndg)); 
  float dif=max(0.,(nl+.10)/1.10)*sh; vec3 bounce=C*.16*(1.-occ);                                                                                        // light that comes back from the cloth itself
  vec3 Li=room(n)*(occ*mix(.86,1.,occ))+vec3(.760,.750,.735)*dif*mix(.55,1.,occ)+bounce;
  vec3 c=C*Li*dk;
  vec3 h=normalize(uKey+v); float gl=uGloss*(1.-sa*.7),fr=pow(1.-nv,4.);
  c+=mix(C,vec3(.5),.35)*uFuzz*pow(1.-nv,2.6)*.34*occ*dk*(.35+.65*sh);                                                                             // soft edge of brushed cotton
  if(gl>0.){ vec3 r=reflect(-v,n); float s1=pow(max(dot(n,h),0.),26.)*sh,s2=box(r,normalize(vec3(-.55,.62,.55)),.55),s3=box(r,normalize(vec3(.92,.15,.36)),.72); c+=(mix(vec3(1.),C*2.,.35))*gl*(s1*.15+s2*.062+s3*.072)*(.6+.8*fr)*occ*dk*(1.-.55*dot(C,vec3(.33))); c+=gl*fr*.10*occ*room(n); }
  if(emb>0.){ float th1=dot(T3,h),k=pow(max(0.,1.-th1*th1),24.); float th2=dot(T3,normalize(normalize(vec3(.7,.35,.6))+v)),k2=pow(max(0.,1.-th2*th2),40.); c+=emb*dk*(C*.55+.06)*(k*.42*sh+k2*.20); }  // silk thread
  else if(sa>0.){ c+=sa*.05*pow(max(dot(ng,h),0.),30.)*sh; }
  if((uKind==0||uKind==4)&&vP.y>21.&&abs(vP.x)<13.&&(lab==INS||!front)){ float q=smoothstep(20.,31.,vP.y),e=smoothstep(21.,24.,vP.y); c=mix(front?c:c*.80,C*(room(ng)*mix(.42,.86,q)+vec3(.76,.75,.735)*max(0.,(dot(ng,uKey)+.10)/1.10)*sh*mix(.25,.75,q)),e); } else if(!front) c*=.80;
  frag=vec4(fin(c),1.)*uAlpha; }`
    .replace("THREADW", 0.21)
    .replace(/  mat3 R=mat3\(1\.\);\n  frag=vec4\(0\.\); \n/, "")
    .replace(/  vec3 X=normalize\(cross[^\n]*\n  vec3 wx[^\n]*\n/, ""),
  Oe = `precision highp float; in vec4 pos4; in vec3 normal; uniform mat4 modelMatrix,viewMatrix,projectionMatrix,uShadowM; uniform float uHalf; uniform mat3 uTurn; out vec3 vN,vW,vP; out vec4 vS; flat out int vC;
void main(){ vC=int(pos4.w*32767.+.5); vP=pos4.xyz*uHalf; vec4 w=modelMatrix*vec4(vP,1.); vN=uTurn*normal; vW=w.xyz; vS=uShadowM*vec4(w.xyz+vN*.35,1.); gl_Position=projectionMatrix*viewMatrix*w; }`,
  Ve = `precision highp float; in vec3 vN,vW,vP; in vec4 vS; flat in int vC; out vec4 frag; uniform vec3 uCord,uMetal,uButton; uniform float uAlpha; uniform int uKind;
${Ee}
${Ss}
void main(){ vec3 n=normalize(vN),v=normalize(uEye-vW),h=normalize(uKey+v),r=reflect(-v,n); float sh=shadow(vS)*smoothstep(-.1,.2,dot(n,uKey)); vec3 C=vC==0?(uRaw>0.?mix(RAW,uCord,wake(vP,vP.xy)):uCord):vC==1?uMetal:vC==2?uButton:uButton*.25; vec3 c;
  if(vC==1){ float sky=.30+.75*smoothstep(-.25,.75,r.y)-.45*smoothstep(.05,.0,abs(r.y+.12)); sky+=1.1*box(r,normalize(vec3(-.55,.62,.55)),.62)+.6*box(r,normalize(vec3(.92,.15,.36)),.80); c=C*sky*(.55+.45*sh)+pow(max(dot(n,h),0.),60.)*.5*sh; }
  else { vec3 H=n; float dk=1.; if(vC==0&&uKind==1){ float t=vP.y*7.+atan(n.x,n.z)*1.6; dk=.86+.14*sin(t*3.1416); } c=C*(room(H)+vec3(.76,.75,.735)*max(0.,(dot(H,uKey)+.18)/1.18)*sh)*dk; if(vC>=2) c+=(.30*pow(max(dot(n,h),0.),70.)*sh+.14*box(r,normalize(vec3(-.55,.62,.55)),.80)); }
  frag=vec4(fin(c),1.)*uAlpha; }`,
  As =
    "precision highp float; in vec4 pos4; uniform mat4 modelMatrix,viewMatrix,projectionMatrix; uniform float uHalf; out vec3 vP; void main(){ vP=pos4.xyz*uHalf; gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(vP,1.); }",
  Fs = "precision highp float; in vec3 vP; out vec4 f; void main(){ f=vec4(1.); }";
var Xs = Qt,
  It = (c, t = new J()) => {
    let e = new ls(c);
    return t.set(e.r, e.g, e.b);
  },
  Qs = {
    tee: { id: 0, fab: "jersey", gloss: 0, fuzz: 0.55 },
    hoodie: { id: 1, fab: "fleece", gloss: 0, fuzz: 1 },
    shirt: { id: 2, fab: "poplin", gloss: 0.22, fuzz: 0.15 },
    jacket: { id: 3, fab: "nylon", gloss: 1, fuzz: 0 },
    pull: { id: 4, fab: "fleece", gloss: 0, fuzz: 0.8 },
  },
  re = new qt(new Uint8Array(4), 1, 1);
re.needsUpdate = !0;
var Cs = new J(-0.62, 0.6, 0.56).normalize(),
  Me = class {
    constructor(t, { dpr: e = 2, shadow: i = 1536 } = {}) {
      let s = { alpha: !0, premultipliedAlpha: !0, stencil: !1 },
        a =
          t.getContext("webgl2", { ...s, antialias: !0, powerPreference: "high-performance" }) ||
          t.getContext("webgl2", { ...s, antialias: !0 }) ||
          t.getContext("webgl2", { ...s, antialias: !1, powerPreference: "low-power" });
      if (!a) throw Error("no gl");
      let n = (this.r = new vs({ canvas: t, context: a, alpha: !0, premultipliedAlpha: !0 }));
      ((n.debug.checkShaderErrors = !1),
        n.setClearColor(0, 0),
        (n.autoClear = !1),
        (n.outputColorSpace = is),
        (n.info.autoReset = !1),
        (this.maxDpr = e),
        (this.scene = new Bt()),
        (this.cam = new us()),
        (this.D = 330),
        (this.cam.matrixAutoUpdate = !1),
        (this.cam.matrixWorldAutoUpdate = !1),
        (this.body = new De()),
        (this.body.rotation.order = "XYZ"),
        this.scene.add(this.body),
        (this.view = { cx: 0, cy: 0, s: 6, x: 0, y: 0 }),
        (this.yaw = 0),
        (this.pitch = 0),
        (this.w = this.h = 1));
      let r = new ms(i, i, ss);
      ((r.compareFunction = as),
        (r.minFilter = r.magFilter = _t),
        (this.sh = new Et(i, i, { depthTexture: r, generateMipmaps: !1 })),
        (this.lcam = new ds(-62, 62, 62, -62, 1, 260)),
        this.lcam.position.copy(Cs).multiplyScalar(130),
        this.lcam.lookAt(0, 0, 0),
        this.lcam.updateMatrixWorld());
      let f = new ge().set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5 - 0.0022, 0, 0, 0, 1),
        u = f.multiply(this.lcam.projectionMatrix).multiply(this.lcam.matrixWorldInverse),
        h = (b) => ({ value: b }),
        m = J;
      this.u = {
        uHalf: h(50),
        uShadowM: h(u),
        uShadow: h(r),
        uShadowOn: h(1),
        uKey: h(Cs),
        uEye: h(new m(0, 0, 330)),
        uTurn: h(new os()),
        uAlpha: h(1),
        uKind: h(0),
        uGloss: h(0),
        uFuzz: h(0),
        uBase: h(new m(1, 1, 1)),
        uSleeve: h(new m(1, 1, 1)),
        uTrim: h(new m(1, 1, 1)),
        uInk: h([new m(), new m(), new m()]),
        uFab: h(re),
        uFabCm: h(1),
        uPat: h(re),
        uPatCm: h(20),
        uPatOn: h(0),
        uPatFade: h(0),
        uLow: h(0),
        uPatAt: h([0, 1, 2, 3].map(() => new Yt())),
        uBox: h([0, 1, 2, 3].map(() => new Wt(0, 0, 1, 1))),
        uHas: h([0, 0, 0, 0]),
        uArtBox: h([0, 1, 2, 3].map(() => new Wt(0, 0, 1, 1))),
        uSewn: h(0),
        uDye: h(0),
        uDyeW: h(0),
        uRaw: h(0),
        uWake: h(new Wt()),
        uCord: h(new m(0.9, 0.9, 0.9)),
        uMetal: h(new m(0.72, 0.73, 0.75)),
        uButton: h(new m(0.9, 0.89, 0.86)),
      };
      for (let b = 0; b < 4; b++) ((this.u["uArt" + b] = h(re)), (this.u["uSew" + b] = h(re)));
      let w = (b, M, k) =>
          new Zt({ glslVersion: Xs, uniforms: this.u, vertexShader: b, fragmentShader: M, ...k }),
        v = (b) =>
          b.replace(
            "precision highp float;",
            `#define LITE
precision highp float;`,
          ),
        x = (b, M) => ({
          full: [w(b, M, { side: qe }), w(b, M, { side: Le })],
          lite: [w(b, v(M), { side: qe }), w(b, v(M), { side: Le })],
        });
      ((this.look = x(Ps, zs)),
        (this.klook = { full: w(Oe, Ve, {}), lite: w(Oe, v(Ve), {}) }),
        (this.fine = !1),
        (this.full = !1),
        (this.mat = this.look.lite[0]),
        (this.kmat = this.klook.lite),
        (this.dmat = w(As, Fs, { side: Nt })),
        (this.mesh = new bt(new mt(), this.mat)),
        (this.back = new bt(this.mesh.geometry, this.look.lite[1])),
        (this.back.frustumCulled = !1),
        (this.back.renderOrder = 0.5),
        this.body.add(this.back),
        (this.kit = new bt(new mt(), this.kmat)),
        (this.mesh.frustumCulled = this.kit.frustumCulled = !1),
        this.body.add(this.mesh, this.kit),
        (this.kit.visible = !1));
    }
    inside(t) {
      this.back.geometry = t ? this.cloth.geo : this.cloth.rim;
    }
    make(t) {
      let e = new Bt(),
        i = new De();
      e.add(i);
      for (let [s, a] of t) i.add(new bt(s, a));
      return this.r.compileAsync(e, this.cam).catch(() => {});
    }
    first() {
      let { lite: t } = this.look,
        e = this.mesh.geometry;
      return (this._f ||= this.make([
        [e, t[0]],
        [e, t[1]],
        [e, this.klook.lite],
        [e, this.dmat],
      ]));
    }
    ready() {
      if (this._r) return this._r;
      let t = this.mesh.geometry;
      return (this._r = this.make([
        [t, this.look.full[0]],
        [t, this.look.full[1]],
        [t, this.klook.full],
      ]).then(() => {
        this.full = !0;
      }));
    }
    use(t) {
      let e = t && this.full ? "full" : "lite";
      this.now !== e &&
        ((this.now = e),
        ([this.mesh.material, this.back.material] = this.look[e]),
        (this.kit.material = this.klook[e]));
    }
    async wear(t) {
      return await Rs(t);
    }
    put(t) {
      let e = Qs[t.kind],
        i = Hs(e.fab, t.weave),
        s = this.u;
      ((this.cloth = t),
        (this.mesh.geometry = t.geo),
        this.inside(!1),
        (this.lit = ""),
        (this.kit.visible = !!t.kit),
        t.kit && (this.kit.geometry = t.kit),
        (s.uHalf.value = t.half),
        (s.uLow.value = t.lo),
        (s.uKind.value = e.id),
        (s.uGloss.value = e.gloss),
        (s.uFuzz.value = e.fuzz),
        (s.uFab.value = i.map),
        (s.uFabCm.value = i.cm),
        t.box.forEach((a, n) => s.uBox.value[n].set(...a)),
        s.uPatAt.value[0].set(...t.chest),
        s.uPatAt.value[1].set(...t.spine));
      for (let a of [2, 3]) {
        let n = t.box[a];
        s.uPatAt.value[a].set((n[0] + n[2]) / 2, (n[1] + n[3]) / 2);
      }
    }
    colors({ base: t, sleeve: e, trim: i }) {
      (It(t, this.u.uBase.value), It(e || t, this.u.uSleeve.value), It(i || t, this.u.uTrim.value));
      let s = this.u.uTrim.value;
      this.u.uCord.value.copy(s);
    }
    size(t, e, i = Math.min(this.maxDpr, devicePixelRatio || 1)) {
      (this.w === t && this.h === e && this.dpr === i) ||
        ((this.w = t), (this.h = e), (this.dpr = i), this.r.setDrawingBufferSize(t, e, i));
    }
    project(t = this.view, e = this.w, i = this.h) {
      let { D: s, cam: a } = this,
        n = s * 0.12,
        r = 900,
        f = n / s / t.s;
      (a.matrix.makeTranslation(0, 0, s),
        a.matrixWorld.copy(a.matrix),
        a.matrixWorldInverse.copy(a.matrix).invert(),
        (this.u.uEye.value.z = s));
      let u = -t.cx * f + (t.x * n) / s,
        h = t.cy * f + (t.y * n) / s;
      (this.cam.projectionMatrix.makePerspective(u, u + e * f, h, h - i * f, n, r),
        this.cam.projectionMatrixInverse.copy(this.cam.projectionMatrix).invert());
    }
    pose() {
      (this.body.rotation.set(this.pitch, this.yaw, 0),
        this.body.updateMatrixWorld(!0),
        this.u.uTurn.value.setFromMatrix4(this.body.matrixWorld));
    }
    shade() {
      let { r: t } = this,
        e = this.yaw + " " + this.pitch;
      if (e === this.lit) return;
      ((this.lit = e), (this.back.visible = !1));
      let i = this.mesh.material,
        s = this.kit.material;
      ((this.mesh.material = this.kit.material = this.dmat), (this.u.uShadow.value = null));
      let a = this.scene.children.map((n) => [n, n.visible]);
      (a.forEach(([n]) => (n.visible = n === this.body)),
        t.setRenderTarget(this.sh),
        t.clear(),
        t.render(this.scene, this.lcam),
        t.setRenderTarget(null),
        a.forEach(([n, r]) => (n.visible = r)),
        (this.mesh.material = i),
        (this.kit.material = s),
        (this.back.visible = !0),
        (this.u.uShadow.value = this.sh.depthTexture));
    }
    draw() {
      (this.pose(),
        this.project(),
        this.shade(),
        this.r.setRenderTarget(null),
        this.r.clear(),
        this.r.render(this.scene, this.cam));
    }
  };
var Ys =
    "precision highp float; in vec2 position; uniform vec4 uAt,uSide; uniform vec2 uRot; out vec2 q; void main(){ q=position*.5+.5; vec2 p=position*.5*uAt.zw; p=vec2(p.x*uRot.x-p.y*uRot.y,p.x*uRot.y+p.y*uRot.x)+uAt.xy; vec2 n=(p-uSide.xy)/(uSide.zw-uSide.xy); gl_Position=vec4(n*2.-1.,0.,1.); }",
  qs = `precision highp float; in vec2 q; out vec4 o; uniform sampler2D uImg,uMap; uniform vec4 uAt; uniform vec2 uRot; uniform float uT,uA,uFlip,uAng; const float PI=3.14159265,W=${0.21}; float when(vec4 m){ return (floor(m.r*255.+.5)*256.+floor(m.g*255.+.5))/65535.; }`,
  $s =
    qs +
    "void main(){ vec2 p=vec2(uFlip>.5?1.-q.x:q.x,q.y); vec4 c=texture(uImg,p); if(uT<1.){ vec4 m=textureLod(uMap,vec2(p.x,1.-p.y),0.); float an=m.b*PI; vec2 n=vec2(sin(an),cos(an)),z=(p-.5)*uAt.zw; float k=dot(z,n)/W+m.a; z+=n*(floor(k)+.5-k)*W; z=z/uAt.zw+.5; vec4 a=textureLod(uMap,vec2(z.x,1.-z.y),0.); if(abs(a.b-m.b)>.004||a.r+a.g==0.) a=m; float t=when(a),f=fract(k)*2.-1.; t+=f*f*.004; c*=step(t,uT)*step(.00001,m.r+m.g); } o=c*uA; }",
  Zs =
    qs +
    "void main(){ vec2 p=vec2(uFlip>.5?1.-q.x:q.x,q.y); float a=texture(uImg,p).a; if(a<.35) discard; vec4 m=textureLod(uMap,vec2(p.x,1.-p.y),0.); float an=m.b*PI,w=uFlip>.5?an:-an; w=mod(w+uAng,PI); w=floor(w/PI*255.+.5)/255.*PI; vec2 n=vec2(-sin(w),cos(w)),i=vec2(uFlip>.5?-sin(an):sin(an),cos(an)); i=vec2(i.x*uRot.x-i.y*uRot.y,i.x*uRot.y+i.y*uRot.x); float g=(dot(i,n)>0.?1.:-1.)*m.a-dot(uAt.xy,n)/W; o=vec4(w/PI,fract(g),fract(m.a*7.3),1.); }",
  Te = class {
    constructor(t, e = 1536) {
      ((this.st = t),
        (this.px = e),
        (this.rt = []),
        (this.lo = []),
        (this.quick = !1),
        (this.calm = !1),
        (this.dense = 30),
        (this.sew = []),
        (this.scene = new Bt()),
        (this.cam = new cs()));
      let i = new mt();
      (i.setAttribute("position", new Mt(new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]), 2)),
        i.setIndex([0, 1, 2, 0, 2, 3]),
        (i.boundingSphere = new $t(new J(), 9)));
      let s = () => ({
          uAt: { value: new Wt() },
          uSide: { value: new Wt() },
          uRot: { value: new Yt(1, 0) },
          uImg: { value: null },
          uMap: { value: null },
          uT: { value: 1 },
          uA: { value: 1 },
          uFlip: { value: 0 },
          uAng: { value: 0 },
        }),
        a = (n, r) =>
          new Zt({
            glslVersion: Qt,
            vertexShader: Ys,
            fragmentShader: n,
            uniforms: s(),
            depthTest: !1,
            depthWrite: !1,
            transparent: !0,
            ...r,
          });
      ((this.a = a($s, {
        blending: xe,
        blendSrc: Ot,
        blendDst: Vt,
        blendSrcAlpha: Ot,
        blendDstAlpha: Vt,
      })),
        (this.e = a(Zs, { blending: es })),
        (this.q = new bt(i, this.a)),
        (this.q.frustumCulled = !1),
        this.scene.add(this.q));
    }
    area(t, e) {
      let i = this.st.cloth.box[t],
        s = 1e9,
        a = 1e9,
        n = -1e9,
        r = -1e9;
      for (let x of e) {
        let [b, M] = this.where(x),
          k = Math.abs(Math.cos(x.r)),
          d = Math.abs(Math.sin(x.r)),
          E = Math.max(1, x.pop ?? 1),
          S = (x.w * E) / 2,
          P = (x.w * x.asp * E) / 2,
          R = S * k + P * d + 0.5,
          C = S * d + P * k + 0.5;
        ((s = Math.min(s, b - R)),
          (n = Math.max(n, b + R)),
          (a = Math.min(a, M - C)),
          (r = Math.max(r, M + C)));
      }
      ((s = Math.max(s, i[0])),
        (a = Math.max(a, i[1])),
        (n = Math.min(n, i[2])),
        (r = Math.min(r, i[3])));
      let f = Math.max(1, n - s),
        u = Math.max(1, r - a),
        h = this.calm ? 16 : 128,
        m = Math.min(
          this.calm ? this.dense : this.quick ? 13 : 20,
          (this.calm ? this.px : this.px * 0.6) / Math.max(f, u),
        ),
        w = Math.ceil((f * m) / h) * h,
        v = Math.ceil((u * m) / h) * h;
      return { W: w, H: v, b: [s, a, s + w / m, a + v / m] };
    }
    sheet(t, e, { W: i, H: s }) {
      let a = e ? this.sew : this.calm ? this.rt : this.lo;
      this.calm && this.lo[t] && (this.lo[t].dispose(), (this.lo[t] = null));
      let n = i + "x" + s;
      if (a[t]?.k === n) return a[t];
      a[t]?.dispose();
      let r = (a[t] = new Et(i, s, {
        depthBuffer: !1,
        generateMipmaps: !e,
        minFilter: e ? oe : Xt,
        magFilter: e ? oe : _t,
        anisotropy: e ? 1 : 4,
      }));
      return ((r.k = n), r);
    }
    draw(t, e = [0, 1, 2, 3], i = !1) {
      let { st: s } = this,
        a = s.r,
        n = s.cloth;
      for (let r of e) {
        let f = t.filter((m) => m.side === r && m.tex);
        if (!(s.u.uHas.value[r] = f.length)) {
          this.drop(r);
          continue;
        }
        let h = this.area(r, f);
        s.u.uArtBox.value[r].set(...h.b);
        for (let m of i ? [0, 1] : [0]) {
          let w = this.sheet(r, m, h),
            v = m ? this.e : this.a,
            x = v.uniforms;
          ((this.q.material = v), a.setRenderTarget(w), a.clear(), x.uSide.value.set(...h.b));
          let b = !m,
            M = f.length - 1;
          w.texture.generateMipmaps = !1;
          for (let [k, d] of f.entries()) {
            if (m && !d.map) continue;
            b && k === M && (w.texture.generateMipmaps = !0);
            let [E, S] = this.where(d);
            (x.uAt.value.set(E, S, d.w * (d.pop ?? 1), d.w * d.asp * (d.pop ?? 1)),
              x.uRot.value.set(Math.cos(d.r), Math.sin(d.r)),
              (x.uAng.value = d.r),
              (x.uImg.value = d.tex),
              (x.uMap.value = d.map || d.tex),
              (x.uT.value = d.map ? (d.t ?? 1) : (d.t ?? 1) > 0 ? 1 : 0),
              (x.uA.value = (d.t === 0 ? 0 : 1) * (d.a ?? 1)),
              (x.uFlip.value = d.flip ? 1 : 0),
              a.render(this.scene, this.cam));
          }
          s.u[(m ? "uSew" : "uArt") + r].value = w.texture;
        }
      }
      a.setRenderTarget(null);
    }
    anchor(t) {
      let e = this.st.cloth,
        i = e.box[t];
      return t === 0 ? e.chest : t === 1 ? e.spine : [(i[0] + i[2]) / 2, (i[1] + i[3]) / 2];
    }
    where(t) {
      let e = this.anchor(t.side),
        i = this.st.cloth.box[t.side],
        s = Math.min(3, t.w * 0.3),
        a = (n, r, f) => Math.max(r, Math.min(f, n));
      return [a(e[0] + t.x, i[0] + s, i[2] - s), a(e[1] + t.y, i[1] + s, i[3] - s)];
    }
    unsew() {
      (this.sew.forEach((t, e) => {
        (t?.dispose(), (this.st.u["uSew" + e].value = ke));
      }),
        (this.sew = []));
    }
    drop(t) {
      for (let e of [this.rt, this.lo, this.sew]) e[t] && (e[t].dispose(), (e[t] = null));
      this.st.u["uArt" + t].value = this.st.u["uSew" + t].value = ke;
    }
    free(t) {
      (t || [...this.rt, ...this.lo, ...this.sew].forEach((e) => e?.dispose()),
        (this.rt = []),
        (this.lo = []),
        (this.sew = []));
      for (let e = 0; e < 4; e++) this.st.u["uArt" + e].value = this.st.u["uSew" + e].value = ke;
    }
  },
  ke = new qt(new Uint8Array(4), 1, 1);
ke.needsUpdate = !0;
var jt = 84,
  Js =
    "precision highp float; in vec3 iP,iT; in vec4 iC; in vec2 iQ; uniform mat4 viewMatrix,projectionMatrix; uniform vec3 uEye; out vec3 vC,vW,vS,vT; out vec2 vQ; out float vPx,vA; void main(){ vec3 v=normalize(uEye-iP),s=normalize(cross(iT,v)); float w=abs(iQ.x),e=sign(iQ.x); vW=iP+s*iQ.x; vS=s; vT=iT; vC=iC.rgb; vA=iC.a; vQ=vec2(e,iQ.y); vPx=w; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }",
  ti = `precision highp float; in vec3 vC,vW,vS,vT; in vec2 vQ; in float vPx,vA; out vec4 frag; ${Ee}
void main(){ vec3 v=normalize(uEye-vW); float x=clamp(vQ.x,-1.,1.); vec3 n=normalize(vS*x+v*sqrt(max(.02,1.-x*x))); float tw=vQ.y*.62+x*.85,fw=fwidth(tw),f=fract(tw)*2.-1.,g=clamp(1.4-fw*2.2,0.,1.); n=normalize(n+vT*f*.6*g); float dk=mix(1.,.60+.50*sqrt(max(0.,1.-f*f)),g)*(.80+.20*sqrt(max(0.,1.-x*x))); vec3 c=vC*(room(n)*1.12+vec3(.76,.75,.735)*max(0.,(dot(n,uKey)+.25)/1.25))*dk; vec3 h=normalize(uKey+v); float a=dot(vT,h); c+=(vC*.5+.08)*pow(max(0.,1.-a*a),18.)*.34*dk; float al=smoothstep(1.,1.-max(.02,fwidth(vQ.x)*1.3),abs(vQ.x)); frag=vec4(fin(c),1.)*al; }`,
  ei =
    "precision highp float; in vec3 vC,vW,vS,vT; in vec2 vQ; in float vPx,vA; out vec4 frag; void main(){ float a=1.-vQ.x*vQ.x; frag=vec4(vec3(.02,.02,.04),1.)*vA*a*a; }",
  Re = class {
    constructor(t) {
      let e = (i, s) => {
        let a = new mt(),
          n = [],
          r = {};
        for (let u = 0; u < jt - 1; u++) {
          let h = u * 2;
          n.push(h, h + 1, h + 2, h + 1, h + 3, h + 2);
        }
        a.setIndex(n);
        for (let [u, h] of [
          ["iP", 3],
          ["iT", 3],
          ["iC", 4],
          ["iQ", 2],
        ]) {
          let m = new Mt(new Float32Array(jt * 2 * h), h);
          (m.setUsage(ns), a.setAttribute(u, m), (r[u] = m));
        }
        a.boundingSphere = new $t(new J(), 900);
        let f = new bt(
          a,
          new Zt({
            glslVersion: Qt,
            vertexShader: Js,
            fragmentShader: i,
            uniforms: t.u,
            side: Nt,
            transparent: !0,
            blending: xe,
            blendSrc: Ot,
            blendDst: Vt,
            blendSrcAlpha: Ot,
            blendDstAlpha: Vt,
            depthWrite: !1,
            ...s,
          }),
        );
        return ((f.frustumCulled = !1), (f.visible = !1), t.scene.add(f), { m: f, d: r });
      };
      ((this.s = e(ei, { depthTest: !1, blendSrc: Ie, blendSrcAlpha: Ie })),
        (this.y = e(ti, {})),
        (this.s.m.renderOrder = 1),
        (this.y.m.renderOrder = 2));
    }
    warm(t) {
      let e = new Et(4, 4, { samples: 4 }),
        i = new Bt(),
        s = t.r.getRenderTarget();
      for (let a of [this.s.m, this.y.m]) {
        let n = new bt(a.geometry, a.material);
        ((n.frustumCulled = !1), i.add(n));
      }
      (t.r.setRenderTarget(e), t.r.render(i, t.cam), t.r.setRenderTarget(s), e.dispose());
    }
    set(t, e) {
      let { m: i, d: s } = this[t];
      if (!e) {
        i.visible = !1;
        return;
      }
      i.visible = !0;
      let a = 0,
        n = [0, 0, 0];
      for (let r = 0; r < jt; r++) {
        let f = e[r],
          u = e[Math.max(0, r - 1)],
          h = e[Math.min(jt - 1, r + 1)];
        ((n[0] = h.x - u.x), (n[1] = h.y - u.y), (n[2] = h.z - u.z));
        let m = Math.hypot(...n) || 1;
        r && (a += Math.hypot(f.x - u.x, f.y - u.y, f.z - u.z) / Math.max(0.05, f.w));
        for (let w of [0, 1]) {
          let v = r * 2 + w;
          (s.iP.setXYZ(v, f.x, f.y, f.z),
            s.iT.setXYZ(v, n[0] / m, n[1] / m, n[2] / m),
            s.iC.setXYZW(v, f.r, f.g, f.b, f.a),
            s.iQ.setXY(v, w ? f.w : -f.w, a));
        }
      }
      for (let r in s) s[r].needsUpdate = !0;
    }
  };
function Ls(c, t = 1) {
  let e = c.naturalWidth || c.width,
    i = c.naturalHeight || c.height,
    s = 190 / Math.max(e, i),
    a = Math.max(8, Math.round(e * s)),
    n = Math.max(8, Math.round(i * s)),
    r = a * n,
    f = document.createElement("canvas");
  ((f.width = a), (f.height = n));
  let u = f.getContext("2d", { willReadFrequently: !0 });
  ((u.imageSmoothingQuality = "high"), u.drawImage(c, 0, 0, a, n));
  let h = u.getImageData(0, 0, a, n).data,
    m = t * 7919 + 13,
    w = () => (m = (m * 16807) % 2147483647) / 2147483647,
    v = new Uint8Array(r),
    x = [];
  for (let o = 0; o < r; o++) h[o * 4 + 3] > 110 && ((v[o] = 1), x.push(o));
  let b = new Float32Array(r).fill(0);
  for (let o = 0; o < r; o++) b[o] = v[o] ? 1e3 : 0;
  let M = (o) => o % a,
    k = (o) => (o / a) | 0,
    d = (o, l) => (o < 0 || l < 0 || o >= a || l >= n ? 0 : b[l * a + o]);
  for (let o = 0; o < n; o++)
    for (let l = 0; l < a; l++) {
      let p = o * a + l;
      v[p] &&
        (b[p] = Math.min(
          b[p],
          d(l - 1, o) + 1,
          d(l, o - 1) + 1,
          d(l - 1, o - 1) + 1.4,
          d(l + 1, o - 1) + 1.4,
        ));
    }
  for (let o = n - 1; o >= 0; o--)
    for (let l = a - 1; l >= 0; l--) {
      let p = o * a + l;
      v[p] &&
        (b[p] = Math.min(
          b[p],
          d(l + 1, o) + 1,
          d(l, o + 1) + 1,
          d(l + 1, o + 1) + 1.4,
          d(l - 1, o + 1) + 1.4,
        ));
    }
  let E = Math.max(2.4, 190 * 0.034 * 0.98),
    S = (o, l) => [
      d(o + 1, l) - d(o - 1, l) + 0.5 * (d(o + 2, l) - d(o - 2, l)),
      d(o, l + 1) - d(o, l - 1) + 0.5 * (d(o, l + 2) - d(o, l - 2)),
    ],
    P = [],
    R = (o) => [h[o * 4], h[o * 4 + 1], h[o * 4 + 2]],
    C = (o, l) => (o[0] - l[0]) ** 2 * 0.6 + (o[1] - l[1]) ** 2 + (o[2] - l[2]) ** 2 * 0.5,
    D = x.filter((o) => b[o] > E);
  if (D.length)
    for (P.push(R(D[D.length >> 1])); P.length < 8;) {
      let o = 0,
        l = -1;
      for (let p = 0; p < D.length; p += 5) {
        let g = R(D[p]),
          T = 1e9;
        for (let j of P) T = Math.min(T, C(g, j));
        T > o && ((o = T), (l = p));
      }
      if (o < 1500) break;
      P.push(R(D[l]));
    }
  for (let o = 0; o < 5; o++) {
    let l = P.map(() => [0, 0, 0, 0]);
    for (let p = 0; p < D.length; p += 2) {
      let g = R(D[p]),
        T = 0,
        j = 1e9;
      (P.forEach((F, O) => {
        let V = C(g, F);
        V < j && ((j = V), (T = O));
      }),
        (l[T][0] += g[0]),
        (l[T][1] += g[1]),
        (l[T][2] += g[2]),
        l[T][3]++);
    }
    l.forEach((p, g) => p[3] && (P[g] = [p[0] / p[3], p[1] / p[3], p[2] / p[3]]));
  }
  let A = new Int16Array(r).fill(-1);
  for (let o of D) {
    let l = R(o),
      p = 0,
      g = 1e9;
    (P.forEach((T, j) => {
      let F = C(l, T);
      F < g && ((g = F), (p = j));
    }),
      (A[o] = p));
  }
  for (let o = 0; o < 2; o++) {
    let l = A.slice();
    for (let p of D) {
      let g = {},
        T = A[p],
        j = 0;
      for (let F = -1; F < 2; F++)
        for (let O = -1; O < 2; O++) {
          let V = A[p + F * a + O];
          V >= 0 && ((g[V] = (g[V] || 0) + 1), g[V] > j && ((j = g[V]), (T = V)));
        }
      l[p] = T;
    }
    A = l;
  }
  let _ = new Int32Array(r).fill(-1),
    $ = 24,
    G = new Uint8Array(r * 4),
    U = new Float32Array(r),
    W = new Uint8Array(r).fill(128),
    X = 0;
  for (let o of D)
    if (_[o] < 0) {
      let l = [o],
        p = [];
      for (_[o] = X; l.length;) {
        let it = l.pop();
        p.push(it);
        for (let lt of [it - 1, it + 1, it - a, it + a])
          lt >= 0 && lt < r && _[lt] < 0 && A[lt] === A[o] && ((_[lt] = X), l.push(lt));
      }
      let g = 0,
        T = 0;
      for (let it of p) ((g += M(it)), (T += k(it)));
      let j = p.length;
      ((g /= j), (T /= j));
      let F = 0,
        O = 0,
        V = 0;
      for (let it of p) {
        let lt = M(it) - g,
          wt = k(it) - T;
        ((F += lt * lt), (O += lt * wt), (V += wt * wt));
      }
      let gt = 0.5 * Math.atan2(2 * O, F - V),
        ce = (F + V) / 2 + Math.hypot((F - V) / 2, O),
        ue = (F + V) / 2 - Math.hypot((F - V) / 2, O),
        Ct =
          ce / Math.max(ue, 0.001) > 7 || j < 160
            ? gt + Math.PI / 2
            : [0.42, -0.55, 1.25, -1.2][(A[o] + X) % 4];
      Ct = ((Math.round(((((Ct % Math.PI) + Math.PI) % Math.PI) / Math.PI) * $) % $) / $) * Math.PI;
      let fe = (30 + w() * 200) | 0;
      for (let it of p) ((U[it] = Ct), (W[it] = fe));
      X++;
    }
  for (let o of x)
    if (b[o] <= E) {
      let [l, p] = S(M(o), k(o)),
        g = Math.atan2(p, l);
      U[o] =
        ((Math.round(((((g % Math.PI) + Math.PI) % Math.PI) / Math.PI) * $) % $) / $) * Math.PI;
    }
  let st = (o, l) => {
      let p = Math.min(65535, Math.max(1, Math.round(l * 65535)));
      ((G[o * 4] = p >> 8),
        (G[o * 4 + 1] = p & 255),
        (G[o * 4 + 2] = Math.round((U[o] / Math.PI) * 255)),
        (G[o * 4 + 3] = W[o]));
    },
    K = (o, l) => o >= 0 && l >= 0 && o < a && l < n && v[l * a + o],
    q = new Map(),
    Y = (o, l) => l * (a + 1) + o,
    ot = (o, l) => (q.has(o) ? q.get(o).push(l) : q.set(o, [l]));
  for (let o = 0; o <= n; o++)
    for (let l = 0; l <= a; l++) {
      let p = K(l, o),
        g = K(l, o - 1),
        T = K(l - 1, o);
      (!!p != !!g && (p ? ot(Y(l, o), Y(l + 1, o)) : ot(Y(l + 1, o), Y(l, o))),
        !!p != !!T && (p ? ot(Y(l, o + 1), Y(l, o)) : ot(Y(l, o), Y(l, o + 1))));
    }
  let B = [];
  for (; q.size;) {
    let o = q.keys().next().value,
      l = [];
    for (; q.has(o);) {
      l.push(o);
      let p = q.get(o),
        g = p.pop();
      (p.length || q.delete(o), (o = g));
    }
    l.length > B.length && (B = l);
  }
  let dt = (o) => o % (a + 1),
    tt = (o) => (o / (a + 1)) | 0,
    L = 0,
    ct = -1e9;
  (B.forEach((o, l) => {
    let p = tt(o) - Math.abs(dt(o) - a / 2) * 0.35;
    p > ct && ((ct = p), (L = l));
  }),
    (B = B.slice(L).concat(B.slice(0, L))));
  let N = new Float32Array(r).fill(-1),
    H = [],
    xt = B.length || 1;
  B.forEach((o, l) => {
    let p = dt(o),
      g = tt(o);
    for (let [T, j] of [
      [0, 0],
      [-1, 0],
      [0, -1],
      [-1, -1],
    ])
      if (K(p + T, g + j)) {
        let F = (g + j) * a + p + T;
        N[F] < 0 && ((N[F] = l / xt), H.push(F));
      }
  });
  for (let o = 0; o < H.length; o++) {
    let l = H[o];
    for (let p of [l - 1, l + 1, l - a, l + a])
      p >= 0 && p < r && N[p] < 0 && v[p] && b[p] <= E && ((N[p] = N[l]), H.push(p));
  }
  for (let o of H) st(o, 0.004 + N[o] * (0.33 - 0.008));
  let yt = x.filter((o) => N[o] < 0),
    ut = Math.round(Math.max(3, Math.min(9, (9.5 * n) / Math.max(a, n)))),
    pt = n,
    rt = 0;
  for (let o of yt) ((pt = Math.min(pt, k(o))), (rt = Math.max(rt, k(o))));
  let Z = Math.max(1, (rt - pt + 1) / ut),
    ft = Array.from({ length: ut }, () => ({ a: 1e9, b: -1e9, n: P.map(() => 0) })),
    At = (o) => Math.min(ut - 1, ((rt - k(o)) / Z) | 0);
  for (let o of yt) {
    let l = ft[At(o)],
      p = M(o);
    ((l.a = Math.min(l.a, p)), (l.b = Math.max(l.b, p)), A[o] >= 0 && l.n[A[o]]++);
  }
  let ht = 0;
  for (let o of ft) {
    ((o.w = o.b < o.a ? 0 : o.b - o.a + a * 0.16), (o.t = ht), (ht += o.w));
    let l = Math.max(...o.n, 0);
    o.c = P[o.n.indexOf(l)] || [255, 255, 255];
  }
  ht ||= 1;
  for (let o of yt) {
    let l = At(o),
      p = ft[l],
      g = (M(o) - p.a) / Math.max(1, p.b - p.a);
    l & 1 && (g = 1 - g);
    let T = (rt - k(o)) / Z - l;
    ((g = Math.max(0, Math.min(1, g * 0.92 + 0.04 + (T - 0.5) * 0.07))),
      st(o, 0.365 + ((0.985 - 0.365) * (p.t + p.w * g)) / ht));
  }
  let Ft = new Float32Array(380 * 2),
    y = new Float32Array(380 * 3),
    z = B.length ? R(x.find((o) => b[o] > E * 0.3 && b[o] < E * 0.8) ?? x[0]) : [255, 255, 255];
  for (let o = 0; o < 380; o++) {
    let l = o / 379,
      p = a / 2,
      g = n - 1,
      T = z;
    if (l < 0.33 && B.length) {
      let j = B[Math.min(xt - 1, ((l / 0.33) * xt) | 0)];
      ((p = dt(j)), (g = tt(j)));
      let [F, O] = S(Math.min(a - 1, p), Math.min(n - 1, g)),
        V = Math.hypot(F, O) || 1;
      ((p += (F / V) * E * 0.5), (g += (O / V) * E * 0.5));
    } else {
      let j = Math.max(0, Math.min(1, (l - 0.365) / 0.62)) * ht,
        F = 0;
      for (; F < ut - 1 && (j > ft[F].t + ft[F].w || !ft[F].w);) F++;
      let O = ft[F];
      if (O.w) {
        let V = Math.min(1, (j - O.t) / O.w);
        (F & 1 && (V = 1 - V), (p = O.a + (O.b - O.a) * V), (g = rt - (F + 0.5) * Z), (T = O.c));
      }
    }
    ((Ft[o * 2] = p / a),
      (Ft[o * 2 + 1] = g / n),
      y.set(
        T.map((j) => j / 255),
        o * 3,
      ));
  }
  for (let o = 0; o < 3; o++) {
    let l = Ft.slice();
    for (let p = 1; p < 379; p++)
      for (let g = 0; g < 2; g++) {
        let T = 0,
          j = 0;
        for (let F = -2; F < 3; F++) {
          let O = p + F;
          O >= 0 && O < 380 && ((T += l[O * 2 + g]), j++);
        }
        Ft[p * 2 + g] = T / j;
      }
  }
  for (let o = 0; o < 4; o++) {
    let l = y.slice();
    for (let p = 1; p < 379; p++)
      for (let g = 0; g < 3; g++)
        y[p * 3 + g] = (l[p * 3 - 3 + g] + l[p * 3 + g] + l[p * 3 + 3 + g]) / 3;
  }
  for (let o = 0; o < 3; o++) {
    let l = G.slice();
    for (let p = 0; p < n; p++)
      for (let g = 0; g < a; g++) {
        let T = p * a + g;
        if (!(l[T * 4] || l[T * 4 + 1]))
          for (let [j, F] of [
            [-1, 0],
            [1, 0],
            [0, -1],
            [0, 1],
          ]) {
            let O = g + j,
              V = p + F,
              gt = (V * a + O) * 4;
            if (O >= 0 && V >= 0 && O < a && V < n && (l[gt] || l[gt + 1])) {
              G.copyWithin(T * 4, gt, gt + 4);
              break;
            }
          }
      }
  }
  let I = P.map((o, l) => ft.reduce((p, g) => p + g.n[l], 0));
  return {
    W: a,
    H: n,
    map: G,
    path: { p: Ft, c: y },
    S: 380,
    main: P[I.indexOf(Math.max(...I))] || z,
  };
}
function _e(c, t, e, i) {
  let s = Math.max(0, Math.min(1, e)) * (t - 1),
    a = Math.floor(s),
    n = Math.min(t - 1, a + 1),
    r = s - a,
    f = c.p[a * 2],
    u = c.p[a * 2 + 1],
    h = c.p[n * 2],
    m = c.p[n * 2 + 1];
  return (
    (i.x = f + (h - f) * r),
    (i.y = u + (m - u) * r),
    (i.r = c.c[a * 3]),
    (i.g = c.c[a * 3 + 1]),
    (i.b = c.c[a * 3 + 2]),
    i
  );
}
var te = J,
  se = Math.PI,
  ee = se * 2,
  at = (c, t = 0, e = 1) => Math.max(t, Math.min(e, c)),
  Tt = (c, t, e) => ((e = at((e - c) / (t - c))), e * e * (3 - 2 * e)),
  Gt = (c, t, e) => c + (t - c) * e,
  Xe = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4),
  si = (c) => {
    let t = c.length,
      e = [],
      i = [];
    for (let s = 0; s < t - 1; s++) e[s] = (c[s + 1][1] - c[s][1]) / (c[s + 1][0] - c[s][0]);
    for (let s = 0; s < t; s++)
      i[s] = s === 0 || s === t - 1 || e[s - 1] * e[s] <= 0 ? 0 : 2 / (1 / e[s - 1] + 1 / e[s]);
    return (s) => {
      if (s <= c[0][0]) return c[0][1];
      if (s >= c[t - 1][0]) return c[t - 1][1];
      let a = 0;
      for (; s > c[a + 1][0];) a++;
      let n = c[a + 1][0] - c[a][0],
        r = (s - c[a][0]) / n,
        f = r * r,
        u = f * r;
      return (
        (2 * u - 3 * f + 1) * c[a][1] +
        (u - 2 * f + r) * n * i[a] +
        (-2 * u + 3 * f) * c[a + 1][1] +
        (u - f) * n * i[a + 1]
      );
    };
  },
  Qe = 330,
  Dt = 128,
  He = -0.8,
  Is = (c) => {
    let t = 0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2],
      e = t > 0.64 ? 0.64 / t : 1;
    return [c[0] * e, c[1] * e, c[2] * e];
  },
  Pe = class {
    constructor(t, e, i, s, a, n, r, f, u) {
      Object.assign(this, { st: t, yarn: e, prints: i, items: s, from: n, to: r, W: f, H: u });
      let h = (this.c = t.cloth),
        m = r.s,
        w = {},
        v = t.yaw,
        x = Math.round(v / ee) * ee,
        b = 0;
      for (let y = 0, z = h.lo + 12; y < h.L.length; y += 3)
        h.L[y] === 0 && h.P[y * 3 + 1] < z && (b = Math.max(b, Math.abs(h.P[y * 3])));
      let M = new rs(new te(), new te(0, 0, -1)),
        k = (y, z) => {
          M.origin.set(y, z, 90);
          let I = h.hit(M);
          return I && I.side === 0 && !I.back ? I : null;
        },
        d = h.lo + 0.5;
      for (; d < h.lo + 14 && !k(-b * 0.25, d);) d += 0.5;
      let E = b * 0.97,
        S = h.hi,
        P = 14,
        R = 34,
        C = [];
      for (let y = 0; y <= R; y++) {
        let z = [],
          I = null;
        for (let l = 0; l <= P; l++) {
          let p = k(Gt(-E, E, l / P), Gt(d, S, y / R));
          z.push(p ? p.p.z : null);
        }
        let o = P >> 1;
        I = z[o] ?? (y ? C[y - 1][o] : 11);
        for (let l = o; l <= P; l++) I = z[l] ??= I - 0.5;
        I = z[o];
        for (let l = o; l >= 0; l--) I = z[l] ??= I - 0.5;
        C.push(z);
      }
      let D = (y, z) => {
          let I = at((y + E) / (2 * E)) * P,
            o = at((z - d) / (S - d)) * R,
            l = Math.min(P - 1, I | 0),
            p = Math.min(R - 1, o | 0),
            g = I - l,
            T = o - p;
          return Gt(Gt(C[p][l], C[p][l + 1], g), Gt(C[p + 1][l], C[p + 1][l + 1], g), T);
        },
        A = (this.rows = Math.max(9, Math.round((S - h.lo) / 5.2))),
        _ = (S - h.lo) / A,
        $ = 2.5,
        G = (this.rowAt = (y) => at(y) * at(y) * (3 - 2 * at(y)) * 0.35 + at(y) * 0.65);
      this.wave = [h.lo, _, A, E];
      let U = (this.RUN = Array.from({ length: 61 }, (y, z) => {
          let I = Gt(d, S, z / 60);
          return new te(0, I, D(0, I));
        })),
        W = (this.T0 = 0.92),
        X = (this.T1 = W + $);
      this.S = [
        {
          a: W,
          b: X,
          col: () => Is(a),
          f: (y, z, I) => {
            let o = Math.min(A - 1e-4, G(y) * A),
              l = Math.floor(o),
              p = o - l,
              g = (l & 1 ? 1 - p : p) * 2 - 1,
              T =
                h.lo +
                _ *
                  (l +
                    0.5 -
                    0.3 * Math.cos(p * se * 5) * Tt(0, 0.1, p) * Tt(1, 0.9, p) +
                    Tt(0.88, 1, p) * 0.5 -
                    Tt(0.12, 0, p) * 0.5);
            (z.set(g * E, T, D(g * E, T)), I.set(g * 0.45, 0, 1).normalize());
          },
        },
      ];
      let st = s.filter((y) => y.map),
        K = st.length,
        q = [0, 3, 1, 2],
        Y = (y) => {
          let [z, I] = i.where(y);
          return h.at(y.side, z, I, w);
        },
        ot = st.slice().sort((y, z) => q[y.side] - q[z.side] || y.y - z.y || y.x - z.x),
        B = [];
      for (let y of ot)
        ((!(B.length && B[B.length - 1].side === y.side) || B.includes(y)) && B.includes(y)) ||
          B.push(y);
      let dt = 0,
        tt = [0, 2.35, 1.9, 1.5, 1.2, 1, 0.85, 0.72, 0.62][K] || 4.4 / K,
        L = K > 8;
      ((this.sew = []), (this.lag = L ? 0.008 : Math.min(0.05, tt * 0.03)));
      let ct = new be(),
        N = new te(),
        H = {
          yaw: [
            [0, v],
            [W, x - 0.16],
            [X, x + 0.14],
          ],
          pitch: [
            [0, t.pitch],
            [W - 0.02, He],
            [X, He + 0.06],
          ],
          D: [
            [0, Qe],
            [W - 0.05, Dt],
          ],
          cx: [
            [0, n.cx],
            [W, f / 2],
          ],
          cy: [
            [0, n.cy],
            [W, u * 0.54],
          ],
        },
        xt = (y, z, I, o) => {
          (H.x.push([y, z]), H.y.push([y, I]), H.s.push([y, o]));
        },
        yt = (y, z, I, o) => {
          ct.set(y, x, 0);
          let l = 0;
          for (; l < 59 && U[l].y < z;) l++;
          N.set(0, z, U[l].z).applyEuler(ct);
          let p = Dt / (Dt - N.z),
            g = Math.min((f * I) / (b * 2 * p), (u * 1.5) / h.size[1]);
          return [N.y * p + (u * o - u * 0.54) / g, g];
        },
        ut = yt(He, d, 1.1, 0.92),
        pt = yt(He + 0.06, d, 1.24, 1);
      ((H.x = [
        [0, n.x],
        [W, 0],
        [X, 0],
      ]),
        (H.y = [
          [0, n.y],
          [W, ut[0]],
          [X, pt[0]],
        ]),
        (H.s = [
          [0, n.s],
          [W, ut[1]],
          [X, pt[1]],
        ]));
      let rt = X,
        Z = x + 0.14,
        ft = null;
      for (let y of B) {
        Y(y);
        let z = ft && ft.side === y.side,
          I = L ? (z ? 1.9 / K : 0.5) : ft ? (z ? 0.32 : 0.6) : 0.46,
          o = L && !z ? B.filter((Q) => Q.side === y.side) : null,
          l = new te();
        if (o) {
          for (let Q of o) l.add(Y(Q).n);
          l.normalize();
        }
        Y(y);
        let p =
          L && z
            ? Z
            : o
              ? -Math.atan2(l.x, l.z)
              : -Math.atan2(w.n.x, w.n.z) * 0.85 + (y.x > 0 ? -0.1 : 0.1);
        if (!L || !z) {
          for (; p < Z - se;) p += ee;
          for (; p > Z + se;) p -= ee;
        }
        (L || (I += Math.max(0, Math.abs(p - Z) - 0.3) * 0.22), (Z = p), Y(y));
        let g = -at(0.8 - Math.atan2(w.n.y, Math.hypot(w.n.x, w.n.z)), 0.24, 0.95),
          T = rt + I,
          j = T + tt;
        (Y(y), ct.set(g, Z, 0), N.copy(w.p).applyEuler(ct));
        let F = y.w * Math.max(0.75, Math.abs(Math.cos(y.r))),
          O = y.w * y.asp,
          V = at(
            Math.min((f * 0.66) / Math.max(F, 6), (u * 0.36) / Math.max(O * 0.72, 5)),
            m * 1.35,
            m * (L ? 1.9 : 3.6),
          ),
          gt = Dt / (Dt - N.z),
          ce = V / gt,
          ue = N.x * gt,
          Fe = N.y * gt;
        if (o) {
          let Q = [1e9, -1e9, 1e9, -1e9],
            ie = -0.56;
          ct.set(ie, Z, 0);
          for (let me of o) {
            N.copy(Y(me).p).applyEuler(ct);
            let de = Dt / (Dt - N.z),
              we = Math.max(me.w, me.w * me.asp) / 2;
            ((Q[0] = Math.min(Q[0], (N.x - we) * de)),
              (Q[1] = Math.max(Q[1], (N.x + we) * de)),
              (Q[2] = Math.min(Q[2], (N.y - we) * de)),
              (Q[3] = Math.max(Q[3], (N.y + we) * de)));
          }
          let pe = at(
              Math.min((f * 0.84) / (Q[1] - Q[0]), (u * 0.46) / (Q[3] - Q[2])),
              m * 0.9,
              m * 2,
            ),
            ae = (Q[0] + Q[1]) / 2,
            ne = (Q[2] + Q[3]) / 2,
            Ce = T + o.length * (tt + 1.9 / K) - 1.9 / K;
          (H.yaw.push([T + 0.04, Z - 0.1], [Ce, Z + 0.1]),
            (Z += 0.1),
            H.pitch.push([T + 0.04, ie], [Ce, ie + 0.05]),
            xt(T + 0.04, ae, ne, pe),
            xt(Ce, ae, ne, pe * 1.05));
        }
        (L || (H.yaw.push([T + 0.04, Z]), H.pitch.push([T + 0.04, g]), xt(T + 0.04, ue, Fe, ce)),
          L ||
            (xt(j, ue, Fe, ce * 1.07),
            H.yaw.push([j, (Z += y.side ? 0.05 : 0.09)]),
            H.pitch.push([j, g + 0.05])));
        let Ct = y.plan,
          fe = Math.cos(y.r),
          it = Math.sin(y.r),
          lt = {},
          wt = {},
          [Ns, Os] = i.where(y);
        (this.sew.push({ i: y, a: T, b: L ? T + 0.5 : j }),
          this.S.push({
            a: T,
            b: j,
            col: (Q) => (_e(Ct.path, Ct.S, Q, wt), Is([Xe(wt.r), Xe(wt.g), Xe(wt.b)])),
            f: (Q, ie, pe) => {
              _e(Ct.path, Ct.S, Q, wt);
              let ae = (wt.x - 0.5) * y.w * (y.flip ? -1 : 1),
                ne = (0.5 - wt.y) * y.w * y.asp;
              (h.at(y.side, Ns + ae * fe - ne * it, Os + ae * it + ne * fe, lt),
                ie.copy(lt.p),
                pe.copy(lt.n));
            },
          }),
          (rt = j),
          (ft = y));
      }
      let At = (this.T4 = Math.max(rt, X + (K ? 0.1 : 0.55))),
        ht = (this.T = At + 1.78),
        Ft = Math.ceil((Z + se * 1.1) / ee - 1e-6) * ee;
      ((this.end = Ft),
        H.yaw.push([ht, Ft]),
        H.pitch.push([At + 0.12, H.pitch[H.pitch.length - 1][1] + 0.03], [ht - 0.3, 0.07]),
        H.D.push([At + 0.1, Dt], [ht - 0.5, Qe]),
        H.x.push([ht - 0.45, r.x]),
        H.y.push([ht - 0.45, r.y]),
        H.s.push([ht - 0.3, r.s]),
        H.cx.push([At + 0.1, f / 2], [ht - 0.4, r.cx]),
        H.cy.push([At + 0.1, u * 0.54], [ht - 0.4, r.cy]));
      for (let y in H) H[y] = si(H[y].filter((z, I, o) => !I || z[0] > o[I - 1][0] + 0.001));
      this.K = H;
      {
        let { yaw: y, pitch: z, D: I, view: o } = t,
          l = { ...o },
          p = (g) => (
            (t.yaw = H.yaw(g)),
            (t.pitch = H.pitch(g)),
            t.pose(),
            t.body.matrixWorld.clone()
          );
        ((this.M0 = p(W)),
          (this.M1 = p(this.S[this.S.length - 1].b)),
          Object.assign(t, { yaw: y, pitch: z, D: I }),
          Object.assign(o, l),
          t.pose());
      }
      ((this.P = Array.from({ length: jt }, () => ({
        x: 0,
        y: 0,
        z: 0,
        r: 0,
        g: 0,
        b: 0,
        w: 0,
        a: 1,
      }))),
        (this.Q = this.P.map((y) => ({ ...y }))),
        (this.v = [0, 1, 2, 3, 4, 5, 6, 7].map(() => new te())));
    }
    tip(t, e, i) {
      this.lift = 0;
      let s = this.S,
        [a, n, r, f] = this.v,
        u = s.length - 1;
      for (; u > 0 && t < s[u].a;) u--;
      let h = s[u],
        m = s[u + 1];
      if (t <= h.b || !m) {
        h.f(at((t - h.a) / (h.b - h.a)), e, i);
        return;
      }
      let w = (t - h.b) / (m.a - h.b),
        v = w * w * (3 - 2 * w);
      (h.f(1, a, r),
        m.f(0, n, f),
        e.lerpVectors(a, n, v),
        i.lerpVectors(r, f, v).normalize(),
        e.addScaledVector(
          i,
          (this.lift = Math.sin(se * v) * Math.min(16, 2 + a.distanceTo(n) * 0.34)),
        ));
    }
    hue(t) {
      let e = this.S,
        i = e.length - 1;
      for (; i > 0 && t < e[i].a - 0.12;) i--;
      let s = e[i];
      return s.col(at((t - s.a) / (s.b - s.a)));
    }
    seek(t) {
      let { st: e, K: i, yarn: s, H: a } = this,
        n = e.u;
      ((t = at(t, 0, this.T)), (e.yaw = i.yaw(t)), (e.pitch = i.pitch(t)), (e.D = i.D(t)));
      let r = i.s(t),
        f = i.x(t),
        u = i.y(t),
        h = i.cy(t);
      (Object.assign(e.view, { s: r, x: f, y: u, cx: i.cx(t), cy: h }), e.pose());
      let m = e.D;
      ((n.uRaw.value = Tt(0.08, 0.52, t) * (1 - Tt(this.T1 + 0.5, this.T1 + 1, t))),
        n.uWake.value.set(
          this.wave[0],
          this.wave[1],
          t < this.T0
            ? -99
            : this.rowAt((t - this.T0) / (this.T1 - this.T0)) * this.rows +
                Math.max(0, t - this.T1) * 9,
          this.wave[3],
        ),
        (n.uSewn.value = t > 0.5 ? 1 : 0),
        e.inside(!0));
      let [, , , , w, v, x] = this.v,
        b = this.T0,
        M = this.S[this.S.length - 1].b,
        k = t > b - 0.5 && t < M + 0.46,
        d = at(t, b, M),
        E = t < b ? this.M0 : t > M ? this.M1 : e.body.matrixWorld,
        S = t < b ? 70 * ((b - t) / 0.5) ** 1.5 : t > M ? 90 * ((t - M) / 0.42) ** 1.8 : 0;
      if (!k) (s.set("y"), s.set("s"));
      else {
        let R = this.P,
          C = this.Q,
          D = n.uKey.value;
        this.tip(d, w, v);
        let A = Math.exp(-(this.lift + S) * 0.7);
        (w.applyMatrix4(E), v.transformDirection(E));
        let _ = w.x,
          $ = w.y,
          G = w.z,
          U = v.clone(),
          W = G * 0.35 + 4,
          X = ((h / r + u) * (m - W)) / m,
          st = (f * (m - W)) / m + (_ - f) * 0.45 + Math.sin(t * 1.7) * 2.2,
          K = Math.max(X, $) + 14,
          q = Math.hypot(st - _, K - $, W - G),
          Y = at(3.5 / r, 0.1, 0.24);
        x.set(0, 0, 0);
        let ot = 0;
        for (let B = 0; B < 12; B++) {
          let dt = Math.exp(-B * 0.16);
          (this.tip(Math.max(b, d - B * 0.034), w, v),
            x.addScaledVector(w.applyMatrix4(E), dt),
            (ot += dt));
        }
        x.multiplyScalar(1 / ot);
        for (let B = 0; B < jt; B++) {
          let dt = B / (jt - 1),
            tt = dt ** 1.35,
            L = R[B],
            ct = Tt(0, 0.42, tt);
          (this.tip(Math.max(b, d - this.lag * (1 - Math.exp(-tt * 9))), w, v),
            w.applyMatrix4(E).lerp(x, ct));
          let N = (1 - tt) ** 1,
            H = 4 * tt * (1 - tt);
          ((L.x =
            w.x * N +
            st * (1 - N) +
            U.x * H * q * 0.05 +
            Math.sin(tt * 8.5 - t * 6.3) * H * q * 0.011),
            (L.y = w.y * N + K * (1 - N) + U.y * H * q * 0.05),
            (L.z =
              w.z * N +
              W * (1 - N) +
              U.z * H * q * 0.1 +
              Math.cos(tt * 7 - t * 5.1) * H * q * 0.014),
            (L.r = L.g = L.b = 0));
          for (let rt = -1; rt < 2; rt++) {
            let Z = this.hue(t + tt * 0.5 + rt * 0.045);
            ((L.r += Z[0] / 3), (L.g += Z[1] / 3), (L.b += Z[2] / 3));
          }
          ((L.y += S), (L.w = Y * Gt(0.42, 1, at(B / 5))), (L.a = 1));
          let xt = (L.x - _) * U.x + (L.y - $) * U.y + (L.z - G) * U.z,
            yt = Math.max(0.35, U.dot(D)),
            ut = C[B],
            pt = Math.max(0, xt);
          ((ut.x = L.x - (D.x * pt) / yt + U.x * 0.12),
            (ut.y = L.y - (D.y * pt) / yt + U.y * 0.12),
            (ut.z = L.z - (D.z * pt) / yt + U.z * 0.12),
            (ut.w = Y * 1.3 + pt * 0.075),
            (ut.a = 0.42 * A * Math.exp(-pt * 0.42)));
        }
        (s.set("y", R), s.set("s", C));
      }
      let P = new Set();
      for (let { i: R, a: C, b: D } of this.sew) {
        let A = t < 0.5 ? 1 : at((t - C) / (D - C)),
          _ = t < 0.5 ? 1 - Tt(0.06, 0.46, t) : 1;
        (Math.abs(R.t - A) > 1e-5 || Math.abs(R.a - _) > 0.001) &&
          ((R.t = A), (R.a = _), P.add(R.side));
      }
      (P.size && this.prints.draw(this.items, [...P], t > 0.5),
        (this.floor = Tt(this.T - 0.55, this.T, t)));
    }
    done() {
      this.st.inside(!1);
      let t = this.st.u;
      ((this.st.D = Qe),
        (t.uRaw.value = 0),
        (t.uSewn.value = 1),
        this.yarn.set("y"),
        this.yarn.set("s"),
        (this.st.yaw = 0),
        this.items.forEach((e) => {
          ((e.t = 1), (e.a = 1));
        }),
        this.prints.draw(this.items, [0, 1, 2, 3], !0));
    }
  };
var et = Math.PI,
  nt = et * 2,
  Rt = (c, t, e) => Math.max(t, Math.min(e, c)),
  vt = class {
    constructor(t, e = 0.42, i = 0.86) {
      ((this.x = this.to = t), (this.v = 0), this.set(e, i));
    }
    set(t, e) {
      return ((this.k = (nt / t) ** 2), (this.c = (2 * e * nt) / t), this);
    }
    step(t) {
      let e = Math.ceil(t / 0.004),
        i = t / e;
      for (; e--;)
        ((this.v += (-this.k * (this.x - this.to) - this.c * this.v) * i), (this.x += this.v * i));
      let s =
        Math.abs(this.v) < 0.002 &&
        Math.abs(this.x - this.to) < 4e-4 * Math.max(1, Math.abs(this.to));
      return (s && ((this.x = this.to), (this.v = 0)), !s);
    }
    jump(t) {
      ((this.x = this.to = t), (this.v = 0));
    }
  },
  Ht = new Map(),
  St = new Map(),
  zt = new Map(),
  Pt = (c) => new Promise((t) => setTimeout(t, c)),
  Bs = (c) =>
    new Promise((t, e) => {
      let i = new Image();
      ((i.onload = () =>
        i.decode().then(
          () => t(i),
          () => t(i),
        )),
        (i.onerror = e),
        (i.src = c));
    }),
  ii = async (c, t = 5) => {
    for (let e = 0; ; e++)
      try {
        return await Bs(c);
      } catch (i) {
        if (e >= t) throw i;
        await Pt(300 * 2 ** e);
      }
  },
  Se = new Map(),
  Ye = (c) =>
    Ht.has(c.src)
      ? Promise.resolve(Ht.get(c.src))
      : (Se.has(c.src) ||
          Se.set(
            c.src,
            (c.canvas ? Promise.resolve(c.canvas) : ii(c.src))
              .then((t) => {
                let e = Gs(t, c.src);
                return (Ht.set(c.src, e), e);
              })
              .finally(() => Se.delete(c.src)),
          ),
        Se.get(c.src)),
  Gs = (c, t) => {
    let e = new je(c);
    return (
      (e.premultiplyAlpha = !0),
      (e.generateMipmaps = !0),
      (e.minFilter = Xt),
      (e.anisotropy = 4),
      (e.needsUpdate = !0),
      { tex: e, asp: (c.naturalHeight || c.height) / (c.naturalWidth || c.width), img: c, src: t }
    );
  },
  le = new Map(),
  ai = async (c) =>
    !c.thumb || c.canvas
      ? null
      : (le.has(c.src) || (le.set(c.src, Gs(await Bs(c.thumb), c.src)), (le.get(c.src).small = !0)),
        le.get(c.src)),
  Ut,
  he = new Map(),
  ni = (c, t) =>
    new Promise((e, i) => {
      try {
        if (Ut === void 0) {
          if (!self.OffscreenCanvas) throw 0;
          ((Ut = new Worker(new URL("loom.js", document.baseURI), { type: "module" })),
            (Ut.onmessage = ({ data: s }) => {
              let a = he.get(s.id + s.S);
              (he.delete(s.id + s.S), s.b ? a?.ok(s.b) : a?.no(s.e));
            }),
            (Ut.onerror = () => {
              ((Ut = null), he.forEach((s) => s.no("loom")), he.clear());
            }));
        }
        if (!Ut) throw 0;
        (he.set(c + t, { ok: e, no: i }), Ut.postMessage({ id: c, S: t }));
      } catch (s) {
        i(s);
      }
    }),
  js = (c, t) =>
    ni(c, t)
      .then(
        (e) => {
          let i = new je(e);
          return (
            (i.flipY = !1),
            (i.onUpdate = () => {
              (e.close(), (i.onUpdate = null));
            }),
            i
          );
        },
        () => new ps(Ze(c, Math.min(t, 1024))),
      )
      .then((e) => ((e.wrapS = e.wrapT = ye), (e.anisotropy = 8), (e.needsUpdate = !0), e)),
  oi = (c, t) => {
    if (zt.has(c)) return zt.get(c);
    let e = js(c, 512).then(
      (i) => (
        (e.fine = js(c, t).then(
          (s) =>
            zt.get(c) !== e
              ? (s.dispose(), i)
              : ((e.t = s), e.swap?.(s, i), setTimeout(() => i.dispose(), 60), s),
          () => i,
        )),
        (e.t = i)
      ),
    );
    return (zt.set(c, e), e);
  },
  ri = (c) => {
    for (let [t, e] of zt) {
      if (zt.size <= 3) return;
      t !== c && e.t && (e.t.dispose(), zt.delete(t));
    }
  },
  ze = (c) =>
    window.requestIdleCallback ? requestIdleCallback(c, { timeout: 900 }) : setTimeout(c, 60),
  Ds = (c) => {
    if (!St.has(c.src)) {
      let t = Ls(c.img, St.size + 1),
        e = new qt(t.map, t.W, t.H);
      ((e.minFilter = e.magFilter = oe), (e.needsUpdate = !0), St.set(c.src, { ...t, tex: e }));
    }
    return St.get(c.src);
  },
  hi = { ombre: 1, sunset: 1, half: 2, retro: 3, sash: 3, tie: 4 },
  Kt = [
    [!0, 1],
    [!1, 0.8],
    [!1, 0.6],
    [!1, 0.46],
    [!1, 0.36],
  ],
  Us = "sammem-speed",
  Ks = "sammem-safe",
  li = () => {
    try {
      return +sessionStorage.getItem(Ks) || 0;
    } catch {
      return 0;
    }
  },
  ci = () => {
    try {
      return +(localStorage.getItem(Us) ?? NaN);
    } catch {
      return NaN;
    }
  },
  Ws = class {
    constructor(t, e) {
      let i = matchMedia("(pointer:coarse)").matches,
        s = (this.tired = li()),
        a = (this.st = new Me(t, {
          dpr: s > 1 ? 1.25 : s ? 1.75 : i ? 2.5 : 2,
          shadow: s > 1 ? 512 : i || s ? 1024 : 1536,
        }));
      ((this.canvas = t),
        (this.ui = e),
        (this.coarse = i),
        (this.lean = i || s > 0),
        (this.prints = new Te(a, s ? 1024 : i ? 1280 : 1792)),
        (this.yarn = new Re(a)),
        (this.level = ci()),
        (this.level >= 0 && this.level < Kt.length) || (this.level = i ? 1 : 0),
        a.use(!1),
        (this.yaw = new vt(-0.5, 0.62, 0.82)),
        (this.pitch = new vt(0.07, 0.5, 0.9)),
        (this.pop = new vt(0, 0.55, 0.78)),
        (this.zoom = new vt(1, 0.4, 0.9)),
        (this.vs = new vt(6, 0.55, 0.9)),
        (this.cx = new vt(0, 0.55, 0.9)),
        (this.cy = new vt(0, 0.55, 0.9)),
        (this.items = []),
        (this.sel = null),
        (this.mode = "edit"),
        (this.k = { sway: 0 }),
        (this.tw = []),
        (this.soft = new Set()),
        (this.ptr = new Map()),
        (this.ray = new ws()),
        (this.dirty = new Set()),
        (this.shadowEl = e.floor),
        t.addEventListener("pointerdown", this.down),
        t.addEventListener("pointermove", this.move),
        t.addEventListener("pointerup", this.up),
        t.addEventListener("pointercancel", this.up),
        t.addEventListener("wheel", this.wheel, { passive: !1 }),
        t.addEventListener("contextmenu", (n) => n.preventDefault()),
        t.addEventListener("webglcontextlost", (n) => {
          if ((n.preventDefault(), !this.gone)) {
            try {
              sessionStorage.setItem(Ks, Math.min(2, s + 1));
            } catch {}
            e.lost?.();
          }
        }));
    }
    get busy() {
      return this.ptr.size > 0 || this.mode === "show";
    }
    get scale() {
      return this.st.view.s;
    }
    anchor(t) {
      return this.prints.anchor(t);
    }
    leave() {
      ((this.gone = !0),
        cancelAnimationFrame(this.raf),
        clearTimeout(this.rt),
        clearTimeout(this.tt),
        (this.raf = 1),
        (this.job = null),
        Ae.close());
      for (let t of [Ht, le]) (t.forEach((e) => e.tex.dispose()), t.clear());
      (zt.forEach((t) => t.then((e) => e.dispose())),
        zt.clear(),
        St.forEach((t) => t.tex.dispose()),
        St.clear(),
        this.end?.());
      try {
        this.st.r.forceContextLoss();
      } catch {}
    }
    async thumbs(t) {
      let { st: e } = this,
        i = e.r,
        s = e.cloth,
        a = t,
        n = new Et(a, a, { samples: 4, generateMipmaps: !1 }),
        r = a / Math.max(s.size[0], s.size[1]) / 1.06,
        f = [];
      try {
        for (let u of [0, et, et / 2, -et / 2]) {
          await new Promise((b) => requestAnimationFrame(b));
          let h = new Uint8Array(a * a * 4),
            m = e.yaw,
            w = e.pitch,
            v = e.now;
          (e.use(!1),
            (e.yaw = u),
            (e.pitch = 0.04),
            e.pose(),
            e.shade(),
            e.project({ s: r, x: 0, y: 0, cx: a / 2, cy: a / 2 }, a, a),
            i.setRenderTarget(n),
            i.clear(),
            i.render(e.scene, e.cam),
            i.readRenderTargetPixels(n, 0, 0, a, a, h),
            i.setRenderTarget(null),
            e.use(v === "full"),
            (e.yaw = m),
            (e.pitch = w));
          let x = document.createElement("canvas");
          ((x.width = x.height = a), x.getContext("2d").putImageData(fi(h, a), 0, 0), f.push(x));
        }
      } finally {
        (n.dispose(), this.wake());
      }
      return f;
    }
    layout(t, e, i, s) {
      if (((this.W = t), (this.H = e), (this.hero = i), this.quality(!0), this.st.cloth)) {
        let a = this.fit();
        for (let [n, r] of [
          [this.vs, a.s],
          [this.cx, a.cx],
          [this.cy, a.cy],
        ])
          ((n.to = r), s && n.jump(r));
      }
      this.wake();
    }
    get dpr() {
      let t = devicePixelRatio || 1;
      return Math.min(this.st.maxDpr, this.coarse ? t : Math.max(2, t));
    }
    quality(t) {
      let [e, i] = Kt[this.level];
      (this.st.use(!t || e),
        this.st.size(this.W, this.H, t ? Math.max(0.75, this.dpr * i) : this.dpr));
    }
    rest = () => {
      if (this.raf || this.ptr.size || this.mode === "show" || !this.st.cloth) return;
      let t = this.prints;
      (this.soft.size &&
        ((t.calm = !0),
        t.draw(this.items, [...this.soft], this.st.u.uSewn.value > 0),
        this.soft.clear()),
        this.quality(!1),
        this.render());
    };
    async warm() {
      let t = () =>
        new Promise((e) => {
          let i = () => (this.raf || this.ptr.size ? setTimeout(i, 160) : ze(e));
          setTimeout(i, 260);
        });
      (await t(),
        await this.st.ready(),
        await t(),
        this.rest(),
        await t(),
        this.st.cloth.warm(),
        await t(),
        this.yarn.warm(this.st));
    }
    fit(t = this.hero) {
      let e = this.st.cloth.size;
      return {
        s: Math.min(t.h / (e[1] * 1.03), t.w / (e[0] * 1.1), 13),
        cx: t.x + t.w / 2,
        cy: t.y + t.h / 2,
        x: 0,
        y: 0,
      };
    }
    async wear(t, e) {
      let i = (this.want = t),
        [s] = await Promise.all([this.st.wear(t), this.st.first()]);
      if (this.want !== i) return;
      if (e) {
        this.dress(s);
        let n = this.fit();
        (this.vs.jump(n.s),
          this.cx.jump(n.cx),
          this.cy.jump(n.cy),
          this.yaw.jump(0),
          this.yaw.set(0.62, 0.5),
          (this.yaw.v = 1.5),
          this.pop.jump(1),
          this.wake());
        return;
      }
      this.pick(null);
      let a = Math.round(this.yaw.x / nt) * nt;
      ((this.swap = { c: s, from: this.yaw.x, to: a + nt, t: 0 }), this.wake());
    }
    dress(t) {
      if ((this.st.put(t), this.prints.free(), this.later)) {
        let e = this.later;
        ((this.later = null), this.place(e.map((i) => ({ ...i, fresh: !1 }))));
      }
      this.all();
    }
    all() {
      (this.items.forEach((t) => {
        t.map = null;
      }),
        this.redo());
    }
    colors(t, e) {
      let i = this.st.u,
        s = { uBase: It(t.base), uSleeve: It(t.sleeve || t.base), uTrim: It(t.trim || t.base) };
      if (((s.uCord = s.uTrim.clone()), e)) for (let a in s) i[a].value.copy(s[a]);
      else
        this.tw = this.tw
          .filter((a) => a.id !== "c")
          .concat({
            id: "c",
            t: 0,
            d: 0.38,
            f: Object.entries(s).map(([a, n]) => [i[a].value, i[a].value.clone(), n]),
          });
      this.wake();
    }
    inks(t, e) {
      let i = this.st.u.uInk.value,
        s = t.map((a, n) => [i[n], i[n].clone(), It(a)]);
      (e
        ? s.forEach(([a, , n]) => a.copy(n))
        : (this.tw = this.tw.filter((a) => a.id !== "i").concat({ id: "i", t: 0, d: 0.38, f: s })),
        this.wake());
    }
    pattern(t, e = 1, i) {
      let s = this.st.u;
      if (!t)
        return (
          this.pat &&
            (this.tw = this.tw
              .filter((u) => u.id !== "p" && u.id !== "s")
              .concat({
                id: "p",
                t: 0,
                d: 0.3,
                n: (u) => {
                  s.uPatOn.value = 1 - u;
                },
              })),
          (this.pat = null),
          this.wake()
        );
      let a = ve[t].cm * e,
        n = oi(t, ve[t].cm > 30 && !this.lean ? 2048 : 1024),
        r = this.pat === t;
      if (((this.pat = t), (this.patK = a), r && s.uPat.value === n.t)) {
        let u = s.uPatCm.value;
        return (
          i
            ? (s.uPatCm.value = a)
            : Math.abs(u - a) > 0.01 &&
              (this.tw = this.tw
                .filter((h) => h.id !== "s")
                .concat({
                  id: "s",
                  t: 0,
                  d: 0.3,
                  n: (h) => {
                    s.uPatCm.value = u + (a - u) * h;
                  },
                })),
          this.wake()
        );
      }
      if (r && !n.t) return;
      let f = (u) => {
        if (this.pat !== t || this.gone) return;
        (ri(t),
          (s.uPat.value = u),
          (s.uPatOn.value = 1),
          (s.uPatFade.value = hi[t] || 0),
          (s.uPatCm.value = this.patK),
          (this.tw = this.tw.filter((m) => m.id !== "p" && m.id !== "s")));
        let h = this.st.cloth;
        if (i || !h) s.uDyeW.value = 0;
        else {
          s.uDyeW.value = 9;
          let m = h.lo - 10,
            w = h.hi + 12;
          ((s.uDye.value = m),
            this.tw.push({
              id: "p",
              t: 0,
              d: 0.75,
              n: (v) => {
                ((s.uDye.value = m + (w - m) * v), v === 1 && (s.uDyeW.value = 0));
              },
            }));
        }
        this.wake();
      };
      ((n.swap = (u, h) => {
        s.uPat.value === h && ((s.uPat.value = u), this.wake());
      }),
        (this.inked = n),
        (this.inking = n.then(() => n.fine)),
        n.t ? f(n.t) : n.then(f));
    }
    dyed() {
      let t = this.tw.filter((e) => e.id === "p" || e.id === "s");
      ((this.tw = this.tw.filter((e) => !t.includes(e))), t.forEach((e) => e.n(1)));
    }
    place(t) {
      return (this.placing = this._place(t));
    }
    async _place(t) {
      let e = (this.turn_ = (this.turn_ || 0) + 1),
        i = await Promise.all(
          t.map((r) => {
            let f = Ye(r.art),
              u = Pt(120)
                .then(() => ai(r.art))
                .catch(() => null);
            return (f.catch(() => {}), Promise.race([f, u.then((h) => h || f)]).catch(() => null));
          }),
        );
      if (e !== this.turn_ || this.gone) return this.placing;
      if (this.st.cloth && this.want !== this.st.cloth.kind) {
        this.later = t;
        return;
      }
      let s = new Map(this.items.map((r) => [r.id, r])),
        a = [],
        n = !1;
      (t.forEach((r, f) => {
        let u = Ht.get(r.art.src) || i[f];
        if (!u) {
          n = !0;
          return;
        }
        if (u.small) {
          let m = r.id;
          Ye(r.art).then(
            (w) => {
              let v = this.items.find((x) => x.id === m && x.art === u);
              v && !this.gone && ((v.art = w), (v.tex = w.tex), this.redo(v.side), this.think());
            },
            () => {},
          );
        }
        let h = s.get(r.id) || { id: r.id, pop: 1, a: 1 };
        (Object.assign(h, {
          side: r.side,
          x: r.x,
          y: r.y,
          w: r.w,
          r: r.r,
          flip: r.flip,
          tex: u.tex,
          asp: u.asp,
          art: u,
          src: r.art,
          map: null,
        }),
          !s.has(r.id) &&
            r.fresh &&
            ((h.sp = new vt(1.5, 0.34, 0.68)), (h.sp.to = 1), (h.pop = 1.5), (h.a = 0)),
          a.push(h));
      }),
        (this.items = a),
        this.sel && !a.some((r) => r.id === this.sel) && this.pick(null),
        this.redo(),
        this.wake(),
        this.think(),
        n && Pt(1500).then(() => e === this.turn_ && !this.gone && this.place(t)),
        this.spare());
    }
    spare() {
      if (Ht.size < 14) return;
      let t = new Set(this.items.map((e) => e.art.src));
      for (let [e, i] of Ht) {
        if (Ht.size < 10) break;
        t.has(e) || (i.tex.dispose(), St.get(e)?.tex.dispose(), St.delete(e), Ht.delete(e));
      }
    }
    spot(t, e, i, s, a, n) {
      let r = this.st.cloth,
        f = this.prints.anchor(t),
        u = {};
      return Je((h, m) => (r.at(t, f[0] + h, f[1] + m, u), u.in), n, t, e, i, s, a);
    }
    think() {
      let t = (e) => {
        let i = this.items.find((s) => s.art && !s.art.small && !St.has(s.art.src));
        if (!(!i || this.mode === "show")) {
          if (this.raf || this.ptr.size) return setTimeout(() => ze(t), 120);
          (Ds(i.art), ze(t));
        }
      };
      (clearTimeout(this.tt), (this.tt = setTimeout(() => ze(t), 350)));
    }
    redo(t) {
      (t === void 0 ? [0, 1, 2, 3].forEach((e) => this.dirty.add(e)) : this.dirty.add(t),
        this.wake());
    }
    get item() {
      return this.items.find((t) => t.id === this.sel);
    }
    pick(t) {
      this.sel !== t && ((this.sel = t), this.ui.select(t), this.wake());
    }
    side() {
      let t = ((this.yaw.to % nt) + nt) % nt;
      return this.mode === "result"
        ? [0, 2, 1, 3][Math.round(t / (et / 2)) % 4]
        : t > et / 2 && t < et * 1.5
          ? 1
          : 0;
    }
    turn(t) {
      let e = this.yaw.x,
        i = [0, et, et / 2, -et / 2][t],
        s = i + Math.round((e - i) / nt) * nt;
      (Math.abs(s - e) < 0.02 && (s = i + Math.round((e - i) / nt) * nt),
        this.yaw.set(0.62, 0.8),
        (this.yaw.to = s),
        (this.pitch.to = 0.07),
        this.ui.side(t),
        this.wake());
    }
    local(t) {
      let e = this.canvas.getBoundingClientRect();
      return [t.clientX - e.left, t.clientY - e.top];
    }
    cast(t, e) {
      let { st: i } = this,
        s = new Yt((t / this.W) * 2 - 1, 1 - (e / this.H) * 2);
      (i.pose(), i.project(), this.ray.setFromCamera(s, i.cam));
      let a = new ge().copy(i.body.matrixWorld).invert();
      return i.cloth.hit(this.ray.ray.clone().applyMatrix4(a));
    }
    inside(t, e, i = 0.6) {
      if (!e || e.side !== t.side) return !1;
      let [s, a] = this.prints.where(t),
        n = e.u - s,
        r = e.v - a,
        f = Math.cos(-t.r),
        u = Math.sin(-t.r),
        h = n * f - r * u,
        m = n * u + r * f;
      return Math.abs(h) < t.w / 2 + i && Math.abs(m) < (t.w * t.asp) / 2 + i;
    }
    down = (t) => {
      if (this.mode === "show" || !this.st.cloth || this.swap) return;
      let [e, i] = this.local(t);
      try {
        this.canvas.setPointerCapture(t.pointerId);
      } catch {}
      (this.ptr.set(t.pointerId, { x: e, y: i }), (this.moved = !1));
      let s = [...this.ptr.values()];
      if (s.length === 2) {
        let r = this.mode === "edit" && this.item;
        ((this.pin = {
          d: Math.hypot(s[0].x - s[1].x, s[0].y - s[1].y),
          a: Math.atan2(s[0].y - s[1].y, s[0].x - s[1].x),
          w: r?.w,
          r: r?.r,
          z: this.zoom.x,
          i: r,
        }),
          (this.grab = null),
          (this.spin = null),
          r && this.ui.begin());
        return;
      }
      this.t0 = performance.now();
      let a = this.mode === "edit" ? this.cast(e, i) : null,
        n = null;
      if (a) {
        let r = this.item;
        r && this.inside(r, a)
          ? (n = r)
          : (n = [...this.items].reverse().find((f) => this.inside(f, a, 0.2)));
      }
      if (n) {
        let [r, f] = this.prints.where(n);
        ((this.grab = { i: n, du: r - a.u, dv: f - a.v, was: this.sel === n.id }),
          this.pick(n.id),
          this.ui.begin(),
          this.lift(n, 1.045));
      } else
        ((this.spin = {
          x: e,
          y: i,
          yaw: this.yaw.x,
          p: this.pitch.x,
          vx: 0,
          lx: e,
          lt: t.timeStamp,
        }),
          this.yaw.set(0.62, 0.82),
          (this.yaw.v = 0),
          (this.yaw.to = this.yaw.x));
      ((this.canvas.style.cursor = "grabbing"), this.wake());
    };
    lift(t, e) {
      ((t.sp ||= new vt(t.pop, 0.28, 0.7)), (t.sp.to = e), this.wake());
    }
    move = (t) => {
      let e = this.ptr.get(t.pointerId),
        [i, s] = this.local(t);
      if (!e) {
        if (t.pointerType === "mouse" && this.mode === "edit" && this.st.cloth && !this.swap) {
          let n = this.cast(i, s);
          this.canvas.style.cursor =
            n && this.items.some((r) => this.inside(r, n, 0.2)) ? "move" : "grab";
        }
        return;
      }
      Math.hypot(i - e.x, s - e.y) > 0 && ((e.x = i), (e.y = s));
      let a = [...this.ptr.values()];
      if (this.pin && a.length === 2) {
        let n = this.pin,
          r = Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y),
          f = Math.atan2(a[0].y - a[1].y, a[0].x - a[1].x);
        if (n.i)
          ((n.i.w = Rt((n.w * r) / n.d, 3, 46)),
            (n.i.r = n.r - (f - n.a)),
            this.dirty.add(n.i.side));
        else {
          let u = (n.z * r) / n.d;
          this.zoom.jump(u < 1 ? 1 - (1 - u) * 0.35 : Math.min(2.6, u));
        }
        return ((this.moved = !0), this.wake());
      }
      if (this.grab) {
        let n = this.cast(i, s),
          r = this.grab;
        if (!this.moved && this.start(i, s, r)) return;
        if (((this.moved = !0), n && n.side < 4 && !n.back)) {
          let f = r.i;
          n.side !== f.side &&
            (this.dirty.add(f.side), (f.side = n.side), (r.du *= 0.2), (r.dv *= 0.2));
          let u = this.prints.anchor(f.side);
          ((f.x = n.u + r.du - u[0]), (f.y = n.v + r.dv - u[1]));
          let h = f.side < 2 && Math.abs(f.x) < 0.9;
          (h && (f.x = 0),
            h !== !!this.mid && ((this.mid = h), navigator.vibrate?.(6)),
            this.dirty.add(f.side));
        }
        return this.wake();
      }
      if (this.spin) {
        let n = this.spin;
        Math.abs(i - n.x) + Math.abs(s - n.y) > 4 && (this.moved = !0);
        let r = 3.6 / Math.min(this.W, 460),
          f = Math.max(1, t.timeStamp - n.lt) / 1e3;
        ((n.vx = n.vx * 0.6 + (((i - n.lx) * r) / f) * 0.4),
          (n.lx = i),
          (n.lt = t.timeStamp),
          this.yaw.jump(n.yaw + (i - n.x) * r));
        let u = n.p + (s - n.y) * 0.0045;
        (this.pitch.jump(
          u > 0.42 ? 0.42 + (u - 0.42) * 0.3 : u < -0.22 ? -0.22 + (u + 0.22) * 0.3 : u,
        ),
          this.wake());
      }
    };
    start(t, e, i) {
      return ((i.x ??= t), (i.y ??= e), Math.hypot(t - i.x, e - i.y) < 3);
    }
    up = (t) => {
      if (this.ptr.delete(t.pointerId)) {
        if (((this.canvas.style.cursor = ""), this.pin)) {
          (this.pin.i ? this.ui.commit(this.items) : (this.zoom.to = 1), (this.pin = null));
          let e = [...this.ptr.values()][0];
          return (
            e &&
              (this.spin = {
                x: e.x,
                y: e.y,
                yaw: this.yaw.x,
                p: this.pitch.x,
                vx: 0,
                lx: e.x,
                lt: t.timeStamp,
              }),
            (this.moved = !0),
            this.wake()
          );
        }
        if (this.grab)
          return (
            this.lift(this.grab.i, 1),
            this.moved && this.ui.commit(this.items),
            (this.grab = null),
            (this.mid = !1),
            this.wake()
          );
        if (this.spin) {
          let e = this.spin;
          if (((this.spin = null), !this.moved))
            return (
              this.mode === "edit" && this.pick(null),
              (this.yaw.to = this.yaw.x),
              this.wake()
            );
          t.timeStamp - e.lt > 90 && (e.vx = 0);
          let i = this.yaw.x + e.vx * 0.26,
            s = this.mode === "result" ? et / 2 : et,
            a = Math.round(i / s) * s;
          (Math.abs(i - a) < 0.42 && (i = a),
            (this.yaw.v = e.vx),
            this.yaw.set(0.72, 0.92),
            (this.yaw.to = i),
            (this.pitch.to = Rt(this.pitch.x, -0.12, 0.3)),
            this.ui.side(this.side()),
            this.wake());
        }
      }
    };
    wheel = (t) => {
      if (this.mode === "show" || !this.st.cloth) return;
      t.preventDefault();
      let e = this.mode === "edit" && this.item;
      (e
        ? ((e.w = Rt(e.w * Math.exp(-t.deltaY * 0.0015), 3, 46)),
          this.dirty.add(e.side),
          clearTimeout(this.wt),
          (this.wt = setTimeout(() => this.ui.commit(this.items), 260)))
        : (this.zoom.to = Rt(this.zoom.to * Math.exp(-t.deltaY * 0.0014), 1, 2.6)),
        this.wake());
    };
    handle = (t) => {
      let e = this.item;
      if (!e) return;
      (t.stopPropagation(), t.preventDefault());
      let [i, s] = this.mid2,
        a = t.currentTarget,
        n = this.local(t),
        r = Math.hypot(n[0] - i, n[1] - s),
        f = Math.atan2(n[1] - s, n[0] - i),
        u = e.w,
        h = e.r;
      (a.setPointerCapture(t.pointerId), this.ui.begin());
      let m = (v) => {
          let x = this.local(v);
          e.w = Rt((u * Math.hypot(x[0] - i, x[1] - s)) / r, 3, 46);
          let b = h - (Math.atan2(x[1] - s, x[0] - i) - f),
            M = (Math.round(b / (et / 4)) * et) / 4;
          (Math.abs(b - M) < 0.05 && (b = M), (e.r = b), this.dirty.add(e.side), this.wake());
        },
        w = () => {
          (a.removeEventListener("pointermove", m),
            a.removeEventListener("pointerup", w),
            a.removeEventListener("pointercancel", w),
            this.ui.commit(this.items));
        };
      (a.addEventListener("pointermove", m),
        a.addEventListener("pointerup", w),
        a.addEventListener("pointercancel", w));
    };
    wake() {
      !this.raf &&
        !this.held &&
        (clearTimeout(this.rt),
        (this.last = 0),
        (this.n = 0),
        this.st.cloth && this.W && this.quality(!0),
        (this.raf = requestAnimationFrame(this.tick)));
    }
    tick = (t) => {
      if (((this.raf = 0), this.held)) return;
      if (this.hurry && this.job && this.level === Kt.length - 1)
        return ((this.last = 0), (this.n = 0), void (this.raf = requestAnimationFrame(this.tick)));
      let e = this.last ? Math.min(0.05, (t - this.last) / 1e3) : 1 / 60;
      if ((this.last && this.pace(t - this.last), (this.last = t), !this.st.cloth || !this.W))
        return;
      let i = this.step(e);
      (this.render(),
        i ? (this.raf = requestAnimationFrame(this.tick)) : (this.rt = setTimeout(this.rest, 150)));
    };
    pace(t) {
      if (
        ++this.n < 3 ||
        t > 260 ||
        this.level === Kt.length - 1 ||
        ((this.sum = (this.n === 3 ? 0 : this.sum) + t),
        (this.cnt = this.n === 3 ? 1 : this.cnt + 1),
        this.cnt < 8)
      )
        return;
      let e = this.sum / this.cnt;
      if (((this.n = 2), e > 21)) {
        ((this.level = Math.min(Kt.length - 1, this.level + (e > 45 ? 2 : 1))), (this.n = -2));
        try {
          localStorage.setItem(Us, this.level);
        } catch {}
        this.quality(!0);
      }
    }
    step(t) {
      if (this.mode === "show")
        return (
          (this.clock += t),
          this.clock >= this.film.T ? (this.finish(), !0) : (this.film.seek(this.clock), !0)
        );
      let e = !1,
        { st: i } = this;
      if (this.swap) {
        let s = this.swap;
        s.t += t / 0.78;
        let a = Rt(s.t, 0, 1),
          n = a < 0.5 ? 8 * a ** 4 : 1 - (-2 * a + 2) ** 4 / 2;
        if ((this.yaw.jump(s.from + (s.to - s.from) * n), !s.done && n >= 0.25)) {
          ((s.done = !0), this.dress(s.c));
          let r = this.fit();
          ((this.vs.to = r.s), (this.cx.to = r.cx), (this.cy.to = r.cy));
        }
        ((this.pop.x = 1 - 0.07 * Math.sin(et * a)),
          (this.pop.to = 1),
          a >= 1 && ((this.swap = null), this.yaw.jump(s.to % nt), this.ui.side(0)),
          (e = !0));
      } else this.spin || (e = this.yaw.step(t) || e);
      this.spin || (e = this.pitch.step(t) || e);
      for (let s of [this.vs, this.cx, this.cy, this.zoom]) e = s.step(t) || e;
      (this.swap || (e = this.pop.step(t) || e),
        (this.tw = this.tw.filter((s) => {
          s.t = Math.min(1, s.t + t / s.d);
          let a = 1 - (1 - s.t) ** 3;
          return (
            s.n ? s.n(a) : s.f.forEach(([n, r, f]) => n.lerpVectors(r, f, a)),
            (e = !0),
            s.t < 1
          );
        })));
      for (let s of this.items)
        if (s.sp) {
          let a = s.sp.step(t);
          ((s.pop = s.sp.x),
            (s.a = Math.min(1, s.a + t / 0.12)),
            this.dirty.add(s.side),
            !a && s.a >= 1 && (s.sp = null),
            (e = !0));
        }
      return e || this.ptr.size > 0;
    }
    render() {
      let { st: t } = this;
      if (
        this.mode !== "show" &&
        ((t.yaw = this.yaw.x),
        (t.pitch = this.pitch.x),
        Object.assign(t.view, {
          s: this.vs.x * this.pop.x * this.zoom.x,
          cx: this.cx.x,
          cy: this.cy.x,
          x: 0,
          y: 0,
        }),
        this.dirty.size)
      ) {
        let e = this.prints;
        ((e.quick = this.level > 0),
          (e.calm = this.mode === "result"),
          e.draw(this.items, [...this.dirty], t.u.uSewn.value > 0),
          e.calm || this.dirty.forEach((i) => this.soft.add(i)),
          this.dirty.clear());
      }
      (t.draw(), this.frame());
    }
    frame() {
      let t = this.ui,
        e = this.mode === "edit" && !this.swap && this.item,
        i = t.frame.size,
        s = t.floor;
      if (s) {
        let R = this.st.view,
          C = this.st.cloth,
          D = C.size[0] * 0.62 * R.s;
        ((s.style.transform = `translate(${R.cx - R.x * R.s - 100}px,${R.cy + (C.size[1] / 2 + 1.6 + R.y) * R.s - 14}px) scale(${D / 200},${D / 320})`),
          (s.style.opacity =
            this.mode === "show"
              ? Math.max(1 - this.clock / 0.25, this.film.floor || 0)
              : this.pop.x));
      }
      if (!e) {
        i.style.visibility !== "hidden" && (i.style.visibility = "hidden");
        return;
      }
      let { st: a } = this,
        [n, r] = this.prints.where(e),
        f = Math.cos(e.r),
        u = Math.sin(e.r),
        h = {},
        m = new J(),
        w = (R, C) => (
          a.cloth.at(e.side, n + R * f - C * u, r + R * u + C * f, h),
          m.copy(h.p).addScaledVector(h.n, 0.2).applyMatrix4(a.body.matrixWorld).project(a.cam),
          [((m.x + 1) / 2) * this.W, ((1 - m.y) / 2) * this.H]
        ),
        v = w(0, 0),
        x = h.n.clone().transformDirection(a.body.matrixWorld).z,
        b = w(0.6, 0),
        M = w(0, -0.6),
        k = ((e.w * e.pop) / 2 + 0.5) / 0.6,
        d = ((e.w * e.asp * e.pop) / 2 + 0.5) / 0.6;
      this.mid2 = v;
      let E = v[0] + (b[0] - v[0]) * k + (M[0] - v[0]) * d,
        S = v[1] + (b[1] - v[1]) * k + (M[1] - v[1]) * d,
        P = Rt((x - 0.16) / 0.2, 0, 1);
      ((i.style.visibility = P ? "visible" : "hidden"),
        (i.style.opacity = P),
        (i.style.transform = `translate(${Rt(E, 26, this.W - 26).toFixed(1)}px,${Rt(S, 26, this.H - 26).toFixed(1)}px)`));
    }
    kick(t = 0.5) {
      this.swap ||
        this.mode !== "edit" ||
        (this.yaw.set(0.62, 0.5),
        (this.yaw.v += 1.7 * t * (this.flip = -(this.flip || 1))),
        this.wake());
    }
    show(t) {
      this.kick(t === "sleeve" ? 1 : 0.5);
    }
    twirl() {
      if (this.swap || this.mode !== "edit") return;
      let t = Math.round(this.yaw.x / nt);
      (Math.abs(this.yaw.x) > 40 && this.yaw.jump(this.yaw.x - t * nt),
        this.yaw.set(0.95, 0.86),
        (this.yaw.to = (Math.round(this.yaw.x / nt) + 1) * nt),
        this.ui.side(0),
        this.wake());
    }
    async prepare() {
      await Promise.all(
        this.items.map(async (t) => {
          if (t.art.small) {
            let e = await Promise.race([Ye(t.src), Pt(6e3)]).catch(() => null);
            e && ((t.art = e), (t.tex = e.tex));
          }
        }),
      );
      for (let t of this.items) {
        let e = Ds(t.art);
        ((t.plan = e), (t.map = e.tex), (t.t = 1), await 0);
      }
    }
    async print(t, e) {
      for (this.pick(null); this.swap || this.want !== this.st.cloth.kind;)
        await new Promise((u) => setTimeout(u, 40));
      (await this.placing,
        await Promise.race([this.inked, Pt(6e3)]),
        this.dyed(),
        await this.prepare(),
        this.zoom.jump(1),
        this.items.forEach((u) => {
          ((u.sp = null), (u.pop = 1), (u.a = 1));
        }),
        this.soft.clear(),
        this.dirty.clear(),
        (this.prints.calm = !0),
        (this.prints.quick = !1),
        (this.prints.dense = this.lean ? 30 : 42),
        (this.prints.px = this.tired ? 1280 : this.coarse ? 2048 : 2560),
        Ae.open(this.coarse),
        this.prints.draw(this.items));
      let i = this.fit(t);
      this.after = t;
      let s = this.st,
        a = s.u,
        n = (u) => 0.3 * u[0] + 0.59 * u[1] + 0.11 * u[2],
        r = [
          ...(this.pat ? a.uInk.value.slice(0, ve[this.pat].inks.length) : []),
          a.uBase.value,
          a.uSleeve.value,
          a.uTrim.value,
        ]
          .map((u) => u.toArray())
          .find((u) => n(u) < 0.5) || [0.42, 0.43, 0.47];
      if (
        ((this.film = new Pe(
          s,
          this.yarn,
          this.prints,
          this.items,
          r,
          { ...s.view },
          i,
          this.W,
          this.H,
        )),
        (this.clock = 0),
        (this.held = e),
        (this.mode = "show"),
        (this.to = i),
        e)
      )
        return;
      this.wake();
      let f = new Promise((u) => (this.end = u));
      return (this.hop && this.skip(), f);
    }
    finish() {
      ((this.hop = !1),
        this.film.done(),
        (this.mode = "result"),
        this.yaw.jump(0),
        this.yaw.set(0.62, 0.8),
        this.pitch.jump(0.07),
        this.pop.jump(1),
        this.vs.jump(this.to.s),
        this.cx.jump(this.to.cx),
        this.cy.jump(this.to.cy),
        (this.hero = this.after),
        this.ui.side(0),
        this.end?.(),
        (this.end = null),
        this.wake());
    }
    skip() {
      if (this.mode !== "show") {
        this.hop = !0;
        return;
      }
      ((this.clock = this.film.T),
        this.film.seek(this.clock),
        this.finish(),
        this.pop.jump(0.93),
        (this.pop.to = 1));
    }
    again() {
      ((this.mode = "edit"),
        (this.st.u.uSewn.value = 0),
        this.prints.unsew(),
        this.items.forEach((t) => {
          ((t.map = null), (t.t = 1));
        }),
        (this.prints.dense = 30),
        (this.prints.px = this.tired ? 1024 : this.coarse ? 1280 : 1792),
        this.redo(),
        this.turn(0));
    }
    stop() {
      this.job = null;
    }
    rested() {
      this.job || Ae.close();
    }
    async calm(t) {
      for (; this.job === t && !this.hurry && (this.raf || this.ptr.size);)
        await new Promise((e) => requestAnimationFrame(e));
      await $e();
    }
    async shot(t) {
      let e = (this.job = {}),
        { st: i } = this,
        s = i.cloth,
        a = 5 * 1048576 - 6144,
        n = i.r,
        r = performance.now(),
        f = [0, et, et / 2, -et / 2][t],
        u = () => {
          if (this.job !== e || this.gone) throw 0;
        };
      (await Promise.race([
        i.ready(),
        (async () => {
          for (
            let x = 0, b = 0;
            !i.full && x < 180 && b < (this.level === Kt.length - 1 ? 1 : 30);
            x++
          )
            (await Pt(50), this.hurry && b++);
        })(),
      ]),
        await Promise.race([this.inking, Pt(4e3)]),
        u(),
        await this.calm(e));
      let h = async (x, b, M) => {
          let k = new be(0, f, 0),
            d = new J(),
            E = 1e9,
            S = -1e9,
            P = 1e9,
            R = -1e9;
          for (let K = 0; K < s.P.length; K += 9) {
            d.set(s.P[K], s.P[K + 1], s.P[K + 2]).applyEuler(k);
            let q = 330 / (330 - d.z);
            ((E = Math.min(E, d.x * q)),
              (S = Math.max(S, d.x * q)),
              (P = Math.min(P, d.y * q)),
              (R = Math.max(R, d.y * q)));
          }
          let C = 3,
            D = x / (R - P + C * 2),
            A = Math.round(D * (S - E + C * 2)),
            _ = (C - E) * D,
            $ = (R + C) * D,
            G = this.lean ? 200 : 320,
            U = Math.ceil(x / G),
            W = new Et(A, G, { samples: 4, generateMipmaps: !1 }),
            X = Ae.sheet(A, x),
            st = performance.now();
          try {
            let K = [];
            for (let q = 0; q < U; q++) {
              (await this.calm(e), u());
              let Y = q * G,
                ot = Math.min(G, x - Y),
                B = i.now,
                dt = i.yaw,
                tt = i.pitch,
                L = new Uint8Array(A * ot * 4);
              (i.use(b),
                (i.yaw = f),
                (i.pitch = 0),
                i.pose(),
                i.shade(),
                i.project({ s: D, x: 0, y: 0, cx: _, cy: $ - Y }, A, G),
                n.setRenderTarget(W),
                n.clear(),
                n.render(i.scene, i.cam));
              let ct = ui(n, W, G - ot, A, ot, L);
              (n.setRenderTarget(null), i.use(B === "full"), (i.yaw = dt), (i.pitch = tt));
              let N = ct.then(() => X.strip(q, L, A, ot, q === U - 1));
              if (
                (N.catch(() => {}),
                K.push(N),
                q >= 2 && (await K[q - 2]),
                q ||
                  (await K[0], (this.cost = ((performance.now() - st) / (A * G)) * (b ? 0.7 : 1))),
                M)
              ) {
                let H = (performance.now() - st) / Math.max(1, q - 1 || 1);
                if (
                  ((this.cost = (H / (A * G)) * (b ? 0.7 : 1)),
                  this.hurry ? H * (U - q) > 2800 : H * U > 15e3)
                )
                  return null;
              }
            }
            return (await Promise.all(K), u(), await X.done(a));
          } finally {
            (W.dispose(), X.end());
          }
        },
        m = this.level === Kt.length - 1,
        w = () =>
          Math.round(
            Math.min(2200, Math.max(1500, this.cost ? Math.sqrt(3e3 / this.cost / 0.85) : 1700)),
          ),
        v = async () =>
          (!(this.hurry && m) && (await h(this.tired > 1 ? 2200 : 3e3, i.full && !m, !0))) ||
          (await h(w(), i.full));
      try {
        return await v().catch((x) => {
          if (x === "press") return v();
          throw x;
        });
      } finally {
        ((this.hurry = !1), this.job === e && (this.job = null), this.wake());
      }
    }
  },
  ui = async (c, t, e, i, s, a) => {
    if (document.hidden) return c.readRenderTargetPixels(t, 0, e, i, s, a);
    let n = c.getContext(),
      r = n.PIXEL_PACK_BUFFER,
      f = n.createBuffer();
    (c.setRenderTarget(t),
      n.bindFramebuffer(n.READ_FRAMEBUFFER, c.properties.get(t).__webglFramebuffer),
      n.bindBuffer(r, f),
      n.bufferData(r, a.byteLength, n.STREAM_READ),
      n.readPixels(0, e, i, s, n.RGBA, n.UNSIGNED_BYTE, 0),
      n.bindBuffer(r, null),
      c.setRenderTarget(null));
    let u = n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE, 0);
    n.flush();
    try {
      for (let h = 0; ; h++) {
        let m = n.clientWaitSync(u, 0, 0);
        if (m === n.WAIT_FAILED || n.isContextLost()) throw 0;
        if (m !== n.TIMEOUT_EXPIRED) break;
        await (h < 40 ? Pt(4) : Pt(12));
      }
      (n.bindBuffer(r, f), n.getBufferSubData(r, 0, a), n.bindBuffer(r, null));
    } finally {
      (n.deleteSync(u), n.deleteBuffer(f));
    }
  },
  $e = (() => {
    let c = new MessageChannel(),
      t = [];
    return (
      (c.port1.onmessage = () => t.shift()()),
      () =>
        new Promise((e) => {
          (t.push(e), c.port2.postMessage(0));
        })
    );
  })();
function fi(c, t) {
  let e = new ImageData(t, t);
  return (e.data.set(new Uint8ClampedArray(Ge(c, t, t).buffer)), e);
}
var Ae = {
  ws: null,
  k: 0,
  open(c) {
    if (this.ws) return;
    let t = Math.max(1, Math.min(c ? 3 : 4, (navigator.hardwareConcurrency || 4) - 1)),
      e = (this.wait = new Map());
    this.ws = [];
    try {
      for (let i = 0; i < t; i++) {
        let s = new Worker(new URL("press.js", document.baseURI), { type: "module" });
        ((s.onmessage = ({ data: a }) => {
          let n = a.k + " " + a.i;
          (e.get(n)?.[0](a), e.delete(n));
        }),
          (s.onerror = () => {
            (this.ws.forEach((a) => a.terminate()),
              (this.ws = []),
              e.forEach((a) => a[1]("press")),
              e.clear());
          }),
          this.ws.push(s));
      }
    } catch {
      this.ws = [];
    }
  },
  close() {
    (this.ws?.forEach((c) => c.terminate()), (this.ws = null));
  },
  sheet(c, t) {
    this.open(matchMedia("(pointer:coarse)").matches);
    let e = ++this.k,
      i = [0, 0, 0, 0],
      s = [],
      a = this.ws,
      n = (f, u, h) =>
        new Promise((m, w) => {
          (this.wait.set(e + " " + f, [m, w]),
            a[f % a.length].postMessage({ k: e, i: f, ...u }, h));
        }),
      r = !a.length;
    return {
      strip: async (f, u, h, m, w) => {
        let v = (s[f] = { h: m, last: w }),
          x;
        (r
          ? (await $e(), (v.px = Ge(u, h, m)), (x = bs(v.px, h, m)))
          : (x = (await n(f, { b: u.buffer, W: h, h: m }, [u.buffer])).g),
          x.forEach((b, M) => (i[M] += b)));
      },
      done: async (f) => {
        let u = 1;
        for (; u < 4 && i[u - 1] * 1.03 > f;) u++;
        for (; ; u++) {
          let h = [];
          if (r) for (let w of s) (await $e(), h.push(Es(w.px, c, w.h, u, w.last)));
          else
            h.push(
              ...(await Promise.all(s.map((w, v) => n(v, { q: u, last: w.last })))).map((w) => w.p),
            );
          let m = Ms(c, t, h);
          if (m.size <= f || u > 7) return m;
        }
      },
      end: () =>
        a.forEach((f) => {
          try {
            f.postMessage({ k: e, end: 1 });
          } catch {}
        }),
    };
  },
};
export { Ws as Studio, Ye as artOf };
