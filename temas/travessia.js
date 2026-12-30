/* ================= TRAVESSIA: cavalgada da noite de inverno ao amanhecer em chamas, sobre um braço de guitarra gigante ================= */
TEMAS.travessia={
  nevoa:'#2a1838',nevoaMax:.7,amb:1,vinheta:.5,
  cores:[['#2fc4ff','#0a4f94','#d8f6ff'],['#ff2f55','#820a26','#ffc4ce']],destaque:'#ffb02e',barra:'#ff7a2a',
  intro:['RIDE INTO','THE FIRE'],unidade:'RIFFS',elogios:['BLAZING!','FEARLESS!','SHREDDING!','MYTHIC!','LEGEND!'],ouroTxt:['GOLDEN!','PHOENIX!','GLORY!'],
  // ícones: cristal de gelo e chama
  icones:[()=>{for(let k=0;k<6;k++){const a=k*TAU/6,c=Math.cos(a),s=Math.sin(a);for(const [col,lw] of [['#04213f',13],['#ffffff',6]]){linha([[0,0],[c*40,s*40]],col,lw);
        for(const d of [-1,1])linha([[c*22,s*22],[c*22+Math.cos(a+d*.8)*14,s*22+Math.sin(a+d*.8)*14]],col,lw)}}estrela(0,0,13,'#bfeaff','#04213f',6,.6)},
    ()=>{poli([[2,-46],[16,-20],[28,-28],[34,4],[25,30],[0,42],[-25,30],[-34,4],[-22,-22],[-13,-4]],'#fff2d6','#3f0210',4);poli([[1,-14],[15,10],[11,29],[0,34],[-13,28],[-15,8],[-5,14]],'#ffae2a')}],
  texBotao:(u,v)=>{const [b]=pedras((u+1)/2,(v+1)/2,4,4);return b<.07?.6:(fbm((u+1)/2,(v+1)/2,7,7,3)-.5)*.85},
  // pista: braço de guitarra (ébano, trastes de prata, seis cordas); borda: aço rebitado com brasas
  pistaPx(u,v,x,y){const a=borda(u);
    if(a>236&&a<276){if(a<241||a>271)return pal(['#1a1420','#6a5c70','#c0b4c4','#fff0e0'],(v*64)%1<.5?.8:.4,x,y);
      const cy=(v*64)%1,d=Math.hypot((a-256)/11,(cy-.5)*3.2);if(d<.5)return [255,214,150,150];if(d<.75)return rgb('#120a10');
      return fbm(u,v,24,160,3)>.62?[255,110,30,190]:pal(['#1c121a','#2c1e26','#43303a'],fbm(u,v,40,200,3),x,y)}
    if(a>=276)return pal(['#08050a','#150c12','#241418'],fbm(u,v,20,150,3),x,y);
    const q=u*2-1;
    for(let k=0;k<6;k++){const c=(k-2.5)*.135,dist=Math.abs(q-c)*LARG,g_=1.3+(5-k)*.28;
      if(dist<g_)return dist<g_*.45?[232,226,240,95]:[140,128,156,30];if(q>c&&dist<g_+3)return rgb('#08040a')}
    const tr=(v*26)%1;if(tr<.035)return tr<.018?[244,240,255,70]:[150,142,170,25];if(tr<.06)return rgb('#07040a');
    const casa=Math.floor(v*26),m=casa%2===0?Math.abs(u-.5)*7+Math.abs(tr-.53)*2.6:9;
    if(casa%8===0){const m2=Math.abs(Math.abs(u-.5)-.19)*11+Math.abs(tr-.53)*2.6;if(m2<.8)return [150,152,184,20]}else if(m<.85)return m<.6?[150,152,184,20]:[92,96,128,0];
    return pal(['#0d0709','#160c0e','#211214','#2e1a19'],fbm(u,v,36,40,4)*1.3-.15,x,y)},
  // chão: neve rachada com fogo por baixo
  chaoPx(u,v,x,y){const [b]=pedras(u,v,6,40),n=fbm(u,v,8,56,4),quente=fbm(u,v,3,18,3);
    if(quente>.54&&b<.085){const k=1-b/.085;return [255,70+170*k,16+80*k,110+140*k]}
    if(quente>.54&&b<.17)return pal(['#1a0a10','#3a1418','#6a2620'],n,x,y);
    const d=fbm(u,v,3,14,3);return pal(['#232a52','#36437a','#55689e','#7f94c2','#afc2e2','#dde8f8'],n*.55+d*.9-.3+(b<.06?-.25:0),x,y)},
  chaoCor(rep){for(let i=0;i<26;i++)rep(i*TH/26+rnd(i)*50,()=>{const x=30+rnd(i+4)*450;g.save();g.translate(x,0);g.rotate(rnd(i+9)*6.28);
    linha([[0,-26],[0,30]],'#20141c',6);linha([[-13,-14],[13,-14]],'#20141c',6);linha([[0,-24],[0,28]],'#8d97b4',2.5);g.restore()})},
  prepara(){this.ceuA=ceuDe(['#030620','#07103a','#10245c','#1d427e','#3a6c9e','#8fb6cc'],.07);
    this.ceuB=ceuDe(['#140420','#3a0a30','#7c1230','#c8321c','#f47a1c','#ffd060'],.1);
    this.n1=nuvens(150,5,.44,['#141c46','#2c3e74','#5c76a8'],.85);this.n2=nuvens(130,7,.43,['#3a0a26','#8a1c22','#e05a1c','#ffb040']);
    this.s1=serra(132,7,.42,.5,['#26345f','#3e5286','#7a92bc','#c4d6ee'],'#eef6ff');this.s2=serra(86,12,.4,.42,['#0c0a1c','#151232','#242050'],'#7c6ea8');
    const S=this.s={},E='#08060e';
    S.forte=sprite(260,170,130,166,()=>{const P='#171026';for(const [x,w,h] of [[-112,34,86],[-66,30,128],[-22,46,100],[40,28,146],[84,34,74]]){poli([[x,0],[x,-h],[x+6,-h+8],[x+w*.35,-h-6],[x+w*.6,-h+10],[x+w,-h-2],[x+w,0]],P,E,3);
      for(let k=0;k<3;k++)ret(x+w/2-3,-h+22+k*22,6,10,'#ffae3a')}poli([[-124,0],[-118,-40],[120,-34],[128,0]],'#100a1c')},{grao:.3,vol:.4});
    S.pinheiro=sprite(140,210,70,204,()=>{ret(-8,-30,16,30,'#3a2420');for(let k=0;k<5;k++){const y=-22-k*30,w=62-k*10;poli([[-w,y],[0,y-52],[w,y]],'#143a46',E,4);
      poli([[0,y-52],[-w*.62,y-20],[-w*.34,y-25],[-w*.1,y-16],[w*.2,y-27],[w*.62,y-20]],'#dbe8fa')}elipse(0,0,46,9,'#cdddf4')},{grao:.3,vol:.45});
    S.estandarte=['#2fc4ff','#ff2f55'].map((c,i)=>sprite(120,230,60,224,()=>{ret(-4,-206,8,206,E);ret(-2,-204,4,202,'#8a6a48');poli([[-12,-206],[0,-222],[12,-206]],'#e8e2f0',E,3);
      poli([[-44,-198],[44,-198],[44,-92],[30,-108],[22,-72],[8,-96],[-2,-66],[-16,-100],[-30,-80],[-44,-112]],c,E,4);ret(-44,-198,88,10,'#ffc928');
      g.save();g.translate(0,-146);g.scale(.72,.72);this.icones[i]();g.restore();elipse(0,0,24,7,'#cdddf4',E,0,2)},{grao:.3,vol:.4}));
    S.amp=sprite(130,180,65,176,()=>{for(const y of [0,-84]){ret(-58,y-82,116,82,E);ret(-54,y-78,108,74,'#2a2030');ret(-54,y-78,108,15,'#c9b074');for(let i=0;i<6;i++)elipse(-40+i*11,y-70,3.5,3.5,E);ret(30,y-74,18,7,'#ff3b2c');
      for(let a=-50;a<52;a+=5)ret(a,y-60,1,52,'#4a3c52');for(const s of [-1,1])for(const q of [-78,-12])ret(s*51-4,y+q,8,8,'#d8d0e0')}},{grao:.25,vol:.4});
    S.fliper=sprite(120,200,60,196,()=>{poli([[-44,0],[-44,-92],[-52,-108],[-40,-120],[-42,-184],[42,-184],[40,-120],[52,-108],[44,-92],[44,0]],'#4a1c74',E,5);
      ret(-38,-180,76,22,'#ffb02e');texto('SHRED',0,-176,2,'#ffffff');ret(-34,-154,68,44,E);
      poli([[-48,-106],[48,-106],[40,-90],[-40,-90]],'#2a1044',E,3);elipse(-20,-100,7,5,'#ff2f55',E,0,2);for(const [x,c] of [[4,'#2fc4ff'],[18,'#ffe04a'],[32,'#46e27a']])elipse(x,-99,5,4,c,E,0,2);
      poli([[-44,-72],[-10,-84],[-24,-58],[14,-46],[-44,-24]],'#ff7a2a');ret(-20,-20,16,12,E);ret(6,-20,16,12,E)},{grao:.2,vol:.4});
    S.espada=sprite(110,200,55,190,()=>{poli([[-9,-4],[-12,-112],[12,-112],[9,-4]],'#c6d2ec',E,4);ret(-2,-108,4,96,'#7c8ab0');poli([[-40,-112],[40,-112],[30,-126],[-30,-126]],'#c9a24a',E,4);
      ret(-7,-160,14,34,'#4a2420');for(let y=-156;y<-128;y+=9)ret(-7,y,14,3,'#c9a24a');elipse(0,-168,12,12,'#ffcf4a',E,0,4);elipse(0,2,34,10,'#dbe8fa',E,0,3)},{grao:.25,vol:.4})},
  fogo(x,y,w,h,t,k,frio){const cs=frio?['#1450c8','#1e8cff','#5ad4ff','#e8fcff']:['#b81a10','#f4560f','#ffb01f','#fff3a6'];
    [1,.76,.5,.26].forEach((q,j)=>{const p=[],N=7;for(let i=0;i<=N;i++){const a=i/N,b=Math.sin(a*Math.PI);p.push([x+(a-.5)*w*q*1.15+Math.sin(t*9+k+i)*2*b,y-h*q*b*(i%2?.72+.3*Math.sin(t*13+i*2+k):1)*(.85+.2*Math.sin(t*7+k*3+i))])}poli(p,cs[j])})},
  // fênix original: asas batem no ritmo
  fenix(x,y,k,t,bate){g.save();g.translate(x,y);g.scale(k,k);luz(0,0,190,130,'#ff8a1a',.55);
    for(const s of [-1,1]){g.save();g.scale(s,1);for(const [cor,m] of [['#b81a18',1],['#f4560f',.78],['#ffb01f',.55],['#fff0a0',.3]]){
      const p=[[6,-8]];for(let i=1;i<=6;i++){const f=i/6;p.push([f*150*(.5+m*.5),-8-Math.sin(f*2.4)*54*m-bate*62*f]);p.push([f*150*(.5+m*.5)-10,10-Math.sin(f*2.4)*20*m-bate*48*f+Math.sin(t*10+i)*3+22*m])}
      p.push([8,18]);poli(p,cor,m===1?'#2a0408':null,3)}g.restore()}
    for(let i=-2;i<=2;i++){const p=[[i*4,14]];for(let n=1;n<=5;n++)p.push([i*(6+n*6)+Math.sin(t*6+n+i)*5,14+n*(20-Math.abs(i)*3)]);linha(p,'#f4560f',8-Math.abs(i));linha(p,'#ffd24a',3)}
    elipse(0,2,15,24,'#ff8a1a','#2a0408',0,3);elipse(0,-26,11,11,'#ffc02e','#2a0408',0,3);poli([[-5,-24],[0,-10],[5,-24]],'#fff3a6','#2a0408',2);
    for(const s of [-1,1]){ret(s*5-2,-30,4,4,'#2a0408')}for(let i=-1;i<=1;i++)poli([[i*5-3,-35],[i*11,-52+Math.abs(i)*6],[i*5+3,-35]],'#ff5a14');g.restore()},
  cavaleiro(x,y,k,t,f){const c='#0b0716',q=Math.sin(t*11+f);g.save();g.translate(x,y+Math.abs(q)*-4);g.scale(k,k);
    for(const [a,b,d] of [[-22,q,1],[-12,-q,0],[16,-q,1],[26,q,0]])linha([[a,-20],[a+b*11,-9],[a+b*18,2]],c,5);
    elipse(0,-26,32,13,c);poli([[20,-30],[36,-56],[48,-54],[54,-42],[42,-40],[32,-22]],c);linha([[-30,-28],[-46,-24+q*5],[-52,-14+q*7]],c,6);
    poli([[-8,-34],[10,-36],[8,-62],[-4,-62]],c);elipse(3,-69,8,8,c);linha([[8,-52],[20,-88]],c,3);
    poli([[20,-88],[-10,-84+q*5],[20,-72]],f%2?'#ff2f55':'#2fc4ff');poli([[-4,-58],[-30,-52+q*6],[-6,-40]],'#5a1030');g.restore()},
  ceu(t,p,e,i,go,v){const sx=-v*34;i=this.manha(t,i);g.drawImage(this.ceuA,0,0);g.globalAlpha=i;g.drawImage(this.ceuB,0,0);g.globalAlpha=1;
    const noite=1-i;
    for(let k=0;k<60;k++){const b=.5+.5*Math.sin(t*2+k*9),x=mod(rnd(k)*W+sx*.2,W),y=rnd(k+31)*190;g.globalAlpha=.25+.75*noite;if(k%12===0)brilho(x,y,2+b*5,'#e6f4ff');else ret(x,y,2,2,b>.5?'#fff':'#8aa0d8')}g.globalAlpha=1;
    // aurora do inverno
    if(noite>.05)soma(noite*(.34+p.v*.12),()=>{for(let k=0;k<3;k++)for(let x=-10;x<W+10;x+=9){const y=104+k*30+Math.sin(x*.014+t*.5+k*2)*24+Math.sin(x*.041-t*.8)*9,h=34+30*vn(x*.03+t*.4,k,64,8);ret(x,y-h,7,h,k===1?'#2a9aff':'#24e0a0');ret(x,y-6,7,8,'#8affd8')}});
    // sol nascendo
    const sol=W/2+sx*.4;luz(sol,HOR-30,300,200,'#ff9a30',i*(.55+p.v*.2));if(i>.1){g.globalAlpha=i;elipse(sol,HOR-42,66,66,'#ffd460');elipse(sol,HOR-42,50,50,'#fff2b8');g.globalAlpha=1}
    g.globalAlpha=.75*noite;rola(this.n1,t*7+sx*.5,60);g.globalAlpha=i;rola(this.n2,t*14+sx*.5,48);g.globalAlpha=1;
    const bt=t*M.bpm/60,bate=Math.sin(bt*Math.PI);
    const sobe=go<1.6?Math.sin(go/1.6*Math.PI):0;
    const fx=420+Math.sin(t*.45)*44+sx*.3-sobe*150;
    this.fenix(fx,188+Math.sin(t*.9)*14-bate*7+sobe*10,.5+i*.14+sobe*.55,t,bate*.8+sobe*.5);
    for(let k=0;k<14;k++){const f=mod(t*.5+rnd(k),1);g.globalAlpha=(1-f)*i;ret(fx+(rnd(k+4)-.5)*110+f*30,190+f*90,4,4,'#ffd24a');g.globalAlpha=1}
    rola(this.s1,sx+t*1.5,HOR-122);
    poe(this.s.forte,104+sx*.9,HOR-26,.62);poe(this.s.forte,452+sx*.9,HOR-22,.5,0,-1);
    rola(this.s2,sx*1.6+t*3,HOR-78);
    // muralha de fogo no horizonte: cresce nos trechos fortes e nos dourados
    const alt=16+i*62+p.v*18*e+sobe*80;luz(W/2,HOR,420,70+sobe*60,'#ff5a0a',.2+i*.35+sobe*.3);
    for(let k=0;k<13;k++){const x=k*46-4+sx*1.2;this.fogo(x,HOR+6,54,alt*(.55+.7*rnd(k*3+p.n)),t,k*4,false)}
    // cavaleiros galopando na crista
    for(let k=0;k<5;k++){const x=mod(t*46+k*58+(k>2?250:0),W+320)-100;this.cavaleiro(x,HOR-18+Math.sin(x*.021)*9,.6+.08*(k%2),t,k)}
    if(go<.7){g.globalAlpha=1-go/.7;for(const [n,x] of [[0,70],[1,470]]){raio(x,0,HOR-40,n*40+Math.floor(t),'rgba(120,220,255,.6)',9);raio(x,0,HOR-40,n*40+Math.floor(t),'#ffffff',3)}g.globalAlpha=1}},
  // a travessia: começa na noite de inverno e amanhece em chamas ao longo do trecho
  manha(t,i){return clamp(suave((t/M.duracao-.1)/.55)*.85+i*.15)},
  neblina(t,p,e,i){i=this.manha(t,i);const q=g.createLinearGradient(0,HOR-30,0,HOR+72);q.addColorStop(0,'rgba(150,180,240,0)');q.addColorStop(.36,`rgba(${mix(150,255,i)|0},${mix(186,120,i)|0},${mix(240,50,i)|0},${.45+p.v*.18*e})`);q.addColorStop(1,'rgba(40,20,60,0)');g.fillStyle=q;g.fillRect(-12,HOR-30,W+24,102)},
  // cabeça de lobo: focinho, olhos e boca que uiva no ritmo
  cabeca(x,y,k,boca,pelo,sombra,olho){g.save();g.translate(x,y);g.scale(k,k);const E='#08060e';
    for(const s of [-1,1]){poli([[s*12,-24],[s*36,-58],[s*34,-12]],pelo,E,4);poli([[s*20,-26],[s*31,-47],[s*29,-20]],'#e0788c')}
    poli([[-32,-16],[-16,-32],[16,-32],[32,-16],[42,8],[28,8],[34,20],[16,20],[0,30],[-16,20],[-34,20],[-28,8],[-42,8]],pelo,E,4);
    poli([[-16,0],[16,0],[13,20],[0,26],[-13,20]],'#f6f2ff');
    poli([[-11,20],[11,20],[7,24+boca*16],[-7,24+boca*16]],'#5a0a1c',E,3);if(boca>.3){poli([[-9,21],[-6,28],[-3,21]],'#fff');poli([[9,21],[6,28],[3,21]],'#fff');elipse(0,23+boca*12,5,3,'#ff6a80')}
    poli([[-9,6],[9,6],[0,16]],E);ret(-4,7,4,3,'#8a84a0');
    for(const s of [-1,1]){poli([[s*6,-8],[s*27,-19],[s*23,-4],[s*11,-2]],olho,E,3);ret(s*16-2,-11,4,7,E);linha([[s*5,-14],[s*30,-27]],sombra,6)}
    g.restore()},
  // guitarra em V com braço; desenhada com o corpo na origem
  guitarra(cor,esc_){const E='#08060e';poli([[-44,-30],[-6,-12],[4,-18],[10,-6],[0,0],[10,6],[4,18],[-6,12],[-44,30],[-26,0]],cor,E,4);
    poli([[-30,-18],[-8,-6],[-8,6],[-30,18],[-16,0]],esc_);ret(0,-6,82,12,E);ret(0,-4,80,8,'#4a2a1c');for(let i=1;i<9;i++)ret(i*9,-4,2,8,'#e8e2f0');
    poli([[80,-7],[108,-12],[98,0],[106,9],[80,6]],cor,E,3);ret(-12,-7,6,14,'#e8e2f0');for(const y of [-2,2])ret(-22,y,104,1,'#fff')},
  // guerreiros da guitarra (dupla): um lobo branco e um ruivo
  guerreiro(t,v,k,tipo){const E='#08060e',bt=t*M.bpm/60+k*.5,b=Math.sin(bt*Math.PI),q=v*10;
    const pelo=tipo?'#e8742c':'#dfe4f6',sombra=tipo?'#8a3410':'#7c86b0',capa_=tipo?'#1e8ce0':'#d0183c',olho=tipo?'#7cf0ff':'#ffd23a';
    poli([[-30,-112+q],[30,-112+q],[50+b*22,-24],[30+b*16,-36],[14+b*14,-14],[-6+b*10,-34],[-30+b*8,-16],[-48+b*6,-30]],capa_,E,4);
    for(const s of [-1,1]){membro([[s*13,-58+q*.5],[s*(26+q),-32],[s*24,-10]],'#2a2440',17);poli([[s*24-15,0],[s*24+15,0],[s*24+11,-16],[s*24-10,-16]],'#8a84a0',E,3);ret(s*24-10,-12,20,4,'#c9a24a')}
    poli([[-27,-54+q*.6],[27,-54+q*.6],[36,-110+q],[-36,-110+q]],'#3a3458',E,4);poli([[-22,-100+q],[22,-100+q],[14,-68+q],[0,-60+q],[-14,-68+q]],'#8c94bc',E,3);
    estrela(0,-84+q,12,'#ffc928',E,4,.4);ret(-29,-60+q*.6,58,9,'#5a2c18');ret(-7,-61+q*.6,14,11,'#ffc928');
    for(const s of [-1,1])for(let n=0;n<2;n++){elipse(s*(36+n*5),-106+q+n*7,15-n*2,10,'#aab2d4',E,s*.3,3);if(!n)poli([[s*34,-114+q],[s*46,-132+q],[s*48,-110+q]],'#e8e2f0',E,3)}
    this.cabeca(b*4,-142+q,1,Math.max(v,Math.max(0,b)*.6),pelo,sombra,olho);
    g.save();g.translate(-14,-74+q);g.rotate(-.32+b*.05+v*.06);this.guitarra(tipo?'#2fc4ff':'#ff2f55',tipo?'#0a4f94':'#820a26');g.restore();
    // braços: um dedilha rápido, outro corre pelo braço da guitarra
    const d=Math.sin(t*26+k)*7,m=26+Math.sin(bt*Math.PI*2)*18,ang=-.32+b*.05+v*.06,mx=-14+Math.cos(ang)*m,my=-74+q+Math.sin(ang)*m;
    membro([[-36,-102+q],[-52,-76+q],[-26,-72+q+d]],pelo,12);membro([[36,-102+q],[54,-78+q],[mx,my]],pelo,12);
    for(const [x,y] of [[-26,-72+q+d],[mx,my]])elipse(x,y,10,9,'#8c94bc',E,0,3)},
  baterista(t,v,k){const E='#08060e',b=Math.sin(t*M.bpm/60*Math.PI*2+k),q=v*8;
    poli([[-26,-70],[26,-70],[32,-112+q],[-32,-112+q]],'#3a3458',E,4);this.cabeca(0,-138+q,.82,v,'#6a5a78','#2e2440','#46e27a');
    for(const s of [-1,1]){const h=s*b>0?1:0,mx=s*(48-h*4),my=-92-h*48+q;membro([[s*30,-104+q],[s*52,-92-h*14],[mx,my]],'#6a5a78',12);linha([[mx,my],[mx-s*24,my-26+h*4]],E,8);linha([[mx,my],[mx-s*24,my-26+h*4]],'#f0e0c0',4)}
    for(const s of [-1,1]){linha([[s*52,-58],[s*64,0]],E,7);elipse(s*52,-62,26,8,'#e8c050',E,s*.15,3);if(s*b>0)brilho(s*52,-66,6+v*8,'#fff3a6')}
    elipse(0,-34,38,38,'#c8183c',E,0,5);elipse(0,-34,28+v*3,28+v*3,'#f0ead8',E,0,3);estrela(0,-34,16,'#ff7a2a',E,5,.45)},
  mascote(t){const E='#08060e';
    for(const [x,h,f] of [[-92,130,1],[-58,178,0],[64,184,0],[98,124,1],[-4,230,0]])this.fogo(x,4,70,h,t,x,f);
    g.save();g.scale(1.5,1.5);this.guerreiro(t,.75,0,0);g.restore()},
  nObjetos:6,
  objeto(tp,t,v,k,lado,go){const S=this.s,frio=lado<0;
    if(tp===0){poe(S.pinheiro,0,0,.85+rnd(k)*.35);if(k%3===0)this.fogo(0,-168,30,30+v*20,t,k,false)}
    else if(tp===1){poe(S.estandarte[frio?0:1],0,0,1,Math.sin(t*3+k)*.03);luz(0,-150,80,90,this.cores[frio?0:1][0],.15+v*.3)}
    else if(tp===2){this.guerreiro(t,v,k,frio?0:1)}
    else if(tp===3){if(mod(Math.floor(k/3),2)){this.baterista(t,v,k)}else this.guerreiro(t,v,k+1,frio?1:0)}
    else if(tp===4){poe(S.amp);for(const y of [-35,-119])for(const s of [-1,1]){const r=20+v*4;elipse(s*26,y,r,r,'#0d0a10','#6a5872');elipse(s*26,y,r*.65,r*.65,'#33283a');elipse(s*26,y,r*.3,r*.3,frio?'#2fc4ff':'#ff7a1a')}this.fogo(0,-166,80,34+v*36,t,k,frio)}
    else if(mod(k,2)){poe(S.fliper);const c=this.cores[mod(Math.floor(t*4+k),2)];ret(-30,-150,60,36,c[1]);for(let n=0;n<4;n++){const f=mod(t*1.4+n/4,1);ret(-22+n*13,-150+f*30,9,6,c[2])}luz(0,-132,70,60,c[0],.3+v*.3)}
    else{luz(0,-90,70,110,frio?'#2fc4ff':'#ffb02e',.25+v*.4);poe(S.espada);for(let n=0;n<5;n++){const f=mod(t*.7+n/5,1);brilho(Math.sin(n*5+t*2)*26,-20-f*150,3+(1-f)*5,frio?'#bfeaff':'#ffe27a')}}},
  // tochas gêmeas: azul à esquerda, laranja à direita
  poste(t,v,k,lado){poli([[-8,0],[-5,-30],[5,-30],[8,0]],'#3a2c40','#08060e',2);ret(-7,-20,14,3,'#c9a24a');poli([[-13,-40],[13,-40],[7,-29],[-7,-29]],'#8a7a94','#08060e',2);
    luz(0,-52,34,40,lado<0?'#2fc4ff':'#ff7a1a',.3+v*.4);this.fogo(0,-39,20,22+v*26,t,k*3+lado,lado<0)},
  particula(x,y,d,vida,i,c,r){const z=(8+r*15)*vida+2;
    if(c[0]===this.cores[0][0]){g.save();g.translate(x,y);g.rotate(i+d*7);poli([[0,-z*1.5],[z*.55,0],[0,z*1.5],[-z*.55,0]],i%2?'#d8f6ff':'#5ad4ff','#0a4f94',2);g.restore()}
    else{elipse(x,y,z,z,i%2?c[0]:'#ff7a1a');elipse(x,y+z*.2,z*.6,z*.6,'#ffd24a');elipse(x,y+z*.3,z*.28,z*.28,'#fffbe0')}},
  frente(t,p,e,i){i=this.manha(t,i);for(let k=0;k<44;k++){const f=mod(t*(.1+rnd(k)*.14)+rnd(k+9),1),z=2+rnd(k+5)*4;
      if(k%2){g.globalAlpha=Math.sin(f*3.14)*.8*(1-i*.75);ret(mod(rnd(k+2)*W+Math.sin(t*1.3+k)*30+f*90,W),f*H,z,z,'#eef8ff')}
      else{g.globalAlpha=Math.sin(f*3.14)*(.25+i*.7);ret(rnd(k+2)*W+Math.sin(t*1.7+k)*24,H-f*H,z,z,k%4?'#ff9d2e':'#ffe9a0')}}g.globalAlpha=1},
  // manoplas em punho segurando uma palheta grande; gelo na esquerda, fogo na direita
  apertador(cor,a){return sprite(230,370,115,300,()=>{const E='#0b0812',frio=cor[0]===this.cores[0][0],A='#5c6488',B='#8c94bc',C='#cdd3ee';
    // antebraço e punho da armadura
    poli([[-48,84],[-40,-52],[40,-52],[48,84]],'#2a2440',E,5);for(let y=-22;y<80;y+=30){poli([[-45,y],[0,y+12],[45,y],[46,y+20],[0,y+33],[-46,y+20]],A,E,3);linha([[-38,y+4],[0,y+15],[38,y+4]],B,3)}
    poli([[-60,-74],[60,-74],[46,-36],[-46,-36]],B,E,5);ret(-52,-66,104,10,cor[0]);ret(-52,-66,104,3,cor[2]);for(let x=-34;x<=34;x+=17)elipse(x,-47,4.5,4.5,'#ffc928',E,0,2);
    // palheta
    const d=a?10:0;g.save();g.translate(0,d);
    poli([[-42,-196],[-30,-210],[30,-210],[42,-196],[8,-232],[0,-238],[-8,-232]],cor[0]);
    poli([[0,-234],[46,-182],[40,-150],[-40,-150],[-46,-182]],cor[0],E,5);poli([[0,-222],[30,-184],[-30,-184]],cor[2]);g.save();g.translate(0,-178);g.scale(.42,.42);this.icones[frio?0:1]();g.restore();g.restore();
    // dorso da mão
    g.beginPath();g.roundRect(-58,-160+d*.5,116,90-d*.5,26);g.fillStyle=A;g.fill();g.strokeStyle=E;g.lineWidth=5;g.stroke();
    // quatro dedos dobrados, em placas arredondadas
    for(let n=0;n<4;n++){const y=-158+n*21+d*.6,x=-62+(n===0||n===3?7:0);g.beginPath();g.roundRect(x,y,84,20,10);g.fillStyle=B;g.fill();g.strokeStyle=E;g.lineWidth=4;g.stroke();ret(x+8,y+4,54,3,C);linha([[x+30,y+2],[x+30,y+18]],E,2.5);linha([[x+58,y+2],[x+58,y+18]],E,2.5);elipse(x+9,y+10,4,4,cor[0],E,0,1.5)}
    // polegar apertando a palheta
    g.save();g.translate(30,-134+d);g.rotate(a?-.62:-.4);g.beginPath();g.roundRect(-18,-34,38,86,19);g.fillStyle=B;g.fill();g.strokeStyle=E;g.lineWidth=5;g.stroke();ret(-10,-24,6,54,C);linha([[-17,2],[19,2]],E,3);linha([[-17,24],[19,24]],E,3);elipse(1,-18,8,10,cor[0],E,0,2.5);g.restore()},{grao:.22,vol:.45})}
};

