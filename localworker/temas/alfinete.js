/* ================= ALFINETE: um balão gigante de desfile, que ninguém consegue segurar, convida a chuva de alfinetes para a própria festa. A agulha no céu desce a cada virada e mais uma corda arrebenta. Rua de feltro em festa, noite de jeans, almofada de costura no fim do mundo ================= */
TEMAS.alfinete=(()=>{
const E='#140a18',{li,cx}=KIT,PI=Math.PI;
const enche=(f,l,w)=>{if(f){g.fillStyle=f;g.fill()}if(l){g.strokeStyle=l;g.lineWidth=w;g.lineJoin='round';g.stroke()}};
const quadro=(t,s)=>mod(Math.floor(t*M.bpm/60+s),2);
/* ---------- frases cantadas da música inteira: a boca só abre aqui (segundos da gravação original) ---------- */
const voz=[[19.3,19.75],[20.5,21.2],[21.6,22.1],[22.45,22.9],[23.55,23.85],[24.35,25.0],[25.5,27.25],[27.55,28.3],[29.25,29.65],[30.6,31.0],[33.25,34.75],[35.95,37.3],[43.0,44.6],[50.2,52.8],[56.9,57.25],[59.5,61.3],[62.6,63.1],[70.1,70.45],[75.95,76.6],[77.5,78.8],[79.65,80.1],[81.25,81.6],[82.45,83.4],[83.75,87.0],[87.55,87.95],[88.65,90.15],[90.75,93.15],[95.45,96.25],[97.25,99.05],[102.15,102.55],[103.8,104.95],[105.4,106.1],[106.4,107.8],[120.3,120.85],[122.1,122.9],[123.2,124.15],[125.45,128.05],[132.55,133.05],[146.75,149.1],[149.5,150.15],[151.35,152.0],[152.4,152.95],[153.55,153.85],[154.8,156.2],[156.7,157.4],[158.75,161.9],[162.5,165.0],[165.9,171.25],[171.65,172.05],[172.85,174.75],[175.45,178.05],[178.35,179.2],[179.6,185.2],[185.62,186.2],[186.55,188.1],[188.5,191.5],[191.9,192.45],[192.7,194.5],[195.1,197.3],[197.68,199.8],[200.15,201.2],[201.9,204.9],[205.1,205.5],[210.8,212.7],[213.2,214.9],[215.2,218.6],[225.5,227.3],[228.1,229.1],[229.6,231.1],[231.95,235.7],[235.95,237.5],[238.6,240.3],[240.9,243.6],[244.2,244.9],[245.9,247],[247.3,249.1],[249.8,251.8],[252.2,253],[253.4,258]];
const canta=t=>{const q=t-DESL,f=voz.find(f=>q>=f[0]&&q<=f[1]);return f?suave((q-f[0])/.1)*suave((f[1]-q)/.14)*(.5+.5*Math.abs(Math.sin((q-f[0])*6.6+.7))):0};
/* ---------- peças de costura ---------- */
const costura=(p,c,w=3,d=[9,7])=>{g.save();g.setLineDash(d);linha(p,c,w);g.restore()};
const alfinete=(x,y,l,r,c,rot=0,w=5)=>{g.save();g.translate(x,y);g.rotate(rot);linha([[0,-l],[0,0]],E,w+5);linha([[0,-l],[0,-2]],'#e4ecf4',w);linha([[-w*.2,-l],[-w*.2,-l*.35]],'#ffffff',w*.35);elipse(0,-l,r,r,c,E,0,3.5);elipse(-r*.3,-l-r*.35,r*.3,r*.3,'#fff');g.restore()};   // ponta em x,y
const cara=(y,m,a,d=10,r=5)=>{for(const s of [-1,1]){
    if(m===0){if(a)linha([[s*d-r,y+2],[s*d,y-r],[s*d+r,y+2]],E,3.4);else{elipse(s*d,y,r,r*1.25,E);elipse(s*d-1.4,y-2,1.7,1.7,'#fff')}}
    else if(m===1){elipse(s*d,y,r*1.55,r*1.7,'#fff',E,0,2.6);elipse(s*d+(a?2:-2),y-1,2.1,2.5,E);linha([[s*(d-6),y-14],[s*(d+7),y-9]],E,3)}
    else{poli([[s*(d-7),y-2],[s*(d+8),y-10],[s*(d+6),y+5],[s*(d-4),y+6]],'#fff',E,2.6);elipse(s*d,y-1,2.4,2.8,E)}}
  if(m===0){g.beginPath();g.arc(0,y+7,5.5,.1,PI-.1);if(a){g.closePath();enche('#a01840')}enche(null,E,2.8)}
  else if(m===1)linha([[-8,y+15],[-4,y+11],[0,y+15],[4,y+11],[8,y+15]],E,3);
  else{const h=a?12:6;g.beginPath();g.moveTo(-12,y+8);g.lineTo(12,y+8);g.quadraticCurveTo(10,y+9+h,0,y+10+h);g.quadraticCurveTo(-10,y+9+h,-12,y+8);g.closePath();enche('#fff',E,3);for(const x of [-4,4])linha([[x,y+9],[x,y+8+h]],E,2)}};
const cone=(x,y,k,c,l,rot=0)=>{g.save();g.translate(x,y);g.rotate(rot);g.scale(k,k);poli([[-15,2],[15,2],[0,-34]],c,E,4);linha([[-9,-7],[7,-12]],l,4);elipse(0,-36,6,6,l,E,0,3);g.restore()};
const laco=(x,y,k,c)=>{for(const s of [-1,1])poli([[x,y],[x+s*17*k,y-11*k],[x+s*17*k,y+11*k]],c,E,3);elipse(x,y,5*k,5*k,'#fff',E,0,2.5)};
/* ---------- elenco: os mesmos quatro em três estados ---------- */
// botão de camisa: chapéu de festa; rachado, com a linha pendurada; punk de espinhos
function botao(m,a,c){const y=a?-6:0,k=[c?'#ffb02a':'#ff5a5a','#7ab8ff','#241a2c'][m],l=[c?'#ffe08a':'#ffb0a0','#c8e4ff','#ff5a2a'][m];
  for(const s of [-1,1]){li([[s*13,-26+y],[s*(a?20:13),-6]],k,7);elipse(s*(a?24:16),-4,11,6,'#fff6e8',E,0,3)}
  for(const s of [-1,1]){const h=a?-104:-40;li([[s*36,-62+y],[s*52,-64+y+(a?-10:14)],[s*58,h+y]],k,7);elipse(s*58,h+y,7,7,'#fff6e8',E,0,3)}
  if(m===2)for(let i=0;i<9;i++){const q=-PI*(-.05+i*.137);poli([[Math.cos(q-.13)*42,-66+y+Math.sin(q-.13)*42],[Math.cos(q+.13)*42,-66+y+Math.sin(q+.13)*42],[Math.cos(q)*66,-66+y+Math.sin(q)*66]],'#e4ecf4',E,3)}
  elipse(0,-66+y,45,45,k,E,0,4.5);elipse(0,-66+y,33,33,null,l,0,4);elipse(-16,-90+y,11,5,'#fff',null,-.6);
  if(m===1){linha([[20,-106+y],[10,-92+y],[19,-82+y],[13,-74+y]],E,4);linha([[-28,-34+y],[-40,-18],[-26,-8],[-44,-2]],E,7);linha([[-28,-34+y],[-40,-18],[-26,-8],[-44,-2]],'#ffe04a',3.5)}
  cara(-70+y,m===2?2:m,a,12,5.4);if(m===0)cone(8,-108+y,1,'#2ad0c0','#fff6e8',.18)}
// carretel: de laço; desenrolado; com alfinetes de moicano
function carretel(m,a,c){const y=a?-5:0,k=[c?'#3ab4e8':'#ff7ab0','#4a7ad0','#e8281e'][m],l=[c?'#a0e4ff':'#ffc8dc','#90b8f4','#ff9a5a'][m],w=['#f0c890','#8a98b8','#2c1a20'][m];
  for(const s of [-1,1])elipse(s*(a?18:13),-5,11,6,'#3a2030',E,0,3);
  if(m===2)for(let i=-2;i<=2;i++)alfinete(i*11,-118+y,34-Math.abs(i)*5,6,['#ffe04a','#fff','#ffe04a'][(i+2)%3],i*.22,4);
  cx(0,-10+y,78,16,w,4);poli([[-29,-26+y],[29,-26+y],[29,-104+y],[-29,-104+y]],k,E,4);for(let i=0;i<7;i++)linha([[-26,-33+y-i*11],[26,-38+y-i*11]],l,3);
  elipse(0,-67+y,24,23,l);cx(0,-102+y,78,16,w,4);elipse(-22,-111+y,9,2.5,'#fff');
  for(const s of [-1,1]){const h=a?-112:-44;li([[s*29,-70+y],[s*46,-66+y],[s*52,h+y]],k,7);elipse(s*52,h+y,6.5,6.5,l,E,0,3)}
  if(m===1){const p=[[29,-40+y]];for(let i=0;i<9;i++)p.push([34+i*3+(i%2?15:-5),-34+i*4]);linha(p,E,8);linha(p,'#90b8f4',4)}
  cara(-72+y,m,a,10,5);if(m===0)laco(0,-124+y,1.1,c?'#ffb02a':'#2ad0c0')}
// tesoura: as lâminas são as pernas e os anéis são os olhos
function tesoura(m,a,c){const y=a?-4:0,q=a?.34:.13,k=[c?'#ffb02a':'#2ad0c0','#5a8ae0','#e8281e'][m],l=['#dfe8f0','#aab8d0','#f4f8ff'][m];
  for(const s of [-1,1]){g.save();g.translate(0,-84+y);g.rotate(-s*q);const d=m===2?[[-8,0],[9,0],[13,18],[7,28],[13,40],[6,50],[11,60],[0,86]]:[[-8,0],[9,0],[11,46],[0,86]];poli(d.map(([x,h])=>[x*s,h]),l,E,4);linha([[-2*s,8],[-1*s,68]],'#fff',3);g.restore()}
  for(const s of [-1,1]){li([[0,-84+y],[s*(20+q*22),-108+y]],k,11);elipse(s*(23+q*24),-126+y,23,25,k,E,0,4.5)}
  elipse(0,-84+y,9,9,'#ffe04a',E,0,3.5);linha([[-4,-84+y],[4,-84+y]],E,2.5);
  for(const s of [-1,1]){const x=s*(23+q*24),h=-126+y;elipse(x,h,15,17,'#fff',E,0,3.5);if(m===0&&a)linha([[x-8,h+2],[x,h-7],[x+8,h+2]],E,4);else{elipse(x+(m===1?(a?4:-4):s*-2),h+2,m===1?4:7,m===1?4.5:8.5,E);elipse(x-2,h-2,2.4,2.4,'#fff')}if(m===2)poli([[x-s*18,h-4],[x+s*18,h-20],[x+s*10,h-26],[x-s*18,h-22]],'#241a2c',E,3.5)}
  if(m===0)laco(0,-150+y,.9,'#ff5a5a');if(m===1)for(const s of [-1,1])elipse(s*52,-148+y,4,7,'#a8e4ff',E,s*.5,2.5)}
// balõezinhos: a família do protagonista; dedal de capacete; remendado e feliz
function bexiga(m,a,c){const y=a?-16:-4,k=[c?'#ff5a8a':'#ffd23a','#9ad0ff',c?'#ffe04a':'#ffffff'][m];
  const f=[[0,-34+y],[a?7:-7,-22+y*.6],[a?-5:5,-10],[0,-1]];linha(f,E,7);linha(f,'#fff6e8',3);poli([[-8,-34+y],[8,-34+y],[0,-46+y]],k,E,3.5);
  g.beginPath();g.moveTo(0,-42+y);g.bezierCurveTo(-52,-66+y,-46,-134+y,0,-134+y);g.bezierCurveTo(46,-134+y,52,-66+y,0,-42+y);g.closePath();enche(k,E,4.5);elipse(-18,-114+y,7,12,'#fff',null,.5);
  for(const s of [-1,1])elipse(s*(a?46:40),(a?-108:-78)+y,11,8,k,E,s*(a?-.7:.4),3.5);
  if(m===1){g.beginPath();g.moveTo(-36,-108+y);g.bezierCurveTo(-34,-158+y,34,-158+y,36,-108+y);g.closePath();enche('#b8c4d8',E,4);for(let i=0;i<7;i++)elipse(-22+i*7.4,-121+y-(i%2)*11,2.6,2.6,'#5a6a88');cx(0,-103+y,82,10,'#8a98b8',3.5)}
  if(m===2){for(const [x,h,r] of [[24,-112,.5],[-24,-70,-.4]]){g.save();g.translate(x,h+y);g.rotate(r);cx(0,5,26,11,'#ffb07a',3);g.restore()}for(let i=-1;i<=1;i++)alfinete(i*15,-130+y+Math.abs(i)*4,26,6,i?'#e8281e':'#2ad0c0',i*.4,4)}
  cara(-90+y,m,a,12,5.2)}
// almofada de alfinetes em forma de tomate, parada no chão
function almofada(m,a,c){const k=['#ff6a4a','#4a6ac0','#c81e1e'][m],l=['#ff9a7a','#7a9ae8','#f0503a'][m],n=[3,6,11][m];
  for(let i=0;i<n;i++){const q=-PI*(.12+.76*(i+.5)/n);alfinete(Math.cos(q)*40,-40+Math.sin(q)*32,40+(i%3)*9+(a&&i%2?6:0),7,['#ffd23a','#2ad0c0','#fff','#ff5a8a'][(i+c)%4],q+PI/2,4)}
  elipse(0,-32,56,34,k,E,0,4.5);for(const x of [-34,0,34]){g.beginPath();g.moveTo(0,-62);g.quadraticCurveTo(x*1.5,-34,x*.5,0);enche(null,x?E:l,3.5)}elipse(-30,-44,9,6,l,null,-.5);
  for(let i=0;i<5;i++){const q=i*TAU/5-PI/2;poli([[0,-62],[Math.cos(q-.3)*14,-60+Math.sin(q-.3)*6],[Math.cos(q)*27,-60+Math.sin(q)*11],[Math.cos(q+.3)*14,-60+Math.sin(q+.3)*6]],m===2?'#241a2c':'#3aa860',E,2.5)}}
const ELE=[botao,carretel,tesoura,bexiga];
/* ---------- construções ao longe ---------- */
const corpo=()=>{g.beginPath();g.moveTo(-26,-330);g.bezierCurveTo(-34,-300,-92,-306,-88,-262);g.bezierCurveTo(-84,-214,-46,-206,-52,-176);g.bezierCurveTo(-62,-140,-92,-128,-88,-96);g.lineTo(88,-96);g.bezierCurveTo(92,-128,62,-140,52,-176);g.bezierCurveTo(46,-206,84,-214,88,-262);g.bezierCurveTo(92,-306,34,-300,26,-330);g.closePath()};
const manequim=m=>({w:280,h:430,luz:m?'#ffb03a':undefined,d(a,c){li([[0,0],[0,-100]],'#a8703a',14,8);for(const s of [-1,1])li([[0,-26],[s*56,-2]],'#a8703a',11,7);
  corpo();enche(m?'#7a1420':'#fff0d8',E,7);g.save();corpo();g.clip();if(m){for(let i=0;i<6;i++)linha([[-100,-120-i*40],[100,-150-i*40]],'#a82030',9);poli([[-10,-250],[14,-280],[40,-236],[22,-214],[46,-170],[6,-190],[-22,-160],[-8,-206]],'#ffd06a',E,6)}
    else{for(let i=-4;i<5;i++)linha([[i*26-20,-90],[i*26+20,-340]],'#ff8a7a',8);elipse(66,-200,30,160,'rgba(120,50,60,.18)')}g.restore();corpo();enche(null,E,7);costura([[0,-322],[0,-104]],m?'#ffd06a':'#c85a50',5,[13,10]);
  cx(0,-328,58,20,'#a8703a',6);elipse(0,-360,17,17,'#ffd23a',E,0,6);
  if(m)for(const [x,y,r] of [[-84,-270,-1.1],[86,-250,1.2],[-58,-180,-1.5],[62,-150,1.4],[-40,-314,-.5],[38,-316,.6]])alfinete(x*.86,y,62,12,(x>0)===!!a?'#fff':'#2ad0c0',r,7);
  else{for(let i=0;i<8;i++)elipse(-44+Math.cos(i*TAU/8+a*.3)*20,-256+Math.sin(i*TAU/8+a*.3)*20,12,12,i%2?'#2ad0c0':'#fff',E,0,4);elipse(-44,-256,14,14,'#ffd23a',E,0,4)}}});
const mastro={w:270,h:430,d(a,c){li([[0,0],[0,-290]],'#fff',16,8);for(let i=0;i<8;i++)linha([[-7,-14-i*36],[7,-30-i*36]],'#ff5a5a',11);elipse(0,-2,44,11,'#ffd23a',E,0,5);
  [[-62,-290,'#ffd23a'],[60,-296,'#ff8a5a'],[-34,-356,'#ff5a8a'],[36,-362,'#5ac8f0'],[0,-306,'#fff6e8']].forEach(([x,y,k],i)=>{const q=a?(i%2?5:-5):0;linha([[0,-210],[x*.6,y+50]],E,5);poli([[x+q-9,y+50],[x+q+9,y+50],[x+q,y+36]],k,E,4);elipse(x+q,y,38,43,k,E,0,6);elipse(x+q-13,y-15,7,11,'#fff',null,.5)});
  for(const s of [-1,1])for(let i=0;i<4;i++)poli([[s*(12+i*26),-190+i*26],[s*(36+i*26),-168+i*26],[s*(18+i*26),-148+i*26]],['#ff5a5a','#2ad0c0','#ffd23a','#fff'][i],E,4)}};
// máquina de costura do tamanho de um prédio: a agulha desce na batida
const maquina={w:290,h:420,luz:'#ffe08a',d(a,c){const k='#1c2a5a',l='#34489a';poli([[-120,0],[120,0],[112,-54],[-112,-54]],'#8a5a3a',E,7);poli([[30,-54],[100,-54],[100,-330],[74,-368],[-96,-368],[-118,-340],[-118,-236],[-60,-236],[-60,-286],[14,-286],[30,-262]],k,E,8);linha([[84,-70],[84,-320],[66,-350],[-92,-350]],l,9);
  elipse(112,-320,22,40,'#ffd23a',E,0,6);elipse(112,-320,8,15,k,E,0,4);linha([[-89,-238],[-89,a?-70:-112]],E,16);linha([[-89,-238],[-89,a?-74:-116]],'#e4ecf4',8);cx(-89,-226,38,20,'#aab8d0',5);li([[-20,-368],[-20,-404]],'#e4ecf4',7);cx(-20,-378,38,30,'#ff5a5a',5);
  for(let i=0;i<3;i++)for(let j=0;j<4;j++){const on=(i+j+a)%3;ret(44+i*16-2,-236+j*38,13,20,E);ret(44+i*16,-234+j*38,9,16,on?'#ffe08a':'#0e1634')}linha([[-20,-392],[-89,-330],[-89,-246]],'#ff5a5a',4)}};
const seguranca={w:250,h:420,luz:'#9ac8ff',d(a,c){const o=a?16:0;linha([[-46,-36],[-46,-330]],E,27);linha([[-46,-36],[-46,-330]],'#b8c8e0',16);linha([[-51,-50],[-51,-320]],'#fff',4);g.beginPath();g.arc(0,-40,46,0,PI);enche(null,E,27);enche(null,'#b8c8e0',16);linha([[46,-40],[66+o,-318]],E,23);linha([[46,-40],[66+o,-316]],'#b8c8e0',12);
  poli([[-80,-318],[-70,-388],[10,-398],[30,-350],[4,-322]],'#4a7ad0',E,7);linha([[-60,-372],[2,-380]],'#90b8f4',7);elipse(-30,-350,12,15,'#fff',E,0,4);elipse(-30+(a?4:-4),-348,5,6,E);elipse(4,-352,12,15,'#fff',E,0,4);elipse(4+(a?4:-4),-350,5,6,E)}};
const feixe={w:290,h:430,luz:'#fff0b0',d(a,c){[[-.42,330],[.4,340],[-.2,384],[.2,376],[0,410]].forEach(([r,l],i)=>{g.save();g.rotate(r);poli([[-13,0],[13,0],[9,-l+46],[0,-l],[-9,-l+46]],'#5a6478',E,6);poli([[-10,0],[-1,0],[-2,-l+40],[-6,-l+46]],'#f4f8ff');g.restore()});
  elipse(0,-96,68,20,'#e8281e',E,0,6);elipse(0,-118,62,18,'#ff6a3a',E,0,6);const p=[[60,-108],[104,-130],[a?126:112,-84],[132,-40]];linha(p,E,12);linha(p,'#ff6a3a',6);elipse(0,-4,96,18,'#7a1018',E,0,6)}};
/* ---------- coisas no ar ---------- */
const serpentina={w:60,h:110,modo:'cai',k:.9,d(a,c){const p=[];for(let i=0;i<=10;i++)p.push([Math.sin(i*1.3+a*1.5)*13,-44+i*9]);linha(p,E,12);linha(p,c?'#2ad0c0':'#ff5a5a',7)}};
const solto={w:80,h:140,modo:'sobe',d(a,c){linha([[0,0],[a?8:-8,24],[a?-6:6,44],[0,62]],E,4);poli([[-7,4],[7,4],[0,-8]],c?'#ff5a8a':'#ffd23a',E,4);elipse(0,-34,26,31,c?'#ff5a8a':'#ffd23a',E,0,5);elipse(-9,-45,5,8,'#fff',null,.5)}};
const passaro={w:130,h:90,ritmo:8,d(a,c){KIT.asas(a,.8,c?'#5ac8f0':'#ff8a5a','#fff');elipse(0,6,24,16,c?'#5ac8f0':'#ff8a5a',E,0,4.5);poli([[22,2],[38,8],[22,13]],'#ffd23a',E,3.5);elipse(12,2,4,4.5,E);costura([[-16,10],[8,17]],'#fff',3,[5,4])}};
const caindo={w:60,h:120,modo:'cai',d(a,c){alfinete(0,44,80,11,c?'#ff5a5a':'#ffe04a',0,6)}};
const mariposa={w:110,h:90,ritmo:10,d(a,c){const k=a?.5:1;for(const s of [-1,1]){poli([[0,-4],[s*46*k,-30],[s*40*k,6],[0,8]],c?'#90b8f4':'#d8e4ff',E,4.5);poli([[0,4],[s*30*k,10],[s*20*k,30],[0,14]],'#5a7ac8',E,4);elipse(s*28*k,-12,5*k,5,E)}linha([[0,-16],[0,20]],E,10);for(const s of [-1,1])linha([[0,-14],[s*10,-30]],E,3)}};
const avulso={w:80,h:80,modo:'gira',d(a,c){elipse(0,0,25,25,c?'#ffe04a':'#ff5a5a',E,0,5);elipse(0,0,17,17,null,'#fff',0,2.5);for(const x of [-5,5])for(const y of [-5,5])elipse(x,y,3,3,E)}};
const retalho={w:70,h:80,modo:'sobe',ritmo:9,d(a,c){poli([[-18,-6],[-6,-28],[a?4:0,-14],[14,-30],[20,0],[10,22],[-12,20]],'#ff8a1e',E,4);poli([[-10,2],[-2,-14],[6,-4],[12,2],[4,16],[-6,14]],'#ffe04a')}};
const agulha={w:170,h:60,d(a,c){const p=[[-58,0],[-74,a?10:-10],[-60,a?18:-18]];linha(p,E,8);linha(p,'#2ad0c0',4);poli([[-60,-6],[-44,-8],[64,-1],[64,1],[-44,8],[-60,6]],'#f4f8ff',E,4);elipse(-50,0,5,2.5,E)}};
/* ---------- pés: a origem é o centro da sola; +x é o lado de dentro (dedão) ---------- */
const sola=(k=1)=>{g.beginPath();g.moveTo(-45*k,-14);g.bezierCurveTo(-52*k,-60,-77*k,-106,-70*k,-154);g.bezierCurveTo(-63*k,-192,-30*k,-212,4*k,-229);g.bezierCurveTo(40*k,-247,71*k,-224,67*k,-180);g.bezierCurveTo(63*k,-140,42*k,-116,42*k,-82);g.bezierCurveTo(42*k,-54,48*k,-40,45*k,-14);g.bezierCurveTo(40*k,25,-40*k,25,-45*k,-14);g.closePath()};
const perna=(c,l,dentro)=>{elipse(0,-18,35,25,dentro,E,0,5);poli([[-26,84],[-24,-20],[-14,-32],[14,-32],[24,-20],[26,84]],c,E,5);linha([[-13,78],[-13,-16]],l,6)};
function meia(cor,a){const c=cor[0];   // pé de meia listrado, com biqueira e calcanhar: vira fantoche
  sola(1.03);enche('#fff6e8',E,8);g.save();sola(1.03);g.clip();for(let i=0;i<7;i++)poli([[-100,-132+i*34],[100,-140+i*34],[100,-123+i*34],[-100,-115+i*34]],c);elipse(0,-6,58,34,cor[1]);elipse(-4,-204,96,62,c);
  for(let y=-250;y<24;y+=7)ret(-90,y,180,2,'rgba(255,255,255,.14)');elipse(62,-96,20,92,rgba(cor[1],.4));costura([[-82,-146],[-30,-138],[30,-140],[76,-156]],'#fff6e8',5,[10,8]);g.restore();sola(1.03);enche(null,E,6);
  perna('#fff6e8','#ffffff',cor[1]);for(const y of [0,28,56])poli([[-25,y],[25,y],[26,y+13],[-26,y+13]],c);
  for(const s of [-1,1]){const x=s*25-2,y=-192;if(a===2)linha([[x-11,y],[x,y+6],[x+11,y]],E,6);else if(a===1)linha([[x-13,y+6],[x,y-9],[x+13,y+6]],E,7);else{elipse(x,y,16,18,'#fff',E,0,5);elipse(x+2,y+2,7,9,E);elipse(x,y-3,3,3,'#fff')}elipse(x+s*17,y+22,9,6,'#ffb0a0')}
  if(a===1){elipse(-2,-163,15,12,'#a01840',E,0,5);elipse(-2,-157,8,5,'#ff7a90')}else{g.beginPath();g.arc(-2,-174,11,.15,PI-.15);enche(null,E,5)}}
function chinelo(cor,a){const [c,e,l]=cor;   // pantufa de retalhos de jeans, com olhos de botão
  sola(1.07);enche('#e8d8c0',E,8);sola(.97);enche('#3a5aa8',E,5);g.save();sola(.97);g.clip();poli([[-100,-260],[4,-260],[-6,-150],[-100,-136]],'#5a80d0',E,4);poli([[-6,-150],[100,-170],[100,-60],[10,-70]],'#22387a',E,4);poli([[-100,-136],[-6,-150],[10,-70],[-100,-60]],c,E,4);
  for(let y=-240;y<20;y+=9)linha([[-90,y],[90,y-36]],'rgba(255,255,255,.10)',2);costura([[10,-240],[2,-142],[16,-62]],'#ffe08a',4);costura([[-88,-126],[-6,-140],[92,-160]],'#ffe08a',4);g.restore();sola(.97);enche(null,E,5);
  poli([[-46,-64],[46,-68],[50,-40],[-50,-36]],'#fff0d8',E,6);perna('#26366e','#4a68b8','#0e1634');
  for(const s of [-1,1]){const x=s*27-3,y=-182;if(a===2)linha([[x-15,y],[x+15,y]],E,7);else{elipse(x,y,20,20,s<0?'#ffe04a':'#ff5a5a',E,0,5);elipse(x,y,13,13,null,'#fff',0,2.5);for(const p of [-4,4])for(const q of [-4,4])elipse(x+p,y+q+(a===1?-2:2),2.8,3.2,E)}linha([[x-s*16,y-31],[x+s*13,y-23]],E,7)}
  if(a===1)elipse(-4,-144,13,11,'#1a1030',E,0,5);else linha([[-22,-142],[-13,-149],[-4,-142],[5,-149],[14,-142]],E,6);
  const p=[[48,-64],[64,-44],[a?56:72,-22],[60,-4]];linha(p,E,9);linha(p,l,4)}
function dedal(cor,a){const [c,e,l]=cor;luz(0,-110,116,158,c,a===1?.85:.45);   // bota de metal feita de dedal, com alfinetes na borda
  for(const [x,y,r,k] of [[-74,-166,-1.25,'#ffe04a'],[-68,-120,-1.7,'#fff'],[-38,-210,-.7,'#fff'],[4,-234,0,'#ffe04a'],[46,-234,.4,'#fff'],[70,-184,1.35,'#ffe04a'],[54,-128,1.75,'#fff']])alfinete(x*.9,y*.97,32,9,k,r,6);
  sola(1);enche('#8a96ac',E,8);g.save();sola(1);g.clip();elipse(-30,-130,26,110,'#c8d4e4');elipse(-42,-140,9,90,'#fff');elipse(62,-120,26,120,'#4a5468');for(let j=0;j<5;j++)for(let i=0;i<7;i++){const x=-66+i*21+(j%2?10:0),y=-132+j*17;elipse(x,y,5.5,5,'#3a4254');elipse(x+1,y+2,3.5,2.4,'#dfe8f4')}g.restore();sola(1);enche(null,E,6);
  poli([[-48,-60],[48,-64],[52,-34],[-52,-30]],c,E,6);linha([[-44,-50],[44,-54]],l,5);perna('#2c1a24','#5a3446','#0e0810');for(const y of [10,42])cx(0,y+10,56,14,c,4);
  for(const s of [-1,1]){const x=s*28-2,y=-180;if(a===2)linha([[x-s*17,y+7],[x+s*17,y-7]],E,8);else{poli([[x-s*18,y+3],[x+s*19,y-18],[x+s*17,y+13],[x-s*9,y+17]],'#fff',E,5.5);elipse(x+s*2,y+2,5.5,a===1?8:6.5,E)}}
  const h=a===1?30:14;g.beginPath();g.moveTo(-34,-151);g.lineTo(32,-155);g.quadraticCurveTo(26,-148+h,-2,-146+h);g.quadraticCurveTo(-28,-146+h,-34,-151);g.closePath();enche('#fff',E,5.5);for(const x of [-15,0,15])linha([[x,-152],[x,-149+h*.8]],E,3)}
const pe=fn=>function(cor,a){return sprite(230,370,115,300,()=>fn(cor,a),{grao:.05,vol:.15})};
/* ---------- o balão ---------- */
const PELE=['#22cdbb','#0e8a8c','#8ff4e2'];
const coracao=(x,y,k)=>{g.beginPath();g.moveTo(x,y+26*k);g.bezierCurveTo(x-46*k,y-4*k,x-28*k,y-36*k,x,y-14*k);g.bezierCurveTo(x+28*k,y-36*k,x+46*k,y-4*k,x,y+26*k);g.closePath()};
const silhueta=(R,A)=>{g.beginPath();g.moveTo(0,-A*2);g.bezierCurveTo(R*.95,-A*2,R*1.12,-A*1.15,R*.98,-A*.62);g.bezierCurveTo(R*.84,-A*.12,R*.4,0,0,0);g.bezierCurveTo(-R*.4,0,-R*.84,-A*.12,-R*.98,-A*.62);g.bezierCurveTo(-R*1.12,-A*1.15,-R*.95,-A*2,0,-A*2);g.closePath()};
function luva(x,y,r,s,modo){g.save();g.translate(x,y);g.rotate(r);g.scale(s,1);   // 0 aberta, 1 fechada, 2 chamando (dedos dobram)
  if(modo!==1)for(const [a,b,t] of [[-14,-17,-.35],[0,-23,0],[14,-17,.35]])elipse(a,b+(modo===2?6:0),8.5,modo===2?10:14,PELE[0],E,t,5);
  elipse(0,0,22,20,PELE[0],E,0,5);elipse(-20,modo===1?2:-3,8,12,PELE[0],E,-.8,5);elipse(-12,1,8,9,PELE[0]);elipse(-5,-7,6,4,PELE[2],null,-.4);if(modo===1)for(const a of [-6,5])linha([[a,-13],[a,-4]],E,4);g.restore()}
// a agulha gigante que desce do céu: y = ponta
function perigo(y,t,treme){const x=(rnd(Math.floor(t*30))-.5)*4*treme;g.save();g.translate(x,0);poli([[0,y],[-15,y-66],[-17,-700],[17,-700],[15,y-66]],'#93a0b8',E,7);poli([[0,y-4],[-11,y-66],[-12,-700],[-1,-700],[-1,y-20]],'#f4f8ff');const k=mod(t,2.1)/.5;if(k<1)brilho(-4,y-26,15*Math.sin(k*PI),'#ffffff');g.restore()}
// gestos dos versos: chama (convida a chuva de alfinetes), beira (oscila na beirada), perdao (mãos juntas), fim (braços abertos para a agulha), tchau (acena com o lenço), coracao (oferece o coração)
function balao(s){const G=n=>s.gesto===n?s.gk:0,gc=G('chama'),gb=G('beira'),gp=G('perdao'),gf=G('fim'),gt=G('tchau'),gh=G('coracao'),outro=Math.max(gc,gb,gp,gf,gt,gh),m=s.mundo,t=s.t,bt=t*M.bpm/60,
    hold=s.segura*(1-Math.max(gb,gp)*.5),solta=s.solta<.6?Math.sin(s.solta/.6*PI):0,nasceu=s.muda<.45?Math.sin(s.muda/.45*PI):0,festa=(s.go<1.1)&&outro<.3,boca=s.capa?s.boca:s.vozDisponivel?s.vocal:canta(t),q30=Math.floor(t*30);
  const treme=Math.max(hold*.8,s.vem,m===2?.15:0),tx=(rnd(q30*2)-.5)*7*treme,ty=(rnd(q30*2+1)-.5)*5*treme,lado=s.olhar>=0?1:-1;
  const estouro=s.capa||s.total<.5?-1:s.fim-.12;      // depois do último toque: o estouro
  const desce=s.capa?.8:clamp((s.cena+(s.vem>0?suave(s.vem):0))/Math.max(1,s.cenas-1)),ponta=mix(-296,-232,desce)+(estouro>-.35?suave((estouro+.35)/.35)*16:0)-nasceu*12;
  if(estouro>0){estourado(estouro,t,ponta);return}
  const rot=Math.sin(bt*PI/2)*.045+hold*lado*.05+gb*(Math.sin(t*2.6)*.2+Math.sin(t*7.3)*.04)+gf*Math.sin(t*1.9)*.05-solta*lado*.17+gc*Math.sin(bt*PI)*.06;
  g.save();g.translate(W/2+tx+gb*Math.sin(t*2.6)*26-solta*lado*16,HOR+34+ty);
  // raios de felicidade quando ele aceita o fim
  if(gf>.03)for(let i=0;i<14;i++){const a=i/14*TAU+t*.35,r=150+(i%2)*16+s.bat*14,c=m===2?'#fff6d0':'#ffe04a';const A=[Math.cos(a-.07)*r,-128+Math.sin(a-.07)*r*.95],B=[Math.cos(a+.07)*r,-128+Math.sin(a+.07)*r*.95],C=[Math.cos(a)*(r+70*gf),-128+Math.sin(a)*(r+70*gf)];g.globalAlpha=gf;poli([A,B,C],c,E,4);g.globalAlpha=1}
  // a chuva que ele convida: alfinetes ricocheteiam
  const chuva=Math.max(gc,m===2&&!s.capa?.45:0);if(chuva>.05)for(let i=0;i<9;i++){const f=mod(t*(1.5+rnd(i)*.5)+i*.37,1),x=(i%2?1:-1)*(150+rnd(i+Math.floor(t*1.5+i*.37)*3)*90);g.globalAlpha=Math.min(1,chuva*1.6);alfinete(x,-330+f*330,40,7,['#ffe04a','#ff5a5a','#fff'][i%3],0,4);g.globalAlpha=1}
  perigo(ponta,t,treme);
  // cordas que o seguram: uma arrebenta a cada troca de mundo
  const rotas=s.capa?4:Math.min(6,s.cena);g.save();
  const giro=(x,y)=>[x*Math.cos(rot)-y*Math.sin(rot),x*Math.sin(rot)+y*Math.cos(rot)];
  [[1,0],[-1,1],[1,2],[-1,0],[1,1],[-1,2]].forEach(([q,n],i)=>{const a=giro(q*(92+n*8),-58-n*48),foi=i<rotas,nova_=i===rotas-1&&s.muda<.8;
    if(foi){const w=Math.sin(t*9+i*2)*(nova_?34:13),p=[a,[a[0]+q*30,a[1]+14+w*.3],[a[0]+q*52,a[1]+30+w],[a[0]+q*66,a[1]+22+w*1.6]];linha(p,E,13);linha(p,'#ffe0a0',7);for(const d of [-6,0,6])linha([p[3],[p[3][0]+q*12,p[3][1]+d*1.5]],E,4)}
    else{const b=[q*(176+n*46),16],c=1-Math.max(hold,s.vem),me=[(a[0]+b[0])/2,(a[1]+b[1])/2+26*c+Math.sin(t*3+i)*4*c];for(const [k,l] of [[E,13],['#ffe0a0',7]]){g.beginPath();g.moveTo(...a);g.quadraticCurveTo(...me,...b);g.strokeStyle=k;g.lineWidth=l;g.lineCap='round';g.stroke()}for(let j=1;j<6;j++){const f=j/6,x=mix(mix(a[0],me[0],f),mix(me[0],b[0],f),f),y=mix(mix(a[1],me[1],f),mix(me[1],b[1],f),f);linha([[x-3,y-3],[x+3,y+3]],'#b07a3a',2.5)}}});g.restore();
  g.rotate(rot);
  const ar=1+hold*.13+s.vem*.07+nasceu*.1-solta*.2,bb=s.bat*.045;g.save();g.scale(ar*(1+bb*.7),ar*(1-bb)+solta*.06);
  const R=122,A=112;   // meia largura e meia altura
  // orelhas-gomos
  for(const q of [-1,1]){const w=Math.sin(bt*PI+q)*.1+solta*q*.5;g.save();g.translate(q*78,-194);g.rotate(q*.42+w);elipse(0,-22,23,38,PELE[0],E,0,7);elipse(-q*2-5,-32,6,13,PELE[2],null,.1);elipse(0,10,24,20,PELE[0]);g.restore()}
  silhueta(R,A);enche(nasceu>.8?'#fff':PELE[0],E,8);
  if(nasceu<=.8){g.save();silhueta(R,A);g.clip();elipse(70,-44,92,80,rgba(PELE[1],.55));elipse(30,-120,112,110,PELE[0]);
    elipse(0,-26,78,50,'#fff4dc');costura([[-76,-30],[-52,-68],[0,-78],[52,-68],[76,-30]],rgba(PELE[1],.9),4);
    for(const x of [-1,1]){g.beginPath();g.moveTo(0,-224);g.bezierCurveTo(x*92,-206,x*104,-110,x*72,-10);enche(null,rgba(PELE[1],.75),4)}
    elipse(-58,-180,15,27,'#fff',null,.62);elipse(-84,-138,6,11,'#fff',null,.35);
    if(desce>.9&&!s.capa||s.vem>.4)elipse(0,-226,26,13,rgba(PELE[1],.9));g.restore()}
  silhueta(R,A);enche(null,E,8);
  // tampinha da válvula: por aqui ele esvazia
  g.save();g.translate(-lado*98,-52);g.rotate(-lado*1.15);cx(0,4,24,13,PELE[1],4.5);if(solta<.15)cx(0,-8,17,11,'#ff5a5a',4.5);g.restore();
  /* rosto */
  const ey=-148,my=-94,ol=s.olhar*9,T_=E;
  for(const q of [-1,1]){const x=q*40,y=ey;
    if(gt>.4){linha([[x-20,y+3],[x,y-13],[x+20,y+3]],T_,9);if(q>0){const f=mod(t*.8,1);elipse(x+14,y+16+f*40,7,10,'#d8f4ff',E,0,3.5)}continue}
    if(gf>.4&&m!==1){linha([[x-21,y+4],[x,y-15],[x+21,y+4]],T_,10);continue}
    if(hold>.55&&outro<.4){const k=2*Math.sin(t*34+q);linha([[x-q*19,y-14+k],[x+q*13,y],[x-q*19,y+14-k]],T_,10);continue}
    if(solta>.3&&outro<.4){elipse(x,y,25,25,'#fff',E,0,7);const sp=[];for(let i=0;i<13;i++)sp.push([x+Math.cos(i*.8+t*14)*i*1.35,y+Math.sin(i*.8+t*14)*i*1.35]);linha(sp,E,4);continue}
    if(s.pisca&&!outro){linha([[x-20,y+4],[x+20,y+4]],T_,8);continue}
    const big=1+gp*.24+gb*.2+nasceu*.14,rx=25*big,ry=31*big;g.save();g.beginPath();g.ellipse(x,y,rx,ry,0,0,TAU);enche('#fff',E,7);g.clip();
    const pr=(gb>.3?7:gp>.3?20:m===1?11:15),px=x+(gf>.3?0:gb>.3?Math.sin(t*19+q)*6:ol),py=y+(gf>.3||gc>.5?-12:gp>.3?4:m===1&&!outro?-8:3);elipse(px,py,pr,pr*1.15,E);elipse(px-pr*.35,py-pr*.42,pr*.36,pr*.36,'#fff');if(gp>.3)elipse(px+pr*.4,py+pr*.4,pr*.22,pr*.22,'#fff');
    if(m===2&&outro<.5&&!s.capa||gc>.4){g.beginPath();g.rect(x-40,y-50,80,gc>.4?30:33);g.fillStyle=PELE[0];g.fill();linha([[x-34,y-(gc>.4?20:17)],[x+34,y-(gc>.4?20:17)]],E,7)}g.restore();
    const sb=y-46*big-s.bat*3,inc=gp>.3||m===1||gb>.3?[-12*q*-1,0]:null;if(inc)linha([[x-q*18,sb-7],[x+q*18,sb+6]],T_,9);else linha([[x-q*17,sb+(gc>.4&&q>0?-9:m===2?8:0)],[x+q*18,sb+(gc>.4&&q>0?-13:m===2?-5:0)]],T_,9)}
  for(const q of [-1,1])elipse(q*80,ey+36,14*(1+hold*.5),9*(1+hold*.7),'#ff8a8a');
  if(m===1||gb>.2)for(const q of [-1,1]){const f=mod(t*.95+(q>0?.5:0),1);g.globalAlpha=1-f*.6;const x=q*96,y=-178+f*52;poli([[x,y-15],[x+7,y],[x-7,y]],'#d8f4ff',E,3);elipse(x,y+1,7,7,'#d8f4ff',E,0,3);elipse(x,y-1,5,5,'#d8f4ff');g.globalAlpha=1}
  const ab=boca;
  if(hold>.4&&ab<.3&&outro<.5){elipse(0,my,9,8,'#7a1038',E,0,6);for(const q of [-1,1])linha([[q*17,my-8],[q*24,my],[q*17,my+8]],E,5)}   // prende o ar
  else if(solta>.2&&outro<.5){const p=[];for(let i=0;i<=8;i++)p.push([-28+i*7,my+Math.sin(i*1.7+t*40)*6]);linha(p,E,8)}
  else if(ab<.16){if(gp>.4||m===1&&outro<.4||gb>.4)linha([[-24,my+4],[-12,my-5],[0,my+4],[12,my-5],[24,my+4]],E,7.5);
    else if(m===2||gc>.4){g.beginPath();g.moveTo(-34,my-10);g.quadraticCurveTo(0,my+2,38,my-16);g.quadraticCurveTo(26,my+20,0,my+18);g.quadraticCurveTo(-24,my+16,-34,my-10);g.closePath();enche('#fff',E,7);for(const x of [-12,2,16])linha([[x,my-4],[x*.9,my+15]],E,3)}
    else{g.beginPath();g.arc(0,my-14,24,.25,PI-.25);enche(null,E,8)}}
  else{const w=23+ab*17+gf*9,h=8+ab*23,mm=()=>{g.beginPath();g.moveTo(-w,my-h*.55);g.quadraticCurveTo(0,my-h*.95,w,my-h*.55);g.quadraticCurveTo(w*.8,my+h,0,my+h);g.quadraticCurveTo(-w*.8,my+h,-w,my-h*.55);g.closePath()};mm();enche('#7a1038',E,7);g.save();mm();g.clip();elipse(0,my+h*.95,w*.62,h*.6,'#ff6a80');ret(-w*.55,my-h*1.1,w*1.1,h*.55,'#fff');g.restore();mm();enche(null,E,7)}
  g.restore();
  // ar escapando da válvula quando solta
  if(solta>.05)for(let i=0;i<9;i++){const f=clamp(s.solta/.6*1.25-i*.05),x=-lado*(118+f*(70+i*11)),y=-58+(rnd(i+4)-.5)*80*f,r=(9+rnd(i)*12)*(1-f*.5);g.globalAlpha=1-f;elipse(x,y,r,r*.9,'#fff',E,0,4);g.globalAlpha=1}
  if(gh>.03){const k=(1.1+.16*Math.sin(t*9.4)+s.bat*.15)*gh;coracao(0,-34,k*1.2);enche('#ff2e4a',E,8);elipse(-13*k,-44*k-2,6*k,8*k,'#ffc0c8',null,.5)}
  /* braços */
  for(const q of [-1,1]){const i=q<0?0:1;let x=q*162,y=-70+Math.sin(t*3+q)*5-(s.pisa[i]||0)*16,r=q*.35,modo=0;
    const vai=(X,Y,k,R_,md)=>{x=mix(x,X,k);y=mix(y,Y,k);r=mix(r,R_,k);if(k>.5)modo=md};
    if(festa)vai(q*168,-214+Math.sin(t*13+q)*12,1,q*.35,0);vai(q*150,-96,hold,q*.9,1);vai(q*178,-190,solta*(1-outro),q*.9,0);
    if(gc>.02){const c=.5+.5*Math.sin(bt*PI+(q>0?0:PI*.5));vai(q*mix(178,132,c),mix(-150,-112,c),gc,q*mix(.5,-.5,c),c>.5?2:0)}
    if(gb>.02){const a=t*11*q+(q>0?0:PI);vai(q*168+Math.cos(a)*26,-120+Math.sin(a)*50,gb,q*.8,0)}
    vai(q*19,-54+Math.sin(t*6)*4,gp,q*.12,0);vai(q*184,-196+Math.sin(t*2.4+q)*8,gf,q*.55,0);vai(q*30,-30,gh,q*.9,1);
    if(gt>.02)q>0?vai(168+Math.sin(t*9)*20,-200,gt,.3+Math.sin(t*9)*.3,1):vai(-52,-52,gt,.8,0);if(s.capa)vai(q*172,-176,1,q*.5,0);
    if(gt>.3&&q>0){const p=[];for(let k=0;k<=5;k++)p.push([x+6+k*3-Math.sin(t*9-k*.5)*k*7,y-16-k*11]);const L=p.map(([a,b],k)=>[a-4-k*3.4,b]),D=p.map(([a,b],k)=>[a+4+k*3.4,b]).reverse();poli(L.concat(D),'#fff',E,5);costura(p.slice(1),'#ff5a5a',3,[6,5])}
    const o=[q*96,-92];for(const [c,l] of [[E,36],[PELE[0],24]]){g.beginPath();g.moveTo(...o);g.quadraticCurveTo(mix(o[0],x,.5)+q*16,Math.max(o[1],y)+(gf>.4||gt>.4&&q>0?4:20),x,y+8);g.strokeStyle=c;g.lineWidth=l;g.lineCap='round';g.stroke()}luva(x,y,r,q<0?1:-1,modo)}
  g.restore()}
// o estouro: confete, pedaços e, no meio, um balãozinho novo que sobe rindo
function estourado(f,t,ponta){g.save();g.translate(W/2,HOR+34);perigo(ponta-suave((f-.5)/1.4)*120,t,0);
  if(f<.3){const k=f/.3,p=[];for(let i=0;i<28;i++){const a=i/28*TAU,r=(i%2?120:215)*(.6+k*.7);p.push([Math.cos(a)*r,-120+Math.sin(a)*r*.85])}g.globalAlpha=1-k*k;poli(p,'#fff',E,8);g.globalAlpha=1}
  for(let i=0;i<46;i++){const a=rnd(i*3)*TAU,v=150+rnd(i*5)*330,d=Math.min(f,2.6),x=Math.cos(a)*v*(1-Math.exp(-d*2.4))*.62,y=-120+Math.sin(a)*v*(1-Math.exp(-d*2.4))*.55+52*d*d;if(y>60)continue;g.save();g.translate(x,y);g.rotate(d*(rnd(i)*9-4)+i);
    if(i<13)poli([[-17,-9],[6,-15],[19,2],[3,13],[-12,9]],i%4?PELE[0]:'#fff4dc',E,4.5);else{g.scale(1,Math.cos(d*9+i)||.1);cx(0,6,14,11,['#ff5a5a','#ffe04a','#fff','#ff5a8a','#2ad0c0'][i%5],3)}g.restore()}
  const k=suave((f-.35)/.4);if(k>0){const y=-96-suave((f-.5)/2.4)*46+Math.sin(t*3.4)*7,z=k*(1+Math.sin(clamp((f-.35)/.6)*PI)*.25);g.save();g.translate(Math.sin(t*1.9)*14,y);g.rotate(Math.sin(t*2.3)*.09);g.scale(z,z);
    const c=[[0,48],[Math.sin(t*5)*9,68],[-Math.sin(t*5)*9,88],[0,110]];linha(c,E,9);linha(c,'#ffe0a0',4.5);poli([[-10,54],[10,54],[0,38]],PELE[0],E,5);
    for(const q of [-1,1]){elipse(q*34,-46,11,17,PELE[0],E,q*.45,5.5);elipse(q*(62+Math.sin(t*10+q)*3),-10+Math.sin(t*10)*10*q,12,10,PELE[0],E,0,5)}elipse(0,0,55,51,PELE[0],E,0,7);elipse(-24,-26,7,12,'#fff',null,.6);
    for(const q of [-1,1]){if(mod(t,1.6)<.5)linha([[q*18-10,0],[q*18,-10],[q*18+10,0]],E,6);else{elipse(q*18,-4,10,13,E);elipse(q*18-3,-9,4,4,'#fff')}elipse(q*36,12,8,5,'#ff8a8a')}g.beginPath();g.arc(0,10,13,.05,PI-.05);g.closePath();enche('#7a1038',E,5);g.restore()}
  g.restore()}
/* ---------- mundos ---------- */
const bandeirinhas=(y,sx,t,cs,p=0)=>{const x0=-60+sx,f=x=>y+Math.sin((x/180)*PI+p)**2*34+Math.sin(t*1.8+x*.01)*3,l=[];for(let x=-80;x<=W+80;x+=20)l.push([x+sx*.4,f(x)]);linha(l,E,5);for(let i=0;i<19;i++){const x=-60+i*36,h=f(x);poli([[x-13+sx*.4,h+1],[x+13+sx*.4,h+1],[x+sx*.4+Math.sin(t*4+i)*3,h+30]],cs[i%cs.length],E,3.5)}};
const MUNDO0={nome:'rua de feltro em festa',forca:0,onda:'#fff6e8',nevoa:'#ffe2c4',nevoaMax:.6,amb:1,vinheta:.28,
  // feltro escuro com pespontos; fita em zigue-zague na borda; toalha xadrez dos lados
  pistaPx(u,v,x,y){const a=borda(u);if(a>236&&a<276){if(a<242||a>270)return [50,24,46,0];const z=Math.abs(mod(v*44,1)-.5)*2;return (a-242)/28<z?[255,104,92,0]:[255,246,232,0]}
    if(a>=276)return this.chaoPx(u*.644,v,x,y);const n=fbm(u,v,90,340,2)*.7+h2(x,y)*.3;for(const [p,w] of [[0,5],[214,3.5]])if(Math.abs(a-p)<w)return mod(v*40,1)<.58?[255,232,204,20]:[52,32,60,0];return pal(['#3c2746','#4a3054','#583a62','#674672'],n,x,y)},
  chaoPx(u,v,x,y){const p=mod(u*12,1)<.5,q=mod(v*26,1)<.5,n=(h2(x>>1,y>>1)-.5)*14,c=p&&q?[246,104,88]:p||q?[255,172,150]:[255,240,220];return [c[0]+n,c[1]+n,c[2]+n,0]},
  prepara(){this.fundo=ceuDe(['#ff9a78','#ffac86','#ffc49c','#ffd8b4','#ffeace','#fff6e4'],.04);this.nv=nuvens(HOR-80,5,.5,['#ffd8b8','#fff0dc','#ffffff']);this.m1=serra(84,4,.5,.3,['#e86a5a','#f4826c','#ff9c80'],'#fff0dc',0);this.m2=serra(70,6,.5,.34,['#f4b47c','#ffc68e','#ffd8a8'],'#fff6e4',0);
    this.cid=em(nova(1080,140),()=>{for(let i=0;i<12;i++){const x=45+i*90,h=62+rnd(i*3)*54,c=['#ff7a6a','#ffc23a','#fff0dc','#f09a5a'][i%4];g.save();g.translate(x,140);if(i%3===1){cx(0,-10,66,12,'#c8804a',4);cx(0,-h+6,66,12,'#c8804a',4);cx(0,-22,48,h-30,c,4);for(let k=0;k<h/10-4;k++)linha([[-20,-28-k*10],[20,-32-k*10]],'rgba(255,255,255,.55)',2.5)}else{cx(0,0,60,h-22,c,4);poli([[-38,-h+22],[38,-h+22],[0,-h-8]],i%2?'#d84a4a':'#a8406a',E,4);for(const q of [-14,14])cx(q,-h*.35,13,17,'#7a3a50',3)}g.restore()}})},
  ceu(t,p,e,i,go,v){const sx=-v*26;g.drawImage(this.fundo,0,0);rola(this.nv,t*9+sx,-8);g.save();g.translate(78+sx*.3,84);g.rotate(t*.12);elipse(0,0,47+p.v*3,47+p.v*3,'#ffd23a',E,0,6);elipse(0,0,34,34,null,'#fff0a0',0,4);for(const a of [-9,9])for(const b of [-9,9])elipse(a,b,5,5,E);linha([[-9,-9],[9,9]],'#ff5a5a',4);linha([[9,-9],[-9,9]],'#ff5a5a',4);g.restore();
    rola(this.m2,sx*.5+t*1.5+300,HOR-62);rola(this.cid,sx*.7+t*2,HOR-136);rola(this.m1,sx+t*3,HOR-44);bandeirinhas(10,sx,t,['#ff5a5a','#fff','#2ad0c0','#ffd23a'])},
  neblina(){},nObjetos:5,objeto(tp,t,v,k){const a=quadro(t,k);tp===4?almofada(0,a,k&1):ELE[tp](0,a,k&1)},
  poste(t,v,k,lado){li([[0,0],[0,-52]],'#fff6e8',5);poli([[2*lado,-52],[lado*28,-43-v*4],[2*lado,-32]],['#ff5a5a','#2ad0c0','#ffd23a'][mod(k,3)],E,3.5);elipse(0,-56,7,7,'#ffd23a',E,0,3)},
  plateia:ELE.map((f,i)=>({w:[150,140,130,130][i],h:[165,160,175,170][i],d(a,c){f(0,a,c)}})).concat([{w:150,h:140,fixo:1,d(a,c){almofada(0,a,c)}}]),
  marcos:[manequim(0),mastro],voadores:[serpentina,solto,passaro],
  particula(x,y,d,vida,i,c,r){const z=(7+r*9)*vida+3;g.save();g.translate(x,y);g.rotate(d*8*(r-.5)+i);g.scale(1,Math.cos(d*12+i)*.7+.3);ret(-z/2-2,-z/2-2,z+4,z+4,E);ret(-z/2,-z/2,z,z,['#fff',c[0],'#ffd23a'][i%3]);g.restore()},
  frente(t){for(let k=0;k<16;k++){const q=t*(.16+rnd(k)*.12)+rnd(k+9),f=mod(q,1),x=rnd(k+3+Math.floor(q))*W+Math.sin(t*2+k)*16;if(x>110&&x<W-110&&f>.5)continue;g.save();g.translate(x,f*(H+60)-30);g.rotate(t*2+k);g.scale(1,Math.cos(t*5+k)||.1);ret(-6,-4,12,8,['#ff5a5a','#fff','#2ad0c0','#ffd23a'][k%4]);g.restore()}},
  apertador:pe(meia)};
const MUNDO1={nome:'noite de jeans',forca:.55,onda:'#a8ccff',nevoa:'#122054',nevoaMax:.66,amb:1,vinheta:.42,
  // sarja quase preta, zíper na borda; retalhos de jeans dos lados
  pistaPx(u,v,x,y){const a=borda(u);if(a>236&&a<276){if(a<243||a>269)return [14,18,44,0];const o=mod(v*72+(a<256?0:.5),1);return o<.55&&Math.abs(a-256)>1.5?(o<.14?[255,255,240,70]:[206,214,232,40]):[26,30,62,0]}
    if(a>=276)return this.chaoPx(u*.644,v,x,y);const s=mod((x+y)*.25,1)<.5?.16:0,n=fbm(u,v,14,56,3)*.72+s;if(Math.abs(a-5)<2.4)return mod(v*40,1)<.6?[255,206,110,50]:[16,20,44,0];return pal(['#10142e','#171d40','#202852','#2b3566'],n+h2(x,y)*.12-.05,x,y)},
  chaoPx(u,v,x,y){const pu=mod(u*5,1),pv=mod(v*13,1),id=h2(Math.floor(mod(u*5,5))+3,Math.floor(v*13)+7),b=Math.min(pu,1-pu)*5.2,d=Math.min(pv,1-pv)*4;if(Math.min(b,d)<.1)return [14,24,66,0];if((b<.42&&b>.3&&mod(v*104,1)<.6)||(d<.42&&d>.3&&mod(u*40,1)<.6))return [255,210,120,20];
    const s=mod((id>.5?x+y:x-y)*.25,1)<.5?10:0,c=id<.25?[38,62,140]:id<.5?[58,92,178]:id<.75?[86,126,208]:[46,74,128],n=(fbm(u,v,20,70,3)-.5)*46;return [c[0]+s+n,c[1]+s+n,c[2]+s+n,0]},
  prepara(){this.fundo=ceuDe(['#070b26','#0c1438','#142050','#20326e','#34509a','#5c84c8'],.12);this.n1=nuvens(190,5,.42,['#0a1030','#18244e','#2c3c74'],1);this.n2=nuvens(150,7,.47,['#1a2856','#34488a','#6a84c4'],1);
    this.cid=em(nova(1080,150),()=>{for(let i=0;i<13;i++){const x=40+i*83,h=58+rnd(i*5+2)*74;g.save();g.translate(x,150);cx(0,0,64,h,'#0e1740',3);for(let b=0;b<3;b++)for(let c=0;c<h/22-1;c++)if(h2(i*7+b,c+3)>.5)ret(-22+b*18,-h+10+c*20,9,11,h2(i+b,c)>.3?'#ffd27a':'#7ab0ff');alfinete(0,-h+4,36,6,'#ff5a5a',0,4);g.restore()}})},
  ceu(t,p,e,i,go,v){const sx=-v*26;g.drawImage(this.fundo,0,0);for(let k=0;k<30;k++){const x=mod(rnd(k*3)*W+sx*.3,W),y=rnd(k*7)*210,r=3+rnd(k)*4*(mod(k+Math.floor(t*2),3)?1:1.7);linha([[x-r,y-r],[x+r,y+r]],'#fff0c0',2.4);linha([[x+r,y-r],[x-r,y+r]],'#fff0c0',2.4)}
    g.save();g.translate(W-74+sx*.3,78);g.rotate(.35);g.beginPath();g.arc(0,0,44,.9,TAU-.9);g.quadraticCurveTo(-18,0,27,34);g.closePath();enche('#fff0c0',E,6);g.beginPath();g.arc(0,0,35,1.25,TAU-1.25);g.setLineDash([8,7]);enche(null,'#c89a4a',4);g.setLineDash([]);g.restore();
    rola(this.n1,-t*26+sx,-34);rola(this.cid,sx*.7+t*2,HOR-142);rola(this.n2,-t*44+sx+200,HOR-96)},
  neblina(){},nObjetos:5,objeto(tp,t,v,k){const a=quadro(t,k);tp===4?almofada(1,a,k&1):ELE[tp](1,a,k&1)},
  poste(t,v,k,lado){luz(0,-58,36,36,'#ffd27a',.4+v*.5);poli([[-4,-44],[4,-44],[0,0]],'#dfe8f4',E,4);elipse(0,-58,10,17,'#dfe8f4',E,0,4);elipse(0,-58,5,11,v>.4?'#fff6c0':'#ffb83a',E,0,2)},
  plateia:ELE.map((f,i)=>({w:[150,150,140,130][i],h:[165,160,175,180][i],d(a,c){f(1,a,c)}})).concat([{w:150,h:150,fixo:1,d(a,c){almofada(1,a,c)}}]),
  marcos:[maquina,seguranca],voadores:[caindo,mariposa,avulso],
  particula(x,y,d,vida,i,c,r){const z=(8+r*9)*vida+3;g.save();g.translate(x,y);g.rotate(d*6*(r-.5)+i);if(i%2){linha([[-z*.6,-z*.6],[z*.6,z*.6]],E,7);linha([[z*.6,-z*.6],[-z*.6,z*.6]],E,7);linha([[-z*.6,-z*.6],[z*.6,z*.6]],'#fff0c0',3.5);linha([[z*.6,-z*.6],[-z*.6,z*.6]],'#fff0c0',3.5)}else{elipse(0,0,z*.6,z*.6,c[0],E,0,2.5);for(const q of [-1,1])elipse(q*z*.18,0,1.6,1.6,E)}g.restore()},
  frente(t){for(let k=0;k<12;k++){const q=t*(.85+rnd(k)*.4)+rnd(k+9),f=mod(q,1),l=k%2,x=l?W-4-rnd(k+Math.floor(q))*56:4+rnd(k+Math.floor(q))*56;alfinete(x,f*(H+120)-20,38,6,k%3?'#ff5a5a':'#ffe04a',.1,3.5)}},
  apertador:pe(chinelo)};
const MUNDO2={nome:'a almofada do fim do mundo',forca:1,onda:'#fff2c0',nevoa:'#ff9a3c',nevoaMax:.66,amb:1,vinheta:.4,
  // chapa de dedal escura com furinhos; pontas de agulha na borda; capitonê vermelho dos lados
  pistaPx(u,v,x,y){const a=borda(u);if(a>236&&a<276){const o=Math.abs(mod(v*56,1)-.5)*2;if(a<241)return [255,214,120,110];const k=(a-241)/35;return k<1-o?(mod(v*56,1)<.5?[250,252,255,30]:[150,160,184,10]):[46,8,14,0]}
    if(a>=276)return this.chaoPx(u*.644,v,x,y);const l=Math.floor(v*88),fx=mod(u*16+(l%2?.5:0),1)-.5,fy=mod(v*88,1)-.5,d=Math.hypot(fx,fy*1.15),n=fbm(u,v,10,200,2);if(d<.27)return d<.2?[18,10,18,0]:fy>0?[128,106,118,10]:[22,12,22,0];return pal(['#38262f','#473039','#584048'],n+.1,x,y)},
  chaoPx(u,v,x,y){const p=u*6,q=v*18,a=mod(p+q,1),b=mod(p-q,1),d=Math.min(a,1-a,b,1-b),r=Math.hypot(Math.min(a,1-a),Math.min(b,1-b));if(r<.1)return r<.045?[90,10,20,0]:[255,222,110,30];if(d<.03)return [88,6,18,0];const k=clamp(d*1.9)*.85+(a+b)*.08+(fbm(u,v,50,180,2)-.5)*.2;return pal(['#8e1020','#b4182a','#d42a30','#ee4636','#ff6a48'],k,x,y)},
  prepara(){this.fundo=ceuDe(['#8a1a1c','#b82c1c','#e04a1a','#f8701e','#ffa030','#ffd468'],.1);this.n1=nuvens(160,5,.48,['#5a1018','#8e1c1e','#d04a22'],1);
    this.mata=em(nova(1080,190),()=>{for(let i=0;i<34;i++){const x=16+i*32,h=70+rnd(i*3+1)*96,r=(rnd(i*7)-.5)*.4;for(const d of [0])alfinete(x,196,h,9+rnd(i)*5,['#fff2c0','#2a1018','#ff5a3a'][i%3],r,7)}});
    this.m1=serra(64,5,.5,.3,['#6a0c18','#8e1420','#b42028'],'#ffb04a',0)},
  ceu(t,p,e,i,go,v){const sx=-v*26;g.drawImage(this.fundo,0,0);soma(.2+p.v*.25,()=>{g.translate(W/2,HOR-110);for(let k=0;k<14;k++){const a=k/14*TAU+t*.22;poli([[0,0],[Math.cos(a-.1)*540,Math.sin(a-.1)*540],[Math.cos(a+.1)*540,Math.sin(a+.1)*540]],'#ffc04a')}});rola(this.n1,-t*40+sx,-40);
    // o céu é tecido e está rasgando
    const r=10+p.v*5,c=[],d=[];for(let k=0;k<=12;k++){const x=-20+k*49,y=46+Math.sin(k*2.1)*20+(k%2?12:-12);const w=Math.sin(k/12*PI)*r+5;c.push([x+sx*.3,y-w]);d.unshift([x+sx*.3,y+w])}poli(c.concat(d),'#fff6d8',E,6);for(let k=1;k<12;k+=2){const q=c[k];linha([[q[0]-4,q[1]-9],[q[0]+4,q[1]+r*2+20]],E,7);linha([[q[0]-4,q[1]-9],[q[0]+4,q[1]+r*2+20]],'#2ad0c0',3.5)}
    rola(this.mata,sx*.7+t*3,HOR-172);rola(this.m1,sx+t*4,HOR-44)},
  neblina(){},nObjetos:5,objeto(tp,t,v,k){const a=mod(Math.floor(t*M.bpm/60+k),2);tp===4?almofada(2,a,k&1):ELE[tp](2,a,k&1)},
  poste(t,v,k,lado){for(const [x,l,r,c] of [[-9,36,-.3,'#fff'],[9,38,.3,'#2ad0c0'],[0,56,0,'#ffe04a']])alfinete(x,0,l+v*4,8,c,r,4.5)},
  plateia:ELE.map((f,i)=>({w:[160,140,140,130][i],h:[165,175,175,190][i],d(a,c){f(2,a,c)}})).concat([{w:180,h:160,fixo:1,d(a,c){almofada(2,a,c)}}]),
  marcos:[feixe,manequim(1)],voadores:[caindo,retalho,agulha],
  particula(x,y,d,vida,i,c,r){const z=(8+r*10)*vida+3;g.save();g.translate(x,y);g.rotate(d*8*(r-.5)+i);if(i%2){linha([[0,-z],[0,z]],E,6);linha([[0,-z],[0,z]],'#fff',2.6);elipse(0,-z,4,4,'#ffe04a',E,0,2)}else poli([[0,-z],[z*.4,0],[0,z],[-z*.4,0]],c[2],E,2.5);g.restore()},
  frente(t){for(let k=0;k<20;k++){const q=t*(1.25+rnd(k)*.5)+rnd(k+9),f=mod(q,1),l=k%2,x=l?W-2-rnd(k+Math.floor(q))*52:2+rnd(k+Math.floor(q))*52;alfinete(x,f*(H+140)-20,46,7,['#fff','#ffe04a','#2ad0c0'][k%3],.12,4)}},
  apertador:pe(dedal)};
return {...MUNDO0,mundos:[MUNDO0,MUNDO1,MUNDO2],voz,
  // Doomed, versão do álbum (4:34): segundos dos versos e o assunto de cada um (sem a letra)
  versos:[
    {t:19.34,ate:22.3,gesto:'perdao',tema:'pede para ser preso'},
    {t:25.83,ate:28.8,gesto:'beira',tema:'desmontado e vendido'},
    {t:31.9,ate:36.8,gesto:'coracao',tema:'entrega o coração'},
    {t:41.26,ate:44.2,gesto:'coracao',tema:'entrega o coração'},
    {t:45.25,ate:48.4,gesto:'tchau',mundo:1,tema:'o mundo vira velório'},
    {t:60.73,ate:63.6,gesto:'coracao',tema:'entrega o coração'},
    {t:67.13,ate:70.2,gesto:'coracao',tema:'entrega o coração'},
    {t:74.74,ate:78.3,gesto:'chama',mundo:0,tema:'convida a tempestade para o desfile'},
    {t:81.4,ate:85,gesto:'beira',tema:'empurrado até a beirada'},
    {t:88.1,ate:91.6,gesto:'perdao',mundo:1,tema:'desculpa por não ter salvação'},
    {t:94.51,ate:97.6,gesto:'chama',tema:'convida de novo'},
    {t:99.62,ate:102.5,gesto:'fim',mundo:2,tema:'aceita que é o fim'},
    {t:102.9,ate:106.4,gesto:'tchau',tema:'não tem volta'},
    {t:120.39,ate:123.3,gesto:'perdao',mundo:1,tema:'não acredita no erro'},
    {t:146.5,ate:149.6,gesto:'coracao',mundo:0,tema:'deixa uma luz acesa em casa'},
    {t:156.36,ate:159.6,gesto:'beira',mundo:1,tema:'azar que se acumula'},
    {t:172.78,ate:176.5,gesto:'chama',mundo:0,tema:'convida a tempestade para o desfile'},
    {t:179.5,ate:183.4,gesto:'beira',tema:'empurrado até a beirada'},
    {t:185.739,mundo:1,tema:'o clima vira na desculpa'},
    {t:186.3,ate:190,gesto:'perdao',tema:'desculpa por não ter salvação'},
    {t:192.6,ate:196.2,gesto:'chama',tema:'convida de novo'},
    {t:198.801,mundo:2,tema:'a batida despenca'},
    {t:198.95,ate:201.3,gesto:'fim',tema:'aceita que é o fim'},
    {t:201.9,ate:205.4,gesto:'tchau',tema:'não tem volta'},
    {t:211.86,mundo:1,tema:'noite outra vez'},
    {t:212,ate:214.4,gesto:'fim',tema:'aceita que é o fim'},
    {t:215,ate:218.4,gesto:'tchau',tema:'não tem volta'},
    {t:224.92,mundo:2,tema:'refrão final'},
    {t:225.3,ate:229,gesto:'chama',tema:'convida a tempestade para o desfile'},
    {t:231.9,ate:235.8,gesto:'beira',tema:'empurrado até a beirada'},
    {t:237.98,mundo:0,tema:'a festa volta, como se nada fosse'},
    {t:238.5,ate:242.2,gesto:'perdao',tema:'desculpa por não ter salvação'},
    {t:244.7,ate:248.6,gesto:'chama',tema:'convida de novo'},
    {t:251.04,mundo:2,tema:'o fim chega'},
    {t:251.1,ate:253.2,gesto:'fim',tema:'aceita que é o fim'},
    {t:253.6,ate:256.6,gesto:'tchau',tema:'não tem volta'}],
  protagonista:balao,giro:.42,capaMundo:2,
  cores:[['#5ce02a','#14561a','#dcffb8'],['#ff2e86','#6e0638','#ffc0da']],destaque:'#2ad0c0',barra:'#ffffff',
  intro:['POP ON','THE DROP'],unidade:'STEPS',elogios:['PUFF!'],ouroTxt:['POP!'],
  icones:[()=>{linha([[0,20],[6,30],[-4,40]],'#0c3a10',5);poli([[-7,24],[7,24],[0,12]],'#ffffff','#0c3a10',4);elipse(0,-9,24,28,'#ffffff','#0c3a10',0,4);elipse(-9,-20,5,8,'#a8f080',null,.5)},
    ()=>{g.save();g.rotate(.5);linha([[0,-20],[0,38]],'#4a0424',13);linha([[0,-20],[0,36]],'#ffffff',7);elipse(0,-25,15,15,'#ffffff','#4a0424',0,4);elipse(-4,-30,5,4,'#ffa0c4');g.restore()}],
  texBotao:(u,v)=>(fbm(u,v,4,4,2)-.5)*.3,
  // capa: o balão de braços abertos, com a agulha encostando na cabeça
  mascote(t){const s={capa:1,t:.3,bat:0,nbat:0,e:.8,i:.8,go:9,mundo:0,cena:4,cenas:6,muda:9,vem:0,segura:0,solta:9,boca:.85,olhar:0,pisca:0,gesto:null,gk:0,gt:0,pisa:[0,0],total:.8,fim:-1};
    g.save();g.beginPath();g.rect(-340,-384,680,480);g.clip();g.translate(-W/2,-HOR-34-18);balao(s);g.restore();
    g.save();g.translate(-196,14);g.scale(.72,.72);tesoura(2,1,0);g.restore();g.save();g.translate(196,14);g.scale(.72,.72);botao(2,1,0);g.restore()}};
})();
