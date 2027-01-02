// Motor gráfico. desenhar(t) monta qualquer instante t, sempre igual (determinístico).
// Coordenadas em 540x960 (pixel art), desenhadas numa tela de 1080x1920.
const M=DADOS.mapa,T=TEMAS[DADOS.tema];
// tema vivo: T.mundos (lugares que se trocam com a música) e T.protagonista (personagem gigante no horizonte)
const VIVO=!!T.mundos;
const W=540,H=960,HOR=VIVO?322:300,HIT=770,ANTES=2.4,ZK=4.2;
const MU=VIVO?T.mundos.map(m=>Object.assign(Object.create(T),m)):[T];   // cada mundo herda do tema o que não redefine
const tela=document.getElementById('c');tela.width=2*W;tela.height=2*H;
const tg=tela.getContext('2d',{willReadFrequently:true});
let g=tg;                                   // contexto ativo (os sprites trocam por instantes)
const TAU=Math.PI*2,clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v,mix=(a,b,k)=>a+(b-a)*k,suave=k=>{k=clamp(k);return k*k*(3-2*k)};

/* ---------- acaso e ruído fixos ---------- */
const RT=new Float32Array(65536);{let s=12345;for(let i=0;i<65536;i++){s=(Math.imul(s,1664525)+1013904223)>>>0;RT[i]=s/4294967296}}
const h2=(x,y)=>{let h=Math.imul(x,374761393)+Math.imul(y,668265263)|0;h=Math.imul(h^(h>>>13),1274126177);return RT[(h^(h>>>16))&65535]};
const rnd=i=>h2(Math.floor(i*8)|0,77);
const mod=(a,b)=>((a%b)+b)%b;
function vn(x,y,px,py){const xi=Math.floor(x),yi=Math.floor(y);let fx=x-xi,fy=y-yi;fx*=fx*(3-2*fx);fy*=fy*(3-2*fy);
  const x0=mod(xi,px),x1=(x0+1)%px,y0=mod(yi,py),y1=(y0+1)%py;
  return mix(mix(h2(x0,y0),h2(x1,y0),fx),mix(h2(x0,y1),h2(x1,y1),fx),fy)}
// ruído em camadas que se repete sem emenda; u,v em 0..1 e cu,cv = células
function fbm(u,v,cu,cv,o=4){let s=0,a=.5,n=0;for(let i=0;i<o;i++){s+=a*vn(u*cu,v*cv+i*17,cu,cv);n+=a;a*=.5;cu*=2;cv*=2}return s/n}
// células (pedras): devolve distância até a borda e o número da célula
function pedras(u,v,cu,cv){const x=u*cu,y=v*cv,xi=Math.floor(x),yi=Math.floor(y);let a=9,b=9,id=0;
  for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const cx=mod(xi+i,cu),cy=mod(yi+j,cv);
    const dx=xi+i+.15+.7*h2(cx,cy)-x,dy=yi+j+.15+.7*h2(cx+91,cy+7)-y,d=dx*dx+dy*dy;
    if(d<a){b=a;a=d;id=cx*131+cy}else if(d<b)b=d}
  return [Math.sqrt(b)-Math.sqrt(a),id]}
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16);
const RGB={};const rgb=c=>RGB[c]||(RGB[c]=[1,3,5].map(i=>parseInt(c.substr(i,2),16)));
const rgba=(c,a)=>{const q=rgb(c);return `rgba(${q[0]},${q[1]},${q[2]},${a})`};
// paleta com pontilhado (dithering) de pixel art
const pal=(cores,k,x,y)=>rgb(cores[clamp(Math.floor(clamp(k,0,.999)*(cores.length-1)+BAY[(x&3)+(y&3)*4]),0,cores.length-1)]);

/* ---------- formas ---------- */
const poli=(pts,cor,linha,lw=3)=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();
  if(cor){g.fillStyle=cor;g.fill()}if(linha){g.strokeStyle=linha;g.lineWidth=lw;g.lineJoin='round';g.stroke()}};
const linha=(pts,cor,lw=3)=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));
  g.strokeStyle=cor;g.lineWidth=lw;g.lineJoin=g.lineCap='round';g.stroke()};
const elipse=(x,y,rx,ry,cor,lin,rot=0,lw=3)=>{g.beginPath();g.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),rot,0,TAU);
  if(cor){g.fillStyle=cor;g.fill()}if(lin){g.strokeStyle=lin;g.lineWidth=lw;g.stroke()}};
const ret=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
const membro=(pts,cor,lw)=>{linha(pts,'#0a0508',lw+5);linha(pts,cor,lw)};
const estrela=(x,y,r,cor,lin,n=5,r2=.45,rot=0)=>{const p=[];for(let i=0;i<n*2;i++){const a=rot-Math.PI/2+i*Math.PI/n,q=i%2?r*r2:r;p.push([x+Math.cos(a)*q,y+Math.sin(a)*q])}poli(p,cor,lin)};
const brilho=(x,y,r,cor='#fff')=>{r=Math.max(1,r);ret(x-1,y-r,2,r*2,cor);ret(x-r,y-1,r*2,2,cor);ret(x-2,y-2,4,4,cor)};
const luz=(x,y,rx,ry,cor,a)=>{if(a<=0.01||rx<1||ry<1)return;g.save();g.globalCompositeOperation='lighter';g.translate(x,y);g.scale(1,ry/rx);
  const q=g.createRadialGradient(0,0,0,0,0,rx);q.addColorStop(0,rgba(cor,clamp(a)));q.addColorStop(.4,rgba(cor,clamp(a)*.45));q.addColorStop(1,rgba(cor,0));
  g.fillStyle=q;g.fillRect(-rx,-rx,rx*2,rx*2);g.restore()};
const soma=(a,fn)=>{g.save();g.globalCompositeOperation='lighter';g.globalAlpha=clamp(a);fn();g.restore()};

/* ---------- sprites com textura ---------- */
const nova=(w,h)=>{const c=document.createElement('canvas');c.width=Math.ceil(w);c.height=Math.ceil(h);return c};
function em(c,fn){const ant=g;g=c.getContext('2d',{willReadFrequently:true});g.imageSmoothingEnabled=false;fn();g=ant;return c}
// desenha fn num sprite com origem em (ax,ay), depois aplica granulado, sombra lateral e volume
function sprite(w,h,ax,ay,fn,op={}){const {grao=.2,vol=.38,cel=2}=op,c=nova(w,h);
  em(c,()=>{g.save();g.translate(ax,ay);fn();g.restore();g.globalCompositeOperation='source-atop';
    if(grao)for(let y=0;y<h;y+=cel)for(let x=0;x<w;x+=cel){const n=fbm(x/w,y/h,Math.max(2,w/14|0),Math.max(2,h/14|0),2)*.6+h2(x,y+500)*.4-.5;
      g.fillStyle=n>0?`rgba(255,240,215,${n*grao*1.5})`:`rgba(0,0,12,${-n*grao*2.4})`;g.fillRect(x,y,cel,cel)}
    if(vol){const q=g.createLinearGradient(0,0,w,0);q.addColorStop(0,`rgba(255,255,255,${vol*.35})`);q.addColorStop(.4,'rgba(0,0,0,0)');q.addColorStop(1,`rgba(0,0,10,${vol})`);g.fillStyle=q;g.fillRect(0,0,w,h)}});
  return {c,ax,ay}}
const poe=(s,x=0,y=0,k=1,rot=0,kx=1)=>{g.save();g.translate(x,y);if(rot)g.rotate(rot);g.scale(k*kx,k);g.drawImage(s.c,-s.ax,-s.ay);g.restore()};
// imagem pintada pixel a pixel, em blocos de tamanho q
function pintura(w,h,q,fn){const c=nova(w,h),x=c.getContext('2d'),a=Math.ceil(w/q),b=Math.ceil(h/q),m=nova(a,b),k=m.getContext('2d'),d=k.createImageData(a,b);
  for(let j=0;j<b;j++)for(let i=0;i<a;i++){const p=fn(i/a,j/b,i,j),o=(j*a+i)*4;if(!p)continue;d.data[o]=p[0];d.data[o+1]=p[1];d.data[o+2]=p[2];d.data[o+3]=p[3]===undefined?255:p[3]}
  k.putImageData(d,0,0);x.imageSmoothingEnabled=false;x.drawImage(m,0,0,a*q,b*q);return c}
// faixa que rola na horizontal sem emenda
const rola=(c,dx,y)=>{const o=mod(Math.round(dx),c.width);g.drawImage(c,o-c.width,y);if(o<W)g.drawImage(c,o,y)};

/* ---------- letras de pixel ---------- */
const F={A:'0E11111F111111',B:'1E11111E11111E',C:'0E11101010110E',D:'1E11111111111E',E:'1F10101E10101F',F:'1F10101E101010',
G:'0E11101711110F',H:'1111111F111111',I:'0E04040404040E',J:'0702020202120C',K:'11121418141211',L:'1010101010101F',M:'111B1515111111',
N:'11191513111111',O:'0E11111111110E',P:'1E11111E101010',Q:'0E11111115120D',R:'1E11111E141211',S:'0F10100E01011E',T:'1F040404040404',
U:'1111111111110E',V:'11111111110A04',W:'1111111515150A',X:'11110A040A1111',Y:'11110A04040404',Z:'1F01020408101F',
0:'0E11131519110E',1:'040C040404040E',2:'0E11010204081F',3:'1F02040201110E',4:'02060A121F0202',5:'1F101E0101110E',6:'0608101E11110E',
7:'1F010204080808',8:'0E11110E11110E',9:'0E11110F01020C','!':'04040404040004','?':'0E110102040004','.':'00000000000606',',':'00000000060204',
"'":'04040800000000','-':'0000001F000000','&':'0C12140815120D',':':'00060600060600',' ':'00000000000000'};
const LET=new Map();
function letras(s,e,cor){const k=s+e+cor;if(LET.has(k))return LET.get(k);const w=(s.length*6-1)*e,b=Math.max(2,Math.round(e*.7)),c=nova(w+b*2,7*e+b*3);
  em(c,()=>{for(const passo of [0,1])[...s].forEach((ch,i)=>{const q=F[ch]||F[' '];for(let r=0;r<7;r++){const v=parseInt(q.substr(r*2,2),16);
    for(let n=0;n<5;n++)if(v&(16>>n)){const x=b+(i*6+n)*e,y=b+r*e;
      if(!passo)ret(x-b,y-b,e+b*2,e+b*3,'#07030a');
      else{ret(x,y,e,e,cor);if(e>3){const z=Math.max(1,e/4|0);if(r<3)ret(x,y,e,z,'rgba(255,255,255,.7)');if(r>4)ret(x,y+e-z*2,e,z*2,'rgba(90,20,0,.35)')}}}}})});
  LET.set(k,c);return c}
