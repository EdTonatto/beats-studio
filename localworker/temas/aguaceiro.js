/* ================= AGUACEIRO: um guarda-chuva gigante que protege todo mundo e se rasga sem ninguém reparar. Domingo de sol na praça, chuva ácida na cidade que vigia, e por fim o muro que vem abaixo. A cada virada da música ele ganha mais um remendo; quando solta um botão segurado, vira do avesso ================= */
TEMAS.aguaceiro=(()=>{
const E='#0c0a14',{li,cx}=KIT;
const enche=(f,l,w)=>{if(f){g.fillStyle=f;g.fill()}if(l){g.strokeStyle=l;g.lineWidth=w;g.lineJoin='round';g.stroke()}};
const quadro=(t,s)=>mod(Math.floor(t*M.bpm/60+s),2);
/* ---------- frases cantadas da música inteira: a boca só abre aqui (segundos da gravação original) ---------- */
const voz=[[21.79,23.07],[36.28,39.77],[39.81,43.05],[43.09,44.7],[45.28,46.51],[48.2,49.92],[49.96,51.82],[52.46,53.52],[53.97,55.26],[55.88,59.25],[59.29,61.91],[61.95,64.4],[64.44,67.19],[67.23,70.1],[71.11,73.84],[74.46,77],[77.59,80.65],[81.4,83.18],[83.22,84.38],[84.85,86.11],[88.54,90.22],[90.26,91.46],[92.15,93.28],[93.32,96.16],[96.2,98.01],[98.05,100.22],[101.85,103.35],[103.39,105.22],[105.26,107.36],[108.62,110.51],[110.55,111.69],[111.73,114.58],[115.65,117.66],[117.7,119.21],[119.76,121.03],[121.07,124.01],[124.05,126.84],[127.87,130.72],[131.18,133.88],[134.26,137.95],[137.99,139.87],[139.91,141.62],[141.66,144.18],[144.98,146.95],[146.99,148.78],[148.82,151.34],[178.58,182.34],[185.82,189.4],[193.16,196.92],[200.35,204.11],[209.01,210.7],[210.74,212.71],[212.75,214.87],[216.11,218.36],[218.4,219.86],[219.9,221.46],[221.5,224.26],[224.3,227.59],[228.24,231.09],[231.7,234.63],[234.67,238.23],[238.53,241.44],[242.28,245.84],[245.88,248.86],[248.9,252.14],[264.72,268.48],[271.83,275.59]];
const canta=t=>{const q=t-DESL,f=voz.find(f=>q>=f[0]&&q<=f[1]);return f?suave((q-f[0])/.08)*suave((f[1]-q)/.12)*(.42+.58*Math.abs(Math.sin((q-f[0])*10.5))):0};
/* ---------- rosto pequeno do elenco: m = mundo, a = quadro ---------- */
const cara=(y,m,a,d=9,r=4.5)=>{for(const s of [-1,1]){
    if(m===0){if(a)linha([[s*d-r,y+1],[s*d,y-r],[s*d+r,y+1]],E,3);else{elipse(s*d,y,r*.9,r*1.1,E);elipse(s*d-1.2,y-1.6,1.5,1.5,'#fff')}}
    else if(m===1){elipse(s*d,y,r*1.5,r*1.6,'#fff',E,0,2.5);elipse(s*d+(a?2:-2),y+1,2,2.3,E);linha([[s*(d-6),y-13],[s*(d+6),y-8]],E,2.8)}
    else{poli([[s*(d-7),y-1],[s*(d+7),y-9],[s*(d+6),y+4],[s*(d-3),y+5]],'#ffffff',E,2.5);elipse(s*d,y-1,2,2.4,'#e01020')}}
  if(m===0){g.beginPath();g.arc(0,y+6,5,.1,Math.PI-.1);if(a){g.closePath();enche('#b02038')}enche(null,E,2.6)}
  else if(m===1)linha([[-7,y+14],[-3,y+11],[1,y+14],[6,y+(a?10:12)]],E,3);
  else{const h=a?10:5;poli([[-11,y+9],[11,y+9],[8,y+10+h],[-8,y+10+h]],'#2a0408',E,2.5);poli([[-10,y+9],[-5,y+9+h*.7],[0,y+9],[5,y+9+h*.7],[10,y+9]],'#ffffff')}};
const pingo=(x,y,r,c,l=E)=>{g.beginPath();g.moveTo(x,y-r*1.9);g.bezierCurveTo(x+r*.5,y-r*.8,x+r,y-r*.3,x+r,y+r*.25);g.arc(x,y+r*.25,r,0,Math.PI);g.bezierCurveTo(x-r,y-r*.3,x-r*.5,y-r*.8,x,y-r*1.9);g.closePath();enche(c,l,3);elipse(x-r*.35,y+r*.1,r*.2,r*.38,'rgba(255,255,255,.85)')};
const chapeuzinho=(x,y,r,c1,c2,lw=4)=>{   // guarda-chuvinha: cúpula de três gomos
  for(let i=0;i<3;i++){const a=-r+i*r*2/3,b=a+r*2/3;g.beginPath();g.moveTo(x,y-r*.95);g.quadraticCurveTo(x+a*.95,y-r*.85,x+a,y);g.quadraticCurveTo(x+(a+b)/2,y-r*.22,x+b,y);g.quadraticCurveTo(x+b*.95,y-r*.85,x,y-r*.95);g.closePath();enche(i%2?c2:c1,E,lw)}linha([[x,y-r*.95],[x,y-r*1.15]],E,lw+1)};
/* ---------- elenco: os mesmos personagens em três estados ---------- */
// pato de borracha: de boia na praça; de máscara de mergulho; roqueiro de moicano
function pato(m,a,c){const y=a?-6:0,k=['#ffd21e','#d8e032','#241c26'][m],l=['#ffae1e','#98a818','#120c14'][m];
  for(const s of [-1,1])elipse(s*13,-4,12,5,'#ff8a1e',E,0,3);
  if(a)for(const s of [-1,1])poli([[s*24,-38+y],[s*50,-58+y],[s*44,-34+y],[s*26,-22+y]],k,E,4);
  elipse(0,-31+y,34,27,k,E,0,4);elipse(0,-22+y,22,13,l);if(!a)for(const s of [-1,1])elipse(s*27,-31+y,10,17,l,E,s*-.3,3.5);
  if(m===0){elipse(0,-20+y,42,13,c?'#1e9ae0':'#ff4a5a',E,0,4);for(const s of [-1,0,1])ret(s*24-5,-31+y+Math.abs(s)*-1,10,22,'#ffffff')}
  if(m===2)for(let i=-2;i<=2;i++)poli([[i*11-5,-50+y],[i*11+5,-50+y],[i*14,-62+y+Math.abs(i)*3]],'#e8e0dc',E,2.5);
  elipse(0,-74+y,27,25,k,E,0,4);
  if(m===1){elipse(0,-80+y,25,14,'#dff8ff',E,0,4);for(const s of [-1,1]){elipse(s*10,-80+y,6,7,'#fff',E,0,2);elipse(s*10+(a?2:-2),-79+y,2.4,2.8,E)}li([[24,-76+y],[35,-82+y],[35,-118+y]],c?'#ff8a2a':'#ff4a5a',6)}
  else for(const s of [-1,1]){if(m===0){elipse(s*10,-80+y,4.6,a?2:5.6,E);a||elipse(s*10-1.5,-82+y,1.7,1.7,'#fff')}else{poli([[s*3,-80+y],[s*18,-90+y],[s*17,-74+y],[s*6,-73+y]],'#ffffff',E,2.5);elipse(s*11,-79+y,2.4,2.8,'#e01020')}}
  poli([[-16,-68+y],[0,-74+y],[16,-68+y],[0,-62+y]],'#ff8a1e',E,3.5);if(a)poli([[-12,-64+y],[12,-64+y],[0,-50+y]],'#d8481a',E,3.5);
  if(m===0){poli([[-34,-95+y],[34,-95+y],[28,-101+y],[-28,-101+y]],'#f0d080',E,3.5);poli([[-18,-100+y],[18,-100+y],[13,-116+y],[-13,-116+y]],'#f0d080',E,3.5);ret(-16,-105+y,32,5,c?'#1e9ae0':'#ff4a5a')}
  if(m===2)for(let i=0;i<5;i++)poli([[-14+i*6,-95+y-(2-Math.abs(i-2))*2],[-7+i*6,-95+y-(2-Math.abs(i-2))*2],[-12+i*7,-122+y-(i%2)*8]],c?'#ffffff':'#ff2438',E,3)}
// caracol: casa florida; casa com periscópio e boia; casa de espinhos
function caracol(m,a,c){const y=a?-3:0,p=['#ffe0b0','#a8d8a0','#d8ccc8'][m],k=[c?'#ff7a4a':'#3ab0e8','#2a8a6a','#1a1218'][m],q=['#ffffff','#b8f03a','#ff2438'][m];
  poli([[-46,-2],[-50,-12],[-20,-16],[26,-14],[30,-52+y],[48,-58+y],[56,-44+y],[50,-4],[40,0],[-40,0]],p,E,4);
  for(const s of [0,1]){const x=36+s*14,h=-82+y-(a?6:0)+s*5;li([[x,-52+y],[x+s*3,h]],p,5,5);elipse(x+s*3,h-3,m===1?10:8,m===1?11:9,'#fff',E,0,3.5);if(m===0&&a)linha([[x-3+s*3,h-3],[x+9,h-3]],E,3);else elipse(x+2+s*3,h-2,m===1?2.4:4,m===1?2.4:4.6,m===2?'#e01020':E);if(m===2)linha([[x-6+s*3,h-16+s*3],[x+9+s*3,h-10-s*5]],E,4)}
  g.beginPath();g.arc(42,-32+y,7,m===1?Math.PI+.2:.1,m===1?-.2:Math.PI-.1);enche(null,E,3);
  if(m===2)for(let i=0;i<7;i++){const t=Math.PI*(1.02+i*.16);poli([[-8+Math.cos(t-.13)*32,-38+y+Math.sin(t-.13)*31],[-8+Math.cos(t+.13)*32,-38+y+Math.sin(t+.13)*31],[-8+Math.cos(t)*53,-38+y+Math.sin(t)*52]],'#e8e0dc',E,3)}
  elipse(-8,-38+y,36,34,k,E,0,4.5);const e=[];for(let i=0;i<=22;i++){const t=i*.52,r=27*(1-i/25);e.push([-8+Math.cos(t)*r,-37+y+Math.sin(t)*r])}linha(e,q,6);
  if(m===1){li([[-22,-68+y],[-22,-104+y],[-6,-104+y]],'#ffb02a',7);elipse(-4,-104+y,6,7,'#dff8ff',E,0,3)}
  if(m===0)for(let i=0;i<5;i++)elipse(-22+Math.cos(i*TAU/5)*6,-72+y+Math.sin(i*TAU/5)*6,5,5,'#ff6a9a',E,0,2)}
// hidrante: de flor na cabeça; vazando pelos lados; estourado, com um gêiser no lugar da tampa
function hidrante(m,a,c){const y=a?-4:0,k=['#ff5a3a','#1e8a8a','#201820'][m],l=['#c8321e','#0e5a5e','#0c080c'][m],j=m===1?'#c8f54a':'#f4f8ff';
  if(m===1)for(const s of [-1,1]){const w=a?64:52;linha([[s*34,-62],[s*w,-66],[s*(w+12),-4]],E,15);linha([[s*34,-62],[s*w,-66],[s*(w+12),-4]],j,9);elipse(s*(w+12),-3,15,5,j,E,0,2.5)}
  if(m===2){const h=a?-222:-196;poli([[-15,-106],[15,-106],[24,h+18],[-24,h+18]],j,E,4);for(const [x,q,r] of [[-28,h+22,17],[28,h+20,18],[0,h+8,24],[-44,h+48,11],[46,h+44,12]])elipse(x,q,r,r*.9,j,E,0,4);ret(-6,h+20,5,70,'#b8c8e8');ret(6,h+34,4,60,'#b8c8e8')}
  cx(0,0,66,14,l,4);poli([[-24,-14],[24,-14],[24,-88+y],[-24,-88+y]],k,E,4.5);ret(11,-85+y,11,69,l);
  for(const s of [-1,1]){cx(s*31,-50+y,16,22,k,4);cx(s*40,-47+y,7,28,l,3.5)}
  cx(0,-86+y,62,12,l,4);if(m<2){g.beginPath();g.moveTo(-25,-98+y);g.bezierCurveTo(-24,-126+y,24,-126+y,25,-98+y);g.closePath();enche(k,E,4.5);cx(0,-118+y,14,10,l,3.5)}
  else poli([[-25,-97+y],[-29,-114+y],[-14,-103+y],[-3,-117+y],[9,-103+y],[26,-116+y],[25,-97+y]],k,E,4);
  cara(-64+y,m,a,10,5);
  if(m===0){li([[0,-128+y],[0,-142+y]],'#3a9a3a',4);for(let i=0;i<6;i++)elipse(Math.cos(i*TAU/6)*10,-152+y+Math.sin(i*TAU/6)*10,7,7,c?'#ffffff':'#ffd21e',E,0,2.5);elipse(0,-152+y,6,6,c?'#ffd21e':'#ff8a1e')}}
// cogumelo: bolinhas; brilhando e pingando; chapéu de espinhos
function cogumelo(m,a,c){const y=a?-6:0,k=[c?'#ff9a1e':'#e83a4a','#8ae02a','#1c141c'][m],q=['#ffffff','#e8ffa0','#ff2438'][m],p=['#fff0d8','#c8e8c0','#cfc2bf'][m];
  for(const s of [-1,1])elipse(s*12,-4,11,6,p,E,0,3);poli([[-19,-6+y],[19,-6+y],[15,-58+y],[-15,-58+y]],p,E,4);
  for(const s of [-1,1]){const h=a?-66:-20;li([[s*17,-38+y],[s*32,-36+y],[s*38,h+y]],p,5);elipse(s*38,h+y,5,5,p,E,0,2.5)}
  if(m===1)luz(0,-84+y,92,72,'#b8ff3a',a?.55:.35);
  if(m===2)for(let i=0;i<7;i++){const t=Math.PI*(1.06+i*.147);poli([[Math.cos(t-.12)*48,-58+y+Math.sin(t-.12)*50],[Math.cos(t+.12)*48,-58+y+Math.sin(t+.12)*50],[Math.cos(t)*72,-58+y+Math.sin(t)*78]],'#e8e0dc',E,3)}
  g.beginPath();g.moveTo(-54,-56+y);g.bezierCurveTo(-58,-124+y,58,-124+y,54,-56+y);g.quadraticCurveTo(0,-42+y,-54,-56+y);g.closePath();enche(k,E,4.5);
  for(const [x,h,r] of [[-28,-78,9],[2,-93,10],[30,-76,8],[-6,-66,6]])elipse(x,h+y,r,r*.85,q);
  if(m===1)for(const [x,h] of [[-44,10],[-20,18],[10,12],[36,20]]){linha([[x,-54+y],[x,-54+y+h]],E,11);linha([[x,-56+y],[x,-54+y+h]],k,6)}cara(-36+y,m,a,7,3.8)}
// balde parado: tulipas; transbordando; tambor amassado com baquetas
function balde(m,a,c){const k=['#3ab0e8','#5a6a70','#2a2028'][m],corpo=()=>poli([[-28,0],[28,0],[36,-58],[-36,-58]],k,E,4.5);
  if(m===0){for(const [x,h,f] of [[-20,-108,'#ff4a5a'],[2,-126,'#ffd21e'],[22,-104,'#ff8ac0']]){li([[x*.6,-50],[x,h+12]],'#3a9a3a',5);poli([[x-13,h-10],[x-5,h-3],[x,h-14],[x+5,h-3],[x+13,h-10],[x+10,h+12],[x-10,h+12]],f,E,3.5)}corpo();linha([[-31,-22],[31,-22]],'#ffffff',6)}
  else if(m===1){corpo();elipse(0,-58,36,10,'#c8f54a',E,0,4);for(const [x,h] of [[-34,a?52:40],[30,a?34:48],[4,26]]){linha([[x,-56],[x,-56+h]],E,16);linha([[x,-56],[x,-56+h]],'#c8f54a',10)}elipse(0,-1,48,7,'#c8f54a',E,0,3);elipse(-10,-60,10,3,'#f4ffd0')}
  else{poli([[-36,0],[36,0],[38,-26],[32,-34],[37,-62],[-37,-62],[-33,-38],[-39,-28]],k,E,4.5);for(const h of [-14,-50])linha([[-36,h],[36,h]],'#ff2438',6);elipse(0,-62,37,10,'#d8ccc8',E,0,4);for(const s of [-1,1]){const q=(a?s>0:s<0)?-66:-98;li([[s*6,q],[s*44,q-34]],'#c89a6a',6);elipse(s*5,q,6,6,'#fff',E,0,2.5)}}}
const ELE=[pato,caracol,hidrante,cogumelo];
/* ---------- construções ao longe ---------- */
const catavento={w:290,h:430,d(a,c){li([[0,0],[0,-280]],'#ffffff',14,7);for(let i=0;i<6;i++)linha([[-6,-20-i*44],[6,-32-i*44]],'#ff4a5a',9);g.save();g.translate(0,-284);g.rotate(a?.4:0);for(let i=0;i<4;i++){g.save();g.rotate(i*TAU/4);poli([[0,0],[0,-128],[84,-84]],['#ff4a5a','#1e9ae0','#ffd21e','#3ac070'][i],E,6);poli([[0,0],[0,-128],[34,-96]],'#ffffff',E,5);g.restore()}elipse(0,0,15,15,'#ffffff',E,0,5);g.restore();elipse(0,-3,46,11,'#5ab83a',E,0,4)}};
const arvore={w:250,h:410,d(a,c){li([[0,0],[0,-330]],'#a86a3a',16,8);for(const [y,r,k] of [[-96,88,'#48b048'],[-212,68,'#62c450'],[-312,48,'#84d860']]){const x=a?4:-4;elipse(x,y,r,r*.8,k,E,0,6);elipse(x-r*.3,y-r*.3,r*.32,r*.18,'#c8f08a');for(let i=0;i<4;i++)elipse(x+Math.cos(i*1.7+y)*r*.6,y+Math.sin(i*1.7+y)*r*.45,9,9,'#ff5a3a',E,0,3.5)}}};
// prédio que vigia: cada janela é um olho
const vigia={w:250,h:430,luz:'#c8ff3a',d(a,c){poli([[-92,0],[92,0],[74,-372],[-100,-350]],'#12382e',E,7);poli([[60,-4],[92,-2],[74,-370],[44,-366]],'#0a241e');li([[-20,-358],[-24,-412]],'#2a5a4a',6);elipse(-24,-414,8,8,a?'#ff4a3a':'#6a1a1a',E,0,3);
  for(let l=0;l<5;l++)for(let k=0;k<2;k++){const x=-52+k*72-l*2,y=-318+l*64,f=(l*2+k)%5===(a?1:3);if(f)linha([[x-24,y],[x+24,y]],'#c8f54a',7);else{elipse(x,y,26,19,'#e8ffb0',E,0,5);elipse(x+(a?8:-8),y+2,9,11,E);elipse(x+(a?5:-11),y-2,3,3,'#fff')}}}};
const caixa={w:260,h:420,luz:'#a8e02a',d(a,c){for(const s of [-1,1]){li([[s*82,0],[s*50,-220]],'#1e4a44',11,7);linha([[s*76,-40],[-s*58,-170]],'#1e4a44',7)}poli([[-88,-214],[88,-214],[88,-334],[-88,-334]],'#2a7a70',E,7);for(let i=-3;i<=3;i++)linha([[i*25,-218],[i*25,-330]],'#1a544e',5);poli([[-100,-332],[100,-332],[0,-408]],'#1a544e',E,7);
  for(const [x,h] of [[-62,90],[-20,a?170:150],[46,a?110:130]]){linha([[x,-232],[x,-232+h]],E,22);linha([[x,-232],[x,-232+h]],'#b8f03a',14)}elipse(-20,-4,54,11,'#b8f03a',E,0,5)}};
// mastro de cornetas dando ordens
const cornetas={w:290,h:430,luz:'#ff3a3a',d(a,c){li([[0,0],[0,-400]],'#3a2a32',17,8);for(const [y,s,k] of [[-330,-1,1],[-230,1,1.15],[-120,-1,1.25]]){g.save();g.translate(0,y);g.scale(s*k,k);poli([[4,-12],[40,-16],[96,-52],[96,48],[40,14],[4,12]],'#8a1420',E,6);elipse(97,-2,17,51,'#d8c8c4',E,0,6);elipse(100,-2,8,a?32:24,'#1a0a10');if(a)for(const r of [0,1])linha([[118+r*9,-26-r*8],[124+r*9,-2],[118+r*9,22+r*8]],'#ffffff',5);g.restore()}}};
const murada={w:270,h:400,luz:'#ffffff',d(a,c){const f=[[-112,0],[112,0],[118,-210],[84,-236],[92,-300],[40,-286],[16,-350],[-30,-318],[-60,-380],[-116,-346]];soma(.9,()=>luz(0,-170,150,190,'#ffffff',a?.9:.6));poli(f,'#7a1420',E,8);g.save();g.beginPath();f.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.clip();for(let l=0;l<12;l++)for(let k=-3;k<4;k++){const x=k*52+(l%2?26:0),y=-l*33;ret(x-24,y-30,47,27,h2(k+9,l)>.6?'#a82030':'#8e1826');ret(x-24,y-30,47,4,'#c83a44')}g.restore();
  poli([[-26,-96],[10,-136],[44,-104],[34,-60],[62,-30],[8,-44],[-34,-26],[-22,-62]],'#ffffff',E,7);linha([[10,-136],[2,-190],[30,-232]],E,9);linha([[-34,-26],[-70,-50]],E,8)}};
/* ---------- coisas no ar ---------- */
const borboleta={w:90,h:80,ritmo:9,d(a,c){for(const s of [-1,1]){const k=a?.45:1;elipse(s*19*k,-9,18*k,17,c?'#ff8a1e':'#1e9ae0',E,s*.3,4);elipse(s*15*k,13,13*k,12,c?'#ffd21e':'#8ad8ff',E,0,3.5)}linha([[0,-16],[0,18]],E,8)}};
const pipa={w:110,h:150,d(a,c){const x=a?8:-8;linha([[0,24],[x,38],[-x,52],[x,68]],E,4);for(const [h,s] of [[38,1],[53,-1]])poli([[x*s-9,h-6],[x*s+9,h+6],[x*s+9,h-6],[x*s-9,h+6]],'#ff4a5a',E,2.5);poli([[0,-58],[34,-16],[0,28],[-34,-16]],c?'#3ac070':'#ff4a5a',E,5);poli([[0,-58],[34,-16],[0,-16]],'#ffd21e',E,4);poli([[-34,-16],[0,-16],[0,28]],'#ffffff',E,4)}};
const paina={w:50,h:70,modo:'sobe',d(a,c){linha([[0,26],[0,-4]],E,4);for(let i=0;i<7;i++){const t=-Math.PI*(i/6);linha([[0,-4],[Math.cos(t)*17,-6+Math.sin(t)*19]],E,5);linha([[0,-4],[Math.cos(t)*17,-6+Math.sin(t)*19]],'#fff',2.5);elipse(Math.cos(t)*17,-6+Math.sin(t)*19,3.5,3.5,'#fff',E,0,1.5)}}};
const gotao={w:44,h:64,modo:'cai',k:.9,d(a,c){pingo(0,6,13,c?'#c8f54a':'#8ae02a')}};
const perdido={w:110,h:120,modo:'gira',d(a,c){li([[0,-16],[0,38],[9,44],[15,36]],'#d8e0e0',4);chapeuzinho(0,-8,42,c?'#ff8a2a':'#f4ecd8',c?'#f4ecd8':'#1a5a4a')}};
const nuvem={w:140,h:110,d(a,c){for(const [x,y,r] of [[-34,4,25],[34,6,24],[-12,-14,29],[18,-12,26],[0,10,28]])elipse(x,y,r,r*.85,'#3a6a5a',E,0,8);for(const [x,y,r] of [[-34,4,25],[34,6,24],[-12,-14,29],[18,-12,26],[0,10,28]])elipse(x,y,r-3,r*.85-3,'#4a8470');for(const s of [-1,1]){poli([[s*6,-4],[s*26,-14],[s*24,4],[s*10,6]],'#f4ffd0',E,3);elipse(s*16,-2,3,4,E)}elipse(0,17,a?11:8,a?8:4,'#0a1a14',E,0,3)}};
const tijolo={w:90,h:80,modo:'gira',d(a,c){poli([[-32,-16],[20,-20],[34,-6],[32,18],[-20,20],[-34,6]],c?'#c82a38':'#8e1826',E,5);linha([[-26,-9],[18,-12]],'#ff7a7a',5);linha([[4,8],[20,4]],'#4a0a12',5)}};
const papel={w:70,h:80,modo:'cai',d(a,c){poli([[-20,-28],[18,-24],[22,26],[-16,30]],'#f4ecec',E,4);for(let i=0;i<4;i++)linha([[-11,-14+i*10],[i%2?8:13,-12+i*10]],c?'#e01020':'#5a4a50',3.5)}};
const faisca={w:50,h:60,modo:'sobe',ritmo:12,d(a,c){poli([[0,-24],[7,-5],[a?20:14,0],[7,6],[0,24],[-7,6],[a?-20:-14,0],[-7,-5]],c?'#ffffff':'#ff5a5a',E,3)}};
/* ---------- pés: a origem é o centro da sola; +x é o lado de dentro (dedão) ---------- */
const sola=(k=1)=>{g.beginPath();g.moveTo(-45*k,-14);g.bezierCurveTo(-52*k,-60,-77*k,-106,-70*k,-154);g.bezierCurveTo(-63*k,-192,-30*k,-212,4*k,-229);g.bezierCurveTo(40*k,-247,71*k,-224,67*k,-180);g.bezierCurveTo(63*k,-140,42*k,-116,42*k,-82);g.bezierCurveTo(42*k,-54,48*k,-40,45*k,-14);g.bezierCurveTo(40*k,25,-40*k,25,-45*k,-14);g.closePath()};
const perna=(c,l,dentro)=>{elipse(0,-18,35,25,dentro,E,0,5);poli([[-26,84],[-24,-20],[-14,-32],[14,-32],[24,-20],[26,84]],c,E,5);linha([[-13,78],[-13,-16]],l,6)};
function tenis(cor,a){const c=cor[0];   // tênis de lona com biqueira de borracha: o rosto fica na biqueira
  sola(1.06);enche('#f4f0e4',E,8);sola(1.06);enche(null,'#f4f0e4',11);for(const s of [-1,1])linha(s<0?[[-79,-150],[-62,-92],[-50,-30]]:[[74,-176],[50,-106],[50,-30]],cor[1],4);sola(.94);enche(c,E,5);
  g.save();sola(.94);g.clip();for(let y=-240;y<20;y+=8)ret(-90,y,180,2,'rgba(255,255,255,.13)');elipse(58,-96,24,90,rgba(cor[1],.55));
  g.beginPath();g.ellipse(-2,-186,82,64,-.12,0,TAU);enche('#fffaf0',E,6);g.restore();
  for(let i=0;i<4;i++){const y=-112+i*22;linha([[-24,y],[22,y-5]],E,13);linha([[-24,y],[22,y-5]],'#ffffff',8);for(const s of [-1,1])elipse(s*28-1,y-2-s*2,4.5,4.5,'#c8d0d8',E,0,2)}
  perna('#ffffff','#e0e8f0','#3a3440');for(const y of [22,40])linha([[-23,y],[23,y]],c,9);
  for(const s of [-1,1]){const x=s*25-3,y=-182;if(a===2)linha([[x-11,y],[x,y+6],[x+11,y]],E,6);else if(a===1)linha([[x-13,y+6],[x,y-9],[x+13,y+6]],E,7);else{elipse(x,y,11,14,E);elipse(x-4,y-5,4,5,'#fff')}elipse(x+s*17,y+20,9,6,'#ff9a9a')}
  if(a===1)elipse(-3,-156,13,12,'#b02038',E,0,5);else{g.beginPath();g.arc(-3,-164,10,.15,Math.PI-.15);enche(null,E,5)}}
function furado(cor,a){const [c,e,l]=cor;   // sapato encharcado com a sola descolada: a ponta aberta é a boca e os dedos aparecem
  sola(1.05);enche('#3a2a20',E,8);sola(1.05);enche(null,'#6a4a30',10);sola();enche(c,E,5);g.save();sola();g.clip();elipse(62,-110,28,110,e);elipse(-46,-130,9,34,l,null,.2);
  const h=a===1?74:46;g.beginPath();g.moveTo(-100,-212+h*.62);for(let i=0;i<=10;i++)g.lineTo(-84+i*17,-228+h*(1-.25*Math.abs(i-5)/5)+(i%2?8:-4));g.lineTo(110,-290);g.lineTo(-110,-290);g.closePath();enche('#1a1014',E,7);
  for(const [x,y,r] of [[38,-212,19],[9,-210,13],[-13,-202,12],[-33,-191,11],[-50,-177,9]]){const q=y-(a===1?4:0)+h*.1;elipse(x,q,r,r*1.15,'#ffc8a0',E,0,4);elipse(x,q-r*.45,r*.5,r*.4,'#fff0e0')}g.restore();
  sola();enche(null,E,5);
  for(const s of [-1,1]){const x=s*25-4,y=-122;if(a===2)linha([[x-14,y],[x+14,y]],E,7);else{elipse(x,y,17,19,'#fff',E,0,5);elipse(x+2,y+(a===1?-6:3),6,7,E)}linha([[x-s*14,y-30],[x+s*13,y-22]],E,7)}
  perna('#2a5a50','#4a8a74','#0e2420');poli([[-28,20],[28,20],[30,34],[-30,34]],'#1e443c',E,4);
  for(const [x,y] of [[-66,-94],[62,-94],[-30,-66]])pingo(x,y+(a===1?5:0),8,'#c8f54a')}
function coturno(cor,a){const [c,e,l]=cor;luz(0,-110,118,160,c,a===1?.9:.5);   // coturno de espinhos, com fresta acesa na cor do botão
  for(const [x,y,r] of [[-75,-170,-1.3],[-74,-130,-1.6],[-58,-90,-1.8],[-42,-206,-.75],[2,-236,0],[44,-240,.35],[74,-190,1.3],[58,-136,1.7]]){g.save();g.translate(x,y);g.rotate(r);poli([[-10,8],[10,8],[0,-22]],'#f0e8e4',E,4.5);g.restore()}
  sola(1.03);enche(null,E,18);sola(1.03);enche(null,c,8);sola();enche('#2a2028',E,5);g.save();sola();g.clip();elipse(60,-120,28,112,'#150e14');elipse(-38,-196,11,30,'#5a4a56',null,.7);g.restore();
  for(let i=0;i<3;i++){const y=-82+i*20;linha([[-38,y],[38,y-4]],E,15);linha([[-38,y],[38,y-4]],c,8);cx(-18,y+8,17,17,'#f0e8e4',3.5)}
  perna('#1c141c','#4a3a46','#080508');linha([[10,80],[4,54],[13,30],[5,4]],c,6);
  for(const s of [-1,1]){const x=s*27-3,y=-176;if(a===2)linha([[x-s*16,y+6],[x+s*16,y-6]],l,7);else{poli([[x-s*17,y+6],[x+s*19,y-18],[x+s*17,y+12],[x-s*8,y+17]],'#ffffff',E,5);elipse(x+s*3,y+2,5,a===1?8:6,e)}}
  const ab=a===1?34:13;poli([[-38,-143],[32,-148],[26,-143+ab],[-32,-139+ab]],l,E,6);const d=[];for(let i=0;i<=8;i++)d.push([-35+i*8.2,-142-i*.5+(i%2?ab*.55:0)]);linha(d,E,5)}
const pe=fn=>function(cor,a){return sprite(230,370,115,300,()=>fn(cor,a),{grao:.06,vol:.15})};
/* ---------- o guarda-chuva ---------- */
const GOMOS=[-1,-.7,-.34,.34,.7,1];
// ponto na vareta xf (-1 a 1), de f = 0 (ponta) a 1 (borda); T = altura da ponta, B = altura da borda (B acima de T = virado do avesso)
const vareta=(R,T,B)=>(xf,f)=>{const q=1-f,x=xf*R,by=B-Math.abs(xf)**2*(T<B?-10:12);return [3*q*q*f*x*.55+3*q*f*f*x+f*f*f*x,q*q*q*T+3*q*q*f*T+3*q*f*f*(T+(by-T)*.35)+f*f*f*by]};
function cupula(R,T,B,m,nova_){const P=vareta(R,T,B),c=[['#ff4656','#fff6e8'],['#ff8a24','#fff0cc'],['#2c2430','#14101a']][m],dir=T<B?1:-1,fl=nova_;
  const gomo=(a,b)=>{g.beginPath();g.moveTo(0,T);for(let i=1;i<=10;i++)g.lineTo(...P(a,i/10));const p=P(a,1),q=P(b,1),mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2-dir*(m===2?34:22)*Math.min(1,Math.abs(b-a)*1.7);g.quadraticCurveTo(mx,my,...q);for(let i=9;i>=0;i--)g.lineTo(...P(b,i/10));g.closePath()};
  for(let i=0;i<5;i++){gomo(GOMOS[i],GOMOS[i+1]);enche(fl?'#ffffff':c[i%2],E,7)}
  if(fl)return P;
  g.save();gomo(-1,-.7);g.clip();for(let k=0;k<5;k++)linha([P(-.96+k*.05,.3+k*.14),P(-.7,.4+k*.14)],m===2?'#5a4a62':'#ffffff',5);g.restore();   // brilho de um lado, sombra do outro
  for(const i of [3,4]){gomo(GOMOS[i],GOMOS[i+1]);g.globalAlpha=.16+.1*(i-3);enche('#0c0a24');g.globalAlpha=1}
  for(const x of GOMOS){const l=[];for(let i=0;i<=10;i++)l.push(P(x,i/10));linha(l,E,m===2?11:7);if(m===2)linha(l,'#f0e8e4',5);const p=P(x,1);if(m===2)poli([[p[0]-8,p[1]-4*dir],[p[0]+8,p[1]-4*dir],[p[0]+x*9,p[1]+24*dir]],'#f0e8e4',E,4);else elipse(p[0],p[1],8,8,'#ffd21e',E,0,4)}
  return P}
// remendos na ordem em que aparecem: um novo a cada troca de cena
const REMENDOS=[[.84,.74,'#1e9ae0',.3],[-.8,.66,'#ffd21e',-.35],[-.5,.36,'#3ac070',.2],[.5,.34,'#ff8ac0',-.2],[.56,.88,'#ffffff',.15],[-.56,.9,'#1e9ae0',-.1],[0,.3,'#ffd21e',.1]];
function remendo(x,y,c,r,k){g.save();g.translate(x,y);g.rotate(r);g.scale(k,k);poli([[-17,-15],[16,-17],[18,14],[-15,16]],c,E,5);g.setLineDash([6,5]);g.strokeStyle=c==='#ffffff'?'#e83a4a':'#ffffff';g.lineWidth=3;g.strokeRect(-11,-10,22,20);g.setLineDash([]);g.restore()}
function mao(x,y,r,s,m,modo){const c=['#ffffff','#ffd21e','#e8e0dc'][m],p=m===2;g.save();g.translate(x,y);g.rotate(r);g.scale(s,1);   // luva: 0 aberta, 1 fechada, 2 apontando
  cx(0,30,30,14,['#1e9ae0','#1a5a4a','#e01828'][m],4.5);
  if(modo===0)for(const [a,b,t] of [[-13,-20,-.3],[0,-26,0],[13,-20,.3]]){p?poli([[a-8,b+10],[a+8,b+10],[a*1.35,b-18]],c,E,4.5):elipse(a,b,7.5,14,c,E,t,4.5)}
  if(modo===2)for(const [a,l,w] of [[-2,E,23],[-2,c,13]])linha([[a,-6],[a,-44]],l,w);
  elipse(0,0,20,19,c,E,0,4.5);if(modo===0)elipse(0,-8,13,10,c);elipse(-19,modo?2:-3,7,12,c,E,modo?.9:-.8,4.5);elipse(-12,1,7,9,c);if(modo)for(const a of [-5,5])linha([[a,-12],[a,-3]],E,3.5);g.restore()}
const coracao=(x,y,k)=>{g.beginPath();g.moveTo(x,y+26*k);g.bezierCurveTo(x-46*k,y-4*k,x-28*k,y-36*k,x,y-14*k);g.bezierCurveTo(x+28*k,y-36*k,x+46*k,y-4*k,x,y+26*k);g.closePath()};
// gestos dos versos: aponta (encara e cobra), abriga (abre-se todo sob a chuva), baila (dança quando o sol volta), empurra (muros fechando dos dois lados), some (fecha-se e espia), peito (ergue o coração), grito (vira do avesso)
function guarda(s){const G=n=>s.gesto===n?s.gk:0,ga=G('aponta'),gb=G('abriga'),ge=G('empurra'),gs=G('some'),gp=G('peito'),gg=G('grito'),gd=G('baila'),outro=Math.max(ga,gb,ge,gs,gp,gg),m=s.mundo,t=s.t,
    hold=s.segura*(1-outro),solta=s.solta<.55&&Math.max(ga,ge,gs,gp,gg)<.4?Math.sin(s.solta/.55*Math.PI):0,nasceu=s.muda<.4?Math.sin(s.muda/.4*Math.PI):0,festa=(s.go<1.1||s.fim>.25)&&outro<.3,boca=s.capa?s.boca:canta(t);
  const q24=Math.floor(t*30),treme=Math.max(hold,ge*.9,gg*.8,s.vem,m===2?.25:0),tx=(rnd(q24*2)-.5)*8*treme,ty=(rnd(q24*2+1)-.5)*6*treme,lado=s.olhar>=0?1:-1;
  const vira_=Math.max(gg*(.93+.07*Math.sin(t*26)),solta*.95,s.vem*.22+nasceu),inv=vira_<.5?vira_*.2:.9+(vira_-.5)*.2,fecha=gs,abre=gb*.1+nasceu*.06;   // vira de estalo, sem meio-termo: a lona nunca some atrás do rosto
  const rot=(m===0?Math.sin(t*1.6)*.05:m===1?Math.sin(t*2.1)*.07+.03:Math.sin(t*1.3)*.03)+(s.nbat%2?1:-1)*s.bat*.03+hold*lado*.16+gd*.17*Math.sin(t*M.bpm/60*Math.PI)+(rnd(q24+7)-.5)*.03*hold;
  g.save();g.translate(W/2+tx+gd*16*Math.sin(t*M.bpm/60*Math.PI),HOR+30+ty-s.bat*7-(s.go<.5?Math.sin(s.go/.5*Math.PI)*12:0));g.rotate(rot);const inc=s.vem*.05;g.scale(1+inc+s.bat*.02+nasceu*.08,1-inc-s.bat*.025+nasceu*.06+gb*-.03);
  const R=mix(214,104,fecha)*(1+abre)*(1-inv*.1)*(1-ge*.1),T=mix(mix(-274,-112,inv),-292,fecha),B=mix(mix(-98,-272,inv),-70,fecha)+gb*6;
  // muros que se fecham dos dois lados
  if(ge>.02)for(const q of [-1,1]){const x=q*mix(330,214+Math.sin(t*9)*5,ge),n=Math.floor(t*8);g.save();g.translate(x+q*52,0);poli([[-52,10],[52,10],[52,-300],[-52,-300]],'#8e1826',E,8);for(let l=0;l<9;l++)for(let k=-1;k<2;k++){const a=k*46+(l%2?23:0),w=clamp(Math.min(50,a+21)-Math.max(-50,a-21),0,42),x0=Math.max(-50,a-21);if(w>6){ret(x0,-l*33-30,w,28,h2(k+5,l+(q>0?20:0))>.55?'#c83a44':'#ac2432');ret(x0,-l*33-30,w,4,'#f08a84')}}linha([[-q*50,-170],[-q*18,-186],[-q*26,-214],[q*6,-240]],E,7);linha([[-q*50,-150],[-q*24,-128],[-q*30,-100]],E,7);g.restore();
    for(let i=0;i<4;i++){const f=mod(t*1.8+i/4,1);g.globalAlpha=ge*(1-f);g.save();g.translate(x-q*(6+f*26),-250+i*30+f*120);g.rotate(f*5*q);ret(-9,-6,18,12,E);ret(-7,-4,14,8,'#c83a44');g.restore();g.globalAlpha=1}}
  // ondas da voz no grito e raios do coração, atrás da lona
  if(gg>.05)for(let k=0;k<3;k++){const f=mod(t*2.2+k/3,1),r=110+f*160;g.globalAlpha=(1-f)*gg;g.beginPath();g.ellipse(0,-170,r,r*.8,0,0,TAU);enche(null,E,17*(1-f)+5);enche(null,['#ffffff','#f0ff9a','#ffffff'][m],11*(1-f)+2);g.globalAlpha=1}
  // vento que ele segura
  if(hold>.05)for(let k=0;k<6;k++){const f=mod(t*2.4+k*.37,1),x=lado*mix(270,-60,f),y=-250+k*34;g.globalAlpha=hold*Math.sin(f*Math.PI);linha([[x,y],[x+lado*58,y-10],[x+lado*96,y-4]],E,11);linha([[x,y],[x+lado*58,y-10],[x+lado*96,y-4]],m===1?'#e8ffb0':'#ffffff',6);g.globalAlpha=1}
  // cabo em J
  const cabo=['#c8803a','#c8803a','#d8ccc8'][m];linha([[0,T],[0,8]],E,20);linha([[0,T],[0,8]],cabo,11);
  if(inv<.5)linha([[0,T-2],[0,T-22]],E,13),linha([[0,T-2],[0,T-20]],cabo,6);
  const flash=nasceu>.75,P=cupula(R,T,B,m,flash);
  const nr=s.capa?6:Math.min(REMENDOS.length,1+s.cena);if(!flash)for(let i=0;i<nr;i++){const [a,f,c,r]=REMENDOS[i],p=P(a,f),novo=i===nr-1&&s.muda<.5?1+Math.sin(s.muda/.5*Math.PI)*.9:1;remendo(p[0],p[1],m===2&&c==='#ffffff'?'#e83a4a':c,r,(fecha>.5?.7:1)*novo)}
  // rasgo que cresce no mundo final
  if(m===2&&!flash)for(const [a,f] of [[.9,.5],[-.88,.86]]){const p=P(a,f);poli([[p[0]-5,p[1]-22],[p[0]+8,p[1]-3],[p[0]+2,p[1]+20],[p[0]-8,p[1]+2]],'#ff2438',E,4)}
  /* rosto */
  const ey=mix(mix(-176,-204,inv),-166,fecha),my=mix(mix(-123,-150,inv),-112,fecha),ol=s.olhar*9,fe=mix(1,.66,fecha),press=Math.max(hold,s.vem,ge),lona=[ '#fff6e8','#fff0cc','#2c2430'][m];
  for(const q of [-1,1]){const x=q*43*fe,y=ey;
    if(gp>.45&&!s.capa){linha([[x-22,y+2],[x,y+15],[x+22,y+2]],m===2?'#ffffff':E,9);for(const k of [-1,0,1])linha([[x+k*13,y+13-Math.abs(k)*3],[x+k*17,y+23-Math.abs(k)*3]],m===2?'#ffffff':E,5);continue}   // sereno, de olhos fechados
    if(ge>.45||hold>.6&&m===2){const k=3*Math.sin(t*34+q);linha([[x+q*22,y-17+k],[x-q*15,y],[x+q*22,y+17-k]],m===2?'#ffffff':E,11);continue}
    if(s.pisca&&!outro&&!hold){linha([[x-24,y+4],[x+24,y+4]],m===2?'#ffffff':E,8);continue}
    const k=(1+hold*.16+gg*.14+nasceu*.15)*fe,rx=(m===2?33:28)*k,ry=(m===2?27:33)*k;
    g.save();g.beginPath();if(m===2){g.moveTo(x-q*30*k,y+3);g.lineTo(x+q*36*k,y-26*k);g.quadraticCurveTo(x+q*40*k,y+18*k,x+q*6*k,y+23*k);g.quadraticCurveTo(x-q*22*k,y+22*k,x-q*30*k,y+3);g.closePath()}else g.ellipse(x,y,rx,ry,0,0,TAU);enche('#ffffff',E,m===2?8:7);g.clip();
    const pr=(m===0?17:m===1?10:10)*(1-press*.25)*fe,px=x+(fecha>.4?Math.sin(t*7)*12:ol),py=y+(gb>.3?-12:m===2?3:5);elipse(px,py,pr,pr*1.15,m===2?'#e01020':E);if(m===2)elipse(px,py,pr*.45,pr*.6,E);elipse(px-pr*.35,py-pr*.4,pr*.33,pr*.33,'#fff');g.restore();
    const b=m===0?[-4,-4]:m===1?[-20,-2]:null,sb=-45*fe-hold*7-gg*9-s.bat*3;if(b&&fecha<.5)linha([[x-q*20,y+sb+b[0]+(ga>.4&&q>0?-10:0)],[x+q*22,y+sb+b[1]+(ga>.4?(q>0?-8:16):0)]],E,10)}
  if(m<2&&fecha<.5)for(const q of [-1,1])elipse(q*82,ey+34,13,8,m?'#ff6a3a':'#ff9a9a');
  if(m===1)for(const q of [-1,1]){const f=mod(t*.9+(q>0?.5:0),1);g.globalAlpha=1-f*.7;pingo(q*66*fe,ey+22+f*44,8*fe,'#c8f54a');g.globalAlpha=1}
  // boca: fechada quando ninguém canta; dentes cerrados quando segura
  const ab=Math.max(boca,gg*(s.capa?1:.35+.65*boca)),tinta=m===2?'#ffffff':E;
  if(Math.max(hold,ge)>.4&&boca<.3){g.beginPath();g.ellipse(0,my,34,14,0,0,TAU);enche('#ffffff',E,6);for(let i=-2;i<=2;i++)linha([[i*12,my-11],[i*12,my+11]],E,3);linha([[-30,my],[30,my]],E,3)}
  else if(ab<.16){if(m===0||gp>.4){g.beginPath();g.arc(0,my-12,20*fe,.25,Math.PI-.25);enche(null,tinta,7)}else if(m===1)linha(Array.from({length:6},(_,i)=>[(-25+i*10)*fe,my+(i%2?-5:5)]),E,7);else linha(Array.from({length:8},(_,i)=>[-38+i*11,my+(i%2?-6:6)]),'#ffffff',7)}
  else{const w=(26+ab*(gg>.4?30:16))*fe,h=(8+ab*(gg>.4?34:22))*fe,mm=()=>{g.beginPath();g.moveTo(-w,my-h*.55);g.quadraticCurveTo(0,my-h*.95,w,my-h*.55);g.quadraticCurveTo(w*.8,my+h,0,my+h);g.quadraticCurveTo(-w*.8,my+h,-w,my-h*.55);g.closePath()};mm();enche(m===2?'#e01020':'#6a1028',E,7);g.save();mm();g.clip();elipse(0,my+h*.95,w*.6,h*.6,m===2?'#ff8a8a':'#ff6a7a');
    if(m===2)for(let i=-3;i<=3;i++)poli([[i*w*.3-w*.16,my-h*1.1],[i*w*.3+w*.16,my-h*1.1],[i*w*.3,my-h*.1]],'#ffffff',E,3);else ret(-w*.55,my-h*1.1,w*1.1,h*.62,'#ffffff');g.restore();mm();enche(null,E,7)}
  // pingos que estouram na lona (abrigando) e borrifo quando desvira
  if(gb>.05||m===1&&!fecha)for(let i=0;i<7;i++){const f=mod(t*(2.2+rnd(i))+i*.31,1),p=P(-.9+i*.3,.55),k=gb>.05?gb:.5;g.globalAlpha=k*(1-f);const c=m===0?'#3ac0ff':m===1?'#c8f54a':'#ffffff';for(const q of [-1,1])elipse(p[0]+q*f*24,p[1]-8-34*f+60*f*f,6.5*(1-f*.4),6.5*(1-f*.4),c,E,0,2.5);g.globalAlpha=1}
  if(solta>.05)for(let i=0;i<12;i++){const a=-Math.PI*(.05+.9*i/11),f=s.solta/.55,v=120+70*rnd(i+3);g.globalAlpha=(1-f)*Math.min(1,f*5);pingo(Math.cos(a)*(150+v*f),-180+Math.sin(a)*(90+v*f)+70*f*f,8,m===1?'#c8f54a':'#8ae0ff');g.globalAlpha=1}
  if(gp>.03){const k=(1.05+.16*Math.sin(t*9.4)+s.bat*.15)*gp,y=-244-gp*14;for(let i=0;i<10;i++){const a=i/10*TAU+t*.6;linha([[Math.cos(a)*48*k,y+Math.sin(a)*48*k],[Math.cos(a)*68*k,y+Math.sin(a)*68*k]],E,12);linha([[Math.cos(a)*48*k,y+Math.sin(a)*48*k],[Math.cos(a)*68*k,y+Math.sin(a)*68*k]],'#fff6c8',6)}coracao(0,y,k*1.15);enche('#ff2e4a',E,8);elipse(-13*k,y-9*k,6*k,8*k,'#ffc0c8',null,.5);remendo(13*k,y+1,'#ffd21e',.3,.42*k)}
  /* braços: descansam, agarram o cabo no segurar e fazem os gestos */
  for(const q of [-1,1]){const i=q<0?0:1;let x=q*168,y=-62+Math.sin(t*3+q)*4-(s.pisa[i]||0)*12,r=q*.25,modo=0;
    const vai=(X,Y,k,R_,md)=>{x=mix(x,X,k);y=mix(y,Y,k);r=mix(r,R_,k);if(k>.5)modo=md};
    if(festa)vai(q*188,-226+Math.sin(t*12+q)*10,1,q*.35,0);
    vai(q*26,-84+(q>0?-14:6),Math.max(hold,s.vem*.8),q*-1.2,1);vai(q*200,-112+Math.sin(t*7+q)*4,gb,q*.9,0);vai(q*(190+Math.sin(t*26+q)*3),-150,ge,q*1.35,0);vai(q*66,-88+Math.sin(t*5)*3,gs,q*-.5,1);vai(q*92,-226,gp,q*-.3,0);vai(q*196,-120+Math.sin(t*20+q)*6,gg,q*.5,0);
    if(gd>.02){const k=.5+.5*q*Math.sin(t*M.bpm/60*Math.PI);vai(q*184,mix(-62,-226,k),gd,q*.35,0)}if(s.capa)vai(q*192,-112,1,q*.5,0);
    if(ga>.02)q>0?vai(104+Math.sin(t*14.1)*8,-86-Math.abs(Math.sin(t*7.07))*16,ga,.55,2):vai(-150,-84,ga,-.9,1);
    const o=[q*16,-82];for(const [c,l] of [[E,20],[['#ffffff','#ffd21e','#3a2e3a'][m],11]]){g.beginPath();g.moveTo(...o);g.quadraticCurveTo(mix(mix(o[0],x,.55)+q*12,q*226,gp),mix(Math.max(o[1],y)+18,-96,gp),x,y+20);g.strokeStyle=c;g.lineWidth=l;g.lineCap='round';g.stroke()}mao(x,y,r,q<0?1:-1,m,modo)}
  g.restore()}
/* ---------- mundos ---------- */
const MUNDO0={nome:'domingo de sol na praça',forca:0,onda:'#fff6c8',nevoa:'#fff0a8',nevoaMax:.5,amb:1,vinheta:.28,
  // calçadão de pedrinhas em ondas, com canteiro de margaridas
  pistaPx(u,v,x,y){const a=borda(u);if(a>236&&a<276){const o=mod(v*40,1)-.5,f=Math.hypot((a-256)/15,o*2.5);if(a<241)return [48,70,40,0];if(f<.3)return [255,190,30,0];if(f<.82&&Math.cos(Math.atan2(o*2.5,(a-256)/15)*6)>-.35)return [255,255,250,0];return pal(['#3a9a3a','#52b444','#70cc50'],fbm(u,v,60,200,2),x,y)}
    if(a>=276)return this.chaoPx(u*.644,v,x,y);const [d]=pedras(u,v,44,176),w=Math.sin((u*2-1)*9+Math.sin(v*TAU*8)*2.2),n=(h2(x>>2,y>>2)-.5)*10;if(d<.08)return [34,40,58,0];const c=w>0?[92,108,136]:[56,68,96];return [c[0]+n,c[1]+n,c[2]+n,0]},
  chaoPx(u,v,x,y){const q=mod(v*14,1)<.5,n=(fbm(u,v,70,200,3)-.5)*46,f=h2((u*64)|0,(v*256)|0),fx=mod(u*64,1)-.5,fy=mod(v*256,1)-.5;if(f>.965&&fx*fx+fy*fy<.13)return f>.983?[255,255,255,0]:[255,210,40,0];const c=q?[126,206,82]:[98,184,70];return [c[0]+n,c[1]+n*.8,c[2]+n*.5,0]},
  prepara(){this.fundo=ceuDe(['#ffc62e','#ffd64e','#ffe478','#fff0a6','#fff8d2','#fffbe8'],.04);this.nv=nuvens(HOR-70,5,.5,['#ffe8b8','#fff8e4','#ffffff']);this.m1=serra(90,4,.5,.3,['#3aa04a','#54b850','#78d05a'],'#d0f08a',0);this.m2=serra(66,6,.45,.3,['#7ac8c0','#94d8c4','#b4e4c4'],'#e8f8d8',0)},
  ceu(t,p,e,i,go,v){const sx=-v*26;g.drawImage(this.fundo,0,0);g.save();g.translate(74+sx*.3,92);for(let k=0;k<12;k++){const q=k*TAU/12+t*.3,r=k%2?86:72;poli([[Math.cos(q-.14)*52,Math.sin(q-.14)*52],[Math.cos(q)*(r+p.v*8),Math.sin(q)*(r+p.v*8)],[Math.cos(q+.14)*52,Math.sin(q+.14)*52]],'#ff8a1e',E,4)}elipse(0,0,46+p.v*3,46+p.v*3,'#fff6c8',E,0,5);elipse(-12,-12,12,9,'#ffffff');g.restore();
    if(IC>1)for(const [r,c] of [[330,'#ff4a5a'],[312,'#ff9a2a'],[294,'#ffe04a'],[276,'#4ac46a'],[258,'#2e9ae8']]){g.beginPath();g.arc(W/2+40+sx,HOR+40,r,Math.PI,TAU);g.strokeStyle=c;g.lineWidth=19;g.stroke()}   // arco-íris quando o sol volta
    rola(this.nv,t*9+sx,-4);rola(this.m2,sx*.5+t*1.5+300,HOR-60);rola(this.m1,sx+t*3,HOR-64)},
  neblina(){},nObjetos:5,objeto(tp,t,v,k){const a=quadro(t,k);tp===4?balde(0,a,k&1):ELE[tp](0,a,k&1)},
  poste(t,v,k,lado){const c=['#ff4a5a','#ffd21e','#ff8ac0'][mod(k,3)];li([[0,0],[0,-38]],'#3a9a3a',6);poli([[0,-14],[lado*19,-32],[lado*6,-6]],'#54b850',E,3);poli([[-14,-58-v*4],[-5,-49],[0,-62-v*4],[5,-49],[14,-58-v*4],[11,-36],[-11,-36]],c,E,3.5)},
  plateia:ELE.map((f,i)=>({w:[130,140,120,130][i],h:[140,110,180,130][i],d(a,c){f(0,a,c)}})).concat([{w:100,h:150,fixo:1,d(a,c){balde(0,a,c)}}]),
  marcos:[catavento,arvore],voadores:[borboleta,pipa,paina],
  particula(x,y,d,vida,i,c,r){const z=(8+r*9)*vida+3;g.save();g.translate(x,y);g.rotate(d*6*(r-.5)+i);if(i%2)for(let k=0;k<5;k++)elipse(Math.cos(k*TAU/5)*z*.5,Math.sin(k*TAU/5)*z*.5,z*.36,z*.36,k?'#ffffff':'#ffd21e',E,0,1.5);else elipse(0,0,z*.6,z*.6,c[0],E,0,2);g.restore()},
  apertador:pe(tenis)};
const MUNDO1={nome:'chuva ácida na cidade que vigia',forca:.55,onda:'#d8ff5a',nevoa:'#0e3a2a',nevoaMax:.66,amb:1,vinheta:.45,
  // asfalto molhado com reflexos, guia listrada de alerta
  pistaPx(u,v,x,y){const a=borda(u);if(a>236&&a<276){if(a<241||a>271)return [8,16,14,0];return mod(v*40+(a-256)/26*(u<.5?1:-1),1)<.5?[214,240,60,60]:[22,34,30,0]}
    if(a>=276)return this.chaoPx(u*.644,v,x,y);const n=fbm(u,v,12,48,4),po=fbm(u,v,5,18,3);if(a<5&&mod(v*16,1)<.55)return [120,150,70,20];if(po>.62){const o=mod((po-.62)*26,1);return o<.16?[170,220,90,40]:pal(['#1e5a44','#2e7a54','#4a9a5a'],n+(po-.62)*2,x,y)}return pal(['#0e1c1c','#16282a','#203638','#2c4444'],n+h2(x>>1,y>>1)*.2-.1,x,y)},
  chaoPx(u,v,x,y){const w=fbm(u,v,6,16,3),[d]=pedras(u,v,9,36),q=mod(d*3.2+w,1);if(q<.09&&w>.5)return [150,206,84,20];return pal(['#0e3c30','#16503e','#206848','#348048','#549a44'],w*1.05-.1+(1-d)*.1,x,y)},
  prepara(){this.fundo=ceuDe(['#03100e','#07201a','#0e3628','#1a5436','#3a7a3e','#7aa83e'],.16);this.n1=nuvens(HOR-60,5,.38,['#041410','#0c2a22','#1c4a3a'],1);this.n2=nuvens(170,7,.46,['#0c2a22','#1e5040','#3a7a58'],1);
    this.cid=pintura(1080,150,3,(u,v,i,j)=>{const b=Math.floor(i/14),h=.35+h2(b,3)*.6,y=1-v;if(y>h)return;if(y>h-.03)return [70,140,80];const a=i%14,c=j%8;if(a>1&&a<12&&a%4>1&&c>2&&c<6&&h2((i/4)|0,(j/8)|0)>.55)return h2((i/4)|0,(j/8)|0)>.9?[255,170,60]:[190,240,80];return a<1||a>12?[4,18,14]:[10,38,30]})},
  ceu(t,p,e,i,go,v){const sx=-v*26;g.drawImage(this.fundo,0,0);rola(this.n1,-t*40+sx,-10);const q=Math.floor(t/(60/M.bpm)/4),d=t-q*240/M.bpm;if(d<.24){const x=rnd(q*3)>.5?46+rnd(q)*50:W-110+rnd(q)*60;luz(x,110,170,190,'#d8ff8a',.6*(1-d/.24));raio(x,-5,HOR-60,q*7,E,11);raio(x,-5,HOR-60,q*7,'#f4ffc0',5)}rola(this.cid,sx*.7+t*2,HOR-142);rola(this.n2,-t*70+sx+200,-40)},
  neblina(){},nObjetos:5,objeto(tp,t,v,k){const a=quadro(t,k);tp===4?balde(1,a,k&1):ELE[tp](1,a,k&1)},
  poste(t,v,k,lado){poli([[-17,0],[17,0],[6,-48],[-6,-48]],'#ff7a1e',E,4);poli([[-12,-15],[12,-15],[9,-28],[-9,-28]],'#ffffff');luz(0,-54,30,30,'#ffe04a',.4+v*.6);elipse(0,-54,8,8,v>.5?'#fff6a0':'#ffae1e',E,0,3)},
  plateia:ELE.map((f,i)=>({w:[130,140,190,130][i],h:[140,130,150,130][i],d(a,c){f(1,a,c)}})).concat([{w:120,h:90,fixo:1,d(a,c){balde(1,a,c)}}]),
  marcos:[vigia,caixa],voadores:[gotao,perdido,nuvem],
  particula(x,y,d,vida,i,c,r){pingo(x,y,(4+r*6)*vida+2,i%2?'#c8f54a':'#eaffb0')},
  frente(t,p,e,i){for(let k=0;k<30;k++){const q=t*(1.5+rnd(k)*.6)+rnd(k+9),f=mod(q,1),x=rnd(k+3+Math.floor(q))*(W+80)-20,y=f*(H+80)-60;g.globalAlpha=.42;linha([[x,y],[x-7,y+36]],'#d8ff7a',2.6)}g.globalAlpha=1},
  apertador:pe(furado)};
const MUNDO2={nome:'o muro vem abaixo',forca:1,onda:'#ffffff',nevoa:'#c81c28',nevoaMax:.72,amb:1,vinheta:.42,
  // a estrada é o próprio muro caído: tijolo escuro com luz branca nas frestas
  pistaPx(u,v,x,y){const a=borda(u);if(a>236&&a<276){const o=Math.abs(mod(v*48,1)-.5)*2;if(a<241)return [255,70,70,110];if((a-241)/35<1-o)return pal(['#9a8c8c','#d8ccc8','#fff6f2'],1-(a-241)/35,x,y);return [30,8,14,0]}
    if(a>=276)return this.chaoPx(u*.644,v,x,y);const l=Math.floor(v*64),b=mod(v*64,1),k=mod(u*8+(l%2?.5:0),1),id=Math.floor(u*8+(l%2?.5:0)),n=fbm(u,v,40,160,3)*.5,f=h2(mod(id,8)+3,l);if(b<.09||k<.035)return fbm(u,v,8,24,3)>.58?[255,235,230,90]:[10,6,10,0];return pal(['#1a1218','#281a22','#3a222a','#4a2a30'],n+f*.45-.05,x,y)},
  chaoPx(u,v,x,y){const [d,id]=pedras(u,v,8,30),n=fbm(u,v,40,160,3);if(d<.06)return h2(id,8)>.72?[255,236,230,90]:[84,8,18,0];if(d<.11)return [112,12,24,0];return pal(['#98182a','#ae2032','#c62c3a','#dc4446'],n*.7+h2(id,3)*.5-.1,x,y)},
  prepara(){this.fundo=ceuDe(['#2a0208','#5a0610','#960e1a','#d01c26','#f4443a','#ffa08a'],.13);this.n1=nuvens(150,5,.47,['#16040a','#3a0a14','#7a141e'],1);
    this.muro=pintura(1080,186,3,(u,v,i,j)=>{const y=1-v,q=Math.abs(mod(u+.25,.5)-.25)*2,h=.5+fbm(u,.3,14,1,3)*.5-clamp(.2-q)*2.2;if(y>h)return;if(h-y<.03)return [255,210,200];const l=(j/6)|0,a=(i+(l%2?6:0))%12;if(j%6===0||a===0)return fbm(u,v,7,3,3)>.57?[255,244,238]:[24,4,10];return pal(['#4a0a14','#6e101c','#961a26'],h2(((i+(l%2?6:0))/12)|0,l)*.8+fbm(u,v,40,12,2)*.3,i,j)})},
  ceu(t,p,e,i,go,v){const sx=-v*26;g.drawImage(this.fundo,0,0);soma(.28+p.v*.3,()=>{g.translate(W/2,HOR-90);for(let k=0;k<14;k++){const a=k/14*TAU-t*.24;poli([[0,0],[Math.cos(a-.1)*540,Math.sin(a-.1)*540],[Math.cos(a+.1)*540,Math.sin(a+.1)*540]],'#ff8a80')}});rola(this.n1,-t*40+sx,-36);luz(W/2+sx,HOR-40,300,150,'#ffffff',.5+p.v*.4);rola(this.muro,sx+Math.round((rnd(Math.floor(t*20))-.5)*p.v*6),HOR-176)},
  neblina(){},nObjetos:5,objeto(tp,t,v,k){const a=mod(Math.floor(t*M.bpm/30+k),2);tp===4?balde(2,a,k&1):ELE[tp](2,a,k&1)},
  poste(t,v,k,lado){for(const [x,h] of [[-9,-34],[1,-58],[11,-42]]){li([[x,0],[x*1.3,h]],'#8a7a7c',5);poli([[x*1.3-5,h],[x*1.3+5,h],[x*1.5,h-15]],'#f0e8e4',E,3)}cx(0,0,40,12,'#4a1a22',4);luz(0,-30,30,40,'#ff3a44',v*.5)},
  plateia:ELE.map((f,i)=>({w:[130,150,130,160][i],h:[145,120,245,155][i],d(a,c){f(2,a,c)}})).concat([{w:120,h:150,fixo:1,d(a,c){balde(2,a,c)}}]),
  marcos:[murada,cornetas],voadores:[tijolo,papel,faisca],
  particula(x,y,d,vida,i,c,r){const z=(8+r*10)*vida+3;g.save();g.translate(x,y);g.rotate(d*8*(r-.5)+i);if(i%2){poli([[-z*.8,-z*.45],[z*.8,-z*.45],[z*.8,z*.45],[-z*.8,z*.45]],'#c82a38',E,2.5)}else poli([[0,-z],[z*.5,0],[0,z],[-z*.5,0]],'#ffffff',E,2);g.restore()},
  frente(t,p,e,i){for(let k=0;k<26;k++){const q=t*(1.9+rnd(k)*.7)+rnd(k+9),f=mod(q,1),x=rnd(k+3+Math.floor(q))*(W+160),y=f*(H+80)-60;g.globalAlpha=.36;linha([[x-f*90,y],[x-f*90-15,y+40]],k%3?'#ffffff':'#ff8a8a',2.6)}g.globalAlpha=1},
  apertador:pe(coturno)};
return {...MUNDO0,mundos:[MUNDO0,MUNDO1,MUNDO2],voz,
  // Psychosocial, versão do álbum (4:44): segundos dos versos e o assunto de cada um (sem a letra)
  versos:[
    {t:36.3,ate:39.2,gesto:'aponta',tema:'já cumpriu a parte dele e quer sair'},
    {t:64.5,ate:66.8,gesto:'some',tema:'sozinho, como todo mundo'},
    {t:67.25,ate:70.1,gesto:'abriga',mundo:1,tema:'a chuva ameaça a todos'},
    {t:71.1,ate:73.8,gesto:'empurra',tema:'espremido contra o muro'},
    {t:74.5,ate:77,gesto:'some',tema:'ninguém mais enxerga'},
    {t:77.6,ate:80.6,gesto:'peito',tema:'o sacrifício guardado no peito'},
    {t:81.45,ate:86,gesto:'grito',mundo:2,tema:'o nome da música, aos gritos'},
    {t:88.6,ate:93.2,gesto:'grito',tema:'os gritos voltam'},
    {t:96.2,mundo:1,tema:'rachaduras e ruínas'},
    {t:111.8,ate:114.4,gesto:'aponta',mundo:0,tema:'cobra que o outro admita'},
    {t:124.1,ate:126.8,gesto:'abriga',mundo:1,tema:'a chuva volta'},
    {t:127.9,ate:130.7,gesto:'empurra',tema:'espremido contra o muro'},
    {t:131.2,ate:133.8,gesto:'some',tema:'ninguém mais enxerga'},
    {t:134.3,ate:137.6,gesto:'peito',tema:'o sacrifício guardado no peito'},
    {t:138.05,ate:143.9,gesto:'grito',mundo:2,tema:'o nome da música, aos gritos'},
    {t:145,ate:151.2,gesto:'grito',tema:'os gritos voltam'},
    {t:152.3,mundo:1,tema:'parte instrumental'},
    {t:178.6,ate:182.3,gesto:'grito',mundo:2,tema:'até onde se aguenta'},
    {t:209.05,ate:212.6,gesto:'aponta',mundo:0,tema:'acusa a mentira de quem manda'},
    {t:218.44,ate:221.2,gesto:'aponta',tema:'a caçada: encara e pergunta'},
    {t:221.7,ate:223.7,gesto:'some',tema:'sozinho, como todo mundo'},
    {t:224.43,ate:227.5,gesto:'abriga',mundo:1,tema:'a chuva cai sobre todos'},
    {t:228.28,ate:231,gesto:'empurra',tema:'espremido contra o muro'},
    {t:231.75,ate:234.3,gesto:'some',tema:'ninguém mais enxerga'},
    {t:234.72,ate:237.6,gesto:'peito',tema:'o sacrifício guardado no peito'},
    {t:238.43,ate:241.4,gesto:'abriga',mundo:2,tema:'a chuva volta, agora no muro'},
    {t:242.33,ate:245.6,gesto:'empurra',tema:'o muro aperta mais'},
    {t:245.95,ate:248.6,gesto:'some',tema:'ninguém mais enxerga'},
    {t:248.95,ate:252,gesto:'peito',tema:'o sacrifício guardado no peito'},
    {t:254.196,mundo:0,tema:'só o riff: parece que o tempo abriu'},
    {t:255.4,ate:258.6,gesto:'baila',tema:'instrumental: dança achando que passou'},
    {t:260.2,ate:263.4,gesto:'baila',tema:'instrumental: dança de novo'},
    {t:264.816,ate:268.4,gesto:'grito',mundo:2,tema:'até onde se aguenta, aos gritos'},
    {t:271.9,ate:275.5,gesto:'grito',tema:'o último grito'}],
  protagonista:guarda,giro:.42,capaMundo:2,
  cores:[['#1fb4ff','#06386e','#c0f0ff'],['#ff3348','#6e0616','#ffc0c0']],destaque:'#ffd21e',barra:'#ffffff',
  intro:['WEATHER','THE BEAT'],unidade:'STEPS',elogios:['SOAKED!'],ouroTxt:['SPLASH!'],
  // ícones: a gota e o muro
  icones:[()=>{pingo(0,8,25,'#ffffff','#04284e');elipse(-9,12,5,10,'#8ad8ff')},
    ()=>{for(const [x,y,w] of [[-19,-26,34],[19,-26,34],[-32,0,16],[0,0,40],[32,0,16],[-19,26,34],[19,26,34]]){ret(x-w/2-3,y-13,w+6,26,'#4a0410');ret(x-w/2,y-10,w,20,'#ffffff');ret(x-w/2,y+5,w,5,'#ffb0b0')}}],
  texBotao:(u,v)=>(fbm(u,v,4,4,2)-.5)*.32,
  // capa: o guarda-chuva remendado abriga o pato e o caracol, que nem percebem
  mascote(t){const s={capa:1,t:.4,bat:0,nbat:0,e:.8,i:.8,go:9,mundo:1,cena:5,cenas:6,muda:9,vem:0,segura:0,solta:9,boca:.95,olhar:0,pisca:0,gesto:null,gk:0,gt:0,pisa:[0,0],total:.8,fim:-1};
    g.save();g.translate(-108,12);g.scale(.68,.68);pato(0,1,0);g.restore();g.save();g.translate(104,12);g.scale(.68,.68);caracol(0,0,1);g.restore();
    g.save();g.translate(-W/2,-HOR-30-26);guarda(s);g.restore()}};
})();
