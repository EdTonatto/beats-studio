/* ================= VENENO: pop anos 2000, estufa-laboratório Y2K, patas de sapo ================= */
TEMAS.veneno={
  nevoa:'#2a0f4a',nevoaMax:.72,amb:1,vinheta:.45,
  cores:[['#ff2e93','#7d0a45','#ffc2e0'],['#12d6e8','#055a70','#c4fbff']],destaque:'#b6ff2e',barra:'#9be81c',
  intro:['HANDLE','WITH CARE'],unidade:'DROPS',elogios:['FIZZY!','ELECTRIC!','SO Y2K!','WICKED!','OFF CHART!'],ouroTxt:['GOLDEN!','ELIXIR!','JACKPOT!'],
  // ícones: frasco e gota
  icones:[()=>{poli([[-11,-38],[11,-38],[11,-12],[36,26],[28,38],[-28,38],[-36,26],[-11,-12]],'#fff','#3a0220',4);poli([[-22,9],[22,9],[31,25],[25,32],[-25,32],[-31,25]],'#ff7ac0');elipse(-9,19,5,5,'#fff');elipse(10,24,3,3,'#fff');ret(-16,-42,32,8,'#fff')},
    ()=>{g.beginPath();g.moveTo(0,-42);g.bezierCurveTo(12,-20,32,0,32,14);g.arc(0,14,32,0,Math.PI);g.bezierCurveTo(-32,0,-12,-20,0,-42);g.closePath();g.fillStyle='#fff';g.fill();g.strokeStyle='#023844';g.lineWidth=4;g.stroke();elipse(-13,14,7,13,'#8ff2ff',null,.3);elipse(9,30,9,6,'#8ff2ff')}],
  texBotao:(u,v)=>{const d=Math.hypot(u+.35,v+.4);return (d<.28?.55:0)+(fbm((u+1)/2,(v+1)/2,8,8,2)-.5)*.5+(Math.hypot(u-.3,v-.25)<.13?.4:0)},
  // pista: vidro escuro com placas hexagonais; borda: tubo de vidro com líquido verde
  pistaPx(u,v,x,y){const a=borda(u);
    if(a>234&&a<278){if(a<240||a>272)return pal(['#2a2a3e','#6c6c92','#c8c8e4'],(v*64)%1<.5?.8:.3,x,y);
      const q=(a-240)/32,n=fbm(u,v,40,24,3),br=h2(x/6|0,y/6|0)>.93;const c=pal(['#1f6a0e','#3ea812','#7ee01c','#c8ff5a'],n*1.4-.25+(q<.3?.3:0)+(br?.5:0),x,y);return [c[0],c[1],c[2],br?220:120]}
    if(a>=278)return pal(['#0c0618','#180b2c','#24113c'],fbm(u,v,20,150,3),x,y);
    const[d,id]=pedras(u,v,7,22),n=fbm(u,v,20,60,3);
    if(d<.06)return rgb('#3b2464');return pal(['#0d0719','#140a26','#1d0f34','#281646'],n*.8+((id%7)/7-.5)*.45+(d<.14?.3:0),x,y)},
  pistaCor(rep){for(let i=0;i<22;i++)rep(i*TH/22,()=>{const x=50+rnd(i+1)*412,r=5+rnd(i)*12;g.globalAlpha=.28;elipse(x,0,r*1.8,r*.8,null,'#b48aff',0,2);elipse(x-r*.6,-r*.25,r*.4,r*.2,'#e6d4ff');g.globalAlpha=1})},
  // chão: ladrilho molhado de laboratório com poças que brilham
  chaoPx(u,v,x,y){const n=fbm(u,v,7,40,4),s=fbm(u,v,40,240,2);
    if(n>.66){const c=pal(['#163c1a','#225c16','#3c8a18'],(n-.66)*6+(s-.5),x,y);return [c[0],c[1],c[2],35]}
    if(n>.64)return rgb('#10261c');
    const cx=(u*16)%1,cy=(v*64)%1,t=(Math.floor(u*16)+Math.floor(v*64))&1;if(cx<.04||cy<.05)return rgb('#07040e');
    return pal(t?['#140c24','#1e1234','#2a1a48']:['#22143a','#30204e','#423066'],s*1.3-.15+(cx<.14||cy<.16?.2:0),x,y)},
  chaoCor(rep){for(let i=0;i<34;i++)rep(i*TH/34+rnd(i)*30,()=>{const x=20+rnd(i+2)*470;if(i%3===0){ret(x-2,-12,4,14,'#d8c8f0');elipse(x,-13,10,7,i%2?'#ff2e93':'#12d6e8','#12041c',0,2);ret(x-4,-16,3,3,'#fff')}else if(i%3===1)for(let k=0;k<3;k++)elipse(x+k*11-11,(k%2)*7,4-k%2,3,null,'#c8ff8a',0,2);else for(let k=0;k<5;k++)linha([[x,4],[x-14+k*7,-14-(k%2)*7]],k%2?'#1f7a4a':'#5ac83a',3)})},
  prepara(){this.ceuA=ceuDe(['#07031a','#12062e','#220a48','#3c1064','#64187a','#8c2478'],.05);this.ceuB=ceuDe(['#04121c','#082a34','#0c4448','#1c6a4a','#4a9a3a','#a8d840'],.06);
    this.n1=nuvens(130,5,.47,['#2c1458','#4a2078','#6e3098'],.85);
    this.cidade=pintura(1080,120,3,(u,v,i,j)=>{const x=i*3,y=(1-v)*120,b=x/36|0,h=24+h2(b,3)*70,l=x%36;if(y>h||l>31)return (y<14)?rgb('#12072a'):undefined;
      if((i%4)<2&&(j%4)<2&&h2(i>>2,(j>>2)+9)>.72&&y<h-6)return rgb(['#ff7ac0','#7ff0ff','#d8ff7a'][mod(b,3)]);return rgb(b%2?'#1a0b38':'#231048')});
    const S=this.s={};
    S.cabeca=[0,1].map(m=>sprite(120,110,60,70,()=>{const E='#14061c';for(const s of [-1,1]){g.save();g.scale(1,s);g.rotate(-.12-(m?.06:.4));
          g.beginPath();g.moveTo(-34,0);g.bezierCurveTo(-20,-52,36,-48,52,-4);g.closePath();g.fillStyle='#d81e6e';g.fill();g.strokeStyle=E;g.lineWidth=4;g.stroke();
          for(const [x,y,r] of [[-6,-28,6],[18,-24,5],[-20,-14,4],[32,-12,4]])elipse(x,y,r,r*.8,'#ffd0e8');for(let i=0;i<6;i++)poli([[-18+i*12,-4],[-12+i*12,9],[-7+i*12,-4]],'#fff',E,1.5);g.restore()}
        elipse(-34,0,11,11,'#3fa02a',E)}));
    S.frasco=sprite(120,190,60,186,()=>{const E='#0e0620';elipse(0,-4,52,9,'#14082a',E);
      ret(-17,-176,34,62,E);ret(-13,-174,26,62,'#8fb8e8');elipse(0,-64,58,58,E);elipse(0,-64,54,54,'#6c8ccc');ret(-22,-184,44,12,E);ret(-19,-182,38,8,'#d8b078')});
    S.placa=sprite(130,150,65,146,()=>{const E='#14061c';ret(-5,-70,10,70,E);ret(-3,-70,6,70,'#8a8ab0');poli([[-58,-132],[58,-132],[58,-66],[-58,-66]],'#ffd21a',E,5);for(let i=0;i<9;i++)poli([[-56+i*13,-68],[-49+i*13,-68],[-43+i*13,-78],[-50+i*13,-78]],E);
      texto('DO NOT',0,-124,2,'#14061c');texto('SIP',0,-100,3,'#ff2e93')});},
  ceu(t,p,e,i,go,v){g.drawImage(this.ceuA,0,0);g.globalAlpha=i*.85;g.drawImage(this.ceuB,0,0);g.globalAlpha=1;const sx=-v*34;
    for(let k=0;k<60;k++){const b=.5+.5*Math.sin(t*2+k*7),x=mod(rnd(k)*W+sx*.2,W),y=rnd(k+31)*(HOR-90);if(k%9===0)brilho(x,y,3+b*6,'#e8d8ff');else ret(x,y,2,2,b>.5?'#fff':'#8a6ac0')}
    // lua em forma de anel cromado
    const mx=424+sx*.4,my=92+i*16;luz(mx,my,150,150,'#ff6ac8',.35+p.v*.25*e);const r=40+p.v*3*e;elipse(mx,my,r,r,'#ffe4f6');elipse(mx+14,my-10,r*.82,r*.82,'#4a1668');
    g.globalAlpha=.8;rola(this.n1,t*7+sx*.6,96);g.globalAlpha=1;rola(this.cidade,sx,HOR-108);
    // holofotes
    soma(.12+p.v*.14*e,()=>{for(const [x,f,c] of [[60,0,'#12d6e8'],[W-60,2.1,'#ff2e93'],[W/2,4,'#b6ff2e']]){const a=-Math.PI/2+Math.sin(t*.7+f)*.55;poli([[x+sx,HOR],[x+sx+Math.cos(a-.07)*360,HOR+Math.sin(a-.07)*360],[x+sx+Math.cos(a+.07)*360,HOR+Math.sin(a+.07)*360]],c)}});
    // armação de estufa
    for(let k=-4;k<=4;k++){const x=W/2+k*84+sx*.8;linha([[x,HOR],[x,150],[W/2+k*40+sx*.8,40]],'#0b0418',7);linha([[x-2,HOR],[x-2,150],[W/2+k*40+sx*.8-2,40]],'#7a5ab0',2)}
    for(const y of [150,222]){ret(0,y,W,6,'#0b0418');ret(0,y,W,2,'#7a5ab0')}
    for(let k=0;k<22;k++){const f=mod(t*(.05+rnd(k)*.07)+rnd(k+5),1),x=mod(rnd(k+2)*W+Math.sin(t*1.3+k)*14+sx,W),y=HOR-f*230,q=3+rnd(k+8)*8;g.globalAlpha=(1-f)*.75;elipse(x,y,q,q,null,['#b6ff2e','#ff7ac0','#7ff0ff'][k%3],0,2);ret(x-q*.4,y-q*.5,2,2,'#fff');g.globalAlpha=1}
    if(go<1.2)for(let k=0;k<6;k++){const q=clamp(go/1.2*1.3-k*.05);if(q<=0||q>=1)continue;g.globalAlpha=1-q;estrela([60,140,230,330,420,490][k],70+rnd(k+Math.floor(t/9))*150,6+q*34,['#ffd84a','#fff','#b6ff2e'][k%3],null,4,.22,q);g.globalAlpha=1}},
  neblina(t,p,e,i){const q=g.createLinearGradient(0,HOR-16,0,HOR+66);q.addColorStop(0,'rgba(140,230,60,0)');q.addColorStop(.28,`rgba(${mix(190,150,i)|0},${mix(80,230,i)|0},${mix(220,90,i)|0},${.55+p.v*.15*e})`);q.addColorStop(1,'rgba(70,30,120,0)');g.fillStyle=q;g.fillRect(-12,HOR-16,W+24,82)},
  mascote(t){this.sapo(t,.6,0)},
  nObjetos:6,
  planta(t,v,k){const E='#14061c',s=Math.sin(t*2+k)*8,hx=s,hy=-128-v*12;
    for(const l of [-1,1]){g.beginPath();g.moveTo(0,-4);g.quadraticCurveTo(l*34,-62-v*6,l*66,-26);g.quadraticCurveTo(l*30,-20,0,-4);g.fillStyle=l<0?'#2c8a3a':'#48b032';g.fill();g.strokeStyle=E;g.lineWidth=3;g.stroke();linha([[0,-5],[l*40,-34]],'#a4f53a',2)}
    linha([[0,0],[-s*1.6,-60],[hx-30,hy+6]],E,16);linha([[0,0],[-s*1.6,-60],[hx-30,hy+6]],'#3fa02a',10);poe(this.s.cabeca[v>.45?1:0],hx,hy,1,Math.sin(t*1.4+k)*.12);
    poli([[-24,0],[24,0],[30,-26],[-30,-26]],'#6a3a9c',E);ret(-33,-32,66,9,'#9a62d0');ret(-33,-24,66,3,E)},
  frasco(t,v,k){const c=[['#ff2e93','#ffc2e0'],['#12d6e8','#c4fbff'],['#8ee01c','#e4ffb0']][mod(k,3)],E='#0e0620';poe(this.s.frasco);
    luz(0,-64,90,90,c[0],.25+v*.35);const onda=Math.sin(t*5+k)*5;
    g.save();g.beginPath();g.arc(0,-64,49,0,TAU);g.clip();poli([[-52,-70+onda],[-18,-76-onda],[18,-66+onda],[52,-74-onda],[52,-10],[-52,-10]],c[0]);linha([[-52,-70+onda],[-18,-76-onda],[18,-66+onda],[52,-74-onda]],c[1],5);
      for(let i=0;i<7;i++){const f=mod(t*.8+rnd(i+k),1);elipse(-34+i*11+Math.sin(t*3+i)*3,-18-f*52,3+i%3,3+i%3,c[1])}g.restore();
    elipse(-30,-84,9,22,'rgba(255,255,255,.55)',null,.55);ret(-9,-168,5,50,'rgba(255,255,255,.5)');
    for(let i=0;i<4;i++){const f=mod(t*.7+i/4,1),r=4+f*9;g.globalAlpha=1-f;elipse(Math.sin(f*6+i+k)*16,-188-f*62-v*6,r,r,c[0],E,0,2);ret(Math.sin(f*6+i+k)*16-r*.4,-188-f*62-v*6-r*.5,3,3,'#fff');g.globalAlpha=1}},
  sapo(t,v,k){const E='#14061c',c=['#8ee01c','#ff7a1f','#2f9bff','#ffd21a'][mod(k,4)],esc_=['#2c6a08','#8a3200','#0a3a8a','#8a6000'][mod(k,4)],q=v*14,b=Math.floor(t*M.bpm/60+k)%2?1:-1,x=b*v*9;
    elipse(0,0,52,8,'rgba(0,0,0,.45)');
    for(const s of [-1,1]){membro([[s*18+x,-46-q],[s*(46+q*.3),-34],[s*24,-5]],c,13);for(let i=-1;i<2;i++)elipse(s*(30+i*9),-3,5,4,c,E,0,2)}
    elipse(x,-70-q,34,40,c,E,0,4);elipse(x,-60-q,21,26,'#fff3c8');
    for(const s of [-1,1]){const h=s===b?1:.25;membro([[x+s*28,-84-q],[x+s*52,-78-q-h*20],[x+s*50,-92-q-h*48]],c,10);for(let i=-1;i<2;i++)elipse(x+s*50+i*8,-100-q-h*48-(i?0:4),5,5,c,E,0,2)}
    elipse(x,-118-q,40,27,c,E,0,4);for(const [px,py,r] of [[-24,-112,5],[22,-106,4],[0,-134,5],[-20,-76,6],[24,-66,5]])elipse(x+px,py-q,r,r*.8,esc_);
    for(const s of [-1,1]){elipse(x+s*21,-141-q,14,15,c,E,0,3);elipse(x+s*21,-142-q,9,10,'#fff');elipse(x+s*21+b*2,-141-q,4,6,E);ret(x+s*21-3,-147-q,3,3,'#fff')}
    if(k%2){linha([[x-30,-142-q],[x-24,-168-q],[x+24,-168-q],[x+30,-142-q]],'#d8d8f0',6);for(const s of [-1,1]){elipse(x+s*37,-132-q,9,15,'#ff2e93',E)}}
    linha([[x-20,-114-q],[x,-104-q+v*4],[x+20,-114-q]],E,4);if(v>.5)elipse(x,-108-q,9,6,'#d81e6e',E,0,2)},
  cogumelos(t,v,k){const E='#14061c',b=Math.floor(t*M.bpm/60+k)%2?1:-1;
    [[-36,.62,'#12d6e8'],[34,.75,'#b06aff'],[0,1,'#ff2e93']].forEach(([x,z,c],i)=>{g.save();g.translate(x,0);g.scale(z*(1+v*.08),z*(1-v*.1));g.rotate((i%2?-b:b)*v*.14);
      poli([[-14,0],[14,0],[10,-74],[-10,-74]],'#f4e8ff',E);luz(0,-92,70,44,c,.3+v*.3);g.beginPath();g.moveTo(-48,-72);g.bezierCurveTo(-46,-142,46,-142,48,-72);g.closePath();g.fillStyle=c;g.fill();g.strokeStyle=E;g.lineWidth=4;g.stroke();
      for(const [a,y,r] of [[-24,-94,8],[4,-112,10],[28,-88,6]])elipse(a,y,r,r*.75,'#fff');for(const s of [-1,1])elipse(s*5,-48,3,4,E);linha([[-5,-36],[0,-32],[5,-36]],E,2.5);g.restore()})},
  cobra(t,v,k){const E='#14061c',pts=[];for(let i=0;i<=16;i++){const f=i/16;pts.push([Math.sin(f*7+t*3+k)*(26-f*10),-8-f*118-v*8*f])}
    elipse(0,-12,46,15,'#7a32c0',E,0,4);elipse(0,-24,34,12,'#9a52e0',E,0,4);linha(pts,E,27);linha(pts,'#9a52e0',20);for(let i=2;i<16;i+=2)elipse(pts[i][0],pts[i][1],6,5,'#ffd21a');
    const [x,y]=pts[16];elipse(x,y-8,24,19,'#9a52e0',E,0,4);for(const s of [-1,1]){elipse(x+s*9,y-13,6,7,'#b6ff2e',E,0,2);ret(x+s*9-1,y-18,3,10,E)}if(v>.3)linha([[x,y+8],[x,y+22],[x-6,y+29]],'#ff2e93',4),linha([[x,y+22],[x+6,y+29]],'#ff2e93',4)},
  objeto(tp,t,v,k,lado){if(tp===0){const z=.95+rnd(k)*.3;g.scale(z*(lado||1),z);this.planta(t,v,k)}else if(tp===1)this.frasco(t,v,k);else if(tp===2)this.sapo(t,v,k);
    else if(tp===3)this.cogumelos(t,v,k);else if(tp===4){if(k%2)this.cobra(t,v,k);else this.sapo(t,v,k+1)}else{g.rotate(Math.sin(t*2+k)*.04);poe(this.s.placa);elipse(-48,-138,7,7,v>.4?'#ff2e93':'#5a1438','#14061c');if(v>.4)luz(-48,-138,30,30,'#ff2e93',v)}},
  // postes: tubos de ensaio
  poste(t,v,k){const c=['#ff2e93','#b6ff2e','#12d6e8'][mod(k,3)],E='#14061c';ret(-9,-6,18,6,E);linha([[0,-8],[0,-50]],E,16);linha([[0,-8],[0,-50]],'#8aa0d8',10);linha([[0,-9],[0,-28-v*14]],c,10);ret(-3,-48,3,30,'rgba(255,255,255,.6)');ret(-8,-59,16,6,'#d8b078');luz(0,-30,24,34,c,.2+v*.5)},
  particula(x,y,d,vida,i,c,r){const z=(6+r*9)*vida+3;if(i%2){elipse(x,y,z*.8,z*.8,c[0],'#14061c',0,2);ret(x-z*.4,y-z*.5,3,3,'#fff')}else{elipse(x,y,z,z,null,'#b6ff2e',0,3);ret(x-z*.4,y-z*.4,3,3,'#fff')}},
  frente(t,p,e,i){for(let k=0;k<10;k++){const f=mod(t*(.05+rnd(k)*.05)+rnd(k+9),1),x=(k%2?W-34:34)+(rnd(k+2)-.5)*50+Math.sin(t+k)*12,y=H-f*H*.75,r=5+rnd(k+4)*9;g.globalAlpha=Math.sin(f*3.14)*.6;elipse(x,y,r,r,null,['#b6ff2e','#ff7ac0','#7ff0ff'][k%3],0,2);ret(x-r*.45,y-r*.5,3,3,'#fff');g.globalAlpha=1}},
  // quem aperta: pata de sapo venenoso
  apertador(cor,a){return sprite(230,370,115,300,()=>{const E='#14061c',[c,esc_,cl]=cor;
    poli([[-40,84],[-33,-20],[-44,-70],[-30,-100],[30,-100],[46,-66],[34,-20],[42,84]],c,E,6);
    for(const [x,y,rx,ry] of [[-14,44,13,19],[18,6,10,14],[-6,-24,8,9],[20,62,9,12],[-22,0,6,8]])elipse(x,y,rx,ry,esc_,E,.3,2);linha([[-26,72],[-23,0],[-32,-60]],cl,6);
    // dedos com pontas redondas
    const dedos=[[[-30,-80],[-62,-112],[-78,-142]],[[-14,-92],[-30,-148],[-34,-194]],[[10,-92],[18,-156],[20,-206]],[[30,-80],[58,-126],[68,-166]]];
    for(const [p0,p1,p2] of dedos){const q=[p0,p1,[p2[0],p2[1]+(a?9:0)]];linha(q,E,30);linha(q,c,21);linha(q.map(([x,y])=>[x-4,y]),cl,4)}
    dedos.forEach(([, ,p])=>{const x=p[0],y=p[1]+(a?9:0),rx=a?24:19,ry=a?17:20;elipse(x,y,rx,ry,c,E,0,5);elipse(x,y+3,rx*.6,ry*.55,esc_);elipse(x-rx*.35,y-ry*.4,6,4,'#fff',null,-.5)});
    elipse(0,-78,40,32,c);elipse(-6,-84,17,13,esc_,E,.4,2);elipse(18,-62,8,7,esc_,E,0,2);elipse(-22,-88,8,5,cl,null,-.6);
    // pulseira cromada
    poli([[-37,4],[38,4],[37,30],[-37,30]],'#c8c8e4',E,4);ret(-35,7,70,5,'#fff');ret(-35,24,70,4,'#6c6c92');estrela(0,17,13,'#ffffff',E,4,.34)},{grao:.1,vol:.32})}
};
