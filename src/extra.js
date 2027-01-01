// Role hráčů, odemykané odměny a příběh ve spisech.
export const ROLES = [
  { k: 'medic', n: 'Zdravotník', d: 'Zvedá raněné dvakrát rychleji a na každé patro si bere lékárničku.' },
  { k: 'tech', n: 'Technik', d: 'Úkoly plní o třetinu rychleji a s polovičním hlukem.' },
  { k: 'carry', n: 'Nosič', d: 'Těžké věci unese sám. Na každé patro si bere baterii a lahev navíc.' },
  { k: 'scout', n: 'Zvěd', d: 'Má o třetinu tišší kroky a při běhu se pomaleji unaví.' }];
export const TORCHES = [
  { n: 'Služební', c: [1, .93, .8] },
  { n: 'Chirurgická (studená bílá)', c: [.8, .92, 1], need: ['maxF', 2] },
  { n: 'Petrolejová (jantarová)', c: [1, .72, .38], need: ['notes', 6] },
  { n: 'Dezinfekční (fialová)', c: [.78, .58, 1], need: ['wins', 1] },
  { n: 'Nouzová (červená)', c: [1, .34, .24], need: ['wins', 3] },
  { n: 'Mechová (zelená)', c: [.5, 1, .55], need: ['weeks', 1] },
  { n: 'Bludička (tyrkysová)', c: [.35, .95, 1], need: ['achs', 4] }];
export const LOOKS = [
  { n: 'Podle pořadí' },
  { n: 'Pacient', c: '#8d948c', need: ['maxF', 3] },
  { n: 'Uklízeč', c: '#5c5a1c', need: ['notes', 10] },
  { n: 'Primář', c: '#b5b0a0', need: ['wins', 1] },
  { n: 'Popel', c: '#141416', need: ['notes', 20] },
  { n: 'Krev', c: '#7a1410', need: ['wins', 2] },
  { n: 'Noční směna', c: '#1c2f5c', need: ['weeks', 3] },
  { n: 'Sběratelský plášť', c: '#5b3d12', need: ['achs', 7] }];
const NAME = { wins: ['útěk', 'útěky', 'útěků'], notes: ['spis', 'spisy', 'spisů'], weeks: ['týdenní noc', 'týdenní noci', 'týdenních nocí'], achs: ['úspěch', 'úspěchy', 'úspěchů'] };
export const open = (q, S) => !q.need || S[q.need[0]] >= q.need[1];
export const needTxt = ([k, n], S) => k === 'maxF' ? `dostaň se do patra −${n}` : `${S[k] || 0} z ${n} ${NAME[k][n === 1 ? 0 : n < 5 ? 1 : 2]}`;
export const unlocked = S => [...TORCHES.map(q => ['Baterka', q]), ...LOOKS.map(q => ['Oblečení', q])].filter(a => a[1].need && open(a[1], S)).map(a => a[0] + ': ' + a[1].n);
export const NOTES = [
  'Den 1. Pacienti z nultého oddělení nespí. Prý čekají, až zhasneme.', 'Primář nechal zazdít okna. „Na světlo si zvykli moc rychle.“', 'Naslouchačovi jsme vzali oči. Od té doby slyší i to, co si jen myslím.', 'Sestra Alžběta stála ráno u mé postele. Porcelán na jejích rukou byl teplý.', 'Ve stropě něco škrábe. Údržbář tam vlezl v úterý. Škrábe to dál.', 'Nesviťte na můry. Nesviťte na můry. NESVIŤTE.', 'Sanitář Hrubý nemá v dokumentaci datum nástupu. Ani datum úmrtí.', 'Výtah jezdí jen dolů. Nahoru jede teprve z pátého patra. Kdo to navrhl?', 'Počítal jsem dveře. Dvakrát. Dnes je jich o tři víc než včera.', 'Chodby se přes noc přeskládávají. Mapu kreslete vždycky znovu.', 'Svíčky nejsou pro bohy. Svíčky jsou, aby se vidělo, kdo stojí za vámi.', 'Pokud tohle čtete, jste nový pacient. Vítejte na oddělení 0.',
  'Den 40. Primář píše, že léčba spánkem funguje. Nikdo z pacientů už se neprobouzí. Jen vstávají.', 'Hospic byl první. Továrnu jsme objevili pod ním. Nikdo ji nepostavil.', 'Miminko přinesli v noci. Nebylo na seznamu. Ráno mělo na sobě plášť noční sestry.', 'Telefon v kanceláři není zapojený. Přesto volá každý čtvrtek. Mluví mým hlasem.', 'Alžběta si o porcelán řekla sama. Chtěla, aby na ní nebylo vidět stáří. Není na ní vidět nic.', 'Návštěvní hodiny jsou zrušené. Návštěva o tom neví.', 'Primář sestoupil do páté úrovně. Řekl, ať na něj čekáme s výtahem. To bylo před šesti lety.', 'Opakují naše hlasy. Zpočátku jen slova. Teď už i to, co bychom řekli zítra.', 'Našel jsem svou vlastní složku. Datum přijetí souhlasí. Datum propuštění je začerněné.', 'Kódy na dveřích vidí každý jinak. Oddělení chce, abychom spolu mluvili. Poslouchá, kdo je kdo.', 'V páté úrovni nic není. Jen výtah nahoru a zrcadlo. V zrcadle zůstal ten, kdo odjel.', 'Poslední záznam primáře: „Nulté oddělení není pod nemocnicí. Nemocnice je nad ním, aby se nedostalo ven.“'];
