/* ================= PRAIA: reggae, MPB, pop leve, pés de chinelo ================= */
TEMAS.praia={
  nevoa:'#f6dcae',nevoaMax:.7,amb:1,vinheta:.3,
  cores:[['#ff7a1f','#8f3205','#ffd9ae'],['#12bf85','#05593f','#b8ffe2']],destaque:'#ffe14a',barra:'#ffc04a',
  intro:['CATCH','THE VIBE'],unidade:'STEPS',elogios:['NICE!','SMOOTH!','SO FRESH!','GOOD VIBES!','PARADISE!'],ouroTxt:['GOLDEN!','SUNSHINE!','AMAZING!'],
  icones:[()=>{for(let i=0;i<6;i++)elipse(Math.cos(i*TAU/6)*25,Math.sin(i*TAU/6)*25,16,16,'#fff','#5c2205',0,3);for(let i=0;i<6;i++)elipse(Math.cos(i*TAU/6)*22,Math.sin(i*TAU/6)*22,12,12,'#ffe9f0');elipse(0,0,14,14,'#ffc928','#5c2205',0,3)},
    ()=>{poli([[-42,26],[-34,-8],[-10,-36],[20,-34],[36,-12],[30,6],[18,-2],[14,-16],[0,-12],[-4,8],[10,22],[42,26]],'#fff','#033526',4);linha([[-32,16],[-20,-10],[-4,-24]],'#7fe9ff',5);linha([[-40,38],[-14,34],[10,40],[40,36]],'#fff',5)}],
  texBotao:(u,v)=>(fbm(u,v,3,26,3)-.5)*1.1+((v*5)%1<.05?-.6:0),
  pistaPx(u,v,x,y){const a=borda(u);
    if(a>232&&a<278){if(a<237||a>273){const q=(v*512)%1;return q<.18?rgb('#5c4220'):pal(['#8a6530','#c49a52','#ecd092'],q,x,y)}const q=(a-237)/36,s=Math.sin(v*TAU*28)*.32+.5,j=x%7<1||y%6<1,h=h2(x/7|0,y/6|0);
      return j?pal(['#5f5c58','#a8a296'],q>s?1:0,x,y):q>s?pal(['#cfc6b2','#ece5d4','#ffffff'],h,x,y):pal(['#14161c','#23262e','#383c46'],h,x,y)}
    if(a>=278)return pal(['#a8803f','#cda45c','#e8c680'],fbm(u,v,20,150,3),x,y);
    const t=y>>6,py=y%64,em_=Math.floor(h2(t,5)*380)+60,n=fbm(u,v,5,560,3),id=h2(t+(x>em_?70:0),2);
    if(py<3||Math.abs(x-em_)<2)return rgb('#1c232b');if((py===10||py===54)&&(Math.abs(x-em_)<9&&Math.abs(x-em_)>5))return rgb('#d9e0e2');
    const no=Math.hypot((x-(60+h2(t,8)*390))/2.2,py-32);if(h2(t,9)>.62&&no<9)return no%3<1.2?rgb('#2b353f'):rgb('#4c5863');
    return pal(['#34404b','#44525e','#566570','#6b7982','#879399'],n*.85+(id-.5)*.32+(py<8?.16:py>58?-.16:0),x,y)},
  pistaCor(rep){for(let i=0;i<30;i++)rep(i*TH/30,()=>{const x=rnd(i)>.5?60+rnd(i+1)*60:390+rnd(i+1)*70;g.globalAlpha=.55;elipse(x,0,34+rnd(i)*30,7,'#e8c680');elipse(x+12,5,20,4,'#f8e2ae');g.globalAlpha=1})},
  chaoPx(u,v,x,y){const d=fbm(u,v,6,44,3),r=Math.sin((v*200+d*7)*TAU),n=fbm(u,v,50,300,2),h=h2(x,y);
    if(h>.996)return rgb('#fff8e0');if(h<.004)return rgb('#9a7238');return pal(['#bd8f48','#d6aa5e','#e9c47c','#f6d99a','#ffecc0'],.5+(d-.5)*1.3+r*.13+(n-.5)*.5,x,y)},
  chaoCor(rep){for(let i=0;i<70;i++)rep(i*TH/70+rnd(i)*30,()=>{const x=20+rnd(i+2)*470;if(i%5===0)estrela(x,0,11,'#f0683c','#8f3205');else if(i%5===1){elipse(x,0,10,6,'#ffe4ec','#b0708a',0,2);for(let k=-2;k<3;k++)linha([[x,4],[x+k*3,-4]],'#e0a0b4',1)}
      else if(i%5===2)for(let k=0;k<6;k++){elipse(x+(k%2?9:0),k*17,5,5,'#b98c46');elipse(x+(k%2?9:0),k*17-5,4,2,'#d6aa5e')}else{for(let k=0;k<5;k++)linha([[x,4],[x-12+k*6,-12-(k%2)*6]],k%2?'#4f8f3a':'#79b84a',3)}})},
  prepara(){this.ceuA=ceuDe(['#1a86d8','#2f9fe8','#56b8f2','#8fd2f6','#c8e8f0','#ffe9c4'],.05);this.ceuB=ceuDe(['#3a2a86','#7a3a9c','#cf4f8c','#ff7a66','#ffac5a','#ffe08a'],.07);
    this.n1=nuvens(150,5,.43,['#a8d2ea','#d6ecf6','#ffffff','#ffffff']);this.n2=nuvens(90,9,.45,['#e8b8a8','#ffe0c4','#fff6e4','#ffffff']);
    const mata=['#0f4a34','#1a6b44','#2c8a50','#54a85c'];
    this.morro=pintura(1080,140,3,(u,v,i,j)=>{const x=u*1080,y=(1-v)*140;let a=18+fbm(u,.2,9,1,3)*44;for(const [c,w,h] of [[90,46,118],[176,86,62],[900,60,84],[1010,110,56]])a=Math.max(a,h*Math.max(0,1-((x-c)/w)**4)**.5);if(y>a)return;const p=x>50&&x<136&&y>46,n=fbm(u,v,60,9,4);if(a-y<4)return rgb(p?'#c9b89c':'#79c26a');return pal(p?['#5e5248','#7d6e60','#9c8b78','#bfae98']:mata,n*.9+(y/a)*.25-.02,i,j)});
    this.mar=pintura(1080,54,2,(u,v,i,j)=>pal(['#0a5f9c','#0f7fbc','#1fa3d2','#4cc8dc','#a4ecdf'],v*.8+(fbm(u,v,24,9,3)-.5)*.75+.08,i,j));
    const S=this.s={};
    S.tronco=sprite(60,190,30,186,()=>{for(let i=0;i<13;i++){const y=-i*14,x=Math.sin(i/13*1.9)*14-4,w=13-i*.45;poli([[x-w,y],[x+w,y],[x+w-3,y-15],[x-w+3,y-15]],i%2?'#8a5a30':'#a8713e','#2c1a0a',2);ret(x-w+3,y-13,4,9,'#cf9a5c')}});
    S.folha=sprite(120,60,6,24,()=>{const p=[[0,0],[34,-18],[74,-12],[108,18]];for(let i=0;i<11;i++){const k=i/11,x=8+k*92,y=-Math.sin(k*2.4)*18+k*k*20;poli([[x,y],[x+15,y+4],[x+6,y+26-k*8]],i%2?'#1f8a45':'#2fa854','#0a3a1c',1.5);poli([[x,y],[x+15,y],[x+10,y-13+k*4]],'#46c266','#0a3a1c',1.5)}linha(p,'#0a3a1c',5);linha(p,'#a4e07a',2)});
    S.quiosque=sprite(170,180,85,176,()=>{ret(-62,-60,124,60,'#2c1a0a');for(let i=0;i<8;i++)ret(-60+i*15,-58,13,56,i%2?'#e0a45c':'#c98a44');ret(-68,-68,136,12,'#2c1a0a');ret(-66,-66,132,7,'#ffe0a0');for(const x of [-60,52]){ret(x,-122,9,56,'#2c1a0a');ret(x+2,-122,5,56,'#a8713e')}ret(-50,-118,102,50,'#5a3a24');for(let i=0;i<6;i++){ret(-44+i*16,-88,9,20,['#ff5a4a','#ffd23a','#3ac28a','#4aa8ff','#ff8ac0','#fff'][i]);ret(-42+i*16,-93,5,6,'#fff')}
      for(let j=0;j<3;j++)for(let i=0;i<13;i++){const w=78-j*14,x=-w+i*w*2/12;poli([[x-9,-130-j*13],[x+9,-130-j*13],[x+3,-104-j*13],[x-4,-108-j*13]],(i+j)%2?'#d9ac54':'#f0cc78','#6b4a18',1.5)}});
    S.caixa=sprite(110,120,55,116,()=>{ret(-50,-112,100,112,'#2c1a0a');ret(-46,-108,92,104,'#c4312c');ret(-46,-73,92,34,'#ffd23a');ret(-46,-38,92,34,'#1f9a50');for(const x of [-46,38])for(const y of [-108,-12])ret(x,y,8,8,'#f4e4c0')});
    S.pranchas=sprite(130,170,65,166,()=>{[[-34,'#ff5a7a','#fff'],[0,'#1fa3d2','#ffe14a'],[34,'#ffc928','#e0401f']].forEach(([x,a,b],i)=>{elipse(x,-78,17,76,a,'#1c1408',(i-1)*.05,4);elipse(x-5,-90,4,50,'rgba(255,255,255,.55)');ret(x-15,-88,30,9,b);ret(x-15,-70,30,5,b);linha([[x,-148],[x,-8]],b,2)});ret(-60,-46,120,9,'#2c1a0a');ret(-58,-44,116,5,'#a8713e')});},
  ceu(t,p,e,i,go,v){g.drawImage(this.ceuA,0,0);g.globalAlpha=i;g.drawImage(this.ceuB,0,0);g.globalAlpha=1;const sx=-v*34,x=404+sx*.4,y=mix(HOR-120,HOR-86,i);
    luz(x,y,230,230,'#fff0a0',.6+p.v*.3*e);soma(.2+p.v*.18,()=>{for(let k=0;k<14;k++){const a=k/14*TAU+t*.12;poli([[x+Math.cos(a-.05)*56,y+Math.sin(a-.05)*56],[x+Math.cos(a)*(170+(k%2)*50+p.v*26),y+Math.sin(a)*(170+(k%2)*50+p.v*26)],[x+Math.cos(a+.05)*56,y+Math.sin(a+.05)*56]],'#ffe27a')}});
    const r=44+p.v*3*e;elipse(x,y,r+4,r+4,'#fff6c8');elipse(x,y,r,r,'#ffd23a');elipse(x-6,y-6,r*.74,r*.74,'#ffe57a');
    g.globalAlpha=.95;rola(this.n1,t*6+sx*.6,16);rola(this.n2,t*11+sx,120);g.globalAlpha=1;rola(this.morro,sx,HOR-176);
    rola(this.mar,Math.sin(t*.5)*14+sx*1.2,HOR-42);for(let k=0;k<46;k++){const q=rnd(k+2),b=Math.sin(t*3+k*2);if(b>0)ret(mod(rnd(k)*W+t*8*(1+q),W),HOR-40+q*40,(6+q*20)*b,2,Math.abs(rnd(k)*W-x)<90?'#fff3a6':'#d4f6ff')}
    const bx=mod(t*7+60,W+100)-50,by=HOR-34+Math.sin(t*1.5)*2;poli([[bx-22,by],[bx+22,by],[bx+14,by+9],[bx-15,by+9]],'#c4312c','#1c1408',2);poli([[bx,by-3],[bx,by-46],[bx+20,by-5]],'#fff','#1c1408',2);poli([[bx-3,by-3],[bx-3,by-38],[bx-17,by-5]],'#ffe14a','#1c1408',2);
    for(let k=0;k<4;k++){const o=mod(t*(.12)+k/4,1);g.globalAlpha=Math.sin(o*3.14);const q=[];for(let m=0;m<=20;m++)q.push([m*27,HOR-26+o*28+Math.sin(m*.9+k*3+t)*2.5]);linha(q,'#ffffff',2+o*3);g.globalAlpha=1}
    for(let k=0;k<7;k++){const q=mod(rnd(k)*700+t*(20+k*4),W+80)-40,h=40+rnd(k+3)*110+Math.sin(t+k)*8,f=Math.sin(t*8+k*2)*6;linha([[q-11,h-f],[q-4,h-3],[q,h],[q+4,h-3],[q+11,h-f]],'#26324a',3)}
    if(go<1.2)for(let k=0;k<5;k++){const q=clamp(go/1.2*1.3-k*.06),fx=[70,190,310,430,500][k],fy=60+rnd(k+Math.floor(t/9))*90;if(q<=0||q>=1)continue;for(let m=0;m<18;m++){const a=m/18*TAU,d=(1-(1-q)**2)*62;g.globalAlpha=1-q;ret(fx+Math.cos(a)*d-2,fy+Math.sin(a)*d+q*q*18-2,5,5,['#ffd84a','#fff','#ff7a1f'][m%3])}g.globalAlpha=1}},
  neblina(t,p,e,i){const q=g.createLinearGradient(0,HOR-12,0,HOR+60);q.addColorStop(0,'rgba(255,244,214,0)');q.addColorStop(.25,'rgba(255,244,214,.75)');q.addColorStop(1,'rgba(255,236,190,0)');g.fillStyle=q;g.fillRect(-12,HOR-12,W+24,72)},
  mascote(t){this.pessoa(t,.6,1,false)},
  nObjetos:6,
  pessoa(t,v,k,tambor){const q=v*10,b=Math.floor(t*M.bpm/60+k)%2?1:-1,pele=['#8a5230','#c98a5a','#5c3820','#e8b48a'][mod(k,4)],E='#1c1408',r=['#ff5a7a','#ffd23a','#4aa8ff','#a45cff'][mod(k>>1,4)];
    for(const s of [-1,1]){membro([[s*8,-50-q],[s*(17+q*.5),-28-q*.4],[s*14,-3]],pele,10);elipse(s*17,-3,10,5,'#fff',E,0,2)}poli([[-20,-70-q],[20,-70-q],[23,-38-q],[3,-40-q],[0,-46-q],[-3,-40-q],[-23,-38-q]],'#1fa3d2',E);for(let i=0;i<4;i++)estrela(-15+i*10,-54-q,4,'#fff',null);
    poli([[-23,-112-q],[23,-112-q],[18,-66-q],[-18,-66-q]],r,E);for(let y=-104;y<-70;y+=12)ret(-19,y-q,38,4,'rgba(255,255,255,.6)');
    if(tambor){poli([[-32,-84-q],[32,-84-q],[27,-40-q],[-27,-40-q]],'#c4312c',E);elipse(0,-84-q,32,9,'#fff4d8',E);for(let i=0;i<5;i++)linha([[-28+i*14,-78-q],[-22+i*11,-44-q]],'#ffe14a',3);for(const s of [-1,1]){const h=s===b?v*26:26-v*10;membro([[s*22,-106-q],[s*38,-90-q],[s*18,-92-q-h]],pele,9);linha([[s*18,-92-q-h],[s*4,-86-q-h*.3]],'#e0a45c',5)}}
    else for(const s of [-1,1]){const h=s===b?1:.35;membro([[s*22,-106-q],[s*42,-106-q-h*14],[s*38,-116-q-h*42]],pele,9);elipse(s*38,-118-q-h*44,7,7,pele,E)}
    elipse(0,-132-q,17,19,pele,E);if(k%2){elipse(0,-146-q,21,12,'#26160c',E);elipse(-12,-134-q,7,12,'#26160c');elipse(12,-134-q,7,12,'#26160c')}else{elipse(0,-144-q,30,7,'#ecd092',E);poli([[-15,-145-q],[-12,-160-q],[12,-160-q],[15,-145-q]],'#ecd092',E);ret(-14,-149-q,28,4,'#c4312c')}
    ret(-12,-136-q,10,6,E);ret(2,-136-q,10,6,E);ret(-3,-135-q,6,2,E);ret(-10,-135-q,3,2,'#7fe9ff');ret(4,-135-q,3,2,'#7fe9ff');linha([[-6,-123-q],[0,-120-q],[6,-123-q]],'#fff',3)},
  objeto(tp,t,v,k,lado){const S=this.s;
    if(tp===0){const z=.95+rnd(k)*.35,s=Math.sin(t*1.7+k)*.06;g.scale(z,z);poe(S.tronco);for(let i=0;i<8;i++){const a=-Math.PI+i*Math.PI/7;poe(S.folha,10,-180,1,(Math.cos(a)<0?-1:1)*(Math.sin(a)*.95+.25+s+v*.05)*1,Math.cos(a)<0?-1:1)}for(const [x,y] of [[2,-172],[16,-168],[9,-160]]){elipse(x,y,8,9,'#6b4020','#1c1408',0,2);ret(x-4,y-4,3,3,'#c99058')}}
    else if(tp===1){const c=['#ff4a4a','#1fa3d2','#ff9a1f'][mod(k,3)];elipse(20,-4,60,10,'#ffd9ec','#1c1408',0,2);for(let i=0;i<5;i++)ret(-26+i*20,-9,10,10,'#ff7ac0');linha([[0,0],[4,-120]],'#1c1408',9);linha([[0,0],[4,-120]],'#f0e0c0',5);for(let i=0;i<6;i++){const a=-78+i*27,b=a+27;poli([[4,-142-v*6],[4+a,-92+Math.abs(a+13)*.1],[4+(a+b)/2,-86+Math.abs(a+13)*.12],[4+b,-92+Math.abs(b-13)*.1]],i%2?'#fff':c,'#1c1408',2)}elipse(4,-144-v*6,5,5,'#ffe14a','#1c1408',0,2)}
    else if(tp===2)this.pessoa(t,v,k,false);else if(tp===3){if(k%2)this.pessoa(t,v,k,true);else{poe(S.caixa);for(const [y,r] of [[-82,17],[-32,24]]){const q=r+v*4;elipse(0,y,q,q,'#1c1408','#f4e4c0');elipse(0,y,q*.65,q*.65,'#3a3028');elipse(0,y,q*.3,q*.3,'#ffe14a')}for(let i=0;i<3;i++){const f=mod(t*.6+i/3,1);g.globalAlpha=1-f;const nx=30+Math.sin(f*7+i)*16+i*8,ny=-120-f*70;elipse(nx,ny,6,5,'#1c1408');linha([[nx+5,ny],[nx+5,ny-18],[nx+13,ny-14]],'#1c1408',3);g.globalAlpha=1}}}
    else if(tp===4){poe(S.quiosque);texto('BEACH BAR',0,-150,2,'#ffe14a')}else poe(S.pranchas)},
  poste(t,v,k,lado){const c=['#ff4a4a','#ffd23a','#1fa3d2','#ff7ac0'][mod(k,4)],s=Math.sin(t*4+k);linha([[0,0],[0,-54]],'#1c1408',9);linha([[0,0],[0,-54]],'#d9a85c',5);for(let i=0;i<3;i++)ret(-3,-14-i*15,6,2,'#8a5a30');poli([[1,-54],[27+s*2,-46-v*5+s*2],[1,-32]],c,'#1c1408',2);poli([[3,-50],[14,-46-v*2],[3,-42]],'rgba(255,255,255,.6)');elipse(0,-57,5,5,'#fff6c8','#1c1408',0,2)},
  particula(x,y,d,vida,i,c,r){const z=(6+r*9)*vida+3;if(i%2){elipse(x,y,z*.7,z,'#4cc8dc','#0a5f9c',0,2);ret(x-z*.3,y-z*.5,3,4,'#fff')}else for(let k=0;k<4;k++)elipse(x+Math.cos(k*1.57+d*6)*z*.6,y+Math.sin(k*1.57+d*6)*z*.6,z*.5,z*.5,k%2?c[2]:'#fff')},
  frente(t,p,e,i){for(let k=0;k<16;k++){const f=mod(t*(.07+rnd(k)*.07)+rnd(k+9),1),x=mod(rnd(k+2)*W+f*150+Math.sin(t+k)*20,W),y=f*H;g.save();g.translate(x,y);g.rotate(t*1.4+k);g.globalAlpha=Math.sin(f*3.14)*.85;elipse(0,0,8,4,['#ff8ac0','#fff','#ffd23a'][k%3]);elipse(1,-1,4,1.5,'rgba(255,255,255,.6)');g.restore()}},
  apertador(cor,a){return sprite(230,370,115,300,()=>{const E='#2a1408',c=cor[0];
    elipse(4,-104,72,132,'#1c1408');elipse(0,-108,70,130,cor[1],E,0,4);elipse(0,-111,62,121,c);for(let y=-225;y<14;y+=13)for(let x=-60;x<64;x+=13){if((x/60)**2+((y+111)/117)**2<.88)ret(x+(y&1?6:0),y,5,5,rgba(cor[2],.55))}linha([[-52,-60],[-61,-112],[-46,-184]],cor[2],3);
    poli([[-40,84],[-38,-40],[-50,-110],[-48,-158],[-26,-176],[30,-168],[50,-140],[46,-92],[34,-40],[36,84]],'#c98a5a',E,5);poli([[-34,84],[-31,-40],[-42,-110],[-39,-150],[-18,-160],[-8,-60],[-12,84]],'#e6ae7e');poli([[34,-40],[45,-92],[47,-136],[34,-150],[26,-90],[24,84],[34,84]],'#a4683e');
    for(const [x1,y1,x2,y2] of [[-22,-152,-8,-70],[-2,-154,2,-74],[16,-150,10,-76],[31,-140,17,-80]]){linha([[x1,y1],[x2,y2]],'#a4683e',4);linha([[x1-3,y1],[x2-2,y2]],'#f2c79c',2)}
    [[-34,-190,20,25],[-7,-194,13,19],[13,-187,12,17],[30,-176,11,15],[45,-161,10,13]].forEach(([x,y,rx,ry],i)=>{const q=a?5:0;elipse(x,y+q,rx,ry,'#c98a5a',E,(i-1)*.06,4);elipse(x-rx*.25,y+q-2,rx*.6,ry*.66,'#e6ae7e');linha([[x-rx*.5,y+q+ry*.35],[x+rx*.5,y+q+ry*.35]],'#a4683e',2);elipse(x,y+q-ry*.5,rx*.62,ry*.42,c,E,0,2.5);elipse(x-rx*.2,y+q-ry*.62,rx*.25,ry*.14,'#fff')});
    for(const pts of [[[-22,-168],[-34,-140],[-58,-96]],[[-22,-168],[10,-140],[54,-100]]]){linha(pts,E,24);linha(pts,cor[1],17);linha(pts,c,10);linha(pts.map(([x,y])=>[x-2,y-3]),cor[2],3)}elipse(-22,-169,10,10,cor[1],E);elipse(-23,-171,5,5,'#fff');
    for(let i=0;i<9;i++){const x=-36+i*9,y=-26+Math.sin(i/8*3.14)*9;elipse(x,y,6,6,['#ffe14a','#fff','#1fa3d2'][i%3],E,0,2);elipse(x-1,y-2,2,2,'#fff')}linha([[-6,-18],[-6,-6]],E,3);estrela(-6,0,9,'#ffe14a',E)},{grao:.13,vol:.3})}
};
