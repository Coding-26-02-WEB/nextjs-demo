# Beiträge zur Pokédex-App

## Lokal entwickeln

Installiere die Abhängigkeiten mit `npm ci` und starte die App mit `npm run dev`. Für Anmeldung, Profil und Team nutzt das Projekt `NEON_AUTH_BASE_URL`, `NEON_AUTH_COOKIE_SECRET` und `DATABASE_URL` aus der lokalen Umgebung. Weitere Hinweise zum Start stehen in der [README](README.md#getting-started).

Beschreibe im Pull Request kurz die Änderung und wie du sie geprüft hast. Verlinke das zugehörige Issue, wenn es eines gibt. Mit `npm run lint` und `npm run build` kannst du die App lokal prüfen.

## Lokalisierung

Die App verwendet derzeit den englischen Katalog [`app/i18n/en.ts`](app/i18n/en.ts) mit `en-US` als Standard-Locale. Die Auswahl läuft auf dem Server über [`getMessages(locale)`](app/i18n/index.ts). Ohne Argument liefert die Funktion den Standard-Katalog.

- Lege neue oder geänderte UI-Texte im passenden Bereich des Katalogs ab, etwa unter `auth`, `pokemon` oder `team`. Dazu gehören auch Platzhalter, Validierungs- und Fehlermeldungen, Seitenmetadaten und Beschriftungen für Screenreader.
- Verwende einen bestehenden Schlüssel, wenn Bedeutung und Kontext übereinstimmen. Der Tab-Titel und die 404-Seite für ein unbekanntes Pokémon verwenden zum Beispiel beide `pokemon.notFound`.
- Rufe `getMessages()` in Server-Komponenten auf und übergib Client-Komponenten die Texte, die sie als Props benötigen. Die Fehlerseite bezieht ihre Texte über den [Fehlertext-Kontext](app/i18n/ErrorMessagesProvider.tsx), den das Layout bereitstellt.
- Formuliere dynamische Sätze als Ganzes im Katalog, damit jede Sprache Satzbau und Pluralformen selbst festlegt. Auf der Typ-Detailseite liefert etwa `messages.types.pokemonCount(count)` den vollständigen Satz.
- Verwende für Routen, Filter, API-Aufrufe und gespeicherte Daten stabile IDs oder API-Schlüssel. Wenn lokalisierte Pokémon-Namen und Typbezeichnungen dazukommen, werden sie anhand der aktiven Locale für die Anzeige aus PokéAPI ausgewählt.

Prüfe bei Textänderungen die betroffene Ansicht im Browser. Je nach Änderung gehören dazu auch der Tab-Titel, Formularfehler, leere Listen und zugängliche Beschriftungen.

### Weitere Sprachen ergänzen

Ein zusätzlicher Katalog verwendet dieselben Schlüssel und Funktionssignaturen wie der bestehende `MessageCatalog` und wird in [`app/i18n/index.ts`](app/i18n/index.ts) registriert. Sobald ein Sprachwechsler die aktive Locale festlegt, soll dieselbe Locale die Katalogauswahl, `<html lang>` und Datumsformate steuern.
