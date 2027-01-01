// Role hráčů, odemykané odměny a příběh ve spisech.
export const ROLES = [
  { k: 'medic', n: 'Medic', d: 'Revives the wounded twice as fast and takes a medkit to every floor.' },
  { k: 'tech', n: 'Technician', d: 'Finishes objectives a third faster and with half the noise.' },
  { k: 'carry', n: 'Porter', d: 'Carries heavy things alone. Takes an extra battery and bottle to every floor.' },
  { k: 'scout', n: 'Scout', d: 'Has footsteps a third quieter and tires more slowly when running.' }];
export const TORCHES = [
  { n: 'Standard issue', c: [1, .93, .8] },
  { n: 'Surgical (cold white)', c: [.8, .92, 1], need: ['maxF', 2] },
  { n: 'Kerosene (amber)', c: [1, .72, .38], need: ['notes', 6] },
  { n: 'Disinfection (violet)', c: [.78, .58, 1], need: ['wins', 1] },
  { n: 'Emergency (red)', c: [1, .34, .24], need: ['wins', 3] },
  { n: 'Moss (green)', c: [.5, 1, .55], need: ['weeks', 1] },
  { n: 'Will-o’-the-wisp (turquoise)', c: [.35, .95, 1], need: ['achs', 4] }];
export const LOOKS = [
  { n: 'By player order' },
  { n: 'Patient', c: '#8d948c', need: ['maxF', 3] },
  { n: 'Janitor', c: '#5c5a1c', need: ['notes', 10] },
  { n: 'Chief physician', c: '#b5b0a0', need: ['wins', 1] },
  { n: 'Ash', c: '#141416', need: ['notes', 20] },
  { n: 'Blood', c: '#7a1410', need: ['wins', 2] },
  { n: 'Night shift', c: '#1c2f5c', need: ['weeks', 3] },
  { n: 'Collector’s coat', c: '#5b3d12', need: ['achs', 7] }];
const NAME = { wins: ['escape', 'escapes'], notes: ['file', 'files'], weeks: ['weekly night', 'weekly nights'], achs: ['achievement', 'achievements'] };
export const open = (q, S) => !q.need || S[q.need[0]] >= q.need[1];
export const needTxt = ([k, n], S) => k === 'maxF' ? `reach floor −${n}` : `${S[k] || 0} of ${n} ${NAME[k][n === 1 ? 0 : 1]}`;
export const unlocked = S => [...TORCHES.map(q => ['Flashlight', q]), ...LOOKS.map(q => ['Clothing', q])].filter(a => a[1].need && open(a[1], S)).map(a => a[0] + ': ' + a[1].n);
export const NOTES = [
  'Day 1. The patients of Department 0 don’t sleep. They say they’re waiting for us to turn off the lights.', 'The chief physician had the windows bricked up. “They got used to the light too quickly.”', 'We took the Listener’s eyes. Ever since, it hears even the things I only think.', 'Nurse Elizabeth stood by my bed this morning. The porcelain on her hands was warm.', 'Something is scratching in the ceiling. The maintenance man climbed in on Tuesday. It’s still scratching.', 'Don’t shine at the moths. Don’t shine at the moths. DON’T SHINE.', 'Orderly Gruber has no hiring date in his records. No date of death either.', 'The elevator only goes down. It goes up from the fifth floor and nowhere else. Who designed this?', 'I counted the doors. Twice. There are three more today than yesterday.', 'The corridors rearrange themselves overnight. Always draw a new map.', 'The candles aren’t for the gods. The candles are there so you can see who’s standing behind you.', 'If you’re reading this, you’re a new patient. Welcome to Department 0.',
  'Day 40. The chief physician writes that the sleep therapy works. None of the patients wake up anymore. They only get up.', 'The hospice came first. We discovered the factory beneath it. Nobody built it.', 'They brought the baby in at night. It wasn’t on the list. By morning it was wearing the night nurse’s coat.', 'The phone in the office isn’t plugged in. It still rings every Thursday. It speaks in my voice.', 'Elizabeth asked for the porcelain herself. She didn’t want her age to show. Nothing shows on her now.', 'Visiting hours have been cancelled. The Visitor doesn’t know.', 'The chief physician went down to level five. He told us to hold the elevator for him. That was six years ago.', 'They repeat our voices. Only words at first. Now they say what we would have said tomorrow.', 'I found my own file. The date of admission is right. The date of discharge is blacked out.', 'Everyone sees the codes on the doors differently. The department wants us to talk. It listens to learn who is who.', 'There is nothing on level five. Just an elevator going up and a mirror. Whoever left is still in the mirror.', 'The chief physician’s last entry: “Department 0 is not beneath the hospital. The hospital is on top of it, so it can’t get out.”'];
