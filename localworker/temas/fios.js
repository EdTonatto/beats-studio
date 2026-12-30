/* ================= FIOS: teatro cinza de marionetes; nos momentos dourados os fios arrebentam e a cor volta ================= */
TEMAS.fios={
  nevoa:'#242a33',nevoaMax:.74,amb:1,vinheta:.55,
  cores:[['#ff4438','#7d0f12','#ffc9bd'],['#2fd6d0','#065a66','#d2fffb']],destaque:'#ff9a6b',barra:'#aab4c2',
  intro:['BREAK THE','STRINGS'],unidade:'THREADS',elogios:['FEEL IT!','AWAKE!','UNBOUND!','BE YOU!','ALIVE!'],ouroTxt:['SNAPPED!','UNTIED!','YOU AGAIN!'],
  // ícones: máscara lisa e coração trincado
  icones:[()=>{const E='#1a1016';poli([[-30,-32],[0,-40],[30,-32],[27,6],[13,32],[0,39],[-13,32],[-27,6]],'#f4efe8',E,4);
      for(const s of [-1,1]){poli([[s*7,-10],[s*22,-15],[s*20,-3],[s*10,-1]],E);linha([[s*15,0],[s*15,10]],'#7d8796',3)}
      linha([[-11,20],[11,20]],E,4);linha([[9,-37],[3,-22],[11,-14],[6,-6]],'#8a7f86',2.5)},
    ()=>{g.beginPath();g.moveTo(0,36);g.bezierCurveTo(-50,4,-40,-40,-14,-32);g.bezierCurveTo(-6,-29,-1,-22,0,-16);g.bezierCurveTo(1,-22,6,-29,14,-32);g.bezierCurveTo(40,-40,50,4,0,36);g.closePath();g.fillStyle='#fff';g.fill();g.strokeStyle='#032b30';g.lineWidth=4;g.stroke();
      linha([[2,-18],[-9,-4],[6,6],[-5,18],[1,32]],'#067a80',5)}],
  texBotao:(u,v)=>(fbm((u+1)/2,(v+1)/2,3,18,3)-.5)*.9+(Math.abs(u-v*.3)<.035?.4:0),
  // pista: tábuas de palco escuras com pregos; borda: cordão de latão escurecido
  pistaPx(u,v,x,y){const a=borda(u);
    if(a>236&&a<276){if(a<241||a>271)return pal(['#14161c','#3c414d','#7b8291','#c3c9d4'],(v*96)%1<.5?.75:.35,x,y);
      const torce=((v*120+(a-240)/30)%1);if(Math.abs(a-256)<9)return torce<.5?pal(['#4a3f36','#8d7a62','#c9b492'],torce*1.8,x,y).concat(90):[46,38,34,40];
      return pal(['#0b0c10','#15171d','#22252d'],fbm(u,v,30,80,3),x,y)}
    if(a>=276)return pal(['#08090c','#101217','#1a1d24'],fbm(u,v,20,150,3),x,y);
    const tabua=Math.floor(u*8),ju=Math.abs((u*8)%1),corte=(v*24+h2(tabua,3))%1;
    if(ju<.035||ju>.965||corte<.01)return [5,4,7,0];
    if(Math.abs(corte-.05)<.012&&Math.abs(ju-.5)>.3&&Math.abs(ju-.5)<.38)return [110,112,124,30];
    const n=fbm(u,v,40,44,4)*.8+h2(tabua,Math.floor(v*24+h2(tabua,3)))*.3;
    return pal(['#08070b','#100d12','#1a151a','#272027'],n*1.25-.25,x,y)},
  // chão: xadrez gasto de salão, cinza, com rachaduras; algumas deixam escapar cor
  chaoPx(u,v,x,y){const cu=14,cv=112,c=(Math.floor(u*cu)+Math.floor(v*cv))&1;const [d,id]=pedras(u,v,6,40),n=fbm(u,v,30,200,3);
    if(d<.03&&fbm(u,v,4,22,3)>.5){const q=h2(id,9);if(q>.78)return [255,96,70,230];if(q<.2)return [60,220,214,230];return [12,13,18,0]}
    return pal(c?['#343a45','#48505d','#5d6674','#757f8d']:['#14171e','#1d212a','#282d38','#353b47'],n*1.6-.35,x,y)},
  chaoCor(rep){for(let i=0;i<34;i++)rep(i*TH/34+rnd(i)*40,()=>{const x=20+rnd(i+4)*470,pts=[[x,0]];let px=x,py=0;
    for(let k=0;k<6;k++){px+=(rnd(i*11+k)-.5)*40;py+=8+rnd(i*5+k)*10;pts.push([px,py])}linha(pts,'#b9c0cc',1.5);elipse(px,py,4,4,null,'#b9c0cc',0,1.5)})},
  prepara(){this.ceuA=ceuDe(['#0b0d12','#181c25','#2a303c','#444c5a','#6b7482','#9aa1ab'],.14);this.ceuB=ceuDe(['#0d0608','#24090f','#481016','#7a2420','#bc5236','#eea26a'],.14);
    this.n1=nuvens(150,6,.44,['#1b1f29','#333a47','#596171'],.9);this.n2=nuvens(90,8,.46,['#3a414e','#656e7d','#9aa2ae'],.9);
    // fileira de casas todas iguais
    this.casas=pintura(1080,130,3,(u,v,i,j)=>{const q=(u*18)%1,y=1-v,teto=.62-Math.abs(q-.5)*.55;
      if(q>.1&&q<.9&&y<Math.max(teto,0)&&y<.62){if(y<.28&&y>.14&&((q>.24&&q<.4)||(q>.6&&q<.76)))return rgb('#8d93a0');return pal(['#10121a','#1a1e28','#272c38'],y*1.3+(fbm(u,v,120,12,2)-.5),i,j)}});
    const S=this.s={},E='#0a0a0f';
    // palco: cortinas rasgadas e arco
    S.arco=sprite(560,330,280,320,()=>{for(const s of [-1,1]){const p=[[s*272,0],[s*276,-300],[s*120,-300],[s*168,-268],[s*196,-210],[s*206,-140],[s*190,-70],[s*214,-48],[s*196,-30],[s*222,-4]];
        poli(p,'#34161d',E,5);for(let k=0;k<4;k++)linha([[s*(256-k*22),-292],[s*(250-k*14),-150],[s*(258-k*16),-8]],k%2?'#5a2630':'#1d0b10',8);
        linha([[s*206,-140],[s*272,-122]],'#8d7a62',9)}
      poli([[-280,-318],[280,-318],[280,-286],[-280,-286]],'#2a2d37',E,5);for(let i=0;i<14;i++){const x=-260+i*40;poli([[x-20,-288],[x,-262],[x+20,-288]],'#46202a',E,3)}
      for(let i=0;i<20;i++)elipse(-266+i*28,-302,4,4,'#8d7a62',E,0,2)},{grao:.3,vol:.3});
    // moldura do retrato "perfeito"
    S.retrato=sprite(130,190,65,186,()=>{linha([[-26,0],[0,-70],[26,0]],E,11);linha([[-26,0],[0,-70],[26,0]],'#5a4a3c',5);
      elipse(0,-112,50,66,'#8d7a62',E,0,5);elipse(0,-112,39,54,'#2b303c',E,0,4);for(let i=0;i<12;i++){const a=i/12*TAU;elipse(Math.cos(a)*45,-112+Math.sin(a)*60,4,4,'#c9b492',E,0,2)}
      elipse(0,-112,22,29,'#e8e4de',E,0,3);for(const s of [-1,1])linha([[s*14,-119],[s*9,-123],[s*4,-119]],E,3);g.beginPath();g.arc(0,-108,13,.3,Math.PI-.3);g.strokeStyle=E;g.lineWidth=3;g.stroke();
      linha([[12,-138],[4,-122],[14,-112],[6,-96],[11,-86]],'#3a3f4c',2.5)},{grao:.2,vol:.35});},
  // mãos do mestre dos fios: cruzeta de madeira no céu
  mestre(t,p,e,go,sx){const E='#08080d',cx=W/2+sx*.5,bal=Math.sin(t*M.bpm/60*Math.PI/2)*.07,solto=go<1.5,y=78+p.v*6*e;
    g.save();g.translate(cx,y);g.rotate(bal);
    for(const [x,len,k] of [[-118,176,0],[-62,206,1],[0,150,2],[62,206,3],[118,176,4]]){const fim=solto?len*(.22+.1*rnd(k))+Math.sin(t*9+k)*5:len,curva_=solto?Math.sin(t*7+k*2)*16:0;
      linha([[x,8],[x+curva_,8+fim]],solto?'#ffd84a':'#c6ccd8',solto?2.5:1.5);if(solto)brilho(x+curva_,8+fim,5,'#fff3a6')}
    for(const [w,h] of [[260,15],[15,70]]){ret(-w/2-3,-h/2-3,w+6,h+6,E);ret(-w/2,-h/2,w,h,'#3b2d28');ret(-w/2,-h/2,w,3,'#7a6150')}
    for(const s of [-1,1]){g.save();g.scale(s,1);poli([[96,-92],[150,-92],[128,-36],[94,-34]],'#101218',E,5);
      elipse(100,-22,30,24,'#4a5060',E,0,4);for(let i=0;i<4;i++){const x=78+i*15;linha([[x,-22],[x-6,12+(i%2)*8]],E,15);linha([[x,-22],[x-6,12+(i%2)*8]],'#5a6172',9)}g.restore()}
    g.restore()},
  ceu(t,p,e,i,go,v){const sx=-v*34,cor=Math.max(i*.6,go<2?1-go/2:0);g.drawImage(this.ceuA,0,0);g.globalAlpha=clamp(cor);g.drawImage(this.ceuB,0,0);g.globalAlpha=1;
    g.globalAlpha=.8;rola(this.n1,t*5+sx*.5,0);g.globalAlpha=1;
    luz(W/2+sx*.5,170,200,150,go<1.5?'#ffd070':i>.5?'#ff8a60':'#dfe6f2',.25+p.v*.2*e);
    this.mestre(t,p,e,go,sx);
    rola(this.n2,-t*8+sx,HOR-130);rola(this.casas,sx*.8,HOR-112);
    for(let k=0;k<18;k++){const f=mod(t*(.03+rnd(k)*.04)+rnd(k+7),1),x=mod(rnd(k+3)*W+sx*.4+Math.sin(t+k)*14,W);ret(x,f*HOR,3,3,'rgba(220,225,235,.5)')}
    poe(this.s.arco,W/2+sx*.35,HOR+14,1);
    if(go<1.2)for(let k=0;k<8;k++){const q=clamp(go/1.2*1.3-k*.04);if(q<=0||q>=1)continue;g.globalAlpha=1-q;estrela(80+k*55,90+rnd(k+Math.floor(t/9))*150,6+q*30,['#ff4438','#ffd84a','#2fd6d0'][k%3],null,4,.22,q);g.globalAlpha=1}},
  neblina(t,p,e,i){const q=g.createLinearGradient(0,HOR-20,0,HOR+70);q.addColorStop(0,'rgba(150,160,178,0)');q.addColorStop(.3,`rgba(${mix(150,196,i)|0},${mix(160,110,i)|0},${mix(178,104,i)|0},${.52+p.v*.15*e})`);q.addColorStop(1,'rgba(36,42,51,0)');g.fillStyle=q;g.fillRect(-12,HOR-20,W+24,90)},
  // cabeça de boneco de madeira; livre: 0 cinza, 1 com cor
  cabeca(x,y,r,livre,boca){const E='#0a0a0f',P=livre?'#e8b47c':'#a9adb5',S=livre?'#b67648':'#747984';
    elipse(x,y,r*.9,r,P,E,0,4);poli([[x-r*.86,y-r*.28],[x-r*.6,y-r*.95],[x,y-r*1.12],[x+r*.66,y-r*.9],[x+r*.88,y-r*.22],[x+r*.3,y-r*.55],[x-r*.2,y-r*.4]],livre?'#7a2f24':'#454a56',E,3);
    for(const s of [-1,1]){elipse(x+s*r*.36,y+r*.04,r*.19,livre?r*.21:r*.1,'#fff',E,0,2.5);elipse(x+s*r*.36,y+r*.06,r*.1,r*.1,livre?'#0f8f96':'#30343d');
      linha([[x+s*r*.16,y-r*.22],[x+s*r*.56,y-r*(livre?.3:.14)]],E,3);elipse(x+s*r*.58,y+r*.36,r*.13,r*.08,S)}
    if(livre){elipse(x,y+r*.56,r*.24,r*.12+boca,'#3a0d12',E,0,2.5)}else linha([[x-r*.22,y+r*.58],[x+r*.22,y+r*.58]],E,3);
    linha([[x-r*.3,y+r*.45],[x-r*.3,y+r*.9]],S,2);linha([[x+r*.3,y+r*.45],[x+r*.3,y+r*.9]],S,2)},
  peca(pts,cor,lw=12){linha(pts,'#0a0a0f',lw+6);linha(pts,cor,lw);for(const [x,y] of pts)elipse(x,y,lw*.55,lw*.55,cor,'#0a0a0f',0,2.5)},
  // marionete dançando em pé; presa (cinza, com fios nas mãos) ou solta (colorida)
  boneco(t,v,k,go){const E='#0a0a0f',livre=go<1.8||mod(k,4)===0,b=Math.floor(t*M.bpm/60+k)%2?1:-1,x=b*v*7,q=v*9;
    const P=livre?'#e8b47c':'#a9adb5',roupa=livre?(mod(k,2)?'#2fd6d0':'#ff4438'):'#555b69';
    const maos=[[x-48,-100-(b>0?48:0)+q],[x+48,-100-(b<0?48:0)+q]];
    for(const s of [-1,1])this.peca([[x+s*13,-62+q*.4],[s*(20+q),-33],[s*19,-7]],P,10),poli([[s*19-14,0],[s*19+14,0],[s*19+10,-12],[s*19-9,-12]],'#1d1a22',E,3);
    poli([[x-24,-60+q*.5],[x+24,-60+q*.5],[x+29,-112+q],[x-29,-112+q]],roupa,E,4);linha([[x,-108+q],[x,-68+q]],'#0a0a0f',2.5);for(let i=0;i<3;i++)elipse(x+7,-100+i*13+q,3,3,'#f0e8da',E,0,1.5);
    [-1,1].forEach((s,n)=>{const [mx,my]=maos[n];this.peca([[x+s*27,-106+q],[x+s*46,-86+q-(b===s?0:14)],[mx,my]],P,9);
      if(!livre){linha([[mx,my],[mx+s*8,-320]],'#c6ccd8',1.5)}else linha([[mx,my],[mx+s*10+Math.sin(t*6+k)*6,my+34]],'#ffd84a',2)});
    this.cabeca(x,-140+q*1.5,27,livre,v*5);
    if(livre)luz(x,-90,70,90,roupa,.25+v*.3)},
  mascaras(t,v,k){const E='#0a0a0f';for(const [dx,dy,r,c,a] of [[-30,-24,23,'#8d929d',-.3],[28,-22,21,'#a9adb5',.35],[2,-56,26,'#e8e4de',Math.sin(t*2+k)*.1]]){g.save();g.translate(dx,dy-(dx===2?v*8:0));g.rotate(a);
      elipse(0,0,r*.82,r,c,E,0,4);for(const s of [-1,1])elipse(s*r*.3,-r*.14,r*.16,r*.1,E);linha([[-r*.26,r*.42],[r*.26,r*.42]],E,3);linha([[r*.1,-r*.9],[0,-r*.45],[r*.14,-r*.25]],'#4a505c',2);g.restore()}},
  metronomo(t,v,k){const E='#0a0a0f',a=Math.sin(t*M.bpm/60*Math.PI+k)*.5;poli([[-46,0],[46,0],[22,-150],[-22,-150]],'#4a352c',E,5);poli([[-30,-16],[30,-16],[14,-134],[-14,-134]],'#241a18',E,3);
    for(let i=0;i<6;i++)ret(-8,-124+i*17,16,2,'#8d7a62');g.save();g.translate(0,-22);g.rotate(a);linha([[0,0],[0,-150]],E,8);linha([[0,0],[0,-150]],'#c3c9d4',3);poli([[-13,-102],[13,-102],[9,-80],[-9,-80]],'#ff4438',E,3);g.restore();elipse(0,-22,7,7,'#c3c9d4',E,0,3);luz(0,-100,50,70,'#ff4438',v*.35)},
  holofote(t,v,k){const E='#0a0a0f',c=mod(k,2)?'#2fd6d0':'#ff4438';linha([[-30,0],[0,-120],[30,0]],E,10);linha([[-30,0],[0,-120],[30,0]],'#5d6472',4);linha([[0,0],[0,-130]],'#5d6472',6);
    g.save();g.translate(0,-140);g.rotate(Math.sin(t*1.3+k)*.35);soma(.16+v*.22,()=>poli([[-10,6],[10,6],[64,132],[-64,132]],c));poli([[-24,-22],[24,-22],[30,12],[-30,12]],'#2b303c',E,5);elipse(0,12,28,9,'#fff6e0',E,0,3);ret(-18,-15,36,4,'#8d93a0');g.restore();luz(0,-128,46,40,c,.35+v*.4)},
  nObjetos:6,
  objeto(tp,t,v,k,lado,go){if(tp===0||tp===3)this.boneco(t,v,k+tp,go);else if(tp===1){poe(this.s.retrato,0,0,1.05);luz(0,-112,50,66,'#dfe6f2',v*.22)}
    else if(tp===2)this.mascaras(t,v,k);else if(tp===4){if(k%2)this.metronomo(t,v,k);else this.boneco(t,v,k+1,go)}else this.holofote(t,v,k)},
  // postes: ribalta do palco
  poste(t,v,k,lado,go){const E='#0a0a0f',c=go<1.5?'#ffd84a':mod(k,2)?'#2fd6d0':'#ff4438';poli([[-14,0],[14,0],[10,-14],[-10,-14]],'#3c414d',E,3);
    g.beginPath();g.arc(0,-14,13,Math.PI,0);g.closePath();g.fillStyle=c;g.fill();g.strokeStyle=E;g.lineWidth=3;g.stroke();elipse(-4,-20,3,3,'#fff');luz(0,-20,30,34,c,.25+v*.55)},
  // estilhaços: lascas de madeira e pontas de fio
  particula(x,y,d,vida,i,c,r){const z=(7+r*10)*vida+3;g.save();g.translate(x,y);g.rotate(d*8*(r-.5)*3+i);
    if(i%2){poli([[-z*1.3,-z*.3],[z*1.1,-z*.5],[z*.5,z*.4],[-z*.9,z*.45]],i%4===1?'#e8b47c':c[0],'#0a0a0f',2)}else{linha([[-z*1.6,0],[-z*.4,-z*.6],[z*.5,z*.5],[z*1.6,0]],'#fff',2);brilho(z*1.6,0,z*.5,c[2])}g.restore()},
  frente(t,p,e,i){for(let k=0;k<7;k++){const x=(k%2?W-24:24)+(rnd(k+2)-.5)*34,len=150+rnd(k)*360,dx=Math.sin(t*1.5+k*2)*9;g.globalAlpha=.55;linha([[x,0],[x+dx*.5,len*.6],[x+dx,len]],'#c6ccd8',1.5);g.globalAlpha=1;
    elipse(x+dx,len+5,4,6,k%2?'#2fd6d0':'#ff4438','#0a0a0f',0,2)}},
  mascote(t){const E='#0a0a0f',P='#e8b47c',C='#a9adb5';
    // cruzeta caída da mão do mestre, fios arrebentados
    for(const [x,y,a,b] of [[-92,-186,-70,-300],[92,-214,66,-304]]){linha([[x,y],[x+(a-x)*.3+14,y-34],[x+(a-x)*.1-8,y-66]],'#ffd84a',3.5);brilho(x+(a-x)*.1-8,y-66,9,'#fff3a6');
      linha([[a,b],[a+10,b+24],[a-4,b+46]],'#c6ccd8',3)}
    for(const [w,h] of [[176,13],[13,44]]){ret(-w/2-4,-318-h/2,w+8,h+8,E);ret(-w/2,-314-h/2,w,h,'#5a4338')}
    this.peca([[-18,-70],[-36,-40],[-30,-10]],P,15);this.peca([[18,-70],[36,-40],[30,-10]],C,15);for(const s of [-1,1])poli([[s*30-21,0],[s*30+21,0],[s*30+15,-18],[s*30-13,-18]],'#1d1a22',E,4);
    poli([[0,-66],[-38,-66],[-46,-150],[0,-150]],'#ff4438',E,5);poli([[0,-66],[38,-66],[46,-150],[0,-150]],'#555b69',E,5);
    this.peca([[-42,-142],[-78,-140],[-92,-186]],P,14);this.peca([[42,-142],[78,-168],[92,-214]],C,14);
    luz(0,-112,50,50,'#ff9a40',.9);g.save();g.translate(0,-112);g.scale(.55,.55);this.icones[1]();g.restore();
    this.cabeca(0,-196,48,1,6);
    g.save();g.beginPath();g.rect(2,-262,70,130);g.clip();this.cabeca(0,-196,48,0,0);g.restore();linha([[2,-250],[-7,-224],[9,-204],[-6,-178],[3,-150]],'#ffd84a',4)},
  // quem aperta: mão de madeira articulada, ainda presa aos fios
  apertador(cor,a){return sprite(230,370,115,300,()=>{const E='#0a0a0f',[c,esc_,cl]=cor,B='#d8a472',S='#9c6a46';
    luz(0,-90,112,170,c,.5);
    poli([[-46,84],[-38,14],[38,14],[46,84]],'#3a3f4c',E,6);for(const x of [-26,0,26])linha([[x,80],[x*.9,32]],'#262a34',5);
    poli([[-40,16],[40,16],[36,38],[-36,38]],c,E,4);ret(-36,19,72,3,cl);
    elipse(0,4,24,17,B,E,0,5);
    poli([[-42,-10],[-34,-72],[34,-72],[42,-10],[20,2],[-20,2]],B,E,5);for(const x of [-18,0,18])linha([[x,-12],[x*.9,-60]],S,3);
    const dedos=[[[-34,-30],[-64,-60],[-76,-92],[-82,-120]],[[-24,-72],[-32,-116],[-36,-156],[-38,-188]],[[6,-74],[11,-124],[13,-168],[14,-206]],[[29,-68],[48,-108],[58,-142],[64,-170]]];
    dedos.forEach((q,n)=>{const p=q.map(([x,y],i)=>[x,y+(a&&i===3?10:0)]);
      for(let i=0;i<3;i++){const [x0,y0]=p[i],[x1,y1]=p[i+1],m=[x0+(x1-x0)*.9,y0+(y1-y0)*.9];linha([[x0,y0],m],E,i?22:26);linha([[x0,y0],m],B,i?14:18);linha([[x0+4,y0],[m[0]+4,m[1]]],S,4);elipse(x0,y0,9,9,'#e8bc8c',E,0,3.5);elipse(x0,y0,2.5,2.5,E)}
      const [x,y]=p[3];elipse(x,y,a?14:12,a?15:13,c,E,0,4);luz(x,y,a?36:24,a?36:24,c,a?1:.7);elipse(x-3,y-5,3,2.5,'#fff')});
    // fios amarrados nas juntas, com argolas
    for(const [x,y,fx] of [[-32,-116,-70],[11,-124,30],[58,-142,96]]){linha([[x,y+(a?3:0)],[fx,-300]],'#eef1f7',1.5);elipse(x,y,6,6,null,'#eef1f7',0,2)}},{grao:.14,vol:.32})}
};

