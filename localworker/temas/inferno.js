/* ================= INFERNO: rock e metal, garras de dragão ================= */
TEMAS.inferno={
  nevoa:'#5a160c',nevoaMax:.82,amb:.98,vinheta:.55,
  cores:[['#f0452c','#7a150c','#ffb08a'],['#8b4dff','#371580','#d9bcff']],destaque:'#ffc928',barra:'#ff9d2e',
  intro:['UNLEASH','THE FIRE'],unidade:'HITS',elogios:['BRUTAL!','ON FIRE!','INSANE!','SAVAGE!','LEGENDARY!'],ouroTxt:['GOLDEN!','EPIC!','ROCK GOD!'],
  icones:[()=>{poli([[0,-44],[10,-20],[22,-30],[34,4],[24,32],[0,42],[-24,32],[-34,4],[-20,-14],[-10,-4]],'#fff2d6','#3a0a05',4);poli([[2,-10],[14,12],[8,30],[-8,30],[-14,12]],'#ff9d2e')},
    ()=>{poli([[12,-44],[-26,6],[-4,6],[-14,44],[28,-10],[6,-10]],'#fff7e0','#1c0845',4);poli([[8,-30],[-12,0],[4,0]],'#ffe27a')}],
  texBotao:(u,v)=>{const [b]=pedras(u,v,4,4);return b<.09?-.75:(fbm(u,v,8,8,3)-.45)*.9},
  pistaPx(u,v,x,y){const a=borda(u),n=fbm(u,v,16,150,3);
    if(a>236&&a<276){if(a<242){const q=.55+.45*fbm(u,v,4,90,2);return [255,120+q*100,30,235]}if(a>271||a<245)return rgb('#120a0c');
      const s=Math.floor(v*80)%2,gasto=fbm(u,v,40,320,2)>.6;if((v*80)%1<.04)return rgb('#160c0c');
      return gasto?pal(['#2b2024','#4b383a','#665050'],n,x,y):pal(s?['#a3370b','#dd5a10','#ff8420','#ffa84a']:['#a89478','#d6c4a2','#f4e8cc','#fffaf0'],n*.8+(a<258?.25:-.05),x,y)}
    if(a>=276)return pal(['#0a0608','#1c1114','#2e1c1e'],n,x,y);
    const [b,id]=pedras(u,v,6,78),quente=fbm(u,v,3,22,2);
    if(b<.065){if(quente>.53){const k=1-b/.065;return [255,90+150*k,20+60*k,130+120*k]}return rgb('#07050a')}
    const c=pal(['#15121b','#211c28','#2f2835','#3f3643','#534853'],n*.75+(h2(id,3)-.5)*.34+(b<.14?.2:0),x,y);
    return b<.17&&quente>.53?[c[0]+70,c[1]+16,c[2],40]:c},
  pistaLuz(rep){for(let i=0;i<26;i++){const x0=70+rnd(i)*370,y0=i*TH/26,p=[[x0,y0]];for(let k=1;k<5;k++)p.push([p[k-1][0]+(rnd(i*9+k)-.5)*90,p[k-1][1]+14+rnd(i+k*5)*26]);
    rep(0,()=>{g.shadowColor='#ff4a00';g.shadowBlur=12;linha(p,'#ff6a10',5);g.shadowBlur=0;linha(p,'#ffe08a',2)})}},
  chaoPx(u,v,x,y){const r=1-Math.abs(2*fbm(u,v,7,56,4)-1),l=fbm(u,v,4,30,3),n=fbm(u,v,40,240,3);
    if(l>.7){const k=fbm(u,v,24,200,3);return [...pal(['#8a1c06','#c23a08','#e8640f','#ff9a2c'],k,x,y),90]}if(l>.68)return rgb('#0b0405');
    if(r>.968)return [225,84+(r-.968)*2600,18,130];if(r>.935)return [120,32,10,60];
    return pal(['#0d0607','#1b0c0b','#2c1310','#401b15','#5a271b'],n*.95+(l-.5)*.8-.04,x,y)},
  prepara(){this.ceuA=ceuDe(['#12040a','#2a0810','#5a1210','#9a2a0c','#d9570f','#ff9a2c']);this.ceuB=ceuDe(['#0c0208','#2c0410','#66081a','#a80f1a','#dd2a18','#ff6a22']);
    this.n1=nuvens(170,5,.4,['#1c070c','#3a0e10','#6b1c10','#a83a12']);this.n2=nuvens(120,8,.42,['#2c0a0e','#5c1610','#a8390f','#f07a1c']);
    this.s1=serra(120,9,.42,.42,['#3a0e10','#5a1712','#7c2414'],'#d1521a');this.s2=serra(84,14,.42,.45,['#0e0407','#1a080b','#2b0e0e'],'#7c2414');
    this.vulcao=sprite(420,190,210,186,()=>{poli([[-205,4],[-120,-60],[-74,-128],[-46,-164],[-20,-154],[8,-160],[40,-166],[70,-122],[122,-52],[205,4]],'#2c1012','#0a0305',4);
      for(let i=0;i<16;i++){const x=(rnd(i+3)-.5)*240,y=-rnd(i+8)*90;poli([[x,y],[x+16,y-24],[x+30,y+4]],i%2?'#451a18':'#1c090b')}poli([[-46,-164],[-20,-154],[8,-160],[40,-166],[28,-148],[-32,-146]],'#ff9d2e')},{grao:.35,vol:.5,cel:3});
    const S=this.s={};
    S.coluna=sprite(92,170,46,164,()=>{poli([[-30,0],[-22,-22],[-20,-112],[20,-112],[22,-22],[30,0]],'#4a3438','#0a0508');for(let y=-104;y<-20;y+=17)ret(-20,y,40,3,'#1f1316');for(let i=0;i<9;i++)ret(-19+rnd(i)*30,-104+i*10,8,5,'#6b4f50');
      linha([[-4,-108],[6,-84],[-6,-62],[8,-36],[0,-22]],'#ff6a10',5);linha([[-4,-108],[6,-84],[-6,-62],[8,-36],[0,-22]],'#ffe08a',2);poli([[-42,-138],[42,-138],[28,-110],[-28,-110]],'#5a4144','#0a0508');for(let i=-2;i<3;i++)poli([[i*16-6,-137],[i*16,-152],[i*16+6,-137]],'#87686a','#0a0508',2)});
    S.pico=sprite(130,250,65,244,()=>{poli([[-58,0],[-34,-90],[-24,-150],[0,-236],[14,-170],[32,-110],[56,0]],'#2b2230','#0a0508',4);poli([[0,-236],[14,-170],[32,-110],[56,0],[12,0],[4,-120]],'#1a141f');poli([[-34,-90],[-24,-150],[0,-236],[-6,-140]],'#4e4156');
      for(const p of [[[0,-196],[-8,-150],[8,-112],[-14,-62],[-4,-10]],[[8,-112],[26,-74],[22,-40]],[[-14,-62],[-34,-30]]]){linha(p,'#ff5a0a',7);linha(p,'#ffd86a',3)}});
    S.torso=sprite(70,86,35,82,()=>{poli([[-26,-76],[26,-76],[19,-24],[15,0],[-15,0],[-19,-24]],'#a82a2c','#0a0508');poli([[-24,-74],[-9,-74],[-13,-6],[-19,-24]],'#1c1620');poli([[24,-74],[9,-74],[13,-6],[19,-24]],'#1c1620');for(let i=0;i<3;i++){ret(-7,-56+i*15,6,9,'#cf4a42');ret(2,-56+i*15,6,9,'#cf4a42')}ret(-16,-8,32,7,'#d6b24a');ret(-4,-10,9,11,'#fff0b0');for(const x of [-20,17])for(let y=-66;y<-24;y+=11)ret(x,y,4,4,'#d9d3e2')});
    S.cabeca=sprite(90,80,45,60,()=>{for(const s of [-1,1]){poli([[s*14,-22],[s*36,-34],[s*38,-56],[s*26,-42],[s*10,-32]],'#e9d9b0','#0a0508');linha([[s*20,-31],[s*25,-25]],'#9a8258',2);poli([[s*21,-14],[s*38,-20],[s*24,-3]],'#8b2024','#0a0508')}
      poli([[-22,-24],[-12,-36],[12,-36],[22,-24],[20,2],[8,15],[-8,15],[-20,2]],'#c23a34','#0a0508');poli([[-17,-19],[-4,-11],[-16,-7]],'#ffe45c','#0a0508',2);poli([[17,-19],[4,-11],[16,-7]],'#ffe45c','#0a0508',2);poli([[-12,2],[12,2],[7,10],[-7,10]],'#1a0508');for(let i=-2;i<3;i++)poli([[i*5-2,2],[i*5,7],[i*5+2,2]],'#fff')});
    S.guitarra=sprite(150,60,46,30,()=>{poli([[-40,-22],[-8,-9],[16,-22],[8,0],[18,20],[-8,10],[-40,24],[-26,0]],'#ffc928','#0a0508');poli([[-30,-12],[-8,-4],[8,-12],[2,0],[8,11],[-8,5],[-30,14],[-18,0]],'#1a0508');ret(4,-4,72,8,'#5a3018');for(let i=0;i<8;i++)ret(14+i*8,-4,2,8,'#e9d9b0');poli([[74,-9],[98,-5],[92,9],[74,6]],'#f0452c','#0a0508');ret(-14,-1,90,1,'#fff')});
    S.amp=sprite(120,170,60,166,()=>{for(const y of [0,-80]){ret(-54,y-78,108,78,'#0a0508');ret(-50,y-74,100,70,'#29212e');ret(-50,y-74,100,13,'#6d5a38');for(let i=0;i<6;i++)elipse(-38+i*10,y-68,3,3,'#ffe9a0');ret(26,y-71,18,7,'#ff4a2c');for(let a=-46;a<48;a+=5)ret(a,y-58,1,50,'#42364a');for(const s of [-1,1])for(const q of [-74,-10])ret(s*47-4,y+q,8,7,'#a89478')}});
    S.placa=['TOO LOUD','GO WILD','FEEL IT','NO LIMITS'].map(s=>sprite(150,150,75,146,()=>{for(const x of [-42,34]){ret(x-2,-74,12,74,'#0a0508');ret(x,-72,8,72,'#5c3a22')}poli([[-70,-134],[66,-142],[70,-66],[-66,-60]],'#8b5a32','#0a0508',4);for(let i=0;i<3;i++)linha([[-64,-114+i*20],[64,-120+i*20]],'#5c3a22',2);const [a,b]=s.split(' ');texto(a,0,-132,3,'#ffe9c0');texto(b,0,-100,3,'#ffc928')}))},
  ceu(t,p,e,i,go,v){g.drawImage(this.ceuA,0,0);g.globalAlpha=i;g.drawImage(this.ceuB,0,0);g.globalAlpha=1;
    if(go<.7){soma((1-go/.7)*.3,()=>ret(0,0,W,HOR,'#ffb85a'));g.globalAlpha=1-go/.7;for(const k of [0,1,2]){const x=[80,300,470][k]+rnd(k+Math.floor(t))*40;raio(x,0,HOR-30,k*30,'rgba(255,190,60,.6)',9);raio(x,0,HOR-30,k*30,'#fffbe0',3)}g.globalAlpha=1}
    g.globalAlpha=.8;rola(this.n1,t*5-v*30,0);g.globalAlpha=1;rola(this.n2,t*11-v*50,84);
    const sx=v*-34;luz(W/2,HOR,420,130,'#ff6a10',.45+p.v*.25*e);
    const vx=432+sx*.6,vy=HOR+2;luz(vx,vy-168,150,130,'#ff7a1a',.55+p.v*.45*e); // vulcão
    for(let k=0;k<11;k++){const f=mod(t*.13+k/11,1),r=14+f*54;g.globalAlpha=(1-f)*.75;const q=vx-f*f*170+Math.sin(k*3+t)*6;elipse(q,vy-170-f*140,r,r*.72,k%2?'#2c0d10':'#451512');elipse(q-r*.2,vy-176-f*140,r*.6,r*.4,'#7c2a16')}g.globalAlpha=1;
    const forca=.45+e*.5;for(let k=0;k<46;k++){const f=mod(t*.75+rnd(k),1),a=(rnd(k+60)-.5)*1.5,s=f*1.25;ret(vx+a*110*s*forca,vy-164-(230*s-210*s*s)*forca*(.5+rnd(k+9)*.6),k%4?4:7,k%4?4:7,['#fff3a6','#ffb01f','#f4640f'][Math.min(2,f*3|0)])}
    poe(this.vulcao,vx,vy);soma(.7+p.v*.3,()=>{for(const r of [[[-6,-150],[-22,-112],[-10,-78],[-40,-34],[-58,0]],[[10,-150],[26,-116],[14,-84],[46,-44],[40,0]],[[-10,-78],[8,-40],[0,0]]]){const q=r.map(([a,b])=>[vx+a,vy+b]);linha(q,'#d63a06',9);linha(q,'#ffb01f',4);
      for(let k=0;k<4;k++){const f=mod(t*.35+k/4,1)*(q.length-1),n=Math.min(q.length-2,f|0);ret(mix(q[n][0],q[n+1][0],f-n)-3,mix(q[n][1],q[n+1][1],f-n)-3,6,7,'#fff3a6')}}});
    rola(this.s1,sx,HOR-118);
    if(i>.05)for(const [k,x] of [[0,34],[1,150],[2,322],[3,508]])chama(x+sx,HOR+6,44,(70+70*p.v)*i*(.6+.5*rnd(p.n+k*7)),t,k*5);
    rola(this.s2,sx*1.6,HOR-78);for(let k=0;k<26;k++)ret(mod(rnd(k)*W+t*9,W),HOR-5+rnd(k+4)*7,16*rnd(k+2)+5,2,Math.sin(t*5+k)>0?'#ffb01f':'#d63a06')},
  neblina(t,p,e,i){const q=g.createLinearGradient(0,HOR-46,0,HOR+70);q.addColorStop(0,'rgba(255,90,20,0)');q.addColorStop(.42,`rgba(255,110,30,${.4+p.v*.2*e})`);q.addColorStop(1,'rgba(120,20,10,0)');g.fillStyle=q;g.fillRect(-12,HOR-46,W+24,116)},
  mascote(t){this.demonio(t,.6,0,true)},
  nObjetos:6,
  demonio(t,v,k,guita){const q=v*9,d=Math.sin(t*4+k)*4,S=this.s;for(const s of [-1,1]){const a=Math.sin(t*5+k)*9;poli([[s*14,-112-q],[s*50,-160-q-a],[s*82,-138-q-a],[s*70,-120-q],[s*74,-96-q],[s*54,-104-q],[s*50,-82-q],[s*22,-88-q]],'#5c1420','#0a0508');linha([[s*16,-110-q],[s*80,-138-q-a]],'#94303a',3);linha([[s*18,-104-q],[s*72,-98-q]],'#94303a',2)}
    linha([[8,-50],[34,-34],[52,-48+d],[62,-66+d]],'#0a0508',9);linha([[8,-50],[34,-34],[52,-48+d],[62,-66+d]],'#a82a2c',5);
    for(const s of [-1,1]){membro([[s*9,-46-q],[s*(20+q*.6),-24-q*.4],[s*17,-4]],'#241c2a',13);poli([[s*8,0],[s*30,0],[s*26,-11],[s*12,-11]],'#4b3c4a','#0a0508')}
    poe(S.torso,0,-40-q);if(guita){membro([[-24,-108-q],[-34,-84-q],[-6,-72-q+Math.sin(t*18)*5*(.4+v)]],'#c23a34',9);poe(S.guitarra,-2,-70-q,.95,-.3+d*.01);membro([[24,-108-q],[44,-92-q],[50,-90-q]],'#c23a34',9)}
    else for(const s of [-1,1]){const h=(s>0?v:1-v)*16;membro([[s*24,-108-q],[s*44,-118-q-h],[s*40,-150-q-h]],'#c23a34',10);elipse(s*40,-154-q-h,8,8,'#c23a34','#0a0508');for(const m of [-6,5])membro([[s*40+m,-158-q-h],[s*40+m*1.4,-172-q-h]],'#c23a34',3)}
    poe(S.cabeca,d*.5,-132-q,1,Math.sin(t*7+k)*.05+v*.1);chama(d*.5,-164-q,30,22+v*18,t,k)},
  objeto(tp,t,v,k,lado){const S=this.s;
    if(tp===0){poe(S.coluna);luz(0,-170,120,100,'#ff7a1a',.5+v*.3);chama(0,-134,78,88+v*28,t,k);for(let i=0;i<6;i++){const f=mod(t*.9+i/6,1);ret(Math.sin(i*4+t*3)*22,-190-f*80,4,4,'#ffd86a')}}
    else if(tp===1){poe(S.pico,0,0,.85+rnd(k)*.4);luz(0,-60,90,120,'#ff5a0a',.2+v*.3)}
    else if(tp===2)this.demonio(t,v,k,true);else if(tp===3)this.demonio(t,v,k+2,false);
    else if(tp===4){poe(S.amp);for(const y of [-33,-113])for(const s of [-1,1]){const r=19+v*3.5;elipse(s*24,y,r,r,'#0d0a10','#5c4c60');elipse(s*24,y,r*.68,r*.68,'#2f2636');elipse(s*24,y,r*.32,r*.32,'#ff6a10');elipse(s*24-3,y-3,2,2,'#fff')}chama(0,-158,70,30+v*30,t,k)}
    else poe(S.placa[mod(k,4)],0,0,1,Math.sin(t*2+k)*.02)},
  poste(t,v,k,lado){poli([[-9,0],[-7,-26],[7,-26],[9,0]],'#4a3a3e','#0a0508',2);ret(-7,-22,14,3,'#ff7a1a');ret(-5,-14,4,8,'#6b5558');poli([[-11,-32],[11,-32],[7,-25],[-7,-25]],'#6b5558','#0a0508',2);chama(0,-31,16,18+v*22,t,k*3+lado)},
  particula(x,y,d,vida,i,c,r){const z=(8+r*16)*vida+2;elipse(x,y,z,z,i%2?c[0]:'#ff7a1a');elipse(x,y+z*.2,z*.6,z*.6,'#ffd24a');elipse(x,y+z*.3,z*.28,z*.28,'#fffbe0')},
  frente(t,p,e,i){for(let k=0;k<30;k++){const f=mod(t*(.16+rnd(k)*.2)+rnd(k+9),1),z=2+rnd(k+5)*4;g.globalAlpha=Math.sin(f*3.14)*(.5+i*.5);ret(rnd(k+2)*W+Math.sin(t*1.5+k)*24,H-f*H,z,z,k%3?'#ff9d2e':'#ffe9a0')}g.globalAlpha=1},
  apertador(cor,a){return sprite(230,370,115,300,()=>{const E='#0b1206';
    poli([[-62,84],[-54,-60],[-46,-116],[46,-116],[54,-60],[62,84]],'#3a5f1c',E,5);poli([[-26,84],[-20,-112],[20,-112],[26,84]],'#a8b45a',E,2);for(let y=-104;y<80;y+=15)linha([[-22,y+4],[0,y+10],[22,y+4]],'#6f7d34',3);
    for(let r=0;r<12;r++)for(const s of [-1,1])for(let c=0;c<2;c++){const x=s*(33+c*13),y=-104+r*15+c*6;poli([[x-8,y-4],[x+8,y-4],[x+6,y+7],[x,y+13],[x-6,y+7]],c?'#4c7a22':'#5d9228',E,2);ret(x-4,y-2,5,2,'#a4d65a')}
    for(let r=0;r<4;r++)for(const s of [-1,1])poli([[s*50,-96+r*26],[s*76,-104+r*26],[s*54,-78+r*26]],'#e9d9b0',E,3);
    ret(-60,-26,120,20,'#1a1216');ret(-60,-24,120,3,'#5c4a52');for(let x=-50;x<56;x+=20)poli([[x-7,-8],[x,-34],[x+7,-8]],'#c9c3d4','#0a0508',2); // bracelete
    poli([[52,-126],[80,-146],[86,-170],[72,-160],[44,-144]],'#5d9228',E,4);poli([[78,-150],[94,-178],[88,-146]],'#fff4d0',E,3); // polegar
    elipse(0,-134,66,44,'#4c7a22',E,0,5);elipse(-8,-144,46,24,'#669c2e');for(let i=0;i<14;i++){const x=(rnd(i+2)-.5)*98,y=-134+(rnd(i+7)-.5)*48;elipse(x,y,7,5,'#3a5f1c');elipse(x-1,y-1.5,4,2.5,'#86bd3e')}
    [-44,0,44].forEach((x0,i)=>{const x=x0*(a?1.1:1),y=-166-(i===1?16:0)+(a?8:0),r=i===1?.0:(x0>0?.14:-.14);g.save();g.translate(x,y);g.rotate(r);
      elipse(0,10,24,30,'#4c7a22',E,0,4);elipse(0,-18,21,25,'#5d9228',E,0,4);for(const q of [18,4,-10,-24]){linha([[-14,q],[0,q-5],[14,q]],'#2c4a14',3);linha([[-12,q-3],[0,q-8],[8,q-5]],'#a4d65a',2)}
      const h=a?-62:-74;poli([[-13,-34],[-9,-52],[3,h],[11,-50],[14,-34],[0,-28]],'#f6e9c4',E,4);poli([[-8,-36],[-4,-52],[3,h+6],[0,-36]],'#fffdf0');poli([[6,-36],[9,-50],[4,h+8],[12,-36]],'#b89c62');g.restore()})},{grao:.22,vol:.42})}
};
