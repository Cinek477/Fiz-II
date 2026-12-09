# Fizyka II — nauka do kolokwium

[Aplikacja na GitHub Pages](https://cinek477.github.io/Fiz-II/)

## Jak się uczyć

1. **Nauka:** przejdź sześć działów: strumień, indukcja i magnetyzm, obwody, drgania, fale EM oraz Gauss i równania Maxwella. Każda lekcja zawiera prawa i wzory z warunkami użycia, rozwiązane zadania, pułapki i krótkie pytania do samosprawdzenia.
2. **Próbny test:** zacznij od otwartych pytań bez podglądania. Miks losuje sześć z 30 nowych pytań; można też wylosować po jednym z każdego działu, wybrać jeden dział albo włączyć ABCD. Po oddaniu porównaj odpowiedzi i przećwicz błędy. Test 23/24 to osobny zestaw, nie prognoza.
3. **Fiszki i Materiały:** uzupełnij braki, korzystając z fiszek, ściąg, karty wzorów, dłuższych rozwiązań i wykresów z suwakami.

Postęp w lekcjach i fiszkach zapisuje się w przeglądarce. Odpowiedzi w bieżącym teście zostają do opuszczenia lub odświeżenia strony.

## Układ projektu

| Ścieżka | Zawartość |
| --- | --- |
| `strona/index.html` | Główny interfejs |
| `strona/data/` | Lekcje, pytania, fiszki i generowany podgląd notatek |
| `strona/js/` | Nawigacja, lekcje, quiz, fiszki i wykresy |
| `strona/css/` | Style wspólne, lekcje i quiz |
| `materialy/` | Markdown: ściągi, zestawy zadań i karta wzorów |
| `scripts/` | Lokalny podgląd, generowanie notatek i kontrola danych |

## Uruchomienie lokalnie

Lekcje i test można otworzyć bezpośrednio przez `index.html`. Aby załadować również podgląd notatek i karty wzorów, uruchom w katalogu projektu:

```bash
node scripts/serve.js
```

Otwórz [lokalny podgląd](http://127.0.0.1:8765/). Formatowanie starszych notatek i wzory KaTeX korzystają z bibliotek CDN; główne lekcje i test nie potrzebują internetu.

Po zmianie materiałów w Markdown odśwież dane podglądu i sprawdź projekt:

```bash
node scripts/build-notes.js
node scripts/check.js
```

Po zmianie pytań archiwalnych w `strona/data/` odśwież także stronę odpowiedzi działającą bez JavaScriptu: `node scripts/build-archive.js`.
