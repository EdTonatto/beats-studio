/* ================= PERDIDO: labirinto ao anoitecer sob uma bússola gigante; nos momentos dourados o norte aparece e o caminho acende ================= */
TEMAS.perdido={
  nevoa:'#1d1a3a',nevoaMax:.74,amb:1,vinheta:.55,
  cores:[['#ff4f81','#80143f','#ffd0dd'],['#2fe0c4','#06665c','#d4fff6']],destaque:'#ff9cc0',barra:'#b9a6ff',
  intro:['FIND YOUR','WAY'],unidade:'STEPS',elogios:['FOUND IT!','ON TRACK!','KEEP ON!','THIS WAY!','NICE PATH!'],ouroTxt:['FOUND!','TRUE NORTH','WAY OUT!'],
  // ícones: seta torta para um lado e espiral de labirinto
  icones:[()=>{const E='#2a0716';poli([[0,-38],[34,-2],[15,-2],[15,34],[-15,34],[-15,-2],[-34,-2]],'#fff',E,4);linha([[-6,8],[6,16],[-6,24]],'#ff4f81',4)},
    ()=>{const p=[];for(let i=0;i<=60;i++){const a=i/60*TAU*2.4,r=4+i*.56;p.push([Math.cos(a)*r,Math.sin(a)*r])}linha(p,'#032b27',14);linha(p,'#fff',7);elipse(0,0,5,5,'#fff')}],
  texBotao:(u,v)=>(fbm((u+1)/2,(v+1)/2,6,6,3)-.5)*.8+(Math.abs(Math.hypot(u,v)-.62)<.04?.35:0),
  // pista: caminho de lajes rachadas com setas pintadas apontando para todo lado; borda: corda de luzinhas
  pistaPx(u,v,x,y){const a=borda(u);
    if(a>236&&a<276){if(a<241||a>271)return pal(['#141228','#3a3560','#6f68a0'],(v*80)%1<.5?.8:.35,x,y);
      const q=(v*64)%1,d=Math.hypot((a-256)/15,(q-.5)*2.4);if(d<.55)return (Math.floor(v*64)%2?[255,79,129]:[47,224,196]).concat(150);
      return pal(['#0c0a1a','#161329','#221e3c'],fbm(u,v,30,80,3),x,y)}
    if(a>=276)return pal(['#08070f','#0f0d1c','#19162c'],fbm(u,v,20,150,3),x,y);
    const [d,id]=pedras(u,v,7,56);if(d<.05)return [9,8,18,0];
    const n=fbm(u,v,36,210,3)*.8+h2(id,5)*.34;
    return pal(['#0f0d1d','#17142a','#201c38','#2c2748'],n*1.3-.3,x,y)},
  pistaCor(rep){for(let i=0;i<22;i++)rep(i*TH/22+rnd(i)*60,()=>{g.save();g.translate(130+rnd(i+3)*250,0);g.rotate((rnd(i+9)-.5)*3);
    g.globalAlpha=.3;poli([[0,-30],[20,-6],[7,-6],[7,28],[-7,28],[-7,-6],[-20,-6]],'#d9d2ff');g.restore()})},
  // chão: cerca-viva vista de cima, em corredores de labirinto
  chaoPx(u,v,x,y){const cu=12,cv=96,i=Math.floor(u*cu),j=Math.floor(v*cv),fu=(u*cu)%1,fv=(v*cv)%1,
      muro=h2(i,j)<.5?fu<.34:fv<.34;
    const n=fbm(u,v,90,720,2);
    if(muro)return pal(['#0a2228','#12343a','#1c4a4a','#2b6459'],n*1.7-.35+(fu<.1||fv<.1?.2:0),x,y).concat(h2(x>>1,y>>1)>.993?200:0);
    return pal(['#0c0a18','#141128','#1e1a36'],fbm(u,v,20,150,3)*1.4-.2,x,y)},
  prepara(){this.ceuA=ceuDe(['#080617','#130f30','#26184a','#452461','#733573','#b0567a'],.13);this.ceuB=ceuDe(['#0b1a2e','#123c56','#1d6d78','#4aa694','#a6d6a8','#ffedb0'],.13);
    this.n1=nuvens(150,5,.45,['#1c1440','#38245c','#603470'],.85);this.n2=nuvens(90,8,.47,['#33285a','#5c4478','#96608a'],.8);
    // muros do labirinto ao longe, em duas alturas
    const muros=(h,cu,base,cores,sem)=>pintura(1080,h,3,(u,v,i,j)=>{const q=Math.floor(u*cu),a=base*(.55+h2(q,sem)*.45),f=(u*cu)%1,y=1-v;
      if(y>a||(f>.86&&y>a*.45))return;if(a-y<.06)return rgb(cores[2]);return pal(cores.slice(0,2),fbm(u,v,150,14,2)*1.8-.5,i,j)});
    this.longe=muros(120,34,.9,['#1d1540','#2c1f56','#6a4a8e'],3);this.perto=muros(80,22,.85,['#08161d','#0f2a30','#2b6459'],11);
    const S=this.s={},E='#0a0816';
    S.porta=sprite(130,200,65,196,()=>{poli([[-50,0],[-50,-150],[-26,-182],[26,-182],[50,-150],[50,0]],'#4a3a78',E,5);
      poli([[-36,0],[-36,-144],[-18,-166],[18,-166],[36,-144],[36,0]],'#0c0a1c',E,4);poli([[-36,0],[-36,-144],[-18,-166],[-2,-154],[-2,-10]],'#c2456e',E,4);
      elipse(-9,-78,4,4,'#ffe9a8',E,0,2);for(const y of [-130,-50])linha([[-31,y],[-8,y+2]],'#7d2547',4)},{grao:.25,vol:.35});
    S.mala=sprite(120,120,60,112,()=>{for(const s of [-1,1]){linha([[s*20,-26],[s*24,-8]],E,11);elipse(s*27,-5,13,7,'#2a2348',E,0,3)}
      linha([[-18,-84],[-18,-102],[18,-102],[18,-84]],'#2a2348',8);poli([[-44,-86],[44,-86],[46,-24],[-46,-24]],'#c2456e',E,5);
      for(const x of [-26,26]){ret(x-5,-86,10,62,'#ffb3c9')}for(const s of [-1,1]){elipse(s*11,-60,7,9,'#fff',E,0,2);elipse(s*11,-58,3.5,4,E)}
      g.beginPath();g.arc(0,-45,8,.2,Math.PI-.2);g.strokeStyle=E;g.lineWidth=3;g.stroke();poli([[14,-42],[34,-48],[38,-30],[18,-26]],'#2fe0c4',E,2.5)},{grao:.2,vol:.35});},
  seta(x,y,ang,len,cor){g.save();g.translate(x,y);g.rotate(ang);poli([[-len/2,-13],[len/2-14,-13],[len/2+10,0],[len/2-14,13],[-len/2,13]],cor,'#0a0816',4);linha([[-len/2+10,0],[len/2-18,0]],'#0a0816',3);g.restore()},
  // a lua é uma bússola: a agulha roda perdida e trava no norte nos momentos dourados
  bussola(t,p,e,go,x,y,R){const E='#0a0816',achou=go<1.8;
    luz(x,y,R*2.4,R*2.2,achou?'#ffe9a8':'#b9a6ff',.3+p.v*.25*e);
    elipse(x,y,R+9,R+9,'#3a2d66',E,0,4);elipse(x,y,R,R,achou?'#fff1c4':'#cfc6f2',E,0,3);elipse(x-R*.2,y-R*.22,R*.72,R*.7,achou?'#fff9e2':'#e6dfff');
    for(let i=0;i<16;i++){const a=i/16*TAU,r0=R*(i%4?.84:.74);linha([[x+Math.cos(a)*r0,y+Math.sin(a)*r0],[x+Math.cos(a)*R*.92,y+Math.sin(a)*R*.92]],'#4a3a78',i%4?2:4)}
    texto('N',x,y-R*.72,3,achou?'#ff4f81':'#4a3a78');
    const roda=Math.sin(t*1.7)*2.2+Math.sin(t*.53)*3,k=achou?suave(clamp(go/.25))*(1-suave((go-1.3)/.5)):0,a=roda*(1-k)+Math.sin(go*22)*Math.exp(-go*5)*.5*k;
    g.save();g.translate(x,y);g.rotate(a);poli([[0,-R*.56],[13,0],[-13,0]],'#ff4f81',E,3);poli([[0,R*.56],[13,0],[-13,0]],'#2fe0c4',E,3);g.restore();elipse(x,y,8,8,'#ffe9a8',E,0,3)},
  ceu(t,p,e,i,go,v){const sx=-v*34,cor=Math.max(i*.5,go<2?1-go/2:0);g.drawImage(this.ceuA,0,0);g.globalAlpha=clamp(cor);g.drawImage(this.ceuB,0,0);g.globalAlpha=1;
    for(let k=0;k<34;k++){const a=.35+.65*Math.abs(Math.sin(t*1.2+k*2));g.globalAlpha=a*(1-cor*.7);brilho(mod(rnd(k)*W+sx*.2,W),rnd(k+5)*170+8,2+rnd(k+9)*3,'#e6dfff')}g.globalAlpha=1;
    g.globalAlpha=.8;rola(this.n1,t*5+sx*.5,4);g.globalAlpha=1;
    this.bussola(t,p,e,go,W/2+sx*.45,142,66);
    rola(this.n2,-t*8+sx,HOR-128);rola(this.longe,sx*.6,HOR-112);
    // aviões de papel sem rumo
    for(let k=0;k<4;k++){const x=mod(rnd(k+20)*W+t*(k%2?34:-28)+sx,W+80)-40,y=80+rnd(k+30)*120+Math.sin(t*1.4+k*3)*18,s=k%2?1:-1;
      poli([[x+s*17,y],[x-s*14,y-9],[x-s*6,y+1]],'#f4f0ff','#0a0816',2);poli([[x+s*17,y],[x-s*6,y+1],[x-s*10,y+9]],'#b9a6ff','#0a0816',2)}
    rola(this.perto,sx,HOR-62);
    if(go<1.5){const k=1-go/1.5;soma(k*.55,()=>poli([[W/2+sx-16,0],[W/2+sx+16,0],[W/2+sx+70,HOR+20],[W/2+sx-70,HOR+20]],'#ffe9a8'))}},
  neblina(t,p,e,i){const q=g.createLinearGradient(0,HOR-20,0,HOR+72);q.addColorStop(0,'rgba(120,90,170,0)');q.addColorStop(.3,`rgba(${mix(120,190,i)|0},${mix(96,110,i)|0},${mix(180,160,i)|0},${.5+p.v*.15*e})`);q.addColorStop(1,'rgba(29,26,58,0)');g.fillStyle=q;g.fillRect(-12,HOR-20,W+24,92)},
  // poste de placas, cada uma apontando para um lado
  placas(t,v,k,go){const E='#0a0816';linha([[0,0],[0,-170]],E,14);linha([[0,0],[0,-170]],'#6b5a9e',7);
    [['#ff4f81',-152],['#ffe9a8',-118],['#2fe0c4',-84]].forEach(([c,y],n)=>{const a=go<1.5?-Math.PI/2+(n-1)*.12:(rnd(k*3+n)<.5?Math.PI:0)+Math.sin(t*2+n+k)*.12+v*.1*(n-1);this.seta(go<1.5?(n-1)*30:(Math.cos(a)*14),y,a,76,c)});
    elipse(0,-176,9,9,'#ffe9a8',E,0,3);luz(0,-176,34,34,'#ffe9a8',.3+v*.3)},
  relogio(t,v,k){const E='#0a0816',y=-118+Math.sin(t*1.6+k)*12;g.save();g.translate(0,y);g.rotate(Math.sin(t+k)*.18);
    elipse(0,0,46,46,'#8a6fd0',E,0,5);elipse(0,0,36,36,'#f4f0ff',E,0,3);for(let i=0;i<12;i++){const a=i/12*TAU;ret(Math.cos(a)*29-2,Math.sin(a)*29-2,4,4,'#4a3a78')}
    for(const [w,len] of [[-3.1,27],[-.4,19]]){const a=t*w+k;linha([[0,0],[Math.cos(a)*len,Math.sin(a)*len]],E,5)}elipse(0,0,4,4,'#ff4f81');g.restore();luz(0,y,66,66,'#b9a6ff',.2+v*.25)},
  // foto rasgada flutuando
  foto(t,v,k){const E='#0a0816',y=-110+Math.sin(t*1.3+k*2)*14;g.save();g.translate(0,y);g.rotate(Math.sin(t*.9+k)*.22);
    for(const s of [-1,1]){g.save();g.translate(s*(5+v*7),s*2);g.rotate(s*.05);
      poli(s<0?[[-40,-48],[-4,-48],[4,-22],[-8,0],[5,24],[-3,48],[-40,48]]:[[-4,-48],[40,-48],[40,48],[-3,48],[5,24],[-8,0],[4,-22]],'#f4f0ff',E,3.5);
      g.save();g.beginPath();g.rect(s<0?-33:6,-41,27,66);g.clip();ret(-33,-41,66,66,mod(k,2)?'#2fe0c4':'#ff4f81');elipse(14*s,26,32,26,'#452461');elipse(12*s,-16,10,10,'#ffe9a8');g.restore();g.restore()}
    g.restore();luz(0,y,60,70,'#f4f0ff',v*.2)},
  lampiao(x,y,r,v,semLuz){const E='#0a0816';if(!semLuz)luz(x,y,r*3.2,r*3.2,'#ffd27a',.35+v*.45);poli([[x-r*.8,y-r],[x+r*.8,y-r],[x+r,y+r],[x-r,y+r]],'#ffcf6a',E,4);
    ret(x-r*1.05,y-r*1.45,r*2.1,r*.5,'#3a2d66');ret(x-r*1.1,y+r*.9,r*2.2,r*.4,'#3a2d66');linha([[x,y-r],[x,y+r]],'#a35a2a',3)},
  // viajante com cabeça de lampião e capa de chuva, procurando a saída
  viajante(t,v,k,go){const E='#0a0816',achou=go<1.8,b=Math.floor(t*M.bpm/60+k)%2?1:-1,x=b*v*7,q=v*9,capa=mod(k,2)?'#2fe0c4':'#ff4f81';
    for(const s of [-1,1]){linha([[s*13,-46],[s*(18+q*.6),-10]],E,17);linha([[s*13,-46],[s*(18+q*.6),-10]],'#3a3560',10);elipse(s*(21+q*.6),-6,15,8,'#1d1830',E,0,3)}
    poli([[x-38,-38+q*.4],[x+38,-38+q*.4],[x+20,-108+q],[x-20,-108+q]],capa,E,5);linha([[x,-104+q],[x,-42+q]],E,3);for(let i=0;i<3;i++)elipse(x+8,-90+i*17+q,3.5,3.5,'#ffe9a8',E,0,1.5);
    for(const s of [-1,1]){const up=achou||b===s,m=[x+s*52,(up?-128:-62)+q];linha([[x+s*20,-98+q],m],E,15);linha([[x+s*20,-98+q],m],capa,8);elipse(m[0],m[1],8,8,'#e6dfff',E,0,3)}
    this.lampiao(x,-136+q*1.4,24,v);const olha=Math.sin(t*1.8+k)*6;for(const s of [-1,1])elipse(x+olha+s*9,-138+q*1.4,4,achou?2:6,E)},
  nObjetos:6,
  objeto(tp,t,v,k,lado,go){if(tp===0)this.viajante(t,v,k,go);else if(tp===1)this.placas(t,v,k,go);
    else if(tp===2){poe(this.s.porta,0,0,1.05);luz(-14,-80,40,70,go<1.8?'#ffe9a8':'#ff4f81',.2+v*.3+(go<1.8?.4:0))}
    else if(tp===3){poe(this.s.mala,v*8*(k%2?1:-1),-v*14,1.1,Math.sin(t*M.bpm/60*Math.PI+k)*.13)}
    else if(tp===4)this.foto(t,v,k);else this.relogio(t,v,k)},
  // postes: lampiões baixos com uma setinha
  poste(t,v,k,lado,go){const E='#0a0816';linha([[0,0],[0,-30]],E,8);linha([[0,0],[0,-30]],'#6b5a9e',4);this.lampiao(0,-40,9,v);
    this.seta(0,-64,go<1.5?-Math.PI/2:(mod(k,2)?0:Math.PI),24,go<1.5?'#ffe9a8':mod(k,2)?'#2fe0c4':'#ff4f81')},
  // estilhaços: pedaços de mapa e setinhas
  particula(x,y,d,vida,i,c,r){const z=(7+r*10)*vida+3;g.save();g.translate(x,y);g.rotate(d*8*(r-.5)*3+i);
    if(i%2){poli([[-z,-z*.7],[z*.9,-z],[z*.6,z*.7],[-z*.8,z*.9]],i%4===1?'#f4f0ff':c[0],'#0a0816',2);linha([[-z*.6,0],[z*.5,-z*.2]],'#4a3a78',1.5)}
    else poli([[0,-z*1.5],[z,0],[z*.35,0],[z*.35,z],[-z*.35,z],[-z*.35,0],[-z,0]],i%4?c[2]:'#ffe9a8','#0a0816',2);g.restore()},
  frente(t,p,e,i){for(let k=0;k<14;k++){const x=(k%2?W-44:44)+Math.sin(t*(.5+rnd(k))+k)*36,y=H-mod(t*(14+rnd(k+4)*24)+rnd(k+8)*H,H*.8),a=.4+.5*Math.abs(Math.sin(t*3+k));
    luz(x,y,16,16,'#ffd27a',a*.6);elipse(x,y,2.5,2.5,'#fff3c4')}},
  mascote(t){const E='#0a0816';
    for(const s of [-1,1]){linha([[s*20,-66],[s*30,-16]],E,25);linha([[s*20,-66],[s*30,-16]],'#3a3560',16);elipse(s*36,-9,24,13,'#1d1830',E,0,4)}
    // capa de chuva com bolsos e mochila
    ret(-62,-168,124,74,'#8a4a2a');poli([[-62,-168],[62,-168],[62,-94],[-62,-94]],null,E,5);
    poli([[-64,-50],[64,-50],[34,-176],[-34,-176]],'#ff4f81',E,6);poli([[0,-50],[64,-50],[34,-176],[0,-176]],'#d23766',E,5);
    for(const s of [-1,1])poli([[s*18,-92],[s*46,-92],[s*50,-68],[s*20,-68]],'#ffb3c9',E,3);for(let i=0;i<4;i++)elipse(9,-156+i*26,5,5,'#ffe9a8',E,0,2);
    // mapa aberto na mão esquerda, bússola na direita
    linha([[-30,-162],[-78,-126]],E,23);linha([[-30,-162],[-78,-126]],'#ff4f81',14);
    g.save();g.translate(-92,-132);g.rotate(-.2);poli([[-40,-34],[-13,-26],[13,-36],[40,-28],[40,32],[13,24],[-13,34],[-40,26]],'#f4f0ff',E,4);
    for(const x of [-13,13])linha([[x,-28],[x,28]],'#b9a6ff',2);linha([[-30,16],[-18,-4],[0,8],[10,-16],[28,-8]],'#ff4f81',4);linha([[22,-20],[34,-4]],E,4);linha([[34,-20],[22,-4]],E,4);g.restore();
    linha([[30,-162],[76,-178],[94,-214]],E,23);linha([[30,-162],[76,-178],[94,-214]],'#d23766',14);
    elipse(96,-232,26,26,'#3a2d66',E,0,4);elipse(96,-232,19,19,'#f4f0ff',E,0,2);poli([[108,-244],[100,-228],[92,-236]],'#ff4f81',E,2);poli([[84,-220],[92,-236],[100,-228]],'#2fe0c4',E,2);
    for(const x of [-84,-98])elipse(x,-112,9,9,'#e6dfff',E,0,3);elipse(88,-212,10,10,'#e6dfff',E,0,3);
    // cabeça de lampião com cachecol
    this.lampiao(0,-226,42,.5,true);for(const s of [-1,1]){elipse(s*16,-230,9,12,E);elipse(s*16+3,-234,3,4,'#fff')}
    g.beginPath();g.arc(0,-212,10,.2,Math.PI-.2);g.strokeStyle=E;g.lineWidth=4;g.stroke();
    poli([[-44,-186],[44,-186],[36,-164],[-36,-164]],'#2fe0c4',E,4);poli([[20,-170],[44,-168],[58,-118],[36,-112]],'#2fe0c4',E,4);linha([[38,-124],[54,-130]],'#06665c',4)},
  // quem aperta: bota de trilha do viajante, deixando pegadas de luz
  apertador(cor,a){return sprite(230,370,115,300,()=>{const E='#0a0816',[c,esc_,cl]=cor;
    luz(0,-100,112,170,c,a?.7:.45);
    // perna e calça
    poli([[-46,84],[-36,-6],[36,-6],[46,84]],'#3a3560',E,6);linha([[0,6],[0,80]],'#262244',5);poli([[-44,20],[44,20],[46,40],[-46,40]],'#4a4478',E,4);
    // solado visto de cima, bico para cima
    g.beginPath();g.moveTo(-42,-2);g.bezierCurveTo(-66,-60,-70,-224,0,-226);g.bezierCurveTo(70,-224,66,-60,42,-2);g.closePath();g.fillStyle='#2a2344';g.fill();g.strokeStyle=E;g.lineWidth=6;g.stroke();
    // couro
    g.beginPath();g.moveTo(-35,-6);g.bezierCurveTo(-54,-62,-60,-210,0,-213);g.bezierCurveTo(60,-210,54,-62,35,-6);g.closePath();g.fillStyle=c;g.fill();g.strokeStyle=E;g.lineWidth=4;g.stroke();
    // biqueira
    g.beginPath();g.moveTo(-47,-160);g.bezierCurveTo(-44,-228,44,-228,47,-160);g.quadraticCurveTo(0,-140,-47,-160);g.closePath();g.fillStyle=cl;g.fill();g.stroke();
    // lingueta e cadarços
    poli([[-19,-146],[19,-146],[23,-42],[-23,-42]],esc_,E,4);
    for(let i=0;i<4;i++){const y=-134+i*26;linha([[-25,y],[25,y+16]],'#fff',6);linha([[25,y],[-25,y+16]],'#fff',6);for(const s of [-1,1])elipse(s*28,y,5,5,'#ffe9a8',E,0,2)}
    linha([[0,-42],[-30,-24],[-38,-40],[-4,-44],[36,-22],[30,-44],[2,-42]],'#fff',5);
    elipse(0,-20,34,13,esc_,E,0,4);
    for(const s of [-1,1])for(let i=0;i<5;i++)ret(s*(54-(i===4?10:0))-5,-186+i*34,10,14,'#1d1830');
    if(a)for(const s of [-1,1]){luz(s*66,-40,36,30,cl,.9);for(let i=0;i<3;i++)brilho(s*(72+i*9),-30-i*22,8-i*2,cl)}},{grao:.14,vol:.32})}
};

