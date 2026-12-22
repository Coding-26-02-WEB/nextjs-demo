# Beiträge zur Pokédex-App

## Lokal entwickeln

Installiere die Abhängigkeiten mit `npm ci` und starte die App mit `npm run dev`. Für Anmeldung, Profil und Team nutzt das Projekt `NEON_AUTH_BASE_URL`, `NEON_AUTH_COOKIE_SECRET` und `DATABASE_URL` aus der lokalen Umgebung. Weitere Hinweise zum Start stehen in der [README](README.md#getting-started).

Beschreibe im Pull Request kurz die Änderung und wie du sie geprüft hast. Verlinke das zugehörige Issue, wenn es eines gibt. Mit `npm run lint` und `npm run build` kannst du die App lokal prüfen.

## Lokalisierung

Die UI ist auf Englisch unter `/en`, auf Deutsch unter `/de` und auf Japanisch unter `/ja` erreichbar. Bestehende Links ohne Sprachpräfix leiten auf die Standardsprache Englisch weiter. Der Sprachumschalter im Header wechselt das Präfix und erhält die aktuelle Seite sowie Suchparameter wie `q` und `type`.

UI-Seiten liegen unter `app/[lang]/`. Die Pokémon-Detailseite liegt unter `app/[lang]/pokemon/[id]/page.tsx` und wird zum Beispiel über `/de/pokemon/25` aufgerufen. Wenn du einen bestehenden PR mit `main` abgleichst, übernimm Änderungen an `app/pokemon/[id]/page.tsx` an den neuen Dateipfad. API-Routen liegen unter `app/api/`.

Die [Sprachkonfiguration](app/i18n/locales.ts) ordnet jedem URL-Code eine Formatierungs-Locale und den Anzeigenamen im Umschalter zu. [`getRouteContext()`](app/i18n/routeContext.ts) liest die aktive Sprache aus der Route und liefert `messages`, `routes` und `locale`. Dieselbe Locale steuert die Katalogauswahl, `<html lang>` und Datumsformate.

- Pflege neue oder geänderte UI-Texte in allen registrierten Katalogen, etwa unter `auth`, `pokemon` oder `team`. Dazu gehören auch Platzhalter, Validierungs- und Fehlermeldungen, Seitenmetadaten und Beschriftungen für Screenreader.
- Verwende einen bestehenden Schlüssel, wenn Bedeutung und Kontext übereinstimmen. Der Tab-Titel und die 404-Seite für ein unbekanntes Pokémon verwenden zum Beispiel beide `pokemon.notFound`.
- Verwende in Server-Komponenten `getRouteContext()` für lokalisierte Texte und interne Links. Übergib Client-Komponenten die benötigten Texte und Ziele als Props. Die Fehlerseite bezieht ihre Texte über den [Fehlertext-Kontext](app/i18n/ErrorMessagesProvider.tsx), den das Layout bereitstellt.
- Übergib die aktive Sprache explizit an Server Actions, die lokalisierte Ziele oder Meldungen brauchen. Die Anmeldeseite bindet sie mit `signInAction.bind(null, language)`. Die Aktion wählt darüber den Katalog und das Weiterleitungsziel.
- Formuliere dynamische Sätze als Ganzes im Katalog, damit jede Sprache Satzbau und Pluralformen selbst festlegt. Auf der Typ-Detailseite liefert etwa `messages.types.pokemonCount(count)` den vollständigen Satz.
- Verwende für Routen, Filter, API-Aufrufe und gespeicherte Daten stabile IDs oder API-Schlüssel. Pokémon-Namen und Typbezeichnungen lädt die App aus PokéAPI anhand des Sprachcodes. Fehlt ein Name, verwendet die App den englischen Namen und danach den API-Schlüssel.

Prüfe bei Textänderungen die betroffene Ansicht im Browser. Je nach Änderung gehören dazu auch der Tab-Titel, Formularfehler, leere Listen und zugängliche Beschriftungen.

### Weitere Sprachen ergänzen

1. Lege unter `app/i18n/` einen neuen Katalog an, zum Beispiel `fr.ts`. Verwende `satisfies MessageCatalog`, damit TypeScript die Schlüssel und Funktionssignaturen prüft.
2. Ergänze in [`app/i18n/locales.ts`](app/i18n/locales.ts) den URL-Code, die Formatierungs-Locale und den Namen in der jeweiligen Sprache, zum Beispiel `fr: { locale: "fr-FR", label: "Français" }`. Verwende für lokalisierte Pokémon-Daten als URL-Code den passenden [PokéAPI-Sprachcode](https://pokeapi.co/api/v2/language/).
3. Importiere den Katalog in [`app/i18n/index.ts`](app/i18n/index.ts) und trage ihn dort in `catalogs` unter demselben URL-Code ein. Die Sprachrouten und der Umschalter verwenden die Einträge aus der Sprachkonfiguration.
4. Führe `npm run lint` und `npm run build` aus. Prüfe im Browser den direkten Aufruf der neuen Sprache, den Wechsel mit aktiver Suche und Typfilter sowie den Login von einer geschützten Seite wie `/fr/team`.
