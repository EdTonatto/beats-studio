// Finger Rhythm: deterministic single-thumb chart + shared pixel canvas renderer.
// Art: fingerarte.js (sculptor) + temas-finger/*.js (worlds). No external assets, no dependency on WebGL. Same code in the browser and Python.
const FINGER_PRESET = [
  { dedos:3, velocidade:'calma', peso:1 }, { dedos:3, velocidade:'media', peso:1 },
  { dedos:4, velocidade:'calma', peso:1 }, { dedos:4, velocidade:'media', peso:1 },
  { dedos:4, velocidade:'rapida', peso:1 }
];
const FINGER_SPEED = { calma:{gap:.36,rate:1.65,lead:2.25}, media:{gap:.25,rate:2.5,lead:1.8}, rapida:{gap:.19,rate:3.6,lead:1.35} };
const FINGER_COLORS = ['#48ddff','#76ed79','#ffcb55','#ff70bd'];
// Mundos prontos (temas-finger/mundos.js), que o automático sorteia. Tema de uma música: temas-finger/NOME.js, só quando escolhido.
const FINGER_WORLDS = { floresta:1, neon:1, cosmos:1, vulcao:1, oceano:1, castelo:1, deserto:1, gelo:1 };
const fingerExiste=k=>Object.hasOwn(FINGER_WORLDS,k)||(typeof MUNDOS_FINGER!=='undefined'&&Object.hasOwn(MUNDOS_FINGER,k));
function fingerHash(v) { let s=2166136261; for(const c of String(v)) s=Math.imul(s^c.charCodeAt(0),16777619); return s>>>0; }
function fingerRand(seed) { let s=seed>>>0; return ()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296); }
function fingerClamp(x,a=0,b=1){ return Math.max(a,Math.min(b,x)); }
function fingerLerp(a,b,x){return a+(b-a)*x}
function fingerPhases(raw=FINGER_PRESET, dur=75) {
  if(typeof raw==='string') raw=JSON.parse(raw);
  if(!Array.isArray(raw)||!raw.length||raw.length>10) throw Error('Configure entre 1 e 10 fases.');
  if(!Number.isFinite(dur)||dur<=0) throw Error('Duração inválida.');
  for(const p of raw) if(!p||![3,4].includes(p.dedos)||!Object.hasOwn(FINGER_SPEED,p.velocidade)||!Number.isFinite(p.peso??1)||(p.peso??1)<=0||(p.tema&&!fingerExiste(p.tema))) throw Error('Fase inválida: dedos 3/4, velocidade calma/media/rapida, peso positivo e tema válido.');
  const total=raw.reduce((s,p)=>s+(p.peso??1),0);let start=0;
  return raw.map((p,i)=>{let end=i===raw.length-1?dur:start+dur*(p.peso??1)/total;let phase={...p,...FINGER_SPEED[p.velocidade],inicio:start,fim:end};start=end;return phase;});
}
function planejarFinger(mapa, op={}) {
  const dur=Number(mapa.duracao), phases=fingerPhases(op.fases??FINGER_PRESET,dur);
  const seed=fingerHash((op.semente??7)+'|'+(op.identidade??'')+'|'+mapa.bpm+'|'+dur);
  const rand=fingerRand(seed), worlds=Object.keys(FINGER_WORLDS);
  // Shuffle without repeats, then rotate according to source characteristics. Explicit per-stage themes override.
  for(let i=worlds.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[worlds[i],worlds[j]]=[worlds[j],worlds[i]];}
  if(op.tema && op.tema!=='auto' && !fingerExiste(op.tema)) throw Error('Tema Finger inválido.');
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
  return {duracao:dur,bpm:mapa.bpm,phases,notas,tempos:notas.map(n=>n.t),dourados:[],seed,
    // o que o cenário ouve: batidas, todos os ataques, energia e, quando a voz foi separada, o canto
    batidas:mapa.batidas||[],sons:mapa.notas||[],energia:energy,passo:step,inicio:mapa.inicio||0,ajuste:mapa.ajuste||0,canto:mapa.canto||null,passoCanto:mapa.passo_canto||0};
}
// Motor: pista em perspectiva real, mão esculpida, notas, placar e a troca de mundo por onda.
// Desenha em 360x640 e amplia 3x sem suavizar. Mesmo código na página e no Python.
function motorFinger(canvas,D){
  canvas.width=1080;canvas.height=1920;const out=canvas.getContext('2d');
  const K=fingerArte(canvas.ownerDocument), {W,H,TAU,clamp,lerp,sm,tela,hex,pack,rampa,bay,tom,esculpe,MT,sprite,luz}=K;
  const pix=tela(W,H), g=pix.getContext('2d'), antes=tela(W,H), gAntes=antes.getContext('2d');
  const CX=180, HY=111, Y1=281, KY=Y1-HY, HW=143, LONGE=11.5, PISO_FIM=320, X_PAREDE=1.17;
  const CORES=FINGER_COLORS, RC=['#0b2c55 #155b93 #2497d8 #48ddff #a5f1ff #ffffff','#0e3a2b #1c7038 #3bb04a #76ed79 #c0ffab #ffffff','#59280f #a3561a #e0952c #ffcb55 #ffe99a #ffffff','#4f1049 #942272 #d9429a #ff70bd #ffb3dd #ffffff'].map(rampa);
  const fases=D.phases, notas=D.notas, mundos=fases.map(()=>null);
  const mundo=i=>mundos[i]||(mundos[i]=montar(MUNDOS_FINGER[fases[i].tema](K,i)));

  // ---------- o som: batida, graves, agudos e energia conduzem o cenário ----------
  const bats=D.batidas||[], sons=D.sons||[], en=D.energia||[], passo=D.passo||.1, enMax=Math.max(.0001,...en), spb=60/(D.bpm||120);
  const ult=(v,t,f)=>{let a=0,b=v.length;while(a<b){const m=(a+b)>>1;f(v[m])<=t?a=m+1:b=m;}return a-1;};
  const graves=sons.filter(n=>n.som==='bumbo'||n.som==='baixo'||(!n.som&&n.p)), agudos=sons.filter(n=>!graves.includes(n));
  function ouvir(t){
    const i=bats.length?ult(bats,t,x=>x):-1, ini=i>=0?bats[i]:Math.floor(t/spb)*spb, prox=i>=0&&bats[i+1]?bats[i+1]:ini+spb, fase=clamp((t-ini)/(prox-ini||spb));
    const pul=(v,q)=>{const k=ult(v,t,n=>n.t);return k<0?0:Math.exp(-(t-v[k].t)*q);};
    const k=t/passo, e0=en[Math.floor(k)]||0, e1=en[Math.floor(k)+1]??e0, ca=D.canto, kc=D.passoCanto?Math.floor(t/D.passoCanto):0;
    const n=ult(notas,t,x=>x.t);
    return {t, musica:t+(D.inicio||0)-(D.ajuste||0), fim:clamp((t-D.duracao+6)/6), n:Math.max(0,i>=0?i:Math.floor(t/spb)), fase, bat:Math.exp(-fase*3.4), vai:.5-.5*Math.cos((Math.max(0,i)+fase)*Math.PI), en:en.length?clamp(lerp(e0,e1,k%1)/enMax):.6, grave:pul(graves,9), agudo:pul(agudos,11),
      boca:ca&&ca.length?clamp((ca[kc]||0)*3):pul(agudos,8), nota:n<0?0:Math.exp(-(t-notas[n].t)*6), lane:n<0?0:notas[n].lane,
      eq:j=>clamp(.16+.5*K.ruido(j*1.7,t*5)*(.4+.9*(en.length?lerp(e0,e1,k%1)/enMax:.6))+(j%3===0?pul(graves,7):j%3===1?pul(agudos,8):pul(notas,7))*.42)};
  }
  // distância percorrida: a textura da pista e as notas andam juntas, mesmo quando a fase muda de velocidade
  const vel=fases.map(p=>5/p.lead), ac=[0];fases.forEach((p,i)=>ac.push(ac[i]+(p.fim-p.inicio)*vel[i]));
  const faseEm=t=>{let i=fases.findIndex(p=>t<p.fim);return i<0?fases.length-1:i;};
  const dist=t=>{const i=faseEm(t);return ac[i]+(t-fases[i].inicio)*vel[i];};
  const dNotas=notas.map(n=>dist(n.t));
  // 3 dedos = 3 faixas largas; a 4ª entra deslizando pela direita
  const faixasEm=t=>{const i=faseEm(t),p=fases[i],a=fases[i+1],b=fases[i-1];let n=p.dedos;if(a&&a.dedos!==n&&t>p.fim-.35)n=lerp(n,a.dedos,sm((t-p.fim+.35)/.7));if(b&&b.dedos!==p.dedos&&t<p.inicio+.35)n=lerp(b.dedos,p.dedos,sm((t-p.inicio+.35)/.7));return n;};
  const xU=(j,n)=>-1+2*j/n;                                   // borda da faixa j, de -1 a 1

  // ---------- peças fixas do mundo ----------
  const TW=320, TH=512;
  function montar(m){
    m.fx=new Float32Array(TW*TH);m.fm=new Uint8Array(TW*TH);m.pr=m.piso.r.map(rampa);
    for(let y=0;y<TH;y++)for(let x=0;x<TW;x++){const [a,l]=m.piso.t((x/TW-.5)*2.4,y/TH*4);m.fx[y*TW+x]=l;m.fm[y*TW+x]=a;}
    const w=m.parede;w.pr=w.r.map(rampa);w.L=new Float32Array(256*48);w.M=new Int8Array(256*48);
    for(let y=0;y<48;y++)for(let x=0;x<256;x++){const q=w.t(x/256*4,y/48);w.M[y*256+x]=q?q[0]:-1;w.L[y*256+x]=q?q[1]:0;}
    m.tTopo=m.topo();m.tBaixo=m.baixo();m.neb=hex(m.nevoa);
    m.tArco=arco(m);
    m.tPulso=esculpe(130,70,65,10,1,m.pulseira);
    return m;
  }
  // moldura da cena de baixo: viga e dois pilares em arco
  function arco(m){
    const a=m.arco, r=rampa(a.r), y0=314, h=H-y0, c=K.pinta(W,h,(x,y)=>{
      const viga=17, dx=Math.abs(x-CX+.5), lado=a.lado??150, alt=a.alt??62, fim=a.fim??190;
      let d; if(y<viga)d=Math.min(y+1,viga+3); else { const u=clamp((y-viga)/alt), borda=lado*Math.sqrt(1-(1-u)**(a.exp??2.4)); d=dx-borda*(a.folga??1); if(y>fim)d-=(y-fim)*(a.cone??.5); }
      if(d<0)return 0; if(d<1)return pack(hex('#1b1226'));
      let l=.5+a.t(x,y)+(d<3.5?(y<viga?.22:(x<CX?-.2:.18)):0)-(y>viga-3&&y<viga?.28:0)-(y>viga&&d>14?Math.min(.3,(d-14)*.012):0);
      return tom(r,clamp(l,.02,.98),x,y,.7);
    });
    const q=c.getContext('2d'); if(a.pecas){const e=esculpe(W,h+10,0,10,1,a.pecas);q.drawImage(e,0,-10);} c.y0=y0;return c;
  }

  // ---------- pista ----------
  const PH=PISO_FIM-HY, tPista=tela(W,PH), gPista=tPista.getContext('2d'), iPista=gPista.createImageData(W,PH), dP=new Uint32Array(iPista.data.buffer);
  const mistura=(c,q,a)=>{const r=c&255,v=c>>8&255,b=c>>16&255;return (255<<24|(b+(q[2]-b)*a)<<16|(v+(q[1]-v)*a)<<8|(r+(q[0]-r)*a))>>>0;};
  const soma=(c,q,a)=>{const r=Math.min(255,(c&255)+q[0]*a),v=Math.min(255,(c>>8&255)+q[1]*a),b=Math.min(255,(c>>16&255)+q[2]*a);return (255<<24|b<<16|v<<8|r)>>>0;};
  const QC=CORES.map(hex);
  function pista(m,t,s,nF){
    const S=dist(t), y0=Math.ceil(KY/LONGE), nL=Math.round(nF+.49);
    dP.fill(0);
    const ac2=CORES.map((_,j)=>{const k=ult(notas,t,n=>n.t);for(let q=k;q>=0&&t-notas[q].t<.35;q--)if(notas[q].lane===j)return 1-(t-notas[q].t)/.35;return 0;});
    const w=m.parede, xp=X_PAREDE*HW, hp=w.h;
    // paredes laterais: cada coluna da tela é uma profundidade
    for(let x=0;x<W;x++){
      const dx=Math.abs(x+.5-CX), d=xp/dx; if(d>LONGE||dx<8)continue;
      const u=(((d+S)/4)%1+1)%1, tu=Math.floor(u*256), yb=KY/d, yt=yb*(1-hp), neb=clamp((d-3)/9)*.75, esq=x<CX?-.1:.06;
      for(let y=Math.max(0,Math.floor(yt));y<Math.min(PH,yb);y++){
        const v=clamp((y-yt)/(yb-yt),0,.999), i=Math.floor(v*48)*256+tu; if(w.M[i]<0)continue;
        let c=tom(w.pr[w.M[i]],clamp(w.L[i]+esq,0,.99),x,y,.7); if(neb>.05)c=mistura(c,m.neb,Math.floor(neb*6+bay(x,y))/6);dP[y*W+x]=c;
      }
      // tampo do muro
      if(w.topo!==undefined){const d2=(xp+w.larg*HW)/dx;if(d2<LONGE){const yA=Math.floor(KY*(1-hp)/d2),yB=yt;for(let y=Math.max(0,yA);y<yB;y++){const dd=KY*(1-hp)/(y+.5),f=((dd+S)%1+1)%1;let c=tom(w.pr[w.topo],(f<.04?.3:.78)+esq*.6,x,y,.7);if(neb>.05)c=mistura(c,m.neb,Math.floor(neb*6+bay(x,y))/6);dP[y*W+x]=c;}}}
    }
    for(let y=y0;y<PH;y++){
      const d=KY/(y+.5), hw=HW/d, a=Math.max(0,Math.ceil(CX-hw*X_PAREDE)), b=Math.min(W-1,Math.floor(CX+hw*X_PAREDE)), v=((d+S)/4%1+1)%1, ty=Math.floor(v*TH)*TW, con=clamp(1.35-d*.1,.25,1), neb=clamp((d-3.5)/9)*.72, perto=clamp(1.5-d*.5,0,1);
      for(let x=a;x<=b;x++){
        const u=(x+.5-CX)/hw, tx=Math.floor((u/2.4+.5)*TW), i=ty+clamp(tx,0,TW-1);
        let l=(m.fx[i]-.45)*con+.45, c=tom(m.pr[m.fm[i]],clamp(l-(Math.abs(u)>1.08?.16:0),0,.99),x,y,.75);
        if(neb>.05)c=mistura(c,m.neb,Math.floor(neb*6+bay(x,y))/6);
        // faixas: brilho do toque e linhas de néon
        const f=(u+1)*nF/2, j=Math.floor(f);
        if(j>=0&&j<nL&&f<=nF+.001){const z=ac2[j];if(z*perto>.02)c=soma(c,QC[j],Math.max(0,Math.floor(z*perto*5+bay(x,y)*.8)/5)*.55);}
        const jb=Math.round(f); if(jb>=0&&jb<=nL){const fb=Math.min(jb,nF), px=Math.abs(f-fb)*2/nF*hw, larg=Math.max(.5,1.05/Math.sqrt(d)), q=QC[jb>=nL?nL-1:jb];
          if(px<larg)c=pack(px<larg*.55&&d<3?[lerp(q[0],255,.55),lerp(q[1],255,.55),lerp(q[2],255,.55)]:q); else {const gl=(1-px/(6.5/Math.sqrt(d)))*(.42+.3*s.bat);if(gl>0)c=soma(c,q,Math.max(0,Math.floor(gl*6+bay(x,y))/6)*.8);}}
        dP[y*W+x]=c;
      }
    }
    gPista.putImageData(iPista,0,0);
    g.drawImage(tPista,0,HY);
    // postes: um a cada 2 unidades, do fundo para a frente
    const p0=Math.ceil((S+.82)/2)*2;
    for(let n=p0+10;n>=p0;n-=2){const d=n-S;if(d>LONGE-.5||d<.82)continue;
      const esc=Math.max(.06,Math.round(24/d)/24), ac3=(n/2+s.n)%2===0?s.bat:s.bat*.4, liga=ac3>.5?1:0, pw=m.poste;
      const c=sprite('poste'+m.id+'|'+esc+'|'+liga,()=>esculpe(Math.max(6,pw.w*esc+4),pw.h*esc+6,pw.w*esc/2+2,pw.h*esc+2,esc,e=>pw.f(e,liga),{linha:esc<.2?null:undefined}));
      for(const q of [-1,1]){const x=CX+q*(xp+(pw.fora||8))/d, y=HY+KY/d; g.save();if(q>0){g.translate(Math.round(x),0);g.scale(-1,1);g.drawImage(c,-Math.round(c.ox),Math.round(y-c.oy));}else g.drawImage(c,Math.round(x-c.ox),Math.round(y-c.oy));g.restore();
        if(pw.chama&&d<6)K.chama(g,x,y-pw.chama*esc,Math.max(.25,Math.round(pw.ck*esc*8)/8),t+n); else if(pw.luz)luz(g,x,y-pw.luz*esc,pw.raio*esc*(1+.25*ac3),pw.cor,.35+.5*ac3);}
    }
  }

  // ---------- notas e botões ----------
  const ficha=(rx,j)=>sprite('ficha'+rx+'|'+j,()=>{const ry=Math.max(1,rx*.36),al=Math.max(1,Math.round(rx*.26)),w=rx*2+5,h=Math.ceil(ry*2+al+5),r=RC[j],cx=w/2,cy=ry+2;
    return K.pinta(w,h,(x,y)=>{const u=(x+.5-cx)/rx,e0=(y+.5-cy)/ry,q=u*u+e0*e0;
      if(q<1){if(rx<5)return r[4];const k=Math.sqrt(q);return k>.86?r[4]:k>.72?r[3]:k>.6?r[2]:(e0<-.05&&u<.15&&k>.3&&k<.5)?r[5]:k<.56&&k>.48?r[3]:tom(r,.72-e0*.12-u*.06,x,y,.3);}
      for(let k=1;k<=al;k++){const e1=(y+.5-cy-k)/ry;if(u*u+e1*e1<1)return k===al&&u*u+e1*e1>.8?r[0]:r[Math.abs(u)>.8?0:u<-.35?2:1];}
      const f=(a,b)=>((a+.5-cx)/rx)**2+((b+.5-cy)/ry)**2<1||((a+.5-cx)/rx)**2+((b+.5-cy-al)/ry)**2<1;
      return rx>4&&(f(x-1,y)||f(x+1,y)||f(x,y-1)||f(x,y+1))?pack(hex('#140c20')):0;});});
  function desenharNotas(t,nF){
    const S=dist(t);
    for(let k=notas.length-1;k>=0;k--){const n=notas[k],dd=dNotas[k]-S;if(dd<-.02||dd>LONGE-1.2)continue;
      const vis=clamp(nF-n.lane);if(vis<.5)continue;
      const d=1+dd,hw=HW/d,x=CX+(xU(n.lane,nF)+1/nF)*hw,y=HY+KY/d,rx=Math.max(2,Math.round(22/d*(nF<3.5?1.12:1))),c=ficha(rx,n.lane);
      if(d<5)luz(g,x,y,rx*1.9,CORES[n.lane],.5);
      g.drawImage(c,Math.round(x-c.width/2),Math.round(y-c.height*.62));}
  }
  const botao=(j,f,nF)=>sprite('botao'+j+f+nF,()=>{const r=RC[j],rx=nF<4?31:27,ry=14,w=rx*2+6,h=ry*2+10;return K.pinta(w,h,(x,y)=>{const u=(x+.5-w/2)/rx,v=(y+.5-ry-2)/ry,q=Math.sqrt(u*u+v*v),v2=(y+.5-ry-6)/ry,q2=Math.sqrt(u*u+v2*v2);
    if(q<1){if(q>.93)return pack(hex('#140c20'));if(q>.84)return r[f?5:3];if(q>.77)return r[f?4:4];if(q>.7)return r[f?3:1];return f?tom(r,.62-v*.15,x,y,.5):tom(r,.16+(v>0?.1:0)+(1-q)*.1,x,y,.6);}
    return q2<1?(q2>.9?pack(hex('#140c20')):r[u<0?1:0]):0;});});
  function botoes(t,nF,s){
    const nL=Math.round(nF+.3);
    // linha de acerto
    for(let j=0;j<nL;j++){const a=CX+xU(j,nF)*HW,b=CX+Math.min(1,xU(j+1,nF))*HW;if(b<=a)continue;g.fillStyle=CORES[j];g.fillRect(Math.round(a),Y1-2,Math.round(b)-Math.round(a),4);g.fillStyle='#ffffff';g.fillRect(Math.round(a),Y1-1,Math.round(b)-Math.round(a),2);luz(g,(a+b)/2,Y1,40,CORES[j],.28+.25*s.bat);}
    for(let j=0;j<nL;j++){
      const x=CX+(xU(j,nF)+1/nF)*(HW+4);let dt=9;for(const n of notas){if(n.t>t)break;if(n.lane===j)dt=t-n.t;}
      const aceso=dt<.13,c=botao(j,aceso?1:0,nF<3.5?3:4),y=Y1+21+(aceso?2:0);
      if(aceso)luz(g,x,y,58,CORES[j],.9);
      g.drawImage(c,Math.round(x-c.width/2),y-16);
      escreve(String(j+1),x,y-8,2,aceso?'#ffffff':'#ffffff',aceso?'#140c20':'#140c20');
      if(dt<.34){const q=dt/.34;                                // estouro: raios de pixel, anel e faíscas
        g.globalAlpha=1;for(let k=0;k<11;k++){const a=Math.PI*(1+(k+.5)/11),r0=20+sm(q*1.5)*16,L=(k%2?6:11)*(1-q);for(let z=0;z<L;z+=3){const r=r0+z;g.fillStyle=z<3?'#ffffff':CORES[j];g.fillRect(Math.round(x+Math.cos(a)*r*1.15)-1,Math.round(Y1-3+Math.sin(a)*r*.95)-1,2,3);}}
        for(let k=0;k<9;k++){const vx=(K.h2(k,j*7+3)-.5)*130,vy=-60-K.h2(k,j+50)*95,px=x+vx*dt,py=Y1-4+vy*dt+260*dt*dt;g.fillStyle=k%3?CORES[j]:'#ffffff';const z=q<.6?3:2;g.fillRect(Math.round(px),Math.round(py),z,z);}
        luz(g,x,Y1-6,lerp(54,26,q),CORES[j],1-q);}
    }
  }

  // ---------- letras em pixel ----------
  const GL={A:'0e11111f111111',B:'1e11111e11111e',C:'0e11101010110e',D:'1e11111111111e',E:'1f10101e10101f',F:'1f10101e101010',G:'0e11101711110f',H:'1111111f111111',I:'0e04040404040e',K:'11121418141211',L:'1010101010101f',M:'111b1515111111',N:'11191915131311',O:'0e11111111110e',P:'1e11111e101010',R:'1e11111e141211',S:'0f10100e01011e',T:'1f040404040404',U:'1111111111110e',V:'11111111110a04',W:'1111111515150a',X:'11110a040a1111',Y:'11110a04040404',Z:'1f01020408101f',J:'0702020202120c',Q:'0e11111115120d','0':'0e11131519110e','1':'040c040404040e','2':'0e11010204081f','3':'1f02040201110e','4':'02060a121f0202','5':'1f101e0101110e','6':'0608101e11110e','7':'1f010204080808','8':'0e11110e11110e','9':'0e11110f01020c','/':'01010204081010','!':'04040404040004','?':'0e110102040004',',':'00000000000408',':':'000c0c000c0c00',"'":'04040000000000','&':'0c12140815120d','-':'0000001f000000','.':'00000000000c0c','+':'0004041f040400'};
  function escreve(s,x,y,k,cor,borda='#140c20',lado=0){
    s=String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase();const larg=(s.length*6-1)*k;x=Math.round(lado?x:x-larg/2);y=Math.round(y);
    const passa=(dx,dy,c)=>{[...s].forEach((ch,i)=>{const q=GL[ch];if(!q)return;g.fillStyle=typeof c==='function'?c(i):c;for(let l=0;l<7;l++){const b=parseInt(q.slice(l*2,l*2+2),16);for(let z=0;z<5;z++)if(b>>(4-z)&1)g.fillRect(x+(i*6+z)*k+dx,y+l*k+dy,k,k);}});};
    if(borda)for(const [a,b] of [[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,1],[1,-1],[-1,1],[0,2],[1,2],[-1,2]])passa(a,b,borda);
    passa(0,0,cor);return larg;
  }

  // ---------- mão ----------
  const PELE0='#4d2330 #7e3b3d #ad5f4c #d38563 #eda67d #fbc79d #ffe3c2', PELE=K.mat(PELE0,(x,y)=>(K.ruido(x*.16,y*.16)-.5)*.1), MX=40, MY=318, MW=252, MH=322;
  const PONTA=RC.map(r=>({r,t:(x,y)=>(K.h2(Math.floor(x),Math.floor(y))>.86?.22:0)+.06,d:1.1}));
  const DEDOS=[{b:[141,452],p:[122,367],r:[14,12.6,11.6,10.4]},{b:[170,445],p:[167,344],r:[14.4,13,12,10.8]},{b:[198,450],p:[209,355],r:[13.8,12.4,11.4,10.2]},{b:[224,465],p:[249,386],r:[12.2,10.8,9.8,8.8]}];
  const perto=(x,y,pts)=>{let d=1e9;for(let i=1;i<pts.length;i++){const [a,b]=pts[i-1],[c,e]=pts[i],dx=c-a,dy=e-b,q=clamp(((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy));d=Math.min(d,Math.hypot(x-a-dx*q,y-b-dy*q));}return d;};
  const LINHAS=[[[132,470],[150,478],[163,494],[168,516],[164,540]],[[133,474],[158,483],[184,488],[212,503]],[[165,464],[186,473],[210,474],[232,466]],[[178,500],[186,522],[184,542]]], PULSO=[[[151,566],[184,571],[218,566]],[[153,573],[184,577],[216,573]]];
  const palma={r:PELE.r,t:(x,y)=>{let l=PELE.t(x,y);const d=Math.min(...LINHAS.map(p=>perto(x,y,p)));if(d<1)l-=.24;else if(d<2.4)l-=.08;else if(d<4)l+=.05;const e=Math.min(...PULSO.map(p=>perto(x,y,p)));if(e<.9)l-=.16;return l;}};
  function posar(j,f,dedos,cor=PELE0){
    return sprite('mao'+j+'|'+f+'|'+dedos+cor,()=>{
      PELE.r=palma.r=rampa(cor);
      const q=f/5;let alvo=null;
      return esculpe(MW,MH,-MX,-MY,1,e=>{
        // palma: almofadas fundidas
        e.cap(184,560,36,184,660,33,palma,{ach:.55});
        e.esf(184,505,56,70,palma,{p:20,liga:10});
        e.cap(146,470,20,222,478,18,palma,{ach:.8,z1:2,z2:0,liga:10});
        e.cap(222,490,22,212,548,22,palma,{ach:.85,z1:2,z2:-1,liga:11});
        e.cap(139+q*6,492,20,158,548,25,palma,{ach:1,z1:4+q*5,z2:3,liga:11});
        for(const [x,y] of [[155,462],[184,458],[211,464]])e.esf(x,y,12,10,palma,{p:10,z:8,liga:9});
        for(let k=0;k<4;k++){
          const o=DEDOS[k],ff=(k===j?q:j>=0?q*.1:0)+(k===3&&dedos<4?.16:0),[bx,by]=o.b,dx=o.p[0]-bx,dy=o.p[1]-by,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,Ls=[L*.42,L*.31,L*.27],an=[ff*.95,ff*2.15,ff*2.75];
          let x=bx,y=by,z=6;const P=[[x,y,z]];
          for(let s2=0;s2<3;s2++){const puxa=ff*(148-bx)*.1;x+=ux*Ls[s2]*Math.cos(an[s2])+puxa;y+=uy*Ls[s2]*Math.cos(an[s2]);z+=Ls[s2]*Math.sin(an[s2]);P.push([x,y,z]);}
          const pele={r:PELE.r,t:(a,b)=>{let l=PELE.t(a,b);if(ff<.5)for(const v of [0,1,2]){const c=P[v],s1=(a-c[0])*ux+(b-c[1])*uy,lat=Math.abs((a-c[0])*-uy+(b-c[1])*ux);if(v===0){if(Math.abs(s1+3+lat*lat*.012)<.9)l-=.2;}else{const c2=Math.abs(s1+lat*lat*.02);if(c2<.8)l-=.24;else if(Math.abs(s1-3.2)<.7&&lat<6)l-=.12;}}return l;}};
          const cor=k<dedos?PONTA[k]:null, r=o.r;
          e.cap(P[0][0],P[0][1]+6,r[0],P[1][0],P[1][1],r[1],pele,{z1:P[0][2]-2,z2:P[1][2],liga:k===j&&q>.3?0:3});
          e.cap(P[1][0],P[1][1],r[1],P[2][0],P[2][1],r[2],pele,{z1:P[1][2],z2:P[2][2],liga:2});
          const ex=P[3][0],ey=P[3][1],mx=lerp(P[2][0],ex,.12),my=lerp(P[2][1],ey,.12),vx=ex-P[2][0],vy=ey-P[2][1];
          e.cap(P[2][0],P[2][1],r[2],ex,ey,r[3],pele,{z1:P[2][2],z2:P[3][2],liga:2});
          if(cor){const mz=lerp(P[2][2],P[3][2],.3),sx=lerp(P[2][0],ex,ff>.5?0:.42),sy=lerp(P[2][1],ey,ff>.5?0:.42);e.cap(sx,sy,r[2]-.1,ex,ey,r[3]+.5,cor,{z1:mz+.6,z2:P[3][2]+.9});}
          for(const [v,s3] of [[0,.55],[1,.55]])e.esf(lerp(P[v][0],P[v+1][0],s3),lerp(P[v][1],P[v+1][1],s3),r[v]*.8,r[v]*1.1,pele,{p:r[v]*.8,z:lerp(P[v][2],P[v+1][2],s3)+r[v]*.3,liga:6});
          if(k===j)alvo=[ex,ey,P[3][2]];
        }
        // polegar: repousa aberto e vem pinçar a ponta do dedo da nota
        const b=[135,530],rep=[[108,502],[86,480],[68,464]];let fim=rep[2],mcp=rep[0],ip=rep[1],zt=8;
        if(alvo&&q>0){const a=[alvo[0]-4,alvo[1]+11];fim=[lerp(rep[2][0],a[0],q),lerp(rep[2][1],a[1],q)];const D2=Math.hypot(fim[0]-b[0],fim[1]-b[1]),arco2=Math.max(0,92-D2)*.5*q,nx=(fim[1]-b[1])/D2,ny=-(fim[0]-b[0])/D2,s4=nx<0?1:-1;const m=(u,k2)=>[lerp(b[0],fim[0],u)+nx*arco2*k2*s4,lerp(b[1],fim[1],u)+ny*arco2*k2*s4];mcp=[lerp(rep[0][0],m(.38,1)[0],q),lerp(rep[0][1],m(.38,1)[1],q)];ip=[lerp(rep[1][0],m(.72,.85)[0],q),lerp(rep[1][1],m(.72,.85)[1],q)];zt=lerp(8,alvo[2]+6,q);}
        const pol={r:PELE.r,t:(x,y)=>{let l=PELE.t(x,y);const ux=fim[0]-ip[0],uy=fim[1]-ip[1],L=Math.hypot(ux,uy),s1=((x-ip[0])*ux+(y-ip[1])*uy)/L;if(Math.abs(s1)<.8)l-=.22;else if(Math.abs(s1+3.4)<.7)l-=.12;return l;}};
        e.cap(b[0],b[1],22,mcp[0],mcp[1],16.5,pol,{z1:6,z2:6+(zt-8)*.4,liga:9});
        e.cap(mcp[0],mcp[1],16,ip[0],ip[1],13.4,pol,{z1:6+(zt-8)*.4,z2:6+(zt-8)*.8,liga:4});
        e.cap(ip[0],ip[1],13.2,fim[0],fim[1],11.6,pol,{z1:6+(zt-8)*.8,z2:zt,liga:3});
        e.esf(lerp(ip[0],fim[0],.75),lerp(ip[1],fim[1],.75),9,10,pol,{p:9,z:zt+4,liga:6});
      },{linha:'#2b1424',amb:.13});
    });
  }
  function mao(m,t,s,dedos){
    let j=-1,f=0;
    for(const n of notas){if(n.t-t>.15)break;const a=n.t>t?sm(1-(n.t-t)/.13):1-sm((t-n.t-.08)/.15);if(a>f){f=a;j=n.lane;}}
    f=Math.round(f*5);if(!f)j=-1;
    const c=posar(j,f,dedos,m.pele),bx=Math.round(Math.sin(t*1.3)*1.6),by=Math.round(-s.bat*2+Math.sin(t*2.1)*1.2);
    g.drawImage(c,MX+bx,MY+by);
    // pontas acendem quando a nota chega
    if(j>=0){const k=DEDOS[j],q=f/5,x=lerp(k.p[0],lerp(k.b[0],148,.26),q),y=lerp(k.p[1],k.b[1]+8,q);luz(g,x+bx,y+by,30*q+6,CORES[j],.38*q);
      const n=notas[ult(notas,t,x2=>x2.t)];if(n&&t-n.t<.26){const q2=(t-n.t)/.26;for(let z=0;z<10;z++){const a=z/10*TAU,r=10+sm(q2)*30;g.fillStyle=z%2?'#ffffff':CORES[n.lane];const w=q2<.5?3:2;g.fillRect(Math.round(x+bx+Math.cos(a)*r),Math.round(y+by+Math.sin(a)*r),w,w);}}}
    g.drawImage(m.tPulso,184-65+bx,586-10+by);
    if(m.pulsoVivo)m.pulsoVivo(g,184+bx,586+by,t,s);
  }

  // ---------- placar ----------
  function placar(t,i,s){
    const p=fases[i],c=sprite('placa'+fases.length,()=>esculpe(190,58,95,4,1,e=>{const a=K.mat('#0d0b1c #16132b #221d3d #342d59 #55498a #8a7cc4');e.cai(-84,0,168,24,a,{r:7,bis:2.5});e.cai(-80,28,160,18,a,{r:7,bis:2.5,z:1});e.cai(-76,31.5,152,11,{r:rampa('#0d0b1c #16132b #1d1936'),d:0},{r:4,bis:0,z:3});for(const q of [-1,1]){e.esf(q*84,12,5,5,MT.ouro,{z:3});e.esf(q*80,37,3.5,3.5,MT.ouro,{z:3});}}));
    g.drawImage(c,CX-95,6);
    const a='LEVEL ',b=String(i+1).padStart(2,'0')+'/'+String(fases.length).padStart(2,'0'),n=a.length;
    escreve(a+b,CX,15,2,q=>q<n?'#ffffff':'#ffe07a');
    const N=fases.length,w=(148-(N-1)*2)/N;
    for(let j=0;j<N;j++){const x=Math.round(CX-74+j*(w+2)),q=j<i?1:j>i?0:clamp((t-p.inicio)/(p.fim-p.inicio)),lw=Math.round(w);g.fillStyle='#39345f';g.fillRect(x,42,lw,8);if(q>0){const z=Math.max(1,Math.round(lw*q));g.fillStyle='#2fae4a';g.fillRect(x,42,z,8);g.fillStyle='#76ed79';g.fillRect(x,42,z,5);g.fillStyle='#dcffc9';g.fillRect(x,43,z,1);if(j===i){g.fillStyle='#ffffff';g.fillRect(x+z-1,42,1,8);luz(g,x+z,46,9,'#76ed79',.5+.4*s.bat);}}}
  }
  function contador(m,t){
    const n=ult(notas,t,x=>x.t)+1,dt=n?t-notas[n-1].t:9,c=sprite('cont'+m.id,()=>esculpe(66,48,33,6,1,e=>{e.cai(-28,0,56,36,m.placa||MT.tabuas,{r:5,bis:3});e.cai(-24,4,48,28,{r:rampa('#0d0b1c #16132b #221d3d'),d:0},{r:3,bis:0,z:2});for(const q of [-1,1])for(const v of [3.5,32])e.esf(q*24.5,v,1.8,1.8,MT.ouro,{z:5});}));
    const y=340+(dt<.1?1:0);g.drawImage(c,4,y-6);escreve('NOTES',37,y+7,1,'#d9d2f0',null);escreve(n,37,y+17,dt<.1&&n<1000?2:2,dt<.12?'#ffffff':'#ffe07a');
  }

  // ---------- quadro ----------
  function cena(i,t,s,nF){
    const m=mundo(i);g.globalAlpha=1;
    g.drawImage(m.tTopo,0,0);if(m.topoVivo)m.topoVivo(g,t,s);
    pista(m,t,s,nF);if(m.topoFrente)m.topoFrente(g,t,s);
    g.drawImage(m.tBaixo,0,326);if(m.baixoVivo)m.baixoVivo(g,t,s);
    g.drawImage(m.tArco,0,m.tArco.y0);
    return m;
  }
  function desenhar(t){
    t=clamp(t,0,D.duracao);const i=faseEm(t),p=fases[i],s=ouvir(t),nF=faixasEm(t),dedos=p.dedos;
    const troca=i>0&&t-p.inicio<.75;
    if(troca){cena(i-1,t,s,nF);gAntes.clearRect(0,0,W,H);gAntes.drawImage(pix,0,0);}
    const m=cena(i,t,s,nF);
    if(troca){                                                     // o mundo novo sobe numa onda, com crista de espuma
      const q=sm((t-p.inicio)/.75),cor=m.onda||['#ffffff','#9fe6ee','#3c9fb8'];
      for(let x=0;x<W;x+=2){const y=Math.round(H+30-(H+70)*q+Math.sin(x*.045+t*9)*11+Math.sin(x*.11-t*13)*5);if(y>0)g.drawImage(antes,x,0,2,Math.min(H,y),x,0,2,Math.min(H,y));cor.forEach((c,k)=>{g.fillStyle=c;g.fillRect(x,y+k*5,2,5+(K.h2(x,k)*5|0));});}
    }
    desenharNotas(t,nF);botoes(t,nF,s);
    if(m.antesDaMao)m.antesDaMao(g,t,s);
    mao(m,t,s,dedos);
    if(m.frente)m.frente(g,t,s);
    placar(t,i,s);contador(m,t);
    const dt=t-p.inicio;
    if(i>0&&dt<1.5&&dt>.15){const a=sm((dt-.15)/.25)*(1-sm((dt-1.2)/.3)),novo=p.dedos>fases[i-1].dedos;if(a>.05){const y=82-Math.round((1-a)*14);g.globalAlpha=a;escreve(novo?'4TH FINGER!':(m.nome||'NEXT WORLD'),CX,y,2,novo?'#ff9ad2':'#ffe07a');g.globalAlpha=1;}}
    out.imageSmoothingEnabled=false;out.drawImage(pix,0,0,1080,1920);
  }
  function capa(info={}){
    const n=notas.find(x=>x.t>D.duracao*.3)||notas[0];desenhar(n?n.t+.03:D.duracao*.4);
    const nome=String(info.musica||'FINGER RHYTHM'),linhas=(nome.includes('|')?nome.split('|'):nome.length>14?nome.split(/\s+/).reduce((v,w)=>{const u=v[v.length-1];if(u&&(u+' '+w).length<=13)v[v.length-1]=u+' '+w;else v.push(w);return v;},[]):[nome]).slice(0,3);
    const k=Math.min(5,Math.floor(330/(Math.max(...linhas.map(l=>l.trim().length))*6))),h=linhas.length*(k*7+8)+44,y0=Math.round(420-h/2);
    g.fillStyle='#140c20';g.globalAlpha=.78;g.fillRect(0,y0,W,h);g.globalAlpha=1;g.fillStyle='#ffe07a';g.fillRect(0,y0,W,2);g.fillRect(0,y0+h-2,W,2);
    linhas.forEach((l,i)=>escreve(l.trim(),CX,y0+12+i*(k*7+8),k,'#ffffff','#7a2a6b'));
    escreve(String(info.banda||'FOLLOW THE RHYTHM').slice(0,28),CX,y0+h-24,String(info.banda||'').length>26?1:2,'#ffe07a');
    if(info.slogan)escreve(String(info.slogan).slice(0,28),CX,74,String(info.slogan).length>26?1:2,'#ffffff','#a3283f');
    out.imageSmoothingEnabled=false;out.drawImage(pix,0,0,1080,1920);
  }
  return {desenhar,capa};
}
if(typeof module!=='undefined')module.exports={planejarFinger,fingerPhases,FINGER_PRESET,FINGER_SPEED,FINGER_WORLDS};

