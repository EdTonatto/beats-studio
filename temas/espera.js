/* ================= ESPERA: noite de discoteca em que o tempo não passa; nos momentos dourados o relógio vira globo de espelhos ================= */
TEMAS.espera={
  nevoa:'#2a1424',nevoaMax:.7,amb:1,vinheta:.5,
  cores:[['#ff2d95','#8a0a4c','#ffc4e2'],['#12d6c8','#05665f','#c4fff8']],destaque:'#7ff5ea',barra:'#ff7ac0',
  intro:['NO MORE','WAITING'],unidade:'STEPS',elogios:['GROOVY!','ON TIME!','MOVE IT!','DANCE!','TICK TOCK!'],ouroTxt:['NO WAIT!',"IT'S TIME!",'HANG UP!'],
  giro:1.1,
  // ícones: fone de telefone e despertador
  icones:[()=>{const E='#3a0420';g.save();g.rotate(-.75);const p=[[-30,6],[-20,-12],[0,-18],[20,-12],[30,6]];linha(p,E,20);linha(p,'#fff',11);
      for(const s of [-1,1]){elipse(s*30,13,15,13,'#fff',E,s*.5,5);elipse(s*30,15,7,5,'#ffc4e2')}g.restore();for(const [a,b] of [[22,-30],[34,-18]])brilho(a,b,7)},
    ()=>{const E='#03302c';for(const s of [-1,1]){linha([[s*16,20],[s*28,34]],E,11);linha([[s*16,20],[s*28,34]],'#fff',4);elipse(s*24,-26,13,11,'#fff',E,s*.6,5)}
      elipse(0,2,30,30,'#fff',E,0,6);elipse(0,2,21,21,'#c4fff8');linha([[0,2],[0,-15]],E,6);linha([[0,2],[13,8]],E,6);elipse(0,2,4,4,E)}],
  texBotao:(u,v)=>(fbm((u+1)/2,(v+1)/2,6,6,3)-.5)*.4+(Math.abs((Math.hypot(u,v)*5)%1-.5)<.09?.26:0),
  // pista: assoalho de estúdio de dança; borda: barra cromada com lâmpadas
  pistaPx(u,v,x,y){const a=borda(u);
    if(a>236&&a<276){const q=(v*88)%1,par=Math.floor(v*88)%2,b=Math.hypot((a-256)/9,(q-.5)*2.4);
      if(b<.8)return b<.34?[255,240,250,230]:(par?[255,45,149]:[18,214,200]).concat(170);
      const d=Math.abs(a-(par?244:268));if(d<4)return pal(['#5a6478','#9aa8c0','#e8f0ff'],1-d/5,x,y);
      return pal(['#10070e','#1c0c18','#2a1222'],fbm(u,v,30,80,3),x,y)}
    if(a>=276)return pal(['#0b060c','#140a12','#1e0f1a'],fbm(u,v,20,150,3),x,y);
    const col=Math.floor(u*24),s=mod(v*36+h2(col,5),36),tab=Math.floor(s),fu=(u*24)%1,fv=s-tab;
    if(fu<.05||fv<.022)return pal(['#0d0605','#170b08'],.5,x,y);
    const veio=fbm(u,v,110,26,3);
    return pal(['#22100c','#2d1610','#3a1d12','#482516','#56301c'],h2(col,tab)*.55+veio*.9-.38+(fu<.14?.08:0),x,y)},
  // chão: pista de discoteca com quadrados acesos
  chaoPx(u,v,x,y){const i=Math.floor(u*16),j=Math.floor(v*130),fu=(u*16)%1,fv=(v*130)%1;
    if(fu<.06||fv<.07)return [14,6,18,0];
    const q=h2(i+3,j+11),cs=[[255,45,149],[18,214,200],[255,150,60],[70,110,255]],c=cs[(h2(j,i+29)*4)|0],
      k=(q>.72?.72:.2)*(1-Math.hypot(fu-.5,fv-.5)*.75);
    return [c[0]*k+14,c[1]*k+8,c[2]*k+22,q>.72?120:0]},
  prepara(){this.ceuA=ceuDe(['#080a22','#171544','#3a1a52','#74234e','#c2423e','#ff8a46','#ffc468'],.1);this.ceuB=ceuDe(['#06142c','#0b2e56','#10607e','#1a9a98','#52d8b8','#c8fbe0'],.11);
    this.n1=nuvens(130,5,.5,['#2a1c50','#5a2660','#a03a5c'],.75);
    const cidade=(h,larg,min,amp,cor,topo,jan,sem)=>pintura(1080,h,3,(u,v)=>{const n=1080/larg,i=Math.floor(u*n),a=min+amp*h2(i,sem),y=1-v,fu=(u*n)%1;
      if(h2(i,sem+9)>.7&&Math.abs(fu-.5)<.04&&y<a+.14)return rgb(topo);
      if(y>a||fu<.04)return;if(a-y<.03)return rgb(topo);
      const wx=Math.floor(fu*5),wy=Math.floor(y*h/9);if(wx>0&&wx<4&&(y*h)%9>4&&h2(i*7+wx,wy+sem)>.66)return rgb(jan[(h2(wy,i+wx)*jan.length)|0]);
      return rgb(cor)});
    this.longe=cidade(150,30,.3,.62,'#2c1846','#74346a',['#ffb060','#8a5aa0'],21);this.perto=cidade(96,45,.25,.6,'#140c28','#3a2458',['#ffd890','#ff6ab0','#4ae0d0'],47)},
  // globo de espelhos: facetas que giram
  globo(x,y,r,t,a=1){const E='#0c0a1c';g.save();g.globalAlpha*=clamp(a);elipse(x,y,r,r,'#3a4a78',E,0,Math.max(2,r*.05));g.save();g.beginPath();g.arc(x,y,r-1,0,TAU);g.clip();
    const L=r>50?11:7,C=r>50?16:10,cs=['#e8f6ff','#9ab8e8','#5a74b0','#7ff5ea','#ff9ad0','#c8d8ff'];
    for(let j=0;j<L;j++){const a0=-Math.PI/2+j/L*Math.PI,y0=Math.sin(a0)*r,y1=Math.sin(a0+Math.PI/L)*r,w=Math.cos(a0+Math.PI/L/2)*r;
      for(let i=0;i<C;i++){const f=mod(i/C+t*.07,1),b0=Math.sin((f-.5)*Math.PI)*w,b1=Math.sin((Math.min(1,f+1/C)-.5)*Math.PI)*w;
        ret(x+b0+1,y+y0+1,Math.max(1,b1-b0-1),Math.max(1,y1-y0-1),cs[(h2(i+17,j+3)*cs.length)|0])}}
    luz(x-r*.35,y-r*.4,r*.9,r*.8,'#ffffff',.6);g.restore();g.restore()},
  // o relógio gigante: ponteiros andam um passinho por batida; no dourado vira globo e solta raios
  relogio(t,p,go,x,y,R){const E='#14081c',ab=go<2.4?suave(clamp(go/.22))*(1-suave((go-1.7)/.7)):0;
    if(ab>0){soma(ab*.32,()=>{for(let n=0;n<10;n++){const q=n/10*TAU+t*.5;poli([[x,y],[x+Math.cos(q-.09)*520,y+Math.sin(q-.09)*520],[x+Math.cos(q+.09)*520,y+Math.sin(q+.09)*520]],['#ff2d95','#12d6c8','#ffc468'][n%3])}})}
    luz(x,y,R*2.2,R*2,ab>.3?'#c8f8ff':'#ffa860',.3+p.v*.18);
    for(const s of [-1,1]){const bx=x+s*R*.72,by=y-R*.86,tr=Math.sin(t*46)*p.v*3*s;g.save();g.translate(bx+tr,by);g.rotate(s*.7);
      g.beginPath();g.arc(0,6,R*.3,Math.PI,0);g.closePath();g.fillStyle='#ff6aa8';g.fill();g.strokeStyle=E;g.lineWidth=5;g.stroke();elipse(0,6-R*.32,7,7,'#cfd8e8',E,0,3);linha([[-R*.17,-R*.08],[-R*.08,-R*.2]],'#ffd0e4',5);g.restore()}
    linha([[x,y-R],[x+Math.sin(t*30)*p.v*13,y-R*1.3]],E,9);elipse(x+Math.sin(t*30)*p.v*13,y-R*1.3,8,8,'#cfd8e8',E,0,3);
    elipse(x,y,R+10,R+10,'#e0487e',E,0,5);elipse(x,y,R,R,'#aab8d0',E,0,4);elipse(x,y,R-9,R-9,'#fff0d8',E,0,3);elipse(x,y+R*.12,R*.68,R*.66,'#ffe2bc');
    for(let i=0;i<12;i++){const q=i/12*TAU,l=i%3?.1:.2;linha([[x+Math.cos(q)*R*(.82-l),y+Math.sin(q)*R*(.82-l)],[x+Math.cos(q)*R*.82,y+Math.sin(q)*R*.82]],E,i%3?4:7)}
    const salto=p.n-p.v*p.v*.35,m=salto/60*TAU*3-Math.PI/2,h=-Math.PI/2-.9+salto/720*TAU;
    linha([[x,y],[x+Math.cos(h)*R*.42,y+Math.sin(h)*R*.42]],E,11);linha([[x,y],[x+Math.cos(m)*R*.66,y+Math.sin(m)*R*.66]],E,7);linha([[x,y],[x+Math.cos(m)*R*.64,y+Math.sin(m)*R*.64]],'#ff2d95',3);elipse(x,y,9,9,'#12d6c8',E,0,3);
    if(ab>0){this.globo(x,y,R+6,t*3,ab);for(let i=0;i<9;i++){const q=rnd(i+40)*TAU+go,d=R*(1.05+clamp(go)*.55*rnd(i+50));g.globalAlpha=ab;brilho(x+Math.cos(q)*d,y+Math.sin(q)*d*.8,5+rnd(i)*7,'#ffffff');g.globalAlpha=1}}},
  ceu(t,p,e,i,go,v){const sx=-v*34,cor=go<2.6?1-go/2.6:0;g.drawImage(this.ceuA,0,0);g.globalAlpha=clamp(cor);g.drawImage(this.ceuB,0,0);g.globalAlpha=1;
    for(let k=0;k<34;k++){g.globalAlpha=.3+.6*Math.abs(Math.sin(t*1.2+k*2));brilho(mod(rnd(k)*W+sx*.2,W),rnd(k+5)*130+8,2+rnd(k+9)*3,'#ffe8f4')}g.globalAlpha=1;
    rola(this.n1,t*4+sx*.5,30);
    // holofotes da boate varrendo o céu
    soma(.1+i*.08+p.v*.04,()=>{for(const [x0,f] of [[60,0],[480,2.4]]){const q=Math.sin(t*.45+f)*.55;poli([[x0+sx,HOR],[x0+sx+Math.sin(q-.07)*360,HOR-360],[x0+sx+Math.sin(q+.07)*360,HOR-360]],f?'#12d6c8':'#ff2d95')}});
    rola(this.longe,sx*.55,HOR-142);this.relogio(t,p,go,W/2+sx*.45,200,86);rola(this.perto,sx,HOR-70)},
  neblina(t,p,e,i){const q=g.createLinearGradient(0,HOR-20,0,HOR+74);q.addColorStop(0,'rgba(255,120,90,0)');q.addColorStop(.3,`rgba(${mix(190,230,i)|0},${mix(70,90,i)|0},${mix(120,150,i)|0},${.4+p.v*.15*e})`);q.addColorStop(1,'rgba(42,20,36,0)');g.fillStyle=q;g.fillRect(-12,HOR-20,W+24,94)},
  frente(t,p,e,i){soma(.5,()=>{for(let k=0;k<12;k++){const lado=k%2,x=(lado?W-36:36)+Math.sin(t*(.6+rnd(k))+k)*32,y=HOR+90+mod(t*(20+rnd(k+4)*26)+rnd(k+8)*H,H-HOR-100),c=['#ff2d95','#12d6c8','#ffc468','#7a9aff'][k%4];
      luz(x,y,20,13,c,.4+p.v*.25);elipse(x,y,3,2,'#ffffff')}})},
  // fio em espiral entre dois pontos
  fio(x0,y0,x1,y1,barriga,voltas,cor,lw=3){const p=[],dx=x1-x0,dy=y1-y0,n=voltas*8;for(let i=0;i<=n;i++){const k=i/n,q=k*voltas*TAU;
      p.push([x0+dx*k+Math.cos(q)*lw*2.2,y0+dy*k+Math.sin(k*Math.PI)*barriga+Math.sin(q)*lw*2.2])}linha(p,'#12081a',lw+4);linha(p,cor,lw)},
  // fone de telefone com o centro em 0,0
  fone(k,c){const E='#12081a',p=[[-38,8],[-24,-12],[0,-18],[24,-12],[38,8]].map(([x,y])=>[x*k,y*k]);linha(p,E,22*k);linha(p,c,13*k);for(const s of [-1,1]){elipse(s*40*k,17*k,19*k,16*k,c,E,s*.5,4);elipse(s*40*k,21*k,10*k,7*k,'#12081a')}linha([[-20*k,-17*k],[4*k,-23*k]],'#ffffff',3*k)},
  // dançarino de rua: gente com polainas
  passista(a,o,pol){const y=a?-4:0;KIT.gente(a,o);if(pol)for(const s of [-1,1]){const x0=s*8,y0=-32+y,x1=s*(a?15:9),y1=-5,L=k=>[x0+(x1-x0)*k,y0+(y1-y0)*k];
      linha([L(.42),L(.9)],KIT.E,17);linha([L(.42),L(.9)],pol,12);for(const k of [.55,.72])linha([[L(k)[0]-6,L(k)[1]],[L(k)[0]+6,L(k)[1]]],'#ffffff',2.5)}},
  // telefone vermelho tocando em cima de uma mesinha
  telefone(t,v,k){const E='#12081a',toca=v>.3,dx=toca?Math.sin(t*50)*3:0;linha([[0,0],[0,-50]],E,14);linha([[0,0],[0,-50]],'#c8d4e8',7);elipse(0,-2,34,9,'#aab8d0',E,0,3);elipse(0,-52,54,12,'#12d6c8',E,0,4);
    g.save();g.translate(dx,0);poli([[-46,-58],[46,-58],[30,-112],[-30,-112]],'#e8304a',E,5);linha([[-34,-64],[-24,-106]],'#ff9aa8',5);elipse(0,-84,22,22,'#fff0d8',E,0,3);for(let i=0;i<8;i++){const q=i/8*TAU+(toca?t*6:0);elipse(Math.cos(q)*14,-84+Math.sin(q)*14,3.6,3.6,E)}
    g.save();g.translate(0,-126-(toca?v*24:0));g.rotate(toca?Math.sin(t*30)*.16:0);this.fone(1,'#e8304a');g.restore();this.fio(-44,-70,-44,-112-(toca?v*24:0),0,6,'#ff6a80',2);g.restore();
    if(toca)for(const s of [-1,1])for(const r of [14,26]){g.beginPath();g.arc(s*46,-130,r,s>0?-.9:Math.PI-.9,s>0?.5:Math.PI+.5);g.strokeStyle='#fff';g.lineWidth=4;g.stroke()}},
  // despertador que cansou de esperar e saiu dançando
  despertador(t,v,k,go){const E='#12081a',b=Math.floor(t*M.bpm/60+k)%2?1:-1,q=v*9,c=['#ff2d95','#12d6c8','#ff8a46'][mod(k,3)];
    for(const s of [-1,1]){linha([[s*20,-50+q],[s*(28+q),-8]],E,13);linha([[s*20,-50+q],[s*(28+q),-8]],'#c8d4e8',6);elipse(s*(32+q),-7,17,9,'#fff',E,0,3)}
    g.save();g.translate(b*v*7,-98+q);g.rotate(b*.12*(go<1.8?2.2:1));
    for(const s of [-1,1]){elipse(s*34,-46,21,17,'#cfd8e8',E,s*.6,4);const m=[s*72,b===s||go<1.8?-42:18];linha([[s*44,4],[s*66,12],m],E,11);linha([[s*44,4],[s*66,12],m],'#c8d4e8',5);elipse(m[0],m[1],10,10,'#fff',E,0,3)}
    linha([[0,-52],[0,-68]],E,7);elipse(0,0,54,54,c,E,0,5);elipse(0,0,40,40,'#fff0d8',E,0,3);
    for(const s of [-1,1]){elipse(s*14,-9,7,go<1.8?3:10,E);if(go>=1.8)elipse(s*14+2,-13,2.5,2.5,'#fff')}elipse(0,14,13,4+v*8,'#7d1840',E,0,3);linha([[0,0],[0,-32]],E,4);linha([[0,0],[24,6]],E,4);g.restore()},
  // máquina de dança do fliperama, com alguém pisando nas setas
  maquina(t,v,k){const E='#12081a',b=Math.floor(t*M.bpm/60+k),cs=['#ff2d95','#12d6c8','#ff8a46','#7a9aff'];
    poli([[-58,-16],[-58,-180],[-44,-196],[44,-196],[58,-180],[58,-16]],'#2a1c5a',E,5);for(const s of [-1,1])for(let i=0;i<5;i++)elipse(s*50,-40-i*30,4.5,4.5,(i+b)%2?cs[i%4]:'#4a3a70',E,0,1.5);
    ret(-40,-176,80,84,E);ret(-36,-172,72,76,'#0a2a48');for(let i=0;i<4;i++){const x=-27+i*18,y=-172+mod(76-(t*90+i*23+k*11),68);estrela(x,y+6,9,cs[i],E,3,.5,[-Math.PI/2,Math.PI,0,Math.PI/2][i])}
    linha([[-36,-160],[36,-160]],'#ffffff',2);poli([[-66,-16],[66,-16],[76,0],[-76,0]],'#c8d4e8',E,4);for(let i=0;i<4;i++){const on=mod(b,4)===i;ret(-60+i*31,-14,26,9,on?cs[i]:'#3a2a50');if(on)luz(-47+i*31,-10,34,20,cs[i],.4+v*.5)}
    g.save();g.translate(mod(b,4)*22-33,-12);this.passista(mod(b,2),{p:['#8a5030','#f0b890','#c8804a'][mod(k,3)],r:cs[mod(k+1,4)],c:'#1a1a3a',g:cs[mod(k+1,4)],t:['black','moicano','coque'][mod(k,3)],k:'#201018'},cs[mod(k+2,4)]);g.restore()},
  caixaSom(x,y,w,h,v,c){const E='#12081a';poli([[x-w/2,y],[x+w/2,y],[x+w/2,y-h],[x-w/2,y-h]],'#2a2038',E,5);linha([[x-w/2+8,y-h+8],[x-w/2+8,y-8]],'#5a4a7a',4);
    const n=Math.max(1,Math.round(h/w));for(let i=0;i<n;i++){const cy=y-h*(i+.5)/n,r=Math.min(w,h/n)*.36*(1+v*.1);elipse(x,cy,r,r,'#0c0814',c,0,5);elipse(x,cy,r*.55,r*.55,'#463a5c',E,0,3);elipse(x,cy,r*.22,r*.22,'#cfd8e8')}},
  nObjetos:6,
  objeto(tp,t,v,k,lado,go){const E='#12081a',b=Math.floor(t*M.bpm/60+k)%2;
    if(tp===0){g.save();g.scale(1.8,1.8);const i=mod(k,3),p=['#f0b890','#8a5030','#c8804a'][i],r=['#12d6c8','#ff8a46','#f4f0ff'][i];
      this.passista(go<1.8?1:b,{p,r,g:r,c:['#3a2a78','#1a1a3a','#c2265e'][i],k:['#201018','#3a1c10','#f06030'][i],t:['coque','black','longo'][i],h:y=>{ret(-21,-92+y,42,6,['#ff2d95','#7ff5ea','#7a9aff'][i])}},['#ff2d95','#ffc468','#12d6c8'][i]);g.restore()}
    else if(tp===1)this.telefone(t,v,k);else if(tp===2)this.despertador(t,v,k,go);else if(tp===3)this.maquina(t,v,k);
    else if(tp===4){this.caixaSom(0,0,96,100,v,'#ff2d95');this.caixaSom(0,-100,80,82,v,'#12d6c8');g.save();g.translate(0,-214-v*10);g.rotate(Math.sin(t*3+k)*.2);for(const [x,c] of [[-20,'#ffc468'],[22,'#7ff5ea']]){elipse(x,6,12,9,c,E,-.4,3);linha([[x+10,4],[x+12,-32]],E,8);linha([[x+10,4],[x+12,-32]],c,3)}linha([[-8,-30],[34,-36]],E,10);g.restore()}
    else{linha([[0,0],[0,-120]],E,14);linha([[0,0],[0,-120]],'#aab8d0',7);elipse(0,-3,38,10,'#aab8d0',E,0,3);
      soma(.3+v*.25,()=>{for(let n=0;n<4;n++){const q=n*TAU/4+t*1.3+k;poli([[0,-160],[Math.cos(q-.12)*150,-160+Math.sin(q-.12)*100],[Math.cos(q+.12)*150,-160+Math.sin(q+.12)*100]],n%2?'#12d6c8':'#ff2d95')}});
      this.globo(0,-160,44,t+k,1);brilho(-18,-180,6+v*9)}},
  // metrônomos na borda, um por batida
  poste(t,v,k,lado,go){const E='#12081a',c=mod(k,2)?'#12d6c8':'#ff2d95',q=Math.cos(t*M.bpm/60*Math.PI)*.5*(mod(k,2)?1:-1);
    poli([[-18,0],[18,0],[8,-52],[-8,-52]],'#8a4a2a',E,3.5);poli([[-11,-6],[11,-6],[5,-44],[-5,-44]],'#fff0d8');g.save();g.translate(0,-8);g.rotate(q);linha([[0,0],[0,-52]],E,7);linha([[0,0],[0,-52]],'#cfd8e8',3);elipse(0,-52,8,8,c,E,0,2.5);g.restore();luz(0,-30,34,40,c,.2+v*.45);elipse(0,-8,4,4,E)},
  // estilhaços: caquinhos de espelho e engrenagens de relógio
  particula(x,y,d,vida,i,c,r){const z=(6+r*10)*vida+3;g.save();g.translate(x,y);g.rotate(d*7*(r-.5)*3+i);
    if(i%3){poli([[-z,-z*.5],[z*.5,-z],[z,z*.4],[-z*.4,z]],['#e8f6ff',c[0],c[2]][i%3===1?0:1+i%2],'#12081a',2);linha([[-z*.5,-z*.3],[z*.3,-z*.55]],'#fff',2)}
    else{estrela(0,0,z,i%2?'#cfd8e8':c[0],'#12081a',7,.68);elipse(0,0,z*.28,z*.28,'#12081a')}g.restore()},
  // capa: a dançarina que largou o telefone e foi para a pista
  mascote(t){const E='#12081a',pele='#b0704a';
    // fone arremessado, fio arrebentado
    g.save();g.translate(-150,-292);g.rotate(-.6);this.fone(1.25,'#e8304a');g.restore();this.fio(-168,-262,-96,-188,30,7,'#ff6a80',4);for(const [a,b] of [[-92,-172],[-72,-190],[-106,-160]])brilho(a,b,10,'#fff0a0');
    // pernas, polainas e tênis
    for(const s of [-1,1]){const pe=[s*(s>0?86:56),-14],j=[s*(s>0?48:44),-72];linha([[s*16,-132],j,pe],E,34);linha([[s*16,-132],j,pe],'#2c2470',24);
      linha([j,pe],E,40);linha([j,pe],'#ff2d95',30);for(const k of [.25,.45,.65,.85]){const x=j[0]+(pe[0]-j[0])*k,y=j[1]+(pe[1]-j[1])*k;linha([[x-15,y],[x+15,y+2]],'#ffc4e2',4)}
      elipse(pe[0]+s*8,pe[1]+6,28,16,'#f4f0ff',E,0,5);linha([[pe[0]-12,pe[1]+12],[pe[0]+s*28,pe[1]+12]],'#12d6c8',6)}
    // jaqueta
    poli([[-40,-118],[40,-118],[52,-206],[24,-220],[-24,-220],[-52,-206]],'#12d6c8',E,6);poli([[-16,-214],[16,-214],[6,-126],[-6,-126]],'#f4f0ff',E,3);ret(-40,-132,80,14,'#ff8a46');linha([[-40,-132],[40,-132]],E,3);linha([[-40,-118],[40,-118]],E,4);
    // braços: um aponta para o alto, o outro acabou de arremessar
    for(const [s,m,cot] of [[1,[104,-326],[82,-232]],[-1,[-108,-224],[-86,-184]]]){linha([[s*42,-200],cot,m],E,28);linha([[s*42,-200],cot,m],'#12d6c8',18);elipse(m[0],m[1],14,14,pele,E,0,4)}
    linha([[108,-336],[118,-358]],E,13);linha([[108,-336],[118,-358]],pele,6);brilho(128,-378,15,'#fff');
    // cabelo cacheado atrás, rosto, franja
    for(let i=0;i<13;i++){const q=Math.PI*.82+i/12*Math.PI*1.36;elipse(Math.cos(q)*56,-266+Math.sin(q)*52,26,26,'#2a1420',E,0,4)}
    elipse(0,-260,46,45,pele,E,0,5);for(const [x,y,r] of [[-34,-292,20],[-10,-304,22],[18,-302,21],[38,-288,17]])elipse(x,y,r,r,'#2a1420',E,0,3);
    ret(-46,-292,92,11,'#ff2d95');linha([[-46,-292],[46,-292]],E,3);linha([[-46,-281],[46,-281]],E,3);
    g.beginPath();g.arc(-18,-262,11,Math.PI+.3,TAU-.3);g.strokeStyle=E;g.lineWidth=6;g.stroke();elipse(18,-262,9,12,E);elipse(21,-267,3.5,4,'#fff');
    for(const s of [-1,1]){elipse(s*28,-244,9,6,'#e87878');elipse(s*50,-250,9,9,'#ffc468',E,0,3)}
    poli([[-16,-240],[16,-240],[8,-226],[-8,-226]],'#7d1840',E,4);linha([[-11,-237],[11,-237]],'#fff',4)},
  // quem aperta: pé de dançarina de tênis de cano alto e polaina
  apertador(cor,a){return sprite(230,370,115,300,()=>{const E='#160a18',[c,esc_,cl]=cor,q=a?7:0;
    luz(0,-112,112,172,c,a?.7:.42);
    // perna de malha
    poli([[-36,84],[-31,-52],[31,-52],[36,84]],'#2c2470',E,5);linha([[-19,-40],[-22,80]],'#5a4ab0',7);
    // polaina de tricô, franzida: um tubo só, com dobras e listras
    const lado=k=>{const y=-112+k*196;return [46+Math.sin(k*19)*4+(a?3:0)-k*5,y]},D=[],F=[];
    for(let i=0;i<=40;i++){const [w,y]=lado(i/40);D.push([w,y]);F.unshift([-w,y])}
    poli(D.concat(F),c,E,5);
    for(let i=0;i<7;i++){const k=.07+i*.14,[w,y]=lado(k);linha([[-w+5,y-3],[-w*.4,y+6],[w*.15,y+1],[w-5,y+7]],esc_,4);linha([[-w*.75,y-9],[-w*.2,y-3]],cl,4)}
    for(const k of [.2,.3]){const [w,y]=lado(k);linha([[-w+4,y],[0,y+8],[w-4,y]],'#ffffff',6)}
    for(let x=-30;x<=30;x+=15)linha([[x,-104],[x*.9,-88]],esc_,3);
    // sola e tênis visto de cima
    g.save();g.translate(0,-226+q);g.scale(1.04,.76);g.translate(0,226);
    poli([[-46,-62],[-58,-134],[-55,-190],[-32,-224],[0,-232],[32,-224],[55,-190],[58,-134],[46,-62]],'#f4f0ff',E,6);
    poli([[-40,-64],[-49,-134],[-46,-184],[-26,-210],[0,-216],[26,-210],[46,-184],[49,-134],[40,-64]],c,E,4);
    elipse(0,-196,30,21,cl,E,0,4);for(const [x,y] of [[-12,-200],[0,-204],[12,-200],[-6,-190],[6,-190]])elipse(x,y,3,3,esc_);
    poli([[-19,-172],[19,-172],[23,-76],[-23,-76]],'#f4f0ff',E,4);for(let i=0;i<5;i++){const y=-162+i*19;linha([[-23,y],[23,y+10]],E,8);linha([[23,y],[-23,y+10]],E,8);linha([[-23,y],[23,y+10]],esc_,3.5);linha([[23,y],[-23,y+10]],esc_,3.5)}
    for(const s of [-1,1]){linha([[s*5,-172],[s*26,-184],[s*14,-160]],E,8);linha([[s*5,-172],[s*26,-184],[s*14,-160]],'#f4f0ff',3.5);linha([[s*38,-170],[s*40,-84]],'#ffffff',5);estrela(s*36,-122,10,cl,E)}
    g.restore();
    if(a)for(const s of [-1,1]){luz(s*68,-172,38,34,cl,.9);for(let i=0;i<3;i++)brilho(s*(72+i*9),-190+i*30,9-i*2,cl)}},{grao:.11,vol:.3})}
};

