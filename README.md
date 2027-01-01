# Department 0
A co-op horror game for the browser, for one player or a group of any size. The playable build is in `docs/` (GitHub Pages: branch `main`, folder `/docs`).

- Source code: `src/`, build: `npm install && npm run build`, tests: `npm test`
- Players connect directly to each other over WebRTC. The public PeerJS broker is only used to find a room by its code.
- The voice snippets that monsters imitate stay in the memory of your teammates' browsers and disappear when you leave the room.

## Shared statistics in the menu
They are stored in Firebase Realtime Database (the free Spark plan). Only counts are sent (games started, floors, catches…), never names, voices or chat. The address is in `DB` in `src/stats.js`; if it is empty, nothing is sent and nothing is shown in the menu. To use your own database:

1. Create a project at https://console.firebase.google.com (you don't need Google Analytics, don't enter a card).
2. Build → Realtime Database → Create Database, location `europe-west1`, "locked" mode.
3. On the Rules tab, replace the contents with `firebase/database.rules.json` and press Publish.
4. Put the database address (`https://….firebasedatabase.app`) into `DB` in `src/stats.js` and build the game again.

The rules only allow reading the statistics and raising the counters in small steps. They can't be lowered or deleted, and nothing else can be written. The address is public, so someone could still inflate the numbers on purpose.