function texto(s,cx,y,e,cor,esc=1){s=String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase();
  e=Math.max(1,Math.min(e,Math.floor((W-40)/(s.length*6))));const c=letras(s,e,cor);esc=Math.min(esc,(W-12)/c.width);const w=c.width*esc,h=c.height*esc;
  g.drawImage(c,Math.round(cx-w/2),Math.round(y-(h-c.height)/2),Math.round(w),Math.round(h))}

/* ---------- câmera ---------- */
const esc=z=>1/(1+Math.max(z,-.2)*ZK),Y=z=>HOR+(HIT-HOR)*esc(z);
const GIRO=T.giro||1;
const vira=t=>(Math.sin(t*.35)*.75+Math.sin(t*.13+1)*.35)*GIRO;
const curva=(z,t)=>vira(t)*92*z*Math.abs(z)/(1+.6*z*z);
const X=(u,z,t)=>W/2+u*esc(z)+curva(z,t);
const OURO=['#ffc81e','#8a4b00','#fff3a6'];                      // cor dos momentos dourados
const PISTA=[-118,118],MEIA=88;             // centro das pistas e meia largura do botão

/* ---------- música ---------- */
const energia=t=>{const p=clamp(t/M.passo_energia,0,M.energia.length-1.001),i=Math.floor(p);return mix(M.energia[i]||0,M.energia[i+1]||0,p-i)};
function pulso(t){const b=M.batidas;let a=0,z=b.length;while(a<z){const m=(a+z)>>1;b[m]<=t?a=m+1:z=m}return a?{v:Math.exp(-(t-b[a-1])*7),n:a}:{v:0,n:0}}
// intensidade 0..1: trechos calmos e fortes desta música, com transição lenta
const [ELO,EHI]=(()=>{const o=[...M.energia].sort((a,b)=>a-b),q=k=>o[Math.floor(k*(o.length-1))];return [q(.2),Math.max(q(.8),q(.2)+.08)]})();
const intensidade=t=>{let s=0;for(let k=-3;k<=3;k++)s+=energia(clamp(t+k*.6,0,M.duracao));return suave((s/7-ELO)/(EHI-ELO))};
const OUROS=M.dourados;
const ouroDe=t=>{let r=null;for(const o of OUROS)if(o<=t)r=o;return r===null?99:t-r};

/* ---------- chão e pista: textura em perspectiva, pixel a pixel ---------- */
const TPS=512,TW=512,TH=VIVO?2048:4096,LARG=290;      // texels por segundo de música; a pista cobre u de -290 a 290
function textura(px,extra){const c=nova(TW,TH),x=c.getContext('2d',{willReadFrequently:true}),d=x.createImageData(TW,TH),A=d.data,luzes=new Uint8Array(TW*TH);
  for(let j=0,o=0;j<TH;j++)for(let i=0;i<TW;i++,o+=4){const p=px(i/TW,j/TH,i,j);A[o]=p[0];A[o+1]=p[1];A[o+2]=p[2];A[o+3]=255;luzes[o>>2]=p[3]||0}
  x.putImageData(d,0,0);
  if(extra){const e=nova(TW,TH);em(c,()=>extra.cor&&extra.cor(repete));em(e,()=>extra.luz&&extra.luz(repete));
    x.globalCompositeOperation='source-over';x.drawImage(e,0,0);const E=e.getContext('2d').getImageData(0,0,TW,TH).data;for(let i=0;i<luzes.length;i++)luzes[i]=Math.max(luzes[i],E[i*4+3])}
  const f=x.getImageData(0,0,TW,TH).data;for(let i=0;i<luzes.length;i++)f[i*4+3]=luzes[i];
  // versões reduzidas nas duas direções, para o fundo não cintilar
  const lin=[];let base={d:f,w:TW,h:TH};
  for(let b=0;b<8;b++){const col=[];let q=base;for(let a=0;a<6;a++){col.push(q);q=reduz(q,1)}lin.push(col);base=reduz(base,0)}return lin}
const repete=(y,fn)=>{for(const k of [-TH,0,TH]){g.save();g.translate(0,y+k);fn();g.restore()}};
function reduz(q,horiz){const w=horiz?q.w>>1:q.w,h=horiz?q.h:q.h>>1,d=new Uint8ClampedArray(w*h*4),pa=horiz?4:q.w*4;
  for(let j=0,o=0;j<h;j++)for(let i=0;i<w;i++){const s=horiz?(j*q.w+i*2)*4:(j*2*q.w+i)*4;for(let k=0;k<4;k++,o++)d[o]=(q.d[s+k]+q.d[s+k+pa]+1)>>1}return {d,w,h}}
const TEX=MU.map(m=>({P:textura(m.pistaPx.bind(m),{cor:m.pistaCor,luz:m.pistaLuz}),C:textura(m.chaoPx.bind(m),{cor:m.chaoCor,luz:m.chaoLuz}),nv:rgb(m.nevoa),amb:m.amb,max:m.nevoaMax,onda:rgb(m.onda||'#ffffff')}));
const solo=tg.createImageData(W,H-HOR),soloC=Object.assign(document.createElement('canvas'),{width:W,height:H-HOR}),NV0=rgb(T.nevoa);
/* ---------- mundos: o lugar inteiro muda com a música ---------- */
// Versos: T.versos=[{t,ate,gesto,mundo,tema}], em segundos da música original. gesto = o que o protagonista faz enquanto o verso é
// cantado; mundo = a cena troca nesse ponto (encaixada no toque mais próximo). M.ajuste corrige arquivos que começam antes ou depois.
const DESL=(M.ajuste||0)-(M.inicio||0),VERSOS=(T.versos||[]).map(v=>({...v,a:v.t+DESL,b:(v.ate||v.t+2)+DESL})).filter(v=>v.b>0&&v.a<M.duracao);
// CENAS=[{t,m}]: troca nos dourados e onde a música muda de força (calma <-> forte). Cada mundo tem forca 0..1 e o trecho
// pega o mundo de força mais parecida, sem repetir o anterior. T.cenas=[0,1,2,...] escolhe a ordem à mão.
const CENAS=(()=>{if(!VIVO)return [{t:0,m:0}];
  const MIN=6,fim=M.duracao-7,pts=OUROS.filter(o=>o>3&&o<fim);let alto=null;
  for(let t=0;t<fim;t+=.25){const i=intensidade(t),q=i>.66?1:i<.34?0:alto;if(alto!==null&&q!==alto&&t>3){const b=M.batidas.reduce((a,v)=>Math.abs(v-t)<Math.abs(a-t)?v:a,9e9);if(pts.every(o=>Math.abs(o-b)>=MIN))pts.push(b)}alto=q}
  // versos que pedem um mundo mandam; as trocas automáticas completam o resto, longe deles
  const perto=(l,t,d)=>l.reduce((a,v)=>Math.abs(v-t)<Math.abs(a-t)&&Math.abs(v-t)<=d?v:a,9e9),fixos=[];let abre=null;
  for(const v of VERSOS)if(v.mundo!==undefined&&MU[v.mundo]){if(v.a<=1){abre=v.mundo;continue}let t=perto(OUROS,v.a,.8);if(t>9e8)t=perto(M.notas.map(n=>n.t),v.a,.45);if(t>9e8)t=v.a;if(t<fim+2&&(!fixos.length||t-fixos[fixos.length-1].t>=2.5))fixos.push({t,fixo:v.mundo})}
  const livres=pts.filter(o=>fixos.every(f=>Math.abs(f.t-o)>=MIN)).map(t=>({t})),c=[{t:0}];
  for(const o of [...livres,...fixos].sort((a,b)=>a.t-b.t))if(o.fixo!==undefined||o.t-c[c.length-1].t>=(c.length>1?MIN:3))c.push(o);
  const media=c.map((q,i)=>{const b=i+1<c.length?c[i+1].t:M.duracao;let s=0,n=0;for(let t=q.t;t<b;t+=.2){s+=energia(t);n++}return s/n}),lo=Math.min(...media),hi=Math.max(...media);
  if(T.cenas){c.forEach((q,i)=>q.m=T.cenas[i%T.cenas.length]);return c}
  // melhor sequência: começa no mundo mais calmo (ou T.abre), termina no mais forte e evita repetir; repetir = cena sem troca
  const ord=MU.map((m,i)=>i).sort((a,b)=>(MU[a].forca||0)-(MU[b].forca||0)),ini=abre!==null?abre:T.abre===undefined?ord[0]:T.abre,auge=ord[ord.length-1];
  let P=MU.map((m,j)=>j===ini?{v:0,r:[j]}:{v:99,r:[j]});
  for(let i=1;i<c.length;i++){const k=hi-lo<.05?.5:(media[i]-lo)/(hi-lo),ult=i===c.length-1;
    P=MU.map((m,j)=>P.map((q,a)=>({v:q.v+Math.abs((m.forca||0)-k)+(a===j?(OUROS.includes(c[i].t)?.9:.3):0)+(c[i].fixo!==undefined?(j===c[i].fixo?0:99):ult&&j!==auge?5:0),r:[...q.r,j]})).sort((a,b)=>a.v-b.v)[0])}
  const r=P.sort((a,b)=>a.v-b.v)[0].r;c.forEach((q,i)=>q.m=r[i]);return c.filter((q,i)=>!i||q.m!==c[i-1].m)})();
