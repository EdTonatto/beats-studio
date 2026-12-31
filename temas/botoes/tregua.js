/* ================= TRÉGUA: noite de 1983, turma dos gatos contra turma dos cães; um pombo aparta e, nos dourados, a briga vira roda de dança ================= */
TEMAS.tregua={
  nevoa:'#1d1233',nevoaMax:.72,amb:1,vinheta:.62,
  cores:[['#19c8d8','#0a5566','#c4f8ff'],['#ee3f8e','#7a1248','#ffd2e6']],destaque:'#ff9a3c',barra:'#e8d9ff',
  intro:['NO FIGHT','JUST DANCE'],unidade:'MOVES',elogios:['SMOOTH!','STAY COOL!','NICE STEP!','SO FRESH!','ON BEAT!'],ouroTxt:['TRUCE!','NO FIGHT!','ALL DANCE!'],
  // ícones: cabeça de gato (pista esquerda) e cabeça de cão (pista direita)
  icones:[()=>{const E='#062a33';poli([[-34,-6],[-32,-40],[-10,-24]],'#fff',E,4);poli([[34,-6],[32,-40],[10,-24]],'#fff',E,4);elipse(0,4,34,29,'#fff',E,0,4);
      for(const s of [-1,1]){elipse(s*14,-2,5,8,E);linha([[s*16,14],[s*42,10]],E,3);linha([[s*16,19],[s*40,24]],E,3)}poli([[-5,10],[5,10],[0,16]],'#ee3f8e')},
    ()=>{const E='#3a0620';elipse(0,2,29,32,'#fff',E,0,4);for(const s of [-1,1]){elipse(s*31,-6,12,27,'#fff',E,s*-.35,4);elipse(s*11,-8,5,6,E)}
      elipse(0,15,17,13,'#ffd2e6',E,0,3);elipse(0,9,8,6,E);linha([[0,15],[0,23]],E,3);elipse(0,28,6,7,'#ee3f8e',E,0,2)}],
  // botões: couro com tachas
  texBotao:(u,v)=>(fbm((u+1)/2,(v+1)/2,11,11,3)-.5)*.7+(Math.abs(Math.max(Math.abs(u),Math.abs(v))-.62)<.045&&((u+v+4)*7%1)<.4?.55:0),
  // pista: asfalto molhado com os neons refletidos; borda: meio-fio pintado com luzinhas
  pistaPx(u,v,x,y){const a=borda(u),n=fbm(u,v,90,480,3),h=h2(x,y);
    if(a>236&&a<276){const q=(v*40)%1,d=Math.hypot((a-256)/9,(q-.5)*4);if(d<.5)return [255,170,70,200];
      return pal(q<.5?['#3a2a10','#8a6614','#c99a24']:['#0d0b12','#1c1824','#2e2838'],.35+n*.6,x,y)}
    if(a>=276)return pal(['#06050b','#0e0b17','#181324'],n,x,y);
    if(Math.abs(u-.5)<.006&&(v*32)%1<.55)return pal(['#5a4a18','#9a7f22'],n+.1,x,y).concat(40);
    const r=Math.abs(fbm(u,v,9,60,4)-.5);if(r<.008)return [5,4,9,0];
    const poça=clamp((fbm(u,v,4,22,3)-.56)*5);if(poça>.05){const c=u<.5?[12,70,86]:[88,20,58],s=fbm(u,v,40,520,2)-.35,k=poça*clamp(s*2.4);
      return [12+c[0]*k|0,11+c[1]*k|0,22+c[2]*k|0,k*70|0]}
    const c=pal(['#0c0a13','#131020','#1b172a','#241f36'],n*1.7-.4,x,y);return h>.985?[58,52,76,0]:c},
  // chão: calçada de placas, bueiros e chiclete velho
  chaoPx(u,v,x,y){const col=Math.floor(u*9),vv=v*60+(col%2)*.5,fu=(u*9)%1,fv=vv%1,n=fbm(u,v,70,380,3);
    if(fu<.025||fv<.03)return [7,6,12,0];
    const id=h2(col,Math.floor(vv)%61);
    if(id>.95&&Math.hypot(fu-.5,fv-.5)<.3)return (Math.floor((fu+fv)*14)%2?[10,9,16,0]:[70,58,84,0]);
    if(h2(x>>1,y>>1)>.996)return [255,150,200,110];
    return pal(['#110e1b','#1a1628','#241e35','#302843'],n*1.2-.2+id*.35-.15,x,y)},
  prepara(){this.ceuA=ceuDe(['#07051a','#120a2e','#261046','#451a58','#7a2a58','#c2553e'],.1);this.ceuB=ceuDe(['#3a1a6a','#8a2e86','#d8487a','#ff7a54','#ffb648','#ffe89a'],.1);
    this.n1=nuvens(130,6,.47,['#1c1140','#3a1e62','#6e3470'],.85);
    const predios=(h,n,cor,cor2,aro,sem,jan)=>{const c=nova(1080,h);em(c,()=>{for(let i=0;i<n;i++){const x=Math.round(i*1080/n),w=Math.ceil(1080/n)+2,a=Math.round(h*(.34+rnd(i+sem)*.46)),top=h-a;
      ret(x,top,w,a,i%2?cor:cor2);ret(x,top,w,5,aro);ret(x+w-6,top,6,a,'rgba(0,0,0,.3)');
      if(i%3===0){const cx=x+w/2;for(const s of [-1,1])linha([[cx+s*14,top],[cx+s*11,top-20]],cor,4);ret(cx-18,top-46,36,28,cor2);poli([[cx-20,top-46],[cx,top-62],[cx+20,top-46]],cor);linha([[cx-18,top-32],[cx+18,top-32]],aro,2)}
      else if(i%3===1){linha([[x+w*.3,top],[x+w*.3,top-30]],aro,2);linha([[x+w*.3-9,top-22],[x+w*.3+9,top-22]],aro,2)}
      for(let yy=top+14,l=0;yy<h-12;yy+=20,l++)for(let xx=x+9,k=0;xx<x+w-14;xx+=18,k++){const q=h2(i*31+k+sem,l);ret(xx,yy,9,11,q<jan?(q<jan*.5?'#ffcf6a':'#8ff0ff'):'rgba(8,4,20,.55)')}}});return c};
    this.longe=predios(150,15,'#21144a','#2a1a56','#6a3a7e',7,.2);this.perto=predios(112,10,'#0d0920','#140e2c','#4a2a66',41,.12);
    this.acesos=predios(112,10,'#0d0920','#140e2c','#ff9a3c',41,.75);
    const S=this.s={},E='#07040f';
    // lanchonete que não fecha, com letreiro de neon
    S.diner=sprite(260,230,130,224,()=>{ret(-112,-150,224,150,'#8a3a3e');for(let y=-142;y<-8;y+=14)for(let x=-108+((y/14)&1)*14;x<104;x+=30)ret(x,y,24,8,'rgba(0,0,0,.22)');
      ret(-118,-160,236,14,'#d9d0e0');ret(-64,-214,128,48,'#171026');g.strokeStyle='#ff5aa8';g.lineWidth=5;g.strokeRect(-60,-210,120,40);
      ret(-96,-112,120,72,'#ffd27a');ret(-96,-112,120,22,'#ffe8b0');for(const x of [-70,-36,-2]){elipse(x,-58,11,6,'#c2303a',E,0,3);linha([[x,-52],[x,-40]],E,4)}
      for(const x of [-56,-16])linha([[x,-112],[x,-40]],'#6a2a30',4);ret(-100,-42,128,8,'#d9d0e0');
      ret(44,-108,52,108,'#171026');ret(50,-100,40,58,'#8ff0ff');elipse(56,-50,3.5,3.5,'#ffd23c');
      for(let i=0;i<8;i++)poli([[-104+i*17,-130],[-87+i*17,-130],[-90+i*17,-114],[-101+i*17,-114]],i%2?'#f0e6da':'#19c8d8',E,2)},{grao:.18,vol:.36});
    // carro quadrado de 1983
    S.carro=sprite(250,140,125,132,()=>{poli([[-108,-22],[-112,-58],[-72,-64],[-48,-104],[46,-104],[70,-66],[110,-60],[114,-22]],'#c9672a',E,5);
      poli([[-58,-66],[-42,-96],[-6,-96],[-6,-66]],'#8fdcf0',E,4);poli([[4,-66],[4,-96],[40,-96],[58,-66]],'#8fdcf0',E,4);linha([[-48,-92],[-56,-72]],'#fff',3);
      ret(-110,-44,224,9,'#e9e2ee');ret(-116,-30,234,12,'#8d849c');ret(102,-57,12,13,'#fff3a6');ret(-112,-55,9,15,'#ff3a4a');linha([[-2,-64],[-2,-26]],'#7a3a14',3);ret(8,-56,16,5,'#e9e2ee');
      for(const x of [-68,70]){elipse(x,-20,27,27,'#120c1c',E,0,4);elipse(x,-20,13,13,'#d9d0e0',E,0,3);elipse(x,-20,4,4,'#4a3a5a')}},{grao:.14,vol:.34});
    // fliperama
    S.fliper=sprite(120,210,60,204,()=>{poli([[-38,0],[-38,-104],[-48,-122],[-34,-132],[-40,-196],[40,-196],[34,-132],[48,-122],[38,-104],[38,0]],'#3a2a8a',E,5);
      ret(-32,-190,64,24,'#ff9a3c');ret(-26,-158,52,42,'#05030c');poli([[-46,-118],[46,-118],[38,-104],[-38,-104]],'#171026',E,3);linha([[-18,-114],[-18,-128]],'#d9d0e0',4);elipse(-18,-130,6,6,'#ee3f8e',E,0,2);
      for(const [x,c] of [[8,'#19c8d8'],[24,'#ffd23c']])elipse(x,-112,6,4,c,E,0,2);ret(-16,-76,32,34,'#171026');ret(-9,-68,5,14,'#ffd23c');ret(5,-68,5,14,'#ffd23c');
      for(const s of [-1,1])poli([[s*34,-8],[s*34,-96],[s*24,-52]],'#ee3f8e')},{grao:.16,vol:.36});},
  // membro de uma turma: tipo 0 = gato (jaqueta azul), 1 = cão (jaqueta rosa)
  bicho(x,y,s,tipo,t,v,k,calmo){const E='#07040f',cl=tipo?['#d99a5a','#f6d8a8','#8a5228']:['#8a86b0','#e6e2f6','#565078'],[c,cd,cc]=this.cores[tipo];
    const b=Math.floor(t*M.bpm/60+k)%2?1:-1,q=v*8;g.save();g.translate(x,y);g.scale(s,s);
    // rabo
    const rx=tipo?1:-1;linha([[rx*22,-52],[rx*52,-60-v*6],[rx*(58+Math.sin(t*5+k)*14),-96]],E,tipo?18:14);linha([[rx*22,-52],[rx*52,-60-v*6],[rx*(58+Math.sin(t*5+k)*14),-96]],cl[0],tipo?11:8);
    for(const d of [-1,1]){const px=d*(20+q*.6),kx=d*(24+q*1.4)+(calmo&&d===b?d*14:0);linha([[d*12,-50+q*.5],[kx,-28],[px,-6]],E,19);linha([[d*12,-50+q*.5],[kx,-28],[px,-6]],'#2c2450',12);
      elipse(px+d*7,-4-(calmo&&d===b?v*8:0),17,9,'#f0ecfa',E,0,3);ret(px-2,-5-(calmo&&d===b?v*8:0),18,3,c)}
    // tronco: jaqueta
    poli([[-28,-48+q],[28,-48+q],[34,-108+q],[-34,-108+q]],c,E,5);poli([[-9,-106+q],[9,-106+q],[5,-50+q],[-5,-50+q]],'#f0ecfa');linha([[-18,-102+q],[-20,-56+q]],cc,4);linha([[4,-106+q],[4,-50+q]],cd,3);ret(-29,-54+q,58,8,'#171026');ret(-6,-55+q,12,10,'#ffd23c');
    // braços: na briga, um estala os dedos; na trégua, os dois para o alto
    for(const d of [-1,1]){const alto=calmo||d===b,m=calmo?[d*(56+(d===b?6:0)),-150+q-(d===b?v*18:0)]:alto?[d*54,-92+q-v*10]:[d*20,-70+q],co=calmo?[d*52,-108+q]:[d*50,-78+q];
      linha([[d*28,-100+q],co,m],E,18);linha([[d*28,-100+q],co,m],c,11);elipse(m[0],m[1],10,10,cl[1],E,0,3);
      if(!calmo&&d===b&&v>.45)for(let i=-1;i<=1;i++)linha([[m[0]+d*14,m[1]-10+i*9],[m[0]+d*24,m[1]-13+i*14]],'#fff3a6',3)}
    const hy=-140+q*1.5,inc=calmo?b*.09:0;g.save();g.translate(0,hy);g.rotate(inc);
    if(tipo){elipse(0,0,31,31,cl[0],E,0,4);for(const d of [-1,1])elipse(d*32,2+v*5,11,25,cl[2],E,d*(-.3-v*.25),4);elipse(0,13,19,15,cl[1],E,0,3);elipse(0,7,8,6,E);
      if(calmo){elipse(0,21,9,7,'#3a0a1a',E,0,2);elipse(0,26,5,6,'#ff7aa0')}else linha([[-8,22],[0,18],[8,22]],E,3)}
    else{for(const d of [-1,1]){poli([[d*30,-6],[d*32,-42],[d*8,-26]],cl[0],E,4);poli([[d*26,-12],[d*28,-32],[d*14,-24]],'#ff9ac0')}elipse(0,0,32,28,cl[0],E,0,4);elipse(0,12,15,10,cl[1]);poli([[-5,7],[5,7],[0,13]],'#ee3f8e',E,2);
      for(const d of [-1,1])for(const j of [-3,4])linha([[d*12,13],[d*40,12+j]],'#e6e2f6',1.5);if(calmo){g.beginPath();g.arc(0,15,8,.1,Math.PI-.1);g.strokeStyle=E;g.lineWidth=3;g.stroke()}else linha([[-7,21],[0,17],[7,21]],E,3)}
    for(const d of [-1,1]){if(calmo)linha([[d*12-7,-4],[d*12,-10],[d*12+7,-4]],E,3.5);else{elipse(d*12,-5,7,6,'#fff',E,0,2);elipse(d*11,-4,3,4,E);linha([[d*21,-17],[d*4,-9]],E,4)}}
    // faixa na testa da cor da turma
    poli([[-28,-24],[28,-24],[30,-16],[-30,-16]],c,E,3);linha([[rx*28,-20],[rx*46,-14+v*6]],c,6);linha([[rx*28,-20],[rx*42,-30]],c,5);
    g.restore();g.restore()},
  // o pombo que aparta a briga
  pombo(x,y,s,t,v,calmo){const E='#07040f',P='#a9b4d8',P2='#d8def4',b=Math.floor(t*M.bpm/60)%2?1:-1,q=v*9;g.save();g.translate(x,y);g.scale(s,s);
    for(const d of [-1,1]){linha([[d*18,-46+q*.5],[d*(26+q),-24],[d*24,-6]],E,16);linha([[d*18,-46+q*.5],[d*(26+q),-24],[d*24,-6]],'#ff9a3c',9);elipse(d*31,-6,23,11,'#f0ecfa',E,0,4);ret(d*31-14,-6,28,4,'#ee3f8e')}
    // corpo e peito furta-cor
    elipse(0,-84+q,48,52,P,E,0,5);elipse(0,-72+q,30,34,P2);elipse(0,-116+q,30,14,'#4fc9a8');elipse(0,-111+q,23,8,'#9a5ad8');
    // jaqueta de colégio aberta
    for(const d of [-1,1]){poli([[d*14,-116+q],[d*44,-106+q],[d*48,-58+q],[d*20,-40+q]],'#5a2e9a',E,4);linha([[d*42,-66+q],[d*22,-48+q]],'#ffd23c',5);elipse(d*31,-84+q,6,6,'#ffd23c',E,0,2)}
    // asas abertas, "calma aí"
    for(const d of [-1,1]){const up=calmo?(d===b?34+v*14:6):v*8,pts=[[d*40,-106+q],[d*72,-112+q-up*.5],[d*96,-132+q-up]];linha(pts,E,30);linha(pts,'#5a2e9a',21);
      const [mx,my]=pts[2];for(let i=-2;i<=1;i++){const a=-Math.PI/2+d*(.45+i*.34);linha([[mx,my],[mx+Math.cos(a)*30,my+Math.sin(a)*30]],E,13);linha([[mx,my],[mx+Math.cos(a)*30,my+Math.sin(a)*30]],P,7)}elipse(mx,my,13,13,P,E,0,3)}
    // cabeça
    const hx=Math.sin(t*M.bpm/60*Math.PI)*6,hy=-160+q*1.6;elipse(hx,hy,39,38,P,E,0,5);
    for(const d of [-1,1]){elipse(hx+d*16,hy-4,13,14,'#fff',E,0,3);if(calmo)linha([[hx+d*16-8,hy-2],[hx+d*16,hy-10],[hx+d*16+8,hy-2]],E,4);else{elipse(hx+d*15,hy-3,6,7,E);ret(hx+d*15+1,hy-8,3,3,'#fff')}}
    poli([[hx-15,hy+10],[hx+15,hy+10],[hx,hy+(calmo?22:30)]],'#ffb13c',E,3);if(calmo)poli([[hx-9,hy+24],[hx+9,hy+24],[hx,hy+33]],'#ff9a3c',E,3);
    // fone e topete
    for(let i=-1;i<=1;i++)poli([[hx+i*12-7,hy-34],[hx+i*17,hy-58-(i?0:8)],[hx+i*12+7,hy-34]],P,E,3);
    g.beginPath();g.arc(hx,hy,43,Math.PI*1.08,Math.PI*1.92);g.strokeStyle=E;g.lineWidth=10;g.stroke();g.strokeStyle='#ff9a3c';g.lineWidth=4;g.stroke();
    for(const d of [-1,1]){elipse(hx+d*41,hy-2,11,17,'#ff9a3c',E,0,4);elipse(hx+d*43,hy-2,4,9,'#ffd23c')}g.restore()},
  // trem elevado passando atrás dos prédios
  trem(t,sx){const f=mod(t,9)/6;if(f>1)return;const x=W+40-f*(W+520);ret(0,HOR-101,W,5,'#2a1a4a');
    for(let k=0;k<4;k++){const c=x+k*112+sx;ret(c,HOR-134,106,34,'#07040f');ret(c+3,HOR-131,100,28,'#8a84b0');ret(c+3,HOR-112,100,5,'#ee3f8e');for(let j=0;j<4;j++)ret(c+10+j*24,HOR-127,16,13,'#ffe29a')}
    luz(x+sx,HOR-118,50,26,'#ffe29a',.6)},
  ceu(t,p,e,i,go,v){const sx=-v*34,paz=go<1.8?1-suave((go-1)/.8):0;g.drawImage(this.ceuA,0,0);g.globalAlpha=clamp(paz*.85);g.drawImage(this.ceuB,0,0);g.globalAlpha=1;
    for(let k=0;k<34;k++){g.globalAlpha=(.25+.6*Math.abs(Math.sin(t*1.2+k*2)))*(1-paz);brilho(mod(rnd(k)*W+sx*.2,W),rnd(k+5)*140+6,1.5+rnd(k+9)*2,'#dccfff')}g.globalAlpha=1;
    const lx=W*.76+sx*.3;luz(lx,62,90,80,'#ff9ad0',.3);elipse(lx,62,27,27,'#ffe4c8');elipse(lx-6,56,18,17,'#fff3e2');
    g.globalAlpha=.8;rola(this.n1,t*7+sx*.4,48);g.globalAlpha=1;
    // holofotes: sempre dois, e na trégua abrem em leque
    for(let k=0;k<4;k++){if(k>1&&!paz)continue;const bx=[90,W-90,200,W-200][k],a=-Math.PI/2+Math.sin(t*(.5+k*.13)+k*2)*.55,L=420;
      soma((k>1?paz*.5:.14+p.v*.08+paz*.25),()=>{const q=g.createLinearGradient(bx,HOR-60,bx+Math.cos(a)*L,HOR-60+Math.sin(a)*L);q.addColorStop(0,paz?'rgba(255,224,130,.9)':'rgba(170,190,255,.8)');q.addColorStop(1,'rgba(170,160,255,0)');
        poli([[bx-5,HOR-60],[bx+Math.cos(a-.07)*L,HOR-60+Math.sin(a-.07)*L],[bx+Math.cos(a+.07)*L,HOR-60+Math.sin(a+.07)*L],[bx+5,HOR-60]],q)})}
    rola(this.longe,sx*.4,HOR-150);this.trem(t,sx*.5);
    rola(this.perto,sx*.8,HOR-86);if(paz){g.globalAlpha=paz;rola(this.acesos,sx*.8,HOR-86);g.globalAlpha=1}
    // o galpão do encontro, no fim da rua
    const cx=W/2-sx*.2;poli([[cx-92,HOR+4],[cx-92,HOR-62],[cx,HOR-92],[cx+92,HOR-62],[cx+92,HOR+4]],'#3a1c3e','#07040f',5);
    for(let k=-3;k<=3;k++)ret(cx+k*24-4,HOR-52,9,13,paz||mod(Math.floor(t*M.bpm/60)+k,4)<2?'#ffcf6a':'#2a1230');
    ret(cx-32,HOR-32,64,36,'#07040f');ret(cx-28,HOR-28,56,32,paz?'#ffe29a':'#8a3a5e');for(let j=0;j<3;j++){const dx=cx-18+j*18,h=Math.abs(Math.sin(t*M.bpm/60*Math.PI+j*1.3))*5;elipse(dx,HOR-16-h,4,4,'#12081e');ret(dx-4,HOR-13-h,8,15+h,'#12081e')}
    luz(cx,HOR-20,90,50,paz?'#ffd23c':'#ee3f8e',.3+p.v*.3)},
  neblina(t,p,e,i){const q=g.createLinearGradient(0,HOR-18,0,HOR+76);q.addColorStop(0,'rgba(200,80,140,0)');q.addColorStop(.3,`rgba(${mix(120,220,i)|0},70,${mix(170,130,i)|0},${.34+p.v*.14*e})`);q.addColorStop(1,'rgba(29,18,51,0)');g.fillStyle=q;g.fillRect(-12,HOR-18,W+24,94)},
  // vapor de bueiro
  vapor(x,y,t,k,a){for(let i=0;i<5;i++){const f=mod(t*.45+i/5+rnd(k),1);luz(x+Math.sin(t*1.4+i*2+k)*14*f,y-f*120,18+f*36,14+f*26,'#b8a8e8',a*(1-f))}},
  nObjetos:6,
  objeto(tp,t,v,k,lado,go){const calmo=go<1.9,E='#07040f';
    if(tp===0){this.bicho(0,0,1.32,0,t,v,k,calmo)}
    else if(tp===1){this.bicho(0,0,1.32,1,t,v,k,calmo)}
    else if(tp===2){// caixote de leite com um radião
      ret(-40,-44,80,44,'#1f8a6a');for(let i=0;i<4;i++)ret(-34+i*19,-36,12,28,'#07040f');g.save();g.translate(0,-44);g.scale(1+v*.04,1+v*.06);
      linha([[-44,-70],[-34,-96],[34,-96],[44,-70]],E,10);linha([[-44,-70],[-34,-96],[34,-96],[44,-70]],'#d9d0e0',5);poli([[-70,0],[-70,-72],[70,-72],[70,0]],'#8d849c',E,5);ret(-64,-66,128,16,'#2a2240');
      for(let i=0;i<9;i++){const h=3+Math.abs(Math.sin(t*9+i*1.7+k))*9*(v+.3);ret(-22+i*5,-52-h,3,h,i<6?'#4be04c':'#ee3f8e')}
      for(const d of [-1,1]){elipse(d*40,-26,24,24,'#171026',E,0,4);elipse(d*40,-26,14+v*5,14+v*5,d<0?'#19c8d8':'#ee3f8e');elipse(d*40,-26,6,6,'#f0ecfa')}ret(-12,-40,24,26,'#3a2e58');ret(-9,-34,18,8,'#ffd23c');g.restore();
      for(let i=0;i<2;i++){const f=mod(t*.8+i*.5+rnd(k),1),x=-30+i*60+Math.sin(f*6)*12,y=-150-f*70;g.globalAlpha=1-f;elipse(x,y,9,7,'#ffd23c',E,-.3,3);linha([[x+7,y-2],[x+7,y-30],[x+19,y-22]],'#ffd23c',4);g.globalAlpha=1}}
    else if(tp===3){poe(this.s.diner,0,0,1);texto('DINER',0,-202,3,mod(t,2.4)<2.1?'#ff8ac0':'#8a3a66');luz(0,-190,90,46,'#ff5aa8',.3+v*.25);luz(-36,-76,80,60,'#ffd27a',.25)}
    else if(tp===4){const h=Math.floor(t*M.bpm/60+k)%2?v*10:0;elipse(0,-4,104,10,'rgba(0,0,0,.4)');g.save();g.scale(lado<0?1:-1,1);poe(this.s.carro,0,-h,1,(Math.floor(t*M.bpm/60)%4<2?-1:1)*v*.04);
      luz(140,-46,90,34,'#fff3a6',.35+v*.4);g.restore()}
    else{poe(this.s.fliper,0,0,1.04);const y=-143;for(let i=0;i<5;i++)for(let j=0;j<3;j++)if((i+j+Math.floor(t*5))%3)ret(-20+i*9,-158+j*9+(Math.floor(t*3+i)%2)*2,6,5,j?'#4be04c':'#ee3f8e');
      ret(-22+mod(t*40+k*9,40),-124,6,5,'#ffd23c');luz(0,y,56,48,'#6aa8ff',.3+v*.3);texto('1983',0,-178,2,'#3a1230')}},
  // postes: lâmpada de rua amarelada
  poste(t,v,k,lado,go){const E='#07040f',d=-lado;linha([[0,0],[0,-150],[d*14,-170],[d*40,-172]],E,11);linha([[0,0],[0,-150],[d*14,-170],[d*40,-172]],'#4a3e6e',5);ret(-9,-12,18,12,'#2a2048');
    poli([[d*26,-174],[d*54,-174],[d*48,-162],[d*32,-162]],'#171026',E,3);const c=go<1.6?(mod(k,2)?'#19c8d8':'#ee3f8e'):'#ffb13c';elipse(d*40,-159,9,6,c);luz(d*40,-150,56,52,c,.4+v*.35)},
  // estilhaços: notas musicais, patinhas e estrelas
  particula(x,y,d,vida,i,c,r){const z=(7+r*9)*vida+3;g.save();g.translate(x,y);g.rotate((d*7+i)*(r-.5)*2);
    if(i%3===0){elipse(0,z*.5,z*.6,z*.45,c[2],'#07040f',-.3,2);linha([[z*.5,z*.4],[z*.5,-z],[z*1.2,-z*.5]],'#07040f',5);linha([[z*.5,z*.4],[z*.5,-z],[z*1.2,-z*.5]],c[2],2.5)}
    else if(i%3===1){elipse(0,z*.3,z*.7,z*.55,c[0],'#07040f',0,2);for(let j=-1;j<=1;j++)elipse(j*z*.55,-z*.55+Math.abs(j)*z*.2,z*.25,z*.3,c[2],'#07040f',0,1.5)}
    else estrela(0,0,z,i%2?'#ffd23c':'#ffffff','#07040f',4,.35);g.restore()},
  frente(t,p,e,i){this.vapor(34,H-190,t,3,.16+p.v*.05);this.vapor(W-34,H-330,t,9,.14+p.v*.05);
    const go=ouroDe(t);if(go<2.4){const s=Math.round((t-go)*10);g.globalAlpha=clamp((2.4-go)/.6);for(let k=0;k<40;k++){const x=(k%2?W-8-rnd(k+s)*96:8+rnd(k+s)*96)+Math.sin(go*6+k)*9,y=-20+go*(220+rnd(k+3)*260)-rnd(k+s+7)*140+90;
      g.save();g.translate(x,y);g.rotate(go*5+k);ret(-5,-2,10,5,['#19c8d8','#ee3f8e','#ffd23c','#f0ecfa'][k%4]);g.restore()}g.globalAlpha=1}},
  // capa: o pombo entre o gato e o cão, já em trégua
  mascote(t){luz(0,-150,200,180,'#ff9a3c',.45);
    this.bicho(-146,-78,1.22,0,t,.3,0,true);this.bicho(146,-78,1.22,1,t,.3,1,true);
    this.pombo(0,0,1.34,t,.25,false)},
  // quem aperta: pata de gato à esquerda, pata de cão à direita, com munhequeira da turma
  apertador(cor,a){const cao=cor===this.cores[1];return sprite(230,370,115,300,()=>{const E='#07040f',[c,esc_,cl]=cor,P=cao?'#d99a5a':'#8a86b0',P2=cao?'#f6d8a8':'#e6e2f6';
    luz(0,-110,112,170,c,a?.75:.42);
    // braço com jaqueta de couro
    poli([[-50,84],[-42,-20],[42,-20],[50,84]],'#1f1838',E,6);linha([[-26,4],[-32,82]],c,9);linha([[22,4],[28,82]],'#8d849c',4);for(let i=0;i<6;i++)ret(20+i,10+i*12,10,3,'#8d849c');
    poli([[-46,-42],[46,-42],[46,-6],[-46,-6]],c,E,5);linha([[-44,-32],[44,-32]],cl,5);linha([[-44,-16],[44,-16]],esc_,5);
    for(const x of [-24,0,24])estrela(x,-24,9,'#ffd23c',E,4,.45);
    g.save();g.translate(0,a?-4:0);
    const dedos=cao?[[-48,-148],[-18,-172],[18,-172],[48,-148]]:[[-52,-152],[-19,-184],[19,-184],[52,-152]];
    if(!cao)for(const [x,y] of dedos){const h=a?34:16;poli([[x-7,y-12],[x+x*.12,y-20-h],[x+8,y-12]],'#fff6e8',E,3)}
    elipse(0,-96,cao?64:58,56,P,E,0,6);
    for(const [x,y] of dedos){elipse(x,y,cao?23:19,cao?25:23,P,E,0,5);elipse(x,y+2,cao?11:9,cao?13:12,'#ff9ac0',E,0,2);if(cao)poli([[x-5,y-22],[x,y-36],[x+5,y-22]],'#3a2a20',E,3)}
    g.beginPath();g.moveTo(-36,-76);g.bezierCurveTo(-46,-112,-14,-134,0,-116);g.bezierCurveTo(14,-134,46,-112,36,-76);g.bezierCurveTo(18,-56,-18,-56,-36,-76);g.closePath();g.fillStyle='#ff9ac0';g.fill();g.strokeStyle=E;g.lineWidth=4;g.stroke();
    elipse(-10,-100,9,6,'#ffc9dc');
    for(const s of [-1,1])linha([[s*52,-90],[s*44,-58]],P2,6);g.restore();
    if(a)for(const s of [-1,1]){luz(s*80,-110,34,40,cl,.9);for(let i=0;i<3;i++)brilho(s*(84+i*7),-60-i*30,9-i*2,cl)}},{grao:.14,vol:.32})}
};

