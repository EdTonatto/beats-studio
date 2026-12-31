/* ================= CERA: museu de bonecos de cera à noite; um soldado e uma bailarina, o fogo cresce e nos dourados os dois se encontram ================= */
TEMAS.cera={
  nevoa:'#0f2a2c',nevoaMax:.72,amb:1,vinheta:.55,
  cores:[['#e8323c','#7a0c18','#ffc6bd'],['#1fb4d8','#0a506e','#c9f4ff']],destaque:'#ffcf7a',barra:'#ffb04a',
  intro:["DON'T",'MELT'],unidade:'STEPS',elogios:['WARM!','ON FIRE!','SO SWEET!','DANCE ON!','HOLD ON!'],ouroTxt:['TOGETHER!','TWO HEARTS','MELT!'],
  // ícones: pegada do pé esquerdo e do direito
  icones:[0,1].map(p=>()=>{const E=p?'#06303f':'#3c0309';g.save();if(p)g.scale(-1,1);
    const sola=(c,l)=>{g.beginPath();g.moveTo(-6,34);g.bezierCurveTo(-26,30,-26,0,-24,-8);g.bezierCurveTo(-20,-20,16,-20,20,-6);g.bezierCurveTo(22,4,6,8,8,20);g.bezierCurveTo(10,32,4,36,-6,34);g.closePath();g.fillStyle=c;g.fill();if(l){g.strokeStyle=l;g.lineWidth=7;g.stroke();g.fill()}};
    sola('#fff',E);for(const [x,y,r] of [[14,-28,10],[-2,-32,6.5],[-13,-29,5.5],[-22,-23,5],[-29,-14,4.5]]){elipse(x,y,r+3,r*1.15+3,E);elipse(x,y,r,r*1.15,'#fff')}g.restore()}),
  texBotao:(u,v)=>(fbm(u,v,6,3,3)-.5)*.7+(Math.abs(((v+Math.sin(u*9)*.05)*5)%1-.5)<.1?.3:0),
  // pista: tapete de veludo sobre tábua corrida; borda: friso dourado com pingos de cera
  pistaPx(u,v,x,y){const a=borda(u);
    if(a>236&&a<276){if(a<241||a>271)return [20,12,8,0];const q=(v*64)%1,m=Math.hypot((a-256)/11,(q-.5)*2.4);
      if(m<.55)return [255,220,130,150];if(m<.8)return [90,56,16,0];return pal(['#5a3a10','#8a601c','#c89a34','#f0c860'],fbm(u,v,40,90,2)+(a-256)*-.012,x,y)}
    if(a>=276){const t=Math.floor(u*40),j=(v*24+h2(t,3))%1;return j<.012||(u*40)%1<.06?[14,8,6,0]:pal(['#1c100a','#2a180e','#3a2212','#4a2c16'],fbm(u,v,80,60,3)*1.3-.2+h2(t,9)*.15,x,y)}
    const n=fbm(u,v,50,220,3),dobra=fbm(u,v,6,30,2),losango=Math.abs(((u*10+v*40)%1)-.5)<.03||Math.abs(((u*10-v*40+100)%1)-.5)<.03;
    if(a>214&&a<226)return [150,108,40,30];
    if(a<3)return [70,20,20,0];
    if(losango)return pal(['#3a0e14','#541820'],n,x,y);
    return pal(['#16050a','#220810','#2c0b13','#380f18'],n*.8+dobra*.7-.3,x,y)},
  // chão: mármore em xadrez, com reflexos
  chaoPx(u,v,x,y){const c=Math.floor(u*12),l=Math.floor(v*96),clara=(c+l)&1,fu=(u*12)%1,fv=(v*96)%1,veio=Math.abs(fbm(u,v,16,128,4)-.5);
    if(fu<.03||fv<.03)return [4,10,10,0];
    if(veio<.014)return clara?[168,190,180,26]:[74,104,100,14];
    const n=fbm(u,v,36,288,3)*.9+h2(c,l)*.25-.2;
    return pal(clara?['#27433f','#33564f','#41695e','#557d6e']:['#08181a','#0c2022','#11292b','#173436'],n,x,y)},
  prepara(){this.parede=pintura(W+120,HOR+4,3,(u,v,i,j)=>{if(v>.93)return pal(['#2a160c','#4a2a14','#6a4020'],fbm(u,v,40,4,2),i,j);
      if(v>.9||(v>.68&&v<.7))return rgb('#a87a2c');
      if(v>.7)return pal(['#1a100c','#2c1a10','#3e2616'],((u*26)%1<.1?0:.6)+fbm(u,v,30,10,2)*.4,i,j);
      const faixa=(u*22)%1<.5?.14:0,flor=Math.hypot(((u*22)%1)-.75,((v*7+(Math.floor(u*22)&1)*.5)%1)-.5)<.17?.25:0;
      return pal(['#06181a','#0b2628','#103436','#174446'],.2+v*.35+faixa+flor+fbm(u,v,20,8,3)*.35-.18,i,j)})},
  // janela em arco com lua, onde os dois aparecem
  janela(x,t,p,go,fogo){const E='#140a06',y=HOR-24,w=74,h=176,arco=()=>{g.beginPath();g.moveTo(x-w,y);g.lineTo(x-w,y-h);g.arc(x,y-h,w,Math.PI,0);g.lineTo(x+w,y);g.closePath()};
    arco();const q=g.createLinearGradient(0,y-h-w,0,y);q.addColorStop(0,'#081638');q.addColorStop(.6,'#1a4a7a');q.addColorStop(1,fogo>.3?'#ff7a20':'#3a7a90');g.fillStyle=q;g.fill();
    g.save();arco();g.clip();for(let k=0;k<22;k++){g.globalAlpha=.35+.6*Math.abs(Math.sin(t*1.4+k));brilho(x-w+rnd(k)*w*2,y-h-w+rnd(k+40)*h,2+rnd(k+3)*2)}g.globalAlpha=1;
    luz(x+22,y-h-14,64,64,'#cfe8ff',.45);elipse(x+22,y-h-14,27,27,'#f2f6e0');for(const [a,b,r] of [[-8,-6,7],[10,8,5],[-2,13,3]])elipse(x+22+a,y-h-14+b,r,r,'#cbd6bc');
    // silhuetas de mãos dadas
    const perto=go<2.4?suave(clamp(go/.35)):0,sep=44-perto*26;
    if(perto>0)luz(x,y-64,90,90,'#ffb04a',.8*(1-go/2.4));
    const S='#04101c';
    poli([[x-sep-13,y],[x-sep-9,y-46],[x-sep+9,y-46],[x-sep+13,y]],S);elipse(x-sep,y-60,11,13,S);ret(x-sep-9,y-86,18,17,S);elipse(x-sep,y-90,3.5,9,S);
    poli([[x+sep-26,y-22],[x+sep-7,y-48],[x+sep+7,y-48],[x+sep+26,y-22]],S);linha([[x+sep-5,y-24],[x+sep-7,y]],S,6);linha([[x+sep+5,y-24],[x+sep+7,y]],S,6);elipse(x+sep,y-61,10,12,S);elipse(x+sep,y-75,6,6,S);
    linha([[x-sep+8,y-40],[x,y-32+perto*-8],[x+sep-6,y-40]],S,5);
    if(perto>.5){g.globalAlpha=1-go/2.4;this.coracao(x,y-112-go*22,15+p.v*4,'#ff5a3a');g.globalAlpha=1}
    g.restore();
    arco();g.strokeStyle=E;g.lineWidth=15;g.stroke();g.strokeStyle='#c89a34';g.lineWidth=8;g.stroke();
    linha([[x,y],[x,y-h-w]],'#8a601c',5);linha([[x-w,y-h],[x+w,y-h]],'#8a601c',5);
    for(const s of [-1,1]){poli([[x+s*(w+6),y-h-20],[x+s*(w+34),y-h-30],[x+s*(w+30),y],[x+s*(w-2),y],[x+s*(w+4),y-90]],'#8a1420',E,3);linha([[x+s*(w+18),y-h-14],[x+s*(w+12),y-84],[x+s*(w+20),y-6]],'#c22c34',4);elipse(x+s*(w+8),y-86,9,7,'#f0c860',E,0,2)}},
  coracao(x,y,r,c){g.beginPath();g.moveTo(x,y+r);g.bezierCurveTo(x-r*1.9,y-r*.3,x-r*.7,y-r*1.5,x,y-r*.5);g.bezierCurveTo(x+r*.7,y-r*1.5,x+r*1.9,y-r*.3,x,y+r);g.closePath();g.fillStyle=c;g.fill();g.strokeStyle='#3a0a08';g.lineWidth=3;g.stroke()},
  vela(x,y,h,w,t,k,forte){ret(x-w/2,y-h,w,h,'#f4e6c2');ret(x+w/2-w*.3,y-h,w*.3,h,'#cdb888');for(let i=0;i<3;i++){const dx=-w/2+i*w/2.4,d=6+rnd(k+i*3)*h*.5;ret(x+dx,y-h,3,d,'#fff6dc');elipse(x+dx+1.5,y-h+d,2.5,3.5,'#fff6dc')}
    elipse(x,y-h,w/2,3,'#fff6dc');luz(x,y-h-10,26+forte*14,30+forte*16,'#ffa030',.45+forte*.3);chama(x,y-h,w*.8,14+forte*9,t,k)},
  // moldura com um retrato que pisca os olhos
  quadro(x,y,w,h,k,t,go){const E='#140a06';ret(x-w/2-8,y-h/2-8,w+16,h+16,E);ret(x-w/2-5,y-h/2-5,w+10,h+10,'#c89a34');ret(x-w/2,y-h/2,w,h,['#2a4a3a','#4a2a2a','#26344e'][k%3]);
    poli([[x-w*.3,y+h/2],[x-w*.18,y+h*.08],[x+w*.18,y+h*.08],[x+w*.3,y+h/2]],['#8a1a24','#1a5a7a','#6a5a20'][k%3],E,2);elipse(x,y-h*.12,w*.2,h*.2,'#e8c49a',E,0,2);
    elipse(x,y-h*.28,w*.23,h*.09,['#3a2414','#d8d0c0','#14100c'][k%3],E,0,2);const olha=go<1.5?0:Math.sin(t*.7+k)*2.5;for(const s of [-1,1]){elipse(x+s*w*.07,y-h*.13,3,go<1.5?4:2.5,'#fff');ret(x+s*w*.07+olha*.6-1,y-h*.13-1,2.5,2.5,E)}},
  ceu(t,p,e,i,go,v){const sx=-v*34,fogo=clamp((t/M.duracao-.3)*1.6),E='#140a06';g.drawImage(this.parede,-60+Math.round(sx*.5),0);
    for(const s of [-1,1])for(let k=0;k<2;k++)this.quadro(W/2+sx*.5+s*(128+k*84),84+k*30,54,70,k+(s>0?1:0),t,go);
    this.janela(W/2+sx*.45,t,p,go,fogo);
    // lustre que balança
    const lx=W/2+sx*.7+Math.sin(t*1.1)*10;linha([[W/2+sx*.7,0],[lx,22]],'#8a601c',4);
    luz(lx,42,170+p.v*30,90,'#ffcf7a',.24+p.v*.16+(go<1.5?.4*(1-go/1.5):0));
    for(const [r,y,n] of [[108,42,9],[56,26,5]]){g.beginPath();g.ellipse(lx,y,r,14,0,0,Math.PI);g.strokeStyle='#e0b048';g.lineWidth=5;g.stroke();
      for(let k=0;k<n;k++){const a=k/(n-1)*Math.PI,x=lx+Math.cos(a)*r,yy=y+Math.sin(a)*14;chama(x,yy-6,7,11+p.v*7,t,k*3);ret(x-2,yy-6,5,9,'#f4e6c2');linha([[x,yy+3],[x,yy+10]],'#cfeaff',1.5);elipse(x,yy+14,3,5,k%2?'#cfeaff':'#fff')}}
    // castiçais nos cantos
    for(const s of [-1,1]){const x=W/2+s*248+sx*.6;linha([[x,HOR],[x,190]],E,12);linha([[x,HOR],[x,190]],'#c89a34',6);for(let k=-1;k<=1;k++){linha([[x,206],[x+k*24,192+Math.abs(k)*8]],'#c89a34',5);this.vela(x+k*24,192+Math.abs(k)*8,22+(k?0:12),11,t,k+s*4,p.v)}}
    // o fogo que vai tomando o salão
    if(fogo>0){luz(W/2,HOR,330,120*fogo,'#ff5a10',.35+.3*fogo+p.v*.15);for(let k=0;k<22;k++){const x=k*26-6+sx;if(Math.abs(x-W/2)<118)continue;chama(x,HOR+6,34,(40+rnd(k)*90)*fogo*(1+p.v*.3),t,k)}}
    if(go<1.6){const k=1-go/1.6;soma(k*.35,()=>{for(let n=-3;n<=3;n++)poli([[W/2+sx,HOR-120],[W/2+sx+n*130-30,HOR+20],[W/2+sx+n*130+30,HOR+20]],'#ffc870')})}},
  neblina(t,p,e,i){const q=g.createLinearGradient(0,HOR-18,0,HOR+66);q.addColorStop(0,'rgba(120,190,170,0)');q.addColorStop(.28,`rgba(${mix(90,220,i)|0},${mix(150,130,i)|0},${mix(140,70,i)|0},${.38+p.v*.14*e})`);q.addColorStop(1,'rgba(15,42,44,0)');g.fillStyle=q;g.fillRect(-12,HOR-18,W+24,86)},

  /* bonecos: (a) braços e boca mexem */
  rostoCera(x,y,r,a,fecha){const E='#140a06';elipse(x,y,r,r*1.08,'#f2d2a6',E,0,4);elipse(x-r*.35,y-r*.45,r*.22,r*.16,'#fff2d8');
    for(const s of [-1,1]){if(fecha){linha([[x+s*r*.16,y],[x+s*r*.38,y+3],[x+s*r*.58,y]],E,3)}else{elipse(x+s*r*.38,y-1,r*.13,r*.19,E);elipse(x+s*r*.38+2,y-4,2,2,'#fff')}elipse(x+s*r*.6,y+r*.32,r*.17,r*.11,'#f08a78')}
    KIT.boca(x,y+r*.5,r*.2,a);
    // pingo de cera
    ret(x+r*.62,y-r*.3,4,r*.5,'#fff0d0');elipse(x+r*.62+2,y-r*.3+r*.5,3.5,5,'#fff0d0')},
  soldado(y,a){const E='#140a06';
    for(const s of [-1,1]){const pe=s*(a&&s>0?30:15),py=a&&s>0?-18:-6;linha([[s*11,-58+y],[pe,py]],E,19);linha([[s*11,-58+y],[pe,py]],'#e8e2d0',11);elipse(pe+s*3,py,13,8,'#1a1414',E,0,3)}
    poli([[-27,-56+y],[27,-56+y],[22,-116+y],[-22,-116+y]],'#2450a8',E,5);linha([[-22,-112+y],[24,-62+y]],'#fff',7);linha([[22,-112+y],[-24,-62+y]],'#fff',7);ret(-26,-66+y,52,10,'#d83038');elipse(0,-88+y,6,6,'#ffd76a',E,0,2);
    for(const s of [-1,1]){const m=a?[s*50,-138+y]:[s*36,-62+y];linha([[s*22,-108+y],[s*40,-100+y],m],E,17);linha([[s*22,-108+y],[s*40,-100+y],m],'#2450a8',9);elipse(m[0],m[1],8,8,'#fff',E,0,3);elipse(s*24,-114+y,11,7,'#ffd76a',E,0,3)}
    this.rostoCera(0,-140+y,26,a);
    poli([[-23,-160+y],[23,-160+y],[27,-206+y],[-27,-206+y]],'#141a34',E,5);ret(-24,-170+y,48,8,'#d83038');elipse(0,-184+y,8,10,'#ffd76a',E,0,2);elipse(0,-218+y,8,15,'#e8323c',E,a?.3:-.1,3)},
  bailarina(y,a){const E='#140a06';
    linha([[7,-70+y],[9,-6]],E,15);linha([[7,-70+y],[9,-6]],'#f2d2a6',7);elipse(10,-6,8,9,'#1fb4d8',E,0,3);
    const p=a?[[-6,-66+y],[-36,-56+y],[-14,-34+y]]:[[-7,-70+y],[-10,-38+y],[-9,-6]];linha(p,E,15);linha(p,'#f2d2a6',7);elipse(p[2][0],p[2][1],8,9,'#1fb4d8',E,0,3);
    const sa=a?12:0;poli([[-16,-86+y],[16,-86+y],[48+sa*.4,-58+y-sa],[28,-60+y],[14,-52+y],[0,-62+y],[-14,-52+y],[-28,-60+y],[-48-sa*.4,-58+y-sa]],'#8fe4f4',E,4);for(const x of [-24,-8,8,24])linha([[x*.4,-82+y],[x,-62+y]],'#fff',3);
    poli([[-13,-84+y],[13,-84+y],[17,-112+y],[-17,-112+y]],'#1fb4d8',E,4);ret(-15,-88+y,30,6,'#fff');
    for(const s of [-1,1]){const m=a?[s*20,-170+y]:[s*42,-72+y];linha([[s*14,-106+y],[s*36,-(a?130:96)+y],m],E,13);linha([[s*14,-106+y],[s*36,-(a?130:96)+y],m],'#f2d2a6',6)}
    elipse(0,-162+y,15,13,'#7a3c14',E,0,4);this.rostoCera(0,-134+y,23,a,a);
    g.beginPath();g.ellipse(0,-140+y,26,21,0,Math.PI,0);g.quadraticCurveTo(0,-148+y,-26,-140+y);g.fillStyle='#7a3c14';g.fill();g.strokeStyle=E;g.lineWidth=3;g.stroke();for(const x of [-12,0,12])elipse(x,-159+y+Math.abs(x)*.3,4,4,'#fff',E,0,1.5)},
  vigia(t,v,k,go){const E='#140a06',y=v*9,b=go<1.8||mod(Math.floor(t*M.bpm/60+k),2);
    for(const s of [-1,1]){linha([[s*12,-52+y],[s*18,-6]],E,19);linha([[s*12,-52+y],[s*18,-6]],'#20303a',11);elipse(s*22,-5,14,8,'#141010',E,0,3)}
    poli([[-34,-50+y],[34,-50+y],[24,-112+y],[-24,-112+y]],'#3a5a4a',E,5);ret(-32,-64+y,64,9,'#1a1410');elipse(0,-60+y,7,6,'#ffd76a',E,0,2);
    const m=[-46,(b?-140:-84)+y];linha([[-22,-104+y],[-44,-100+y],m],E,17);linha([[-22,-104+y],[-44,-100+y],m],'#3a5a4a',9);
    luz(m[0],m[1]+24,70,70,'#ffcf5a',.5+v*.4);ret(m[0]-13,m[1]+8,26,34,E);ret(m[0]-9,m[1]+13,18,24,'#ffe27a');ret(m[0]-1,m[1]+13,3,24,'#c87a10');
    const n=[40,(b?-92:-66)+y];linha([[22,-104+y],[42,-96+y],n],E,17);linha([[22,-104+y],[42,-96+y],n],'#3a5a4a',9);elipse(n[0],n[1],8,8,'#e8b088',E,0,3);elipse(m[0],m[1],8,8,'#e8b088',E,0,3);
    elipse(0,-134+y,24,23,'#e8b088',E,0,4);KIT.olhos(0,-138+y,9,go<1.8?6:4,'#fff',go<1.8);linha([[-18,-124+y],[0,-129+y],[18,-124+y]],'#d8d8d0',7);if(go<1.8)elipse(0,-116+y,5,6,'#5a1018',E,0,2);
    poli([[-27,-148+y],[27,-148+y],[20,-170+y],[-20,-170+y]],'#20303a',E,4);ret(-31,-150+y,62,8,E);elipse(0,-160+y,6,6,'#ffd76a')},
  candelabro(t,v,k){const E='#140a06';poli([[-34,0],[34,0],[14,-18],[-14,-18]],'#c89a34',E,5);linha([[0,-16],[0,-96]],E,16);linha([[0,-16],[0,-96]],'#e0b048',8);
    for(const s of [-1,1]){const p=[[0,-60],[s*30,-58],[s*44,-84]];linha(p,E,13);linha(p,'#e0b048',6);this.vela(s*44,-86,30,16,t,k+s,v)}this.vela(0,-100,46,18,t,k,v);elipse(0,-96,16,6,'#e0b048',E,0,3)},
  // redoma com um coração de cera derretendo
  redoma(t,v,k,go){const E='#140a06';ret(-40,-62,80,62,E);ret(-36,-58,72,54,'#c8c4b4');for(const x of [-22,0,22])ret(x-3,-52,6,44,'#9a968a');ret(-46,-74,92,14,E);ret(-42,-71,84,8,'#e8e4d4');
    const b=go<1.8?1.35:1+v*.2;luz(0,-118,60,60,'#ff5a3a',.3+v*.4);this.coracao(0,-116,22*b,'#e8323c');for(const [x,h] of [[-8,16],[6,24]]){ret(x,-104,4,h*(.6+.4*Math.abs(Math.sin(t+x))),'#e8323c')}
    g.beginPath();g.moveTo(-40,-74);g.lineTo(-40,-136);g.bezierCurveTo(-40,-186,40,-186,40,-136);g.lineTo(40,-74);g.closePath();g.fillStyle='rgba(200,240,255,.2)';g.fill();g.strokeStyle='#d8f4ff';g.lineWidth=3;g.stroke();linha([[-28,-90],[-28,-142],[-12,-162]],'#fff',4);elipse(0,-178,8,7,'#ffd76a',E,0,3)},
  cavalete(t,v,k,go){const E='#140a06';for(const [a,b] of [[-30,-42],[30,42],[0,8]]){linha([[a*.3,-150],[b||a,0]],E,11);linha([[a*.3,-150],[b||a,0]],'#7a4a22',5)}g.save();g.translate(0,-112);g.rotate(Math.sin(t*2+k)*.05+v*.07*(mod(k,2)?1:-1));this.quadro(0,0,84,104,mod(k,3),t,go);g.restore()},
  nObjetos:6,
  objeto(tp,t,v,k,lado,go){const b=go<1.8?1:mod(Math.floor(t*M.bpm/60+k),2),y=v*9-(go<1.8?Math.abs(Math.sin(go*6))*16:0);
    if(tp<2){ret(-44,-16,88,16,'#140a06');ret(-40,-13,80,10,'#c89a34');g.save();g.translate(0,-14);if(tp===0)this.soldado(y,b);else this.bailarina(y,b);g.restore()}
    else if(tp===2)this.candelabro(t,v,k);else if(tp===3)this.vigia(t,v,k,go);else if(tp===4)this.redoma(t,v,k,go);else this.cavalete(t,v,k,go)},
  // poste de latão com corda de veludo
  poste(t,v,k,lado,go){const E='#140a06',c=go<1.8?'#ffcf5a':mod(k,2)?'#e8323c':'#1fb4d8';elipse(0,-3,17,6,'#8a601c',E,0,3);linha([[0,-4],[0,-54]],E,11);linha([[0,-4],[0,-54]],'#e0b048',5);
    linha([[0,-48],[lado*13,-30],[lado*26,-28]],E,11);linha([[0,-48],[lado*13,-30],[lado*26,-28]],'#b01c2c',6);elipse(0,-59,9,9,'#f4d27a',E,0,3);luz(0,-59,30,30,c,.3+v*.5);elipse(-2,-62,3,3,'#fff')},
  // estilhaços: pingos de cera, faíscas e corações
  particula(x,y,d,vida,i,c,r){const z=(7+r*10)*vida+3;g.save();g.translate(x,y);g.rotate(d*6*(r-.5)*2+i);
    if(i%3===0){elipse(0,0,z*.6,z*.85,'#fff0cc','#140a06',0,2);poli([[-z*.45,-z*.4],[0,-z*1.5],[z*.45,-z*.4]],'#fff0cc');elipse(-z*.15,-z*.1,z*.15,z*.25,'#fff')}
    else if(i%3===1)this.coracao(0,0,z*.75,i%2?c[0]:c[2]);
    else{poli([[0,-z*1.3],[z*.5,0],[0,z*.6],[-z*.5,0]],'#ff8a1e','#140a06',2);poli([[0,-z*.5],[z*.22,0],[0,z*.3],[-z*.22,0]],'#fff3a6')}g.restore()},
  frente(t,p,e,i){const fogo=clamp((t/M.duracao-.3)*1.6);for(let k=0;k<22;k++){const x=(k%2?W-42:42)+Math.sin(t*(.6+rnd(k))+k)*36,y=H-mod(t*(26+rnd(k+4)*46)+rnd(k+8)*H,H*.82);
    g.globalAlpha=(.25+.75*fogo)*(.5+.5*Math.abs(Math.sin(t*4+k)));luz(x,y,13,13,'#ff8a20',.8);ret(x-2,y-3,4,6,k%3?'#ffd76a':'#fff3a6')}g.globalAlpha=1},
  // capa: os dois de mãos dadas, pés derretendo
  mascote(t){const E='#140a06';
    luz(0,-130,200,190,'#ff8a20',.55);for(let k=-4;k<=4;k++)chama(k*38,-4,44,70+rnd(k+9)*80-Math.abs(k)*4,t,k);
    g.save();g.translate(-62,-8);this.soldado(0,0);g.restore();g.save();g.translate(64,-8);this.bailarina(0,0);g.restore();
    linha([[-26,-70],[0,-78],[24,-80]],E,17);linha([[-26,-70],[0,-78],[24,-80]],'#f2d2a6',9);elipse(0,-78,11,10,'#f2d2a6',E,0,3);
    this.coracao(0,-232,26,'#e8323c');
    g.beginPath();g.moveTo(-132,0);g.bezierCurveTo(-138,-30,-92,-26,-72,-18);g.bezierCurveTo(-44,-34,-18,-8,4,-16);g.bezierCurveTo(30,-32,52,-12,76,-20);g.bezierCurveTo(108,-30,140,-18,132,0);g.bezierCurveTo(90,14,-90,14,-132,0);g.closePath();g.fillStyle='#f4e6c2';g.fill();g.strokeStyle=E;g.lineWidth=5;g.stroke();
    for(const [x,r] of [[-96,9],[-40,7],[20,8],[92,10]])elipse(x,-8,r,r*.45,'#fff8e4')},
  // quem aperta: pés de cera. O motor espelha o segundo, então o dedão fica sempre para o centro (esquerdo e direito)
  apertador(cor,a){const esq=cor[0]===this.cores[0][0];return sprite(230,370,115,300,()=>{const E='#2a1008',[c,esc_,cl]=cor,pele='#eec294',sombra='#c4885c',claro='#ffe2bc';
    luz(0,-100,112,175,c,a?.75:.42);
    // canela
    poli([[-36,84],[-31,-24],[35,-24],[40,84]],pele,E,5);
    // dedos: dedão do lado de dentro
    const dedos=[[33,-192,21,35],[-1,-188,13,27],[-24,-176,12,24],[-43,-161,11,21],[-58,-143,10,18]];
    dedos.forEach(([x,y,rx,ry],i)=>{const q=a?9-i:0;linha([[x*.55,-112],[x,y+q+12]],E,rx*2+9);linha([[x*.55,-112],[x,y+q+12]],pele,rx*2);
      elipse(x,y+q,rx+1,ry*.78,pele,E,0,4);ret(x-rx+3,y+q+ry*.5,rx*2-6,6,pele);
      elipse(x,y+q-ry*.3,rx*.62,ry*.38,c,E,0,2.5);elipse(x-rx*.2,y+q-ry*.42,rx*.2,ry*.14,'#fff');linha([[x-rx*.55,y+q+ry*.42],[x+rx*.55,y+q+ry*.42]],sombra,2.5)});
    // peito do pé
    g.beginPath();g.moveTo(-31,-18);g.bezierCurveTo(-42,-60,-72,-92,-68,-136);g.quadraticCurveTo(-48,-156,-22,-156);g.quadraticCurveTo(10,-176,52,-166);g.bezierCurveTo(66,-132,44,-70,35,-18);g.closePath();g.fillStyle=pele;g.fill();
    g.beginPath();g.moveTo(-31,-18);g.bezierCurveTo(-42,-60,-72,-92,-68,-136);g.strokeStyle=E;g.lineWidth=5;g.stroke();g.beginPath();g.moveTo(52,-166);g.bezierCurveTo(66,-132,44,-70,35,-18);g.stroke();
    elipse(-8,-102,22,48,claro,null,-.12);elipse(30,-140,13,20,claro,null,.25);for(const [x,y] of [[-44,-132],[-26,-140],[-6,-146]])linha([[x,y],[x*.55,y+38]],sombra,3);
    elipse(32,-22,11,13,sombra);elipse(30,-25,8,9,claro);
    // cera derretendo
    for(const [x,y,h] of [[-54,-122,30],[46,-104,44],[-20,-66,26]]){const q=h*(a?1.25:1);linha([[x,y],[x,y+q]],'#fff0d0',7);elipse(x,y+q,6,8,'#fff0d0',E,0,1.5)}
    if(esq){// perna da farda do soldado, com punho dourado
      poli([[-45,86],[-40,-52],[44,-52],[48,86]],c,E,6);ret(-43,-54,89,17,'#ffd76a');for(const y of [-54,-37]){linha([[-43,y],[46,y]],E,3.5)}for(let x=-34;x<42;x+=13)linha([[x,-50],[x+6,-41]],'#a8701c',3);
      linha([[24,-36],[29,84]],'#ffd76a',9);for(const y of [-22,2,26]){elipse(-14,y,7,7,'#ffd76a',E,0,2.5);ret(-17,y-4,3,3,'#fff')}}
    else{// fitas e saiote da bailarina
      for(const [x1,y1,x2,y2] of [[-35,-46,38,-92],[38,-46,-37,-92],[-32,-8,38,-52],[38,-8,-32,-52]]){linha([[x1,y1],[x2,y2]],E,14);linha([[x1,y1],[x2,y2]],c,8);linha([[x1,y1-2],[x2,y2-2]],cl,2)}
      for(const s of [-1,1])elipse(s*18,-20,19,10,c,E,s*.5,3);elipse(0,-18,9,9,cl,E,0,2.5);
      poli([[-66,6],[-40,-20],[-20,0],[0,-18],[20,0],[40,-20],[66,6],[54,86],[-54,86]],cl,E,5);for(const x of [-34,0,34])linha([[x*.6,84],[x,-4]],c,3)}
    if(a)for(const s of [-1,1]){luz(s*70,-60,36,32,cl,.9);for(let i=0;i<3;i++)brilho(s*(76+i*8),-40-i*30,9-i*2,cl)}},{grao:.1,vol:.3})}
};

