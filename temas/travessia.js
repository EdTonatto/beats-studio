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
