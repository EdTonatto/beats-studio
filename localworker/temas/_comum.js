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

/* ---------- kit do padrão cheio: peças para plateia, marcos, arco e voadores ---------- */
// Use no fim do tema: (()=>{const {E,cx,gente,...}=KIT;Object.assign(TEMAS.nome,{atos,plateia,marcos,arco,voadores})})();
const KIT={E:'#0a0714',
  // caixa com contorno; (x,y) = centro da base
  cx(x,y,w,h,c,lw=4){poli([[x-w/2,y],[x+w/2,y],[x+w/2,y-h],[x-w/2,y-h]],c,KIT.E,lw)},
  // linha com contorno
  li(p,c,lw=5,o=5){linha(p,KIT.E,lw+o);linha(p,c,lw)},
  olhos(x,y,d,r=4,c='#fff',a=0){for(const s of [-1,1]){elipse(x+s*d,y,r,a?r*1.15:r,c,KIT.E,0,2);elipse(x+s*d+1,y+1,r*.5,r*.55,KIT.E)}},
  boca(x,y,r,a,c='#7a1530'){if(a)elipse(x,y+1,r,r*.8,c,KIT.E,0,2);else{g.beginPath();g.arc(x,y-r*.3,r,.2,Math.PI-.2);g.strokeStyle=KIT.E;g.lineWidth=2.5;g.stroke()}},
  // pessoinha dançando: p pele, r roupa, c calça, k cor do cabelo, t penteado, h(y) enfeite na cabeça, m(x,y,s) objeto na mão, b(y) enfeite no corpo
  gente(a,o){const {E,li}=KIT,y=a?-4:0,{p='#e8b088',r='#ff4060',c='#28305a',k='#2a1820',t='curto'}=o;
    for(const s of [-1,1]){li([[s*8,-32+y],[s*(a?15:9),-5]],c,8);elipse(s*(a?18:11),-3,9,5,o.pe||'#fff',E,0,2.5)}
    if(t==='longo')poli([[-22,-84+y],[22,-84+y],[27,-42+y],[-27,-42+y]],k,E,3);
    if(o.s)poli([[-13,-54+y],[13,-54+y],[24,-24+y],[-24,-24+y]],r,E,3.5);poli([[-15,-28+y],[15,-28+y],[18,-58+y],[-18,-58+y]],r,E,3.5);o.b&&o.b(y);
    for(const s of [-1,1]){const m=a?[s*30,-92+y]:[s*(s>0?30:26),-40+y];li([[s*16,-54+y],[s*27,-62+y+(a?-4:12)],m],o.g||r,6);elipse(m[0],m[1],5.5,5.5,p,E,0,2.5);o.m&&o.m(m[0],m[1],s,a)}
    if(t==='black')elipse(0,-82+y,28,26,k,E,0,3);
    elipse(0,-76+y,20,19,p,E,0,3.5);
    if(t==='curto')poli([[-21,-78+y],[-18,-96+y],[0,-101+y],[18,-96+y],[21,-78+y],[8,-88+y],[-8,-88+y]],k,E,3);
    if(t==='longo')poli([[-22,-68+y],[-19,-94+y],[0,-101+y],[19,-94+y],[22,-68+y],[13,-88+y],[-6,-90+y]],k,E,3);
    if(t==='moicano')for(let i=0;i<4;i++)poli([[-10+i*6,-92+y],[-9+i*6,-114+y-(i%2)*6],[-1+i*6,-92+y]],k,E,2.5);
    if(t==='coque'){elipse(0,-101+y,9,8,k,E,0,3);poli([[-20,-80+y],[-16,-94+y],[16,-94+y],[20,-80+y],[0,-90+y]],k,E,3)}
    if(o.o){ret(-15,-81+y,30,8,E);ret(-13,-80+y,10,5,o.o);ret(3,-80+y,10,5,o.o)}else KIT.olhos(0,-76+y,8,3.6,'#fff',a);
    KIT.boca(0,-65+y,5,a);o.h&&o.h(y,a)},
  // bichinho em pé: c pelo, b barriga, r orelha ('gato','urso','coelho','cao','sapo'), v roupa
  bicho(a,o){const {E,li}=KIT,y=a?-5:0,{c='#e89a40',b='#ffe8d0',r='gato',v}=o;
    for(const s of [-1,1])elipse(s*(a?15:11),-4,10,6,c,E,0,3);if(o.cauda!==0)li([[14,-20],[30,-24],[a?36:32,a?-50:-40]],c,7);
    elipse(0,-32+y,20,25,v||c,E,0,3.5);if(!v)elipse(0,-28+y,12,16,b);
    for(const s of [-1,1]){const m=a?[s*30,-74+y]:[s*24,-26+y];li([[s*15,-44+y],m],v||c,8);elipse(m[0],m[1],6,6,c,E,0,2.5);o.m&&o.m(m[0],m[1],s,a)}
    for(const s of [-1,1]){if(r==='gato')poli([[s*8,-88+y],[s*25,-104+y],[s*25,-76+y]],c,E,3);else if(r==='urso')elipse(s*19,-90+y,9,9,c,E,0,3);else if(r==='coelho')elipse(s*10,-110+y,7,20,c,E,s*(a?.35:.12),3);else if(r==='cao')elipse(s*25,-70+y+(a?-8:0),8,16,o.o||b,E,s*(a?-.9:-.2),3);else if(r==='sapo')elipse(s*14,-93+y,10,10,c,E,0,3)}
    if(r==='sapo'){elipse(0,-72+y,31,19,c,E,0,3.5);elipse(0,-61+y,20,7,b)}else{elipse(0,-73+y,26,22,c,E,0,3.5);elipse(0,-64+y,12,9,b)}
    if(r==='sapo')KIT.olhos(0,-94+y,14,6,'#fff',a);else KIT.olhos(0,-77+y,10,4.6,'#fff',a);if(r!=='sapo')elipse(0,-69+y,3.5,2.5,E);KIT.boca(0,-61+y,r==='sapo'?10:5,a);o.h&&o.h(y,a)},
  // prédio com janelas que piscam na batida
  predio(a,w,h,cor,esc,jan,sem,o={}){const {E}=KIT;poli([[-w/2,0],[w/2,0],[w/2,-h],[-w/2,-h]],cor,E,5);ret(w/2-w*.22,-h+3,w*.22-3,h-3,esc);
    const dx=o.dx||26,dy=o.dy||32;for(let y=-h+(o.topo||18);y<-34;y+=dy)for(let x=-w/2+12;x<w/2-14;x+=dx){const q=h2((x+300)|0,(y+900+sem*77)|0),on=q>.42&&(q*7%1>.35||a);ret(x-1,y-1,dx*.5+2,dy*.5+2,E);ret(x,y,dx*.5,dy*.5,on?(q>.75?jan[1]:jan[0]):esc)}},
  // fileira de lâmpadas que correm
  lampadas(pts,a,cs,r=6){pts.forEach(([x,y],i)=>{elipse(x,y,r,r,(i+a)%2?cs[i%cs.length]:'#3a2a30',KIT.E,0,2);if((i+a)%2)luz(x,y,r*3.4,r*3.4,cs[i%cs.length],.55)})},
  // portal: col(s) desenha uma coluna com a base em 0,0; viga() desenha a peça de cima com o centro em 0,0
  portal(alt,col,viga,larg=332){for(const s of [-1,1]){g.save();g.translate(s*larg,0);col(s);g.restore()}g.save();g.translate(0,-alt);viga();g.restore()},
  // asas abertas (a=0) ou batendo (a=1), para voadores
  asas(a,k,c,c2){for(const s of [-1,1]){g.save();g.scale(s*k,k*(a?-.55:1));poli([[4,2],[20,-26],[50,-36],[44,-20],[56,-14],[42,-4],[46,6],[24,8]],c,KIT.E,3.5/k);linha([[12,-2],[38,-22]],c2||'#ffffff',2.5);g.restore()}}};

const TEMAS={};
