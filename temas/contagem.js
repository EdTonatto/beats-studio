/* ================= CONTAGEM: lançamento espacial numa discoteca dos anos 80; a cada dourado o foguete decola ================= */
TEMAS.contagem={
  nevoa:'#1a0f36',nevoaMax:.72,amb:1,vinheta:.5,
  cores:[['#ff3fa4','#7a0f55','#ffd0ea'],['#2fc4ff','#0a4f8c','#d4f4ff']],destaque:'#ff8ad0',barra:'#8f7ad6',
  intro:['GET READY','FOR LIFTOFF'],unidade:'BOOSTS',elogios:['STELLAR!','COSMIC!','GROOVY!','IN ORBIT!','SKY HIGH!'],ouroTxt:['LIFTOFF!','IGNITION!','BLAST OFF!'],
  // ícones: foguete e globo de espelhos
  icones:[()=>{const E='#1a0a26';poli([[-9,24],[9,24],[0,42]],'#ff9a1f',E,3);
      for(const s of [-1,1])poli([[s*14,4],[s*31,30],[s*12,24]],'#ff5a6a',E,4);
      g.beginPath();g.moveTo(0,-42);g.bezierCurveTo(25,-22,20,8,13,26);g.lineTo(-13,26);g.bezierCurveTo(-20,8,-25,-22,0,-42);g.closePath();g.fillStyle='#fff';g.fill();g.strokeStyle=E;g.lineWidth=4;g.stroke();
      elipse(0,-12,9,9,'#57d6ff',E,0,4);ret(-12,14,24,5,'#ff5a6a')},
    ()=>{const E='#06223a';elipse(0,3,35,35,'#eaf8ff',E,0,4);
      g.save();g.beginPath();g.arc(0,3,33,0,TAU);g.clip();for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){const n=h2(i+9,j+21);ret(i*10-4+(Math.abs(j)>2?5:0),j*10-1,9,9,n>.66?'#ffffff':n>.33?'#8fdcff':'#3a86c8')}g.restore();
      linha([[0,-32],[0,-42]],E,4);brilho(-14,-10,12);brilho(17,16,7)}],
  texBotao:(u,v,x,y)=>(h2(Math.floor((u+1)*5),Math.floor((v+1)*5))-.5)*.75+(((u-v+3)%1.3)<.1?.35:0),
  // pista: placas de aço da rampa com luzes de decolagem; borda: faixas de alerta
  pistaPx(u,v,x,y){const a=borda(u);
    if(a>236&&a<276){if(a<241||a>271)return pal(['#171233','#4b4380','#9a90d0','#e4defb'],(v*64)%1<.5?.75:.35,x,y);
      const luzinha=Math.hypot((a-256)/11,(((v*96)%1)-.5)/.32);if(luzinha<1)return (Math.floor(v*96)&1?[255,110,190,230]:[90,210,255,230]);
      return ((v*48+a/34)%1)<.5?pal(['#6b4a10','#a87a18'],fbm(u,v,40,90,2),x,y):[24,16,30,0]}
    if(a>=276)return pal(['#07050f','#0d0a1c','#171130'],fbm(u,v,20,150,3),x,y);
    const pu=Math.abs((u*6)%1),pv=(v*40)%1;
    if(pu<.025||pu>.975||pv<.02)return [6,5,14,0];
    if((Math.abs(pu-.1)<.02||Math.abs(pu-.9)<.02)&&(Math.abs(pv-.12)<.025||Math.abs(pv-.9)<.025))return [120,112,170,20];
    if(Math.abs(u-.5)<.006&&(v*80)%1<.45)return [190,170,255,150];
    const n=fbm(u,v,36,60,3)*.85+h2(Math.floor(u*6),Math.floor(v*40))*.2;
    return pal(['#0b0918','#120f24','#1a1632','#242044'],n*1.25-.2,x,y)},
  // chão: pista de dança quadriculada, alguns quadrados acesos
  chaoPx(u,v,x,y){const cu=12,cv=96,cx=Math.floor(u*cu),cy=Math.floor(v*cv),du=(u*cu)%1,dv=(v*cv)%1,q=h2(cx+3,cy+11);
    if(du<.06||du>.94||dv<.06||dv>.94)return [10,6,22,0];
    const meio=1-Math.max(Math.abs(du-.5),Math.abs(dv-.5))*1.3;
    if(q>.8){const c=[[190,40,140],[30,130,200],[110,60,210]][Math.floor(h2(cy,cx+5)*3)];return [c[0]*meio|0,c[1]*meio|0,c[2]*meio|0,120]}
    return pal(['#0e0920','#160e30','#1f1442','#2a1b55'],meio*.8+fbm(u,v,30,200,2)*.5-.3,x,y)},
  prepara(){
    this.ceuA=ceuDe(['#03030c','#080a22','#11154a','#232a72','#4a3f94','#8a5aa8'],.12);
    this.ceuB=ceuDe(['#06020f','#190634','#3a0d5e','#6d1a7c','#b83a86','#ff8a7a'],.14);
    this.neb=nuvens(230,4,.52,['#241454','#4a2484','#8a3f9e'],.55);
    this.horiz=serra(90,14,.34,.2,['#0a0720','#140d34','#20154a'],'#6a4fb8',0);
    // Vênus e Terra pintados uma vez, com faixas de nuvens
    const planeta=(cores,rim,terra)=>pintura(240,240,3,(u,v,i,j)=>{const x=u*2-1,y=v*2-1,r=x*x+y*y;if(r>1)return;if(r>.93)return rgb(rim);
      const sombra=clamp(.75-x*.45-y*.45);if(terra&&fbm(u,v,5,5,4)>.54)return pal(['#0d3b2c','#1f6a3c','#54a052','#a6cf74'],sombra,i,j);
      const faixa=fbm(u*.5+fbm(u,v,4,4,3)*.25,v,3,terra?5:11,4)-.5;return pal(cores,sombra*.8+faixa*.9,i,j)});
    this.venus=planeta(['#5a2410','#a34e1c','#dc8a32','#f6bf62','#ffe7b0'],'#ffd9a0',false);
    this.terra=planeta(['#06143c','#0c2f72','#1661ae','#3e9ce0','#bfe6ff'],'#9fd8ff',true);
    const E='#0d0820',S=this.s={};
    S.torre=sprite(130,270,65,264,()=>{for(const x of [-34,34])linha([[x,0],[x*.55,-236]],E,13),linha([[x,0],[x*.55,-236]],'#a63a58',7);
      for(let i=0;i<6;i++){const y=-i*39,a=34-i*2.6,b=34-(i+1)*2.6;linha([[-a,y],[b,y-39]],'#c9506a',4);linha([[a,y],[-b,y-39]],'#8a2e4a',4);linha([[-a,y],[a,y]],'#e2708a',4)}
      ret(-27,-246,54,12,E);ret(-24,-243,48,6,'#e2708a');linha([[0,-246],[0,-262]],'#d8d2f0',4)},{grao:.15,vol:.3});
    S.antena=sprite(150,170,75,164,()=>{poli([[-30,0],[30,0],[12,-70],[-12,-70]],'#3b3568',E,5);linha([[0,-60],[0,-94]],'#8f86c4',10);
      elipse(6,-106,60,38,'#d9d4f2',E,-.5,6);elipse(10,-110,46,27,'#8f86c4',E,-.5,3);linha([[10,-110],[-24,-146]],E,8);linha([[10,-110],[-24,-146]],'#ffd0ea',3);elipse(-26,-149,8,8,'#ff3fa4',E,0,3)});
    S.caixas=sprite(130,200,65,196,()=>{for(const [y,h] of [[0,96],[-96,86]]){poli([[-48,y],[48,y],[48,y-h],[-48,y-h]],'#2a1f48',E,6);ret(-41,y-h+7,82,4,'#ff3fa4');
      elipse(0,y-h*.42,30,30,'#120c24','#8f86c4',0,5);elipse(0,y-h*.42,13,13,'#4a3f7c',E,0,3);elipse(0,y-h*.78,10,10,'#120c24','#8f86c4',0,3)}},{grao:.22,vol:.35});},
  // foguete em pé; fogo 0..1
  foguete(x,y,k,t,fogo){const E='#0d0820';g.save();g.translate(x,y);g.scale(k,k);
    if(fogo>0){const L=30+fogo*90;luz(0,14,60*fogo+14,70*fogo+14,'#ff9a40',fogo);chama(0,12,30,-L,t,3)}
    for(const s of [-1,1]){poli([[s*15,-44],[s*38,2],[s*15,-6]],'#ff3fa4',E,4);poli([[s*17,-78],[s*27,-72],[s*27,4],[s*17,4]],'#c9c4e8',E,3);poli([[s*17,-78],[s*22,-94],[s*27,-72]],'#2fc4ff',E,3)}
    g.beginPath();g.moveTo(0,-160);g.bezierCurveTo(24,-134,18,-60,15,4);g.lineTo(-15,4);g.bezierCurveTo(-18,-60,-24,-134,0,-160);g.closePath();g.fillStyle='#f4f1ff';g.fill();g.strokeStyle=E;g.lineWidth=4;g.stroke();
    ret(-14,-40,28,7,'#2fc4ff');ret(-14,-28,28,7,'#ff3fa4');elipse(0,-106,9,9,'#57d6ff',E,0,4);brilho(-3,-110,4);poli([[-10,4],[10,4],[13,13],[-13,13]],'#4a4470',E,3);g.restore()},
  globo(x,y,r,t,v){const E='#0d0820';luz(x,y,r*3,r*3,'#bfe6ff',.18+v*.22);elipse(x,y,r,r,'#8f86c4',E,0,3);
    g.save();g.beginPath();g.arc(x,y,r-1,0,TAU);g.clip();const q=r/3.5;for(let j=-4;j<=4;j++)for(let i=-5;i<=5;i++){const n=h2(i+Math.floor(t*4)+40,j+7);ret(x+i*q+mod(t*14,q),y+j*q,q-1,q-1,n>.8?'#ffffff':n>.5?'#9fdcff':n>.25?'#b08ae0':'#4a3f7c')}g.restore();
    brilho(x-r*.4,y-r*.4,r*(.3+v*.4))},
  ceu(t,p,e,i,go,v){const sx=-v*34,q=clamp(t/M.duracao),forte=clamp(Math.max(i,go<2?1-go/2:0));
    g.drawImage(this.ceuA,0,0);g.globalAlpha=forte;g.drawImage(this.ceuB,0,0);g.globalAlpha=1;
    g.globalAlpha=.8;rola(this.neb,t*4+sx*.4,30);g.globalAlpha=1;
    // estrelas; na decolagem viram riscos de velocidade
    const vel=go<1.7?(1-go/1.7):0;
    for(let k=0;k<90;k++){const x=mod(rnd(k+3)*W+sx*(.2+rnd(k)*.4),W),y=mod(rnd(k+101)*HOR+t*(2+rnd(k+9)*6)+(go<1.7?go*190*(1-go/3.4):0),HOR),a=.45+.55*Math.abs(Math.sin(t*2+k));
      ret(x,y,2,2+vel*vel*26,`rgba(235,230,255,${a})`)}
    // Vênus cresce ao longo do trecho: é o destino
    const rv=34+q*46+p.v*2;const vx=438+sx*.3,vy=188+q*14;luz(vx,vy,rv*2.1,rv*2.1,'#ffb05a',.3+p.v*.15*e);g.drawImage(this.venus,vx-rv,vy-rv,rv*2,rv*2);
    // a Terra vai ficando para trás
    const rt=40-q*24;g.drawImage(this.terra,78+sx*.3-rt,62-q*20-rt,rt*2,rt*2);
    // contagem regressiva até o próximo dourado
    const prox=OUROS.find(o=>o>t),falta=prox===undefined?99:Math.ceil(prox-t),E='#0d0820';
    const px=70+sx*.15,py=164;ret(px-52,py-24,104,50,E);ret(px-48,py-20,96,42,'#2a1f48');ret(px-44,py-16,88,34,'#0a0616');
    const lanca=go<1.7,urg=falta<=3;
    texto(lanca?'GO!':'T-'+(falta>9?falta:'0'+falta),px,py-10,lanca?4:3,lanca?'#ffd84a':urg?'#ff3fa4':'#2fc4ff');
    for(let k=0;k<10;k++)ret(px-44+k*9,py+30,7,5,!lanca&&falta<=10&&k<10-falta+1?(urg?'#ff3fa4':'#2fc4ff'):'#2a1f48');
    this.globo(W/2+sx*.6+Math.sin(t*.7)*4,58,17,t,p.v);linha([[W/2+sx*.6,0],[W/2+sx*.6+Math.sin(t*.7)*4,41]],'#8f86c4',2);
    rola(this.horiz,sx*.7,HOR-78);
    // plataforma: o foguete espera, solta fumaça e decola no dourado
    const bx=104+sx*.8,by=HOR+4;poe(this.s.torre,bx-40,by,.46);
    const sobe=go<1.7?go*go*150:0,volta=go>=1.7&&go<2.5?(go-1.7)/.8:1,aquece=falta<=5?1-(falta-1)/5:0;
    g.globalAlpha=volta;this.foguete(bx,by-8-sobe,.6,t,go<1.7?1:aquece*.45);g.globalAlpha=1;
    const fum=go<1.7?1-go/1.7:aquece*.6;if(fum>0)for(let k=0;k<12;k++){const f=mod(t*.9+rnd(k+4),1),s=k%2?1:-1;g.globalAlpha=(1-f)*fum*.85;elipse(bx+s*f*(30+rnd(k)*60),by-6-f*rnd(k+8)*30,6+f*22,5+f*16,k%3?'#d9d2f4':'#f0b8d8');g.globalAlpha=1}},
  neblina(t,p,e,i){const q=g.createLinearGradient(0,HOR-24,0,HOR+70);q.addColorStop(0,'rgba(120,80,200,0)');q.addColorStop(.32,`rgba(${mix(90,230,i)|0},${mix(90,80,i)|0},${mix(200,170,i)|0},${.45+p.v*.18*e})`);q.addColorStop(1,'rgba(26,15,54,0)');g.fillStyle=q;g.fillRect(-12,HOR-24,W+24,96)},
  // tripulação dançando, cada um com sua cor
  astronauta(t,v,k,cor,escuro){const E='#0d0820',b=Math.floor(t*M.bpm/60+k)%2?1:-1,x=b*v*8,q=v*8;
    for(const s of [-1,1]){membro([[x+s*13,-56+q*.4],[s*(21+q),-32],[s*20,-10]],'#e9e5fa',15);poli([[s*20-16,0],[s*20+16,0],[s*20+11,-15],[s*20-11,-15]],cor,E,3)}
    ret(x-29,-112+q,58,46,escuro);poli([[x-24,-54+q*.5],[x+24,-54+q*.5],[x+28,-110+q],[x-28,-110+q]],'#f4f1ff',E,4);ret(x-14,-94+q,28,16,E);for(let n=0;n<3;n++)ret(x-11+n*9,-90+q,6,8,n===mod(Math.floor(t*4)+k,3)?'#ffd84a':cor);ret(x-24,-64+q*.6,48,8,cor);
    for(const s of [-1,1]){const alto=b===s,m=[x+s*(alto?54:46),alto?-168+q:-76+q];membro([[x+s*26,-102+q],[x+s*44,alto?-124+q:-90+q],m],'#e9e5fa',13);elipse(m[0],m[1],10,10,cor,E,0,3);if(alto)brilho(m[0]+s*9,m[1]-12,5+v*7)}
    elipse(x,-138+q*1.4,32,30,'#f4f1ff',E,0,4);elipse(x,-137+q*1.4,23,19,'#1c1446',E,0,3);
    g.save();g.beginPath();g.ellipse(x,-137+q*1.4,22,18,0,0,TAU);g.clip();linha([[x-24,-130+q*1.4],[x+8,-160+q*1.4]],cor,7);linha([[x-8,-118+q*1.4],[x+24,-148+q*1.4]],'rgba(255,255,255,.55)',3);g.restore();
    for(const s of [-1,1])elipse(x+s*32,-137+q*1.4,6,11,cor,E,0,3)},
  alien(t,v,k){const E='#0d0820',a=Math.sin(t*M.bpm/60*Math.PI+k)*.5,y=-v*10;
    for(const s of [-1,1])membro([[s*12,-34+y],[s*18,-4]],'#5ed98a',10);elipse(0,-52+y,26,28,'#5ed98a',E,0,4);ret(-22,-50+y,44,9,'#ff3fa4');
    membro([[-22,-60+y],[-42,-46+y],[-46,-28+y]],'#5ed98a',9);membro([[22,-62+y],[46,-74+y],[46+a*38,-112+y]],'#5ed98a',9);elipse(46+a*38,-114+y,10,11,'#8ff0b0',E,0,3);
    elipse(0,-102+y,38,30,'#8ff0b0',E,0,4);for(const s of [-1,1]){elipse(s*15,-104+y,11,14,'#140c2c',null,s*.4);brilho(s*15-3,-110+y,4);linha([[s*14,-128+y],[s*22,-150+y+a*s*8]],E,6);linha([[s*14,-128+y],[s*22,-150+y+a*s*8]],'#5ed98a',3);elipse(s*22,-152+y+a*s*8,6,6,'#ffd84a',E,0,2)}
    g.beginPath();g.arc(0,-90+y,9,.2,Math.PI-.2);g.strokeStyle=E;g.lineWidth=3;g.stroke()},
  nObjetos:6,
  objeto(tp,t,v,k,lado,go){const E='#0d0820';
    if(tp===0)this.astronauta(t,v,k,mod(k,2)?'#ff3fa4':'#2fc4ff',mod(k,2)?'#7a0f55':'#0a4f8c');
    else if(tp===1){poe(this.s.caixas);luz(0,-40,44+v*20,44+v*20,'#ff3fa4',v*.5);luz(0,-132,40+v*18,40+v*18,'#2fc4ff',v*.5)}
    else if(tp===2)this.alien(t,v,k);
    else if(tp===3){linha([[0,0],[0,-150]],E,11);linha([[0,0],[0,-150]],'#8f86c4',5);poli([[-24,0],[24,0],[14,-14],[-14,-14]],'#3b3568',E,4);this.globo(0,-178,30,t+k,v)}
    else if(tp===4){poe(this.s.antena);for(let n=1;n<=3;n++){const f=mod(t*1.5+n/3,1);g.globalAlpha=1-f;g.beginPath();g.arc(-26,-149,12+f*36,Math.PI*.95,Math.PI*1.55);g.strokeStyle='#ff8ad0';g.lineWidth=3;g.stroke();g.globalAlpha=1}}
    else{ret(-40,-10,80,10,'#3b3568');ret(-40,-10,80,3,'#8f86c4');this.foguete(0,-20-(go<1.7?go*go*120:0),1.05,t+k,go<1.7?1:v*.25)}},
  // postes: balizas de decolagem
  poste(t,v,k,lado,go){const E='#0d0820',c=go<1.5?'#ffd84a':mod(k,2)?'#2fc4ff':'#ff3fa4';poli([[-12,0],[12,0],[6,-26],[-6,-26]],'#4b4380',E,3);ret(-9,-30,18,5,'#e4defb');
    elipse(0,-38,9,11,c,E,0,3);elipse(-3,-42,3,3,'#fff');luz(0,-38,32,38,c,.25+v*.6)},
  // estilhaços: estrelas e cacos de espelho
  particula(x,y,d,vida,i,c,r){const z=(7+r*10)*vida+3;g.save();g.translate(x,y);g.rotate(d*8*(r-.5)*3+i);
    if(i%2){poli([[-z,-z*.7],[z,-z*.4],[z*.3,z]],i%4===1?'#eaf8ff':c[2],'#0d0820',2);brilho(0,0,z*.7)}else estrela(0,0,z*1.3,c[0],'#fff',5,.45);g.restore()},
  // focos de discoteca varrendo os cantos
  frente(t,p,e,i){for(const s of [-1,1]){const x=W/2+s*(W/2+10),a=Math.sin(t*.9+s)*.18;soma(.06+i*.07+p.v*.03,()=>poli([[x,0],[x-s*(150+a*200),HOR+230],[x-s*(70+a*200),HOR+270]],s<0?'#ff3fa4':'#2fc4ff'))}},
  // capa: astronauta de topete anos 80 tocando teclado de alça, dando tchau
  mascote(t){const E='#0d0820',P='#f4f1ff';
    for(const s of [-1,1]){membro([[s*24,-92],[s*44,-56],[s*40,-22]],P,30);poli([[s*40-30,0],[s*40+30,0],[s*40+22,-30],[s*40-20,-30]],s<0?'#ff3fa4':'#2fc4ff',E,5);ret(s*40-28,-8,56,6,'#ffd84a')}
    ret(-58,-188,116,84,'#4a3f7c');poli([[-44,-84],[44,-84],[54,-184],[-54,-184]],P,E,6);ret(-43,-100,86,14,'#ff3fa4');
    membro([[48,-168],[88,-176],[98,-232]],P,26);elipse(100,-242,19,19,'#2fc4ff',E,0,5);for(let n=0;n<4;n++)linha([[88+n*8,-252],[84+n*11,-276]],E,11),linha([[88+n*8,-252],[84+n*11,-276]],'#2fc4ff',6);
    g.save();g.translate(-8,-132);g.rotate(-.24);poli([[-84,-22],[52,-22],[64,22],[-84,22]],'#ff3fa4',E,6);poli([[52,-14],[126,-10],[126,6],[60,14]],'#c9c4e8',E,5);for(let n=0;n<5;n++)ret(78+n*9,-6,5,6,'#2fc4ff');
      ret(-72,-4,116,20,'#fff');for(let n=0;n<13;n++)ret(-72+n*9,-4,1,20,E);for(const n of [1,2,4,5,6,8,9,11,12])ret(-75+n*9,-4,5,11,E);g.restore();
    membro([[-48,-166],[-86,-128],[-50,-116]],P,26);elipse(-46,-116,16,15,'#ff3fa4',E,0,5);
    elipse(0,-238,66,62,'#bfe6ff',E,0,6);
    // rosto e topete dentro do capacete
    g.save();g.beginPath();g.ellipse(0,-238,58,54,0,0,TAU);g.clip();ret(-62,-296,124,118,'#1c1446');
    for(const [x,y,r] of [[-36,-232,22],[36,-232,22],[-30,-258,24],[30,-258,24],[0,-270,28]])elipse(x,y,r,r,'#c4702c',E,0,4);
    elipse(0,-228,32,36,'#f2bd90',E,0,4);for(const [x,y,r] of [[-18,-262,13],[2,-266,15],[20,-260,12]])elipse(x,y,r,r*.8,'#e08c38');
    for(const s of [-1,1]){elipse(s*13,-234,6,8,'#140c2c');brilho(s*13-2,-237,3);linha([[s*6,-248],[s*21,-250]],E,4)}
    elipse(0,-210,13,9,'#5a1030',E,0,3);ret(-9,-217,18,4,'#fff');linha([[-52,-222],[-24,-282]],'rgba(255,255,255,.4)',9);g.restore();
    for(const s of [-1,1])elipse(s*66,-238,10,22,'#ff3fa4',E,0,5);linha([[30,-292],[46,-322]],E,9);linha([[30,-292],[46,-322]],P,4);elipse(48,-325,9,9,'#ffd84a',E,0,4);brilho(48,-325,14)},
  // quem aperta: bota lunar com sola que acende
  apertador(cor,a){return sprite(230,370,115,300,()=>{const E='#0d0820',[c,esc_,cl]=cor,P='#f1eefc',S='#aaa3d0';
    luz(0,-130,a?125:100,a?170:140,c,a?.9:.35);
    poli([[-52,84],[-42,-6],[42,-6],[52,84]],P,E,6);for(const y of [16,38,60])linha([[-44-y*.1,y],[0,y+9],[44+y*.1,y]],S,6);
    ret(-46,-10,92,20,c);ret(-46,-10,92,5,cl);
    const bota=(k,dy)=>{g.beginPath();g.moveTo(-50*k,-12);g.bezierCurveTo(-60*k,-70,-72*k,-130,-66*k,-168+dy);g.bezierCurveTo(-60*k,-238+dy,60*k,-238+dy,66*k,-168+dy);g.bezierCurveTo(72*k,-130,60*k,-70,50*k,-12);g.closePath()};
    const dy=a?14:0;bota(1.12,dy-6);g.fillStyle=a?cl:c;g.fill();g.strokeStyle=E;g.lineWidth=7;g.stroke();
    bota(.9,dy+10);g.fillStyle=P;g.fill();g.lineWidth=4;g.stroke();
    g.beginPath();g.moveTo(-50,-166+dy);g.bezierCurveTo(-46,-222+dy,46,-222+dy,50,-166+dy);g.bezierCurveTo(20,-182+dy,-20,-182+dy,-50,-166+dy);g.fillStyle=esc_;g.fill();g.stroke();
    linha([[-30,-199+dy],[0,-208+dy],[30,-199+dy]],c,6);
    for(const [y,w] of [[-138,56],[-96,50],[-52,44]]){ret(-w-3,y-3,w*2+6,22,E);ret(-w,y,w*2,16,S);ret(-w,y,w*2,4,'#fff');ret(-14,y-2,28,20,E);ret(-11,y+1,22,14,c);ret(-8,y+3,16,3,cl)}
    estrela(0,-163+dy,13,'#ffd84a',E);
    for(const s of [-1,1])for(let n=0;n<5;n++){const y=-170+n*32+dy*(n<2),x=s*(68-n*3.5);elipse(x,y,5,5,a?'#fff':cl,E,0,2);if(a)luz(x,y,18,18,c,.9)}},{grao:.12,vol:.32})}
};

