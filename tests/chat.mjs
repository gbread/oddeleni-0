// Čištění a omezení zpráv v chatu: node tests/chat.mjs
import { tidy, limiter } from '../src/text.js'; let bad = 0; const T = (n, ok) => { console.log(ok ? 'OK   ' : 'CHYBA', n); if (!ok) bad++; };
T('řídicí znaky', tidy('a\u0000\n\u202Eb  c', 50) === 'a b c'); T('délka', tidy('x'.repeat(999), 200).length === 200); T('prázdné', tidy(null, 9) === '' && tidy(' \u200b ', 9) === ''); T('čeština zůstane', tidy('Žluťoučký kůň', 50) === 'Žluťoučký kůň');
const l = limiter(); T('pět zpráv projde, šestá ne', [0, 1, 2, 3, 4].every(l) && !l(5) && l(9000)); process.exit(bad ? 1 : 0);
