// Okénko chatu. V hlavním menu píšou všichni všem, v místnosti jen její hráči, ve hře jen ti, kdo by se navzájem slyšeli.
import { hub } from './hub.js'; import { tidy, limiter, LEN } from './text.js';
export function makeChat({ G, net, SAVE, save, range, ear, audio, clearKeys, rename }) {
  const $ = s => document.querySelector(s), box = $('#chat'), logE = $('#chl'), inp = $('#chi'), top = $('#chh'), note = $('#chn'), ask = $('#cha'), C = { room: [], on: false }, hidden = new Set(); let where = '', lim = limiter(), rn = '', rt = 0;
  const say = (t, s = 3) => { rn = t; clearTimeout(rt); if (t) rt = setTimeout(() => { rn = ''; draw(); }, s * 1000); draw(); };
  function row(m) { const d = document.createElement('div'), b = document.createElement('b'); d.className = 'cm'; b.textContent = m.n; if (m.me) b.className = 'me'; d.append(b, ' ' + m.x); if (where === 'menu' && !m.me) { b.title = 'Hide this player’s messages'; b.onclick = () => { hidden.add(m.i); draw(); }; } if (where === 'play') { const left = 12000 - (performance.now() - m.t); if (left < 0) d.classList.add('old'); else setTimeout(() => d.classList.add('old'), left); } return d; }
  const name = () => where === 'menu' && $('#nm') ? tidy($('#nm').value, 14) : tidy(SAVE.name, 14);
  function draw() {
    const menu = where === 'menu', off = menu && !hub.on; box.className = (where || 'hide') + (C.on ? ' typing' : ''); document.body.classList.toggle('room', where === 'room'); if (!where) return;
    top.textContent = menu ? 'Chat for everyone' + (hub.state === 'on' ? ` · ${hub.count} online` : '') : where === 'room' ? 'Room chat' : 'Nearby chat'; ask.classList.toggle('hide', !off); $('#chx').classList.toggle('hide', !menu || off); logE.classList.toggle('hide', off); inp.classList.toggle('hide', off || where === 'play' && !C.on);
    $('#chf').textContent = hub.state === 'full' ? 'The chat is full right now, try again later.' : ''; note.textContent = rn || (menu && hub.on && hub.state !== 'on' ? 'Connecting to the chat…' : menu && hub.state === 'on' && !hub.log.length ? 'Nobody has written anything yet.' : '');
    { const no = !name(); inp.placeholder = no ? 'Enter your name first' : 'Write a message'; inp.maxLength = no ? 14 : LEN; box.classList.toggle('noname', no); }
    const a = menu ? hub.log.filter(m => !hidden.has(m.i)).map(m => ({ ...m, me: m.i === hub.me })) : C.room; const end = logE.scrollHeight - logE.scrollTop - logE.clientHeight < 40 || where === 'play'; logE.replaceChildren(...a.slice(where === 'play' ? -7 : -40).map(row)); if (end) logE.scrollTop = 1e6;
  }
  hub.change = () => { if (where === 'menu') draw(); };
  const want = () => G.mode === 'menu' ? 'menu' : G.solo ? '' : G.mode === 'play' ? 'play' : ['lobby', 'between', 'over'].includes(G.mode) ? 'room' : '';
  // hlídá, ve které části hry jsme
  C.watch = () => { const w = want(); if (w === where) return; const from = where; where = w; C.on = false; inp.blur(); inp.value = ''; if (w === 'menu') { C.room = []; if (SAVE.chat) hub.open(); } else if (from === 'menu') { C.room = []; hub.close(); } rn = ''; draw(); };
  C.open = () => { if (where !== 'play') return; C.on = true; clearKeys(); draw(); inp.focus(); }; C.shut = () => { if (!C.on) return; C.on = false; inp.value = ''; inp.blur(); draw(); };
  // ve hře zprávu uvidí jen ten, kdo by odesílatele i slyšel; mrtví si píšou jen mezi sebou
  const hears = p => { if (G.mode !== 'play') return true; const me = G.me; if (!me) return false; if (p.st === 'dead') return me.st === 'dead'; const e = me.st === 'dead' ? ear() : me; return Math.hypot(p.x - e.x, p.z - e.z) <= range; };
  C.apply = (e, p) => { const x = tidy(e.x, LEN); if (!p || !x) return; if (!p.me && !(p.lim ||= limiter())(performance.now())) return; if (!p.me && !hears(p)) return; C.room.push({ n: p.name, x, me: p.me, t: performance.now() }); if (C.room.length > 40) C.room.shift(); if (!p.me) audio.play('click', null, 1.2); draw(); };
  const submit = () => { const x = tidy(inp.value, LEN); if (!name()) { if (x) { SAVE.name = tidy(x, 14); save(); if ($('#nm')) $('#nm').value = SAVE.name; rename(SAVE.name); inp.value = ''; say('You can now chat as ' + SAVE.name + '.'); } return; } if (where === 'menu') { if (x) { const er = hub.say(name(), x); if (er) return say(er); } inp.value = ''; return; } if (x) { if (!lim(performance.now())) return say('You’re typing too fast, wait a moment.'); net.all({ t: 'chat', x }); } inp.value = ''; C.shut(); };
  document.addEventListener('input', e => { if (e.target.id === 'nm') draw(); }); inp.addEventListener('keydown', e => { e.stopPropagation(); if (e.isComposing) return; if (e.code === 'Tab') e.preventDefault(); if (e.key === 'Enter') { e.preventDefault(); submit(); } if (e.key === 'Escape') { inp.blur(); C.shut(); } }); inp.addEventListener('blur', () => C.shut());
  $('#cho').onclick = () => { audio.init(); SAVE.chat = 1; save(); hub.open(); draw(); inp.focus(); }; $('#chx').onclick = () => { SAVE.chat = 0; save(); hub.close(); draw(); };
  C.tick = () => hub.tick(); return C;
}
