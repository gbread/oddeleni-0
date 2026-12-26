# Oddělení 0
Kooperativní hororová hra v prohlížeči (pro jednoho i libovolně velkou partu). Hratelná verze je ve složce `docs/` (GitHub Pages: větev `main`, složka `/docs`).

- Zdrojový kód: `src/`, sestavení: `npm install && npm run build`, testy: `npm test`
- Hráči se spojují napřímo přes WebRTC. Veřejný broker PeerJS se použije jen k nalezení místnosti podle kódu.
- Úryvky hlasu, které příšery napodobují, zůstávají jen v paměti prohlížečů spoluhráčů a po odchodu z místnosti zmizí.
