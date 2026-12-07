# DeskFix (System zgłoszeń awarii)

Aplikacja webowa do zgłaszania i obsługi usterek technicznych (np. w salach komputerowych). Uczeń lub pracownik zgłasza problem, a technik przyjmuje zgłoszenie, zmienia jego status i w razie potrzeby eskaluje dalej.

## Cel projektu
Uporządkowanie procesu zgłaszania awarii w jednym miejscu, skrócenie czasu reakcji na usterki oraz ułatwienie pracy technikom dzięki przejrzystemu podglądowi aktualnych zadań.

## Główne funkcje
- **Zgłaszanie usterek** przez uczniów i pracowników (przypisanie do sali i konkretnego sprzętu).
- **Obsługa zgłoszeń** przez techników (przyjmowanie, zmiana statusu, eskalacja).
- **Priorytety i SLA** do określania pilności zgłoszeń i czasu reakcji.
- **Dashboard** z podglądem liczby otwartych zgłoszeń.
- **Tablica Kanban** z obsługą drag & drop do wygodnego zarządzania statusami.

## Stack technologiczny
Stack deweloperski będzie się zmieniał i rozszerzał wraz z rozwojem aplikacji. Na start wykorzystujemy:

- **React** – główna warstwa frontendowa aplikacji.
- **TypeScript** – typowanie kodu frontendu.
- **Vite** – serwer deweloperski i budowanie aplikacji.
- **MariaDB** – użytkownicy, sale, sprzęt, zgłoszenia, statusy.
- **MongoDB** – komentarze w wątku zgłoszenia, metadane załączników, log zmian statusu.
- **jQuery UI** – obsługa drag & drop na tablicy Kanban.

## Wymagania

| Narzędzie  | Wersja                                                   |
|------------|----------------------------------------------------------|
| Node.js    | **20.19+** lub **22.12+** (zalecane **24 LTS**)           |
| npm        | 10+ (instaluje się razem z Node.js)                      |
| Vite       | 8.4                                                      |
| React      | 19.3                                                     |
| TypeScript | 7.0                                                      |

Minimalna wersja Node.js wynika z wymagań Vite 8. Projekt był testowany na Node.js **24.13.0** i npm **11.6.2**.
Swoją wersję sprawdzisz poleceniem:

```bash
node -v
npm -v
```

## Jak uruchomić aplikację

1. Sklonuj repozytorium i wejdź do folderu projektu:
   ```bash
   git clone https://github.com/mOnteySZEF/DeskFix.git
   cd DeskFix
   ```
2. Zainstaluj zależności:
   ```bash
   npm install
   ```
3. Uruchom serwer deweloperski:
   ```bash
   npm run dev
   ```
4. Otwórz w przeglądarce adres podany w terminalu – domyślnie **http://localhost:5173**.

### Dostępne skrypty

| Polecenie         | Opis                                                          |
|-------------------|---------------------------------------------------------------|
| `npm run dev`     | serwer deweloperski z automatycznym odświeżaniem (HMR)        |
| `npm run build`   | sprawdzenie typów (`tsc`) i zbudowanie wersji produkcyjnej do `dist/` |
| `npm run preview` | podgląd zbudowanej wersji produkcyjnej                        |
| `npm run lint`    | sprawdzenie kodu linterem (oxlint)                            |

## Jak korzystać
1. Na ekranie **„Wybierz salę”** kliknij kafelek z numerem sali.
2. W formularzu wybierz sprzęt, opcjonalnie numer stanowiska, priorytet i opisz problem, a potem kliknij **„Zgłoś usterkę”**.
3. Zgłoszenie pojawi się na liście obok – technik może zmienić jego status (*Nowe → W trakcie → Rozwiązane*) albo je usunąć.
4. Kafelek sali pokazuje w rogu liczbę otwartych (nierozwiązanych) zgłoszeń.

> **Aktualny stan:** na razie działa sam frontend. Zgłoszenia są zapisywane w `localStorage` przeglądarki (klucz `deskfix.reports`), a lista sal jest wpisana w pliku `src/data/rooms.ts`. Docelowo dane będą pobierane z backendu i baz MariaDB / MongoDB.

## Struktura projektu

```
DeskFix/
├── public/
│   └── favicon.svg            # ikona strony
├── src/
│   ├── components/            # komponenty UI (każdy ma obok swój plik .css)
│   │   ├── Layout.tsx         # rama aplikacji – karta z gradientem i logo
│   │   ├── Logo.tsx           # logo HELPCENTRE
│   │   ├── RoomTile.tsx       # kafelek sali (SALA / NR / numer)
│   │   ├── ReportForm.tsx     # formularz zgłoszenia usterki
│   │   └── ReportList.tsx     # lista zgłoszeń ze zmianą statusu
│   ├── pages/                 # ekrany aplikacji
│   │   ├── RoomSelect.tsx     # „Wybierz salę” – siatka kafelków
│   │   └── RoomDetails.tsx    # widok sali – formularz + lista zgłoszeń
│   ├── hooks/
│   │   └── useReports.ts      # dodawanie, zmiana statusu i usuwanie zgłoszeń (localStorage)
│   ├── data/
│   │   └── rooms.ts           # lista sal i sprzętu, etykiety priorytetów i statusów
│   ├── types.ts               # typy TypeScript (Room, Report, Priority, Status)
│   ├── App.tsx                # główny komponent – przełączanie ekranów
│   ├── main.tsx               # punkt wejścia aplikacji
│   └── index.css              # style globalne i zmienne kolorów
├── index.html                 # szablon HTML ładowany przez Vite
├── package.json               # zależności i skrypty npm
├── tsconfig.json              # konfiguracja TypeScript (+ tsconfig.app.json, tsconfig.node.json)
├── vite.config.ts             # konfiguracja Vite
└── .oxlintrc.json             # konfiguracja lintera
```

## Plany na rozwój
- Powiadomienia o zmianie statusu zgłoszenia lub nowym komentarzu.
- Proste statystyki i raporty (np. najczęstsze awarie i obciążenie techników).
- Podział na role i uprawnienia (uczeń, pracownik, technik, admin).
- Dodawanie zdjęć i załączników bezpośrednio przy zgłoszeniu usterki.
- Przepisanie tablicy Kanban w pełni na Reacta wraz z rozwojem projektu.
