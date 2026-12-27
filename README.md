# Freier Schachtrainer

Schach üben auf Deutsch, direkt im Browser: Taktik, Eröffnungen, Strategie, Endspiele, Spielen gegen den Computer und Aufgaben aus den eigenen Partien. Kostenlos, ohne Anmeldung und ohne Werbung.

*[English summary below](#english)*

## Was er kann

- **Taktik:** 5000 Aufgaben von Lichess, passend zu deiner Wertung. Erledigte kommen nicht wieder, nicht geschaffte kannst du auf Wunsch wiederholen.
- **Eigene Fehler:** Benutzername bei Lichess eintragen, die Schach-Engine sucht in deinen Partien nach verpassten Zügen und macht Aufgaben daraus. Partien von Chess.com und anderswo gehen als PGN-Datei (das übliche Textformat für Schachpartien).
- **Eröffnungen, Strategie, Endspiele:** kurze Lektionen zum Mitspielen auf dem Brett.
- **Spielen:** fünf Stärken, auf Wunsch mit einem Trainer, der vor groben Fehlern warnt.
- **Auswerten:** Partie einfügen und die Wendepunkte ansehen.

## Benutzen

### Auf dem eigenen Rechner

1. Oben auf dieser Seite auf „Code“ und dann „Download ZIP“ klicken, danach die Datei entpacken.
2. [Python](https://www.python.org/downloads/) installieren, falls es noch fehlt.
3. Im entpackten Ordner ein Terminal öffnen (unter Windows: Rechtsklick in den Ordner, „In Terminal öffnen“) und das eingeben:

   ```
   python3 -m http.server 8123 --directory docs
   ```

   Unter Windows heißt der Befehl oft `python` statt `python3`.
4. Im Browser http://localhost:8123 öffnen.

Ein Doppelklick auf `index.html` genügt nicht, weil Browser die Schach-Engine dann nicht starten.

### Als eigene Web-Seite über GitHub Pages

1. Dieses Repo mit „Fork“ in das eigene GitHub-Konto kopieren.
2. Dort unter „Settings“, „Pages“ bei „Source“ den Eintrag „Deploy from a branch“ wählen, dann `main` und `/docs`, und speichern.

Mehr dazu in der [Anleitung von GitHub](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site). Wer eine Seite öffentlich anbietet, ist für Impressum und Datenschutzerklärung selbst verantwortlich.

## Deine Daten

Lernstand und Partien bleiben in deinem Browser. Es gibt keinen Server, der sie sammelt. Unter „Heute“ kannst du alles als Datei sichern, auf ein anderes Gerät mitnehmen oder löschen. Einzelheiten stehen in [`docs/daten.html`](docs/daten.html).

## Bekannte Grenzen

- Ob der direkte Abruf bei Chess.com klappt, entscheidet Chess.com. Wird er blockiert, zeigt der Trainer den Weg über eine Datei.
- Bulletpartien und Schachvarianten werden übersprungen.
- Die Spielstärke der fünf Computerstufen ist nicht gemessen.
- Bis zu fünf Aufgaben je Partie und 600 insgesamt werden aufgehoben, die neuesten zuerst.

## Für Entwickler

Die Seite besteht nur aus Dateien in `docs/`, es muss nichts gebaut werden.

- `docs/app.js`: das Programm, `docs/inhalt.js`: die Lektionen, `docs/lichess.js`: die Taktikaufgaben
- `npm install`, dann `npm start` für die Seite und `npm test` für die Prüfung der Inhalte
- `NODE_PATH=$(npm root -g) node tests/seite.cjs` spielt die wichtigsten Abläufe im Browser durch (braucht ein global installiertes [Playwright](https://playwright.dev/))
- `node werkzeuge/varianten-pruefen.cjs 0` bis `3` meldet schwache Züge in den Eröffnungen, `node werkzeuge/inhalt-pruefen.cjs s` und `e` prüfen Strategie und Endspiele mit Stockfish
- `id` einer Aufgabe oder Lektion nie ändern, daran hängt der Lernstand der Benutzer.

## Lizenz und Quellen

Freie Software unter der GNU General Public License, Version 3 oder später, siehe [`LICENSE`](LICENSE). Ohne jede Gewährleistung. Du darfst den Trainer benutzen, ändern und weitergeben, wenn du dabei den Quelltext unter derselben Lizenz mitgibst.

| Bestandteil | Herkunft | Lizenz |
|---|---|---|
| Schach-Engine Stockfish.js 19 | unveränderte Dateien `stockfish-19-lite-single` aus dem [npm-Paket `stockfish` 19.0.2](https://www.npmjs.com/package/stockfish/v/19.0.2), Quelltext: [nmrugg/stockfish.js](https://github.com/nmrugg/stockfish.js) | GPLv3 |
| Schachregeln chess.js 1.4.0 | [jhlywa/chess.js](https://github.com/jhlywa/chess.js), Lizenztext am Ende von `docs/chess.js` | BSD-2-Clause |
| Figuren | Colin M. L. Burnett | GPLv2 oder später |
| Taktikaufgaben | [Lichess-Aufgabensammlung](https://database.lichess.org/#puzzles) | CC0 |
| Schriften Instrument Sans, Sofia Sans Condensed | [Fontsource](https://fontsource.org/), Lizenztexte in `docs/schriften/` | OFL 1.1 |

Der Trainer gehört nicht zu Lichess, Chess.com oder Stockfish. Er ist mit Hilfe von Claude (Anthropic) entstanden.

## English

A free chess trainer that runs entirely in the browser. The interface is in German. It offers 5000 Lichess puzzles matched to your rating, opening, strategy and endgame lessons, games against Stockfish, game analysis, and puzzles made from mistakes in your own games (fetched from Lichess or loaded from a PGN file). There is no account, no tracking and no backend: progress stays in your browser's local storage and can be exported to a file.

Run it with `python3 -m http.server 8123 --directory docs` and open http://localhost:8123, or fork the repo and enable GitHub Pages for `main` and `/docs`. Licensed under GPL-3.0-or-later; third-party parts are listed in the table above.
