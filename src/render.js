// Vlastní pipeline: HDR scéna -> SSAO + objemové světlo -> bloom -> filmová kompozice.
import * as THREE from 'three';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
export const NS = 4, NP = 8;
const vs = 'varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
export class Pipeline {
  constructor(canvas) {
    const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false }); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.NoToneMapping; r.info.autoReset = false;
    this.scale = 1; this.q = 1; const o = { type: THREE.HalfFloatType };
    this.a = new THREE.WebGLRenderTarget(4, 4, { ...o, samples: 2, depthTexture: new THREE.DepthTexture(4, 4) }); this.b = new THREE.WebGLRenderTarget(4, 4, { ...o, depthBuffer: false });
    this.bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), .55, .75, .9);
    this.fog = new FullScreenQuad(new THREE.ShaderMaterial({ vertexShader: vs, depthTest: false, depthWrite: false, uniforms: { tC: { value: null }, tD: { value: null }, iP: { value: new THREE.Matrix4() }, cW: { value: new THREE.Matrix4() }, cam: { value: new THREE.Vector3() }, res: { value: new THREE.Vector2() }, t: { value: 0 }, dens: { value: .02 }, pr: { value: 1 }, ao: { value: 1 },
      sP: { value: Array.from({ length: NS }, () => new THREE.Vector4()) }, sD: { value: Array.from({ length: NS }, () => new THREE.Vector4()) }, sC: { value: Array.from({ length: NS }, () => new THREE.Vector3()) }, pP: { value: Array.from({ length: NP }, () => new THREE.Vector4()) }, pC: { value: Array.from({ length: NP }, () => new THREE.Vector3()) } },
      fragmentShader: `varying vec2 vUv; uniform sampler2D tC,tD; uniform mat4 iP,cW; uniform vec3 cam; uniform vec2 res; uniform float t,dens,pr,ao;
uniform vec4 sP[${NS}],sD[${NS}]; uniform vec3 sC[${NS}]; uniform vec4 pP[${NP}]; uniform vec3 pC[${NP}];
float hash(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec3 vp(vec2 u){vec4 p=iP*vec4(vec3(u,texture2D(tD,u).x)*2.-1.,1.);return p.xyz/p.w;}
void main(){ vec3 c=texture2D(tC,vUv).rgb, P=vp(vUv); float d=length(P), j=hash(gl_FragCoord.xy+fract(t)*61.);
 if(ao>.5&&d<22.){ vec2 e=1./res; vec3 r=vp(vUv+vec2(e.x,0.))-P,l=P-vp(vUv-vec2(e.x,0.)),u=vp(vUv+vec2(0.,e.y))-P,b=P-vp(vUv-vec2(0.,e.y)); vec3 N=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(u.z)<abs(b.z)?u:b)); float s=0.,R=.55/max(-P.z,.4); 
  for(int i=0;i<10;i++){float a=(float(i)+j)/10.,g=float(i)*2.4+j*6.283; vec2 o=vec2(cos(g),sin(g)*res.x/res.y)*a*R*.6; vec3 v=vp(vUv+o)-P; float q=dot(v,v); s+=max(0.,dot(N,v)-.02-.004*d)*max(0.,1.-q*1.8)/(q+.02);} c*=mix(1.,clamp(1.-s*.17,0.,1.),.95);}
 vec3 rd=normalize((cW*vec4(P,0.)).xyz); float D=min(d,26.); vec3 f=vec3(0.);
 for(int i=0;i<${NS};i++){ if(sP[i].w<=0.)continue; float len=min(sP[i].w,16.); vec3 o=cam-sP[i].xyz; float mx=min(D,length(o)+len),st=mx/12.; float acc=0.; for(int k=0;k<12;k++){ vec3 p=o+rd*st*(float(k)+j); float l=length(p); if(l>len)continue; float ct=dot(p,sD[i].xyz)/max(l,.001); float cone=smoothstep(sD[i].w,mix(sD[i].w,1.,.75),ct); if(cone>0.){acc+=cone*cone/(1.+l*l*.35)*(.35+1.3*n3((p+sP[i].xyz)*2.2+vec3(t*.12,-t*.07,t*.05)));} } f+=sC[i]*acc*st; }
 for(int i=0;i<${NP};i++){ if(pP[i].w<=0.)continue; vec3 o=pP[i].xyz-cam; float b=dot(o,rd),h=sqrt(max(dot(o,o)-b*b,.0))+.12; f+=pC[i]*pP[i].w*(atan((D-b)/h)-atan(-b/h))/h; }
 c=c*exp(-d*dens*1.6)+f*dens; gl_FragColor=vec4(max(c,0.),1.); }` }));
    this.fin = new FullScreenQuad(new THREE.ShaderMaterial({ vertexShader: vs, depthTest: false, depthWrite: false, uniforms: { tC: { value: null }, t: { value: 0 }, exp: { value: 1 }, hurt: { value: 0 }, fear: { value: 0 }, fade: { value: 0 }, lock: { value: 0 }, asp: { value: 1 }, gray: { value: 0 } },
      fragmentShader: `varying vec2 vUv; uniform sampler2D tC; uniform float t,exp,hurt,fear,fade,lock,asp,gray;
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 aces(vec3 v){mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);v=a*v;v=(v*(v+.0245786)-.000090537)/(v*(.983729*v+.432951)+.238081);return clamp(b*v,0.,1.);}
void main(){ vec2 u=vUv-.5; float r2=dot(u,u); u*=1.+r2*(-.05-.04*fear); vec2 w=u+.5; w.x+=sin(w.y*24.+t*9.)*.0012*fear*fear+(h(vec2(floor(w.y*90.),floor(t*24.)))-.5)*.05*step(.93,h(vec2(floor(w.y*14.),floor(t*18.))))*hurt; vec2 o=u*(.0022+.006*fear+.012*hurt)*(r2*3.+.15);
 vec3 c=vec3(texture2D(tC,w+o).r,texture2D(tC,w).g,texture2D(tC,w-o).b)*exp; c=aces(c*1.1);
 float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,.86-gray*.8); c=mix(c*vec3(.93,1.,1.05),c*vec3(1.04,1.,.94),smoothstep(0.,.55,l));
 c*=1.-smoothstep(.12,.62,r2*(1.+.7*fear))*.85; c=mix(c,vec3(.32,.0,.0)*(l+.12),hurt*smoothstep(.02,.4,r2)); 
 c=pow(max(c,0.),vec3(1./2.2)); float g=h(gl_FragCoord.xy+fract(t*7.)*431.)-.5; c+=g*mix(.062,.02,smoothstep(0.,.6,l));
 if(lock>0.){vec2 q=(vUv-.5)*vec2(asp,1.); float s=0.; for(int i=0;i<6;i++){float y=.2-float(i)*.075; s=max(s,(1.-smoothstep(.012,.021,abs(q.y-y)))*(1.-smoothstep(.55,.585,abs(q.x))));} c*=mix(1.,s,lock);}
 gl_FragColor=vec4(c*(1.-fade),1.); }` }));
    this.resize();
  }
  resize() { const w = innerWidth, h = innerHeight, p = Math.min(devicePixelRatio, 1.5) * this.scale; this.r.setPixelRatio(1); const W = Math.max(4, w * p | 0), Hh = Math.max(4, h * p | 0); this.r.setSize(W, Hh, false); this.a.setSize(W, Hh); this.b.setSize(W, Hh); this.bloom.setSize(W, Hh); this.fog.material.uniforms.res.value.set(W, Hh); this.fin.material.uniforms.asp.value = w / h; }
  render(scene, cam, t, dt) {
    const r = this.r, f = this.fog.material.uniforms, g = this.fin.material.uniforms; r.info.reset(); r.setRenderTarget(this.a); r.clear(); r.render(scene, cam);
    f.tC.value = this.a.texture; f.tD.value = this.a.depthTexture; f.iP.value.copy(cam.projectionMatrixInverse); f.cW.value.copy(cam.matrixWorld); f.cam.value.setFromMatrixPosition(cam.matrixWorld); f.t.value = t % 100; f.ao.value = this.q;
    r.setRenderTarget(this.b); this.fog.render(r); this.bloom.render(r, null, this.b, dt, false); g.tC.value = this.b.texture; g.t.value = t % 100; r.setRenderTarget(null); this.fin.render(r);
  }
}