const ONDA=.85;                                // segundos que a onda leva do horizonte até os pés; ela chega junto com o toque
let MA=0,MB=0,ZF=99,IC=0,VEM=0;               // mundo de perto, mundo que vem vindo, onde está a onda, cena atual, 0..1 da chegada
function poeCena(t){IC=0;while(IC+1<CENAS.length&&CENAS[IC+1].t<=t)IC++;MA=MB=CENAS[IC].m;ZF=99;VEM=0;const q=CENAS[IC+1];
  if(q&&t>q.t-ONDA){VEM=1-(q.t-t)/ONDA;const s=mix(.09,1.34,VEM**2.2);ZF=(1/s-1)/ZK;MB=q.m}}
const mz=z=>z>ZF?MB:MA;
const nasce=z=>{if(MA===MB||z<=ZF)return 1;const k=clamp((z-ZF)/.3);return Math.max(.02,k*(1.7-.7*k)*(1+.25*Math.sin(k*Math.PI)))};   // as peças brotam atrás da onda
const JAG=Array.from({length:W},(_,i)=>(vn(i/26,3,64,8)-.5)*.5+(h2(i>>2,9)-.5)*.14);
/* ---------- atos: a cada dourado o clima (cor do céu, do chão e da névoa) muda ---------- */
// T.atos=[[cor,força 0..1],...]; o primeiro trecho usa as cores originais do tema
const ATOS=[null,...(T.atos||[])];
let NV=NV0,TINTA=[1,1,1],ATO=[];
const tintaDe=a=>{if(!a)return [[1,1,1],NV0];const c=rgb(a[0]),m=(c[0]+c[1]+c[2])/3||1,f=a[1]*.75;return [c.map(v=>mix(1,clamp(v/m,.35,1.7),f)),NV0.map((v,i)=>mix(v,c[i]*.55,a[1]*.8))]};
function poeAto(t,go){let n=0;for(const o of OUROS)if(o<=t)n++;const a=ATOS[n%ATOS.length],b=n?ATOS[(n-1)%ATOS.length]:a,k=n?suave(go/.9):1,A=tintaDe(a),B=tintaDe(b);
  TINTA=A[0].map((v,i)=>mix(B[0][i],v,k));NV=A[1].map((v,i)=>mix(B[1][i],v,k));ATO=[[b,1-k],[a,k]]}
function tingeCeu(){g.save();g.globalCompositeOperation='color';for(const [a,k] of ATO)if(a&&k>.01){g.globalAlpha=a[1]*k;ret(0,0,W,HOR+2,a[0])}
  // clareia perto do horizonte, para a cor não sumir em céu escuro
  g.globalCompositeOperation='lighter';for(const [a,k] of ATO)if(a&&k>.01){const q=g.createLinearGradient(0,0,0,HOR);q.addColorStop(0,rgba(a[0],.05));q.addColorStop(1,rgba(a[0],.42));g.globalAlpha=a[1]*k;g.fillStyle=q;g.fillRect(0,0,W,HOR+2)}g.restore()}
function desenhaSolo(t,p,e,go){const D=solo.data,troca=MA!==MB,gk=.35+e*.35+p.v*(.35+e*.9),onda=go*1.5,of=(go<1.5?1-go/1.5:0)*(VIVO?.35:1),[T0,T1,T2]=TINTA;
  for(let j=0,o=0;j<H-HOR;j++){const s=(j+.5)/(HIT-HOR),z=(1/s-1)/ZK,cx=W/2+curva(z,t),v=(t+z*ANTES)*TPS;
    const lx=clamp(Math.round(Math.log2(1/s)),0,5),ly=clamp(Math.round(Math.log2(ANTES*TPS/((HIT-HOR)*ZK*s*s))),0,7);
    let P=TEX[mz(z)].P[ly][lx],C=TEX[mz(z)].C[ly][lx];const pv=(mod(TH-1-Math.floor(v),TH)>>ly)*P.w,perto=troca&&Math.abs(z-ZF)<.5*(z+.14),QR=TEX[mz(z)];let Q=QR,nv=clamp((z-.5)/3.2)**.8*Q.max,cl=1-nv,N_=VIVO?Q.nv:NV;const nvb=clamp((z-.5)/3.2)**.8;
    const w=(z-onda)/.13,ou=of*Math.exp(-w*w)*85+of*of*10,corre=Math.max(0,Math.sin(z*16-t*8))**8;
    for(let i=0;i<W;i++,o+=4){const u=(i+.5-cx)/s,au=u<0?-u:u;let k,d,m=1,br=0;
      if(perto){const q=(z-ZF)/(z+.14)+JAG[i];Q=TEX[q>0?MB:MA];P=Q.P[ly][lx];C=Q.C[ly][lx];nv=nvb*Q.max;cl=1-nv;N_=Q.nv;if(q>0&&q<.16)br=1-q/.16}
      if(au<LARG){d=P.d;k=(pv+((u+LARG)/(LARG*2)*P.w|0))*4}
      else{d=C.d;const q=u/900;k=(pv+((q-Math.floor(q))*C.w|0))*4;if(au<LARG+34)m=.55+.45*(au-LARG)/34}
      const a=d[k+3]/255,b=m*(Q.amb+a*(gk+(au>238&&au<LARG?corre*1.3:0)));
      D[o]=d[k]*b*cl*T0+N_[0]*nv+ou;D[o+1]=d[k+1]*b*cl*T1+N_[1]*nv+ou*.74;D[o+2]=d[k+2]*b*cl*T2+N_[2]*nv+ou*.16;D[o+3]=255;
      if(br>0){const w=TEX[MB].onda;D[o]=mix(D[o],w[0],br);D[o+1]=mix(D[o+1],w[1],br);D[o+2]=mix(D[o+2],w[2],br)}}}
  soloC.getContext('2d').putImageData(solo,0,0);g.drawImage(soloC,0,HOR)}

/* ---------- cenário ---------- */
// Peças cheias do tema (todas opcionais). Cada peça é {w,h,d(a,c)}: d desenha com a base em 0,0 e altura negativa,
// a = quadro (0 parado, 1 animado) e c = variação de cor (0, 1, 2). O motor guarda como imagem e anima na batida.
//   plateia: figuras pequenas que enchem os dois lados; marcos: construções altas ao longe; arco: portal sobre a pista;
//   voadores: o que cruza o ar (origem no centro do desenho).
const peca=(o,nc,base,cel)=>{const s=[];for(let c=0;c<nc;c++)s.push([0,1].map(a=>{const q=sprite(o.w,o.h,o.w/2,base===undefined?o.h-6:base,()=>o.d(a,c),{grao:.13,vol:.26,cel});
    const m=[q.c];for(let i=0;i<3;i++){const u=m[i],n=nova(Math.max(1,u.width/2),Math.max(1,u.height/2)),x=n.getContext('2d');x.imageSmoothingEnabled=true;x.drawImage(u,0,0,n.width,n.height);m.push(n)}return {m,ax:q.ax,ay:q.ay}}));return {...o,s}};
