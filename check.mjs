import {readdir, lstat, readFile} from "node:fs/promises";
import {join, extname} from "node:path";
import {runInNewContext} from "node:vm";

async function check(dir) {
  for (const name of await readdir(dir)) {
    const path = join(dir, name);
    const stat = await lstat(path);
    if (stat.isDirectory()) {
      await check(path);
      continue;
    }
    const allowed = [".css",".js",".html",".svg",".txt",".woff2",".webp",".jpg"];
    if (!stat.isFile() || !allowed.includes(extname(name)) ||
        (await readFile(path)).subarray(0,1024).includes("%PDF-")) {
      throw new Error("Niedozwolony plik w katalogu publikacji: " + path);
    }
  }
}

await check("public");
const context = {window:{}};
runInNewContext(await readFile("public/oferta.js","utf8"),context);
const offer = context.window.oferta;
for (const key of ["koszyk", "regulamin", "prywatnosc", "konsument"]) {
  if (key !== "koszyk" && !offer[key]) continue;
  const url = new URL(offer[key]);
  if (url.protocol !== "https:" || url.username || url.password) throw Error(key);
}
if (!Number.isFinite(offer.cena) || offer.cena <= 0) throw Error("cena");
if (!/^[^\s@?&#:]+@[^\s@?&#:]+\.[^\s@?&#:]+$/.test(offer.kontakt?.trim())) throw Error("kontakt");
if (!offer.dostawa?.trim()) throw Error("dostawa");

const html = await readFile("public/index.html", "utf8");
const preview = "img/lunchbox-og.jpg";
if ((await lstat(join("public", preview))).size > 300000 ||
    !html.includes(`property="og:image" content="https://lunchboxbeznudy.com/${preview}"`)) {
  throw Error("Sprawdź adres grafiki podglądu i limit 300 KB.");
}
const price = offer.cena.toLocaleString("pl-PL", {style: "currency", currency: "PLN"});
if (!html.includes(`<div class="price">${price}</div>`)) {
  throw Error("Cena w index.html różni się od ceny w oferta.js.");
}
const buttons = html.match(/<a [^>]*data-buy[^>]*>/g) ?? [];
if (buttons.length !== 3 || buttons.some(tag => !tag.includes('target="_self"'))) {
  throw Error("Sprawdź przyciski zakupu w nagłówku, wstępie i ofercie.");
}
console.log("Pliki strony i konfiguracja oferty sprawdzone.");
