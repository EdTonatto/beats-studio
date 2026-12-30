/* ================= RÉPTIL: porão de rock em Nova York, 2003, pegando fogo; uma camaleoa arruma o cabelo sem pressa e o olho do instinto se abre nos momentos dourados ================= */
TEMAS.reptil={
  nevoa:'#2a0f12',nevoaMax:.72,amb:1,vinheta:.58,
  cores:[['#8fe01f','#2f6b08','#e8ffb8'],['#c94cff','#560f86','#f4d0ff']],destaque:'#ff8a3c',barra:'#8fe01f',
  intro:['TRUST YOUR','INSTINCT'],unidade:'BITES',elogios:['SHARP!','SNAPPY!','SO COOL!','FIERCE!','WILD ONE!'],ouroTxt:['INSTINCT!','HOT BLOOD!','ON FIRE!'],
  // ícones: olho de réptil e pegada de lagarto
  icones:[()=>{const E='#0d0710';g.beginPath();g.moveTo(-40,0);g.quadraticCurveTo(0,-44,40,0);g.quadraticCurveTo(0,44,-40,0);g.closePath();g.fillStyle='#fff';g.fill();g.strokeStyle=E;g.lineWidth=5;g.stroke();
      elipse(0,0,20,20,'#8fe01f',E,0,3);elipse(0,0,6,18,E);elipse(-7,-8,4,4,'#fff')},
    ()=>{const E='#1c0530';for(const [a,l] of [[-1.15,36],[-.4,40],[.4,40],[1.15,36]]){const x=Math.sin(a)*l,y=8-Math.cos(a)*l;linha([[0,12],[x,y]],E,17);elipse(x,y,9,9,'#fff',E,0,4);linha([[0,12],[x,y]],'#fff',9)}
      elipse(0,16,17,17,'#fff',E,0,4);linha([[0,6],[0,22]],'#c94cff',4)}],
  texBotao:(u,v)=>{const q=Math.floor(v*4.5),a=((u*4.5+(q&1)*.5)%1+1)%1-.5,b=((v*4.5)%1+1)%1,d=Math.hypot(a,b-.2);return d>.56?-.55:(.5-d)*.55},
  // pista: couro de cobra em escamas; borda: brasa acesa
  pistaPx(u,v,x,y){const a=borda(u);
    if(a>236&&a<276){if(a<241||a>271)return pal(['#1a0c10','#5a2a1c','#a8562a'],(v*90)%1<.5?.8:.3,x,y);
      const n=fbm(u,v,40,220,3);return pal(['#1a0506','#5c0f08','#c23a0a','#ff8a1c','#ffd060'],n*2.1-.55,x,y).concat(n>.52?210:0)}
    if(a>=276)return pal(['#0b0608','#140a0c','#211012'],fbm(u,v,20,150,3),x,y);
    const cu=16,cv=180,fy=v*cv,j=Math.floor(fy),fx=u*cu+(j&1)*.5,i=Math.floor(fx),dx=fx-i-.5,dy=fy-j,d=Math.hypot(dx,dy*.75-.12);
    if(d>.52)return [12,7,14,0];
    const n=h2(i%cu,j)*.3+(.5-d)*.8+fbm(u,v,40,200,2)*.3;
    return pal(['#140d18','#1e1424','#2a1b30','#3b2740','#4a3350'],n*1.15-.12,x,y)},
  // chão: tábuas velhas de porão, com frestas em brasa
  chaoPx(u,v,x,y){const cu=14,i=Math.floor(u*cu),f=(u*cu)%1,q=v*22+h2(i,3),j=Math.floor(q),fy=q-j;
    if(f<.05||fy<.025){const b=fbm(u,v,14,60,3);return b>.57?[255,110,20,220]:[8,4,5,0]}
    const n=fbm(u,v,110,140,3)*.7+h2(i,j%22)*.4;
    const c=pal(['#170a09','#241010','#341712','#48221a'],n*1.3-.28,x,y);return h2(x>>1,y>>1)>.996?[255,170,60,230]:c},
  chaoCor(rep){for(let i=0;i<34;i++)rep(i*TH/34+rnd(i)*40,()=>{const x=rnd(i+2)*TW;g.save();g.translate(x,0);g.rotate(rnd(i+5)*3);
    g.globalAlpha=.55;poli([[-9,-6],[7,-9],[10,6],[-6,9]],i%3?'#d8c9a8':'#c94cff');g.globalAlpha=.8;linha([[-5,-1],[5,-2]],'#2a1b30',1.5);g.restore()})},
  prepara(){
    const tijolo=(cores,sem)=>pintura(W,HOR+24,2,(u,v,i,j)=>{const q=v*22,l=Math.floor(q),c=u*11+(l&1)*.5,k=Math.floor(c);
      if(q-l<.13||c-k<.05)return pal(['#0c0507','#1c0d0f'],fbm(u,v,90,60,2),i,j);
      return pal(cores,h2(k,l+sem)*.55+fbm(u,v,60,40,3)*.75-.2+v*.18,i,j)});
    this.parede=tijolo(['#1c0b0e','#321114','#4c1a19','#662620'],3);this.quente=tijolo(['#4c1408','#7e260a','#b4470e','#e2761a'],3);
    this.fumo=nuvens(130,5,.44,['#120a10','#2a1820','#4a2a2c'],.9);
    const S=this.s={},E='#0d0710';
    S.amp=sprite(150,200,75,196,()=>{for(const [y,h] of [[-92,90],[-160,66]]){poli([[-62,y],[62,y],[62,y+h],[-62,y+h]],'#1d171f',E,5);
        ret(-52,y+10,104,h-20,'#4a3a32');for(let x=-50;x<52;x+=8)ret(x,y+10,3,h-20,'#2e221e');for(const s of [-1,1])for(const t of [y+5,y+h-9])elipse(s*55,t,3.5,3.5,'#c9c2b4')}
      poli([[-62,-188],[62,-188],[62,-160],[-62,-160]],'#d8cdb4',E,5);for(let i=0;i<5;i++)elipse(-40+i*20,-174,6,6,'#1d171f',E,0,2)},{grao:.24,vol:.36});
    S.tv=sprite(150,200,75,196,()=>{for(const [y,w,h,c] of [[-82,66,80,'#5a4a42'],[-168,54,82,'#3f5250']]){poli([[-w,y],[w,y],[w,y+h],[-w,y+h]],c,E,5);
        poli([[-w+10,y+9],[w-30,y+9],[w-30,y+h-12],[-w+10,y+h-12]],'#0b1208',E,3);for(const k of [0,1])elipse(w-16,y+22+k*22,7,7,'#c9c2b4',E,0,2)}
      linha([[-18,-168],[-42,-194]],E,4);linha([[-6,-168],[20,-194]],E,4)},{grao:.22,vol:.34});},
  // camaleão: cabeça com crista, olhos giratórios e boca; usada por quem dança, pela banda e pelo mascote
  cabeca(x,y,r,t,v,pele,claro,o){const E='#0d0710';
    poli([[x-r*.9,y-r*.2],[x-r*.55,y-r*1.55],[x+r*.05,y-r*1.1],[x+r*.5,y-r*1.65],[x+r*.75,y-r*.85],[x+r,y-r*.1]],claro,E,4);
    elipse(x,y,r*1.05,r*.92,pele,E,0,4);elipse(x,y+r*.42,r*.82,r*.45,claro);
    for(const s of [-1,1]){const ox=x+s*r*.62,oy=y-r*.22;elipse(ox,oy,r*.48,r*.48,pele,E,0,4);elipse(ox,oy,r*.3,r*.3,'#fff4b0',E,0,2);
      const a=t*1.6+s*1.3+(o||0),px=ox+Math.cos(a)*r*.07,py=oy+Math.sin(a*1.4)*r*.07;elipse(px,py,r*.08,r*.2,E)}
    for(const s of [-1,1])elipse(x+s*r*.14,y+r*.16,r*.05,r*.05,E);
    g.beginPath();g.moveTo(x-r*.7,y+r*.45);g.quadraticCurveTo(x,y+r*(.62+v*.35),x+r*.7,y+r*.38);g.strokeStyle=E;g.lineWidth=4;g.stroke()},
  // roqueiro de 2003: jaqueta de couro, gravata frouxa, calça justa e tênis de lona
  lagarto(t,v,k,go){const E='#0d0710',ouro=go<1.6,b=Math.floor(t*M.bpm/60+k)%2?1:-1,x=b*v*8,q=v*10,
      [pele,claro]=[['#5fbf2a','#c9f27a'],['#2fbfa0','#b4f4d8'],['#e0662a','#ffd08a']][mod(k,3)];
    linha([[x+14,-58+q],[52,-46],[64,-72],[50,-84],[44,-72]],E,17);linha([[x+14,-58+q],[52,-46],[64,-72],[50,-84],[44,-72]],pele,9);
    for(const s of [-1,1]){const joelho=[s*(24+q),-34];linha([[x+s*13,-62+q],joelho,[s*18,-8]],E,18);linha([[x+s*13,-62+q],joelho,[s*18,-8]],'#3b4a78',11);
      elipse(s*23,-5,16,8,'#e9e2d0',E,0,3);linha([[s*13,-2],[s*34,-2]],'#c2303a',3)}
    poli([[x-25,-60+q],[x+25,-60+q],[x+31,-116+q],[x-31,-116+q]],'#2a2230',E,5);
    poli([[x-12,-116+q],[x+12,-116+q],[x,-78+q]],'#e9e2d0',E,2.5);poli([[x-3,-108+q],[x+5,-106+q],[x+9,-74+q],[x,-70+q]],'#c2303a',E,2);
    for(const s of [-1,1])linha([[x+s*12,-116+q],[x+s*3,-80+q],[x+s*14,-62+q]],'#6a5a74',3);
    for(const s of [-1,1]){const alto=ouro||b===s,m=[x+s*54,(alto?-152:-76)+q];linha([[x+s*27,-108+q],[x+s*46,(alto?-108:-90)+q],m],E,16);linha([[x+s*27,-108+q],[x+s*46,(alto?-108:-90)+q],m],'#2a2230',9);
      for(const d of [-1,0,1])elipse(m[0]+d*7,m[1]-6-(d?0:3),4.5,4.5,pele,E,0,2)}
    this.cabeca(x,-142+q*1.5,30,t,v,pele,claro,k)},
  // a cena da parede: uma camaleoa arruma o cabelo no espelho enquanto tudo queima
  diva(t,v,x,y,k){const E='#0d0710',passa=Math.sin(t*2.1);g.save();g.translate(x,y);g.scale(k,k);
    poli([[-44,96],[-34,22],[34,22],[44,96]],'#c2303a',E,4);poli([[-13,24],[13,24],[0,50]],'#c9f27a',E,3);
    linha([[30,36],[62,46],[76,8+passa*5]],E,19);linha([[30,36],[62,46],[76,8+passa*5]],'#5fbf2a',11);
    linha([[-30,36],[-66,30],[-54,-28+passa*10]],E,19);linha([[-30,36],[-66,30],[-54,-28+passa*10]],'#5fbf2a',11);
    // cabelo
    g.beginPath();g.moveTo(-42,30);g.bezierCurveTo(-78,-42,-42,-74,0,-70);g.bezierCurveTo(50,-74,74,-38,46,32);g.bezierCurveTo(44,4,38,-12,28,-28);g.lineTo(-30,-26);g.bezierCurveTo(-38,-8,-40,6,-42,30);g.closePath();g.fillStyle='#7a1f9e';g.fill();g.strokeStyle=E;g.lineWidth=4;g.stroke();
    this.cabeca(0,-4,32,t*.4,0,'#5fbf2a','#c9f27a',0);
    // franja por cima
    g.beginPath();g.moveTo(-38,-18);g.bezierCurveTo(-30,-58,26,-62,44,-28);g.bezierCurveTo(18,-42,6,-30,-8,-24);g.bezierCurveTo(-14,-34,-28,-30,-38,-18);g.closePath();g.fillStyle='#9a2fc4';g.fill();g.stroke();
    // pálpebras semicerradas, de quem não liga
    for(const s of [-1,1]){const ox=s*20,oy=-11;g.beginPath();g.arc(ox,oy,13,Math.PI,TAU);g.closePath();g.fillStyle='#4a9c20';g.fill();g.lineWidth=3;g.stroke()}
    // pente
    g.save();g.translate(-54,-32+passa*10);g.rotate(-.5);ret(-4,-18,9,36,'#ffd9e8');for(let i=0;i<6;i++)ret(5,-16+i*6,10,3,'#ffd9e8');g.restore();
    elipse(-54,-28+passa*10,8,8,'#5fbf2a',E,0,3);elipse(76,8+passa*5,8,8,'#5fbf2a',E,0,3);
    elipse(80,-10+passa*5,13,17,'#cfe8ff',E,0,4);linha([[76,-18+passa*5],[84,-4+passa*5]],'#fff',3);g.restore()},
  // olho do instinto: fica semicerrado e se arregala no momento dourado
  olho(t,v,x,y,w,go){const E='#0d0710',ab=go<1.8?suave(clamp(go/.12))*(1-suave((go-1.35)/.45)):0,h=w*(.2+.04*v+.34*ab);
    luz(x,y,w*1.3,w*.9,ab>.3?'#ffd84a':'#8fe01f',.28+v*.18+ab*.4);
    const am=()=>{g.beginPath();g.moveTo(x-w,y);g.quadraticCurveTo(x,y-h*2,x+w,y);g.quadraticCurveTo(x,y+h*2,x-w,y);g.closePath()};
    am();g.fillStyle='#14300a';g.fill();g.save();am();g.clip();elipse(x,y,w*.56,w*.56,ab>.3?'#ffc81e':'#8fe01f');elipse(x,y,w*.4,w*.4,ab>.3?'#fff3a6':'#d4ff7a');
    elipse(x+Math.sin(t*.8)*w*.08*(1-ab),y,w*(.07+.07*ab),w*.5,E);elipse(x-w*.2,y-h*.35,w*.08,w*.06,'#fff');g.restore();
    am();g.strokeStyle='#ff8a3c';g.lineWidth=6;g.stroke();am();g.strokeStyle='#ffe9a8';g.lineWidth=2;g.stroke()},
  ceu(t,p,e,i,go,v){const sx=-v*26,ouro=go<1.6?1-go/1.6:0;g.drawImage(this.parede,0,0);g.globalAlpha=clamp(i*.16+p.v*.1*e+ouro*.75);g.drawImage(this.quente,0,0);g.globalAlpha=1;
    // canos e lâmpadas penduradas
    for(const y of [22,44]){ret(0,y,W,9,'#1b1216');ret(0,y,W,3,'#6a4a48');for(let x=30;x<W;x+=120)ret(x+(y>30?50:0),y-2,9,13,'#3a282c')}
    for(const [bx,k] of [[62,0],[478,1]]){const x=bx+sx*.5+Math.sin(t*1.3+k*2)*9;linha([[bx+sx*.5,30],[x,82]],'#0d0710',3);luz(x,90,60,60,'#ffb45a',.4+p.v*.3);elipse(x,90,9,11,'#ffe9a8','#0d0710',0,3)}
    const cx=W/2+sx*.6;this.olho(t,p.v,cx,60,62,go);
    // fogo subindo pela parede
    for(let k=0;k<20;k++){const x=k*29-6+sx,h=(36+rnd(k)*62+(Math.abs(k-9.5)>7?34:0))*(.75+.25*e+p.v*.18+ouro*.6);
      luz(x,HOR-18,40,56,'#ff6a10',.18+ouro*.2);chama(x,HOR+8,30+rnd(k+4)*18,h,t,k*2)}
    // à esquerda, o espelho de camarim com a camaleoa (fora do caminho do contador)
    const mx=94+sx*.6;poli([[mx-82,142],[mx+82,142],[mx+82,286],[mx-82,286]],'#3a1e22','#0d0710',6);ret(mx-70,154,140,126,'#1d3146');
    soma(.35,()=>{poli([[mx-56,154],[mx-20,154],[mx-70,224],[mx-70,190]],'#3a5c78')});
    for(let n=0;n<14;n++){const alto=n<6,lx=alto?mx-65+n*26:mx+(n<10?-76:76),ly=alto?148:170+(n%4)*30,ac=(n+p.n)%2;elipse(lx,ly,5,5,ac?'#fff3c4':'#a8703a','#0d0710',0,2);if(ac)luz(lx,ly,16,16,'#ffd27a',.45)}
    g.save();g.beginPath();g.rect(mx-70,154,140,126);g.clip();this.diva(t,p.v,mx-7,229,.76);g.restore();
    // à direita, o roqueiro em cima de um praticável
    const rx=446+sx*.6;poli([[rx-72,268],[rx+72,268],[rx+82,HOR+8],[rx-82,HOR+8]],'#2a161a','#0d0710',5);for(let n=0;n<6;n++)elipse(rx-60+n*24,284,5,5,(n+p.n)%2?'#ffd060':'#7a3a1a','#0d0710',0,2);
    g.save();g.translate(rx,270);g.scale(.8,.8);this.lagarto(t,p.v,1,go);g.restore();
    g.globalAlpha=.75;rola(this.fumo,t*11+sx,-46);g.globalAlpha=1;
    // fagulhas
    for(let k=0;k<30;k++){const f=mod(t*(.22+rnd(k)*.3)+rnd(k+3),1),x=mod(rnd(k+7)*W+Math.sin(t*2+k)*14+sx,W),y=HOR-f*230;g.globalAlpha=1-f;ret(x,y,3,3,k%3?'#ffb01f':'#fff3a6')}g.globalAlpha=1},
  neblina(t,p,e,i){const q=g.createLinearGradient(0,HOR-16,0,HOR+70);q.addColorStop(0,'rgba(255,100,20,0)');q.addColorStop(.28,`rgba(255,${mix(80,120,i)|0},24,${.34+p.v*.18*e})`);q.addColorStop(1,'rgba(42,15,18,0)');g.fillStyle=q;g.fillRect(-12,HOR-16,W+24,86)},
  // cérebro reptiliano num vidro
  vidro(t,v,k){const E='#0d0710';ret(-46,-26,92,26,'#4a3440');poli([[-46,-26],[46,-26],[46,0],[-46,0]],null,E,5);
    luz(0,-90,90,100,'#8fe01f',.3+v*.35);poli([[-38,-26],[-38,-130],[-22,-148],[22,-148],[38,-130],[38,-26]],'rgba(130,230,200,.45)',E,4);
    const y=-84+Math.sin(t*2+k)*6,s=1+v*.14;for(const [dx,dy,r] of [[-13,0,17],[13,0,17],[0,-13,17],[0,8,14]])elipse(dx*s,y+dy*s,r*s,r*s,'#ff8fb4',E,0,3);
    linha([[0,y-26*s],[-4,y-8],[4,y+4],[0,y+20*s]],'#a83a68',3);for(const q of [-1,1])linha([[q*8,y-14],[q*18,y-4],[q*10,y+6]],'#a83a68',3);linha([[0,y+18],[4,y+40],[-2,y+52]],'#ff8fb4',7);
    linha([[-28,-122],[-28,-48]],'rgba(255,255,255,.7)',4);ret(-26,-160,52,12,'#8a7a80');poli([[-26,-160],[26,-160],[26,-148],[-26,-148]],null,E,4)},
  // cobra enrolada no pedestal do microfone
  cobra(t,v,k){const E='#0d0710';elipse(0,-4,34,9,'#3a3038',E,0,4);linha([[0,-4],[0,-158]],E,11);linha([[0,-4],[0,-158]],'#a8a0ac',5);
    const p=[];for(let i=0;i<=30;i++){const a=i/30;p.push([Math.sin(a*11+t*3+k)*(24-a*8),-14-a*132])}p.push([22+v*8,-164]);linha(p,E,20);linha(p,'#e0a020',12);
    for(let i=2;i<30;i+=3)elipse(p[i][0],p[i][1],3.5,3.5,'#8a3a08');
    const x=28+v*10,y=-168;elipse(x,y,20,15,'#e0a020',E,0,4);for(const s of [-1,1]){elipse(x+4+s*7,y-5,4.5,5.5,'#fff',E,0,1.5);elipse(x+5+s*7,y-5,1.5,4,E)}
    if(v>.25)linha([[x+18,y+3],[x+32,y+5],[x+40,y-1]],'#ff3a5a',3.5);
    ret(-30,-182,26,16,'#2a2230');elipse(-30,-174,11,13,'#8a828e',E,0,3)},
  // jacaré na bateria
  bateria(t,v,k,go){const E='#0d0710',b=Math.floor(t*M.bpm/60)%2?1:-1;
    this.cabeca(0,-118+v*9,27,t,v,'#2e8a3a','#b8e06a',k);
    for(const s of [-1,1]){const up=go<1.6||b===s,m=[s*52,up?-128:-80];linha([[s*16,-94],[s*40,-88],m],E,15);linha([[s*16,-94],[s*40,-88],m],'#2e8a3a',8);linha([m,[s*(up?70:30),up?-156:-66]],'#f0d8a0',5)
      linha([[s*56,-4],[s*56,-78]],'#8a828e',5);elipse(s*56,-80-(b===s?v*4:0),28,7,'#e8b83a',E,s*.12,3)}
    elipse(0,-42,46+v*5,44+v*5,'#c2303a',E,0,5);elipse(0,-42,34,32,'#f0e4cc',E,0,3);this.icones[0]&&(g.save(),g.translate(0,-42),g.scale(.6,.6),this.icones[0](),g.restore());
    for(const s of [-1,1])elipse(s*30,-84,20,11,'#e9e2d0',E,0,3)},
  nObjetos:6,
  objeto(tp,t,v,k,lado,go){
    if(tp===0)this.lagarto(t,v,k,go);
    else if(tp===1){poe(this.s.amp,0,0,1+v*.035);for(const s of [-1,1])chama(s*30,-186,34,46+v*26+(go<1.6?30:0),t,k+s)}
    else if(tp===2){poe(this.s.tv,0,0,1.05);for(const [y,w] of [[-47,0],[-134,1]]){const x=w?-15:-13;g.save();g.translate(x,y);g.scale(.62,.62+v*.1);this.icones[0]();g.restore();luz(x,y,50,44,'#8fe01f',.22+v*.25)}}
    else if(tp===3)this.vidro(t,v,k);else if(tp===4)this.cobra(t,v,k);else this.bateria(t,v,k,go)},
  // postes: garrafas com pavio aceso de luz de palco
  poste(t,v,k,lado,go){const E='#0d0710';poli([[-12,0],[12,0],[12,-26],[5,-36],[5,-46],[-5,-46],[-5,-36],[-12,-26]],mod(k,2)?'#3f8a3a':'#7a2f9e',E,3);
    ret(-10,-22,20,12,'#e9e2d0');luz(0,-60,34,40,'#ff8a1c',.35+v*.3);chama(0,-45,14,24+v*14+(go<1.6?16:0),t,k)},
  // estilhaços: escamas e palhetas
  particula(x,y,d,vida,i,c,r){const z=(7+r*10)*vida+3;g.save();g.translate(x,y);g.rotate(d*8*(r-.5)*3+i);
    if(i%2){g.beginPath();g.moveTo(0,z);g.quadraticCurveTo(-z*1.3,-z*.2,-z*.6,-z*.8);g.quadraticCurveTo(0,-z*1.1,z*.6,-z*.8);g.quadraticCurveTo(z*1.3,-z*.2,0,z);g.fillStyle=i%4===1?c[0]:c[2];g.fill();g.strokeStyle='#0d0710';g.lineWidth=2;g.stroke()}
    else chama(0,z,z*1.4,z*2.2,d*3,i);g.restore()},
  frente(t,p,e,i){for(let k=0;k<18;k++){const f=mod(t*(.09+rnd(k)*.12)+rnd(k+4),1),x=(k%2?W-40:40)+Math.sin(t*(1+rnd(k+2))+k)*34,y=H-f*H*.7;
    g.globalAlpha=Math.sin(f*Math.PI);luz(x,y,13,13,'#ff8a1c',.55);ret(x-2,y-2,4,4,'#ffd060')}g.globalAlpha=1},
  mascote(t){const E='#0d0710';
    for(let k=0;k<7;k++)chama(-105+k*35,0,44,80+(k%3)*34,t,k*3);
    linha([[30,-60],[92,-34],[112,-78],[86,-98],[76,-76]],E,32);linha([[30,-60],[92,-34],[112,-78],[86,-98],[76,-76]],'#4aa81e',20);
    for(const s of [-1,1]){linha([[s*20,-78],[s*30,-16]],E,28);linha([[s*20,-78],[s*30,-16]],'#3b4a78',18);elipse(s*37,-9,27,13,'#e9e2d0',E,0,4);linha([[s*18,-3],[s*56,-3]],'#c2303a',5)}
    g.save();g.translate(0,-190);this.diva(t,0,0,0,1.45);g.restore();
    poli([[-52,-70],[52,-70],[54,-58],[-54,-58]],'#1d171f',E,4);ret(-9,-71,18,14,'#c9c2b4')},
  // quem aperta: mão de camaleão com jaqueta de couro e luva sem dedos
  apertador(cor,a){return sprite(230,370,115,300,()=>{const E='#0d0710',[c,esc_,cl]=cor;
    luz(0,-110,112,170,c,a?.7:.42);
    // manga de couro com zíper
    poli([[-52,84],[-40,-14],[40,-14],[52,84]],'#2a2230',E,6);linha([[20,4],[26,82]],'#c9c2b4',5);for(let i=0;i<7;i++)ret(17+i*1.4,8+i*11,11,3,'#6a5a74');
    linha([[-26,6],[-34,78]],'#4a3e54',7);poli([[-44,-14],[44,-14],[46,10],[-46,10]],'#1d171f',E,4);for(let i=-2;i<=2;i++)elipse(i*18,-2,5,5,'#e9e2d0',E,0,2);
    // dedos em duas pinças, como os do camaleão
    const dedos=a?[[-74,-176],[-42,-220],[36,-222],[72,-180]]:[[-64,-168],[-34,-206],[30,-208],[62,-170]];
    for(const [x,y] of dedos){linha([[x*.3,-84],[x*.82,y*.76],[x,y]],E,36);linha([[x*.3,-84],[x*.82,y*.76],[x,y]],c,25);elipse(x,y,19,19,c,E,0,5);elipse(x-4,y-5,7,7,cl);
      poli([[x-6,y-14],[x+(x<0?-9:9),y-34],[x+8,y-13]],'#f4ecd8',E,3);for(let i=1;i<4;i++)elipse(mix(x*.3,x,i/4),mix(-84,y,i/4),5,5,esc_)}
    // palma e luva
    elipse(0,-76,45,48,c,E,0,5);poli([[-43,-86],[-22,-108],[0,-94],[22,-108],[43,-86],[40,-20],[-40,-20]],'#2a2230',E,5);
    linha([[-34,-74],[34,-74]],'#6a5a74',4);for(const s of [-1,1])for(let i=0;i<3;i++)elipse(s*24,-60+i*15,4,4,'#c9c2b4',E,0,1.5);elipse(0,-52,15,15,esc_,E,0,3);elipse(0,-52,4,12,cl);
    if(a)for(const s of [-1,1]){luz(s*76,-120,34,40,cl,.9);for(let i=0;i<3;i++)brilho(s*(82+i*7),-70-i*30,9-i*2,cl)}},{grao:.14,vol:.32})}
};