for(const m of MU)m.prepara();
const ELENCO=MU.map(m=>({PLATEIA:(m.plateia||[]).map(o=>peca(o,VIVO?2:3,undefined,2)),MARCOS:(m.marcos||[]).map(o=>peca(o,VIVO?1:2,undefined,3)),VOA:(m.voadores||[]).map(o=>peca(o,VIVO?2:3,o.h/2,2))}));
const ARCO=T.arco&&!VIVO?peca(T.arco,1,undefined,3):null,VAR=VIVO?2:3;
// no tema vivo há menos peças, e maiores: a tela fica limpa e cada figura se lê
const PO=VIVO?.74:.34,PP=VIVO?.62:.29,PM=VIVO?1.3:.95,FILAS=VIVO?4:8,KP=VIVO?1.5:1;
// desenha a peça na escala k (kx, ky = achatar e esticar), usando a versão reduzida certa para não cintilar
function mostra(q,k,kx=1,ky=1,rot=0){const n=clamp(Math.floor(Math.log2(1/Math.max(k,.01))),0,3),f=2**n;g.save();if(rot)g.rotate(rot);g.scale(k*kx,k*ky);g.imageSmoothingEnabled=true;const c=q.m[n];g.drawImage(c,-q.ax,-q.ay,q.m[0].width,q.m[0].height);g.restore();g.imageSmoothingEnabled=false}
const HOP=[0,.35,.7,.15];
function cenario(t,p,e,go){const L=[],ps=60/M.bpm,i=intensidade(t),fb=t/ps;
  for(let k=Math.floor(t/PO)-1;k<(t+ANTES*2.7)/PO;k++)L.push([k*PO,k,0]);
  for(let k=Math.floor(t/ps)-1;k<(t+ANTES*2.2)/ps;k++)L.push([k*ps+.001,k,1]);
  if(ELENCO[MA].PLATEIA.length)for(let k=Math.floor(t/PP)-1;k<(t+ANTES*2.6)/PP;k++)for(let f=0;f<FILAS;f++)L.push([(k+rnd(k*3+f*.7)*.8)*PP,k,2,f]);
  if(ELENCO[MA].MARCOS.length)for(let k=Math.floor(t/PM)-1;k<(t+ANTES*2.7)/PM;k++)L.push([k*PM,k,3]);
  if(ARCO)for(let k=Math.floor(t/ps/8);k<(t+ANTES*2.4)/ps/8;k++)if(k>0)L.push([k*ps*8+.002,k,4]);
  L.sort((a,b)=>b[0]-a[0]);
  for(const [w,k,tipo,f] of L){const z=(w-t)/ANTES;if(z<-.06||z>2.7)continue;const s=esc(z),poste=tipo===1,mm=mz(z),U=MU[mm],{PLATEIA,MARCOS}=ELENCO[mm],nn=nasce(z);g.globalAlpha=suave((2.7-z)/.7);
    if(tipo===2){const lado=f%2?1:-1,fila=f>>1,n=k*8+f,u=lado*(VIVO?410+fila*250+rnd(n*1.3)*90:348+fila*(150+fila*32)+rnd(n*1.3)*(70+fila*40)),x=X(u,z,t);if(x<-70||x>W+70)continue;
      const o=PLATEIA[Math.floor(rnd(n*2.1+5)*PLATEIA.length)],fase=fb+HOP[n&3]*.5,salta=o.fixo?0:Math.abs(Math.sin(fase*Math.PI))*(5+11*i)+(go<.9?Math.sin(clamp(go/.9)*Math.PI)*46:0),a=o.fixo?Math.floor(fb+n)%2:(go<1.1||mod(Math.floor(fase),2)===0&&i>.12)?1:0,am=o.fixo?0:.06*(1-Math.abs(Math.sin(fase*Math.PI))),kk=s*(o.k||1)*(.92+rnd(n+3)*.26)*KP*nn;
      g.save();g.translate(x,Y(z));elipse(2*s,1*s,o.w*.32*s,7*s,'rgba(0,0,0,.4)');g.translate(0,-salta*s);mostra(o.s[mod(n*7+(n>>3),VAR)][a],kk,(1+am)*(o.lado?-lado:o.fixo||rnd(n+9)>.5?1:-1),1-am,o.fixo?Math.sin(t*1.7+n)*.025:Math.sin(fase*Math.PI)*.06);g.restore();g.globalAlpha=1;continue}
    if(tipo===3){const lado=mod(k,2)?1:-1,o=MARCOS[mod((k>>1)+(k&1)+Math.floor((k>>1)/MARCOS.length),MARCOS.length)],kk=s*(o.k||2.05)*nn,u=lado*((o.u||(VIVO?1380:760))+rnd(k+.4)*150),x=X(u,z,t);if(x<-o.w*kk||x>W+o.w*kk){g.globalAlpha=1;continue}
      g.save();g.translate(x,Y(z)+3*s);elipse(0,0,o.w*.5*kk,13*s,'rgba(0,0,0,.4)');mostra(o.s[VIVO?0:(k>>2)&1][Math.floor(fb+k)%2],kk,o.lado?-lado:1,1+p.v*.012);g.restore();if(o.luz)luz(x,Y(z)-o.h*kk*.6,o.w*kk*.8,o.h*kk*.5,o.luz,(.1+.16*p.v)*suave((2.7-z)/.7));g.globalAlpha=1;continue}
    if(tipo===4){if(z>2.3){g.globalAlpha=1;continue}const kk=s*(T.arco.k||1),fim=suave((z+.01)/.07);if(fim<=0){g.globalAlpha=1;continue}g.globalAlpha=suave((2.3-z)/.5)*fim;g.save();g.translate(X(0,z,t),Y(z));mostra(ARCO.s[0][Math.floor(fb*2)%2],kk);g.restore();
      if(T.arco.luz)luz(X(0,z,t),Y(z)-(T.arco.h-90)*kk,300*kk,90*kk,T.arco.luz,.2+.25*p.v);g.globalAlpha=1;continue}
    for(const lado of poste?[-1,1]:[mod(k,2)?1:-1]){const u=poste?lado*300:lado*(VIVO?470+rnd(k)*260:372+rnd(k)*330),x=X(u,z,t);if(x<-190||x>W+190)continue;
      g.save();g.translate(x,Y(z));elipse(4*s,2*s,(poste?18:46)*s,(poste?5:10)*s,'rgba(0,0,0,.42)');g.scale(s*nn*(poste?1.1:1.5),s*nn*(poste?1.1:1.5));
      if(poste)U.poste(t,p.v,k,lado,go);else U.objeto(mod(k*5+Math.floor(k/6),U.nObjetos),t,p.v,k,lado,go);g.restore()}
    g.globalAlpha=1}}
// voadores: cada um cruza a tela no seu tempo, com altura e tamanho próprios, sem passar na frente dos botões
function voo(t,p,go){const VOA=ELENCO[MA].VOA;if(!VOA.length)return;for(let n=0;n<(VIVO?6:9);n++){const per=7+rnd(n*5)*6,q=t/per+rnd(n*9+2),c=Math.floor(q),f=q-c,o=VOA[mod(n+c,VOA.length)],id=n*31+c*17,dir=rnd(id)>.5?1:-1,prof=rnd(id+4),k=(.32+prof*.62)*(o.k||1);
    let x=mix(-90,W+90,dir>0?f:1-f),y=mix(26,HOR-6,rnd(id+7))+Math.sin(t*1.6+n)*13+prof*26,rot=Math.sin(t*2.1+n)*.09;
    if(o.modo==='sobe'){x=rnd(id)*W+Math.sin(t*1.1+n)*18;y=mix(HOR+70,-70,f)}else if(o.modo==='cai'){x=rnd(id)*W+f*70*dir;y=mix(-70,HOR+60,f);rot=t*(1+prof)*dir}else if(o.modo==='gira')rot=t*3*dir;
    const some=o.modo?suave(f/.12)*suave((1-f)/.2):1;g.globalAlpha=some*(.6+.4*prof);g.save();g.translate(x,y);mostra(o.s[mod(id,VAR)][Math.floor(t*(o.ritmo||5)+n)%2],k,o.modo?1:dir);g.restore();g.globalAlpha=1}}
// fogos no céu depois de cada dourado (T.festa(d,t) substitui)
function fogos(t,go){if(go>2.4||VIVO&&!T.festa)return;if(T.festa)return T.festa(go,t);const s=Math.round((t-go)*100),C=[T.cores[0],T.cores[1],[T.destaque,'','#ffffff'],OURO];
  g.save();g.globalCompositeOperation='lighter';for(let n=0;n<8;n++){const d=go-n*.17;if(d<0||d>1.1)continue;const x=40+rnd(s+n*3)*(W-80),y=36+rnd(s+n*5)*190,k=d/1.1,R=(46+rnd(s+n)*54)*(1-(1-k)**3),c=C[n%4],N=16;if(d<.16)luz(x,y,90,90,c[0],1-d/.16);g.globalAlpha=(1-k)**.8;
    for(let i=0;i<N;i++){const a=i/N*TAU+n,r=R*(i%2?1:.66),X1=x+Math.cos(a)*r,Y1=y+Math.sin(a)*r+34*k*k;linha([[x+Math.cos(a)*r*.72,y+Math.sin(a)*r*.72+24*k*k],[X1,Y1]],i%2?c[0]:c[2],2.4*(1-k)+.8);ret(X1-1.5,Y1-1.5,3,3,'#fff')}}g.restore();g.globalAlpha=1}

/* ---------- botões ---------- */
function topo(cor,esc_,claro,icone,tx){return nova128(()=>{ret(0,0,128,128,cor);
  for(let y=0;y<128;y+=2)for(let x=0;x<128;x+=2){const n=tx(x/128,y/128,x,y);ret(x,y,2,2,n>0?rgba(claro,clamp(n)):rgba(esc_,clamp(-n)))}
  poli([[0,0],[128,0],[118,10],[10,10],[10,118],[0,128]],rgba(claro,.85));poli([[128,128],[0,128],[10,118],[118,118],[118,10],[128,0]],rgba(esc_,.8));
  g.strokeStyle=rgba(esc_,.8);g.lineWidth=2;g.strokeRect(17,17,94,94);g.strokeStyle=rgba(claro,.6);g.strokeRect(19,19,94,94);
  for(const [x,y] of [[23,23],[105,23],[23,105],[105,105]]){elipse(x,y,5,5,esc_);elipse(x-1,y-1,3,3,claro)}
  g.save();g.translate(67,69);g.globalAlpha=.4;g.filter='brightness(0)';icone();g.restore();g.save();g.translate(64,64);icone();g.restore()})}
const nova128=fn=>em(nova(128,128),fn);
const lateral=(cor,esc_,claro)=>em(nova(128,28),()=>{ret(0,0,128,28,esc_);for(let y=0;y<28;y+=2)for(let x=0;x<128;x+=2){const n=h2(x,y+9);ret(x,y,2,2,n>.5?rgba(cor,(n-.5)*.7):`rgba(0,0,0,${(.5-n)*.5})`)}
  ret(0,0,128,3,claro);for(let i=0;i<7;i++){ret(10+i*17,9,9,11,'rgba(0,0,0,.45)');ret(10+i*17,9,9,2,rgba(cor,.8))}ret(0,24,128,4,'rgba(0,0,0,.5)')});
const CORES=[...T.cores,OURO];
const estrelaIcone=()=>{estrela(0,0,40,'#fffbe0','#7a4200');estrela(0,2,22,'#ffd84a')};
const TOPO=CORES.map((c,i)=>topo(...c,i<2?T.icones[i]:estrelaIcone,i<2?T.texBotao:(u,v)=>(fbm(u,v,3,22,2)-.5)*.9+(((u+v)*6%1)<.12?.35:0)));
const LADO=CORES.map(c=>lateral(...c));
const FITA=CORES.map(c=>em(nova(64,128),()=>{ret(0,0,64,128,c[0]);for(let y=0;y<128;y+=2)for(let x=0;x<64;x+=2){const n=fbm(x/64,y/128,6,12,2)-.5;ret(x,y,2,2,n>0?rgba(c[2],n):rgba(c[1],-n*1.3))}
  for(const y of [-64,0,64,128])poli([[12,y+14],[32,y+36],[52,y+14],[52,y+28],[32,y+50],[12,y+28]],'rgba(255,255,255,.8)');
  ret(0,0,5,128,c[2]);ret(59,0,5,128,c[2]);ret(5,0,3,128,c[1]);ret(56,0,3,128,c[1])}));
