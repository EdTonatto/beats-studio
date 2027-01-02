/* ================= FENDA: um bule de porcelana que tenta segurar a pressão. O chá da tarde vira tempestade na xícara e depois erupção; a cada virada da música a porcelana racha mais, e a fenda vira a boca dele ================= */
TEMAS.fenda=(()=>{
const E='#160a1c',{li,cx}=KIT;
const CREME='#fff4de',SOMB='#d8bfa4';
// pintura de rosto pequena, usada pelo elenco: m = mundo, a = quadro, y = altura do centro
const cara=(y,m,a,d=9,r=4.5)=>{
  if(m===0){if(a)for(const s of [-1,1]){g.beginPath();g.arc(s*d,y+2,r,Math.PI*1.1,-.1*Math.PI);g.strokeStyle=E;g.lineWidth=3;g.stroke()}else for(const s of [-1,1]){elipse(s*d,y,r*.8,r,E);elipse(s*d-1,y-2,1.5,1.5,'#fff')}
    for(const s of [-1,1])elipse(s*(d+7),y+7,4,2.6,'#ff9aa0');g.beginPath();g.arc(0,y+4,4.5,.15,Math.PI-.15);if(a){g.closePath();g.fillStyle='#a02840';g.fill()}g.strokeStyle=E;g.lineWidth=2.6;g.stroke()}
  else if(m===1){for(const s of [-1,1]){elipse(s*d,y,r*1.25,r*1.35,'#fff',E,0,2.5);elipse(s*d,y+(a?-1:1),1.8,1.8,E);linha([[s*(d-5),y-10],[s*(d+6),y-6]],E,2.6)}elipse(0,y+11,a?5:3.5,a?6:3,'#3a1020',E,0,2)}
  else{for(const s of [-1,1]){poli([[s*(d-6),y-2],[s*(d+6),y-8],[s*(d+5),y+4],[s*(d-3),y+4]],'#ffe04a',E,2.5);ret(s*d-1,y-2,3,4,E)}
    const q=[];for(let i=0;i<=6;i++)q.push([-13+i*4.4,y+10+(i%2?-3:2)]);for(let i=6;i>=0;i--)q.push([-13+i*4.4,y+12+(a?8:2)+(i%2?-3:2)]);poli(q,'#ffd23a',E,2)}};
const pernas=(a,c,w=7,x=11)=>{for(const s of [-1,1]){li([[s*x,-16],[s*(a?x+6:x),-4]],c,w);elipse(s*(a?x+8:x+2),-3,8,4.5,c,E,0,2.5)}};
const bracos=(y,x,a,c)=>{for(const s of [-1,1]){const q=a?[s*(x+16),y-26]:[s*(x+15),y+12];li([[s*x,y],[s*(x+12),y-2],q],c,6);elipse(q[0],q[1],5,5,c,E,0,2.5)}};
const fogo=(x,y,w,h,a,k=1)=>{for(const [q,c] of [[1,'#e0300c'],[.72,'#ff8a1a'],[.42,'#ffe36a']]){const d=a?w*.16:-w*.16;poli([[x-w*.5*q,y],[x-w*.42*q,y-h*.45*q],[x-w*.16*q+d,y-h*.62*q],[x+d*1.5,y-h*q],[x+w*.2*q,y-h*.55*q],[x+w*.45*q,y-h*.5*q],[x+w*.5*q,y]],c,q===1?E:null,3)}};
/* ---------- elenco: os mesmos personagens em três estados ---------- */
// cubo de açúcar: garçom; marinheiro; caramelo em brasa
function cubo(m,a,c){const y=a?-6:0,f=['#ffffff','#d8ecf4','#5a2410'][m],l=['#e4dcd4','#9ab8cc','#341008'][m];pernas(a,['#8a6a5a','#ffd02a','#341008'][m]);bracos(-34+y,24,a,['#ffffff','#ffd02a','#5a2410'][m]);
  poli([[-25,-14+y],[19,-14+y],[19,-58+y],[-25,-58+y]],f,E,4);poli([[19,-14+y],[31,-24+y],[31,-68+y],[19,-58+y]],l,E,4);poli([[-25,-58+y],[19,-58+y],[31,-68+y],[-12,-68+y]],m===2?'#ff8a1a':'#ffffff',E,4);
  for(let i=0;i<9;i++)ret(-22+rnd(i+c*4)*36,-54+y+rnd(i+20)*34,3,3,m===2?'#ff7a14':l);g.save();g.translate(-3,0);cara(-40+y,m,a);g.restore();
  if(m===0){poli([[-12,-17+y],[-3,-21+y],[-12,-25+y]],c?'#2f8a8a':'#e8352a',E,2);poli([[6,-17+y],[-3,-21+y],[6,-25+y]],c?'#2f8a8a':'#e8352a',E,2)}
  if(m===1){poli([[-22,-66+y],[24,-66+y],[30,-76+y],[-26,-76+y]],'#ffffff',E,3.5);poli([[-14,-76+y],[18,-76+y],[14,-92+y],[-10,-92+y]],c?'#e8352a':'#2a6ac8',E,3.5)}
  if(m===2){li([[-22,-30+y],[-12,-24+y],[-16,-16+y]],'#ffb02a',3,0);fogo(4,-64+y,38,44,a)}}
// bolinho: cereja; ensopado de guarda-chuva; vulcãozinho
function bolinho(m,a,c){const y=a?-5:0,p=['#ff9ab0','#7ac0d8','#3a1210'][m],q=['#ffe0e6','#c0e8f0','#ff6a14'][m];pernas(a,['#8a5a4a','#2a4a6a','#341008'][m]);bracos(-28+y,24,a,['#ffe0c0','#9ac8dc','#4a1810'][m]);
  poli([[-22,-10+y],[22,-10+y],[30,-44+y],[-30,-44+y]],['#f0b860','#b08a5a','#4a1810'][m],E,4);for(let i=-2;i<=2;i++)linha([[i*9,-12+y],[i*12,-43+y]],m===2?'#ff7a14':'rgba(90,40,10,.35)',3);
  for(const [w,h] of [[34,-48],[25,-62],[14,-75]])elipse(0,h+y,w,11,p,E,0,4);for(const [w,h] of [[20,-52],[13,-66]])elipse(-6,h+y,w*.5,3,q);cara(-27+y,m,a,10,4.2);
  if(m===0){elipse(0,-88+y,8,8,'#e8203a',E,0,3);linha([[1,-95+y],[7,-106+y]],'#3a7a3a',3.5)}
  if(m===1){li([[30,-34+y],[30,-112+y]],'#6a4a2a',4);g.beginPath();g.arc(30,-106+y,34,Math.PI,0);g.closePath();g.fillStyle=c?'#ffd02a':'#e8352a';g.fill();g.strokeStyle=E;g.lineWidth=4;g.stroke();linha([[30,-140+y],[30,-106+y]],E,3)}
  if(m===2)fogo(0,-78+y,34,46,a)}
// xícara: vapor de coração; barquinho com vela de guardanapo; rachada e cheia de lava
function xicara(m,a,c){const y=a?-4:0,k=['#ffffff','#f0e0c0','#2a1418'][m],f=[['#3aa0a0','#e86a8a'],['#2a6ac8','#e8352a'],['#ff7a14','#ffb02a']][m][c%2];
  g.save();if(m===1)g.rotate(a?.14:-.14);
  if(m!==1)elipse(0,-5,48,9,k,E,0,4);g.beginPath();g.ellipse(40,-36+y,16,15,0,0,TAU);g.strokeStyle=E;g.lineWidth=14;g.stroke();g.strokeStyle=k;g.lineWidth=6;g.stroke();
  g.beginPath();g.moveTo(-38,-62+y);g.bezierCurveTo(-38,-22+y,-20,-8+y,0,-8+y);g.bezierCurveTo(20,-8+y,38,-22+y,38,-62+y);g.closePath();g.fillStyle=k;g.fill();g.strokeStyle=E;g.lineWidth=4;g.stroke();
  linha([[-34,-52+y],[34,-52+y]],f,6);elipse(0,-62+y,38,9,['#c8742a','#c8742a','#ffb02a'][m],E,0,4);cara(-36+y,m,a,11,4.8);
  if(m===0)for(const s of [-1,1]){const h=-84+y-(a?8:0);elipse(s*5,h,7,7,'#ffc0cc');if(s>0)poli([[-12,h+2],[12,h+2],[0,h+16]],'#ffc0cc')}
  if(m===1){li([[0,-62+y],[0,-138+y]],'#c8ccd8',6);elipse(0,-142+y,9,12,'#e8ecf4',E,0,3);poli([[5,-128+y],[5,-74+y],[a?48:42,-80+y]],'#ffffff',E,4);linha([[12,-88+y],[34,-82+y]],f,5)}
  if(m===2){li([[-20,-60+y],[-12,-46+y],[-22,-34+y],[-14,-18+y]],'#ffd23a',4,3);for(const [x,h] of [[-30,26],[22,34],[6,18]]){linha([[x,-60+y],[x,-60+y+h]],E,13);linha([[x,-60+y],[x,-60+y+h]],'#ff8a1a',7)}fogo(0,-62+y,44,30,a)}g.restore();
  if(m===1){for(const s of [-1,0,1])elipse(s*34,-3+(a?s*2:-s*2),22,7,'#ffe8c4',E,0,3)}}
// talher: colher elegante; colher de mergulho; garfo em brasa
function talher(m,a,c){const y=a?-5:0,k=['#dfe6ee','#a8c4d4','#ff6a1a'][m],l=['#a8b4c4','#6a8aa4','#a02008'][m];pernas(a,l,6,8);li([[0,-12+y],[0,-78+y]],k,10,7);bracos(-50+y,7,a,k);
  if(m<2){elipse(0,-106+y,24,32,k,E,0,4);elipse(-4,-110+y,15,22,m?'#c4dce8':'#f6fafd');cara(-106+y,m,a,8,4)}
  if(m===0){if(c){poli([[-24,-132+y],[24,-132+y],[24,-138+y],[-24,-138+y]],E);cx(0,-136+y,30,24,'#2a2434',3);ret(-14,-144+y,28,5,'#e8352a')}else{elipse(0,-138+y,24,6,'#e86a8a',E,0,3);elipse(0,-144+y,13,9,'#e86a8a',E,0,3)}}
  if(m===1){g.strokeStyle=E;g.lineWidth=3;ret(-20,-114+y,40,17,'rgba(60,220,255,.45)');g.strokeRect(-20,-114+y,40,17);li([[24,-96+y],[32,-106+y],[32,-148+y]],c?'#ffd02a':'#e8352a',6)}
  if(m===2){poli([[-25,-82+y],[25,-82+y],[27,-104+y],[-27,-104+y]],k,E,4);for(let i=-1;i<=1;i++)poli([[i*20-6,-100+y],[i*20+6,-100+y],[i*20+5,-140+y-(a?3:0)],[i*20,-150+y],[i*20-5,-140+y]],'#ffb02a',E,3.5);cara(-94+y,m,a,10,4)}}
// pilha parada: macarons; boia de limão; torradas queimadas
function pilha(m,a,c){if(m===0)for(let i=0;i<4;i++){const k=['#ffb0c0','#b8e0a0','#ffd88a','#c0b0f0'][(i+c)%4],y=-i*27,x=i%2?4:-3;elipse(x,y-7,34,9,k,E,0,4);ret(x-31,y-15,62,7,'#fff6e4');elipse(x,y-19,34,10,k,E,0,4);elipse(x-9,y-23,10,3,'rgba(255,255,255,.6)')}
  else if(m===1){const r=a?.12:-.12;g.save();g.translate(0,-36);g.rotate(r);elipse(0,0,40,36,'#ffd02a',E,0,4);elipse(0,0,32,28,'#fff6c8');for(let i=0;i<8;i++){const q=i*TAU/8;poli([[Math.cos(q-.3)*7,Math.sin(q-.3)*6],[Math.cos(q-.3)*27,Math.sin(q-.3)*24],[Math.cos(q+.3)*27,Math.sin(q+.3)*24],[Math.cos(q+.3)*7,Math.sin(q+.3)*6]],'#ffdc3a')}g.restore();elipse(0,-3,50,8,'#ffe8c4',E,0,3)}
  else{for(let i=0;i<3;i++){const y=-i*30,x=i%2?6:-4;poli([[x-34,y],[x+34,y],[x+34,y-20],[x+26,y-28],[x-26,y-28],[x-34,y-20]],i%2?'#2a1010':'#3a1612',E,4);linha([[x-26,y-12],[x-10,y-16],[x+4,y-8],[x+24,y-14]],a?'#ffd23a':'#ff7a14',4)}fogo(0,-86,40,46,a)}}
/* ---------- construções ao longe ---------- */
const torreDoces={w:260,h:400,luz:'#ffe0a0',d(a,c){li([[0,0],[0,-372]],'#e8c060',10,6);elipse(0,-382,12,12,'#e8c060',E,0,4);[[116,0],[86,-128],[56,-246]].forEach(([w,y],i)=>{elipse(0,y-8,w,15,'#ffffff',E,0,5);for(let k=0;k<5-i;k++){const x=(k-(4-i)/2)*38,q=(k+i)%3;
  if(q===0){poli([[x-15,y-14],[x+15,y-14],[x+19,y-40],[x-19,y-40]],'#f0b860',E,4);elipse(x,y-46,21,13,'#ff9ab0',E,0,4);elipse(x,y-62,6,6,'#e8203a',E,0,3)}else if(q===1){elipse(x,y-24,17,8,'#b8e0a0',E,0,4);elipse(x,y-36,17,8,'#b8e0a0',E,0,4)}else poli([[x-18,y-14],[x+18,y-14],[x+2,y-56]],'#ffe8a0',E,4)}})}};
const torreXicaras={w:230,h:400,luz:'#a0f0e0',d(a,c){for(let i=0;i<5;i++){const y=-i*74,x=Math.sin(i*1.7)*12+(a?i*2:-i*2),k=['#ffffff','#8ad0c4','#ffc0cc','#fff0b0','#a8c8f0'][i];elipse(x,y-7,66-i*4,11,k,E,0,4);g.beginPath();g.ellipse(x+50-i*2,y-40,16,15,0,0,TAU);g.strokeStyle=E;g.lineWidth=13;g.stroke();g.strokeStyle=k;g.lineWidth=6;g.stroke();
  poli([[x-26,y-10],[x+26,y-10],[x+46-i*3,y-66],[x-46+i*3,y-66]],k,E,5);linha([[x-38+i*3,y-52],[x+38-i*3,y-52]],i%2?'#e86a8a':'#3aa0a0',7)}}};
const farol={w:230,h:410,luz:'#ffe88a',d(a,c){poli([[-70,0],[70,0],[44,-250],[-44,-250]],'#f0e8dc',E,6);for(const [y,h] of [[-30,46],[-130,42]])poli([[-66-y*.1+y*.0,y],[66+y*.1,y],[61+(y-h)*.06,y-h],[-61-(y-h)*.06,y-h]],'#e8352a',E,4);cx(0,-250,112,16,'#3a3a50',5);cx(0,-266,70,62,a?'#fff6c0':'#ffd85a',5);linha([[-12,-268],[-12,-326]],E,4);linha([[12,-268],[12,-326]],E,4);poli([[-52,-328],[52,-328],[0,-384]],'#e8352a',E,5);elipse(0,-390,9,9,'#3a3a50',E,0,4);
  soma(.5,()=>{for(const s of [-1,1])poli([[s*30,-296],[s*115,-340],[s*115,-250]],'#fff0a0')});for(const s of [-1,0,1])elipse(s*52,-4,40,12,'#ffe8c4',E,0,4)}};
const onda={w:340,h:330,d(a,c){g.beginPath();g.moveTo(-160,0);g.bezierCurveTo(-120,-120,-70,-270,50,-290);g.bezierCurveTo(130,-296,150,-220,110,-190);g.bezierCurveTo(100,-226,50,-230,40,-180);g.bezierCurveTo(24,-110,90,-40,160,0);g.closePath();g.fillStyle='#b8661e';g.fill();g.strokeStyle=E;g.lineWidth=7;g.stroke();
  for(const q of [0,1,2])linha([[-116+q*34,-10],[-76+q*30,-110],[-20+q*22,-200+q*18]],'#e8a040',8);for(const [x,y,r] of [[60,-288,26],[100,-272,24],[126,-240,22],[114,-204,18],[20,-280,20]])elipse(x,y+(a?4:0),r,r*.9,'#fff0d4',E,0,4)}};
const cafeteira={w:250,h:420,luz:'#ff8a20',d(a,c){poli([[-76,0],[76,0],[56,-150],[-56,-150]],'#3a2428',E,6);poli([[-52,-150],[52,-150],[78,-290],[-78,-290]],'#4a2c2e',E,6);linha([[-24,-4],[-16,-148],[-26,-286]],'#6a4040',7);linha([[28,-4],[18,-148],[30,-286]],'#1e0e12',9);cx(0,-144,118,16,'#8a5a50',5);li([[76,-270],[116,-258],[110,-170],[70,-180]],'#1e0e12',14,7);
  li([[-50,-140],[-30,-100],[-46,-60],[-22,-10]],'#ffb02a',7,5);li([[30,-280],[14,-230],[34,-190]],'#ffb02a',7,5);for(const [x,h] of [[-60,70],[-10,40],[50,90]]){linha([[x,-288],[x,-288+h]],E,24);linha([[x,-288],[x,-288+h]],'#ff7a14',15);linha([[x-3,-286],[x-3,-290+h*.7]],'#ffd23a',5)}fogo(0,-286,110,a?124:104,a)}};
const ruinas={w:250,h:380,luz:'#ff5a14',d(a,c){for(let i=0;i<7;i++){const y=-i*34,x=Math.sin(i*2.3)*16;poli([[x-80+i*6,y-4],[x+76-i*5,y],[x+84-i*6,y-22],[x+30,y-28],[x+18,y-16],[x-10,y-30],[x-86+i*6,y-24]],i%2?'#2a1418':'#452026',E,5);linha([[x-60+i*5,y-14],[x-20,y-10],[x+10,y-8]],'#ff7a14',5)}poli([[-50,-238],[44,-238],[58,-330],[30,-306],[10,-342],[-14,-304],[-40,-336],[-60,-300]],'#5a2a30',E,6);fogo(0,-240,60,70,a)}};
/* ---------- bichos e coisas no ar ---------- */
const saquinho=(m)=>({w:120,h:110,ritmo:m?9:7,d(a,c){KIT.asas(a,.9,m===1?'#8aa8c0':'#ffffff','#ffd0d8');poli([[-15,-12],[15,-12],[18,24],[-18,24]],m===1?'#c8b090':'#f0dcb4',E,4);ret(-13,8,26,13,'#a8642a');linha([[0,-12],[0,-36]],E,3);cx(0,-34,18,15,c?'#e8352a':'#3aa0a0',3);g.save();g.scale(.8,.8);cara(0,m,a,8,4);g.restore()}});
const petala={w:40,h:40,modo:'cai',d(a,c){elipse(0,0,13,7,c?'#ffb0c4':'#ffffff',E,a?.6:-.2,2.5)}};
const coracao={w:60,h:60,modo:'sobe',d(a,c){for(const s of [-1,1])elipse(s*8,-5,10,10,'#ffd0d8',E,0,3);poli([[-16,0],[16,0],[0,19]],'#ffd0d8',E,3);for(const s of [-1,1])elipse(s*7,-5,9,9,'#ffd0d8')}};
const gota={w:36,h:50,modo:'cai',k:.8,d(a,c){poli([[0,-20],[9,4],[0,14],[-9,4]],'#8ad8ff',E,3);elipse(0,5,9,9,'#8ad8ff');elipse(-3,4,2.5,4,'#fff')}};
const limao={w:80,h:80,modo:'gira',d(a,c){elipse(0,0,30,30,'#ffd02a',E,0,4);elipse(0,0,23,23,'#fff6c8');for(let i=0;i<8;i++){const q=i*TAU/8;linha([[Math.cos(q)*6,Math.sin(q)*6],[Math.cos(q)*18,Math.sin(q)*18]],'#ffdc3a',8)}}};
const brasa={w:50,h:60,modo:'sobe',ritmo:11,d(a,c){poli([[0,-24],[11,0],[7,16],[0,22],[-9,14],[-11,0]],'#ff6a14',E,3);poli([[0,-10-a*5],[5,6],[0,14],[-5,6]],'#ffe27a')}};
const caco={w:80,h:80,modo:'gira',d(a,c){poli([[-24,-14],[10,-28],[26,4],[2,26],[-20,16]],c?'#fff4de':'#8ad0c4',E,4);linha([[-14,-8],[12,-16]],c?'#3aa0a0':'#ffffff',5);linha([[-18,14],[2,24]],'#ff7a14',4)}};
/* ---------- pés ---------- */
const sola=(k=1)=>{g.beginPath();g.moveTo(-46*k,-16);g.bezierCurveTo(-54*k,-62,-76*k,-110,-69*k,-156);g.bezierCurveTo(-62*k,-194,-28*k,-212,4*k,-230);g.bezierCurveTo(40*k,-248,70*k,-226,66*k,-180);g.bezierCurveTo(62*k,-142,42*k,-116,42*k,-84);g.bezierCurveTo(42*k,-56,48*k,-40,46*k,-16);g.bezierCurveTo(40*k,24,-40*k,24,-46*k,-16);g.closePath()};
// perna entrando no calçado: deixa claro que é um pé visto de cima
const perna=(c,l,escuro)=>{g.beginPath();g.ellipse(0,-18,35,25,0,0,TAU);enche(escuro,E,5);poli([[-25,84],[-24,-20],[-14,-32],[14,-32],[24,-20],[25,84]],c,E,5);linha([[-13,78],[-13,-18]],l,6)};
const enche=(f,l,w)=>{if(f){g.fillStyle=f;g.fill()}if(l){g.strokeStyle=l;g.lineWidth=w;g.lineJoin='round';g.stroke()}};
const olhosPe=(y,tipo,a)=>{for(const s of [-1,1]){const x=s*24-3;
  if(tipo===0){if(a===1){elipse(x,y,13,15,'#fff',E,0,4);elipse(x+1,y-1,7,9,E);elipse(x-2,y-5,3,3,'#fff')}else{g.beginPath();g.arc(x,y-3,12,.1,Math.PI-.1);enche(null,E,5);for(const q of [-.5,0,.5])linha([[x+Math.sin(q)*12,y+8],[x+Math.sin(q)*19,y+14]],E,3)}}
  else if(a===2)linha([[x-13,y+2],[x+13,y+2]],E,6);
  else if(tipo===1){elipse(x,y,15,17,'#fff',E,0,4);elipse(x+1,y+(a?-4:2),5,6,E);linha([[x-s*12,y-27],[x+s*13,y-19]],E,6)}
  else{poli([[x-s*15,y+2],[x+s*17,y-16],[x+s*15,y+12],[x-s*8,y+14]],'#ffe04a',E,5);elipse(x+s*3,y+1,4,a?8:6,E)}}};
function pantufa(cor,a){const c=cor[0],branco=c==='#f4ecd8',f=branco?'#8ad0c4':'#fff4de';   // pantufa de crochê que cochila e acorda quando pisa
  sola(1.03);enche(null,E,24);sola(1.03);enche(null,'#c89a6a',13);sola();enche(c,E,5);g.save();sola();g.clip();for(let y=-246;y<10;y+=13)for(let x=-84;x<84;x+=15){const o=mod(y/13|0,2)?7:0;linha([[x+o-5,y],[x+o,y+6],[x+o+5,y]],branco?'#dccdb0':'#b82020',3)}g.restore();
  g.beginPath();g.ellipse(0,-22,44,32,0,0,TAU);enche('#ffffff',E,5);perna('#ffd9c0','#ffeadc','#b08a7a');for(let i=0;i<3;i++)linha([[-22,24+i*22],[22,24+i*22]],f,10);
  for(let i=0;i<13;i++){const q=Math.PI*(1+i/12);elipse(Math.cos(q)*39,-22+Math.sin(q)*28,9,9,i%2?'#ffffff':'#ece2d8')}
  g.save();g.translate(0,8);olhosPe(-150,0,a);for(const s of [-1,1])elipse(s*42-3,-124,9,6,'#ff9aa0');if(a===1)elipse(-3,-108,10,12,'#a02840',E,0,4);else{g.beginPath();g.arc(-3,-114,9,.2,Math.PI-.2);enche(null,E,4.5)}g.restore();
  for(const s of [-1,1])g.beginPath(),g.ellipse(18+s*15,-216,15,9,s*-.35,0,TAU),enche(f,E,4);elipse(18,-216,7,7,f,E,0,4)}
function galocha(cor,a){const [c,e,l]=cor;   // galocha de borracha, de olho arregalado
  sola(1.05);enche(null,E,26);sola(1.05);enche(null,'#ffd02a',15);for(const [x,y,q] of [[-80,-130,.1],[-74,-98,-.3],[-56,-64,-.4],[74,-170,-.2],[52,-122,.5],[40,-84,.1]]){g.save();g.translate(x,y);g.rotate(q);ret(-6,-4,12,8,E);g.restore()}
  sola();enche(c,E,5);g.save();sola();g.clip();elipse(62,-130,26,110,e);elipse(-36,-184,12,30,l,null,.7);elipse(-56,-136,6,18,l,null,.1);g.restore();
  g.beginPath();g.ellipse(0,-22,43,32,0,0,TAU);enche(c,E,5);perna('#3a5a7a','#6a8aa8',e);
  g.save();g.translate(0,8);olhosPe(-152,1,a);if(a===1)elipse(-3,-100,15,14,'#3a1020',E,0,5);else{const q=[];for(let i=0;i<=6;i++)q.push([-24+i*7,-106+(i%2?-5:4)]);linha(q,E,6)}g.restore();
  for(const [x,y] of [[-58,-186],[50,-212]])poli([[x,y-15],[x+8,y+3],[x,y+10],[x-8,y+3]],'#8ad8ff',E,3)}
function ferro(cor,a){const [c,e,l]=cor;luz(0,-110,118,160,'#ff6a14',a===1?.9:.5);   // bota de ferro em brasa: a fenda é a boca
  sola(1.04);enche(null,E,25);sola(1.04);enche(null,c,14);sola();enche('#6a3436',E,5);g.save();sola();g.clip();elipse(60,-120,28,110,'#43191f');poli([[-90,-176],[80,-214],[80,-260],[-90,-260]],'#8a5a50',E,5);for(let i=0;i<5;i++)elipse(-38+i*23,-196-i*5,4.5,4.5,'#e0b0a0',E,0,2);g.restore();
  for(const q of [[[-66,-132],[-50,-122],[-54,-102]],[[32,-96],[20,-82],[26,-62]],[[62,-170],[48,-160],[54,-142]]]){linha(q,E,10);linha(q,a===1?'#ffe36a':'#ff8a1a',5)}
  g.beginPath();g.ellipse(0,-22,43,32,0,0,TAU);enche('#6a3a38',E,5);perna('#33191c','#8a4038','#1a0a0e');linha([[6,80],[14,50],[2,26],[12,-8]],'#ff8a1a',6);for(const s of [-1,1])elipse(s*36,-26,5,5,'#e0b0a0',E,0,2);
  g.save();g.translate(0,10);olhosPe(-152,2,a);const q=[],ab=a===1?24:8;for(let i=0;i<=8;i++)q.push([-41+i*9.6,-110+(i%2?-7:5)+Math.abs(i-4)*-2]);for(let i=8;i>=0;i--)q.push([-41+i*9.6,-110+ab*Math.sin((i+.7)/9.4*Math.PI)+(i%2?-5:7)+Math.abs(i-4)*-2]);poli(q,a===1?'#ffe98a':'#ffa52a',E,5);g.restore()}
const pe=fn=>function(cor,a){return sprite(230,370,115,300,()=>fn(cor,a),{grao:.07,vol:.16})};
/* ---------- o bule ---------- */
// trincas na ordem em que aparecem: uma nova a cada troca de cena
const TRINCAS=[[[58,-206],[44,-182],[62,-160],[50,-138]],[[-92,-176],[-74,-160],[-88,-136],[-70,-116],[-78,-92]],[[50,-138],[80,-120],[72,-94],[96,-76]],[[-30,-210],[-16,-192],[-34,-176]],[[92,-170],[104,-146],[90,-130]],[[-78,-92],[-50,-76],[-56,-48],[-34,-30]],[[72,-94],[48,-70],[54,-44],[30,-24]],[[10,-212],[2,-196],[14,-184]]];
function luva(x,y,r,s,m,fecha){const c=['#3aa0a0','#ffd02a','#4a2226'][m];g.save();g.translate(x,y);g.rotate(r);g.scale(s,1);   // luva de cozinha
  poli([[-15,26],[15,26],[17,10],[-17,10]],['#fff4de','#ffffff','#8a5a50'][m],E,4.5);g.beginPath();g.moveTo(-18,12);g.bezierCurveTo(-30,-22,-14,-40,2,-38);g.bezierCurveTo(18,-36,21,-14,18,12);g.closePath();enche(c,E,5);
  g.beginPath();g.ellipse(-21,-2,10,17,fecha?.9:-.55,0,TAU);enche(c,E,4.5);elipse(-15,0,7,9,c);if(m===0)for(const [a,b] of [[-4,-20],[8,-10],[-3,0]])elipse(a,b,3.5,3.5,'#fff4de');if(m===2)linha([[-8,-26],[2,-14],[-4,-2],[8,6]],'#ff8a1a',4);if(m===1)elipse(6,-22,4,8,'#fff6c0');g.restore()}
// gestos dos versos: olhos (aperta os olhos com as luvas), preso (segura a tampa a todo custo), grito (ondas saindo da boca), fala (luvas em concha)
function bule(s){const G=n=>s.gesto===n?s.gk:0,go_=G('olhos'),gg=G('grito'),gf=G('fala'),m=s.mundo,t=s.t,hold=Math.max(s.segura*(1-Math.max(go_,gg,gf)),G('preso')),nasceu=s.muda<.4?Math.sin(s.muda/.4*Math.PI):0,fim=s.fim>.25,c=['#fff4de','#2f7f8c','#5c2a2c'][m],som=['#e4cba8','#1c5668','#36141a'][m],cl=['#ffffff','#6ac4c8','#8a4038'][m];
  const treme=Math.max(hold*.9,go_*.8,gg,s.vem,m===2?.3+s.bat*.4:0),tx=(rnd(Math.floor(t*30)*2)-.5)*7*treme,ty=(rnd(Math.floor(t*30)*2+1)-.5)*5*treme;
  const rot=m===0?Math.sin(t*1.5)*.025+(s.nbat%2?1:-1)*s.bat*.022:m===1?Math.sin(t*1.9)*.13:(s.nbat%2?1:-1)*s.bat*.03,sobe=m===1?Math.sin(t*1.9+1)*10:s.bat*7;
  g.save();g.translate(W/2+tx,HOR+(m===2?34:26)+ty-sobe-(s.go<.5?Math.sin(s.go/.5*Math.PI)*12:0));g.rotate(rot);const inc=s.vem*.1+hold*.05;g.scale(1.08*(1+inc+s.bat*.018+nasceu*.1),1.05*(1-inc*.7+s.bat*-.02+nasceu*.08));
  const ab=Math.max(s.boca,nasceu,gg*(1.15+.15*Math.sin(t*30)),gf*(.55+.35*Math.abs(Math.sin(t*9)))),press=Math.max(hold,s.vem,gg*.8);
  // alça e bico
  g.beginPath();g.ellipse(-134,-124,44,56,.1,0,TAU);g.strokeStyle=E;g.lineWidth=34;g.stroke();g.strokeStyle=som;g.lineWidth=22;g.stroke();g.strokeStyle=cl;g.lineWidth=5;g.beginPath();g.ellipse(-137,-126,48,60,.1,2.6,4.6);g.stroke();
  g.beginPath();g.moveTo(96,-66);g.bezierCurveTo(150,-78,150,-150,172,-196);g.lineTo(206,-188);g.bezierCurveTo(186,-130,186,-60,104,-26);g.closePath();enche(c,E,6);linha([[166,-190],[210,-182]],E,17);linha([[168,-190],[208,-182]],['#3aa0a0','#e8352a','#8a5a50'][m],9);
  // vapor, fumaça ou lava saindo do bico
  const jato=m===2?1:clamp(.25+s.bat*.35+hold+go_+gg+s.vem+(s.solta<.5?1-s.solta*2:0));
  for(let k=0;k<7;k++){const f=mod(t*(.8+jato*.7)+k/7,1),r=(7+f*19)*(.5+jato*.6),x=192+f*16+Math.sin(t*3+k*2)*7*f,y=-204-f*(50+jato*36);g.globalAlpha=(1-f)*.95;if(m===2){elipse(x,y,r*.75,r*.85,f<.35?'#ffe36a':f<.65?'#ff8a1a':'#a02008',E,0,3)}else elipse(x,y,r,r*.9,m?'#5a7890':'#ffffff',m?E:'#e8c8b8',0,3);g.globalAlpha=1}
  if(m===1&&s.bat>.55){const q=Math.floor(t*12),p=[];for(let i=0;i<5;i++)p.push([196+(rnd(q+i*3)-.5)*34,-210-i*18]);linha(p,E,9);linha(p,'#fff27a',5)}
  // ondas da voz, atrás do corpo para não sujar o rosto
  if(gg+gf>.05)for(let k=0;k<3;k++){const f=mod(t*2.2+k/3,1),r=120+f*(gg?170:110);g.globalAlpha=(1-f)*Math.max(gg,gf);g.beginPath();g.ellipse(0,-112,r,r*.86,0,0,TAU);enche(null,E,17*(1-f)+5);enche(null,['#ffffff','#fff27a','#fff0a0'][m],11*(1-f)+2);g.globalAlpha=1}
  // corpo
  const corpo=()=>{g.beginPath();g.moveTo(-66,-212);g.bezierCurveTo(-170,-182,-156,-40,-74,-8);g.quadraticCurveTo(0,6,74,-8);g.bezierCurveTo(156,-40,170,-182,66,-212);g.closePath()};
  const flash=nasceu>.72;corpo();enche(flash?'#ffffff':c);g.save();corpo();g.clip();if(!flash){g.beginPath();g.rect(-180,-230,360,240);g.ellipse(-26,-128,124,112,0,0,TAU,true);g.fillStyle=som;g.fill();elipse(-92,-164,16,34,cl,null,.45);elipse(-106,-118,7,13,cl,null,.1);
  }if(m===0&&!flash){for(const [x,y,k] of [[-98,-62,1],[92,-62,1],[-52,-34,.8],[40,-32,.8],[0,-196,.8],[104,-128,.7]]){for(let i=0;i<5;i++){const a=i/5*TAU+k;elipse(x+Math.cos(a)*9*k,y+Math.sin(a)*9*k,6*k,6*k,'#3a8ac8')}elipse(x,y,5*k,5*k,'#ffd02a')}}
  if(m===1){for(let i=0;i<5;i++){const f=mod(t*.5+i*.23,1),x=[-112,-60,64,110,10][i];g.globalAlpha=1-f;elipse(x,-190+f*130,5,8,'#a0e8ff');g.globalAlpha=1}}
  if(m===2)for(const [x,h,k] of [[-58,74,0],[-26,38,2],[30,48,4],[62,92,1]]){const q=h*(.75+.25*Math.sin(t*2+k));linha([[x,-216],[x+2,-212+q]],E,25);linha([[x,-216],[x+2,-212+q]],'#ff7a14',17);linha([[x-3,-214],[x-2,-218+q]],'#ffe36a',6)}
  const nt=Math.min(TRINCAS.length,1+s.cena+(m===2?1:0));for(let i=0;i<nt;i++){const novo=i===nt-1&&s.muda<.6?1-s.muda/.6:0,q=TRINCAS[i];if(m)linha(q,E,11);linha(q,m===0?'#7a5a5a':m===1?'#ffb84a':'#ffb02a',(m===0?4:6)+novo*7);if(m===2)linha(q,'#fff0a0',2.5)}
  g.restore();corpo();enche(null,E,7);
  if(m===1){g.beginPath();g.ellipse(0,-40,134,24,0,0,Math.PI);g.strokeStyle=E;g.lineWidth=38;g.stroke();g.strokeStyle='#ffffff';g.lineWidth=27;g.stroke();g.setLineDash([46,52]);g.strokeStyle='#e8352a';g.lineWidth=27;g.stroke();g.setLineDash([])}
  // rosto
  const ol=s.olhar*9,esb=1+press*.22+nasceu*.15,gira=m===2?0:hold;
  for(const q of [-1,1]){const x=q*45,y=-146;
    if(go_>.45){const k=3*Math.sin(t*34+q);if(m===2)elipse(x,y,30,27,'#ff8a1a',E,0,6);linha([[x+q*24,y-19+k],[x-q*15,y+k*.5],[x+q*24,y+19+k]],E,11);for(const v of [-1,0,1])linha([[x-q*24,y+v*11],[x-q*(34+k),y+v*17]],m===2?'#ffe36a':'#e8352a',4);linha([[x-q*26,y-36],[x+q*24,y-46]],E,12);continue}
    if(m===0&&s.pisca&&!hold){g.beginPath();g.arc(x,y-4,25,.15,Math.PI-.15);enche(null,E,7);continue}
    if(s.pisca&&m&&!hold){linha([[x-27,y+2],[x+27,y+2]],E,8);continue}
    g.save();g.beginPath();g.ellipse(x,y,29*esb,34*esb,0,0,TAU);enche(m===2?'#ffe36a':'#ffffff',E,6);g.clip();
    if(m===2)elipse(x+ol,y+3,18,20,'#ff5a14');const r=(m===0?17:m===1?9:8)*(1-press*.35);elipse(x+ol+(hold?(rnd(Math.floor(t*24)+q)-.5)*5:0),y+5,r,r*1.15,E);elipse(x+ol-r*.35,y+5-r*.45,r*.36,r*.36,'#ffffff');
    if(m===0&&!press)ret(x-40,y-50,80,26-s.boca*16,c);g.restore();
    if(m===0&&!press)linha([[x-27,y-20-s.boca*12],[x+27,y-20-s.boca*12]],E,6);
    if(press>.5&&m<2)for(const [u,v] of [[-16,14],[14,18]])linha([[x+u,y+v],[x+u*1.4,y+v*1.3]],'#e8352a',3);
    // sobrancelhas: calmas, aflitas, furiosas
    const b=m===0?[-8,-8]:m===1?[-22,-4]:[10,-20],sb=-44-press*8-s.bat*4;linha([[x-q*24,y+sb+b[0]],[x+q*26,y+sb+b[1]]],E,m===2?15:11)}
  if(m===0)for(const q of [-1,1])elipse(q*88,-108,17,10,'#ffab9a');
  if(m===1)for(const q of [-1,1]){const f=mod(t*.9+(q>0?.5:0),1);g.globalAlpha=1-f*.6;poli([[q*100,-196+f*50],[q*100+8,-180+f*50],[q*100,-172+f*50],[q*100-8,-180+f*50]],'#a0e8ff',E,3);g.globalAlpha=1}
  if(m<2){if(Math.max(hold,go_)>.3&&!fim){g.beginPath();g.ellipse(0,-86,40+hold*6,16+hold*8,0,0,TAU);enche('#5a1426',E,6);ret(-36,-100,72,11,'#ffffff');ret(-32,-78,64,9,'#ffffff');for(let i=-2;i<=2;i++)linha([[i*14,-100],[i*14,-70]],E,3)}   // dentes cerrados, segurando a tampa
    else if(ab<.14)m===0?(g.beginPath(),g.arc(0,-102,24,.25,Math.PI-.25),enche(null,E,7)):linha(Array.from({length:7},(_,i)=>[-30+i*10,-88+(i%2?-6:5)]),E,7);
    else{g.beginPath();g.ellipse(0,-88,18+ab*15,6+ab*25,0,0,TAU);enche('#5a1426',E,6);g.save();g.clip();elipse(0,-88+ab*24,17+ab*8,13,'#ff7a8a');g.restore()}}
  else{const p=[],h=10+ab*46;for(let i=0;i<=10;i++)p.push([-80+i*16,-98+(i%2?-10:7)-((i-5)/5)**2*16]);for(let i=10;i>=0;i--)p.push([-80+i*16,-98+(i%2?-8:9)-((i-5)/5)**2*16+h*Math.sin((i+.8)/11.6*Math.PI)]);luz(0,-80,130,70,'#ff8a1a',.4+ab*.5);poli(p,'#ffb02a',E,7);if(ab>.3)poli(p.map(([x,y])=>[x*.72,-80+(y+80)*.55]),'#fff0a0')}
  // tampa: chacoalha com a pressão, pula quando solta e vai pelos ares na erupção
  const salto=m===2?16+s.bat*13+Math.sin(t*3)*4:(s.solta<.45?Math.sin(s.solta/.45*Math.PI)*44:0)+s.bat*(m?11:5)+s.vem*9+nasceu*22,tr=m===2?Math.sin(t*2.2)*.22:(rnd(Math.floor(t*24)+5)-.5)*(.05+press*.16)*(m||press?1:.3);
  if(m===2){fogo(0,-204,112,66+s.bat*26,Math.floor(t*9)%2);for(let i=0;i<7;i++){const f=mod(t*1.3+i/7,1),a=-Math.PI*(.2+.6*rnd(i*3+1)),v=150;elipse(Math.cos(a)*v*f,-216+Math.sin(a)*v*f+120*f*f,8*(1-f*.5),8*(1-f*.5),i%2?'#ffe36a':'#ff7a14',E,0,3)}}
  else if(salto>9)for(const q of [-1,1])elipse(q*70,-214,20,11,'#ffffff','#e8c8b8',0,3);
  g.save();g.translate(0,-210-salto);g.rotate(tr);g.beginPath();g.moveTo(-72,4);g.bezierCurveTo(-60,-40,60,-40,72,4);g.quadraticCurveTo(0,16,-72,4);g.closePath();enche(c,E,7);linha([[-62,2],[0,9],[62,2]],['#3aa0a0','#e8352a','#ff8a1a'][m],7);elipse(-26,-14,14,6,cl,null,-.3);elipse(0,-40,15,14,['#3aa0a0','#e8352a','#8a5a50'][m],E,0,6);elipse(-4,-44,5,4,'rgba(255,255,255,.7)');g.restore();
  // braços: descansam, seguram a tampa no "segurar" e comemoram
  const k=fim||s.go<1?1:0,alvo=q=>{const des=[q*142,-58+Math.sin(t*3+q)*4-(s.pisa[q<0?0:1]||0)*16],seg=[q*52,-238-salto*.9],fes=[q*146,-236+Math.sin(t*12+q)*10],h=Math.max(hold,s.vem);const a=k&&!h?fes:des;let x=mix(a[0],seg[0],h),y=mix(a[1],seg[1],h);const vai=(X,Y,k)=>{x=mix(x,X,k);y=mix(y,Y,k)};vai(q*(74+3*Math.sin(t*34+q)),-142,go_);vai(q*150,-214+Math.sin(t*20+q)*6,gg);vai(q*58,-84,gf);return [x,y,h]};
  for(const q of [-1,1]){const [x,y,h]=alvo(q),o=[q*124,-118],co=[mix(q*172,q*150,h),mix(-100,-190,h)];for(const [cor,l] of [[E,23],[['#e4cba8','#1c5668','#2a1014'][m],13]]){g.beginPath();g.moveTo(...o);g.quadraticCurveTo(...co,x,y+16*(1-h));g.strokeStyle=cor;g.lineWidth=l;g.lineCap='round';g.stroke()}luva(x,y,q*mix(mix(k&&!h?.35:-.2,-1.15,h),-1.5,Math.max(go_,gf)),-q,m,h>.5||go_>.5||gf>.5)}
  g.restore()}
/* ---------- pistas e chãos ---------- */
const listra=(u,n)=>{const q=mod(u*n,1);return q<.5?q*2:2-q*2};
const MUNDO0={nome:'chá da tarde',forca:0,onda:'#fff4de',nevoa:'#ffd8b0',nevoaMax:.5,amb:1,vinheta:.3,
  // toalha xadrez e caminho de mesa de linho
  pistaPx(u,v,x,y){const a=borda(u);if(a>236&&a<276){const o=Math.abs(mod(v*32,1)-.5)*2;if(a>262&&a-262>14*Math.sqrt(Math.max(0,1-o*o)))return pal(['#4f9a90','#62ada2'],.5,x,y);if(a<242)return [60,110,112,0];const f=Math.hypot((a-254)/9,(mod(v*32,1)-.5)*3.2);return f<.5?[226,200,166,0]:[255,246,226,0]}
    if(a>=276)return this.chaoPx(u*.644,v,x,y);const n=fbm(u,v,80,160,2)*.25;if(a<5)return [122,178,172,0];const r=mod(v*16,1),l=Math.abs(a-118);if(r<.06&&l<90)return [86,140,138,0];return pal(['#356a6c','#3f7a7a','#4a8a86'],.3+n+(listra(u,24)>.8?.25:0),x,y)},
  chaoPx(u,v,x,y){const a=mod(u*6,1)<.5,b=mod(v*12,1)<.5,n=(fbm(u,v,60,120,2)-.5)*26,c=a&&b?[88,172,156]:a||b?[168,216,194]:[255,244,222];const t=(x+y)&3?0:-7;return [c[0]+n+t,c[1]+n+t,c[2]+n+t,0]},
  prepara(){this.fundo=ceuDe(['#58bcc4','#84d2ca','#bfe6cc','#ffeec4','#ffd6a4','#ffbf94'],.05);this.nv=nuvens(HOR-60,5,.5,['#ffd8c4','#fff0dc','#ffffff']);this.m1=serra(96,4,.5,.3,['#7ac0a8','#94d0b0','#b0deba'],'#d8f0cc',0);this.m2=serra(64,6,.45,.3,['#ff9a9a','#ffb0a4','#ffc8b0'],'#ffe4cc',0)},
  ceu(t,p,e,i,go,v){const sx=-v*26;g.drawImage(this.fundo,0,0);g.save();g.translate(96+sx*.3,92);g.rotate(t*.12);elipse(0,0,54+p.v*3,54+p.v*3,'#ffd02a',E,0,5);elipse(0,0,44,44,'#fff8d4');for(let k=0;k<9;k++){const q=k*TAU/9;poli([[Math.cos(q)*8,Math.sin(q)*8],[Math.cos(q-.27)*38,Math.sin(q-.27)*38],[Math.cos(q)*41,Math.sin(q)*41],[Math.cos(q+.27)*38,Math.sin(q+.27)*38]],'#ffe04a')}g.restore();
    rola(this.nv,t*9+sx,-6);rola(this.m2,sx*.5+t*1.5+300,HOR-62);rola(this.m1,sx+t*3,HOR-78)},
  neblina(){},nObjetos:5,objeto(tp,t,v,k,lado,go){const a=mod(Math.floor(t*M.bpm/60+k),2);g.save();if(tp===4)g.scale(1.1,1.1);[()=>cubo(0,a,k&1),()=>xicara(0,a,k&1),()=>talher(0,a,k&1),()=>bolinho(0,a,k&1),()=>pilha(0,a,k&3)][tp]();g.restore()},
  poste(t,v,k,lado){li([[0,0],[0,-44]],'#ffffff',5);elipse(0,-54,14,14,lado<0?'#ffffff':'#ff7a8a',E,0,3.5);linha([[-9,-59],[9,-51]],lado<0?'#3aa0a0':'#ffffff',4)},
  plateia:[cubo,bolinho,xicara,talher].map((f,i)=>({w:130,h:[120,130,120,175][i],d(a,c){f(0,a,c)}})).concat([{w:90,h:130,fixo:1,d(a,c){pilha(0,a,c)}}]),
  marcos:[torreDoces,torreXicaras],voadores:[saquinho(0),petala,coracao],
  particula(x,y,d,vida,i,c,r){const z=(8+r*9)*vida+3;g.save();g.translate(x,y);g.rotate(d*8*(r-.5)+i);i%2?ret(-z*.6,-z*.6,z*1.2,z*1.2,E):0;i%2?ret(-z*.6+2,-z*.6+2,z*1.2-4,z*1.2-4,'#ffffff'):elipse(0,0,z*.6,z*.6,c[0],E,0,2);g.restore()},
  apertador:pe(pantufa)};
const MUNDO1={nome:'tempestade na xícara',forca:.55,onda:'#ffe8c4',nevoa:'#1c3a5c',nevoaMax:.62,amb:1,vinheta:.45,
  // cais de madeira molhada sobre um mar de chá
  pistaPx(u,v,x,y){const a=borda(u);if(a>236&&a<276){const q=mod(v*48+(a-256)/46,1);return q<.14?[70,40,20,0]:a<242||a>270?[92,58,28,0]:pal(['#c89a5a','#e8c484','#fff0c8'],.35+Math.sin(q*Math.PI)*.6,x,y)}
    if(a>=276)return this.chaoPx(u*.644,v,x,y);const tb=Math.floor(v*32),j=mod(v*32,1);if(j<.07)return [10,16,28,0];if(Math.abs(a-196)<5&&Math.abs(j-.5)<.1)return [150,160,176,40];const n=fbm(u,v*1,6,256,3)*.7+h2(tb,5)*.35-.1;if(fbm(u,v,8,24,3)>.63)return pal(['#3a6a8a','#5a94b0'],n,x,y);return pal(['#1e2c40','#2a3a50','#384c62','#48607a'],n,x,y)},
  chaoPx(u,v,x,y){const w=fbm(u,v,5,14,3),q=mod(v*14+w*2.4+Math.sin(u*TAU*3)*.35,1),n=fbm(u,v,18,60,2)*.25;if(q>.9&&w>.38)return [255,232,196,30];return pal(['#6a3210','#8a4614','#b0621c','#d08430','#e8a850'],q*.78+n,x,y)},
  prepara(){this.fundo=ceuDe(['#0a1434','#122248','#1c3862','#2c5a80','#4a8aa0'],.16);this.n1=nuvens(HOR-50,5,.4,['#0c1630','#1a2c50','#2c4a70'],1);this.n2=nuvens(180,7,.47,['#1a2c50','#34587e','#5a86a4'],1);this.m1=serra(74,7,.45,.34,['#6a3210','#9a5218','#c87a2a'],'#ffe8c4',0);this.m2=serra(56,9,.45,.34,['#8a4614','#c07024','#e8a044'],'#fff4dc',0)},
  ceu(t,p,e,i,go,v){const sx=-v*26;g.drawImage(this.fundo,0,0);rola(this.n1,-t*40+sx,-10);const q=Math.floor(t/(60/M.bpm)/2),d=t-q*120/M.bpm;if(d<.24){const x=rnd(q*3)>.5?60+rnd(q)*60:W-120+rnd(q)*60;luz(x,110,170,190,'#a0d8ff',.8*(1-d/.24));raio(x,-5,HOR-40,q*7,E,11);raio(x,-5,HOR-40,q*7,'#fff6b0',5)}
    rola(this.n2,-t*78+sx+200,-34);rola(this.m1,t*46+sx,HOR-62+Math.sin(t*1.6)*7);rola(this.m2,-t*70+sx,HOR-42+Math.sin(t*1.9+1)*7)},
  neblina(){},nObjetos:5,objeto(tp,t,v,k,lado,go){const a=mod(Math.floor(t*M.bpm/60+k),2);g.save();g.translate(0,Math.sin(t*3+k)*6);[()=>{g.scale(1.25,1.25);xicara(1,a,k&1)},()=>pilha(1,a,0),()=>cubo(1,a,k&1),()=>{g.scale(1.25,1.25);xicara(1,a,(k+1)&1)},()=>bolinho(1,a,k&1)][tp]();g.restore()},
  poste(t,v,k,lado){li([[0,0],[0,-40]],'#8a6a4a',9);luz(0,-52,34,34,lado<0?'#d8f4ff':'#ff6a5a',.5+v*.5);cx(0,-40,18,24,lado<0?'#f0fbff':'#ff5a4a',3.5);poli([[-13,-64],[13,-64],[0,-78]],'#3a3a50',E,3)},
  plateia:[xicara,cubo,bolinho,talher].map((f,i)=>({w:150,h:[170,120,165,175][i],d(a,c){f(1,a,c)}})).concat([{w:110,h:90,fixo:1,d(a,c){pilha(1,a,c)}}]),
  marcos:[farol,onda],voadores:[gota,saquinho(1),limao],
  particula(x,y,d,vida,i,c,r){const z=(8+r*9)*vida+3;g.save();g.translate(x,y);if(i%2)elipse(0,0,z*.55,z*.55,'#ffe8c4',E,0,2);else{poli([[0,-z],[z*.5,z*.1],[0,z*.6],[-z*.5,z*.1]],'#8ad8ff',E,2)}g.restore()},
  frente(t,p,e,i){for(let k=0;k<30;k++){const f=mod(t*(1.5+rnd(k)*.6)+rnd(k+9),1),x=rnd(k+3+Math.floor(t*(1.5+rnd(k)*.6)+rnd(k+9)))*(W+80)-20,y=f*(H+80)-60;g.globalAlpha=.4;linha([[x,y],[x-9,y+34]],'#c8ecff',2.5)}g.globalAlpha=1},
  apertador:pe(galocha)};
const MUNDO2={nome:'erupção',forca:1,onda:'#ffd23a',nevoa:'#e8641c',nevoaMax:.78,amb:1,vinheta:.4,
  // grelha de ferro sobre a lava
  pistaPx(u,v,x,y){const a=borda(u);if(a>236&&a<276){const n=fbm(u,v,40,64,3);if(a<242||a>270)return [26,10,14,0];return pal(['#d83a0c','#ff7a14','#ffc02a','#fff0a0'],n*1.3-.1,x,y).concat(150)}
    if(a>=276)return this.chaoPx(u*.644,v,x,y);const j=mod(v*24,1),k=mod(u*12+.5,1),n=fbm(u,v,40,120,3)*.5;if(j<.1||k<.05&&a>12)return j<.1?[255,120+n*120,20,90]:[120,40,16,20];if(j<.16)return [20,8,12,0];return pal(['#2a1418','#3a1e22','#4c282a'],n+.2,x,y)},
  chaoPx(u,v,x,y){const [d,id]=pedras(u,v,7,26),n=fbm(u,v,40,160,3);if(d<.1)return [255,214,80,160];if(d<.2)return [255,120,20,110];if(d<.25)return [150,34,10,30];return pal(['#2a1014','#451a1a','#5e2622','#7a342a'],n*.9+h2(id,3)*.3-.15,x,y)},
  prepara(){this.fundo=ceuDe(['#8a1414','#d8340e','#ff6a14','#ff9a24','#ffc83a','#ffe884'],.14);this.n1=nuvens(150,5,.47,['#2a0c14','#5a1a1c','#9a3420'],1);this.m1=serra(104,5,.42,.42,['#3a1014','#5a1c1a','#7a2a1e'],'#ffb02a');this.m2=serra(60,8,.42,.42,['#1e080e','#34101a'],'#ff7a14')},
  ceu(t,p,e,i,go,v){const sx=-v*26;g.drawImage(this.fundo,0,0);soma(.3+p.v*.25,()=>{g.translate(W/2,HOR-110);for(let k=0;k<14;k++){const a=k/14*TAU+t*.22;poli([[0,0],[Math.cos(a-.11)*520,Math.sin(a-.11)*520],[Math.cos(a+.11)*520,Math.sin(a+.11)*520]],'#ffb02a')}});
    rola(this.n1,-t*34+sx,-38);rola(this.m1,sx*.6+t*3,HOR-88);rola(this.m2,sx+t*6+200,HOR-52);
    for(let k=0;k<12;k++){const f=mod(t*(.5+rnd(k)*.5)+rnd(k+7),1),x=rnd(k*3)*W,y=HOR-f*HOR;ret(x+Math.sin(t*3+k)*8,y,5*(1-f)+2,5*(1-f)+2,k%2?'#fff0a0':'#ff5a14')}},
  neblina(){},nObjetos:5,objeto(tp,t,v,k,lado,go){const a=mod(Math.floor(t*M.bpm/30+k),2);[()=>cubo(2,a,k&1),()=>xicara(2,a,k&1),()=>talher(2,a,k&1),()=>bolinho(2,a,k&1),()=>pilha(2,a,0)][tp]()},
  poste(t,v,k,lado){li([[0,0],[0,-44]],'#4a2226',8);cx(0,-42,24,12,'#8a5a50',3.5);fogo(0,-52,26,32+v*16,Math.floor(t*9+k)%2)},
  plateia:[cubo,bolinho,xicara,talher].map((f,i)=>({w:140,h:[130,150,125,175][i],d(a,c){f(2,a,c)}})).concat([{w:100,h:150,fixo:1,d(a,c){pilha(2,a,c)}}]),
  marcos:[cafeteira,ruinas],voadores:[brasa,caco,brasa],
  particula(x,y,d,vida,i,c,r){const z=(8+r*10)*vida+3;g.save();g.translate(x,y);g.rotate(d*8*(r-.5)+i);if(i%2)poli([[-z*.7,-z*.4],[z*.4,-z*.7],[z*.6,z*.5],[-z*.3,z*.7]],'#fff4de',E,2);else poli([[0,-z],[z*.55,0],[0,z*.7],[-z*.55,0]],'#ff8a1a',E,2);g.restore()},
  frente(t,p,e,i){for(let k=0;k<16;k++){const x=(k%2?W-50:50)+Math.sin(t*(.8+rnd(k))+k)*46,y=H-mod(t*(60+rnd(k+4)*80)+rnd(k+8)*H,H*.7);g.globalAlpha=.8;ret(x-3,y-3,6,6,'#ff5a14');ret(x-1,y-2,3,3,'#ffe36a')}g.globalAlpha=1},
  apertador:pe(ferro)};
return {...MUNDO0,mundos:[MUNDO0,MUNDO1,MUNDO2],
  // Duality, versão do álbum: segundos dos versos e o assunto de cada um (sem a letra)
  versos:[
    {t:.75,ate:3.3,gesto:'olhos',tema:'aperta os olhos para aguentar a dor'},
    {t:5.74,mundo:1,tema:'busca um alívio que não dura: começa a tempestade'},
    {t:12.5,ate:15.6,gesto:'preso',tema:'o peso que ele precisa suportar'},
    {t:16.2,mundo:2,tema:'entra o riff: a tampa voa'},
    {t:19.4,ate:21.4,gesto:'grito',tema:'a dor não acaba'},
    {t:26.6,ate:29.2,gesto:'olhos',tema:'a dor continua'},
    {t:53.35,ate:55.4,gesto:'grito',mundo:2,tema:'grita até não poder mais'},
    {t:66.05,ate:68.2,gesto:'fala',mundo:1,tema:'precisa falar'},
    {t:76.5,ate:79.4,gesto:'preso',tema:'preso, sem escolha'},
    {t:81,ate:84.4,gesto:'olhos',mundo:2,tema:'volta o aperto nos olhos, agora na erupção'}],protagonista:bule,giro:.42,capaMundo:2,
  cores:[['#f4ecd8','#5a6a70','#ffffff'],['#e8352a','#6a0c10','#ffb0a0']],destaque:'#ff7a1a',barra:'#fff4de',
  intro:['HOLD','THE LID'],unidade:'STEPS',elogios:['BOILING!'],ouroTxt:['POP!'],
  // ícones: a xícara e a labareda
  icones:[()=>{const F='#16303a';g.beginPath();g.ellipse(27,-2,13,12,0,0,TAU);g.strokeStyle=F;g.lineWidth=8;g.stroke();poli([[-30,-22],[26,-22],[20,12],[8,24],[-12,24],[-24,12]],'#ffffff',F,6);linha([[-26,-8],[22,-8]],'#3aa0a0',7);linha([[-32,34],[28,34]],F,8);for(const x of [-12,8])linha([[x,-30],[x+5,-37],[x,-44]],F,5)},
    ()=>{poli([[0,-44],[12,-22],[24,-26],[30,4],[20,28],[0,38],[-20,28],[-30,4],[-20,-14],[-10,-8]],'#ffd23a','#4a0408',6);poli([[2,-14],[14,10],[0,30],[-14,12]],'#ffffff')}],
  texBotao:(u,v)=>(fbm(u,v,4,4,2)-.5)*.35,
  // capa: o bule metade calmo, metade em erupção
  mascote(t){const b={t:.4,bat:.2,nbat:1,e:.8,i:.8,go:9,cena:5,cenas:6,muda:9,vem:0,segura:0,solta:9,boca:.75,olhar:0,pisca:0,pisa:[0,0],total:.8,fim:-1};const x0=W/2,y0=HOR+24;g.save();g.translate(-x0,-y0);
    for(const [m,a,w] of [[0,-400,x0+400],[2,x0,700]]){g.save();g.beginPath();g.rect(a,-400,w,900);g.clip();bule({...b,mundo:m,bat:0,t:0});g.restore()}
    const z=[];for(let i=0;i<=12;i++)z.push([x0+(i%2?9:-9),y0-252+i*21]);linha(z,E,17);linha(z,'#ffb02a',9);linha(z,'#fff0a0',3);g.restore()}};
})();
