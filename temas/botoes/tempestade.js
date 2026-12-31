/* ================= TEMPESTADE: guerra cósmica em fliperama 16-bit; ponte de cristal sobre o mar de fogo, deuses duelando no céu ================= */
TEMAS.tempestade={
  nevoa:'#1b0b33',nevoaMax:.68,amb:1,vinheta:.5,
  cores:[['#ff4a3d','#7a0f16','#ffd2c4'],['#2fd8ff','#0a5590','#d8f8ff']],destaque:'#ffb04a',barra:'#7fd8ff',
  intro:['BRACE FOR','THE STORM'],unidade:'STRIKES',elogios:['EPIC!','MIGHTY!','BLAZING!','LEGEND!','GLORIOUS!'],ouroTxt:['VICTORY!','THUNDER!','FIRESTORM!'],
  // ícones: chama e raio
  icones:[()=>{const E='#1f0508';poli([[0,-42],[10,-20],[26,-26],[22,-6],[36,12],[24,34],[0,42],[-24,34],[-36,10],[-20,-10],[-18,-30],[-6,-16]],'#fff',E,4);
      poli([[0,-12],[14,10],[11,28],[0,33],[-12,27],[-14,10]],'#ffb01f',E,3);poli([[0,8],[7,21],[0,29],[-7,21]],'#ff4a3d')},
    ()=>{const E='#04182e';poli([[8,-44],[-27,6],[-5,6],[-13,44],[29,-10],[6,-10],[21,-44]],'#fff',E,5);linha([[6,-34],[-14,-1]],'#9fe8ff',4)}],
  texBotao:(u,v,x,y)=>(fbm((u+1)/2,(v+1)/2,5,5,3)-.5)*.7+(Math.abs(Math.sin((u*2+v*3)*3+fbm((u+1)/2,(v+1)/2,4,4,2)*5))<.14?.34:0),
  // ponte: lajes de cristal da cor da noite, com estrelas presas dentro; borda de ferro com runas
  pistaPx(u,v,x,y){const a=borda(u);
    if(a>236&&a<276){if(a<241||a>271)return pal(['#2a1c14','#7a5030','#d09a50','#ffe2a0'],(v*48)%1<.5?.8:.4,x,y);
      const du=(a-256)/12,dv=(((v*64)%1)-.5)*2.6,k=Math.floor(v*64);
      const runa=(k%3===0&&Math.abs(du)<.18&&Math.abs(dv)<.8)||(k%3===1&&Math.abs(Math.abs(du)+Math.abs(dv)-.7)<.2)||(k%3===2&&Math.abs(du-dv*.6)<.2&&Math.abs(dv)<.8);
      if(runa)return (k&1?[255,150,60,235]:[110,220,255,235]);
      return pal(['#0d0a18','#1b1530','#2b2248'],fbm(u,v,40,90,3),x,y)}
    if(a>=276)return pal(['#05030c','#0d0718','#1c0d24'],fbm(u,v,24,150,3),x,y);
    const [d,id]=pedras(u,v,7,56),q=h2(id,3);
    if(d<.045)return [70,120,200,70];
    if(h2(x,y+9)>.9965)return [235,240,255,230];
    if(Math.abs(u-.5)<.006&&(v*96)%1<.5)return [255,190,110,160];
    const n=fbm(u,v,28,110,3)*.8+q*.35;
    return pal(['#080a1e','#0e1230','#151a44','#1e2558'],n*1.3-.35+(d<.12?.18:0),x,y)},
  // chão: mar de fogo com crostas de rocha
  chaoPx(u,v,x,y){const wu=(fbm(u,v,8,48,3)-.5)*.09,[d]=pedras(u+wu,v+wu*.12,9,44);
    const calor=fbm(u,v,6,36,4);
    if(d<.09){const k=clamp(1-d/.09)*(.55+calor*.8);return [Math.min(255,120+170*k)|0,(20+150*k*k)|0,(10+40*k*k*k)|0,Math.min(230,90+180*k)|0]}
    if(d<.17&&calor>.5)return [92,22,20,50];
    return pal(['#0c0508','#170a0e','#261014','#3a1618'],fbm(u,v,40,200,3)*1.4-.3+(d<.2?.15:0),x,y)},
  prepara(){
    this.ceuA=ceuDe(['#03040f','#090d2a','#161a4e','#33206a','#62296e','#a83c52'],.16);
    this.ceuB=ceuDe(['#0c0418','#240a3c','#4c1054','#8c1c48','#d8442c','#ffb04a'],.18);
    this.neb=nuvens(210,5,.5,['#1a1240','#3b2272','#7a3a8c'],.7);
    this.nuv=nuvens(150,4,.54,['#12071e','#35103a','#702440'],.95);
    this.serraL=serra(110,9,.42,.34,['#10061a','#1d0a26','#2c1032'],'#c04a40',1);
    this.serraP=serra(70,16,.34,.24,['#080310','#10061a','#190922'],'#ff7a30',1);
    this.planeta=pintura(150,150,3,(u,v,i,j)=>{const x=u*2-1,y=v*2-1,r=x*x+y*y;if(r>1)return;if(r>.9)return rgb('#ffc890');
      const s=clamp(.7-x*.5-y*.4),f=fbm(u*.6+fbm(u,v,4,4,3)*.3,v,3,8,4)-.5;return pal(['#2a0a20','#6a1c34','#b4443c','#e88a4a','#ffd28a'],s*.8+f,i,j)});
    const E='#0c0614',S=this.s={};
    // pilar rúnico partido
    S.pilar=sprite(130,240,65,232,()=>{poli([[-36,0],[36,0],[30,-20],[-30,-20]],'#3a3458',E,5);poli([[-24,-20],[24,-20],[20,-168],[6,-186],[-4,-166],[-20,-190]],'#4c4470',E,5);
      for(const y of [-52,-92,-132]){linha([[-22,y+16],[21,y+14]],E,3);linha([[-6,y],[6,y-14],[-6,y-24]],'#7fe0ff',5)}},{grao:.3,vol:.4});
    // rocha flutuante com braseiro
    S.rocha=sprite(150,130,75,70,()=>{poli([[-58,-6],[-30,-18],[34,-20],[62,-4],[34,20],[12,52],[-6,30],[-30,38]],'#2c1c2c',E,5);poli([[-58,-6],[-30,-18],[34,-20],[62,-4],[20,2],[-24,0]],'#54384a',E,3);
      poli([[-22,-18],[22,-18],[30,-38],[-30,-38]],'#8a5a30',E,4);ret(-30,-42,60,7,'#d09a50')},{grao:.32,vol:.4});
    // espadas fincadas e escudo
    S.armas=sprite(150,190,75,180,()=>{const esp=(x,a,L)=>{g.save();g.translate(x,0);g.rotate(a);poli([[-8,0],[8,0],[9,-L],[-9,-L]],'#b8c4e0',E,4);linha([[0,-8],[0,-L+6]],'#6a78a0',3);
        poli([[-28,-L],[28,-L],[24,-L-12],[-24,-L-12]],'#d09a50',E,4);ret(-6,-L-42,12,30,'#5a2a20');elipse(0,-L-48,9,9,'#ff4a3d',E,0,3);g.restore()};
      esp(-24,-.22,96);esp(26,.24,84);elipse(0,-34,34,40,'#2a3a78',E,0,6);elipse(0,-34,23,28,null,'#d09a50',0,4);poli([[5,-58],[-14,-32],[-2,-32],[-7,-10],[16,-40],[3,-40]],'#ffe27a',E,3)},{grao:.14,vol:.34});},
  // silhueta colossal de um deus da guerra; s = lado, atk 0..1 = braço erguido lançando
  deus(x,y,s,t,atk,cor,luzc){const E='#0a0412',r=Math.sin(t*1.1+s)*4;g.save();g.translate(x,y+r);g.scale(s,1);
    luz(0,-30,120,150,luzc,.2+atk*.3);
    poli([[-58,70],[-44,-18],[-20,-40],[20,-40],[46,-16],[60,70],[24,48],[0,72],[-26,48]],cor,null);
    for(const k of [-1,1]){poli([[k*20,-36],[k*58,-42],[k*44,-14]],cor,E,3);linha([[k*26,-36],[k*54,-41]],luzc,3)}
    elipse(0,-60,20,23,cor,E,0,3);poli([[-20,-70],[-46,-108],[-12,-82],[0,-100],[12,-82],[46,-108],[20,-70]],cor,E,3);
    linha([[-12,-61],[-3,-58]],luzc,4);linha([[12,-61],[3,-58]],luzc,4);brilho(-7,-59,4+atk*5,luzc);brilho(7,-59,4+atk*5,luzc);
    linha([[-44,-18],[-18,0],[0,-8]],luzc,2);
    const mx=mix(62,92,atk),my=mix(-10,-78,atk);linha([[36,-24],[mix(60,72,atk),mix(8,-34,atk)],[mx,my]],cor,17);
    luz(mx,my,30+atk*34,30+atk*34,luzc,.55+atk*.4);elipse(mx,my,9+atk*7,9+atk*7,'#fff',luzc,0,4);
    g.restore()},
  ceu(t,p,e,i,go,v){const sx=-v*34,q=clamp(t/M.duracao),forte=clamp(Math.max(i,go<2?1-go/2:0));
    g.drawImage(this.ceuA,0,0);g.globalAlpha=forte;g.drawImage(this.ceuB,0,0);g.globalAlpha=1;
    for(let k=0;k<80;k++){const x=mod(rnd(k+7)*W+sx*.2,W),y=rnd(k+211)*(HOR-80);ret(x,y,2,2,`rgba(225,235,255,${.3+.6*Math.abs(Math.sin(t*2.3+k))})`)}
    g.globalAlpha=.85;rola(this.neb,t*7+sx*.4,20);g.globalAlpha=1;
    // portal do olho da tempestade: braços em espiral que aceleram nos trechos fortes
    const ox=W/2+sx*.5,oy=142;luz(ox,oy,150,120,'#ffb060',.28+forte*.25+p.v*.12*e);
    for(let b=0;b<4;b++){const pts=[];for(let n=0;n<22;n++){const f=n/21,a=b*TAU/4+f*4.4+t*(.45+forte*.5),r=14+f*104;pts.push([ox+Math.cos(a)*r,oy+Math.sin(a)*r*.56])}
      linha(pts,b%2?'rgba(120,200,255,.34)':'rgba(255,150,90,.34)',9);linha(pts,'rgba(255,240,230,.3)',2)}
    elipse(ox,oy,20+p.v*5,13+p.v*3,'#fff1d0');luz(ox,oy,46,34,'#fff4c0',.8);
    // estrela cadente riscando
    const f=mod(t*.23,1);if(f<.35){const x=W*1.1-f*2.6*W*.8,y=30+f*330;linha([[x+74,y-30],[x,y]],'rgba(255,210,160,.55)',4);brilho(x,y,6)}
    g.drawImage(this.planeta,72+sx*.3-32,62-32+Math.sin(t*.4)*3,64,64);
    // os dois deuses: atacam alternados a cada 4 batidas, e juntos no dourado
    const c=Math.floor(p.n/4)%2,ouro=go<1.6?1-go/1.6:0,ae=ouro||(c?0:p.v),ad=ouro||(c?p.v:0);
    this.deus(64+sx*.55,232,1,t,ae,'#2a0c26','#ff6a3d');this.deus(W-64+sx*.55,232,-1,t,ad,'#0e1440','#4fd8ff');
    // raio trocado entre eles
    const s=Math.floor(t*14);
    if(ouro){raio(ox,0,HOR-40,s,`rgba(255,220,90,${ouro})`,10);raio(ox,0,HOR-40,s,`rgba(255,255,255,${ouro})`,3);
      for(const [x0,cor] of [[150,'#ff8a4a'],[W-150,'#7fe4ff']]){const pts=[];for(let n=0;n<=8;n++){const k=n/8;pts.push([mix(x0,ox,k)+(rnd(s+n+x0)-.5)*22,mix(134,oy,k)+(rnd(s*3+n+x0)-.5)*30])}
        g.globalAlpha=ouro;linha(pts,cor,9);linha(pts,'#fff',3);g.globalAlpha=1}
      elipse(ox,oy,(1-ouro)*230+20,((1-ouro)*230+20)*.56,null,`rgba(255,225,120,${ouro})`,0,7)}
    else if(forte>.6&&mod(t,2.3)<.22)raio(80+rnd(Math.floor(t/2.3))*380,40,HOR-60,Math.floor(t/2.3),'rgba(190,220,255,.8)',3);
    rola(this.nuv,-t*13+sx,108);
    rola(this.serraL,sx*.5,HOR-100);
    // cascatas de fogo nas montanhas
    for(const x of [96,452]){const xx=x+sx*.8;luz(xx,HOR-14,44,54,'#ff6a20',.45+p.v*.3*e);chama(xx,HOR+4,26,44+p.v*14+e*18,t,x)}
    rola(this.serraP,sx*.8,HOR-58);
    // brasas subindo
    for(let k=0;k<34;k++){const f=mod(t*(.14+rnd(k)*.2)+rnd(k+40),1),x=mod(rnd(k+17)*W+Math.sin(t*1.7+k)*14+sx,W),y=HOR+6-f*190;g.globalAlpha=1-f;ret(x,y,2+(k%3),2+(k%3),k%4?'#ff9a30':'#ffe27a');g.globalAlpha=1}},
  neblina(t,p,e,i){const q=g.createLinearGradient(0,HOR-26,0,HOR+72);q.addColorStop(0,'rgba(255,90,40,0)');q.addColorStop(.32,`rgba(${mix(160,255,i)|0},${mix(60,110,i)|0},${mix(110,50,i)|0},${.42+p.v*.2*e})`);q.addColorStop(1,'rgba(27,11,51,0)');g.fillStyle=q;g.fillRect(-12,HOR-26,W+24,98)},
  // guerreiro montado num corcel de armadura, com estandarte
  cavaleiro(t,v,k){const E='#0c0614',b=Math.abs(Math.sin(t*M.bpm/60*Math.PI+k)),y=-b*9,az=mod(k,2),c=az?'#2fd8ff':'#ff4a3d',esc_=az?'#0a5590':'#7a0f16';
    for(const [x,f] of [[-34,0],[-14,1.6],[20,3.1],[40,4.7]]){const a=Math.sin(t*10+f+k)*13;membro([[x,-52+y],[x+a,-28],[x+a*.4,-3]],'#2c2444',10);elipse(x+a*.4,-3,8,5,c,E,0,2)}
    membro([[-44,-70+y],[-66,-62+y+b*8],[-72,-38+y]],c,9);
    elipse(0,-62+y,48,24,'#3a3060',E,0,4);ret(-30,-74+y,60,12,esc_);
    poli([[26,-72+y],[44,-116+y],[66,-112+y],[76,-84+y],[60,-80+y],[48,-60+y]],'#3a3060',E,4);poli([[44,-116+y],[46,-136+y],[58,-114+y]],c,E,3);brilho(62,-99+y,4,c);
    linha([[-20,-100+y],[-20,-190+y]],E,8);linha([[-20,-100+y],[-20,-190+y]],'#d09a50',4);
    const w=Math.sin(t*7+k)*7;poli([[-20,-190+y],[-52,-184+y+w],[-76,-190+y-w],[-70,-166+y-w],[-48,-158+y+w],[-20,-162+y]],c,E,3);poli([[-44,-180+y],[-54,-170+y],[-45,-171+y],[-50,-162+y],[-36,-176+y],[-45,-175+y]],'#ffe27a');
    poli([[-16,-72+y],[16,-72+y],[18,-112+y],[-14,-112+y]],'#8f9ac4',E,4);membro([[10,-102+y],[30,-90+y],[34,-78+y]],'#8f9ac4',9);
    elipse(2,-126+y,17,17,'#aab6dc',E,0,4);ret(0,-130+y,17,6,E);brilho(10,-127+y,3+v*3,c);poli([[-8,-140+y],[-20,-160+y],[4,-142+y]],c,E,3)},
  // diabrete inimigo batendo asas
  diabrete(t,v,k){const E='#0c0614',a=Math.sin(t*13+k),y=-84+Math.sin(t*3+k)*14-v*8;
    for(const s of [-1,1]){poli([[s*14,y-6],[s*58,y-36-a*22],[s*50,y-6-a*10],[s*40,y-14-a*8],[s*32,y+6],[s*22,y-2]],'#5a1238',E,4)}
    linha([[-4,y+24],[-18,y+42],[-6,y+52]],E,9);linha([[-4,y+24],[-18,y+42],[-6,y+52]],'#c8283c',5);poli([[-6,y+52],[4,y+46],[0,y+60]],'#c8283c',E,2);
    elipse(0,y+8,20,21,'#c8283c',E,0,4);elipse(0,y-18,24,21,'#e0404a',E,0,4);
    for(const s of [-1,1]){poli([[s*10,y-34],[s*26,y-52],[s*22,y-26]],'#ffd9a0',E,3);elipse(s*9,y-20,6,7,'#ffe27a',E,0,2);ret(s*9-1,y-23,2,7,E)}
    poli([[-11,y-9],[11,y-9],[6,y-3],[2,y-8],[-2,y-3],[-6,y-8]],'#2a0410');ret(-6,y-9,3,4,'#fff');ret(3,y-9,3,4,'#fff')},
  // bardo de cabeleira tocando guitarra em forma de raio
  bardo(t,v,k){const E='#0c0614',b=Math.floor(t*M.bpm/60+k)%2?1:-1,q=v*9,x=b*v*5,az=mod(k,2),c=az?'#2fd8ff':'#ff4a3d',cab=az?'#f4d27a':'#e8e4f4';
    for(const s of [-1,1]){membro([[s*11+x,-58+q*.3],[s*22,-32],[s*26,-6]],'#241c3c',13);elipse(s*28,-4,13,7,'#8a5a30',E,0,3)}
    poli([[x-34,-160+q],[x+34,-160+q],[x+40+b*14,-84],[x-40+b*14,-84]],cab,E,4);
    poli([[x-22,-56+q*.4],[x+22,-56+q*.4],[x+27,-112+q],[x-27,-112+q]],'#2a2148',E,4);ret(x-22,-70+q*.5,44,8,'#d09a50');poli([[x+4,-104+q],[x-8,-88+q],[x,-88+q],[x-4,-74+q],[x+11,-93+q],[x+3,-93+q]],c);
    elipse(x+b*4,-134+q*1.5,19,20,'#e8b088',E,0,4);poli([[x-22+b*4,-134+q*1.5],[x-18,-160+q*1.5],[x+18,-160+q*1.5],[x+22+b*4,-134+q*1.5],[x+9,-148+q*1.5],[x-9,-145+q*1.5]],cab,E,3);
    for(const s of [-1,1])elipse(x+s*7+b*4,-134+q*1.5,2.5,3.5,E);elipse(x+b*4,-124+q*1.5,6,4+v*3,'#5a1020',E,0,2);
    poli([[x-40,-76+q],[x-10,-92+q],[x-4,-78+q],[x+10,-84+q],[x+2,-62+q],[x-10,-68+q],[x-24,-50+q]],c,E,4);linha([[x-6,-78+q],[x+46,-108+q]],E,10);linha([[x-6,-78+q],[x+46,-108+q]],'#d09a50',5);poli([[x+42,-112+q],[x+60,-124+q],[x+52,-102+q]],c,E,3);
    membro([[x-24,-106+q],[x-36,-80+q],[x-18,-72+q+b*8]],'#e8b088',9);membro([[x+24,-106+q],[x+42,-88+q],[x+26,-94+q]],'#e8b088',9);if(v>.3)brilho(x+58,-128+q,v*11,c)},
  nObjetos:6,
  objeto(tp,t,v,k,lado,go){const E='#0c0614';
    if(tp===0)this.cavaleiro(t,v,k);
    else if(tp===1){poe(this.s.pilar);const y=-214+Math.sin(t*2+k)*8;luz(0,y,44+v*24,44+v*24,'#4fd8ff',.4+v*.5);poli([[0,y-24],[15,y],[0,y+24],[-15,y]],'#bff2ff',E,4);linha([[0,y-22],[0,y+22]],'#4fd8ff',3)}
    else if(tp===2)this.diabrete(t,v,k);
    else if(tp===3){const y=-70+Math.sin(t*1.8+k)*12;poe(this.s.rocha,0,y);luz(0,y-64,58+v*24,66+v*26,'#ff7a20',.55+v*.4);chama(0,y-40,44,56+v*26+(go<1.5?46:0),t,k)}
    else if(tp===4)this.bardo(t,v,k);
    else{poe(this.s.armas);if(go<1.6){raio(0,-330,-110,Math.floor(t*16)+k,'#ffe27a',5);luz(0,-110,80,80,'#ffe27a',1-go/1.6)}else if(v>.55&&mod(k,3)===0)brilho(-44,-144,v*14,'#bff2ff')}},
  // postes: tochas de guerra, uma cor para cada lado
  poste(t,v,k,lado,go){const E='#0c0614',az=go>=1.5&&lado>0;ret(-4,-36,8,36,E);ret(-2,-34,4,34,'#8a5a30');poli([[-12,-46],[12,-46],[7,-33],[-7,-33]],'#d09a50',E,3);
    if(az){luz(0,-60,28,36,'#3fc8ff',.4+v*.5);for(const [q,c] of [[1,'#0a5590'],[.66,'#2fd8ff'],[.34,'#e0faff']])poli([[-11*q,-46],[Math.sin(t*11+k)*4*q,-46-(34+v*12)*q],[11*q,-46],[0,-41]],c)}
    else{luz(0,-60,28,36,go<1.5?'#ffe27a':'#ff6a20',.4+v*.5);chama(0,-44,20,28+v*14+(go<1.5?16:0),t,k)}},
  // estilhaços: faíscas, raios e cacos de cristal
  particula(x,y,d,vida,i,c,r){const z=(7+r*10)*vida+3,E='#0c0614';g.save();g.translate(x,y);g.rotate(d*8*(r-.5)*3+i);
    if(i%3===0)poli([[z*.3,-z*1.4],[-z*.7,z*.2],[0,z*.2],[-z*.3,z*1.4],[z*.8,-z*.3],[z*.1,-z*.3]],'#fff3a0',E,2);
    else if(i%3===1){poli([[0,-z*1.1],[z*.6,z*.6],[-z*.6,z*.3]],c[2],E,2);brilho(0,0,z*.6)}else estrela(0,0,z*1.2,c[0],'#fff',4,.36);g.restore()},
  // cantos: lufadas de vento e brasas na frente da câmera
  frente(t,p,e,i){for(let k=0;k<14;k++){const s=k%2?1:-1,f=mod(t*(.5+rnd(k)*.6)+rnd(k+3),1),x=W/2+s*(W/2+30-f*90),y=HOR+40+rnd(k+9)*560+f*60;
      g.globalAlpha=Math.sin(f*Math.PI)*(.15+i*.3);linha([[x,y],[x+s*40,y-15]],k%3?'#ffb060':'#bfe6ff',3);g.globalAlpha=1}},
  // capa: cavaleira do trovão, cabelo ao vento, empunhando uma guitarra-relâmpago
  mascote(t){const E='#0c0614',A='#8f9ac4',AC='#c4cce8',O='#e8b04a';
    luz(0,-170,170,220,'#ff7a30',.5);
    poli([[-52,-188],[52,-188],[128,-20],[76,-44],[60,0],[20,-40],[-30,-4],[-66,-46],[-126,-26]],'#a4182c',E,6);
    for(const s of [-1,1]){membro([[s*24,-92],[s*42,-54],[s*46,-18]],A,30);poli([[s*46-28,0],[s*46+30,0],[s*46+20,-34],[s*46-18,-34]],'#3a3060',E,5);ret(s*46-22,-30,44,8,O);elipse(s*40,-58,19,17,AC,E,0,5)}
    // cabelo
    poli([[-46,-262],[-96,-236],[-84,-204],[-118,-168],[-70,-172],[-76,-132],[-34,-180],[34,-190],[70,-206],[52,-250],[30,-290],[-20,-292]],'#ff8a2a',E,6);
    poli([[-44,-186],[44,-186],[32,-84],[-32,-84]],A,E,6);poli([[-30,-176],[30,-176],[0,-128]],AC,E,4);ret(-36,-104,72,16,'#5a2a20');elipse(0,-96,11,11,O,E,0,4);
    for(const s of [-1,1]){elipse(s*54,-180,27,22,AC,E,0,6);poli([[s*54,-200],[s*86,-222],[s*70,-184]],O,E,4)}
    // rosto
    elipse(2,-232,40,42,'#f2bd90',E,0,5);poli([[-40,-244],[-30,-278],[8,-284],[44,-256],[40,-238],[14,-262],[-8,-246]],'#ff8a2a',E,4);
    for(const s of [-1,1]){elipse(2+s*15,-232,7,9,'#14304a');brilho(s*15,-236,4);linha([[2+s*6,-247],[2+s*24,-252]],E,5)}
    poli([[-12,-212],[18,-214],[12,-198],[-4,-198]],'#6a1024',E,3);ret(-8,-212,20,4,'#fff');
    // tiara alada
    linha([[-38,-262],[2,-270],[42,-262]],O,9);elipse(2,-270,8,9,'#4fd8ff',E,0,3);
    for(const s of [-1,1])poli([[s*38+2,-262],[s*80,-312],[s*66,-282],[s*90,-286],[s*66,-264],[s*82,-260],[s*44,-248]],'#fff',E,4);
    // guitarra-relâmpago
    g.save();g.translate(-4,-126);g.rotate(-.5);poli([[-88,-8],[-42,-34],[-48,-10],[-6,-28],[10,-2],[-22,4],[-10,30],[-48,10],[-58,34],[-70,6]],'#2fd8ff',E,6);
      poli([[-2,-12],[112,-8],[112,6],[-2,10]],'#5a2a20',E,5);for(let n=0;n<8;n++)ret(14+n*12,-8,2,14,O);poli([[108,-14],[150,-28],[134,-6],[154,-2],[110,12]],'#ffe27a',E,5);
      for(const y of [-4,0,4])linha([[-50,y],[112,y]],'#eef4ff',1.5);g.restore();
    membro([[-50,-176],[-84,-130],[-50,-112]],A,24);elipse(-48,-112,17,16,O,E,0,5);
    membro([[50,-176],[92,-166],[66,-190]],A,24);elipse(66,-190,17,16,O,E,0,5);
    const s=Math.floor(t*10);raio(98,-330,-200,s+3,'#ffe27a',5);raio(98,-330,-200,s+3,'#fff',2);brilho(104,-200,16,'#ffe27a')},
  // quem aperta: manopla de guerreiro carregada de raio
  apertador(cor,a){return sprite(230,370,115,300,()=>{const E='#0c0614',[c,esc_,cl]=cor,A='#8f9ac4',AC='#c4cce8',AE='#545c88',O='#e8b04a';
    luz(0,-130,a?125:100,a?170:140,c,a?.9:.38);
    poli([[-54,84],[-44,-4],[44,-4],[54,84]],AE,E,6);for(const y of [14,42,68])poli([[-50-y*.08,y],[0,y+12],[50+y*.08,y],[48,y+10],[0,y+22],[-48,y+10]],A,E,3);
    for(const s of [-1,1])poli([[s*44,0],[s*86,-30],[s*60,26]],c,E,5);
    poli([[-58,-22],[58,-22],[52,14],[-52,14]],O,E,6);elipse(0,-4,13,13,c,E,0,4);brilho(-3,-7,6);
    const d=a?16:0;
    // dedos
    for(let n=0;n<4;n++){const x=-48+n*32,topo=-212+d+(n===0||n===3?18:0);
      poli([[x-15,-112],[x+15,-112],[x+14,topo+16],[x,topo-8],[x-14,topo+16]],a?AC:A,E,5);
      for(const y of [mix(-112,topo,.42),mix(-112,topo,.72)])linha([[x-13,y],[x,y-6],[x+13,y]],E,3);
      elipse(x,topo+16,7,7,a?'#fff':cl,E,0,2);if(a)luz(x,topo,30,30,c,.9)}
    // dorso
    poli([[-64,-118],[64,-118],[56,-52],[30,-20],[-30,-20],[-56,-52]],A,E,7);poli([[-52,-110],[52,-110],[44,-92],[-44,-92]],AC,E,3);
    poli([[-64,-74],[-102,-116],[-88,-138],[-62,-108]],AE,E,5);
    elipse(0,-62,27,29,esc_,O,0,6);elipse(0,-62,18,20,a?cl:c,E,0,3);
    poli([[5,-80],[-12,-60],[-2,-60],[-6,-44],[13,-66],[2,-66]],'#fff',E,2);
    for(const [x,y] of [[-46,-44],[46,-44],[-52,-100],[52,-100]])elipse(x,y,5,5,O,E,0,2);
    if(a){for(const s of [-1,1]){linha([[s*60,-60],[s*84,-92],[s*70,-108],[s*96,-150]],'#fff',5);linha([[s*60,-60],[s*84,-92],[s*70,-108],[s*96,-150]],c,2)}luz(0,-62,50,50,c,.9)}},{grao:.13,vol:.34})}
};

