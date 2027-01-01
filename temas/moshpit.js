/* MOSH PIT — original underground concert venue. The crowd protects its own:
   high-energy industrial punk silhouettes; no artist likeness, lyrics or logos. */
TEMAS.moshpit={
  nevoa:'#253338',nevoaMax:.62,amb:.9,vinheta:.42,
  cores:[['#a8ee39','#334e13','#eaffbd'],['#ff4752','#722330','#ffb9ab']],
  destaque:'#b9f35e',barra:'#d75b50',
  intro:['ENTER THE PIT','STOMP THE BEAT'],unidade:'STOMPS',
  elogios:['LOUDER!','ON BEAT!','FULL FORCE!','LOCKED IN!','UNSTOPPABLE!'],
  ouroTxt:['PIT SURGE!','AMPLIFIED!','FULL SEND!','MAX ENERGY!'],
  icones:[
    ()=>{const E='#16230d';poli([[-30,18],[-22,-12],[8,-34],[28,-25],[34,-4],[14,19],[-10,32]],'#283c18',E,4);
      poli([[-22,9],[-16,-8],[8,-24],[22,-17],[23,-5],[9,9],[-7,20]],'#d5fd88',E,3);
      for(const [x,y] of [[-13,8],[3,-9],[16,-16]])elipse(x,y,4,4,'#f3ffdd',E,0,2);
      linha([[-24,19],[-7,28],[19,12]],'#769e30',5)},
    ()=>{const E='#35101b';poli([[-33,20],[-33,-25],[-17,-37],[30,-37],[35,25],[20,34],[-25,34]],'#672136',E,4);
      elipse(0,5,24,24,'#ff9f9d',E,0,4);elipse(0,5,14,14,'#913245',E,0,3);elipse(0,5,6,6,'#fce3d2',E,0,2);
      ret(-25,-30,49,7,'#fa6c66');ret(-25,27,49,4,E)}
  ],
  texBotao(u,v){return (h2(Math.floor((u+1)*12),Math.floor((v+1)*12))-.5)*.48+(Math.abs((u+v)*4%1)<.09?.3:0)},
  pistaPx(u,v,x,y){
    const a=borda(u),q=(v*64)%1,d=(u*8)%1;
    if(a>236&&a<276){
      if(a<241||a>272)return [67,79,78,20];
      if(q>.15&&q<.34&&Math.abs(a-255)<9)return [127,169,57,185];
      return ((Math.floor(v*64)+Math.floor(a/13))&1)?[35,41,40,0]:[58,63,50,0];
    }
    if(a>=276)return [11,16,17,0];
    if(Math.abs(u-.5)<.007&&q<.55)return [90,103,101,24];
    if(q<.025||d<.024)return [13,17,19,0];
    if((Math.abs(d-.1)<.027||Math.abs(d-.9)<.027)&&(q<.095||q>.9))return [100,112,111,36];
    const n=h2(x>>2,y>>2)*.37+h2(Math.floor(u*8),Math.floor(v*64))*.38+.24;
    return pal(['#171c21','#242a2e','#333b40','#455055'],n,x,y);
  },
  chaoPx(u,v,x,y){
    const a=(u*9)%1,b=(v*46)%1,n=h2(x>>2,y>>3)*.58+h2(x>>5,y>>6)*.4;
    if(a<.021||b<.018)return [14,18,19,0];
    if(h2(x>>5,y>>5)>.89&&b>.3&&b<.4)return [66,48,40,0];
    return pal(['#20282b','#2f383a','#465052','#626160'],n*.9,x,y)
  },
  prepara(){
    this.sky=ceuDe(['#070c10','#111a23','#1c2830','#3c4749','#7b6a52'],.19);
    this.smoke=nuvens(195,5,.5,['#2d4142','#57716b','#827965'],.66);
    const E='#10161a', S=this.s={};
    S.amp=sprite(132,184,66,177,()=>this.amp(0,0,1,0, '#9eca46'),{grao:.17,vol:.25});
    S.drum=sprite(150,150,75,144,()=>{const {cx,li}=KIT;for(const s of [-1,1])li([[s*30,-72],[s*50,0]],'#71878b',7);
      elipse(0,-54,48,48,'#3b5256',E,0,5);elipse(0,-54,38,38,'#4a6264',E,0,4);elipse(0,-54,18,18,'#263135',E,0,4);
      ret(-10,-110,20,6,'#c2cebc');li([[0,-105],[0,-64]],'#aab9b2',5);elipse(0,-108,42,8,'#bf9c71',E,0,3);});
    S.cable=sprite(142,122,71,115,()=>{for(let j=0;j<4;j++)elipse(0,-15-j*11,61-j*6,16,'#292e33','#738385',0,4);
      linha([[0,-50],[46,-75],[61,-98]],'#263237',13);linha([[0,-50],[46,-75],[61,-98]],'#829294',5);
      ret(55,-105,12,14,'#acb7af')});
    S.bar=sprite(152,146,76,140,()=>{const {li}=KIT;
      for(const s of [-1,1])li([[s*58,0],[s*48,-105]],'#849a98',10);
      for(const y of [-45,-95])li([[-66,y],[66,y]],'#677879',9);
      for(let i=-2;i<=2;i++)li([[i*25,-42],[i*25,-92]],'#708581',5);
      ret(-48,-106,96,13,'#d16c4d');for(let i=-4;i<4;i++)ret(i*12,-103,5,6,'#3e3834')});
  },
  amp(x,y,k,a,C){const {cx}=KIT,E='#12171a';g.save();g.translate(x,y);g.scale(k,k);
    for(const [b,h,r] of [[0,91,30],[-91,75,24]]){
      cx(0,b,112,h,'#29383d',5);ret(-49,b-h+7,98,h-14,'#121c23');
      for(let j=0;j<h-17;j+=5)ret(-45,b-h+9+j,90,1,'#4c5e60');
      elipse(0,b-h*.52,r+3,r+3,'#627579',E,0,4);elipse(0,b-h*.52,r-2,r-2,'#17272d',E,0,3);
      elipse(0,b-h*.52,(r-12)+(a?3:0),(r-12)+(a?3:0),C,E,0,3);
      ret(-39,b-h+4,78,3,C);for(const xx of [-45,45])parafuso(xx,b-7,'#99a9a7')
    }g.restore();
  },
  fan(a,c,kind=0){const {E,li,gente}=KIT,C=['#b2bd69','#c85546','#79a3ad'][c];
    if(kind===0){gente(a,{p:['#bb805e','#925d46','#e0ad84'][c],r:'#28373b',c:'#33393f',k:'#573f35',t:'moicano',pe:C,b:y=>{ret(-12,-54+y,24,13,C);ret(-6,-52+y,12,9,'#15191b')}})}
    else if(kind===1){gente(a,{p:['#e2a884','#805747','#b78b70'][c],r:C,c:'#222b31',k:'#251e23',t:'longo',pe:'#b8c4ad',b:y=>{for(const x of [-9,0,9])ret(x-2,-53+y,4,16,'#11181b')}})}
    else if(kind===2){const y=a?-6:0;for(const s of [-1,1]){li([[s*17,-29+y],[s*(a?31:21),-7]],'#45535b',13);elipse(s*(a?34:22),-4,13,7,'#1a2227',E,0,4);li([[s*25,-66+y],[s*(a?48:42),a?-103:-38]],'#b77b5b',14);elipse(s*(a?49:42),(a?-103:-38)+y,8,8,'#26323a',E,0,3)}
      poli([[-32,-76+y],[32,-76+y],[38,-30+y],[-38,-30+y]],'#59676a',E,4);ret(-25,-66+y,50,6,C);
      elipse(0,-98+y,24,22,'#b77b5b',E,0,4);poli([[-26,-100+y],[-20,-120+y],[25,-116+y],[26,-99+y]],'#3f4a44',E,3);ret(-19,-104+y,38,6,'#161d20');KIT.olhos(0,-93+y,9,3.4,'#e8efde',a);KIT.boca(0,-83+y,5,a)}
    else{ // squat stage tech with ear protection
      const y=a?-4:0;for(const s of [-1,1]){li([[s*10,-30+y],[s*20,-5]],'#2c333a',11);elipse(s*21,-3,12,6,'#34454b',E,0,3);li([[s*18,-56+y],[s*34,a?-90:-35]],'#c18465',9)}
      poli([[-24,-62+y],[24,-62+y],[26,-23+y],[-26,-23+y]],'#9a704d',E,4);ret(-14,-52+y,28,14,C);elipse(0,-82+y,23,22,'#cc9977',E,0,3);
      elipse(0,-87+y,24,21,'#647a7a',E,0,3);ret(-21,-83+y,42,7,'#182427');for(const s of [-1,1])elipse(s*23,-78+y,6,12,C,E,0,3);KIT.boca(0,-68+y,5,a)}
  },
  ceu(t,p,e,i,go,v){
    g.drawImage(this.sky,0,0);const sx=-v*24;
    g.globalAlpha=.75;rola(this.smoke,t*3+sx,54);g.globalAlpha=1;
    // warehouse roof, steel I-beams, distant crowd and enormous stage.
    for(let k=0;k<7;k++){const x=k*100-42+sx*.12;linha([[x,-17],[x+35,88],[x+98,-17]],'#111c22',13);linha([[x,-17],[x+35,88],[x+98,-17]],'#4e5b58',3)}
    ret(0,90,W,10,'#3b4b4d');ret(0,100,W,5,'#141d22');
    // restrained moving beams; no full-screen strobe
    g.save();g.globalCompositeOperation='lighter';for(let k=0;k<5;k++){const x=58+k*106+sx*.2,y=109,spread=45+14*Math.sin(t*.8+k),end=x+Math.sin(t*.7+k*1.5)*100,C=k%2?'#dc675a':'#a0cf58';
      const q=g.createLinearGradient(x,y,end,278);q.addColorStop(0,rgba(C,.24+p.v*.07));q.addColorStop(1,rgba(C,0));poli([[x-6,y],[x+6,y],[end+spread,290],[end-spread,290]],q)}g.restore();
    // central stage truss and speaker wall, kept low enough not to fight HUD
    const c=270+sx*.5;for(const s of [-1,1]){const x=c+s*112;ret(x-8,133,16,150,'#28363b');for(let h=137;h<282;h+=22)linha([[x-7,h],[x+7,h+20]],'#687671',2);
      for(let k=0;k<3;k++){const yy=174+k*33;ret(x+s*13-24,yy,48,30,'#141b21');elipse(x+s*13,yy+15,12,12,'#384a4c','#202a2e',0,3);elipse(x+s*13,yy+15,5+p.v*2,5+p.v*2,s>0?'#933b38':'#597943')}}
    ret(c-126,128,252,11,'#2b3b43');for(let k=0;k<9;k++){const x=c-104+k*26;elipse(x,146,7,7,k%2?'#ee7667':'#cef17c','#1a2225',0,2);luz(x,146,16,19,k%2?'#e86959':'#b4ed6e',.36+p.v*.2)}
    // silhouette of a distant crowd behind the lane (friendly concert)
    for(let k=0;k<43;k++){const x=mod(k*14+sx*.2,W),h=16+rnd(k*7+3)*22,yy=295;elipse(x,yy-h,6,8,'#172326');ret(x-5,yy-h+5,10,h-5,'#182325');const a=Math.sin(t*5+k)>0;linha([[x-4,yy-h+12],[x-9,yy-h+(a?-9:6)]],'#182325',4)}
    if(go<1.8){luz(c,230,190,100,'#b5f775',.42*(1-go/1.8))}
    for(let k=0;k<32;k++){const x=mod(rnd(k*2)*W+Math.sin(t*.5+k)*15,W),y=mod(rnd(k*5+7)*165-t*7,165)+120;ret(x,y,2,2,k%3?'#7b8b79':'#d0785c')}
  },
  neblina(t,p,e,i){const q=g.createLinearGradient(0,HOR-16,0,HOR+65);q.addColorStop(0,'rgba(49,66,63,0)');q.addColorStop(.35,'rgba(84,109,101,.19)');q.addColorStop(1,'rgba(49,66,63,0)');g.fillStyle=q;g.fillRect(0,HOR-16,W,81)},
  nObjetos:6,
  objeto(tp,t,v,k,lado,go){const a=v>.4?1:0,C=mod(k,3);
    if(tp===0)poe(this.s.amp,0,0,1);
    else if(tp===1)this.fan(a,C,0);
    else if(tp===2)poe(this.s.drum,0,0,1);
    else if(tp===3)this.fan(a,C,2);
    else if(tp===4)poe(this.s.cable,0,0,1);
    else poe(this.s.bar,0,0,1);
  },
  poste(t,v,k,lado,go){const E='#141c20';poli([[-12,0],[12,0],[8,-46],[-8,-46]],'#45585b',E,3);ret(-6,-37,12,5,'#c3d6c4');
    const c=lado<0?'#b9ef62':'#f17366';elipse(0,-51,10,9,v>.4?c:'#52605b',E,0,3);if(v>.4)luz(0,-51,22,22,c,.45)},
  mascote(t){ // original festival mascot, black hoodie, patched denim, boots and ear protection
    const {E,li}=KIT;g.save();g.scale(3.15,3.15);
    for(const s of [-1,1]){li([[s*11,-53],[s*17,-14]],'#58656a',15);poli([[s*8,-16],[s*26,-16],[s*30,-5],[s*4,-5]],'#202a30',E,3);ret(s*16-10,-7,20,4,'#b4cc67')}
    poli([[-32,-112],[32,-112],[25,-48],[-25,-48]],'#27373a',E,4);poli([[-24,-97],[24,-97],[17,-55],[-17,-55]],'#414e4c',E,3);
    for(const s of [-1,1]){li([[s*25,-100],[s*42,-85],[s*49,-127]],'#2b373a',13);elipse(s*49,-129,9,10,'#b9896a',E,0,3)}
    ret(-11,-78,22,13,'#acd95e');linha([[-9,-75],[8,-67]],'#1b2821',3);
    elipse(0,-132,29,29,'#27363a',E,0,4);elipse(0,-136,20,21,'#be8a6c',E,0,3);poli([[-19,-144],[-8,-158],[0,-164],[9,-155],[18,-148],[13,-139],[-9,-145]],'#382f2b',E,3);
    for(const s of [-1,1]){elipse(s*23,-135,6,14,'#a9de4c',E,0,3);elipse(s*8,-134,4,5,'#e8efda',E,0,2);elipse(s*8,-133,2,3,E)}
    elipse(0,-121,8,5,'#422925',E,0,2);ret(-5,-124,10,3,'#e9e1ce');g.restore();
  },
  particula(x,y,d,vida,i,c,r){g.save();g.translate(x,y);g.rotate(i*1.83+vida*.8);poli([[-r*.65,-r*.27],[r*.52,-r*.4],[r*.85,r*.18],[-r*.12,r*.61]],c[0]);ret(-r*.45,-r*.19,r*.5,Math.max(1,r*.15),c[2]);g.restore()},
  apertador(cor,a){return sprite(230,370,115,300,()=>{const E='#11171c',[c,esc,cl]=cor;
    // left steel-toe combat boot, distinct inner toe and outside zipper
    poli([[-45,86],[-37,-39],[37,-39],[48,86]],'#4b555d',E,5);poli([[-31,-27],[-25,82],[-13,82],[-15,-28]],'#66727a');linha([[27,-25],[32,81]],'#9aaba9',2);
    const shape=()=>{g.beginPath();g.moveTo(-37,-27);g.bezierCurveTo(-44,-67,-52,-94,-53,-143);g.bezierCurveTo(-53,-187,-22,-216,14,-228);g.bezierCurveTo(36,-236,55,-216,56,-182);g.bezierCurveTo(55,-143,33,-104,37,-27);g.quadraticCurveTo(0,-13,-37,-27);g.closePath()};
    shape();g.strokeStyle=E;g.lineWidth=19;g.stroke();shape();g.strokeStyle=a?cl:c;g.lineWidth=9;g.stroke();shape();g.fillStyle='#252f36';g.fill();g.strokeStyle=E;g.lineWidth=4;g.stroke();
    g.save();shape();g.clip();
    poli([[-64,-184],[-34,-179],[9,-176],[60,-185],[70,-239],[-63,-248]],'#66777c',E,4);
    linha([[-34,-207],[-9,-218],[16,-222],[36,-211]],'#c3d0ce',4);
    poli([[-22,-168],[29,-170],[34,-67],[-26,-65]],'#384950',E,4);
    for(let j=0;j<6;j++){const y=-157+j*16;
      for(const s of [-1,1]){elipse(s*24,y,5.5,5.5,'#8faaa9',E,0,2);elipse(s*24,y,2.3,2.3,'#161f25')}
      linha([[-21,y+3],[22,y+10]],'#b8c4a5',4);linha([[21,y-3],[-20,y+7]],c,3)}
    for(let j=0;j<8;j++)ret(-43,-140+j*11,6,5,'#95a2a0');
    ret(-52,-109,9,26,c);ret(39,-143,9,36,esc);g.restore();
    poli([[-40,-30],[-42,-63],[40,-63],[38,-30]],'#283740',E,4);ret(-28,-59,56,6,c);ret(-39,-38,78,6,'#10171b');
    if(a){luz(0,-144,91,125,c,.3);for(const s of [-1,1])for(let j=0;j<3;j++)brilho(s*(64+j*7),-88-j*35,7-j,cl)}
  },{grao:.18,vol:.32})}
};

