/* ================= COFRE: a revolta de dois bancários; nos dourados o cofre abre e o alarme dispara ================= */
TEMAS.cofre={
  nevoa:'#081a18',nevoaMax:.72,amb:1,vinheta:.52,
  cores:[['#f2343f','#760a16','#ffc6c2'],['#2fd46c','#08592c','#d2ffe0']],destaque:'#8fffc0',barra:'#5fae8c',
  intro:['NO MORE','OVERTIME'],unidade:'BAGS',elogios:['PAID!','ROYAL!','CASH IN!','BIG TAKE!','CROWNED!'],ouroTxt:['JACKPOT!','PAYDAY!','VAULT OPEN'],
  // ícones: coroa de papel e saco de dinheiro
  icones:[()=>{const E='#200608';poli([[-30,22],[-34,-22],[-16,-4],[0,-34],[16,-4],[34,-22],[30,22]],'#fff',E,5);ret(-28,12,56,9,'#ffd23c');for(const x of [-16,0,16])elipse(x,4,4,4,'#f2343f',E,0,2)},
    ()=>{const E='#04200f';g.beginPath();g.moveTo(-10,-18);g.bezierCurveTo(-52,8,-40,40,0,38);g.bezierCurveTo(40,40,52,8,10,-18);g.closePath();g.fillStyle='#fff';g.fill();g.strokeStyle=E;g.lineWidth=5;g.stroke();
      poli([[-10,-18],[-19,-36],[0,-29],[19,-36],[10,-18]],'#fff',E,4);ret(-14,-22,28,7,'#ffd23c');linha([[10,2],[-7,3],[-7,11],[8,14],[8,22],[-10,23]],'#0b7a3a',5);linha([[0,-5],[0,30]],'#0b7a3a',4)}],
  texBotao:(u,v,x,y)=>{const r=Math.hypot(u,v);return (Math.abs(r-.72)<.07?.45:0)+((Math.atan2(v,u)*9/Math.PI+9)%1<.5&&r>.8?-.3:.04)+(h2(x>>2,y>>2)-.5)*.14},
  // pista: mármore verde-escuro com veios; borda: corrimão de latão com notas
  pistaPx(u,v,x,y){const a=borda(u);
    if(a>236&&a<276){if(a<242||a>270)return pal(['#241804','#6a4a10','#b08626','#f0d47a'],(v*64)%1<.5?.78:.4,x,y);
      const nu=(a-242)/28,nv=(v*56)%1;if(nv>.12&&nv<.88){if(nu<.12||nu>.88||nv<.2||nv>.8)return [20,90,52,0];
        if(Math.hypot((nu-.5)/.25,(nv-.5)/.22)<1)return [150,220,160,90];return pal(['#1c6a40','#2f8c58','#58ac74'],fbm(u,v,40,90,2),x,y)}return [7,22,18,0]}
    if(a>=276)return pal(['#03100d','#061a15','#0a251d'],fbm(u,v,20,150,3),x,y);
    const pu=(u*4)%1,pv=(v*24)%1;if(pu<.014||pv<.012)return [110,86,32,18];
    const veio=Math.abs(fbm(u,v,7,34,4)-.5);if(veio<.012)return [62,112,92,16];
    if(Math.abs(u-.5)<.006&&(v*80)%1<.4)return [240,205,110,140];
    return pal(['#03110e','#061a15','#0a251d','#103329'],fbm(u,v,24,70,3)*1.5-.35,x,y)},
  // chão: piso de xadrez do saguão
  chaoPx(u,v,x,y){const cu=10,cv=80,cx=Math.floor(u*cu),cy=Math.floor(v*cv),du=(u*cu)%1,dv=(v*cv)%1;
    if(du<.03||dv<.03)return [120,96,40,0];
    const n=fbm(u,v,30,220,3),veio=Math.abs(fbm(u,v,14,90,4)-.5)<.014;
    if((cx+cy)&1)return veio?[150,190,170,0]:pal(['#37574c','#4b7163','#689084'],n*1.6-.3,x,y);
    return veio?[40,80,66,0]:pal(['#040d0c','#081614','#0f241f'],n*1.6-.3,x,y)},
  prepara(){
    this.ceuA=ceuDe(['#010a0c','#041a1a','#072c28','#0d4438','#185c46','#3d7a52'],.08);
    this.ceuB=ceuDe(['#120306','#30060c','#5a0c14','#8a1a1c','#b84024','#e08a3a'],.12);
    // parede do saguão: janelões em arco com a cidade de noite
    this.parede=pintura(1080,HOR+24,3,(u,v,i,j)=>{const x=(u*1080)%180,y=v*(HOR+24);
      const dx=Math.abs(x-90),topo=108-Math.sqrt(Math.max(0,54*54-dx*dx));
      if(dx<54&&y>topo&&y<262){if(dx<3||Math.abs(y-150)<3||Math.abs(y-206)<3)return rgb('#5a4416');
        const c=Math.floor(u*90),alt=180+h2(c,5)*60;if(y>alt){const on=h2(Math.floor(u*360),Math.floor(y/9))>.78;return on&&(Math.floor(y/3)%3)&&(i%4)?rgb('#f4c860'):rgb('#08121c')}
        return pal(['#08101e','#122440','#24406a','#3e5c84'],y/262+(fbm(u,v,40,5,3)-.5)*.5,i,j)}
      if(dx<62&&y>topo-9&&y<270)return pal(['#5a4416','#9a7828','#d8b45a'],.9-dx/90,i,j);
      if(y<24)return pal(['#1c1404','#6a5018','#b89438'],(x%18<9?.7:.3),i,j);
      if(x<20||x>160)return pal(['#16322c','#2a544a','#447468','#6a9a8a'],((x+20)%180)/42+(fbm(u,v,90,9,3)-.5)*.5,i,j);
      if(y>274)return pal(['#180c06','#3a2010','#5a341a'],((x%30<3)?.1:.6)+(fbm(u,v,40,4,2)-.5),i,j);
      return pal(['#06181a','#0a2422','#0f302c'],fbm(u,v,30,8,4)*1.4-.25,i,j)});
    const E='#06120e',S=this.s={};
    // mesa de trabalho com computador antigo e pilha de papel
    S.mesa=sprite(160,170,80,164,()=>{for(const x of [-54,54])ret(x-6,-52,12,52,'#3a2010');poli([[-68,-52],[68,-52],[68,-66],[-68,-66]],'#8a5426',E,5);
      poli([[-46,-66],[14,-66],[14,-112],[-46,-112]],'#d8d2c0',E,5);ret(-39,-106,46,32,'#0a2a1c');linha([[-34,-84],[-22,-92],[-12,-86],[0,-100]],'#f2343f',4);
      for(let i=0;i<8;i++){ret(28,-72-i*6,34,7,E);ret(30,-71-i*6,30,4,i%2?'#fff':'#d8e4dc')}},{grao:.18,vol:.3});
    // pilha de barras de ouro e sacos
    S.ouro=sprite(160,150,80,144,()=>{for(const [n,y] of [[3,0],[2,-26],[1,-52]])for(let i=0;i<n;i++){const x=(i-(n-1)/2)*46;poli([[x-22,y],[x+22,y],[x+15,y-26],[x-15,y-26]],'#f0b823',E,4);ret(x-12,y-23,24,5,'#fff3a6')}},{grao:.15,vol:.3})},
  // porta do cofre redonda; abre = 0..1
  cofre(x,y,r,t,v,abre){const E='#04100c';
    elipse(x,y,r*1.18,r*1.18,'#3c5a52',E,0,5);for(let i=0;i<16;i++){const a=i*TAU/16;elipse(x+Math.cos(a)*r*1.09,y+Math.sin(a)*r*1.09,4,4,'#d8b45a',E,0,2)}
    // dentro: ouro e a coroa
    elipse(x,y,r,r,'#1c1204',E,0,3);g.save();g.beginPath();g.arc(x,y,r-2,0,TAU);g.clip();
    luz(x,y+r*.2,r*1.3,r*1.1,'#ffc81e',.4+abre*.55);
    for(let l=0;l<4;l++)for(let i=-3;i<=3;i++){const bx=x+i*r*.3+(l%2)*r*.15,by=y+r-l*r*.17;poli([[bx-r*.15,by],[bx+r*.15,by],[bx+r*.1,by-r*.16],[bx-r*.1,by-r*.16]],l%2?'#f0b823':'#ffd55a','#6a4400',2)}
    const cy=y-r*.14-v*3;poli([[x-r*.4,cy+r*.24],[x-r*.46,cy-r*.28],[x-r*.2,cy-r*.04],[x,cy-r*.44],[x+r*.2,cy-r*.04],[x+r*.46,cy-r*.28],[x+r*.4,cy+r*.24]],'#ffd23c','#6a4400',4);
    for(const s of [-1,0,1])elipse(x+s*r*.22,cy+r*.11,r*.055,r*.055,s?'#2fd46c':'#f2343f','#6a4400',0,2);g.restore();
    // a porta gira para o lado quando abre
    const k=1-abre*.86,px=x-r*(1-k)-abre*r*.22;
    elipse(px,y,r*k,r,'#7c9a92',E,0,5);elipse(px,y,r*.82*k,r*.82,'#a8c4ba',E,0,3);elipse(px,y,r*.6*k,r*.6,'#6c8a82',E,0,3);
    const giro=t*.5+v*.18+abre*5;for(let i=0;i<6;i++){const a=giro+i*TAU/6,fx=px+Math.cos(a)*r*.5*k,fy=y+Math.sin(a)*r*.5;linha([[px,y],[fx,fy]],E,11);linha([[px,y],[fx,fy]],'#d8b45a',6);elipse(fx,fy,7*k+2,7,'#fff3a6',E,0,3)}
    elipse(px,y,r*.17*k,r*.17,'#d8b45a',E,0,4);brilho(px-r*.4*k,y-r*.45,10+v*8)},
  ceu(t,p,e,i,go,v){const sx=-v*34,alarme=go<2.6?1-go/2.6:0,forte=clamp(Math.max(i*.5,alarme));
    g.drawImage(this.ceuA,0,0);g.globalAlpha=forte;g.drawImage(this.ceuB,0,0);g.globalAlpha=1;
    g.globalAlpha=1-forte*.45;rola(this.parede,sx*.6,0);g.globalAlpha=1;
    const E='#04100c';
    // relógio do expediente: o ponteiro corre com a música
    const rx=88+sx*.5,ry=108;elipse(rx,ry,38,38,'#d8b45a',E,0,4);elipse(rx,ry,30,30,'#f4f0dc',E,0,2);for(let n=0;n<12;n++){const a=n*TAU/12;ret(rx+Math.cos(a)*24-1,ry+Math.sin(a)*24-1,3,3,E)}
    for(const [vel,len,lw] of [[TAU*M.bpm/60/8,23,3],[TAU*M.bpm/60/96,15,5]])linha([[rx,ry],[rx+Math.sin(t*vel)*len,ry-Math.cos(t*vel)*len]],E,lw);elipse(rx,ry,3,3,'#f2343f');
    // câmeras de segurança varrendo o saguão
    for(const s of [-1,1]){const x=W/2+s*200+sx*.5,y=54,a=Math.sin(t*.8+s)*.35;soma(.07+p.v*.03+alarme*.1,()=>poli([[x,y+8],[x+Math.sin(a-.22)*300,y+290],[x+Math.sin(a+.22)*300,y+290]],alarme>0?'#ff3040':'#b8ffd8'));
      ret(x-3,y-34,6,30,'#3c5a52');g.save();g.translate(x,y);g.rotate(-a);poli([[-14,-10],[14,-10],[14,18],[-14,18]],'#c8d8d0',E,4);elipse(0,20,9,6,'#1a2a30',E,0,3);g.restore();elipse(x+9,y-4,3,3,Math.floor(t*3+s)&1?'#ff3040':'#5a0c14')}
    this.cofre(W/2+sx,206,80,t,p.v,go<2.4?suave(go/.35)*(1-suave((go-1.6)/.8)):0);
    // sirenes do alarme
    for(const s of [-1,1]){const x=W/2+s*128+sx,on=alarme>0&&(Math.floor(t*6)+(s>0))%2;elipse(x,132,12,14,on?'#ff4050':'#5a0c14',E,0,3);ret(x-16,142,32,8,'#3c5a52');if(on)luz(x,132,80,60,'#ff3040',.7*alarme+.2)}},
  neblina(t,p,e,i){const q=g.createLinearGradient(0,HOR-20,0,HOR+66);q.addColorStop(0,'rgba(30,110,80,0)');q.addColorStop(.3,`rgba(${mix(40,190,i*.6)|0},${mix(140,90,i*.6)|0},90,${.34+p.v*.16*e})`);q.addColorStop(1,'rgba(8,26,24,0)');g.fillStyle=q;g.fillRect(-12,HOR-20,W+24,86)},
  // cofrinho de porco pulando
  porco(t,v,k){const E='#200a10',y=-v*12;for(const x of [-26,-10,12,28]){ret(x-6,-18+y,12,18,'#d86880')}elipse(0,-46+y,46,36,'#ff92a8',E,0,5);elipse(36,-52+y,22,20,'#ffa8ba',E,0,4);elipse(46,-48+y,11,9,'#ff7890',E,0,3);for(const x of [42,50])elipse(x,-48+y,2,3,E);
    poli([[22,-70+y],[28,-92+y],[42,-68+y]],'#ff92a8',E,4);elipse(30,-60+y,4,v>.5?2:5,E);ret(-20,-84+y,26,5,E);const m=mod(t*M.bpm/60+k,1);elipse(-7,-128+y+m*40,11,13,'#ffd23c','#6a4400',0,3)},
  nObjetos:6,
  objeto(tp,t,v,k,lado,go){const E='#04100c',a=(Math.floor(t*M.bpm/60+k)%2+2)%2;
    if(tp===0){g.save();g.scale(1.45,1.45);KIT.gente(a,{p:['#e8b088','#8a5a3a','#f4c8a0'][mod(k,3)],r:'#f4f4ea',c:'#243a4a',pe:'#141414',k:'#2a1810',
      b:y=>poli([[-4,-57+y],[4,-57+y],[7,-36+y],[0,-28+y],[-7,-36+y]],mod(k,2)?'#f2343f':'#2fd46c',KIT.E,2.5),h:y=>poli([[-17,-94+y],[-20,-117+y],[-9,-106+y],[0,-122+y],[9,-106+y],[20,-117+y],[17,-94+y]],'#ffd23c',KIT.E,3)});g.restore()}
    else if(tp===1){poe(this.s.mesa);luz(-16,-90,50+v*16,40,'#8fffc0',.15+v*.35)}
    else if(tp===2)this.porco(t,v,mod(k,7));
    else if(tp===3){linha([[0,0],[0,-70]],E,10);linha([[0,0],[0,-70]],'#d8b45a',5);linha([[-34,-60],[34,-60]],E,12);linha([[-34,-60],[34,-60]],'#a8202c',7);elipse(0,-76,11,11,'#fff3a6',E,0,3);ret(-18,-6,36,8,'#6a5018')}
    else if(tp===4){poe(this.s.ouro);brilho(-14+mod(k,3)*14,-62,6+v*10)}
    else{g.save();g.translate(0,-86);this.cofre(0,0,52,t+k,v,go<1.8?1-go/1.8:0);g.restore();ret(-36,-26,72,26,'#3c5a52')}},
  // poste: abajur verde de banco
  poste(t,v,k,lado,go){const E='#04100c',alarme=go<1.5;ret(-12,-6,24,6,'#d8b45a');linha([[0,-4],[0,-30]],'#d8b45a',5);poli([[-18,-28],[18,-28],[12,-46],[-12,-46]],alarme?'#f2343f':'#1fae6a',E,3);ret(-16,-29,32,4,'#fff6c0');luz(0,-24,34,26,alarme?'#ff3040':'#fff0a0',.25+v*.55)},
  // estilhaços: notas e moedas
  particula(x,y,d,vida,i,c,r){const z=(7+r*10)*vida+3;g.save();g.translate(x,y);g.rotate(d*8*(r-.5)*3+i);
    if(i%3){poli([[-z*1.3,-z*.7],[z*1.3,-z*.7],[z*1.3,z*.7],[-z*1.3,z*.7]],i%3===1?'#8fe8a8':c[0],'#06200f',2);elipse(0,0,z*.4,z*.4,'#fff',null)}else{elipse(0,0,z*.9,z*.9,'#ffd23c','#6a4400',0,2);brilho(0,0,z*.6)}g.restore()},
  // notas soltas caindo na frente, mais nas partes fortes
  frente(t,p,e,i){for(let k=0;k<6;k++){const s=k%2?1:-1,f=mod(t*.16+rnd(k+3),1),x=W/2+s*(205+rnd(k+9)*55)+Math.sin(t*2+k)*16,y=-30+f*(H+60);g.save();g.translate(x,y);g.rotate(Math.sin(t*1.7+k*2)*.7);g.globalAlpha=.35+i*.4;
    ret(-17,-9,34,18,'#06200f');ret(-15,-7,30,14,'#7fd89a');elipse(0,0,5,5,'#1c6a40');g.restore();g.globalAlpha=1}},
  // capa: bancário de gravata solta, coroa de papel e saco de dinheiro nas costas
  mascote(t){const E='#04100c',P='#f4f4ea',pele='#e8a878';
    for(const s of [-1,1]){membro([[s*24,-96],[s*34,-56],[s*36,-22]],'#243a4a',34);elipse(s*42,-14,34,18,'#141414',E,0,5);linha([[s*30,-22],[s*50,-22]],'#fff',3)}
    // saco no ombro
    elipse(78,-196,60,66,'#c9a66a',E,0,7);poli([[54,-254],[40,-280],[70,-268],[92,-284],[88,-250]],'#c9a66a',E,6);ret(46,-258,52,12,'#f2343f');linha([[96,-212],[70,-210],[70,-196],[92,-190],[92,-174],[66,-172]],'#0b7a3a',9);linha([[81,-224],[81,-160]],'#0b7a3a',6);
    poli([[-48,-90],[48,-90],[58,-198],[-58,-198]],P,E,7);
    poli([[-12,-198],[10,-198],[18,-128],[4,-104],[-16,-130]],'#f2343f',E,5);linha([[-6,-178],[8,-164]],'#ffc6c2',5);linha([[-8,-150],[11,-132]],'#ffc6c2',5);
    membro([[46,-184],[78,-150],[76,-214]],P,28);elipse(74,-222,17,17,pele,E,0,5);
    membro([[-48,-184],[-96,-170],[-104,-236]],P,28);elipse(-106,-248,19,19,pele,E,0,5);
    for(let n=0;n<3;n++){g.save();g.translate(-106,-262);g.rotate(-.6+n*.5);poli([[-14,0],[14,0],[14,-52],[-14,-52]],'#7fd89a',E,4);elipse(0,-26,7,9,'#1c6a40');g.restore()}
    elipse(0,-250,52,54,pele,E,0,6);
    poli([[-52,-258],[-48,-298],[-14,-310],[30,-302],[52,-262],[24,-284],[-18,-280]],'#2a1810',E,5);
    for(const s of [-1,1]){linha([[s*8,-268],[s*32,-276]],E,6);elipse(s*19,-254,9,11,'#fff',E,0,3);elipse(s*19+1,-253,5,6,E);brilho(s*19-2,-257,4)}
    g.beginPath();g.moveTo(-26,-228);g.quadraticCurveTo(0,-194,30,-232);g.closePath();g.fillStyle='#5a1020';g.fill();g.strokeStyle=E;g.lineWidth=5;g.stroke();ret(-18,-228,38,7,'#fff');
    g.save();g.translate(0,-300);g.rotate(-.08);poli([[-46,4],[-54,-44],[-24,-18],[0,-56],[24,-18],[54,-44],[46,4]],'#ffd23c',E,6);ret(-42,-12,84,9,'#fff3a6');for(const s of [-1,0,1])elipse(s*24,-7,5,5,s?'#2fd46c':'#f2343f',E,0,2);g.restore();brilho(40,-346,18)},
  // quem aperta: sapato social de bancário com calça de risca e meia colorida
  apertador(cor,a){return sprite(230,370,115,300,()=>{const E='#04100c',[c,esc_,cl]=cor,dy=a?14:0;
    luz(0,-130,a?122:96,a?168:138,c,a?.9:.35);
    // calça risca de giz e meia
    poli([[-54,84],[-42,-4],[42,-4],[54,84]],'#26364a',E,6);for(const x of [-30,-10,10,30])linha([[x,2],[x*1.25,82]],'#8aa0b8',2);
    ret(-34,-30,68,32,c);for(let n=0;n<3;n++)ret(-34,-25+n*10,68,3,cl);
    linha([[-42,-4],[0,6],[42,-4]],E,7);
    // sola: ponta inclinada para o lado do dedão (+x)
    const sola=k=>{g.beginPath();g.moveTo(-42*k,-20);g.bezierCurveTo(-68*k,-64,-70*k,-122,-54*k,-166+dy);g.bezierCurveTo(-40*k,-224+dy,18*k,-242+dy,48*k,-214+dy);g.bezierCurveTo(74*k,-184+dy,64*k,-128,40*k,-92);g.bezierCurveTo(30*k,-62,52*k,-42,42*k,-20);g.closePath()};
    sola(1.13);g.fillStyle=a?cl:c;g.fill();g.strokeStyle=E;g.lineWidth=7;g.stroke();
    sola(.94);g.fillStyle=esc_;g.fill();g.lineWidth=5;g.stroke();
    // bico brogue com pespontos
    g.beginPath();g.moveTo(-50,-164+dy);g.bezierCurveTo(-34,-222+dy,18,-232+dy,46,-204+dy);g.bezierCurveTo(54,-194+dy,57,-184+dy,56,-172+dy);g.bezierCurveTo(30,-148+dy,14,-176+dy,0,-150+dy);g.bezierCurveTo(-14,-170+dy,-30,-146+dy,-50,-164+dy);g.fillStyle=c;g.fill();g.stroke();
    for(let n=0;n<9;n++){const x=-44+n*11.5;elipse(x,-166+dy+(n%4===2?10:0)-(n%2)*5,3,3,cl)}
    for(const [x,y] of [[-8,-198],[6,-204],[4,-188],[18,-195]])elipse(x,y+dy,3,3,cl);
    // abertura do calcanhar
    elipse(0,-40,30,20,'#140806',E,0,5);
    // gáspea e cadarço
    poli([[-26,-58],[26,-58],[22,-130],[-22,-130]],c,E,5);for(const y of [-118,-100,-82])linha([[-18,y],[18,y+10]],'#fff',5),linha([[18,y],[-18,y+10]],'#fff',5);
    linha([[0,-128],[-22,-142],[-8,-148],[0,-128],[22,-142],[8,-148],[0,-128]],'#fff',5);elipse(0,-128,6,6,'#fff',E,0,2);
    // fivela do lado de fora (-x)
    linha([[-60,-112],[-30,-106]],E,16);linha([[-60,-112],[-30,-106]],cl,8);ret(-66,-124,20,24,E);ret(-63,-121,14,18,'#ffd23c');ret(-59,-117,6,10,E);
    brilho(-24,-196+dy,11);brilho(34,-160+dy,8);linha([[-52,-150+dy],[-44,-190+dy]],'rgba(255,255,255,.5)',7)},{grao:.1,vol:.32})}
};