/* ---------- padrão cheio: alcateia roqueira, fortaleza nevada, guitarra-monumento e portal de gelo e fogo ---------- */
(()=>{const {E,cx,li,gente,bicho,olhos,boca,portal,lampadas}=KIT,C=['#3ac8ff','#ff4a3a','#ffc030'];
  const guitarra=(x,y,k,r,c)=>{g.save();g.translate(x,y);g.rotate(r);g.scale(k,k);li([[0,-20],[0,-108]],'#6a3a20',8,5);poli([[-8,-106],[8,-106],[14,-132],[-4,-126]],c,E,3);poli([[-30,-34],[-9,-24],[9,-24],[30,-42],[25,-12],[36,16],[0,8],[-36,20],[-25,-8]],c,E,4);elipse(0,-10,5,5,'#fff');for(const x2 of [-2,2])linha([[x2,-106],[x2,0]],'#fff',1);g.restore()};
  const pinheiro=(x,h,c,n)=>{li([[x,0],[x,-h*.3]],'#6a4a34',10);for(let i=0;i<3;i++){const w=h*(.36-i*.09),y=-h*(.18+i*.25);poli([[x-w,y],[x+w,y],[x,y-h*.4]],c,E,4);if(n)poli([[x-w*.42,y-h*.2],[x-w*.1,y-h*.17],[x+w*.12,y-h*.22],[x+w*.42,y-h*.2],[x,y-h*.4]],'#fff',null)}};
  Object.assign(TEMAS.travessia,{atos:[['#ff5a20',.6],['#30e0a0',.5],['#ffb830',.5],['#8a5aff',.5]],giro:1.3,
  plateia:[
    // lobo com guitarra
    {w:125,h:130,d(a,c){bicho(a,{c:['#9aa8c8','#f4f4ff','#6a5a5a'][c],b:'#f4f4ff',r:'gato',v:'#2a2438',h:y=>{poli([[-12,-70+y],[12,-70+y],[5,-58+y],[-5,-58+y]],'#f4f4ff',E,2.5);elipse(0,-69+y,4,3,E)}});guitarra(6,a?-28:-22,.55,a?1.0:.8,C[c])}},
    // viking
    {w:110,h:135,d(a,c){gente(a,{r:'#6a4a34',c:'#4a3a4a',k:['#e87a2a','#ffe08a','#8a4a2a'][c],t:'longo',h:y=>{poli([[-15,-66+y],[15,-66+y],[9,-42+y],[0,-34+y],[-9,-42+y]],['#e87a2a','#ffe08a','#8a4a2a'][c],E,3);boca(0,-62+y,4,a);g.beginPath();g.arc(0,-84+y,21,Math.PI,0);g.closePath();g.fillStyle='#aab4d4';g.fill();g.strokeStyle=E;g.lineWidth=3.5;g.stroke();for(const s of [-1,1])poli([[s*18,-88+y],[s*30,-112+y],[s*30,-86+y]],'#f4ecd0',E,3)}})}},
    // boneco de neve
    {w:110,h:120,d(a,c){elipse(0,-22,28,23,'#fff',E,0,4);elipse(0,-56,21,19,'#fff',E,0,4);elipse(0,-84,17,16,'#fff',E,0,4);for(const s of [-1,1])li([[s*18,-58],[s*42,a?-86:-48]],'#6a4a34',4);poli([[0,-84],[20,-80],[0,-78]],'#ff8a2a',E,2);for(const s of [-1,1])elipse(s*6,-89,2.6,2.6,E);ret(-17,-73,34,7,C[c]);poli([[6,-70],[16,-68],[14,-46],[6,-48]],C[c],E,2);cx(0,-96,24,18,'#2a2438',3);elipse(0,-97,20,4,'#2a2438',E,0,2)}},
    {w:110,h:130,fixo:1,d(a,c){pinheiro(-14,112,['#2a6a6a','#3a5a8a','#2a7a5a'][c],1);pinheiro(28,76,'#2a5a6a',1)}},
    // fogueira de gelo e fogo
    {w:95,h:95,fixo:1,d(a,c){for(const s of [-1,1])li([[s*26,-2],[s*-18,-14]],'#6a4a34',9);if(c===1){for(const [x,h] of [[-14,34],[12,44],[0,64]])poli([[x-9,-10],[x-11,-h*.6],[x,-h-10],[x+11,-h*.6],[x+9,-10]],'#9ae8ff',E,3)}else chama(0,-8,44,56+a*14,a,c);luz(0,-36,60,60,c===1?C[0]:'#ff8a2a',.6)}},
    // raposa com tocha
    {w:115,h:140,d(a,c){bicho(a,{c:['#f07a2a','#e8503a','#ffb04a'][c],b:'#fff4e0',r:'gato',m:(x,y,s)=>{if(s>0){li([[x,y+6],[x+2,y-14]],'#6a4a34',5);chama(x+2,y-14,16,24,a,c);luz(x+2,y-24,26,30,'#ff8a2a',.8)}}})}}],
  marcos:[
    // fortaleza na montanha
    {w:320,h:430,luz:'#ffc030',d(a,c){poli([[-155,0],[155,0],[96,-130],[60,-120],[20,-220],[-26,-210],[-80,-120],[-110,-90]],'#4a5a8a',E,7);poli([[20,-220],[-26,-210],[-60,-154],[-34,-166],[-16,-140],[6,-164],[30,-140],[48,-150]],'#fff',E,4);cx(0,-206,96,104,'#5a5a80',6);for(const s of [-1,1]){cx(s*54,-206,36,140,'#6a6a94',5);poli([[s*54-26,-346],[s*54+26,-346],[s*54,-396]],C[c?0:1],E,5)}cx(0,-310,34,66,'#6a6a94',5);poli([[-26,-376],[26,-376],[0,-424]],C[c?1:0],E,5);for(const [x,y] of [[-54,-300],[54,-300],[0,-250],[-22,-250],[22,-250],[0,-340]])elipse(x,y,6,10,(x+a)&1||a?'#ffe08a':'#ff9a3a',E,0,3)}},
    // monumento guitarra em V
    {w:260,h:430,luz:'#ff4a3a',d(a,c){poli([[-90,0],[90,0],[64,-46],[-64,-46]],'#4a5a8a',E,7);ret(-60,-44,120,10,'#fff');li([[0,-150],[0,-360]],'#6a3a20',24,8);for(let i=0;i<8;i++)linha([[-11,-180-i*23],[11,-180-i*23]],'#ffe08a',4);poli([[-20,-354],[20,-354],[34,-420],[-10,-404]],C[c?0:1],E,6);poli([[-20,-210],[20,-210],[100,-54],[58,-44],[0,-130],[-58,-44],[-100,-54]],C[c?0:1],E,8);poli([[-8,-196],[-84,-58],[-60,-52],[0,-146]],'rgba(255,255,255,.35)');for(const x of [-5,0,5])linha([[x,-354],[x,-150]],'#fff',2);for(const s of [-1,1])chama(s*78,-52,40,50+(a^(s>0))*20,a,s)}},
    // totem de fênix
    {w:280,h:410,luz:'#ff8a2a',d(a,c){cx(0,0,70,210,'#6a4a5a',7);for(let i=0;i<3;i++){cx(0,-20-i*62,84,44,i%2?C[0]:C[1],5);olhos(0,-46-i*62,17,8,'#fff',a);ret(-14,-34-i*62,28,6,E)}for(const s of [-1,1]){poli([[s*14,-250],[s*60,a?-370:-340],[s*132,a?-390:-330],[s*108,-316],[s*128,-280],[s*86,-262],[s*92,-232],[s*30,-216]],'#ff8a2a',E,6);poli([[s*20,-250],[s*62,a?-338:-314],[s*92,-300],[s*60,-256]],'#ffd04a')}poli([[-34,-210],[34,-210],[28,-290],[0,-316],[-28,-290]],'#ff5a2a',E,6);poli([[-12,-306],[0,-346],[12,-306]],'#ffd04a',E,4);olhos(0,-282,12,7);poli([[-8,-268],[8,-268],[0,-248]],'#ffe08a',E,3)}}],
  arco:{w:840,h:780,luz:'#ffc030',d(a){portal(640,s=>{if(s<0){for(let i=0;i<7;i++)poli([[-36+(i%2)*8,-i*88],[36,-i*88],[30-(i%2)*8,-i*88-86],[-30,-i*88-86]],i%2?'#9ae8ff':'#5ab8f0',E,6);for(let i=0;i<6;i++)linha([[-16,-40-i*88],[-4,-74-i*88]],'#fff',5);for(const [x,h] of [[-26,60],[24,70],[0,104]])poli([[x-15,-612],[x,-612-h],[x+15,-612]],'#d8f8ff',E,5)}else{for(let i=0;i<7;i++)poli([[-36,-i*88],[36-(i%2)*8,-i*88],[30,-i*88-86],[-30+(i%2)*8,-i*88-86]],i%2?'#5a2a2a':'#7a3a30',E,6);for(let i=0;i<6;i++)linha([[-14,-30-i*88],[8,-54-i*88],[-6,-84-i*88]],'#ffb030',6);chama(0,-608,84,100+a*24,a,2)}},
    ()=>{for(const s of [-1,1])guitarra(s*150,-20,2.35,s*-1.3,s<0?C[0]:C[1]);for(let i=-9;i<=9;i++)if(i<0)poli([[i*36-14,24],[i*36+14,24],[i*36,70+(i&1)*20]],'#d8f8ff',E,4);else if(i>0)chama(i*36,26,34,38+((i+a)&1)*16,a,i);elipse(0,-24,52,52,'#2a2438',E,0,8);elipse(0,-24,38,38,a?'#ffc030':'#fff',E,0,4);poli([[-16,-36],[-28,-60],[-6,-46],[6,-46],[28,-60],[16,-36],[12,-10],[0,2],[-12,-10]],'#5a6488',E,4);for(const s of [-1,1])elipse(s*7,-30,3,3,'#ffc030')})}},
  voadores:[
    {w:190,h:130,ritmo:4,d(a,c){const k=['#ff6a2a','#4ac0ff','#ffb030'][c];for(let i=-1;i<2;i++)poli([[-18,4],[-76,i*16+8],[-52,i*10]],i?k:'#ffe08a',E,3);for(const s of [0,1])poli([[-10+s*6,0],[-34+s*8,a?48:-54],[-8+s*6,a?38:-44],[10,a?42:-50],[22,0]],s?k:'#ffe08a',E,4);elipse(4,4,28,14,k,E,0,4);elipse(34,-8,14,12,k,E,0,4);poli([[44,-12],[60,-6],[44,-2]],'#ffe08a',E,3);poli([[28,-18],[18,-40],[38,-20]],'#ffe08a',E,3);elipse(37,-10,3,3,E);luz(0,0,80,50,k,.35)}},
    {w:120,h:90,ritmo:5,d(a,c){for(const s of [-1,1])poli([[s*10,-4],[s*36,a?18:-30],[s*56,a?12:-16],[s*20,12]],'#e8ecff',E,3.5);elipse(0,4,17,21,'#fff',E,0,4);for(const s of [-1,1]){elipse(s*7,-3,6,6,'#ffc030',E,0,2.5);elipse(s*7,-3,2.5,2.5,E)}poli([[-3,2],[3,2],[0,10]],'#ff8a2a',E,2)}},
    {w:60,h:60,modo:'cai',d(a,c){if(c===1)chama(0,16,20,34,a,1);else{for(let i=0;i<3;i++){const q=i*Math.PI/3,x=Math.cos(q)*20,y=Math.sin(q)*20;linha([[-x,-y],[x,y]],'#0a0714',7)}for(let i=0;i<3;i++){const q=i*Math.PI/3,x=Math.cos(q)*20,y=Math.sin(q)*20;linha([[-x,-y],[x,y]],'#fff',3.5)}}}}]})})();
