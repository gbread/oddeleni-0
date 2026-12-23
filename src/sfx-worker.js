import { BANK, room, tone, done } from './sfx.js';
// nejdřív to, co je slyšet hned
const send = (k, a) => postMessage({ k, a }, a.map(x => x.buffer)); send('room', room()); send('tone', tone());
const first = ['step', 'click', 'doorO', 'doorC', 'doorOM', 'doorCM', 'mPad', 'mPiano', 'ding', 'inhS', 'exhS', 'inhH', 'exhH', 'scare', 'guestSee', 'ratSqueak', 'scurry']; for (const k of [...first, ...Object.keys(BANK).filter(k => !first.includes(k))]) { const [n, f] = BANK[k]; send(k, Array.from({ length: n }, () => done(f()))); } postMessage({ end: 1 });
