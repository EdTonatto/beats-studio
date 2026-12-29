// Peças que qualquer tema pode usar. Cada tema fica no seu próprio arquivo nesta pasta.

/* ---------- peças compartilhadas ---------- */
// cadeia de montanhas/relevo que se repete sem emenda
const serra=(h,cu,base,amp,cores,rim,pontas=1)=>pintura(1080,h,3,(u,v,i,j)=>{const a=clamp(base+amp*((pontas?1-Math.abs(2*fbm(u,.3,cu,1,4)-1):fbm(u,.3,cu,1,3)*1.4)-.6)*2,.05,1),y=1-v;
  if(y>a)return;if(a-y<.035)return rgb(rim);return pal(cores,(1-(a-y)/a)*.55+fbm(u,v,40,8,3)*.5-.08,i,j)});
const nuvens=(h,cu,corte,cores,forca=1)=>pintura(1080,h,3,(u,v,i,j)=>{const n=fbm(u,v,cu,4,5)*(1-.75*Math.abs(v-.5)*2);if(n<corte)return;
  const k=clamp((n-corte)/.17),c=pal(cores,k*.75+(1-v)*.3,i,j);return [c[0],c[1],c[2],k*1.5<BAY[(i&3)+(j&3)*4]?0:255*forca]});
const ceuDe=(cores,rug=.12)=>pintura(W,HOR+24,3,(u,v,i,j)=>pal(cores,v*.98+(fbm(u,v,5,4,4)-.5)*rug*2,i,j));
function chama(x,y,w,h,t,k){for(const [q,c] of [[1,'#c2210c'],[.76,'#f4640f'],[.5,'#ffb01f'],[.26,'#fff3a6']]){const p=[],N=7;
  for(let i=0;i<=N;i++){const a=i/N,b=Math.sin(a*Math.PI);p.push([x+(a-.5)*w*q*1.15+Math.sin(t*9+k+i)*2*b,y-h*q*b*(i%2?.72+.3*Math.sin(t*13+i*2+k):1)*(.85+.2*Math.sin(t*7+k*3+i))])}poli(p,c)}}
const raio=(x,y0,y1,s,cor,lw)=>{const p=[];let q=x;for(let i=0;i<=9;i++){p.push([q,mix(y0,y1,i/9)]);q+=(rnd(s+i*7)-.5)*64}linha(p,cor,lw);const b=p[4];linha([b,[b[0]+40*(rnd(s)-.5)*3,b[1]+36],[b[0]+70*(rnd(s)-.5)*3,b[1]+70]],cor,lw*.6)};
const parafuso=(x,y,c='#64748b')=>{elipse(x,y,4,4,'#0f172a');elipse(x,y,2.6,2.6,c);ret(x-1,y-2,1,1,'#fff')};
const borda=u=>Math.abs(u*2-1)*LARG;

const TEMAS={};