/* ---------- padrão cheio: plateia de lagartos, muro de amplificadores, caixa-d'água e treliça de luzes ---------- */
(()=>{const {E,cx,li,gente,olhos,boca,portal,predio,lampadas}=KIT,C=['#9ae832','#a04af0','#ff7a2a'];
  const lag=(a,k,o={})=>{const y=a?-6:0;li([[8,-18],[34,-10],[44,a?-34:-22]],k,8);for(const s of [-1,1]){li([[s*9,-28+y],[s*(a?16:10),-5]],o.c||'#2a2a44',8);elipse(s*(a?19:12),-3,11,5,'#fff',E,0,2.5)}poli([[-16,-26+y],[16,-26+y],[19,-58+y],[-19,-58+y]],o.r||'#1c1a28',E,3.5);if(o.b)o.b(y);for(const s of [-1,1]){const m=a?[s*32,-94+y]:[s*30,-34+y];li([[s*16,-52+y],m],k,7);for(let i=-1;i<2;i++)elipse(m[0]+i*6,m[1]-5,4,4,k,E,0,2);o.m&&o.m(m[0],m[1],s,a)}
    poli([[-24,-66+y],[-14,-58+y],[14,-58+y],[28,-68+y],[20,-92+y],[-18,-94+y]],k,E,3.5);for(const s of [-1,1]){elipse(s*13,-92+y,10,10,'#ffe04a',E,0,3);elipse(s*13,-92+y,2.5,a?8:6,E)}linha([[-14,-68+y],[0,-64+y],[18,-70+y]],E,3);if(a)linha([[2,-65+y],[6,-52+y],[2,-46+y]],'#ff4a6a',4);o.h&&o.h(y)};
  Object.assign(TEMAS.reptil,{atos:[['#a040ff',.55],['#20d0c0',.55],['#ff2a5a',.55],['#b8f030',.45]],giro:1.25,
  plateia:[
    {w:115,h:130,d(a,c){lag(a,['#7ac832','#3ab89a','#e8a030'][c],{r:'#7a1c28',b:y=>{poli([[-6,-58+y],[6,-58+y],[0,-34+y]],'#fff',E,2);linha([[0,-56+y],[0,-38+y]],E,3)}})}},
    {w:115,h:140,d(a,c){lag(a,['#b06af0','#ff8a5a','#58c8f0'][c],{r:'#2a2a3a',h:y=>{for(let i=0;i<5;i++)poli([[-12+i*6,-96+y],[-12+i*7,-122+y-(i%2)*8],[-4+i*6,-96+y]],C[c],E,2.5)}})}},
    {w:105,h:130,d(a,c){gente(a,{r:'#1c1a28',c:'#4a5a8a',k:['#3a2418','#d8a040','#1a1418'][c],t:['curto','longo','black'][c],p:['#f0c0a0','#f4c8a8','#7a4a34'][c],b:y=>{for(const s of [-1,1])poli([[s*18,-58+y],[s*4,-58+y],[s*12,-28+y],[s*17,-28+y]],'#7a3a24',E,2.5)}})}},
    // cobra que dança
    {w:100,h:125,d(a,c){const k=C[c],s=a?1:-1;li([[-34,-6],[24,-8],[30,-20],[-18,-24],[s*-16,-48],[s*14,-72],[0,-92]],k,13,6);linha([[-28,-6],[20,-8]],'rgba(255,255,255,.5)',3);elipse(0,-98,18,14,k,E,0,3.5);for(const q of [-1,1]){elipse(q*8,-102,5,6,'#ffe04a',E,0,2);elipse(q*8,-102,1.6,4.5,E)}linha([[0,-88],[0,-76],[-5,-70]],'#ff4a6a',3);elipse(0,-114,17,5,'#2a1c28',E,0,3);cx(0,-114,20,10,'#2a1c28',3)}},
    // amplificador com cabo
    {w:100,h:95,fixo:1,d(a,c){cx(0,0,74,72,'#2a2028');ret(-32,-66,64,14,'#c8a050');for(let i=0;i<5;i++)elipse(-24+i*12,-59,3.5,3.5,(i+a)%2?C[c]:'#3a2a20',E,0,1.5);elipse(0,-28,23+a*2,23+a*2,'#4a3a44',E,0,4);elipse(0,-28,9,9,C[c],E,0,3);linha([[37,-10],[46,-2],[30,2]],E,5)}},
    // ovo rachando
    {w:80,h:95,d(a,c){elipse(0,-32,25,32,'#f4ecd0',E,0,4);for(const [x,y] of [[-10,-20],[12,-14],[4,-46]])elipse(x,y,5,4,C[c]);poli([[-24,-40],[-12,-34],[-4,-44],[6,-34],[14,-44],[24,-38],[18,-56],[-16,-56]],'#1a1420',E,3);for(const s of [-1,1]){elipse(s*8,-46-a*8,6,6,'#ffe04a',E,0,2);elipse(s*8,-46-a*8,2,4.5,E)}if(a)poli([[-20,-60],[-10,-52],[0,-62],[10,-52],[20,-60],[10,-78],[-10,-78]],'#f4ecd0',E,3)}}],
  marcos:[
    // muro de amplificadores com bateria no topo
    {w:300,h:390,luz:'#ff7a2a',d(a,c){for(let j=0;j<2;j++)for(let i=-1;i<2;i++){cx(i*92,-j*100,88,98,'#2a2028',5);ret(i*92-38,-j*100-92,76,12,'#c8a050');elipse(i*92,-j*100-40,30+a*3,30+a*3,'#4a3a44',E,0,5);elipse(i*92,-j*100-40,12,12,C[(i+j+4)%3],E,0,4)}elipse(0,-246,46,46,'#f4ecd0',E,0,7);elipse(0,-246,34,22,C[c],E,0,4);elipse(0,-246,8,a?20:14,E);for(const s of [-1,1]){elipse(s*70,-290,30,14,'#a04af0',E,s*.2,5);poli([[s*42,-290],[s*98,-286],[s*92,-256],[s*48,-260]],'#a04af0',E,5);li([[s*122,-200],[s*122,-330]],'#aaa',5);elipse(s*122,-332+(a?5:0),40,8,'#ffd04a',E,s*(a?.2:0),4)}}},
    // caixa-d'água de telhado
    {w:260,h:420,luz:'#9ae832',d(a,c){predio(a,200,170,'#6a3428','#3a1c1c',['#ffc860','#ff8a4a'],c+2,{dx:36,dy:42});for(const s of [-1,1]){li([[s*56,-170],[s*48,-262]],'#7a6a60',9);li([[s*56,-174],[s*-48,-256]],'#7a6a60',5)}cx(0,-256,140,104,'#a86a3a',6);for(let i=-4;i<=4;i++)linha([[i*15,-258],[i*15,-356]],'#6a4020',4);for(const y of [-282,-334])linha([[-68,y],[68,y]],'#3a3038',6);poli([[-82,-360],[82,-360],[0,-414]],'#5a3a30',E,6);elipse(0,-308,26,18,C[c?1:0],E,0,4);elipse(0,-308,6,a?16:10,E);li([[98,-170],[98,-240]],'#aaa',5);for(let i=0;i<3;i++)li([[80+i*3,-236+i*20],[116-i*3,-236+i*20]],'#aaa',4,3)}},
    // letreiro do bar com cacto
    {w:270,h:400,luz:'#a04af0',d(a,c){for(const x of [-70,70])li([[x,0],[x,-190]],'#5a4a58',12,7);cx(0,-180,230,130,'#1c1424',7);texto('ROCK',0,-292,7,a?'#9ae832':'#ff7a2a');texto('BAR',0,-232,5,a?'#ff7a2a':'#c08aff');lampadas([...Array.from({length:8},(_,i)=>[-100+i*28.5,-302]),...Array.from({length:8},(_,i)=>[-100+i*28.5,-188])],a,C,7);li([[0,-314],[0,-388]],'#58b848',22,7);for(const s of [-1,1])li([[0,-336-s*6],[s*30,-338-s*6],[s*30,-370-s*6]],'#58b848',13,6);poli([[-120,-30],[-40,-30],[-40,0],[-120,0]],'#7a3a24',E,5)}}],
  arco:{w:820,h:770,luz:'#ff7a2a',d(a){portal(650,s=>{for(const x of [-26,26])li([[x,0],[x,-650]],'#9a92a8',11,7);for(let i=0;i<9;i++)li([[i%2?26:-26,-i*72],[i%2?-26:26,-i*72-72]],'#6a6278',7,5);const p=[];for(let i=0;i<=24;i++)p.push([Math.sin(i*.8)*44,-40-i*22]);li(p,s<0?'#7ac832':'#a04af0',20,8);const [hx,hy]=p[24];elipse(hx,hy-14,34,26,s<0?'#7ac832':'#a04af0',E,0,6);for(const q of [-1,1]){elipse(hx+q*14,hy-24,10,12,'#ffe04a',E,0,4);elipse(hx+q*14,hy-24,3,9,E)}if(a)linha([[hx-s*30,hy-6],[hx-s*56,hy],[hx-s*66,hy-8]],'#ff4a6a',6)},
    ()=>{for(const y of [-36,20])li([[-370,y],[370,y]],'#9a92a8',11,7);for(let i=-8;i<8;i++)li([[i*46,i%2?-36:20],[i*46+46,i%2?20:-36]],'#6a6278',7,5);for(let i=-3;i<=3;i++){const x=i*92,on=(i+a)&1,k=C[(i+9)%3];if(on)soma(.55,()=>poli([[x-14,60],[x+14,60],[x+70+i*10,190],[x-70+i*10,190]],k));cx(x,66,46,42,'#2a2430',5);elipse(x,64,19,9,on?k:'#4a4452',E,0,4)}})}},
  voadores:[
    {w:90,h:90,modo:'gira',d(a,c){elipse(0,0,38,38,'#181420',E,0,3);for(const r of [31,25,19])elipse(0,0,r,r,null,'#3a3444',0,2);poli([[0,0],[36,-10],[36,8]],'rgba(255,255,255,.25)');elipse(0,0,13,13,C[c],E,0,2.5);elipse(0,0,3,3,'#fff')}},
    {w:150,h:80,ritmo:12,d(a,c){for(const q of [-14,8])for(const s of [-1,1])elipse(q,s*(a?14:20),11,24,'rgba(220,255,220,.75)',E,s*(a?.9:.4),2.5);li([[-56,4],[14,0]],C[c],8);elipse(26,-2,15,13,C[c],E,0,3);for(const s of [-1,1])elipse(32,-2+s*7,6,6,'#ffe04a',E,0,2)}},
    {w:60,h:60,modo:'cai',d(a,c){g.beginPath();g.moveTo(0,24);g.quadraticCurveTo(-28,-8,-20,-18);g.quadraticCurveTo(0,-28,20,-18);g.quadraticCurveTo(28,-8,0,24);g.closePath();g.fillStyle=C[c];g.fill();g.strokeStyle=E;g.lineWidth=4;g.stroke();elipse(0,-6,8,5,'#fff');elipse(0,-6,2,5,E)}}]})})();
