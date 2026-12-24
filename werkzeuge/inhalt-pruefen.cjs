// node werkzeuge/inhalt-pruefen.cjs o0|o1|s|e: prüft Eröffnungen, Strategie, Endspiele aus docs/inhalt.js mit Stockfish
global.window={};require('../docs/inhalt.js');const {Chess}=require('chess.js');const U=m=>m.from+m.to+(m.promotion||'');
(async()=>{const part=process.argv[2];const e=require('./uci.cjs')();await e.ask('uci',/^uciok/);
if(part[0]=='o')for(const[i,o]of window.EROEFFNUNGEN.entries()){if(i%2!=part[1])continue;const c=new Chess();let ev=[];for(const z of o.zuege){const san=z.split('|')[0];const t=c.turn();const a=(await e.go(c.fen(),'depth 13')).l[0].s;c.move(san);const b=-(await e.go(c.fen(),'depth 13')).l[0].s;if(a-b>45)ev.push(san+' -'+(a-b)+' ('+t+')')}console.log(o.id,c.turn(),(await e.go(c.fen(),'depth 15')).l[0].s,ev.join(', '))}
if(part=='s')for(const s of window.STRATEGIE){const c=new Chess(s.fen);const r=await e.go(s.fen,'depth 18',4);console.log(s.id,s.ziel.join('/'),'|',r.l.map(x=>new Chess(s.fen).move({from:x.pv[0].slice(0,2),to:x.pv[0].slice(2,4),promotion:x.pv[0][4]}).san+' '+x.s).join(', '),'| Ziel:',(await (async()=>{const q=[];for(const z of s.ziel){const d=new Chess(s.fen);d.move(z);q.push(-(await e.go(d.fen(),'depth 17')).l[0].s)}return q})()).join())}
if(part=='e')for(const s of window.ENDSPIELE){const r=await e.go(s.fen,'movetime 900',3);console.log(s.id,s.ziel,r.l.map(x=>x.pv[0]+' '+x.s).join(', '))}
e.kill()})()
