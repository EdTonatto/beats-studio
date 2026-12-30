/* ================= NEON: eletrônica e pop, mãos de robô ================= */
TEMAS.neon={
  nevoa:'#4a1a86',nevoaMax:.85,amb:.92,vinheta:.5,
  cores:[['#ff3d9a','#7c0f4c','#ffc0e0'],['#1fd3f2','#0b5570','#c8f9ff']],destaque:'#5cf2ff',barra:'#b14dff',
  intro:['FEEL','THE BASS'],unidade:'BEATS',elogios:['SMOOTH!','ELECTRIC!','UNREAL!','MAX POWER!','NEXT LEVEL!'],ouroTxt:['GOLDEN!','DROP!','OVERDRIVE!'],
  icones:[()=>{poli([[0,-44],[42,0],[0,44],[-42,0]],'#fff','#3a0626',4);poli([[0,-24],[23,0],[0,24],[-23,0]],'#ff3d9a','#3a0626',3);poli([[0,-10],[10,0],[0,10],[-10,0]],'#fff')},
    ()=>{elipse(0,0,40,40,'#fff','#04303e',0,4);elipse(0,0,27,27,'#1fd3f2','#04303e',0,3);for(let i=0;i<5;i++){const h=[14,26,36,22,12][i];ret(-19+i*8,-h/2,5,h,'#fff')}}],
  texBotao:(u,v,x,y)=>{const a=(x%32<2||y%32<2);return a?-.6:((x>>5)+(y>>5)&1?.12:-.08)+(h2(x,y)-.5)*.2+((x+y)%64<4?.35:0)},
  pistaPx(u,v,x,y){const a=borda(u),n=fbm(u,v,20,140,3);
    if(a>234&&a<278){if(a>238&&a<247)return [...(a>240.5&&a<244.5?[255,235,250]:[255,50,150]),240];if(a>262&&a<271)return [...(a>264.5&&a<268.5?[235,255,255]:[30,200,240]),240];
      if(a>=247&&a<=262){const q=(v*192)%1;if(q>.3&&q<.7&&a>251&&a<258)return [200,120,255,220];return pal(['#1a1430','#2c2350','#42367a'],n+(q<.08?-.4:0),x,y)}return rgb('#05030d')}
    if(a>=278)return pal(['#05030d','#0f0a22','#1b1238'],n,x,y);
    const px=x%64,py=y%40,id=h2((x>>6)+(y/40|0)*3,y/40|0),reflexo=fbm(u,v,10,14,3);
    if(px<2||py<2)return [26,18,58,0];if(px<4||py<4)return [70,52,130,30];
    if(id>.93)return [...pal(['#1b1040','#3a1f7a','#5a30b0'],n,x,y),70];
    const c=pal(['#090614','#100b22','#181134','#221846','#2f215c'],n*.7+id*.2+(reflexo>.56?.2:0),x,y);
    return reflexo>.6?[c[0]+(a%100<50?46:4),c[1]+(a%100<50?6:34),c[2]+44,46]:c},
  pistaLuz(rep){for(let i=0;i<64;i++){let x=60+Math.floor(rnd(i)*25)*16,y=i*TH/64;const p=[[x,y]];for(let k=0;k<5;k++){if(k%2)x=clamp(x+(rnd(i*5+k)>.5?1:-1)*(16+Math.floor(rnd(i+k*9)*4)*16),50,462);else y+=16+Math.floor(rnd(i*3+k)*3)*14;p.push([x,y])}
      const c=i%2?'#1fd3f2':'#ff3d9a';rep(0,()=>{g.globalAlpha=.8;g.shadowColor=c;g.shadowBlur=9;linha(p,c,3);g.shadowBlur=0;for(const q of [p[0],p[p.length-1]]){elipse(q[0],q[1],6,4,c);elipse(q[0],q[1],3,2,'#fff')}})}
    for(let k=0;k<32;k++)rep(0,()=>{g.shadowColor='#b14dff';g.shadowBlur=10;ret(252,k*128+20,8,64,'#b98cff');g.shadowBlur=0;ret(254,k*128+22,4,60,'#fff')})},
  chaoPx(u,v,x,y){const gx=x%64,gy=y%64,n=fbm(u,v,14,110,3),id=h2(x>>6,(y>>6)+9);
    if(gx<3||gy<3)return [255,60,190,215];if(gx<8||gy<8)return [96,20,110,70];
    if(id>.9)return [...pal(['#0b2a4a','#0f5b80','#1fa3c8'],1-Math.max(Math.abs(gx-36),Math.abs(gy-36))/30,x,y),120];
    if(id<.1&&gx>16&&gx<56&&gy>16&&gy<56)return (gx+gy)%12<5?[60,20,96,60]:rgb('#0a0418');
    return pal(['#070212','#0d0420','#170734','#240c4c'],n*1.1-.05,x,y)},
  cidade(h,cores,jan,s,min,vao){return em(nova(1080,h),()=>{let x=0,k=s;while(x<1080){const w=Math.min(1080-x,28+Math.floor(rnd(k)*8)*6),a=min+rnd(k+1)*(h-min-24),y=h-a,c=cores[k%cores.length];ret(x,y,w-vao,a,'#05020f');ret(x+2,y+2,w-vao-4,a,c);ret(x+2,y+2,3,a,'rgba(255,255,255,.14)');ret(x+w-vao-9,y+2,7,a,'rgba(0,0,10,.35)');
      for(let j=y+9;j<h-6;j+=9)for(let i=x+7;i<x+w-vao-9;i+=8){const r=h2(i,j+s);if(r>.45)ret(i,j,4,5,r>.93?'#fff':jan[Math.floor(r*37)%jan.length]);else ret(i,j,4,5,'rgba(0,0,0,.35)')}
      if(rnd(k+3)>.5){ret(x+w/2-1,y-20,3,22,'#05020f');ret(x+w/2-2,y-23,5,5,'#ff3d9a')}else if(rnd(k+4)>.4){ret(x+8,y-8,w*.4,10,'#05020f')}
      if(rnd(k+5)>.7){const q=jan[k%jan.length];ret(x+5,y+16,10,Math.min(46,a-20),'#05020f');for(let m=0;m<4;m++)ret(x+7,y+19+m*11,6,7,q)}x+=w;k+=7}})},
  prepara(){this.ceuA=ceuDe(['#05020f','#0d0526','#1d0a48','#3d1276','#7a1fa2','#d13a9c','#ff7a9c'],.08);this.ceuB=ceuDe(['#07021a','#1a0540','#44107c','#8a1a9c','#e0308c','#ff6a6a','#ffc06a'],.08);
    this.c1=this.cidade(150,['#25104e','#2f145e','#1d0c42'],['#8a5cd6','#c45cc0','#5a78d6'],3,46,2);this.c2=this.cidade(112,['#120829','#180a36','#0d0520'],['#ffe27a','#5cf2ff','#ff7ac0'],11,30,4);
    this.nuv=nuvens(110,6,.42,['#2a0c5c','#5a1a90','#a8349c','#ff6a9c'],.8);
    this.sol=pintura(200,200,2,(u,v,i,j)=>{const d=Math.hypot(u-.5,v-.5);if(d>.5)return;return d>.485?rgb('#fff0c0'):pal(['#ffe88a','#ffc05a','#ff8a5c','#ff4d8a','#d62a9c'],v+(fbm(u,v,6,6,3)-.5)*.16,i,j)});
    const S=this.s={};
    S.torre=sprite(110,210,55,206,()=>{for(let k=0;k<3;k++){const y=-k*66;ret(-50,y-66,100,66,'#05020f');ret(-46,y-63,92,60,'#231a44');ret(-46,y-63,92,4,'#6a55b0');ret(-42,y-56,84,48,'#120c28');for(let i=-38;i<40;i+=6)for(let j=y-52;j<y-10;j+=6)ret(i,j,2,2,'#33275e');for(const a of [-43,39])for(const b of [y-59,y-10])parafuso(a+2,b)}});
    S.robo=sprite(80,80,40,76,()=>{poli([[-28,-70],[28,-70],[22,-18],[14,0],[-14,0],[-22,-18]],'#aab6d6','#05020f');ret(-18,-60,36,24,'#05020f');for(let i=0;i<5;i++)ret(-15+i*6,-40-[8,14,18,11,6][i],4,[8,14,18,11,6][i],i%2?'#1fd3f2':'#ff3d9a');ret(-20,-28,40,4,'#5a6690');parafuso(-22,-64);parafuso(22,-64);ret(-9,-20,18,12,'#5a6690')});
    S.cab=sprite(76,70,38,56,()=>{ret(-3,-52,6,16,'#5a6690');elipse(0,-52,5,5,'#ff3d9a','#05020f',0,2);poli([[-26,-36],[26,-36],[30,-8],[20,8],[-20,8],[-30,-8]],'#cfd8f0','#05020f');poli([[-22,-30],[22,-30],[24,-10],[-24,-10]],'#0a0620','#05020f',2);for(const s of [-1,1]){ret(s*33-5,-26,10,18,'#ff3d9a');ret(s*33-3,-24,3,14,'#ffc0e0')}ret(-10,0,20,3,'#5a6690')});
    S.arcade=sprite(100,170,50,166,()=>{poli([[-40,0],[-40,-150],[40,-150],[46,-120],[36,-70],[48,-56],[42,0]],'#3b1478','#05020f',4);poli([[-34,-116],[34,-116],[28,-72],[-34,-72]],'#062a3c','#05020f');ret(-36,-146,74,22,'#ff3d9a');ret(-32,-142,66,14,'#ffc0e0');texto('PLAY',0,-143,2,'#ffffff');poli([[-38,-66],[40,-66],[46,-52],[-38,-52]],'#1fd3f2','#05020f');for(let i=0;i<4;i++)elipse(-22+i*15,-59,4,3,['#ff3d9a','#ffe27a','#fff','#7cff6a'][i]);ret(-26,-38,52,30,'#24104e');ret(-8,-30,16,3,'#05020f')})},
  ceu(t,p,e,i,go,v){g.drawImage(this.ceuA,0,0);g.globalAlpha=i;g.drawImage(this.ceuB,0,0);g.globalAlpha=1;const sx=-v*34;
    for(let k=0;k<80;k++){const b=.5+.5*Math.sin(t*(1+rnd(k)*3)+k);if(b>.25){const x=mod(rnd(k+3)*W+sx*.2,W),y=rnd(k+6)*190;ret(x,y,b>.8&&k%5===0?3:2,2,k%4?'#d9c8ff':'#5cf2ff');if(k%13===0&&b>.7)brilho(x,y,7*b,'#fff')}}
    for(let k=0;k<2;k++){const f=mod(t*.17+k*.5,1);if(f<.12){const q=f/.12,x=W*(.95-q*.8),y=20+k*50+q*70;linha([[x,y],[x+46,y-22]],'rgba(200,240,255,.7)',3);ret(x-2,y-2,5,5,'#fff')}}
    rola(this.nuv,t*5+sx,96);
    const cx=W/2+sx*.5,cy=HOR-62,r=100+p.v*4*e;luz(cx,cy,250,230,'#ff4d9c',.5+p.v*.35*e);
    for(let y=0;y<200;y++){const q=y/200;if(q>.42&&mod(y-t*14,20)<(q-.42)*24)continue;g.drawImage(this.sol,0,y,200,1,Math.round(cx-r),Math.round(cy-r+y*r/100),r*2,Math.ceil(r/100))}
    for(let k=0;k<4;k++){const a=-Math.PI/2+Math.sin(t*(.5+k*.13)+k*2)*.6,x=[40,190,350,500][k]+sx;soma(.16+i*.22+p.v*.1,()=>{const l=g.createLinearGradient(x,HOR,x+Math.cos(a)*330,HOR+Math.sin(a)*330),c=k%2?'#1fd3f2':'#ff3d9a';l.addColorStop(0,c);l.addColorStop(1,rgba(c,0));poli([[x-5,HOR],[x+Math.cos(a-.07)*340,HOR+Math.sin(a-.07)*340],[x+Math.cos(a+.07)*340,HOR+Math.sin(a+.07)*340],[x+5,HOR]],l)})}
    rola(this.c1,sx,HOR-146);
    for(let k=0;k<4;k++){const d=k%2?1:-1,x=mod(rnd(k)*700+t*(46+k*17)*d,W+120)-60,y=HOR-150+k*24;for(let m=1;m<6;m++){g.globalAlpha=1-m/6;ret(x-d*m*9,y+4,8,2,k%2?'#ff3d9a':'#1fd3f2')}g.globalAlpha=1;poli([[x-12,y+7],[x-8,y],[x+6,y],[x+13,y+7]],'#1b1240','#05020f',2);ret(x+d*10-2,y+3,4,3,'#fff')}
    for(let k=0;k<30;k++){const n=Math.floor((26+h2(p.n,k)*66*p.v*(.4+e)+e*24*(.5+.5*Math.sin(t*3+k)))/8);for(let j=0;j<n;j++)ret(k*18+2,HOR-8-j*8,14,6,j>8?'#ffe27a':j>5?'#ff3d9a':'#7a3df0')}
    rola(this.c2,sx*1.6,HOR-108);
    if(go<.9)soma(1-go/.9,()=>{for(let k=0;k<10;k++){const x=k*60+(rnd(k)*30);linha([[W/2,HOR],[x,0]],k%2?'#ffd84a':'#fff3a6',4)}})},
  neblina(t,p,e,i){const q=g.createLinearGradient(0,HOR-40,0,HOR+76);q.addColorStop(0,'rgba(255,70,180,0)');q.addColorStop(.4,`rgba(255,90,190,${.45+p.v*.25*e})`);q.addColorStop(1,'rgba(90,30,180,0)');g.fillStyle=q;g.fillRect(-12,HOR-40,W+24,116)},
  mascote(t){this.objeto(2,t,.6,0,1)},
  nObjetos:6,
  objeto(tp,t,v,k,lado){const S=this.s,c=['#ff3d9a','#1fd3f2','#7cff6a','#ffe27a'][mod(k,4)];
    if(tp===0){poe(S.torre);for(let i=0;i<3;i++){const y=-32-i*66,r=21+v*4;elipse(0,y,r,r,'#05020f',c,0,3);elipse(0,y,r*.7,r*.7,'#2c2058');elipse(0,y,r*.35,r*.35,c);elipse(-4,y-5,3,3,'#fff');luz(0,y,60,60,c,v*.6);if(v>.25){g.globalAlpha=v*.7;elipse(0,y,r+(1-v)*60,r+(1-v)*60,null,c);g.globalAlpha=1}}}
    else if(tp===1){const s=Math.sin(t*1.6+k)*6;for(const [q,w] of [['#05020f',15],['#b14dff',9],['#f0d8ff',3]])linha([[0,0],[-6,-60],[s,-130]],q,w);for(let i=0;i<7;i++){const a=-Math.PI+i*Math.PI/6,p=[[s,-130],[s+Math.cos(a)*36,-150+Math.sin(a)*20],[s+Math.cos(a)*62,-122+Math.sin(a)*30+v*5]];linha(p,'#05020f',13);linha(p,'#0ccf9a',7);linha(p,'#d4fff0',2)}luz(s,-134,100,70,'#1fffc0',.35+v*.3)}
    else if(tp===2){const q=v*10,b=Math.floor(t*M.bpm/60)%2?1:-1;for(const s of [-1,1]){membro([[s*10,-50-q],[s*24,-28-q*.3],[s*18,-5]],'#7c88b0',11);poli([[s*6,0],[s*32,0],[s*28,-11],[s*10,-11]],'#ff3d9a','#05020f')}poe(S.robo,0,-46-q);
      for(const s of [-1,1]){const cima=s===b?1:-.2;membro([[s*28,-108-q],[s*50,-100-q-cima*18],[s*46,-108-q-cima*46]],'#7c88b0',10);elipse(s*46,-110-q-cima*48,9,9,'#1fd3f2','#05020f')}poe(S.cab,0,-122-q,1,b*.12*v);const o=Math.sin(t*2+k)>.95?2:7;for(const s of [-1,1])ret(s*11-5,-146-q,10,o,'#5cf2ff')}
    else if(tp===3){const y=-120+Math.sin(t*2+k)*6;ret(-30,-8,60,8,'#05020f');ret(-26,-7,52,4,c);soma(.28,()=>poli([[-26,-8],[26,-8],[66,y-26],[-66,y-26]],c));g.globalAlpha=Math.sin(t*31+k)>-.9?.95:.4;ret(-70,y-30,140,62,'rgba(8,4,28,.75)');g.strokeStyle=c;g.lineWidth=4;g.strokeRect(-70,y-30,140,62);texto(['VIBES','DANCE','LOUDER','BASS'][mod(k,4)],0,y-14,3,'#ffffff');for(let j=0;j<62;j+=6)ret(-68,y-30+j,136,1,'rgba(0,0,0,.35)');g.globalAlpha=1}
    else if(tp===4){ret(-46,-10,92,10,'#05020f');for(let i=0;i<5;i++){const n=3+Math.floor(h2(Math.floor(t*M.bpm/60)+k,i)*9*(.35+v*.8));for(let j=0;j<12;j++){ret(-43+i*18,-24-j*13,15,11,'#05020f');ret(-42+i*18,-23-j*13,13,9,j<n?(j>8?'#ffe27a':j>5?'#ff3d9a':'#1fd3f2'):'#1c1238')}}luz(0,-60,90,90,c,v*.4)}
    else{poe(S.arcade);for(let i=0;i<6;i++)ret(-28+mod(i*17+t*22,52),-110+mod(i*11,34),6,4,i%2?'#ff3d9a':'#7cff6a');luz(0,-94,70,50,'#1fd3f2',.35+v*.3)}},
  poste(t,v,k,lado){const c=lado>0?'#1fd3f2':'#ff3d9a';ret(-8,-46,16,46,'#05020f');ret(-6,-44,12,42,'#2c2350');ret(-6,-44,3,42,'#6a55b0');for(let i=0;i<4;i++)ret(-3,-14-i*10,7,6,i<1+v*4?c:'#130c2a');elipse(0,-49,10,6,'#05020f');elipse(0,-50,8,4,c);luz(0,-50,40+v*20,40+v*20,c,.4+v*.5)},
  particula(x,y,d,vida,i,c,r){const z=(8+r*16)*vida+3;if(i%2){g.strokeStyle=c[2];g.lineWidth=3;g.strokeRect(x-z/2,y-z/2,z,z)}else{ret(x-z/2,y-2,z,4,c[0]);ret(x-2,y-z/2,4,z,c[0])}},
  frente(t,p,e,i){for(let k=0;k<22;k++){const f=mod(t*(.1+rnd(k)*.14)+rnd(k+9),1),z=3+rnd(k+5)*6;g.globalAlpha=Math.sin(f*3.14)*(.35+i*.5);g.strokeStyle=k%2?'#ff7ac0':'#5cf2ff';g.lineWidth=2;g.strokeRect(rnd(k+2)*W,H-f*H,z,z)}g.globalAlpha=1},
  apertador(cor,a){return sprite(230,370,115,300,()=>{const E='#05060f',c=cor[0];
    poli([[-54,84],[-44,-84],[44,-84],[54,84]],'#4a5574',E,5);poli([[-30,84],[-26,-80],[26,-80],[30,84]],'#2a3350',E,3);for(const s of [-1,1]){ret(s*39-5,-76,10,150,'#8c9ab8');ret(s*39-3,-76,3,150,'#e6edfa')}
    for(let i=0;i<9;i++){ret(-20,-68+i*15,40,9,E);ret(-18,-66+i*15,36,5,i%2?c:cor[1])}ret(-56,-92,112,20,E);ret(-53,-89,106,14,'#9caac8');ret(-53,-89,106,4,'#f4f8ff');for(let i=-2;i<3;i++)parafuso(i*21,-81);
    poli([[54,-104],[82,-128],[96,-160],[80,-170],[62,-146],[46,-130]],'#8c9ab8',E,4);poli([[80,-134],[94,-162],[82,-168],[68,-146]],'#dfe7f6',E,3);ret(74,-150,9,5,c);
    poli([[-58,-92],[-64,-150],[-50,-168],[50,-168],[62,-150],[56,-92]],'#c4cfe4',E,5);poli([[-50,-100],[-55,-148],[-44,-160],[44,-160],[53,-148],[48,-100]],'#a4b1cc','#5c6884',2);ret(-48,-158,96,4,'#f4f8ff');
    elipse(0,-130,27,27,E);elipse(0,-130,23,23,cor[1]);elipse(0,-130,17,17,c);elipse(0,-130,9,9,'#fff');for(let i=0;i<8;i++){const q=i*TAU/8;ret(Math.cos(q)*21-2,-130+Math.sin(q)*21-2,4,4,cor[2])}
    for(const [x,y] of [[-46,-150],[44,-150],[-44,-104],[42,-104]])parafuso(x,y);linha([[-44,-126],[-34,-126],[-30,-118]],'#5c6884',2);linha([[42,-126],[34,-126],[30,-118]],'#5c6884',2);
    [-45,-15,15,45].forEach((x0,i)=>{const x=x0*(a?1.08:1),l=[0,20,18,2][i],h=a?24:29;for(let j=0;j<3;j++){const y=-172-j*h-l*(j/2+.2),w=25-j*2;elipse(x,y,8,6,'#3a4563',E,0,2);ret(x-w/2-2,y-h+1,w+4,h,E);ret(x-w/2,y-h+3,w,h-4,'#dfe7f6');ret(x-w/2,y-h+3,5,h-4,'#ffffff');ret(x+w/2-6,y-h+3,6,h-4,'#8c9ab8');if(j<2){ret(x-5,y-h/2-3,10,5,E);ret(x-4,y-h/2-2,8,3,c)}else{ret(x-w/2,y-h+3,w,8,c);ret(x-w/2,y-h+3,w,2,cor[2])}}})},{grao:.14,vol:.42})}
};

