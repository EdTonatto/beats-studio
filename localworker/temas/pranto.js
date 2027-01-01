/* ================= PRANTO: estrada alagada na noite; lágrimas de vidro despencam e se estilhaçam diante de um colosso que chora ================= */
TEMAS.pranto={
  nevoa:'#16242c',nevoaMax:.64,amb:.95,vinheta:.46,
  cores:[['#5fe6ff','#0e5670','#e4fcff'],['#e8265f','#6c0a2a','#ffc2d3']],destaque:'#a8f0ff',barra:'#ff6f98',
  intro:['STOMP THE','SHARDS'],unidade:'SHARDS',
  elogios:['SHARP!','UNBROKEN!','CRYSTAL!','ON BEAT!','NO FEAR!'],
  ouroTxt:['DOWNPOUR!','SHATTERED!','BREAK FREE!'],
  // ícones: lágrima de vidro e coração trincado
  icones:[
    ()=>{const E='#052330';TEMAS.pranto.gota(0,6,29,'#f2feff',E,5);linha([[3,-26],[-6,-4],[6,8],[-2,30]],'#1f9fc0',4);elipse(-11,8,5,9,'#a8eeff',null,.4)},
    ()=>{const E='#2c0411';TEMAS.pranto.coracao(0,0,1.18,'#fff',E,5);linha([[1,-19],[-8,-4],[7,7],[-3,20],[1,34]],'#e8265f',5)}],
  texBotao(u,v){const [d]=pedras((u+1)/2,(v+1)/2,4,4);return (d<.08?.36:0)+(h2(Math.floor((u+1)*9),Math.floor((v+1)*9))-.5)*.34},
  gota(x,y,r,c,lin,lw=3){g.beginPath();g.moveTo(x,y-r*1.75);g.bezierCurveTo(x+r*.35,y-r*.95,x+r,y-r*.55,x+r,y+r*.1);
    g.arc(x,y+r*.1,r,0,Math.PI);g.bezierCurveTo(x-r,y-r*.55,x-r*.35,y-r*.95,x,y-r*1.75);g.closePath();
    if(c){g.fillStyle=c;g.fill()}if(lin){g.strokeStyle=lin;g.lineWidth=lw;g.lineJoin='round';g.stroke()}},
  coracao(x,y,k,c,lin,lw=3){g.beginPath();g.moveTo(x,y+32*k);g.bezierCurveTo(x-46*k,y+2*k,x-34*k,y-36*k,x,y-16*k);
    g.bezierCurveTo(x+34*k,y-36*k,x+46*k,y+2*k,x,y+32*k);g.closePath();
    if(c){g.fillStyle=c;g.fill()}if(lin){g.strokeStyle=lin;g.lineWidth=lw;g.lineJoin='round';g.stroke()}},
  // estrada de vidro negro molhado, com trincas e trilhos de ferro com gotas
  pistaPx(u,v,x,y){const a=borda(u);
    if(a>236&&a<276){if(a<241||a>271)return pal(['#18222a','#4c626e','#9ab8c4'],(v*56)%1<.45?.75:.35,x,y);
      const du=(a-256)/11,dv=(((v*56)%1)-.5)*2.4,k=Math.floor(v*56);
      if(Math.abs(du)/Math.max(.2,.7-(dv<0?-dv*.55:0))<1&&Math.abs(dv)<.75&&du*du+(dv>0?dv*dv:dv*dv*.45)<.5)return (k&1?[110,225,255,220]:[255,80,130,220]);
      return pal(['#0b1217','#16232b','#243540'],fbm(u,v,40,90,3),x,y)}
    if(a>=276)return pal(['#04080b','#0a1217','#131e26'],fbm(u,v,24,150,3),x,y);
    const [d]=pedras(u+(fbm(u,v,9,60,2)-.5)*.06,v,5,34);
    if(d<.03)return [62,112,132,62];
    if(h2(x>>1,y)>.9975)return [190,225,235,150];
    if(Math.abs(u-.5)<.006&&(v*80)%1<.5)return [120,170,185,70];
    const n=fbm(u,v,14,70,4)*.75+fbm(u,v,60,300,2)*.25;
    return pal(['#080e14','#0e1820','#15242e','#223642'],n*1.35-.28,x,y)},
  // chão: água parada com anéis de chuva e cacos brilhando
  chaoPx(u,v,x,y){const a=(u*11)%1,b=(v*58)%1,ci=h2(Math.floor(u*11),Math.floor(v*58)),r=Math.hypot(a-.5,(b-.5)*1.1);
    if(ci>.72&&(Math.abs(r-.32)<.035||Math.abs(r-.16)<.03))return [66,112,128,34];
    const [d,id]=pedras(u,v,16,90);if(h2(id,11)>.955&&d>.25)return h2(id,2)>.5?[150,225,240,170]:[205,80,120,130];
    return pal(['#060d13','#0b161e','#12242e','#1d3844'],fbm(u,v,7,40,4)*1.4-.3+Math.max(0,fbm(u,v*3,20,60,2)-.62),x,y)},
  prepara(){
    const T=this,E='#081117';
    this.sky=ceuDe(['#04070d','#0a121c','#14242f','#2b4450','#6d7f86'],.2);
    this.nuv=nuvens(230,6,.47,['#0d161f','#233441','#48606c'],.9);
    this.nuv2=nuvens(130,8,.55,['#1c2a34','#3c545e','#7c949a'],.6);
    this.m1=serra(96,9,.5,.5,['#0a141b','#142631','#223a45'],'#4c6a75',1);
    const S=this.s={};
    S.caco=sprite(150,190,75,183,()=>{for(const [x,w,h,c] of [[-36,24,96,'#3f7888'],[30,28,124,'#5c9cad'],[-2,34,174,'#78bccb'],[52,18,62,'#a23a62'],[-58,16,50,'#9a3258']]){
        poli([[x-w/2,0],[x-w*.34,-h*.72],[x+w*.14,-h],[x+w/2,-h*.6],[x+w*.38,0]],c,E,4);linha([[x+w*.14,-h],[x,-h*.4],[x+w*.12,0]],'#d6f6fb',2)}
      elipse(0,-2,66,9,'#12242e',E,0,3)},{grao:.1,vol:.3});
    S.lamp=sprite(130,230,65,222,()=>{const {cx,li}=KIT;cx(0,0,34,14,'#27363f');li([[0,-12],[0,-140],[10,-182],[34,-192]],'#43586a',8);
      poli([[20,-194],[52,-190],[46,-156],[26,-158]],'#1d2c34',E,4);poli([[25,-188],[47,-185],[42,-163],[30,-164]],'#ffd98a',E,2);
      linha([[34,-190],[30,-176],[40,-170]],'#8a6a30',2);for(const [y,r] of [[-132,8],[-116,5]])T.gota(38,y,r,'#7fdcf0',E,2)});
    S.arvore=sprite(190,220,95,212,()=>{const {li}=KIT,C='#2a3137';li([[0,0],[-6,-60],[8,-120],[-2,-186]],C,14);
      for(const p of [[[-4,-76],[-44,-108],[-70,-100]],[[4,-108],[48,-140],[62,-178]],[[4,-140],[-34,-166],[-44,-200]],[[46,-140],[76,-136]]]){li(p,C,7);
        const q=p[p.length-1];linha([q,[q[0],q[1]+20]],'#7aa6b4',1.5);T.gota(q[0],q[1]+32,8,'#8fe4f4',E,2)}});
    S.moldura=sprite(150,170,75,163,()=>{const {li}=KIT;for(const s of [-1,1])li([[s*30,-36],[s*46,0]],'#6a543c',8);
      poli([[-56,-150],[52,-156],[58,-34],[-50,-28]],'#8a6a44',E,5);poli([[-43,-137],[40,-142],[45,-47],[-38,-42]],'#20343f',E,3);
      poli([[-43,-137],[-4,-140],[-24,-92],[-40,-80]],'#6fa6b6',E,2);poli([[40,-142],[45,-70],[8,-96]],'#4d7f90',E,2);
      for(const p of [[[-6,-96],[40,-130]],[[-6,-96],[-38,-52]],[[-6,-96],[30,-48]],[[-6,-96],[-10,-139]]])linha(p,'#dff8fc',2)});
  },
  // figuras da plateia: coração trincado, gota viva, moça do guarda-chuva rasgado, boneco de pano
  figura(a,c,tipo){const {E,li,olhos,boca,gente}=KIT,T=this,y=a?-6:0;
    if(tipo===0){const C=['#d12e5c','#a83a86','#d8584a'][c];
      for(const s of [-1,1]){li([[s*14,-34+y],[s*(a?24:16),-5]],'#4a1a2c',9);elipse(s*(a?27:19),-4,12,7,'#1c2a32',E,0,3);li([[s*36,-68+y],[s*54,a?-100+y:-46+y]],C,7);elipse(s*54,(a?-100:-46)+y,7,7,'#f1d9d0',E,0,3)}
      T.coracao(0,-70+y,1.25,C,E,4);linha([[4,-90+y],[-8,-72+y],[8,-62+y],[-2,-34+y]],'#ffe3ea',3);olhos(0,-66+y,16,5,'#fff',a);boca(0,-50+y,7,a)}
    else if(tipo===1){const C=['#57c9e4','#7aa6e8','#5fd8c0'][c],sq=a?1.06:.94;
      for(const s of [-1,1]){elipse(s*18,-5,13,7,'#14333f',E,0,3);li([[s*30,-40+y],[s*(a?48:44),a?-70:-22]],C,8)}
      g.save();g.translate(0,y);g.scale(2-sq,sq);T.gota(0,-42,36,C,E,4);elipse(-18,-36,7,15,'#e8fcff',null,.35);g.restore();
      olhos(0,-48+y,13,6,'#fff',a);boca(0,-28+y,8,a,'#12405a')}
    else if(tipo===2){gente(a,{p:['#e9c3a8','#a8765c','#cfa08a'][c],r:['#3a5566','#5a3050','#33605a'][c],c:'#1d2a33',k:['#171a22','#6a1f34','#c8c2b4'][c],t:'longo',s:1,pe:'#263740'});
      const m=a?6:0;li([[27,-48+y],[30+m,-128+y]],'#9ab0ba',3,4);
      poli([[-22+m,-122+y],[-2+m,-142+y],[30+m,-150+y],[62+m,-142+y],[74+m,-120+y],[56+m,-128+y],[44+m,-118+y],[30+m,-130+y],[10+m,-116+y],[-6+m,-130+y]],['#b0274f','#2a8fa8','#6a4aa8'][c],E,3);
      linha([[30+m,-150+y],[30+m,-158+y]],E,4)}
    else{const C=['#a8875c','#94886c','#b0705a'][c];
      for(const s of [-1,1]){li([[s*11,-36+y],[s*(a?24:14),-6]],C,13);li([[s*20,-64+y],[s*46,a?-90+y:-40+y]],C,11)}
      poli([[-23,-72+y],[23,-72+y],[27,-30+y],[-27,-30+y]],C,E,3.5);elipse(0,-96+y,28,26,C,E,0,3.5);
      for(const [x,k] of [[-11,0],[11,1]]){if(k&&a){elipse(x,-100+y,7,7,'#1c2a32',E,0,2);for(const d of [-3,3]){elipse(x+d*.8,-100+y,1.4,1.4,'#fff')}}else{linha([[x-6,-106+y],[x+6,-94+y]],E,4);linha([[x+6,-106+y],[x-6,-94+y]],E,4)}}
      linha([[-12,-82+y],[12,-82+y]],E,2.5);for(let i=-2;i<=2;i++)linha([[i*5,-86+y],[i*5,-78+y]],E,2);
      T.coracao(-6,-52+y,.3,'#c8204e',E,2);for(const [x,q,cp] of [[18,.9,'#5fe6ff'],[-20,-1,'#ff4f7c']]){linha([[x,-54+y],[x+q*22,-76+y]],'#d8e4e8',2.5);elipse(x+q*22,-76+y,5,5,cp,E,0,2)}}
  },
  ceu(t,p,e,i,go,v){
    g.drawImage(this.sky,0,0);const sx=-v*26;
    // lua pálida atrás da estátua
    luz(270+sx*.2,120,150,130,'#8fc8d8',.22+p.v*.08);elipse(270+sx*.2,112,62,62,'#b9d6da');elipse(288+sx*.2,98,54,54,'rgba(130,170,182,.55)');
    g.globalAlpha=.85;rola(this.nuv,t*4+sx,-18);g.globalAlpha=1;
    rola(this.m1,sx*.5,HOR-94);
    // colosso de mármore que chora
    const c=270+sx*.45,E='#0a141b';
    poli([[c-118,300],[c-92,250],[c-36,226],[c+36,226],[c+92,250],[c+118,300]],'#3f5660',E,4);
    poli([[c-30,232],[c-26,196],[c+26,196],[c+30,232]],'#4d6670',E,3);
    poli([[c-66,238],[c-74,158],[c-56,108],[c-22,88],[c+22,88],[c+56,108],[c+74,158],[c+66,238],[c+42,214],[c-42,214]],'#34474f',E,4);
    g.beginPath();g.moveTo(c-44,138);g.bezierCurveTo(c-46,92,c+46,92,c+44,138);g.bezierCurveTo(c+44,182,c+18,214,c,216);g.bezierCurveTo(c-18,214,c-44,182,c-44,138);g.closePath();g.fillStyle='#8fa8ae';g.fill();g.strokeStyle=E;g.lineWidth=3;g.stroke();
    for(const s of [-1,1]){linha([[c+s*34,138],[c+s*20,133],[c+s*8,140]],'#4a6068',4);linha([[c+s*32,152],[c+s*20,157],[c+s*10,152]],'#1c2e36',3);
      // rio de lágrimas, com gotas descendo
      linha([[c+s*20,158],[c+s*24,182],[c+s*30,206],[c+s*40,244],[c+s*44,HOR]],'#5fd4ee',3+p.v*2);
      for(let k=0;k<3;k++){const q=mod(t*.55+k/3+(s>0?.17:0),1);this.gota(c+s*(20+24*q),160+136*q,3+q*4,'#d4f8ff',null)}
      luz(c+s*22,160,20,20,'#7fe4ff',.35+p.v*.35)}
    linha([[c+2,142],[c-5,166],[c+5,170]],'#5c747c',3);linha([[c-12,190],[c,187],[c+12,190]],'#4a6068',4);
    linha([[c+26,100],[c+12,122],[c+24,140],[c+16,162]],'#233942',2.5);
    g.globalAlpha=.6;rola(this.nuv2,-t*9+sx,150);g.globalAlpha=1;
    // chuva inclinada, contínua e discreta
    for(let k=0;k<70;k++){const q=mod(rnd(k*3)+t*(.7+rnd(k)*.5),1),x=mod(rnd(k*5+1)*600-q*70+sx,W),yy=q*(HOR+20);linha([[x,yy],[x-4,yy+13]],'rgba(160,215,232,.38)',1.5)}
    // lágrimas gigantes que caem e se estilhaçam no horizonte
    for(let k=0;k<4;k++){const q=mod(t*.34+k*.27,1),x=[62,478,142,398][k]+sx*.6;
      if(q<.76){const yy=-30+(q/.76)**2*300;this.gota(x,yy,9+k%2*3,'#a8ecfb','#1a4a5c',2);linha([[x,yy-40],[x,yy-22]],'rgba(170,235,250,.4)',2)}
      else{const r=(q-.76)/.24;g.globalAlpha=1-r;elipse(x,280,8+r*34,3+r*8,null,'#c8f4ff',0,2);
        for(let j=0;j<7;j++){const an=Math.PI+j*Math.PI/6,d=6+r*38;poli([[x+Math.cos(an)*d,276+Math.sin(an)*d*.9],[x+Math.cos(an)*(d+9),274+Math.sin(an)*(d+9)],[x+Math.cos(an)*d+4,280+Math.sin(an)*d]],'#dcf8ff')}g.globalAlpha=1}}
    if(go<1.8)luz(c,160,230,150,'#c8f4ff',.4*(1-go/1.8));
  },
  neblina(t,p,e,i){const q=g.createLinearGradient(0,HOR-18,0,HOR+70);q.addColorStop(0,'rgba(60,96,110,0)');q.addColorStop(.34,'rgba(100,150,166,.24)');q.addColorStop(1,'rgba(60,96,110,0)');g.fillStyle=q;g.fillRect(0,HOR-18,W,88)},
  nObjetos:6,
  objeto(tp,t,v,k,lado,go){const a=v>.4?1:0,C=mod(k,3);
    if(tp===0){poe(this.s.caco,0,0,1,0,lado);if(a)brilho(0,-172,6,'#e4fcff')}
    else if(tp===1)this.figura(a,C,0);
    else if(tp===2){poe(this.s.lamp,0,0,1,0,-lado);luz(-lado*35,-174,46,52,'#ffd27a',.34+v*.2)}
    else if(tp===3)this.figura(a,C,2);
    else if(tp===4)poe(this.s.arvore,0,0,1,0,lado);
    else poe(this.s.moldura,0,0,1,0,lado);
  },
  poste(t,v,k,lado,go){const c=lado<0?'#5fe6ff':'#ff4f7c';KIT.cx(0,0,18,12,'#22333d',3);this.gota(0,-30,11,v>.4?c:'#3c525c','#081117',3);if(v>.4)luz(0,-32,24,26,c,.45)},
  mascote(t){ // lágrima de vidro trincada, de botas, com um guarda-chuva quebrado
    const {E,li}=KIT,T=this;g.save();g.scale(2.7,2.7);
    for(const s of [-1,1]){li([[s*18,-40],[s*24,-14]],'#2c4450',13);poli([[s*12,-18],[s*36,-18],[s*44,-3],[s*10,-3]],'#1a2a34',E,3);ret(s*26-10,-8,20,3,s<0?'#5fe6ff':'#ff4f7c')}
    li([[40,-70],[52,-168]],'#b8ccd4',5,4);
    poli([[-4,-160],[14,-192],[52,-206],[92,-192],[108,-156],[84,-172],[70,-152],[52,-176],[32,-154],[16,-176]],'#b0274f',E,4);linha([[52,-206],[52,-218]],E,5);
    for(const x of [14,52,92])linha([[52,-204],[x,-178]],'#e0708c',2);
    T.gota(0,-78,48,'#63cfe8',E,5);elipse(-26,-68,9,22,'#dcfaff',null,.35);
    linha([[8,-150],[-4,-122],[14,-108],[2,-96],[12,-78]],'#eafdff',3);
    for(const s of [-1,1]){elipse(s*17,-84,11,12,'#fff',E,0,3);elipse(s*16,-83,5,6,E);linha([[s*30,-104],[s*7,-96]],E,5);T.gota(s*22,-60,5,'#eafdff','#1a5a70',1.5)}
    linha([[-14,-46],[-6,-52],[2,-46],[10,-52],[16,-47]],E,3.5);
    li([[38,-66],[48,-76]],'#63cfe8',10);li([[-40,-64],[-62,-92]],'#63cfe8',10);T.coracao(-66,-112,.62,'#e8265f',E,3);linha([[-65,-122],[-70,-112],[-62,-106],[-67,-94]],'#ffe3ea',2);
    g.restore();
  },
  particula(x,y,d,vida,i,c,r){g.save();g.translate(x,y);g.rotate(i*2.1+vida*1.3);
    poli([[-r*.28,-r*.95],[r*.52,r*.3],[-r*.44,r*.5]],c[0]);linha([[-r*.24,-r*.8],[-r*.34,r*.38]],c[2],Math.max(1,r*.14));g.restore()},
  apertador(cor,a){return sprite(230,370,115,300,()=>{const E='#0b141a',[c,esc,cl]=cor;
    // bota esquerda de couro encharcado, ponta do lado de dentro, fivelas de lágrima do lado de fora
    poli([[-44,86],[-38,-40],[38,-40],[50,86]],'#33454f',E,5);poli([[-30,-30],[-24,82],[-12,82],[-14,-30]],'#536c78');linha([[28,-28],[34,82]],'#8fb0ba',2);
    const forma=()=>{g.beginPath();g.moveTo(-36,-28);g.bezierCurveTo(-42,-66,-54,-94,-53,-144);g.bezierCurveTo(-52,-188,-20,-214,16,-228);g.bezierCurveTo(40,-238,58,-214,56,-180);g.bezierCurveTo(54,-140,32,-104,36,-28);g.quadraticCurveTo(0,-14,-36,-28);g.closePath()};
    forma();g.strokeStyle=E;g.lineWidth=19;g.stroke();forma();g.strokeStyle=a?cl:c;g.lineWidth=9;g.stroke();forma();g.fillStyle='#1d2c36';g.fill();g.strokeStyle=E;g.lineWidth=4;g.stroke();
    g.save();forma();g.clip();
    poli([[-64,-180],[-24,-170],[18,-172],[62,-190],[70,-242],[-64,-242]],'#46606c',E,4);linha([[-26,-204],[0,-217],[26,-221],[42,-206]],'#d4f2f8',4);
    // trincas de vidro que acendem na cor da pista
    for(const q of [[[-52,-132],[-26,-118],[-34,-92],[-14,-74]],[[-26,-118],[-6,-140],[-12,-166]],[[56,-160],[32,-142],[38,-112],[20,-92]],[[32,-142],[14,-150]]]){linha(q,c,6);linha(q,cl,2)}
    poli([[-16,-166],[22,-168],[26,-62],[-20,-60]],'#16242c',E,3);
    for(let j=0;j<6;j++){const y=-156+j*17;for(const s of [-1,1])elipse(s*18,y,4.5,4.5,'#a8c6ce',E,0,2);linha([[-16,y+2],[16,y+11]],c,4);linha([[16,y-1],[-16,y+10]],'#c8dce2',3)}
    g.restore();
    for(const y of [-116,-78]){poli([[-52,y-8],[-26,y-6],[-26,y+6],[-50,y+5]],'#0f1a20',E,2);TEMAS.pranto.gota(-49,y+2,8,cl,E,2.5)}
    poli([[-40,-30],[-42,-64],[42,-64],[40,-30]],'#2a3c46',E,4);ret(-30,-58,60,7,c);ret(-40,-38,80,6,'#0b141a');
    if(a){luz(0,-144,92,126,c,.32);for(const s of [-1,1])for(let j=0;j<3;j++)brilho(s*(66+j*7),-86-j*36,7-j,cl)}
  },{grao:.16,vol:.3})}
};

