/* ================= REBANHO: um pasto lindo demais ao cair da noite; um pastor elegante, de chifres e fala mansa, guia o rebanho estrada abaixo. Nos dourados a máscara cai: os chifres pegam fogo e a lã vira brasa ================= */
TEMAS.rebanho={
  nevoa:'#12301f',nevoaMax:.74,amb:1,vinheta:.55,
  cores:[['#f0401c','#741004','#ffc09a'],['#2fc862','#0a5426','#ccffd6']],destaque:'#ffb43a',barra:'#ffa040',
  intro:['FOLLOW','THE FLAME'],unidade:'HITS',elogios:['WICKED!','BLAZING!','TEMPTING!','NO ESCAPE!','DEVILISH!'],ouroTxt:['IGNITE!','ALL MINE!','HELLBOUND!'],
  // ícones: o carneiro de chifres enrolados e a ovelha mansa
  icones:[()=>{const E='#3a0802';for(const s of [-1,1]){g.beginPath();g.moveTo(s*8,-22);g.bezierCurveTo(s*26,-44,s*50,-26,s*42,0);g.bezierCurveTo(s*36,20,s*16,12,s*22,-3);g.strokeStyle=E;g.lineWidth=17;g.lineCap='round';g.stroke();g.strokeStyle='#ffd9a0';g.lineWidth=9;g.stroke()}
      poli([[-17,-24],[17,-24],[14,10],[8,38],[-8,38],[-14,10]],'#fff4e4',E,5);for(const s of [-1,1])poli([[s*13,-10],[s*3,-3],[s*12,2]],'#f0401c',E,2.5);linha([[-6,26],[0,30],[6,26]],E,4)},
    ()=>{const E='#063016';for(const [x,y,r] of [[-24,-10,15],[24,-10,15],[-14,-28,15],[14,-28,15],[0,-34,14],[-22,8,13],[22,8,13]])elipse(x,y,r,r,'#fff',E,0,5);for(const [x,y,r] of [[-20,-10,14],[20,-10,14],[0,-24,18],[-16,6,12],[16,6,12]])elipse(x,y,r,r,'#fff');
      for(const s of [-1,1])elipse(s*30,6,12,6,'#d8f4dc',E,s*.4,4);elipse(0,12,18,26,'#1c5a34',E,0,4);for(const s of [-1,1])linha([[s*12,4],[s*8,8],[s*4,4]],'#fff',4);linha([[-6,24],[0,28],[6,24]],'#fff',3.5)}],
  texBotao:(u,v)=>{const a=Math.sin((u-.5)*26+Math.sin(v*17)*1.6)*Math.sin((v-.5)*26+Math.sin(u*15)*1.6);return a*.34+(fbm(u,v,8,8,3)-.5)*.6},
  // pista: estrada velha de pedra escura com pegadas de casco em brasa; borda: corda trançada de lã com nó
  pistaPx(u,v,x,y){const a=borda(u);
    if(a>236&&a<276){if(a<241||a>271)return [10,14,8,0];const q=(v*64+(a-256)*.022)%1,k=Math.abs(q-.5)*2,no=(v*16)%1;if(no<.07)return [255,150,50,200];if(k>.86)return [44,26,12,0];
      return pal(['#5a3a1c','#8a6434','#c09a5c','#ead0a0'],1-k*.75-Math.abs(a-256)/60+fbm(u,v,60,300,2)*.3-.1,x,y)}
    if(a>=276)return pal(['#0a140c','#12241a','#1c3626'],fbm(u,v,60,240,3),x,y);
    // pegadas de casco fendido, alternadas
    const pv=v*28,n=Math.floor(pv),px=(u-.5-(n%2?.045:-.045))*TW*1.15,py=(pv%1-.5)*TH/28,l=Math.abs(px)-9,d=Math.hypot(l/7,(py+ (Math.abs(px)*.5))/21);
    if(Math.abs(px)<22&&d<1)return d>.72?[150,38,10,120]:[255,140+60*(1-d),50,215];
    if(Math.abs(px)<27&&d<1.5)return [16,8,6,0];
    const [b,id]=pedras(u,v,8,84);if(b<.07)return fbm(u,v,5,40,2)>.56?[34,66,34,0]:[7,10,8,0];
    return pal(['#141a17','#1d2521','#28322c','#35403a','#465048'],fbm(u,v,40,200,3)*.75+(h2(id,3)-.5)*.34+(b<.15?.16:0),x,y)},
  // chão: capim escuro e viçoso com florzinhas de brasa e tufos de lã
  chaoPx(u,v,x,y){const n=fbm(u,v,18,130,4),t=h2(x>>1,y>>3),z=h2(x>>2,y>>2);
    if(z>.9945&&n>.45)return [255,130,40,210];if(z<.004)return [220,226,204,20];
    if(fbm(u,v,6,44,3)<.36)return pal(['#160e08','#24180c','#342412'],n+(t-.5)*.4,x,y);
    return pal(['#081a10','#0e2a18','#164022','#22592c','#3a7c36'],n*1.35-.3+(t-.5)*.5,x,y)},
  prepara(){this.fundo=ceuDe(['#04100e','#07201c','#0e3a2e','#2a5a34','#9a7a28','#f08a28'],.16);
    this.nv=nuvens(150,6,.46,['#0a1e1a','#1c3a2a','#6a5a24','#e0902c']);
    this.s1=serra(110,5,.5,.34,['#0c2a22','#123a2a','#1c4c30'],'#e89a30',0);this.s2=serra(66,7,.5,.3,['#07180e','#0c2616','#143a1e'],'#6a9a34',0)},

  /* peças: base em 0,0 */
  // chifres de carneiro enrolados, presos na cabeça em (0,y)
  chifres(y,k,cor='#d8b070',e='#0a0a06'){for(const s of [-1,1]){const p=()=>{g.beginPath();g.moveTo(s*10*k,y);g.bezierCurveTo(s*22*k,y-32*k,s*52*k,y-22*k,s*46*k,y+6*k);g.bezierCurveTo(s*42*k,y+26*k,s*20*k,y+20*k,s*26*k,y+4*k)};g.lineCap='round';p();g.strokeStyle=e;g.lineWidth=17*k;g.stroke();p();g.strokeStyle=cor;g.lineWidth=11*k;g.stroke();
      for(const [a,b] of [[22,-19],[34,-20],[44,-10],[47,4]])linha([[s*(a-4)*k,(y+(b-4)*k)],[s*(a+3)*k,(y+(b+5)*k)]],'rgba(60,24,6,.7)',2.2*k)}},
  // ovelha de lado; f = lã pegando fogo
  ovelha(y,a,la,cara,f,ch){const E='#0a0a06';for(const [x,d] of [[-24,a?-7:3],[-12,a?6:-3],[14,a?-6:3],[25,a?8:-3]]){linha([[x,-24+y],[x+d,-3]],E,12);linha([[x,-24+y],[x+d,-3]],cara,6);ret(x+d-5,-5,10,5,E)}
    if(f)for(let k=-2;k<=2;k++)chama(k*14,-50+y,26,34+(k&1?8:18)+a*9,a*.4+k,k);
    const b=[[-28,-36,15],[-16,-50,15],[2,-54,16],[18,-48,15],[28,-34,14],[12,-26,15],[-8,-24,15],[-24,-26,13]];for(const [x,yy,r] of b)elipse(x,yy+y,r,r,la,E,0,6);for(const [x,yy,r] of b)elipse(x,yy+y,r,r,la);elipse(0,-38+y,26,17,la);
    for(const [x,yy] of [[-18,-44],[-2,-46],[12,-38],[-10,-30],[20,-28]]){g.beginPath();g.arc(x,yy+y,6,.4,3.4);g.strokeStyle=f?'#ffe08a':'rgba(0,0,0,.28)';g.lineWidth=2.5;g.stroke()}
    g.save();g.translate(38,-52+y+(a?-5:3));elipse(-10,-6,12,5,cara,E,-.5,3);elipse(4,2,13,18,cara,E,-.25,3.5);elipse(-1,-13,12,8,la,E,0,3);elipse(5,-1,5,5.5,f?'#ffe45c':'#fff',E,0,2);elipse(6.5,-1,2.2,f?4.5:2.8,E);linha([[5,12],[12,11]],f?'#ff8a30':'#e8c8b0',2.5);if(ch)this.chifres(-9,.5);g.restore()},
  // labareda única em forma de gota, centro em x e base em y
  gota(x,y,w,h,t){for(const [q,c] of [[1.22,'#0a0a06'],[1,'#d8300c'],[.76,'#ff7a18'],[.5,'#ffc030'],[.26,'#fff6c0']]){const m=Math.sin(t*8)*w*.16*q,W2=w*q/2,b=y-(1-q)*h*.08,T_=b-h*q;g.beginPath();g.moveTo(x+m,T_);g.bezierCurveTo(x+W2*.3,T_+h*q*.3,x+W2*1.25,T_+h*q*.5,x+W2,b-h*q*.24);g.bezierCurveTo(x+W2*.8,b+h*q*.04,x-W2*.8,b+h*q*.04,x-W2,b-h*q*.24);g.bezierCurveTo(x-W2*1.1,T_+h*q*.6,x-W2*.35,T_+h*q*.55,x+m,T_);g.closePath();g.fillStyle=c;g.fill()}},
  cajado(x,y0,y1,k,fogo,t=0){const p=()=>{g.beginPath();g.moveTo(x,y0);g.lineTo(x,y1);g.bezierCurveTo(x-2*k,y1-40*k,x+44*k,y1-42*k,x+42*k,y1-8*k);g.bezierCurveTo(x+40*k,y1+10*k,x+20*k,y1+6*k,x+24*k,y1-7*k)};g.lineCap='round';p();g.strokeStyle='#0a0a06';g.lineWidth=13*k;g.stroke();p();g.strokeStyle='#9a6428';g.lineWidth=7*k;g.stroke();
    if(fogo){luz(x+24*k,y1-6*k,46*k,46*k,'#ff8a20',.8);this.gota(x+22*k,y1+4*k,26*k,42*k,t)}},
  // cabeça do pastor: rosto simpático demais, chapéu e chifres
  rosto(y,a,pele){const E='#0a0a06';this.chifres(-82+y,.72);for(const s of [-1,1])poli([[s*17,-80+y],[s*31,-88+y],[s*20,-68+y]],pele,E,3);
    poli([[-19,-92+y],[19,-92+y],[18,-70+y],[7,-54+y],[-7,-54+y],[-18,-70+y]],pele,E,3.5);for(const s of [-1,1]){poli([[s*15,-83+y],[s*4,-79+y],[s*14,-75+y]],'#ffe45c',E,2);linha([[s*17,-89+y],[s*4,-84+y]],E,3)}
    poli([[-11,-69+y],[11,-69+y],[6,-61+y-(a?-2:0)],[-6,-61+y]],'#fff',E,2);linha([[0,-69+y],[0,-62+y]],E,1);poli([[-4,-57+y],[4,-57+y],[0,-46+y]],'#14100c',E,2);
    poli([[-34,-92+y],[34,-92+y],[28,-98+y],[-28,-98+y]],'#1a1c18',E,3);poli([[-18,-97+y],[18,-97+y],[14,-118+y],[-15,-116+y]],'#1a1c18',E,3);ret(-17,-102+y,34,5,'#f0401c')},
  // pastor dançando com cajado aceso
  pastor(y,a,t,terno='#ece2c8'){const E='#0a0a06';for(const s of [-1,1]){linha([[s*8,-34+y],[s*(a?20:10),-6]],E,15);linha([[s*8,-34+y],[s*(a?20:10),-6]],terno,9);elipse(s*(a?23:13),-4,10,5,'#3a0a04',E,0,2.5)}
    linha([[14,-30+y],[34,-24+y],[a?40:36,-44+y]],E,6);poli([[a?33:29,-44+y],[a?47:43,-44+y],[a?40:36,-58+y]],'#f0401c',E,2.5);
    poli([[-20,-26+y],[20,-26+y],[18,-58+y],[-18,-58+y]],terno,E,4);poli([[-8,-58+y],[8,-58+y],[0,-36+y]],'#8a1408',E,2);for(const q of [-32,-40])elipse(0,q+y+4,2,2,'#ffc83a');
    const m=a?-92:-52;linha([[-16,-54+y],[-30,-58+y],[-36,m+y]],E,13);linha([[-16,-54+y],[-30,-58+y],[-36,m+y]],terno,7);elipse(-36,m+y,6,6,'#d84a34',E,0,2.5);
    this.cajado(38,2+y,-112+y,.8,1,t);linha([[16,-54+y],[28,-48+y],[37,-58+y]],E,13);linha([[16,-54+y],[28,-48+y],[37,-58+y]],terno,7);elipse(38,-59+y,6.5,6,'#d84a34',E,0,2.5);this.rosto(y,a,'#d84a34')},
  lobo(y,a){const E='#0a0a06',P='#59626a';for(const s of [-1,1]){linha([[s*9,-26+y],[s*(a?17:11),-5]],E,14);linha([[s*9,-26+y],[s*(a?17:11),-5]],P,8);elipse(s*(a?20:14),-4,10,6,P,E,0,3)}linha([[16,-24+y],[34,-20+y],[44,a?-40:-26]],E,15);linha([[16,-24+y],[34,-20+y],[44,a?-40:-26]],P,9);
    for(const [x,yy,r] of [[-16,-28,13],[16,-28,13],[-18,-46,13],[18,-46,13],[0,-26,14],[0,-48,16]])elipse(x,yy+y,r,r,'#ece8d4',E,0,5);elipse(0,-38+y,22,18,'#ece8d4');ret(-3,-52+y,5,26,'#a8a084');for(let k=0;k<4;k++)ret(-6,-50+k*7+y,11,2,'#6a604a');
    for(const s of [-1,1]){const m=a?-88:-34;linha([[s*18,-48+y],[s*34,m+y]],E,13);linha([[s*18,-48+y],[s*34,m+y]],P,7);for(let k=-1;k<2;k++)linha([[s*34+k*4,m+y],[s*34+k*6,m-8+y]],'#fff',2.5)}
    for(const s of [-1,1])poli([[s*7,-90+y],[s*22,-112+y],[s*24,-80+y]],P,E,3);elipse(0,-78+y,24,19,P,E,0,3.5);for(const x of [-16,-6,6,16])elipse(x,-95+y+Math.abs(x)*.3,8,7,'#ece8d4',E,0,2.5);
    poli([[-13,-74+y],[13,-74+y],[9,-(a?48:56)+y],[-9,-(a?48:56)+y]],'#8a949a',E,3);elipse(0,-72+y,6,4,E);poli([[-9,-62+y],[9,-62+y],[7,-(a?50:57)+y],[-7,-(a?50:57)+y]],'#7a1208');for(const x of [-6,0,6])poli([[x-3,-62+y],[x+3,-62+y],[x,-56+y]],'#fff');for(const s of [-1,1])poli([[s*17,-84+y],[s*5,-79+y],[s*15,-76+y]],'#ffd23a',E,2)},
  fardo(a,t){const E='#0a0a06';for(let k=-2;k<=2;k++)chama(k*17,-54,30,46+(k&1?10:26)+a*10,t+k,k);for(const [x,y] of [[-26,0],[26,0],[0,-32]]){elipse(x,y-18,27,19,'#b8862c',E,0,4);for(const r of [18,11,4]){elipse(x,y-18,r,r*.7,null,'#6a4410',0,2.5)}}luz(0,-50,70,70,'#ff7a18',.6)},
  arvore(t,v,go){const E='#0a0a06',f=go<2,b=v*3;for(const [w,c] of [[1,E],[0,'#3a2412']]){linha([[0,0],[-4,-60],[6,-112]],c,16+w*6);linha([[-2,-66],[-40,-104],[-52,-140]],c,8+w*6);linha([[4,-92],[36,-124],[56,-128]],c,8+w*6);linha([[6,-110],[-4,-158]],c,7+w*6)}
    for(const [x,y,r] of [[-50,-150,26],[-14,-176,30],[28,-158,28],[56,-138,22],[-26,-138,20]]){elipse(x,y-b,r,r*.8,f?'#e85a14':'#1c5a2c',E,0,4);elipse(x-5,y-6-b,r*.6,r*.42,f?'#ffb83a':'#2f8a3c')}
    for(const [x,y] of [[-46,-122],[40,-116],[12,-134]]){const q=Math.sin(t*2+x)*4;linha([[x,y],[x+q,y+22]],E,3);luz(x+q,y+32,26,26,'#ffb030',.6+v*.4);poli([[x+q-8,y+22],[x+q+8,y+22],[x+q+6,y+42],[x+q-6,y+42]],'#ffd070',E,3)}},
  placa(s,k){const E='#0a0a06';KIT.cx(0,0,12,112,'#6a4420',4);const d=k%2?1:-1;g.save();g.translate(0,-84);g.rotate(d*.06);poli([[-54,-20],[54,-20],[d>0?74:54,0],[54,20],[-54,20],[d<0?-74:-54,0]],'#a8763a',E,4);linha([[-46,-10],[46,-12]],'#7a5024',2);texto(s,0,-7,2,'#fff0c8');g.restore();this.chifres(-122,.42)},

  ceu(t,p,e,i,go,v){const E='#050c08',sx=-v*34,vira=go<2.6?suave(clamp(go/.25))*(1-suave(clamp((go-1.7)/.9))):0;g.drawImage(this.fundo,0,0);
    for(let k=0;k<46;k++){const x=rnd(k)*W,y=rnd(k+9)*150,q=.3+.7*Math.abs(Math.sin(t*1.5+k));g.globalAlpha=q*.8;ret(x,y,k%6?2:3,k%6?2:3,k%4?'#d8ffd8':'#ffd890')}g.globalAlpha=1;
    rola(this.nv,t*9+sx,96);
    const cx=W/2+sx*.55;luz(cx+60,HOR-40,350,170,'#ff8a24',.5+p.v*.2+vira*.3);
    rola(this.s1,sx*.5+120,HOR-106);
    // o pastor gigante atrás do morro: manto escuro, olhos acesos; nos dourados os chifres pegam fogo e ele abre os braços
    g.save();g.translate(cx+138,HOR+58-vira*12);const c='#0b1a13',r='#e8902c',ab=vira;
    luz(0,-150,190,150,'#ff6a18',.35+vira*.6+p.v*.15);
    for(const s of [-1,1]){const mx=s*(112+ab*64),my=-54-ab*104;linha([[s*52,-92],[s*(94+ab*24),-66-ab*10],[mx,my]],r,45);linha([[s*52,-92],[s*(94+ab*24),-66-ab*10],[mx,my]],c,40);poli([[s*46,-112],[s*(94+ab*24),-88-ab*8],[mx+s*8,my+30],[s*(86+ab*10),10],[s*40,10]],c)}
    poli([[-92,10],[-70,-84],[-30,-124],[30,-124],[70,-84],[92,10]],c,r,3);
    for(let k=-2;k<=2;k++)linha([[k*16,-96],[k*32,8]],'#14281c',4);poli([[-20,-120],[20,-120],[0,-66]],'#3a0c06',r,2);
    this.chifres(-168,1.35,vira>.05?'#ff9a2a':'#5a4420',E);if(vira>.05)for(const s of [-1,1])for(let k=0;k<4;k++)chama(s*(24+k*14),-182+Math.abs(k-1.5)*12,30,(34+k*7)*vira,t+k,k+s);
    poli([[-31,-184],[31,-184],[29,-144],[11,-112],[-11,-112],[-29,-144]],'#13241a',r,3);
    poli([[-58,-180],[58,-180],[46,-190],[-46,-190]],E,r,2);poli([[-29,-189],[29,-189],[23,-224],[-24,-220]],E,r,2);
    const o=.7+p.v*.3;for(const s of [-1,1]){luz(s*13,-160,24+vira*20,20+vira*14,'#ffb020',o);poli([[s*24,-168],[s*5,-160],[s*22,-153]],'#ffe45c')}
    const br=4+p.v*4+vira*10;poli([[-19,-140],[0,-135],[19,-140],[9,-138+br],[-9,-138+br]],'#ffb23a');for(let k=-2;k<=2;k++)linha([[k*6,-139],[k*6,-135+br*.7]],E,1.5);
    // cajado colossal com a chama que todos seguem
    const kx=112+ab*8,ky=-60-ab*60;g.save();g.translate(kx,0);g.scale(-1,1);this.cajado(0,20,ky-86,1.15,0);const fx=26,fy=ky-88;luz(fx,fy-16,100+vira*80,100+vira*60,'#ff9a20',.6+p.v*.3);this.gota(fx,fy+4,34+vira*18,58+p.v*14+vira*36,t);g.restore();g.restore();
    // rebanho em fila na crista do morro, andando até ele
    rola(this.s2,sx*.8+60,HOR-46);
    for(let k=0;k<11;k++){const x0=mod(k*56+t*13*(k%2?1:-1)+rnd(k)*30,W+60)-30,d=k%2?1:-1,x=x0+sx*.7,y=HOR-24+Math.sin(x*.021)*7+(k%3)*4,pu=Math.abs(Math.sin(t*M.bpm/60*Math.PI+k))*4+(go<1?Math.sin(go*Math.PI)*16:0);
      g.save();g.translate(x,y-pu);g.scale(d*.36,.36);this.ovelha(0,mod(Math.floor(t*M.bpm/60)+k,2),vira>.2?'#ffa030':k%4===1?'#2a2a2c':'#e6e4cc','#1a1410',0);g.restore()}
    // fogueirinhas do pasto
    for(let k=0;k<5;k++){const x=30+k*120+sx*.8;if(Math.abs(x-W/2)>70){luz(x,HOR-8,40,26,'#ff7a18',.6);chama(x,HOR,14,20+p.v*8,t+k,k)}}},
  neblina(t,p,e,i){const q=g.createLinearGradient(0,HOR-16,0,HOR+66);q.addColorStop(0,'rgba(255,150,50,0)');q.addColorStop(.28,`rgba(${mix(120,250,i)|0},${mix(140,120,i)|0},${mix(60,36,i)|0},${.3+p.v*.14*e})`);q.addColorStop(1,'rgba(18,48,31,0)');g.fillStyle=q;g.fillRect(-12,HOR-16,W+24,84)},
  nObjetos:6,
  objeto(tp,t,v,k,lado,go){const b=go<1.8?1:mod(Math.floor(t*M.bpm/60+k),2),y=v*8-(go<1.8?Math.abs(Math.sin(go*6))*14:0);
    if(tp===0){g.save();g.scale(lado<0?1.2:-1.2,1.2);this.pastor(y/2,b,t,k%2?'#ece2c8':'#7a1a24');g.restore()}
    else if(tp===1){g.save();g.scale(lado<0?1.55:-1.55,1.55);this.ovelha(y/3,b,'#ff8a22','#2a100a',1,1);g.restore();luz(0,-70,110,90,'#ff7a18',.35+v*.25)}
    else if(tp===2){g.save();g.scale(1.25,1.25);this.lobo(y/2,b);g.restore()}
    else if(tp===3)this.fardo(b,t);
    else if(tp===4)this.placa(['THIS WAY','EASY ROAD','NO RETURN','COME CLOSER'][mod(k>>1,4)],lado<0?1:0);
    else this.arvore(t,v,go)},
  // estaca da cerca com sininho e chama
  poste(t,v,k,lado,go){const E='#0a0a06',c=go<1.8?'#ffd050':lado<0?'#ff6a20':'#5aff86';linha([[0,0],[0,-50]],E,13);linha([[0,0],[0,-50]],'#7a5228',7);linha([[-13,-20],[13,-24]],'#a87a40',4);luz(0,-64,32,34,c,.4+v*.55);chama(0,-48,17,26+v*8,t+k,k);if(lado>0)elipse(0,-55,4,6,'#c8ffd6');
    g.save();g.translate(0,-30);g.rotate(Math.sin(t*5+k)*.25);poli([[-5,2],[5,2],[8,15],[-8,15]],'#e0a82c',E,2.5);elipse(0,17,2.5,2.5,E);g.restore()},
  // estilhaços: tufos de lã, brasas e lasquinhas de chifre
  particula(x,y,d,vida,i,c,r){const z=(7+r*10)*vida+3;g.save();g.translate(x,y);g.rotate(d*8*(r-.5)*2+i);
    if(i%3===0){for(const [a,b] of [[-.5,0],[.5,0],[0,-.5],[0,.4]])elipse(a*z,b*z,z*.6,z*.6,'#0a0a06');for(const [a,b] of [[-.5,0],[.5,0],[0,-.5],[0,.4]])elipse(a*z,b*z,z*.45,z*.45,c[2])}
    else if(i%3===1){poli([[0,-z*1.3],[z*.6,0],[z*.35,z*.8],[-z*.35,z*.8],[-z*.6,0]],'#ff6a14','#0a0a06',2);poli([[0,-z*.5],[z*.3,z*.3],[0,z*.7],[-z*.3,z*.3]],'#ffe68a')}
    else{poli([[-z,-z*.2],[z*.2,-z*.6],[z,z*.5],[0,z*.1]],c[0],'#0a0a06',2)}g.restore()},
  frente(t,p,e,i){for(let k=0;k<26;k++){const x=(k%2?W-44:44)+Math.sin(t*(.8+rnd(k))+k)*42,y=H-mod(t*(40+rnd(k+4)*60)+rnd(k+8)*H,H*.84);g.globalAlpha=.35+.5*Math.abs(Math.sin(t*4+k));const z=k%4?3:5;luz(x,y,13,13,'#ff7a18',.8);ret(x-z/2,y-z/2,z,z,k%3?'#ffc050':'#fff0b0')}g.globalAlpha=1},
  // capa: o pastor de terno, sorriso perfeito, cajado em chamas e um carneirinho no colo
  mascote(t){const E='#0a0a06',P='#d84a34',S='#8e2016',T_='#ece2c8';
    luz(0,-150,140,170,'#ff7a1c',.6);
    this.cajado(88,0,-196,1.35,0);luz(118,-206,38,44,'#ff9a20',.8);this.gota(118,-190,38,62,t);
    // terno
    poli([[-112,0],[-100,-62],[-52,-88],[52,-88],[100,-62],[112,0]],T_,E,6);poli([[-24,-90],[24,-90],[0,-20]],'#8a1408',E,4);for(const s of [-1,1]){poli([[s*24,-92],[s*52,-84],[s*30,-46],[s*4,-10]],'#cfc29c',E,4);linha([[s*66,-70],[s*60,-4]],'rgba(120,90,40,.35)',3)}
    // cabeça
    this.chifres(-190,1.75,'#e0b468');for(const s of [-1,1]){poli([[s*46,-176],[s*82,-194],[s*52,-146]],P,E,5);poli([[s*52,-172],[s*70,-182],[s*54,-156]],S)}
    poli([[-50,-206],[50,-206],[48,-150],[22,-104],[-22,-104],[-48,-150]],P,E,6);poli([[50,-206],[48,-150],[22,-104],[6,-104],[34,-152],[36,-206]],S);
    for(const s of [-1,1]){poli([[s*40,-184],[s*10,-170],[s*36,-158]],'#ffe45c',E,4);ret(s*25-2,-176,5,12,E);linha([[s*44,-200],[s*8,-184]],E,8)}poli([[-5,-168],[5,-168],[9,-150],[-9,-150]],S);
    poli([[-34,-146],[0,-138],[34,-146],[22,-122],[-22,-122]],'#fff',E,4);for(let k=-3;k<=3;k++)linha([[k*8,-141],[k*7,-124]],E,1.6);linha([[-32,-134],[32,-134]],E,1.6);brilho(19,-138,11,'#fffbe0');
    poli([[-13,-110],[13,-110],[0,-80]],'#17120e',E,3);
    // chapéu
    poli([[-86,-204],[86,-204],[70,-220],[-70,-220]],'#1c1e1a',E,5);poli([[-46,-218],[46,-218],[36,-268],[4,-258],[-38,-264]],'#1c1e1a',E,5);poli([[-46,-220],[46,-220],[44,-232],[-44,-232]],'#f0401c',E,2);
    // mão no cajado e carneirinho aceso
    linha([[70,-50],[88,-84]],E,30);linha([[70,-50],[88,-84]],T_,20);elipse(90,-92,15,14,P,E,0,4);for(let k=0;k<3;k++)linha([[80,-98+k*7],[98,-99+k*7]],S,2.5);
    g.save();g.translate(-46,4);g.scale(-1.15,1.15);this.ovelha(0,1,'#fff0d0','#2a1a14',1);g.restore()},
  // quem aperta: sapato social bicolor de verniz com a sola em brasa, barra de calça risca de giz. +x é o lado do dedão
  apertador(cor,a){return sprite(230,370,115,300,()=>{const E='#0a0a06',[c,esc_,cl]=cor,M_='#f0e4c6';luz(0,-100,112,175,c,a?.8:.4);
    // calça
    poli([[-46,84],[-37,-22],[37,-22],[50,84]],'#20241f',E,6);for(const x of [-28,-14,2,16,30])linha([[x,-18],[x*1.25,82]],'#6a705e',2);linha([[2,-20],[3,82]],E,4);poli([[-42,-6],[42,-6],[40,-26],[-40,-26]],'#2c322a',E,4);
    // sola em chamas
    if(a)for(let k=0;k<6;k++){const s=k%2?1:-1;chama(s*(48-(k>>1)*5),-60-(k>>1)*42,26,44,k,k)}
    // sapato visto de cima: curva do arco no lado de dentro e bico voltado para o dedão
    const forma=()=>{g.beginPath();g.moveTo(-33,-26);g.bezierCurveTo(-46,-70,-62,-112,-54,-152);g.bezierCurveTo(-46,-192,-14,-222,16,-228);g.bezierCurveTo(46,-226,60,-192,54,-158);g.bezierCurveTo(48,-126,24,-104,34,-26);g.quadraticCurveTo(0,-14,-33,-26);g.closePath()};
    forma();g.strokeStyle=E;g.lineWidth=21;g.stroke();forma();g.strokeStyle=a?'#ffd060':'#ff8a24';g.lineWidth=12;g.stroke();forma();g.fillStyle=M_;g.fill();g.strokeStyle=E;g.lineWidth=4;g.stroke();
    g.save();forma();g.clip();
    // biqueira em asa e contraforte na cor da pista
    g.beginPath();g.moveTo(-80,-118);g.quadraticCurveTo(-34,-134,2,-172);g.quadraticCurveTo(30,-138,76,-126);g.lineTo(80,-250);g.lineTo(-80,-250);g.closePath();g.fillStyle=c;g.fill();g.strokeStyle=E;g.lineWidth=5;g.stroke();
    poli([[-60,-66],[-30,-54],[-26,0],[-70,0]],c,E,4);poli([[60,-66],[28,-54],[26,0],[70,0]],c,E,4);
    linha([[-50,-128],[-22,-144],[2,-166],[24,-146],[52,-134]],cl,2.5);
    for(const [x,y] of [[-46,-138],[-32,-146],[-18,-157],[-6,-170],[10,-170],[21,-157],[34,-149],[46,-143]])elipse(x,y-4,3,3,esc_);
    // medalhão de chama no bico
    for(const [x,y] of [[4,-212],[-5,-202],[13,-202],[-9,-191],[17,-191],[4,-196],[-3,-183],[11,-183]])elipse(x,y,3,3,esc_);
    g.globalAlpha=.75;linha([[-42,-162],[-30,-190],[-10,-207]],'#ffffff',7);g.globalAlpha=1;g.restore();
    // boca do sapato, língua e cadarço
    poli([[-22,-124],[20,-128],[23,-62],[-23,-60]],'#d8c89e',E,3.5);for(let k=0;k<4;k++){const y=-116+k*15;linha([[-17,y],[18,y-2]],E,8);linha([[-17,y],[18,y-2]],esc_,4);for(const x of [-19,20])elipse(x,y,3.5,3.5,E)}
    poli([[0,-64],[-24,-78],[-23,-52]],esc_,E,3);poli([[0,-64],[24,-78],[23,-52]],esc_,E,3);elipse(0,-64,6,6,cl,E,0,2.5);
    elipse(0,-34,28,13,'#7a1a24',E,0,4);for(const x of [-15,-5,5,15])linha([[x,-43],[x,-25]],'#4a0c14',2.5);
    // fivela com sininho do lado de fora (-x)
    linha([[-40,-60],[-34,-50]],E,10);poli([[-49,-56],[-37,-56],[-33,-38],[-53,-38]],'#e8b030',E,3);elipse(-43,-35,3.5,3.5,E);
    if(a)for(const s of [-1,1]){luz(s*74,-70,34,34,cl,.9);for(let i=0;i<3;i++)brilho(s*(76+i*8),-44-i*34,9-i*2,cl)}},{grao:.1,vol:.28})}
};