/* ---------- padrão cheio: festa espacial, foguetes na torre, radar e portal de contagem ---------- */
(()=>{const {E,cx,li,gente,olhos,boca,portal,predio,lampadas}=KIT,C=['#ff4fc0','#30c8ff','#ffd23c'];
  Object.assign(TEMAS.contagem,{atos:[['#ff7a30',.55],['#20d8c8',.55],['#ffcc30',.45],['#4060ff',.55]],giro:.85,
  plateia:[
    // astronauta
    {w:95,h:125,d(a,c){const y=a?-6:0;for(const s of [-1,1]){li([[s*9,-30+y],[s*(a?18:10),-6]],'#eef0ff',11);elipse(s*(a?20:11),-4,11,6,C[c],E,0,3);li([[s*17,-54+y],[s*(a?36:30),(a?-88:-36)+y]],'#eef0ff',10);elipse(s*(a?36:30),(a?-90:-34)+y,7,7,C[c],E,0,2.5)}cx(0,-24+y,42,38,'#eef0ff');ret(-10,-50+y,20,12,E);ret(-8,-48+y,6,4,'#ff4040');ret(1,-48+y,6,4,'#40ff80');elipse(0,-80+y,26,24,'#eef0ff',E,0,4);elipse(0,-79+y,18,15,'#1a2a6a',E,0,3);linha([[-10,-86+y],[-2,-90+y]],'#fff',4);elipse(6,-76+y,5,4,C[c])}},
    // ET de três olhos
    {w:95,h:120,d(a,c){const k=['#7ae85a','#c07aff','#ff9a4a'][c],y=a?-6:0;for(const s of [-1,1]){li([[s*8,-24+y],[s*14,-4]],k,7);li([[s*12,-42+y],[s*34,a?-78:-26]],k,6);li([[s*10,-88+y],[s*20,-108+y]],k,3);elipse(s*20,-110+y,5,5,C[c],E,0,2)}elipse(0,-36+y,15,18,k,E,0,3.5);elipse(0,-72+y,28,22,k,E,0,4);for(const x of [-13,0,13])elipse(x,-76+y,6,8,'#fff',E,0,2),elipse(x+1,-74+y,3,4,E);boca(0,-60+y,6,a)}},
    // dançarina anos 80 com polainas
    {w:95,h:125,d(a,c){gente(a,{p:['#e8b088','#8a5a3a','#f4c8a0'][c],r:C[c],c:C[(c+1)%3],k:['#ffd23c','#2a1820','#c04a20'][c],t:'black',h:y=>ret(-24,-90+y,48,6,C[(c+2)%3])})}},
    // caixa de som com luzinhas
    {w:90,h:110,fixo:1,d(a,c){cx(0,0,58,92,'#2a2050');for(const [y,r] of [[-28,20],[-68,14]]){elipse(0,y,r+(a?3:0),r+(a?3:0),C[c],E,0,4);elipse(0,y,r*.5,r*.5,'#1a1030',E,0,2)}lampadas([[-22,-86],[0,-88],[22,-86]],a,C,4)}},
    // globo espelhado no tripé
    {w:90,h:125,fixo:1,d(a,c){for(const x of [-20,0,20])li([[0,-44],[x,0]],'#8a90c0',4);luz(0,-72,60,60,C[c],.6);elipse(0,-72,30,30,'#c8d0ff',E,0,4);for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)if(i*i+j*j<7)ret(i*11-4,-72+j*11-4,9,9,(i+j+a&1)?'#fff':C[(i+j+c+9)%3]);brilho(-10,-84,9)}},
    // robozinho sobre esteira
    {w:90,h:110,d(a,c){cx(0,0,50,16,'#3a3a5a');for(const x of [-15,0,15])elipse(x,-8,5,5,'#aab',E,0,2);cx(0,-16,40,34,'#d8dcf4');elipse(0,-32,8,8,C[c],E,0,2);for(const s of [-1,1])li([[s*20,-40],[s*34,a?-70:-28]],'#8a90c0',5);cx(0,-54,46,30,C[c]);ret(-16,-76,32,14,E);ret(a?-12:-14,-73,8,8,'#fff');ret(a?6:4,-73,8,8,'#fff');li([[0,-84],[0,-96]],'#8a90c0',3);elipse(0,-98,5,5,'#ff4040',E,0,2)}}],
  marcos:[
    // foguete na torre de lançamento
    {w:260,h:430,luz:'#ff9a40',d(a,c){for(const x of [58,112])li([[x,0],[x,-360]],'#c03a50',9);for(let i=0;i<9;i++)li([[58,-i*40],[112,-i*40-40]],'#e85a6a',5,4);for(const y of [-150,-270])li([[20,y],[60,y]],'#c03a50',10);
      for(const s of [-1,1])poli([[-20+s*34,-20],[-20+s*76,-8],[-20+s*70,-60],[-20+s*36,-112]],C[c],E,5);poli([[-56,-30],[16,-30],[22,-240],[-20,-380],[-62,-240]],'#f4f4ff',E,6);poli([[22,-240],[-20,-380],[-62,-240]],C[c],E,5);for(const y of [-206,-150]){elipse(-20,y,17,17,'#30c8ff',E,0,5);elipse(-25,y-5,5,5,'#fff')}ret(-54,-96,68,12,C[c]);lampadas([[-20,-60]],a,['#ffd23c'],7);chama(-20,12,60,50+a*22,a*2,c);for(const x of [-70,30])elipse(x,-2,30,14,'#d8c8e8',E,0,3)}},
    // antena parabólica
    {w:260,h:360,luz:'#30c8ff',d(a,c){for(const s of [-1,1])li([[0,-170],[s*60,0]],'#8a90c0',13);li([[0,-170],[0,0]],'#8a90c0',13);for(const y of [-50,-110])li([[-24,y],[24,y]],'#8a90c0',6);cx(0,0,150,26,'#3a3270');g.save();g.translate(0,-230);g.rotate(-.5+a*.05);elipse(0,0,112,72,'#d8dcf4',E,0,6);elipse(0,6,88,52,'#a0a8d8',E,0,4);for(let i=-2;i<=2;i++)linha([[i*34,-40],[i*30,50]],'#8088c0',3);li([[0,10],[0,-84]],'#eef0ff',7);elipse(0,-90,13,13,a?'#ff4040':'#ffd23c',E,0,4);luz(0,-90,50,50,'#ff4fc0',a?.9:.4);g.restore()}},
    // pirâmide-discoteca
    {w:300,h:340,luz:'#ff4fc0',d(a,c){for(let i=0;i<6;i++){const w=270-i*42,y=-i*42;poli([[-w/2,y],[w/2,y],[w/2-21,y-42],[-w/2+21,y-42]],(i+a)%2?C[(i+c)%3]:'#2a1a60',E,5);for(let k=-2;k<=2;k++)if(Math.abs(k)*34<w/2-26)ret(k*34-9,y-30,18,16,(i+k+a&1)?'#fff6b0':'#120a30')}li([[0,-252],[0,-290]],'#fff',6);estrela(0,-306,26,'#ffd23c',E);luz(0,-306,80,80,'#ffd23c',.6)}}],
  arco:{w:800,h:760,luz:'#30c8ff',d(a){portal(650,s=>{cx(0,0,74,640,'#2a2458',7);for(let i=0;i<8;i++){poli([[-28,-24-i*76],[28,-60-i*76],[28,-40-i*76],[-28,-4-i*76]],(i+a)%2?'#ffd23c':'#ff7a30');}for(let i=0;i<6;i++)elipse(0,-80-i*100,13,13,(i+a)%2?'#ff4040':'#5a1a30',E,0,4)},
    ()=>{poli([[-370,-50],[370,-50],[340,50],[-340,50]],'#352c70',E,8);ret(-210,-36,420,72,'#120a30');texto(a?'LIFT OFF':'3 2 1 GO',W/2-W/2,-18,6,a?'#ffd23c':'#30c8ff');for(const s of [-1,1]){lampadas(Array.from({length:4},(_,i)=>[s*(232+i*28),0]),a,C,10);poli([[s*300,-50],[s*340,-50],[s*330,-104]],C[0],E,5)}})}},
  voadores:[
    {w:130,h:80,ritmo:6,d(a,c){luz(0,20,60,30,C[c],.7);elipse(0,-10,24,22,'#b8f0ff',E,0,4);elipse(0,-8,9,9,'#7ae85a',E,0,2);elipse(0,6,54,17,'#c8c8f0',E,0,4);lampadas([[-36,7],[-12,11],[12,11],[36,7]],a,C,5)}},
    {w:150,h:70,d(a,c){for(const s of [-1,1]){poli([[s*18,-14],[s*66,-20],[s*66,14],[s*18,10]],'#3060d0',E,4);for(let i=1;i<4;i++)linha([[s*(18+i*12),-15],[s*(18+i*12),11]],'#9ac0ff',2)}cx(0,18,32,38,'#ffd23c');elipse(0,-2,8,8,a?'#ff4040':'#fff',E,0,3)}},
    {w:90,h:90,modo:'gira',d(a,c){poli([[-34,-8],[-18,-32],[14,-34],[36,-10],[30,22],[2,34],[-28,24]],['#8a6a9a','#6a7ab0','#b08a6a'][c],E,4);for(const [x,y,r] of [[-10,-8,9],[14,8,7],[-6,18,5]])elipse(x,y,r,r,'#3a2a50',null)}},
    {w:180,h:60,d(a,c){for(let i=0;i<4;i++)poli([[20,-14+i*6],[-80+i*8,-4+i*4+a*4],[20,-6+i*8]],[C[c],'#fff',C[(c+1)%3],'#ffd23c'][i]);estrela(34,0,24,'#fff6b0',E)}}]})})();