/* ---------- padrão cheio: exércitos de fantasia, castelos, espada cravada e portal de raios ---------- */
(()=>{const {E,cx,li,gente,olhos,boca,portal,asas,lampadas}=KIT,C=['#ff6a3a','#3ac8ff','#ffd24a'];
  const cristal=(x,y,w,h,c)=>{poli([[x-w/2,y],[x-w*.62,y-h*.55],[x,y-h],[x+w*.62,y-h*.6],[x+w/2,y]],c,E,4);poli([[x-w*.12,y],[x-w*.2,y-h*.5],[x,y-h],[x+w*.62,y-h*.6],[x+w/2,y]],'rgba(0,0,20,.25)');linha([[x-w*.36,y-6],[x-w*.42,y-h*.5]],'#fff',3)};
  const bandeira=(x,y,h,c,a)=>{li([[x,y],[x,y-h]],'#c8a050',4,4);poli([[x+2,y-h],[x+36,y-h+(a?6:0)],[x+26,y-h+13],[x+36,y-h+(a?24:28)],[x+2,y-h+26]],c,E,3)};
  Object.assign(TEMAS.tempestade,{atos:[['#30a8ff',.6],['#ffb020',.55],['#b040ff',.55],['#30e090',.45]],giro:1.2,
  plateia:[
    // cavaleiro
    {w:115,h:140,d(a,c){gente(a,{p:'#c8d0e8',r:'#8a94b8',c:'#5a6488',t:'nada',g:'#8a94b8',pe:'#5a6488',b:y=>{poli([[-12,-56+y],[12,-56+y],[10,-34+y],[0,-28+y],[-10,-34+y]],C[c],E,2.5)},h:y=>{elipse(0,-78+y,21,21,'#aab4d4',E,0,4);ret(-15,-82+y,30,7,E);ret(a?-10:-8,-81+y,6,4,C[c]);ret(a?5:3,-81+y,6,4,C[c]);poli([[0,-98+y],[-22,-118+y],[-30,-96+y],[-14,-90+y]],C[c],E,3)},m:(x,y,s)=>{if(s>0){li([[x,y+4],[x+4,y-40]],'#eef4ff',5);li([[x-7,y-4],[x+9,y-6]],'#ffd24a',4,4)}}})}},
    // mago
    {w:115,h:150,d(a,c){gente(a,{r:['#6a3ac0','#2a6ad0','#c03a5a'][c],s:1,t:'nada',p:'#f0c8a8',h:y=>{poli([[-13,-68+y],[13,-68+y],[8,-40+y],[0,-30+y],[-8,-40+y]],'#fff',E,3);elipse(0,-90+y,28,7,['#6a3ac0','#2a6ad0','#c03a5a'][c],E,0,3);poli([[-18,-92+y],[18,-92+y],[a?14:-8,-134+y]],['#6a3ac0','#2a6ad0','#c03a5a'][c],E,3.5);estrela(2,-106+y,7,'#ffd24a')},m:(x,y,s)=>{if(s<0){li([[x,y+30],[x,y-24]],'#8a5a34',4);luz(x,y-32,30,30,C[1],.9);elipse(x,y-32,9,9,C[1],E,0,3)}}})}},
    // anão com martelo
    {w:115,h:115,d(a,c){const y=a?-5:0;for(const s of [-1,1]){li([[s*10,-20+y],[s*12,-4]],'#5a3a2a',9);li([[s*18,-40+y],[s*32,a?-70:-24]],'#c03a3a',9)}cx(0,-14+y,46,32,'#8a4a2a');ret(-22,-28+y,44,6,'#ffd24a');elipse(0,-56+y,21,18,'#f0b890',E,0,3);poli([[-22,-56+y],[22,-56+y],[15,-28+y],[0,-16+y],[-15,-28+y]],['#e07a2a','#e8e0d0','#4a2a1a'][c],E,3.5);olhos(0,-62+y,8,3.5);elipse(0,-55+y,6,5,'#e08a6a',E,0,2);g.beginPath();g.arc(0,-66+y,21,Math.PI,0);g.closePath();g.fillStyle='#8a94b8';g.fill();g.strokeStyle=E;g.lineWidth=3.5;g.stroke();for(const s of [-1,1])poli([[s*18,-70+y],[s*36,-88+y],[s*22,-80+y]],'#f4ecd0',E,2.5);const m=a?-74:-28;li([[32,m+14],[34,m-14]],'#8a5a34',4);cx(35,m-10,28,16,'#aab4d4',3)}},
    // cristais que brilham
    {w:110,h:115,fixo:1,d(a,c){luz(0,-40,60,60,C[c],a?.8:.45);cristal(-24,0,22,56,C[c]);cristal(24,2,24,64,C[(c+1)%3]);cristal(0,4,30,98,C[c])}},
    // estandarte com escudo
    {w:110,h:135,fixo:1,d(a,c){bandeira(-8,0,124,C[c],a);poli([[-28,-52],[20,-52],[18,-20],[-4,-2],[-26,-20]],'#8a94b8',E,4);poli([[2,-46],[-12,-24],[-3,-24],[-9,-8],[9,-30],[0,-30],[8,-46]],C[c],E,2.5)}},
    // dragãozinho
    {w:115,h:125,d(a,c){KIT.bicho(a,{c:['#58b848','#e8503a','#5a8af0'][c],b:'#ffe8a0',r:'nada',h:y=>{for(const s of [-1,1]){poli([[s*8,-92+y],[s*20,-88+y],[s*24,-112+y]],'#f4ecd0',E,3);poli([[s*20,-46+y],[s*52,(a?-82:-60)+y],[s*46,-46+y],[s*54,-34+y],[s*22,-30+y]],'#ffb04a',E,3)}}})}}],
  marcos:[
    // castelo
    {w:300,h:420,luz:'#ffd24a',d(a,c){cx(0,0,210,130,'#4a4a78',6);for(let i=-4;i<=4;i+=2)cx(i*24,-130,26,18,'#4a4a78',5);for(const [x,w,h] of [[-104,64,230],[104,64,210],[0,84,290]]){cx(x,0,w,h,'#5e5e92',6);ret(x+w*.2,-h+4,w*.28,h-4,'rgba(0,0,20,.28)');poli([[x-w*.64,-h],[x+w*.64,-h],[x,-h-86]],x?C[c?1:0]:C[c?0:1],E,6);for(let k=0;k<3;k++)elipse(x,-h+36+k*48,7,13,(k+a)%2?'#ffe08a':'#b07a30',E,0,3.5);li([[x,-h-84],[x,-h-108]],'#c8a050',4,4);poli([[x,-h-108],[x+30,-h-100+(a?6:0)],[x,-h-92]],C[2],E,3)}g.beginPath();g.moveTo(-26,0);g.lineTo(-26,-46);g.arc(0,-46,26,Math.PI,0);g.lineTo(26,0);g.closePath();g.fillStyle='#2a1a28';g.fill();g.strokeStyle=E;g.lineWidth=5;g.stroke();for(const x of [-10,10])linha([[x,0],[x,-66]],'#8a94b8',4)}},
    // espada gigante cravada na rocha
    {w:240,h:420,luz:'#3ac8ff',d(a,c){poli([[-24,-40],[24,-40],[28,-300],[-28,-300]],'#dfe8ff',E,7);poli([[0,-40],[24,-40],[28,-300],[0,-300]],'#9ab0e0');linha([[0,-60],[0,-290]],a?C[1]:'#fff',7);poli([[-90,-300],[90,-300],[74,-330],[-74,-330]],'#ffd24a',E,6);for(const s of [-1,1])elipse(s*88,-314,15,15,C[c],E,0,5);cx(0,-330,24,58,'#7a3a2a',5);for(let i=0;i<4;i++)linha([[-11,-340-i*13],[11,-346-i*13]],'#ffd24a',3);elipse(0,-398,17,17,C[c],E,0,5);poli([[-100,0],[100,0],[66,-58],[24,-44],[0,-74],[-30,-46],[-70,-62]],'#4a4060',E,7);if(a){raio(-40,-290,-60,5,C[1],7);raio(-40,-290,-60,5,'#fff',3)}}},
    // agulhas de cristal
    {w:270,h:400,luz:'#b06aff',d(a,c){cristal(-80,0,60,190,C[1]);cristal(78,0,66,220,C[0]);cristal(-30,0,64,290,'#b06aff');cristal(28,4,80,380,C[c?2:1]);if(a)for(const [x,y] of [[28,-330],[-40,-240],[84,-180]])brilho(x,y,24)}}],
  arco:{w:840,h:790,luz:'#3ac8ff',d(a){portal(650,s=>{const c=s<0?C[0]:C[1];cx(0,0,100,50,'#4a4060',7);cx(0,-50,70,470,'#5e5e92',7);for(let i=0;i<5;i++){ret(-30,-120-i*90,60,8,'#3a3a60');poli([[8,-160-i*90],[-14,-122-i*90],[0,-122-i*90],[-8,-92-i*90],[16,-134-i*90],[2,-134-i*90]],(i+a)%2?c:'#8a94b8',E,3)}cristal(0,-516,76,150,c);luz(0,-590,90,100,c,.7)},
    ()=>{for(const s of [-1,1]){g.save();g.scale(s,1);g.rotate(-.13);poli([[-60,-16],[-60,16],[330,20],[372,0],[330,-20]],'#dfe8ff',E,7);poli([[-60,0],[-60,16],[330,20],[372,0]],'#9ab0e0');poli([[-70,-54],[-50,-54],[-50,54],[-70,54]],'#ffd24a',E,6);g.restore()}elipse(0,-4,66,66,'#4a4a78',E,0,9);elipse(0,-4,50,50,'#ffd24a',E,0,5);poli([[14,-48],[-24,6],[-4,6],[-16,42],[28,-14],[6,-14],[20,-48]],a?'#fff':C[1],E,5);if(a)for(const s of [-1,1]){linha([[s*70,-20],[s*130,20],[s*180,-10],[s*250,34],[s*320,10]],C[1],9);linha([[s*70,-20],[s*130,20],[s*180,-10],[s*250,34],[s*320,10]],'#fff',4)}})}},
  voadores:[
    {w:200,h:120,ritmo:4,d(a,c){const k=[ '#e8503a','#3a8af0','#58b848'][c];li([[-24,4],[-66,10],[-90,-8]],k,9);for(const s of [0,1])poli([[-10+s*4,0],[-40+s*4,a?46:-50],[-12,a?34:-38],[16,a?44:-48],[22,0]],s?k:'#2a2040',E,4);elipse(0,6,32,16,k,E,0,4);li([[24,0],[46,-18]],k,14);poli([[38,-34],[66,-28],[84,-16],[62,-8],[42,-8]],k,E,4);poli([[42,-32],[30,-52],[52,-36]],'#f4ecd0',E,3);elipse(58,-22,4,4,'#ffe04a',E,0,2)}},
    {w:160,h:110,ritmo:5,d(a,c){poli([[-8,0],[-34,a?30:-44],[0,a?24:-34],[14,2]],'#fff',E,4);elipse(0,10,34,15,'#eef0ff',E,0,4);for(const [x,q] of [[-22,-6],[-14,6],[18,-4],[26,8]])li([[x,20],[x+(a?q:-q),40]],'#eef0ff',5,4);li([[26,4],[44,-20]],'#eef0ff',12);elipse(52,-24,16,10,'#eef0ff',E,.3,3.5);poli([[44,-32],[34,-12],[24,4],[16,-6],[30,-28]],C[c],E,3);poli([[52,-34],[62,-56],[58,-32]],'#ffd24a',E,2.5);poli([[-34,6],[-58,18],[-40,20]],C[c],E,3)}},
    {w:90,h:90,modo:'gira',d(a,c){elipse(0,0,36,36,C[c],E,0,5);elipse(0,0,24,24,'#8a94b8',E,0,4);estrela(0,0,18,'#ffd24a',E,4,.4)}}]})})();
