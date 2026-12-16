"use strict";

const pick = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];

// Nawigacja
const menu = pick("#menu");
const toggle = pick(".toggle");
function setMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  menu.classList.toggle("visible", open);
}
toggle.addEventListener("click", () => {
  const opening = !menu.classList.contains("visible");
  setMenu(opening);
  if (opening) menu.querySelector("a").focus({preventScroll: true});
});
document.addEventListener("click", e => {
  if (!toggle.contains(e.target)) setMenu(false);
});
document.addEventListener("focusin", e => {
  if (!menu.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && menu.classList.contains("visible")) {
    setMenu(false);
    toggle.focus();
  }
});
matchMedia("(max-width:960px)").addEventListener("change", () => setMenu(false));

const pictures = all(".photos img");
all(".steps details").forEach((step, index) => {
  step.addEventListener("toggle", () => {
    if (step.open) pictures.forEach((pic, i) => { pic.hidden = i !== index; });
  });
});

all("dialog").forEach(dialog => {
  dialog.querySelector(".close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", e => {
    if (e.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (e.clientX < rect.left || e.clientX > rect.right ||
        e.clientY < rect.top || e.clientY > rect.bottom) dialog.close();
  });
});

// Czytnik zawiera tylko udostępnione ilustracje stron.
const pages = all(".pages a");
const reader = pick("#reader");
const sheet = pick(".sheet");
const zoom = pick(".sheet button");
const illustration = pick(".sheet img");
let current = 0;
function setZoom(large) {
  zoom.classList.toggle("enlarged", large);
  zoom.setAttribute("aria-label", large ? "Pomniejsz stronę" : "Powiększ stronę");
}
function showPage(index) {
  current = (index + pages.length) % pages.length;
  const page = pages[current];
  setZoom(false);
  sheet.scrollTo(0, 0);
  illustration.src = page.href;
  illustration.alt = page.querySelector("img").alt;
  pick(".tools span").textContent = page.textContent + " · " + (current + 1) + "/" + pages.length;
}
pages.forEach((page, i) => page.addEventListener("click", event => {
  event.preventDefault();
  reader.showModal();
  showPage(i);
}));
pick(".prev").addEventListener("click", () => showPage(current - 1));
pick(".next").addEventListener("click", () => showPage(current + 1));
reader.addEventListener("keydown", event => {
  if (event.key === "ArrowRight") showPage(current + 1);
  if (event.key === "ArrowLeft") showPage(current - 1);
});
zoom.addEventListener("click", e => {
  const rect = illustration.getBoundingClientRect();
  const x = e.detail ? (e.clientX - rect.x) / rect.width : 0.5;
  const y = e.detail ? (e.clientY - rect.y) / rect.height : 0.25;
  setZoom(!zoom.classList.contains("enlarged"));
  sheet.scrollTo(x * illustration.width - sheet.clientWidth / 2,
                 y * illustration.height - sheet.clientHeight / 2);
});

// Sklep i informacje sprzedawcy
function message(title, content) {
  pick("#info-title").textContent = title;
  pick("#info p").textContent = content;
  pick("#info").showModal();
}
const offer = window.oferta || {};
const filled = key => typeof offer[key] === "string" && offer[key].trim().length > 0;
function secure(key) {
  if (!filled(key)) return false;
  try {
    const url = new URL(offer[key]);
    return url.protocol === "https:" && !url.username && !url.password;
  } catch {
    return false;
  }
}
const documents = ["regulamin", "prywatnosc", "konsument"];
const email = filled("kontakt") ? offer.kontakt.trim() : "";
if (/^[^\s@?&#:]+@[^\s@?&#:]+\.[^\s@?&#:]+$/.test(email)) {
  const link = pick("#email");
  link.textContent = email;
  link.href = "mailto:" + email;
  link.hidden = false;
  pick('[data-field="kontakt"]').remove();
}
all("[data-field]").forEach(button => {
  const key = button.dataset.field;
  const documentLink = documents.includes(key);
  if (documentLink && secure(key)) {
    const link = document.createElement("a");
    link.href = offer[key];
    link.textContent = button.textContent;
    button.replaceWith(link);
  } else {
    button.addEventListener("click", () => {
      message(button.textContent, !documentLink && filled(key) ? offer[key] :
        "Wersja demonstracyjna. Sprzedawca uzupełni te informacje przed rozpoczęciem sprzedaży.");
    });
  }
});
const priced = Number.isFinite(offer.cena) && offer.cena > 0;
if (priced) {
  pick(".price").textContent = offer.cena.toLocaleString("pl-PL", {style:"currency", currency:"PLN"});
}
const checkout = pick("#checkout");
if (offer.sprzedaz === true && priced && secure("koszyk") &&
    documents.every(secure) && ["kontakt","sprzedawca","dostawa"].every(filled)) {
  all('a[href="#kup"], #checkout').forEach(link => { link.href = offer.koszyk; });
  pick("#demo").hidden = true;
  all("[data-delivery]").forEach(element => { element.textContent = offer.dostawa; });
} else {
  checkout.addEventListener("click", event => {
    event.preventDefault();
    message("Wersja demonstracyjna", "Sprzedaż e-booka nie jest jeszcze dostępna. Nie złożono zamówienia ani nie pobrano żadnej opłaty.");
  });
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("appear");
        observer.unobserve(entry.target);
      }
    }
  }, {rootMargin:"0px 0px 24px"});
  all(".reveal").forEach(section => observer.observe(section));
}