const BASE=T.cores.map((c,i)=>nova128(()=>{ret(0,0,128,128,'rgba(8,6,14,.62)');
  for(let y=0;y<128;y+=4)for(let x=0;x<128;x+=4)if(h2(x,y)>.45)ret(x,y,4,4,rgba(c[0],h2(y,x)*.2));
  for(let k=16;k<128;k+=16){ret(k,8,1,112,rgba(c[0],.28));ret(8,k,112,1,rgba(c[0],.28))}
  g.strokeStyle='#15101c';g.lineWidth=14;g.strokeRect(5,5,118,118);g.strokeStyle=c[0];g.lineWidth=5;g.strokeRect(5,5,118,118);g.strokeStyle=c[2];g.lineWidth=1.5;g.strokeRect(9,9,110,110);
  for(const [x,y,a,b] of [[0,0,1,1],[128,0,-1,1],[0,128,1,-1],[128,128,-1,-1]])poli([[x,y],[x+a*30,y],[x+a*20,y+b*10],[x+a*10,y+b*10],[x+a*10,y+b*20],[x,y+b*30]],c[2],'#15101c',2);
  g.globalAlpha=.3;g.translate(64,64);T.icones[i]()}));
// projeta uma imagem deitada na pista, linha por linha
function deita(im,u,zl,zp,meia,sobe,t){const y1=Math.round(Y(zl)-sobe),y2=Math.round(Y(zp)-sobe),h=im.height;g.imageSmoothingEnabled=(meia*2*esc(zl))<im.width*.7;
  for(let y=y1;y<y2;y++){const s=(y+.5+sobe-HOR)/(HIT-HOR),z=(1/s-1)/ZK,v=clamp((zl-z)/(zl-zp),0,.999);
    g.drawImage(im,0,Math.floor(v*h),im.width,1,X(u-meia,z,t),y,meia*2*s,1)}g.imageSmoothingEnabled=false}
const quad=(u,zl,zp,m,sobe,t)=>[[-m,zl],[m,zl],[m,zp],[-m,zp]].map(([d,z])=>[X(u+d,z,t),Y(z)-sobe]);
function bloco(u,z,t,c,alt,p){const s=esc(z),zl=z+.036,zp=z-.036,sobe=alt*s,ouro=c===2,lw=Math.max(1,3*s);
  luz(X(u,z,t),Y(z),150*s,70*s,CORES[c][0],.35+p*.25+(ouro?.25:0));
  const q=quad(u,zl,zp,MEIA,sobe,t),b=quad(u,zl,zp,MEIA,0,t);
  poli([q[0],q[1],q[2],b[2],b[3],q[3]],'#07030a','#07030a',lw*2);
  if(sobe>=1)g.drawImage(LADO[c],q[3][0],q[3][1],q[2][0]-q[3][0],b[3][1]-q[3][1]);
  deita(TOPO[c],u,zl,zp,MEIA,sobe,t);poli(q,null,'#07030a',lw);
  if(ouro){g.save();g.beginPath();q.forEach((a,i)=>i?g.lineTo(...a):g.moveTo(...a));g.clip();g.globalCompositeOperation='lighter';
    const k=mod(t*1.1+u,1.6)/1.0,x=mix(q[3][0]-40*s,q[2][0]+90*s,k);poli([[x,q[0][1]],[x+34*s,q[0][1]],[x-16*s,q[3][1]],[x-50*s,q[3][1]]],'rgba(255,255,230,.75)');g.restore();
    for(let i=0;i<5;i++){const f=mod(t*1.6+rnd(i+u),1),a=rnd(i*3+u);g.globalAlpha=1-f;brilho(mix(q[3][0],q[2][0],a),mix(q[0][1],q[3][1],rnd(i+40))-f*46*s,(4+7*Math.sin(f*3.14))*s,'#fff6b8');g.globalAlpha=1}
    const x0=X(u,z,t),y0=Y(z)-sobe,hh=170*s;soma(.55,()=>{const l=g.createLinearGradient(0,y0-hh,0,y0);l.addColorStop(0,'rgba(255,200,40,0)');l.addColorStop(1,'rgba(255,200,40,.5)');poli([[x0-70*s,y0],[x0-88*s,y0-hh],[x0+88*s,y0-hh],[x0+70*s,y0]],l)})}}
function fita(n,t,c){const a=Math.max(0,(n.t-t)/ANTES),b=Math.min(2.2,(n.t+n.d-t)/ANTES);if(b<=a)return;const u=PISTA[n.p],y1=Math.ceil(Y(b)),y2=Math.round(Y(a)),im=FITA[c],ativo=t>=n.t;
  // segurando: a fita ondula (presa no botão), engorda na batida e a energia desce por ela
  const bat=pulso(t).v,larg=ativo?1+.3*bat:1,onda=y=>ativo?Math.sin(y*.06+t*18)*(6+7*bat)*clamp((y2-y)/70):0,pos=y=>{const s=(y-HOR)/(HIT-HOR);return {s,z:(1/s-1)/ZK}};
  g.imageSmoothingEnabled=true;
  for(let y=y1;y<y2;y++){const {s,z}=pos(y+.5),w=(t+z*ANTES-n.t)*300,x=X(u-46*larg,z,t)+onda(y);
    g.drawImage(im,0,mod(127-Math.floor(w+(ativo?t*160:0)),128),64,1,x,y,92*s*larg,1)}
  g.imageSmoothingEnabled=false;
  if(!ativo){soma(.22,()=>{const q=quad(u,b,a,52,0,t);poli(q,CORES[c][0])});return}
  const lados=[[],[]];for(let y=y1;;y=Math.min(y2,y+8)){const {s,z}=pos(y),x=X(u,z,t)+onda(y),m=62*larg*s;lados[0].push([x-m,y]);lados[1].push([x+m,y]);if(y>=y2)break}
  soma(.45+.3*bat,()=>poli(lados[0].concat(lados[1].reverse()),CORES[c][0]));
  soma(.9,()=>{for(let i=0;i<4;i++){const y=y1+mod(t*1.7+i/4,1)*(y2-y1),{s,z}=pos(y),x=X(u,z,t)+onda(y);elipse(x,y,30*s*larg,9*s,'#fff')}})}

// a análise marca grave = 0 e agudo = 1; com M.graves 'direita' os lados saem espelhados
const NOT=M.notas.map((n,i)=>{const p=M.graves==='direita'?1-n.p:n.p;return {...n,i,p,c:n.dupla?2:p}});
function notas(t,p){for(const c of [0,1])deita(BASE[c],PISTA[c],.04,-.052,MEIA+8,0,t);
  for(let i=NOT.length-1;i>=0;i--){const n=NOT[i],dt=n.t-t,z=dt/ANTES;if(z>2.2||dt+n.d<-.12)continue;
    g.globalAlpha=suave((2.2-z)/.5);if(n.d)fita(n,t,n.c);
    if(dt>0)bloco(PISTA[n.p],z,t,n.c,28+p.v*5,p.v);
    else if(dt>-.12&&!n.d){const k=-dt/.12;g.globalAlpha=1-k;bloco(PISTA[n.p],0,t,n.c,28*(1-k)*.45,1);soma((1-k)*.8,()=>poli(quad(PISTA[n.p],.036,-.036,MEIA,8,t),'#fff'))}
    g.globalAlpha=1}}

/* ---------- impacto ---------- */
function estado(p,t){let press=0,sobe=0,ult=null,prox=9;
  for(const n of NOT){if(n.p!==p)continue;const d=t-n.t;if(d>=0)ult=n;
    if(d<0&&-d<prox)prox=-d;
    if(d>=0&&d<n.d+.16)press=Math.max(press,d<n.d+.05?1:1-(d-n.d-.05)/.11)}
  if(prox<.2){sobe=prox>.055?suave((.2-prox)/.145):prox/.055;press=prox<.03?Math.max(press,1-prox/.03):press*clamp(prox/.12)}
  return {press,sobe:sobe*(1-press),ult,d:ult?t-ult.t:99}}
