# Mam-nout

Mam-nout to mobilny notatnik kulinarny zbudowany w Expo i React Native. Aplikacja ma pomagać w porządkowaniu domowych przepisów według kategorii: śniadanie, obiad, przekąska i kolacja.

Projekt korzysta z Expo Router, więc nawigacja jest oparta o pliki w folderze `src/app`. Logika widoków jest oddzielona od tras i znajduje się w `src/views` oraz `src/viewmodels`.

## Technologie

- Expo SDK 57
- React Native
- Expo Router
- TypeScript
- Zustand
- Async Storage
- Expo Image Picker

## Struktura projektu

```txt
src/app              trasy aplikacji i konfiguracja nawigacji
src/views            ekrany aplikacji
src/viewmodels       logika przygotowująca dane dla ekranów
src/components       wspólne komponenty UI
src/constants        stałe, np. kategorie przepisów
src/models           typy danych
src/store            stan aplikacji
assets               grafiki i ikony
```

## Wymagania

- Node.js 22.13.x lub nowszy zgodny z Expo SDK 57
- npm
- Expo Go albo emulator Android/iOS

## Uruchomienie projektu

Zainstaluj zależności:

```bash
npm install
```

Uruchom aplikację:

```bash
npm start
```

Po starcie Expo możesz otworzyć aplikację w Expo Go, emulatorze Androida, symulatorze iOS albo w przeglądarce.

Przydatne komendy:

```bash
npm run android
npm run ios
npm run web
```

## Nawigacja

Główne trasy znajdują się w `src/app`:

- `src/app/_layout.tsx` ustawia wspólny Stack Navigator.
- `src/app/index.tsx` odpowiada za ekran startowy `/`.
- `src/app/[category].tsx` obsługuje dynamiczną trasę kategorii, np. `/breakfast`.

Same ekrany są w `src/views`, dzięki czemu pliki routingu pozostają krótkie, a UI można rozwijać osobno.
