import {genLevel,route,KINDS,C} from '../src/level.js';
let bad=0,t=Date.now(),n=0,ob={};
for(let f=1;f<=5;f++)for(let s=0;s<150;s++){const L=genLevel(s*7919+f,f,1+s%4);n++;ob[L.obj]=(ob[L.obj]||0)+1;
 const from=[L.elev.x,L.elev.z];
 for(const o of [...L.items,...L.nodes,...L.spawns,...(L.papers||[]),...(L.heavy||[])])if(o.sec?route(L,...from,o.x,o.z):!route(L,...from,o.x,o.z)){bad++;console.log('unreach',f,s,o.type)}
 if(L.obj==='fuse'&&L.items.filter(i=>i.type==='fuse').length!==L.need)bad++;
 const M=genLevel(s*7919+f,f,1+s%4);if(JSON.stringify(M.items)!==JSON.stringify(L.items))bad++}
{let e=0;for(let f=2;f<=5;f++)for(let s=0;s<150;s++)if(genLevel(s*131+f,f,1,s).items.filter(i=>i.type==='radio').length!==2)e++;console.log('patra bez dvou vysílaček',e);bad+=e}
const L=genLevel(5,2,1);for(let y=0;y<L.N;y++)console.log([...L.g.slice(y*L.N,y*L.N+L.N)].map(c=>' .:+E'[c]).join(''));
console.log({n,bad,ob,ms:Date.now()-t,lamps:L.lamps.length,props:L.props.length});
{ // sám: v prvním patře jediná nebezpečná příšera, v dalších vždy o jednu víc; parta beze změny
  let e = 0; const c = f => (n, s) => n + (!['corpse', 'mirror', 'shade', 'thief', 'tall', 'child', 'leech'].includes(s.type) && !s.sec); for (let f = 1; f <= 5; f++) for (let s = 0; s < 80; s++) { const S = genLevel(s * 7919 + f, f, 1, s, true).spawns, P = genLevel(s * 7919 + f, f, 1, s).spawns; if (S.reduce(c(f), 0) !== f || !KINDS.includes(S[0].type) || S.at(-1).type !== 'corpse' || new Set(S.filter(q => !q.sec).map(q => q.type)).size !== S.filter(q => !q.sec).length) e++; if (P.reduce(c(f), 0) !== (f === 1 ? 1 : f + 1 + (f > 2) + (f > 4))) e++; if (f === 1 && genLevel(s, 1, 3, s, s % 2 > 0).spawns.reduce(c(f), 0) !== 1) e++; }
  console.log('sólo: počet příšer špatně', e); if (e) process.exit(1); }
if(bad)process.exitCode=1;
