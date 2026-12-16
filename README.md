# Lunchbox bez nudy

Polska strona sprzedażowa jednego e-booka. Działa na statycznym hostingu bez frameworków, zewnętrznych fontów, analityki i instalacji pakietów. Pliki witryny są w katalogu `public`.

## Podgląd lokalny

Z katalogu projektu uruchom `python3 -m http.server 3000 --directory public`. Otwórz w przeglądarce adres serwera na porcie 3000. Polecenie `node check.mjs` sprawdza typy plików, obecność PDF-u i kompletność konfiguracji przy włączonej sprzedaży. Użyj Node.js 20 lub nowszego.

## Sprzedaż

Domyślnie działa demo. Górne przyciski „Kup teraz” prowadzą do oferty, a ostatni otwiera komunikat. Nie powstają zamówienia.

1. W Naffy lub Easycart utwórz produkt cyfrowy, ustaw końcową cenę w PLN i skonfiguruj płatność oraz automatyczne udostępnianie po opłaceniu. **Pełny PDF wgraj wyłącznie jako chroniony produkt na platformie.** Upewnij się, że klient bez opłaconego zamówienia nie może go pobrać.
2. W `public/oferta.js` wklej publiczny adres HTTPS koszyka w cudzysłowie w polu `koszyk`. W polu `cena` wpisz kwotę jako liczbę, a w `dostawa` wpisz potwierdzony opis otrzymania pliku. Opis będzie widoczny w ofercie i FAQ. Plik konfiguracyjny jest publiczny. Nie zapisuj w nim sekretów ani odnośnika do pliku produktu.
3. Uzupełnij teksty `sprzedawca` i `kontakt` oraz pełne publiczne adresy HTTPS do dokumentów w polach `regulamin`, `prywatnosc` i `konsument`. Dopasuj je do warunków faktycznej sprzedaży i zweryfikuj wymagane informacje dla polskich konsumentów.
4. Po weryfikacji zmień `sprzedaz` na `true`. Wszystkie przyciski „Kup teraz” otworzą wtedy koszyk. Uruchom `node check.mjs`. Sprawdź zgodność ceny, sprzedawcy, warunków, płatności i dostępu do pliku w trybie testowym dostawcy przed przyjęciem zamówień. Kontrola plików nie sprawdza działania usług zewnętrznych.
5. Po zmianach opublikuj ponownie. Aby wyłączyć przekierowania, ustaw `sprzedaz` na `false` i ponów publikację. Wyłączenie linków na stronie nie wyłącza koszyka u dostawcy.

## Publikacja

W Netlify podłącz repozytorium i wybierz gałąź z projektem. Plik `netlify.toml` zawiera komendę kontroli oraz katalog publikacji `public`. Przy ręcznym wdrożeniu lub na innym hostingu po kontroli umieść w głównym katalogu strony jedynie zawartość `public`. Na innym hostingu skonfiguruj odpowiedniki nagłówków z `netlify.toml`.

## Materiały

- Wizualizacja 3D ma uproszczoną typografię oraz fotografię z okładki. Oryginał widać w czytniku i na tablecie. Udostępnione są jedynie obrazy stron 1, 16, 40 i 66 oraz wybrane zdjęcia.
- Tło i zdjęcie pustego lunchboxa powstały w generatorze obrazów. Pozostałe fotografie pochodzą z dostarczonego e-booka. Przed publikacją potwierdź prawa do ich wykorzystania.
- Liczba pomysłów obejmuje 18 numerowanych przepisów i 12 dodatkowych pomysłów. Spis treści pochodzi ze strony 2, karty pracy ze stron 64–67.
- Kroje DM Sans i Lora są przechowywane lokalnie z licencjami w `public/fonts`.
