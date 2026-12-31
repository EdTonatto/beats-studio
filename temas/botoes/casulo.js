/* ================= CASULO: jardim noturno preso num ciclo; nos momentos dourados o anel se rompe, os casulos abrem e amanhece ================= */
TEMAS.casulo={
  nevoa:'#171a36',nevoaMax:.74,amb:1,vinheta:.55,
  cores:[['#ff3d77','#860f3a','#ffc9da'],['#22c4ff','#05577f','#cdf2ff']],destaque:'#8ff0e0',barra:'#8ff0e0',
  intro:['BREAK THE','CYCLE'],unidade:'WINGS',elogios:['FLY!','BREAK IT!','WINGS UP!','NEW YOU!','KEEP ON!'],ouroTxt:['FREE!','REBORN!','LOOP OPEN'],
  // ícones: borboleta e anel de seta rompido
  icones:[()=>{const E='#2a0614';for(const s of [-1,1]){poli([[s*4,-6],[s*24,-36],[s*38,-30],[s*34,-4],[s*8,2]],'#fff',E,4);poli([[s*6,4],[s*30,8],[s*28,30],[s*14,34],[s*3,14]],'#ffd3e0',E,4)}
      linha([[0,-18],[0,24]],E,10);linha([[0,-18],[0,24]],'#fff',4);for(const s of [-1,1])linha([[0,-18],[s*9,-36]],E,4)},
    ()=>{const arco=(c,w)=>{g.beginPath();g.arc(0,0,27,-.35,TAU-1.3);g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.stroke()};arco('#032436',18);arco('#fff',9);
      poli([[8,-42],[30,-22],[2,-14]],'#fff','#032436',4);for(const [a,b] of [[30,-30],[38,-16],[38,-40]])brilho(a,b,7)}],
  texBotao:(u,v)=>(fbm((u+1)/2,(v+1)/2,5,5,3)-.5)*.6+(Math.abs(Math.sin(Math.atan2(v,Math.abs(u)+.05)*7))<.14?.3:0),
  // pista: casca escura tecida com fios de seda; borda: cipó com brotos acesos
  pistaPx(u,v,x,y){const a=borda(u);
    if(a>236&&a<276){const onda=256+Math.sin(v*TAU*48)*9,d=Math.abs(a-onda);const q=(v*96)%1,b=Math.hypot((a-256-(Math.floor(v*96)%2?9:-9))/9,(q-.5)*2.6);
      if(b<.7)return (Math.floor(v*96)%2?[143,240,224]:[255,120,170]).concat(170);
      if(d<7)return pal(['#10261f','#1d4a38','#358060'],1-d/8,x,y);
      return pal(['#090a16','#111326','#1a1d36'],fbm(u,v,30,80,3),x,y)}
    if(a>=276)return pal(['#06070f','#0c0e1c','#15182c'],fbm(u,v,20,150,3),x,y);
    const n=fbm(u,v,40,60,3),f1=Math.abs((u*5+v*70)%1-.5),f2=Math.abs((u*5-v*46+100)%1-.5),fio=(f1<.025||f2<.02)&&fbm(u,v,8,90,2)>.5;
    if(fio)return pal(['#2b2c4c','#454872'],n,x,y);
    return pal(['#0e0e20','#14142b','#1b1b37','#232344'],n*1.6-.3,x,y)},
  // chão: canteiros de folhas com florzinhas que brilham
  chaoPx(u,v,x,y){const [d,id]=pedras(u,v,16,130);const n=fbm(u,v,60,480,2);
    if(h2(x>>2,y>>2)>.994)return (h2(x>>2,7)>.5?[143,240,224]:[190,150,255]).concat(190);
    if(d<.08)return [6,10,18,0];
    return pal(['#081420','#0c2130','#12323c','#1b4a48','#2a6654'],h2(id,3)*.55+n*.6+d*.3-.35,x,y)},
  prepara(){this.ceuA=ceuDe(['#05060f','#0c1028','#171a42','#28245c','#443070','#6a4484'],.13);this.ceuB=ceuDe(['#1c2a5c','#4a4a8e','#94609e','#e07c8e','#ffb184','#ffe6ac'],.12);
    this.n1=nuvens(150,5,.46,['#131538','#222456','#383874'],.85);this.n2=nuvens(90,8,.48,['#232050','#423670','#6c5092'],.75);
    this.longe=serra(130,7,.55,.55,['#14122e','#1f1c44','#2d2860'],'#6656a0',0);this.perto=serra(84,13,.5,.7,['#081320','#0e2230','#17363e'],'#3d7a72')},
  // asa de borboleta/mariposa (lado s), bater 0..1
  asa(s,x,y,k,bate,c,c2){const E='#0a0816';g.save();g.translate(x,y);g.scale(s*k*(1-bate*.45),k);
    poli([[0,-6],[26,-54],[62,-74],[86,-62],[82,-30],[58,-4],[10,6]],c,E,5);poli([[6,4],[48,8],[66,30],[58,56],[36,60],[14,36]],c2,E,5);
    elipse(56,-46,13,15,'#fff3d0',E,0,3);elipse(58,-44,6,7,E);elipse(42,32,8,9,'#fff3d0',E,0,3);
    for(const [a,b] of [[70,-24],[52,-16],[36,-10]])elipse(a,b,4,4,'#ffffff');linha([[8,-6],[46,-40]],E,3);linha([[10,8],[40,36]],E,3);g.restore()},
  borboleta(x,y,k,t,f,c,c2){const b=Math.abs(Math.sin(t*9+f));for(const s of [-1,1])this.asa(s,x,y,k,b,c,c2);elipse(x,y+4*k,7*k,26*k,'#2a2148','#0a0816',0,2)},
  // o ciclo: anel de ponteiros que gira sem parar no céu; no dourado ele se parte
  anel(t,p,go,x,y,R){const E='#0a0816',ab=go<2?suave(clamp(go/.18))*(1-suave((go-1.5)/.5)):0,gira=ab>.01?0:t*.5;
    luz(x,y,R*2.3,R*2.1,ab?'#ffe6ac':'#8a7ae0',.28+p.v*.2+ab*.3);
    elipse(x,y,R*.56,R*.56,ab?'#fff1c4':'#cfd2f4',E,0,4);elipse(x-R*.12,y-R*.13,R*.38,R*.36,ab?'#fffbe6':'#e8eaff');
    const N=8;for(let i=0;i<N;i++){const a=gira+i/N*TAU,d=R+ab*(26+rnd(i)*34),r=ab*(rnd(i+5)-.5)*1.6;
      g.save();g.translate(x+Math.cos(a)*d,y+Math.sin(a)*d*(1-ab*.25));g.rotate(a+Math.PI/2+r);
      poli([[-22,-8],[10,-8],[10,-16],[28,0],[10,16],[10,8],[-22,8]],ab?'#ffd76a':i%2?'#7c6ad0':'#a596ee',E,3.5);g.restore()}
    if(ab>0){for(let i=0;i<7;i++){const a=rnd(i+60)*TAU,d=R*.6+clamp(go)*110*(.5+rnd(i+70));this.borboleta(x+Math.cos(a)*d,y+Math.sin(a)*d*.7-go*22,.17,t,i,i%2?'#ff3d77':'#22c4ff','#ffd76a')}}
    else{linha([[x,y],[x+Math.cos(t*2.1)*R*.4,y+Math.sin(t*2.1)*R*.4]],E,5);linha([[x,y],[x+Math.cos(t*.4)*R*.27,y+Math.sin(t*.4)*R*.27]],E,6);elipse(x,y,6,6,'#ff3d77',E,0,2)}},
  ceu(t,p,e,i,go,v){const sx=-v*34,cor=Math.max(i*.4,go<2.4?1-go/2.4:0);g.drawImage(this.ceuA,0,0);g.globalAlpha=clamp(cor);g.drawImage(this.ceuB,0,0);g.globalAlpha=1;
    for(let k=0;k<40;k++){const a=.35+.65*Math.abs(Math.sin(t*1.3+k*2));g.globalAlpha=a*(1-cor*.8);brilho(mod(rnd(k)*W+sx*.2,W),rnd(k+5)*180+8,2+rnd(k+9)*3,'#e6dfff')}g.globalAlpha=1;
    rola(this.n1,t*5+sx*.5,4);this.anel(t,p,go,W/2+sx*.45,168,104);rola(this.n2,-t*8+sx,HOR-128);rola(this.longe,sx*.6,HOR-112);
    // revoada ao longe
    for(let k=0;k<7;k++){const x=mod(rnd(k+20)*W+t*(k%2?26:-22)+sx,W+60)-30,y=70+rnd(k+30)*150+Math.sin(t*2+k*3)*14;this.borboleta(x,y,.12,t,k,k%2?'#8ff0e0':'#b79cff','#6a5ab0')}
    rola(this.perto,sx,HOR-62);
    if(go<1.6){const k=1-go/1.6;soma(k*.4,()=>{for(let n=-3;n<=3;n++)poli([[W/2+sx,HOR+10],[W/2+sx+n*120-28,0],[W/2+sx+n*120+28,0]],'#ffe6ac')})}},
  neblina(t,p,e,i){const q=g.createLinearGradient(0,HOR-20,0,HOR+72);q.addColorStop(0,'rgba(110,100,190,0)');q.addColorStop(.3,`rgba(${mix(96,190,i)|0},${mix(110,120,i)|0},${mix(186,170,i)|0},${.45+p.v*.15*e})`);q.addColorStop(1,'rgba(23,26,54,0)');g.fillStyle=q;g.fillRect(-12,HOR-20,W+24,92)},
  // mariposa dançarina
  dancarina(t,v,k,go){const E='#0a0816',livre=go<1.8,b=Math.floor(t*M.bpm/60+k)%2?1:-1,q=v*10,c=mod(k,2)?'#22c4ff':'#ff3d77',x=b*v*7;
    for(const s of [-1,1]){linha([[x+s*10,-48+q],[s*(18+q*.5),-6]],E,13);linha([[x+s*10,-48+q],[s*(18+q*.5),-6]],'#3a3064',7);elipse(s*(21+q*.5),-5,12,7,'#241d40',E,0,3)}
    for(const s of [-1,1])this.asa(s,x+s*8,-90+q,.8,livre?v*.3:.15+v*.5,c,'#8a6ad8');
    elipse(x,-72+q,22,34,'#4a3a86',E,0,5);for(let i=0;i<3;i++)linha([[x-18,-78+q+i*13],[x+18,-78+q+i*13]],'#2d2358',4);
    for(const s of [-1,1]){const up=livre||b===s,m=[x+s*46,(up?-128:-62)+q];linha([[x+s*18,-88+q],m],E,11);linha([[x+s*18,-88+q],m],'#4a3a86',5);elipse(m[0],m[1],6,6,'#cfc6ff',E,0,2)}
    elipse(x,-126+q*1.3,30,27,'#e8e0ff',E,0,5);for(const s of [-1,1]){linha([[x+s*10,-148+q],[x+s*26,-176+q+v*8],[x+s*38,-170+q+v*8]],E,5);elipse(x+s*38,-170+q+v*8,5,5,c,E,0,2);
      elipse(x+s*12,-128+q*1.3,8,livre?3:10,E);if(!livre)elipse(x+s*12+2,-132+q*1.3,3,3,'#fff')}
    elipse(x,-113+q*1.3,6,livre?6:3,'#7d2547',E,0,2)},
  // casulo pendurado num galho: treme na batida e abre no dourado
  casuloPendurado(t,v,k,go){const E='#0a0816',abre=go<1.8,bal=Math.sin(t*2+k)*.09+v*.12*(mod(k,2)?1:-1);
    linha([[-70,0],[-66,-120],[-44,-190],[6,-200],[34,-190]],E,16);linha([[-70,0],[-66,-120],[-44,-190],[6,-200],[34,-190]],'#4b3a52',8);
    for(const [a,b,r] of [[-48,-198,.4],[-6,-212,-.3],[-70,-132,-.8]])elipse(a,b,19,8,'#2a6654',E,r,3);
    g.save();g.translate(24,-190);g.rotate(bal);linha([[0,0],[0,30]],'#e6e2ff',3);luz(0,86,70,86,abre?'#ffe6ac':'#8ff0e0',.25+v*.35+(abre?.3:0));
    if(abre){const c=mod(k,2)?'#22c4ff':'#ff3d77';for(const s of [-1,1])poli([[s*4,30],[s*34,66],[s*44,108],[s*24,134],[s*14,96]],'#cfd8c8',E,4);
      this.borboleta(go*26*(mod(k,2)?1:-1),86-go*70,.62,t,k,c,'#ffd76a')}
    else{elipse(0,82,30,54,'#cfd8c8',E,0,5);elipse(-9,70,12,32,'#eef3e4');for(let i=0;i<6;i++)linha([[-28+Math.abs(i-2.5)*2,48+i*14],[28-Math.abs(i-2.5)*2,40+i*14]],'#8c9a90',3);
      if(v>.35)linha([[3,54],[-7,72],[8,84],[-2,104]],'#ffe6ac',3.5)}
    g.restore()},
  // flor noturna que se abre na batida
  flor(t,v,k,go){const E='#0a0816',c=['#ff3d77','#22c4ff','#b79cff'][mod(k,3)],b=go<1.8?1:v,y=-104,a0=Math.sin(t+k)*.15;
    linha([[0,0],[-10,-50],[0,y]],E,14);linha([[0,0],[-10,-50],[0,y]],'#2a6654',7);for(const s of [-1,1])elipse(s*26,-28,28,11,'#1b4a48',E,s*-.5,4);
    luz(0,y,86,80,c,.25+b*.4);for(let i=0;i<7;i++){const a=a0+i/7*TAU,d=26+b*9;elipse(Math.cos(a)*d,y+Math.sin(a)*d,27,13+b*4,c,E,a,4);linha([[Math.cos(a)*14,y+Math.sin(a)*14],[Math.cos(a)*(d+14),y+Math.sin(a)*(d+14)]],'#ffffff',2)}
    elipse(0,y,19,19,'#ffd76a',E,0,4);for(const s of [-1,1])elipse(s*7,y-3,3,v>.5?2:5,E);g.beginPath();g.arc(0,y+4,6,.2,Math.PI-.2);g.strokeStyle=E;g.lineWidth=3;g.stroke()},
  // lagarta que ainda não virou: dança em ondas
  lagarta(t,v,k){const E='#0a0816',f=t*M.bpm/60*Math.PI+k;for(let i=4;i>=0;i--){const x=-58+i*28,y=-24-Math.abs(Math.sin(f+i*.7))*22-(i===4?30:0);
      for(const s of [-1,1])elipse(x+s*10,-4,7,6,'#241d40',E,0,2);elipse(x,y,23,23,i%2?'#5fd6a0':'#8ff0b8',E,0,4);elipse(x-6,y-8,7,6,'#d8ffe8')}
    const y=-54-Math.abs(Math.sin(f+2.8))*22;for(const s of [-1,1]){linha([[54+s*8,y-20],[54+s*20,y-42]],E,5);elipse(54+s*20,y-42,5,5,'#ff3d77',E,0,2);elipse(54+s*9,y-4,5,v>.5?3:7,E)}
    elipse(54,y+11,7,4,'#7d2547',E,0,2)},
  // sininhos de luz
  brotos(t,v,k){const E='#0a0816',c=mod(k,2)?'#8ff0e0':'#b79cff';for(const [dx,h,f] of [[-34,88,0],[4,128,2],[36,70,4]]){const s=Math.sin(t*2+f+k)*9;
      linha([[0,0],[dx*.5,-h*.7],[dx+s,-h]],E,9);linha([[0,0],[dx*.5,-h*.7],[dx+s,-h]],'#358060',4);luz(dx+s,-h+12,38,38,c,.3+v*.45);
      poli([[dx+s-13,-h+24],[dx+s-9,-h+2],[dx+s,-h-5],[dx+s+9,-h+2],[dx+s+13,-h+24],[dx+s,-h+18]],c,E,3.5);elipse(dx+s,-h+25+v*4,4,4,'#fff')}},
  nObjetos:6,
  objeto(tp,t,v,k,lado,go){if(tp===0)this.dancarina(t,v,k,go);else if(tp===1){g.save();g.scale(-lado,1);this.casuloPendurado(t,v,k,go);g.restore()}
    else if(tp===2)this.flor(t,v,k,go);else if(tp===3)this.lagarta(t,v,k);else if(tp===4)this.brotos(t,v,k);
    else{elipse(0,-4,40,9,'#12323c','#0a0816',0,3);this.borboleta(Math.sin(t*1.4+k)*18,-96-v*18+Math.sin(t*2.3+k)*14-(go<1.8?go*60:0),.62,t,k,mod(k,2)?'#22c4ff':'#ff3d77','#b79cff')}},
  poste(t,v,k,lado,go){const E='#0a0816',c=go<1.8?'#ffe6ac':mod(k,2)?'#22c4ff':'#ff3d77';linha([[0,0],[lado*-4,-26],[0,-42]],E,8);linha([[0,0],[lado*-4,-26],[0,-42]],'#358060',4);
    luz(0,-52,36,36,c,.35+v*.5);elipse(0,-52,11,15,c,E,0,3);elipse(-3,-56,4,6,'#fff');for(const s of [-1,1])elipse(s*11,-18,11,4.5,'#1b4a48',E,s*-.5,2)},
  // estilhaços: casca de casulo e borboletinhas
  particula(x,y,d,vida,i,c,r){const z=(7+r*10)*vida+3;g.save();g.translate(x,y);g.rotate(d*7*(r-.5)*3+i);
    if(i%2){poli([[-z,-z*.3],[-z*.2,-z],[z*.8,-z*.4],[z*.3,z*.2],[-z*.4,z*.7]],i%4===1?'#eef3e4':'#cfd8c8','#0a0816',2)}
    else{const col=i%4?c[0]:c[2];for(const s of [-1,1]){poli([[0,0],[s*z*1.3,-z],[s*z*1.1,z*.15]],col,'#0a0816',2);poli([[0,0],[s*z*.9,z*.3],[s*z*.4,z*.95]],c[2],'#0a0816',2)}}g.restore()},
  frente(t,p,e,i){for(let k=0;k<16;k++){const x=(k%2?W-44:44)+Math.sin(t*(.5+rnd(k))+k)*38,y=H-mod(t*(14+rnd(k+4)*24)+rnd(k+8)*H,H*.8),a=.4+.5*Math.abs(Math.sin(t*3+k));
    luz(x,y,16,16,k%3?'#8ff0e0':'#ffd76a',a*.6);elipse(x,y,2.5,2.5,'#eafff8')}},
  // capa: quem acabou de sair do casulo, abrindo as asas
  mascote(t){const E='#0a0816';
    for(const s of [-1,1])this.asa(s,s*22,-168,1.85,0,s<0?'#ff3d77':'#22c4ff','#8a6ad8');
    // casca do casulo na base
    poli([[-66,-92],[-44,-60],[-24,-96],[-2,-58],[20,-98],[44,-62],[68,-90],[52,-30],[24,-2],[-24,-2],[-52,-30]],'#cfd8c8',E,6);
    for(let i=0;i<3;i++)linha([[-48+i*8,-44+i*14],[46-i*8,-52+i*14]],'#8c9a90',4);
    // corpo com casaco de capuz
    poli([[-36,-74],[36,-74],[30,-178],[-30,-178]],'#3d3270',E,6);linha([[0,-170],[0,-80]],'#8ff0e0',4);
    for(const s of [-1,1]){const m=[s*92,-226];linha([[s*26,-164],[s*66,-168],m],E,22);linha([[s*26,-164],[s*66,-168],m],'#4a3a86',13);elipse(m[0],m[1],13,13,'#cfc6ff',E,0,4);
      linha([[s*86,-206],[s*102,-188],[s*96,-160]],'#e6e2ff',3)}
    // cabeça
    elipse(0,-218,54,50,'#e8e0ff',E,0,6);poli([[-52,-234],[-30,-274],[0,-258],[14,-284],[30,-262],[54,-232],[26,-246],[4,-232],[-22,-246]],'#2a2158',E,5);
    for(const s of [-1,1]){linha([[s*20,-264],[s*44,-316],[s*68,-306]],E,7);elipse(s*68,-306,10,10,'#ffd76a',E,0,3);
      elipse(s*22,-214,13,17,E);elipse(s*22+4,-221,5,6,'#fff');elipse(s*22-4,-208,2.5,2.5,'#fff');linha([[s*9,-240],[s*36,-236]],E,5);elipse(s*38,-197,8,5,'#ff9cbc')}
    g.beginPath();g.arc(0,-197,11,.15,Math.PI-.15);g.strokeStyle=E;g.lineWidth=4.5;g.stroke()},
  // quem aperta: garrinha felpuda da mariposa, ainda com fios de seda arrebentando
  apertador(cor,a){return sprite(230,370,115,300,()=>{const E='#0a0816',[c,esc_,cl]=cor;
    luz(0,-100,112,170,c,a?.7:.45);
    // braço e punho do casaco
    poli([[-42,84],[-34,-22],[34,-22],[42,84]],'#3d3270',E,6);linha([[0,-6],[0,80]],'#8ff0e0',4);
    // felpa do punho
    for(let i=0;i<7;i++)elipse(-42+i*14,-24+(i%2)*6,13,13,'#e8e0ff',E,0,3);
    // palma e três dedos
    for(const [dx,h] of [[-38,-168],[0,-208],[38,-168]]){linha([[dx*.45,-70],[dx*.95,-130],[dx,h+(a?10:0)]],E,42);linha([[dx*.45,-70],[dx*.95,-130],[dx,h+(a?10:0)]],c,31);
      elipse(dx,h+(a?10:0),17,19,cl,E,0,4);linha([[dx*.75,-112],[dx*1.05,-108]],esc_,5)}
    elipse(0,-72,48,42,c,E,0,6);elipse(0,-66,24,20,cl,E,0,3);
    // fios de seda soltos
    for(const [p] of [[[[-44,-60],[-66,-40],[-58,-8],[-78,14]]],[[[42,-92],[68,-104],[62,-134],[84,-150]]],[[[-30,-112],[-62,-132],[-60,-160]]]]){linha(p,E,6);linha(p,'#f4f2ff',2.5)}
    if(a)for(const s of [-1,1]){luz(s*66,-40,36,30,cl,.9);for(let i=0;i<3;i++)brilho(s*(72+i*9),-30-i*22,8-i*2,cl)}},{grao:.14,vol:.32})}
};