function impactoBaixo(t,E){for(const p of [0,1]){const {ult:n,d,press}=E[p];if(!n)continue;const u=PISTA[p],x=W/2+u,c=CORES[n.c],seg=n.d&&d<n.d;
  if(press>0)soma(press*.55,()=>{const q=quad(u,.04,-.052,MEIA+4,0,t);poli(q,c[0])});
  if(d<.4||seg){const k=seg?.35:d/.4;     // a pista inteira acende
    soma((1-k)*(n.c===2?.25:.5),()=>{const l=g.createLinearGradient(0,Y(1.3),0,HIT);l.addColorStop(0,rgba(c[0],0));l.addColorStop(1,rgba(c[0],.9));const q=[];for(let i=0;i<=8;i++){const z=1.3*(1-i/8);q.push([X(u-80,z,t),Y(z)])}for(let i=8;i>=0;i--){const z=1.3*(1-i/8);q.push([X(u+80,z,t),Y(z)])}poli(q,l)})}
  if(d<.55){const k=d/.55;luz(x,HIT,210*(1-k*.4),130*(1-k*.4),c[0],(1-k)*(n.c===2?.55:1.1));
    for(const a of [0,.16]){const q=clamp((k-a)/(1-a));if(k>a){g.globalAlpha=(1-q)*.95;const r=50+(1-(1-q)**2)*(n.c===2?210:135);
      g.setLineDash(a?[14,10]:[]);elipse(x,HIT+6,r,r*.4,null,a?c[2]:'#fff',0,(1-q)*(a?6:11)+1);g.setLineDash([]);g.globalAlpha=1}}
    // rachadura de luz no chão
    soma((1-k)*.9,()=>{for(let i=0;i<9;i++){const a=i/9*TAU+rnd(n.i+i),r1=40,r2=60+(70+rnd(n.i*3+i)*70)*Math.min(1,k*4),m=a+.16*(rnd(i+n.i)-.5);
      linha([[x+Math.cos(a)*r1,HIT+6+Math.sin(a)*r1*.4],[x+Math.cos(m+.07)*(r1+r2)/2,HIT+6+Math.sin(m+.07)*(r1+r2)*.2],[x+Math.cos(a)*r2,HIT+6+Math.sin(a)*r2*.4]],i%2?c[2]:c[0],4*(1-k)+1)}})}
}}
function impactoAlto(t,E){for(const n of NOT){const d=t-n.t;if(d<0||d>n.d+.9)continue;const x=W/2+PISTA[n.p],c=CORES[n.c],ouro=n.c===2;
  if(d<.3)soma((1-d/.3)*(ouro?.4:.75),()=>{const h=330*(1-d/.3*.3),w=78*(1-d/.3)+8,l=g.createLinearGradient(0,HIT-h,0,HIT);l.addColorStop(0,rgba(c[0],0));l.addColorStop(1,rgba(c[2],.8));poli([[x-w,HIT],[x-w*1.25,HIT-h],[x+w*1.25,HIT-h],[x+w,HIT]],l)});
  if(d<.85){const N=ouro?26:20;for(let i=0;i<N;i++){const r=rnd(n.i*37+i),r2=rnd(n.i*53+i+9),a=-Math.PI*(.08+.84*r),v=(190+r2*330)*(ouro?1.15:1),px=x+Math.cos(a)*(34+v*d),py=HIT-8+Math.sin(a)*v*d+720*d*d;
      if(py>H+20)continue;const vida=1-d/.85;g.globalAlpha=Math.min(1,vida*2);
      if(i%3===0){const q=d+.035,qx=x+Math.cos(a)*(34+v*q*1.5),qy=HIT-8+Math.sin(a)*v*q*1.5+520*q*q,ax=x+Math.cos(a)*(34+v*d*1.5),ay=HIT-8+Math.sin(a)*v*d*1.5+520*d*d;linha([[ax,ay],[qx,qy]],i%2?'#fff':c[2],3*vida+1)}
      else if(i%3===1){const z=(6+r2*13)*vida+3;g.save();g.translate(px,py);g.rotate(d*9*(r-.5)*4);ret(-z/2-2,-z/2-2,z+4,z+4,'#07030a');ret(-z/2,-z/2,z,z,i%2?c[0]:c[1]);ret(-z/2,-z/2,z,z*.3,c[2]);g.restore()}
      else MU[MA].particula(px,py,d,vida,i,c,r2)}g.globalAlpha=1}
  if(n.d){const fim=d-n.d;
    if(fim<0){ // segurando: faíscas contínuas e raios
      for(let i=0;i<22;i++){const f=mod(d*2.2+rnd(i+n.i),1),a=rnd(i*7+n.i)*TAU,r=30+f*70;g.globalAlpha=1-f;ret(x+Math.cos(a)*r*1.1,HIT+Math.sin(a)*r*.4-f*110,5*(1-f)+2,5*(1-f)+2,i%3?c[2]:c[0])}g.globalAlpha=1;
      const q=Math.floor(t*20);soma(.95,()=>{for(let k=0;k<3;k++){const pts=[];for(let i=0;i<=6;i++)pts.push([x+(rnd(q*7+k*31+i)-.5)*(70-i*5)+(k-1)*34*(1-i/6),HIT-i*24]);linha(pts,c[0],6);linha(pts,'#fff',2)}});
      g.globalAlpha=.8;const r=88+Math.sin(t*26)*6;elipse(x,HIT+6,r,r*.4,null,c[2],0,4);g.globalAlpha=1;
      const lx=clamp(X(PISTA[n.p],.085,t),70,W-70),ly=HIT-196;texto('HOLD',lx,ly,4,'#ffffff');ret(lx-54,ly+40,108,14,'#07030a');ret(lx-50,ly+44,100,6,'#3a3344');ret(lx-50,ly+44,100*clamp(d/n.d),6,c[0]);ret(lx-50,ly+44,100*clamp(d/n.d),2,c[2])}
    else if(fim<.45){const k=fim/.45;   // soltou: clarão, anel e faíscas para cima
      luz(x,HIT-6,170,130,c[2],(1-k)*.85);soma((1-k)*.9,()=>elipse(x,HIT+4,60+k*170,(60+k*170)*.4,null,'#fff',0,9*(1-k)+1));
      g.globalAlpha=1-k;for(let i=0;i<20;i++){const a=-TAU*(.08+.34*rnd(i*13+n.i)),v=110+150*rnd(i*29+n.i),m=9*(1-k)+2;ret(x+Math.cos(a)*v*k-m/2,HIT+Math.sin(a)*v*k+150*k*k,m,m,i%3?c[0]:'#fff')}
      g.globalAlpha=1-k;for(let i=0;i<14;i++){const a=i/14*TAU,r=60+k*110;linha([[x+Math.cos(a)*r,HIT+Math.sin(a)*r*.45],[x+Math.cos(a)*(r+24),HIT+Math.sin(a)*(r+24)*.45]],i%2?'#fff':c[0],6*(1-k)+1)}g.globalAlpha=1}}}}

/* ---------- quem aperta ---------- */
// cada mundo tem o seu par de pés; no tema vivo, a = 2 é o quadro de olhos fechados (piscada)
const APERTA=MU.map(m=>[0,1].map(p=>(VIVO?[0,1,2]:[0,1]).map(a=>m.apertador(T.cores[p],a))));
function apertadores(t,E){for(const p of [0,1]){const {press,sobe}=E[p],x=W/2+PISTA[p]*1.04;
  g.globalAlpha=.45*(1-sobe*.5);elipse(x+8,HIT+38+sobe*16,74,42,'#000');g.globalAlpha=1;
  g.save();g.translate(x,H+4-sobe*50+press*9+Math.sin(t*2.2+p*2)*2);const nv_=IC?t-CENAS[IC].t:9,pop=nv_<.35?Math.sin(nv_/.35*Math.PI)*.16:0;g.scale((p?-1:1)*(1+sobe*.05+press*.03+pop),1+sobe*.05-press*.035+pop*.7);g.rotate(sobe*.05);poe(APERTA[MA][p][press>.4?1:VIVO&&mod(t+p*.06,2.9)<.13?2:0]);g.restore();
  if(nv_<.45){const k=nv_/.45,w=MU[MA].onda||'#ffffff';for(const passo of [0,1])for(let i=0;i<12;i++){const a=i/12*TAU+p,q=(1-k*k)*(passo?1:1.16),rr=24+rnd(i+p*20)*18;elipse(x+Math.cos(a)*(66+k*92),HIT+62+Math.sin(a)*(84+k*84),rr*q,rr*.9*q,passo?(i%3?w:'#ffffff'):'#07030a')}}   // nuvenzinha de troca: encolhe, não desbota
  if(E[p].d<.25){const c=CORES[E[p].ult.c];luz(x,HIT-6,120,90,c[2],(1-E[p].d/.25)*.7)}}}

/* ---------- efeito dourado na tela toda ---------- */
const MOEDA=sprite(28,28,14,14,()=>{elipse(0,0,12,12,'#ffc81e','#7a4200');elipse(0,0,8,8,null,'#c47a00',0,2);estrela(0,0,6,'#fff3a6')},{grao:.1,vol:.2});
function ouroFundo(d){if(d>1.7||VIVO)return;const k=d/1.7,f=(1-k)**1.3;
  soma(f*.6*Math.min(1,.35+d*4),()=>{g.translate(W/2,HIT-40);for(let i=0;i<20;i++){const a=i/20*TAU+d*.55,l=.075+.05*(i%2),R=1100,q=g.createRadialGradient(0,0,40,0,0,R);q.addColorStop(0,'rgba(255,214,70,.75)');q.addColorStop(.6,'rgba(255,170,20,.22)');q.addColorStop(1,'rgba(255,150,0,0)');poli([[0,0],[Math.cos(a-l)*R,Math.sin(a-l)*R],[Math.cos(a+l)*R,Math.sin(a+l)*R]],q)}})}
