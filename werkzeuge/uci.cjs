const {spawn}=require('child_process');
module.exports=function(bin='stockfish-19-lite-single.js'){const p=spawn('node',[__dirname+'/../node_modules/stockfish/bin/'+bin]);let buf='',cb=null,lines=[];
p.stdout.on('data',d=>{buf+=d;let i;while((i=buf.indexOf('\n'))>=0){const l=buf.slice(0,i).trim();buf=buf.slice(i+1);lines.push(l);if(cb&&cb.re.test(l)){const c=cb;cb=null;c.r(lines)}}});
const ask=(cmd,re)=>new Promise(r=>{lines=[];cb={re,r};p.stdin.write(cmd+'\n')});
return{ask,send:c=>p.stdin.write(c+'\n'),kill:()=>p.kill(),
async go(fen,lim='depth 14',pv=1){p.stdin.write(`setoption name MultiPV value ${pv}\nposition fen ${fen}\n`);const L=await ask('go '+lim,/^bestmove/);const o={};for(const l of L){const m=l.match(/multipv (\d+) score (cp|mate) (-?\d+).* pv (.+)/);if(m&&!/bound/.test(l))o[m[1]]={k:m[2],v:+m[3],s:m[2]=='cp'?+m[3]:(+m[3]>0?1e4-+m[3]:-1e4-+m[3]),pv:m[4].split(' ')}}return{best:L.at(-1).split(' ')[1],l:Object.values(o),raw:L}}}}
