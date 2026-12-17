# ¡A practicar! – Lernseite Spanisch Wahlpflicht 9/10

Interaktive Lern-, Übungs- und Wiederholungsseite für den Wahlpflichtunterricht Spanisch, Klasse 9/10.
Statische Seite (HTML, CSS, JavaScript), ohne Server, ohne Anmeldung, ohne externe Schriftarten. Einziger externer Dienst ist die freiwillige Sprachprüfung mit LanguageTool bei den Schreibaufgaben (siehe unten).

## Veröffentlichen mit GitHub Pages

1. Im Repository: **Settings → Pages**
2. *Source*: „Deploy from a branch“, Branch `main`, Ordner `/ (root)` → **Save**
3. Nach ein bis zwei Minuten ist die Seite unter `https://herr-stratmann.github.io/Spanisch-WPS/` erreichbar.

Alternativ in Netlify das Repository verbinden (kein Build-Befehl, Publish-Verzeichnis `/`).

## Lokal ansehen

```
python3 -m http.server
```
und dann `http://localhost:8000` öffnen. (Direktes Öffnen der `index.html` per Doppelklick funktioniert wegen der JavaScript-Module nicht.)

## Speichern ohne Konto

- Der Lernstand liegt automatisch im `localStorage` des Browsers.
- Unter **Guardar** erzeugen die SuS einen persönlichen Link (oder Code bzw. eine Datei), der den kompletten Stand enthält. Damit lernen sie auf einem anderen Gerät weiter. Der Stand steht im Teil hinter `#` und wird deshalb nicht an den Server übertragen.

## Inhalte bearbeiten

Arbeitsregeln (Kern oder Seite? Prüfen, Freigabe): `CLAUDE.md`. Technik steckt in `core/` (aus dem Kern-Repo, nie von Hand ändern).


| Datei | Inhalt |
| --- | --- |
| `core/` | Technik aus dem gemeinsamen Kern (`lernseite_kern`): Antwortprüfung, Fortschritt, Ansichten, Design, Prüfskript. Wird nur per `node core/tools/sync-core.mjs` aktualisiert, nie von Hand geändert |
| `js/site.config.js` | Alles, was diese Seite ausmacht: Seitenkennung, Lernstand-Schlüssel, Linien (L V G T), Lesen statt Hören, Texte, Abzeichen, Datenmodule |
| `js/data/vocab.js` | Vokabeln je Abschnitt/Thema |
| `js/data/topics.js` | Grammatikthemen mit Kurzerklärung, Fundstelle und Ich-kann-Satz, Checkliste |
| `js/data/checkin.js` | Aufgaben des Check-ins |
| `js/data/exercises.js` | Grammatikübungen je Station (Lücken, Auswahl, Konjugationstabellen), Zahlengenerator |
| `js/data/exercises2.js` | Weitere Aufgaben je Station, nach Paso geordnet: Zuordnen, Wörter ordnen, Sätze aus Bausteinen bilden, Satzbaukasten, Lückentexte (auch mit Wortkasten), Fehler verbessern, umformen, eigene Sätze schreiben |
| `js/data/exercises3.js` | Erweiterter Aufgabenpool (Paso 1, 3 und 4 aller Stationen), wird am Ende von `exercises2.js` eingemischt. Gleiches Format wie dort; Musterlösungen der Schreibaufgaben müssen die eigene Prüfung bestehen |
| `js/satz-rules.js` | Seitenspezifische Regeln der Satzprüfung (Technik im Kern: `core/langpacks/es/satzcheck.js`) |
| `js/data/lesen.js` | Lesetexte (eigene Texte), Wörterhilfe und Fragen (global, selektiv, detail) |
| `js/data/schreiben.js` | Schreibaufgaben: Leitpunkte mit gestufter Hilfe, Textlupe zum Verbessern, Selbstcheck, typische Fehler |

## Sprachprüfung mit LanguageTool

Bei den Schreibaufgaben (Schritt 4 „Revisar“) können die SuS ihren Text mit LanguageTool prüfen.

