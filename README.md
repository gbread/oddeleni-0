# Oddělení 0
Kooperativní hororová hra v prohlížeči (pro jednoho i libovolně velkou partu). Hratelná verze je ve složce `docs/` (GitHub Pages: větev `main`, složka `/docs`).

- Zdrojový kód: `src/`, sestavení: `npm install && npm run build`, testy: `npm test`
- Hráči se spojují napřímo přes WebRTC. Veřejný broker PeerJS se použije jen k nalezení místnosti podle kódu.
- Úryvky hlasu, které příšery napodobují, zůstávají jen v paměti prohlížečů spoluhráčů a po odchodu z místnosti zmizí.

## Společné statistiky v menu
Ukládají se do Firebase Realtime Database (bezplatný tarif Spark). Posílají se jen počty (spuštění, patra, chycení…), žádná jména, hlasy ani chat. Adresa je v `DB` v `src/stats.js`; když je prázdná, nic se neposílá a v menu se nic nezobrazí. Vlastní databázi založíš takhle:

1. Na https://console.firebase.google.com založ projekt (Google Analytics nejsou potřeba, kartu nezadávej).
2. Build → Realtime Database → Create Database, umístění `europe-west1`, režim „locked“.
3. Na záložce Rules nahraď obsah souborem `firebase/database.rules.json` a dej Publish.
4. Adresu databáze (`https://….firebasedatabase.app`) vlož do `DB` v `src/stats.js` a hru znovu sestav.

Pravidla dovolí statistiky jen číst a počítadla jen po malých kouscích zvyšovat. Nejde je snížit, smazat ani zapsat nic jiného. Adresa je veřejná, takže je ale někdo může schválně nafukovat.