/* ---------- padrão cheio: povo da boate, torre do relógio, máquina de dança, parede de som e portal do telefone ---------- */
(()=>{const {E,cx,li,gente,olhos,boca,portal,lampadas}=KIT,C=['#ff2d95','#12d6c8','#ff8a46'],T=TEMAS.espera;
  const pele=['#f0b890','#8a5030','#c8804a'];
  Object.assign(T,{atos:[['#ff9a30',.5],['#20e0c0',.5],['#ff3070',.55],['#3a70ff',.55]],giro:1.1,
  plateia:[
    // passista de polainas
    {w:100,h:130,d(a,c){T.passista(a,{p:pele[c],r:C[(c+1)%3],g:pele[c],c:'#2c2470',k:['#3a1c10','#201018','#e05830'][c],t:'coque',h:y=>ret(-21,-92+y,42,6,C[c])},C[c])}},
    // b-boy de agasalho e óculos
    {w:100,h:130,d(a,c){gente(a,{p:pele[(c+1)%3],r:C[c],c:C[c],k:'#201018',t:['black','moicano','curto'][c],o:'#1a1a3a',b:y=>{linha([[0,-56+y],[0,-30+y]],'#fff',3);for(const s of [-1,1])linha([[s*13,-55+y],[s*12,-30+y]],'#fff',2.5)}})}},
    // patinadora
    {w:100,h:130,d(a,c){gente(a,{p:pele[(c+2)%3],r:['#f4f0ff','#7a9aff','#ffc468'][c],s:1,c:pele[(c+2)%3],g:pele[(c+2)%3],k:['#f06030','#201018','#6a3020'][c],t:'longo',pe:C[c]});for(const s of [-1,1])for(const d of [-6,6])elipse(s*(a?18:11)+d,2,4.5,4.5,'#ffc468',E,0,2)}},
    // despertadorzinho
    {w:90,h:110,d(a,c){const y=a?-6:0;for(const s of [-1,1]){li([[s*12,-20+y],[s*(a?18:13),-4]],'#c8d4e8',4,4);elipse(s*(a?21:16),-3,8,5,'#fff',E,0,2);elipse(s*18,-70+y,11,9,'#cfd8e8',E,s*.6,3);li([[s*27,-42+y],[s*40,a?-62:-28]],'#c8d4e8',3,4)}elipse(0,-42+y,28,28,C[c],E,0,4);elipse(0,-42+y,20,20,'#fff0d8',E,0,2);olhos(0,-48+y,8,4,'#fff',a);boca(0,-33+y,6,a);li([[0,-70+y],[0,-78+y]],E,3,0)}},
    // rádio-gravador no banquinho
    {w:120,h:95,fixo:1,d(a,c){cx(0,0,70,22,'#5a4a7a');cx(0,-22,108,52,'#c8d4e8',4);for(const s of [-1,1]){elipse(s*32,-46,a?20:17,a?20:17,'#1a1028',C[c],0,4);elipse(s*32,-46,7,7,'#aab8d0')}ret(-11,-66,22,16,'#1a1028');ret(-8,-63,16,9,a?'#7ff5ea':'#ff9ad0');li([[-30,-74],[-30,-86],[30,-86],[30,-74]],'#aab8d0',4,3)}},
    // cabine telefônica
    {w:80,h:125,fixo:1,d(a,c){cx(0,0,62,108,C[c],4);ret(-23,-94,46,78,'#0c2440');for(const x of [-8,8])linha([[x,-94],[x,-16]],C[c],3);for(const y of [-42,-68])linha([[-23,y],[23,y]],C[c],3);linha([[-18,-88],[-4,-70]],'#bfe8ff',3);cx(0,-108,72,14,'#f4f0ff',3);elipse(0,-116,7,7,a?'#fff6b0':'#e8b840',E,0,2);if(a)luz(0,-116,30,30,'#fff6b0',.8)}}],
  marcos:[
    // torre do relógio
    {w:230,h:420,luz:'#ffc468',d(a,c){cx(0,0,120,260,'#8a3a52',6);for(let y=-30;y>-240;y-=54)for(const x of [-30,30]){g.beginPath();g.moveTo(x-15,y);g.lineTo(x-15,y-24);g.arc(x,y-24,15,Math.PI,0);g.lineTo(x+15,y);g.closePath();g.fillStyle=(a^((x>0)^(y%108<0)))?'#ffd890':'#2a1838';g.fill();g.strokeStyle=E;g.lineWidth=4;g.stroke()}
      cx(0,-260,160,16,'#f4e0c8',5);cx(0,-276,134,104,'#b04a62',6);elipse(0,-328,44,44,'#fff0d8',E,0,6);for(let i=0;i<12;i++){const q=i/12*TAU;elipse(Math.cos(q)*34,-328+Math.sin(q)*34,3,3,E)}linha([[0,-328],[0,-356]],E,6);linha([[0,-328],[a?22:18,a?-320:-312]],E,7);
      poli([[-84,-378],[84,-378],[0,-418]],C[c?1:0],E,6)}},
    // máquina de dança gigante
    {w:300,h:400,luz:'#12d6c8',d(a,c){const k=c?1:0;for(const s of [-1,1]){cx(s*108,-20,62,190,'#2a1c5a',5);for(const y of [-66,-150]){elipse(s*108,y,22,a?24:21,'#0c0814',C[k],0,6);elipse(s*108,y,8,8,'#cfd8e8')}}
      cx(0,-20,156,250,'#3a2878',6);cx(0,-270,190,52,C[k],6);texto('DANCE',0,-311,5,'#fff');lampadas([[-80,-272],[-40,-266],[0,-266],[40,-266],[80,-272]],a,['#ffc468','#7ff5ea','#ff9ad0'],7);
      ret(-62,-240,124,128,E);ret(-56,-234,112,116,'#0a2a48');const cs=['#ff2d95','#12d6c8','#ff8a46','#7a9aff'];for(let i=0;i<4;i++)for(let j=0;j<2;j++)estrela(-42+i*28,-206+j*52+((i+j+a)%2)*16,14,cs[i],E,3,.5,[-Math.PI/2,Math.PI,0,Math.PI/2][i]);
      poli([[-124,-20],[124,-20],[148,0],[-148,0]],'#c8d4e8',E,5);for(let i=0;i<4;i++)ret(-112+i*58,-17,48,11,(i+a)%2?cs[i]:'#4a3a70')}},
    // parede de som com globo no alto
    {w:270,h:430,luz:'#ff2d95',d(a,c){for(const [x,y,w,h] of [[-74,0,110,128],[52,0,130,128],[-36,-128,122,104],[76,-128,86,104],[8,-232,104,88]])T.caixaSom(x,y,w,h,a,C[(c+(y<-100?1:0))%3]);
      linha([[8,-320],[8,-346]],E,8);T.globo(8,-384,42,a*.35+c,1);brilho(-12,-402,a?15:8)}}],
  // portal: colunas de caixas de som e um telefone gigante com o fio enrolado
  arco:{w:820,h:760,luz:'#ff9ad0',d(a){portal(590,s=>{for(let i=0;i<5;i++)T.caixaSom(0,-i*118,104-(i%2)*14,118,a,i%2?C[1]:C[0])},
    ()=>{const p=[];for(let i=-10;i<=10;i++)p.push([i*34,-52+Math.abs(i/10)**2*44]);li(p,'#e8304a',50,12);linha(p.map(([x,y])=>[x,y-16]),'#ff9aa8',8);
      for(const s of [-1,1]){elipse(s*332,4,70,54,'#e8304a',E,s*.35,8);elipse(s*332,24,48,24,'#2a0c1c',E,s*.35,5);for(let i=-2;i<=2;i++)elipse(s*332+i*16,24+Math.abs(i)*2,4,4,'#ff9aa8')}
      for(const s of [-1,1])T.fio(s*318,48,s*150,6,a?70:52,9,'#ff6a80',5);
      cx(0,24,250,98,'#2c2470',7);cx(0,14,224,76,'#12081a',4);texto('TICK TOCK',0,-46,4,a?'#7ff5ea':'#ff9ad0');lampadas(Array.from({length:9},(_,i)=>[-104+i*26,26]),a,['#ffc468','#ff2d95','#12d6c8'],7)})}},
  voadores:[
    // fones voando com o fio solto
    {w:150,h:110,ritmo:5,d(a,c){const k=['#e8304a','#12d6c8','#ff8a46'][c];T.fio(22,6,66,a?34:-20,a?-12:12,5,'#f4f0ff',2.5);g.save();g.translate(-14,0);g.rotate(a?-.3:.15);T.fone(1,k);g.restore()}},
    // notas musicais subindo
    {w:80,h:90,modo:'sobe',d(a,c){const k=C[c];for(const x of [-20,14]){elipse(x,24,13,10,k,E,-.4,3.5);li([[x+11,22],[x+13,-22-(x>0?6:0)]],k,4,4)}li([[-7,-22],[27,-30]],k,9,4);if(a)brilho(26,6,7)}},
    // discos girando
    {w:90,h:90,modo:'gira',d(a,c){elipse(0,0,34,34,'#1a1028',E,0,4);for(const r of [26,19])elipse(0,0,r,r,null,'#5a4a7a',0,2);elipse(0,0,13,13,C[c],E,0,3);elipse(0,0,3,3,'#fff');g.beginPath();g.arc(0,0,27,a?3.6:4.1,a?4.6:5.1);g.strokeStyle='#fff';g.lineWidth=4;g.stroke()}},
    // caquinhos de espelho caindo
    {w:60,h:60,modo:'cai',d(a,c){poli([[-14,-10],[10,-15],[15,9],[-9,15]],['#e8f6ff','#7ff5ea','#ff9ad0'][c],E,3);linha([[-7,-6],[5,-9]],'#fff',3);if(a)brilho(8,-12,9)}}]})})();
