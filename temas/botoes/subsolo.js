/* ================= SUBSOLO: preso lá no fundo, com vozes gritando em volta; nos dourados o teto racha e a luz de fora entra ================= */
TEMAS.subsolo={
  nevoa:'#241418',nevoaMax:.72,amb:1,vinheta:.52,
  cores:[['#ff4326','#8c1404','#ffc8b0'],['#1fe0b8','#056a56','#d0fff2']],destaque:'#ffb45a',barra:'#ffb45a',
  intro:['DIG YOUR','WAY OUT'],unidade:'DIGS',elogios:['DIG!','HIGHER!','BREAK IT!','RISE UP!','CLIMB!'],ouroTxt:['BREAKOUT!','DAYLIGHT!','BREATHE!'],
  // ícones: picareta e ampulheta
  icones:[()=>{const E='#2a0602';linha([[-20,26],[14,-10]],E,15);linha([[-20,26],[14,-10]],'#fff',7);
      poli([[-22,-24],[2,-34],[24,-28],[36,-10],[38,8],[24,-8],[10,-14],[-4,-18]],'#fff',E,4);for(const [a,b] of [[-34,-4],[32,30]])brilho(a,b,7)},
    ()=>{const E='#022a22';for(const y of [-33,33]){linha([[-25,y],[25,y]],E,15);linha([[-25,y],[25,y]],'#fff',7)}
      poli([[-19,-27],[19,-27],[4,0],[19,27],[-19,27],[-4,0]],'#fff',E,4);poli([[-10,-17],[10,-17],[0,-4]],'#12a888');poli([[-13,23],[13,23],[0,11]],'#12a888');linha([[0,-2],[0,14]],'#12a888',3)}],
  texBotao:(u,v)=>{const [d]=pedras((u+1)/2,(v+1)/2,4,4);return (fbm((u+1)/2,(v+1)/2,6,6,3)-.5)*.6+(d<.1?-.35:0)},
  // pista: tábuas velhas com cintas de ferro; borda: raízes grossas com brasas
  pistaPx(u,v,x,y){const a=borda(u);
    if(a>236&&a<276){const onda=256+Math.sin(v*TAU*36)*8+Math.sin(v*TAU*92)*3,d=Math.abs(a-onda);
      if(h2(x>>2,y>>3)>.985&&d<12)return [255,150,60,190];
      if(d<9)return pal(['#1c0f0a','#3e2416','#6a4226','#8a5c36'],1-d/9+fbm(u,v,40,200,2)*.4-.2,x,y);
      return pal(['#0c0807','#140d0b','#1f1410'],fbm(u,v,30,80,3),x,y)}
    if(a>=276)return pal(['#090606','#110b0a','#1a110e'],fbm(u,v,20,150,3),x,y);
    const t=(v*44)%1,n=Math.floor(v*44),veio=fbm(u,v,10,500,3);
    if(t<.07)return [8,5,5,0];
    if(a>206&&a<226){const c=Math.hypot(a-216,(t-.5)*26);if(c<5)return c<2.5?[176,160,150,40]:[96,86,82,0];return pal(['#1c1a1e','#2c2930','#423c42'],fbm(u,v,50,300,2),x,y)}
    return pal(['#150c0b','#21130f','#2d1b13','#3a2417'],veio*1.5-.3+(h2(n,9)-.5)*.35,x,y)},
  // chão: terra rachada com veias de brasa lá embaixo
  chaoPx(u,v,x,y){const [d,id]=pedras(u,v,14,112),n=fbm(u,v,60,480,2);
    if(d<.07){const q=fbm(u,v,6,48,3);return q>.52?[255,mix(70,170,clamp((q-.52)*6))|0,30,200]:[12,6,6,0]}
    if(h2(x>>2,y>>2)>.995)return [120,230,210,160];
    return pal(['#140c0c','#22130f','#331d14','#47291a','#5c3822'],h2(id,3)*.5+n*.6+d*.28-.32,x,y)},
  // teto de terra em camadas com uma abertura irregular por onde se vê o céu de tempestade
  buraco(u,v){const x=u*640-320,y=v*324-122,r=Math.hypot(x/176,y/108),a=Math.atan2(y,x);return r+(fbm((a+Math.PI)/TAU,r*.5,14,3,4)-.5)*.75},
  teto(ceu,camadas,borda_){return pintura(640,324,3,(u,v,i,j)=>{const r=this.buraco(u,v);
    if(r<1){const n=fbm(u,v,9,7,5);return pal(ceu,v*.9+(n-.5)*1.5+.08,i,j)}
    if(r<1.09)return rgb(borda_);
    const onda=v+(fbm(u,v*.4,7,3,4)-.5)*.2,faixa=Math.floor(onda*9),n=fbm(u,v,48,30,3),[d,id]=pedras(u,v,26,14);
    if(h2(id,11)>.86&&d>.16)return pal(['#2a1d1c','#46302a','#66483a'],d*.9+n*.4-.3,i,j);
    const k=(faixa%2?.45:.2)+n*.8-.3-clamp(r-1.1)*.22+(r<1.45?(1.45-r)*.9:0);return pal(camadas,k,i,j)})},
  prepara(){const terra=['#0d0809','#190e0e','#2a1712','#402416','#5e381e'];
    this.tetoA=this.teto(['#0a1230','#182a58','#2c4a80','#5478a8','#94b4d0'],terra,'#8a6a4a');
    this.tetoB=this.teto(['#3a0a14','#7a1a14','#c8481a','#f8902a','#ffd878'],['#0f0807','#22100c','#3c180e','#5e2410','#8a3812'],'#ffb45a');
    this.longe=serra(120,9,.55,.6,['#1a0e12','#281519','#3a2022'],'#7a4a3c');this.perto=serra(78,17,.48,.75,['#0e0809','#190f0f','#281816'],'#5c3a2c')},
  // raiz pendurada do teto
  raiz(x,y,comp,t,k,lw){const p=[];for(let i=0;i<=8;i++){const a=i/8;p.push([x+Math.sin(a*5+k)*10*a+Math.sin(t*1.2+k)*7*a*a,y+comp*a])}
    linha(p,'#0a0507',lw+5);linha(p,'#4a2c1c',lw);const m=p[4];linha([m,[m[0]+(k%2?18:-18),m[1]+22]],'#0a0507',lw*.6+3);linha([m,[m[0]+(k%2?18:-18),m[1]+22]],'#4a2c1c',lw*.6)},
  ceu(t,p,e,i,go,v){const sx=-v*34,cx=W/2+sx*.45,abre=go<2?1-go/2:0,cor=clamp(Math.max(i*.75-.1,abre));
    g.drawImage(this.tetoA,-50+sx*.45,-4);g.globalAlpha=cor;g.drawImage(this.tetoB,-50+sx*.45,-4);g.globalAlpha=1;
    // luz que desce pela abertura
    soma(.1+p.v*.08*e+abre*.3,()=>{for(let k=-2;k<=2;k++)poli([[cx+k*46-16,96],[cx+k*46+16,96],[cx+k*108+38,HOR+20],[cx+k*108-38,HOR+20]],cor>.5?'#ff9a40':'#9ac0ff')});
    luz(cx,118,170,110,cor>.5?'#ffb45a':'#8ab8ff',.14+p.v*.14+abre*.45);
    // relâmpago lá fora nas partes fortes
    const q=Math.floor(t*.8);if(i>.4&&h2(q,31)>.62&&t*.8-q<.16)raio(cx+(rnd(q)-.5)*190,40,190,q,'#f4ecff',3);
    // no dourado o teto racha e caem pedras
    if(go<1.8){const k=clamp(go/.2),f=1-go/1.8;for(let n=0;n<6;n++){const a=-Math.PI*(n%2?.08:.92)+(n-2.5)*.34,p0=[cx+Math.cos(a)*170,118+Math.sin(a)*104],pts=[p0];
        for(let j=1;j<=4;j++){const d=j*34*k;pts.push([p0[0]+Math.cos(a)*d+(rnd(n*9+j)-.5)*26,p0[1]+Math.sin(a)*d+(rnd(n*7+j)-.5)*26])}
        linha(pts,'#ffb45a',7*f+1);linha(pts,'#fff6d8',3*f)}
      for(let n=0;n<16;n++){const x=cx+(rnd(n+40)-.5)*360+(rnd(n+41)-.5)*go*90,y=60+rnd(n+50)*70+go*go*(90+rnd(n+60)*120),r=3+rnd(n+70)*8;
        poli([[x-r,y],[x,y-r],[x+r,y-r*.3],[x+r*.4,y+r]],'#3c2418','#0a0507',2)}}
    rola(this.longe,sx*.6,HOR-104);
    for(let k=0;k<9;k++){const x=(k<5?18+k*30:W-18-(k-5)*34)+sx*.7;this.raiz(x,-8,70+rnd(k+80)*110-(k%5)*9,t,k,6+rnd(k+90)*6)}
    rola(this.perto,sx,HOR-56);
    for(let k=0;k<12;k++){const x=mod(rnd(k+12)*W+sx,W),y=HOR-40+rnd(k+22)*34,a=.4+.6*Math.abs(Math.sin(t*2+k*1.7));luz(x,y,13,13,k%3?'#ff9a40':'#1fe0b8',a*.7);ret(x-1,y-1,3,3,'#fff0d8')}},
  neblina(t,p,e,i){const q=g.createLinearGradient(0,HOR-20,0,HOR+72);q.addColorStop(0,'rgba(120,70,60,0)');q.addColorStop(.3,`rgba(${mix(96,200,i)|0},${mix(74,96,i)|0},${mix(96,56,i)|0},${.42+p.v*.16*e})`);q.addColorStop(1,'rgba(36,20,24,0)');g.fillStyle=q;g.fillRect(-12,HOR-20,W+24,92)},
  // poeira e terra caindo do teto, nas laterais
  frente(t,p,e,i){for(let k=0;k<22;k++){const x=(k%2?W-34:34)+Math.sin(t*(.4+rnd(k))+k)*30,y=mod(t*(46+rnd(k+4)*70)+rnd(k+8)*H,H*.86),r=1.5+rnd(k+14)*3;
    ret(x,y,r,r*1.8,k%3?'#8a6a50':'#c89a6a')}},
  // vozes: vultos que abrem a boca na batida
  voz(t,v,k){const E='#0a0507',c=['#4a3a6a','#3a4a70','#5a3050'][mod(k,3)],y=-92-v*10+Math.sin(t*3+k)*7,b=10+v*24;
    luz(0,y,70,86,c,.35);const p=[[-40,y+4],[-34,y-38],[0,y-58],[34,y-38],[40,y+4]];for(let i=0;i<=6;i++)p.push([40-i*13.3,y+56+(i%2?26:0)+Math.sin(t*5+i+k)*6]);
    poli(p,c,E,5);for(const s of [-1,1]){poli([[s*6,y-26],[s*27,y-34],[s*20,y-14]],'#fff2c0',E,3)}
    elipse(0,y+12,15,b,'#140810',E,0,4);for(const s of [-1,1])linha([[s*30,y+2],[s*(52+v*8),y-12-v*16]],c,9);
    for(let i=1;i<4;i++){g.globalAlpha=clamp(v*1.3-i*.2);g.beginPath();g.arc(0,y+12,34+i*13,-.5,.5);g.strokeStyle='#e8d8ff';g.lineWidth=3;g.stroke();g.beginPath();g.arc(0,y+12,34+i*13,Math.PI-.5,Math.PI+.5);g.stroke()}g.globalAlpha=1},
  // escora de mina com lampião
  escora(t,v,k){const E='#0a0507',c='#8a5a32',bal=Math.sin(t*2.2+k)*9+v*5;
    for(const x of [-46,44]){linha([[x,0],[x*.9,-186]],E,24);linha([[x,0],[x*.9,-186]],c,15)}
    linha([[-66,-182],[64,-192]],E,27);linha([[-66,-182],[64,-192]],'#a06a3a',18);for(const x of [-42,40])parafuso(x,-187,'#9a8a80');
    linha([[0,-186],[bal,-138]],E,6);luz(bal,-116,60,60,'#ffb040',.4+v*.45);poli([[bal-17,-136],[bal+17,-136],[bal+13,-98],[bal-13,-98]],'#ffd870',E,4);
    elipse(bal,-114,5,10+v*5,'#fff8d0');poli([[bal-21,-138],[bal,-152],[bal+21,-138]],'#5a4a48',E,3);ret(bal-16,-98,32,6,E)},
  // cristais
  cristais(t,v,k){const E='#0a0507',c=mod(k,2)?['#1fe0b8','#b8fff0']:['#b060ff','#ecd0ff'];luz(0,-60,100,90,c[0],.25+v*.45);
    for(const [x,h,w,r] of [[-34,86,26,-.35],[30,100,28,.3],[2,150,36,.02],[-14,62,20,-.7],[46,52,18,.75]]){g.save();g.translate(x,0);g.rotate(r);
      poli([[-w/2,0],[-w/2,-h*.7],[0,-h],[w/2,-h*.7],[w/2,0]],c[0],E,4);poli([[-w/4,-6],[-w/4,-h*.68],[0,-h*.9],[0,-6]],c[1]);g.restore()}
    elipse(0,-4,58,11,'#2a1a14',E,0,3)},
  // coisas enterradas: relógio torto meio afundado
  relogio(t,v,k){const E='#0a0507';g.save();g.rotate(-.22+mod(k,2)*.44);elipse(0,-74,54,54,'#b88a40',E,0,5);elipse(0,-74,42,42,'#f0e0c0',E,0,3);
    for(let i=0;i<12;i++){const a=i/12*TAU;linha([[Math.cos(a)*32,-74+Math.sin(a)*32],[Math.cos(a)*38,-74+Math.sin(a)*38]],E,3)}
    linha([[0,-74],[Math.cos(t*5)*30,-74+Math.sin(t*5)*30]],E,4);linha([[0,-74],[Math.cos(t*.7)*20,-74+Math.sin(t*.7)*20]],E,6);elipse(0,-74,5,5,'#c22',E,0,2);
    linha([[-30,-108],[-6,-86],[-14,-62]],'#6a5a50',2);g.restore();poli([[-80,0],[-46,-30],[-12,-16],[24,-36],[58,-20],[82,0]],'#3a2318',E,4)},
  // toupeira mineira cavando
  toupeira(t,v,k){const E='#0a0507',y=-v*6,up=Math.floor(t*M.bpm/60+k)%2;
    poli([[-58,0],[-36,-22],[-8,-14],[30,-24],[60,0]],'#47291a',E,4);
    elipse(0,-48+y,34,40,'#6a4a44',E,0,5);elipse(0,-38+y,20,24,'#b08a78');
    linha([[20,-54+y],[up?54:58,up?-108:-34]],E,11);linha([[20,-54+y],[up?54:58,up?-108:-34]],'#a06a3a',5);
    g.save();g.translate(up?54:58,up?-108:-34);g.rotate(up?.2:1.7);poli([[-30,8],[-8,-10],[10,-10],[30,8],[8,0],[-8,0]],'#b8c0cc',E,3.5);g.restore();
    elipse(0,-92+y,30,27,'#6a4a44',E,0,5);elipse(0,-82+y,15,11,'#e8a8a0',E,0,3);elipse(0,-86+y,6,4.5,'#c0506a',E,0,2);
    for(const s of [-1,1]){elipse(s*13,-98+y,4,v>.5?2:5,E);elipse(s*22,-52+y,9,8,'#e8a8a0',E,0,3)}
    elipse(0,-112+y,31,15,'#ffc02a',E,0,4);ret(-32,-112+y,64,6,E);elipse(0,-121+y,10,9,'#fff8d0',E,0,3);luz(0,-121+y,44,40,'#ffe68a',.5+v*.4)},
  // mandrágora batendo cabeça
  mandragora(t,v,k){const E='#0a0507',b=Math.floor(t*M.bpm/60+k)%2?1:-1,q=v*16;
    for(const s of [-1,1]){linha([[s*14,-34],[s*(30+v*6),-4]],E,15);linha([[s*14,-34],[s*(30+v*6),-4]],'#b88a5a',8)}
    elipse(0,-70+q*.5,34,44,'#c89a66',E,0,5);for(const y of [-48,-60])linha([[-22,y+q*.5],[-4,y+4+q*.5]],'#8a6238',3);
    for(const s of [-1,1]){const up=b===s,m=[s*56,(up?-124:-54)+q*.4];linha([[s*26,-80+q*.5],m],E,13);linha([[s*26,-80+q*.5],m],'#b88a5a',7);if(up)for(const d of [-7,7])linha([m,[m[0]+d,m[1]-15]],'#b88a5a',5)}
    for(let n=-2;n<=2;n++)elipse(n*15,-128+q-(2-Math.abs(n))*9+v*n*6,9,27,n%2?'#3aa05a':'#58c06a',E,n*.45+v*n*.2,3.5);
    for(const s of [-1,1])linha([[s*6,-92+q],[s*20,-98+q]],E,5),elipse(s*12,-86+q,4.5,5,E);elipse(0,-68+q,11,4+v*10,'#4a1020',E,0,3)},
  nObjetos:6,
  objeto(tp,t,v,k,lado,go){if(tp===0)this.mandragora(t,v,k);else if(tp===1)this.escora(t,v,k);else if(tp===2)this.voz(t,v,k);
    else if(tp===3)this.cristais(t,v,k);else if(tp===4)this.toupeira(t,v,k);else this.relogio(t,v,k)},
  poste(t,v,k,lado,go){const E='#0a0507',c=go<1.8?'#fff0b0':mod(k,2)?'#1fe0b8':'#ff9a30',f=Math.sin(t*11+k*3)*3;
    ret(-7,-30,14,30,E);ret(-4,-28,8,28,'#e8dcc0');elipse(0,-2,12,4,'#5a4a48',E,0,2);luz(0,-44,36,38,c,.4+v*.45);
    poli([[-7,-34],[f,-58-v*9],[7,-34],[0,-29]],c,E,2.5);elipse(0,-36,3,6,'#fff')},
  // estilhaços: torrões de terra, lascas e brasas
  particula(x,y,d,vida,i,c,r){const z=(6+r*10)*vida+3;g.save();g.translate(x,y);g.rotate(d*6*(r-.5)*3+i);
    if(i%3===0)poli([[-z,-z*.4],[-z*.1,-z],[z,-z*.2],[z*.4,z*.8],[-z*.7,z*.5]],i%2?'#6a4226':'#47291a','#0a0507',2);
    else if(i%3===1)poli([[-z*1.5,-z*.25],[z*1.4,-z*.4],[z,z*.3],[-z,z*.35]],c[0],'#0a0507',2);
    else{luz(0,0,z*1.6,z*1.6,c[0],.7);ret(-z*.3,-z*.3,z*.6,z*.6,c[2])}g.restore()},
  // quem aperta: mão suja de terra, com faixa, munhequeira de rebites e um elo de corrente arrebentado
  apertador(cor,a){return sprite(230,370,115,300,()=>{const E='#0a0507',[c,esc_,cl]=cor,P='#d89a70',S='#a86a48';
    luz(0,-100,112,170,c,a?.7:.42);
    poli([[-36,84],[-30,-22],[30,-22],[36,84]],P,E,6);linha([[14,0],[20,70]],S,8);
    // munhequeira
    poli([[-40,42],[-36,-14],[36,-14],[40,42]],'#201a20',E,6);for(const y of [-2,28])for(const x of [-24,0,24])poli([[x-7,y+7],[x,y-9],[x+7,y+7]],'#e0e4ee',E,2.5);
    ret(-38,11,76,8,c);
    // dedos grossos com nós e unhas sujas
    for(const [dx,h] of [[-39,-166],[-13,-196],[15,-190],[39,-158]]){const t=h+(a?14:0),p=[[dx*.62,-72],[dx*.88,-120],[dx,t]];linha(p,E,35);linha(p,P,26);
      elipse(dx,t+2,7.5,10,'#f0c8a8',E,0,2.5);linha([[dx-5,t-4],[dx+5,t-4]],'#3a2318',4);linha([[dx*.88-8,-122],[dx*.88+8,-126]],S,4)}
    // polegar, palma e faixa
    linha([[-28,-44],[-64,-70],[-70,-112+(a?10:0)]],E,38);linha([[-28,-44],[-64,-70],[-70,-112+(a?10:0)]],P,28);
    elipse(0,-60,52,46,P,E,0,6);linha([[-32,-78],[-10,-92],[14,-86]],S,4);
    poli([[-50,-70],[48,-88],[52,-52],[-48,-34]],c,E,4);linha([[-48,-58],[50,-76]],cl,5);linha([[-46,-44],[50,-62]],esc_,4);
    // terra grudada
    for(const [x,y,r] of [[-36,-26,7],[26,-34,5],[38,-42,3],[-20,-96,4],[10,-20,4],[-66,-84,5]])poli([[x-r,y],[x-r*.3,y-r],[x+r,y-r*.4],[x+r*.5,y+r*.8]],'#4a2c1a');
    // corrente arrebentada
    for(const [x,y,r] of [[-48,6,.7],[-62,26,.2],[-66,50,-.4]]){elipse(x,y,10,15,null,E,r,11);elipse(x,y,10,15,null,'#9aa4b8',r,5)}
    if(a)for(const s of [-1,1]){luz(s*68,-40,36,30,cl,.9);for(let i=0;i<3;i++)brilho(s*(74+i*9),-30-i*24,8-i*2,cl)}},{grao:.18,vol:.34})},
  // capa: quem rompe a terra e sobe, de picareta na mão
  mascote(t){const E='#0a0507',P='#d89a70';
    // clarão e raios que somem antes da borda, para não aparecer recorte quadrado
    luz(0,-190,132,150,'#ffb45a',.75);const q=g.createRadialGradient(0,-190,20,0,-190,150);q.addColorStop(0,'rgba(255,216,144,.6)');q.addColorStop(1,'rgba(255,216,144,0)');
    for(let n=0;n<11;n++){const a=-Math.PI+n/10*Math.PI;poli([[0,-190],[Math.cos(a-.07)*150,-190+Math.sin(a-.07)*150],[Math.cos(a+.07)*150,-190+Math.sin(a+.07)*150]],q)}
    // picareta
    linha([[92,-190],[128,-330]],E,22);linha([[92,-190],[128,-330]],'#a06a3a',12);
    g.save();g.translate(129,-332);g.rotate(.26);poli([[-78,30],[-26,-18],[24,-20],[74,24],[20,-2],[-24,0]],'#c0c8d8',E,6);g.restore();
    // corpo saindo do buraco
    poli([[-56,-56],[-48,-170],[48,-170],[56,-56]],'#2a2430',E,7);poli([[-18,-170],[18,-170],[0,-118]],P,E,4);linha([[-30,-150],[-10,-60]],'#8a1404',10);
    // braço para cima, rompendo
    linha([[-40,-160],[-92,-192],[-104,-266]],E,34);linha([[-40,-160],[-92,-192],[-104,-266]],P,22);
    elipse(-105,-280,24,22,P,E,0,6);for(const x of [-12,0,12])linha([[-105+x,-292],[-105+x*1.3,-312]],E,13),linha([[-105+x,-292],[-105+x*1.3,-312]],P,7);
    linha([[-118,-244],[-88,-250]],'#201a20',18);
    linha([[38,-158],[78,-160],[94,-196]],E,34);linha([[38,-158],[78,-160],[94,-196]],P,22);elipse(96,-202,20,19,P,E,0,5);
    // cabelo atrás, cabeça
    poli([[-76,-172],[-82,-246],[-58,-286],[-4,-298],[56,-286],[80,-240],[74,-170],[50,-196],[-46,-196]],'#3a1c14',E,6);
    elipse(0,-222,54,52,P,E,0,6);
    poli([[-58,-236],[-44,-274],[-6,-288],[40,-276],[58,-238],[30,-250],[12,-236],[-8,-254],[-28,-236]],'#4a2418',E,5);
    linha([[-54,-250],[0,-264],[54,-250]],E,20);linha([[-54,-250],[0,-264],[54,-250]],'#c22a14',11);
    elipse(0,-266,19,17,'#8a94a8',E,0,5);elipse(0,-266,10,9,'#fff8d0',E,0,3);luz(0,-266,90,76,'#ffe68a',.85);
    for(const s of [-1,1]){linha([[s*10,-224],[s*38,-236]],E,7);elipse(s*22,-213,10,11,'#fff',E,0,3);elipse(s*21,-212,5.5,6.5,'#12887a');elipse(s*23,-215,2,2,'#fff')}
    elipse(0,-190,17,13,'#4a1020',E,0,4);ret(-12,-201,24,5,'#fff');linha([[24,-198],[38,-192]],'#5a3822',6);linha([[-40,-206],[-30,-200]],'#5a3822',6);
    // terra estourando na frente
    poli([[-130,0],[-108,-52],[-80,-34],[-56,-86],[-28,-52],[2,-74],[30,-46],[62,-90],[86,-40],[112,-58],[134,0]],'#47291a',E,7);
    for(const [x,y,w] of [[-78,-18,26],[10,-30,34],[84,-16,24]])poli([[x-w,y],[x-w*.4,y-w*.6],[x+w*.7,y-w*.3],[x+w*.4,y+w*.4]],'#6a4226',E,4);
    linha([[-50,-4],[-30,-30],[-6,-20],[12,-52]],'#ffb45a',5);
    for(const [x,y,r] of [[-150,-90,15],[-138,-180,9],[150,-110,13],[142,-220,8],[-70,-330,10],[46,-336,8]])poli([[x-r,y],[x,y-r],[x+r,y-r*.2],[x+r*.3,y+r]],'#6a4226',E,4)}
};