export const ENDS = ['Venku svítá. Na vrátnici leží kniha návštěv. Tvoje jméno je v ní zapsané šest let nazpátek.', 'Venku svítá. Sanitka u brány má nastartováno. Řidič má porcelánové ruce.', 'Venku svítá. Telefon ve vrátnici zvoní. Už víš, čí hlas se ozve.', 'Venku svítá. Počítáš okna nemocnice. Je jich o tři víc než včera.', 'Venku svítá. Ohlédneš se a budova tam není. Jen výtahová šachta a z ní světlo baterky.'];
// Obtížnosti: k = rychlost příšer, hp = životy v malé partě, bat = spotřeba baterky, sc = násobek bodů
export const DIFFS = [
  { n: 'Diskotéka', k: .8, hp: 5, bat: .7, sc: .5, dance: true, d: 'Pět životů. Jakmile příšeru uvidíš, začne tancovat. Až dotancuje, jde po tobě.' },
  { n: 'Lehká', k: .88, hp: 4, bat: .85, sc: .8, d: 'Čtyři životy a pomalejší příšery.' },
  { n: 'Normální', k: 1, hp: 3, bat: 1, sc: 1, d: 'Tři životy.' },
  { n: 'Těžká', k: 1.1, hp: 2, bat: 1.25, sc: 1.4, d: 'Dva životy, po patře se nedoplňují. Příšery jsou rychlejší a baterka vydrží kratší dobu.' },
  { n: 'Real life', k: 1.12, hp: 1, bat: 1.25, sc: 2, real: true, d: 'Každý má jediný život. Nemáš mapu, nikoho nejde zvednout a kdo zemře, je mrtvý do konce hry.' }];
// čím víc hráčů, tím méně životů
export const hearts = (diff, n) => DIFFS[diff].real ? 1 : Math.max(1, DIFFS[diff].hp - (n > 4) - (n > 8));
// Týdenní pravidla: každé pondělí jiné, stejné pro všechny
export const RULES = [
  { k: 'candle', n: 'Jen svíčky', d: 'Místo baterek máte svíčky. Svítí všude kolem, ale jen pár kroků.' },
  { k: 'mute', n: 'Ztichlé příšery', d: 'Příšery nejsou slyšet, jsou ale o něco pomalejší.' },
  { k: 'twins', n: 'Dvojčata', d: 'Všechny nebezpečné příšery na patře jsou stejného druhu.' },
  { k: 'dark', n: 'Bez proudu', d: 'Svítí jen výtah a jediná lampa před ním.' },
  { k: 'loud', n: 'Vrzající podlaha', d: 'Každý krok je slyšet mnohem dál.' },
  { k: 'fog', n: 'Mlha', d: 'Na všech patrech kromě stoky je hustá mlha.' }];
export const weekNo = (now = Date.now()) => Math.floor((now - 345600000) / 604800000); // 5. 1. 1970 bylo pondělí
export const weekly = now => RULES[((weekNo(now) % RULES.length) + RULES.length) % RULES.length];
// Prokletí: nevýhoda na další patro výměnou za vylepšení navíc
export const CURSES = [
  { k: 'dim', n: 'Slabé články', d: 'Baterka se vybíjí dvakrát rychleji.' },
  { k: 'loud', n: 'Okované boty', d: 'Tvoje kroky jsou o polovinu hlasitější.' },
  { k: 'frail', n: 'Otevřená rána', d: 'Začneš o jeden život níž.' },
  { k: 'beast', n: 'Nový pacient', d: 'Na patře bude o jednu příšeru víc, a to pro všechny.' }];
export const ACH = [
  { k: 'dark', n: 'Potmě', d: 'Přežij patro skoro bez baterky (nejvýš 12 sekund svícení, od druhého patra).' },
  { k: 'walk', n: 'Beze spěchu', d: 'Přežij patro a ani jednou se nerozběhni (od druhého patra).' },
  { k: 'fast', n: 'Noční expres', d: 'Přežij patro do čtyř minut (od druhého patra).' },
  { k: 'curse', n: 'Prokletý', d: 'Přežij patro s prokletím.' },
  { k: 'secret', n: 'Co je za zdí', d: 'Prolom se do tajné místnosti.' },
  { k: 'loot', n: 'Zpátky, co je moje', d: 'Vezmi si věci z hnízda Sběratele.' },
  { k: 'mirror', n: 'Sedm let smůly', d: 'Rozbij Zrcadlo.' },
  { k: 'rescue', n: 'Záchranář', d: 'Zvedni v jedné hře tři raněné.' },
  { k: 'mole', n: 'Vyšetřovatel', d: 'Odhal zrádce dvakrát po sobě.' },
  { k: 'clean', n: 'Nedotčený', d: 'Vyjeď nahoru, aniž tě cokoli chytí.' },
  { k: 'case', n: 'Případ uzavřen', d: 'Uhodni po hře, co se stalo s pacientem.' },
  { k: 'real', n: 'Skutečný život', d: 'Vyjeď nahoru v obtížnosti Real life.' }];
