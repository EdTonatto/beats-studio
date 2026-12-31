/* ================= FENDA: um quintal no meio do milharal seco, sob um céu de enxofre; a casa rachou ao meio, a turma invadiu e tudo se divide em dois lados (branco e vermelho); nos dourados a fenda se abre ================= */
TEMAS.fenda={
  nevoa:'#2a2712',nevoaMax:.72,amb:1,vinheta:.6,
  cores:[['#d6e4dc','#4a6058','#ffffff'],['#e02a18','#6a0a04','#ffb49a']],destaque:'#ff6a2a',barra:'#d8d4b8',
  intro:['SPLIT','IN TWO'],unidade:'HITS',elogios:['RAW!','BREAK IT!','LOUDER!','HOLD ON!','UNLEASHED!'],ouroTxt:['SNAP!','TWO SIDES','BREAK OUT!'],
  // ícones: o mesmo rosto partido; o lado calmo (olho fechado) e o lado furioso (olho arregalado)
  icones:[0,1].map(p=>()=>{const E=p?'#3a0402':'#16241f';g.save();if(p)g.scale(-1,1);
    g.beginPath();g.moveTo(8,-38);g.bezierCurveTo(-42,-38,-40,26,-6,40);g.lineTo(8,40);g.lineTo(-2,20);g.lineTo(12,2);g.lineTo(-4,-16);g.closePath();g.fillStyle='#fff';g.fill();g.strokeStyle=E;g.lineWidth=6;g.lineJoin='round';g.stroke();
    if(p){elipse(-16,-8,10,11,E);elipse(-14,-10,3,3,'#fff');linha([[-30,-28],[-4,-18]],E,7);elipse(-10,22,10,9,E)}
    else{linha([[-27,-8],[-17,-2],[-6,-8]],E,6);linha([[-20,22],[-5,22]],E,6)}g.restore()}),
  texBotao:(u,v)=>(fbm(u,v,4,4,3)-.5)*.8+(Math.abs(u-.5+Math.sin(v*22)*.04)<.035?-.55:0),
  // pista: assoalho arrancado da casa, partido no meio por uma fenda em brasa; borda: arame farpado
  pistaPx(u,v,x,y){const a=borda(u),raiz_=Math.abs((u*2-1)*LARG+(fbm(v,.5,48,1,3)-.5)*34);
    if(a>236&&a<276){if(a<240||a>272)return [14,12,6,0];const q=(v*56)%1,fio=Math.min(Math.abs(a-256-Math.sin(v*56*TAU)*7),Math.abs(a-256+Math.sin(v*56*TAU)*7));
      if(Math.abs(q-.5)<.06&&Math.abs(a-256)<15)return [220,218,190,120];if(fio<3)return [168,164,140,60];return pal(['#1c1608','#2a220c','#3a3012'],fbm(u,v,40,90,2),x,y)}
    if(a>=276)return pal(['#1a1708','#28240c','#3a3412','#4c441a'],fbm(u,v,90,200,4)*1.4-.25+(h2(x>>1,y>>3)-.5)*.3,x,y);
    if(raiz_<4)return [255,150,60,230];if(raiz_<9)return [150,36,10,110];if(raiz_<16)return [30,8,4,0];
    const tab=Math.floor(u*14),j=(v*20+h2(tab,5))%1,fu=(u*14)%1;
    if(fu<.05||j<.012)return [8,6,3,0];
    if((j<.05||j>.975)&&Math.abs(fu-.5)<.08)return [120,112,90,10];
    const n=fbm(u,v,110,40,3)*.9+h2(tab,9)*.3-.25,lado=u<.5;
    return pal(lado?['#0e1210','#171d19','#202822','#2b342c']:['#150c07','#20110a','#2c170d','#3a1f10'],n,x,y)},
  // chão: terra rachada com tufos de capim seco
  chaoPx(u,v,x,y){const [d,id]=pedras(u,v,14,110),n=fbm(u,v,30,240,4);
    if(d<.05)return [14,10,4,0];
    if(fbm(u,v,9,70,3)>.57&&h2(x,y>>2)>.62)return pal(['#5a5016','#80721e','#aa9a2c'],h2(x>>1,y>>2),x,y);
    return pal(['#1c1608','#2a220c','#382c10','#4a3a16'],n*1.3-.3+h2(id,3)*.22,x,y)},
  prepara(){this.fundo=ceuDe(['#0a0b04','#16180a','#2c2e10','#55541a','#8a8026','#b8a23c'],.2);
    this.nv=nuvens(HOR-30,7,.46,['#08090a','#141508','#24260e','#424012']);
    this.morro=serra(70,6,.5,.3,['#0c0c04','#16150a','#201e0c'],'#4a4616',0)},
  // pé de milho seco
  milho(x,y,h,k,t,v){const b=Math.sin(t*2+k)*4+v*5*(k%2?1:-1);linha([[x,y],[x+b*.5,y-h*.5],[x+b,y-h]],'#3a3210',4);
    for(let i=1;i<4;i++){const s=(i+k)%2?1:-1,yy=y-h*i/4;linha([[x+b*i/4,yy],[x+b*i/4+s*13,yy-9],[x+b*i/4+s*21,yy+3]],i%2?'#6a5a1a':'#4a4014',3)}linha([[x+b,y-h],[x+b+3,y-h-10]],'#8a7a24',2)},
  // a fenda no céu: abre nos dourados
  fendaCeu(x,t,p,go){const ab=go<2.4?suave(clamp(go/.2))*(1-suave(clamp((go-1.4)))):0,N=9,e=[],d=[];
    for(let i=0;i<=N;i++){const y=i/N*(HOR-52),q=x+(rnd(i*3+1)-.5)*46+Math.sin(t*1.3+i)*3,w=(3+p.v*6+ab*46)*Math.sin((i+.6)/(N+1.2)*Math.PI);e.push([q-w,y]);d.push([q+w,y])}
    luz(x,120,90+ab*150+p.v*30,190,'#ff5a14',.3+p.v*.2+ab*.45);poli(e.concat(d.reverse()),'#ff6a18');
    linha(e,'#ffd9a0',2.5);linha(d,'#2a0a02',3);
    for(let i=2;i<N;i+=2){const s=i%4?1:-1,a=s>0?d[N-i]:e[i];linha([a,[a[0]+s*24,a[1]+8+rnd(i)*14],[a[0]+s*(36+ab*30),a[1]-4]],'#ff8a30',2)}},
  ceu(t,p,e,i,go,v){const sx=-v*34,E='#080602';g.drawImage(this.fundo,0,0);
    rola(this.nv,t*14+sx,0);
    soma(.22+i*.14,()=>rola(this.nv,-t*25+400,26));
    this.fendaCeu(W/2+sx*.6,t,p,go);
    rola(this.morro,sx*.6+200,HOR-66);
    // corvos ao longe
    for(let k=0;k<9;k++){const x=mod(rnd(k)*W+t*(12+k*3),W+60)-30,y=40+rnd(k+4)*130+Math.sin(t*2+k)*7,a=Math.sin(t*8+k)*5;linha([[x-9,y-a],[x,y],[x+9,y-a]],E,3)}
    // a casa rachada: duas metades tombando para lados opostos
    const cx_=W/2+sx*.5,ab=4+p.v*3+(go<2?18*(1-go/2):0);
    luz(cx_,HOR-70,130,100,'#ff6a1e',.55+p.v*.25+(go<1.5?.3*(1-go/1.5):0));
    for(const s of [-1,1]){g.save();g.translate(cx_+s*ab,HOR+4);g.rotate(s*(.045+ab*.0016));g.scale(s,1);
      const par=s<0?'#8c9488':'#7a3a24',tel=s<0?'#2a302a':'#3a140a';
      poli([[2,0],[100,0],[100,-92],[2,-92],[12,-70],[0,-50],[10,-28]],par,E,4);
      for(let y=-82;y<-6;y+=11)linha([[10,y],[99,y]],'rgba(0,0,0,.35)',2);
      poli([[2,-92],[2,-150],[14,-141],[22,-146],[112,-88],[100,-84]],tel,E,4);linha([[16,-132],[92,-86]],'rgba(255,255,255,.12)',3);
      for(const [wx,wy] of [[26,-78],[64,-78],[64,-38]]){const on=go<1.6||h2(wx+s*7,Math.floor(t*M.bpm/60))>.4;ret(wx-2,wy-2,26,30,E);ret(wx,wy,22,26,on?(s<0?'#e8f4d8':'#ff8a2a'):'#161006');ret(wx+10,wy,2,26,E);ret(wx,wy+12,22,2,E);
        if(on){const b=mod(Math.floor(t*M.bpm/60)+wx,2);elipse(wx+11,wy+17-b*2,4,5,E);linha([[wx+11,wy+19-b*2],[wx+5,wy+8+b*7]],E,2);linha([[wx+11,wy+19-b*2],[wx+18,wy+15-b*7]],E,2)}}
      ret(24,-36,28,36,'#1a0e06');linha([[20,-32],[56,-6]],'#5a4a24',5);linha([[20,-10],[56,-28]],'#5a4a24',5);g.restore()}
    // tábuas voando da fenda da casa
    for(let k=0;k<10;k++){const f=mod(t*(.25+rnd(k)*.3)+rnd(k+3),1),x=cx_+(rnd(k+7)-.5)*190*(.3+f),y=HOR-60-f*130+f*f*60;g.save();g.translate(x,y);g.rotate(t*(2+rnd(k)*3)+k);g.globalAlpha=1-f;ret(-9,-3,18,6,k%2?'#8a3a1a':'#a8ac98');g.restore()}g.globalAlpha=1;
    for(let k=0;k<30;k++){const x=k*19-8+sx*.8;if(Math.abs(x-cx_)<125)continue;this.milho(x,HOR+8,34+rnd(k+2)*42,k,t,p.v)}},
  neblina(t,p,e,i){const q=g.createLinearGradient(0,HOR-18,0,HOR+70);q.addColorStop(0,'rgba(150,130,40,0)');q.addColorStop(.28,`rgba(${mix(150,190,i)|0},${mix(130,80,i)|0},${mix(40,24,i)|0},${.34+p.v*.14*e})`);q.addColorStop(1,'rgba(42,39,18,0)');g.fillStyle=q;g.fillRect(-12,HOR-18,W+24,90)},

  /* bonecos: base em 0,0 */
  cabelo(y,a,c){const s=a?1:-1;for(let k=-3;k<=3;k++)KIT.li([[k*6,-94+y],[k*9+s*(a?14:4),-70+y+(a?-16:4)],[k*11+s*(a?20:6),-48+y+(a?-22:6)+Math.abs(k)*2]],c,5,4)},
  duasCaras(y,a){const E='#0a0704';for(const [s,c] of [[-1,'#e8ece0'],[1,'#d8301c']]){g.beginPath();g.moveTo(s*2,-98+y);g.bezierCurveTo(s*30,-98+y,s*30,-52+y,s*3,-54+y);g.lineTo(s*9,-68+y);g.lineTo(s*1,-80+y);g.closePath();g.fillStyle=c;g.fill();g.strokeStyle=E;g.lineWidth=3;g.stroke()}
    linha([[-16,-78+y],[-11,-75+y],[-6,-78+y]],E,3);elipse(12,-77+y,5,a?7:5,E);elipse(13,-79+y,2,2,'#fff');linha([[4,-88+y],[20,-83+y]],E,3);linha([[-14,-64+y],[-5,-64+y]],E,3);elipse(11,-63+y,6,a?7:3,E)},
  tvCara(y,a){const E='#0a0704';KIT.cx(0,-56+y,56,48,'#5a5238',4);ret(-23,-98+y,38,34,E);for(let j=0;j<8;j++)for(let i=0;i<9;i++){const q=h2(i+a*31,j+3);ret(-21+i*4,-96+y+j*4,4,4,q>.6?'#e8ecd8':q>.3?'#7a8272':'#2a2e26')}
    for(const s of [-1,1])poli([[-4+s*11,-86+y],[-4+s*4,-82+y],[-4+s*11,-78+y]],'#ff3a18',E,2);elipse(21,-90+y,3,3,'#e8b83a');elipse(21,-78+y,3,3,'#e02a18');linha([[-8,-104+y],[-22,-122+y+(a?4:0)]],E,3);linha([[6,-104+y],[22,-120+y]],E,3)},
  panela(y,a){const E='#0a0704';poli([[-25,-58+y],[25,-58+y],[23,-90+y],[-23,-90+y]],'#9aa4a0',E,3.5);ret(-30,-94+y,60,8,E);ret(-27,-93+y,54,5,'#c8d0c8');linha([[-25,-84+y],[-35,-84+y]],E,7);linha([[25,-84+y],[35,-84+y]],E,7);ret(-5,-106+y,10,13,E);
    KIT.olhos(0,-77+y,9,4.5,'#fff',a);linha([[-16,-87+y],[-4,-82+y]],E,3);linha([[16,-87+y],[4,-82+y]],E,3);KIT.boca(0,-65+y,6,1,'#7a1008');
    for(let k=0;k<3;k++){const s=(k-1)*11;elipse(s+(a?s*.5:0),-114+y-(a?8:0)-(k&1)*7,6+a*3,5+a*2,'#e8ecd8',E,0,2)}},
  espantalho(y,a){const E='#0a0704';linha([[0,0],[0,-70]],E,12);linha([[0,0],[0,-70]],'#6a4a1a',6);
    const b=a?-14:4;linha([[-44,-68+y-b],[0,-62+y],[44,-68+y+b]],E,20);linha([[-44,-68+y-b],[0,-62+y],[44,-68+y+b]],'#4a5a48',12);for(const s of [-1,1])for(let k=0;k<4;k++)linha([[s*44,-68+y+s*b],[s*(56+k*2),-78+k*7+y+s*b]],'#c8a832',3);
    poli([[-22,-24+y],[-12,-20+y],[-4,-28+y],[6,-19+y],[22,-26+y],[15,-68+y],[-15,-68+y]],'#7a2a18',E,4);ret(-10,-52+y,11,12,'#c8a832');
    for(const s of [-1,1]){g.save();g.translate(s*13,-82+y);g.rotate(s*(a?.45:.18));elipse(0,-6,15,17,'#b89a58',E,0,3.5);linha([[-8,-9],[-2,-3]],E,3);linha([[-2,-9],[-8,-3]],E,3);elipse(6,-6,3.5,3.5,E);linha([[-8,6],[-4,3],[0,7],[4,3],[8,6]],E,2);poli([[-19,-18],[19,-18],[9,-22],[5,-34],[-7,-34],[-9,-22]],'#3a2c10',E,3);g.restore()}},
  amplis(y,a){const E='#0a0704';for(let k=0;k<2;k++){const yy=-k*44;KIT.cx(0,yy,74,42,'#1c1a12',4);for(const x of [-18,18]){elipse(x,yy-21,13+(a?2:0),13+(a?2:0),'#3a3830',E,0,3);elipse(x,yy-21,5,5,k?'#e02a18':'#d6e4dc')}}KIT.cx(0,-88,80,18,'#3a3420',3);for(let i=0;i<6;i++)elipse(-28+i*11,-97,3,3,i<3+a*2?'#ff5a1a':'#6a6440')},
  fardo(y,a){const E='#0a0704';KIT.cx(0,0,86,44,'#9a8426',4);for(const x of [-22,22])linha([[x,-2],[x,-42]],'#4a2a0a',4);for(let k=0;k<14;k++)linha([[-40+k*6,-42],[-43+k*6+(a?3:-2),-52-rnd(k)*8]],'#c8ae3a',2.5);ret(-12,-72,24,28,E);ret(-9,-69,18,22,'#2a2410');luz(0,-58,34,34,'#ff8a20',a?.9:.6);chama(0,-49,14,18,a,2)},
  turma(y,a,k){const E='#0a0704';for(const s of [-1,1]){linha([[s*11,-52+y],[s*(a?21:13),-7]],E,18);linha([[s*11,-52+y],[s*(a?21:13),-7]],'#26282c',11);elipse(s*(a?24:16),-5,13,8,'#100e0a',E,0,3)}
    poli([[-27,-50+y],[27,-50+y],[23,-108+y],[-23,-108+y]],['#1a1a1a','#6a1208','#7a8478'][k%3],E,5);linha([[-6,-104+y],[4,-86+y],[-5,-76+y],[3,-56+y]],['#e02a18','#d6e4dc','#2a0a04'][k%3],5);
    for(const s of [-1,1]){const m=a?[s*(36+(s>0?8:0)),-150+y]:[s*44,-66+y];linha([[s*21,-102+y],[s*40,-(a?118:92)+y],m],E,15);linha([[s*21,-102+y],[s*40,-(a?118:92)+y],m],'#d8a478',8);elipse(m[0],m[1],8,8,'#d8a478',E,0,3);if(a){linha([[m[0]-6,m[1]-4],[m[0]-9,m[1]-17]],'#d8a478',4);linha([[m[0]+6,m[1]-4],[m[0]+9,m[1]-17]],'#d8a478',4)}}
    g.save();g.translate(0,a?8:0);elipse(0,-128+y,22,23,'#d8a478',E,0,4);KIT.olhos(0,-132+y,8,4,'#fff',a);linha([[-15,-141+y],[-4,-137+y]],E,3.5);linha([[15,-141+y],[4,-137+y]],E,3.5);KIT.boca(0,-117+y,8,a);g.translate(0,-52);this.cabelo(y,a,['#14100a','#8a4a12','#c8b864'][k%3]);g.restore()},
  nObjetos:6,
  objeto(tp,t,v,k,lado,go){const b=go<1.8?1:mod(Math.floor(t*M.bpm/60+k),2),y=v*9-(go<1.8?Math.abs(Math.sin(go*6))*16:0);
    if(tp===0){g.save();g.scale(1.15,1.15);this.turma(y/2,b,mod(k,3));g.restore()}
    else if(tp===1){g.save();g.scale(1.35,1.35);this.espantalho(y/2,b);g.restore()}
    else if(tp===2){g.save();g.scale(1.1,1.1);this.amplis(0,go<1.8||v>.4?1:0);g.restore()}
    else if(tp===3){for(let i=-3;i<=3;i++)this.milho(i*13,2-Math.abs(i)*2,110+rnd(k+i)*60,k+i,t,v)}
    else if(tp===4){// porta solta, em pé sozinha, com a fenda dentro
      KIT.cx(0,0,90,160,'#5a4a26',5);ret(-35,-150,70,146,'#0a0604');luz(0,-78,46,86,'#ff5a14',.5+v*.45);const q=[];for(let i=0;i<=6;i++)q.push([(i%2?1:-1)*(5+v*9),-150+i*24]);linha(q,'#ffb060',5+v*6);
      poli([[35,-4],[35,-150],[62,-134],[62,8]],'#7a6434','#0a0704',4);elipse(55,-68,4,4,'#d8c870');ret(40,-132,16,44,'#4a3a1a')}
    else{this.fardo(y,b);g.save();g.translate(0,-44);g.scale(.62,.62);this.duasCaras(34,b);g.restore()}},
  // estaca com lanterna: branca de um lado, vermelha do outro
  poste(t,v,k,lado,go){const E='#0a0704',c=go<1.8?'#ffb040':lado<0?'#e8f4e8':'#ff3018';linha([[0,0],[0,-52]],E,12);linha([[0,0],[0,-52]],'#6a5220',6);linha([[-12,-40],[12,-32]],'#a8a48c',3);linha([[-12,-24],[12,-30]],'#a8a48c',3);
    luz(0,-62,32,32,c,.35+v*.6);poli([[-10,-52],[10,-52],[8,-72],[-8,-72]],c,E,3);poli([[-13,-72],[0,-82],[13,-72]],'#2a2412',E,2.5)},
  // estilhaços: lascas de madeira, cacos de espelho e brasas
  particula(x,y,d,vida,i,c,r){const z=(7+r*10)*vida+3;g.save();g.translate(x,y);g.rotate(d*9*(r-.5)*2+i);
    if(i%3===0){poli([[-z*.35,-z*1.3],[z*.3,-z*.9],[z*.15,z*1.2],[-z*.4,z*.7]],'#c89a4a','#0a0704',2);linha([[-z*.1,-z*.8],[0,z*.7]],'#7a5418',2)}
    else if(i%3===1){poli([[0,-z*1.2],[z*.9,z*.5],[-z*.6,z*.8]],c[2],'#0a0704',2);linha([[-z*.2,z*.4],[0,-z*.6]],'#fff',2)}
    else{poli([[0,-z],[z*.55,0],[0,z],[-z*.55,0]],'#ff7a14','#0a0704',2);elipse(0,0,z*.22,z*.3,'#ffe8a0')}g.restore()},
  frente(t,p,e,i){for(let k=0;k<26;k++){const x=(k%2?W-46:46)+Math.sin(t*(.8+rnd(k))+k)*44,y=H-mod(t*(34+rnd(k+4)*60)+rnd(k+8)*H,H*.84);g.globalAlpha=.35+.45*Math.abs(Math.sin(t*5+k));
    if(k%3){luz(x,y,11,11,'#ff6a14',.8);ret(x-2,y-2,4,4,'#ffd070')}else linha([[x-7,y+3],[x+7,y-3]],'#c8ae3a',2.5)}g.globalAlpha=1},
  // capa: uma cabeça partida em duas, metade calma e metade furiosa, separadas pela fenda
  mascote(t){const E='#0a0704';
    luz(0,-140,210,200,'#ff5a14',.6);
    for(const s of [-1,1]){g.save();g.translate(s*13,0);g.rotate(s*.07);g.scale(s,1);
      const pele=s<0?'#e8ece0':'#d8301c',somb=s<0?'#aab4a8':'#8a1408';
      // ombro e camisa
      poli([[2,0],[118,0],[104,-46],[46,-66],[2,-60],[14,-40],[0,-22]],s<0?'#2a302c':'#3a0e08',E,6);
      // cabelo
      poli([[4,-260],[60,-254],[102,-200],[110,-120],[128,-58],[94,-78],[92,-36],[64,-84],[52,-130],[4,-200]],'#14100a',E,5);
      // meia cabeça
      g.beginPath();g.moveTo(2,-242);g.bezierCurveTo(94,-246,100,-124,58,-78);g.quadraticCurveTo(34,-54,2,-52);g.lineTo(18,-96);g.lineTo(0,-128);g.lineTo(20,-166);g.lineTo(2,-204);g.closePath();g.fillStyle=pele;g.fill();g.strokeStyle=E;g.lineWidth=6;g.lineJoin='round';g.stroke();
      elipse(66,-132,10,30,somb,null,.2);
      if(s<0){linha([[24,-164],[42,-154],[62,-164]],E,6);linha([[20,-184],[62,-188]],E,6);linha([[18,-96],[46,-94]],E,6)}
      else{elipse(43,-160,17,19,'#fff',E,0,4);elipse(41,-158,6,7,E);linha([[14,-198],[68,-172]],E,10);g.beginPath();g.ellipse(34,-96,22,26,0,0,TAU);g.fillStyle='#2a0402';g.fill();g.strokeStyle=E;g.lineWidth=4;g.stroke();for(const x of [22,34,46])poli([[x-5,-119],[x+5,-119],[x,-108]],'#fff',E,1.5);elipse(34,-82,13,8,'#ff7a5a')}
      // mecha na testa
      poli([[4,-258],[46,-250],[30,-220],[22,-236],[10,-212]],'#14100a',E,4);
      g.restore()}
    const q=[[0,-272],[-9,-222],[9,-180],[-10,-140],[8,-104],[-6,-62],[2,-20]];linha(q,'#ff7a1e',13);linha(q,'#ffe2a8',4);
    for(let k=0;k<8;k++){const s=k%2?1:-1,y=-250+k*28;brilho(s*(20+rnd(k)*26),y,5+rnd(k+2)*6,'#ffd070')}},
  // quem aperta: coturnos, um branco e um vermelho. O motor espelha o segundo, então o dedão fica sempre para o centro
  apertador(cor,a){return sprite(230,370,115,300,()=>{const E='#0a0704',[c,esc_,cl]=cor,esq=cor[0]===this.cores[0][0];luz(0,-100,112,175,c,a?.75:.4);
    // calça rasgada
    poli([[-41,84],[-34,-12],[36,-12],[47,84]],esq?'#2a2e34':'#24201c',E,6);linha([[-26,44],[22,38]],'#7a7e80',4);linha([[-20,54],[14,52]],'#7a7e80',3);linha([[18,4],[28,80]],'rgba(255,255,255,.14)',5);
    // cano do coturno
    poli([[-39,8],[-43,-62],[38,-62],[40,8]],esc_,E,6);ret(-41,-6,80,9,E);ret(-39,-4,76,4,c);
    // pé: sola grossa, biqueira com o dedão do lado de dentro (+x) e arco cavado
    const forma=()=>{g.beginPath();g.moveTo(-38,-44);g.bezierCurveTo(-52,-96,-70,-138,-50,-182);g.bezierCurveTo(-30,-220,14,-238,42,-214);g.bezierCurveTo(64,-192,58,-156,40,-132);g.bezierCurveTo(22,-108,28,-80,36,-44);g.quadraticCurveTo(0,-26,-38,-44);g.closePath()};
    forma();g.strokeStyle=E;g.lineWidth=22;g.stroke();forma();g.strokeStyle=cl;g.lineWidth=12;g.stroke();forma();g.fillStyle=c;g.fill();g.strokeStyle=E;g.lineWidth=4;g.stroke();
    // dentes da sola
    for(const [x,y,r] of [[-58,-150,.3],[-55,-124,-.25],[-46,-98,-.25],[52,-170,-.3],[36,-126,.6],[28,-102,.15]]){g.save();g.translate(x,y);g.rotate(r);ret(-5,-4,10,8,E);g.restore()}
    // biqueira
    g.beginPath();g.moveTo(-48,-172);g.bezierCurveTo(-28,-214,12,-232,40,-208);g.bezierCurveTo(52,-196,54,-184,50,-172);g.quadraticCurveTo(4,-148,-48,-172);g.closePath();g.fillStyle=esc_;g.fill();g.strokeStyle=E;g.lineWidth=4;g.stroke();
    linha([[-34,-186],[-10,-206],[18,-211]],cl,6);linha([[-44,-162],[4,-142],[47,-162]],cl,3);
    // cadarço cruzado
    poli([[-20,-138],[14,-138],[18,-54],[-22,-54]],esc_,E,3);
    for(let k=0;k<4;k++){const y=-132+k*22;for(const [x1,x2] of [[-19,14],[14,-19]]){linha([[x1,y],[x2,y+17]],E,9);linha([[x1,y],[x2,y+17]],esq?'#2a302c':'#f4e8d0',4)}for(const x of [-21,16])elipse(x,y,4.5,4.5,'#d8d0a8',E,0,2)}
    // fivelas do lado de fora (-x)
    for(const y of [-92,-30]){linha([[-46,y],[-18,y+5]],E,13);linha([[-46,y],[-18,y+5]],'#3a3426',7);KIT.cx(-42,y+9,17,17,'#d8d0a8',3);ret(-46,y-3,8,9,'#4a4430')}
    // rachadura em brasa
    linha([[34,-200],[22,-178],[36,-164],[24,-144],[32,-126]],E,7);linha([[34,-200],[22,-178],[36,-164],[24,-144],[32,-126]],a?'#ffd070':'#ff8a2a',3);
    if(a)for(const s of [-1,1]){luz(s*72,-70,36,34,cl,.9);for(let i=0;i<3;i++)brilho(s*(76+i*8),-44-i*34,9-i*2,cl)}},{grao:.14,vol:.3})}
};