function ouroFrente(t,d){if(d>1.7)return;const k=d/1.7,f=1-k;
  if(VIVO){const q=clamp(d/.7);if(q<1){g.globalAlpha=1-q;elipse(W/2,HIT,70+q*420,(70+q*420)*.42,null,'#fff3a6',0,13*(1-q)+2);g.globalAlpha=1}   // discreto: um anel no chão e poucas moedas
    const s=Math.round((t-d)*100);for(let i=0;i<14;i++){const a=-Math.PI*(.12+.76*rnd(s+i*3)),v=380+rnd(s+i*5)*420,x=W/2+Math.cos(a)*v*d*.8,y=HIT-20+Math.sin(a)*v*d+700*d*d;if(y<H+20)poe(MOEDA,x,y,.8+rnd(i)*.5,0,Math.cos(d*13+i)||.1)}return}
  g.save();g.globalCompositeOperation='soft-light';g.globalAlpha=f*.7;ret(0,0,W,H,'#ffb400');g.restore();
  if(d<.22)soma((1-d/.22)*.3,()=>ret(0,0,W,H,'#ffcf50'));
  const r=60+(1-(1-clamp(d/.8))**3)*900;if(d<.8){g.globalAlpha=(1-d/.8);elipse(W/2,HIT-40,r,r,null,'#fff3a6',0,16*(1-d/.8)+2);elipse(W/2,HIT-40,r*.86,r*.86,null,'#ffc81e',0,8*(1-d/.8)+1);g.globalAlpha=1}
  soma(f,()=>{for(const [a,b,c,e,x,y,w,h] of [[0,0,90,0,0,0,90,H],[W,0,W-90,0,W-90,0,90,H],[0,0,0,110,0,0,W,110],[0,H,0,H-140,0,H-140,W,140]]){const q=g.createLinearGradient(a,b,c,e);q.addColorStop(0,'rgba(255,176,20,.8)');q.addColorStop(.35,'rgba(255,160,0,.4)');q.addColorStop(1,'rgba(255,140,0,0)');g.fillStyle=q;g.fillRect(x,y,w,h)}});
  g.globalAlpha=Math.min(1,f*1.6);const m=10;g.strokeStyle='#ffd84a';g.lineWidth=5;g.strokeRect(m,m,W-m*2,H-m*2);g.strokeStyle='#fff6c8';g.lineWidth=2;g.strokeRect(m+7,m+7,W-m*2-14,H-m*2-14);
  for(const [x,y] of [[m+3,m+3],[W-m-3,m+3],[m+3,H-m-3],[W-m-3,H-m-3]])estrela(x,y,22,'#ffd84a','#7a4200',4,.42,d*2);
  const s=Math.round((t-d)*100);
  for(let i=0;i<46;i++){const a=-Math.PI*(.12+.76*rnd(s+i*3)),v=480+rnd(s+i*5)*760,x=W/2+Math.cos(a)*v*d*.75,y=HIT-40+Math.sin(a)*v*d+620*d*d;if(y>H+20||x<-20||x>W+20)continue;
    if(i%3)poe(MOEDA,x,y,.75+rnd(i)*.7,rnd(i)*6,Math.cos(d*13+i)||.1);else estrela(x,y,9+rnd(i)*9,'#fff3a6','#a86400',4,.35,d*4+i)}
  for(let i=0;i<34;i++){const f2=mod(d*.9+rnd(s+i),1);g.globalAlpha=Math.sin(f2*3.14)*f;brilho(rnd(s+i*11)*W,rnd(s+i*13)*H-f2*60,5+rnd(i)*13,i%2?'#fff':'#ffe27a')}
  g.globalAlpha=1}

/* ---------- placar ---------- */
const BX=VIVO?78:62,BW=W-BX*2,BY=VIVO?HOR-34:112,BH=VIVO?10:18;
const BARRA=em(nova(BW+28,BH+28),()=>{g.translate(14,14);ret(-10,-7,BW+20,BH+14,'#07030a');ret(-8,-5,BW+16,BH+10,'#8d8597');ret(-8,-5,BW+16,3,'#d9d3e2');ret(-8,BH+2,BW+16,3,'#4b4456');ret(-4,-2,BW+8,BH+4,'#07030a');ret(0,0,BW,BH,'#241f2e');
  for(let x=0;x<BW;x+=4)for(let y=0;y<BH;y+=4)if(h2(x,y)>.5)ret(x,y,4,4,'rgba(255,255,255,.05)');for(const x of [-6,BW+3])for(const y of [-3,BH])ret(x,y,3,3,'#07030a')});
// tema vivo: barra fina e contador pequeno logo abaixo do personagem, sem título (ele fica só na capa) e sem elogios
function placarVivo(t,p,go){const k=clamp(t/M.duracao),w=Math.round(BW*k);ret(BX-4,BY-4,BW+8,BH+8,'#07030a');ret(BX,BY,BW,BH,'#2c2536');ret(BX,BY,w,BH,T.destaque);ret(BX,BY,w,3,'rgba(255,255,255,.5)');
  for(const o of OUROS){const x=BX+BW*o/M.duracao;ret(x-2,BY,4,BH,t>=o?'#fff3a6':'#ffc81e')}ret(BX+w-4,BY-3,8,BH+6,'#ffffff');
  let n=0,ul=null;for(const q of NOT)if(q.t<=t){n++;ul=q}const d=ul?t-ul.t:9,pop=d<.14?1-d/.14:0;
  if(n)texto(n,W/2,BY+BH+9,6,go<.9?'#ffd84a':'#ffffff',1+pop*.18)}
function placar(t,p,go){if(VIVO)return placarVivo(t,p,go);const k=clamp(t/M.duracao),c=T.cores[0];g.drawImage(BARRA,BX-14,BY-14);
  const w=Math.round(BW*k);for(let x=0;x<w;x+=2){const s=mod(x-t*26,22)<11;ret(BX+x,BY,Math.min(2,w-x),BH,s?c[0]:T.barra)}
  ret(BX,BY,w,4,'rgba(255,255,255,.45)');ret(BX,BY+BH-4,w,4,'rgba(0,0,0,.3)');for(let i=1;i<20;i++)ret(BX+i*BW/20,BY,1,BH,'rgba(0,0,0,.45)');
  // marcadores: um para cada momento dourado
  for(const o of OUROS){const x=BX+BW*o/M.duracao,d=t-o,feito=d>=0,perto=!feito&&d>-2.5?.5+.5*Math.sin(t*14):0;
    if(feito&&d<1)luz(x,BY+BH/2,70*(1-d)+10,70*(1-d)+10,'#ffd84a',1-d);if(perto)luz(x,BY+BH/2,26,26,'#ffd84a',perto*.8);
    ret(x-3,BY-4,6,BH+8,'#07030a');ret(x-2,BY-3,4,BH+6,feito?'#fff3a6':'#ffc81e');
    const r=(feito?9:8)+perto*3+(feito&&d<.5?(1-d/.5)*12:0);estrela(x,BY-9,r+3,'#07030a');estrela(x,BY-9,r,feito?'#fff6c8':'#ffc81e')}
  const hx=BX+w;luz(hx,BY+BH/2,30,30,'#ffffff',.5+p.v*.3);ret(hx-6,BY-5,12,BH+10,'#07030a');ret(hx-4,BY-3,8,BH+6,'#fff');ret(hx-4,BY+BH-2,8,5,c[2]);
  let n=0,ul=null;for(const q of NOT)if(q.t<=t){n++;ul=q}
  if(t<2.5){const s=1+(1-suave(t/.25))*.6;g.globalAlpha=suave(t/.15)*suave((2.5-t)/.2);texto(T.intro[0],W/2,148,7,'#ffffff',s);texto(T.intro[1],W/2,210,8,T.destaque,s);g.globalAlpha=1;return}
  const d=ul?t-ul.t:9,pop=d<.16?1-d/.16:0;
  texto(n,W/2,146,11,go<1?'#ffd84a':d<.12?T.destaque:'#ffffff',1+pop*.16+(go<.4?(1-go/.4)*.12:0));texto(T.unidade,W/2,238,4,'#ffffff');
  if(go<1.35){const s=1+(1-suave(go/.14))*.45;g.globalAlpha=suave((1.35-go)/.25);texto(T.ouroTxt[OUROS.findIndex(o=>Math.abs(o-(t-go))<.01)%T.ouroTxt.length],W/2,292,7,'#ffd84a',s);g.globalAlpha=1}
  else{const m=Math.floor(n/25);if(m){const q=t-NOT[m*25-1].t;if(q<1.1){g.globalAlpha=suave((1.1-q)/.2);texto(T.elogios[(m-1)%T.elogios.length],W/2,290,6,T.destaque,1+(1-suave(q/.12))*.7);g.globalAlpha=1}}}}

NOT.sort((a,b)=>a.t-b.t);
const VIN=em(nova(W,H),()=>{const q=g.createRadialGradient(W/2,H*.52,H*.34,W/2,H*.52,H*.66);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,`rgba(0,0,8,${T.vinheta})`);g.fillStyle=q;g.fillRect(0,0,W,H)});
/* ---------- protagonista ---------- */
// T.protagonista(s) desenha o personagem gigante atrás do horizonte; T.protagonistaFrente(s), o que fica na frente do chão (mãos).
// s: t, bat (pulso), i (calmo 0..forte 1), e, go; mundo e cena atuais; muda = segundos desde a troca; vem = 0..1 troca chegando;
//    boca 0..1 (segue a voz isolada se disponível, senão legado); vocal (somente voz real); segura 0..1; solta = segundos desde que soltou; olhar -1..1 (lado do próximo botão);
//    gesto = nome do gesto do verso cantado agora (ou null), gk = 0..1 dele e gt = segundos desde o começo do verso;
//    pisca 0/1; pisa [esq,dir] 0..1; total 0..1 (quanto do vídeo passou); fim = segundos desde o último toque
const FIMN=Math.max(...NOT.map(n=>n.t+n.d),0);
// A curva vocal chega pronta da análise. Interpolar pelo tempo real do vídeo (não pelas notas).
const TEM_VOCAL=Array.isArray(M.canto)&&M.canto.length>0&&M.passo_canto>0;
function vocalEm(t){
  if(!TEM_VOCAL||t<0||t>=M.duracao)return 0;
  const x=t/M.passo_canto,i=Math.floor(x),a=M.canto[i]||0,b=M.canto[i+1]||0;
  return clamp(mix(a,b,x-i));
}

function atuacao(t,p,e,i,go,E){let segura=0,solta=9,a=0,b=0;for(const n of NOT){if(n.d>.35){segura=Math.max(segura,Math.min(suave((t-n.t+.1)/.14),suave((n.t+n.d+.06-t)/.12)));const q=t-n.t-n.d;if(q>=0)solta=Math.min(solta,q)}
    const q=n.t-t;if(q>-.04&&q<1.4&&!n.dupla){const w=Math.exp(-q*4);a+=(n.p?1:-1)*w;b+=w}}
  const V=VERSOS.find(v=>v.gesto&&t>v.a-.18&&t<v.b+.22);
  const d=Math.min(E[0].d,E[1].d),vocal=vocalEm(t);return {gesto:V?V.gesto:null,gk:V?Math.min(suave((t-V.a+.18)/.24),suave((V.b+.22-t)/.24)):0,gt:V?t-V.a:0,t,bat:p.v,nbat:p.n,e,i,go,mundo:MA,cena:IC,cenas:CENAS.length,muda:IC?t-CENAS[IC].t:9,vem:VEM,segura,solta,vocal,vozDisponivel:TEM_VOCAL,boca:TEM_VOCAL?vocal:Math.max(segura,Math.exp(-d*5)*(.45+.55*i)),olhar:b?a/b:0,pisca:mod(t,3.3)<.14?1:0,pisa:[E[0].press,E[1].press],total:clamp(t/M.duracao),fim:t-FIMN}}
