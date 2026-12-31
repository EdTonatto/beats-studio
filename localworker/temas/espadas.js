/* ================= ESPADAS: faroeste de jogatina ao pôr do sol. O sol é uma roleta, o trem passa em disparada e, nos dourados, um ás de espadas colossal se levanta atrás das mesas de pedra ================= */
TEMAS.espadas={
  nevoa:'#3a160c',nevoaMax:.72,amb:1,vinheta:.55,
  cores:[['#e8262c','#70080e','#ffc4b8'],['#14bcae','#045450','#c4fff4']],destaque:'#ff7a2a',barra:'#f04a22',
  intro:['DEAL ME','IN, FAST'],unidade:'HITS',elogios:['SHARP!','HOT HAND!','HIGH ROLL!','NO BLUFF!','WILD!'],ouroTxt:['ALL IN!','ACE HIGH!','JACKPOT!'],
  // naipe desenhado com centro em x,y e raio r
  naipe(x,y,r,tipo,cor,lin){g.save();g.translate(x,y);g.scale(r/20,r/20);g.beginPath();
    if(tipo===0){g.moveTo(0,-21);g.bezierCurveTo(6,-11,21,-5,19,6);g.bezierCurveTo(17,15,7,15,2,9);g.quadraticCurveTo(3,17,9,21);g.lineTo(-9,21);g.quadraticCurveTo(-3,17,-2,9);g.bezierCurveTo(-7,15,-17,15,-19,6);g.bezierCurveTo(-21,-5,-6,-11,0,-21)}
    else if(tipo===1){g.moveTo(0,19);g.bezierCurveTo(-26,-2,-20,-20,-9,-19);g.bezierCurveTo(-3,-19,0,-13,0,-10);g.bezierCurveTo(0,-13,3,-19,9,-19);g.bezierCurveTo(20,-20,26,-2,0,19)}
    else if(tipo===2){g.moveTo(0,-21);g.lineTo(15,0);g.lineTo(0,21);g.lineTo(-15,0)}
    else{for(const [a,b] of [[0,-11],[-10,4],[10,4]]){g.moveTo(a+8.5,b);g.arc(a,b,8.5,0,TAU)}g.moveTo(3,0);g.quadraticCurveTo(2,14,9,21);g.lineTo(-9,21);g.quadraticCurveTo(-2,14,-3,0)}
    g.closePath();if(lin){g.strokeStyle=lin;g.lineWidth=7*20/r;g.lineJoin='round';g.stroke()}g.fillStyle=cor;g.fill();g.restore()},
  // carta em pé com centro em 0,0; r = letra
  carta(w,h,tipo,r,brilha){const E='#150604',c=tipo===1||tipo===2?'#c8141c':'#140a10',k=w/60;
    poli([[-w/2+6*k,-h/2],[w/2-6*k,-h/2],[w/2,-h/2+6*k],[w/2,h/2-6*k],[w/2-6*k,h/2],[-w/2+6*k,h/2],[-w/2,h/2-6*k],[-w/2,-h/2+6*k]],brilha?'#fff6d0':'#f4e6c4',E,Math.max(2,4*k));
    g.strokeStyle='rgba(150,90,30,.55)';g.lineWidth=Math.max(1,1.5*k);g.strokeRect(-w/2+5*k,-h/2+5*k,w-10*k,h-10*k);
    this.naipe(0,3*k,19*k,tipo,c);if(r){const e=Math.max(1,Math.round(2*k));texto(r,-w/2+11*k,-h/2+8*k,e,c);texto(r,w/2-11*k,h/2-8*k-7*e,e,c)}},
  dado(s,n){const E='#150604';poli([[-s/2,-s/2],[-s/2+s*.22,-s*.72],[s*.72,-s*.72],[s/2,-s/2]],'#fff8e8',E,3);poli([[s/2,-s/2],[s*.72,-s*.72],[s*.72,s*.28],[s/2,s/2]],'#b8a480',E,3);poli([[-s/2,-s/2],[s/2,-s/2],[s/2,s/2],[-s/2,s/2]],'#efe0bc',E,3.5);
    const P={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],5:[[-1,-1],[1,1],[0,0],[1,-1],[-1,1]]}[n];for(const [a,b] of P)elipse(a*s*.24,b*s*.24,s*(n===1?.17:.1),s*(n===1?.17:.1),n===1?'#c8141c':'#1a0c08')},
  ficha(r,cor,achata=1){const E='#150604';elipse(0,0,r,r*achata,cor,E,0,3);for(let i=0;i<8;i++){const a=i/8*TAU;elipse(Math.cos(a)*r*.77,Math.sin(a)*r*.77*achata,r*.14,r*.14*achata,'#fff4da')}elipse(0,0,r*.52,r*.52*achata,'#fff4da',E,0,2);elipse(0,0,r*.34,r*.34*achata,cor)},
  // chapéu de caubói com a base da copa em 0,y
  chapeu(x,y,k,cor='#2a1a14',fita='#c8141c'){const E='#150604';g.save();g.translate(x,y);g.scale(k,k);
    g.beginPath();g.moveTo(-40,-8);g.quadraticCurveTo(-30,9,0,8);g.quadraticCurveTo(30,9,40,-8);g.quadraticCurveTo(24,-1,0,-2);g.quadraticCurveTo(-24,-1,-40,-8);g.closePath();g.fillStyle=cor;g.strokeStyle=E;g.lineWidth=4;g.fill();g.stroke();
    poli([[-19,-1],[-17,-27],[-7,-32],[0,-25],[7,-32],[17,-27],[19,-1]],cor,E,3.5);ret(-18,-10,36,6,fita);this.naipe(0,-7,6,0,'#fff0d0');g.restore()},

  icones:[()=>TEMAS.espadas.naipe(0,0,36,0,'#fff6e0','#2a0406'),
    ()=>{g.save();g.translate(-14,9);g.rotate(-.18);TEMAS.espadas.dado(38,1);g.restore();g.save();g.translate(19,-10);g.rotate(.22);TEMAS.espadas.dado(34,1);g.restore()}],
  texBotao:(u,v)=>{const a=(fbm(u,v*5,4,9,3)-.5)*1.5,b=Math.abs((u*9+v*9)%1-.5)<.07?.2:0;return a*.6+b},
  // pista: tábuas escuras de saloon, pregos e naipes queimados na madeira; borda: cinta de couro com conchas de prata
  pistaPx(u,v,x,y){const a=borda(u);
    if(a>236&&a<276){if(a<240||a>272)return [18,8,4,0];const q=v*56%1,d=Math.hypot((a-256)/13,(q-.5)*TH/56/13);
      if(d<.32)return [120,240,230,170];if(d<.95)return pal(['#3c3c44','#74747c','#b4b4b8','#eeeade'],1-d*.7+((a-256)*(q-.5)<0?.18:-.05),x,y);
      if(Math.abs(Math.abs(a-256)-14)<1.3&&(v*560%1)<.55)return [214,170,110,40];
      return pal(['#2a120a','#48220f','#643418'],fbm(u,v,80,300,3),x,y)}
    if(a>=276)return pal(['#1c0c08','#2e160c','#442412'],fbm(u,v,50,220,3),x,y);
    const tb=u*9,n=Math.floor(tb),f=tb%1,emenda=(v*24+h2(n,7)*5)%1;
    if(f<.045||emenda<.018)return [12,6,4,0];
    const sv=v*24,m=Math.floor(sv),px=(u-.5)*TW*1.13,py=((sv%1)-.5)*TH/24;
    if(Math.abs(px)<34&&Math.abs(py)<34){const s=m%4,X_=px/28,Y_=py/28,
        coracao=(a_,b_)=>{const q=a_*a_+b_*b_-.55;return q*q*q-a_*a_*b_*b_*b_<0},
        dentro=s===2?Math.abs(X_)+Math.abs(Y_)*.75<.82:s===1?coracao(X_*1.05,-Y_*1.1):s===0?(coracao(X_*1.1,(Y_+.14)*1.25)||(Y_>.3&&Y_<.95&&Math.abs(X_)<(Y_-.2)*.4)):
          (Math.hypot(X_,Y_+.5)<.36||Math.hypot(X_+.42,Y_-.06)<.36||Math.hypot(X_-.42,Y_-.06)<.36||(Y_>-.2&&Y_<.9&&Math.abs(X_)<.1+Math.max(0,Y_-.35)*.45));
      if(dentro)return s===1||s===2?pal(['#3a0a08','#6a1410','#8a2016'],fbm(u,v,60,400,2),x,y).concat(60):[16,7,4,0]}
    if(Math.hypot((f-.5)*TW/9,(emenda-.08)*TH/24)<5)return [150,130,110,30];
    const veio=fbm(u,v,70,60,4)+Math.sin((u*9+fbm(u,v,9,30,3)*1.6)*14)*.09;
    return pal(['#160a06','#221009','#30180c','#3e2010','#4e2a14'],veio+(h2(n,3)-.5)*.3-.04,x,y)},
  // chão: deserto rachado, pedrinhas e moitas secas
  chaoPx(u,v,x,y){const n=fbm(u,v,14,110,4),t=h2(x>>1,y>>3),z=h2(x>>3,y>>3);
    if(z>.993)return pal(['#a86a3a','#e0a868'],t,x,y);
    if(fbm(u,v,9,60,3)>.66)return pal(['#2a2408','#4a3e12','#70601e'],n+(t-.5)*.8,x,y);
    const [b,id]=pedras(u,v,11,100);if(b<.05)return [48,18,10,0];
    return pal(['#54200e','#6e2e14','#8a3e1a','#a85222','#c46a2e'],n*1.2-.2+(h2(id,3)-.5)*.3+(t-.5)*.2,x,y)},
  prepara(){this.fundo=ceuDe(['#12081c','#2e0c22','#661428','#b02c20','#e8601c','#ffa428','#ffe07a'],.1);
    this.nv=nuvens(150,5,.5,['#4a1024','#8a2028','#e05a22','#ffc050']);
    this.s2=serra(56,8,.5,.26,['#1c0806','#32100a','#4a1a0e'],'#d86a24',0)},

  // mesa de pedra (butte) com topo reto
  mesa(x,w,h,c,r){const y=HOR+6;poli([[x-w*.62,y],[x-w*.5,y-h*.3],[x-w*.36,y-h*.42],[x-w*.32,y-h],[x-w*.08,y-h*.95],[x+w*.28,y-h*1.02],[x+w*.34,y-h*.5],[x+w*.52,y-h*.28],[x+w*.6,y]],c,r,3);
    for(let k=1;k<5;k++)linha([[x-w*.32,y-h*(.45+k*.11)],[x+w*.3,y-h*(.47+k*.11)]],'rgba(255,120,40,.2)',3)},
  trem(t,v){const E='#100404',per=W+620,x=mod(t*150,per)-500+v,y=HOR-22;linha([[0,y+3],[W,y+3]],'#1c0806',4);
    for(let k=0;k<4;k++){const q=x+k*74,sc=Math.sin(t*22+k)*1.2;poli([[q,y-4+sc],[q+66,y-4+sc],[q+66,y-34+sc],[q,y-34+sc]],['#4a140e','#163c3a','#4a140e','#3a2410'][k],E,3);poli([[q-2,y-34+sc],[q+68,y-34+sc],[q+62,y-41+sc],[q+4,y-41+sc]],E);for(let j=0;j<4;j++)ret(q+7+j*15,y-27+sc,8,11,'#ffd060');for(const s of [14,52])elipse(q+s,y-2,7,7,E,'#8a5a30',0,2)}
    const q=x+302;poli([[q,y-4],[q+62,y-4],[q+62,y-28],[q+30,y-28],[q+30,y-44],[q,y-44]],'#1c1416',E,3);ret(q+7,y-38,15,12,'#ffd060');ret(q+44,y-48,11,20,E);poli([[q+38,y-48],[q+61,y-48],[q+56,y-58],[q+43,y-58]],E);poli([[q+62,y-4],[q+86,y+1],[q+62,y-22]],'#c8141c',E,2.5);luz(q+68,y-22,54,30,'#ffd870',.8);for(const s of [13,35,54])elipse(q+s,y-2,8,8,E,'#c8501c',0,2.5);
    for(let k=0;k<9;k++){const f=mod(t*1.9+k/9,1);g.globalAlpha=(1-f)*.75;elipse(q+49-f*190,y-62-f*26-Math.sin(k*3+f*6)*4,5+f*19,4+f*13,k%2?'#e8b890':'#c88868');g.globalAlpha=1}},
  ceu(t,p,e,i,go,v){const E='#150604',sx=-v*34,vira=go<2.6?suave(clamp(go/.28))*(1-suave(clamp((go-1.8)/.8))):0;g.drawImage(this.fundo,0,0);
    for(let k=0;k<30;k++){const x=rnd(k)*W,y=rnd(k+9)*90;g.globalAlpha=(.3+.7*Math.abs(Math.sin(t*1.5+k)))*.8;ret(x,y,k%6?2:3,k%6?2:3,'#ffe8c0')}g.globalAlpha=1;
    rola(this.nv,t*14+sx,104);
    // sol-roleta
    const cx=W/2+sx*.5,cy=HOR-62;luz(cx,cy,300,200,'#ff8a1c',.55+p.v*.25+vira*.3);
    g.save();g.translate(cx,cy);const R=92+p.v*3+vira*14;g.rotate(t*.5+vira*go*3);
    for(let k=0;k<18;k++){const a=k/18*TAU,b=(k+1)/18*TAU;poli([[0,0],[Math.cos(a)*R,Math.sin(a)*R],[Math.cos((a+b)/2)*R*1.02,Math.sin((a+b)/2)*R*1.02],[Math.cos(b)*R,Math.sin(b)*R]],k%2?'#ffb42a':'#f0581c')}
    elipse(0,0,R,R,null,'#ffe68a',0,5);elipse(0,0,R*.7,R*.7,'#ffd050','#c83a10',0,4);for(let k=0;k<18;k++){const a=(k+.5)/18*TAU;elipse(Math.cos(a)*R*.85,Math.sin(a)*R*.85,3,3,'#fff6c8')}
    elipse(0,0,R*.45,R*.45,'#ffe890');for(let k=0;k<4;k++)linha([[0,0],[Math.cos(k*TAU/4)*R*.45,Math.sin(k*TAU/4)*R*.45]],'#e0781c',5);elipse(0,0,11,11,'#fff8d0','#c83a10',0,3);g.restore();
    // o ás colossal que se levanta nos dourados
    if(vira>.02){g.save();g.translate(cx,HOR+100-vira*205);g.rotate(Math.sin(go*5)*.05);luz(0,0,200,200,'#ffe070',vira*.9);
      for(const s of [-1,1]){g.save();g.rotate(s*.34*vira);g.translate(s*50*vira,8);this.carta(100,146,s<0?1:2,'A',0);g.restore()}this.carta(124,180,0,'A',1);g.restore()}
    this.mesa(50+sx*.7,120,118,'#3a0e14','#e8601c');this.mesa(W-46+sx*.7,140,146,'#3a0e14','#e8601c');this.mesa(150+sx*.8,74,56,'#2a0a0c','#c84a18');this.mesa(W-148+sx*.8,66,44,'#2a0a0c','#c84a18');
    // urubus rondando
    for(let k=0;k<3;k++){const a=t*(.7+k*.13)+k*2.1,x=(k===1?W-90:96)+Math.cos(a)*48,y=118+k*22+Math.sin(a)*14,b=Math.sin(t*6+k)*5;linha([[x-15,y-b],[x-5,y+2],[x,y],[x+5,y+2],[x+15,y-b]],E,3.5)}
    rola(this.s2,sx*.9+90,HOR-42);
    this.trem(t,sx*.6)},
  neblina(t,p,e,i){const q=g.createLinearGradient(0,HOR-14,0,HOR+70);q.addColorStop(0,'rgba(255,150,60,0)');q.addColorStop(.28,`rgba(${mix(200,255,i)|0},${mix(100,130,i)|0},50,${.3+p.v*.14*e})`);q.addColorStop(1,'rgba(58,22,12,0)');g.fillStyle=q;g.fillRect(-12,HOR-14,W+24,86)},

  /* peças: base em 0,0 */
  saloon(a,c){const E='#150604',P=['#8a3a1c','#1c6a60','#94601c'][c%3];KIT.cx(0,0,130,112,P,5);for(let y=-14;y>-108;y-=13)linha([[-62,y],[62,y]],'rgba(0,0,0,.25)',2);
    poli([[-72,-112],[72,-112],[72,-130],[36,-130],[30,-160],[-30,-160],[-36,-130],[-72,-130]],P,E,5);KIT.cx(0,-112,112,20,'#f4e0b0',3);texto('SALOON',0,-129,2,'#8a1408');this.naipe(0,-146,10,0,'#f4e0b0',E);
    for(const x of [-44,44]){KIT.cx(x,-52,28,38,a?'#ffd860':'#f09a30',4);linha([[x,-90],[x,-52]],E,3);luz(x,-70,34,34,'#ffb030',a?.7:.45)}
    KIT.cx(0,0,42,66,'#2a0e06',4);luz(0,-34,26,40,'#ff9a20',.7);for(const s of [-1,1]){g.save();g.translate(s*21,-30);g.scale(s*(a?.55:1),1);poli([[0,-20],[-19,-14],[-19,14],[0,18]],'#c8862e',E,3);for(let y=-10;y<12;y+=6)linha([[-16,y],[-3,y]],'#5a3010',2);g.restore()}
    KIT.cx(0,-90,146,9,'#5a2a12',3);for(const x of [-68,68])KIT.li([[x,0],[x,-90]],'#a86a2a',6,4)},
  coiote(a,c,lenco){const E='#150604',P=['#c87a34','#a8763e','#8a8a8a'][c%3],y=a?-5:0,L=lenco||['#c8141c','#14a89c','#3a5ac8'][c%3];
    for(const s of [-1,1]){KIT.li([[s*9,-34+y],[s*(a?19:11),-7]],'#2a3a68',11);poli([[s*(a?12:4),-10],[s*(a?28:20),-10],[s*(a?32:24),0],[s*(a?12:4),0]],'#4a2410',E,3)}
    KIT.li([[14,-30+y],[36,-32+y],[a?48:42,a?-58:-48]],P,11);elipse(a?48:42,(a?-60:-50),6,7,'#f4e0c0',E,0,2.5);
    poli([[-19,-30+y],[19,-30+y],[17,-66+y],[-17,-66+y]],'#e8d8b0',E,4);for(const s of [-1,1])poli([[s*19,-30+y],[s*5,-30+y],[s*8,-66+y],[s*17,-66+y]],'#4a2012',E,3);
    for(const s of [-1,1]){const m=a?[s*34,-90+y]:[s*28,-38+y];KIT.li([[s*16,-60+y],[s*30,-58+y],m],'#4a2012',8);elipse(m[0],m[1],6,6,P,E,0,2.5);
      if(s>0){g.save();g.translate(m[0],m[1]-13);for(let k=-1;k<2;k++){g.save();g.rotate(k*.35);g.translate(0,-4);this.carta(18,28,k<0?3:0,'',0);g.restore()}g.restore()}}
    poli([[-17,-68+y],[17,-68+y],[0,-50+y]],L,E,3);
    for(const s of [-1,1])poli([[s*10,-94+y],[s*31,-112+y],[s*24,-80+y]],P,E,3.5);elipse(0,-82+y,22,19,P,E,0,3.5);poli([[-12,-80+y],[12,-80+y],[6,-64+y],[-6,-64+y]],'#f4e0c0',E,3);elipse(0,-65+y,5,3.5,E);
    KIT.olhos(0,-86+y,9,4.6,'#ffe060',a);for(const s of [-1,1])linha([[s*16,-95+y],[s*4,-91+y]],E,3);if(a){poli([[-6,-72+y],[6,-72+y],[0,-67+y]],'#7a1420',E,2)}else linha([[-6,-70+y],[0,-69+y],[7,-73+y]],E,2);
    this.chapeu(0,-97+y,.9,['#2a1a14','#8a5a2a','#5a1c14'][c%3],L)},
  cacto(a,c){const E='#150604',P=['#2c7a40','#4a8a2c','#1c6a52'][c%3],y=a?-3:0;
    for(const [w,q] of [[31,E],[23,P]]){g.lineCap='round';linha([[0,-8],[0,-88+y]],q,w+8);linha([[-12,-42+y],[-34,-42+y],[-34,(a?-84:-66)+y]],q,w-6);linha([[12,-52+y],[34,-52+y],[34,(a?-70:-90)+y]],q,w-6)}
    for(const x of [-9,0,9])linha([[x,-12],[x,-88+y]],'rgba(10,40,10,.45)',2);for(let k=0;k<12;k++){const x=(k%2?1:-1)*(16+k%3),yy=-18-k*6+y;linha([[x,yy],[x*1.25,yy-3]],'#f4e8b0',2)}
    KIT.olhos(0,-70+y,8,5,'#fff',a);KIT.boca(0,-56+y,6,a);this.chapeu(0,-94+y,.85,'#e0b060','#c8141c')},
  caveira(a,c){const E='#150604',O='#ece0c0',y=a?-5:0;
    for(const s of [-1,1]){KIT.li([[s*9,-32+y],[s*(a?18:10),-5]],O,6);poli([[s*(a?12:4),-8],[s*(a?28:20),-8],[s*(a?30:22),0],[s*(a?12:4),0]],'#2a1a14',E,3)}
    poli([[-22,-30+y],[22,-30+y],[18,-66+y],[-18,-66+y]],['#241418','#3a1c5a','#14403c'][c%3],E,4);for(let k=0;k<3;k++)linha([[-9,-58+y+k*8],[9,-58+y+k*8]],O,3);linha([[0,-62+y],[0,-38+y]],O,4);
    for(const s of [-1,1]){const m=a?[s*34,-92+y]:[s*30,-52+y];KIT.li([[s*16,-60+y],[s*29,-52+y],m],O,5);g.save();g.translate(m[0],m[1]-10);g.rotate(s*.28);this.carta(22,32,s<0?0:3,s<0?'A':'8',0);g.restore();elipse(m[0],m[1]+2,5,5,O,E,0,2.5)}
    elipse(0,-84+y,19,17,O,E,0,3.5);poli([[-11,-72+y],[11,-72+y],[9,(a?-60:-64)+y],[-9,(a?-60:-64)+y]],O,E,3);for(let k=-1;k<2;k++)linha([[k*5,-71+y],[k*5,-65+y]],E,1.5);
    for(const s of [-1,1]){elipse(s*8,-86+y,6,6.5,E);elipse(s*8,-86+y,2.4,2.4,a?'#ff5a30':'#ffc040')}poli([[0,-80+y],[-3,-75+y],[3,-75+y]],E);this.chapeu(0,-96+y,.85,'#1c1216','#e8a02a')},
  catavento(t){const E='#150604';for(const s of [-1,1])KIT.li([[s*34,0],[s*8,-150]],'#8a5226',7,5);for(const y of [-45,-95])KIT.li([[-24+(-y)*.09,y],[24-(-y)*.09,y-22]],'#6a3a1a',4,4);
    g.save();g.translate(0,-162);g.rotate(t*5);for(let k=0;k<8;k++){g.rotate(TAU/8);poli([[-4,-10],[-13,-52],[11,-52],[4,-10]],k%2?'#e8d8b0':'#c8141c',E,2.5)}elipse(0,0,10,10,'#3a2012',E,0,3);g.restore();poli([[8,-162],[52,-176],[52,-148]],'#14a89c',E,3)},
  mesaJogo(a){const E='#150604';for(const x of [-34,34])KIT.li([[x*.8,-40],[x,0]],'#7a4418',8,5);elipse(0,-44,58,17,'#8a4c1c',E,0,4);elipse(0,-48,50,13,'#14703c',E,0,3);
    for(const [x,n,cor] of [[-32,5,'#c8141c'],[30,4,'#14a89c'],[14,3,'#241418']])for(let k=0;k<n;k++){g.save();g.translate(x,-52-k*5);this.ficha(11,cor,.45);g.restore()}
    g.save();g.translate(-8,-72-(a?14:0));g.rotate(a?-.4:.2);this.dado(19,a?1:5);g.restore();g.save();g.translate(12,-64-(a?0:12));g.rotate(.5);this.dado(15,1);g.restore()},
  nObjetos:6,
  objeto(tp,t,v,k,lado,go){const b=go<1.8?1:mod(Math.floor(t*M.bpm/60+k),2),y=go<1.8?-Math.abs(Math.sin(go*6))*14:0;g.save();g.translate(0,y);
    if(tp===0){g.scale(1.1,1.1);this.saloon(b,mod(k>>1,3))}
    else if(tp===1){g.scale(lado<0?1.35:-1.35,1.35);this.coiote(b,mod(k,3))}
    else if(tp===2){g.scale(1.45,1.45);this.cacto(b,mod(k,3))}
    else if(tp===3){g.scale(1.4,1.4);this.caveira(b,mod(k>>1,3))}
    else if(tp===4)this.catavento(t+k);
    else{g.scale(1.25,1.25);this.mesaJogo(b)}g.restore()},
  // mourão com lampião e ferradura
  poste(t,v,k,lado,go){const E='#150604',c=go<1.8?'#ffd050':lado<0?'#ff5a3a':'#3ae0cc';linha([[0,0],[0,-56]],E,13);linha([[0,0],[0,-56]],'#8a5226',7);
    g.beginPath();g.arc(0,-26,11,.7,Math.PI-.7,true);g.strokeStyle=E;g.lineWidth=9;g.stroke();g.strokeStyle='#b8c0c4';g.lineWidth=4;g.stroke();
    luz(0,-70,40,40,c,.45+v*.55);poli([[-10,-56],[10,-56],[13,-80],[-13,-80]],go<1.8?'#fff0a0':lado<0?'#ff8a50':'#7af4e4',E,3);poli([[-15,-80],[15,-80],[0,-92]],'#3a2012',E,3);linha([[0,-56],[0,-80]],E,2)},
  // estilhaços: cartas, dados e fichas
  particula(x,y,d,vida,i,c,r){const z=(8+r*11)*vida+3;g.save();g.translate(x,y);g.rotate(d*9*(r-.5)*2+i);
    if(i%3===0){const w=z*1.6,h=z*2.2;poli([[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]],'#f4e6c4','#150604',2);this.naipe(0,0,z*.6,i%4,i%4===1||i%4===2?'#c8141c':'#140a10')}
    else if(i%3===1){poli([[-z,-z],[z,-z],[z,z],[-z,z]],'#f4e6c4','#150604',2);elipse(0,0,z*.3,z*.3,'#c8141c')}
    else{elipse(0,0,z*1.1,z*1.1,c[0],'#150604',0,2);elipse(0,0,z*.55,z*.55,'#fff4da')}g.restore()},
  // rajadas de poeira nas laterais: a sensação de disparada
  frente(t,p,e,i){for(let k=0;k<22;k++){const esq=k%2,q=mod(t*(.9+rnd(k)*.9)+rnd(k+5),1),y=HOR+30+rnd(k+11)*360+q*q*240,x=esq?30+rnd(k+3)*70-q*120:W-30-rnd(k+3)*70+q*120;
      g.globalAlpha=Math.sin(q*3.14)*(.18+.3*i);linha([[x,y],[x+(esq?1:-1)*(20+40*q),y-10-14*q]],k%3?'#ffd0a0':'#fff4dc',2+2*q)}g.globalAlpha=1},
  // capa: o coiote jogador, ás de espadas na mão
  mascote(t){const E='#150604',P='#c87a34',C='#f4e0c0';luz(0,-160,150,180,'#ff7a1c',.55);
    // casaco, camisa e colete
    poli([[-112,0],[-92,-78],[-50,-104],[50,-104],[92,-78],[112,0]],'#3a1a12',E,6);poli([[-40,-102],[40,-102],[30,0],[-30,0]],'#efe0bc',E,4);for(const s of [-1,1]){poli([[s*40,-104],[s*14,-60],[s*34,-52],[s*22,0],[s*66,0],[s*76,-88]],'#5a2416',E,4);for(let k=0;k<3;k++)elipse(s*46,-42+k*15,4,4,'#e8b040',E,0,2)}
    // orelhas e cabeça
    for(const s of [-1,1]){poli([[s*26,-206],[s*88,-262],[s*66,-168]],P,E,6);poli([[s*40,-204],[s*74,-238],[s*60,-186]],'#7a3418')}
    poli([[-58,-208],[0,-224],[58,-208],[68,-168],[88,-152],[52,-142],[24,-112],[-24,-112],[-52,-142],[-88,-152],[-68,-168]],P,E,6);
    poli([[-46,-160],[-14,-168],[0,-156],[14,-168],[46,-160],[20,-112],[-20,-112]],C,E,4);poli([[-13,-156],[13,-156],[0,-140]],E);linha([[0,-142],[0,-132]],E,4);
    poli([[-26,-134],[0,-130],[30,-142],[16,-118],[-12,-118]],'#7a1420',E,4);for(const x of [-17,-7,5,17])poli([[x-4,-132],[x+4,-132],[x,-124]],'#fff');poli([[20,-136],[28,-139],[24,-126]],'#ffd84a',E,2);
    // olhos de malandro
    for(const s of [-1,1]){poli([[s*44,-190],[s*12,-178],[s*18,-166],[s*42,-172]],'#ffe060',E,4);ret(s*26-3,-182,6,13,E);linha([[s*50,-200],[s*8,-184]],E,9)}
    // lenço
    poli([[-52,-116],[52,-116],[0,-58]],'#c8141c',E,5);for(const [x,y] of [[-24,-104],[0,-96],[24,-104],[-10,-82],[10,-82]])elipse(x,y,3.5,3.5,'#f4e6c4');
    this.chapeu(0,-214,2.15,'#241418','#c8141c');
    // o ás
    g.save();g.translate(-92,-92+Math.sin(t*3)*2);g.rotate(-.2);luz(0,0,70,90,'#ffe070',.6);this.carta(76,108,0,'A',1);g.restore();
    elipse(-74,-48,22,19,P,E,0,5);for(let k=0;k<3;k++)linha([[-86+k*10,-60],[-88+k*10,-46]],E,3);
    g.save();g.translate(76,-66);g.rotate(.3);this.dado(34,1);g.restore();elipse(74,-38,23,18,P,E,0,5);for(let k=0;k<3;k++)linha([[64+k*10,-50],[66+k*10,-37]],E,3)},
  // quem aperta: botas de caubói com espora. +x é o lado do dedão; a espora fica do lado de fora
  apertador(cor,a){const T_=this;return sprite(230,370,115,300,()=>{const E='#150604',[c,esc_,cl]=cor;luz(0,-100,112,175,c,a?.8:.4);
    // jeans
    poli([[-48,86],[-40,-30],[40,-30],[52,86]],'#2c4474',E,6);for(const x of [-22,22])linha([[x,-24],[x*1.25,82]],'#1c2c50',4);linha([[-2,-22],[0,82]],'#8aa4d0',2);
    // bota: bico fino voltado para o dedão
    const forma=()=>{g.beginPath();g.moveTo(-35,-24);g.bezierCurveTo(-44,-70,-58,-108,-50,-146);g.bezierCurveTo(-40,-182,-4,-212,26,-236);g.quadraticCurveTo(38,-240,40,-226);g.bezierCurveTo(52,-196,58,-168,50,-142);g.bezierCurveTo(42,-112,26,-96,36,-24);g.quadraticCurveTo(0,-10,-35,-24);g.closePath()};
    forma();g.strokeStyle=E;g.lineWidth=21;g.stroke();forma();g.strokeStyle=a?cl:'#ffb050';g.lineWidth=11;g.stroke();forma();g.fillStyle='#8a4a1e';g.fill();g.strokeStyle=E;g.lineWidth=4;g.stroke();
    g.save();forma();g.clip();
    // biqueira de metal e asa na cor da pista
    poli([[-6,-192],[14,-182],[30,-188],[54,-176],[60,-250],[0,-250]],'#d8dce0',E,4);linha([[20,-226],[34,-204]],'#ffffff',5);
    g.beginPath();g.moveTo(-70,-126);g.quadraticCurveTo(-30,-132,-8,-160);g.quadraticCurveTo(8,-184,20,-160);g.quadraticCurveTo(34,-134,70,-130);g.lineTo(70,-112);g.quadraticCurveTo(30,-116,18,-138);g.quadraticCurveTo(8,-156,-2,-136);g.quadraticCurveTo(-22,-108,-70,-108);g.closePath();g.fillStyle=c;g.fill();g.strokeStyle=E;g.lineWidth=3.5;g.stroke();
    // pespontos
    g.setLineDash([6,5]);g.strokeStyle='#f4d898';g.lineWidth=2;for(const [y,q] of [[-196,0],[-104,1]]){g.beginPath();g.moveTo(-46,y+30);g.bezierCurveTo(-20,y+18-q*8,-4,y-14,18,y-22);g.bezierCurveTo(32,y,40,y+14,54,y+20);g.stroke()}g.setLineDash([]);
    g.globalAlpha=.5;linha([[-40,-152],[-24,-176],[0,-198]],'#ffd8a0',7);g.globalAlpha=1;g.restore();
    // cano da bota bordado
    poli([[-38,-20],[-42,-92],[-18,-78],[0,-96],[18,-78],[40,-92],[36,-20]],esc_,E,5);poli([[-30,-28],[-33,-76],[-16,-66],[0,-82],[16,-66],[31,-76],[28,-28]],c,E,3);T_.naipe(0,-48,15,0,'#f4e6c4',E);for(const s of [-1,1])linha([[s*24,-32],[s*22,-58],[s*12,-52]],cl,2.5);
    // boca do cano
    elipse(0,-24,38,14,'#3a1a0a',E,0,4);elipse(0,-22,27,8,'#1a0a04');
    // tira e espora de estrela do lado de fora (-x)
    linha([[-44,-86],[0,-70],[38,-88]],E,11);linha([[-44,-86],[0,-70],[38,-88]],'#3a1c0c',5);elipse(-30,-81,6,6,'#e8b040',E,0,2.5);
    linha([[-40,-40],[-62,-30],[-74,-22]],E,13);linha([[-40,-40],[-62,-30],[-74,-22]],'#d8dce0',6);estrela(-80,-16,a?25:22,'#e8ecf0',E,8,.45,a?.4:0);elipse(-80,-16,5,5,'#e8b040',E,0,2);
    if(a){luz(-80,-16,42,42,'#ffe27a',.9);for(const s of [-1,1])for(let i=0;i<3;i++)brilho(s*(72+i*9),-50-i*40,10-i*2,cl)}},{grao:.12,vol:.28})}
};

