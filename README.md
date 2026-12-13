# Reel Scripts

Web pro FiveM skripty Reel Scripts. Čisté HTML/CSS/JS, žádný build — stačí GitHub Pages.

## Nastavení

V `script.js` přepiš na prvním řádku:

```js
const GITHUB_USER = "tvoje-github-jmeno";
```

Web pak sám načte tvoje veřejné repozitáře (forky a archivované přeskočí).
Framework na kartě určíš přidáním **topic** k repozitáři na GitHubu: `esx`, `qbcore` nebo `standalone`.
Další topics (např. `hud`, `nui`) se zobrazí jako štítky.

Když GitHub API nejde načíst, zobrazí se ručně psaný seznam `FALLBACK` v `script.js`.

## Zveřejnění na GitHub Pages

1. Vytvoř na GitHubu nový repozitář `reel-scripts` (nebo `tvoje-jmeno.github.io`).
2. Nahraj do něj soubory `index.html`, `style.css`, `script.js`, `README.md`.
3. V repozitáři: **Settings → Pages → Source: Deploy from a branch → `main` / `(root)`** → Save.
4. Za chvíli bude web na `https://tvoje-jmeno.github.io/reel-scripts/`.

Přes git:

```powershell
git init
git add .
git commit -m "Reel Scripts web"
git branch -M main
git remote add origin https://github.com/TVOJE-JMENO/reel-scripts.git
git push -u origin main
```
