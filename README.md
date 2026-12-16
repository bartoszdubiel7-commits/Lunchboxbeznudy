# Lunchbox bez nudy

Polska strona sprzedażowa jednego e-booka. Działa na statycznym hostingu bez frameworków, zewnętrznych fontów, analityki i instalacji pakietów. Pliki witryny są w katalogu `public`.

## Podgląd lokalny

Z katalogu projektu uruchom `python3 -m http.server 3000 --directory public`. Otwórz w przeglądarce adres serwera na porcie 3000. Polecenie `node check.mjs` sprawdza typy plików, obecność PDF-u i podstawowe ustawienia oferty. Użyj Node.js 20 lub nowszego.

## Sprzedaż

Każdy przycisk „Kup teraz” otwiera tę samą ofertę Naffy w bieżącej karcie. Wszystkie przyciski mają atrybut `data-buy`. Koszyk, płatności i dostawę obsługuje platforma zewnętrzna.

- Adres produktu zmieniaj wyłącznie w polu `koszyk` w `public/oferta.js`. Używaj publicznego linku HTTPS do produktu, bez danych logowania.
- Wartość `cena` powinna odpowiadać końcowej cenie w Naffy. Wpisz kwotę jako liczbę z kropką dziesiętną. Przy zmianie ceny zaktualizuj też tekst w elemencie `.price` w `public/index.html`, widoczny przed uruchomieniem JavaScriptu.
- W polu `kontakt` jest adres obsługi klienta. Pola `sprzedawca` i `dostawa` przyjmują tekst, a `regulamin`, `prywatnosc` i `konsument` publiczne adresy HTTPS. Puste pola są ukryte. Zweryfikuj dane sprzedawcy, prawa konsumenta, warunki sprzedaży i zasady przetwarzania danych w całym procesie zakupowym.
- **Pełny PDF umieść wyłącznie jako chroniony produkt na platformie.** Nie zapisuj w projekcie sekretów ani odnośnika do pliku. Zmiany na stronie nie aktualizują ustawień Naffy.

Sprawdź w Naffy cenę, płatność oraz dostęp do pliku po zakupie. Kontrola plików nie sprawdza działania usług zewnętrznych.

## Publikacja

W Netlify podłącz repozytorium i wybierz gałąź z projektem. Plik `netlify.toml` zawiera komendę kontroli oraz katalog publikacji `public`. Przy ręcznym wdrożeniu lub na innym hostingu po kontroli umieść w głównym katalogu strony jedynie zawartość `public`. Na innym hostingu skonfiguruj odpowiedniki nagłówków z `netlify.toml`.

## Materiały

- Wizualizacja 3D ma uproszczoną typografię oraz fotografię z okładki. Oryginał widać w czytniku i na tablecie. Udostępnione są jedynie obrazy stron 1, 16, 40 i 66 oraz wybrane zdjęcia.
- Tło i zdjęcie pustego lunchboxa powstały w generatorze obrazów. Pozostałe fotografie pochodzą z dostarczonego e-booka. Przed publikacją potwierdź prawa do ich wykorzystania.
- Liczba pomysłów obejmuje 18 numerowanych przepisów i 12 dodatkowych pomysłów. Spis treści pochodzi ze strony 2, karty pracy ze stron 64–67.
- Kroje DM Sans i Lora są przechowywane lokalnie z licencjami w `public/fonts`.