/* ---------- padrão cheio: povo do saloon, caça-níquel, torre de dados e caixa-d'água, porteira de cartas ---------- */
(()=>{const {E,cx,li,gente,portal}=KIT,T=TEMAS.espadas,MAD='#8a5226';
  Object.assign(T,{atos:[['#ff1a2a',.6],['#14c8d8',.55],['#ffc02a',.5],['#2a50ff',.55]],giro:1.4,
  plateia:[
    {w:110,h:140,d(a,c){g.save();g.scale(.95,.95);T.coiote(a,c);g.restore()}},
    {w:100,h:140,d(a,c){T.cacto(a,c)}},
    {w:120,h:140,d(a,c){T.caveira(a,c)}},
    // dançarina de cancã
    {w:120,h:145,d(a,c){const r=['#d8202c','#14a89c','#e88a1c'][c];gente(a,{p:['#e8b088','#a86a48','#f0c4a0'][c],r,c:'#2a1018',k:['#c8501c','#1c1014','#e8c050'][c],t:'coque',s:1,pe:'#2a1018',
      b:y=>{for(let i=-2;i<=2;i++)elipse(i*10,-25+y,7,6,'#f4e6c4',E,0,2)},h:y=>{elipse(0,-108+y,5,5,r,E,0,2);li([[4,-104+y],[18,(a?-132:-126)+y]],'#f4e6c4',5,3)}})}},
    // caubói de chapéu, girando o laço
    {w:130,h:150,d(a,c){gente(a,{p:['#c88860','#e8b088','#7a4a30'][c],r:['#2a5a8a','#8a2a1c','#3a6a3a'][c],c:'#4a2c18',t:'nada',pe:'#2a1408',b:y=>{poli([[-12,-58+y],[12,-58+y],[0,-42+y]],['#e8262c','#e8b040','#14bcae'][c],E,2.5)},h:y=>T.chapeu(0,-90+y,.95,['#4a2812','#1c1216','#a8763a'][c]),
      m:(x,y,s,q)=>{if(s>0&&q)elipse(x-8,y-16,28,9,null,'#f4d890',-.2,4)}})}},
    // barril com cartas e pilhas de fichas
    {w:100,h:110,fixo:1,d(a,c){poli([[-28,0],[-38,-34],[-28,-68],[28,-68],[38,-34],[28,0]],MAD,E,4);for(const y of [-14,-52])li([[-34,y],[34,y]],'#8a8a92',5,3);elipse(0,-68,28,8,'#a86a2e',E,0,3);g.save();g.translate(-8,-84);g.rotate(-.25);T.carta(24,34,c,'',0);g.restore();g.save();g.translate(12,-80);g.rotate(.3);T.dado(17,1);g.restore()}},
    {w:110,h:120,fixo:1,d(a,c){for(const [x,n,cor] of [[-28,11,'#e8262c'],[2,16,'#14bcae'],[30,8,'#241418']])for(let k=0;k<n;k++){g.save();g.translate(x+(k%3-1),-8-k*5.5);T.ficha(18,cor,.45);g.restore()}
      g.save();g.translate(-24,-86-(a?4:0));g.rotate(-.3);T.dado(20,1);g.restore()}}],
  marcos:[
    // caça-níquel colossal
    {w:280,h:420,luz:'#ffb030',d(a,c){const P=c?'#14887e':'#b0141c';cx(0,0,200,44,'#3a2012',6);cx(0,-44,180,250,P,7);
      g.beginPath();g.moveTo(-96,-290);g.bezierCurveTo(-90,-410,90,-410,96,-290);g.closePath();g.fillStyle=P;g.fill();g.strokeStyle=E;g.lineWidth=7;g.stroke();T.naipe(0,-338,34,0,'#ffe27a',E);
      for(let k=0;k<11;k++){const q=Math.PI*(1.06+.88*k/10),x=Math.cos(q)*78,y=-292+Math.sin(q)*86;elipse(x,y,6,6,(k+a)%2?'#fff6c0':'#8a5a20',E,0,2)}
      cx(0,-160,150,104,'#e8b040',5);for(let k=-1;k<2;k++){cx(k*45,-170,40,84,'#fff4dc',3);if(a&&k)T.naipe(k*45,-212,15,k<0?1:3,k<0?'#c8141c':'#1a0c10');else T.naipe(k*45,-212,17,0,'#1a0c10')}
      cx(0,-96,130,34,'#3a1008',4);texto('JACKPOT',0,-124,3,'#ffd84a');cx(0,-52,110,22,'#1c0c08',4);for(let k=0;k<5;k++){g.save();g.translate(-36+k*18,-58);T.ficha(9,'#ffc81e',.6);g.restore()}
      li([[92,-170],[122,-190],[122,a?-190:-270]],'#c8ccd0',11,7);elipse(122,a?-188:-276,19,19,'#e8262c',E,0,5)}},
    // torre de dados
    {w:250,h:400,luz:'#ff6a30',d(a,c){let y=0;for(const [s,x,r,n] of [[108,0,0,5],[92,14,.1,3],[80,-12,-.12,2],[66,8,.18,1]]){g.save();g.translate(x-s*.1,y-s/2-2);g.rotate(r*(c?-1:1));T.dado(s,n);g.restore();y-=s*.98}
      g.save();g.translate(a?3:-3,-376);g.rotate(a?.1:-.1);T.carta(34,48,0,'A',1);g.restore()}},
    // caixa-d'água
    {w:260,h:410,luz:'#ff9a40',d(a,c){for(const s of [-1,1]){li([[s*92,0],[s*58,-220]],MAD,14,8);li([[s*40,0],[s*26,-220]],'#6a3a1a',10,7)}li([[-84,-50],[66,-170]],'#6a3a1a',7,6);li([[84,-50],[-66,-170]],'#6a3a1a',7,6);cx(0,-214,176,20,'#4a2812',5);
      poli([[-78,-234],[78,-234],[70,-352],[-70,-352]],c?'#7a3a1a':'#a8662a',E,7);for(let x=-60;x<=60;x+=20)linha([[x*1.06,-240],[x,-346]],'rgba(0,0,0,.3)',3);for(const y of [-256,-326])li([[-75,y],[75,y]],'#8a8a92',7,4);
      poli([[-86,-350],[0,-404],[86,-350]],'#3a1c10',E,7);elipse(0,-292,34,34,'#f4e6c4',E,0,5);T.naipe(0,-292,22,0,'#1a0c10');chama(-92,-222,14,22+a*8,a,c);chama(92,-222,14,22+a*8,a+2,c)}}],
  // porteira: mourões, tábua com crânio de boi e cartas penduradas
  arco:{w:830,h:740,luz:'#ff8a30',d(a){portal(610,s=>{cx(0,0,84,34,'#6a2e16',5);li([[0,-30],[0,-640]],MAD,34,10);li([[-8,-44],[-8,-620]],'#c08040',5,0);for(let y=-120;y>-560;y-=150){for(let k=0;k<3;k++)li([[-22,y+k*9],[22,y+k*9-7]],'#f4d890',5,4)}
      g.save();g.translate(0,-668);T.chapeu(0,22,1.1,'#2a1a14');g.restore();for(const [y,q] of [[-250,1],[-440,-1]]){li([[q*14,y],[q*34,y+6]],'#3a2012',5,4);luz(q*40,y+28,40,40,'#ffb030',.8);poli([[q*40-11,y+14],[q*40+11,y+14],[q*40+14,y+40],[q*40-14,y+40]],'#ffd860',E,4)}},
    ()=>{cx(0,44,700,62,'#7a4420',7);for(let x=-320;x<=320;x+=64)linha([[x,-12],[x+4,38]],'rgba(0,0,0,.3)',3);
      for(const s of [-1,1]){texto(s<0?'HIGH':'ROLLER',s*190,-4,6,'#ffe9b0');for(const [x,q] of [[120,0],[215,1],[300,2]]){li([[s*x,44],[s*x,66]],'#d8c090',3,3);g.save();g.translate(s*x,100);g.rotate((a?.14:-.14)*(q%2?1:-1));T.carta(48,68,(q+(s>0?1:0))%4,['A','8','A'][q],0);g.restore()}}
      elipse(0,8,66,60,'#3a1a0c',E,0,6);for(const s of [-1,1]){g.beginPath();g.moveTo(s*26,-18);g.bezierCurveTo(s*80,-10,s*112,-30,s*122,-74);g.bezierCurveTo(s*94,-48,s*66,-46,s*24,-40);g.closePath();g.fillStyle='#f4e6c4';g.strokeStyle=E;g.lineWidth=5;g.fill();g.stroke()}
      poli([[-32,-42],[32,-42],[36,-10],[16,6],[13,46],[-13,46],[-16,6],[-36,-10]],'#f4e6c4',E,6);for(const s of [-1,1]){elipse(s*17,-16,11,9,'#1a0a04',E,s*.4,3);luz(s*17,-16,24,24,'#ff5a20',.9);elipse(s*17,-16,4+a*2,4+a*2,'#ffc040');elipse(s*5,32,3,6,'#1a0a04')}T.naipe(0,-52,17,0,'#1a0c10','#f4e6c4')})}},
  voadores:[
    {w:70,h:90,modo:'cai',d(a,c){T.carta(46,66,[0,1,3][c],['A','A','8'][c],0)}},
    {w:80,h:80,modo:'gira',d(a,c){T.dado(36,[1,5,3][c])}},
    {w:70,h:70,modo:'sobe',d(a,c){T.ficha(26,['#e8262c','#14bcae','#241418'][c],a?.6:1)}},
    // urubu de cartola
    {w:150,h:110,ritmo:6,d(a,c){const P=['#2a1c20','#3a2414','#1c2430'][c];KIT.asas(a,1.3,P,'#6a5058');elipse(0,6,17,21,P,E,0,3.5);elipse(0,-10,13,6,'#f4e6c4',E,0,2.5);elipse(0,-22,11,11,'#e08070',E,0,3);poli([[-5,-20],[5,-20],[1,-6]],'#e8b040',E,2.5);KIT.olhos(0,-25,5,3,'#fff',a);cx(0,-31,22,5,'#150604',2);cx(0,-36,13,15,'#150604',2);ret(-6,-41,12,4,'#c8141c')}},
    // bola de feno seco
    {w:90,h:90,modo:'gira',d(a,c){for(let k=0;k<13;k++){elipse(0,0,30-(k%4)*3,14+(k*7)%18,null,k%2?'#c89040':'#8a5a20',k*.55,3)}}}]})})();
