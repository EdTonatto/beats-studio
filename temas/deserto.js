/* ================= DESERTO: uma festa no meio das dunas que na verdade é uma guerra; o sol é um globo de espelhos, os convidados são bombas de chapeuzinho e soldadinhos de plástico, os engravatados mandam de longe; nos dourados o sol estoura em raios ================= */
TEMAS.deserto={
  nevoa:'#4a2a18',nevoaMax:.7,amb:1,vinheta:.55,
  cores:[['#12cfc0','#04504e','#c4fff4'],['#f0452a','#701206','#ffc4a8']],destaque:'#ff9a2e',barra:'#e8cfa0',
  intro:['BRING YOUR','OWN BEATS'],unidade:'BLASTS',elogios:['BOOM!','DANCE!','MARCH!','LOUDER!','DIRECT HIT!'],ouroTxt:['KABOOM!','PARTY ON!','DETONATE!'],
  // ícones: globo de espelhos (festa) e bomba de pavio (guerra)
  icones:[()=>{const E='#043432';linha([[0,-42],[0,-30]],E,6);elipse(0,3,33,33,'#fff',E,0,6);g.save();g.beginPath();g.arc(0,3,30,0,TAU);g.clip();
      for(let j=-2;j<=2;j++)linha([[-34,3+j*12],[34,3+j*12]],E,3);for(const r of [8,21])elipse(0,3,r,31,null,E,0,3);linha([[0,-30],[0,36]],E,3);ret(-20,-20,11,10,'#12cfc0');ret(9,5,11,10,'#12cfc0');ret(-20,17,11,9,'#12cfc0');g.restore();brilho(22,-20,13,'#fff')},
    ()=>{const E='#3a0802';elipse(-4,10,28,28,'#fff',E,0,6);g.save();g.translate(14,-14);g.rotate(.75);ret(-11,-9,22,15,E);ret(-7,-6,14,9,'#fff');g.restore();
      g.beginPath();g.moveTo(19,-20);g.quadraticCurveTo(24,-38,36,-28);g.strokeStyle=E;g.lineWidth=6;g.stroke();estrela(35,-28,14,'#fff',E,7,.5);elipse(-13,7,5,7,E);elipse(5,7,5,7,E);linha([[-22,-6],[-9,-1]],E,5);linha([[13,-6],[1,-1]],E,5);linha([[-13,24],[-4,20],[6,24]],E,5)}],
  texBotao:(u,v)=>(fbm(u,v,5,5,3)-.5)*.75+(((u*6%1)<.08||(v*6%1)<.08)?-.22:0),
  // pista: piso de danceteria aceso, gasto e coberto de areia, com marca de esteira de tanque; borda: cinta de munição
  pistaPx(u,v,x,y){const a=borda(u);
    if(a>236&&a<276){if(a<240||a>272)return [16,10,4,0];const q=(v*72)%1;
      if(q<.14||q>.86)return [22,18,10,0];const c=Math.abs(q-.5)*2.7,k=1-c*c*.75,p=(a-240)/32;
      if(p<.62)return [214*k,150*k,44*k,55*k];if(p<.7)return [90*k,56*k,16*k,0];return [196*k,92*k,50*k,30*k]}
    if(a>=276)return pal(['#2a1608','#3c220e','#563416','#744a20'],fbm(u,v,90,200,4)*1.4-.25,x,y);
    const cu=u*580/72,cv=v*56,fu=cu%1,fv=cv%1,id=h2(Math.floor(cu),Math.floor(cv));
    const areia=fbm(u,v,8,60,4)+(a>190?(a-190)/300:0);
    if(areia>.6)return pal(['#2c1a0c','#3e2612','#50331a'],fbm(u,v,120,400,2)*1.3-.2+(areia-.6),x,y);
    // marca de esteira no meio
    if(Math.abs(a-34)<15&&areia>.38){const z=((v*220+(a-34)/40)%1+1)%1;if(z<.42)return [12,10,9,0]}
    if(fu<.05||fv<.05)return [6,8,10,0];
    const n=fbm(u,v,60,160,3),bo=Math.min(fu,1-fu,fv,1-fv);
    if(id>.86)return [18+n*22,58+n*40,58+n*34,bo>.12?70:20];if(id<.12)return [70+n*40,30+n*18,14,bo>.12?64:20];
    return pal(['#0c1216','#121b20','#1a262c','#24333a'],n*.9+id*.3-.2,x,y)},
  // chão: areia ondulada de vento com confete
  chaoPx(u,v,x,y){const q=h2(x>>2,y>>4);if(q>.9965)return [[24,190,176],[240,90,50],[250,200,70],[240,235,210]][Math.floor(h2(y>>4,x>>2)*4)].concat(40);
    const on=Math.sin((v*150+fbm(u,v,6,24,3)*5+u*3*2)*TAU)*.5+.5;
    return pal(['#4e2a10','#6e3f18','#935a24','#b87a36','#d49a50'],on*.42+fbm(u,v,40,160,4)*.75-.12,x,y)},
  prepara(){this.fundo=ceuDe(['#031418','#07272c','#0f444a','#3c6a5c','#a8803c','#f09a38','#ffd483'],.16);
    this.nv=nuvens(HOR-40,6,.5,['#5a2a14','#a04e1c','#e08a34','#ffc870']);
    this.fumo=nuvens(200,5,.52,['#0a0c0c','#141616','#22201c']);
    this.duna1=serra(96,3,.62,.34,['#5a2c12','#80421a','#a85e26'],'#f0a850',0);
    this.duna2=serra(62,5,.55,.3,['#2e160a','#42200e','#5a2e14'],'#b8702c',0);
    // sol-globo de espelhos
    this.sol=sprite(200,200,100,100,()=>{elipse(0,0,86,86,'#ffb43a');g.save();g.beginPath();g.arc(0,0,86,0,TAU);g.clip();
      for(let j=-8;j<8;j++){const a0=j/8*Math.PI/2,a1=(j+1)/8*Math.PI/2,y0=Math.sin(a0)*86,y1=Math.sin(a1)*86,r=Math.cos((a0+a1)/2)*86,n=Math.max(4,Math.round(r/6));
        for(let i=0;i<n;i++){const b0=(i/n-.5)*Math.PI,b1=((i+1)/n-.5)*Math.PI,x0=Math.sin(b0)*r,x1=Math.sin(b1)*r,q=h2(i+j*31,j+40)+(-(x0+y0)/400);
          ret(x0+.6,y0+.6,x1-x0-1,y1-y0-1,q>.86?'#ffffff':q>.62?'#ffe9a8':q>.38?'#ffc650':q>.18?'#f49a2c':'#d2701a')}}
      g.restore();elipse(0,0,86,86,null,'#7a3208',0,4)},{grao:.05,vol:.2})},
  palmeira(x,y,h,k,t,v){const b=Math.sin(t*1.4+k)*5;linha([[x,y],[x+b*.4,y-h*.5],[x+b,y-h]],'#1c0e06',6);
    for(let i=0;i<7;i++){const a=-Math.PI*(i/6),r=30+(k%3)*4,dx=Math.cos(a)*r,dy=Math.sin(a)*r*.5;linha([[x+b,y-h],[x+b+dx*.6,y-h+dy-6],[x+b+dx,y-h+dy+10+Math.sin(t*3+i)*2]],'#14281a',5)}
    for(let i=0;i<5;i++)ret(x+b*(i/5)-2+(i%2?3:-3),y-h*(i+.5)/5,4,4,(i+Math.floor(t*4))%2?['#12cfc0','#ffd060','#f0452a'][(i+k)%3]:'#3a2010')},
  ceu(t,p,e,i,go,v){const sx=-v*34,E='#140a04',bt=t*M.bpm/60,cx_=W/2+sx*.45,cy=176,ab=go<2.2?suave(go/.12)*(1-suave((go-1)/1.2)):0;
    g.drawImage(this.fundo,0,0);
    for(let k=0;k<46;k++){const y=rnd(k+3)*130;g.globalAlpha=(.3+.7*Math.abs(Math.sin(t*2+k)))*(1-y/150);ret(rnd(k)*W,y,k%7?2:3,k%7?2:3,'#e8fff4')}g.globalAlpha=1;
    // raios do sol, sempre girando; estouram no dourado
    soma(.16+p.v*.12+ab*.4,()=>{for(let k=0;k<14;k++){const a=k/14*TAU+t*.12,w=.07+ab*.07,R=330+ab*240;poli([[cx_,cy],[cx_+Math.cos(a-w)*R,cy+Math.sin(a-w)*R],[cx_+Math.cos(a+w)*R,cy+Math.sin(a+w)*R]],k%2?'#ffb040':'#ff6a24')}});
    rola(this.nv,t*10+sx,10);
    luz(cx_,cy,190+ab*150,190+ab*120,'#ffa030',.55+p.v*.25+ab*.3);
    poe(this.sol,cx_,cy,1+p.v*.035+ab*.16,Math.sin(t*.4)*.05);
    for(let k=0;k<9;k++){const f=mod(t*.8+rnd(k),1),a=rnd(k+Math.floor(t*.8+rnd(k))*3)*TAU,r=rnd(k*5+2)*72;brilho(cx_+Math.cos(a)*r,cy+Math.sin(a)*r,Math.sin(f*Math.PI)*(9+ab*12),'#fff')}
    // reflexos do globo varrendo o céu
    soma(.3+p.v*.35,()=>{for(let k=0;k<26;k++){const a=k*2.4+t*(.25+rnd(k)*.2),r=110+rnd(k+5)*230,x=cx_+Math.cos(a)*r,y=cy+Math.sin(a)*r*.62;if(y<HOR-20)poli([[x-4,y-3],[x+4,y-4],[x+5,y+3],[x-3,y+4]],['#12cfc0','#ffd880','#ff7a4a'][k%3])}});
    // holofotes / canhões antiaéreos: festa e guerra são a mesma luz
    soma(.17+i*.12+p.v*.08,()=>{for(let k=0;k<4;k++){const x=[40,175,370,505][k]+sx,a=-Math.PI/2+Math.sin(t*(.5+k*.11)+k*2)*.5;poli([[x-4,HOR-30],[x+4,HOR-30],[x+Math.cos(a+.07)*360,HOR-30+Math.sin(a+.07)*360],[x+Math.cos(a-.07)*360,HOR-30+Math.sin(a-.07)*360]],k%2?'#ff8a5a':'#8afff0')}});
    // fumaça de poço queimando, mais forte no trecho pesado
    g.globalAlpha=.35+i*.4;rola(this.fumo,-t*20+sx+200,-46);g.globalAlpha=1;
    rola(this.duna1,sx*.5,HOR-92);
    for(const [x,h,k] of [[34,70,1],[92,50,2],[448,54,3],[506,74,4]])this.palmeira(x+sx*.7,HOR-8,h,k,t,p.v);
    // caravana: camelos e tanques de brinquedo passando na crista da duna
    for(let k=0;k<7;k++){const x=mod(k*96+t*13+sx*.7,W+120)-60,y=HOR-46+Math.sin(x*.02)*7,b=Math.abs(Math.sin(bt*Math.PI/2+k))*3;
      if(k%2){ret(x-15,y-8,30,8,E);ret(x-8,y-15,15,8,E);linha([[x+6,y-12],[x+24,y-15]],E,3);if(mod(Math.floor(bt)+k,4)===0)luz(x+27,y-15,15,15,'#ffb040',1-mod(bt,1));ret(x-1,y-24,1.5,9,E);poli([[x,y-24],[x+9,y-21],[x,y-18]],'#12cfc0')}
      else{elipse(x,y-14-b,11,6,E);elipse(x-3,y-20-b,5,5,E);linha([[x+9,y-15-b],[x+15,y-26-b],[x+21,y-26-b]],E,4);for(const q of [-7,-3,4,8])linha([[x+q,y-11-b],[x+q+Math.sin(t*6+q)*2,y]],E,2);poli([[x-6,y-25-b],[x-3,y-34-b],[x,y-25-b]],'#f0452a')}}
    rola(this.duna2,sx*.8+300,HOR-56);
    // multidão miúda na linha do horizonte, de braços para cima
    for(let k=0;k<54;k++){const x=k*10.4-6+sx*.9,q=rnd(k*3),y=HOR+2-Math.abs(Math.sin(bt*Math.PI/2+q*1.2))*(3+7*i)-(go<.9?Math.sin(go/.9*Math.PI)*12:0),h=17+q*9;ret(x-3,y-h,6,h,E);elipse(x,y-h-3,4,4,E);linha([[x-4,y-h+4],[x-7,y-h-7+q*5]],E,2);linha([[x+4,y-h+4],[x+7,y-h-9+q*5]],E,2);if(k%5===0)ret(x+6,y-h-12,3,3,['#12cfc0','#ffd060','#f0452a'][k%3])}
    // varal de bandeirinhas e lâmpadas
    for(let l=0;l<2;l++){const pts=[];for(let k=0;k<=18;k++){const f=k/18;pts.push([f*W,64+l*34+Math.sin(f*Math.PI*(2+l))*20+Math.sin(t*2+k*.7+l)*2])}linha(pts,'#1c0e06',2);
      pts.forEach(([x,y],k)=>{if(k%2){const c=['#12cfc0','#f0452a','#ffd060'][(k>>1)%3];poli([[x-8,y],[x+8,y],[x+Math.sin(t*3+k)*3,y+15]],c,E,2)}else if(mod(k/2+Math.floor(bt),2)===0)luz(x,y+3,14,14,'#ffd880',.9)})}},
  neblina(t,p,e,i){const q=g.createLinearGradient(0,HOR-20,0,HOR+84);q.addColorStop(0,'rgba(240,150,60,0)');q.addColorStop(.26,`rgba(${mix(236,240,i)|0},${mix(160,96,i)|0},${mix(80,44,i)|0},${.34+p.v*.14*e})`);q.addColorStop(1,'rgba(74,42,24,0)');g.fillStyle=q;g.fillRect(-12,HOR-20,W+24,104)},

  /* bonecos: base em 0,0 */
  chapeu(x,y,k,c,a){const E='#140a04';poli([[x-13*k,y],[x+13*k,y],[x+2*k,y-32*k]],c,E,3);linha([[x-8*k,y-9*k],[x+7*k,y-14*k]],'#fff6d8',3*k);elipse(x+2*k,y-33*k,(a?7:5)*k,(a?7:5)*k,'#ffd060',E,0,2)},
  // bomba convidada: redonda, de chapéu de festa e pavio aceso
  bomba(a,c){const E='#140a04',y=a?-10:0,cor=['#2c3a40','#7a2214','#1c5a56'][c],l=['#5a727a','#c04a30','#38a098'][c];
    for(const s of [-1,1]){KIT.li([[s*14,-24+y],[s*(a?24:16),-6]],cor,7);elipse(s*(a?28:20),-4,12,6,'#ffd060',E,0,3);const m=a?[s*54,-96+y]:[s*50,-36+y];KIT.li([[s*34,-56+y],[s*(a?50:52),-(a?72:54)+y],m],cor,7);elipse(m[0],m[1],7,7,'#fff6e0',E,0,3)}
    elipse(0,-56+y,40,39,cor,E,0,5);elipse(-14,-72+y,13,9,l,null,-.6);elipse(-18,-76+y,5,3,'#fff',null,-.6);
    KIT.olhos(0,-60+y,14,a?9:8,'#fff',a);if(a){elipse(0,-38+y,15,11,'#3a0804',E,0,3);elipse(0,-32+y,8,4,'#ff6a4a')}else{linha([[-13,-42+y],[-5,-36+y],[6,-36+y],[14,-43+y]],E,4)}
    linha([[-26,-76+y],[-8,-71+y]],E,4);linha([[26,-76+y],[8,-71+y]],E,4);
    KIT.cx(0,-91+y,22,11,'#8a949a',3);this.chapeu(-19,-88+y,.85,['#f0452a','#12cfc0','#ff9a2e'][c],a);
    KIT.li([[2,-102+y],[10,-116+y],[24,-118+y]],'#e8cfa0',4,4);luz(26,-119+y,24,24,'#ffb040',.9);estrela(26,-119+y,a?13:9,'#ffe890','#d2500c',7,.45,a*.4)},
  // soldadinho de plástico com base; na batida levanta o rifle, que é uma guitarra
  soldado(a,c){const E='#0c1408',cor=['#5c8a3a','#b89a58','#3e7a74'][c],l=['#8cc05a','#e4c888','#6ab8ae'][c],y=0;
    elipse(0,-4,44,9,cor,E,0,4);elipse(-6,-6,28,4,l);
    for(const s of [-1,1]){KIT.li([[s*7,-50],[s*(a?22:15),-28],[s*20,-10]],cor,12);elipse(s*23,-9,12,6,cor,E,0,3)}
    poli([[-18,-46],[18,-46],[22,-92],[-22,-92]],cor,E,4);ret(-18,-56,36,7,E);ret(-16,-55,32,4,l);ret(-14,-84,11,12,l);ret(4,-84,11,12,l);
    g.save();g.translate(a?6:0,a?-96:-70);g.rotate(a?-.9:-.35);KIT.li([[-8,0],[52,0]],cor,6);poli([[-34,-12],[-14,-8],[-8,-14],[2,-9],[2,9],[-8,14],[-14,8],[-34,13],[-28,0]],l,E,3.5);elipse(-12,0,4,4,E);ret(48,-6,14,12,E);ret(50,-4,10,8,l);g.restore();
    KIT.li([[-20,-88],a?[-34,-104]:[-34,-72],a?[-16,-112]:[-18,-66]],cor,9);KIT.li([[20,-88],[34,a?-106:-76],a?[30,-124]:[18,-80]],cor,9);
    elipse(0,-106,16,16,cor,E,0,4);KIT.boca(0,-98,5,a,'#1a2a10');ret(-9,-108,6,4,E);ret(3,-108,6,4,E);
    g.beginPath();g.ellipse(0,-113,24,19,0,Math.PI,TAU);g.closePath();g.fillStyle=cor;g.fill();g.strokeStyle=E;g.lineWidth=4;g.stroke();ret(-28,-116,56,6,E);ret(-26,-115,52,3,l);elipse(-8,-124,6,3,l,null,-.4)},
  // engravatado: terno vazio por dentro, cabeça de saco de dinheiro e telefone na mão
  chefe(a,c){const E='#140a04',y=a?-4:0,t=['#20303a','#3a1c14','#2a2a22'][c];
    for(const s of [-1,1]){KIT.li([[s*10,-36+y],[s*(a?18:12),-5]],t,11);elipse(s*(a?22:16),-3,12,5,'#0c0a08',E,0,3)}
    poli([[-24,-32+y],[24,-32+y],[30,-86+y],[-30,-86+y]],t,E,5);poli([[-10,-86+y],[10,-86+y],[0,-50+y]],'#f4ead0',E,2.5);poli([[-4,-84+y],[4,-84+y],[6,-62+y],[0,-54+y],[-6,-62+y]],'#f0452a',E,2);elipse(-19,-72+y,4,4,'#ffd060',E,0,2);
    KIT.li([[-27,-80+y],[-46,-64+y],a?[-52,-98+y]:[-30,-52+y]],t,11);elipse(a?-52:-30,(a?-102:-52)+y,7,7,'#fff6e0',E,0,3);
    KIT.li([[27,-80+y],[46,-78+y],[34,-102+y]],t,11);poli([[24,-124+y],[34,-126+y],[42,-94+y],[32,-92+y]],'#f0452a',E,3);
    // saco de dinheiro
    poli([[-24,-92+y],[24,-92+y],[30,-112+y],[14,-138+y],[-14,-138+y],[-30,-112+y]],'#c8a060',E,5);poli([[-14,-138+y],[-20,-156+y],[-6,-150+y],[2,-158+y],[8,-150+y],[20,-155+y],[14,-138+y]],'#e0bc7c',E,4);ret(-15,-141+y,30,6,'#8a5a20');
    ret(-22,-122+y,18,10,E);ret(4,-122+y,18,10,E);ret(-4,-120+y,8,3,E);ret(-19,-120+y,6,3,'#8afff0');ret(7,-120+y,6,3,'#8afff0');KIT.boca(0,-101+y,8,a,'#4a1008');if(a)ret(-5,-106+y,10,3,'#ffd060')},
  camelo(a,c){const E='#140a04',y=a?-6:0,cor=['#c88a44','#a86a30','#dcb070'][c],l='#f0cc90';
    for(const [x,q] of [[-34,1],[-20,-1],[16,1],[30,-1]])KIT.li([[x,-46+y],[x+(a?q*7:0),-24],[x+(a?q*3:0),-4]],cor,8);
    KIT.li([[-46,-58+y],[-58,-40+y+(a?-14:0)]],cor,4);elipse(-4,-58+y,46,22,cor,E,0,5);elipse(-18,-80+y,17,19,cor,E,0,5);elipse(12,-79+y,15,17,cor,E,0,5);elipse(-4,-64+y,38,13,cor);
    poli([[-16,-88+y],[14,-88+y],[20,-52+y],[-22,-52+y]],'#f0452a',E,4);for(let k=0;k<4;k++){ret(-16+k*9,-78+y,5,16,k%2?'#ffd060':'#12cfc0');elipse(-17+k*11,-50+y,3.5,4,'#ffd060',E,0,2)}
    KIT.li([[36,-62+y],[54,-78+y],[52,-112+y]],cor,15);elipse(62,-120+y,22,13,cor,E,.12,4);elipse(76,-114+y,11,9,l,E,.1,3);ret(46,-129+y,30,10,E);ret(49,-127+y,10,5,a?'#ffd060':'#12cfc0');ret(63,-127+y,10,5,a?'#ffd060':'#12cfc0');elipse(43,-128+y,5,8,cor,E,-.6,3);if(a)elipse(78,-106+y,6,5,'#5a1408',E,0,2);else linha([[70,-108+y],[82,-109+y]],E,3);this.chapeu(56,-131+y,.8,'#12cfc0',a)},
  // tanque transformado em sistema de som: o cano solta confete
  tanque(a){const E='#140a04';for(const x of [-58,-30,-2,26,54])elipse(x,-14,13,13,'#2c3428',E,0,4);poli([[-80,-14],[-66,-30],[62,-30],[78,-14],[62,-2],[-66,-2]],null,E,6);for(const x of [-58,-30,-2,26,54]){elipse(x,-14,5,5,'#a8b08a')}
    poli([[-78,-28],[-64,-60],[58,-60],[76,-28]],'#6a7440',E,5);linha([[-62,-54],[56,-54]],'#a0ac68',4);
    for(const x of [-42,0,42]){elipse(x,-43,13+(a?2:0),12+(a?2:0),'#1a1c14',E,0,3);elipse(x,-43,8,7,'#4a5038');elipse(x,-43,4,4,a?'#ffd060':'#12cfc0')}
    poli([[-42,-60],[-32,-94],[28,-94],[38,-60]],'#7e8a4c',E,5);estrela(-4,-77,12,'#f4ead0',E);KIT.li([[34,-80],[86,-100]],'#7e8a4c',9,7);KIT.cx(90,-93,15,19,'#5a6434',4);
    if(a){luz(102,-108,40,40,'#ffb040',.9);for(let k=0;k<11;k++){const q=-.35-(k%5-2)*.22,r=18+rnd(k)*40;ret(96+Math.cos(q)*r,-104+Math.sin(q)*r,6,6,['#12cfc0','#f0452a','#ffd060','#fff'][k%4])}}
    KIT.li([[-20,-94],[-20,-128]],'#a8b08a',3,4);poli([[-20,-128],[6,-119],[-20,-110]],a?'#f0452a':'#12cfc0',E,3)},
  cacto(a,c){const E='#0a1a10',v='#2e8a56',l='#6ac888';KIT.li([[0,0],[0,-104]],v,25,8);KIT.li([[0,-40],[-34,-44],[-34,-(a?92:80)]],v,14,8);KIT.li([[0,-54],[32,-58],[32,-(a?84:98)]],v,14,8);linha([[-6,-8],[-6,-102]],l,3);linha([[4,-8],[4,-102]],'#1c6038',3);
    KIT.lampadas([[-12,-22],[2,-29],[13,-36],[-11,-52],[2,-60],[13,-68],[-34,-60],[32,-72]],a,['#ffd060','#f0452a','#12cfc0'],4.5);KIT.olhos(0,-90,7,4.5,'#fff',a);KIT.boca(0,-78,6,a);this.chapeu(0,-112,.9,['#f0452a','#ff9a2e','#12cfc0'][c],a)},
  nObjetos:6,
  objeto(tp,t,v,k,lado,go){const b=go<1.6?1:mod(Math.floor(t*M.bpm/60+k),2);g.save();if(go<1.6)g.translate(0,-Math.abs(Math.sin(go*6))*18);const c=mod(k,3);
    if(tp===0){g.scale(1.25,1.25);this.bomba(b,c)}
    else if(tp===1){g.scale(1.15,1.15);this.soldado(b,c)}
    else if(tp===2){g.scale(-lado,1);this.tanque(go<1.6||v>.45?1:0)}
    else if(tp===3){g.scale(1.05,1.05);this.chefe(b,c)}
    else if(tp===4){g.scale(-lado*1.05,1.05);this.camelo(b,c)}
    else{g.scale(1.3,1.3);this.cacto(b,c)}g.restore()},
  // cápsula de canhão usada como vela da festa
  poste(t,v,k,lado,go){const E='#140a04';poli([[-9,0],[9,0],[9,-34],[5,-44],[-5,-44],[-9,-34]],'#c88a2c',E,3);ret(-11,-6,22,6,'#8a5a18');linha([[-4,-8],[-4,-34]],'#ffe098',3);chama(0,-42,13,24+v*12+(go<1.5?16:0),t,k);luz(0,-56,34,34,lado<0?'#12cfc0':'#ff7a30',.35+v*.6)},
  // estilhaços: confete, estrelinha de lata e brasa
  particula(x,y,d,vida,i,c,r){const z=(7+r*9)*vida+3;g.save();g.translate(x,y);g.rotate(d*8*(r-.5)*2+i);
    if(i%3===0){g.scale(Math.cos(d*14+i),1);ret(-z*.7,-z*.4,z*1.4,z*.8,['#ffd060','#12cfc0','#f0452a','#fff6e0'][i%4])}
    else if(i%3===1)estrela(0,0,z,c[2],'#140a04');
    else{elipse(0,0,z*.7,z*.7,'#ff7a1e','#140a04',0,2);elipse(0,0,z*.32,z*.32,'#ffe8a0')}g.restore()},
  // areia soprada e confete caindo, só nas laterais
  frente(t,p,e,i){for(let k=0;k<30;k++){const s=k%2;if(k%3){const x=(s?W-50:50)+Math.sin(t*1.4+k)*42,y=mod(t*(50+rnd(k+4)*60)+rnd(k+8)*H,H*.9)+30;g.save();g.translate(x,y);g.rotate(t*2+k);g.scale(Math.cos(t*5+k),1);g.globalAlpha=.75;ret(-5,-3,10,6,['#12cfc0','#ffd060','#f0452a','#fff6e0'][k%4]);g.restore()}
      else{const f=mod(t*(.5+rnd(k)*.5)+rnd(k+2),1),y=330+rnd(k+6)*500;g.globalAlpha=(.2+.3*i)*Math.sin(f*Math.PI);linha([[f*W*1.2-60,y],[f*W*1.2+rnd(k)*40,y-4]],'#ffd8a0',2.5)}}g.globalAlpha=1},
  // capa: a bomba dona da festa, de óculos escuros, chapéu, pavio aceso e balde de granadas de festa
  mascote(t){const E='#140a04';luz(0,-140,220,200,'#ff9a2e',.6);
    for(const s of [-1,1]){KIT.li([[s*40,-46],[s*62,-14]],'#243238',18,10);elipse(s*78,-9,34,14,s<0?'#12cfc0':'#6a7440',E,0,6);linha([[s*78-20,-14],[s*78+14,-15]],'#fff',4)}
    KIT.li([[-92,-140],[-142,-176],[-126,-236]],'#243238',18,10);KIT.li([[92,-130],[142,-120],[150,-176]],'#243238',18,10);
    // microfone na mão esquerda, foguete-sinalizador na direita
    elipse(-126,-244,20,20,'#fff6e0',E,0,6);g.save();g.translate(-126,-250);g.rotate(-.3);KIT.cx(0,20,16,50,'#8a949a',5);elipse(0,-42,20,20,'#c8d0d0',E,0,5);for(const q of [-8,0,8]){linha([[-17,-42+q],[17,-42+q]],E,2);linha([[q,-60],[q,-25]],E,2)}g.restore();
    g.save();g.translate(152,-196);g.rotate(.25);KIT.cx(0,30,30,66,'#f0452a',6);poli([[-17,-36],[17,-36],[0,-70]],'#ffd060',E,6);ret(-13,-12,26,8,'#fff6e0');poli([[-15,30],[-30,44],[-15,10]],'#12cfc0',E,4);poli([[15,30],[30,44],[15,10]],'#12cfc0',E,4);g.restore();elipse(150,-182,20,20,'#fff6e0',E,0,6);
    elipse(0,-136,112,110,'#2c3a40',E,0,9);elipse(8,-128,96,94,'#24323a');elipse(-42,-196,34,20,'#6a868e',null,-.6);elipse(-52,-206,13,7,'#fff',null,-.6);
    // óculos com o sol refletido e sobrancelhas bravas
    for(const s of [-1,1]){poli([[s*8,-172],[s*84,-182],[s*78,-128],[s*46,-112],[s*14,-126]],'#0a0c10',E,6);poli([[s*16,-166],[s*76,-174],[s*72,-150],[s*16,-144]],'#ff9a2e');poli([[s*16,-166],[s*76,-174],[s*74,-164],[s*16,-156]],'#ffe098');linha([[s*(s<0?66:26),-132],[s*(s<0?48:44),-156]],'#fff',5)}
    linha([[-10,-164],[10,-164]],E,9);linha([[-92,-212],[-22,-190]],E,13);linha([[92,-212],[22,-190]],E,13);
    // boca gritando
    g.beginPath();g.moveTo(-50,-104);g.quadraticCurveTo(0,-88,50,-104);g.quadraticCurveTo(46,-42,0,-40);g.quadraticCurveTo(-46,-42,-50,-104);g.closePath();g.fillStyle='#3a0804';g.fill();g.strokeStyle=E;g.lineWidth=6;g.stroke();poli([[-42,-99],[42,-99],[36,-84],[-36,-84]],'#fff6e0',E,3);for(const x of [-20,0,20])linha([[x,-97],[x,-85]],E,3);elipse(0,-54,24,11,'#ff5a3a');
    // gola, chapéu e pavio
    g.save();g.translate(14,-240);KIT.cx(0,6,62,26,'#8a949a',7);ret(-26,-14,52,6,'#d8e0e0');KIT.li([[4,-20],[20,-56],[58,-60],[76,-84]],'#e8cfa0',9,9);luz(80,-88,60,60,'#ffb040',1);estrela(80,-88,34,'#ff8a1e',E,9,.5);estrela(80,-88,20,'#fff0a0',null,9,.5);g.restore();
    g.save();g.translate(-52,-228);g.rotate(-.35);poli([[-36,0],[36,0],[4,-86]],'#12cfc0',E,7);for(const [x,y,c] of [[-14,-14,'#ffd060'],[14,-18,'#f0452a'],[-2,-40,'#fff6e0'],[4,-62,'#ffd060']])elipse(x,y,6,6,c,E,0,2);estrela(4,-90,17,'#ffd060',E);g.restore()},
  // quem aperta: pé esquerdo de festa (tênis de lantejoula) e pé direito de guerra (bota de deserto). O motor espelha o segundo
  apertador(cor,a){return sprite(230,370,115,300,()=>{const E='#140a04',[c,esc_,cl]=cor,festa=cor[0]===this.cores[0][0];luz(0,-100,112,175,c,a?.75:.4);
    const forma=()=>{g.beginPath();g.moveTo(-36,-40);g.bezierCurveTo(-50,-92,-68,-136,-50,-180);g.bezierCurveTo(-32,-218,12,-238,40,-216);g.bezierCurveTo(64,-194,58,-156,40,-130);g.bezierCurveTo(24,-106,28,-78,34,-40);g.quadraticCurveTo(0,-22,-36,-40);g.closePath()};
    if(festa){
      // perna de calça boca de sino branca com faixa
      poli([[-34,-34],[34,-34],[58,84],[-56,84]],'#f0e6cc',E,6);poli([[-36,-20],[-26,-20],[-36,84],[-54,84]],c,E,3);for(let k=0;k<5;k++)estrela(-38-k*2.2,0+k*19,6,'#ffd060',null);linha([[14,-20],[26,80]],'rgba(90,60,20,.35)',4);
      forma();g.strokeStyle=E;g.lineWidth=22;g.stroke();forma();g.strokeStyle='#fff6e0';g.lineWidth=13;g.stroke();forma();g.fillStyle=c;g.fill();
      // lantejoulas
      g.save();forma();g.clip();for(let y=-240;y<-20;y+=11)for(let x=-72;x<70;x+=11){const q=h2(x+300+(a?7:0),y+600);elipse(x+((y/11)&1)*5.5,y,5.4,5.4,q>.88?'#ffffff':q>.55?cl:q>.25?c:esc_,'rgba(4,60,58,.55)',0,1.2)}g.restore();
      forma();g.strokeStyle=E;g.lineWidth=5;g.stroke();
      // biqueira de borracha, com o dedão do lado de dentro (+x)
      g.beginPath();g.moveTo(-50,-176);g.bezierCurveTo(-30,-216,12,-234,40,-212);g.bezierCurveTo(54,-200,56,-186,52,-174);g.quadraticCurveTo(6,-156,-50,-176);g.closePath();g.fillStyle='#fff6e0';g.fill();g.strokeStyle=E;g.lineWidth=5;g.stroke();for(let k=0;k<6;k++)linha([[-34+k*15,-180-k*2],[-30+k*14,-194-k*3]],'#c8b890',3);
      // língua e cadarço
      poli([[-20,-142],[16,-142],[20,-34],[-22,-34]],'#fff6e0',E,4);for(let k=0;k<4;k++){const y=-134+k*24;for(const [x1,x2] of [[-20,16],[16,-20]]){linha([[x1,y],[x2,y+18]],E,10);linha([[x1,y],[x2,y+18]],'#ffb23a',5)}}
      for(const s of [-1,1]){elipse(s*15-1,-34,14,8,null,E,s*.5,8);elipse(s*15-1,-34,14,8,null,'#ffb23a',s*.5,4)}
      // raio de lantejoula do lado de fora (-x)
      poli([[-52,-150],[-32,-128],[-42,-122],[-26,-92],[-50,-116],[-41,-122]],'#ffd060',E,3);
    }else{
      // calça camuflada
      poli([[-40,84],[-36,-30],[36,-30],[46,84]],'#8a7a4a',E,6);g.save();poli([[-38,82],[-34,-28],[34,-28],[44,82]]);g.clip();for(let k=0;k<13;k++)elipse(-36+rnd(k)*76,-24+rnd(k+6)*104,9+rnd(k+2)*11,6+rnd(k+9)*7,k%2?'#5a5a30':'#b8a468',null,rnd(k)*3);g.restore();
      poli([[-41,-8],[40,-8],[42,-64],[-43,-64]],esc_,E,6);ret(-43,-14,86,9,E);ret(-41,-12,82,4,cl);
      forma();g.strokeStyle=E;g.lineWidth=25;g.stroke();forma();g.strokeStyle='#5a3418';g.lineWidth=15;g.stroke();forma();g.fillStyle=c;g.fill();g.strokeStyle=E;g.lineWidth=5;g.stroke();
      for(const [x,y,r] of [[-60,-152,.3],[-57,-126,-.25],[-48,-100,-.25],[-20,-222,.9],[54,-170,-.3],[40,-126,.6],[30,-100,.15]]){g.save();g.translate(x,y);g.rotate(r);ret(-6,-5,12,10,E);g.restore()}
      // biqueira de aço amassada
      g.beginPath();g.moveTo(-50,-172);g.bezierCurveTo(-30,-214,12,-233,40,-210);g.bezierCurveTo(54,-198,55,-184,51,-170);g.quadraticCurveTo(4,-146,-50,-172);g.closePath();g.fillStyle='#a8aca0';g.fill();g.strokeStyle=E;g.lineWidth=5;g.stroke();linha([[-34,-186],[-10,-205],[18,-210]],'#fff',6);linha([[6,-184],[20,-178],[30,-186]],'#5a5e58',3);for(const x of [-34,-12,12,36])elipse(x,-164+Math.abs(x)*-.12,3.5,3.5,'#5a5e58',E,0,1.5);
      // zíper por dentro, fivelas por fora
      poli([[-20,-140],[14,-140],[18,-52],[-22,-52]],esc_,E,3);for(let k=0;k<4;k++){const y=-134+k*22;for(const [x1,x2] of [[-19,14],[14,-19]]){linha([[x1,y],[x2,y+17]],E,9);linha([[x1,y],[x2,y+17]],'#e8cfa0',4)}for(const x of [-21,16])elipse(x,y,4.5,4.5,'#ffd060',E,0,2)}
      for(const y of [-94,-34]){linha([[-48,y],[-16,y+6]],E,14);linha([[-48,y],[-16,y+6]],'#4a3018',8);KIT.cx(-42,y+10,18,18,'#ffd060',3);ret(-46,y-3,8,9,'#4a3018')}
      // plaquinha de identificação amarrada no cano
      linha([[8,-52],[22,-26],[30,-8]],'#d8e0e0',2.5);elipse(31,4,9,14,'#c8d0d0',E,-.3,3);linha([[27,0],[34,2]],E,2);linha([[27,6],[33,8]],E,2)}
    if(a)for(const s of [-1,1]){luz(s*74,-70,36,34,cl,.9);for(let i=0;i<3;i++)brilho(s*(78+i*8),-44-i*34,9-i*2,cl)}},{grao:.12,vol:.28})}
};