/* ---------- padrão cheio: povo do fundo, ampulheta colossal, torre afundada, gaiola de raízes e portal de escoras ---------- */
(()=>{const {E,cx,li,gente,olhos,boca,portal,lampadas}=KIT,C=['#ff4326','#1fe0b8','#b060ff'],M_='#8a5a32',R='#5a3822';
  const pedra=(x,y,r,c='#4a302a')=>poli([[x-r,y],[x-r*.7,y-r*.8],[x+r*.1,y-r],[x+r*.9,y-r*.55],[x+r,y]],c,E,4);
  const cristal=(x,y,h,w,c,a)=>{luz(x,y-h*.6,w*2,h,c,a?.7:.4);poli([[x-w/2,y],[x-w/2,y-h*.7],[x,y-h],[x+w/2,y-h*.7],[x+w/2,y]],c,E,3.5);linha([[x-w*.2,y-6],[x-w*.2,y-h*.66]],'#fff',2.5)};
  Object.assign(TEMAS.subsolo,{atos:[['#3a80ff',.55],['#30d070',.5],['#ffa820',.55],['#ff2a20',.55]],giro:1.25,
  plateia:[
    // mineiros batendo cabeça
    {w:100,h:135,d(a,c){gente(a,{r:['#8a2a1e','#2a5a70','#5a3a80'][c],c:'#3a2c2a',k:'#2a160e',t:'longo',pe:'#4a3020',h:y=>{elipse(0,-92+y,24,12,'#ffc02a',E,0,3);ret(-25,-92+y,50,4,E);elipse(0,-99+y,7,6,'#fff8d0',E,0,2.5);luz(0,-99+y,22,20,'#ffe68a',.7)},m:(x,y,s)=>{if(s>0){li([[x,y+8],[x+2,y-20]],M_,4,4);li([[x-13,y-16],[x+2,y-24],[x+17,y-16]],'#c0c8d8',5,4)}}})}},
    // vozes pequenas gritando
    {w:90,h:125,d(a,c){const y=a?-12:-4,k=['#5a4488','#41618f','#86406a'][c];const p=[[-30,-58+y],[-24,-88+y],[0,-102+y],[24,-88+y],[30,-58+y]];for(let i=0;i<=4;i++)p.push([30-i*15,-12+y+(i%2^a?12:0)]);poli(p,k,E,4);for(const s of [-1,1]){elipse(s*11,-78+y,6,7,'#fff2c0',E,0,2.5);li([[s*26,-52+y],[s*40,a?-86+y:-40+y]],k,6,4)}elipse(0,-52+y,10,a?17:6,'#140810',E,0,3)}},
    // minhoca roqueira
    {w:100,h:125,d(a,c){const k=['#f08a90','#e8a060','#c88ae0'][c],p=a?[[24,-4],[-22,-22],[14,-52],[-4,-82]]:[[-24,-4],[22,-22],[-14,-52],[4,-82]];li(p,k,20,8);const [x,y]=p[3];elipse(x,y-4,19,18,k,E,0,4);olhos(x,y-8,7,5,'#fff',a);boca(x,y+4,6,a);li([[x-20,y-8],[x-14,y-26],[x+14,y-26],[x+20,y-8]],'#2a2430',4,4);for(const s of [-1,1])elipse(x+s*21,y-4,6,9,'#1fe0b8',E,0,3);pedra(0,4,30,'#47291a')}},
    // amplificador meio enterrado
    {w:100,h:110,fixo:1,d(a,c){g.save();g.rotate(c===1?.16:-.14);cx(0,-6,68,72,'#201a20');cx(0,-68,58,10,'#8a94a8',3);for(const s of [-1,1])elipse(s*16,-40,13,a?15:13,'#3a3440',E,0,3),elipse(s*16,-40,5,5,C[c],E,0,2);for(let i=0;i<4;i++)elipse(-22+i*15,-73,3,3,'#ffd870',E,0,2);g.restore();pedra(-28,2,26,'#3a2318');pedra(24,2,30,'#47291a')}},
    // cristais brotando
    {w:90,h:100,fixo:1,d(a,c){cristal(-20,-4,50,18,C[c],a);cristal(20,-4,42,16,C[(c+1)%3],!a);cristal(0,-4,76,24,C[c],a);pedra(0,2,34)}}],
  marcos:[
    // ampulheta colossal: a areia vai enterrando
    {w:250,h:410,luz:'#ffb45a',d(a,c){for(const x of [-92,92])li([[x,-30],[x,-350]],M_,16,9);
      const vidro=[[-72,-346],[72,-346],[66,-270],[12,-196],[66,-120],[72,-34],[-72,-34],[-66,-120],[-12,-196],[-66,-270]];poli(vidro,'rgba(150,200,230,.34)',E,6);
      poli(c?[[-48,-250],[48,-250],[8,-200],[-8,-200]]:[[-62,-292],[62,-292],[10,-200],[-10,-200]],'#f0b050',E,3);
      poli(c?[[-68,-38],[68,-38],[62,-112],[0,-150],[-62,-112]]:[[-68,-38],[68,-38],[34,-78],[0,-100],[-34,-78]],'#f0b050',E,3);
      linha([[0,-196],[0,c?-148:-100]],'#ffd890',a?7:4);for(let i=0;i<5;i++)ret(-6+rnd(i+a*5)*12,-190+i*18+(a?8:0),4,5,'#fff0c0');
      linha([[-48,-330],[-44,-270],[-18,-228]],'#fff',5);for(const y of [-362,-18]){cx(0,y+18,226,30,'#a06a3a',6);for(const x of [-80,0,80])elipse(x,y+3,6,6,'#ffd870',E,0,3)}
      elipse(0,-386,20,18,C[c],E,0,4);luz(0,-386,44,40,C[c],a?.9:.5)}},
    // torre do relógio afundada e torta
    {w:280,h:420,luz:'#8ab8ff',d(a,c){g.save();g.rotate(c?.13:-.13);poli([[-60,20],[60,20],[54,-270],[-54,-270]],'#5a4a52',E,7);poli([[24,20],[60,20],[54,-270],[24,-270]],'#40343e');
        for(let y=-40;y>-170;y-=42)for(const x of [-30,14]){ret(x-4,y-26,26,30,E);ret(x,y-22,18,22,a^((x>0)&1)?'#ffd870':'#2a1c22')}
        elipse(0,-214,42,42,'#f0e0c0',E,0,6);linha([[0,-214],[0,a?-244:-240]],E,6);linha([[0,-214],[a?24:18,-206]],E,7);elipse(0,-214,5,5,'#c22',E,0,2);
        poli([[-72,-268],[72,-268],[10,-362],[-6,-362]],'#7a2418',E,7);linha([[2,-362],[2,-392]],E,8);elipse(2,-396,8,8,'#ffd870',E,0,3);
        linha([[-40,-150],[-20,-120],[-32,-92],[-14,-66]],E,4);g.restore();for(const [x,r] of [[-84,56],[30,70],[92,44]])pedra(x,6,r,'#3a2318')}},
    // pilar de raízes com uma gaiola e uma luz presa
    {w:270,h:420,luz:'#1fe0b8',d(a,c){const p=[],q=[];for(let i=0;i<=12;i++){p.push([-66+Math.sin(i*.8)*24,-i*32]);q.push([-66+Math.sin(i*.8+Math.PI)*24,-i*32])}li(p,R,24,9);li(q,M_,18,9);
      li([[-66,-370],[-10,-402],[52,-380],[64,-330]],R,20,9);li([[-66,-200],[-104,-232],[-118,-278]],R,10,7);linha([[64,-326],[64,-270]],E,9);linha([[64,-326],[64,-270]],'#9aa4b8',3);
      luz(64,-200,86,96,a?'#d8fff4':'#1fe0b8',a?.95:.65);elipse(64,-198,a?30:24,a?34:28,'#eafff8');olhos(64,-202,9,5,'#fff',a);
      for(const x of [-50,-25,0,25,50])li([[64+x*.4,-270],[64+x,-240],[64+x,-150],[64+x*.6,-132]],'#4a4450',5,6);li([[10,-240],[118,-240]],'#8a94a8',6,6);li([[14,-150],[114,-150]],'#8a94a8',6,6);
      for(const [x,y,h] of [[-110,0,60],[-30,0,44]])cristal(x,y,h,22,C[c?0:2],a)}}],
  arco:{w:800,h:730,luz:'#ffb45a',d(a){portal(600,s=>{li([[0,0],[0,-592]],M_,42,9);for(let i=1;i<6;i++)linha([[-16,-i*96],[16,-i*96-14]],'#5a3822',4);
        for(let i=0;i<4;i++)cx(0,-70-i*150,56,16,'#4a4450',3);const p=[];for(let i=0;i<=14;i++)p.push([s*(26+Math.sin(i*1.3)*14),-i*40]);li(p,R,11,7);cristal(s*34,2,90,30,C[s>0?1:0],a)},
    ()=>{li([[-376,-6],[376,-6]],'#a06a3a',54,10);for(let i=-10;i<=10;i+=2)elipse(i*32,-6,6,6,'#9aa4b8',E,0,3);
      const p=[];for(let i=-10;i<=10;i++)p.push([i*35,-34+Math.sin(i*1.7)*13]);li(p,R,14,8);
      for(const x of [-230,0,230]){linha([[x,20],[x,x?52:40]],E,7);const y=x?78:66;luz(x,y,66,66,'#ffb040',a?.95:.6);poli([[x-22,y-24],[x+22,y-24],[x+16,y+24],[x-16,y+24]],'#ffd870',E,5);elipse(x,y+2,6,a?15:11,'#fff8d0');poli([[x-27,y-25],[x,y-42],[x+27,y-25]],'#5a4a48',E,4)}
      lampadas([-10,-7,-4,4,7,10].map(i=>[i*33,26]),a,['#ff4326','#1fe0b8'],8)})}},
  voadores:[
    // morcegos
    {w:150,h:100,ritmo:10,d(a,c){const k=['#4a3a6a','#6a3050','#3a4a70'][c];for(const s of [-1,1]){g.save();g.scale(s,1);poli(a?[[6,-4],[36,8],[68,34],[46,26],[36,36],[24,20],[8,14]]:[[6,-4],[30,-36],[70,-40],[54,-22],[46,-28],[30,-8],[8,10]],k,E,3.5);g.restore()}elipse(0,4,16,19,k,E,0,3.5);for(const s of [-1,1])poli([[s*4,-12],[s*16,-30],[s*16,-6]],k,E,3);olhos(0,0,7,4,'#ffd870')}},
    // brasas subindo
    {w:60,h:80,modo:'sobe',d(a,c){const k=['#ff9a30','#ff4326','#ffd870'][c];luz(0,0,28,34,k,a?.9:.6);poli([[-9,6],[a?3:-3,-22],[9,6],[0,16]],k,E,2);elipse(0,5,4,7,'#fff6d0')}},
    // torrões e lascas caindo
    {w:70,h:70,modo:'cai',d(a,c){if(c===2){poli([[-26,-8],[24,-14],[28,4],[-20,12]],M_,E,3);linha([[-18,-1],[18,-6]],'#5a3822',3)}else poli([[-20,4],[-12,-18],[10,-22],[24,-4],[12,18],[-10,16]],c?'#47291a':'#6a4226',E,3.5)}}]})})();