export const ENDS = ['Dawn is breaking outside. The visitors’ book lies open at the front desk. Your name is in it, going back six years.', 'Dawn is breaking outside. The ambulance at the gate has its engine running. The driver has porcelain hands.', 'Dawn is breaking outside. The phone at the front desk is ringing. You already know whose voice it will be.', 'Dawn is breaking outside. You count the hospital’s windows. There are three more than yesterday.', 'Dawn is breaking outside. You look back and the building is gone. Only the elevator shaft remains, and a flashlight shining out of it.'];
// Obtížnosti: k = rychlost příšer, hp = životy v malé partě, bat = spotřeba baterky, sc = násobek bodů
export const DIFFS = [
  { n: 'Disco', k: .8, hp: 5, bat: .7, sc: .5, dance: true, d: 'Five lives. As soon as you see a monster, it starts dancing. Once it’s done dancing, it comes for you.' },
  { n: 'Easy', k: .88, hp: 4, bat: .85, sc: .8, d: 'Four lives and slower monsters.' },
  { n: 'Normal', k: 1, hp: 3, bat: 1, sc: 1, d: 'Three lives.' },
  { n: 'Hard', k: 1.1, hp: 2, bat: 1.25, sc: 1.4, d: 'Two lives that don’t come back between floors. Monsters are faster and the battery runs out sooner.' },
  { n: 'Real life', k: 1.12, hp: 1, bat: 1.25, sc: 2, real: true, d: 'Everyone has a single life. You have no map, nobody can be revived, and whoever dies stays dead until the end of the game.' }];
// čím víc hráčů, tím méně životů
export const hearts = (diff, n) => DIFFS[diff].real ? 1 : Math.max(1, DIFFS[diff].hp - (n > 4) - (n > 8));
// Týdenní pravidla: každé pondělí jiné, stejné pro všechny
export const RULES = [
  { k: 'candle', n: 'Candles only', d: 'You carry candles instead of flashlights. They light everything around you, but only for a few steps.' },
  { k: 'mute', n: 'Silenced monsters', d: 'The monsters make no sound, but they’re a little slower.' },
  { k: 'twins', n: 'Twins', d: 'All dangerous monsters on a floor are of the same kind.' },
  { k: 'dark', n: 'No power', d: 'Only the elevator and one lamp near it are lit.' },
  { k: 'loud', n: 'Creaking floor', d: 'Every step can be heard from much farther away.' },
  { k: 'fog', n: 'Fog', d: 'Every floor except the sewer is filled with thick fog.' }];
export const weekNo = (now = Date.now()) => Math.floor((now - 345600000) / 604800000); // 5. 1. 1970 bylo pondělí
export const weekly = now => RULES[((weekNo(now) % RULES.length) + RULES.length) % RULES.length];
// Prokletí: nevýhoda na další patro výměnou za vylepšení navíc
export const CURSES = [
  { k: 'dim', n: 'Weak cells', d: 'The flashlight drains twice as fast.' },
  { k: 'loud', n: 'Hobnailed boots', d: 'Your footsteps are half again as loud.' },
  { k: 'frail', n: 'Open wound', d: 'You start with one fewer life.' },
  { k: 'beast', n: 'New patient', d: 'There will be one more monster on the floor, for everyone.' }];
export const ACH = [
  { k: 'dark', n: 'In the dark', d: 'Survive a floor almost without a flashlight (12 seconds of light at most, from the second floor down).' },
  { k: 'walk', n: 'No rush', d: 'Survive a floor without running even once (from the second floor down).' },
  { k: 'fast', n: 'Night express', d: 'Survive a floor within four minutes (from the second floor down).' },
  { k: 'curse', n: 'Cursed', d: 'Survive a floor with a curse.' },
  { k: 'secret', n: 'What’s behind the wall', d: 'Break into the secret room.' },
  { k: 'loot', n: 'Give it back', d: 'Take your things from the Collector’s nest.' },
  { k: 'mirror', n: 'Seven years of bad luck', d: 'Break the Mirror.' },
  { k: 'rescue', n: 'Rescuer', d: 'Revive three wounded players in one game.' },
  { k: 'mole', n: 'Investigator', d: 'Expose the traitor twice in a row.' },
  { k: 'clean', n: 'Untouched', d: 'Ride up without anything ever catching you.' },
  { k: 'case', n: 'Case closed', d: 'Guess what happened to the patient after the game.' },
  { k: 'real', n: 'Real living', d: 'Ride up on the Real life difficulty.' }];
