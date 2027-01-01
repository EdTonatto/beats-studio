/* ================= ESCURO: caminhada noturna até a velha casa; a sombra inventa monstros e nos dourados a luz mostra o que eram ================= */
TEMAS.escuro={
  nevoa:'#0f1526',nevoaMax:.76,amb:1,vinheta:.66,
  cores:[['#3fa9ff','#0f3f82','#d3ecff'],['#e8394f','#70101f','#ffd0d6']],destaque:'#8fd0ff',barra:'#c9d6f5',
  intro:['FACE THE','DARK'],unidade:'STEPS',elogios:['BRAVE!','NO FEAR!','KEEP ON!','STEADY!','SO BOLD!'],ouroTxt:['LIGHTS ON','JUST A CAT','NO MONSTER'],
  // ícones: lua minguante e um olho aberto
  icones:[()=>{const E='#061a36';g.beginPath();g.arc(0,0,34,.62,TAU-.62+0);g.bezierCurveTo(-8,-12,-8,12,27.7,19.8);g.closePath();g.fillStyle='#fff';g.fill();g.strokeStyle=E;g.lineWidth=4;g.stroke();brilho(24,-4,9,'#fff')},
    ()=>{const E='#2c0510';g.beginPath();g.moveTo(-38,0);g.quadraticCurveTo(0,-38,38,0);g.quadraticCurveTo(0,38,-38,0);g.closePath();g.fillStyle='#fff';g.fill();g.strokeStyle=E;g.lineWidth=4;g.stroke();elipse(0,0,14,14,'#e8394f',E,0,3);elipse(0,0,5,11,E);elipse(5,-6,3,3,'#fff')}],
  texBotao:(u,v)=>(fbm((u+1)/2,(v+1)/2,5,5,3)-.5)*.75+(Math.abs(Math.hypot(u,v)-.7)<.035?.3:0),
  // pista: tábuas velhas de uma ponte de madeira; borda: muretas de pedra com velas
  pistaPx(u,v,x,y){const a=borda(u);
    if(a>236&&a<276){const q=(v*48)%1,d=Math.hypot((a-256)/11,(q-.5)*3);if(d<.45)return [255,190,92,190];
      const [bd,id]=pedras(u,v,26,150);return pal(['#0b0e18','#1b2132','#2e3650','#4a5472'],bd<.08?0:.3+h2(id,3)*.6,x,y)}
    if(a>=276)return pal(['#05070d','#090d18','#111727'],fbm(u,v,20,150,3),x,y);
    const n=6,f=(u*n)%1,c=Math.floor(u*n),vv=v*22+h2(c,9),t=vv%1,veio=fbm(u,v,70,60,3),id=h2(c,Math.floor(vv)%23);
    if(f<.035||t<.018)return [6,6,11,0];
    if((Math.abs(f-.14)<.035||Math.abs(f-.86)<.035)&&Math.abs(t-.07)<.028)return pal(['#3a4258','#7c87a6'],.6,x,y);
    return pal(['#110d14','#1a141c','#251c24','#33262b'],veio*1.5-.45+id*.4,x,y)},
  // chão: mato escuro com raízes e olhinhos perdidos
  chaoPx(u,v,x,y){const n=fbm(u,v,40,320,3),r=Math.abs(fbm(u,v,8,48,3)-.5);
    if(r<.014)return pal(['#1b1620','#2a2230'],n,x,y);
    const c=pal(['#060a12','#0a111b','#101b27','#182836','#243c46'],n*1.8-.55,x,y);return h2(x>>1,y>>1)>.997?c.concat(170):c},
  prepara(){this.ceuA=ceuDe(['#02030a','#060a1a','#0d1532','#1b2650','#33406e','#55628e'],.12);this.ceuB=ceuDe(['#1a1026','#3a1e3e','#6e3448','#b4604a','#eca45c','#ffe6a8'],.12);
    this.n1=nuvens(150,5,.44,['#0d1226','#1c2644','#37456c'],.9);this.n2=nuvens(90,8,.47,['#1a2340','#33406a','#5d6c98'],.8);
    this.colina=serra(130,5,.45,.34,['#0b1124','#131b36'],'#46568a',0);
    // mata de galhos secos
    const mata=(h,n,alt,cor,aro,sem)=>{const c=nova(1080,h);em(c,()=>{ret(0,h-14,1080,14,cor);for(let i=0;i<n;i++){const x=i*1080/n+rnd(i+sem)*26,a=alt*(.45+rnd(i+sem+40)*.55);
      for(const dx of [-1080,0,1080]){const X=x+dx;linha([[X,h],[X+rnd(i+sem+1)*10-5,h-a*.55],[X+rnd(i+sem+2)*18-9,h-a]],cor,7);
        for(let k=0;k<5;k++){const y=h-a*(.35+k*.13),s=(k%2?1:-1),L=a*(.3-k*.035);linha([[X,y],[X+s*L*.7,y-L*.35],[X+s*L,y-L*.95]],cor,4-k*.5);linha([[X+s*L*.7,y-L*.35],[X+s*L*1.25,y-L*.45]],cor,2)}
        linha([[X-2,h-14],[X-1+rnd(i+sem+1)*8-5,h-a*.55]],aro,1)}}});return c};
    this.longe=mata(130,22,116,'#111a33','#2c3a66',5);this.perto=mata(96,13,92,'#05080f','#1d2a4a',60);
    const S=this.s={},E='#04060c';
    // casa medieval de enxaimel com janelas acesas
    S.casa=sprite(230,270,115,264,()=>{poli([[-82,0],[-78,-124],[82,-128],[86,0]],'#5a5566',E,5);
      for(const x of [-78,-30,26,80])linha([[x,-2],[x,-124]],'#2a1d20',9);for(const y of [-4,-64,-122])linha([[-80,y],[84,y-2]],'#2a1d20',9);
      linha([[-78,-62],[-32,-6]],'#2a1d20',7);linha([[80,-64],[28,-8]],'#2a1d20',7);
      ret(40,-226,22,56,'#2e2a3a');ret(36,-232,30,10,'#453f55');
      poli([[-104,-118],[-8,-236],[104,-124]],'#25203a',E,6);for(let i=1;i<6;i++){const y=-118-i*18,k=i/6.5;linha([[-104+96*k,y],[104-112*k,y-5]],'#3b3358',3)}
      poli([[-18,0],[-18,-44],[0,-60],[18,-44],[18,0]],'#1c1216',E,4);elipse(9,-26,3,3,'#ffcf6a');
      const jan=(x,y,w,h)=>{ret(x-w/2-4,y-4,w+8,h+8,'#1c1216');ret(x-w/2,y,w,h,'#ffc35a');ret(x-w/2,y,w,h*.4,'#ffe29a');linha([[x,y],[x,y+h]],'#3a2320',3);linha([[x-w/2,y+h/2],[x+w/2,y+h/2]],'#3a2320',3)};
      jan(-54,-104,28,28);jan(53,-108,28,28);jan(-54,-44,26,26);jan(-2,-108,24,30);elipse(-4,-166,13,13,'#ffc35a','#1c1216',0,5)},{grao:.24,vol:.4});
    S.arvore=sprite(200,260,100,252,()=>{poli([[-24,0],[-12,-40],[-16,-120],[-4,-170],[12,-118],[14,-44],[30,0]],'#2a2230',E,5);
      for(const [p,w] of [[[[-10,-120],[-54,-150],[-64,-204],[-88,-226]],11],[[[-54,-150],[-86,-154]],7],[[[-4,-160],[-14,-208],[2,-244]],9],[[[8,-132],[52,-168],[58,-214],[84,-236]],11],[[[52,-168],[88,-172]],7],[[[-14,-208],[-40,-232]],5]]){linha(p,E,w+5);linha(p,'#2a2230',w)}
      linha([[-6,-30],[-8,-100]],'#4a3d52',4);elipse(-1,-84,13,19,'#07050a',E,0,3)},{grao:.3,vol:.45});
    S.lapide=sprite(110,130,55,122,()=>{poli([[-32,0],[-32,-72],[-20,-96],[0,-104],[20,-96],[32,-72],[32,0]],'#5b647e',E,5);linha([[0,-86],[0,-44]],'#2b3148',7);linha([[-15,-70],[15,-70]],'#2b3148',7);linha([[-24,-26],[-6,-40],[-10,-52]],'#2b3148',2);ret(-42,-6,84,10,'#1c2b2e')},{grao:.35,vol:.4});},
  olhos(x,y,s,t,k,cor='#ffd24a'){const pisca=mod(t*.6+rnd(k)*5,3.2)<.13;for(const d of [-1,1]){if(pisca)linha([[x+d*s*2-s,y],[x+d*s*2+s,y]],cor,2);else{elipse(x+d*s*2,y,s,s*.8,cor);ret(x+d*s*2-1,y-s*.7,2,s*1.4,'#120a02')}}luz(x,y,s*6,s*4,cor,.25)},
  // lua imensa; nos dourados vira quase um sol e a noite clareia
  lua(t,p,e,go,x,y,R){const c=go<1.8;luz(x,y,R*3,R*2.8,c?'#ffd98a':'#a9c4ff',.32+p.v*.22*e);
    elipse(x,y,R,R,c?'#fff0c0':'#dbe6ff','#7d8fc4',0,3);elipse(x-R*.18,y-R*.2,R*.74,R*.72,c?'#fff8df':'#eef4ff');
    for(const [dx,dy,r] of [[.34,.1,.2],[-.4,.3,.15],[.05,-.44,.12],[.1,.5,.1],[-.5,-.2,.07]])elipse(x+dx*R,y+dy*R,r*R,r*R,c?'#f0d794':'#b9c8ee')},
  morcego(x,y,s,f){const a=Math.sin(f)*.7,E='#04060c';for(const d of [-1,1])poli([[x,y-2*s],[x+d*10*s,y-(6+a*9)*s],[x+d*22*s,y-a*11*s],[x+d*15*s,y+(1-a*4)*s],[x+d*9*s,y-1*s],[x+d*5*s,y+4*s]],E);elipse(x,y,4*s,5*s,E);for(const d of [-1,1])ret(x+d*2*s-1,y-1.5*s,2,2,'#ff6a5a')},
  ceu(t,p,e,i,go,v){const sx=-v*34,cor=go<1.8?1-suave((go-.9)/.9):0;g.drawImage(this.ceuA,0,0);g.globalAlpha=clamp(cor*.85);g.drawImage(this.ceuB,0,0);g.globalAlpha=1;
    for(let k=0;k<40;k++){g.globalAlpha=(.3+.7*Math.abs(Math.sin(t*1.1+k*2)))*(1-cor);brilho(mod(rnd(k)*W+sx*.2,W),rnd(k+5)*190+6,2+rnd(k+9)*2,'#cfdcff')}g.globalAlpha=1;
    this.lua(t,p,e,go,W/2+sx*.45,138,74);
    g.globalAlpha=.85;rola(this.n1,t*6+sx*.5,30);g.globalAlpha=1;
    const q=5+Math.round(i*7);for(let k=0;k<q;k++){const d=k%2?1:-1,x=mod(rnd(k+20)*W+d*t*(30+rnd(k+2)*50)+sx,W+80)-40,y=60+rnd(k+30)*150+Math.sin(t*2+k*3)*16;this.morcego(x,y,.55+rnd(k+7)*.6,t*13+k)}
    rola(this.colina,sx*.4,HOR-112);
    // a casa no alto, ao longe
    const cx=108+sx*.6;poe(this.s.casa,cx,HOR-46,.42);luz(cx,HOR-66,40,30,'#ffc35a',.25+p.v*.25);
    rola(this.longe,sx*.6,HOR-108);rola(this.n2,-t*9+sx,HOR-92);rola(this.perto,sx,HOR-74);
    for(let k=0;k<5;k++){const x=mod(rnd(k+50)*W+sx,W);if(Math.sin(t*.45+k*2.1)>-.25&&go>1.8)this.olhos(x,HOR-18-rnd(k+60)*34,3+rnd(k)*1.6,t,k)}},
  neblina(t,p,e,i){const q=g.createLinearGradient(0,HOR-24,0,HOR+80);q.addColorStop(0,'rgba(80,104,150,0)');q.addColorStop(.32,`rgba(${mix(92,130,i)|0},${mix(112,108,i)|0},${mix(160,150,i)|0},${.55+p.v*.15*e})`);q.addColorStop(1,'rgba(15,21,38,0)');g.fillStyle=q;g.fillRect(-12,HOR-24,W+24,104)},
  vela(x,y,h,t,k,v){ret(x-6,y-h,12,h,'#efe6d0');ret(x+2,y-h,4,h,'#bfb39a');ret(x-4,y-h-1,8,3,'#fff6de');chama(x,y-h-2,14,24+v*14,t,k);luz(x,y-h-12,46,46,'#ffb54a',.3+v*.35)},
  // insone de camisola e touca, tremendo com o castiçal
  insone(t,v,k,go){const E='#04060c',calmo=go<1.8,b=Math.floor(t*M.bpm/60+k)%2?1:-1,q=v*9,tre=calmo?0:Math.sin(t*26+k)*1.6,x=b*v*6+tre,pano=mod(k,2)?'#c9d6f5':'#e9d9c4';
    for(const s of [-1,1]){const X=s*(14+q*.4);linha([[s*12,-44],[X,-8]],E,13);linha([[s*12,-44],[X,-8]],'#e8c3a8',7);elipse(X+s*5,-5,13,7,mod(k,2)?'#e8394f':'#3fa9ff',E,0,3)}
    poli([[x-36,-34+q*.3],[x+36,-34+q*.3],[x+19,-112+q],[x-19,-112+q]],pano,E,5);linha([[x-6,-108+q],[x-12,-38+q*.3]],'#8d94b4',3);linha([[x+8,-108+q],[x+14,-38+q*.3]],'#8d94b4',3);
    const mx=x+52,my=-104+q+(b>0?-12:0);linha([[x+17,-100+q],[x+34,-80+q],[mx,my]],E,14);linha([[x+17,-100+q],[x+34,-80+q],[mx,my]],pano,8);
    elipse(mx,my+6,17,6,'#c99a3c',E,0,3);this.vela(mx,my+3,24,t,k,v);elipse(mx-5,my+2,7,7,'#e8c3a8',E,0,2);
    const ox=x-44,oy=-72+q-(calmo?64:0)-v*12;linha([[x-17,-100+q],[ox,oy]],E,14);linha([[x-17,-100+q],[ox,oy]],pano,8);elipse(ox,oy,8,8,'#e8c3a8',E,0,3);
    const hy=-138+q*1.4;elipse(x,hy,27,28,'#e8c3a8',E,0,4);
    poli([[x-29,hy-12],[x-14,hy-36],[x+16,hy-36],[x+29,hy-12]],mod(k,2)?'#e8394f':'#3fa9ff',E,4);const px=x+b*34;linha([[x+4,hy-33],[px,hy-24+v*8]],E,13);linha([[x+4,hy-33],[px,hy-24+v*8]],mod(k,2)?'#e8394f':'#3fa9ff',8);elipse(px,hy-22+v*8,7,7,'#fff',E,0,3);
    const olha=calmo?0:Math.sin(t*2.2+k)*4;for(const s of [-1,1]){if(calmo)linha([[x+s*10-6,hy-1],[x+s*10,hy-6],[x+s*10+6,hy-1]],E,3);else{elipse(x+s*10,hy-2,8,9,'#fff',E,0,2);elipse(x+s*10+olha,hy-1,3,3,E)}}
    if(calmo){g.beginPath();g.arc(x,hy+8,9,.15,Math.PI-.15);g.strokeStyle=E;g.lineWidth=3;g.stroke()}else elipse(x,hy+14,4+v*2,5+v*3,'#3a1418',E,0,2)},
  // o "monstro": sombra enorme que, com a luz, é só um cabideiro com casaco e chapéu
  cabide(t,v,k,go){const E='#04060c',claro=go<1.8,sw=Math.sin(t*1.3+k)*.05+(claro?0:v*.05);g.save();g.rotate(sw);
    linha([[0,0],[0,-178]],E,13);linha([[0,0],[0,-178]],claro?'#8a5a34':'#090b14',7);for(const s of [-1,1])linha([[0,-8],[s*30,0]],claro?'#8a5a34':'#090b14',7);
    if(!claro){luz(0,-130,90,120,'#3a4a86',.3);for(const s of [-1,1]){const m=[[s*30,-150],[s*(58+v*8),-118-v*24],[s*(62+v*8),-82-v*24]];linha(m,'#05060c',17);for(let i=-1;i<=1;i++)linha([m[2],[m[2][0]+s*(8+i*5),m[2][1]+18-i*i*6]],'#05060c',4)}}
    else for(const s of [-1,1]){linha([[s*28,-148],[s*40,-86]],E,19);linha([[s*28,-148],[s*40,-86]],'#8a3a48',12)}
    poli([[-34,-154],[34,-154],[46,-58],[24,-70],[8,-52],[-12,-68],[-44,-54]],claro?'#a8475a':'#05060c',E,5);
    elipse(0,-174,21,23,claro?'#8a5a34':'#05060c',E,0,4);poli([[-38,-186],[38,-186],[22,-192],[18,-216],[-18,-216],[-22,-192]],claro?'#3b4a6e':'#05060c',E,4);
    if(claro){linha([[0,-154],[0,-66]],'#6e2536',4);for(let i=0;i<3;i++)elipse(9,-138+i*24,4,4,'#ffe29a',E,0,1.5);luz(0,-120,90,130,'#ffd98a',.4)}
    else{for(const s of [-1,1]){poli([[s*3,-175],[s*17,-182],[s*14,-171]],'#ff4a3a');luz(s*10,-176,18,12,'#ff4a3a',.6)}
      poli([[-13,-164],[-8,-158],[-4,-164],[0,-158],[4,-164],[8,-158],[13,-164],[6,-152],[-6,-152]],'#e8eefc')}
    g.restore()},
  // porta entreaberta no meio do nada: olhos no escuro, ou um gato quando a luz acende
  porta(t,v,k,go){const E='#04060c',claro=go<1.8;
    poli([[-52,0],[-52,-146],[-30,-176],[30,-176],[52,-146],[52,0]],'#3b4158',E,5);poli([[-36,0],[-36,-140],[-18,-160],[18,-160],[36,-140],[36,0]],claro?'#ffd98a':'#030308',E,4);
    if(claro){this.gato(8,0,.82,t,v,k,true);luz(0,-70,90,110,'#ffd98a',.5)}else{this.olhos(6,-96-v*6,6,t,k,'#ff5a46');linha([[20,-60],[30,-72],[34,-58]],'#1c2030',4)}
    const a=20+v*10+Math.sin(t*1.5+k)*5;poli([[-36,0],[-36,-140],[-36+a,-148],[-36+a,6]],'#5a3a2e',E,4);linha([[-36+a*.5,-132],[-36+a*.5,-8]],'#3a241e',3);elipse(-40+a,-66,3.5,3.5,'#ffcf6a')},
  gato(x,y,s,t,v,k,manso){const E='#04060c',c='#141824';g.save();g.translate(x,y);g.scale(s,s);
    linha([[18,-12],[42,-18-v*6],[46,-46],[34+Math.sin(t*3+k)*12,-62]],E,12);linha([[18,-12],[42,-18-v*6],[46,-46],[34+Math.sin(t*3+k)*12,-62]],c,7);
    elipse(0,-28,26,30,c,'#4a5680',0,3);const hy=-68+v*7;elipse(0,hy,23,20,c,'#4a5680',0,3);for(const d of [-1,1]){poli([[d*21,hy-6],[d*19,hy-31],[d*5,hy-17]],c,'#4a5680',3);
      if(manso)linha([[d*9-5,hy],[d*9,hy-5],[d*9+5,hy]],'#ffd24a',3);else{elipse(d*9,hy-2,5,6,'#ffd24a');ret(d*9-1,hy-7,2,10,E)}elipse(d*10,-3,8,5,c,'#4a5680',0,2);for(const q of [-3,3])linha([[d*8,hy+8],[d*30,hy+8+q]],'#8794bd',1.5)}
    poli([[-4,hy+6],[4,hy+6],[0,hy+10]],'#ff8fa0');g.restore()},
  relogio(t,v,k,go){const E='#04060c';poli([[-30,0],[-26,-28],[-22,-128],[-32,-136],[-32,-184],[0,-200],[32,-184],[32,-136],[22,-128],[26,-28],[30,0]],'#4a2c24',E,5);
    elipse(0,-161,23,23,'#f1e8d0',E,0,4);for(let i=0;i<12;i++){const a=i/12*TAU;ret(Math.cos(a)*18-1,-161+Math.sin(a)*18-1,3,3,'#3a241e')}
    for(const [w,l] of [[-.5,15],[-6,19]]){const a=t*w+k;linha([[0,-161],[Math.cos(a)*l,-161+Math.sin(a)*l]],E,4)}
    ret(-14,-112,28,76,'#120a0e');const a=Math.sin(t*M.bpm/60*Math.PI+k)*.34;g.save();g.translate(0,-112);g.rotate(a);linha([[0,0],[0,54]],'#c99a3c',4);elipse(0,58,10,10,'#ffcf6a',E,0,3);g.restore();luz(0,-60,30,50,'#ffb54a',.15+v*.25)},
  nObjetos:6,
  objeto(tp,t,v,k,lado,go){if(tp===0)this.insone(t,v,k,go);else if(tp===1)this.cabide(t,v,k,go);
    else if(tp===2){const s=Math.sin(t*1.1+k)*.025;poe(this.s.arvore,0,0,1,s,lado<0?-1:1);if(go>1.8)this.olhos(0,-84,4,t,k+3);else{elipse(0,-82,11,13,'#8a6a48','#04060c',0,3);for(const d of [-1,1])elipse(d*4,-85,3,3,'#fff');luz(0,-82,30,30,'#ffd98a',.5)}}
    else if(tp===3)this.porta(t,v,k,go);
    else if(tp===4){poe(this.s.lapide,0,0,1);this.gato(0,-101,.72,t,v,k,go<1.8)}
    else this.relogio(t,v,k,go)},
  // postes: velas sobre uma pedra
  poste(t,v,k,lado,go){ret(-15,-12,30,12,'#2e3650');ret(-15,-12,30,3,'#4a5472');this.vela(-6,-12,22+mod(k,3)*4,t,k,v);this.vela(8,-12,13,t,k+5,v*.6)},
  // estilhaços: cera, faíscas e morceguinhos
  particula(x,y,d,vida,i,c,r){const z=(7+r*9)*vida+3;if(i%3===0){this.morcego(x,y,z/17,d*22+i);return}
    g.save();g.translate(x,y);g.rotate(d*8*(r-.5)*3+i);if(i%3===1)poli([[0,-z*1.3],[z*.7,z*.5],[0,z],[-z*.7,z*.5]],i%2?c[0]:'#ffb54a','#04060c',2);else estrela(0,0,z,i%2?'#fff3c4':c[2],'#04060c',4,.35);g.restore()},
  // fiapos de névoa e vaga-lumes subindo pelas bordas
  frente(t,p,e,i){for(let k=0;k<8;k++){const x=mod(rnd(k)*W+t*(k%2?14:-11),W+240)-120,y=HOR+90+rnd(k+4)*560;luz(x,y,130,22,'#7f95c8',.07)}
    for(let k=0;k<12;k++){const x=(k%2?W-38:38)+Math.sin(t*(.5+rnd(k))+k)*30,y=H-mod(t*(12+rnd(k+4)*20)+rnd(k+8)*H,H*.75),a=.3+.6*Math.abs(Math.sin(t*3+k));luz(x,y,13,13,'#ffcf6a',a*.55);elipse(x,y,2,2,'#fff3c4')}},
  mascote(t){const E='#04060c';
    // a própria sombra, enorme, logo atrás
    luz(0,-190,190,200,'#5a72c0',.4);
    for(const s of [-1,1]){const m=[[s*70,-190],[s*138,-214],[s*140,-286]];linha(m,'#05060c',30);for(let i=-1;i<=1;i++)linha([m[2],[m[2][0]-s*(16+i*13),m[2][1]-30+i*i*9]],'#05060c',9)}
    poli([[-96,-30],[-92,-206],[-56,-278],[0,-300],[56,-278],[92,-206],[96,-30]],'#05060c','#5a72c0',5);for(const s of [-1,1]){poli([[s*40,-282],[s*72,-338],[s*66,-264]],'#05060c');poli([[s*14,-262],[s*50,-284],[s*42,-252]],'#ff4a3a');luz(s*32,-266,46,30,'#ff4a3a',.7)}
    for(const s of [-1,1]){linha([[s*18,-56],[s*22,-12]],E,19);linha([[s*18,-56],[s*22,-12]],'#e8c3a8',11);elipse(s*30,-7,22,11,'#e8394f',E,0,4)}
    poli([[-58,-42],[58,-42],[30,-150],[-30,-150]],'#c9d6f5',E,6);poli([[4,-42],[58,-42],[30,-150],[4,-150]],'#a9b8e0');for(const x of [-30,-10,14,36])linha([[x*.5,-140],[x,-48]],'#7f8cb8',3);
    linha([[28,-134],[66,-102],[92,-136]],E,24);linha([[28,-134],[66,-102],[92,-136]],'#c9d6f5',15);elipse(96,-130,30,10,'#c99a3c',E,0,4);this.vela(96,-136,42,t,2,.7);elipse(84,-134,12,12,'#e8c3a8',E,0,3);
    linha([[-28,-134],[-60,-104],[-44,-150]],E,24);linha([[-28,-134],[-60,-104],[-44,-150]],'#c9d6f5',15);elipse(-42,-156,12,12,'#e8c3a8',E,0,3);
    elipse(0,-192,47,48,'#e8c3a8',E,0,5);for(const s of [-1,1]){elipse(s*18,-194,15,17,'#fff',E,0,3);elipse(s*18+9,-193,6,6,E);ret(s*18+10,-198,3,3,'#fff');linha([[s*7,-218],[s*30,-224]],'#5a3a2e',5)}
    elipse(0,-164,9,12,'#3a1418',E,0,3);linha([[44,-176],[50,-164]],'#8fd0ff',7);
    poli([[-50,-214],[-28,-254],[26,-256],[50,-214]],'#3fa9ff',E,5);linha([[14,-250],[62,-240],[70,-204]],E,24);linha([[14,-250],[62,-240],[70,-204]],'#3fa9ff',15);elipse(71,-196,13,13,'#fff',E,0,4)},
  // quem aperta: os pés descalços do insone, de pijama, pisando no escuro (esquerdo e direito)
  apertador(cor,a){return sprite(230,370,115,300,()=>{const E='#04060c',[c,esc_,cl]=cor,P='#e8c3a8',P2='#c99c86';
    luz(0,-100,112,170,c,a?.75:.45);
    // desenha só o pé esquerdo: o motor espelha o da pista direita
    g.save();
    // sola e peito do pé; o dedão fica do lado de dentro (+x)
    const pe=()=>{g.beginPath();g.moveTo(-34,-40);g.bezierCurveTo(-44,-86,-68,-118,-60,-166);g.bezierCurveTo(-42,-188,30,-200,54,-178);g.bezierCurveTo(66,-140,36,-108,34,-40);g.closePath()};
    // cinco dedos, do mindinho ao dedão
    const dedos=[[-49,-171,12,18],[-28,-181,13,21],[-5,-189,14,23],[18,-195,14,25],[45,-195,21,31]],k=a?3:0;
    for(const [x,y,rx,ry] of dedos){elipse(x,y-k,rx+3,ry+3,E);}
    pe();g.strokeStyle=E;g.lineWidth=9;g.stroke();g.fillStyle=P;g.fill();
    for(const [x,y,rx,ry] of dedos){elipse(x,y-k,rx,ry,P);elipse(x,y-k-ry*.5,rx*.62,ry*.36,cl,E,0,2.5);linha([[x-rx*.5,y+ry*.45],[x+rx*.5,y+ry*.45]],P2,3)}
    // tendões, arco e tornozelo
    for(const [x0,x1] of [[-40,-16],[-18,-7],[4,2],[28,10]])linha([[x0,-150],[x1,-100]],P2,3);
    g.beginPath();g.moveTo(28,-60);g.quadraticCurveTo(22,-100,44,-142);g.strokeStyle=P2;g.lineWidth=5;g.stroke();elipse(-27,-66,8,10,P2);
    g.restore();
    // barra do pijama na cor da pista, com listras e botão
    poli([[-48,84],[-42,-56],[42,-56],[48,84]],c,E,6);poli([[0,-56],[42,-56],[48,84],[6,84]],esc_);
    for(const x of [-24,0,24])linha([[x,-34],[x*1.12,80]],cl,5);
    poli([[-48,-64],[48,-64],[50,-36],[-50,-36]],esc_,E,5);for(let i=-3;i<=3;i++)elipse(i*13,-36,8,8,cl,E,0,3);elipse(-30,-52,7,7,'#ffe29a',E,0,3);
    if(a)for(const s of [-1,1]){luz(s*70,-60,36,30,cl,.9);for(let i=0;i<3;i++)brilho(s*(80+i*8),-60-i*30,8-i*2,cl)}},{grao:.14,vol:.34})}
};