/* ---------- padrão cheio: rua de robôs, arranha-céus, DJ gigante e anel de neon ---------- */
(()=>{const {E,cx,li,gente,bicho,olhos,boca,portal,predio,lampadas}=KIT,C=['#ff3c96','#1ee6dc','#ffe04a'];
  const tubo=(p,c,l=5)=>{linha(p,E,l+5);linha(p,c,l);linha(p,'rgba(255,255,255,.75)',l*.35)};
  Object.assign(TEMAS.neon,{atos:[['#ff7a2a',.55],['#10d8ff',.55],['#8aff3a',.45],['#ff2a6a',.5]],
  plateia:[
    // robô dançarino
    {w:100,h:125,d(a,c){const y=a?-6:0;for(const s of [-1,1]){li([[s*10,-28+y],[s*(a?18:11),-6]],'#8a90b8',7);cx(s*(a?20:12),0,20,8,C[c],2.5);li([[s*20,-54+y],[s*36,(a?-60:-46)+y],[s*34,(a?-92:-24)+y]],'#8a90b8',6)}cx(0,-24+y,42,38,'#c8cce8');ret(-13,-54+y,26,18,E);for(let i=0;i<4;i++){const h=4+((i*5+a*7)%11);ret(-11+i*6,-38+y-h,4,h,C[c])}cx(0,-66+y,48,34,'#e4e8ff');ret(-19,-93+y,38,18,E);for(const s of [-1,1])a?linha([[s*10-5,-82+y],[s*10,-88+y],[s*10+5,-82+y]],C[c],3):ret(s*10-4,-88+y,8,9,C[c]);li([[0,-100+y],[0,-110+y]],'#8a90b8',3);elipse(0,-112+y,5,5,C[(c+1)%3],E,0,2)}},
    // fã com bastões de luz
    {w:105,h:130,d(a,c){gente(a,{r:C[c],c:'#1a1440',k:['#1ee6dc','#ff3c96','#a060ff'][c],t:['longo','moicano','coque'][c],o:C[(c+1)%3],p:['#f0c0a0','#7a4a34','#d89a70'][c],m:(x,y,s)=>{tubo([[x,y],[x+s*8,y-26]],C[(c+(s>0?1:2))%3],5);luz(x+s*5,y-14,22,26,C[(c+1)%3],.7)}})}},
    // gato holográfico
    {w:100,h:120,d(a,c){luz(0,-50,54,64,C[c],.5);bicho(a,{c:C[c],b:'#ffffff',r:'gato'});for(let i=0;i<9;i++)ret(-44,-108+i*12,88,2,'rgba(10,7,30,.35)')}},
    // fliperama
    {w:90,h:125,fixo:1,d(a,c){poli([[-28,0],[28,0],[28,-50],[22,-58],[28,-112],[-28,-112],[-22,-58],[-28,-50]],'#3a2a7a',E,4);ret(-19,-94,38,32,E);for(let i=0;i<7;i++)ret(-17+rnd(i+a*9+c)*30,-92+rnd(i*3+a+c)*26,5,5,C[i%3]);ret(-22,-109,44,10,C[c]);ret(-22,-56,44,6,'#c8cce8');elipse(-10,-58,4,4,C[0]);elipse(8,-58,4,4,C[1]);luz(0,-80,46,46,C[c],.5)}},
    // cubos de equalizador
    {w:110,h:110,fixo:1,d(a,c){for(let i=0;i<4;i++){const n=2+((i*3+a*2+c)%4);for(let k=0;k<n;k++){ret(-46+i*24,-17-k*18,20,15,E);ret(-44+i*24,-15-k*18,16,11,k>3?C[0]:k>1?C[2]:C[1])}}}},
    // caixa de som portátil com pernas
    {w:120,h:100,d(a,c){for(const s of [-1,1])li([[s*20,-22],[s*24,-4]],'#8a90b8',6);cx(0,-18,92,46,C[c]);for(const s of [-1,1]){elipse(s*26,-40,16+a*2,16+a*2,E);elipse(s*26,-40,9,9,'#c8cce8')}ret(-8,-56,16,12,E);boca(0,-30,5,a);linha([[-34,-64],[-34,-78],[34,-78],[34,-64]],E,7);linha([[-34,-64],[-34,-78],[34,-78],[34,-64]],'#c8cce8',3)}}],
  marcos:[
    // arranha-céu com letreiro
    {w:220,h:440,luz:'#ff3c96',d(a,c){predio(a,150,340,'#221a5a','#140e38',C,c+3);predio(a,96,410,'#2c2270','#1a1248',['#1ee6dc','#fff'],c+9,{topo:16});li([[0,-410],[0,-436]],'#8a90b8',5);elipse(0,-436,6,6,a?'#ff4040':'#5a1a30',E,0,2);for(const s of [-1,1])tubo([[s*78,-10],[s*78,-336],[s*50,-336]],C[c]);cx(0,-120,120,56,'#120a30',5);texto(c?'BEATS':'PLAY',0,-158,4,a?C[0]:C[1])}},
    // robô DJ
    {w:300,h:360,luz:'#1ee6dc',d(a,c){const y=a?-10:0;for(const s of [-1,1])li([[s*74,-190+y],[s*122,a?-250:-150],[s*92,a?-310:-110]],'#8a90b8',22,8);cx(0,-60,150,140+(a?10:0),'#c8cce8',7);elipse(0,-150+y,30,30,C[c],E,0,6);luz(0,-150+y,70,70,C[c],.7);cx(0,-206+y,140,100,'#e4e8ff',7);ret(-56,-286+y,112,56,E);for(const s of [-1,1])a?linha([[s*28-16,-248],[s*28,-268],[s*28+16,-248]].map(([p,q])=>[p,q+y]),C[1],8):ret(s*28-12,-270,24,26,C[1]);for(const s of [-1,1]){elipse(s*76,-256+y,18,34,C[0],E,0,6)}linha([[-72,-296+y],[-40,-322+y],[40,-322+y],[72,-296+y]],E,16);linha([[-72,-296+y],[-40,-322+y],[40,-322+y],[72,-296+y]],C[0],8);cx(0,0,280,72,'#221a5a',7);for(const s of [-1,1]){elipse(s*82,-42,42,20,'#120a30',E,0,5);elipse(s*82,-42,14,7,C[c],E,0,3)}lampadas([[-20,-20],[0,-20],[20,-20]],a,C,6)}},
    // palmeira de neon com sol
    {w:270,h:380,luz:'#ffe04a',d(a,c){for(let i=0;i<9;i++){const y=-250+i*18,w=Math.sqrt(Math.max(0,90*90-(y+200)**2));if(w>4)ret(-w-20,y,w*2,18-i*1.4,i<4?'#ffe04a':'#ff7a5a')}tubo([[46,0],[34,-110],[58,-220],[46,-290]],C[1],10);for(const [x,y] of [[-60,-300],[-44,-346],[10,-372],[86,-366],[132,-330],[128,-284]])tubo([[46,-290],[(46+x)/2,Math.min(-290,y)-18],[x,y+(a?8:0)]],C[c?0:1],8);for(const x of [36,58])elipse(x,-282,9,9,C[2],E,0,3)}}],
  arco:{w:800,h:760,luz:'#ff3c96',d(a){portal(640,s=>{cx(0,0,70,60,'#221a5a',6);tubo([[-14,-60],[-14,-600]],a?C[0]:C[1],12);tubo([[14,-60],[14,-600]],a?C[1]:C[0],12);for(let i=0;i<7;i++)cx(0,-90-i*78,58,16,'#3a2a7a',4);for(let i=0;i<3;i++){const y=-180-i*150;poli([[s*-34,y],[s*-74,y+26],[s*-34,y+52]],(i+a)%2?C[2]:'#5a4a20',E,5)}},
    ()=>{for(const [r,c] of [[0,C[0]],[34,C[1]]]){const p=[];for(let i=-12;i<=12;i++)p.push([i*(28-r*.1),(i*i)*.85-74+r]);tubo(p,(a?c===C[0]:c===C[1])?C[2]:c,13)}cx(0,34,220,92,'#120a30',7);tubo([[-104,28],[-104,-52],[104,-52],[104,28],[-104,28]],C[0],6);texto(a?'LOUD':'TURBO',0,-34,6,a?C[1]:C[2])})}},
  voadores:[
    {w:170,h:80,d(a,c){luz(-10,24,70,20,C[1],.8);poli([[-70,10],[-60,-10],[-28,-14],[-12,-32],[28,-32],[46,-12],[72,-4],[74,12]],C[c],E,4);poli([[-20,-14],[-8,-27],[22,-27],[34,-14]],'#b8f0ff',E,3);for(const x of [-40,42]){elipse(x,14,16,7,E);elipse(x,14,11,4,a?C[1]:'#fff')}poli([[-72,-2],[-96-a*10,2],[-72,8]],C[2])}},
    {w:120,h:70,ritmo:14,d(a,c){for(const s of [-1,1]){li([[0,0],[s*38,-12]],'#8a90b8',4);elipse(s*38,-17,a?22:8,4,'rgba(220,240,255,.85)',E,0,2)}cx(0,16,36,28,'#e4e8ff',3.5);elipse(0,2,8,8,C[c],E,0,3);luz(0,2,34,34,C[c],.7)}},
    {w:80,h:80,modo:'sobe',d(a,c){const p=[[-22,-14],[14,-22],[26,8],[-10,18]];tubo([...p,p[0]],C[c],5);tubo([[-22,-14],[0,-2],[14,-22]],C[c],4);tubo([[0,-2],[-10,18]],C[c],4)}}]})})();
