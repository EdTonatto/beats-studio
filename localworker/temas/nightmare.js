/* NIGHTMARE - an original clockwork dreamkeeper trapped in its own dream.
   Uses isolated vocal amplitude (s.vocal), never the gameplay notes, for its mouth. */
TEMAS.nightmare=(()=>{
const E='#141b25',{li,cx}=KIT;
const P=[
 {sky:['#7eabc8','#c5d6df','#fff0cd'],struct:'#657a91',deep:'#3c4b63',light:'#fff0cc',face:'#e9e0c9',rim:'#aa8066',accent:'#568da0',glow:'#fff2be',road:['#303e50','#415568','#526879'],ground:['#697f8d','#a2b1b2','#d0c7ac'],fog:'#b5c4cd'},
 {sky:['#162b42','#345266','#91b2af'],struct:'#31495c',deep:'#182736',light:'#c6e6de',face:'#add0ce',rim:'#527d83',accent:'#b2d6bf',glow:'#a9ffde',road:['#1a2a35','#253f4a','#32515a'],ground:['#243f48','#365d60','#698581'],fog:'#3b7777'},
 {sky:['#261723','#54212c','#c84f3d','#f2a270'],struct:'#633137',deep:'#281a25',light:'#ffd5a0',face:'#e8a77d',rim:'#72383f',accent:'#ff6e52',glow:'#ffe1a0',road:['#241d2a','#352632','#4d3037'],ground:['#311c27','#602f36','#a84c3e'],fog:'#8a3b43'}
];
const box=(x,y,w,h,r,c,stroke=E,lw=4)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=c;g.fill();if(stroke){g.strokeStyle=stroke;g.lineWidth=lw;g.stroke()}};
const stroke=(pts,col,width)=>linha(pts,col,width);
const star=(x,y,r,c)=>poli([[x,y-r],[x+r*.22,y-r*.22],[x+r,y],[x+r*.22,y+r*.22],[x,y+r],[x-r*.22,y+r*.22],[x-r,y],[x-r*.22,y-r*.22]],c,E,2);
function eyes(x,y,m,a,k=1){let p=P[m];for(const q of [-1,1]){
 let xx=x+q*12*k;
 if(a===2){stroke([[xx-6*k,y],[xx+6*k,y]],E,3*k);continue}
 elipse(xx,y,7*k,9*k,m===2?p.glow:'#fff6e4',E,0,2.5*k);elipse(xx+q*1.2*k,y+1,3*k,5*k,E);elipse(xx-1.5*k,y-3*k,1.5*k,2*k,'#fff');
 if(m)stroke([[xx-q*7*k,y-13*k],[xx+q*7*k,y-9*k]],E,3*k)
 }}
function little(k,m,a,c){const p=P[m],y=a?-7:0,arm=m===2?p.rim:p.struct;
 for(const q of [-1,1]){li([[q*11,-16],[q*(a?20:13),-4]],arm,7);elipse(q*(a?23:15),-3,9,5,arm,E,0,3);li([[q*19,-47+y],[q*31,-42+y],[q*(a?42:29),a?-68:-22]],arm,5)}
 if(k===0){ // lantern
  box(-23,-82+y,46,70,7,p.rim);box(-17,-74+y,34,53,6,p.glow,E,3);
  poli([[-31,-80+y],[31,-80+y],[12,-99+y],[-12,-99+y]],p.struct,E,4);
  if(m===2){poli([[-10,-97+y],[0,-119+y],[11,-98+y]],p.accent,E,3)}
  eyes(0,-54+y,m,a);box(-6,-34+y,12,a?10:4,2,E,null)
 }else if(k===1){ // rag doll
  poli([[-22,-20+y],[22,-20+y],[16,-62+y],[-16,-62+y]],p.rim,E,4);
  elipse(0,-77+y,28,27,p.face,E,0,4);for(let i=0;i<5;i++)stroke([[-22+i*9,-99+y],[-25+i*11,-114+y]],p.struct,6);
  eyes(0,-78+y,m,a);stroke([[-8,-65+y],[8,-65+y]],E,3);for(let i=-1;i<=1;i++)stroke([[i*6,-69+y],[i*6,-61+y]],E,2)
 }else if(k===2){ // bent key
  elipse(0,-87+y,25,26,p.rim,E,0,4);elipse(0,-87+y,13,13,p.deep,E,0,3);
  box(-7,-66+y,14,52,3,p.face);box(3,-29+y,21,13,2,p.face);box(3,-43+y,13,11,2,p.face);
  eyes(0,-91+y,m,a,.72);if(m)stroke([[-18,-104+y],[2,-116+y],[18,-108+y]],p.accent,4)
 }else{ // moth
  for(const q of [-1,1]){poli([[q*5,-54+y],[q*(a?44:31),-91+y],[q*39,-39+y],[q*14,-19+y]],p.rim,E,4);elipse(q*24,-54+y,6,9,p.glow,E,0,2)}
  elipse(0,-44+y,17,31,p.face,E,0,4);eyes(0,-57+y,m,a,.8);for(const q of [-1,1])li([[q*7,-70+y],[q*16,-87+y]],p.struct,4)
 }}
function trunk(m,a,c){const p=P[m];box(-40,-72,80,69,8,p.struct,E,5);box(-40,-76,80,26,9,p.rim,E,5);
 for(let q of [-1,1]){box(q*25-4,-72,8,65,1,p.deep,E,2)}box(-8,-56,16,20,3,p.glow,E,3);elipse(0,-47,2.8,4,E);
 if(m>0)for(let i=0;i<3;i++)stroke([[-21+i*17,-24],[-11+i*17,-38],[-16+i*17,-46]],p.accent,2)}
function landmark(m,k){const p=P[m];return {w:255,h:400,luz:p.glow,d(a,c){
 if(k===0){ // gothic clock tower
  poli([[-80,0],[80,0],[63,-278],[-63,-278]],p.struct,E,6);for(let i=0;i<4;i++){const yy=-40-i*60;box(-35,yy-44,70,44,7,p.deep,E,4);for(let q of [-1,1])stroke([[q*18,yy-40],[q*18,yy-5]],p.rim,4)}
  box(-77,-300,154,60,7,p.rim,E,5);elipse(0,-270,27,27,p.face,E,0,5);
  for(let i=0;i<8;i++){const z=i*TAU/8;stroke([[Math.cos(z)*20,-270+Math.sin(z)*20],[Math.cos(z)*24,-270+Math.sin(z)*24]],E,3)}
  stroke([[0,-270],[a?15:-14,-282]],E,5);stroke([[0,-270],[0,-290]],E,4);poli([[-90,-305],[90,-305],[0,-394]],p.deep,E,6);elipse(0,-389,8,8,p.glow,E,0,3);
  if(m===2)for(let q of [-1,1])poli([[q*39,-325],[q*82,-367],[q*63,-286]],p.rim,E,4);
 }else{ // monumental barred doorway, broken into a mouth-like arch
  for(let q of [-1,1]){box(q*82-29,-254,58,254,3,p.struct,E,6);for(let i=0;i<5;i++)stroke([[q*82-24,-25-i*46],[q*82+24,-25-i*46]],p.deep,5);poli([[q*110,-258],[q*54,-258],[q*82,-344]],p.rim,E,5)}
  g.beginPath();g.moveTo(-66,-256);g.quadraticCurveTo(0,-392,66,-256);g.lineWidth=30;g.strokeStyle=E;g.stroke();g.lineWidth=19;g.strokeStyle=p.rim;g.stroke();
  for(let i=-2;i<=2;i++)stroke([[i*23,-262+(Math.abs(i)*6)],[i*23,0]],m===2?p.accent:p.deep,5);
  elipse(0,-279,23,25,p.glow,E,0,5);elipse(0,-279,8,17,E)
 }
}}}
function flyer(m,k){const p=P[m];return{w:100,h:90,modo:['','gira','sobe'][k],ritmo:7+k*2,d(a,c){
 if(k===0){for(let q of [-1,1])poli([[q*4,0],[q*(a?44:33),-21],[q*37,8],[q*10,11]],p.rim,E,3);elipse(0,0,9,17,p.face,E,0,3);elipse(0,-11,7,6,p.glow,E,0,2)}
 else if(k===1){elipse(0,0,21,21,p.rim,E,0,3);elipse(0,0,12,12,p.deep,E,0,3);for(let i=0;i<8;i++){const q=i*TAU/8;g.save();g.rotate(q);ret(-4,-28,8,9,p.face);g.restore()}}
 else{star(0,0,12,p.glow);star(21,-13,6,p.face);star(-17,19,7,p.accent)}
}}}
function shoe(m,cor,a){const p=P[m],[base,dark,light]=cor;return sprite(230,370,115,300,()=>{
 const sole=()=>{g.beginPath();g.moveTo(-43,8);g.bezierCurveTo(-53,-43,-59,-94,-70,-139);g.bezierCurveTo(-76,-179,-39,-218,7,-234);g.bezierCurveTo(51,-249,78,-217,66,-177);g.bezierCurveTo(58,-143,37,-112,43,-77);g.bezierCurveTo(48,-47,49,-13,42,7);g.quadraticCurveTo(0,29,-43,8);g.closePath()};
 sole();g.strokeStyle=E;g.lineWidth=22;g.stroke();g.strokeStyle=p.rim;g.lineWidth=12;g.stroke();g.fillStyle=base;g.fill();g.lineWidth=4;g.strokeStyle=E;g.stroke();
 g.save();sole();g.clip();elipse(-58,-130,20,82,dark);poli([[-80,-190],[83,-205],[83,-252],[-88,-252]],light,E,5);
 for(let i=0;i<5;i++){let y=-120+i*17;li([[-25,y],[24,y-12]],m===0?p.face:p.glow,7,3)}
 if(m===0){for(let i=0;i<6;i++)stroke([[-52,-100+i*13],[-42,-107+i*13]],p.face,3)}
 if(m>0){box(-59,-102,17,50,4,p.rim,E,3);for(let i=0;i<3;i++)elipse(-50,-92+i*16,4,4,p.glow,E,0,2)}
 if(m===2){for(let i=0;i<5;i++)poli([[-48+i*22,-213],[-37+i*22,-230],[-31+i*22,-211]],p.glow,E,3)}
 g.restore();
 elipse(0,-12,37,26,dark,E,0,4);poli([[-29,84],[-27,-18],[-16,-31],[16,-31],[27,-18],[29,84]],p.deep,E,5);stroke([[-16,77],[-16,-12]],p.struct,7);
 for(const q of [-1,1]){const x=q*17+1,y=-175;if(a===2)stroke([[x-11,y],[x+11,y]],E,5);else{elipse(x,y,13,16,p.light,E,0,4);elipse(x+2,y+(a===1?-3:2),5,8,E);elipse(x-1,y-5,2,3,'#fff')}if(m>0)stroke([[x-q*13,y-25],[x+q*13,y-16]],E,5)}
 if(a===1)elipse(1,-143,11,13,E,p.deep,0,3);else stroke([[-11,-144],[1,-139],[13,-146]],E,4);
 },{grao:.12,vol:.2})}
function world(m){const p=P[m];return {
 nome:['The quiet dream','The endless corridor','The nightmare machine'][m],onda:p.glow,nevoa:p.fog,nevoaMax:[.32,.55,.62][m],amb:1,vinheta:[.19,.44,.5][m],
 pistaPx(u,v,x,y){let a=borda(u),n=fbm(u,v,24,72,2);if(a>=276)return this.chaoPx(u*.644,v,x,y);if(a>236){let j=mod(v*28,1);if(a<241||a>272)return rgb(p.deep);return rgb(j<.13?p.deep:j<.54?p.rim:p.struct)}
 if(a<3&&mod(v*17,1)<.48)return rgb(p.rim);if(mod(v*23,1)<.04)return rgb(p.deep);return pal(p.road,n*.8+.1,x,y)},
 chaoPx(u,v,x,y){const w=mod(u*(m===2?8:12)+Math.floor(v*17)*.5,1),q=mod(v*17,1),n=fbm(u,v,36,70,2);
 if(w<.048||q<.053)return rgb(p.deep);if(m===2&&fbm(u,v,5,9,2)>.68&&q<.15)return rgb(p.accent);return pal(p.ground,n*.83+.07,x,y)},
 prepara(){this.bg=ceuDe(p.sky,.1);this.cloud=nuvens(HOR-50,6,.42,m===0?['#bad1df','#e6e5d3','#faf5e5']:m===1?['#243b4c','#41656a','#6d9290']:['#4c2131','#8e303a','#c56245'],.75)},
 ceu(t,b,e,i,go,v){g.drawImage(this.bg,0,0);
 const mx=m===0?432:105,my=67;elipse(mx,my,45+b.v*3,45+b.v*3,p.glow,E,0,3);if(m)elipse(mx+13,my-9,38,38,p.sky[0]);
 rola(this.cloud,t*(m?16:5)-v*12,-12);
 for(let j=0;j<13;j++){const x=j*47-30,ht=30+rnd(j+70)*69,yy=HOR-ht;
  ret(x,yy,39,ht+4,p.struct);poli([[x-4,yy],[x+43,yy],[x+18,yy-29]],p.deep);
  for(let k=0;k<3;k++)elipse(x+19,yy+13+k*15,4,7,m===2?p.accent:p.light);
 }
 if(m>0)for(let j=0;j<9;j++){const q=mod(j*.13+t*.13,1),x=rnd(j*51)*W,y=HOR*(1-q);g.globalAlpha=(1-q)*.56;star(x,y,3+q*5,p.glow);g.globalAlpha=1;}
 if(m===2){for(let q of [-1,1]){g.save();g.globalAlpha=.3;poli([[W/2+q*65,HOR],[W/2+q*240,0],[W/2+q*280,0],[W/2+q*85,HOR]],p.accent);g.restore()}}
 },neblina(){},
 nObjetos:5,objeto(tp,t,v,k){const a=mod(Math.floor(t*M.bpm/60+k),2);if(tp===4)trunk(m,a,k%2);else little(tp,m,a,k%2)},
 poste(t,v,k,lado){li([[0,0],[0,-44]],p.struct,7);box(-13,-65,26,26,4,p.rim,E,3);box(-8,-61,16,17,3,p.glow,E,2);if(m)luz(0,-53,30,30,p.glow,.25+v*.4)},
 plateia:[0,1,2,3].map(k=>({w:110,h:128,d(a,c){little(k,m,a,c)}})).concat([{w:96,h:95,fixo:1,d(a,c){trunk(m,a,c)}}]),
 marcos:[landmark(m,0),landmark(m,1)],voadores:[flyer(m,0),flyer(m,1),flyer(m,2)],
 particula(x,y,d,vida,i,c,r){const z=(5+r*12)*vida+2;g.save();g.translate(x,y);g.rotate(i+d*5);star(0,0,z,i%2?p.glow:c[0]);g.restore()},
 apertador(cor,a){return shoe(m,cor,a)}
}}
function protagonist(s){
 const m=s.mundo,p=P[m],t=s.t,b=s.bat||0,h=s.segura||0,release=s.solta<.5?Math.sin(s.solta/.5*Math.PI):0,
 voice=Math.max(0,Math.min(1,s.vocal||0)),trem=(s.vem||0)*8+h*2,fest=s.go<.75||s.fim>.2;
 g.save();g.translate(W/2+(rnd(Math.floor(t*30)+3)-.5)*trem,HOR+28-b*7-release*7);g.rotate(Math.sin(t*2.3)*(.012+.014*m));
 // Antler-like clock chimes; they spring up when a held note is released.
 for(const q of [-1,1]){
  const yy=-241-release*23;
  li([[q*68,-208],[q*91,-242],[q*102,yy-21]],p.rim,13,6);
  elipse(q*102,yy-22,27,18,p.rim,E,q*.45,5);elipse(q*102,yy-23,15,8,p.glow,E,q*.45,3);
  if(m===2)poli([[q*91,-242],[q*125,-292],[q*132,-239]],p.rim,E,5)
 }
 // The body is a brass clockwork hourglass with a pendulum, face, and a segmented jaw.
 for(const q of [-1,1]){
  const ax=q*(fest?150:142-h*37),ay=fest?-205:-101-h*80;
  li([[q*91,-145],[q*154,-125],[ax,ay]],p.rim,20,6);
  elipse(ax,ay,17,20,p.face,E,q*.2,5);
  for(let j=-1;j<=1;j++)stroke([[ax+j*7,ay-8],[ax+j*7,ay+5]],p.rim,2.5)
 }
 // clockwork frame
 poli([[-118,-223],[118,-223],[104,-177],[71,-121],[104,-62],[118,-12],[-118,-12],[-104,-62],[-71,-121],[-104,-177]],p.rim,E,8);
 poli([[-103,-211],[103,-211],[88,-177],[56,-121],[88,-62],[103,-24],[-103,-24],[-88,-62],[-56,-121],[-88,-177]],p.deep,E,5);
 box(-124,-226,248,21,7,p.face,E,6);box(-124,-29,248,22,7,p.face,E,6);
 // moving sand/pendulum and visual scars that accumulate with each world change
 const sand=16+20*Math.sin(t*1.1)**2;
 poli([[-78,-40],[78,-40],[40,-40-sand],[0,-68-sand*.55],[-35,-40-sand]],p.glow,E,3);
 for(let j=0;j<Math.min(7,(s.cena||0)+1);j++){const q=j%2?-1:1,yy=-205+Math.floor(j/2)*47;stroke([[q*111,yy],[q*92,yy+9],[q*100,yy+19]],m===2?p.accent:p.deep,4);}
 // highly legible face, clock face within upper glass
 elipse(0,-165,87,64,p.face,E,0,7);elipse(0,-165,77,55,p.face,p.rim,0,3);
 for(let j=0;j<4;j++){let q=j*TAU/4;elipse(Math.cos(q)*72,-165+Math.sin(q)*50,3.5,4,p.rim)}
 for(const q of [-1,1]){
  const x=q*34,y=-180;if(s.pisca){stroke([[x-15,y],[x+15,y]],E,6)}
  else{elipse(x,y,19,22,p.light,E,0,5);elipse(x+(s.olhar||0)*7,y+1,8,12,E);elipse(x-3+(s.olhar||0)*7,y-5,3.1,4,'#fff')}
  const press=Math.max(h,m*.28);stroke([[x-q*17,y-28+press*9],[x+q*16,y-29-press*8]],E,7);
 }
 // Mouth has only one driver: isolated vocals. The hold and beat never open it.
 if(voice>.065){
  const v=(voice-.065)/.935,rx=16+18*v,ry=4+25*v,y=-139+5*v;
  elipse(0,y,rx,ry,'#221725',E,0,4.5);
  g.save();g.beginPath();g.ellipse(0,y,rx-2,ry-2,0,0,TAU);g.clip();
  if(v>.20){elipse(0,y+ry*.75,rx*.72,ry*.47,'#c85f58');ret(-rx*.72,y-ry*.82,rx*1.44,Math.min(7,ry*.4),'#fff4d5')}
  g.restore()
 }else{stroke([[-25,-139],[-11,-136],[12,-136],[25,-139]],E,5)}
 if(m===2){for(const q of [-1,1]){poli([[q*79,-184],[q*112,-206],[q*104,-157]],p.accent,E,4)}}
 g.restore()
}
const worlds=[{...world(0),forca:0},{...world(1),forca:.55},{...world(2),forca:1}];
return {...worlds[0],mundos:worlds,versos:[],voz:[],sincronizaVoz:true,protagonista:protagonist,capaMundo:2,giro:.42,cenas:[0,1,2,1,2,2,2],
 cores:[['#72c5ec','#1d5877','#e1f6ff'],['#d34a61','#7a243c','#ffd6d5']],destaque:'#f7d790',barra:'#f2e2c1',
 intro:['OUTRUN','THE DREAM'],unidade:'STEPS',elogios:['KEEP GOING!'],ouroTxt:['AWAKE!'],
 icones:[()=>{poli([[-24,-35],[24,-35],[19,-16],[4,0],[19,16],[24,35],[-24,35],[-19,16],[-4,0],[-19,-16]],'#e1f6ff',E,5);poli([[-15,24],[15,24],[0,8]],'#72c5ec')},
 ()=>{elipse(0,-7,28,29,'#ffd6d5',E,0,5);elipse(-9,-12,7,9,E);elipse(9,-12,7,9,E);box(-16,16,32,14,3,'#ffd6d5',E,4);for(const j of [-1,0,1])stroke([[j*8,20],[j*8,28]],E,2)}],
 texBotao:(u,v)=>(fbm(u,v,5,6,2)-.5)*.24,
 mascote(t){g.save();g.translate(-W/2,-HOR-28);protagonist({mundo:2,t:.4,bat:0,segura:0,solta:9,vem:0,go:9,fim:0,cena:5,olhar:0,vocal:.86});g.restore()}
}
})();
