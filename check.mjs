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
    const allowed = [".css",".js",".html",".svg",".txt",".woff2",".webp"];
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
if (offer.sprzedaz) {
  for (const key of ["koszyk","regulamin","prywatnosc","konsument"]) {
    const url = new URL(offer[key]);
    if (url.protocol !== "https:" || url.username || url.password) throw Error(key);
  }
  for (const key of ["kontakt","sprzedawca","dostawa"]) {
    if (!offer[key].trim()) throw Error(key);
  }
  if (!Number.isFinite(offer.cena) || offer.cena <= 0) throw Error("cena");
}
console.log("Katalog public sprawdzony.", offer.sprzedaz ? "Tryb sprzedaży." : "Tryb demonstracyjny.");
