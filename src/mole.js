// Zrádce: od čtyř hráčů. Vybírá ho hostitel a řekne to jen jemu. Po patře se hlasuje, kdo to byl.
export const GOALS = { slow: 'Zdrž výtah: nesmí odjet dřív než za 7 minut od začátku patra.', left: 'Zařiď, aby při odjezdu výtahu aspoň jeden další hráč zůstal dole nebo ležel na zemi.' }, SLOW = 420, MIN = 4, SABS = 3;
// kdo dostal víc než polovinu hlasů
export function tally(votes) { const n = {}; for (const v of votes) if (v) n[v] = (n[v] || 0) + 1; const top = Object.entries(n).sort((a, b) => b[1] - a[1])[0]; return top && top[1] > votes.length / 2 ? top[0] : null; }
export const done = (goal, time, others) => goal === 'slow' ? time >= SLOW : others.some(p => p.st !== 'ok' || !p.up);
export function makeMole({ G, net, msg, events, inLift, ui, on, esc, next, chance = () => Math.random() < .65 }) {
  const M = { goal: '', left: SABS, verdict: null }; let who = null, alive = [], used = 0, cd = 0, res = false, votes = new Map(), my = null, tm = 0, gone = false;
  const send = (id, m) => id === net.id ? M.apply(m) : net.send({ ...m, to: id });
  M.reset = () => { M.goal = ''; M.left = SABS; M.verdict = null; who = null; alive = []; used = cd = 0; res = gone = false; votes = new Map(); my = null; clearTimeout(tm); const ev = G.startEv; if (G.host && ev.mole) tm = setTimeout(() => { if (G.startEv !== ev || G.mode !== 'play') return; const c = [...G.players.values()].filter(p => p.st === 'ok'); if (c.length >= MIN && chance()) M.pick(c[Math.random() * c.length | 0].id); }, 1500); };
  M.pick = (id, goal) => { who = id; alive = [...G.players.values()].filter(p => p.st === 'ok' && p.id !== id).map(p => p.id); goal ||= Math.random() < .5 ? 'slow' : 'left'; M.wgoal = goal; send(id, { t: 'mole', k: 'you', goal }); };
  // hostitel těsně před odjezdem výtahu
  M.judge = () => { if (who) res = done(M.wgoal, G.time, alive.map(i => G.players.get(i)).filter(Boolean).map(p => ({ st: p.st, up: inLift(p) }))); };
  const finish = () => { if (!G.host || M.verdict || G.mode !== 'between') return; clearTimeout(tm); const acc = tally([...votes.values()]), nm = i => G.players.get(i)?.name || ''; net.all({ t: 'mole', k: 'verdict', who, name: who ? nm(who) : '', goal: M.wgoal || '', ok: res, acc, an: acc ? nm(acc) : '', gone }); };
  M.check = () => { if (G.host && G.mode === 'between' && G.startEv?.mole && !M.verdict && [...G.players.keys()].every(k => votes.has(k))) finish(); };
  M.left_ = (id, moved) => { votes.delete(id); if (who === id) { who = null; gone = true; } if (moved) { if (G.host && !gone) gone = 2; const ev = G.startEv, again = () => { if (G.startEv !== ev || M.verdict) return; if (M.goal) net.act({ a: 'mole', k: 'claim', goal: M.goal }); if (my !== null) net.act({ a: 'mole', k: 'vote', v: my }); }; again(); setTimeout(again, 3000); if (G.host && G.mode === 'between') M.open(); } M.check(); };
  M.act = (a, id) => {
    if (a.k === 'vote') { if (G.mode !== 'between' || M.verdict) return; votes.set(id, a.v && G.players.has(a.v) ? a.v : ''); M.check(); }
    if (a.k === 'claim' && !who && GOALS[a.goal]) { who = id; M.wgoal = a.goal; alive = [...G.players.values()].filter(p => p.st === 'ok' && p.id !== id).map(p => p.id); }
    if (a.k === 'sab' && id === who && G.mode === 'play' && !G.over && used < SABS && G.t > cd && G.players.get(id)?.st === 'ok') { if (['dark', 'phone', 'lock'].sort(() => Math.random() - .5).some(k => events.fire(k))) { used++; cd = G.t + 60; } send(id, { t: 'mole', k: 'sab', n: SABS - used, cd: Math.max(0, Math.ceil(cd - G.t)) }); }
  };
  M.sabotage = () => { if (!M.goal || G.me.st !== 'ok') return false; if (M.left < 1) msg('Žádná sabotáž už ti nezbývá.', 3); else if (M.cd > G.t) msg(`Další sabotáž za ${Math.ceil(M.cd - G.t)} s.`, 2.5); else net.act({ a: 'mole', k: 'sab' }); return true; };
  M.apply = e => {
    if (e.k === 'you' && GOALS[e.goal]) { M.goal = e.goal; const d = document.querySelector('#intro>div'); if (G.intro > 0 && d) { const p = document.createElement('p'); p.className = 'mole'; p.textContent = 'Jsi zrádce. ' + GOALS[e.goal] + ' Klávesou B můžeš třikrát něco pokazit. Nesmí na tebe přijít.'; d.append(p); } else msg('Jsi zrádce. ' + GOALS[e.goal], 8); }
    if (e.k === 'sab') { M.left = e.n | 0; M.cd = G.t + (+e.cd || 0); }
    if (e.k === 'verdict' && !M.verdict && G.mode === 'between') { M.verdict = e; const me = G.me, hit = e.who && e.acc === e.who; if (e.who === net.id) { if (hit) { M.caught = true; me.hp = 1; } else M.caught = false; M.picks = !hit && e.ok ? 2 : 1; } else { M.caught = false; M.picks = 1; if (hit) { me.flare++; me.bottle++; } } next(); }
  };
  M.text = () => { const v = M.verdict; if (!v) return ''; const a = v.acc ? `Obvinili jste hráče ${esc(v.an)}. ` : 'Na nikom jste se neshodli. ', me = v.who === net.id; if (!v.who) return `<p class="vd">${a}${v.gone === 2 ? 'Hostitel odešel, takže se neví, jestli mezi vámi zrádce byl.' : v.gone ? 'Zrádce mezitím odešel ze hry.' : 'Žádný zrádce mezi vámi nebyl.'}</p>`; return `<p class="vd">${a}Zrádce: <b>${esc(v.name)}</b>. ${esc(GOALS[v.goal] || '')} ${v.ok ? 'To se povedlo.' : 'To se nepovedlo.'} ${v.acc === v.who ? me ? 'Chytili tě: zbývá ti jeden život a vylepšení nedostaneš.' : 'Za odhalení má každý světlici a lahev navíc.' : me && v.ok ? 'Nepřišli na to, vyber si dvě vylepšení.' : ''}</p>`; };
  M.cast = v => { my = v; net.act({ a: 'mole', k: 'vote', v }); };
  M.open = () => { clearTimeout(tm); if (G.host) tm = setTimeout(finish, 45000); };
  M.screen = () => { M.open(); const P = [...G.players.values()].filter(p => !p.me); ui(`<div class="scr full"><h2>Kdo je zrádce?</h2><p class="lead">Možná jeden z vás dostal tajný úkol zdržet výtah nebo tu někoho nechat. A možná nikdo. Obviněn je ten, koho označí víc než polovina. Na hlasování máte 45 sekund.</p><div class="grid">${P.map((p, i) => `<button class="card" id="v${i}"><b>${esc(p.name)}</b></button>`).join('')}<button class="card" id="vn"><b>Nikdo</b></button></div><div class="small" id="wt"></div></div>`); const go = (id, v) => on(id, () => { document.querySelectorAll('#ui .card').forEach(b => b.disabled = true); document.querySelector('#' + id).classList.add('sel'); document.querySelector('#wt').textContent = 'Čeká se na hlasy ostatních…'; M.cast(v); }); P.forEach((p, i) => go('v' + i, p.id)); go('vn', ''); };
  M.hud = () => !M.goal ? '' : `<span class="small mole">Jsi zrádce. ${M.goal === 'slow' ? G.time < SLOW ? `Zdrž výtah ještě ${Math.ceil((SLOW - G.time) / 60)} min.` : 'Čas splněn, výtah už může jet.' : 'Někdo další musí zůstat dole.'} B sabotáž (${M.left})</span>`;
  return M;
}
