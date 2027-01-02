/* Hooligan: a city's quiet cassette player evolves into a fearless street sound system.
   Original character and scenery; no artist likeness, lyrics, or external media. */
TEMAS.hooligan=(()=>{
const E='#151c25',{li,cx}=KIT;
const P=[
 {sky:['#73cdd4','#b3e6dc','#f7e7ad'],wall:'#e9b986',shade:'#8d716a',light:'#ffebba',road:['#384c55','#496169','#567078'],ground:['#96766c','#b8967d','#d2b094'],main:'#e7d7b5',dark:'#8a8e7d',pop:'#db6359',lamp:'#f6c96a',glass:'#69c1ba',shadow:'#384c55'},
 {sky:['#121d42','#244f70','#4bbdb7'],wall:'#2b495c',shade:'#172c47',light:'#c6f5ed',road:['#182c3d','#213c4c','#2c5360'],ground:['#29424c','#396268','#488080'],main:'#a5d4c8',dark:'#406e78',pop:'#ff774e',lamp:'#75f4e4',glass:'#40b7ca',shadow:'#172c47'},
 {sky:['#281d2c','#944038','#f4a756'],wall:'#742f36',shade:'#2e2435',light:'#ffe3a1',road:['#25232b','#35313b','#48404b'],ground:['#62363d','#8c4a43','#bc7046'],main:'#e4a04a',dark:'#843b37',pop:'#ffde6a',lamp:'#ffbc5c',glass:'#f16e43',shadow:'#331e2a'}
];
const shape=(x,y,w,h,r,c,stroke=E,lw=4)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=c;g.fill();if(stroke){g.strokeStyle=stroke;g.lineWidth=lw;g.stroke()}};
const legs=(a,col)=>{for(const s of [-1,1]){li([[s*11,-19],[s*(a?20:12),-4]],col,7);elipse(s*(a?22:14),-3,10,5,col,E,0,3)}};
function littleFace(x,y,a,c){for(const s of [-1,1]){elipse(x+s*10,y,4,5,'#fff',E,0,2);elipse(x+s*10+1,y+1,2.2,3,E)}KIT.boca(x,y+10,6,a,c)}
function mascot(k,m,a,c){
 const p=P[m],y=a?-6:0;legs(a,p.shadow);for(const s of [-1,1])li([[s*19,-38+y],[s*30,-34+y],[s*(a?43:33),a?-64:-13]],p.pop,6);
 if(k===0){ // skate wheel
  elipse(0,-43+y,29,29,p.main,E,0,4);elipse(0,-43+y,20,20,p.dark,E,0,3);
  elipse(0,-43+y,13,13,p.pop,E,0,3);littleFace(0,-47+y,a,p.shadow);for(let i=0;i<6;i++){const q=i*TAU/6;elipse(Math.cos(q)*24,-43+y+Math.sin(q)*24,3,3,p.light)}
 }else if(k===1){ // mailbox with headphones
  shape(-27,-80+y,54,69,12,p.main);ret(-22,-74+y,44,12,p.dark);ret(-17,-67+y,34,5,E);littleFace(0,-42+y,a,p.shadow);
  if(m){for(const s of [-1,1])shape(s*25-6,-64+y,12,35,4,p.pop);g.beginPath();g.arc(0,-68+y,30,Math.PI,0);g.strokeStyle=E;g.lineWidth=7;g.stroke()}
  else poli([[-30,-79+y],[-30,-100+y],[-10,-96+y],[-10,-80+y]],p.pop,E,3)
 }else if(k===2){ // spray can, originally a chalk marker
  shape(-19,-73+y,38,61,7,p.glass);shape(-16,-78+y,32,16,4,p.pop);shape(-7,-88+y,14,13,3,p.light);ret(-18,-26+y,36,10,p.dark);littleFace(0,-43+y,a,p.shadow);
  if(m)for(let i=0;i<3;i++)elipse((i-1)*13,-96-y-i*4,5,3,p.lamp)
 }else{ // pigeon with scarf, then street dancer with cap
  elipse(0,-33+y,27,24,p.main,E,0,3.5);elipse(10,-57+y,20,19,p.light,E,0,3.5);poli([[27,-61+y],[43,-53+y],[27,-48+y]],p.pop,E,3);elipse(14,-61+y,5,6,E);elipse(12,-63+y,1.5,1.5,'#fff');
  poli([[-20,-35+y],[-39,-56+y-(a?10:0)],[-36,-15+y],[-8,-17+y]],p.dark,E,3);li([[-7,-46+y],[20,-42+y]],p.pop,9);poli([[3,-40+y],[12,-39+y],[2,-20+y]],p.pop,E,2);
  if(m){poli([[-9,-73+y],[22,-77+y],[35,-70+y],[-11,-67+y]],p.dark,E,3);linha([[7,-72+y],[39,-71+y]],p.pop,6)}
 }
}
function crate(m,a,c){const p=P[m];for(let i=0;i<3;i++){const x=i%2?5:-5,y=-i*26;shape(x-34,y-25,68,25,3,i===1?p.dark:p.wall);ret(x-28,y-21,56,4,p.light);for(let j=0;j<4;j++)ret(x-25+j*15,y-12,7,5,p.shadow)}}
function landmark(m,k){const p=P[m];return {w:240,h:380,luz:p.lamp,d(a,c){
 if(k===0){ // recognizable water tower becomes dance rig
  for(const s of [-1,1]){li([[s*72,0],[s*43,-214]],p.dark,12);li([[s*70,-34],[-s*40,-191]],p.shade,7)}
  cx(0,-214,155,14,p.shade,5);shape(-75,-319,150,102,13,p.wall,E,6);elipse(0,-317,75,19,p.light,E,0,5);
  for(let i=-2;i<=2;i++)linha([[i*25,-307],[i*25,-224]],p.shade,4);
  if(m){for(const s of [-1,1]){shape(s*43-31,-304,62,67,5,p.shadow);elipse(s*43,-269,23,23,p.glass,E,0,4);elipse(s*43,-269,9+a*4,9+a*4,p.light,E,0,3)}}
  else{elipse(0,-269,25,25,p.glass,E,0,4);poli([[0,-288],[8,-268],[18,-260],[-15,-260]],p.light,E,3)}
  if(m===2){for(const s of [-1,1]){li([[s*52,-321],[s*98,-366]],p.dark,8);elipse(s*101,-372,19,13,a?p.light:p.lamp,E,0,4)}}
 }else{
  // tall stacked brick storefront / lighting tower
  KIT.predio(a,164,289,p.wall,p.shade,[p.glass,p.light],k+m*7,{dx:26,dy:38});
  for(let i=0;i<4;i++)li([[-82,-54-i*62],[82,-54-i*62]],p.shade,4,2);
  shape(-64,-330,128,39,5,p.dark,E,4);
  for(let i=0;i<5;i++)elipse(-47+i*23,-311,7,7,(a+i)%2?p.lamp:p.glass,E,0,2.5);
  if(m){for(const s of [-1,1]){li([[s*53,-330],[s*69,-365]],p.dark,6);elipse(s*69,-369,10,12,p.lamp,E,0,3)}}
  else{poli([[-68,-331],[68,-331],[52,-365],[-52,-365]],p.pop,E,5)}
 }
}}}
function flying(m,k){const p=P[m];return {w:104,h:89,modo:['','gira','sobe'][k],ritmo:6+k*2,d(a,c){
 if(k===0){KIT.asas(a,.72,p.main,p.light);elipse(0,0,18,13,p.dark,E,0,3);elipse(10,-5,9,8,p.light,E,0,2);poli([[18,-5],[29,-1],[18,4]],p.pop,E,2)}
 else if(k===1){poli([[-30,-18],[30,-18],[17,22],[-19,22]],p.main,E,3);shape(-17,-12,34,20,3,p.dark,E,2);for(const s of [-1,1])elipse(s*9,-2,6,6,p.pop,E,0,2);ret(-13,13,26,3,p.light)}
 else{for(let i=0;i<3;i++){const x=(i-1)*13;g.save();g.translate(x,8-i*9);g.rotate(a?.4:-.3);poli([[0,-20],[9,-4],[15,0],[0,14],[-15,0],[-9,-4]],i%2?p.pop:p.light,E,2.5);g.restore()}}
}}}
function shoe(m,cor,a){const p=P[m],[base,shadow,light]=cor;return sprite(230,370,115,300,()=>{
 const sole=()=>{g.beginPath();g.moveTo(-41,12);g.bezierCurveTo(-55,-37,-60,-83,-73,-133);g.bezierCurveTo(-81,-178,-42,-212,4,-232);g.bezierCurveTo(44,-249,74,-228,67,-181);g.bezierCurveTo(61,-149,39,-112,44,-80);g.bezierCurveTo(48,-48,50,-17,43,9);g.quadraticCurveTo(0,28,-41,12);g.closePath()};
 sole();g.strokeStyle=E;g.lineWidth=21;g.stroke();g.strokeStyle=m===0?'#e0d9c4':m===1?'#5b7b82':'#3c2529';g.lineWidth=13;g.stroke();g.fillStyle=base;g.fill();g.strokeStyle=E;g.lineWidth=4;g.stroke();
 g.save();sole();g.clip();elipse(-57,-132,20,81,shadow);poli([[-90,-184],[78,-210],[90,-253],[-86,-253]],light,E,5);
 for(let i=0;i<5;i++)li([[-27,-118+i*16],[27,-129+i*16]],m===0?'#fff6d9':p.lamp,7,3);
 if(m>0)for(let i=0;i<3;i++){const x=-58+i*5;li([[x,-100+i*15],[x+19,-103+i*15]],p.pop,6,2)}
 g.restore();
 elipse(0,-12,37,26,shadow,E,0,4);poli([[-28,84],[-27,-16],[-15,-29],[16,-29],[27,-16],[28,84]],p.shadow,E,5);linha([[-15,76],[-15,-13]],p.dark,7);
 for(const s of [-1,1]){const x=s*19+1,y=-174;if(a===2)linha([[x-12,y],[x+12,y]],E,5);else{elipse(x,y,14,15,'#fff',E,0,4);elipse(x+2,y+(a===1?-3:2),6,8,E);elipse(x-1,y-5,2,3,'#fff')}if(m>0)linha([[x-s*12,y-24],[x+s*12,y-19]],E,5)}
 if(a===1)elipse(1,-143,13,10,p.shadow,E,0,4);else{g.beginPath();g.arc(1,-147,10,.3,Math.PI-.3);g.strokeStyle=E;g.lineWidth=4.5;g.stroke()}
 if(m===2)for(let i=0;i<3;i++)elipse(-49+i*17,-211,4,4,p.lamp,E,0,2);
 },{grao:.11,vol:.25})}
function makeWorld(m,forca){let p=P[m];return{
 nome:['Morning block','Midnight street','Festival takeover'][m],forca,onda:p.lamp,nevoa:p.sky[1],nevoaMax:[.36,.48,.52][m],amb:1,vinheta:[.15,.40,.44][m],
 pistaPx(u,v,x,y){let a=borda(u),n=fbm(u,v,32,64,2);if(a>=276)return this.chaoPx(u*.644,v,x,y);
 if(a>236){let z=mod(v*30,1);if(a<241||a>271)return rgb(p.shadow);return rgb(z<.5?p.wall:p.dark)}
 if(a<3&&mod(v*18,1)<.58)return rgb(p.glass);
 if(Math.abs(a-118)<4&&mod(v*32,1)<.1)return rgb(p.dark);
 return pal(p.road,n*.75+.1,x,y)},
 chaoPx(u,v,x,y){const q=mod(v*(m===1?25:18),1),k=mod(u*13+Math.floor(v*18)*.5,1),n=fbm(u,v,28,60,2);if(q<.055||k<.045)return rgb(p.shadow);return pal(p.ground,n*.77+.1,x,y)},
 prepara(){this.bg=ceuDe(p.sky,.08);this.cloud=nuvens(HOR-55,7,.5,m===0?['#f1d9b7','#fff4d5','#ffffff']:m===1?['#17233d','#30546a','#508993']:['#532e37','#9c5343','#e2a052'],m===0?.8:.6)},
 ceu(t,pulse,e,i,go,v){g.drawImage(this.bg,0,0);const satX=m===0?425:89,satY=m===0?72:91;
 elipse(satX,satY,39+3*pulse.v,39+3*pulse.v,m===0?'#fff8cc':m===1?'#b6f6e2':'#ffe098',null);
 if(m===1)elipse(satX+13,satY-9,35,35,p.sky[0]);rola(this.cloud,t*(m+1)*4-v*12,-8);
 for(let layer=0;layer<2;layer++){for(let j=0;j<12;j++){const x=j*51-30-layer*8,ht=30+rnd(j+layer*13)*72,yy=HOR-ht-layer*28;
 ret(x,yy,43,ht+layer*28,layer?p.wall:p.shade);
 for(let n=0;n<4;n++)for(let q=0;q<2;q++)if(rnd(j*33+n*4+q+layer)>.35)ret(x+7+q*17,yy+8+n*13,8,5,layer?p.dark:p.glass);
 if(j%3===0)ret(x+27,yy-14,3,14,p.dark)}}
 if(m===2){for(const s of [-1,1]){g.save();g.globalAlpha=.075+.12*pulse.v;poli([[W/2+s*210,285],[W/2+s*90+Math.sin(t*.8)*100,0],[W/2+s*30+Math.sin(t*.8)*100,0]],p.lamp);g.restore()}}
 },
 neblina(){},
 nObjetos:5,objeto(tp,t,v,k){const a=mod(Math.floor(t*M.bpm/60+k),2);if(tp===4)crate(m,a,k%2);else mascot(tp,m,a,k%2)},
 poste(t,v,k,lado){li([[0,0],[0,-47]],p.dark,6);cx(0,-47,24,17,p.wall,3);elipse(0,-56,8,7,p.lamp,E,0,2);if(m>0)luz(0,-55,28,28,p.lamp,v*.55)},
 plateia:[0,1,2,3].map(k=>({w:100,h:125,d(a,c){mascot(k,m,a,c)}})).concat([{w:96,h:110,fixo:1,d(a,c){crate(m,a,c)}}]),
 marcos:[landmark(m,0),landmark(m,1)],voadores:[flying(m,0),flying(m,1),flying(m,2)],
 particula(x,y,d,vida,i,c,r){const z=(6+r*13)*vida+2;g.save();g.translate(x,y);g.rotate(d*4+i);poli([[0,-z],[z*.6,0],[0,z],[-z*.6,0]],i%2?p.lamp:c[0],E,2);g.restore()},
 apertador(cor,a){return shoe(m,cor,a)}
 }}
// A wide, charismatic boombox: hold squeezes its speakers, release makes antenna bounce.
// The character reads as a music machine, not any performer.
function protagonist(s){
 const m=s.mundo,p=P[m],t=s.t,hold=s.segura||0,release=s.solta<.45?Math.sin(s.solta/.45*Math.PI):0,beat=s.bat||0,shake=(s.vem||0)*7;
 const x=W/2+(rnd(Math.floor(t*30))-.5)*shake,y=HOR+21-beat*8-release*5;
 g.save();g.translate(x,y);g.rotate(Math.sin(t*3)*(.015+.012*m));
 const armY=-122-hold*12,fest=s.go<.8||s.fim>.2;
 for(const q of [-1,1]){const xx=q*(160+18*beat),yy=fest?-226:armY-20*hold;
 li([[q*124,-125],[q*173,-105],[xx,yy]],p.dark,17,6);shape(xx-16,yy-10,32,30,9,p.main,E,5);if(m)ret(xx-10,yy+1,20,5,p.pop)}
 // antenna + handle, progressively taller
 li([[104,-220],[124,-260-release*15],[130,-285-release*16]],p.dark,5,5);elipse(130,-285-release*16,6,6,p.lamp,E,0,2);
 g.beginPath();g.roundRect(-75,-260-release*9,150,66,19);g.strokeStyle=E;g.lineWidth=19;g.stroke();g.strokeStyle=p.dark;g.lineWidth=10;g.stroke();
 shape(-147,-225,294,207,24,p.main,E,8);
 shape(-135,-208,270,45,8,p.dark,E,5);
 // equalizer display
 shape(-45,-200,90,20,4,p.shadow,E,3);
 for(let i=0;i<10;i++){const h=5+Math.floor((Math.sin(t*5+i*1.8)+1)*4+beat*6);ret(-39+i*8,-183-h,5,h,p.lamp)}
 for(const q of [-1,1]){
  elipse(q*91,-106,53,55,p.shadow,E,0,6);elipse(q*91,-106,43,45,p.dark,E,0,4);
  const k=1+beat*.12-hold*.11;elipse(q*91,-106,32*k,34*k,p.glass,E,0,4);elipse(q*91,-106,21*k,22*k,p.shadow,E,0,4);elipse(q*91-7,-113,7,7,p.light);
  for(let i=0;i<12;i++){const ang=i*TAU/12;elipse(q*91+46*Math.cos(ang),-106+48*Math.sin(ang),2.4,2.4,p.light)}
 }
 // eye pair in the top fascia; tracking the next button
 for(const q of [-1,1]){const xx=q*89,yy=-189;if(s.pisca)linha([[xx-13,yy],[xx+13,yy]],E,5);else{elipse(xx,yy,18,14,'#fff8e7',E,0,4);elipse(xx+(s.olhar||0)*6,yy+1,6,9,E);elipse(xx-2+(s.olhar||0)*6,yy-3,2,2,'#fff')}if(m)linha([[xx-q*14,yy-17],[xx+q*14,yy-11]],p.pop,6)}
 // Boca acompanha exclusivamente a energia da voz separada; sem voz, sorriso fechado.
 const vocal=Math.max(0,Math.min(1,s.vocal||0));
 if(vocal>.065){
  const mw=12+vocal*11,mh=3+vocal*18;
  elipse(0,-100,mw,mh,p.shadow,E,0,5);
  if(vocal>.30){g.save();g.beginPath();g.ellipse(0,-100,mw-2,mh-2,0,0,TAU);g.clip();
   elipse(0,-100+mh*.7,mw*.68,mh*.42,p.pop);
   ret(-mw*.69,-100-mh*.86,mw*1.38,Math.min(6,mh*.45),'#fff3dc');g.restore();}
 }else{g.beginPath();g.arc(0,-98,25,.2,Math.PI-.2);g.strokeStyle=E;g.lineWidth=6;g.stroke();}
 shape(-32,-69,64,24,4,p.dark,E,4);for(const q of [-1,1])elipse(22*q,-57,8,7,p.pop,E,0,3);
 // every scene adds one sewn street badge on the cabinet
 for(let j=0;j<Math.min(6,(s.cena||0)+1);j++){const xx=-114+j*43;shape(xx,-41,23,14,3,p.pop,E,2);ret(xx+4,-37,15,3,p.light)}
 if(m===2){for(const q of [-1,1]){poli([[q*139,-219],[q*167,-240],[q*158,-184]],p.pop,E,4);elipse(q*143,-153,6,6,p.lamp,E,0,2)}}
 g.restore()
}
const w0=makeWorld(0,0),w1=makeWorld(1,.55),w2=makeWorld(2,1);
// literal values retained for the publisher's intact format checker
const worlds=[{...w0,forca:0},{...w1,forca:.55},{...w2,forca:1}];
return {...worlds[0],mundos:worlds,versos:[],voz:[],sincronizaVoz:true,protagonista:protagonist,capaMundo:2,giro:.42,cenas:[0,1,0,2,1,2,2,2],
 cores:[['#29bfb3','#16585c','#baffea'],['#f06d55','#842e35','#ffd1af']],destaque:'#ffd07d',barra:'#f7e2ab',
 intro:['OWN','THE BLOCK'],unidade:'STEPS',elogios:['LOUD!','NICE!'],ouroTxt:['BOOM!'],
 icones:[()=>{elipse(0,0,31,31,'#baffea',E,0,5);elipse(0,0,20,20,'#16585c',E,0,4);elipse(0,0,10,10,'#29bfb3',E,0,3);for(const q of [-1,1])elipse(q*25,-22,5,5,'#fff')},
 ()=>{poli([[-9,-40],[30,-40],[8,-5],[28,-5],[-20,41],[-9,7],[-30,7]],'#ffe0b0',E,5)}],
 texBotao:(u,v)=>(fbm(u,v,6,6,2)-.5)*.22,
 mascote(t){g.save();g.translate(-W/2,-HOR-21);protagonist({mundo:2,t:.34,bat:.15,segura:0,solta:9,vem:0,go:.4,fim:0,cena:5,olhar:0});g.restore()}
}
})();
