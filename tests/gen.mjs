import {genLevel,route,KINDS,C} from '../src/level.js';
let bad=0,t=Date.now(),n=0,ob={};
for(let f=1;f<=5;f++)for(let s=0;s<150;s++){const L=genLevel(s*7919+f,f,1+s%4);n++;ob[L.obj]=(ob[L.obj]||0)+1;
 const from=[L.elev.x,L.elev.z];
 for(const o of [...L.items,...L.nodes,...L.spawns,...(L.papers||[]),...(L.heavy||[])])if(!route(L,...from,o.x,o.z)){bad++;console.log('unreach',f,s,o.type)}
 if(L.obj==='fuse'&&L.items.filter(i=>i.type==='fuse').length!==L.need)bad++;
 const M=genLevel(s*7919+f,f,1+s%4);if(JSON.stringify(M.items)!==JSON.stringify(L.items))bad++}
const L=genLevel(5,2,1);for(let y=0;y<L.N;y++)console.log([...L.g.slice(y*L.N,y*L.N+L.N)].map(c=>' .:+E'[c]).join(''));
console.log({n,bad,ob,ms:Date.now()-t,lamps:L.lamps.length,props:L.props.length});
{ // sám: v prvním patře jediná nebezpečná příšera, v dalších vždy o jednu víc; parta beze změny
  let e = 0; const c = f => (n, s) => n + (s.type !== 'corpse' && s.type !== 'mirror'); for (let f = 1; f <= 5; f++) for (let s = 0; s < 80; s++) { const S = genLevel(s * 7919 + f, f, 1, s, true).spawns, P = genLevel(s * 7919 + f, f, 1, s).spawns; if (S.reduce(c(f), 0) !== f || !KINDS.includes(S[0].type) || S.at(-1).type !== 'corpse' || new Set(S.map(q => q.type)).size !== S.length) e++; if (P.reduce(c(f), 0) !== (f === 1 ? 1 : f + 1 + (f > 2) + (f > 4))) e++; if (f === 1 && genLevel(s, 1, 3, s, s % 2 > 0).spawns.reduce(c(f), 0) !== 1) e++; }
  console.log('sólo: počet příšer špatně', e); if (e) process.exit(1); }
