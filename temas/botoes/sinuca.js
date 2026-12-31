/* ================= SINUCA: salão de bilhar num galpão; turma vermelha contra turma azul. A bola 8 aparta: nos dourados o triângulo estoura e a briga vira dança ================= */
TEMAS.sinuca={
  nevoa:'#24140f',nevoaMax:.72,amb:1,vinheta:.6,
  cores:[['#ee3340','#7c0f1c','#ffc4c8'],['#2a86ff','#0c3a86','#c8e2ff']],destaque:'#ffb23e',barra:'#8fe8b0',
  intro:['NO FIGHT','JUST SNAP'],unidade:'SNAPS',elogios:['SMOOTH!','SHARP!','CLEAN SHOT!','SO COOL!','NICE MOVE!'],ouroTxt:['BREAK!','STAND DOWN','ALL DANCE!'],
  // ícones: bola 3 (esquerda) e bola 2 (direita)
  icones:[()=>{const E='#3a0408';elipse(0,0,36,36,'#fff',E,0,5);const p=[[-13,-18],[10,-20],[15,-9],[0,-1],[15,8],[9,20],[-14,18]];linha(p,E,11);elipse(-21,-22,7,5,'#fff')},
    ()=>{const E='#04183c';elipse(0,0,36,36,'#fff',E,0,5);linha([[-13,-11],[-6,-20],[7,-20],[14,-10],[8,1],[-13,19],[15,19]],E,11)}],
  // botões: resina polida de bola de bilhar
  texBotao:(u,v)=>{const d=Math.hypot(u+.35,v+.4);return (fbm((u+1)/2,(v+1)/2,4,4,3)-.5)*.35+(d<.42?(1-d/.42)*.9:0)-clamp(Math.hypot(u,v)-.8)*.9},
  // pista: feltro verde gasto da mesa; borda: tabela de madeira com marcas de latão
  pistaPx(u,v,x,y){const a=borda(u),n=fbm(u,v,60,520,3),h=h2(x,y);
    if(a>236&&a<276){if(a<243)return pal(['#0c3d2a','#145a3c'],n,x,y);const q=(v*32)%1,d=Math.abs(a-260)/8+Math.abs(q-.5)*6;
      if(d<1)return [240,206,130,150];if(a>272||a<246)return [28,12,8,0];return pal(['#2e150c','#4a2413','#6a3519','#854624'],fbm(u,v,180,40,3)*1.6-.3,x,y)}
    if(a>=276)return pal(['#0a0605','#130b08','#1c100b'],n,x,y);
    if(Math.abs(u-.5)<.004&&(v*64)%1<.5)return [120,170,140,30];
    const giz=fbm(u,v,7,34,4);
    if(giz>.66&&h>.55)return [70,128,110,0];
    const c=pal(['#06241a','#093022','#0c3b2a','#104631'],n*1.3-.2+(fbm(u,v,3,12,2)-.5)*.7,x,y);return h>.99?[60,110,84,0]:c},
  // chão: tábuas velhas com serragem e giz
  chaoPx(u,v,x,y){const col=Math.floor(u*14),fu=(u*14)%1,vv=v*26+h2(col,3),lin=Math.floor(vv)%26,n=fbm(u,v,160,60,3),id=h2(col,lin);
    if(fu<.05||(vv%1)<.015)return [12,6,4,0];
    if(Math.abs(fu-.5)<.07&&Math.abs((vv%1)-.06)<.012)return [150,120,90,0];
    if(h2(x>>1,y>>1)>.994)return [176,138,92,0];
    return pal(['#1a0d08','#27140c','#361d11','#472819','#573320'],n*.9+id*.5-.2,x,y)},
  prepara(){
    // parede de tijolos do galpão, com janelões em arco que mostram a cidade (noite e amanhecer)
    const parede=(ceu,predio,jan)=>{const c=nova(1080,HOR+24);em(c,()=>{const H0=HOR+24;ret(0,0,1080,H0,'#2a1511');
      for(let y=0,l=0;y<H0;y+=12,l++)for(let x=-(l%2)*15,k=0;x<1080;x+=30,k++){const q=h2(mod(k,36),l);ret(x+1,y+1,28,10,['#4a231a','#5a2a1e','#3e1d17','#66321f'][q*4|0])}
      for(let i=0;i<6;i++){const x=i*180+34,w=112,top=62,base=236;g.save();g.beginPath();g.moveTo(x,base);g.lineTo(x,top+40);g.quadraticCurveTo(x+w/2,top-26,x+w,top+40);g.lineTo(x+w,base);g.closePath();g.clip();
        const q=g.createLinearGradient(0,top,0,base);ceu.forEach((k,j)=>q.addColorStop(j/(ceu.length-1),k));g.fillStyle=q;g.fillRect(x,0,w,base);
        for(let j=0;j<5;j++){const bw=26,bh=44+rnd(i*9+j)*66,bx=x+j*24-4;ret(bx,base-bh,bw,bh,predio);for(let yy=base-bh+7;yy<base-6;yy+=13)for(let xx=bx+4;xx<bx+bw-6;xx+=10)if(h2(xx+i,yy)<.32)ret(xx,yy,4,6,jan)}
        g.restore();
        g.beginPath();g.moveTo(x,base);g.lineTo(x,top+40);g.quadraticCurveTo(x+w/2,top-26,x+w,top+40);g.lineTo(x+w,base);g.closePath();g.strokeStyle='#14090a';g.lineWidth=8;g.stroke();
        for(const xx of [x+w/3,x+w*2/3])linha([[xx,top+12],[xx,base]],'#14090a',4);for(const yy of [top+56,top+104])linha([[x,yy],[x+w,yy]],'#14090a',4);ret(x-8,base,w+16,10,'#7a5a46')}
      for(let x=0;x<1080;x+=180){ret(x,0,18,H0,'#1c0e0c');ret(x+2,0,5,H0,'#3a201a');for(let y=20;y<H0;y+=44){elipse(x+9,y,3,3,'#6a4a3a')}}
      ret(0,0,1080,16,'#160b0a');ret(0,H0-52,1080,52,'#1d100c');for(let x=0;x<1080;x+=36){ret(x,H0-50,2,50,'#3a2216')}ret(0,H0-54,1080,5,'#6a4028')});return c};
    this.noite=parede(['#0a0c2a','#1c2456','#4a3a6a'],'#090a1a','#ffd27a');
    this.dia=parede(['#4a62b0','#ff8a6a','#ffd486'],'#3a2440','#fff3b0');
    const E='#0c0504';
    const S=this.s={};
    S.jukebox=sprite(150,220,75,214,()=>{g.beginPath();g.moveTo(-58,0);g.lineTo(-58,-138);g.arc(0,-138,58,Math.PI,0);g.lineTo(58,0);g.closePath();g.fillStyle='#8a3a20';g.fill();g.strokeStyle=E;g.lineWidth=5;g.stroke();
      for(const [r,c] of [[50,'#ffb23e'],[39,'#ee3340'],[28,'#8fe8b0']]){g.beginPath();g.arc(0,-138,r,Math.PI,0);g.strokeStyle=c;g.lineWidth=8;g.stroke()}
      ret(-40,-124,80,44,'#ffe8b8');for(let i=0;i<4;i++)ret(-34,-118+i*10,68,4,'#8a5a30');ret(-44,-72,88,56,'#200c08');for(let x=-36;x<=36;x+=12)linha([[x,-66],[x,-22]],'#c98a3a',4);ret(-62,-10,124,10,'#d8c8b0')},{grao:.16,vol:.36});},
  // cabeça e corpo de um dançarino de turma; time 0 = vermelha, 1 = azul
  turma(x,y,s,time,t,v,k,junto){const E='#0c0504',[c,cd,cc]=this.cores[time],b=Math.floor(t*M.bpm/60+k)%2?1:-1,q=v*9,pele=['#b8794e','#e8b48a','#8a5436','#d89a6a'][mod(k*3+time,4)],dir=time?-1:1;
    g.save();g.translate(x,y);g.scale(s,s);
    for(const d of [-1,1]){const passo=junto&&d===b?d*16:0,kx=d*(18+q)+passo,px=d*(19+q*.5)+passo*1.6;linha([[d*10,-72+q],[kx,-38],[px,-6]],E,19);linha([[d*10,-72+q],[kx,-38],[px,-6]],'#33406a',12);
      elipse(px+d*6,-5-(junto&&d===b?v*9:0),16,9,'#f2ece4',E,0,3.5);ret(px-2,-5-(junto&&d===b?v*9:0),15,3,c)}
    poli([[-24,-68+q],[24,-68+q],[35,-134+q],[-35,-134+q]],c,E,5);poli([[-10,-132+q],[10,-132+q],[6,-72+q],[-6,-72+q]],'#efe6da');linha([[-22,-126+q],[-14,-100+q],[-18,-74+q]],cd,4);linha([[20,-126+q],[14,-78+q]],cc,3);
    poli([[-35,-134+q],[-12,-140+q],[-8,-116+q]],cd,E,3);poli([[35,-134+q],[12,-140+q],[8,-116+q]],cd,E,3);ret(-25,-74+q,50,8,'#200c08');ret(-6,-75+q,12,10,'#ffd23c');
    for(const d of [-1,1]){const alto=junto?true:d===b,m=junto?[d*(58+(d===b?6:0)),-172+q-(d===b?v*20:0)]:d===dir?[d*(54+(alto?v*14:0)),-112+q]:[d*30,-82+q],co=junto?[d*54,-124+q]:[d*48,-100+q];
      linha([[d*30,-126+q],co,m],E,18);linha([[d*30,-126+q],co,m],c,11);elipse(m[0],m[1],10,10,pele,E,0,3);
      if(!junto&&d===b&&v>.45)for(let i=-1;i<=1;i++)linha([[m[0]+d*13,m[1]-10+i*9],[m[0]+d*23,m[1]-13+i*14]],'#fff3a6',3)}
    g.translate(0,-164+q*1.5);g.rotate(junto?b*.1:dir*.06);elipse(0,0,27,28,pele,E,0,4);
    const pt=mod(k+time,3);
    if(pt===0){poli([[-29,-6],[-28,-26],[-8,-40],[24,-34],[30,-8],[10,-20],[-14,-18]],'#24120e',E,3.5)}
    else if(pt===1){poli([[-28,-10],[28,-10],[25,-28],[0,-34],[-25,-28]],c,E,3.5);for(const xx of [-14,0,14])elipse(xx,-20,3,3,'#efe6da');linha([[-dir*26,-10],[-dir*42,2+v*6]],c,7);linha([[-dir*26,-12],[-dir*44,-12]],c,6)}
    else{elipse(0,-10,30,22,'#24120e',E,0,3.5);elipse(0,4,23,22,pele)}
    for(const d of [-1,1]){if(junto)linha([[d*11-7,-1],[d*11,-7],[d*11+7,-1]],E,3.5);else{elipse(d*10,-1,6,5,'#fff',E,0,2);elipse(d*10+dir*2,0,3,3.5,E);linha([[d*19,-13],[d*3,-7]],E,4)}}
    if(junto){g.beginPath();g.arc(0,8,10,.1,Math.PI-.1);g.fillStyle='#5a1220';g.fill();g.strokeStyle=E;g.lineWidth=3;g.stroke()}else linha([[-7,15],[0,11],[7,15]],E,3.5);
    g.restore()},
  // a bola 8: quem aparta a briga (também é o mascote da capa)
  oito(x,y,s,t,v,festa){const E='#0c0504',b=Math.floor(t*M.bpm/60)%2?1:-1,q=v*10;g.save();g.translate(x,y);g.scale(s,s);
    for(const d of [-1,1]){const passo=d===b?d*14:0,px=d*(32+q*.4)+passo;linha([[d*20,-90+q],[d*(34+q),-52],[px,-10]],E,27);linha([[d*20,-90+q],[d*(34+q),-52],[px,-10]],'#3a4a7a',18);
      elipse(px+d*10,-9,27,15,'#fff',E,0,5);ret(px-6,-10,34,5,'#ee3340');linha([[px+d*2,-18],[px+d*16,-16]],E,3)}
    for(const d of [-1,1]){const up=festa||d===b,m=[d*(112+(up?8:0)),(up?-232:-128)+q-(up?v*16:0)],co=[d*108,-148+q];linha([[d*66,-160+q],co,m],E,25);linha([[d*66,-160+q],co,m],'#f0a830',16);
      elipse(m[0],m[1],19,19,'#f4e4d0',E,0,5);linha([[m[0],m[1]],[m[0]+d*8,m[1]-30]],E,13);linha([[m[0],m[1]],[m[0]+d*8,m[1]-30]],'#f4e4d0',6);
      if(up&&v>.35)for(let i=-1;i<=1;i++)linha([[m[0]+d*20+i*15,m[1]-36],[m[0]+d*28+i*24,m[1]-54]],'#fff3a6',5)}
    const cy=-166+q*1.4;elipse(0,cy,88,88,'#17121c',E,0,6);elipse(-34,cy-44,26,17,'rgba(255,255,255,.55)',null,-.6);elipse(42,cy+52,28,9,'rgba(255,190,120,.45)',null,-.7);
    elipse(0,cy-48,31,29,'#fff',E,0,4);elipse(0,cy-57,8,8,null,E,0,6);elipse(0,cy-39,10,9,null,E,0,6);
    for(const d of [-1,1]){if(festa)linha([[d*30-15,cy+2],[d*30,cy-12],[d*30+15,cy+2]],'#fff',8);else{elipse(d*30,cy-2,16,19,'#fff',E,0,4);elipse(d*30-d*3,cy+1,8,10,E);elipse(d*30-d*3+3,cy-4,3,4,'#fff')}linha([[d*46,cy-26],[d*14,cy-19]],'#fff',7)}
    g.beginPath();g.arc(0,cy+24,30,.15,Math.PI-.15);g.quadraticCurveTo(0,cy+40,30*Math.cos(.15),cy+24+30*Math.sin(.15));g.closePath();g.fillStyle='#8a1a2c';g.fill();g.strokeStyle='#fff';g.lineWidth=4;g.stroke();ret(-18,cy+32,36,7,'#fff');
    // lenço no pescoço
    poli([[-52,cy+68],[52,cy+68],[34,cy+84],[6,cy+80],[0,cy+108],[-22,cy+82]],'#8fe8b0',E,4);
    g.restore()},
  mascote(t){this.oito(0,0,1,t,.5,true)},
  // triângulo de bolas no alto: fica armado e estoura a cada dourado
  triangulo(t,p,go,x,y){const E='#0c0504',ab=go<2?suave(clamp(go/.22))*(1-suave((go-1.4)/.6)):0;
    luz(x,y,190,150,ab?'#ffd86a':'#ff8a3e',.22+p.v*.2+ab*.4);
    g.save();g.translate(x,y+p.v*2);
    if(ab<.05){const T3=[[0,-78],[76,54],[-76,54]];linha([...T3,T3[0]],E,22);linha([...T3,T3[0]],'#c9842e',13);linha([...T3,T3[0]],'#ffe0a0',3)}
    let n=0;const C=['#ffc81e','#2a86ff','#ee3340','#8a4ad8','#f07818','#2aa860','#a82838','#17121c','#ffc81e','#2a86ff'];
    for(let l=0;l<4;l++)for(let i=0;i<=l;i++){const bx=(i-l/2)*31,by=-42+l*27,a=Math.atan2(by+2,bx||.01)+(rnd(n+4)-.5)*.6,d=ab*(70+rnd(n+9)*130),px=bx+Math.cos(a)*d,py=by+Math.sin(a)*d*.75;
      elipse(px,py,15,15,C[n],E,0,3);elipse(px,py,7,7,'#fff');elipse(px,py,2.5,2.5,E);elipse(px-6,py-7,4,3,'rgba(255,255,255,.8)');n++}
    if(ab>.05){const bx=-ab*190;elipse(bx,-10,17,17,'#f8f2e8',E,0,3);for(let i=0;i<14;i++){const a=i/14*TAU,r=40+go*190;linha([[Math.cos(a)*r,Math.sin(a)*r*.7],[Math.cos(a)*(r+30),Math.sin(a)*(r+30)*.7]],'#fff3a6',5*ab+1)}}
    g.restore()},
  // luminária de mesa de bilhar pendurada, com cone de luz
  lustre(x,y,t,v,k,go){const E='#0c0504',bal=Math.sin(t*1.5+k*2)*.05+(go<1.5?Math.sin(go*9)*.16*(1-go/1.5):0);g.save();g.translate(x,0);g.rotate(bal);
    linha([[0,-4],[0,y]],'#0c0504',4);soma(.13+v*.1,()=>poli([[-28,y+22],[28,y+22],[86,y+190],[-86,y+190]],'#ffd89a'));
    poli([[-40,y+24],[40,y+24],[20,y-4],[-20,y-4]],'#1e7a54',E,4);linha([[-30,y+16],[-16,y+2]],'#8fe8b0',3);ret(-40,y+22,80,6,'#d8a83a');elipse(0,y+30,16,7,'#fff3c0');luz(0,y+32,48,38,'#ffd89a',.6+v*.3);g.restore()},
  ceu(t,p,e,i,go,v){const sx=-v*34,dia=Math.max(i*.25,go<2.4?1-go/2.4:0);rola(this.noite,sx*.7-90,0);g.globalAlpha=clamp(dia);rola(this.dia,sx*.7-90,0);g.globalAlpha=1;
    this.triangulo(t,p,go,W/2+sx*.5,150);
    for(const [x,y,k] of [[76,58,0],[464,58,1]])this.lustre(x+sx*.4,y,t,p.v,k,go);
    // turmas ao longe, frente a frente diante da parede
    for(let k=0;k<12;k++){const time=k<6?0:1,x=time?W-24-(k-6)*31:24+k*31;this.turma(x+sx*.8,HOR+8,.3+.02*(k%3),time,t+k*.13,p.v,k,go<2.6)}
    if(go<1.6){const k=1-go/1.6;soma(k*.35,()=>{for(let n=-3;n<=3;n++)poli([[W/2+sx,150],[W/2+sx+n*170-34,HOR+10],[W/2+sx+n*170+34,HOR+10]],'#ffd86a')})}},
  neblina(t,p,e,i){const q=g.createLinearGradient(0,HOR-24,0,HOR+74);q.addColorStop(0,'rgba(190,130,90,0)');q.addColorStop(.3,`rgba(${mix(150,220,i)|0},${mix(100,140,i)|0},${mix(80,90,i)|0},${.34+p.v*.14*e})`);q.addColorStop(1,'rgba(36,20,15,0)');g.fillStyle=q;g.fillRect(-12,HOR-24,W+24,98)},
  // duas turmas frente a frente; depois do dourado dançam juntas
  duelo(t,v,k,go){const junto=go<4;this.turma(-44,0,.8,0,t,v,k,junto);this.turma(44,0,.8,1,t,v,k+1,junto);
    if(!junto&&v>.3){estrela(0,-150,10+v*10,'#fff3a6','#7a3a00',5,.45,t*3)}},
  // mesa de bilhar com jogador mirando
  mesa(t,v,k){const E='#0c0504';for(const x of [-62,62])ret(x-7,-42,14,42,'#3a1c0e');poli([[-78,-40],[78,-40],[70,-64],[-70,-64]],'#146a44',E,4);ret(-80,-44,160,13,'#6a3519');linha([[-80,-31],[80,-31]],E,3);
    for(const x of [-72,0,72])elipse(x,-42,5,4,E);const rolo=Math.sin(t*2+k)*30;for(const [dx,dy,c] of [[rolo,-54,'#f8f2e8'],[-rolo*.6+26,-50,'#ee3340'],[-30,-58,'#2a86ff'],[42,-58,'#ffc81e']])elipse(dx,dy,7,7,c,E,0,2);
    const av=v*16;linha([[-108+av,-88],[-20+av,-58]],E,8);linha([[-108+av,-88],[-20+av,-58]],'#e8c080',4)},
  // empilhadeira com o motorista estalando os dedos
  empilhadeira(t,v,k){const E='#0c0504',q=v*5,time=mod(k,2),c=this.cores[time][0];
    linha([[46,-6],[46,-190]],E,13);linha([[46,-6],[46,-190]],'#8a8290',6);linha([[60,-6],[60,-190]],E,13);linha([[60,-6],[60,-190]],'#8a8290',6);
    const gh=-44-v*26;ret(56,gh,54,8,'#b8b0bc');ret(62,gh-44,42,44,'#9a6a34');linha([[62,gh-44],[104,gh]],'#5a3814',4);linha([[104,gh-44],[62,gh]],'#5a3814',4);
    for(const x of [-52,38])linha([[x*.7,-76],[x*.7,-150]],E,8);ret(-44,-156,76,10,'#e8a020');
    elipse(-4,-104+q,19,30,c,E,0,4);elipse(-4,-138+q,17,17,'#c88a5c',E,0,4);ret(-20,-156+q,32,9,c);for(const s of [-1,1])elipse(-4+s*6,-139+q,2.5,3,E);linha([[10,-112+q],[30,-134-v*14]],E,11);linha([[10,-112+q],[30,-134-v*14]],c,6);
    poli([[-64,-20],[-68,-82],[40,-82],[46,-20]],'#e8a020',E,5);for(let i=0;i<5;i++)poli([[-58+i*20,-24],[-48+i*20,-24],[-38+i*20,-42],[-48+i*20,-42]],'#200c08');
    for(const x of [-40,26]){elipse(x,-18,22,22,'#17121c',E,0,4);elipse(x,-18,9,9,'#c8bcae')}},
  // tampa de bueiro que abre com um dançarino saindo
  bueiro(t,v,k){const E='#0c0504',sobe=18+v*26+Math.sin(t*3+k)*8;elipse(0,-6,54,15,'#06030a',E,0,4);g.save();g.beginPath();g.rect(-90,-260,180,254);g.clip();this.turma(0,70-sobe,.75,mod(k,2),t,v,k,true);g.restore();
    g.beginPath();g.ellipse(0,-6,54,15,0,0,Math.PI);g.strokeStyle='#8a8290';g.lineWidth=9;g.stroke();g.save();g.translate(74,-14);g.rotate(-.5);elipse(0,0,40,14,'#6a6272',E,0,4);for(let i=-2;i<=2;i++)linha([[i*13,-7],[i*13+6,7]],'#3a3444',3);g.restore()},
  nObjetos:6,
  objeto(tp,t,v,k,lado,go){
    if(tp===0)this.duelo(t,v,k,go);
    else if(tp===1){poe(this.s.jukebox,0,0,1+v*.03);luz(0,-130,90,90,['#ffb23e','#ee3340','#8fe8b0'][mod(k,3)],.25+v*.4);for(const s of [-1,1])elipse(s*13,-102,4,v>.5?2:6,'#200c08');g.beginPath();g.arc(0,-95,9,.2,Math.PI-.2);g.strokeStyle='#200c08';g.lineWidth=3;g.stroke();
      for(let i=0;i<3;i++){const f=mod(t*.8+i/3+k*.2,1),x=(i-1)*36+Math.sin(f*6)*8,y=-196-f*50;g.globalAlpha=Math.min(1,(1-f)*2);elipse(x,y,7,5,'#fff3a6','#0c0504',-.4,2);linha([[x+6,y],[x+6,y-20],[x+14,y-14]],'#fff3a6',3);g.globalAlpha=1}}
    else if(tp===2)this.turma(0,0,1,mod(k,2),t,v,k,go<4);
    else if(tp===3)this.mesa(t,v,k);
    else if(tp===4){g.save();g.scale(-lado,1);this.empilhadeira(t,v,k);g.restore()}
    else this.bueiro(t,v,k)},
  // poste de latão com uma bola em cima
  poste(t,v,k,lado,go){const E='#0c0504',c=go<1.8?'#ffc81e':mod(k,2)?'#2a86ff':'#ee3340';elipse(0,-2,14,5,'#8a6420',E,0,2);linha([[0,-2],[0,-38]],E,9);linha([[0,-2],[0,-38]],'#e0b050',4);
    luz(0,-52,34,34,c,.25+v*.45);elipse(0,-52,14,14,c,E,0,3);elipse(0,-52,7,7,'#fff');elipse(0,-52,2.5,2.5,E);elipse(-5,-58,4,3,'rgba(255,255,255,.8)')},
  // estilhaços: pó de giz e bolinhas
  particula(x,y,d,vida,i,c,r){const z=(7+r*10)*vida+3;g.save();g.translate(x,y);g.rotate(d*8*(r-.5)*3+i);
    if(i%2){ret(-z*.6-2,-z*.6-2,z*1.2+4,z*1.2+4,'#0c0504');ret(-z*.6,-z*.6,z*1.2,z*1.2,i%4===1?'#4ab0e8':c[0]);ret(-z*.6,-z*.6,z*1.2,z*.3,c[2])}
    else{elipse(0,0,z*.85,z*.85,i%4?c[0]:'#f8f2e8','#0c0504',0,2);elipse(0,0,z*.35,z*.35,'#fff')}g.restore()},
  frente(t,p,e,i){for(let k=0;k<16;k++){const x=(k%2?W-48:48)+Math.sin(t*(.4+rnd(k))+k)*40,y=H-mod(t*(10+rnd(k+4)*20)+rnd(k+8)*H,H*.8);luz(x,y,12,12,'#ffd89a',.2+.2*Math.abs(Math.sin(t*2+k)));elipse(x,y,1.8,1.8,'#ffe8c0')}},
  // quem aperta: as mãos da própria pessoa, vistas por cima, com luva sem dedos. O desenho é a mão ESQUERDA
  // (polegar do lado de dentro, à direita); o motor espelha para fazer a direita
  apertador(cor,a){return sprite(230,370,115,300,()=>{const E='#0c0504',[c,esc_,cl]=cor,P='#c98a5e',P2='#e2a67c',P3='#a86c46',U='#f2d2bc',L='#2a1c22';
    // dedo afinando da base (x0,y0) até a ponta (x1,y1), com as pontas redondas
    const tubo=(x0,y0,x1,y1,r0,r1,cor,borda=5)=>{const q=Math.atan2(y1-y0,x1-x0);g.beginPath();g.arc(x0,y0,r0,q+Math.PI/2,q+Math.PI*1.5);g.arc(x1,y1,r1,q-Math.PI/2,q+Math.PI/2);g.closePath();
      if(borda){g.strokeStyle=E;g.lineWidth=borda*2;g.lineJoin='round';g.stroke()}g.fillStyle=cor;g.fill()};
    const dedo=(x0,y0,x1,y1,r0,r1)=>{tubo(x0,y0,x1,y1,r0,r1,P);const dx=x1-x0,dy=y1-y0,n=Math.hypot(dx,dy),ux=dx/n,uy=dy/n,em_=k=>[x0+dx*k,y0+dy*k];
      linha([em_(.45).map((v,i)=>v+[uy,-ux][i]*r1*.45),em_(.86).map((v,i)=>v+[uy,-ux][i]*r1*.45)],P2,r1*.45);
      const [jx,jy]=em_(.66);for(const d of [-3,4])linha([[jx-uy*-r1*.55+ux*d,jy-ux*r1*.55+uy*d],[jx+uy*-r1*.55+ux*d,jy+ux*r1*.55+uy*d]],P3,2);
      // unha
      g.save();g.translate(x1-ux*3,y1-uy*3);g.rotate(Math.atan2(uy,ux)+Math.PI/2);elipse(0,0,r1*.56,r1*.78,U,P3,0,2);elipse(-r1*.18,-r1*.25,r1*.14,r1*.3,'#fff2e6');g.restore();
      // anel da luva na base do dedo
      const [ax,ay]=em_(.06),[bx,by]=em_(.3);tubo(ax,ay,bx,by,r0+1,r0*.98,L,4);linha([[bx+uy*r0*.8,by-ux*r0*.8],[bx-uy*r0*.8,by+ux*r0*.8]],'#5a4450',3)};
    luz(0,-110,112,160,c,a?.7:.4);
    // manga da jaqueta, com punho de malha e zíper do lado de fora
    poli([[-46,84],[-37,-14],[37,-14],[46,84]],c,E,6);linha([[-21,-4],[-31,80]],'#d8d0dc',5);for(let y=0;y<80;y+=9)linha([[-17-y*.11,y-2],[-31-y*.11,y-2]],'#d8d0dc',2.5);
    poli([[-42,-8],[42,-8],[40,-38],[-40,-38]],esc_,E,5);for(let x=-32;x<=32;x+=11)linha([[x,-34],[x,-10]],c,4);
    const ap=a?1:0;
    // polegar, por baixo da palma
    dedo(30,-56,72-ap*10,-138-ap*4,23,14);
    // mindinho, anelar, médio e indicador (ao apertar, encurtam e abrem um pouco)
    dedo(-31,-100,-51-ap*4,-171+ap*13,14,11);
    dedo(-12,-108,-21-ap*2,-206+ap*16,15.5,12);
    dedo(10,-110,11,-222+ap*17,16.5,12.5);
    dedo(30,-104,39+ap*4,-204+ap*16,16.5,12.5);
    // luva: dorso da mão, costura na cor do time e tachas nos nós dos dedos
    g.beginPath();g.moveTo(-37,-34);g.quadraticCurveTo(-52,-76,-45,-108);g.quadraticCurveTo(-24,-124,-2,-125);g.quadraticCurveTo(24,-128,44,-110);g.quadraticCurveTo(46,-90,57,-84);g.quadraticCurveTo(60,-60,38,-34);g.closePath();
    g.fillStyle=L;g.fill();g.strokeStyle=E;g.lineWidth=6;g.lineJoin='round';g.stroke();
    linha([[-42,-62],[-6,-70],[46,-64]],c,10);linha([[-42,-68],[-6,-76],[46,-70]],cl,2.5);
    for(const [x,y] of [[-30,-102],[-10,-109],[11,-111],[31,-105]]){elipse(x,y,7,7,'#d8d0dc',E,0,2.5);elipse(x-2,y-2,2.5,2.5,'#fff')}
    for(const x of [-24,-3,19])linha([[x*1.05,-94],[x*.7,-78]],'#48343e',3.5);
    if(a){for(const [x,y] of [[-52,-160],[-22,-192],[11,-208],[41,-190]])for(const s of [-1,0,1]){const q=-Math.PI/2+s*.6;linha([[x+Math.cos(q)*18,y+Math.sin(q)*18],[x+Math.cos(q)*32,y+Math.sin(q)*32]],s?cl:'#ffffff',4)}}},{grao:.12,vol:.3})}
};
/* ---------- padrão cheio: as duas turmas, gente do salão, caixa d'água, letreiro da lanchonete, caixotes e portal de tacos ---------- */
(()=>{const {E,cx,li,gente,olhos,boca,portal,lampadas}=KIT,R='#ee3340',B='#2a86ff';
  const jaq=(cor,det)=>y=>{linha([[0,-56+y],[0,-30+y]],'#efe6da',7);linha([[-13,-52+y],[-6,-34+y]],det,3);ret(-15,-32+y,30,4,'#200c08')};
  Object.assign(TEMAS.sinuca,{atos:[['#ffb03c',.55],['#20c8a8',.55],['#ff4838',.5],['#3a7cff',.55]],giro:1.05,
  plateia:[
    // turma vermelha
    {w:90,h:125,d(a,c){gente(a,{p:['#e8b088','#a86a44','#d89a6a'][c],r:R,c:'#33406a',k:'#24120e',t:['moicano','curto','black'][c],b:jaq(R,'#ffc4c8')})}},
    // turma azul
    {w:90,h:125,d(a,c){gente(a,{p:['#a86a44','#e8b088','#8a5436'][c],r:B,c:'#2a2238',k:['#24120e','#c87828','#1a1010'][c],t:['curto','longo','coque'][c],o:c===0?'#8fe8ff':undefined,b:jaq(B,'#c8e2ff'),
      h:y=>{ret(-19,-93+y,38,7,B);linha([[18,-89+y],[30,-80+y]],B,5)}})}},
    // garçonete da lanchonete
    {w:100,h:125,d(a,c){gente(a,{p:'#e8b088',r:['#8fe8b0','#ffd76a','#f4e4d0'][c],c:'#d89a6a',k:['#a8401c','#24120e','#e8c060'][c],t:'coque',s:1,b:y=>poli([[-11,-42+y],[11,-42+y],[14,-24+y],[-14,-24+y]],'#fff',E,2),
      m:(x,y,s)=>{if(s>0){ret(x-15,y-9,30,5,'#c8bcae');cx(x,y-9,12,16,'#ee3340',2.5);linha([[x+2,y-24],[x+8,y-36]],'#fff',2.5)}}})}},
    // jogador com taco e giz
    {w:90,h:140,d(a,c){gente(a,{p:['#c88a5c','#e8b088','#8a5436'][c],r:['#f4e4d0','#8a5a3a','#2aa860'][c],c:'#3a2a2a',k:'#24120e',t:'curto',m:(x,y,s)=>{if(s>0)li([[x-4,y+34],[x+6,y-48]],'#e8c080',5,4)},b:y=>{for(const s of [-1,1])linha([[s*11,-56+y],[s*7,-30+y]],'#24120e',4)}})}},
    // bola de bilhar torcedora
    {w:80,h:100,d(a,c){const y=a?-8:0,C=['#ffc81e','#8a4ad8','#f07818'][c];for(const s of [-1,1]){elipse(s*12,-4,9,5,'#fff',E,0,2.5);li([[s*9,-18+y],[s*12,-6]],'#3a2a2a',5,4);li([[s*24,-40+y],[s*36,a?-66:-26]],'#f4e4d0',5,4)}
      elipse(0,-44+y,28,28,C,E,0,3.5);elipse(0,-59+y,11,10,'#fff',E,0,2);linha([[-3,-59+y],[3,-59+y]],E,3);olhos(0,-42+y,9,5,'#fff',a);boca(0,-30+y,6,a)}},
    // banquinho com milk-shake
    {w:70,h:110,fixo:1,d(a,c){li([[0,0],[0,-40]],'#c8bcae',7,4);elipse(0,-2,22,6,'#6a6272',E,0,3);elipse(0,-42,28,9,'#ee3340',E,0,3);poli([[-11,-48],[11,-48],[15,-78],[-15,-78]],'#f8f2e8',E,3);elipse(0,-80,16,9,['#ffb0c0','#c89060','#fff0c0'][c],E,0,3);linha([[4,-84],[16,-102]],'#ee3340',4);elipse(-4,-90,5,5,'#c81830',E,0,2)}},
    // rádio de ombro no caixote
    {w:110,h:90,fixo:1,d(a,c){cx(0,0,66,30,'#8a5a30');linha([[-32,-28],[32,-2]],'#5a3814',3);cx(0,-30,92,44,['#8a8290','#c9842e','#3a3444'][c]);li([[-30,-74],[-30,-84],[30,-84],[30,-74]],'#c8bcae',4,3);for(const s of [-1,1]){elipse(s*27,-50,a?17:14,a?17:14,'#17121c',E,0,3);elipse(s*27,-50,5,5,'#c8bcae')}ret(-9,-66,18,10,a?'#8fe8b0':'#ffd76a')}}],
  marcos:[
    // caixa d'água sobre o telhado
    {w:240,h:420,luz:'#ffb23e',d(a,c){for(const s of [-1,1]){li([[s*76,0],[s*52,-220]],'#6a4a3a',14,6);li([[s*66,-70],[-s*56,-170]],'#4a3024',7,4)}cx(0,-214,176,14,'#3a2418',5);
      cx(0,-228,150,140,c?'#8a3a2a':'#9a6a34',6);for(let x=-60;x<=60;x+=20)linha([[x,-228],[x,-366]],'rgba(0,0,0,.35)',4);for(const y of [-250,-300,-350])linha([[-74,y],[74,y]],'#3a2418',7);poli([[-90,-366],[90,-366],[0,-412]],'#4a2a34',E,6);elipse(0,-412,9,9,a?'#ff4050':'#6a2028',E,0,3);
      elipse(0,-300,36,36,'#f4e4d0',E,0,5);elipse(0,-300,23,23,'#17121c');elipse(0,-300,12,12,'#fff');elipse(0,-304,4,3,E);elipse(0,-296,4,4,E)}},
    // letreiro gigante da lanchonete
    {w:250,h:430,luz:'#ee3340',d(a,c){for(const s of [-1,1])li([[s*30,0],[s*30,-150]],'#6a6272',14,6);cx(0,-140,150,62,'#f4e4d0',6);for(let i=0;i<3;i++)ret(-60,-190+i*14,120-i*26,6,'#8a5a3a');
      g.beginPath();g.moveTo(-88,-214);g.quadraticCurveTo(-110,-330,0,-340);g.quadraticCurveTo(110,-330,88,-214);g.closePath();g.fillStyle=c?'#1e5a9a':'#9a2430';g.fill();g.strokeStyle=E;g.lineWidth=6;g.stroke();
      poli([[-42,-226],[42,-226],[52,-292],[-52,-292]],'#fff3d0',E,5);g.beginPath();g.arc(52,-262,20,-1.4,1.4);g.strokeStyle='#fff3d0';g.lineWidth=10;g.stroke();for(const x of [-24,4,30])li([[x,-302],[x+(a?8:-6),-318],[x,-336]],'#f8f2e8',4,3);
      olhos(0,-262,16,8,'#fff',a);boca(0,-244,10,a);lampadas([[-86,-228],[-92,-270],[-78,-312],[-40,-334],[0,-342],[40,-334],[78,-312],[92,-270],[86,-228]],a,['#ffd76a','#8fe8b0'],8);estrela(0,-388,34,'#ffc81e',E,5,.45,a?.3:0)}},
    // pilha de caixotes com dançarino no alto
    {w:270,h:400,luz:'#8fe8b0',d(a,c){const cai=(x,y,l,cor)=>{cx(x,y,l,l*.8,cor,5);linha([[x-l/2+8,y-8],[x+l/2-8,y-l*.8+8]],'rgba(0,0,0,.4)',7);linha([[x-l/2+8,y-l*.8+8],[x+l/2-8,y-8]],'rgba(0,0,0,.4)',7)};
      cai(-62,0,118,'#8a5a2c');cai(60,0,112,'#9a6a34');cai(-10,-94,120,c?'#7a4a24':'#a87838');cai(-28,-190,88,'#8a5a2c');
      cx(62,-90,50,70,'#2a6a7a',5);for(const y of [-106,-140])linha([[38,y],[86,y]],'#173a44',5);
      g.save();g.translate(-28,-262);gente(a,{p:'#c88a5c',r:c?'#2a86ff':'#ee3340',c:'#33406a',t:'moicano',k:'#24120e'});g.restore()}}],
  arco:{w:830,h:720,luz:'#ffd89a',d(a){portal(600,s=>{li([[s*-8,0],[s*6,-600]],'#e8c080',20,8);linha([[s*-7,-4],[s*-3,-190]],'#6a3519',22);linha([[s*-2,-196],[s*-1,-210]],'#f8f2e8',22);linha([[s*6,-586],[s*6.3,-606]],'#4ab0e8',17);
      for(let i=0;i<3;i++){const y=-260-i*120;elipse(s*30,y,22,22,[R,B,'#ffc81e'][i],E,0,4);elipse(s*30,y,10,10,'#fff')}},
    ()=>{li([[-344,-4],[344,-4]],'#e0b050',16,8);for(const x of [-190,0,190]){li([[x,-2],[x,36]],'#8a6420',6,4);poli([[x-78,96],[x+78,96],[x+40,32],[x-40,32]],'#1e7a54',E,6);linha([[x-58,84],[x-28,44]],'#8fe8b0',5);cx(x,108,160,14,'#d8a83a',4);elipse(x,112,a?46:38,14,'#fff3c0');luz(x,128,90,64,'#ffd89a',a?.75:.5)}
      for(let i=0;i<8;i++){const x=-280+i*80;elipse(x,-36,24,24,i%2?B:R,E,0,4);elipse(x,-36,(i+a)%2?12:8,(i+a)%2?12:8,'#fff')}})}},
  voadores:[
    // bolas girando
    {w:70,h:70,modo:'gira',d(a,c){const C=['#ffc81e','#ee3340','#2a86ff'][c];elipse(0,0,30,30,C,E,0,4);elipse(0,0,15,15,'#fff',E,0,2);linha([[-4,-6],[2,-9],[2,8]],E,4);elipse(-12,-15,8,5,'rgba(255,255,255,.8)')}},
    // o jornal que espalha a notícia da briga
    {w:130,h:90,modo:'cai',d(a,c){const y=a?8:-8;poli([[-56,-26+y],[0,-18],[0,30],[-56,22+y]],'#efe6da',E,4);poli([[56,-26+y],[0,-18],[0,30],[56,22+y]],'#dcd0bc',E,4);for(const s of [-1,1]){linha([[s*10,-8],[s*48,-14+y]],'#3a2a2a',7);for(let i=0;i<3;i++)linha([[s*10,4+i*8],[s*48,i*8+y*.8]],'#8a7a6a',2.5)}}},
    // notas musicais que sobem
    {w:90,h:90,modo:'sobe',ritmo:6,d(a,c){const C=['#ffd76a','#8fe8b0','#ff9a7a'][c],y=a?-4:0;li([[-10,20+y],[-10,-26+y],[26,-32+y],[26,12+y]],C,8,6);elipse(-20,22+y,13,10,C,E,-.4,4);elipse(16,14+y,13,10,C,E,-.4,4)}}]})})();
