// npm test: alle Züge legal, ids eindeutig, Mattaufgaben enden im Matt
const test=require('node:test'),assert=require('node:assert');const {Chess}=require('chess.js');global.window={};require('../docs/inhalt.js');require('../docs/lichess.js');
const u=m=>({from:m.slice(0,2),to:m.slice(2,4),promotion:m[4]}),eind=l=>assert.equal(new Set(l.map(x=>x.id)).size,l.length);
test('Eröffnungen',()=>{eind(window.EROEFFNUNGEN);for(const o of window.EROEFFNUNGEN){const c=new Chess();assert.ok(o.ab>=3&&o.ab<=o.zuege.length,o.id);for(const z of o.zuege)assert.doesNotThrow(()=>c.move(z.split('|')[0]),o.id+' '+z)}});
test('Strategie',()=>{eind(window.STRATEGIE);for(const s of window.STRATEGIE)for(const z of s.ziel)assert.equal(new Chess(s.fen).move(z).san,z,s.id)});
test('Endspiele',()=>{eind(window.ENDSPIELE);for(const e of window.ENDSPIELE)assert.equal(new Chess(e.fen).turn(),e.seite,e.id)});
test('Lichess-Aufgaben',()=>{const l=window.LICHESS.trim().split('\n').map(z=>z.split(','));assert.ok(l.length>3000);assert.equal(new Set(l.map(x=>x[0])).size,l.length);for(const[id,fen,zuege,w,t]of l){const z=zuege.split(' '),c=new Chess(fen);assert.ok(z.length%2==0&&+w>=800&&t,id);z.forEach(m=>c.move(u(m)));if(t.split(' ').includes('mt'))assert.ok(c.isCheckmate(),id)}});
