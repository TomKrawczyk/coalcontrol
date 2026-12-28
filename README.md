# CoalControl V3 — Executive Management Dashboard

Responsywny, demonstracyjny panel zarządczy dla dużej firmy handlującej węglem (hurtownie i pośrednicy, sprzedaż 5–20 tys. ton miesięcznie).

## Co zawiera wersja V3?

1. **Pulpit zarządu** — KPI, trend 12-miesięczny, alerty i rentowność sortymentów.
2. **Finanse i wynik** — uproszczony rachunek zarządczy, struktura kosztów bezpośrednich i trend przychodów/kosztów.
3. **Prognoza i scenariusze** — scenariusz bazowy, korzystny i trudny; suwaki wolumenu, ceny sprzedaży, zakupu i transportu.
4. **Magazyn i zakupy** — wiek partii, wartość zapasu, ekspozycja względem kosztu odtworzenia oraz rejestr partii.
5. **Cennik i rentowność** — kalkulator ceny minimalnej oparty o koszt magazynowy i koszt odtworzenia.
6. **Transport i logistyka** — koszt i terminowość dostaw według tras.
7. **Klienci i należności** — wolumen, marża, warunki płatności i należności przeterminowane.
8. **Decyzje zarządu** — priorytety, obszary odpowiedzialności, proponowane działania i status analizy.
9. **Eksport CSV** — eksport danych bieżącego modułu oraz raportów szczegółowych.
10. **Wydruk** — przycisk drukowania i uproszczone style print.

## Pliki

- `index.html` — struktura strony.
- `assets/styles.css` — wygląd i responsywność.
- `assets/app.js` — dane demonstracyjne, wykresy, kalkulator, scenariusze, filtry i eksport.
- `.nojekyll` — wyłącza przetwarzanie Jekyll dla GitHub Pages.

## Uruchomienie lokalne

Otwórz `index.html` w nowoczesnej przeglądarce. Nie jest wymagany serwer, Node.js ani proces kompilacji. Czcionki Google Fonts są pobierane z CDN, ale strona działa również z czcionką systemową, gdy CDN jest niedostępny.

## Publikacja na GitHub Pages

1. Utwórz repozytorium na GitHubie.
2. Wgraj wszystkie pliki i foldery z tego projektu do głównego katalogu repozytorium (nie wgrywaj samego ZIP-a).
3. Otwórz **Settings → Pages**.
4. W sekcji **Build and deployment** ustaw **Deploy from a branch**.
5. Wybierz branch `main`, folder `/ (root)` i kliknij **Save**.
6. Po publikacji adres strony pojawi się w sekcji Pages.

## Bardzo ważne — ograniczenia tej makiety

To jest interaktywny prototyp front-endowy z fikcyjnymi danymi. Nie jest aplikacją produkcyjną:
- nie ma logowania, uprawnień ani bazy danych;
- nie pobiera danych z ERP, WMS, TMS, CRM ani księgowości;
- statusy decyzji istnieją tylko w pamięci bieżącej sesji przeglądarki;
- eksportuje wyłącznie przykładowe dane zapisane w kodzie;
- symulacja nie jest prognozą rynkową ani rekomendacją zakupową;
- uproszczony wynik operacyjny nie jest wynikiem księgowym/EBITDA.

## Zalecenia przed wdrożeniem produkcyjnym

1. **Dane i integracje:** ustalić system źródłowy dla każdego KPI oraz sposób synchronizacji (ERP, WMS, TMS, CRM, księgowość).
2. **Definicje wskaźników:** zdefiniować marżę, koszt pełny, alokację kosztów stałych, koszt transportu, rotację i należności.
3. **Magazyn:** uzgodnić ewidencję księgową (FIFO/średnia ważona) z polityką rachunkowości; dashboard nie zastępuje ewidencji.
4. **Ceny i VAT:** potwierdzić właściwe zasady podatkowe dla konkretnych produktów i transakcji; kalkulator pokazuje ceny netto.
5. **Bezpieczeństwo:** wdrożyć serwerową autoryzację, role, logi audytowe, kopie zapasowe i ochronę danych.
6. **Prywatność:** nie umieszczać prawdziwych danych klientów, cen kontraktowych ani danych finansowych w publicznym repozytorium GitHub.
7. **Kontrola decyzji:** formalne akceptacje muszą być przypisane do użytkownika, daty, zakresu uprawnień i niezmiennej historii zmian.

## Architektura docelowa

GitHub Pages może hostować publiczną lub wewnętrznie udostępnioną warstwę statyczną, ale nie jest bazą danych ani bezpiecznym backendem. W wersji produkcyjnej interfejs powinien komunikować się z zabezpieczonym API i bazą danych, a dostęp do danych powinien być kontrolowany po stronie serwera.