/* ---------- padrão cheio: noite de assombrações amigas, casas tortas, árvores com olhos e portão de lanternas ---------- */
(()=>{const {E,cx,li,gente,bicho,olhos,boca,portal,predio,asas}=KIT,C=['#5ab8ff','#ff4040','#ffb040'];
  const abobora=(x,y,r,a)=>{luz(x,y-r*.7,r*2,r*1.8,'#ff9a30',a?.8:.5);for(const q of [-.55,.55,0])elipse(x+q*r,y-r*.72,r*.6,r*.72,'#f08020',E,0,3.5);li([[x,y-r*1.4],[x+r*.2,y-r*1.8]],'#4a7a3a',5);for(const s of [-1,1])poli([[x+s*r*.2,y-r*.75],[x+s*r*.65,y-r*.75],[x+s*r*.42,y-r*1.1]],'#ffe680',E,2);poli([[x-r*.6,y-r*.5],[x-r*.2,y-r*.38],[x,y-r*.52],[x+r*.2,y-r*.38],[x+r*.6,y-r*.5],[x+r*.3,y-r*(a?.08:.22)],[x-r*.3,y-r*(a?.08:.22)]],'#ffe680',E,2)};
  Object.assign(TEMAS.escuro,{atos:[['#ff8a20',.6],['#50e080',.45],['#b060ff',.5],['#ff4a5a',.45]],giro:1.2,
  plateia:[
    // fantasma de lençol
    {w:95,h:120,d(a,c){poli([[-28,-4],[-18,-12],[-8,-2],[2,-12],[12,-2],[28,-8],[25,-62],[12,-92],[-12,-92],[-25,-62]],['#eef0ff','#ffe8d8','#d8f4ff'][c],E,4);for(const s of [-1,1]){poli([[s*22,-62],[s*42,a?-94:-44],[s*38,a?-80:-32],[s*24,-42]],['#eef0ff','#ffe8d8','#d8f4ff'][c],E,3.5);elipse(s*9,-68,5,a?9:7,E)}elipse(0,-52,5,a?7:3,E)}},
    {w:100,h:85,fixo:1,d(a,c){abobora(-18,0,24,a);abobora(24,2,17,!a)}},
    // gato preto
    {w:95,h:120,d(a,c){bicho(a,{c:'#2a2844',b:'#4a4870',r:'gato',h:y=>{for(const s of [-1,1])elipse(s*10,-77+y,5.5,6.5,C[c],E,0,2),elipse(s*10,-77+y,1.8,5,E)}})}},
    // bruxinha
    {w:100,h:140,d(a,c){gente(a,{r:'#5a3a8a',s:1,t:'longo',k:['#ff8a30','#6ad070','#c0c0e0'][c],p:'#f0c8a0',h:y=>{elipse(0,-90+y,32,8,'#2a2044',E,0,3.5);poli([[-20,-92+y],[20,-92+y],[a?16:-10,-134+y]],'#2a2044',E,3.5);ret(-18,-100+y,36,6,C[c])}})}},
    // lápide com mãozinha
    {w:90,h:105,fixo:1,d(a,c){g.beginPath();g.moveTo(-24,0);g.lineTo(-26,-46);g.arc(0,-48,25,Math.PI,0);g.lineTo(26,0);g.closePath();g.fillStyle='#5a6088';g.fill();g.strokeStyle=E;g.lineWidth=4;g.stroke();texto('RIP',0,-56,2.6,'#1a1c38');li([[34,0],[34,a?-40:-18]],'#7ac07a',9);for(let i=-1;i<2;i++)li([[34,a?-40:-18],[34+i*8,(a?-52:-28)]],'#7ac07a',4,4);elipse(-30,-4,14,8,'#2a5a3a',E,0,3)}},
    // vampirinho
    {w:100,h:130,d(a,c){poli([[-16,-60],[16,-60],[a?44:30,a?-70:-8],[0,-14],[a?-44:-30,a?-70:-8]],'#a01830',E,4);gente(a,{r:'#24203c',p:'#dfe0f4',k:'#14101c',b:y=>poli([[-6,-56+y],[6,-56+y],[0,-46+y]],C[c],E,2),h:y=>{for(const s of [-1,1])poli([[s*3,-62+y],[s*7,-62+y],[s*5,-55+y]],'#fff',E,1)}})}}],
  marcos:[
    // casa torta
    {w:270,h:390,luz:'#ffb040',d(a,c){poli([[-90,0],[84,0],[100,-190],[-70,-196]],'#33304e',E,6);poli([[-96,-190],[120,-184],[34,-300]],'#241f3c',E,6);poli([[30,-220],[92,-212],[104,-330],[46,-336]],'#3e3a5e',E,5);poli([[34,-330],[116,-322],[88,-384]],'#241f3c',E,5);for(const [x,y,i] of [[-46,-140,0],[34,-140,1],[-50,-70,1],[74,-272,0]]){poli([[x-17,y+20],[x+17,y+20],[x+19,y-20],[x-15,y-20]],(i^a)?'#ffd060':'#a06a30',E,4);linha([[x+1,y-20],[x,y+20]],E,3);linha([[x-16,y],[x+18,y]],E,3)}poli([[14,0],[54,0],[56,-78],[16,-78]],'#6a3a30',E,5);elipse(46,-36,4,4,'#ffd060');for(let i=0;i<5;i++)linha([[-80+i*36,-6],[-70+i*36,-186]],'rgba(0,0,0,.25)',3)}},
    // árvore com olhos
    {w:280,h:400,luz:'#50e080',d(a,c){const T1='#2c2440';poli([[-44,0],[44,0],[26,-90],[34,-200],[-30,-200],[-22,-90]],T1,E,7);for(const q of [[[-20,-180],[-76,-240],[-124,-236]],[[20,-180],[72,-256],[126,-262]],[[-10,-190],[-40,-300],[-90,-350]],[[10,-190],[46,-310],[92,-372]],[[0,-190],[4,-290],[-8,-366]],[[72,-256],[92,-300]],[[-76,-240],[-104,-284]]])li(q,T1,12,7);for(const s of [-1,1]){elipse(s*14,-140,12,a?14:10,'#ffe060',E,0,4);elipse(s*14,-138,4,8,E)}poli([[-20,-104],[-8,-96],[4,-106],[20,-98],[12,a?-70:-84],[-12,a?-70:-84]],'#0a0510',E,3);for(const [x,y] of [[-118,-232],[118,-256],[-84,-344]]){linha([[x,y],[x,y+30]],'#8a86b0',2);elipse(x,y+38,8,12,'#181430',E,0,2);for(const s of [-1,1])elipse(x+s*3,y+40,2,2,C[c])}}},
    // torre do relógio
    {w:200,h:420,luz:'#5ab8ff',d(a,c){cx(0,0,110,250,'#3a3658',6);for(let i=0;i<5;i++)linha([[-50,-40-i*40],[50,-40-i*40]],'rgba(0,0,0,.35)',4);cx(0,-250,134,90,'#4a4670',6);elipse(0,-294,36,36,'#fff3c8',E,0,6);for(let i=0;i<12;i++){const q=i/12*TAU;ret(Math.cos(q)*28-2,-294+Math.sin(q)*28-2,4,4,E)}linha([[0,-294],[a?6:-6,-318]],E,5);linha([[0,-294],[16,-286]],E,5);poli([[-76,-340],[76,-340],[0,-412]],'#241f3c',E,6);g.beginPath();g.arc(0,-60,24,Math.PI,0);g.lineTo(24,0);g.lineTo(-24,0);g.closePath();g.fillStyle='#120c20';g.fill();g.strokeStyle=E;g.lineWidth=5;g.stroke();for(const s of [-1,1])elipse(s*8,-46,5,a?6:2,'#ffd060')}}],
  arco:{w:800,h:750,luz:'#ffb040',d(a){portal(620,s=>{cx(0,0,80,540,'#4a4870',7);for(let i=0;i<9;i++)linha([[-36,-30-i*58],[36,-30-i*58]],'#2a2848',5);cx(0,-540,104,30,'#6a6898',6);abobora(0,-570,46,a);li([[s*-30,-420],[s*-74,-440],[s*-74,-410]],'#1a1830',9);luz(s*-74,-376,70,76,'#ffb040',.9);poli([[s*-74-20,-410],[s*-74+20,-410],[s*-74+15,-352],[s*-74-15,-352]],'#ffd060',E,6)},
    ()=>{const p=[];for(let i=-10;i<=10;i++)p.push([i*32,Math.abs(i)**2*.9-60]);li(p,'#1a1830',16,8);li(p.map(([x,y])=>[x,y+46]),'#1a1830',12,8);for(let i=-9;i<=9;i+=1){const y=i*i*.9-60;linha([[i*32,y],[i*32,y+46]],'#1a1830',8);poli([[i*32-8,y-8],[i*32+8,y-8],[i*32,y-34]],'#6a6898',E,3)}elipse(0,-46,46,46,'#fff3c8',E,0,8);elipse(-14,-54,9,9,'#d8cca0');elipse(14,-34,7,7,'#d8cca0');poli([[-30,-40],[0,-30],[30,-40],[52,-62],[34,-60],[16,-50],[8,-62],[-8,-62],[-16,-50],[-34,-60],[-52,-62]],'#14102a',E,3)})}},
  voadores:[
    {w:130,h:70,ritmo:9,d(a,c){poli([[0,10],[-18,-4],[-36,a?14:-20],[-60,a?18:-14],[-42,a?-6:10],[-14,16]],'#3a3464',E,3.5);poli([[0,10],[18,-4],[36,a?14:-20],[60,a?18:-14],[42,a?-6:10],[14,16]],'#3a3464',E,3.5);elipse(0,4,13,14,'#2a2448',E,0,3);for(const s of [-1,1]){poli([[s*3,-6],[s*12,-8],[s*10,-20]],'#2a2448',E,2);elipse(s*5,2,3,3,C[c])}}},
    {w:120,h:90,d(a,c){poli([[-50,a?20:8],[-20,-6],[0,-32],[28,-28],[34,4],[20,28],[-10,24],[-30,a?16:28]],'#eef0ff',E,4);for(const s of [0,1])elipse(10+s*13,-8,4,7,E);elipse(18,8,5,a?6:3,E)}},
    {w:160,h:110,d(a,c){li([[-66,26],[60,18]],'#9a6a3a',6);for(let i=0;i<4;i++)li([[-60,26],[-82,14+i*9]],'#e0b050',4,4);poli([[-16,18],[22,16],[14,-14],[-6,-14]],'#5a3a8a',E,4);elipse(6,-24,14,13,'#a0d080',E,0,3);poli([[-16,-32],[26,-34],[4,-36]],'#2a2044',E,4);poli([[-6,-34],[16,-36],[-4,-60+a*4]],'#2a2044',E,4);elipse(12,-25,3,3,E)}}]})})();
