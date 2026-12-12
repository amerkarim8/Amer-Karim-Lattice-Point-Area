import test from 'node:test';import assert from 'node:assert/strict';import vm from 'node:vm';import {readFileSync} from 'node:fs';import L from '../lib.js';
const a=L.analyse, rect='0,0\n4,0\n4,3\n0,3';
test('rectangle has 6 interior and 14 boundary points',()=>{const r=a(rect);assert.deepEqual([r.inside,r.boundary,r.area],[6,14,12]);assert.equal(r.grid.length,289);});
test('unit right triangle gives half a unit',()=>{const r=a('٠،٠\n١،٠\n٠،١');assert.deepEqual([r.inside,r.boundary,r.area],[0,3,.5]);});
test('concave polygon, negatives and reversal',()=>{const p='-2,-2\n2,-2\n2,2\n0,0\n-2,2';assert.equal(a(p).area,12);assert.equal(a(p.split('\n').reverse().join('\n')).area,12);});
test('refuses invalid quantity, coordinates, repeated and crossing points',()=>{assert.throws(()=>a('0,0'),/12/);assert.throws(()=>a('0,0\n9,0\n1,1'),/إحداثيات/);assert.throws(()=>a('0,0\n1,0\n0,0'),/تكرّر/);assert.throws(()=>a('0,0\n2,2\n2,0\n0,2'),/تتقاطع/);assert.throws(()=>a('0,0\n1,0\n2,0'),/تتداخل/);});
test('subdividing a straight edge leaves the count unchanged',()=>{const r=a('0,0\n2,0\n4,0\n4,3\n0,3');assert.deepEqual([r.inside,r.boundary,r.area],[6,14,12]);});
test('browser build and wiring',()=>{const c={};c.self=c;vm.runInNewContext(readFileSync(new URL('../lib.js',import.meta.url),'utf8'),c);assert.equal(c.Lattice.analyse(rect).area,12);const h=readFileSync(new URL('../index.html',import.meta.url),'utf8');assert.match(h,/src="lib\.js\?v=1"/);assert.match(h,/Lattice\.analyse/);const ids=[...h.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size);});
