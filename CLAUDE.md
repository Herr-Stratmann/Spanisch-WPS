# CLAUDE.md – Lernseite WPS Spanisch (Wahlpflicht 9/10)

Stand 17.12.2026. Diese Seite läuft auf dem gemeinsamen Kern `lernseite_kern` (Repo `Herr-Stratmann/lernseite_kern`, Kopie in `core/`). **Diese Seite enthält Inhalte und Konfiguration, der Kern die Technik.** Hier arbeitest du an Inhalten; Technik ändert sich im Kern-Projekt.

## Zuständigkeit prüfen (vor jeder Änderung)

1. **Inhalt?** (Vokabeln, Aufgaben, Texte, Audios, Checkliste, Abzeichen, Texte der Seite) → hier ändern.
2. **Technik?** (Antwortprüfung, XP, Karteikasten, Ansicht, Design, Aufgabentyp, Prüfskript, Update-Banner, `core/**`) → **nicht hier.** Anhalten, Florian sagen „das gehört ins Kern-Projekt“ und nachfragen. `core/` wird nie von Hand geändert, nur per `node core/tools/sync-core.mjs`.
3. **Beides?** (z. B. neuer Aufgabentyp für neue Aufgaben) → erst Kern (Branch, Tag), dann hier `sync-core`, dann Inhalte.

`node core/tools/sync-core.mjs --check` meldet Abweichungen in `core/` (läuft auch als GitHub Action bei jedem Push). Meldet es etwas: Änderung zurücknehmen oder im Kern machen, nicht „reparieren“.

## Aufbau

- Seitenkennung `wps-espanol-v1` (`storageKey`), Bereich: Lesen statt Hören (Linie L, `config.textArea: 'lesen'`, Texte in `js/data/lesen.js`).
- Start: `js/main.js` → `js/setup.js` (`initSite(config)`) → `core/js/app.js`. Alles Seitenspezifische steht in `js/site.config.js`.
- Versionen: `core/tools/stamp.py` läuft per GitHub Action bei Push auf `main` (Stempel in `index.html`, `version.json`; Basis `version-base.txt`). Bei Merge-Konflikten dort nie von Hand lösen, `python3 core/tools/stamp.py` neu laufen lassen.

## Inhalte ändern

| Datei | Inhalt |
| --- | --- |
| `js/data/vocab.js` | Vokabeln je Abschnitt: `[fremdsprachig, deutsch, optionen?]` |
| `js/data/topics.js` | Grammatikthemen (Kurzerklärung, Fundstelle, Ich-kann-Satz, Checkliste) |
| `js/data/checkin.js` | Aufgaben des Check-ins |
| `js/data/exercises.js`, `exercises2.js`, `exercises3.js` | Aufgaben je Station und Paso (Typen: `docs/AUFGABENTYPEN.md` im Kern) |
| `js/data/vocab-repaso-band1.js` | Wiederholungsvokabeln Band 1 (Abschnitts-IDs `b1…`) |
| `js/data/lesen.js` | Lesetexte (eigene Texte), Wörterhilfe, Fragen |
| `js/data/schreiben.js` | Schreibaufgaben mit Leitpunkten, Textlupe, Selbstcheck |
| `js/satz-rules.js` | Seitenspezifische Regeln für die Satzprüfung (Kern: `langpacks/es/satzcheck.js`) |

Formate und Aufgabentypen: im Kern-Repo `docs/DATENFORMATE.md`, `docs/AUFGABENTYPEN.md`, `docs/SEITE-EINRICHTEN.md`; Schemas unter `core/schema/`.

Regeln:
- **Nie Inhalte schätzen**: Vokabeln, Seitenzahlen, Checklisten kommen von Florian. Nachfragen.
- Keine Lehrwerksinhalte (Originaltexte, Aufgaben, Beispielsätze) übernehmen; alles ist eigen geschrieben. Keine echten Namen in Beispieltexten.
- Jede Musterlösung muss die eigene Prüfung bestehen; die Satzprüfung beanstandet lieber nichts als zu Unrecht.
- Vokabel-IDs bleiben stabil: Wort umschreiben = vorher feste `id` in den Optionen vergeben.
- **Satzprüfung**: gemeinsame Fabrik des Kerns, Regeln dieser Seite in `js/satz-rules.js`. Allgemeine Fehler der Prüfung gehören in den Kern.
- **Noch nicht in Benutzung** (Stand 17.12.2026): Fehler lassen sich noch ohne Rücksicht auf alte Lernstände beheben; ab Einsatz gilt wie bei EF: `storageKey` (`wps-espanol-v1`) und `state` nie ändern, Vokabel-IDs stabil halten.

## Prüfen (vor jedem „fertig“)

1. `node core/tools/pruefen.mjs tools/pruefen-adapter.mjs` (Bereiche: `vokabeln|uebungen|saetze|zahlen|logik`). Exit-Code 1 = Fehler; Warnungen sichten, nicht blind abtun. Nach der ersten kompletten Prüfung nur den betroffenen Bereich, nichts wiederholen, was schon grün war.
2. Im Browser aus Schülersicht, auch iPad-Größe; Konsole ohne Fehler; neue Inhalte einmal selbst durchspielen.
3. Alten Spielstand laden und Sicherungslink öffnen, wenn Daten umgeschrieben wurden.

## Arbeitsweise mit Florian

- Deutsch, kurz, Ergebnis zuerst. Erst Plan abstimmen, dann selbstständig arbeiten.
- Arbeit auf einem Branch. **Push nach `main` nur nach ausdrücklicher Freigabe per Karte. Keine Pull Requests.** Branches löscht Florian selbst; Tag-Push scheitert aus der Cloud. Vor dem Arbeiten `git fetch`; bei abgelehntem Push nicht force-pushen, sondern fetch + merge.
- Commit-Texte deutsch, ein Satz: was und warum.
- Neuen Kern holen (nur auf Anweisung): `node core/tools/sync-core.mjs --tag=vX.Y.Z` (oder `--from=<Kern-Klon>`), dann Prüfskript und Browsertest.
