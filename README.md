# stacyjka.eu

Strona aplikacji Stacyjka: landing, wsparcie z formularzem zgłoszeń, regulamin i polityka prywatności.
Czysty HTML, CSS i JavaScript – bez budowania, bez zewnętrznych bibliotek, czcionki są w `assets/fonts`.

| Adres | Plik |
| --- | --- |
| https://stacyjka.eu/ | `index.html` |
| https://stacyjka.eu/wsparcie/ | `wsparcie/index.html` (Support URL w App Store) |
| https://stacyjka.eu/polityka-prywatnosci/ | `polityka-prywatnosci/index.html` (Privacy Policy URL) |
| https://stacyjka.eu/regulamin/ | `regulamin/index.html` |

- `CNAME` – domena dla GitHub Pages.
- `.nojekyll` – GitHub Pages podaje pliki bez przetwarzania.
- Formularz zgłoszeń: w `wsparcie/index.html` znajdź `data-endpoint=""`. Puste = formularz otwiera gotowego maila do kontakt@stacyjka.eu. Wpisz adres usługi formularzy (np. Formspree), żeby zgłoszenia przychodziły bez otwierania poczty. `data-files="true"` włącza pole na zrzut ekranu – tylko gdy usługa przyjmuje załączniki.
- Przed publikacją uzupełnij pola w nawiasach kwadratowych (adres, data, czas przechowywania, dostawca formularza) w `regulamin/index.html` i `polityka-prywatnosci/index.html`.