/* ---------- padrão cheio: acervo de cera, vitrines e relógio gigantes, portal de cortina ---------- */
(()=>{const {E,cx,li,gente,olhos,boca,portal,lampadas}=KIT,C=['#e8323c','#1fb4d8','#e0a030'],OU='#e0b048',T=TEMAS.cera;
  const velas=(x,y,a,n,k)=>{for(let i=0;i<n;i++){const xx=x+(i-(n-1)/2)*20,h=22+rnd(k+i)*30;cx(xx,y,14,h,'#f4e6c2',3);luz(xx,y-h-9,24,26,'#ffa030',(a^i&1)?.85:.55);poli([[xx-5,y-h-4],[xx+(a^i&1?3:-3),y-h-22],[xx+5,y-h-4],[xx,y-h]],'#ffb01f',E,2)}};
  Object.assign(T,{atos:[['#ff9a20',.55],['#ff3020',.55],['#2a7aff',.55],['#20d890',.45]],giro:.95,
  plateia:[
    // rei de cera
    {w:110,h:135,d(a,c){poli([[-30,-4],[30,-4],[20,-62],[-20,-62]],C[c],E,4);gente(a,{p:'#f2d2a6',r:C[c],c:'#3a2a4a',g:C[c],t:'curto',k:'#e8e2d0',h:y=>{poli([[-17,-92+y],[-19,-116+y],[-8,-104+y],[0,-122+y],[8,-104+y],[19,-116+y],[17,-92+y]],'#ffd76a',E,3)},b:y=>{ret(-16,-58+y,32,7,'#fff');for(const x of [-9,0,9])ret(x,-56+y,3,3,E)}})}},
    // faraó enfaixado
    {w:110,h:130,d(a,c){gente(a,{p:'#e8dcb8',r:'#d8cca4',c:'#c8bc94',g:'#e8dcb8',t:'nada',pe:'#c8bc94',h:y=>{poli([[-30,-64+y],[-20,-100+y],[20,-100+y],[30,-64+y],[19,-70+y],[16,-90+y],[-16,-90+y],[-19,-70+y]],OU,E,3);for(const s of [-1,1])for(const q of [0,1])linha([[s*19,-86+y+q*10],[s*26,-84+y+q*10]],C[c],4)},b:y=>{for(const q of [-50,-42,-34])linha([[-16,q+y],[16,q+y-5]],'#8a7e5a',2.5)}})}},
    // cavaleiro de armadura
    {w:110,h:135,d(a,c){gente(a,{p:'#c8d4dc',r:'#8a9aa8',c:'#66747e',g:'#8a9aa8',t:'nada',pe:'#66747e',h:y=>{elipse(0,-78+y,22,22,'#aebcc8',E,0,4);ret(-15,-82+y,30,7,E);elipse(0,-104+y,7,12,C[c],E,a?.4:-.1,3)},b:y=>{poli([[-11,-56+y],[11,-56+y],[0,-32+y]],C[c],E,2)}})}},
    // corsário
    {w:110,h:130,d(a,c){gente(a,{p:'#d89a6a',r:C[(c+1)%3],c:'#2a2018',k:'#1a1010',t:'longo',h:y=>{poli([[-30,-88+y],[0,-112+y],[30,-88+y],[0,-94+y]],'#1a1416',E,3);elipse(0,-99+y,4,4,'#fff');ret(2,-80+y,13,10,E);linha([[-18,-90+y],[14,-76+y]],E,2)}})}},
    // busto num pedestal
    {w:80,h:120,fixo:1,d(a,c){cx(0,0,46,50,'#c8c4b4',3);cx(0,-50,58,10,'#e8e4d4',3);poli([[-26,-60],[26,-60],[16,-78],[-16,-78]],'#f2d2a6',E,3);elipse(0,-90,17,19,'#f2d2a6',E,0,3);elipse(0,-102,19,10,'#e8e2d0',E,0,3);olhos(0,-90,7,3,'#fff',a);boca(0,-80,4,a)}},
    // toco de velas
    {w:80,h:90,fixo:1,d(a,c){elipse(0,-3,36,7,'#f4e6c2',E,0,3);velas(0,-4,a,3,c*5)}}],
  marcos:[
    // vitrine gigante com um boneco dentro
    {w:240,h:400,luz:'#8ff0ff',d(a,c){cx(0,0,210,60,'#6a3a1a',6);cx(0,-12,170,32,'#8a5024',4);poli([[-92,-60],[92,-60],[92,-330],[-92,-330]],'rgba(150,225,240,.28)',OU,9);g.save();g.translate(0,-62);g.scale(1.06,1.06);if(c)T.bailarina(0,a);else T.soldado(0,a);g.restore();linha([[-70,-90],[-70,-270],[-40,-305]],'#fff',5);cx(0,-330,214,24,'#6a3a1a',6);poli([[-80,-354],[0,-392],[80,-354]],OU,E,5);elipse(0,-368,12,12,C[c],E,0,3)}},
    // relógio de pêndulo gigante
    {w:200,h:430,luz:'#ffcf7a',d(a,c){cx(0,0,150,40,'#3a1e10',6);cx(0,-40,110,210,'#7a4220',6);poli([[-34,-74],[34,-74],[34,-220],[-34,-220]],'#20100a',OU,6);const s=a?16:-16;li([[0,-216],[s,-112]],OU,5,4);elipse(s,-104,20,20,OU,E,0,4);cx(0,-250,160,130,'#8a4c26',6);elipse(0,-315,54,54,'#f8efd8',E,0,7);for(let i=0;i<12;i++){const q=i/12*TAU;linha([[Math.cos(q)*42,-315+Math.sin(q)*42],[Math.cos(q)*49,-315+Math.sin(q)*49]],E,3)}li([[0,-315],[a?14:-4,-348]],E,5,0);li([[0,-315],[24,-308]],E,6,0);poli([[-82,-380],[0,-424],[82,-380]],'#5a3018',E,6);elipse(0,-424,9,9,OU,E,0,3)}},
    // coluna de mármore com candelabro
    {w:190,h:430,luz:'#ff9a30',d(a,c){cx(0,0,130,34,'#c8c4b4',6);cx(0,-34,86,240,'#dcd8c8',6);for(const x of [-24,0,24])linha([[x,-48],[x,-260]],'#a8a494',7);cx(0,-274,126,28,'#e8e4d4',6);li([[0,-300],[0,-336]],OU,12,6);li([[-64,-348],[-40,-322],[40,-322],[64,-348]],OU,9,6);velas(-64,-350,a,1,c);velas(0,-340,a,1,c+3);velas(64,-350,a,1,c+7);poli([[-43,-150],[43,-130],[43,-100],[-43,-120]],C[c],E,4)}}],
  arco:{w:820,h:720,luz:'#ffcf7a',d(a){portal(590,s=>{cx(0,0,76,30,OU,5);cx(0,-30,44,540,'#dcd8c8',6);li([[s*-10,-40],[s*-10,-556]],'#a8a494',5,0);cx(0,-570,70,24,OU,5);
      poli([[s*-22,-560],[s*-100,-556],[s*-66,-470],[s*-34,-320],[s*-44,-200],[s*-22,-190]],'#9a1626',E,5);li([[s*-48,-540],[s*-36,-420],[s*-30,-300]],'#d8303c',7,0);elipse(s*-34,-316,13,10,OU,E,0,3);velas(0,-594,a,2,s+3)},
    ()=>{const p=[];for(let i=-10;i<=10;i++)p.push([i*34,-10-Math.cos(i/10*1.57)*66]);li(p,OU,26,9);for(let i=-9;i<9;i+=2){const y=-10-Math.cos((i+1)/10*1.57)*66;g.beginPath();g.moveTo((i)*34,y+14);g.quadraticCurveTo((i+1)*34,y+82,(i+2)*34,y+14);g.closePath();g.fillStyle='#9a1626';g.fill();g.strokeStyle=E;g.lineWidth=4;g.stroke()}
      lampadas(p.filter((_,i)=>i%2===0),a,['#ffcf5a','#fff0c0'],8);elipse(0,-86,48,48,OU,E,0,6);T.coracao(0,-86,a?30:26,'#e8323c')})}},
  voadores:[
    // mariposa
    {w:110,h:80,ritmo:10,d(a,c){for(const s of [-1,1]){g.save();g.scale(s*(a?.55:1),1);poli([[3,0],[26,-30],[48,-22],[38,4]],'#e8dcb8',E,3);poli([[3,4],[34,10],[26,30],[8,20]],'#c8b488',E,3);elipse(30,-16,6,6,C[c]);g.restore()}elipse(0,2,6,18,'#4a3018',E,0,2)}},
    // ingresso do museu
    {w:100,h:70,modo:'gira',d(a,c){poli([[-40,-20],[40,-20],[40,-6],[32,0],[40,6],[40,20],[-40,20],[-40,6],[-32,0],[-40,-6]],C[c],E,3.5);for(const x of [-18,16])linha([[x,-14],[x,14]],'#fff',2);elipse(0,0,8,8,'#fff3a6',E,0,2)}},
    // brasa que sobe
    {w:50,h:70,modo:'sobe',d(a,c){luz(0,0,24,32,'#ff7a10',.9);poli([[0,-26-a*5],[12,2],[0,16],[-12,2]],'#ff8a1e',E,2.5);poli([[0,-10],[6,3],[0,10],[-6,3]],'#fff3a6')}},
    // pingo de cera
    {w:40,h:60,modo:'cai',d(a,c){poli([[-9,2],[0,-24],[9,2]],'#fff0cc',E,3);elipse(0,7,11,12,'#fff0cc',E,0,3);ret(-6,-1,12,6,'#fff0cc');elipse(-3,4,3,4,'#fff')}}]})})();
