/* ================= ALEM: paraíso cedo demais, alma que quer voltar, pés de esqueleto ================= */
TEMAS.alem={
  nevoa:'#1c2350',nevoaMax:.72,amb:1,vinheta:.48,
  cores:[['#ff2f4f','#7a0620','#ffc4cc'],['#35c4ff','#07477c','#d4f4ff']],destaque:'#8ff7e4',barra:'#b9c8ff',
  intro:['NOT READY','TO GO'],unidade:'SOULS',elogios:['ALIVE!','SOARING!','UNCHAINED!','HEAVENLY!','IMMORTAL!'],ouroTxt:['GOLDEN!','REVIVED!','DIVINE!'],
  // ícones: coração (vida) e auréola com asas (além)
  icones:[()=>{g.beginPath();g.moveTo(0,36);g.bezierCurveTo(-50,4,-40,-40,-14,-32);g.bezierCurveTo(-6,-29,-1,-22,0,-16);g.bezierCurveTo(1,-22,6,-29,14,-32);g.bezierCurveTo(40,-40,50,4,0,36);g.closePath();g.fillStyle='#fff';g.fill();g.strokeStyle='#3a0210';g.lineWidth=4;g.stroke();
      linha([[-30,-4],[-14,-4],[-7,-18],[3,14],[10,-4],[30,-4]],'#d0143a',5)},
    ()=>{for(const s of [-1,1])poli([[s*5,-4],[s*20,-24],[s*42,-30],[s*36,-14],[s*42,-10],[s*32,2],[s*36,8],[s*22,14],[s*24,22],[s*6,20]],'#fff','#032a48',4);
      elipse(0,-28,17,7,null,'#032a48',0,10);elipse(0,-28,17,7,null,'#fff',0,5);elipse(0,4,9,20,'#bfeaff','#032a48',0,3)}],
  texBotao:(u,v)=>(fbm((u+1)/2,(v+1)/2,6,6,3)-.5)*.8+(Math.abs(fbm((u+1)/2,(v+1)/2,4,4,2)-.5)<.025?.55:0),
  // pista: mármore negro em arcos góticos, veios de prata; borda: trilho de prata com runas
  pistaPx(u,v,x,y){const a=borda(u);
    if(a>236&&a<276){if(a<241||a>271)return pal(['#1e2238','#565d82','#aab2d4','#e4e9ff'],(v*96)%1<.5?.78:.35,x,y);
      const cy=(v*48)%1,q=(a-256)/15,runa=Math.abs(q)<.7&&cy>.2&&cy<.8&&h2((q*2+2)|0,(cy*8|0)+(v*48|0)*9)>.5;
      if(runa)return [150,240,255,200];return pal(['#080b1c','#10152e','#1a2142'],fbm(u,v,30,80,3),x,y)}
    if(a>=276)return pal(['#05060f','#0c0f22','#151a34'],fbm(u,v,20,150,3),x,y);
    const n=fbm(u,v,9,60,4),veio=Math.abs(fbm(u,v,5,34,4)-.5);
    const arco=Math.abs(((v*16+Math.abs(u*4%1-.5)*.9)%1)-.5)<.025;
    if(veio<.012)return [92,104,150,40];
    return pal(['#06060e','#0b0b18','#121226','#1a1a34'],n*1.3-.2+(arco?.55:0),x,y)},
  // chão: mar de nuvens com buracos onde se veem as luzes dos vivos
  chaoPx(u,v,x,y){const n=fbm(u,v,5,26,5);
    if(n<.4){const h=h2(x>>2,y>>2);if(h>.9)return h>.965?[255,196,110,255]:[190,110,70,170];
      return pal(['#04040c','#090a1a','#12122a'],fbm(u,v,30,200,2),x,y)}
    return pal(['#1a1e44','#262d5c','#384176','#505c94','#7683b4','#a3aed4'],(n-.4)*3.4+(fbm(u,v,24,130,3)-.5)*.5,x,y)},
  chaoCor(rep){for(let i=0;i<30;i++)rep(i*TH/30+rnd(i)*40,()=>{const x=30+rnd(i+4)*450,r=rnd(i+9)*6.28;g.save();g.translate(x,0);g.rotate(r);
    elipse(0,0,16,5,'#dfe6ff');linha([[-19,0],[15,0]],'#7c88b8',1.5);for(let k=-2;k<3;k++)linha([[k*5,0],[k*5-4,-5]],'#9aa6d0',1);g.restore()})},
  prepara(){this.ceuA=ceuDe(['#04061a','#0b1038','#161f58','#2b3a7a','#5566a4','#9aa4d0'],.07);this.ceuB=ceuDe(['#0a0414','#20082c','#480c36','#7c1434','#b8342c','#f08048'],.08);
    this.n1=nuvens(120,6,.46,['#2a3168','#5460a0','#8e9ac8'],.8);this.n2=nuvens(90,8,.45,['#3a427c','#7480b4','#c2c9e6'],.95);
    this.ilhas=pintura(1080,190,3,(u,v,i,j)=>{for(let k=0;k<5;k++){const cx=(k+.2+h2(k,8)*.6)/5,topo=.42+h2(k,2)*.2,w=.028+h2(k,5)*.025,d=(u-cx)/w;
      const col=Math.floor((d+1)*4),alt=.08+h2(col,k+20)*.3;
      if(Math.abs(d)<.85&&v<topo&&v>topo-alt&&((d+1)*4)%1<.45)return rgb(d<0?'#4b5288':'#343a68');
      if(Math.abs(d)<1&&v>=topo){const f=(v-topo)/.34,lim=(1-f)*(.75+.5*fbm(u,v,90,8,2));if(Math.abs(d)<lim)return pal(['#12142e','#232750','#3a4076'],.9-f+(fbm(u,v,120,20,2)-.5),i,j);}}});
    const S=this.s={};
    S.portao=sprite(300,250,150,246,()=>{const E='#07081a',P='#6b739e',C='#c9d0f0';
      for(const s of [-1,1]){poli([[s*104,0],[s*140,0],[s*136,-176],[s*108,-176]],'#3c4270',E,4);poli([[s*100,-176],[s*144,-176],[s*122,-232]],'#565d90',E,4);elipse(s*122,-234,7,7,C,E);
        for(let k=0;k<5;k++)ret(s*122-10,-160+k*30,20,4,E);elipse(s*122,-140,8,18,'#10132c');}
      for(let i=-8;i<=8;i++){const x=i*12,h=150+Math.cos(i/8*1.45)*66;linha([[x,0],[x,-h]],E,9);linha([[x,0],[x,-h]],P,4);poli([[x-6,-h],[x,-h-16],[x+6,-h]],C,E,2)}
      for(const y of [-24,-110,-150]){linha([[-104,y],[104,y]],E,11);linha([[-104,y],[104,y]],P,5)}
      for(const s of [-1,1])for(let k=0;k<13;k++){const f=k/12,x=s*(96-f*192),y=-150+f*126;elipse(x,y,9,6,null,E,s*(k%2?.9:-.4),6);elipse(x,y,9,6,null,'#9ca6d2',s*(k%2?.9:-.4),2.5)}
      poli([[-20,-96],[20,-96],[20,-62],[-20,-62]],'#2a2f56',E,4);elipse(0,-96,13,15,null,C,0,6);elipse(0,-82,5,5,E);ret(-2,-80,4,11,E)},{grao:.14,vol:.25});
    S.anjo=sprite(200,240,100,236,()=>{const E='#090b1c',M='#8b93b8',D='#5a628c',C='#c6cde8';
      for(const s of [-1,1]){poli([[s*14,-134],[s*46,-204],[s*88,-222],[s*80,-170],[s*92,-160],[s*68,-124],[s*76,-108],[s*48,-88],[s*50,-66],[s*18,-84]],D,E,4);for(let i=0;i<4;i++)linha([[s*24,-124+i*10],[s*(70-i*7),-196+i*32]],M,3)}
      poli([[-44,0],[44,0],[38,-22],[-38,-22]],D,E,4);ret(-30,-16,60,4,E);
      poli([[-30,-22],[30,-22],[18,-132],[-18,-132]],M,E,4);for(const x of [-16,-2,13])linha([[x,-28],[x*.6,-100]],D,4);
      elipse(0,-148,16,19,C,E,0,3);poli([[-22,-134],[-18,-166],[0,-176],[18,-166],[22,-134],[10,-158],[-10,-158]],M,E,3);
      linha([[-18,-122],[-24,-96],[-4,-112]],E,13);linha([[-18,-122],[-24,-96],[-4,-112]],C,7);linha([[18,-122],[24,-96],[4,-112]],E,13);linha([[18,-122],[24,-96],[4,-112]],C,7);
      linha([[0,-116],[0,-34]],E,9);linha([[0,-116],[0,-34]],C,4);linha([[-13,-102],[13,-102]],C,5)},{grao:.3,vol:.45});
    S.coluna=sprite(110,200,55,196,()=>{const E='#090b1c';poli([[-42,0],[42,0],[36,-18],[-36,-18]],'#596190',E,4);
      poli([[-27,-18],[27,-18],[25,-138],[12,-126],[2,-160],[-10,-136],[-25,-150]],'#939cc4',E,4);for(const x of [-15,-2,12])linha([[x,-24],[x,-120]],'#5e668e',5);
      linha([[-28,-50],[-4,-66],[24,-82],[6,-102],[-24,-112]],'#1d2a3c',6);for(let i=0;i<8;i++)elipse(-22+(i%4)*14,-52-i*9,6,4,'#2e6a62',E,i,1.5)},{grao:.34,vol:.45});},
  ceu(t,p,e,i,go,v){const sx=-v*34;g.drawImage(this.ceuA,0,0);g.globalAlpha=i*.9;g.drawImage(this.ceuB,0,0);g.globalAlpha=1;
    for(let k=0;k<55;k++){const b=.5+.5*Math.sin(t*2+k*9),x=mod(rnd(k)*W+sx*.2,W),y=rnd(k+31)*170;if(k%11===0)brilho(x,y,2+b*5,'#dfe8ff');else ret(x,y,2,2,b>.5?'#fff':'#7a86c0')}
    // facho e auréola partida
    const hx=W/2+sx*.5;luz(hx,86,230,190,i>.5?'#ff9a70':'#cfe0ff',.3+p.v*.22*e);
    soma(.1+p.v*.09*e,()=>{for(let k=-3;k<=3;k++){const a=Math.PI/2+k*.27+Math.sin(t*.4+k)*.05;poli([[hx,70],[hx+Math.cos(a-.05)*420,70+Math.sin(a-.05)*420],[hx+Math.cos(a+.05)*420,70+Math.sin(a+.05)*420]],'#e8f0ff')}});
    g.save();g.lineCap='round';for(const [c,lw] of [['#0b0e28',17],['#aeb8e6',10],['#f4f7ff',4]]){g.strokeStyle=c;g.lineWidth=lw;for(const [a,b] of [[-.35,1.75],[2.05,5.6]]){g.beginPath();g.ellipse(hx,74,62+p.v*3*e,24,-.12,a,b);g.stroke()}}g.restore();
    g.globalAlpha=.75;rola(this.n1,t*6+sx*.5,110);g.globalAlpha=1;rola(this.ilhas,sx*.7+t*2,100);
    poe(this.s.portao,W/2+sx,HOR+8,1.04);luz(W/2+sx,HOR-80,70,100,'#ff8a5a',.18+p.v*.3*e);
    rola(this.n2,-t*11+sx,HOR-62);
    // pombas
    for(let k=0;k<6;k++){const x=mod(rnd(k+60)*W+t*(14+rnd(k)*18),W+60)-30,y=120+rnd(k+70)*110+Math.sin(t+k)*8,b=Math.sin(t*7+k*2)*7,z=.6+rnd(k+80)*.6;linha([[x-13*z,y-b*z],[x-5*z,y-3*z],[x,y+2],[x+5*z,y-3*z],[x+13*z,y-b*z]],'#e6ecff',2.5)}
    if(go<1.2)for(let k=0;k<6;k++){const q=clamp(go/1.2*1.3-k*.05);if(q<=0||q>=1)continue;g.globalAlpha=1-q;estrela([60,140,230,330,420,490][k],60+rnd(k+Math.floor(t/9))*160,6+q*34,['#ffd84a','#fff','#8ff7e4'][k%3],null,4,.22,q);g.globalAlpha=1}},
  neblina(t,p,e,i){const q=g.createLinearGradient(0,HOR-20,0,HOR+70);q.addColorStop(0,'rgba(170,185,240,0)');q.addColorStop(.3,`rgba(${mix(170,230,i)|0},${mix(186,130,i)|0},${mix(232,130,i)|0},${.55+p.v*.15*e})`);q.addColorStop(1,'rgba(40,46,100,0)');g.fillStyle=q;g.fillRect(-12,HOR-20,W+24,90)},
  // caveira com expressão; boca abre com a batida
  caveira(x,y,r,boca,olho){const E='#090a18',B='#eef0fa',S='#aeb4d0';
    elipse(x,y+r*.55+boca,r*.62,r*.5,B,E,0,3);for(let i=-2;i<=2;i++)ret(x+i*r*.2-1,y+r*.66+boca,2,r*.24,E);
    elipse(x,y,r,r*.92,B,E,0,4);ret(x-r*.5,y+r*.55,r,r*.28,B);for(let i=-3;i<=3;i++)ret(x+i*r*.15-1,y+r*.62,2,r*.2,E);
    for(const s of [-1,1]){poli([[x+s*r*.12,y-r*.1],[x+s*r*.72,y-r*.32],[x+s*r*.66,y+r*.22],[x+s*r*.24,y+r*.28]],E);elipse(x+s*r*.4,y+r*.02,r*.12,r*.12,olho);luz(x+s*r*.4,y+r*.02,r*.45,r*.45,olho,.8)}
    poli([[x,y+r*.24],[x-r*.13,y+r*.5],[x+r*.13,y+r*.5]],E);linha([[x+r*.3,y-r*.88],[x+r*.14,y-r*.6],[x+r*.32,y-r*.46]],S,2.5)},
  osso(pts){linha(pts,'#090a18',11);linha(pts,'#dfe3f4',5);for(const [x,y] of pts)elipse(x,y,4,4,'#eef0fa','#090a18',0,1.5)},
  // alma roqueira: jaqueta, auréola, chifrinhos com a mão
  alma(t,v,k){const E='#090a18',b=Math.floor(t*M.bpm/60+k)%2?1:-1,q=v*12,x=b*v*6,c=mod(k,2)?'#35c4ff':'#ff2f4f';
    for(const s of [-1,1])this.osso([[x+s*14,-58+q*.4],[s*(24+q),-32],[s*22,-6]]),poli([[s*22-13,0],[s*22+13,0],[s*22+10,-12],[s*22-9,-12]],'#1b1830',E,3);
    poli([[x-28,-56+q*.5],[x+28,-56+q*.5],[x+34,-112+q],[x-34,-112+q]],'#1c1a2e',E,4);
    for(let i=0;i<3;i++)linha([[x-11,-66-i*12+q],[x+11,-66-i*12+q]],'#dfe3f4',4);linha([[x,-60+q],[x,-104+q]],'#dfe3f4',5);
    for(const s of [-1,1]){poli([[x+s*34,-112+q],[x+s*16,-64+q],[x+s*14,-112+q]],'#2e2a48',E,2);for(let i=0;i<3;i++)elipse(x+s*(30-i*7),-108+q,2.5,2.5,'#c9d0f0')}
    const alto=b;for(const s of [-1,1]){const h=s===alto?1:0,mx=x+s*(56-h*4),my=-86+q-h*68;this.osso([[x+s*30,-106+q],[x+s*50,-96+q-h*14],[mx,my]]);
      if(h){for(const [dx,al] of [[-9,22],[-2,8],[4,8],[10,22]])linha([[mx+dx*.5,my],[mx+dx,my-al]],'#eef0fa',4)}}
    const cy=-138+q*1.6;linha([[x-24,cy-14],[x-38,cy+30+v*10]],c,9);linha([[x+24,cy-14],[x+38,cy+30+v*10]],c,9);
    this.caveira(x,cy,26,v*7,c);for(let i=0;i<6;i++)poli([[x-24+i*8,cy-18],[x-22+i*9+b*v*7,cy-46-(i%2)*10],[x-12+i*8,cy-19]],c,E,2.5);
    elipse(x,cy-58-v*4,22,7,null,E,b*.12,7);elipse(x,cy-58-v*4,22,7,null,'#f4f7ff',b*.12,3)},
  // violinista (as cordas da música)
  violino(t,v,k){const E='#090a18',s=Math.sin(t*M.bpm/60*Math.PI+k),x=s*4;
    for(const l of [-1,1])this.osso([[l*10+x,-58],[l*18,-30],[l*16,-4]]);
    poli([[-30+x,-50],[-4+x,-62],[24+x,-48],[20+x,-112],[-18+x,-112]],'#241f3c',E,4);poli([[-30+x,-50],[-12,-22],[-6+x,-56]],'#241f3c',E,3);
    this.caveira(x-4,-138,22,v*3,'#8ff7e4');
    g.save();g.translate(-26+x,-104);g.rotate(-.35);elipse(-12,0,17,13,'#a8462c',E,0,3);elipse(10,0,13,10,'#a8462c',E,0,3);ret(20,-3,30,6,E);ret(-20,-1,66,1.5,'#ffd8a0');g.restore();
    this.osso([[-18+x,-108],[-40+x,-84],[-8+x,-112]]);const d=s*18;this.osso([[18+x,-108],[36+x+d*.4,-82],[4+x+d,-92]]);
    linha([[-44+x+d,-120],[14+x+d,-86]],E,6);linha([[-44+x+d,-120],[14+x+d,-86]],'#f0e4c8',2.5);
    for(let i=0;i<3;i++){const f=mod(t*.6+i/3,1),px=-52-f*14+Math.sin(f*7+i)*9,py=-120-f*78;g.globalAlpha=1-f;elipse(px,py,6,4.5,'#8ff7e4',E,-.4,1.5);linha([[px+5,py],[px+5,py-17],[px+13,py-12]],'#8ff7e4',2.5);g.globalAlpha=1}},
  ampulheta(t,v,k){const E='#090a18',fl=-22+Math.sin(t*1.7+k)*8;g.translate(0,fl);luz(0,-80,70,100,'#8ff7e4',.16+v*.25);
    for(const y of [-6,-150])poli([[-40,y],[40,y],[40,y-13],[-40,y-13]],'#8a92bc',E,4);for(const s of [-1,1]){ret(s*34-3,-150,6,144,E);ret(s*34-1,-150,2,144,'#aab2d8')}
    g.beginPath();g.moveTo(-27,-150);g.bezierCurveTo(-27,-104,-4,-96,-3,-84);g.bezierCurveTo(-4,-72,-27,-64,-27,-19);g.lineTo(27,-19);g.bezierCurveTo(27,-64,4,-72,3,-84);g.bezierCurveTo(4,-96,27,-104,27,-150);g.closePath();g.fillStyle='rgba(180,220,255,.28)';g.fill();g.strokeStyle=E;g.lineWidth=4;g.stroke();
    poli([[-22,-148],[22,-148],[17,-126],[0,-118],[-17,-126]],'#ff2f4f');poli([[-12,-20],[12,-20],[0,-34]],'#ff2f4f');
    for(let i=0;i<7;i++){const f=mod(t*.9+i/7,1);ret(Math.sin(i*3+f*9)*2-2,-30-f*90,4,4,'#ff6a80')}
    linha([[-18,-138],[-10,-106]],'rgba(255,255,255,.7)',3)},
  porta(t,v,k){const E='#090a18';luz(0,-70,100,130,'#ffa850',.4+v*.45);
    soma(.35+v*.3,()=>poli([[-22,0],[22,0],[62,16],[-62,16]],'#ffb060'));
    g.beginPath();g.moveTo(-44,0);g.lineTo(-44,-112);g.arc(0,-112,44,Math.PI,0);g.lineTo(44,0);g.closePath();g.fillStyle='#5f679a';g.fill();g.strokeStyle=E;g.lineWidth=5;g.stroke();
    g.beginPath();g.moveTo(-30,0);g.lineTo(-30,-110);g.arc(0,-110,30,Math.PI,0);g.lineTo(30,0);g.closePath();g.fillStyle='#ffd090';g.fill();g.stroke();
    ret(-30,-44,60,44,'#c85a50');for(let i=0;i<5;i++){const h=14+h2(i,k&7)*24;ret(-28+i*12,-h,10,h,'#3a1a34');ret(-25+i*12,-h+5,3,4,'#ffe08a')}elipse(6,-102,9,9,'#fff4d0');
    poli([[-30,-138],[-4,-122],[-4,-6],[-30,0]],'#4a2630',E,4);elipse(-9,-64,3,3,'#ffd8a0');
    for(let i=0;i<5;i++){const f=mod(t*.5+rnd(i+k),1);g.globalAlpha=1-f;ret(-20+i*10+Math.sin(t*3+i)*5,-20-f*120,4,4,'#ffd8a0');g.globalAlpha=1}},
  mascote(t){const E='#090a18';
    for(const s of [-1,1]){g.save();g.scale(s,1);poli([[18,-150],[62,-236],[132,-266],[118,-214],[136,-200],[104,-166],[118,-146],[84,-124],[92,-102],[54,-104],[54,-80],[24,-100]],s<0?'#c9d0f0':'#2a2748',E,6);
      for(let i=0;i<5;i++)linha([[32,-140+i*10],[108-i*13,-240+i*38]],s<0?'#8791bc':'#4d4878',5);g.restore()}
    for(const s of [-1,1]){this.osso([[s*16,-66],[s*28,-36],[s*30,-10]]);poli([[s*30-19,0],[s*30+19,0],[s*30+15,-20],[s*30-13,-20]],'#1b1830',E,4)}
    poli([[-42,-62],[42,-62],[50,-150],[-50,-150]],'#1c1a2e',E,5);for(let i=0;i<4;i++)linha([[-18,-78-i*15],[18,-78-i*15]],'#dfe3f4',5);linha([[0,-70],[0,-140]],'#dfe3f4',7);
    for(const s of [-1,1]){poli([[s*50,-150],[s*22,-76],[s*20,-150]],'#332e52',E,3);for(let i=0;i<4;i++)elipse(s*(44-i*7),-144,3.5,3.5,'#c9d0f0');ret(s*30-10,-68,20,6,'#c9d0f0')}
    // braço que alcança o coração e punho erguido
    this.osso([[-44,-142],[-80,-112],[-60,-74]]);this.osso([[44,-142],[76,-150],[62,-116]]);
    luz(64,-106,46,46,'#ff2f4f',.9);g.save();g.translate(64,-108);g.scale(.62,.62);this.icones[0]();g.restore();
    for(const [dx,dy] of [[-12,10],[-2,14],[9,13]])linha([[62,-116],[64+dx,-106+dy]],'#eef0fa',5);
    for(let i=-1;i<2;i++)linha([[-60,-74],[-58+i*10,-58]],'#eef0fa',5);
    this.caveira(0,-190,48,6,'#35c4ff');
    for(let i=0;i<8;i++)poli([[-44+i*11,-222],[-40+i*12,-262-(i%2)*16-(i>2&&i<6?10:0)],[-26+i*11,-224]],'#ff2f4f',E,3.5);
    for(const s of [-1,1])linha([[s*42,-214],[s*58,-170],[s*52,-138]],'#ff2f4f',11);
    g.save();g.lineCap='round';for(const [c,lw] of [[E,15],['#f4f7ff',7]]){g.strokeStyle=c;g.lineWidth=lw;g.beginPath();g.ellipse(6,-288,40,11,.16,.4,5.6);g.stroke()}g.restore()},
  nObjetos:6,
  objeto(tp,t,v,k,lado){if(tp===0){g.scale(lado||1,1);poe(this.s.anjo,0,0,1.05);const f=mod(t*.7+rnd(k),1);elipse(-5,-146+f*44,2.5,4,'#8fdcff');luz(0,-210,44,30,'#cfe0ff',.2+v*.4)}
    else if(tp===1)this.alma(t,v,k);else if(tp===2)this.porta(t,v,k);else if(tp===3)this.violino(t,v,k);else if(tp===4){if(k%2)this.ampulheta(t,v,k);else this.alma(t,v,k+1)}
    else{poe(this.s.coluna);const y=-188-Math.sin(t*2+k)*9;luz(0,y,42,48,'#35c4ff',.45+v*.4);chama(0,y+16,26,34+v*14,t,k)}},
  // postes: velas dos que lembram
  poste(t,v,k){const E='#090a18',c=mod(k,2)?'#35c4ff':'#ff2f4f';ret(-12,-7,24,7,'#6b739e');ret(-12,-7,24,2,'#c9d0f0');ret(-7,-34,14,27,E);ret(-5,-32,10,25,'#e8e4f4');ret(-5,-32,4,12,'#fff');
    const h=12+v*9+Math.sin(t*11+k)*2;elipse(Math.sin(t*9+k),-36-h*.5,5,h*.65,c,E,0,1.5);elipse(Math.sin(t*9+k),-35-h*.35,2.5,h*.3,'#fff');luz(0,-42,26,30,c,.35+v*.45)},
  particula(x,y,d,vida,i,c,r){const z=(7+r*10)*vida+3;g.save();g.translate(x,y);g.rotate(d*6*(r-.5)*3+i);
    if(i%2){elipse(0,0,z*1.5,z*.55,i%4===1?'#fff':c[2],'#090a18',0,2);linha([[-z*1.7,0],[z*1.3,0]],c[0],1.5)}else estrela(0,0,z,'#fff',c[0],4,.3);g.restore()},
  frente(t,p,e,i){for(let k=0;k<11;k++){const f=mod(t*(.045+rnd(k)*.05)+rnd(k+9),1),x=(k%2?W-38:38)+(rnd(k+2)-.5)*56+Math.sin(t*1.4+k)*22,y=f*H*.95,z=7+rnd(k+4)*8;g.save();g.globalAlpha=Math.sin(f*3.14)*.7;g.translate(x,y);g.rotate(Math.sin(t*1.4+k)*.8);
    elipse(0,0,z*1.5,z*.45,'#eef2ff');linha([[-z*1.8,0],[z*1.3,0]],'#8d98c8',1.5);g.restore()}},
  // quem aperta: pé de esqueleto (esquerdo; o motor espelha para o direito) com aura de alma
  apertador(cor,a){return sprite(230,370,115,300,()=>{const E='#090a18',[c,esc_,cl]=cor,B='#e9ecf8',S='#a9b0cc';
    luz(0,-110,112,180,c,a?.7:.5);
    // canela: tíbia grossa do lado de dentro e fíbula fina por fora
    for(const [x0,x1,w] of [[10,7,27],[-19,-15,15]]){linha([[x0,84],[x1,-34]],E,w+9);linha([[x0,84],[x1,-34]],B,w);linha([[x0+w*.22,80],[x1+w*.22,-32]],S,3.5)}
    // contorno da alma em forma de pé: arco para dentro (+x), dedão grande e dedos descendo para fora
    const forma=()=>{g.beginPath();g.moveTo(-28,-22);g.bezierCurveTo(-52,-60,-64,-110,-62,-146);g.bezierCurveTo(-66,-176,-46,-186,-32,-184);g.bezierCurveTo(-24,-208,0,-212,6,-206);g.bezierCurveTo(8,-238,58,-240,60,-204);g.bezierCurveTo(68,-178,56,-158,44,-140);g.bezierCurveTo(20,-108,20,-76,32,-46);g.bezierCurveTo(36,-14,-18,-2,-28,-22);g.closePath()};
    g.save();g.globalAlpha=a?.5:.34;forma();g.fillStyle=c;g.fill();g.restore();
    forma();g.strokeStyle=E;g.lineWidth=7;g.stroke();forma();g.strokeStyle=cl;g.lineWidth=3;g.stroke();
    // calcanhar, tornozelo e ossinhos do tarso
    elipse(0,-34,27,23,B,E,0,4);elipse(7,-36,9,7,S);
    for(const [x,y,rx,ry] of [[-18,-64,14,12],[5,-66,15,13],[22,-74,11,12],[-27,-84,11,11],[-9,-86,11,11],[10,-89,12,11]])elipse(x,y,rx,ry,B,E,0,3.5);
    // cinco metatarsos e falanges curtas; o primeiro (dedão) é bem mais grosso
    const dedos=[[[15,-98],[31,-162],[33,-188],[34,-210],21],[[0,-96],[5,-158],[6,-177],[7,-192],12],[[-11,-93],[-15,-148],[-17,-166],[-18,-180],11],[[-22,-89],[-33,-137],[-36,-153],[-38,-166],10],[[-31,-82],[-48,-123],[-51,-139],[-53,-151],10]];
    for(const [p0,p1,p2,p3,w] of dedos){const p=[p0,p1,p2,p3].map(([x,y],i)=>[x,y+(a&&i>1?(i===3?9:4):0)]);
      for(let i=0;i<3;i++){const [x0,y0]=p[i],[x1,y1]=p[i+1];linha([[x0,y0],[x1,y1]],E,w+6);linha([[x0,y0],[x1,y1]],B,w-2);if(!i)linha([[x0+w*.18,y0],[x1+w*.18,y1]],S,2.5)}
      for(const i of [1,2])elipse(p[i][0],p[i][1],w*.52,w*.44,B,E,0,2.5);
      const [x,y]=p[3],r=w*.62+(a?2:0);elipse(x,y,r,r,B,E,0,3.5);elipse(x,y+1,r*.5,r*.46,c);luz(x,y,r*2.6,r*2.6,c,a?1:.7);elipse(x-2,y-3,2.5,2,'#fff')}
    // barra da calça rasgada com corrente presa por fora
    poli([[-46,84],[-43,22],[-30,34],[-18,14],[-4,32],[10,16],[24,34],[36,18],[44,28],[46,84]],'#1c1a2e',E,6);for(const x of [-26,2,28])linha([[x,80],[x*.95,46]],'#332e52',5);
    ret(-43,52,87,10,c);ret(-43,52,87,3,cl);
    for(let i=0;i<4;i++)elipse(-47-i*5,56+i*8,7,5,null,'#d4daf6',i*.9,3)},{grao:.12,vol:.3})}
};