/* ---------- padrão cheio: rebanho em festa, torre-carneiro, sino gigante e carneiro de vime, portal de cajados ---------- */
(()=>{const {E,cx,li,gente,portal}=KIT,T=TEMAS.rebanho,MAD='#7a4e22';
  Object.assign(T,{atos:[['#ff4a12',.6],['#2a9cff',.55],['#ffc83a',.5],['#ff2458',.55]],giro:1.2,
  plateia:[
    // ovelhas: branca, negra e em chamas
    {w:130,h:120,d(a,c){T.ovelha(a?-4:0,a,['#ece8d0','#34343a','#ff9428'][c],['#2a201a','#8a7a6a','#2a100a'][c],c===2,c===1)}},
    // lobo em pele de cordeiro
    {w:112,h:122,d(a,c){T.lobo(a?-4:0,a)}},
    // tentador de terno
    {w:130,h:160,d(a,c){T.pastor(a?-4:0,a,a*.5,['#ece2c8','#7a1a24','#2a4a34'][c])}},
    // peregrino encapuzado com lanterna, só os olhos aparecem
    {w:110,h:130,d(a,c){const r=['#5a4630','#2c5a40','#6a2a20'][c],y=a?-4:0;for(const s of [-1,1])elipse(s*(a?14:9),-4,10,6,'#2a1a10',E,0,3);poli([[-30,-8+y],[30,-8+y],[19,-70+y],[0,-108+y],[-19,-70+y]],r,E,4);li([[0,-52+y],[a?4:-3,-10+y]],'rgba(0,0,0,.35)',3,0);
      elipse(0,-74+y,15,18,'#0c0a08',E,0,3);for(const s of [-1,1])elipse(s*6,-75+y,3.5,a?5:3.5,'#ffd860');for(const s of [-1,1]){const m=[s*36,(a?-86:-46)+y];li([[s*16,-56+y],m],r,9);if(s>0){luz(m[0],m[1]+12,24,24,'#ffa030',.9);cx(m[0],m[1]+22,15,20,'#ffd070',3)}else elipse(m[0],m[1],6,6,'#d8a478',E,0,2.5)}}},
    // diabretes com tridente de feno
    {w:110,h:140,d(a,c){gente(a,{p:['#e0583a','#3fa860','#c83a5a'][c],r:['#2a2a26','#e8b040','#ece2c8'][c],c:'#3a2412',t:'nada',pe:'#1a0c08',h:y=>{T.chifres(-90+y,.45,'#f0d8a0');for(const s of [-1,1])poli([[s*17,-78+y],[s*30,-86+y],[s*19,-68+y]],['#e0583a','#3fa860','#c83a5a'][c],E,2.5)},
      m:(x,y,s)=>{if(s>0){li([[x,y+34],[x,y-26]],MAD,4,4);li([[x-9,y-38],[x-9,y-26],[x+9,y-26],[x+9,y-38]],'#c8ccc0',3,3);li([[x,y-26],[x,y-40]],'#c8ccc0',3,3)}}})}},
    // fardo em brasa e placa de caminho
    {w:130,h:140,fixo:1,d(a,c){T.fardo(a,a*.6+c)}},
    {w:170,h:150,fixo:1,d(a,c){T.placa(['THIS WAY','EASY ROAD','TOO LATE'][c],c)}}],
  marcos:[
    // torre-carneiro: crânio de pedra com fogo nos olhos
    {w:290,h:420,luz:'#ff7a20',d(a,c){const P=c?'#4a5a4c':'#6a5a48',S=c?'#2e3a30':'#443628';poli([[-74,0],[-52,-220],[52,-220],[74,0]],P,E,6);for(let y=-24;y>-210;y-=26)for(let x=-2;x<=2;x++)cx(x*22+((y/26|0)%2?8:-3),y,20,14,(x+y/26|0)%2?S:P,2);
      cx(0,0,56,92,'#120a06',5);luz(0,-34,60,70,'#ff7a18',.8);for(let k=-1;k<2;k++)chama(k*15,-2,28,54+a*14,a+k,k);g.save();T.chifres(-300,2.7,'#c8a468');g.restore();
      poli([[-66,-340],[-40,-372],[40,-372],[66,-340],[50,-262],[26,-198],[-26,-198],[-50,-262]],'#d8ccac',E,6);for(const s of [-1,1]){elipse(s*28,-306,19,15,'#160a04',E,s*.3,4);luz(s*28,-306,40,36,'#ff8a20',.9);elipse(s*28,-306,8+a*3,8+a*2,'#ffd050');elipse(s*9,-232,6,11,'#160a04')}li([[-18,-212],[18,-212]],'#160a04',4,0);
      for(let k=-1;k<2;k++)chama(k*24,-368,36,34+a*10,a+k,k+2)}},
    // sino colossal num cavalete
    {w:260,h:400,luz:'#ffb840',d(a,c){for(const s of [-1,1]){li([[s*108,0],[s*70,-350]],MAD,17,8);li([[s*98,-90],[s*54,-176]],MAD,9,6)}cx(0,-340,210,26,MAD,6);T.chifres(-366,1,'#d8b070');g.save();g.translate(0,-336);g.rotate(a?.16:-.16);poli([[-26,0],[26,0],[44,-0+70],[56,150],[78,184],[-78,184],[-56,150],[-44,70]],c?'#b8742a':'#d89a2c',E,7);poli([[-18,8],[-4,8],[-22,146],[-44,146]],'#ffe08a');li([[-55,150],[55,150]],'#7a4a10',5,0);
      poli([[0,62],[13,92],[8,112],[-8,112],[-13,92]],'#8a1c08',E,3);elipse(0,196,15,15,'#4a3010',E,0,5);g.restore();for(const s of [-1,1])chama(s*100,-352,22,34+a*10,a,s)}},
    // carneiro de vime gigante começando a queimar
    {w:300,h:390,luz:'#ff6a18',d(a,c){const V=c?'#a87a38':'#8a6a30',tr=(x,y,rx,ry)=>{elipse(x,y,rx,ry,V,E,0,6);g.save();g.beginPath();g.ellipse(x,y,rx-3,ry-3,0,0,TAU);g.clip();for(let k=-12;k<13;k++){linha([[x+k*17-60,y-ry],[x+k*17+60,y+ry]],'#4a3212',4);linha([[x+k*17+60,y-ry],[x+k*17-60,y+ry]],'#d0a45a',3)}g.restore()};
      for(const x of [-84,-46,46,84])li([[x,-130],[x*1.06,0]],V,18,8);for(let k=-3;k<=3;k++)chama(k*30,-222,48,60+(k&1?16:34)+a*14,a*.7+k,k);tr(0,-174,122,76);for(let k=-1;k<2;k++)chama(k*46,-136,36,56+a*12,a+k,k+4);tr(0,-268,50,62);T.chifres(-292,1.9,'#e8d0a0');for(const s of [-1,1]){elipse(s*19,-280,11,11,'#1a0a04',E,0,3);elipse(s*19,-280,5+a*2,5+a*2,'#ffc040')}li([[-15,-236],[15,-236]],'#1a0a04',6,0)}}],
  // portal: dois cajados gigantes que se encontram, crânio de carneiro no meio e sinos
  arco:{w:830,h:740,luz:'#ff8a28',d(a){portal(610,s=>{cx(0,0,90,30,'#3a4a3c',5);li([[0,-26],[0,-590]],MAD,30,10);li([[-7,-40],[-7,-570]],'#b07c3c',5,0);for(let y=-80;y>-560;y-=80){li([[-17,y],[17,y-14]],'#e8d8b0',8,5)}
      for(const [y,q] of [[-150,1],[-330,-1],[-480,1]]){elipse(q*20,y,18,8,'#2f8a3c',E,q*.4,3);elipse(q*30,y-14,9,9,'#ff6a20',E,0,3)}},
    ()=>{for(const s of [-1,1]){g.save();g.scale(s,1);const p=()=>{g.beginPath();g.moveTo(332,24);g.bezierCurveTo(330,-96,150,-110,104,-40);g.bezierCurveTo(84,0,130,30,146,-4)};g.lineCap='round';p();g.strokeStyle=E;g.lineWidth=40;g.stroke();p();g.strokeStyle=MAD;g.lineWidth=29;g.stroke();
        for(const [x,y] of [[290,-52],[222,-76]]){li([[x,y+12],[x,y+44]],'#c8a060',3,3);g.save();g.translate(x,y+44);g.rotate((a?.2:-.2));poli([[-9,0],[9,0],[17,34],[-17,34]],'#e0a82c',E,4);elipse(0,38,5,5,E);g.restore()}
        luz(146,-4,50,50,'#ff8a20',.9);chama(140,12,34,52+a*12,a,s);g.restore()}
      T.chifres(-28,1.55,'#d8b070');poli([[-38,-52],[38,-52],[30,0],[15,46],[-15,46],[-30,0]],'#e8dcbc',E,6);for(const s of [-1,1]){elipse(s*16,-22,10,9,'#1a0a04',E,0,3);luz(s*16,-22,26,26,'#ff7a18',.9);elipse(s*16,-22,5,5,'#ffd050');elipse(s*5,20,3,6,'#1a0a04')}for(let k=-1;k<2;k++)chama(k*16,-50,24,30+a*9,a+k,k)})}},
  voadores:[
    // ovelhinha alada
    {w:150,h:110,ritmo:7,d(a,c){g.save();g.translate(0,-10);KIT.asas(a,1.15,['#fff4dc','#3a3a40','#ffb040'][c],'#c8a060');g.restore();g.save();g.translate(-4,34);g.scale(.85,.85);T.ovelha(0,a,['#ece8d0','#34343a','#ff9428'][c],['#2a201a','#8a7a6a','#2a100a'][c],0);g.restore()}},
    // contrato assinado, queimando na ponta
    {w:80,h:100,modo:'cai',d(a,c){poli([[-24,-36],[24,-32],[20,34],[-26,30]],'#ecdcae',E,3.5);for(let k=0;k<5;k++)li([[-15,-24+k*9],[k===4?0:13,-22+k*9]],'#7a6238',2.5,0);li([[-14,22],[-6,16],[0,23],[8,17]],'#c02010',2.5,0);elipse(13,24,7,7,'#d82a14',E,0,2);chama(18,-28,20,24+a*6,a,c)}},
    // lanterna de papel
    {w:70,h:90,modo:'sobe',d(a,c){luz(0,0,34,40,'#ffa030',.8);poli([[-18,-26],[18,-26],[23,8],[12,26],[-12,26],[-23,8]],['#ffb84a','#ff7a3a','#a8f070'][c],E,3.5);li([[0,-24],[0,24]],'rgba(120,40,0,.4)',2,0);elipse(0,12,7,8+a*3,'#fff6c0')}},
    // sino de rebanho
    {w:80,h:80,modo:'gira',d(a,c){poli([[-11,-22],[11,-22],[22,18],[-22,18]],['#e0a82c','#b8b8a8','#c8622a'][c],E,4);li([[-7,-24],[0,-34],[7,-24]],'#8a5a20',4,4);elipse(a?6:-6,23,6,6,'#4a3010',E,0,3);li([[-8,-14],[-13,10]],'#fff0b0',4,0)}}]})})();