const TC=VIVO?nova(W,HOR+120):null,camada=(fn,y=0)=>{em(TC,()=>{g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.clearRect(0,0,W,HOR+120);fn()});g.drawImage(TC,0,y)};
function fundo(t,p,e,i,go,at){if(!VIVO){T.ceu(t,p,e,i,go,vira(t));tingeCeu();return}
  const v=vira(t);camada(()=>{MU[MA].ceu(t,p,e,i,go,v);
    if(MA!==MB){const k=suave((VEM-.35)/.65),R=470*k;if(R>2){const pt=(r,o)=>Array.from({length:44},(_,n)=>{const a=n/44*TAU,q=r*(1+(rnd(n*3+2)-.5)*.16)+o;return [W/2+Math.cos(a)*q,HOR+Math.sin(a)*q]});poli(pt(R,7),MU[MB].onda||'#ffffff');
      g.save();g.beginPath();pt(R,0).forEach((a,n)=>n?g.lineTo(...a):g.moveTo(...a));g.clip();MU[MB].ceu(t,p,e,i,go,v);g.restore()}}});
  voo(t,p,go);camada(()=>T.protagonista(at))}   // no tema vivo, o que voa passa atrás do rosto
function desenhar(t){const p=pulso(t),e=energia(t),go=ouroDe(t),E=[estado(0,t),estado(1,t)],i=intensidade(t);poeCena(t);const at=VIVO?atuacao(t,p,e,i,go,E):null;
  if(typeof MARCA_POS==='object')MARCA_POS.botoes=VIVO?[156,2*(BY+BH)+34,'left',.3]:[110,306,'left',2.3];
  if(typeof POPUP_Y==='object')POPUP_Y.botoes=VIVO?850:650;   // o aviso de seguir fica abaixo do contador
  g=tg;g.setTransform(2,0,0,2,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.imageSmoothingEnabled=false;
  poeAto(t,go);fundo(t,p,e,i,go,at);desenhaSolo(t,p,e,go);
  // tremida da câmera (o fundo já cobre a tela toda)
  let tr=0;for(const q of E)if(q.d<.18)tr=Math.max(tr,(1-q.d/.18)*2.5);if(go<.5)tr=(1-go/.5)*(VIVO?6:9);
  const qd=Math.floor(t*30);if(tr>.3){const dx=Math.round((rnd(qd)-.5)*2*tr),dy=Math.round((rnd(qd+50)-.5)*2*tr);g.drawImage(tela,dx,dy,W,H);g.translate(dx,dy)}
  MU[MA].neblina(t,p,e,i);if(VIVO&&T.protagonistaFrente)camada(()=>T.protagonistaFrente(at));fogos(t,go);if(!VIVO)voo(t,p,go);cenario(t,p,e,go);if(go<1.7)ouroFundo(go);
  notas(t,p);impactoBaixo(t,E);apertadores(t,E);impactoAlto(t,E);
  g.setTransform(2,0,0,2,0,0);MU[MA].frente&&MU[MA].frente(t,p,e,i);g.drawImage(VIN,0,0);
  ouroFrente(t,go);placar(t,p,go)}
window.desenhar=desenhar;
window.quadro=t=>{desenhar(t);return tela.toDataURL('image/png').slice(22)};

/* ---------- capa (thumbnail) ---------- */
// info: {musica, banda, slogan}. "|" no nome da música força a quebra de linha.
const limpa=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase().replace(/’/g,"'").trim();
Object.assign(F,{'(':'02040808080402',')':'08040202020408','/':'01010204081010','+':'0004041F040400','#':'0A0A1F0A1F0A0A'});
const bitmap=(s,x,y,e,fn)=>[...s].forEach((ch,i)=>{const q=F[ch]||F[' '];for(let r=0;r<7;r++){const v=parseInt(q.substr(r*2,2),16);for(let n=0;n<5;n++)if(v&(16>>n))fn(x+(i*6+n)*e,y+r*e,r)}});
function letreiro(s,y,e,cores){const x=Math.round(W/2-(s.length*6-1)*e/2),o=Math.max(3,Math.round(e*.55)),f=Math.round(e*.7);
  bitmap(s,x,y,e,(a,b)=>ret(a-o,b-o,e+o*2,e+o*2+f,'#07030a'));
  bitmap(s,x,y,e,(a,b)=>ret(a,b+f,e,e,cores[3]));
  bitmap(s,x,y,e,(a,b,r)=>{ret(a,b,e,e,cores[r<3?0:r<5?1:2]);if(r===0)ret(a,b,e,Math.max(2,e/5|0),'#ffffff')})}
function etiqueta(s,y,e,fundo,cor){e=Math.max(2,Math.min(e,Math.floor(480/(s.length*6))));const w=(s.length*6-1)*e,x=Math.round(W/2-w/2),b=Math.round(e*1.8);
  ret(x-b-4,y-4,w+b*2+8,e*7+b*2+8,'#07030a');ret(x-b,y,w+b*2,e*7+b*2,fundo);ret(x-b,y,w+b*2,3,'rgba(255,255,255,.35)');
  bitmap(s,x,y+b,e,(a,c)=>ret(a+2,c+2,e,e,'#07030a'));bitmap(s,x,y+b,e,(a,c)=>ret(a,c,e,e,cor));return y+e*7+b*2}
function quebra(nome){if(nome.includes('|'))return nome.split('|').map(s=>s.trim()).filter(Boolean).slice(0,3);
  const p=nome.split(/\s+/),op=[[nome]];
  for(let i=1;i<p.length;i++){op.push([p.slice(0,i).join(' '),p.slice(i).join(' ')]);for(let j=i+1;j<p.length;j++)op.push([p.slice(0,i).join(' '),p.slice(i,j).join(' '),p.slice(j).join(' ')])}
  const nota=l=>{const n=Math.max(...l.map(s=>s.length));return Math.min(16,Math.floor(500/(n*6-1)),Math.floor(270/(l.length*9)))*100-l.length*10-n};
  return op.sort((a,b)=>nota(b)-nota(a))[0]}
// desenha o mascote do tema num quadro à parte e recorta no tamanho real dele
function recorteMascote(t){const c=nova(700,700);em(c,()=>{g.save();g.translate(350,560);
    if(T.mascote)T.mascote(t);else T.objeto(2,t,.6,0,1);g.restore()});
  const d=c.getContext('2d').getImageData(0,0,700,700).data;let x0=700,y0=700,x1=0,y1=0;
  for(let y=0;y<700;y++)for(let x=0;x<700;x++)if(d[(y*700+x)*4+3]>230){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
  return x1>x0?{c,x:x0,y:y0,w:x1-x0+1,h:y1-y0+1}:null}
function capa(info){
  // instante com a pista mais reta
  let t=3,m=9;for(let q=3;q<Math.max(4,M.duracao-3);q+=.1){const k=Math.abs(vira(q));if(k<m){m=k;t=q}}
  const p={v:.5,n:1},e=.9;
  g=tg;g.setTransform(2,0,0,2,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.imageSmoothingEnabled=false;
  TINTA=[1,1,1];NV=NV0;MA=MB=T.capaMundo||0;ZF=99;IC=0;VEM=0;(VIVO?MU[MA]:T).ceu(t,p,e,1,9,vira(t));desenhaSolo(t,p,e,9);T.neblina(t,p,e,1);cenario(t,p,e,9);notas(t,p);
  apertadores(t,[{press:0,sobe:0,d:99},{press:0,sobe:0,d:99}]);MU[MA].frente&&MU[MA].frente(t,p,e,1);g.drawImage(VIN,0,0);
  const q=g.createLinearGradient(0,0,0,600);q.addColorStop(0,`rgba(5,2,12,${VIVO?.35:.7})`);q.addColorStop(.7,`rgba(5,2,12,${VIVO?.25:.5})`);q.addColorStop(1,'rgba(5,2,12,0)');g.fillStyle=q;g.fillRect(0,0,W,600);
  // tudo que importa fica entre y=120 e y=840: é o que sobra no recorte 3:4 da grade do perfil
  const banda=limpa(info.banda),slogan=limpa(info.slogan),linhas=quebra(limpa(info.musica)||'UNTITLED');
  let y=132;if(banda)y=etiqueta(banda,y,5,'#17101f','#ffffff')+26;else y=170;
  const n=Math.max(...linhas.map(s=>s.length)),es=Math.max(3,Math.min(16,Math.floor(500/(n*6-1)),Math.floor(270/(linhas.length*9))));
  for(const s of linhas){letreiro(s,y,es,['#fff6dc',T.destaque,T.cores[0][0],T.cores[0][1]]);y+=es*9}
  if(slogan)y=etiqueta(slogan,y+8,4,T.cores[0][1],'#ffffff');
  const r=recorteMascote(t);
  if(r){const base=838,k=Math.min(430/r.w,Math.min(360,base-y-14)/r.h),w=r.w*k,h=r.h*k;
    luz(W/2,base-h/2,w*.8,h*.7,T.cores[0][0],.55);
    g.globalAlpha=.5;elipse(W/2,base,w*.46,22,'#000');g.globalAlpha=1;
    g.save();g.filter='brightness(0)';for(const [a,b] of [[-4,0],[4,0],[0,-4],[0,4]])g.drawImage(r.c,r.x,r.y,r.w,r.h,W/2-w/2+a,base-h+b,w,h);g.restore();
    g.drawImage(r.c,r.x,r.y,r.w,r.h,W/2-w/2,base-h,w,h)}
}
window.capaPng=info=>{capa(info);const c=nova(1080,1920),x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(tela,0,0,1080,1920);return c.toDataURL('image/png').slice(22)};
