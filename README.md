# Stranger Chat — Anonymous Random Chat Website

**Stranger Chat** nijer ekta anonymous random chat website (same category: strangers chat).
Account lagbe na, sudhu **Start** chaplei random aporichito manush er sathe chat.
Onno kono site er lekha/logo copy kora hoy ni — nam, rang ar lekha sob nijer banano.

## ⭐ REAL user der sathe chat (main niyom)

> **Gurottopurno:** `index.html` double-click kore khulle **DEMO mode** (fake bot) cholbe.
> **Real manush** pai te chaile server chalate hobe — tokhon website nijei real mode e jabe,
> upore **🟢 REAL users (server connected)** dekhabe, ar demo bot bondho hoye jabe.

1. Computer e **Node.js** install korun (nodejs.org theke) — ekbar install korlei hobe.
2. Ei `Strangers Chat` folder e Win+R → `cmd` likhe Enter din, tarpor likhun:
   ```
   npm install
   node server.js
   ```
   (Prothom bar `npm install` e 1-2 minute lagte pare. Tarpor sudhu `node server.js`.)
3. Browser e khulun: **http://localhost:3000**  ←  `index.html` double-click korben na!
4. **"Chat Shuru Korun"** → 18+ confirm → **Start**. Uporer badge e 🟢 REAL dekhle bujhben real mode e achen.
5. Test korte chaile: ek-i computer e duita browser/tab e http://localhost:3000 khule duijon theke Start din — duijon **real client** match hoye jabe. Telefn diye test korte chaile ek-i WiFi te `http://<computer-er-IP>:3000` khulun.
6. **Next** = notun manush, **Stop** = chat sesh, **Report** = kharap hole report.
7. Camera on korle real video call hobe (WebRTC) — duijoner camera lagbe.

> Phone number, link, email likhle auto hide hoye jabe (website ar server — duita dik thekei) — nirapottar jonno.

## Online hosting e dite chaile

Sob manush ke internet theke connect korte chaile free hosting e upload korun:
Render / Railway / VPS — `server.js` + `package.json` + `index.html` upload kore
start command din: `npm start`. Tarpor oi link ei sobai real chat korte parbe.

Server ta kore ki:
- Duijon online manush ke random match kore (interest mile emon age pai)
- Message sudhu duijoner moddhe relay kore, **save kore na**
- Next / Stop / Report handle kore
- Video call er jonno WebRTC signaling pass kore

## File gulo

| File | Kaj |
|---|---|
| `index.html` | Puro website (ek file ei sob) — khullei cholbe |
| `server.js` | Real matchmaking server (Socket.io) |
| `package.json` | Server er jonno dorkari package list |

## Lekha / chobi change korte chaile

`index.html` Notepad ba VS Code diye khule lekha gulo change korte parben.
Header e `<title>` te site er naam ache. Rang change korte chaile upore
`:root` er moddhe `--green`, `--amber` eigulo change korun.
