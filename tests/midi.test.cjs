// MIDI e partitura: ida e volta, andamento variável, piano em duas mãos e arquivos ruins.
const assert = require('node:assert/strict');
const { lerMidi, montarPartitura, comporPartitura, escreverMidi } = require('../midi.js'), { arranjarChip } = require('../arranjo.js');
const j = { titulo: 'Teste', bpm: 120, partes: { A: { melodia: 'A4:1 A4:.5 A4:.5 D4:1 F4:1 | G4:1 E4:1 D4:2', acordes: 'Dm:4 C:2 Dm:2' }, B: { melodia: 'D5:1 r:1 C#5:.5 Bb4:.5 A4:1', segunda: 'A4:1 r:1 A4:.5 G4:.5 F4:1', acordes: 'Dm:2 A:1 Dm:1' } }, ordem: [['A', 1], ['B', 3], ['A', 4]] };
const c = comporPartitura(j), lida = lerMidi(escreverMidi(c)), m = montarPartitura(lida), base = c.partitura.melodia.filter(x => x.g === 1);
assert.ok(Math.abs(m.bpm - 120) < .01 && m.constante); assert.deepEqual(m.partitura.melodia.map(x => x.m), base.map(x => x.m)); m.partitura.melodia.forEach((x, i) => assert.ok(Math.abs(x.t - base[i].t) < .004));
assert.ok(m.partitura.grave.length === c.partitura.grave.length && m.partitura.golpes.length === c.partitura.golpes.length && !m.semBateria);
assert.throws(() => comporPartitura({ ...j, partes: { ...j.partes, B: { ...j.partes.B, acordes: 'Dm:2' } } }), /4 batidas/); assert.throws(() => comporPartitura({ ...j, partes: { ...j.partes, B: { melodia: 'H4:4', acordes: 'C:4' } } }), /H4/);
for (const r of [new Uint8Array(3), new TextEncoder().encode('ID3 isto e um mp3 qualquer'), escreverMidi(c).slice(0, 40)]) assert.throws(() => lerMidi(r), /MIDI/);
// formato 0, running status, mudança de andamento no meio, 3/4, piano com acordes e sem bateria
const v7 = n => { const r = [n & 127]; while (n >>= 7) r.unshift(n & 127 | 128); return r; }, ev = []; let ant = 0;
const notas = []; for (let k = 0; k < 24; k++) { notas.push([k * 96, 96, 72 + [0, 2, 4, 5, 7][k % 5], 100]); if (k % 3 === 0) notas.push([k * 96, 280, 48, 70]); else notas.push([k * 96, 90, 64, 60], [k * 96, 90, 67, 60]); }
const e = notas.flatMap(([a, d, n, v]) => [[a, n, v], [a + d, n, 0]]).sort((x, y) => x[0] - y[0] || x[2] - y[2]); let st = false, mudou = false;
const d = [0, 255, 88, 4, 3, 2, 24, 8, 0, 255, 81, 3, 7, 161, 32]; for (const [t, n, v] of e) { if (!mudou && t >= 1152) { d.push(...v7(t - ant), 255, 81, 3, 15, 66, 64); ant = t; mudou = true; st = false; } d.push(...v7(t - ant)); if (!st) { d.push(144); st = true; } d.push(n, v); ant = t; } d.push(0, 255, 47, 0);
const L = d.length, f0 = Uint8Array.from([77, 84, 104, 100, 0, 0, 0, 6, 0, 0, 0, 1, 0, 96, 77, 84, 114, 107, L >> 24, L >> 16 & 255, L >> 8 & 255, L & 255, ...d]), p = montarPartitura(lerMidi(f0));
assert.equal(p.partitura.melodia.length, 24); assert.ok(Math.abs(p.partitura.melodia[12].t - .35 - 6) < .01 && Math.abs(p.partitura.melodia[13].t - .35 - 7) < .01, 'andamento'); assert.equal(p.partitura.grave.length, 8); assert.equal(p.partitura.harmonia.length, 32); assert.ok(p.semBateria && p.partitura.golpes.length);
assert.equal(montarPartitura(lerMidi(f0), { levada: false }).partitura.golpes.length, 0);
for (const q of ['8bit', '16bit']) { const r = arranjarChip({}, { bpm: p.bpm, batidas: p.batidas, partitura: p.partitura }, p.dur, q); let s = 0, mx = 0; for (const x of r.esq) { assert.ok(Number.isFinite(x)); s += x * x; mx = Math.max(mx, Math.abs(x)); } assert.ok(Math.sqrt(s / r.esq.length) > .05 && mx < .98, q); }
console.log('MIDI e partitura: OK');
