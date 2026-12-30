// Palco 3D do modo setas: um motor WebGL2 pequeno, sem bibliotecas, mais um kit de peças
// (malhas, materiais, dançarina articulada, bichinhos). O tema monta a cena com ele; nada aqui depende do relógio.
const criarPalco3D = (() => {
  const { sin, cos, PI, hypot, abs, min, max, floor, sqrt } = Math, TAU = PI * 2;
  // ---------- matrizes (coluna a coluna) ----------
  const mul = (...L) => L.reduce((a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; });
  const T = (x, y = 0, z = 0) => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]);
  const S = (x, y = x, z = x) => new Float32Array([x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1]);
  const RX = a => new Float32Array([1, 0, 0, 0, 0, cos(a), sin(a), 0, 0, -sin(a), cos(a), 0, 0, 0, 0, 1]);
  const RY = a => new Float32Array([cos(a), 0, -sin(a), 0, 0, 1, 0, 0, sin(a), 0, cos(a), 0, 0, 0, 0, 1]);
  const RZ = a => new Float32Array([cos(a), sin(a), 0, 0, -sin(a), cos(a), 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
  const ap = (m, [x, y, z]) => [m[0] * x + m[4] * y + m[8] * z + m[12], m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + m[14]];
  const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], sub = (a, b) => add(a, b, -1);
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const uni = a => { const l = hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  const persp = (f, asp, n, l) => { const k = 1 / Math.tan(f / 2); return new Float32Array([k / asp, 0, 0, 0, 0, k, 0, 0, 0, 0, (l + n) / (n - l), -1, 0, 0, 2 * l * n / (n - l), 0]); };
  const orto = (e, d, b, c, n, l) => new Float32Array([2 / (d - e), 0, 0, 0, 0, 2 / (c - b), 0, 0, 0, 0, -2 / (l - n), 0, -(d + e) / (d - e), -(c + b) / (c - b), -(l + n) / (l - n), 1]);
  const olhar = (o, a, up = [0, 1, 0]) => { const z = uni(sub(o, a)), x = uni(cruz(up, z)), y = cruz(z, x); return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, o), -dot(y, o), -dot(z, o), 1]); };
  // leva a origem para A e o eixo -y para B (para membros)
  const osso = (A, B, frente = [0, 0, 1]) => { const y = uni(sub(A, B)); let x = cruz(y, frente); if (hypot(...x) < .05) x = cruz(y, [1, 0, 0]); x = uni(x); const z = cruz(x, y); return new Float32Array([...x, 0, ...y, 0, ...z, 0, ...A, 1]); };

  const VS = `#version 300 es
layout(location=0) in vec3 p; layout(location=1) in vec3 n; layout(location=2) in vec2 uv;
uniform mat4 M,VP,LP; uniform vec2 guv; out vec3 wp,wn,op; out vec2 vt; out vec4 sp;
void main(){ vec4 w=M*vec4(p,1.); op=guv.x>0.?vec3(sin(uv.x*6.2832)*guv.x,uv.y*guv.y,cos(uv.x*6.2832)*guv.x):p*vec3(length(M[0].xyz),length(M[1].xyz),length(M[2].xyz)); wp=w.xyz; wn=transpose(inverse(mat3(M)))*n; vt=uv; sp=LP*w; gl_Position=VP*w; }`;
  const FS = `#version 300 es
precision highp float; precision highp sampler2DShadow;
in vec3 wp,wn,op; in vec2 vt; in vec4 sp; out vec4 cor;
uniform vec3 olho,base,emi,nev,ceu,chao,sheen; uniform vec4 mat; uniform vec4 luzP[5]; uniform vec3 luzC[5]; uniform vec3 solD,solC;
uniform sampler2D tex; uniform sampler2DShadow som; uniform vec4 opt; uniform vec2 desl; uniform float ortoCam,nevD;
uniform vec4 gr; uniform vec3 cor2;   // gr: tipo de superfície, escala, relevo, força da cor
float h31(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float vn(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fbm(vec3 p){ return vn(p)*.55+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.15; }
vec2 vor(vec3 p){ vec3 b=floor(p-.5); vec2 m=vec2(9.); for(int i=0;i<8;i++){ vec3 c=b+vec3(i&1,(i>>1)&1,(i>>2)&1); vec3 r=c+.2+.6*vec3(h31(c),h31(c+17.3),h31(c+41.7))-p; float d=length(r); if(d<m.x) m=vec2(d,m.x); else if(d<m.y) m.y=d; } return m; }
// superfícies: h = relevo (0 a 1), k = quanto entra da segunda cor, l = claro e escuro, r = aspereza a mais, e = brilho próprio na segunda cor
void grao(vec3 q,int t,vec3 V,out float h,out float k,out float l,out float r,out float e){
  h=0.; k=0.; l=1.; r=0.; e=0.; vec2 d=vec2(q.x+q.z*.83,q.y+q.z*.31);
  if(t==1){ vec2 v=vor(q); h=smoothstep(0.,.35,v.y-v.x); l=.62+.45*h; k=1.-h; r=.1*(1.-h); }                                  // couro
  else if(t==2){ float n=vn(q*vec3(1.,.13,1.)); h=.5+.5*sin(n*34.+vn(q*vec3(5.,.5,5.))*3.); k=.75*(1.-h); l=.78+.3*vn(q*vec3(9.,.7,9.)); }  // madeira
  else if(t==3){ float n=fbm(q*1.6); vec2 v=vor(q*.55); float c=smoothstep(0.,.07,v.y-v.x); h=n*.55+c*.45; l=.55+.75*n; k=1.-c; r=.1; }   // pedra
  else if(t==4){ float y=d.y*1.15,w=floor(y); vec2 c=vec2(fract(d.x+.5*mod(w,2.))-.5,fract(y)); float z=length(c*vec2(1.,.8)-vec2(0.,.55)); h=1.-smoothstep(.1,.62,z); l=.5+.7*h; k=smoothstep(.45,.62,z); }   // escama
  else if(t==5){ float n=vn(q*vec3(1.2,26.,1.2)); h=n; l=.8+.3*n; r=.22*(n-.35); }                                              // metal escovado
  else if(t==6){ float n=fbm(q*1.3); k=smoothstep(.47,.6,n); h=.5-.4*k+.3*vn(q*9.)*k; r=.4*k; l=.82+.3*vn(q*5.); }             // ferrugem, tinta gasta
  else if(t==7){ float n=vn(q*vec3(7.,1.3,7.))*.6+vn(q*vec3(15.,2.4,15.))*.4; h=n; l=.45+1.05*n; k=.6*smoothstep(.55,.25,n); r=.2; }   // pelo
  else if(t==8){ vec2 a=sin(d*6.2832); h=.5+.5*a.x*a.y; l=.72+.36*h; r=.15; }                                                   // tecido
  else if(t==9){ float n=vn(q*vec3(3.,2.,3.)),p=vn(q*6.),c=abs(vn(q*vec3(1.1,2.6,1.1)+4.)-.5)*2.; h=.35*n+.25*p+.4*smoothstep(0.,.22,c); k=.6*smoothstep(.42,.78,fbm(q*.35)); l=.84+.14*n+.08*smoothstep(0.,.2,c); }   // pele
  else if(t==10){ float n=vn(q*vec3(4.,.7,4.)); vec2 v=vor(q*2.2); float p=smoothstep(.06,.22,v.x); h=.5*n+.5*p; k=(1.-p)*.55+.35*smoothstep(.62,.8,n); l=.8+.3*n; }   // osso
  else if(t==11){ vec3 c=floor(q),f=abs(fract(q)-.5); vec3 a=step(.455,f); float b=max(a.x,max(a.y,a.z)),z=h31(c); h=1.-b; l=.65+.6*z-.35*b; e=step(.84,z)*(1.-b)*step(max(f.x,max(f.y,f.z)),.42); }   // painéis
  else if(t==12){ vec3 c=floor(q*3.); float z=h31(c); l=.75+.5*z; e=pow(fract(z*7.+dot(V,vec3(3.,5.,4.))),14.)*1.6; h=z; }     // purpurina
  else if(t==13){ vec2 v=vor(q); float c=v.y-v.x; h=smoothstep(0.,.2,c); l=.5+.6*fbm(q*2.); e=1.6*smoothstep(.13,.0,c)*(.6+.6*vn(q*.7)); r=.2; }   // lava, rachadura acesa
  else if(t==14){ float w=floor(d.y*2.); vec2 c=vec2(fract(d.x+.5*mod(w,2.)),fract(d.y*2.)); float a=smoothstep(0.,.05,min(c.x,1.-c.x))*smoothstep(0.,.1,min(c.y,1.-c.y)); h=a; k=1.-a; l=.7+.5*h31(vec3(floor(d.x+.5*mod(w,2.)),w,3.))+.15*vn(q*9.); r=.15; }   // tijolo
  else if(t==15){ float n=.5+.5*sin(q.y*30.+abs(q.x)*38.); h=n; l=.72+.35*n; k=.4*(1.-n); r=.15; }                             // pena
  else if(t==16){ k=smoothstep(.46,.54,abs(fract(d.y)-.5)*2.); h=.5+.5*sin(d.x*50.)*sin(d.y*50.); }                            // listras
  else if(t==17){ vec2 c=vec2(fract(d.x+.5*mod(floor(d.y),2.)),fract(d.y))-.5; k=1.-smoothstep(.24,.3,length(c)); h=.5+.5*sin(d.x*40.)*sin(d.y*40.); }   // bolinhas
  else if(t==18){ vec2 c=step(.5,fract(d)); k=abs(c.x-c.y); h=.5+.5*sin(d.x*40.)*sin(d.y*40.); }                               // xadrez
  else if(t==19){ float n=fbm(q*1.1); k=smoothstep(.42,.5,n)*(1.-smoothstep(.56,.64,n)); h=n; l=.85+.25*vn(q*8.); }            // manchas, camuflado
}
vec3 env(vec3 r,float ro){
  vec3 c=mix(chao,ceu,smoothstep(-.5,.7,r.y));
  c+=vec3(2.6,2.4,2.2)*smoothstep(.80-ro*.55,.90+ro*.25,dot(r,normalize(vec3(-.5,.62,.6))))*(1.-ro*.8);
  c+=vec3(1.5,1.1,.7)*smoothstep(.16+ro*.4,.03,abs(r.x-.72))*smoothstep(-.3,.2,r.y)*(1.-ro*.85);
  float f=.5+.5*sin(atan(r.x,r.z)*10.); c+=vec3(1.,.72,.35)*pow(f,10.)*smoothstep(.0,.25,r.y)*smoothstep(.6,.3,r.y)*1.3*(1.-ro);
  return c; }
float ggx(vec3 N,vec3 V,vec3 L,float a){ vec3 H=normalize(V+L); float nh=max(dot(N,H),0.),a2=a*a,d=nh*nh*(a2-1.)+1.; float k=(a+.5)*.5; float nl=max(dot(N,L),0.),nv=max(dot(N,V),.05);
  return a2/(3.1416*d*d)*nl/((nl*(1.-k)+k)*(nv*(1.-k)+k)*4.); }
void main(){
  vec3 V=ortoCam>.5?vec3(0.,0.,1.):normalize(olho-wp), N=normalize(wn); if(dot(N,V)<0.)N=-N;
  vec3 b=base; float al=opt.y;
  if(opt.x>.5){ vec4 q=texture(tex,vt+desl); vec3 qc=pow(q.rgb,vec3(2.2)); if(opt.x>1.5){ b=qc; al*=q.a; } else b=mix(b,qc,q.a);
    if(opt.w>.5){ vec3 z=opt.w>1.5?base*q.rgb:q.rgb; if(opt.w>1.5) al*=q.a; cor=vec4(z*al,opt.w>1.5?0.:al); return; } }
  float metal=mat.x, ro=mat.y; vec3 brl=vec3(0.);
  if(gr.x>.5||gr.z>0.){
    float gh,gk,gl,gre,ge; vec3 q=op*gr.y; if(gr.x>.5) grao(q,int(gr.x+.5),V,gh,gk,gl,gre,ge); else { gh=dot(b,vec3(.4,.5,.1)); gh=sqrt(gh); gk=0.; gl=1.; gre=0.; ge=0.; }
    float lj=1.-smoothstep(.3,1.3,length(fwidth(gr.x>.5?q:vec3((vt)*40.,0.))));   // longe some, para não cintilar
    vec3 sx=dFdx(wp),sy=dFdy(wp),r1=cross(sy,N),r2=cross(N,sx); float det=dot(sx,r1);
    N=normalize(abs(det)*N-gr.z*lj*sign(det)*(dFdx(gh)*r1+dFdy(gh)*r2)+N*1e-9);
    b=mix(b,mix(b,cor2,gk)*gl,gr.w); ro=clamp(ro+gre*gr.w,.05,1.); brl=cor2*ge*gr.w;
  }
  float a=max(.03,ro*ro);
  float s=1.;
  if(opt.z>.5&&wp.z>-4.2){ vec3 c=sp.xyz/sp.w*.5+.5; if(all(greaterThan(c,vec3(0.)))&&all(lessThan(c,vec3(1.)))){ s=0.; for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)s+=texture(som,vec3(c.xy+vec2(i,j)*.0011,c.z-.0022)); s/=9.; } }
  vec3 F0=mix(vec3(.045),b,metal); float nv=max(dot(N,V),0.); vec3 F=F0+(max(vec3(1.-ro),F0)-F0)*pow(1.-nv,5.);
  vec3 dif=b*(1.-metal);
  float w=mat.w, nl=dot(N,solD);
  vec3 c=dif*solC*mix(max(nl,0.),max((nl+w)/(1.+w),0.),1.)*mix(.18,1.,s);
  c+=dif*mat.w*vec3(1.,.35,.25)*.35*smoothstep(-.35,.25,nl)*smoothstep(.55,.1,nl);
  c+=solC*F*ggx(N,V,solD,a)*3.*s;
  for(int i=0;i<5;i++){ vec3 L=luzP[i].xyz-wp; float d=length(L); L/=d; float at=1./(1.+d*d*luzP[i].w); c+=(dif*max((dot(N,L)+.25)/1.25,0.)+F*ggx(N,V,L,a)*2.)*luzC[i]*at; }
  float oc=.72+.28*N.y;
  c+=dif*mix(chao,ceu,N.y*.5+.5)*1.15*oc; c+=env(reflect(-V,N),ro)*F*(1.-ro*.45);
  float fr=pow(1.-nv,3.); c+=sheen*fr; c+=fr*mat.z*vec3(1.,.93,.85)*smoothstep(-.3,.8,N.y+.35*abs(N.x));
  c+=emi+brl;
  if(nevD>0.) c=mix(c,nev,(1.-exp(-max(0.,length(olho-wp)-10.)*nevD)));
  c*=.74; c=clamp(c*(2.51*c+.03)/(c*(2.43*c+.59)+.14),0.,1.); c=pow(c,vec3(1./2.2));
  cor=vec4(c*al,al);
}`;
  const VS2 = `#version 300 es
layout(location=0) in vec3 p; uniform mat4 M,LP; void main(){ gl_Position=LP*M*vec4(p,1.); }`;
  const FS2 = `#version 300 es
precision mediump float; void main(){}`;

  return function (LARG, ALT, D, hash) {
    const tela = document.createElement('canvas'); tela.width = LARG; tela.height = ALT;
    const gl = tela.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true });
    if (!gl) throw new Error('Este navegador não tem WebGL2, que os temas 3D usam. Ligue a aceleração gráfica ou use o Chrome.');
    const prog = (v, f) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); }
      gl.linkProgram(p); const u = {}; for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const k = gl.getActiveUniform(p, i).name.replace('[0]', ''); u[k] = gl.getUniformLocation(p, k); } return { p, u }; };
    const P1 = prog(VS, FS), P2 = prog(VS2, FS2), NS = 1536;
    const texS = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, texS); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, NS, NS);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    const fbS = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fbS); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, texS, 0); gl.drawBuffers([gl.NONE]); gl.bindFramebuffer(gl.FRAMEBUFFER, null);

    // ---------- malhas ----------
    function malha(pos, idx, uv, nor) {
      const n = pos.length / 3;
      if (!nor) {   // normais suaves, juntando vértices no mesmo lugar
        const m = new Map(), dono = new Int32Array(n), ac = [];
        for (let i = 0; i < n; i++) { const k = `${Math.round(pos[i * 3] * 2e4)},${Math.round(pos[i * 3 + 1] * 2e4)},${Math.round(pos[i * 3 + 2] * 2e4)}`; if (!m.has(k)) { m.set(k, ac.length); ac.push([0, 0, 0]); } dono[i] = m.get(k); }
        const v = i => [pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]];
        for (let i = 0; i < idx.length; i += 3) { const [a, b, c] = [idx[i], idx[i + 1], idx[i + 2]], f = cruz(sub(v(b), v(a)), sub(v(c), v(a))); for (const q of [a, b, c]) { const s = ac[dono[q]]; s[0] += f[0]; s[1] += f[1]; s[2] += f[2]; } }
        nor = []; for (let i = 0; i < n; i++) nor.push(...uni(ac[dono[i]]));
      }
      const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
      [[pos, 3], [nor, 3], [uv || new Array(n * 2).fill(0), 2]].forEach(([d, k], i) => { gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, k, gl.FLOAT, false, 0, 0); });
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(idx), gl.STATIC_DRAW); gl.bindVertexArray(null);
      return { vao, n: idx.length };
    }
    function superficie(nu, nv, f, fuv) {   // f(u, v) -> [x, y, z], u e v de 0 a 1
      const p = [], uv = [], id = [];
      for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const q = f(i / nu, j / nv); p.push(...q); uv.push(...(fuv ? fuv(i / nu, j / nv, q) : [i / nu, j / nv])); }
      for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + nu + 1; id.push(a, b, a + 1, a + 1, b, b + 1); }
      return malha(p, id, uv);
    }
    const esfPt = (u, v, r = 1) => { const f = (u - .5) * TAU, e = v * PI; return [r * sin(e) * sin(f), r * cos(e), r * sin(e) * cos(f)]; };   // u = .5 é a frente
    const esferaDe = (nu, nv, r) => superficie(nu, nv, (u, v) => esfPt(u, v, r ? r((u - .5) * TAU, PI / 2 - v * PI) : 1));
    const torno = (perfil, seg = 40, dobra) => {   // perfil [raio, y], de cima para baixo
      const L = perfil.length - 1;
      return superficie(seg, L, (u, v) => { const [r, y] = perfil[Math.round(v * L)], f = (u - .5) * TAU, k = r + (dobra ? dobra(f, v, r) : 0); return [k * sin(f), y, k * cos(f)]; });
    };
    // perfil de disco ou cilindro com quinas arredondadas
    const barra = (r, h, c = .1) => { const p = [[0, h / 2]]; for (let i = 0; i <= 5; i++) { const a = i / 5 * PI / 2; p.push([r - c + c * sin(a), h / 2 - c + c * cos(a)]); } for (let i = 0; i <= 5; i++) { const a = i / 5 * PI / 2; p.push([r - c + c * cos(a), -h / 2 + c - c * sin(a)]); } p.push([0, -h / 2]); return p; };
    const capsula = (r1, r2, L) => { const p = []; for (let i = 0; i <= 4; i++) { const a = i / 4 * PI / 2; p.push([r1 * sin(a), r1 * cos(a)]); } for (let i = 1; i < 5; i++) p.push([r1 + (r2 - r1) * i / 5, -L * i / 5]); for (let i = 0; i <= 4; i++) { const a = i / 4 * PI / 2; p.push([r2 * cos(a), -L - r2 * sin(a)]); } return torno(p, 14); };
    const rosca = (R, r, nu = 56, nv = 14) => superficie(nu, nv, (u, v) => { const a = u * TAU, b = v * TAU; return [(R + r * cos(b)) * cos(a), (R + r * cos(b)) * sin(a), r * sin(b)]; });
    // contorno com cantos arredondados
    function cantos(pts, r, n = 5) {
      const o = [], L = pts.length;
      pts.forEach((p, i) => {
        const a = pts[(i + L - 1) % L], b = pts[(i + 1) % L], da = [a[0] - p[0], a[1] - p[1]], db = [b[0] - p[0], b[1] - p[1]], la = hypot(...da), lb = hypot(...db), k = min(r, la * .48, lb * .48);
        const A = [p[0] + da[0] / la * k, p[1] + da[1] / la * k], B = [p[0] + db[0] / lb * k, p[1] + db[1] / lb * k];
        for (let q = 0; q <= n; q++) { const t = q / n; o.push([(1 - t) ** 2 * A[0] + 2 * t * (1 - t) * p[0] + t * t * B[0], (1 - t) ** 2 * A[1] + 2 * t * (1 - t) * p[1] + t * t * B[1]]); }
      });
      return o;
    }
    function orelhas(c) {   // triangula um contorno anti-horário
      const id = c.map((_, i) => i), out = [], ar = (a, b, d) => (c[b][0] - c[a][0]) * (c[d][1] - c[a][1]) - (c[b][1] - c[a][1]) * (c[d][0] - c[a][0]);
      let guarda = 0;
      while (id.length > 3 && guarda++ < 5000) {
        let achou = false;
        for (let i = 0; i < id.length; i++) {
          const a = id[(i + id.length - 1) % id.length], b = id[i], d = id[(i + 1) % id.length];
          if (ar(a, b, d) <= 1e-12) continue;
          if (id.some(q => q !== a && q !== b && q !== d && ar(a, b, q) >= 0 && ar(b, d, q) >= 0 && ar(d, a, q) >= 0)) continue;
          out.push(a, b, d); id.splice(i, 1); achou = true; break;
        }
        if (!achou) id.splice(0, 1);
      }
      out.push(...id.slice(0, 3)); return out;
    }
    function extrusao(c, prof, ch = .06, passos = 4) {
      let ar = 0; c.forEach((p, i) => { const q = c[(i + 1) % c.length]; ar += p[0] * q[1] - q[0] * p[1]; }); if (ar < 0) c = [...c].reverse();
      c = c.filter((p, i) => { const q = c[(i + 1) % c.length]; return hypot(p[0] - q[0], p[1] - q[1]) > 1e-4; });
      const N = c.length, nc = c.map((p, i) => { const a = c[(i + N - 1) % N], b = c[(i + 1) % N], d = [b[0] - a[0], b[1] - a[1]], l = hypot(...d) || 1; return [d[1] / l, -d[0] / l]; });
      const xs = c.map(p => p[0]), ys = c.map(p => p[1]), x0 = min(...xs), x1 = max(...xs), y0 = min(...ys), y1 = max(...ys);
      const pos = [], nor = [], uv = [], id = [], anel = (ins, z, a) => { c.forEach((p, i) => { const x = p[0] - nc[i][0] * ins, y = p[1] - nc[i][1] * ins; pos.push(x, y, z); nor.push(nc[i][0] * cos(a), nc[i][1] * cos(a), sin(a)); uv.push((x - x0) / (x1 - x0), 1 - (y - y0) / (y1 - y0)); }); };
      const an = []; for (let i = 0; i <= passos; i++) an.push(-PI / 2 + i / passos * PI / 2); for (let i = 0; i <= passos; i++) an.push(i / passos * PI / 2);
      an.forEach((a, k) => anel(ch * (1 - cos(a)), (k <= passos ? -1 : 1) * (prof / 2 - ch) + ch * sin(a), a));
      for (let k = 0; k < an.length - 1; k++) for (let i = 0; i < N; i++) { const a = k * N + i, b = k * N + (i + 1) % N; id.push(a, b, a + N, b, b + N, a + N); }
      const tri = orelhas(c.map((p, i) => [p[0] - nc[i][0] * ch, p[1] - nc[i][1] * ch]));
      for (const [z, k] of [[prof / 2, 1], [-prof / 2, -1]]) { const b0 = pos.length / 3; anel(ch, z, k * PI / 2); for (const q of tri) id.push(b0 + q); }
      return malha(pos, id, uv, nor);
    }
    const caixa = (w, h, d, r = .08) => extrusao(cantos([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], r, 7), d, min(r * .7, d * .45));
    const coracao = Array.from({ length: 64 }, (_, i) => { const a = i / 64 * TAU; return [16 * sin(a) ** 3 / 17, (13 * cos(a) - 5 * cos(2 * a) - 2 * cos(3 * a) - cos(4 * a) + 2) / 17]; });
    const CONT = { coracao, seta: cantos([[0, .5], [.5, .02], [.22, .02], [.22, -.46], [-.22, -.46], [-.22, .02], [-.5, .02]], .09), ouros: cantos([[0, 1], [.72, 0], [0, -1], [-.72, 0]], .16, 6), pe: cantos([[-.07, .1], [.07, .1], [.12, -.5], [.4, -.95], [-.4, -.95], [-.12, -.5]], .1),
      estrela: cantos(Array.from({ length: 10 }, (_, i) => { const a = i * PI / 5 + PI / 2, r = i % 2 ? .48 : 1; return [cos(a) * r, sin(a) * r]; }), .14) };

    // Tubo que muda de forma a cada quadro (dedos, tentáculos, caudas). eixo(v) -> ponto; raio(v, a) -> raio, com a = 0 em cima.
    // faixa: { v: [ini, fim], ang: (u, v) => ângulo } desenha só um pedaço da superfície (unha, listra, placa).
    const tubos = new Map();
    function tubo(id, eixo, raio, { nu = 22, nv = 40, cima = [0, 1, 0], v: [va, vb] = [0, 1], ang } = {}) {
      const quadro = v => { const e = .004, c = eixo(v), t = uni(sub(eixo(min(1, v + e)), eixo(max(0, v - e)))), b = uni(cruz(t, cima)), n = cruz(b, t); return { c, t, b, n }; };
      let q = tubos.get(id);
      if (!q) {
        const uv = [], idx = [];
        for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) uv.push(i / nu, va + (vb - va) * j / nv);
        for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + nu + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
        const vao = gl.createVertexArray(); gl.bindVertexArray(vao); const bufs = [0, 1].map(k => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(k); gl.vertexAttribPointer(k, 3, gl.FLOAT, false, 0, 0); return b; });
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(uv), gl.STATIC_DRAW); gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 2, gl.FLOAT, false, 0, 0);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(idx), gl.STATIC_DRAW); gl.bindVertexArray(null);
        const n = (nu + 1) * (nv + 1) * 3; q = { m: { vao, n: idx.length }, bufs, P: new Float32Array(n), N: new Float32Array(n) }; tubos.set(id, q);
      }
      const { P, N } = q, L = nu + 1;
      for (let j = 0; j <= nv; j++) {
        const v = va + (vb - va) * j / nv, { c, b, n } = quadro(v);
        for (let i = 0; i <= nu; i++) { const a = ang ? ang(i / nu * 2 - 1, j / nv) : i / nu * TAU, r = raio(v, a), x = r * sin(a), y = r * cos(a), k = (j * L + i) * 3; for (let d = 0; d < 3; d++) P[k + d] = c[d] + b[d] * x + n[d] * y; }
      }
      const at = (i, j) => { const k = (j * L + i) * 3; return [P[k], P[k + 1], P[k + 2]]; };
      for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
        const i0 = i ? i - 1 : ang ? 0 : nu - 1, i1 = i < nu ? i + 1 : ang ? nu : 1, f = uni(cruz(sub(at(i, min(nv, j + 1)), at(i, max(0, j - 1))), sub(at(i1, j), at(i0, j)))); N.set(f, (j * L + i) * 3);
      }
      gl.bindVertexArray(null); [P, N].forEach((d, k) => { gl.bindBuffer(gl.ARRAY_BUFFER, q.bufs[k]); gl.bufferData(gl.ARRAY_BUFFER, d, gl.DYNAMIC_DRAW); });
      // onde prender anéis, espinhos e enfeites: x = lado, y = para cima, z = para a ponta
      q.m.quadro = v => { const { c, t, b, n } = quadro(v); return new Float32Array([...b, 0, ...n, 0, ...t, 0, ...c, 1]); };
      q.m.pele = (v, a, k = 1) => { const { c, t, b, n } = quadro(v), r = raio(v, a) * k, o = add([b[0] * sin(a), b[1] * sin(a), b[2] * sin(a)], n, cos(a)), x = uni(cruz(o, t)); return new Float32Array([...x, 0, ...o, 0, ...cruz(x, o), 0, ...add(c, o, r), 1]); };
      return q.m;
    }

    // ---------- texturas ----------
    const aniso = gl.getExtension('EXT_texture_filter_anisotropic');
    function textura(w, h, pinta, repete = false) {
      const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'), t = gl.createTexture();
      const envia = f => { if (f) f(x, w, h); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D); };
      envia(pinta); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8);
      if (!repete) { gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); }
      return { t, envia };
    }

    // ---------- materiais e fila ----------
    const memo = new Map(), rgb = h => { if (typeof h !== 'string') return h; if (!memo.has(h)) memo.set(h, [1, 3, 5].map(i => (parseInt(h.slice(i, i + 2), 16) / 255) ** 2.2)); return memo.get(h); };
    // { metal, ro (aspereza), borda (luz de contorno), pele (luz que atravessa), emi (brilho próprio), brilho, tex, corte, veludo, alfa }
    const mat = (cor, o = {}) => ({ cor: rgb(cor), metal: 0, ro: .45, borda: .25, pele: .15, brilho: 0, emi: null, alfa: 1, ...o });
    let fila = [];
    const poe = (m, M, a, extra) => { fila.push(extra ? { m, M, a: { ...a, ...extra } } : { m, M, a }); };
    const cena = { olho: [0, 3.5, 11], alvo: [0, 3.28, 0], fov: .7, inclina: 0, ceu: [.3, .2, .34], chao: [.06, .1, .07], nevoa: [.03, .01, .04], nevD: .03, sol: [-.42, .78, .55], solCor: [1.75, 1.6, 1.45], luzes: [] };
    const v0 = [0, 0, 0], v00 = [0, 0];
    // superfícies procedurais: mat(cor, { grao: 'couro', esc (escala), rel (relevo), cor2, forca }). Número, escala padrão, relevo padrão
    const GRAO = { couro: [1, 13, .01], madeira: [2, 3, .015], pedra: [3, 3, .06], escama: [4, 8, .035], escovado: [5, 3, .004], ferrugem: [6, 3, .02], pelo: [7, 6, .035], tecido: [8, 16, .008], pele: [9, 7, .009], osso: [10, 4, .02],
      painel: [11, 4, .02], purpurina: [12, 10, .004], lava: [13, 4, .05], tijolo: [14, 3, .03], pena: [15, 1.4, .012], listras: [16, 5, .003], bolinhas: [17, 6, .003], xadrez: [18, 4, .003], manchas: [19, 4, .006] };
    function usa(p) {
      const u = P1.u, a = p.a; gl.uniformMatrix4fv(u.M, false, p.M); gl.uniform3fv(u.base, a.cor); gl.uniform4f(u.mat, a.metal, a.ro, a.borda, a.pele);
      const e = a.emi ? rgb(a.emi) : a.cor, k = a.brilho; gl.uniform3f(u.emi, e[0] * k, e[1] * k, e[2] * k); gl.uniform3fv(u.sheen, a.veludo ? rgb(a.veludo) : v0);
      gl.uniform4f(u.opt, a.tex ? (a.corte ? 2 : 1) : 0, a.alfa, cena.sombra ? 1 : 0, a.soma ? 2 : a.chapado ? 1 : 0);
      const gt = a.grao ? GRAO[a.grao] : null; gl.uniform4f(u.gr, gt ? gt[0] : 0, a.esc ?? (gt ? gt[1] : 1), a.rel ?? (gt ? gt[2] : 0), a.forca ?? 1); if (gt) gl.uniform3fv(u.cor2, a.cor2 ? rgb(a.cor2) : a.cor.map(v => v * .35)); gl.uniform2fv(u.guv, a.guv || v00); gl.uniform2fv(u.desl, a.desl || [0, 0]);
      if (a.tex) { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, a.tex.t); }
      gl.bindVertexArray(p.m.vao); gl.drawElements(gl.TRIANGLES, p.m.n, gl.UNSIGNED_INT, 0);
    }
    function comeca(VP, LP, orto) {
      const u = P1.u; gl.useProgram(P1.p); gl.uniformMatrix4fv(u.VP, false, VP); gl.uniformMatrix4fv(u.LP, false, LP); gl.uniform3fv(u.olho, cena.olho); gl.uniform1f(u.ortoCam, orto ? 1 : 0);
      gl.uniform3fv(u.solD, uni(cena.sol)); gl.uniform3fv(u.solC, cena.solCor); gl.uniform3fv(u.ceu, cena.ceu); gl.uniform3fv(u.chao, cena.chao); gl.uniform3fv(u.nev, cena.nevoa); gl.uniform1f(u.nevD, orto ? 0 : cena.nevD);
      const p = new Float32Array(20).fill(0), c = new Float32Array(15); for (let i = 0; i < 5; i++) { p[i * 4 + 3] = 1; const l = !orto && cena.luzes[i]; if (l) { p.set([...l.p, l.q ?? .25], i * 4); c.set(rgb(l.cor).map(v => v * l.f), i * 3); } }
      gl.uniform4fv(u.luzP, p); gl.uniform3fv(u.luzC, c); gl.uniform1i(u.tex, 0); gl.uniform1i(u.som, 1); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, texS);
    }
    let VPcam = null;
    const camera = () => VPcam = mul(persp(cena.fov, LARG / ALT, 1, 60), RZ(cena.inclina), olhar(cena.olho, cena.alvo));
    // ponto do mundo -> tela (em 540 x 960)
    const naTela = p => { const m = VPcam, w = m[3] * p[0] + m[7] * p[1] + m[11] * p[2] + m[15], q = ap(m, p); return [(q[0] / w * .5 + .5) * 540, (.5 - q[1] / w * .5) * 960]; };
    function render() {   // sombra, reflexo no palco, cena
      const pecas = fila; fila = []; if (cena.lod) for (const p of pecas) if (hypot(p.M[0], p.M[1], p.M[2]) < 1.3) while (p.m.lod && p.M[14] < p.m.lodZ) p.m = p.m.lod;   // longe, malha mais simples
      const VP = camera(), LP = mul(orto(-3.6, 3.6, -3.4, 4.6, 1, 22), olhar(add([0, 0, 0], uni(cena.sol), 11), [0, 0, 0]));
      gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, null);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbS); gl.viewport(0, 0, NS, NS); gl.clear(gl.DEPTH_BUFFER_BIT); gl.useProgram(P2.p); gl.uniformMatrix4fv(P2.u.LP, false, LP); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(2, 4);
      for (const p of pecas) if (p.a.sombra !== false && p.a.alfa === 1 && !(p.M[14] < cena.sombraZ)) { gl.uniformMatrix4fv(P2.u.M, false, p.M); gl.bindVertexArray(p.m.vao); gl.drawElements(gl.TRIANGLES, p.m.n, gl.UNSIGNED_INT, 0); }
      gl.disable(gl.POLYGON_OFFSET_FILL); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, LARG, ALT);
      const [r, gg, b] = cena.nevoa.map(v => min(1, v) ** (1 / 2.2)); gl.clearColor(r, gg, b, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      cena.sombra = true; comeca(VP, LP, false);
      const E = S(1, -1, 1); cena.sombra = false;
      const cantosP = [[-1.5, 0, 0], [1.5, 0, 0], [0, 0, 1.5], [0, 0, -1.5]].map(naTela), ex = LARG / 540, x0 = max(0, min(...cantosP.map(c => c[0]))) * ex, y1 = max(...cantosP.map(c => c[1])) * ex, y0 = min(...cantosP.map(c => c[1])) * ex;
      gl.enable(gl.SCISSOR_TEST); gl.scissor(x0, max(0, ALT - y1), LARG - 2 * x0, y1 - y0); for (const p of pecas) if (p.a.reflete) usa({ ...p, M: mul(E, p.M) }); gl.disable(gl.SCISSOR_TEST); cena.sombra = true;
      gl.clear(gl.DEPTH_BUFFER_BIT); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      for (const p of pecas) if (p.a.espelho) usa(p);          // tampo translúcido por cima do reflexo
      for (let i = pecas.length - 1; i >= 0; i--) { const p = pecas[i]; if (!p.a.espelho && p.a.alfa === 1 && !p.a.corte && !p.a.soma) usa(p); }   // da frente para o fundo: o que fica escondido não custa
      for (const p of pecas) if (!p.a.espelho && !p.a.soma && (p.a.alfa < 1 || p.a.corte)) usa(p);
      gl.depthMask(false); for (const p of pecas) if (p.a.soma) usa(p); gl.depthMask(true);   // luz somada por cima
      gl.disable(gl.BLEND); return tela;
    }
    function renderPlano() {   // setas e estilhaços, em coordenadas da tela (540 x 960, y para baixo já convertido por quem chama)
      const pecas = fila; fila = []; gl.viewport(0, 0, LARG, ALT); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      const s = [cena.ceu, cena.chao]; cena.ceu = [.42, .42, .5]; cena.chao = [.16, .14, .2]; cena.sombra = false; comeca(orto(0, 540, -960, 0, -600, 600), S(1), true); for (const p of pecas) usa(p); [cena.ceu, cena.chao] = s; gl.disable(gl.BLEND); return tela;
    }

    // ---------- peças prontas ----------
    const G = {
      bola: esferaDe(28, 18), bolinha: esferaDe(12, 8), rosca: rosca(1, .08, 40, 8), ficha: torno(barra(1, .3, .07), 36), cilindro: torno(barra(1, 1, .06), 28), coracao: extrusao(coracao, .55, .16, 5), coracaoFino: extrusao(coracao, .22, .07),
      ouros: extrusao(CONT.ouros, .5, .15, 5), pe: extrusao(CONT.pe, .4, .06), estrela: extrusao(CONT.estrela, .45, .12), seta: extrusao(CONT.seta, .2, .055), setaBase: extrusao(CONT.seta, .1, .04), cubo: caixa(1, 1, 1, .16), carta: caixa(.7, 1, .03, .07),
      plano: malha([-.5, -.5, 0, .5, -.5, 0, .5, .5, 0, -.5, .5, 0], [0, 1, 2, 0, 2, 3], [0, 1, 1, 1, 1, 0, 0, 0]),
      braco: capsula(.065, .055, .3), antebraco: capsula(.058, .046, .28), coxa: capsula(.1, .07, .42), canela: capsula(.072, .05, .42), dedo: capsula(.021, .017, .055), bracinho: capsula(.05, .062, .2), perninha: capsula(.06, .07, .14),
    };
    // naipe em 3D: 0 espadas, 1 ouros, 2 paus, 3 copas (altura perto de 2)
    function naipe(k, M, a, extra) {
      if (k === 3) poe(G.coracao, M, a, extra);
      else if (k === 1) poe(G.ouros, M, a, extra);
      else if (k === 0) { poe(G.coracao, mul(M, T(0, .12, 0), RZ(PI)), a, extra); poe(G.pe, M, a, extra); }
      else { for (const [x, y] of [[0, .46], [-.46, -.2], [.46, -.2]]) poe(G.bola, mul(M, T(x, y, 0), S(.5, .5, .27)), a, extra); poe(G.bola, mul(M, T(0, 0, 0), S(.3, .3, .24)), a, extra); poe(G.pe, M, a, extra); }
    }
    const M = { olho: mat('#120a14', { ro: .08, borda: 0 }), luzOlho: mat('#ffffff', { brilho: .9 }), boca: mat('#7a1428', { ro: .3 }), bochecha: mat('#ff7d95', { ro: .7, borda: 0 }), lingua: mat('#ff6f86', { ro: .4 }) };
    // carinha para mascotes: M no centro do rosto, z para fora
    function rosto(m, s, { pisca = 0, canto = 0, olhos = M.olho, dist = .3, bochecha = true, olha = 0 } = {}) {
      for (const l of [-1, 1]) {
        poe(G.bola, mul(m, T(l * dist * s, 0, 0), S(.115 * s, max(.018, .165 * (1 - pisca)) * s, .06 * s)), olhos);
        if (pisca < .6) { poe(G.bolinha, mul(m, T((l * dist - .035 + olha * .03) * s, .07 * s, .05 * s), S(.042 * s)), M.luzOlho); poe(G.bolinha, mul(m, T((l * dist + .04) * s, -.06 * s, .05 * s), S(.02 * s)), M.luzOlho); }
        if (bochecha) poe(G.bola, mul(m, T(l * (dist + .17) * s, -.17 * s, -.01 * s), S(.1 * s, .06 * s, .03 * s)), M.bochecha);
      }
      const ab = .03 + .1 * canto; poe(G.bola, mul(m, T(0, -.2 * s, 0), S((.1 + .02 * canto) * s, ab * s, .045 * s)), M.boca); if (canto > .4) poe(G.bola, mul(m, T(0, (-.22 - .03 * canto) * s, .02 * s), S(.06 * s, ab * .45 * s, .035 * s)), M.lingua);
    }
    // bichinho de pelúcia: orelha 'coelho' | 'gato' | 'urso'; e = { salto, gira, bracos (0 baixo..1 alto), pisca, canto, inclina, abana }
    function bicho(base, o, e) {
      const R = mul(base, T(0, e.salto || 0, 0), RY(e.gira || 0), RZ(e.inclina || 0)), pelo = o.pelo, amassa = e.amassa || 0, c = mul(R, S(1 + amassa * .5, 1 - amassa, 1 + amassa * .5));
      for (const l of [-1, 1]) { poe(G.perninha, mul(c, T(l * .15, .22, 0)), pelo); poe(G.bola, mul(c, T(l * .16, .065, .07), S(.115, .075, .17)), o.pata || pelo); }
      poe(G.bola, mul(c, T(0, .45, 0), S(.3, .34, .26)), o.roupa || pelo); poe(G.bola, mul(c, T(0, .43, .06), S(.2, .27, .22)), o.barriga);
      if (o.botao) for (const y of [.36, .48]) poe(G.bolinha, mul(c, T(0, y, .28), S(.022)), o.botao);
      for (const l of [-1, 1]) {
        const k = e.bracos ?? .2, a = l * (.55 + 2.1 * k + (e.abana || 0) * l * .25), O = ap(c, [l * .25, .62, .03]), Q = ap(c, [l * .25 + sin(a) * .27, .62 - cos(a) * .27, .1 + .12 * (1 - k)]);
        poe(G.bracinho, osso(O, Q), o.roupa || pelo); poe(G.bola, mul(T(...Q), S(.078)), o.luva || o.pata || pelo);
      }
      const h = mul(c, T(0, 1, .02), RZ((e.cabeca || 0)), RX(e.nod || 0)); poe(G.bola, mul(h, S(.4, .35, .35)), pelo);
      poe(G.bola, mul(h, T(0, -.1, .27), S(.15, .105, .11)), o.focinho || o.barriga); poe(G.bola, mul(h, T(0, -.045, .375), S(.042, .03, .025)), o.nariz || M.bochecha);
      for (const l of [-1, 1]) {
        if (o.orelha === 'coelho') { const q = mul(h, T(l * .15, .26, -.03), RZ(-l * (.14 + .25 * (e.orelha || 0))), RX(-.1 - .3 * (e.orelha || 0))); poe(G.bola, mul(q, T(0, .27, 0), S(.09, .31, .055)), pelo); poe(G.bola, mul(q, T(0, .26, .026), S(.055, .24, .04)), o.dentro); }
        else if (o.orelha === 'gato') { const q = mul(h, T(l * .23, .26, 0), RZ(-l * (.35 + .12 * (e.orelha || 0)))); poe(K.G.cone, mul(q, S(.13, .2, .08)), pelo); poe(K.G.cone, mul(q, T(0, -.01, .03), S(.08, .14, .06)), o.dentro); }
        else { poe(G.bola, mul(h, T(l * .28, .26, 0), S(.12, .12, .07)), pelo); poe(G.bola, mul(h, T(l * .28, .26, .03), S(.075, .075, .055)), o.dentro); }
      }
      const f = mul(h, T(0, .02, .315)); for (const l of [-1, 1]) { poe(G.bola, mul(f, T(l * .155, .02, -.005), RY(l * .4), S(.055, max(.008, .075 * (1 - (e.pisca || 0))), .035)), o.olho || M.olho); if (!(e.pisca > .6)) poe(G.bolinha, mul(f, T(l * .155 - .015, .05, .03), S(.018)), M.luzOlho); poe(G.bola, mul(f, T(l * .25, -.08, -.06), RY(l * .7), S(.05, .03, .02)), M.bochecha); }
      poe(G.bola, mul(h, T(0, -.15, .34), S(.045, .012 + .045 * (e.canto || 0), .03)), M.boca);
      if (o.gravata) { for (const l of [-1, 1]) poe(G.bola, mul(c, T(l * .085, .7, .27), RZ(l * .25), S(.085, .06, .04)), o.gravata); poe(G.bolinha, mul(c, T(0, .7, .3), S(.035)), o.gravata); }
      if (o.cauda) { const q = [0, 1, 2, 3, 4, 5].map(i => ap(c, [.22 + .07 * i + .05 * sin(i + (e.fase || 0)), .25 + .12 * i, -.2])); q.forEach((p, i) => i && poe(G.dedo, mul(osso(q[i - 1], p), S(2, 2.2, 2)), pelo)); }
      return { cabeca: h, corpo: c };
    }
    G.cone = superficie(24, 10, (u, v) => { const a = u * TAU, r = v < .85 ? v / .85 : 1 - (v - .85) * .8, y = 1 - min(1, v / .85) * 1 - max(0, v - .85) * .6, k = r * (.9 + .1 * sin(v * PI)); return [k * sin(a), y + (v === 0 ? -.04 : 0), k * cos(a)]; });

    // ---------- dança ----------
    // [quadril x, y, z, giro lateral, guinada, torção, inclinação, cabeça rola, vira, desce, braço E (lado, frente, lado2, frente2), braço D, pé E (x, y, z), pé D, salto]
    // lado 0 = para baixo, positivo = direita da tela; E = lado esquerdo da tela
    const espelha = p => [-p[0], p[1], p[2], -p[3], -p[4], -p[5], -p[6], -p[7], -p[8], p[9], -p[14], p[15], -p[16], p[17], -p[10], p[11], -p[12], p[13], -p[21], p[22], p[23], -p[18], p[19], p[20], p[24]];
    const ESQ = [
      [-.3, -.09, 0, .1, -.12, -.06, .16, .16, -.14, 0, -1.7, .1, -1.85, .15, .75, .35, -.9, .75, -.72, 0, .04, .22, 0, .02, 0],
      [-.24, -.06, 0, -.12, -.14, -.08, -.14, -.14, -.16, -.03, -2.35, .15, -2.6, .1, .55, .2, 1.6, .55, -.7, 0, .06, .26, 0, -.05, 0]];
    const POSES = [ESQ, [
      [0, -.27, .05, 0, 0, 0, 0, 0, 0, .12, -.75, .6, .45, 1.05, .75, .6, -.45, 1.05, -.34, 0, -.02, .3, 0, .62, 0],
      [0, -.33, .08, 0, 0, .1, 0, .12, 0, .1, -1.15, .3, .1, .55, 1.15, .3, -.1, .55, -.46, 0, .5, .46, 0, .08, 0]], [
      [0, .02, -.1, 0, 0, 0, 0, 0, 0, -.18, -2.6, .1, -2.95, .1, 2.6, .1, 2.95, .1, -.2, 0, -.62, .22, 0, 0, 0],
      [0, 0, -.05, .06, .2, .15, .05, .1, .1, -.12, -2.85, .1, 2.9, .15, 1.2, .3, 2.7, .3, -.22, 0, .02, .24, 0, -.62, .1]],
      ESQ.map(espelha),
      [[0, .02, 0, 0, 0, 0, 0, 0, 0, -.12, -2.25, .1, -2.4, .1, 2.25, .1, 2.4, .1, -.7, .05, 0, .7, .05, 0, .46], [0, .02, 0, .05, 0, 0, .05, .08, 0, -.1, -1.75, .1, -2.7, .1, 1.75, .1, 2.7, .1, -.66, .12, 0, .55, .02, .1, .44]]];
    const mistura = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k), sm = x => { x = min(1, max(0, x)); return x * x * (3 - 2 * x); };
    const tp = D.passos.map(p => p.t), beat = 60 / D.bpm;
    const antes = (L, t) => { let a = 0, b = L.length; while (a < b) { const m = a + b >> 1; L[m] <= t ? a = m + 1 : b = m; } return a - 1; };
    function fase(t) { const i = antes(D.beats, t); if (i < 0) return t / beat; const a = D.beats[i], b = D.beats[i + 1] ?? a + beat; return i + min(1, (t - a) / (b - a)); }
    function gingado(t) {
      const f = fase(t) * PI, b = abs(sin(f)), l = sin(f), q = sin(f + .6);
      return [.1 * l, -.075 + .06 * b, 0, -.07 * l, .08 * l, -.16 * l, .05 * l, -.08 * l, .1 * l, .05 - .07 * b, -.5 - .1 * l, .1 + .3 * q, .15, 1 + .3 * q, .5 - .1 * l, .1 - .3 * q, -.15, 1 - .3 * q, -.2, max(0, .07 * -l), .02, .2, max(0, .07 * l), .02, 0];
    }
    function pose(t, fim = false) {
      let P = gingado(t);
      if (fim) return mistura(P, POSES[4][floor(fase(t)) % 2], abs(sin(fase(t) * PI)));
      const i = antes(tp, t + .1);
      for (let k = max(0, i - 2); k <= i; k++) {
        const p = D.passos[k], e = t - p.t, sub = min(1, (e + .1) / .13), seg = p.d + (p.ouro ? .3 : .16), v = POSES[p.pose];
        let w = sm(sub) * (1 + .13 * sin(min(1, max(0, e) / .22) * PI)); if (e > seg) w *= Math.exp(-(e - seg) * 6);
        if (w > .004) { const alvo = v[floor(hash(k, 77) * v.length)], ant = P[24]; P = mistura(P, alvo, w); if (p.pose === 4) { const s = (e + .1) / .56; P[24] = s > 0 && s < 1 ? alvo[24] * 4 * s * (1 - s) : 0; } else if (alvo[24]) { const s = (e + .1) / .3; P[24] = s > 0 && s < 1 ? alvo[24] * 4 * s * (1 - s) : 0; } else P[24] = ant * (1 - min(1, w)); }
        // enquanto segura a nota, treme de leve no ritmo
        if (p.d > 0 && e > 0 && e < p.d) P[1] += .025 * sin(e * 22);
      }
      return P;
    }
    const giroOuro = t => { const v = D.dourados.find(v => t > v && t < v + .62); return v === undefined ? 0 : TAU * sm((t - v - .06) / .54); };
    // esqueleto com juntas em 3D; pernas por cinemática inversa, então os pés ficam plantados
    function esqueleto(P, { raiz = T(0), coxa = .42, canela = .42 } = {}) {
      const R0 = mul(raiz, T(0, max(0, P[24]), 0)), q = mul(R0, T(P[0], .84 + P[1], P[2]), RY(P[4]), RZ(P[3])), tr = mul(q, RY(P[5]), RZ(-P[6])), cab = mul(tr, T(0, .6, 0), RY(P[8]), RZ(-P[7]), RX(P[9]));
      const dir = (a, f) => [sin(a) * cos(f), -cos(a) * cos(f), sin(f)], J = { raiz: R0, quadril: q, tronco: tr, cabeca: cab, bracos: [], pernas: [] };
      for (const [l, i] of [[-1, 10], [1, 14]]) { const o = [l * .215, .47, 0], c = add(o, dir(P[i], P[i + 1]), .29), m = add(c, dir(P[i + 2], P[i + 3]), .27); J.bracos.push([o, c, m].map(p => ap(tr, p))); }
      for (const [l, i] of [[-1, 18], [1, 21]]) {
        const h = ap(q, [l * .105, -.04, 0]), e = P[24] > .02 ? min(1, P[24] * 4) : 0; let f = ap(R0, [P[i], P[i + 1] + .1 + e * .12, P[i + 2]]);
        let d = sub(f, h), L = hypot(...d); const mx = (coxa + canela) * .998; if (L > mx) { f = add(h, d, mx / L); d = sub(f, h); L = mx; }
        const u = uni(d), a = (coxa * coxa - canela * canela + L * L) / (2 * L), alt = sqrt(max(0, coxa * coxa - a * a)); const po = ap(raiz, [l * .55, 0, 1]), o0 = ap(raiz, [0, 0, 0]), pr = sub(po, o0), pp = uni(sub(pr, [u[0] * dot(pr, u), u[1] * dot(pr, u), u[2] * dot(pr, u)]));
        J.pernas.push([h, add(add(h, u, a), pp, alt), f]);
      }
      return J;
    }
    const K = { gl, tubo, GRAO, tela, cena, G, CONT, mat, rgb, poe, malha, superficie, esferaDe, esfPt, torno, barra, capsula, rosca, cantos, extrusao, caixa, textura, naipe, rosto, bicho, pose, giroOuro, esqueleto, fase, render, renderPlano, naTela, camera, mul, T, S, RX, RY, RZ, ap, add, sub, uni, osso, sm, M };
    return K;
  };
})();