/* ---------- padrão cheio: o saguão em revolta, torres de ouro, portal de catraca e chuva de dinheiro ---------- */
(()=>{const {E,cx,li,gente,portal,lampadas}=KIT,C=['#f2343f','#2fd46c','#ffd23c'];
  const mascara=(y,bicho)=>{const c=['#f0761c','#9aa4b4','#8a5a30'][bicho];
    if(bicho===2){for(const s of [-1,1])elipse(s*17,-92+y,9,9,c,E,0,3)}else for(const s of [-1,1])poli([[s*6,-92+y],[s*23,-110+y],[s*23,-78+y]],c,E,3);
    elipse(0,-76+y,23,21,c,E,0,3.5);if(bicho===1)ret(-20,-84+y,40,13,'#1c2030');for(const s of [-1,1])elipse(s*9,-78+y,4.5,5,'#fff',E,0,2),elipse(s*9,-77+y,2,2.4,E);
    elipse(0,-65+y,12,9,'#f4e8d8',E,0,2);elipse(0,-69+y,4,3,E)};
  Object.assign(TEMAS.cofre,{atos:[['#d01828',.55],['#1c58e0',.55],['#10a868',.45],['#e89018',.55]],giro:1.15,
  plateia:[
    // assaltante mascarado com saco de dinheiro
    {w:95,h:125,d(a,c){gente(a,{p:'#e8b088',r:'#1c2230',c:'#141820',pe:'#30343c',t:'nada',h:y=>mascara(y,c),m:(x,y,s)=>{if(s>0){elipse(x,y+12,13,14,'#c9a66a',E,0,3);linha([[x,y+5],[x,y+19]],'#0b7a3a',3)}}})}},
    // bancário rebelde com coroa de papel
    {w:95,h:125,d(a,c){gente(a,{p:['#e8b088','#8a5a3a','#f4c8a0'][c],r:'#f4f4ea',c:'#243a4a',pe:'#141414',k:['#2a1810','#141018','#c0641c'][c],t:c===2?'longo':'curto',b:y=>poli([[-3,-57+y],[4,-57+y],[6,-36+y],[0,-29+y],[-6,-36+y]],C[c%2],E,2),
      h:y=>poli([[-16,-94+y],[-19,-114+y],[-8,-104+y],[0,-119+y],[8,-104+y],[19,-114+y],[16,-94+y]],'#ffd23c',E,3)})}},
    // chefe redondo e vermelho de raiva
    {w:95,h:120,d(a,c){const y=a?-4:0;for(const s of [-1,1])li([[s*10,-22],[s*13,-4]],'#30261c',9),elipse(s*15,-3,11,5,'#141414',E,0,2.5);
      elipse(0,-42+y,32,30,'#6a5440',E,0,4);poli([[-4,-66+y],[4,-66+y],[7,-34+y],[-7,-34+y]],C[c],E,2.5);for(const s of [-1,1]){const m=a?[s*40,-84+y]:[s*38,-52+y];li([[s*24,-52+y],m],'#6a5440',9);elipse(m[0],m[1],7,7,'#f08878',E,0,2.5)}
      elipse(0,-82+y,19,18,a?'#f06858':'#f0a088',E,0,3.5);for(const s of [-1,1]){li([[s*3,-90+y],[s*14,-95+y]],'#c8c8c8',2,3);elipse(s*7,-85+y,3,3.5,E);poli([[s*2,-75+y],[s*18,-70+y-(a?4:0)],[s*5,-69+y]],'#d8d8d8',E,2)}elipse(0,-67+y,6,a?5:2,'#5a1020',E,0,2)}},
    // caixa eletrônico cuspindo notas
    {w:90,h:125,fixo:1,d(a,c){cx(0,0,56,96,'#3c5a52');ret(-21,-86,42,28,E);ret(-18,-83,36,22,a?'#8fffc0':'#2a8a60');texto('$$$',0,-79,2,'#06200f');for(let i=0;i<6;i++)ret(-18+(i%3)*13,-50+Math.floor(i/3)*10,10,7,'#d8dcd4');ret(-20,-26,40,6,E);
      for(let i=0;i<3;i++){const y=-22+i*5+a*4;poli([[-16+i*5,y],[10+i*5,y-2],[12+i*5,y+11],[-14+i*5,y+13]],'#7fd89a',E,2)}lampadas([[-18,-104],[0,-106],[18,-104]],a,C,5)}},
    // cofrinho sobre pilha de moedas
    {w:90,h:110,fixo:1,d(a,c){for(let i=0;i<5;i++)elipse(0,-6-i*9,32,8,'#ffd23c','#6a4400',0,3);elipse(0,-66,27,21,'#ff92a8',E,0,4);elipse(20,-68,12,11,'#ffa8ba',E,0,3);for(const x of [17,23])elipse(x,-68,1.6,2.4,E);poli([[-2,-82],[4,-96],[14,-80]],'#ff92a8',E,3);elipse(6,-72,2.6,a?1:3,E);ret(-16,-86,16,4,E);brilho(-20,-30,a?9:4)}},
    // segurança dorminhoco na cadeira
    {w:90,h:110,fixo:1,d(a,c){cx(0,0,50,18,'#6a4a10');cx(-22,-16,10,50,'#6a4a10');elipse(2,-38,24,23,'#2a4a8a',E,0,4);elipse(4,-72+a*3,18,17,'#e8b088',E,0,3.5);poli([[-14,-82+a*3],[-10,-98+a*3],[20,-98+a*3],[24,-82+a*3]],'#1c3064',E,3);for(const x of [-2,12])linha([[x-4,-72+a*3],[x+3,-72+a*3]],E,3);elipse(6,-63+a*3,4,3+a*2,'#5a1020',E,0,2);texto(a?'Z':'z',30,-108,2,'#fff')}}],
  marcos:[
    // sede do banco com colunas e frontão
    {w:300,h:380,luz:'#8fffc0',d(a,c){cx(0,0,270,30,'#c8c4b0',6);for(let i=0;i<5;i++){const x=-108+i*54;cx(x,-30,30,190,'#e4e0cc',5);for(const d of [-7,3])ret(x+d,-214,4,178,'#a8a490')}cx(0,-220,274,34,'#c8c4b0',6);poli([[-150,-254],[150,-254],[0,-348]],'#e4e0cc',E,6);elipse(0,-288,26,26,'#ffd23c',E,0,4);texto('$',0,-300,4,'#0b7a3a');
      for(let i=0;i<4;i++){const x=-81+i*54;ret(x-9,-190,18,130,((i+a+c)%2)?'#fff0a0':'#143028')}li([[0,-348],[0,-376]],'#d8b45a',5);poli([[0,-376],[34,-366+a*5],[0,-354]],C[c],E,3)}},
    // torre de sacos de dinheiro
    {w:260,h:360,luz:'#ffd23c',d(a,c){for(const [x,y,r] of [[-64,-52,56],[64,-52,56],[0,-66,62],[-34,-154,52],[40,-150,50],[0,-238,54]]){elipse(x,y,r,r*.9,'#c9a66a',E,0,6);poli([[x-14,y-r*.86],[x-24,y-r*1.22],[x,y-r*1.02],[x+24,y-r*1.22],[x+14,y-r*.86]],'#c9a66a',E,5);ret(x-18,y-r*.94,36,9,C[c]);texto('$',x,y-14,5,'#0b7a3a')}brilho(40,-300,a?22:12)}},
    // balança de barras de ouro com coroa gigante
    {w:300,h:400,luz:'#ffc81e',d(a,c){for(let l=0;l<6;l++){const n=6-l;for(let i=0;i<n;i++){const x=(i-(n-1)/2)*48,y=-l*38;poli([[x-23,y],[x+23,y],[x+16,y-36],[x-16,y-36]],(i+l+a)%2?'#f0b823':'#ffd55a',E,4);ret(x-10,y-31,20,6,'#fff3a6')}}
      poli([[-56,-232],[-70,-316],[-30,-274],[0,-344],[30,-274],[70,-316],[56,-232]],'#ffd23c',E,7);for(const s of [-1,0,1])elipse(s*30,-254,9,9,C[(s+c+4)%3],E,0,3);brilho(0,-356,a?26:14)}}],
  arco:{w:840,h:760,luz:'#8fffc0',d(a){portal(636,s=>{cx(0,0,58,626,'#c8c4b0',7);for(const d of [-14,2,16])ret(d,-600,5,570,'#8e8a78');cx(0,0,84,34,'#6a5018');cx(0,-606,84,34,'#d8b45a');for(let i=0;i<5;i++){elipse(0,-100-i*105,15,15,(i+a)%2?'#f2343f':'#5a0c14',E,0,4);if((i+a)%2)luz(0,-100-i*105,44,44,'#ff3040',.6)}},
    ()=>{poli([[-372,-46],[372,-46],[372,46],[-372,46]],'#123a2c',E,8);ret(-372,-46,744,10,'#d8b45a');ret(-372,36,744,10,'#d8b45a');ret(-206,-32,412,62,'#04100c');texto(a?'PAYDAY':'OPEN VAULT',0,-16,6,a?'#ffd23c':'#8fffc0');
      for(const s of [-1,1])lampadas(Array.from({length:4},(_,i)=>[s*(234+i*32),0]),a,C,11);poli([[-40,-46],[-52,-104],[-22,-76],[0,-118],[22,-76],[52,-104],[40,-46]],'#ffd23c',E,6)},332)}},
  voadores:[
    // nota de dinheiro caindo
    {w:130,h:80,modo:'cai',d(a,c){const k=a?6:-6;poli([[-56,-26+k],[0,-22-k],[56,-26+k],[56,22+k],[0,26-k],[-56,22+k]],'#7fd89a',E,4);elipse(0,0,15,17,'#d2ffe0',E,0,3);texto('$',0,-10,3,'#0b7a3a');for(const s of [-1,1])elipse(s*40,0,6,6,'#1c6a40')}},
    // coroa de papel girando
    {w:100,h:90,modo:'gira',d(a,c){poli([[-36,22],[-44,-28],[-18,-6],[0,-38],[18,-6],[44,-28],[36,22]],['#ffd23c','#fff3a6','#f0a020'][c],E,5);ret(-33,8,66,9,'#fff');for(const s of [-1,1])elipse(s*16,12,4,4,C[c],E,0,2)}},
    // aviãozinho feito do relatório de vendas
    {w:160,h:90,ritmo:6,d(a,c){poli([[72,0],[-60,-34+a*5],[-30,0]],'#fff',E,4);poli([[72,0],[-30,0],[-54,28-a*5]],'#c8d4cc',E,4);linha([[-36,-18],[10,-6]],C[c],4)}},
    // moeda subindo
    {w:70,h:70,modo:'sobe',d(a,c){elipse(0,0,a?28:12,28,'#ffd23c','#6a4400',0,5);elipse(0,0,a?18:6,18,'#fff3a6',E,0,2);if(a)texto('$',0,-10,3,'#6a4400')}}]})})();