/* ---------- padrão cheio: bombas, soldadinhos, engravatados e camelos na festa; cavalo de petróleo, tenda-palácio e torre de som; portal de mísseis com faixa ---------- */
(()=>{const {E,cx,li,gente,bicho,portal,lampadas}=KIT,T=TEMAS.deserto,CF=['#ffd060','#12cfc0','#f0452a'];
  Object.assign(T,{atos:[['#16c8b4',.5],['#ff2a14',.62],['#2a7aff',.5],['#ffc020',.55],['#8ae020',.5]],giro:1.2,
  plateia:[
    {w:130,h:150,d(a,c){T.bomba(a,c)}},
    {w:140,h:155,d(a,c){T.soldado(a,c)}},
    {w:130,h:175,d(a,c){T.chefe(a,c)}},
    // convidada de lenço, óculos de sol e copo
    {w:110,h:135,d(a,c){gente(a,{p:['#c88a58','#8a5430','#e8b088'][c],r:['#ff9a2e','#12cfc0','#fff6e0'][c],c:'#3a2a1c',k:'#1c1410',t:['black','longo','coque'][c],s:c!==1,o:'#ffd060',pe:'#f0452a',m:(x,y,s,q)=>{if(s>0){poli([[x-6,y-6],[x+8,y-6],[x+5,y-22],[x-9,y-22]],'#8afff0',E,2.5);linha([[x,y-20],[x+8,y-32]],'#f0452a',3)}}})}},
    // suricato de capacete
    {w:100,h:135,d(a,c){bicho(a,{c:['#c89a58','#a87038','#e0c088'][c],b:'#f4e0b8',r:'urso',v:c===1?'#5a6434':0,h:y=>{g.beginPath();g.ellipse(0,-86+y,28,20,0,Math.PI,TAU);g.closePath();g.fillStyle=['#6a7440','#12a89c','#c03a20'][c];g.fill();g.strokeStyle=E;g.lineWidth=3.5;g.stroke();estrela(0,-95+y,7,'#ffd060',E)}})}},
    {w:180,h:170,lado:1,d(a,c){g.save();g.translate(-12,0);T.camelo(a,c);g.restore()}},
    {w:110,h:155,fixo:1,d(a,c){T.cacto(a,c)}},
    // caixote de "presente" militar com laço
    {w:110,h:110,fixo:1,d(a,c){cx(0,0,84,58,['#7a7a40','#a8743a','#4a6a5a'][c],5);for(const x of [-30,30])li([[x,-3],[x,-55]],'#3a2410',4,0);li([[0,-3],[0,-55]],CF[c],9,5);li([[-40,-30],[40,-30]],CF[c],9,5);for(const s of [-1,1])elipse(s*15,-68-(a?5:0),15,9,CF[c],E,s*.5,4);elipse(0,-62,7,7,CF[c],E,0,3);if(a){luz(0,-60,44,36,'#ffd060',.6);for(let k=0;k<6;k++)ret(-36+k*13,-78-rnd(k+c)*22,6,6,CF[k%3])}}}],
  marcos:[
    // cavalo de petróleo com globo de espelhos pendurado
    {w:330,h:400,luz:'#ff9a2e',d(a,c){cx(0,0,250,26,'#4a2c14',6);for(const s of [-1,1])li([[s*58,-24],[s*8,-236]],'#8a4a20',13,8);li([[-34,-110],[34,-110]],'#8a4a20',9,7);li([[-42,-80],[42,-80]],'#8a4a20',7,6);
      g.save();g.translate(0,-240);g.rotate(a?.16:-.12);li([[-112,0],[104,0]],c?'#1c8a80':'#d8602a',22,9);linha([[-104,-6],[96,-6]],'rgba(255,255,255,.4)',4);poli([[94,-34],[132,-22],[140,22],[108,46],[92,18]],c?'#1c8a80':'#d8602a',E,7);elipse(112,-6,8,8,a?'#ffd060':'#fff',E,0,4);cx(-112,44,54,66,'#3a4448',6);g.restore();
      const y=a?-196:-226;li([[122,y],[122,y+70]],'#d8d0b8',4,4);elipse(122,y+100,32,32,'#ffd880',E,0,6);for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++)if(i*i+j*j<6)ret(122+i*11-4,y+100+j*11-4,8,8,(i+j+a+4)%3?'#12cfc0':'#fff');elipse(0,-240,15,15,'#ffd060',E,0,5);
      lampadas([[-54,-30],[-44,-74],[-32,-118],[-22,-162],[54,-30],[44,-74],[32,-118],[22,-162]],a,CF,7);li([[-112,-20],[-112,-168]],'#5a3418',6,6);chama(-150,-24,40,120+a*26,a,3)}},
    // tenda-palácio de festa, listrada
    {w:330,h:410,luz:'#12cfc0',d(a,c){const A=c?'#1a9c90':'#d23c20',B='#f4e4bc';for(let k=0;k<8;k++){const x=-136+k*34;poli([[x,0],[x+34,0],[x+34,-150],[x,-150]],k%2?A:B,E,3)}
      poli([[-160,-146],[160,-146],[22,-300],[0,-340],[-22,-300]],A,E,7);for(const q of [-1,0,1])poli([[q*84-20,-150],[q*84+20,-150],[q*8+4,-306],[q*8-4,-306]],B,E,3);
      for(let k=0;k<10;k++)elipse(-144+k*32,-142,17,13,k%2?B:A,E,0,3);poli([[-40,0],[40,0],[34,-96],[0,-124],[-34,-96]],'#1a0c06',E,5);luz(0,-50,60,70,'#ffa030',.9);for(const s of [-1,1]){elipse(s*14,-36,8,8,E);poli([[s*14-9,0],[s*14+9,0],[s*14+7,-28],[s*14-7,-28]],E);linha([[s*14,-24],[s*(a?32:26),a?-56:-22]],E,5)}
      li([[0,-336],[0,-392]],'#d8d0b8',5,5);poli([[2,-392],[54+a*8,-376],[2,-358]],'#ffd060',E,5);lampadas([[-140,-164],[-104,-204],[-68,-244],[-34,-284],[34,-284],[68,-244],[104,-204],[140,-164]],a,CF,8);for(const s of [-1,1]){li([[s*150,0],[s*150,-170]],'#8a5a28',8,7);poli([[s*150,-170],[s*150+30,-160],[s*150,-148]],A,E,4)}}},
    // torre de som com holofotes e sirenes
    {w:260,h:420,luz:'#f0452a',d(a,c){for(const s of [-1,1])li([[s*100,0],[s*100,-340]],'#8a949a',9,7);for(let y=-20;y>-330;y-=52){li([[-100,y],[100,y-52]],'#5a646a',4,4);li([[100,y],[-100,y-52]],'#5a646a',4,4)}
      for(let j=0;j<4;j++){cx(0,-10-j*76,150,72,j%2?'#23281c':'#3c4426',6);for(const s of [-1,1]){elipse(s*36,-46-j*76,27+a*2,27+a*2,'#14160e',E,0,5);elipse(s*36,-46-j*76,17+a*2,17+a*2,'#4a5038');elipse(s*36,-46-j*76,8,8,CF[(j+a+(s>0?1:0))%3])}}
      cx(0,-318,230,30,c?'#1a9c90':'#c03a20',6);for(const x of [-84,-28,28,84]){poli([[x-16,-350],[x+16,-350],[x+22,-376],[x-22,-376]],'#3a4448',E,5);elipse(x,-377,19,8,(a+(x>0?1:0)+(Math.abs(x)>50?1:0))%2?'#fff4c0':'#ffa030',E,0,4)}for(const s of [-1,1]){elipse(s*110,-364,12,14,a?'#ff3018':'#5a1008',E,0,4);if(a)luz(s*110,-364,50,50,'#ff3018',.8)}}}],
  // portal: dois mísseis em pé segurando a faixa da festa
  arco:{w:840,h:650,luz:'#ffb040',d(a){portal(556,s=>{poli([[-52,0],[-30,-90],[30,-90],[52,0]],'#3a4448',E,6);poli([[-30,-60],[-74,-10],[-74,-120],[-30,-170]],'#12a89c',E,6);poli([[30,-60],[74,-10],[74,-120],[30,-170]],'#12a89c',E,6);
      cx(0,-70,64,400,'#c8b078',7);linha([[-20,-90],[-20,-456]],'rgba(255,255,255,.4)',8);for(const y of [-120,-330,-400])cx(0,y,64,24,'#d23c20',5);
      for(let k=0;k<7;k++)poli([[-32,-150-k*24],[-32,-162-k*24],[32,-176-k*24],[32,-164-k*24]],k%2?'#ffd060':'#12cfc0');
      poli([[-32,-468],[32,-468],[22,-520],[0,-570],[-22,-520]],'#d23c20',E,7);elipse(0,-494,11,11,a?'#fff4c0':'#ffa030',E,0,4);T.chapeu(0,-560,1.5,'#12cfc0',a);lampadas([[-42,-110],[-42,-210],[-42,-310],[-42,-410],[42,-110],[42,-210],[42,-310],[42,-410]],a,CF,8)},
      ()=>{li([[-316,18],[-160,40],[0,48],[160,40],[316,18]],'#5a3418',8,6);poli([[-230,-34],[-120,-20],[0,-14],[120,-20],[230,-34],[230,42],[120,56],[0,62],[-120,56],[-230,42]],'#f4e4bc',E,7);poli([[-230,-34],[-120,-20],[0,-14],[120,-20],[230,-34],[230,-24],[120,-10],[0,-4],[-120,-10],[-230,-24]],'#d23c20');
        for(const s of [-1,1]){estrela(s*212,8,14,'#12a89c',E);g.save();g.translate(s*160,56);g.scale(.62,.62);T.bomba(a,s<0?1:2);g.restore();estrela(s*106,20,14,'#ff9a2e',E)}
        for(let k=0;k<12;k++){const x=-286+k*52;if(Math.abs(x)<20||k===0||k===11)continue;poli([[x-15,58-Math.abs(x)*.05],[x+15,58-Math.abs(x)*.05],[x,88+(k+a)%2*6-Math.abs(x)*.05]],CF[k%3],E,4)}})}},
  voadores:[
    // caixa de presente de paraquedas
    {w:110,h:140,modo:'cai',ritmo:3,d(a,c){g.beginPath();g.ellipse(0,-20,46,40,0,Math.PI,TAU);g.closePath();g.fillStyle=CF[c];g.fill();g.strokeStyle=E;g.lineWidth=5;g.stroke();for(const x of [-16,16])linha([[x,-21],[x*.6,-56]],E,3);for(const x of [-44,-15,15,44])linha([[x,-20],[x*.25,28]],'#f4e4bc',2.5);cx(0,58,36,30,'#8a6a3a',4);li([[0,30],[0,56]],CF[(c+1)%3],6,3)}},
    // balão em forma de bomba
    {w:90,h:140,modo:'sobe',ritmo:3,d(a,c){linha([[0,14],[a?6:-6,36],[a?-5:5,62]],'#f4e4bc',3);elipse(0,-18,32,34,['#f0452a','#12cfc0','#ff9a2e'][c],E,0,5);elipse(-12,-32,8,11,'#fff',null,.5);poli([[-8,16],[8,16],[0,8]],CF[c],E,3);KIT.olhos(0,-20,10,5,'#fff',a);KIT.boca(0,-6,6,a);cx(0,-50,14,8,'#3a4448',3);estrela(8,-61,8,'#ffe890','#d2500c',7)}},
    // helicóptero de brinquedo com globo pendurado
    {w:170,h:130,ritmo:12,d(a,c){const q=['#6a7440','#1a9c90','#c8602a'][c];linha([[a?-66:-26,-44],[a?66:26,-44]],'#f4e4bc',6);li([[0,-44],[0,-28]],E,5,0);li([[-24,-10],[-74,-22]],q,10,6);elipse(-76,-24,a?5:13,a?13:5,'#f4e4bc',E,0,3);elipse(4,-8,36,22,q,E,0,5);poli([[14,-24],[36,-14],[38,-2],[12,-2]],'#8afff0',E,4);li([[-20,18],[34,18]],'#3a4448',5,4);linha([[4,18],[4,34]],'#f4e4bc',3);elipse(4,46,13,13,'#ffd880',E,0,4);ret(-2,38,6,6,'#fff');ret(5,46,6,6,'#12cfc0')}},
    // disco de vinil
    {w:80,h:80,modo:'gira',d(a,c){elipse(0,0,32,32,'#1a1c1e',E,0,4);elipse(0,0,23,23,null,'#4a5054',0,2);elipse(0,0,17,17,null,'#4a5054',0,2);elipse(0,0,11,11,CF[c],E,0,3);linha([[-24,-14],[-13,-8]],'#fff',3)}}]})})();