/* ---------- padrão cheio: plateia de bonecos, caixas-surpresa, mão gigante e boca de cena ---------- */
(()=>{const {E,cx,li,gente,olhos,boca,portal,lampadas}=KIT,C=['#ff4a3a','#30d8c0','#ffb84a'],MA='#c89058',MB='#8a5a34';
  const fio=(x,y)=>linha([[x,y],[x*1.15,-150]],'rgba(240,240,255,.7)',1.8);
  const boneco=(a,o)=>{const y=a?-7:0,{r,h}=o;for(const s of [-1,1]){fio(s*30,a?-92:-44);li([[s*8,-32+y],[s*(a?17:10),-18]],MA,7);li([[s*(a?17:10),-16],[s*(a?13:10),-5]],MA,7);elipse(s*(a?14:11),-3,10,5,MB,E,0,2.5)}poli([[-15,-28+y],[15,-28+y],[18,-60+y],[-18,-60+y]],r,E,3.5);for(const s of [-1,1]){const c=[s*28,-66+y],m=a?[s*30,-92]:[s*30,-42];li([[s*16,-56+y],c],MA,6);li([c,m],MA,6);elipse(...c,4,4,MB,E,0,2);elipse(...m,6,6,MA,E,0,2.5)}fio(0,-96+y);elipse(0,-78+y,20,20,MA,E,0,3.5);for(const s of [-1,1]){elipse(s*8,-80+y,4.5,a?6:4.5,'#fff',E,0,2);elipse(s*8,-79+y,2,2,E);elipse(s*13,-70+y,4,3,'#ff7a6a')}poli([[-7,-70+y],[7,-70+y],[6,(a?-59:-64)+y],[-6,(a?-59:-64)+y]],MB,E,2);h&&h(y)};
  const mascara=(x,y,r,ri,c)=>{poli([[x-r,y-r*.8],[x+r,y-r*.8],[x+r*.86,y+r*.4],[x,y+r],[x-r*.86,y+r*.4]],c,E,5);for(const s of [-1,1])elipse(x+s*r*.42,y-r*.25,r*.2,r*.13,E,null,s*(ri?-.4:.4));g.beginPath();if(ri)g.arc(x,y+r*.1,r*.42,.1,Math.PI-.1);else g.arc(x,y+r*.62,r*.36,Math.PI+.2,-.2);g.strokeStyle=E;g.lineWidth=r*.14;g.stroke()};
  Object.assign(TEMAS.fios,{atos:[['#ff3a2a',.6],['#20c8b8',.5],['#ffb030',.55],['#8a5aff',.45]],giro:.9,
  plateia:[
    // arlequim
    {w:100,h:155,d(a,c){boneco(a,{r:C[c],h:y=>{for(const s of [-1,1]){poli([[0,-92+y],[s*20,-88+y],[s*30,-118+y]],s<0?C[c]:C[(c+1)%3],E,3);elipse(s*31,-120+y,5,5,'#ffe680',E,0,2)}poli([[0,-28+y],[15,-28+y],[18,-60+y],[0,-60+y]],C[(c+1)%3],E,2)}})}},
    // bailarina
    {w:100,h:155,d(a,c){boneco(a,{r:C[c],h:y=>{poli([[-34,-34+y],[34,-34+y],[14,-46+y],[-14,-46+y]],'#fff',E,3);elipse(0,-102+y,9,8,MB,E,0,3);poli([[-19,-84+y],[-14,-98+y],[14,-98+y],[19,-84+y],[0,-92+y]],MB,E,3)}})}},
    // soldadinho
    {w:100,h:155,d(a,c){boneco(a,{r:'#c03030',h:y=>{cx(0,-92+y,32,32,'#1c1c2c',3.5);ret(-14,-104+y,28,5,'#ffd060');elipse(0,-112+y,5,5,C[c],E,0,2);linha([[-14,-56+y],[14,-32+y]],'#fff',4)}})}},
    // carretel com agulha
    {w:95,h:100,fixo:1,d(a,c){elipse(0,-4,30,9,MB,E,0,3);cx(0,-6,42,46,C[c]);for(let i=0;i<6;i++)linha([[-20,-12-i*7],[20,-16-i*7]],'rgba(255,255,255,.35)',2.5);elipse(0,-54,30,9,MA,E,0,3);elipse(0,-54,8,3,E);li([[34,-2],[18,-86]],'#e8ecff',3.5);linha([[18,-86],[a?40:-6,-96],[a?46:-20,-70]],C[c],3)}},
    // coração remendado
    {w:95,h:100,d(a,c){const k=a?1.12:1;g.save();g.translate(0,-44);g.scale(k,k);g.beginPath();g.moveTo(0,36);g.bezierCurveTo(-50,4,-40,-40,-14,-32);g.bezierCurveTo(-6,-29,-1,-22,0,-16);g.bezierCurveTo(1,-22,6,-29,14,-32);g.bezierCurveTo(40,-40,50,4,0,36);g.closePath();g.fillStyle=C[c];g.fill();g.strokeStyle=E;g.lineWidth=4;g.stroke();linha([[0,-14],[-7,0],[6,10],[0,30]],'#fff',3);for(const y of [-6,6,18])linha([[-9,y],[9,y-3]],'#fff',3);olhos(0,-10,16,4.5);g.restore()}}],
  marcos:[
    // caixa-surpresa gigante
    {w:260,h:420,luz:'#ff4a3a',d(a,c){const y=a?-24:0;for(let i=0;i<7;i++)elipse(i%2?6:-6,-140-i*18+y*(i/7),34,12,null,E,0,11),elipse(i%2?6:-6,-140-i*18+y*(i/7),34,12,null,'#d8dcf0',0,6);cx(0,0,170,140,C[c],7);cx(0,-12,140,116,'#2a2438',5);estrela(0,-70,44,'#ffb84a',E);poli([[-85,-140],[-130,-168],[-126,-60],[-85,-20]],C[(c+1)%3],E,5);
      elipse(0,-300+y,50,48,MA,E,0,6);for(const s of [-1,1]){poli([[0,-344+y],[s*48,-330+y],[s*92,-386+y]],s<0?C[0]:C[1],E,5);elipse(s*94,-388+y,11,11,'#ffe680',E,0,4)}olhos(0,-306+y,20,12,'#fff',a);poli([[-26,-280+y],[26,-280+y],[14,-262+y],[-14,-262+y]],'#7a1530',E,4);elipse(0,-292+y,8,7,'#ff4a3a',E,0,3)}},
    // mão gigante com a cruz de controle
    {w:290,h:420,luz:'#ffb84a',d(a,c){poli([[-40,-420],[40,-420],[34,-330],[-34,-330]],'#d8dcf0',E,6);elipse(0,-312,54,40,MA,E,0,6);for(let i=0;i<4;i++)li([[-36+i*24,-296],[-42+i*28,-256+(a?6:0)]],MA,17,7);g.save();g.translate(0,-238);g.rotate(a?.1:-.1);li([[-120,0],[120,0]],MB,16,8);li([[-60,-20],[60,24]],MB,14,8);for(const x of [-116,-56,56,116])linha([[x,4],[x*.42,150]],'#f4f4ff',2.5);g.restore();g.save();g.translate(0,0);g.scale(1.15,1.15);boneco(a,{r:C[c]});g.restore()}},
    // torre de caixas e máscaras
    {w:240,h:390,luz:'#30d8c0',d(a,c){cx(-10,0,180,110,MB,6);cx(16,-110,140,96,MA,6);cx(-8,-206,104,80,MB,6);for(const [x,y,w] of [[-10,-55,160],[16,-158,124],[-8,-246,90]]){linha([[x-w/2,y+34],[x+w/2,y-34]],'#5a3820',6);linha([[x-w/2,y-34],[x+w/2,y+34]],'#5a3820',6)}mascara(-34,-60,34,1,'#fff3e0');mascara(40,-160,30,0,C[1]);mascara(-6,-322,42,a,C[c?0:2]);lampadas([[-90,-114],[84,-114],[-58,-210],[80,-210]],a,C,7)}}],
  arco:{w:820,h:780,luz:'#ffb84a',d(a){portal(660,s=>{poli([[s*-60,-640],[s*60,-640],[s*60,0],[s*-24,0],[s*-6,-260],[s*-40,-420]],'#a01c28',E,8);for(let i=0;i<4;i++)linha([[s*(-34+i*26),-630],[s*(-2+i*17),-300],[s*(-10+i*20),-10]],i%2?'#d83a40':'#6a0e1c',8);elipse(s*4,-262,46,15,'#ffc04a',E,0,5);poli([[s*20,-256],[s*44,-256],[s*38,-190],[s*24,-190]],'#ffc04a',E,4)},
    ()=>{poli([[-390,-70],[390,-70],[390,-24],[-390,-24]],'#c8963a',E,8);for(let i=-6;i<6;i++){g.beginPath();g.arc(i*64+32,-26,34,0,Math.PI);g.closePath();g.fillStyle=i%2?'#a01c28':'#d83a40';g.fill();g.strokeStyle=E;g.lineWidth=5;g.stroke()}lampadas(Array.from({length:15},(_,i)=>[-364+i*52,-47]),a,['#ffe680','#ff8a5a','#8ff7e4'],10);mascara(-52,-20,50,1,'#fff3e0');mascara(54,-8,50,0,'#30d8c0')})}},
  voadores:[
    {w:110,h:100,d(a,c){mascara(0,-4,32,a,[ '#fff3e0','#ffb84a','#30d8c0'][c]);for(const s of [-1,1])li([[s*30,-14],[s*46,a?-26:4]],C[c],4)}},
    {w:120,h:80,ritmo:7,d(a,c){const q=a?.5:.15;for(const s of [-1,1]){g.save();g.rotate(s*q);poli([[-6,s*2],[52,s*-1],[50,s*6],[-6,s*7]],'#dfe4f8',E,3);elipse(-28,s*8,16,10,null,E,0,8);elipse(-28,s*8,16,10,null,C[c],0,4);g.restore()}elipse(0,0,4,4,'#ffd060',E,0,2)}},
    {w:70,h:70,modo:'cai',d(a,c){elipse(0,0,22,22,C[c],E,0,4);elipse(0,0,15,15,null,'rgba(0,0,0,.3)',0,3);for(const x of [-6,6])for(const y of [-6,6])elipse(x,y,3,3,E)}}]})})();
