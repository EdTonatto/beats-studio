// Finger Rhythm: deterministic single-thumb chart + shared pixel canvas renderer.
// No external assets, no dependency on WebGL. Same code in the browser and Python.
const FINGER_PRESET = [
  { dedos:3, velocidade:'calma', peso:1 }, { dedos:3, velocidade:'media', peso:1 },
  { dedos:4, velocidade:'calma', peso:1 }, { dedos:4, velocidade:'media', peso:1 },
  { dedos:4, velocidade:'rapida', peso:1 }
];
const FINGER_SPEED = { calma:{gap:.36,rate:1.65,lead:2.25}, media:{gap:.25,rate:2.5,lead:1.8}, rapida:{gap:.19,rate:3.6,lead:1.35} };
const FINGER_COLORS = ['#48ddff','#76ed79','#ffcb55','#ff70bd'];
const FINGER_WORLDS = {
  floresta:{sky:'#152f40',horizon:'#416b65',far:'#284d43',near:'#193c32',floor:'#364b43',trim:'#88c675',light:'#b9eb79',kind:'forest'},
  neon:{sky:'#201239',horizon:'#a42c73',far:'#492766',near:'#2a204c',floor:'#38345a',trim:'#ff65be',light:'#75d9ff',kind:'city'},
  cosmos:{sky:'#10132d',horizon:'#382c68',far:'#29254b',near:'#393b61',floor:'#21314c',trim:'#91aef9',light:'#ffd881',kind:'space'},
  vulcao:{sky:'#2b1425',horizon:'#b23c38',far:'#683038',near:'#402735',floor:'#49343b',trim:'#fe8b45',light:'#ffd173',kind:'lava'},
  oceano:{sky:'#122943',horizon:'#216f85',far:'#1f5367',near:'#173b52',floor:'#24455a',trim:'#51e2c8',light:'#a6f3eb',kind:'sea'},
  castelo:{sky:'#29263c',horizon:'#76637c',far:'#51495e',near:'#353444',floor:'#4d4b58',trim:'#d2ad79',light:'#ffd78f',kind:'castle'},
  deserto:{sky:'#462640',horizon:'#ed9564',far:'#a76559',near:'#754956',floor:'#785b54',trim:'#ffbe77',light:'#ffe0a1',kind:'desert'},
  'drunken-sailor':{sky:'#735e65',horizon:'#e9ad70',far:'#2c6470',near:'#263b4b',floor:'#584339',trim:'#d5a66d',light:'#ffe5a8',kind:'sailor'},
  gelo:{sky:'#142f50',horizon:'#5587aa',far:'#3f6689',near:'#29465d',floor:'#405d76',trim:'#9de7fa',light:'#d2f9fc',kind:'ice'}
};
// Five scenes in one song-specific theme; the phase sequence is independent of note density.
const FINGER_SAILOR = [
 {sky:'#6c727e',horizon:'#f6bc77',far:'#376e7a',near:'#213f50',floor:'#654c39',trim:'#d7a867',light:'#fff2bd',kind:'sailor',scene:0},
 {sky:'#367d9d',horizon:'#aee4d4',far:'#28758a',near:'#235267',floor:'#704c32',trim:'#dcad71',light:'#ffedbd',kind:'sailor',scene:1},
 {sky:'#25334d',horizon:'#586777',far:'#244f70',near:'#172e48',floor:'#453b48',trim:'#7795a2',light:'#cce5ed',kind:'sailor',scene:2},
 {sky:'#273353',horizon:'#b17980',far:'#434d71',near:'#29354b',floor:'#4e4451',trim:'#d8b880',light:'#ffdf9f',kind:'sailor',scene:3},
 {sky:'#402c4c',horizon:'#d98b63',far:'#4e6572',near:'#363548',floor:'#694333',trim:'#e8ad62',light:'#fff0a6',kind:'sailor',scene:4}
];
function fingerHash(v) { let s=2166136261; for(const c of String(v)) s=Math.imul(s^c.charCodeAt(0),16777619); return s>>>0; }
function fingerRand(seed) { let s=seed>>>0; return ()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296); }
function fingerClamp(x,a=0,b=1){ return Math.max(a,Math.min(b,x)); }
function fingerLerp(a,b,x){return a+(b-a)*x}
function fingerPhases(raw=FINGER_PRESET, dur=75) {
  if(typeof raw==='string') raw=JSON.parse(raw);
  if(!Array.isArray(raw)||!raw.length||raw.length>10) throw Error('Configure entre 1 e 10 fases.');
  if(!Number.isFinite(dur)||dur<=0) throw Error('Duração inválida.');
  for(const p of raw) if(!p||![3,4].includes(p.dedos)||!Object.hasOwn(FINGER_SPEED,p.velocidade)||!Number.isFinite(p.peso??1)||(p.peso??1)<=0||(p.tema&&!Object.hasOwn(FINGER_WORLDS,p.tema))) throw Error('Fase inválida: dedos 3/4, velocidade calma/media/rapida, peso positivo e tema válido.');
  const total=raw.reduce((s,p)=>s+(p.peso??1),0);let start=0;
  return raw.map((p,i)=>{let end=i===raw.length-1?dur:start+dur*(p.peso??1)/total;let phase={...p,...FINGER_SPEED[p.velocidade],inicio:start,fim:end};start=end;return phase;});
}
function planejarFinger(mapa, op={}) {
  const dur=Number(mapa.duracao), phases=fingerPhases(op.fases??FINGER_PRESET,dur);
  const seed=fingerHash((op.semente??7)+'|'+(op.identidade??'')+'|'+mapa.bpm+'|'+dur);
  const rand=fingerRand(seed), worlds=Object.keys(FINGER_WORLDS).filter(k=>k!=='drunken-sailor');
  // Shuffle without repeats, then rotate according to source characteristics. Explicit per-stage themes override.
  for(let i=worlds.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[worlds[i],worlds[j]]=[worlds[j],worlds[i]];}
  if(op.tema && op.tema!=='auto' && !Object.hasOwn(FINGER_WORLDS,op.tema)) throw Error('Tema Finger inválido.');
  if(op.tema && op.tema!=='auto'){const i=worlds.indexOf(op.tema);if(i>=0)worlds.splice(i,1);worlds.unshift(op.tema);}
  const used=new Set(), energy=mapa.energia||[], step=Number(mapa.passo_energia)||.1;
  const mean=energy.length?energy.reduce((a,b)=>a+b,0)/energy.length:0;
  phases.forEach((p,i)=>{
    const section=energy.slice(Math.floor(p.inicio/step),Math.ceil(p.fim/step));
    const e=section.length?section.reduce((a,b)=>a+b,0)/section.length:mean;
    const intense=mapa.bpm>=135||e>mean*1.25, calm=mapa.bpm<100&&e<=mean*1.1;
    const preferred=intense?['vulcao','neon','cosmos','castelo']:calm?['floresta','oceano','gelo','deserto']:['neon','cosmos','floresta','castelo','oceano'];
    if(used.size===worlds.length)used.clear();
    const next=worlds.find(k=>!used.has(k)&&preferred.includes(k))||worlds.find(k=>!used.has(k));
    p.tema=p.tema||(op.tema&&op.tema!=='auto'?op.tema:next);used.add(p.tema);
    p.seed=fingerHash(seed+'|'+i+'|'+p.tema);
  });
  // Use only detected attacks from the provided source. Deduplicate golden doubles rather than inventing notes.
  const candidates=(mapa.notas||[]).filter(n=>Number.isFinite(n.t)&&n.t>=.35&&n.t<dur-(op.cta===true?3.5:.15)).sort((a,b)=>a.t-b.t);
  const notas=[];let last=-10,lane=-1;const usage=[0,0,0,0];
  for(let i=0;i<phases.length;i++){
    const p=phases[i], chosen=[];let count=0;
    for(const n of candidates){
      if(n.t<p.inicio+Math.min(.45,(p.fim-p.inicio)*.15)||n.t>=p.fim||n.t-last<Math.max(p.gap,.19)-1e-6)continue;
      // Rolling density limit, not an average over the entire stage.
      const recent=notas.filter(k=>k.t>n.t-1+1e-6).length;
      if(recent>=Math.ceil(p.rate)||count>=Math.ceil((p.fim-p.inicio)*p.rate))continue;
      const preferred=({bumbo:0,baixo:1,caixa:2,prato:3,melodia:1})[n.som]??(n.p?2:0);
      const options=Array.from({length:p.dedos},(_,k)=>k).filter(k=>lane<0||n.t-last>=.29||Math.abs(k-lane)<=1);
      const next=options.map(k=>({k,s:(k===preferred%p.dedos?1.3:0)+(k===lane?-.75:0)-usage[k]*.07+(k===3?-.15:0)+rand()*1.4})).sort((a,b)=>b.s-a.s)[0].k;
      lane=next;last=n.t;usage[lane]++;count++;
      const note={t:n.t,lane,fase:i,forca:Number(n.f)||.5,som:n.som||'ataque'};notas.push(note);chosen.push(note);
    }
    p.notas=chosen.length;
  }
  return {duracao:dur,bpm:mapa.bpm,phases,notas,tempos:notas.map(n=>n.t),dourados:[],seed};
}
function motorFinger(canvas,D){
  // Native 16-bit-inspired logical pixels, integer nearest-neighbour upscale for both exporters.
  canvas.width=1080;canvas.height=1920;const out=canvas.getContext('2d');
  const pix=canvas.ownerDocument.createElement('canvas');pix.width=270;pix.height=480;const g=pix.getContext('2d');
  const W=270,H=480, line=226, horizon=62, horizonX=135, left=15,right=255;
  const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)))};
  const poly=(points,c)=>{g.fillStyle=c;g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(Math.round(x),Math.round(y)):g.moveTo(Math.round(x),Math.round(y)));g.closePath();g.fill()};
  const stroke=(pts,c,w=1)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()};
  const txt=(s,x,y,size=10,color='#fff',align='center')=>{g.font='bold '+size+'px monospace';g.textAlign=align;g.fillStyle='#101222';g.fillText(s,x+1,y+1);g.fillStyle=color;g.fillText(s,x,y)};
  const mX=(i,z)=>horizonX+(left+(right-left)*i/4-horizonX)*z;
  const yZ=z=>horizon+(line-horizon)*z;
  const notes=D.notas;
  const cache=D.phases.map((p,i)=>{
    const r=fingerRand(p.seed), c=p.tema==='drunken-sailor'?FINGER_SAILOR[i%5]:FINGER_WORLDS[p.tema];
    return {c, stars:Array.from({length:90},()=>[r()*W,r()*H,r()]), objects:Array.from({length:24},()=>[r(),r(),r(),r()]),texture:Array.from({length:50},()=>[r(),r(),r()])};
  });
  function sailor(i,t){
    const {c,stars,objects}=cache[i], scene=c.scene, beat=(t*D.bpm/60)%1;
    const bob=Math.sin(t*(scene===2?3.6:1.8))* (scene===2?5:2);
    const ship=(x,y,k,flip=1)=>{
      g.save();g.translate(Math.round(x),Math.round(y));g.scale(k*flip,k);g.rotate(Math.sin(t*1.7+x)*.035);
      poly([[-29,0],[29,0],[20,12],[-18,12]],'#3a252b');
      rect(-23,1,45,3,'#bd8450');rect(-18,7,36,2,'#78513d');rect(-1,-39,2,40,'#432e35');
      poly([[-3,-34],[-3,-4],[-24,-4],[-20,-16]],'#fff0c4');
      poly([[3,-31],[24,-5],[3,-5],[10,-18]],'#e6c18c');
      rect(-1,-40,14,4,'#e27c59');rect(-18,3,3,3,'#f5ca77');rect(14,3,3,3,'#f5ca77');g.restore();
    };
    const cabin=(x,y,w,h)=>{
      rect(x,y,w,h,'#573d3e');rect(x+3,y+3,w-6,h-3,'#98674c');
      poly([[x-4,y],[x+w/2,y-12],[x+w+4,y]],'#453140');rect(x+2,y+2,w-4,2,'#ddb47a');
      for(let z=5;z<w-6;z+=12){rect(x+z,y+8,6,8,'#392e3c');rect(x+z+1,y+9,4,5,c.light);}
      rect(x+w/2-4,y+h-11,8,11,'#4b3440');
    };
    const barrel=(x,y)=>{rect(x,y,13,17,'#503039');rect(x+1,y+1,11,15,'#946443');rect(x+3,y+2,2,13,'#d49a60');rect(x,y+4,13,2,'#34434a');rect(x,y+12,13,2,'#34434a');};
    const rope=(x,y,w)=>{stroke([[x,y],[x+w/2,y+8],[x+w,y]],'#c49b68',2);};
    rect(0,0,W,H,c.sky);for(let y=0;y<150;y+=3){g.globalAlpha=y/150;rect(0,y,W,3,c.horizon);}g.globalAlpha=1;
    if(scene!==2){const sunX=scene===3?42:216,sunY=scene===1?69:105;
      g.fillStyle=c.light;g.beginPath();g.arc(sunX,sunY,scene===3?17:25,0,Math.PI*2);g.fill();
      for(let j=0;j<5;j++)rect(sunX-25,sunY+5+j*4,50,1,c.horizon);
    }
    for(let j=0;j<10;j++){const x=(objects[j][0]*W+t*(scene===2?9:2))%320-25,y=36+objects[j][1]*92;
      rect(x,y,34,4,scene===2?'#34435c':'#c7b1a1');rect(x+7,y-3,19,5,scene===2?'#34435c':'#ddc2a6');}
    // Water with independently scrolling wave layers; draw behind both track and hand.
    rect(0,145,W,H-145,c.far);
    for(let j=0;j<9;j++){const y=148+j*38;const points=[[0,H]];
      for(let x=0;x<=W;x+=4)points.push([x,y+Math.sin(x/(11+j)+t*(1.4+j*.17)+j)*((scene===2?7:3)+j*.65)]);
      points.push([W,H]);poly(points,j%2?c.far:c.near);
      for(let k=0;k<9;k++){const x=(objects[(k+j)%24][0]*W+t*(2+j*.8))%W;rect(x,y+Math.sin(x/12+t*1.6+j)*4,5+j*1.5,1+(j>4),c.trim);}
    }
    if(scene===0||scene===4){
      for(const [x,y,w,h] of [[0,185,38,44],[40,200,32,34],[219,181,44,53],[176,211,34,28]])cabin(x,y,w,h);
      for(const x of [8,245]){rect(x,228,17,250,'#4f343e');for(let y=230;y<H;y+=13){rect(x,y,17,2,'#b58252');rect(x+3,y+3,2,8,'#76513d');}}
      for(const x of [23,232]){rect(x,291,5,100,'#523a3c');rect(x-2,292,9,3,'#dbac70');barrel(x-6,414);}
      rope(10,309,28);rope(232,309,28);
      ship(65+Math.sin(t*.3)*15,259+bob,.7);ship(207,319+bob,1.05,-1);
      if(scene===4){for(let k=0;k<11;k++){const x=k*27,y=280+Math.sin(k*.8)*8;rect(x,y,7,2,'#4d3440');rect(x+2,y+2,4,5,k%2?'#ffbe70':'#80d9bf');}
        for(let k=0;k<24;k++){let [x,y,a]=stars[k];rect(x,265+(y-t*12+4800)%200,2,2,k%2?c.light:'#f09c72');}}
    }else if(scene===1||scene===2){
      // The player stands on a moving wooden deck with a broad sail and rigging.
      ship(51+Math.sin(t*.55)*8,247+bob,.72);ship(223+Math.sin(t*.4)*9,174+bob,.46,-1);
      poly([[0,328+bob],[43,341+bob],[227,341+bob],[270,328+bob],[270,480],[0,480]],'#66483c');
      for(let y=350;y<480;y+=12){rect(0,y+bob,W,2,'#493440');rect(0,y+3+bob,W,1,'#a37751');}
      for(let k=0;k<7;k++){const x=10+k*42;stroke([[135+(x-135)*.35,340+bob],[x,480]],'#50383e',1);}
      for(const x of [15,247]){rect(x,147+bob,5,199,'#553840');rect(x+1,147+bob,2,199,'#b78351');rope(x-9,280+bob,28);barrel(x-4,397+bob);}
      poly([[22,155+bob],[73,171+bob],[62,245+bob],[22,230+bob]],scene===2?'#89949e':'#f2d8a2');
      poly([[247,155+bob],[198,171+bob],[207,245+bob],[247,230+bob]],scene===2?'#89949e':'#f2d8a2');
      if(scene===2){for(let j=0;j<62;j++){const [x,y,a]=stars[j],yy=(y+t*(80+a*55))%H,xx=(x-t*35+W*100)%W;stroke([[xx,yy],[xx-4,yy+9]],'#779aaf',1);}
        if(Math.sin(t*1.8)>.986){stroke([[216,45],[203,71],[214,71],[194,108]],'#d7e9eb',2);}}
    }else{
      // Lighthouse island; rotating beam is local and subtle, never a full-screen flash.
      poly([[0,365],[22,298],[45,279],[74,329],[95,365]],'#273549');poly([[175,377],[199,302],[230,268],[260,322],[270,377]],'#31394e');
      const lx=224,ly=262;poly([[lx-13,ly],[lx+13,ly],[lx+9,ly-86],[lx-9,ly-86]],'#e6d5b9');
      for(let j=0;j<3;j++)rect(lx-10-j,ly-68+j*24,20+j*2,10,'#a65c57');
      rect(lx-13,ly-91,26,6,'#3d3b50');rect(lx-8,ly-103,16,12,'#ffdc8b');poly([[lx-15,ly-103],[lx,ly-114],[lx+15,ly-103]],'#5d3b49');
      g.globalAlpha=.18;const beam=Math.sin(t*.65)*113;poly([[lx,ly-98],[lx+beam-35,ly-150],[lx+beam+35,ly-124]],c.light);g.globalAlpha=1;
      ship(38+Math.sin(t*.5)*14,262+bob,.8);
    }
    // Side accents alternate with the pulse; keep the actual lane colors unchanged.
    for(let k=0;k<4;k++){const y=245+k*57;for(const x of [4,259]){rect(x,y,7,12,'#3b303c');rect(x+2,y+2,3,7,beat<.18?c.light:c.trim);}}
  }
  function world(i,t){
    const {c,stars,objects,texture}=cache[i];const kind=c.kind;
    if(kind==='sailor'){sailor(i,t);return;}
    const gradient=g.createLinearGradient(0,0,0,H);gradient.addColorStop(0,c.sky);gradient.addColorStop(.52,c.horizon);gradient.addColorStop(1,c.far);g.fillStyle=gradient;g.fillRect(0,0,W,H);
    // Pixel ridge silhouettes and layered terrain below the hand.
    for(let layer=0;layer<3;layer++){
      const points=[[0,H]],offset=layer*29+155;
      for(let x=0;x<=W;x+=5){const k=x+Math.floor(t*(.5+layer*.7));points.push([x,offset+Math.sin(k/20+layer*2)*18+Math.sin(k/7+layer)*8]);}
      points.push([W,H]);poly(points,layer===0?c.far:c.near);
      g.globalAlpha=.24;for(let j=0;j<texture.length;j++){const [a,b,v]=texture[j];rect(a*W,offset+18+b*100,3+v*13,1,c.trim);}g.globalAlpha=1;
    }
    if(kind==='forest'||kind==='ice'){
      // animated falls in the same landscape behind both upper and lower scene
      for(const [x,y,w,h] of [[30,255,34,150],[219,272,34,130]]){
        rect(x,y,w,h,c.far);for(let j=0;j<12;j++){const a=(t*42+j*17)%h;rect(x+2+(j*9)%(w-4),y+a,2,12+j%5,c.light);}
        for(let j=0;j<12;j++)rect(x-4+j*4,y+h+Math.sin(t*5+j)*3,3,2,c.trim);
      }
    }
    if(kind==='sea'){for(let j=0;j<20;j++){const [a,b,v]=texture[j];const x=(a*W+t*8)%W,y=250+(b*230-t*13+48000)%230;stroke([[x-2,y],[x,y-2],[x+2,y],[x,y+2],[x-2,y]],c.light,1);}}
    if(kind==='lava'){for(let j=0;j<20;j++){const [a,b,v]=texture[j];rect(a*W,274+(b*210-t*30+48000)%210,2+v*2,3,c.light);}}
    
    // distant layers, moving scenery from the same seeded theme above and below the track
    for(let j=0;j<stars.length;j++){const [x,y,a]=stars[j];const xx=(x+t*(.35+a*.6))%W;rect(xx,y,1+(a>.88),1+(a>.88),j%3===0?c.light:c.trim);}
    if(kind==='space'||kind==='city'||kind==='desert'){
      const x=kind==='city'?135:204;g.fillStyle=c.light;g.beginPath();g.arc(x,97,kind==='city'?36:24,0,Math.PI*2);g.fill();
      for(let k=0;k<5;k++)rect(x-36,85+k*9,72,2,c.horizon);
    }
    for(let j=0;j<objects.length;j++){
      const [a,b,v,h]=objects[j];let x=(a*W-t*(j%2?2:1.1)+W*100)%W,y=kind==='city'?160+(j%3)*139:130+(j%3)*130,ht=20+h*80,ww=12+v*21;
      if(kind==='forest'){
        rect(x-3,y-ht,7,y<200?ht+45:ht+60,c.near);
        for(let k=0;k<8;k++){const sz=ww*(.8+Math.sin(k*.7)*.35);const yy=y-ht+k*5;rect(x-sz/2+j%3,yy,sz,12,k%2?c.far:c.near);rect(x-sz/2+2,yy,sz*.55,2,c.trim);
          for(let z=0;z<5;z++){const xx=x-sz/2+(z*7+j*3)%Math.max(2,Math.floor(sz));rect(xx,yy+(z*3+j)%9,2+z%2,2,z%3===0?c.light:c.far);}
        }
        if(j%4===0){for(let k=0;k<4;k++)rect(x+k*3,y+t*18%23+k*10,2,12,c.light);}
      }else if(kind==='city'||kind==='castle'||kind==='space'){
        rect(x,y-ht,ww,ht+65,c.near);rect(x-2,y-ht,ww+4,4,c.trim);
        for(let yy=y-ht+8;yy<y+45;yy+=9)for(let xx=x+3;xx<x+ww-2;xx+=7)if((xx+yy+j)%3!==0)rect(xx,yy,2,4,(j+yy)%4===0?c.light:c.far);
        if(kind==='castle'){for(let k=0;k<3;k++)rect(x+k*ww/3,y-ht-5,4,6,c.near);}
      }else {
        poly([[x-ww,y+45],[x-ww*.4,y-ht*.3],[x,y-ht],[x+ww*.5,y-ht*.2],[x+ww,y+45]],c.near);
        stroke([[x-ww*.4,y-ht*.3],[x,y-ht],[x+ww*.5,y-ht*.2]],c.trim,2);
        if(kind==='sea'||kind==='ice')rect(x+(t*4)%7,y-ht-9,2,2,c.light);
      }
    }
    // foreground architectural anchors frame the hand and match the track.
    for(const x of [5,251]){rect(x,218,14,262,c.near);rect(x+2,218,3,262,c.trim);for(let j=0;j<8;j++)rect(x,234+j*31,14,3,c.far);}
    for(let j=0;j<24;j++){const [x,y,a]=stars[j];const yy=240+(y+t*(kind==='sea'?-9:11)+H*200)%240;rect(x+(Math.sin(t+a*8)*5),yy,a>.6?2:1,2,c.light);}
  }
  function track(i,t){
    const p=D.phases[i],c=cache[i].c;
    poly([[horizonX-4,horizon],[horizonX+4,horizon],[right,line],[left,line]],c.floor);
    for(let j=0;j<4;j++){
      if(j>=p.dedos)poly([[mX(j,.01),horizon],[mX(j+1,.01),horizon],[mX(j+1,1),line],[mX(j,1),line]],'#242538');
      stroke([[mX(j,.02),yZ(.02)],[mX(j,1),line]],j<p.dedos?FINGER_COLORS[j]:'#55566d',1);
    }
    stroke([[mX(4,.02),yZ(.02)],[mX(4,1),line]],p.dedos===4?FINGER_COLORS[3]:'#55566d',1);
    for(let j=0;j<12;j++){const f=((j/12+t*.46)%1),z=.03+.97*f*f;stroke([[mX(0,z),yZ(z)],[mX(4,z),yZ(z)]],c.far,1);
      for(const k of [0,4]){const x=mX(k,z),w=2+z*7;rect(x-(k===0?w:0),yZ(z)-z*8,w,z*9,c.trim);rect(x-(k===0?w:0),yZ(z)-z*8,w,1,c.light);}
    }
    rect(8,line,254,25,c.near);rect(9,line,252,2,'#f2e8ff');
    for(let j=0;j<4;j++){
      const x=mX(j+.5,1),active=j<p.dedos,col=active?FINGER_COLORS[j]:'#62667a';
      const hit=notes.find(n=>n.lane===j&&n.t<=t&&t-n.t<.18);
      const yy=hit?line+6:line+4;rect(x-23,yy,46,19,'#141c2a');rect(x-23,yy,46,2,col);rect(x-23,yy,2,19,col);rect(x+21,yy,2,19,col);rect(x-23,yy+17,46,2,col);
      if(hit)rect(x-20,yy+3,40,13,col);
      txt(active?String(j+1):'–',x,yy+14,13,hit?'#182132':col);
      if(hit)spark(x,line,col,t-hit.t);
    }
    for(const n of notes){
      const lead=D.phases[n.fase].lead,delta=n.t-t;if(delta<0||delta>lead||n.fase<i||n.lane>=p.dedos)continue;
      const z=Math.pow(1-delta/lead,1.55),x=mX(n.lane+.5,z),y=yZ(z),w=2+z*17,h=1+z*6;
      poly([[x-w,y-h+2],[x-w+3,y-h],[x+w-3,y-h],[x+w,y-h+2],[x+w,y+h],[x+w-3,y+h+2],[x-w+3,y+h+2],[x-w,y+h]],'#10192d');
      rect(x-w+2,y-h+1,Math.max(1,w*2-4),Math.max(1,h*2-1),FINGER_COLORS[n.lane]);
      rect(x-w+3,y-h+1,Math.max(1,w*1.2),1,'#fff7e8');
    }
  }
  function spark(x,y,c,dt){if(dt<0||dt>.19)return;const r=8+dt*96;g.globalAlpha=1-dt/.19;for(let k=0;k<8;k++){const a=k*Math.PI/4;rect(x+Math.cos(a)*r,y+Math.sin(a)*r,2,2,c);}g.globalAlpha=1;}
  function hand(i,t){
    const c=cache[i].c, p=D.phases[i];const nearest=notes.find(n=>n.t>=t-.095&&n.t<=t+.115);
    const hit=nearest&&nearest.fase===i?nearest:null;let strength=hit?Math.max(0,1-Math.abs(t-hit.t)/(t>hit.t?.095:.115)):0;
    const base=[[103,354],[130,348],[157,356],[181,368]], tips=[[91,280],[127,266],[159,283],[191,310]];
    const outline='#432d3e',skin='#edaa83',light='#ffce9e',shade='#bf765f';
    const palm=[[86,351],[111,335],[150,337],[181,355],[204,384],[196,420],[171,446],[166,480],[114,480],[109,447],[83,422],[72,391]];
    poly(palm,outline);poly([[89,355],[114,339],[150,341],[178,359],[200,385],[192,416],[167,444],[162,480],[118,480],[113,445],[87,420],[76,391]],skin);
    poly([[83,384],[96,373],[107,391],[102,414],[119,442],[116,461],[110,444],[84,420]],shade);
    poly([[105,351],[140,345],[172,361],[181,379],[151,372],[126,386],[111,373]],light);
    let contact=null;
    for(let j=0;j<4;j++){
      const b=base[j],tip=tips[j],f=hit?.lane===j?strength:0;
      // Curl the selected finger inward, with distinct middle knuckle; thumb tip converges to the finger tip.
      const middle=[fingerLerp((b[0]+tip[0])/2,b[0]+(j-1.5)*3,f),fingerLerp((b[1]+tip[1])/2,b[1]-27,f)];
      const end=[fingerLerp(tip[0],b[0]-11,f),fingerLerp(tip[1],b[1]+15,f)];
      const pts=[b,middle,end],width=j===3?18:22;
      stroke(pts,outline,width+4);stroke(pts,shade,width);stroke(pts,skin,width-4);
      stroke([[b[0]-3,b[1]-5],[middle[0]-3,middle[1]-2],[end[0]-3,end[1]+2]],light,3);
      stroke([[middle[0]-7,middle[1]+5],[middle[0]+6,middle[1]+5]],shade,2);
      stroke([[end[0],end[1]+1],[end[0],end[1]-4]],j<p.dedos?FINGER_COLORS[j]:'#777083',width-6);
      if(hit?.lane===j)contact=end;
    }
    const thumbStart=[87,400],thumbIdle=[56,361],thumbEnd=contact?[fingerLerp(thumbIdle[0],contact[0],strength),fingerLerp(thumbIdle[1],contact[1],strength)]:thumbIdle;
    const joint=[fingerLerp(70,(thumbStart[0]+thumbEnd[0])/2,strength),fingerLerp(383,(thumbStart[1]+thumbEnd[1])/2+9,strength)];
    stroke([thumbStart,joint,thumbEnd],outline,26);stroke([thumbStart,joint,thumbEnd],shade,22);stroke([thumbStart,joint,thumbEnd],skin,17);
    stroke([[thumbStart[0]-4,thumbStart[1]+1],[joint[0]-3,joint[1]-2],[thumbEnd[0]-3,thumbEnd[1]-1]],light,4);
    stroke([[101,398],[126,388],[155,393],[182,381]],shade,2);stroke([[112,425],[133,407],[164,404]],shade,2);
    rect(111,458,59,22,c.near);rect(111,458,59,3,c.trim);rect(121,463,39,10,c.far);rect(125,466,31,3,c.light);
    if(hit&&t>=hit.t)spark(thumbEnd[0],thumbEnd[1],FINGER_COLORS[hit.lane],t-hit.t);
  }
  function desenhar(t){
    t=fingerClamp(t,0,D.duracao);let i=D.phases.findIndex(p=>t<p.fim);if(i<0)i=D.phases.length-1;
    const p=D.phases[i];world(i,t);track(i,t);hand(i,t);
    const count=notes.filter(n=>n.t<=t).length;
    rect(65,7,140,27,'#14172a');txt('LEVEL '+String(i+1).padStart(2,'0')+'/'+String(D.phases.length).padStart(2,'0'),135,19,10);
    const w=112/D.phases.length;for(let j=0;j<D.phases.length;j++){rect(79+j*w,24,w-2,4,'#4c4968');if(j<=i)rect(79+j*w,24,(w-2)*(j<i?1:fingerClamp((t-p.inicio)/(p.fim-p.inicio))),4,'#76ed79');}
    rect(7,265,48,23,'#151a2d');txt('NOTES',31,273,6);txt(String(count),31,285,11,'#ffd77b');
    if(i>0&&t-p.inicio<.6){g.globalAlpha=Math.max(0,1-(t-p.inicio)/.6)*.55;rect(0,35,W,25,'#f5e5ff');g.globalAlpha=1;txt(p.dedos>D.phases[i-1].dedos?'4TH FINGER UNLOCKED':'NEXT WORLD',135,50,10,'#fff');}
    out.imageSmoothingEnabled=false;out.drawImage(pix,0,0,1080,1920);
  }
  function capa(info={}){desenhar(D.duracao*.45);out.fillStyle='#171429dd';out.fillRect(50,1100,980,210);out.fillStyle='#fff';out.textAlign='center';out.font='bold 70px monospace';out.fillText(String(info.musica||'FINGER RHYTHM').replace(/\|/g,' ').slice(0,24),540,1190,930);out.font='bold 44px monospace';out.fillStyle='#ffcb55';out.fillText(String(info.banda||'FOLLOW THE RHYTHM').slice(0,30),540,1260,900);if(info.slogan){out.fillStyle='#171429dd';out.fillRect(80,1000,920,86);out.fillStyle='#ffcb55';out.font='bold 48px monospace';out.fillText(String(info.slogan).slice(0,32),540,1060,880);}}
  return {desenhar,capa};
}
if(typeof module!=='undefined')module.exports={planejarFinger,fingerPhases,FINGER_PRESET,FINGER_SPEED,FINGER_WORLDS};