/* ---------- padrão cheio: a turma no quintal, casa partida, caixa d'água e cata-vento, portal de porta rachada ---------- */
(()=>{const {E,cx,li,gente,olhos,boca,portal,lampadas}=KIT,T=TEMAS.fenda,MAD='#7a5e2a';
  Object.assign(T,{atos:[['#ff2410',.58],['#3a9aff',.5],['#c8e020',.5],['#f4ece0',.46],['#ff8a10',.55]],giro:1.25,
  plateia:[
    // cabeludo batendo cabeça
    {w:110,h:135,d(a,c){gente(a,{p:'#d8a478',r:['#1a1a1a','#7a1408','#8a9488'][c],c:'#26282c',k:['#14100a','#8a4a12','#c8b864'][c],t:'longo',pe:'#14100a',h:y=>{if(a)for(let k=-2;k<=2;k++)li([[k*8,-92+y],[k*13,-70+y],[k*16,-56+y]],['#14100a','#8a4a12','#c8b864'][c],5,3)}})}},
    // duas caras
    {w:110,h:135,d(a,c){gente(a,{p:'#d8d0c0',r:['#d6e4dc','#1a1a1a','#8a1a0a'][c],c:'#2a2a2a',g:['#d6e4dc','#1a1a1a','#8a1a0a'][c],t:'nada',pe:'#14100a',b:y=>linha([[0,-56+y],[-4,-44+y],[3,-30+y]],'#ff6a1a',4),h:y=>T.duasCaras(y,a)})}},
    // cabeça de tv fora do ar
    {w:110,h:145,d(a,c){gente(a,{p:'#c8b89a',r:['#4a5a3a','#5a2a18','#3a3a4a'][c],c:'#1e1c14',g:['#4a5a3a','#5a2a18','#3a3a4a'][c],t:'nada',pe:'#14100a',h:y=>T.tvCara(y,a)})}},
    // cabeça de panela de pressão
    {w:110,h:140,d(a,c){gente(a,{p:'#d8a478',r:['#c8a020','#8a1a0a','#d6e4dc'][c],c:'#2a2418',t:'nada',pe:'#14100a',h:y=>T.panela(y,a)})}},
    // espantalho de duas cabeças
    {w:130,h:130,fixo:1,d(a,c){T.espantalho(0,a)}},
    // pilha de amplificadores
    {w:90,h:110,fixo:1,d(a,c){T.amplis(0,a)}}],
  marcos:[
    // casa de fazenda partida
    {w:300,h:400,luz:'#ff6a20',d(a,c){for(const s of [-1,1]){g.save();g.translate(s*(14+a*4),0);g.rotate(s*(.05+a*.008));g.scale(s,1);
      cx(62,0,116,230,c?(s<0?'#7a3a20':'#8c9488'):(s<0?'#8c9488':'#7a3a20'),6);for(let y=-210;y<-10;y+=24)li([[10,y],[114,y]],'rgba(0,0,0,.28)',2,0);
      poli([[2,-226],[2,-366],[24,-340],[36,-348],[134,-222],[120,-216]],'#2a2614',E,6);
      for(const [x,y] of [[24,-200],[76,-200],[24,-124],[76,-124],[76,-52]]){cx(x+8,y+44,30,44,((x+y+a*50)%3)?'#ffa030':'#e8f4d8',4);li([[x+8,y+2],[x+8,y+42]],E,3,0)}
      poli([[2,0],[2,-226],[18,-170],[2,-130],[20,-84],[2,-40]],'#ff7a20',E,3);g.restore()}
      li([[0,-372],[-10,-300],[10,-220],[-8,-140],[8,-70],[0,-4]],'#ffb050',5+a*3,3)}},
    // caixa d'água sobre pernas
    {w:220,h:410,luz:'#d6e4dc',d(a,c){for(const s of [-1,1]){li([[s*84,0],[s*54,-230]],MAD,11,7);li([[s*80,-20],[-s*60,-170]],MAD,6,6)}li([[-66,-120],[66,-120]],MAD,7,6);
      cx(0,-226,160,120,c?'#7a3a20':'#8a8e7a',6);for(const x of [-52,-18,18,52])li([[x,-234],[x,-338]],'rgba(0,0,0,.3)',4,0);for(const y of [-250,-322])cx(0,y,170,12,'#3a3418',3);
      poli([[-92,-346],[0,-400],[92,-346]],'#4a3012',E,6);li([[0,-292],[-9,-266],[7,-248],[-4,-228]],'#ffb050',5,4);for(let k=0;k<3;k++)elipse(-4+k*3,-214+k*30+a*14,4,7,'#d6f4ff',E,0,2);elipse(0,-404,8,8,a?'#ff3018':'#5a1008',E,0,3)}},
    // cata-vento de fazenda
    {w:230,h:430,luz:'#ffb040',d(a,c){for(const s of [-1,1])li([[s*60,0],[s*10,-330]],'#8a8668',8,6);for(let y=-40;y>-300;y-=52){const w=60-(-y)*.15;li([[-w,y],[w*.86,y-52]],'#6a664c',4,4);li([[w,y],[-w*.86,y-52]],'#6a664c',4,4)}
      const rot=a*TAU/16+c*.2;li([[0,-332],[88,-332]],'#8a8668',7,5);poli([[82,-366],[112,-372],[112,-294],[82,-300]],c?'#d6e4dc':'#c02818',E,5);
      for(let k=0;k<8;k++){const q=rot+k*TAU/8;poli([[Math.cos(q)*16,-332+Math.sin(q)*16],[Math.cos(q-.2)*92,-332+Math.sin(q-.2)*92],[Math.cos(q+.2)*92,-332+Math.sin(q+.2)*92]],k%2?'#d6e4dc':'#c02818',E,4)}elipse(0,-332,20,20,'#e8b83a',E,0,5)}}],
  // portal: batente de porta arrancado, com a viga partida ao meio
  arco:{w:820,h:720,luz:'#ff6a20',d(a){portal(590,s=>{cx(0,0,84,28,'#3a2c10',5);cx(0,-28,48,556,MAD,6);li([[s*-10,-44],[s*-10,-570]],'rgba(0,0,0,.35)',5,0);
      for(let y=-90;y>-540;y-=110){li([[-28,y],[28,y-18]],'#b8b498',3,4);li([[-28,y-26],[28,y-2]],'#b8b498',3,4)}
      cx(0,-500,40,54,'#1a1408',4);luz(0,-526,44,48,s<0?'#e8f4e8':'#ff3018',a?.9:.55);cx(0,-508,26,38,s<0?'#e8f4e8':'#ff3018',3)},
    ()=>{for(const s of [-1,1]){g.save();g.scale(s,1);poli([[20+a*5,-46],[376,-30],[376,26],[34+a*5,34],[14+a*5,14],[46+a*5,-4]],MAD,E,6);li([[70,-14],[350,-2]],'rgba(0,0,0,.35)',4,0);for(const x of [96,200,306])elipse(x,6,7,7,'#b8b498',E,0,3);
        poli([[330,-30],[344,-92-a*6],[360,-30]],'#5a4a1a',E,4);g.restore()}
      lampadas([[-250,46],[-190,58],[-128,64],[128,64],[190,58],[250,46]],a,['#e8f4e8','#ff3018'],9);
      luz(0,-6,80,80,'#ff6a14',.8);li([[0,-70],[-16,-34],[14,-4],[-12,30],[6,62]],'#ffb050',8+a*5,5)})}},
  voadores:[
    // corvo
    {w:120,h:80,ritmo:8,d(a,c){KIT.asas(a,1,'#14120c','#5a5638');elipse(0,4,15,20,'#14120c',E,0,3);elipse(0,-16,12,11,'#14120c',E,0,3);poli([[-4,-14],[4,-14],[0,0]],'#d8a020',E,2);for(const s of [-1,1])elipse(s*5,-19,3,3,c?'#ff3018':'#e8f4e8')}},
    // cadeira arremessada
    {w:100,h:100,modo:'gira',d(a,c){const m=c?'#8a3a1a':'#a89a5a';for(const x of [-22,20])li([[x,4],[x+(x<0?-6:6),38]],m,7,5);cx(0,8,56,13,m,3);for(const x of [-22,20])li([[x,-4],[x,-38]],m,7,5);li([[-22,-34],[20,-34]],m,8,5);li([[-20,-18],[18,-18]],m,5,4)}},
    // caco de espelho
    {w:70,h:90,modo:'cai',d(a,c){poli([[-6,-38],[26,-8],[8,38],[-24,14]],c===1?'#ff8a70':'#d6ecec',E,4);li([[-10,6],[4,-22]],'#ffffff',4,0);if(a){elipse(2,4,6,8,'#3a1a10');elipse(3,2,2,2,'#fff')}}},
    // brasa de palha subindo
    {w:60,h:70,modo:'sobe',ritmo:11,d(a,c){poli([[0,-28],[12,0],[8,18],[0,26],[-10,16],[-12,0]],'#ff6a14',E,3);poli([[0,-12-a*6],[6,6],[0,16],[-6,6]],'#ffe27a')}}]})})();
