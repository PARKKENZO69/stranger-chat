# 🚀 Live Host Korar Niyom — PC Off Thakleo Cholbe

**Shohoj kotha:** GitHub sudhu code rakhar jayga (box er moto). Live server chalate
lagbe ekta free hosting — **Render**. Duita miliye:

```
GitHub (code thakbe)  +  Render (24 ghonta live server)  =  PC off, tao website cholbe ✅
```

GitHub Pages e sudhu website dekha jay, real chat server chole na — tai Render-i asol upay.

---

## Step 1: GitHub e account + repo banan (5 minute, ekbar)

1. https://github.com e giye free account khulun (agei thakle login korun).
2. Uporer **+** button → **New repository** chap din.
3. Nam din: `stranger-chat` → **Public** select korun → **Create repository**.
4. Porer page e **"uploading an existing file"** link e chap din.
5. `Strangers Chat` folder theke file gulo drag kore bosiye din:
   `index.html`, `server.js`, `package.json`, `render.yaml`, `.gitignore`, `README.md`
6. **Commit changes** button chap din. Ses! Code ekhon GitHub e.

> ⚠️ `node_modules` folder upload korben na — lagbe na, Render nije install korbe.

## Step 2: Render e live korun (5 minute, ekbar)

1. https://render.com e giye **Get Started** → **Continue with GitHub** diye login korun.
2. Dashboard → **New +** → **Web Service** chap din.
3. Tomar `stranger-chat` repo select korun → **Connect**.
4. Render `render.yaml` file dekhe nijei set kore nibe:
   - Build Command: `npm install`
   - Start Command: `npm start`
   Kichu change korte hobe na, sudhu **Create Web Service** chap din.
5. Ektu opekkha korun (2-3 minute) — status **Live** hole upore dekhabe:
   **https://stranger-chat.onrender.com** ← eitai tomar live website er link! 🎉

## Step 3: Test korun

1. Phone e ar computer e (ba duita tab e) oi onrender link khulun.
2. **Chat Shuru Korun** → 18+ confirm → **Start**.
3. Upor e **🟢 REAL users (server connected)** dekhle bujhben real mode ache.
4. Duijon theke Start dile match hoye kotha hobe — PC off thakleo!

## Ja ja janben

- **Free plan er niyom:** 15 minute keu na khulle Render server ghumay (sleep).
  Porer jon khulle 30-50 second late kore jage — eta savabik, ekbar jagle abar fast.
  Taka diye ($7/mo) plan nile ar ghumay na.
- **Code change:** pore kichu change korle GitHub e file upload/edit korlei Render
  nijei notun version live kore dibe (auto-deploy).
- **Custom domain:** chaile pore namzar kine Render e bosano jay — ekhon dorkar nai.
- **GitHub Pages chai?** Optional. Chaile GitHub repo → Settings → Pages → Branch: main
  dile `tomarname.github.io/stranger-chat` hobe. Kintu tokhon server er link bosate hobe:
  `index.html` er upore `DEPLOYED_BACKEND_URL` te tomar Render link
  (`https://stranger-chat.onrender.com`) bosiye abar upload korte hobe.
  **Sohoj upay: sudhu Render link tai bebohar korun** — ek link ei sob.

## Problem hole?

- Site khule kintu match hocche na → onno ek tab/phone thekeo Start din (online manush lagbe).
- 🟡 DEMO dekhacche → mane server connect hoy nai. `index.html` double-click na kore
  Render link (https://...) khulun.
- Render e **Build failed** → **Logs** dekhe amake screenshot/pathiye bolun, thik korbo.