/* ---------- padrão cheio: procissão de almas, catedral, órgão e portal de ossos ---------- */
(()=>{const {E,cx,li,gente,olhos,boca,portal,asas,lampadas}=KIT,C=['#35c4ff','#ff2f4f','#8ff7e4'],O='#eef0fa';
  const cranio=(x,y,r,c,a)=>{elipse(x,y+r*.6+(a?4:0),r*.6,r*.42,O,E,0,2.5);elipse(x,y,r,r*.9,O,E,0,3);for(const s of [-1,1]){elipse(x+s*r*.4,y+r*.05,r*.27,r*.3,E);elipse(x+s*r*.4,y+r*.05,r*.12,r*.12,c)}poli([[x,y+r*.3],[x-r*.12,y+r*.5],[x+r*.12,y+r*.5]],E)};
  Object.assign(TEMAS.alem,{atos:[['#ff3a3a',.55],['#2fe0c0',.5],['#ffb040',.5],['#a060ff',.45]],
  plateia:[
    // alma penada com auréola
    {w:90,h:130,d(a,c){luz(0,-60,50,60,C[c],.5);poli([[-24,-6],[-14,-16],[-5,-4],[5,-16],[14,-4],[24,-14],[25,-66],[14,-94],[-14,-94],[-25,-66]],'#dfe8ff',E,4);for(const s of [-1,1])li([[s*22,-56],[s*36,a?-88:-40]],'#dfe8ff',7);for(const s of [-1,1])elipse(s*9,-70,5,a?8:6,E);elipse(0,-54,5,a?7:3,E);elipse(0,-108,17,5,null,E,0,7);elipse(0,-108,17,5,null,'#ffe9a0',0,3)}},
    // esqueleto roqueiro
    {w:90,h:135,d(a,c){gente(a,{p:O,r:'#1c1a2e',c:'#2e2a48',t:'nada',b:y=>{for(let i=0;i<3;i++)linha([[-9,-36-i*8+y],[9,-36-i*8+y]],O,3)}});const y=a?-4:0;cranio(0,-78+y,20,C[c],a);for(let i=0;i<5;i++)poli([[-18+i*8,-90+y],[-16+i*8,-116+y-(i%2)*7],[-9+i*8,-92+y]],C[c],E,2.5)}},
    // viúva de véu com vela
    {w:90,h:130,d(a,c){gente(a,{p:'#dfe3f4',r:'#2a2650',s:1,t:'longo',k:'#14122a',m:(x,y,s)=>{if(s<0)return;cx(x,y-2,8,18,'#fff',2.5);elipse(x,y-27,4,8,C[c],E,0,1.5);luz(x,y-28,26,30,C[c],.9)},h:y=>{poli([[-24,-58+y],[-20,-98+y],[0,-110+y],[20,-98+y],[24,-58+y],[14,-80+y],[-14,-80+y]],'rgba(60,54,110,.75)',E,3)}})}},
    // lápide com velas e flores
    {w:100,h:110,fixo:1,d(a,c){g.beginPath();g.moveTo(-26,0);g.lineTo(-26,-54);g.arc(0,-54,26,Math.PI,0);g.lineTo(26,0);g.closePath();g.fillStyle='#6b739e';g.fill();g.strokeStyle=E;g.lineWidth=4;g.stroke();ret(-3,-68,6,34,'#c9d0f0');ret(-12,-58,24,6,'#c9d0f0');for(const [x,h] of [[-36,16],[36,22]]){cx(x,0,11,h,'#fff',2.5);elipse(x,-h-7-a*2,4,8+a*2,C[c],E,0,1.5);luz(x,-h-8,28,30,C[c],.8)}for(let i=0;i<4;i++)elipse(-16+i*11,-5,6,6,i%2?C[c]:'#fff',E,0,2)}},
    // corvo numa cruz
    {w:90,h:120,fixo:1,d(a,c){li([[0,0],[0,-70]],'#4b5288',10);li([[-22,-50],[22,-50]],'#4b5288',10);elipse(0,-84,16,13,'#1b1938',E,0,3);elipse(12,-96,9,9,'#1b1938',E,0,3);poli([[19,-98],[31,-94],[19,-91]],'#ffb040',E,2);elipse(14,-98,2.5,2.5,C[c]);if(a)poli([[-4,-88],[-34,-108],[-26,-84],[-12,-78]],'#2e2a58',E,3);else poli([[-6,-90],[-28,-76],[-6,-76]],'#2e2a58',E,3)}}],
  marcos:[
    // catedral com rosácea
    {w:260,h:420,luz:'#ff8a50',d(a,c){for(const s of [-1,1]){cx(s*84,0,62,250,'#3c4270',5);poli([[s*84-36,-250],[s*84+36,-250],[s*84,-350]],'#565d90',E,5);for(let k=0;k<4;k++){elipse(s*84,-60-k*48,8,16,a^k&1?'#ffb060':'#8a4a60',E,0,3)}}
      cx(0,0,120,220,'#4b5288',5);poli([[-66,-220],[66,-220],[0,-320]],'#626aa0',E,5);linha([[0,-318],[0,-372]],E,9);linha([[0,-318],[0,-372]],'#c9d0f0',4);linha([[-15,-352],[15,-352]],'#c9d0f0',5);
      elipse(0,-170,34,34,'#ffcf80',E,0,5);for(let i=0;i<8;i++){const q=i/8*TAU;elipse(Math.cos(q)*20,-170+Math.sin(q)*20,8,8,C[(i+a)%3],E,0,2)}
      g.beginPath();g.moveTo(-26,0);g.lineTo(-26,-70);g.arc(0,-70,26,Math.PI,0);g.lineTo(26,0);g.closePath();g.fillStyle=c?'#ff6a50':'#ffb060';g.fill();g.strokeStyle=E;g.lineWidth=5;g.stroke();linha([[0,0],[0,-94]],E,4)}},
    // órgão de tubos com caveira
    {w:280,h:380,luz:'#35c4ff',d(a){for(let i=-5;i<=5;i++){const h=300-Math.abs(i)*26+(i&1&&a?14:0);cx(i*22,-60,17,h-60,i%2?'#aab2d8':'#8a92bc',3.5);elipse(i*22,-h,9,4,'#e4e9ff',E,0,2.5);poli([[i*22-5,-92],[i*22+5,-92],[i*22,-112]],E)}cx(0,0,270,66,'#2e2a48',5);ret(-120,-50,240,16,'#eef0fa');for(let i=0;i<20;i++)if(i%7!==2)ret(-116+i*12,-50,6,9,E);cranio(0,-190,40,'#35c4ff',a);for(const s of [-1,1])chama(s*122,-64,26,40+a*14,a,s)}},
    // árvore seca com lanternas
    {w:270,h:400,luz:'#8ff7e4',d(a,c){const T1='#2a2650';li([[0,0],[-6,-110],[8,-200]],T1,30,8);for(const q of [[[4,-150],[60,-220],[112,-240]],[[0,-170],[-60,-240],[-112,-250]],[[8,-200],[40,-290],[84,-330]],[[6,-200],[-28,-300],[-70,-350]],[[60,-220],[74,-270]],[[-60,-240],[-90,-300]]])li(q,T1,11,7);for(const [x,y,i] of [[100,-238,0],[-104,-248,1],[70,-318,2],[-60,-338,0],[40,-208,1],[-44,-222,2]]){linha([[x,y],[x,y+34]],'#c9d0f0',2);luz(x,y+48,46,46,C[(i+c)%3],.7);elipse(x,y+48,12,16,C[(i+c)%3],E,0,3.5);elipse(x,y+48,5,8,'#fff')}}}],
  arco:{w:800,h:760,luz:'#ff2f4f',d(a){portal(640,s=>{for(let i=0;i<9;i++){elipse(0,-34-i*70,30,30,'#dfe3f4',E,0,6);elipse(s*-8,-40-i*70,9,9,'#fff')}cx(0,0,86,44,'#3c4270',6);li([[s*-28,-60],[s*-46,-330],[s*-20,-620]],'#aeb4d0',9,7);chama(0,-650,44,66+a*16,a,s)},
    ()=>{for(let i=-9;i<=9;i++){if(!i)continue;const y=Math.abs(i)**1.7*1.1-30;elipse(i*34,y,24,26,'#dfe3f4',E,0,6);poli([[i*34-10,y+20],[i*34+10,y+20],[i*34,y+58]],O,E,4)}for(const s of [-1,1]){g.save();g.translate(s*50,-20);g.scale(s,1);poli([[0,0],[70,-66],[150,-74],[124,-38],[146,-20],[96,0],[104,20],[40,22]],'#c9d0f0',E,6);g.restore()}cranio(0,-20,64,'#ff2f4f',a)})}},
  voadores:[
    {w:130,h:90,d(a,c){asas(a,1,'#eef2ff','#aeb8e6');g.beginPath();g.moveTo(0,20);g.bezierCurveTo(-28,2,-22,-22,-8,-18);g.bezierCurveTo(-3,-16,0,-12,0,-8);g.bezierCurveTo(0,-12,3,-16,8,-18);g.bezierCurveTo(22,-22,28,2,0,20);g.fillStyle=C[c];g.fill();g.strokeStyle=E;g.lineWidth=4;g.stroke()}},
    {w:130,h:80,d(a,c){poli([[-54,a?14:4],[-30,-4],[0,-22],[26,-20],[34,0],[24,18],[0,20],[-24,a?10:18]],'#dfe8ff',E,4);elipse(20,-6,4,6,E);elipse(30,-5,3,5,E);elipse(24,8,4,4,E);li([[8,8],[24,24]],'#dfe8ff',6);luz(0,0,60,36,C[c],.4)}},
    {w:140,h:90,modo:'sobe',d(a,c){asas(a,1.05,O,C[c]);cranio(0,0,20,C[c],a)}}]})})();