/* ---------- padrão cheio: lived-in underground venue, speaker towers and steel truss ---------- */
(()=>{const {E,cx,li,gente,bicho,portal,lampadas}=KIT,T=TEMAS.moshpit,C=['#b3d852','#d96957','#7db7bd'];
Object.assign(T,{
  atos:[['#28c6b5',.60],['#c94436',.62],['#367edb',.62],['#d8ce95',.60]],giro:1.26,
  plateia:[
    {w:102,h:136,d(a,c){T.fan(a,c,0)}},
    {w:110,h:134,d(a,c){T.fan(a,c,1)}},
    {w:126,h:142,d(a,c){T.fan(a,c,2)}},
    {w:100,h:123,d(a,c){T.fan(a,c,3)}},
    {w:138,h:190,fixo:1,d(a,c){T.amp(0,0,1,a,C[c])}},
    {w:116,h:105,fixo:1,d(a,c){cx(0,0,96,68,'#35474b');ret(-41,-58,82,7,C[c]);for(const x of [-28,0,28])elipse(x,-30,9,9,a?C[c]:'#141d23',E,0,3);for(const x of [-39,39])parafuso(x,-12,'#9aaba9');li([[-38,-68],[-28,-83],[28,-83],[38,-68]],'#677f82',6)}}
  ],
  marcos:[
    {w:266,h:425,luz:'#a8ee39',d(a,c){
      for(const x of [-114,114]){li([[x,0],[x,-402]],'#6b7a77',13);for(let j=0;j<10;j++)li([[x-9,-j*40],[x+9,-j*40-36]],'#586661',4)}
      g.save();g.translate(0,-12);g.scale(1.85,2.05);T.amp(0,0,1,a,C[c]);g.restore();
      cx(0,-382,244,25,'#415357');lampadas([[-88,-389],[-44,-389],[0,-389],[44,-389],[88,-389]],a,C,9)
    }},
    {w:275,h:396,luz:'#e67662',d(a,c){
      // lighting scaffold + pod of speakers
      for(const x of [-105,105]){li([[x,0],[x,-352]],'#677678',13);for(let j=0;j<8;j++)li([[x-7,-j*42],[x+7,-j*42-40]],'#a0af9d',4)}
      for(const y of [-75,-145,-220,-295,-357])li([[-115,y],[115,y]],'#43565b',12);
      poli([[-93,-14],[93,-14],[70,-250],[-70,-250]],'#3c4d50',E,6);
      for(let j=0;j<4;j++){const y=-49-j*50;elipse(0,y,35,24,'#152228','#708487',0,5);elipse(0,y,17+a*2,13+a*2,C[(j+c)%3],E,0,3)}
      for(const x of [-68,0,68]){cx(x,-330,49,40,'#303f48');elipse(x,-346,15,13,a?C[c]:'#516063',E,0,4)}
    }},
    {w:300,h:365,luz:'#82bfc8',d(a,c){
      // giant industrial fan, bolted mesh and motor housing
      cx(0,0,232,65,'#40535a');for(const s of [-1,1])li([[s*86,-62],[s*56,-134]],'#697d7b',19);
      elipse(0,-208,129,129,'#657778',E,0,7);elipse(0,-208,117,117,'#1c3138',E,0,5);
      for(let j=0;j<5;j++){g.save();g.translate(0,-208);g.rotate(j*TAU/5+(a?.42:0));poli([[9,-5],[26,-88],[70,-103],[81,-69],[53,-23]],'#748c8d',E,4);g.restore()}
      elipse(0,-208,26,26,C[c],E,0,4);for(let j=0;j<9;j++){const ang=j*TAU/9;parafuso(Math.cos(ang)*123,-208+Math.sin(ang)*123,'#d2d3ba')}
    }}
  ],
  arco:{w:840,h:735,luz:'#b1e754',d(a){
    portal(645,s=>{
      for(const x of [-34,34])li([[x,0],[x,-635]],'#536b70',14);
      for(let j=0;j<10;j++){const y=-j*62;li([[-34,y],[34,y-62]],'#81928b',8);li([[34,y],[-34,y-62]],'#526a6a',7);li([[-39,y],[39,y]],'#374c52',10)}
      cx(0,-8,95,49,'#2a3d43');for(let j=0;j<6;j++)elipse(0,-70-j*92,9,9,(a+j)%2?'#d4f488':'#546754',E,0,4)
    },()=>{
      cx(0,52,784,103,'#374c52',7);for(let x=-370;x<348;x+=64){li([[x,-40],[x+60,40]],'#8c9e96',8);li([[x,40],[x+60,-40]],'#637a7c',7)}
      ret(-197,-35,394,70,'#17262b');texto(a?'PIT SURGE':'STOMP ZONE',0,-17,5,a?'#e7ffb9':'#a9dc5b');
      for(const s of [-1,1])lampadas([[s*235,0],[s*280,0],[s*325,0]],a,C,11)
    },347)
  }},
  voadores:[
    {w:116,h:64,d(a,c){ // rolling spotlight drone
      elipse(-25,0,26,12,'#5c7678',E,0,3);elipse(25,0,26,12,'#5c7678',E,0,3);cx(0,19,42,37,'#323f47');elipse(0,4,13,13,C[c],E,0,3);for(const s of [-1,1])linha([[s*19,-8],[s*48,-15+(a?4:0)]],'#bdc7b1',4)}},
    {w:76,h:88,modo:'sobe',d(a,c){ // wristband passing through rising haze
      elipse(0,0,30,35,'#1d2b2b',E,0,3);elipse(0,0,25,30,null,C[c],0,8);ret(-11,-34,22,14,'#d6d9c6');ret(-7,-30,14,6,C[c]);if(a)brilho(11,18,7,C[c])}},
    {w:88,h:88,modo:'gira',d(a,c){ // stylized flying vinyl-sized speaker cone
      elipse(0,0,37,37,'#344a51',E,0,4);elipse(0,0,28,28,'#101e24','#748883',0,3);elipse(0,0,12,12,C[c],E,0,4);for(let k=0;k<6;k++){const q=k*TAU/6;ret(Math.cos(q)*32-2,Math.sin(q)*32-2,4,4,'#c0cdc0')}}},
    {w:68,h:76,modo:'cai',d(a,c){poli([[-14,-34],[18,-22],[24,29],[-22,34],[-29,-10]],'#c5d1be',E,3);poli([[-12,-19],[14,-13],[18,17],[-12,20]],C[c]);linha([[-12,-12],[12,12]],'#30413c',4)}}
  ]
});
})();