/* ---------- padrão cheio: viajantes, faróis, balões, torres de cerca-viva e portal da estação ---------- */
(()=>{const {E,cx,li,gente,bicho,olhos,boca,portal,predio,lampadas}=KIT,C=['#ff4f81','#2fe0c4','#ffc84a'],F='#2f7a62',FE='#1c4a4a';
  const cerca=(x,y,w,h)=>{poli([[x-w/2,y],[x+w/2,y],[x+w/2,y-h],[x-w/2,y-h]],F,E,5);for(let i=0;i<w*h/420;i++){const q=x-w/2+8+rnd(i+w)*(w-16),z=y-8-rnd(i*3+h)*(h-16);elipse(q,z,7,5,i%3?FE:'#58b088',null,i)}};
  Object.assign(TEMAS.perdido,{atos:[['#ff9a40',.65],['#20c0b0',.5],['#ff70a0',.5],['#5a8aff',.5]],giro:1.45,
  plateia:[
    // andarilho com mochila
    {w:105,h:130,d(a,c){cx(-22,-22,26,40,'#8a4a2a',3.5);gente(a,{r:C[c],c:'#3a3560',k:['#6a3a20','#e8c860','#1a1420'][c],p:['#f0c0a0','#c08a60','#7a4a34'][c],h:y=>{elipse(0,-92+y,28,7,'#c89058',E,0,3);poli([[-15,-93+y],[15,-93+y],[12,-108+y],[-12,-108+y]],'#c89058',E,3)}})}},
    // guarda-chuva dançante
    {w:120,h:150,d(a,c){gente(a,{r:C[(c+1)%3],s:1,t:'coque',k:'#3a2030',m:(x,y,s,q)=>{if(s<0||!q)return;li([[x,y],[x,y-34]],'#5a3a2a',3.5);g.beginPath();g.arc(x-6,y-26,34,Math.PI,0);g.closePath();g.fillStyle=C[c];g.fill();g.strokeStyle=E;g.lineWidth=3.5;g.stroke();for(const d of [-12,10])linha([[x-6,y-59],[x-6+d,y-27]],'#fff',2)}})}},
    // mala com perninhas
    {w:95,h:105,d(a,c){for(const s of [-1,1]){li([[s*14,-22],[s*(a?22:15),-4]],'#3a3560',6);li([[s*30,-44],[s*42,a?-72:-28]],'#3a3560',5)}linha([[-13,-76],[-13,-92],[13,-92],[13,-76]],E,7);cx(0,-18,62,58,C[c]);for(const x of [-20,20])ret(x-4,-74,8,54,'#8a4a2a');olhos(0,-52,9,6,'#fff',a);boca(0,-34,6,a)}},
    // coelho com relógio
    {w:100,h:150,d(a,c){bicho(a,{c:['#f4f0ff','#c0a0e0','#e8c8a0'][c],b:'#fff',r:'coelho',cauda:0,v:C[c],m:(x,y,s,q)=>{if(s>0){elipse(x+2,y-10,13,13,'#ffc84a',E,0,3);elipse(x+2,y-10,8,8,'#fff',E,0,2);linha([[x+2,y-10],[x+2+(q?5:-4),y-14]],E,2.5)}}})}},
    // moita podada em espiral
    {w:80,h:130,fixo:1,d(a,c){cx(0,0,34,24,'#a85a3a',3.5);li([[0,-22],[0,-40]],'#6a4a30',6);for(const [y,r] of [[-46,26],[-72,20],[-94,14],[-110,8]]){elipse(0,y,r,r*.68,F,E,0,3.5);elipse(-r*.3,y-r*.2,r*.4,r*.2,'#58b088')}for(let i=0;i<4;i++)elipse(-14+i*9,-44-i*19,4,4,C[(i+a+c)%3],E,0,1.5)}},
    // placa confusa
    {w:115,h:130,fixo:1,d(a,c){li([[0,0],[0,-112]],'#8a6a9e',7);[[-94,a?1:-1,0],[-66,a?-1:1,1],[-38,a?1:-1,2]].forEach(([y,s,i])=>poli([[-s*30,y-10],[s*26,y-10],[s*44,y],[s*26,y+10],[-s*30,y+10]],C[(i+c)%3],E,3.5))}}],
  marcos:[
    // farol
    {w:260,h:430,luz:'#ffe9a8',d(a,c){soma(.5,()=>{for(const s of [-1,1])poli([[0,-352],[s*130,-352-(a?64:20)],[s*130,-352+(a?6:44)]],'#ffe9a8')});poli([[-56,0],[56,0],[34,-310],[-34,-310]],'#f4f0ff',E,7);for(let i=0;i<3;i++){const y=-40-i*100,w=54-i*7;poli([[-w,y],[w,y],[w-4,y-48],[-w+4,y-48]],C[c?1:0],E,4)}cx(0,-310,92,16,'#3a2d66',5);cx(0,-326,54,48,'#ffe9a8',5);linha([[0,-326],[0,-374]],E,4);poli([[-40,-374],[40,-374],[0,-420]],C[c?1:0],E,6);g.beginPath();g.moveTo(-15,0);g.lineTo(-15,-28);g.arc(0,-28,15,Math.PI,0);g.lineTo(15,0);g.closePath();g.fillStyle='#4a2a3a';g.fill()}},
    // torre de cerca-viva com escadas para lugar nenhum
    {w:290,h:380,luz:'#2fe0c4',d(a,c){cerca(0,0,240,110);cerca(-34,-110,150,100);cerca(20,-210,96,90);for(let i=0;i<6;i++)cx(60+i*11,-110-i*0+0-0,12,14+i*14,'#d8c8e8',3);g.beginPath();g.moveTo(-70,0);g.lineTo(-70,-44);g.arc(-44,-44,26,Math.PI,0);g.lineTo(-18,0);g.closePath();g.fillStyle=a?'#ffe9a8':'#c89a60';g.fill();g.strokeStyle=E;g.lineWidth=5;g.stroke();cx(20,-300,14,50,'#8a6a9e',4);poli([[26,-350],[86,-338],[26,-318]],C[c],E,4);lampadas([[-104,-114],[-54,-114],[96,-114],[-20,-214],[60,-214]],a,C,7)}},
    // balão ancorado
    {w:240,h:430,luz:'#ff4f81',d(a,c){const y=a?-10:0;for(const s of [-1,1])linha([[s*28,-140+y],[s*56,0]],'#c8b8e0',3);cx(0,-96+y,66,48,'#a86a3a',5);for(let i=0;i<3;i++)linha([[-30,-108-i*12+y],[30,-108-i*12+y]],'#6a3a1c',3);for(const s of [-1,1])linha([[s*30,-144+y],[s*54,-210+y]],E,4);elipse(0,-300+y,104,108,C[c],E,0,7);for(const [w,k] of [[70,(c+1)%3],[30,(c+2)%3]])elipse(0,-300+y,w,107,C[k],E,0,5);poli([[-46,-206+y],[46,-206+y],[26,-186+y],[-26,-186+y]],'#3a2d66',E,5);chama(0,-150+y,22,30+a*12,a,1);elipse(-52,-340+y,14,28,'rgba(255,255,255,.5)',null,.4)}}],
  arco:{w:820,h:780,luz:'#ffc84a',d(a){portal(640,s=>{cerca(0,0,96,600);cx(0,0,112,34,'#5a4a8a',6);for(let i=0;i<5;i++)elipse(s*((i%2)*40-20),-80-i*110,13,13,C[(i+a)%3],E,0,4);cx(0,-600,76,14,'#5a4a8a',5);elipse(0,-652,40,40,F,E,0,6);elipse(-10,-664,16,12,'#58b088')},
    ()=>{poli([[-350,-60],[350,-60],[350,10],[-350,10]],F,E,8);for(let i=0;i<46;i++)elipse(-336+i*15,-50+rnd(i)*50,9,6,i%3?FE:'#58b088',null,i);poli([[-150,-60],[150,-60],[0,-128]],F,E,7);elipse(0,-24,70,70,'#3a2d66',E,0,8);elipse(0,-24,56,56,'#fff6dc',E,0,5);for(let i=0;i<12;i++){const q=i/12*TAU;ret(Math.cos(q)*45-4,-24+Math.sin(q)*45-4,8,8,'#4a3a78')}linha([[0,-24],[a?26:-26,-50]],E,8);linha([[0,-24],[0,8]],C[0],7);for(const s of [-1,1]){const y=-24;poli([[s*110,y-22],[s*220,y-22],[s*262,y],[s*220,y+22],[s*110,y+22]],s<0?C[0]:C[1],E,6)}})}},
  voadores:[
    {w:120,h:80,d(a,c){poli([[54,0],[-46,-26],[-22,2]],'#fff',E,4);poli([[54,0],[-22,2],[-34,a?26:20]],C[c],E,4)}},
    {w:130,h:150,k:.9,d(a,c){elipse(0,-22,42,46,C[c],E,0,4);elipse(0,-22,20,45,'#fff',E,0,3);for(const s of [-1,1])linha([[s*18,20],[s*11,42]],E,3);cx(0,58,28,18,'#a86a3a',3);if(a)chama(0,38,10,14,1,1)}},
    {w:130,h:80,d(a,c){KIT.asas(a,.85,'#fff',C[c]);elipse(-16,2,14,14,null,E,0,11);elipse(-16,2,14,14,null,'#ffc84a',0,6);li([[-2,2],[34,2]],'#ffc84a',6);for(const x of [22,32])li([[x,2],[x,14]],'#ffc84a',4,4)}}]})})();