/* ---------- padrão cheio: figuras encharcadas, estátua-anjo, vitral partido e torre do relógio ---------- */
(()=>{const {E,cx,li,portal,asas}=KIT,T=TEMAS.pranto,C=['#5fe6ff','#ff4f7c','#c9a8ff'];
Object.assign(T,{
  atos:[['#23b6a6',.58],['#c8244e',.62],['#5a6ee0',.6],['#d89a3c',.52]],giro:1.22,
  plateia:[
    {w:128,h:128,d(a,c){T.figura(a,c,0)}},
    {w:104,h:122,d(a,c){T.figura(a,c,1)}},
    {w:148,h:166,d(a,c){T.figura(a,c,2)}},
    {w:108,h:128,d(a,c){T.figura(a,c,3)}},
    {w:150,h:185,fixo:1,d(a,c){poe(T.s.caco,0,0,1,0,c===1?-1:1);if(a)brilho(c*8-8,-170,6,'#e4fcff')}},
    {w:130,h:226,fixo:1,d(a,c){poe(T.s.lamp,0,0,1);luz(35,-174,40,46,'#ffd27a',a?.5:.3)}}
  ],
  marcos:[
    {w:300,h:420,luz:'#8fd8f0',d(a,c){ // anjo de pedra de asas caídas
      cx(0,0,170,60,'#37474f',5);cx(0,-60,130,30,'#48606a',4);
      for(const s of [-1,1]){poli([[s*26,-268],[s*92,-372],[s*140,-338],[s*128,-262],[s*146,-250],[s*110,-200],[s*122,-176],[s*80,-150],[s*40,-180]],'#5c767e',E,5);
        for(let j=0;j<4;j++)linha([[s*36,-250+j*18],[s*(124-j*14),-330+j*46]],'#33474f',4)}
      poli([[-62,-90],[-36,-286],[36,-286],[62,-90]],'#728e96',E,5);for(const x of [-30,-6,20])linha([[x*.6,-220],[x,-94]],'#48606a',5);
      elipse(0,-322,34,38,'#93aeb4',E,0,4);poli([[-40,-318],[-34,-356],[0,-372],[34,-356],[40,-318],[24,-342],[-24,-342]],'#5c767e',E,4);
      li([[-30,-262],[-8,-226],[-2,-296]],'#7d98a0',11);li([[30,-262],[8,-226],[2,-296]],'#7d98a0',11);
      for(const s of [-1,1]){linha([[s*14,-316],[s*18,-290]],C[c],3);T.gota(s*19,a?-268:-282,6,C[c],E,2)}
    }},
    {w:280,h:405,luz:'#ff6f98',d(a,c){ // ruína gótica com vitral partido
      for(const s of [-1,1]){cx(s*108,0,52,312,'#33434c',5);poli([[s*134,-312],[s*108,-392],[s*82,-312]],'#48606a',E,5);for(let j=0;j<6;j++)ret(s*108-18,-40-j*46,36,5,'#1a272f')}
      poli([[-84,0],[-84,-250],[0,-362],[84,-250],[84,0]],'#2a3941',E,6);
      elipse(0,-226,66,66,'#0d181f',E,0,7);
      for(let j=0;j<8;j++){if(j===2+c)continue;const q=j*TAU/8,r=q+TAU/8;poli([[0,-226],[Math.cos(q)*60,-226+Math.sin(q)*60],[Math.cos(r)*60,-226+Math.sin(r)*60]],(j+a)%2?C[j%3]:'#27505e',E,4)}
      T.coracao(0,-226,.62,'#e8265f',E,4);linha([[0,-240],[-8,-226],[6,-216],[0,-204]],'#ffe3ea',3);
      for(const x of [-46,0,46]){poli([[x-15,0],[x-15,-92],[x,-118],[x+15,-92],[x+15,0]],a?'#ffcf7a':'#6a5a40',E,4)}
    }},
    {w:230,h:430,luz:'#c9a8ff',d(a,c){ // torre torta com relógio parado
      poli([[-70,0],[-54,-300],[54,-312],[74,0]],'#3c4e58',E,6);poli([[-70,-296],[-6,-428],[70,-312]],'#5a2c42',E,5);linha([[-6,-428],[-2,-448]],E,7);
      for(let y=-40;y>-200;y-=44)for(const x of [-28,24])ret(x,y,16,24,(a+((y/44)|0)+x)%2?'#ffd98a':'#1a272f');
      elipse(0,-252,44,44,'#d8e8e4',E,0,6);for(let j=0;j<12;j++){const q=j*TAU/12;ret(Math.cos(q)*34-2,-252+Math.sin(q)*34-2,4,4,E)}
      linha([[0,-252],[0,-280]],E,6);linha([[0,-252],[22,-240]],E,5);linha([[-30,-282],[-8,-258],[-20,-238],[-6,-218]],'#48606a',3);
      for(const x of [-54,60])T.gota(x,a?-268:-280,10,C[c+1],E,3)
    }}
  ],
  arco:{w:840,h:730,luz:'#a8ecff',d(a){
    portal(628,s=>{ // colunas de ferro retorcido com cacos
      li([[0,0],[0,-625]],'#4a6270',30);for(let j=0;j<9;j++){const y=-j*68-20;li([[-26,y],[26,y-34],[-26,y-68]],'#6f8c9a',6);if(j%3===1)poli([[-40,y-18],[-22,y-52],[-14,y-16]],'#7fd0e4',E,3)}
      cx(0,0,76,46,'#27363f',5);
    },()=>{
      poli([[-370,40],[-300,-34],[-140,-72],[0,-92],[140,-72],[300,-34],[370,40],[300,8],[140,-26],[0,-40],[-140,-26],[-300,8]],'#384e5a',E,6);
      for(let k=-5;k<=5;k++){const x=k*56,y=-22+Math.abs(k)*8,L=22+((k+5)%3)*18;linha([[x,y-6],[x,y+L]],'#9ab8c4',3);T.gota(x,y+L+24,14,(k+a)%2?'#8fe8fa':'#e8265f',E,3)}
      T.coracao(0,-82,1.25,a?'#ff4f7c':'#c8204e',E,5);linha([[0,-104],[-12,-86],[10,-72],[-4,-56],[0,-44]],'#ffe3ea',4);
    },345)
  }},
  voadores:[
    {w:92,h:84,modo:'gira',d(a,c){ // guarda-chuva levado pelo vento
      li([[0,-6],[0,32],[-9,36]],'#b8ccd4',3,4);poli([[-42,0],[-28,-26],[0,-36],[28,-26],[42,0],[26,-9],[14,3],[0,-9],[-14,3],[-26,-9]],['#b0274f','#2a8fa8','#6a4aa8'][c],E,3);linha([[0,-36],[0,-44]],E,4)}},
    {w:52,h:80,modo:'cai',d(a,c){T.gota(0,6,20,['#8fe8fa','#a8c4ff','#ffb0c8'][c],E,3);elipse(-8,6,4,9,'#fff',null,.4);if(a)brilho(8,-10,6,'#fff')}},
    {w:92,h:72,d(a,c){ // retrato rasgado ao vento
      g.save();g.rotate(a?.16:-.1);poli([[-34,-30],[4,-28],[-6,-12],[6,2],[-4,16],[2,30],[-34,28]],'#e4e0d0',E,3);poli([[12,-27],[36,-28],[34,30],[10,29],[4,16],[14,2],[2,-12]],'#e4e0d0',E,3);
      ret(-28,-22,21,34,'#527886');ret(15,-21,15,34,'#80445a');for(const x of [-17,22]){elipse(x,-8,6,7,'#f1d9c8',E,0,1.5)}g.restore()}},
    {w:112,h:76,modo:'sobe',d(a,c){ // mariposa de vidro
      asas(a,.85,['#6fd8ee','#e0628a','#b59cf0'][c],'#f0fdff');elipse(0,4,6,20,'#1c2a34',E,0,3);for(const s of [-1,1])linha([[s*2,-14],[s*12,-28]],E,2.5)}}
  ]
});
})();
