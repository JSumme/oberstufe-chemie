# Chemie Oberstufe – Lern-Apps

Interaktive Lern-Apps für den Chemieunterricht der Oberstufe (Klasse 11–12, Lehrplan des deutschen Schulsystems).
Die Apps sind Übungs- und Wiederholungsmaterial, keine Leistungsüberprüfung.

**Live:** https://jsumme.github.io/oberstufe-chemie/

Autor: Jan Summe

---

## Apps

| Ordner | Thema | Inhalt | Link |
|---|---|---|---|
| `01-kinetik-ggw/` | Kinetik und chemisches Gleichgewicht | Lern-App inkl. Simulationen (Kinetik, Le Chatelier) | [öffnen](https://jsumme.github.io/oberstufe-chemie/01-kinetik-ggw/) |
| `01-kinetik-ggw/lechatelier-konzentration.html` | | Simulation Estersynthese (Konzentration) | [öffnen](https://jsumme.github.io/oberstufe-chemie/01-kinetik-ggw/lechatelier-konzentration.html) |
| `01-kinetik-ggw/lechatelier-druck.html` | | Simulation NO₂/N₂O₄ (Druck) | [öffnen](https://jsumme.github.io/oberstufe-chemie/01-kinetik-ggw/lechatelier-druck.html) |
| `01-kinetik-ggw/lechatelier-temperatur.html` | | Simulation NO₂/N₂O₄ (Temperatur) | [öffnen](https://jsumme.github.io/oberstufe-chemie/01-kinetik-ggw/lechatelier-temperatur.html) |
| `02-protonenuebergaenge/` | Protonenübergänge | Säure-Base-Reaktionen (React-Build) | [öffnen](https://jsumme.github.io/oberstufe-chemie/02-protonenuebergaenge/) |
| `03-redoxreaktionen/` | Redoxreaktionen | Lern-App Redoxreaktionen | [öffnen](https://jsumme.github.io/oberstufe-chemie/03-redoxreaktionen/) |
| `03-redoxreaktionen/elektrochemie/` | | Lern-App Elektrochemie | [öffnen](https://jsumme.github.io/oberstufe-chemie/03-redoxreaktionen/elektrochemie/) |
| `04-elektrolyse/` | Elektrolyse | Lern-App Elektrolyse inkl. Faraday-Gesetze und Korrosion | [öffnen](https://jsumme.github.io/oberstufe-chemie/04-elektrolyse/) |
| `abitur-kompass/` | Abiturvorbereitung | Lernziel-Tracker (11.1–12.1), Kompetenzen zum Abhaken, IQB-Übungsklausuren mit Hinweisen (Links zum IQB-Aufgabenpool) | [öffnen](https://jsumme.github.io/oberstufe-chemie/abitur-kompass/) |
| `live/` | Im Unterricht | Quiz und Exit Ticket im eigenen Tempo, Beameransicht mit Live-Auswertung (`?board`); Fragen und Antworten in einer privaten Google-Tabelle | [öffnen](https://jsumme.github.io/oberstufe-chemie/live/) |

Die Startseite (`index.html`) verlinkt alle Apps.

---

## Konventionen

- **Ein Ordner pro Thema**, nummeriert in Unterrichtsreihenfolge (`01-…`, `02-…`). Einstieg ist immer `index.html`.
- **Nur relative Pfade** (`bilder/a.png`, nicht `/bilder/a.png`). Die Seite liegt unter `/oberstufe-chemie/`, absolute Pfade führen dort ins Leere.
- **Statische Dateien.** Kein Server, keine Netlify Functions. Fortschritt wird nur im Browser der Lernenden gespeichert (`localStorage`).
- Tailwind und Lucide werden über CDN geladen → die Apps brauchen eine Internetverbindung.
- `02-protonenuebergaenge/` ist ein **Build** (Vite/React). Der Quellcode liegt lokal, nicht in diesem Repo. Nach einem neuen Build die Verweise in `index.html` auf `./assets/…` (relativ) prüfen, oder in `vite.config.js` `base: './'` setzen.
- `.nojekyll` verhindert, dass GitHub Pages die Dateien mit Jekyll verarbeitet.

## Neue App hinzufügen

1. Ordner anlegen, z. B. `05-thema/`, App als `index.html` hineinlegen.
2. Lokal im Browser öffnen und testen; Pfade prüfen.
3. Auf der Startseite (`index.html`) eine Karte ergänzen und die Tabelle oben aktualisieren.
4. Committen und pushen. Nach ca. 1–2 Minuten ist die App online.

## Nicht in dieses Repo

Das Repo ist **öffentlich**. Deshalb gehören hier nicht hinein:

- Klausuren, Erwartungshorizonte, Lösungen zu bewerteten Aufgaben
- Schulbuchseiten, Scans und andere urheberrechtlich geschützte Fremdmaterialien
- Daten von Schülerinnen und Schülern
- Zugangsdaten, Schlüssel, `.env`-Dateien

Hinweis: Die Apps prüfen Antworten im Browser. Die Lösungen stehen daher im Quelltext jeder Seite. Für Übungsmaterial ist das unproblematisch.

## Live-Quiz und Exit Ticket (`live/`)

Die Seite `live/` sendet Antworten an ein Google-Apps-Script im Schulkonto, das sie in eine private Google-Tabelle schreibt (Tabs „Fragen“, „Antworten“, „Einstellungen“). Fragen, richtige Antworten, Lehrer-PIN und Schülernamen stehen nur in der Tabelle, nicht im Repo. Die Schülerinnen und Schüler bearbeiten alle Fragen im eigenen Tempo und geben einmal ab; je Sitzung entsteht ein eigener Tab mit einer Zeile pro Person. Die Beameransicht (`live/?board`) braucht die Lehrer-PIN und zeigt alle Antworten ohne Namen. In `live/index.html` steht lediglich die Adresse der Web-App (`SKRIPT_URL`); Schreibzugriff ist nur mit dem Sitzungscode von der Tafel möglich.

## Lizenz

[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.de) – Jan Summe.
Eingebundenes Fremdmaterial (z. B. Abbildungen unter CC BY-SA) ist in den jeweiligen Apps mit Quelle ausgewiesen und behält seine eigene Lizenz.
