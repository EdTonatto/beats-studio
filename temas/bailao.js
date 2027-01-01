/* ================= BAILÃO: funk de verão na praia, calçadão de pedra, paredão de som, pés descalços ================= */
TEMAS.bailao={
  nevoa:'#bfeee6',nevoaMax:.62,amb:1,vinheta:.28,
  cores:[['#ff2e88','#8a0744','#ffc2dd'],['#62d41c','#2a6605','#d8ffb0']],destaque:'#5ef2ff',barra:'#ff8a2a',
  intro:['FEEL THE','SUMMER'],unidade:'STEPS',elogios:['NICE!','SO HOT!','SWING IT!','BEACH MODE!','UNSTOPPABLE!'],ouroTxt:['SUMMER!','ON FIRE!','GOLDEN!'],
  icones:[
    ()=>{for(let i=0;i<5;i++){const a=i/5*TAU-1.57;elipse(Math.cos(a)*23,Math.sin(a)*23,18,18,'#fff','#5c0430',0,3)}for(let i=0;i<5;i++){const a=i/5*TAU-1.57;elipse(Math.cos(a)*21,Math.sin(a)*21,13,13,'#fff')}elipse(0,0,14,14,'#ffc928','#5c0430',0,3);elipse(-4,-4,4,4,'#fff3a6')},
    // sola de pé
    ()=>{const E='#17400a';elipse(0,13,21,27,'#fff',E,0,4);elipse(-9,13,8,13,'#d8ffb0');[[17,-26,10],[2,-31,7.5],[-11,-29,7],[-22,-23,6.5],[-29,-13,6]].forEach(([x,y,r])=>elipse(x,y,r,r*1.1,'#fff',E,0,3))}],
  texBotao:(u,v)=>(fbm(u,v,3,22,3)-.5)*.8+(((u*6+Math.sin(v*TAU*3)*.6)%1+1)%1<.14?-.5:0),
  pistaPx(u,v,x,y){const a=borda(u);
    if(a>234&&a<276){if(a<239||a>271)return rgb('#3a1830');const q=((v*64)%1+1)%1,f=q<.5;return pal(f?['#c23a54','#e8546a','#ff7a88']:['#c8bfb0','#e4dccd','#fff6e8'],h2(x/5|0,y/5|0)*.7+(a-239)/90,x,y)}
    if(a>=276)return pal(['#b98a52','#d3a868','#e6c284'],fbm(u,v,20,150,3),x,y);
    // calçadão de pedra portuguesa em ondas
    const cx_=x/7|0,cy=y/7|0,j=x%7===0||y%7===0,h=h2(cx_,cy),onda=mod((cx_*7+Math.sin(cy*7/512*TAU*2)*34)/74,2)<1;
    if(j)return rgb(onda?'#131a30':'#2c3d58');
    return pal(onda?['#1b2440','#222d4c','#2a3758']:['#46607e','#516d8c','#5f7d9a'],h*.9+(fbm(u,v,5,300,2)-.5)*.5,x,y)},
  chaoPx(u,v,x,y){const d=fbm(u,v,6,44,3),n=fbm(u,v,60,320,2),r=Math.sin((u*26+d*5)*TAU),h=h2(x,y);
    if(h>.996)return rgb('#fffdf0');if(h<.004)return rgb('#a8763c');return pal(['#c79455','#ddae68','#eec780','#f9dc9c','#fff0c4'],.52+(d-.5)*1.4+r*.09+(n-.5)*.5,x,y)},
  chaoCor(rep){for(let i=0;i<54;i++)rep(i*TH/54+rnd(i)*30,()=>{const x=26+rnd(i+2)*460,k=i%6;
    if(k===0){const c=['#ff2e88','#12b6c8','#ff8a2a'][i%3];ret(x-32,-20,64,90,'#7a4a20');for(let s=0;s<6;s++)ret(x-29,-17+s*14,58,14,s%2?'#fff4e0':c)}
    else if(k===1){elipse(x,0,9,16,'#3a2a30',null,.2);elipse(x,2,6,11,'#c28a50');for(let t=0;t<4;t++)elipse(x-7+t*5,-19+t,3,3,'#c28a50')}
    else if(k===3){elipse(x+4,18,8,13,'#c28a50',null,-.15);for(let t=0;t<4;t++)elipse(x-3+t*5,1+t,2.6,2.6,'#c28a50')}
    else if(k===2)estrela(x,0,12,'#ff6a4a','#8f2a10');else if(k===4){elipse(x,0,11,8,'#ffd9e8','#b0587a',0,2);for(let t=-2;t<3;t++)linha([[x,6],[x+t*4,-6]],'#e090b0',1)}
    else elipse(x,0,7,6,'#8a6a4a','#5a4028',0,2)})},
  prepara(){this.ceuA=ceuDe(['#0a6fd0','#1496e0','#30bfe4','#70e0d8','#b8f4dc','#fff2c4'],.05);this.ceuB=ceuDe(['#241a72','#5a2a9a','#c02e86','#ff5a5a','#ff9a40','#ffd870'],.07);
    this.n1=nuvens(140,4,.45,['#a6dcea','#dcf4f4','#ffffff','#ffffff']);this.n2=nuvens(86,8,.47,['#f0b4b0','#ffdcc8','#fff6ea','#ffffff']);
    // morro de casinhas coloridas
    this.vila=pintura(1080,130,2,(u,v,i,j)=>{const x=u*1080,y=(1-v)*130;let a=0;for(const [c,w,h] of [[70,120,88],[250,90,48],[860,140,96],[1030,100,62]]){let d=Math.abs(x-c);d=Math.min(d,1080-d);a=Math.max(a,h*Math.max(0,1-(d/w)**2))}
      if(a<8||y>a)return;const gx=x/17|0,gy=y/15|0,lx=x%17,ly=y%15,q=h2(gx,gy);
      if(y>a-9||q<.3)return pal(['#14604a','#1f8458','#3aa868','#6cc878'],fbm(u,v,60,9,3)+(y/a-.5)*.4,i,j);
      if(ly>11)return rgb('#b84a34');if(lx>5&&lx<11&&ly>2&&ly<8)return rgb('#2a2440');return rgb(['#ff8a6a','#ffd45a','#5ac8e8','#ff7ab0','#f4f0e0','#9ade6a'][(q*37|0)%6])});
    this.mar=pintura(1080,56,2,(u,v,i,j)=>pal(['#05607e','#078a9c','#12b4b4','#48d8c4','#b4f6e0'],v*.82+(fbm(u,v,24,9,3)-.5)*.75+.08,i,j));},
  ceu(t,p,e,i,go,v){g.drawImage(this.ceuA,0,0);g.globalAlpha=i*.9;g.drawImage(this.ceuB,0,0);g.globalAlpha=1;
    const sx=-v*34,x=138+sx*.4,y=HOR-130+i*36,r=46+p.v*4*e;luz(x,y,220,220,'#fff0a0',.55+p.v*.3*e);
    for(let k=0;k<12;k++){const a=k/12*TAU+t*.35,q=r+18+(k%2)*12+p.v*10;poli([[x+Math.cos(a-.13)*(r+5),y+Math.sin(a-.13)*(r+5)],[x+Math.cos(a)*q,y+Math.sin(a)*q],[x+Math.cos(a+.13)*(r+5),y+Math.sin(a+.13)*(r+5)]],'#ffb428','#a85a00',2)}
    elipse(x,y,r,r,'#ffd83a','#a85a00',0,3);elipse(x-6,y-7,r*.7,r*.7,'#ffea80');
    for(const s of [-1,1]){elipse(x+s*17,y-7,15,11,'#1c1030','#000',0,2);linha([[x+s*22,y-12],[x+s*13,y-12]],'#5ef2ff',3)}linha([[x-4,y-8],[x+4,y-8]],'#1c1030',4);
    g.beginPath();g.arc(x,y+9,16+p.v*3,.15,Math.PI-.15);g.closePath();g.fillStyle='#8a1a30';g.fill();
    g.globalAlpha=.95;rola(this.n1,t*6+sx*.6,14);rola(this.n2,t*11+sx,124);g.globalAlpha=1;rola(this.vila,sx,HOR-164);
    rola(this.mar,Math.sin(t*.5)*14+sx*1.2,HOR-42);for(let k=0;k<44;k++){const q=rnd(k+2),b=Math.sin(t*3+k*2);if(b>0)ret(mod(rnd(k)*W+t*8*(1+q),W),HOR-40+q*40,(6+q*20)*b,2,'#e4fff6')}
    // jet ski que salta
    const f=mod(t/5.6,1),jx=mix(-70,W+70,f),jy=HOR-22-Math.max(0,Math.sin(f*Math.PI*5))*26;
    for(let k=1;k<9;k++){g.globalAlpha=1-k/9;elipse(jx-22-k*9,HOR-18+Math.sin(k*3+t*20)*3,6,3,'#fff')}g.globalAlpha=1;
    poli([[jx-26,jy],[jx+14,jy-2],[jx+32,jy+4],[jx+16,jy+12],[jx-22,jy+11]],'#ff2e88','#1c1030',2);linha([[jx-20,jy+5],[jx+22,jy+5]],'#fff',2);poli([[jx-10,jy],[jx-6,jy-18],[jx+6,jy-16],[jx+2,jy]],'#ffd23a','#1c1030',2);elipse(jx+1,jy-24,7,7,'#a8683c','#1c1030',0,2);linha([[jx+3,jy-14],[jx+15,jy-6]],'#a8683c',4);
    if(go<1.2)for(let k=0;k<5;k++){const q=clamp(go/1.2*1.3-k*.06),fx=[250,90,330,440,500][k],fy=70+rnd(k+Math.floor(t/9))*100;if(q<=0||q>=1)continue;for(let m=0;m<18;m++){const a=m/18*TAU,d=(1-(1-q)**2)*66;g.globalAlpha=1-q;ret(fx+Math.cos(a)*d-2,fy+Math.sin(a)*d+q*q*18-2,5,5,['#ff2e88','#fff','#5ef2ff','#ffd23a'][(m+k)%4])}g.globalAlpha=1}},
  neblina(t,p,e,i){const q=g.createLinearGradient(0,HOR-12,0,HOR+56);q.addColorStop(0,'rgba(220,255,244,0)');q.addColorStop(.25,'rgba(230,255,240,.65)');q.addColorStop(1,'rgba(255,238,190,0)');g.fillStyle=q;g.fillRect(-12,HOR-12,W+24,68)},
  // caixa de som
  caixa(x,y,w,h,v,cor){ret(x-w/2-3,y-h-3,w+6,h+6,'#120a1c');ret(x-w/2,y-h,w,h,'#2a2238');ret(x-w/2,y-h,w,4,'#6a5a88');for(const [q,r] of [[.72,.2],[.3,.3]]){const R=Math.min(w,h)*r+v*3;elipse(x,y-h*q,R+4,R+4,cor,'#120a1c',0,2);elipse(x,y-h*q,R,R,'#15101f');elipse(x,y-h*q,R*.45,R*.45,'#c8c0d8','#120a1c',0,2)}},
  // dançando o bate coxa: joelhos abrem e batem, pés no chão, descalços
  dancante(t,v,k,mulher){const E='#1c1030',pele=['#a8683c','#d89a68','#7a4628','#eeb488'][mod(k,4)],b=Math.floor(t*M.bpm/30+k)%2,q=v*7,r=['#ff2e88','#62d41c','#12b6c8','#ff8a2a'][mod(k>>1,4)],c=['#ffd23a','#ff5a4a','#5a3ad0','#fff4e0'][mod(k,4)];
    for(const s of [-1,1]){const jx=s*(b?5:21);membro([[s*11,-58+q],[jx,-31+q*.5],[s*17,-5]],pele,11);elipse(s*20,-4,11,5,pele,E,0,2.5);for(let n=0;n<3;n++)ret(s*(24+n*3)-1,-4,2,2,'#ff2e88')}
    if(b){for(const s of [-1,1])linha([[s*14,-34],[s*24,-38]],'#fff',3)}
    if(mulher){poli([[-16,-76+q],[16,-76+q],[27,-46+q],[12,-50+q],[0,-43+q],[-12,-50+q],[-27,-46+q]],c,E,3);poli([[-14,-108+q],[14,-108+q],[13,-92+q],[-13,-92+q]],r,E,3);poli([[-11,-92+q],[11,-92+q],[14,-75+q],[-14,-75+q]],pele,E,2)}
    else{poli([[-18,-72+q],[18,-72+q],[21,-46+q],[5,-48+q],[0,-56+q],[-5,-48+q],[-21,-46+q]],c,E,3);poli([[-20,-112+q],[20,-112+q],[17,-72+q],[-17,-72+q]],r,E,3);for(let n=0;n<3;n++)elipse(-9+n*9,-92+q,3,3,'#fff')}
    for(const s of [-1,1]){const alto=(s>0)===!!b,m=alto?[s*38,-146+q]:[s*36,-70+q];membro([[s*15,-104+q],[s*31,alto?-114+q:-92+q],m],pele,8);elipse(m[0],m[1],5.5,5.5,pele,E,0,2)}
    if(mulher){poli([[-19,-130+q],[19,-130+q],[25,-92+q],[13,-100+q],[-13,-100+q],[-25,-92+q]],'#241016',E,3)}
    elipse(0,-127+q,16,17,pele,E,0,3);
    if(mulher){poli([[-18,-128+q],[-13,-145+q],[3,-148+q],[17,-139+q],[18,-128+q],[4,-139+q]],'#241016',E,3);for(let n=0;n<5;n++){const a=n/5*TAU;elipse(13+Math.cos(a)*5,-141+q+Math.sin(a)*5,4,4,c,E,0,1)}elipse(13,-141+q,3,3,'#ffd23a')}
    else{poli([[-17,-133+q],[-13,-146+q],[13,-146+q],[17,-133+q]],'#241016',E,3);ret(-17,-137+q,34,5,r)}
    for(const s of [-1,1])elipse(s*7,-127+q,2.6,3,E);linha([[-6,-119+q],[0,-116+q],[6,-119+q]],'#fff',3)},
  capivara(t,v,k){const E='#2a1408',b=Math.floor(t*(M.bpm/30)+k)%2,q=v*8,P='#b9783f',S='#d89c5c';
    for(const s of [-1,1]){membro([[s*18,-44+q],[s*(b?9:30),-24],[s*23,-6]],P,17);elipse(s*27,-5,16,8,'#8a5428',E,0,3)}
    elipse(0,-72+q,42,46,P,E,0,4);elipse(0,-62+q,27,30,S);
    poli([[-38,-66+q],[-20,-50+q],[0,-46+q],[20,-50+q],[38,-66+q],[34,-36+q],[14,-40+q],[0,-28+q],[-14,-40+q],[-34,-36+q]],'#62d41c',E,3);
    for(let n=-4;n<=4;n++)elipse(n*7,-104+q+Math.abs(n)*-1.6+12,5,5,n%2?'#ff2e88':'#ffd23a',E,0,1.5);
    for(const s of [-1,1]){const alto=(s>0)===!!b,m=alto?[s*58,-122+q]:[s*55,-66+q];membro([[s*34,-82+q],m],P,13);elipse(m[0],m[1],9,9,'#8a5428',E,0,2.5)}
    for(const s of [-1,1]){elipse(s*28,-164+q,10,12,P,E,s*.3,3.5);elipse(s*28,-163+q,5,6,'#7a4020')}
    poli([[-34,-154+q],[-22,-167+q],[22,-167+q],[34,-154+q],[34,-116+q],[22,-100+q],[-22,-100+q],[-34,-116+q]],P,E,4);
    elipse(0,-116+q,26,16,S,E,0,2.5);for(const s of [-1,1]){elipse(s*9,-123+q,4,3,E);ret(s*17-13,-150+q,26,15,E);ret(s*17-10,-148+q,20,10,'#ff2e88');ret(s*17-8,-147+q,7,3,'#fff')}ret(-5,-147+q,10,4,E);
    g.beginPath();g.arc(0,-111+q,11,.1,Math.PI-.1);g.closePath();g.fillStyle='#6a1828';g.fill();elipse(0,-103+q,6,3,'#ff8a9a')},
  mascote(t){this.capivara(t,.6,1)},
  nObjetos:6,
  objeto(tp,t,v,k,lado){const E='#1c1030';
    if(tp===0){const c=['#ff2e88','#12b6c8','#ff8a2a'][mod(k,3)];linha([[0,0],[8,-140]],E,10);linha([[0,0],[8,-140]],'#f4ead0',5);g.beginPath();g.moveTo(-68,-126);g.quadraticCurveTo(10,-230-v*8,88,-120);g.quadraticCurveTo(10,-146,-68,-126);g.closePath();g.fillStyle=c;g.fill();g.strokeStyle=E;g.lineWidth=4;g.stroke();
      poli([[-26,-138],[9,-174],[50,-136]],'#fff4e0',E,2);elipse(9,-176-v*4,6,6,'#ffd23a',E,0,2);ret(-66,-28,56,28,E);ret(-63,-25,50,22,'#12b6c8');ret(-66,-34,56,8,'#fff');for(let n=0;n<3;n++){ret(-56+n*15,-46,8,14,['#ff5a4a','#62d41c','#ffd23a'][n])}}
    else if(tp===1){this.caixa(0,0,74,62,v,'#ff2e88');this.caixa(0,-66,74,58,v,'#5ef2ff');this.caixa(0,-128,56,44,v,'#62d41c');for(let n=0;n<3;n++){const f=mod(t*.7+n/3,1),x=Math.sin(f*6+n)*22+n*10-10,y=-180-f*60;g.globalAlpha=1-f;elipse(x,y,7,5,'#fff',E,0,2);linha([[x+6,y],[x+6,y-19],[x+15,y-14]],'#fff',3);g.globalAlpha=1}}
    else if(tp===2)this.dancante(t,v,k,true);else if(tp===3)this.dancante(t,v,k+1,false);else if(tp===4)this.capivara(t,v,k);
    else{for(const s of [-1,1]){elipse(s*30,-12,13,13,'#2a2238',E,0,3);elipse(s*30,-12,4,4,'#c8c0d8')}ret(-48,-76,96,56,E);ret(-45,-73,90,50,'#fff4e0');for(let n=0;n<5;n++)ret(-45+n*18,-73,9,50,'#5ac8e8');ret(-36,-60,72,24,E);texto('ACAI',0,-57,3,'#ff7ac0');
      linha([[-34,-76],[-34,-130]],E,6);linha([[34,-76],[34,-130]],E,6);poli([[-62,-124],[0,-164-v*5],[62,-124]],'#8a2a9a',E,4);poli([[-22,-130],[0,-164-v*5],[22,-130]],'#62d41c',E,2);for(let n=-2;n<3;n++)elipse(n*24,-122,11,8,n%2?'#62d41c':'#8a2a9a',E,0,2)}},
  poste(t,v,k,lado){const c=['#ff2e88','#5ef2ff','#62d41c','#ff8a2a'][mod(k,4)];linha([[0,0],[0,-52]],'#1c1030',9);linha([[0,0],[0,-52]],'#f0d090',5);luz(0,-62,26+v*18,26+v*18,c,.35+v*.5);elipse(0,-62,11+v*3,13+v*3,c,'#1c1030',0,3);ret(-8,-52,16,5,'#1c1030');elipse(-4,-67,3,4,'#fff')},
  particula(x,y,d,vida,i,c,r){const z=(6+r*9)*vida+3;if(i%4===1){elipse(x,y,z*.65,z*.95,'#5ef2ff','#056a80',0,2);ret(x-z*.25,y-z*.5,3,4,'#fff')}else if(i%4===2){for(let k=0;k<5;k++)elipse(x+Math.cos(k*1.256+d*6)*z*.62,y+Math.sin(k*1.256+d*6)*z*.62,z*.46,z*.46,k%2?c[2]:'#fff');elipse(x,y,z*.35,z*.35,'#ffd23a')}else{ret(x-z*.35,y-z*.35,z*.7,z*.7,'#c8945a');ret(x-z*.35,y-z*.35,z*.7,z*.22,'#fff0c4')}},
  frente(t,p,e,i){for(let k=0;k<14;k++){const f=mod(t*(.06+rnd(k)*.06)+rnd(k+9),1),x=mod(rnd(k+2)*W-f*120+Math.sin(t*1.3+k)*26,W),y=f*H;g.save();g.translate(x,y);g.rotate(t*1.6+k);g.globalAlpha=Math.sin(f*3.14)*.8;const c=['#ff2e88','#fff','#5ef2ff','#62d41c'][k%4];if(k%3){ret(-5,-3,10,6,c)}else{for(let n=0;n<5;n++)elipse(Math.cos(n*1.256)*5,Math.sin(n*1.256)*5,4,4,c);elipse(0,0,2.5,2.5,'#ffd23a')}g.restore()}},
  // pé feminino esquerdo descalço, visto de cima (dedão do lado de dentro, +x)
  apertador(cor,a){return sprite(230,370,115,300,()=>{const E='#5a2a1c',P='#dc9b72',L='#f4c29c',Q='#b9714e',c=cor[0];
    const corpo=()=>{g.beginPath();g.moveTo(-43,-172);
      g.bezierCurveTo(-49,-146,-40,-112,-30,-82);g.bezierCurveTo(-23,-58,-19,-36,-20,-16);
      g.bezierCurveTo(-21,8,-34,42,-33,86);g.lineTo(29,86);
      g.bezierCurveTo(32,42,22,10,21,-14);g.bezierCurveTo(27,-28,21,-40,18,-60);
      g.bezierCurveTo(12,-96,23,-128,38,-148);g.bezierCurveTo(46,-161,46,-176,41,-186);
      g.bezierCurveTo(16,-182,-16,-178,-43,-172);g.closePath()};
    // dedos: x da base, y da base, x da ponta, y da ponta, grossura
    const D=[[26,-174,23,-215,25],[3,-178,4,-216,15.5],[-13,-175,-13,-208,14],[-27,-170,-29,-197,13],[-39,-164,-43,-184,12]];
    const dy=i=>a?(i?4:6):0;
    const dedo=([x0,y0,x1,y1,w],i,cr,extra)=>linha([[x0,y0+dy(i)],[(x0+x1)/2,(y0+y1)/2+dy(i)],[x1,y1+dy(i)]],cr,w+extra);
    g.lineCap='round';g.lineJoin='round';
    D.forEach((d,i)=>{dedo(d,i,E,6);elipse(d[2],d[3]+dy(i),d[4]/2+3,d[4]/2+3,E)});
    corpo();g.lineWidth=7;g.strokeStyle=E;g.stroke();
    corpo();g.fillStyle=P;g.fill();
    D.forEach((d,i)=>{dedo(d,i,P,0);elipse(d[2],d[3]+dy(i),d[4]/2,d[4]/2,P);linha([[d[0]-d[4]*.15,d[1]+dy(i)],[d[2]-d[4]*.15,d[3]+dy(i)]],L,d[4]*.42)});
    g.save();corpo();g.clip();
      g.globalAlpha=.8;elipse(-10,-122,20,62,L,null,.1);elipse(-6,34,13,60,L);g.globalAlpha=.6;elipse(32,-84,12,44,Q,null,-.12);elipse(34,44,13,60,Q);g.globalAlpha=.35;elipse(-40,-104,7,52,Q,null,-.3);
      g.globalAlpha=.9;elipse(-17,-22,5,8,L);elipse(17,-29,5,7,L);g.globalAlpha=.45;linha([[-12,-64],[-6,-128],[-2,-160]],L,5);g.globalAlpha=1;
    g.restore();
    // unhas amendoadas com brilho
    D.forEach(([x0,y0,x1,y1,w],i)=>{const rx=w*.34,ry=i?w*.52:w*.6,x=x1,y=y1+dy(i)+1,rot=Math.atan2(x1-x0,y0-y1);
      elipse(x,y,rx+1.5,ry+1.5,cor[1],null,rot);elipse(x,y,rx,ry,c,null,rot);elipse(x-rx*.38,y-ry*.18,rx*.22,ry*.55,'#fff',null,rot);elipse(x+rx*.25,y+ry*.5,rx*.18,ry*.14,cor[2],null,rot)});
    brilho(23,-214+dy(0),7,'#fff');
    // anel fino no segundo dedo
    linha([[-4,-189+dy(1)],[4,-187+dy(1)],[11,-189+dy(1)]],'#8a5a00',4);linha([[-4,-189+dy(1)],[4,-187+dy(1)],[11,-189+dy(1)]],'#ffe27a',2);
    // corrente dourada do tornozelo até o segundo dedo, com flor
    const fio=p=>{linha(p,'#8a5a00',3.5);linha(p,'#ffe27a',1.8)};fio([[4,-187+dy(1)],[0,-130],[-1,-6]]);
    for(let n=0;n<5;n++){const q=n/5*TAU-1.57;elipse(Math.cos(q)*8,-116+Math.sin(q)*8,6.5,6.5,'#fff',E,0,1.2)}elipse(0,-116,4.5,4.5,'#ffd23a',E,0,1);
    // tornozeleira dupla com pingentes
    for(const [y0,k] of [[-12,0],[-2,1]]){const y=x=>y0+10*(1-(x/22)**2),p=[];for(let x=-21;x<=21;x+=3.5)p.push([x,y(x)]);fio(p);
      for(let i=0;i<6;i++){const x=-17+i*6.8;elipse(x,y(x),2.8,2.8,k?(i%2?c:'#fff'):'#ffe27a','#8a5a00',0,1)}}
    estrela(0,17,7,'#ffd23a',E);elipse(-14,13,3.5,4.5,c,E,0,1);elipse(14,13,3.5,4.5,c,E,0,1);
    },{grao:.03,vol:.22})}
};