/* ---------- padrão cheio: povo do jardim, árvores de casulos, cogumelos gigantes e portal de cipó ---------- */
(()=>{const {E,cx,li,bicho,olhos,boca,portal,asas,lampadas}=KIT,C=['#ff3d77','#22c4ff','#ffd76a'],V='#3f9a72';
  const cogu=(x,h,r,c,a)=>{li([[x,0],[x+2,-h]],'#e8e0ff',r*.34,6);g.beginPath();g.moveTo(x-r,-h);g.bezierCurveTo(x-r,-h-r*1.2,x+r,-h-r*1.2,x+r,-h);g.quadraticCurveTo(x,-h+r*.35,x-r,-h);g.closePath();g.fillStyle=c;g.fill();g.strokeStyle=E;g.lineWidth=4;g.stroke();for(const [i,j,q] of [[-.5,-.35,.16],[.1,-.6,.2],[.55,-.25,.13]])elipse(x+i*r,-h+j*r,q*r,q*r*.8,'#fff');luz(x,-h,r*1.6,r*1.3,c,a?.55:.3)};
  const flor=(x,y,r,c,a,n=7)=>{for(let i=0;i<n;i++){const q=i/n*TAU+(a?.25:0);elipse(x+Math.cos(q)*r*.75,y+Math.sin(q)*r*.75,r*.5,r*.27,c,E,q,3)}elipse(x,y,r*.42,r*.42,'#ffd76a',E,0,3)};
  Object.assign(TEMAS.casulo,{atos:[['#ff8a5a',.55],['#30e0a0',.5],['#ff5ab0',.5],['#50a0ff',.5]],giro:1.15,
  plateia:[
    {w:100,h:110,fixo:1,d(a,c){cogu(-20,34,22,C[c],a);cogu(16,62,28,C[(c+1)%3],a);if(a)olhos(16,-50,6,3.5)}},
    // joaninha de pé
    {w:90,h:110,d(a,c){for(const s of [-1,1]){elipse(s*11,-4,9,5,E);li([[s*20,-36],[s*36,a?-66:-24]],E,4,0)}elipse(0,-36,27,30,C[c],E,0,4);linha([[0,-62],[0,-8]],E,3);for(const [x,y] of [[-13,-46],[13,-46],[-11,-24],[12,-24]])elipse(x,y,5,5,E);elipse(0,-74,19,16,'#2a2148',E,0,3);olhos(0,-75,8,5,'#fff',a);boca(0,-66,4,a,'#ff9cbc');for(const s of [-1,1])li([[s*7,-88],[s*16,-102]],'#8ff0e0',2.5,3)}},
    // caracol com casa listrada
    {w:120,h:95,d(a,c){poli([[-48,0],[44,0],[52,-22],[44,-54],[30,-50],[30,-20],[-20,-20]],'#ffe3b8',E,4);elipse(-10,-38,30,29,C[c],E,0,4);const p=[];for(let i=0;i<=30;i++){const q=i/30*TAU*2,r=4+i*.68;p.push([-10+Math.cos(q)*r,-38+Math.sin(q)*r])}linha(p,'#fff',4);for(const s of [0,1]){li([[38+s*8,-52],[36+s*16,-72-a*6]],'#ffe3b8',3,4);elipse(36+s*16,-74-a*6,5,5,'#fff',E,0,2)}}},
    // margarida com carinha
    {w:90,h:125,d(a,c){li([[0,0],[a?-8:8,-36],[0,-76]],V,6);for(const s of [-1,1])elipse(s*17,-22-(a?8:0),16,6,V,E,s*-.6,3);flor(0,-88,32,C[c],a,9);elipse(0,-88,16,16,'#ffe9a0',E,0,3);olhos(0,-90,6,3.5,'#fff',a);boca(0,-81,4,a)}},
    // sapinho cantor
    {w:90,h:125,d(a,c){bicho(a,{c:['#58d68a','#5ab8e8','#e8a04a'][c],b:'#eafff0',r:'sapo',cauda:0,m:(x,y,s)=>{if(s>0&&a){elipse(x,y-8,6,8,'#cfd2f4',E,0,2);ret(x-2,y-2,4,12,E)}}})}},
    // vaga-lumes num pote
    {w:80,h:100,fixo:1,d(a,c){luz(0,-38,50,54,'#ffe68a',a?.8:.5);poli([[-24,0],[24,0],[26,-58],[-26,-58]],'rgba(190,230,255,.45)',E,4);cx(0,-58,48,12,'#8a6ad8',3);for(let i=0;i<6;i++){const x=-14+rnd(i+c)*28,y=-10-rnd(i*3+a+c)*40;elipse(x,y,3.5,3.5,'#fff7b0');luz(x,y,12,12,'#ffe68a',.9)}linha([[-18,-50],[-18,-12]],'#fff',3)}}],
  marcos:[
    // árvore de casulos
    {w:280,h:420,luz:'#8ff0e0',d(a,c){li([[0,0],[-10,-120],[6,-230]],'#4b3a52',36,8);for(const s of [-1,1])li([[0,-190],[s*70,-260],[s*118,-262]],'#4b3a52',14,7);for(const [x,y,r] of [[-70,-300,58],[70,-306,62],[0,-352,62],[-116,-262,38],[116,-270,40]]){elipse(x,y,r,r*.74,'#235a56',E,0,5);elipse(x-r*.2,y-r*.2,r*.6,r*.38,'#358a72')}for(let i=0;i<6;i++){const x=[-112,-66,-24,30,74,114][i],y=-240+(i%3)*18;linha([[x,y-20],[x,y]],'#fff',2);luz(x,y+20,36,44,i%2?'#ffd76a':'#8ff0e0',a^i&1?.8:.4);elipse(x,y+20,12,22,'#eef3e4',E,0,3);linha([[x-10,y+14],[x+10,y+20]],'#8c9a90',2.5)}}},
    // cogumelos gigantes com portinha
    {w:290,h:380,luz:'#ff3d77',d(a,c){cogu(-76,150,62,C[(c+1)%3],a);cogu(24,250,106,C[c],a);g.beginPath();g.moveTo(2,0);g.lineTo(2,-44);g.arc(24,-44,22,Math.PI,0);g.lineTo(46,0);g.closePath();g.fillStyle='#8a5a3a';g.fill();g.strokeStyle=E;g.lineWidth=5;g.stroke();for(const y of [-110,-160])elipse(24,y,11,13,a?'#ffe68a':'#c89a50',E,0,4)}},
    // flor-torre
    {w:240,h:420,luz:'#ffd76a',d(a,c){li([[0,0],[16,-120],[-6,-220],[0,-310]],V,20,8);for(const [y,s] of [[-70,1],[-130,-1],[-200,1]]){poli([[0,y],[s*60,y-46],[s*104,y-30],[s*62,y+4]],'#2a7a60',E,5);linha([[4*s,y-2],[s*88,y-28]],'#8ff0e0',3)}flor(0,-326,86,C[c],a,9);elipse(0,-326,40,40,'#ffd76a',E,0,5);olhos(0,-332,14,9,'#fff',a);boca(0,-312,9,a)}}],
  arco:{w:800,h:730,luz:'#8ff0e0',d(a){portal(600,s=>{const p=[],q=[];for(let i=0;i<=16;i++){p.push([Math.sin(i*.9)*18,-i*38]);q.push([Math.sin(i*.9+Math.PI)*18,-i*38])}li(p,'#2a7a60',18,8);li(q,V,14,8);for(let i=1;i<15;i+=2)elipse(s*(i%4===1?30:-30),-i*40,24,10,'#4ab882',E,i,3);for(let i=0;i<4;i++)flor(i%2?22:-22,-90-i*140,30,C[i%3],a)},
    ()=>{const p=[];for(let i=-10;i<=10;i++)p.push([i*33,Math.abs(i)**1.8*.55-32+Math.sin(i*1.4)*8]);li(p,'#2a7a60',26,9);for(let i=-8;i<=8;i+=2)flor(i*34,Math.abs(i)**1.8*.55-30,i?28:50,C[Math.abs(i/2)%3],a);for(const i of [-7,-5,-3,3,5,7]){const x=i*34,y=Math.abs(i)**1.8*.55;linha([[x,y-10],[x,y+34]],'#fff',2);luz(x,y+54,34,40,'#ffd76a',.6);elipse(x,y+54,13,24,'#eef3e4',E,0,4)}})}},
  voadores:[
    {w:150,h:120,ritmo:8,d(a,c){for(const s of [-1,1]){g.save();g.scale(s*(a?.5:1),1);poli([[4,-4],[24,-46],[58,-50],[62,-18],[30,4]],C[c],E,4);poli([[4,4],[40,8],[48,34],[24,44]],C[(c+1)%3],E,4);elipse(44,-32,8,9,'#fff');g.restore()}elipse(0,0,6,24,'#2a2148',E,0,2)}},
    {w:140,h:70,ritmo:12,d(a,c){for(const s of [-1,1])elipse(6,s*(a?14:20)-4,34,7,'rgba(210,245,255,.8)',E,s*(a?.3:.6),2.5);li([[-50,4],[20,0]],C[c],8);elipse(28,-1,12,11,V,E,0,3);elipse(32,-4,5,5,'#fff',E,0,2)}},
    {w:60,h:60,modo:'cai',d(a,c){poli([[-20,8],[-6,-14],[20,-16],[12,8],[-4,16]],[ '#4ab882','#ff9cc0','#ffd76a'][c],E,3);linha([[-16,8],[14,-12]],'#fff',2)}}]})})();