/* ---------- padrão cheio: vizinhança em festa, prédio com escada de incêndio, cinema e viaduto de semáforos ---------- */
(()=>{const {E,cx,li,gente,bicho,olhos,boca,portal,predio,lampadas}=KIT,C=['#3ad8f0','#ff4f8a','#ffb84a'];
  const gato=['#8a94b8','#f0a040','#f4f0ff'],cao=['#c88a50','#f4e4c8','#7a4a34'];
  Object.assign(TEMAS.tregua,{atos:[['#ff8a30',.6],['#20d0e0',.5],['#ff4a9a',.5],['#ffd040',.45]],giro:.95,
  plateia:[
    {w:110,h:125,d(a,c){bicho(a,{c:gato[c],b:'#fff',r:'gato',v:'#2a9ab8',h:y=>{linha([[0,-56+y],[0,-14+y]],E,3);for(const s of [-1,1])linha([[s*8,-68+y],[s*24,-70+y]],E,2)}})}},
    {w:115,h:125,d(a,c){bicho(a,{c:cao[c],b:'#fff4e0',o:'#6a3a28',r:'cao',v:'#d83a6a',h:y=>{linha([[0,-56+y],[0,-14+y]],E,3);ret(-24,-92+y,48,7,'#ffb84a')}})}},
    // gatinha de polainas
    {w:110,h:130,d(a,c){bicho(a,{c:gato[(c+1)%3],b:'#fff',r:'gato',h:y=>{poli([[-30,-22+y],[30,-22+y],[15,-40+y],[-15,-40+y]],C[c],E,3);for(const s of [-1,1])poli([[0,-98+y],[s*16,-108+y],[s*16,-90+y]],C[c],E,2.5)}})}},
    // lata de lixo com gato dentro
    {w:95,h:110,d(a,c){const y=a?-22:-4;for(const s of [-1,1])poli([[s*6,-74+y],[s*20,-88+y],[s*20,-64+y]],gato[c],E,3);elipse(0,-60+y,22,18,gato[c],E,0,3.5);olhos(0,-64+y,8,4.5,'#ffe880',a);boca(0,-52+y,4,a);poli([[-28,-52],[28,-52],[23,0],[-23,0]],'#7a86a0',E,4);for(const x of [-13,0,13])linha([[x,-46],[x*.85,-6]],'#4a5470',4);elipse(0,-52,29,6,null,E,0,4);if(a)elipse(0,-86+y,28,8,'#9aa6c0',E,.2,3.5)}},
    // hidrante e pombo
    {w:95,h:105,fixo:1,d(a,c){cx(-8,0,38,10,'#c03030');cx(-8,-10,28,42,'#e84040');elipse(-8,-54,17,13,'#e84040',E,0,4);cx(-8,-64,8,8,'#ffb84a',3);for(const s of [-1,1])elipse(-8+s*17,-34,6,7,'#ffb84a',E,0,3);elipse(28,-14,14,10,'#9aa6c0',E,0,3);elipse(38,a?-22:-28,7,7,'#6a86a8',E,0,3);poli([[44,a?-22:-28],[52,a?-18:-26],[44,a?-18:-24]],'#ffb84a',E,2);if(a&&c)linha([[-24,-34],[-44,-40],[-50,-10]],'#7ae0ff',6)}},
    // radião no chão
    {w:120,h:90,d(a,c){cx(0,0,98,52,C[c]);for(const s of [-1,1]){elipse(s*28,-25,17+a*2,17+a*2,'#2a2438',E,0,3);elipse(s*28,-25,7,7,'#fff')}ret(-9,-40,18,14,'#2a2438');for(let i=0;i<3;i++)ret(-7+i*5,-28-((i+a)%3)*4,3,4+((i+a)%3)*4,'#7aff8a');linha([[-36,-54],[-36,-68],[36,-68],[36,-54]],E,8);linha([[-36,-54],[-36,-68],[36,-68],[36,-54]],'#c8cce8',4);if(a)for(const s of [-1,1])linha([[s*54,-46],[s*58,-26],[s*54,-6]],'#fff',3)}}],
  marcos:[
    // prédio de tijolo com escada de incêndio e varal
    {w:280,h:420,luz:'#ffb84a',d(a,c){predio(a,220,370,c?'#8a4a4a':'#a85a3a',c?'#5a2a34':'#6a3428',['#ffd878','#7ae0ff'],c+5,{dx:44,dy:62,topo:30});cx(0,-370,240,18,'#d8a070',5);for(let j=0;j<4;j++){const y=-70-j*84;linha([[-92,y],[40,y]],E,10);linha([[-92,y],[40,y]],'#4a4a64',5);for(let i=0;i<7;i++)linha([[-88+i*21,y],[-88+i*21,y-20]],'#4a4a64',3);if(j<3)li([[j%2?-80:30,y],[j%2?30:-80,y-82]],'#4a4a64',5,4)}linha([[-110,-388],[-60,-404],[-10,-388]],'#fff',2);cx(66,-388,36,28,'#7a86a0',4);for(let i=0;i<3;i++)poli([[60+i*16,-110],[74+i*16,-110],[72+i*16,-84+(a?4:0)],[62+i*16,-84]],C[i],E,3)}},
    // cinema com letreiro
    {w:300,h:340,luz:'#ff4f8a',d(a,c){cx(0,0,260,220,'#4a2a6a',6);cx(0,-220,120,96,'#6a3a8a',6);cx(0,-300,40,30,C[1],5);poli([[-150,-104],[150,-104],[126,-150],[-126,-150]],'#fff6e0',E,6);texto(a?'DANCE':'TRUCE',0,-142,4,'#d83a6a');lampadas([...Array.from({length:12},(_,i)=>[-140+i*25.4,-100]),...Array.from({length:4},(_,i)=>[-48,-232-i*20]),...Array.from({length:4},(_,i)=>[48,-232-i*20])],a,['#ffe880','#ff4f8a','#3ad8f0'],7);texto('CATS',0,-296,3,C[0]);texto('DOGS',0,-262,3,C[2]);for(const s of [-1,1]){cx(s*46,0,70,82,'#ffd878',5);linha([[s*46,0],[s*46,-82]],E,4);cx(s*108,0,40,72,C[s<0?0:1],4);elipse(s*108,-46,10,10,'#fff',E,0,3)}}},
    // caixa-d'água e outdoor
    {w:270,h:400,luz:'#3ad8f0',d(a,c){predio(a,210,150,'#5a4a8a','#3a2a60',['#ffd878','#ff9ac0'],c+8,{dx:38,dy:44});for(const x of [-70,-20])li([[x,-150],[x,-230]],'#7a6a60',8);cx(-45,-224,96,80,'#a86a3a',5);for(let i=-2;i<=2;i++)linha([[-45+i*18,-226],[-45+i*18,-300]],'#6a4020',4);poli([[-102,-302],[12,-302],[-45,-346]],'#d83a6a',E,5);li([[66,-150],[66,-210]],'#4a4a64',8);cx(66,-200,106,96,'#fff6e0',5);elipse(66,-248,30,26,c?'#c88a50':'#8a94b8',E,0,4);for(const s of [-1,1])c?elipse(66+s*30,-246,9,18,'#6a3a28',E,s*-.2,3):poli([[66+s*8,-268],[66+s*28,-288],[66+s*28,-258]],'#8a94b8',E,3);olhos(66,-252,11,6,'#fff',a);boca(66,-236,6,a)}}],
  arco:{w:820,h:770,luz:'#ffb84a',d(a){portal(640,s=>{cx(0,0,84,600,'#7a4038',7);for(let j=0;j<15;j++)for(const x of [-26,8])ret(x+(j%2)*14-8,-34-j*38,26,14,j%3?'#a85a48':'#5a2a2a');cx(0,0,104,36,'#4a4a64',6);poli([[-30,-190],[30,-190],[30,-300],[-30,-300]],s<0?C[0]:C[1],E,6);if(s<0){for(const q of [-1,1])poli([[q*6,-262],[q*22,-280],[q*22,-250]],'#fff',E,3);elipse(0,-244,22,18,'#fff',E,0,4)}else{elipse(0,-246,20,20,'#fff',E,0,4);for(const q of [-1,1])elipse(q*21,-244,7,15,'#6a3a28',E,q*-.2,3)}for(const q of [-1,1])elipse(q*8,-248,3,3,E)},
    ()=>{poli([[-390,-60],[390,-60],[390,30],[-390,30]],'#4a4a64',E,8);for(let i=-9;i<9;i++)poli([[i*42,30],[i*42+20,30],[i*42+42,-6],[i*42+22,-6]],i%2?'#ffd040':'#2a2438',E,2);for(let i=-7;i<=7;i++)li([[i*52,-60],[i*52,-94]],'#7a86a0',5,4);li([[-380,-94],[380,-94]],'#7a86a0',7);const M1='#fff6e0';for(let i=-2;i<=2;i++){cx(i*88,-10,72,42,i%2?C[1]:C[0],5);for(const x of [-18,18])ret(i*88+x-12,-44,24,18,(i+a)&1?'#fff6b0':M1)}for(const s of [-1,1]){li([[s*170,30],[s*170,46]],'#2a2438',8);cx(s*170,132,42,88,'#2a2438',6);['#ff4040','#ffd040','#40e070'].forEach((k,i)=>{const on=i===(a?2:0);elipse(s*170,60+i*27,11,11,on?k:'#4a4452',E,0,3);if(on)luz(s*170,60+i*27,50,50,k,.9)})}})}},
  voadores:[
    {w:130,h:80,ritmo:7,d(a,c){poli([[-4,0],[-30,a?24:-32],[-4,a?18:-24],[16,2]],'#7a90b8',E,3.5);poli([[-20,4],[-46,-2],[-42,14]],'#6a7aa0',E,3);elipse(0,6,24,13,['#9aa6c0','#fff','#c8a890'][c],E,0,3.5);elipse(24,-6,11,10,'#6a86a8',E,0,3);poli([[33,-8],[44,-4],[33,-1]],'#ffb84a',E,2.5);elipse(26,-8,3,3,'#ff7a3a')}},
    {w:90,h:140,modo:'sobe',d(a,c){elipse(0,-26,28,34,C[c],E,0,4);elipse(-9,-38,7,11,'rgba(255,255,255,.7)');poli([[-6,10],[6,10],[0,2]],C[c],E,2.5);linha([[0,10],[a?8:-8,30],[a?-6:6,48],[0,62]],'#fff',2.5)}},
    {w:90,h:70,modo:'cai',d(a,c){poli([[-34,-18],[0,-24],[34,-14],[32,20],[0,12],[-32,22]],'#fff6e0',E,3.5);linha([[0,-24],[0,12]],E,2);for(let i=0;i<3;i++){linha([[-28,-8+i*8],[-6,-12+i*8]],'#7a7a8a',2.5);linha([[6,-12+i*8],[28,-6+i*8]],'#7a7a8a',2.5)}}}]})})();