- Der Text wird nur auf Knopfdruck und nach einer Zustimmung an `api.languagetool.org` geschickt. Die SuS werden gebeten, keine echten Namen, Adressen oder Telefonnummern zu schreiben.
- Öffentliche API ohne Schlüssel: 20 Anfragen pro Minute und IP. Im Schulnetz teilen sich oft alle Geräte eine IP; bei Überlastung erscheint ein Hinweis, und die typischen Fehler aus dem Unterricht werden trotzdem geprüft.
- Mit einer eigenen LanguageTool-Instanz `LT_URL` in `langpacks/es/languagetool.js` des Kern-Repos ändern, dann Kern neu synchronisieren.

## Mis errores

Falsch beantwortete Grammatikaufgaben (Übungen, Mezcla, Check-in; nicht Lückentexte, Satzbaukasten und freies Schreiben) werden gemerkt und unter `#/errores` gezeigt.

- Wiederholung nach 1, 3 und 7 Tagen. Wer es an drei verschiedenen Tagen richtig hat, hat den Fehler überwunden. Falsch setzt auf „morgen wieder“ zurück.
- Eine Fehlerrunde (`#/ejercicios/errores`) besteht aus bis zu fünf fälligen Aufgaben und je einer neuen Aufgabe zur selben Regel („Neuer Satz, gleiche Regel“). Falsche Antworten dort werden ebenfalls gemerkt.
- Vorzeitiges Üben („Trotzdem üben“) ändert die Abstände nicht. Fällige Fehler richtig wiederholt: 5 XP Bonus.
- Gespeichert wird eine Kopie der Aufgabe in `state.errors` (höchstens 40), sie ist deshalb auch Teil von Link, Code und Datei beim Sichern.

## Gamification – Grundsätze

- XP nur für richtige Antworten beim ersten Versuch, Bonus für fällige Wiederholungen. Zweite Versuche und Karteikarten geben keine Punkte.
- „dominado“ erst, wenn ein Thema an zwei verschiedenen Tagen sicher saß (mind. 5 Aufgaben, 80 %).
- Racha (Tage in Folge, ab 30 XP) mit Joker, Tagesziel, Abzeichen. Keine Rangliste, kein Zeitdruck.

## Design

Siehe `DESIGN.md` (Leitidee „Red de metro“, inkl. verbindlicher Touch- und iPad-Regeln). Schriften: Barlow Condensed und Atkinson Hyperlegible, beide SIL Open Font License, selbst gehostet in `fonts/`.

## Rechte

Alle Übungstexte sind eigene Texte. Lehrwerksseiten und -PDFs gehören nicht in dieses Repository.

## Progression in den Grammatik-Stationen

Jede Station hat vier Lernschritte (Pasos). Alle sind frei wählbar; die Seite empfiehlt den ersten, der noch nicht mit 80 % geschafft ist.

| Paso | Ziel | Formate |
|---|---|---|
| 1 Entender | Formen und Regeln erkennen | Auswahl, Zuordnen |
| 2 Practicar | Formen und Sätze bilden | Lücken, Konjugationstabelle, Wörter ordnen, „Formula frases“, Satzbaukasten |
| 3 Aplicar | im Zusammenhang anwenden | Lückentexte (mit Hinweis oder Wortkasten), Fehler verbessern, umformen |
| 4 Producir | selbst formulieren | kurze Schreibaufträge; die Seite prüft, ob die geübte Form vorkommt, sucht typische Fehler (`js/satzcheck.js`), danach Vergleich mit einem Beispiel und Prüffragen; optional LanguageTool |

Die Formate orientieren sich an den Aufgabentypen von Schülerbuch und Cuaderno, die Inhalte sind eigene.

## Prüfen

```
node core/tools/pruefen.mjs tools/pruefen-adapter.mjs
```

Prüft Vokabeln, Aufgaben und Satzprüfung der Seite. Exit-Code 1 bei Fehlern.