/* ---------- padrão cheio: paredão gigante, trio na areia, roda-gigante, portal de pranchas com varal de luzes ---------- */
(()=>{const {E,cx,li,gente,bicho,olhos,boca,portal,lampadas}=KIT,C=['#ff2e88','#12b6c8','#ff8a2a'],V='#62d41c';
  const T_=TEMAS.bailao;
  Object.assign(T_,{atos:[['#ff2e88',.52],['#ff9a10',.52],['#5a32ff',.5],['#00c8a8',.5]],giro:1,
  plateia:[
    {w:100,h:130,d(a,c){const p=['#a8683c','#eeb488','#7a4628'][c];gente(a,{p,r:C[c],c:p,g:p,s:1,t:'coque',k:['#241016','#c8601a','#241016'][c],pe:p,h:y=>{elipse(14,-94+y,7,7,'#fff',E,0,2);elipse(14,-94+y,3,3,'#ffd23a')}})}},
    {w:100,h:130,d(a,c){const p=['#7a4628','#d89a68','#a8683c'][c];gente(a,{p,r:[V,'#ffd23a','#fff4e0'][c],c:C[(c+1)%3],k:'#241016',t:['moicano','black','curto'][c],o:['#5ef2ff','#ff2e88','#ffd23a'][c],pe:p,b:y=>linha([[-10,-56+y],[0,-46+y],[10,-56+y]],'#ffd84a',3)})}},
    {w:110,h:130,d(a,c){bicho(a,{c:'#e0a050',b:'#fff0d0',r:'cao',v:null,h:y=>{ret(-17,-83+y,34,10,E);ret(-14,-81+y,12,6,C[c]);ret(2,-81+y,12,6,C[c])}})}},
    {w:120,h:135,fixo:1,d(a,c){T_.caixa(-24,0,48,56,a*.6,C[c]);T_.caixa(26,0,48,40,(1-a)*.6,C[(c+1)%3]);T_.caixa(-24,-60,40,40,a*.6,V)}},
    {w:110,h:110,fixo:1,d(a,c){cx(0,0,80,52,'#12b6c8',4);cx(0,-52,88,12,'#fff4e0',4);for(const [x,k] of [[-24,0],[0,1],[24,2]]){elipse(x,-82,13,15,'#7ab84a',E,0,3);li([[x,-92],[x+8,-108]],C[(c+k)%3],4,3)}texto('COCO',0,-40,3,'#fff')}}],
  marcos:[
    // paredão de som gigante
    {w:300,h:410,luz:'#ff2e88',d(a,c){const T=T_;cx(0,0,270,16,'#4a3a60',5);for(let j=0;j<3;j++)for(let i=0;i<3;i++)T.caixa(-84+i*84,-18-j*104,80,100,(a+i+j)%2,C[(i+j+c)%3]);cx(0,-330,210,50,'#1c1030',5);texto('PAREDAO',0,-372,4,'#5ef2ff');lampadas([[-96,-334],[-48,-334],[0,-334],[48,-334],[96,-334]],a,['#ffd23a','#ff2e88',V],8)}},
    // roda-gigante
    {w:300,h:420,luz:'#5ef2ff',d(a,c){const Y_=-250,R=130;li([[-70,0],[0,Y_]],'#f4f0ff',12,6);li([[70,0],[0,Y_]],'#f4f0ff',12,6);elipse(0,Y_,R,R,null,E,0,13);elipse(0,Y_,R,R,null,'#ff2e88',0,6);const o=a*.2;
      for(let i=0;i<8;i++){const q=i/8*TAU+o,x=Math.cos(q)*R,y=Y_+Math.sin(q)*R;li([[0,Y_],[x,y]],'#d8d0f0',3,3);cx(x,y+26,36,26,['#ffd23a',V,'#12b6c8','#ff8a2a'][i%4],4);ret(x-11,y+6,22,8,'#fff4e0')}
      elipse(0,Y_,20,20,'#ffd23a',E,0,5);for(let i=0;i<16;i++){const q=i/16*TAU;elipse(Math.cos(q)*R,Y_+Math.sin(q)*R,5,5,(i+a)%2?'#fff':'#5ef2ff')}}},
    // sorveteria em forma de casquinha
    {w:250,h:400,luz:'#ffd23a',d(a,c){poli([[-66,-150],[66,-150],[0,0]],'#d8964a',E,7);for(let i=-2;i<=2;i++){linha([[i*26,-148],[i*8-18,-46]],'#a86a24',4);linha([[i*26,-148],[i*8+18,-46]],'#a86a24',4)}
      elipse(0,-176,84,46,c?'#ff7ac0':'#8a2a9a',E,0,6);elipse(-6,-242,68,46,'#fff4e0',E,0,6);elipse(4,-302,50,42,c?V:'#ff7ac0',E,0,6);for(let i=0;i<14;i++)ret(rnd(i)*96-48,-190-rnd(i+5)*130,10,5,['#ff2e88','#12b6c8','#ffd23a'][i%3]);
      olhos(0,-244,22,9,'#fff',a);boca(0,-222,14,a);elipse(6,-352,18,18,'#e8203a',E,0,5);li([[8,-368],[26,-392]],'#3a7a1a',5,4)}}],
  arco:{w:830,h:760,luz:'#5ef2ff',d(a){portal(630,s=>{
      g.beginPath();g.ellipse(0,-310,40,316,s*.015,0,TAU);g.fillStyle=s<0?'#ff2e88':'#12b6c8';g.fill();g.strokeStyle=E;g.lineWidth=7;g.stroke();linha([[0,-600],[0,-30]],'#fff4e0',9);for(let i=0;i<4;i++){const y=-110-i*130;for(let n=0;n<5;n++){const q=n/5*TAU;elipse(Math.cos(q)*15,y+Math.sin(q)*15,11,11,'#fff',E,0,2)}elipse(0,y,8,8,'#ffd23a',E,0,2)}
      T_.caixa(s*8,0,90,80,a,s<0?V:'#ff8a2a')},
    ()=>{const y=x=>24+46*(1-(x/330)**2),pts=[];for(let i=-11;i<=11;i++)pts.push([i*30,y(i*30)]);li(pts,'#4a3a60',5,4);lampadas(pts.map(([x,q])=>[x,q+14]),a,['#ffd23a','#ff2e88','#5ef2ff',V],11);
      cx(0,30,330,92,'#5a2a9a',8);cx(0,18,304,70,'#1c1030',4);texto('BAILAO',0,-40,8,a?'#ffd23a':'#5ef2ff');for(const s of [-1,1]){for(let n=0;n<8;n++){const q=n/8*TAU+a*.4;poli([[s*196,-16],[s*196+Math.cos(q-.25)*52,-16+Math.sin(q-.25)*52],[s*196+Math.cos(q+.25)*52,-16+Math.sin(q+.25)*52]],'#ffb428',E,3)}elipse(s*196,-16,30,30,'#ffd83a',E,0,5);olhos(s*196,-22,10,5,'#fff',a);boca(s*196,-6,8,a)}})}},
  voadores:[
    // aviãozinho com faixa
    {w:260,h:80,ritmo:3,d(a,c){li([[14,4],[34,4]],'#888',2,2);cx(-42,22,112,36,'#fff4e0',4);for(let n=0;n<3;n++){const x=-72+n*30;for(let m=0;m<5;m++)elipse(x+Math.cos(m*1.256)*8,-14+Math.sin(m*1.256)*8,6,6,C[(c+n)%3]);elipse(x,-14,4,4,'#ffd23a')}poli([[34,2],[60,-12],[106,-10],[118,4],[104,16],[46,14]],C[c],E,4);poli([[66,4],[90,4],[76,34]],'#ffd23a',E,3);poli([[40,0],[34,-22],[54,-8]],'#ffd23a',E,3);elipse(94,-6,9,6,'#bfefff',E,0,2);li([[120,a?-20:-8],[120,a?28:16]],'#ddd',3,3)}},
    // bola de praia
    {w:100,h:100,modo:'gira',d(a,c){elipse(0,0,40,40,'#fff',E,0,4);for(let i=0;i<3;i++){const q=i*TAU/3+c;g.beginPath();g.moveTo(0,0);g.arc(0,0,38,q,q+1.05);g.closePath();g.fillStyle=C[i];g.fill()}elipse(0,0,40,40,null,E,0,4);elipse(0,0,9,9,'#fff',E,0,3)}},
    // balões de coco
    {w:90,h:140,modo:'sobe',d(a,c){li([[0,0],[a?9:-9,28],[a?-5:5,58]],'#fff',2,2);elipse(0,-30,30,34,C[c],E,0,4);poli([[-7,3],[7,3],[0,-6]],C[c],E,3);elipse(-11,-42,7,11,'rgba(255,255,255,.65)',null,.4);olhos(0,-30,10,4,'#fff',a);boca(0,-16,7,a)}}]})})();
