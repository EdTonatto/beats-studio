import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const src=fs.readFileSync(new URL('../analisar.js',import.meta.url),'utf8');
const {limparToques}=await import('data:text/javascript;base64,'+Buffer.from(src).toString('base64'));
const levels={facil:.28,normal:.20,medio:.18,dificil:.16};
const note=(t,p=0,d=0,dupla=false,f=.5)=>({t,p,d,dupla,f});
const original=Array.from({length:200},(_,i)=>note(i*.05,i%2,0,false,((i%7)+1)/7));
original.push(...[0,1,0].map(p=>note(5,p,0,true)),note(6,0,1.2,false,1));
for(const [nivel,gap] of Object.entries(levels)){
 const {notas,ouros}=limparToques(original,[5,5],nivel,10);
 const comuns=notas.filter(n=>!n.dupla);
 assert.deepEqual(ouros,[5]);assert.deepEqual(notas.filter(n=>n.dupla).map(n=>[n.t,n.p]),[[5,0],[5,1]]);
 assert(comuns.every((n,i)=>!i || n.t-comuns[i-1].t>=gap-1e-9));
 assert(comuns.every(n=>Math.abs(n.t-5)>=gap-1e-9));assert(notas.every(n=>original.includes(n)));
 if(nivel==='facil')assert(comuns.length<=18);
 const motor=fs.readFileSync(new URL('../faixas.js',import.meta.url),'utf8');
 const ctx=vm.createContext({});
 vm.runInContext(motor+'\nthis.plan=planejarFaixas;',ctx);
 const mapa={duracao:10,bpm:120,batidas:[0,1,2,3,4,5,6,7,8,9],notas,dourados:ouros};
 for (const fixas of [false,true]){
  const m={...mapa,notas:mapa.notas.map(n=>fixas?{...n,q:n.p*2}:n)};
  const p=ctx.plan(m,{dificuldade:nivel});
  assert(p.toques.every(q=>q.ouro || q.maos.flat().length===1));
  assert.equal(p.toques.find(q=>q.ouro).maos.flat().length,4);
  const norm=p.toques.filter(q=>!q.ouro);
  assert(norm.every((q,i)=>!i || q.t-norm[i-1].t>=gap-1e-9));
 }
}
assert.deepEqual(limparToques([note(2,0,0,false,.1),note(2,1,0,false,.9),note(2.08),note(3,0,.6)],[],'normal',10).notas.map(n=>[n.t,n.p]),[[2,1],[3,0]]);
console.log('OK: 4 difficulties, gold-only doubles, 4-lane planner.');

const all=Array.from({length:600},(_,i)=>note(i/20,i%2,0,false,((i%7)+1)/7));
const gold=[5,10,20,25], phase=t=>Math.min(2,Math.floor(t/10)), gs=[.28,.20,.18];
all.push(...gold.flatMap(t=>[note(t,0,0,true),note(t,1,0,true)]));
const prog=limparToques(all,gold,'progressivo',30);
const reg=prog.notas.filter(n=>!n.dupla);
const counts=[0,1,2].map(i=>reg.filter(n=>phase(n.t)===i).length);
assert(counts.every((n,i)=>n>0&&n<=[18,25,40][i]));
assert(counts[0]<counts[1]&&counts[1]<counts[2]);
assert.deepEqual(prog.ouros,gold);
assert.equal(prog.notas.filter(n=>n.dupla).length,8);
assert(reg.every((n,i)=>!i||n.t-reg[i-1].t>=Math.max(gs[phase(n.t)],gs[phase(reg[i-1].t)])-1e-9));
assert(reg.every(n=>gold.every(o=>Math.abs(n.t-o)>=Math.max(gs[phase(n.t)],gs[phase(o)])-1e-9)));
assert.deepEqual(limparToques([],[],'progressivo',0),{notas:[],ouros:[]});
const c=vm.createContext({});
vm.runInContext(fs.readFileSync(new URL('../faixas.js',import.meta.url),'utf8')+'\nthis.plan=planejarFaixas;',c);
const plan=c.plan({duracao:30,bpm:120,batidas:Array.from({length:60},(_,i)=>i*.5),notas:prog.notas,dourados:gold},{dificuldade:'progressivo'});
const taps=plan.toques.filter(n=>!n.ouro);
assert(plan.toques.every(n=>n.maos.flat().length===(n.ouro?4:1)));
assert(taps.every((n,i)=>!i||n.t-taps[i-1].t>=Math.max(gs[phase(n.t)],gs[phase(taps[i-1].t)])-1e-9));
console.log('OK: progressive density, 1/3 boundaries, golden chords, 4-lane planner.');
