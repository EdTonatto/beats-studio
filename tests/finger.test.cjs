const assert=require('node:assert/strict');
const {planejarFinger,fingerPhases,FINGER_PRESET}=require('../finger.js');
const mapa={duracao:75,bpm:120,notas:Array.from({length:751},(_,i)=>({t:i*.1,p:i%2,som:['bumbo','baixo','caixa','prato'][i%4]}))};
const d=planejarFinger(mapa,{identidade:'teste.wav'});
assert.deepEqual(d.phases.map(p=>p.dedos),[3,3,4,4,4]);
assert.deepEqual(d.phases.map(p=>p.velocidade),['calma','media','calma','media','rapida']);
assert.equal(new Set(d.phases.map(p=>p.tema)).size,5);
assert.deepEqual(d,planejarFinger(mapa,{identidade:'teste.wav'}));
assert.notDeepEqual(d.phases.map(p=>p.seed),planejarFinger(mapa,{identidade:'outra.wav'}).phases.map(p=>p.seed));
assert.ok(d.phases[1].notas>d.phases[0].notas);
assert.ok(d.phases[4].notas>d.phases[3].notas);
for(let i=0;i<d.notas.length;i++){
 const n=d.notas[i],p=d.phases[n.fase];
 assert.ok(n.lane>=0&&n.lane<p.dedos);
 assert.ok(n.t>=p.inicio&&n.t<p.fim);
 if(i)assert.ok(n.t-d.notas[i-1].t>=p.gap-1e-6);
 assert.ok(d.notas.filter(a=>a.t<=n.t&&a.t>n.t-1+1e-6).length<=Math.ceil(p.rate));
}
assert.throws(()=>fingerPhases([{dedos:2,velocidade:'calma'}],75));
assert.equal(fingerPhases([{dedos:3,velocidade:'calma',peso:1},{dedos:4,velocidade:'rapida',peso:2}],60)[0].fim,20);
console.log('Finger Rhythm chart: OK',d.phases.map(p=>p.notas));
assert.throws(()=>planejarFinger(mapa,{tema:'nao-existe'}));
global.MUNDOS_FINGER={'tema-da-musica':()=>({})};
assert.deepEqual([...new Set(planejarFinger(mapa,{tema:'tema-da-musica'}).phases.map(p=>p.tema))],['tema-da-musica']);
assert.ok(!planejarFinger(mapa,{}).phases.some(p=>p.tema==='tema-da-musica'));
console.log('Finger Rhythm temas: OK');
