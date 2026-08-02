# Planungstool TTG - statische Website

Eigenständiger Nachbau des auf Google Sites publizierten «PLANUNGSTOOL TTG» (Andreas Stettler & Karin Hodel, PHBern IS1) als statische Website. Das Tool führt Studierende der PHBern IS1 durch die Makroplanung eines Unterrichtsvorhabens im Textilen und Technischen Gestalten (TTG) und begleitet den Leistungsnachweis Makroplanung TTG (LNW-MaP-TTG).

- Inhaltliche Referenz: https://sites.google.com/view/planungstool-ttg-is1/home
- Vollständige Übergabe und Auftrag: [BRIEFING-planungstool-ttg.md](BRIEFING-planungstool-ttg.md)
- Stand: Etappe 1 (Nachbau). Etappe 2 (KI-Ergänzungen) folgt nach Freigabe.

## Technik-Entscheid: Variante A (reines HTML/CSS/JS ohne Build-Schritt)

Gewählt wurde Variante A aus dem Briefing. Begründung:

- **Kein Build-Schritt, keine Abhängigkeiten**: GitHub Pages liefert die Dateien direkt aus. Es kann nichts kaputtgehen, weil nichts gebaut wird. Auch in fünf Jahren noch ohne Wartung lauffähig.
- **Was man sieht, ist was deployed wird**: Jede Seite ist genau eine HTML-Datei. Zum Anschauen reicht ein Doppelklick, zum Ändern der GitHub-Webeditor (siehe Anleitung unten).
- **Die Inhalte sind stabil**: Die Site hat 12 Seiten mit gefestigten Texten. Der Hauptvorteil eines Generators (viele Seiten aus Templates) fällt kaum ins Gewicht.
- Nachteil und Umgang damit: Die Navigation ist in jeder Datei wiederholt. Änderungen an der Navigation müssen in allen 12 Dateien nachgezogen werden (siehe «Navigation ändern»). Textänderungen betreffen immer nur eine Datei.

## Dateistruktur

| Datei | Seite |
|---|---|
| `index.html` | Home (Modell Makroplanung) |
| `inhaltsverzeichnis.html` | Inhaltsverzeichnis |
| `phase-klaeren.html` | Phase Klären |
| `phase-entscheiden.html` | Phase Entscheiden |
| `phase-entwerfen.html` | Phase Entwerfen |
| `phase-konkretisieren.html` | Phase Konkretisieren (Platzhalter) |
| `phase-realisieren.html` | Phase Realisieren (Platzhalter) |
| `einfuehrung.html` | Einführung |
| `planungsprodukte.html` | Planungsprodukte |
| `lehrmittel-planungshilfen.html` | Lehrmittel & Planungshilfen |
| `planungshilfen.html` | Planungshilfen anderer PHs (Unterseite) |
| `literatur-impressum.html` | Literatur & Impressum |
| `assets/style.css` | Gemeinsames Stylesheet (Farben in `:root`) |
| `assets/site.js` | Kleine Ergänzungen (Menü mobil, Druck klappt Abschnitte auf) |
| `assets/modell-makroplanung.svg` | Neu gezeichnete Modellgrafik (Abb. 1) |

Für die spätere Hybrid-Einbettung (Etappe 3) ist ein Ordner `embed/` vorgesehen: eigenständige, schlanke Unterseiten ohne Site-Navigation, die per iframe in Google Sites eingebettet werden können. Er wird erst mit Etappe 2 angelegt.

## Lokale Vorschau

Am einfachsten mit Python (auf macOS vorinstalliert), im Projektordner:

```bash
python3 -m http.server 8000
```

Danach http://localhost:8000 im Browser öffnen. Alternativ funktioniert auch ein Doppelklick auf eine HTML-Datei (die Seiten laufen ohne Server).

## Deployment auf GitHub Pages

Einmalig, manuell zu erledigen:

1. Neues Repository auf GitHub anlegen (z.B. `planungstool-ttg`), öffentlich.
2. Dieses Verzeichnis pushen:

```bash
git remote add origin https://github.com/<benutzername>/planungstool-ttg.git
git push -u origin main
```

3. Auf GitHub: **Settings > Pages > Build and deployment**: Source «Deploy from a branch», Branch `main`, Ordner `/ (root)`, speichern.
4. Nach ca. einer Minute ist die Site unter `https://<benutzername>.github.io/planungstool-ttg/` erreichbar.

Jeder weitere Push auf `main` aktualisiert die Site automatisch. Die Datei `.nojekyll` sorgt dafür, dass GitHub Pages die Dateien unverändert ausliefert.

## Texte ändern für Nicht-Techniker:innen

Alle Texte stehen direkt in den HTML-Dateien (Übersicht: siehe Dateistruktur oben). So ändert man einen Text direkt auf GitHub, ohne etwas zu installieren:

1. Auf github.com ins Repository gehen und die gewünschte Datei anklicken (z.B. `phase-klaeren.html`).
2. Oben rechts auf das **Bleistift-Symbol** («Edit this file») klicken.
3. Den Text suchen (Ctrl+F bzw. Cmd+F) und ändern. **Wichtig:** Nur den Text zwischen den spitzen Klammern ändern, die Klammer-Elemente selbst (z.B. `<p>`, `</p>`, `<li>`, `<strong>`) stehen lassen.
4. Oben rechts auf **Commit changes** klicken, kurze Beschreibung eintragen (z.B. «Budgetzahlen aktualisiert»), nochmals bestätigen.
5. Nach ca. einer Minute ist die Änderung auf der Live-Site sichtbar. Falls nicht: im Browser neu laden mit Cmd+Shift+R.

Kleines Spickzettel-Vokabular:

- `<p>Text</p>` = ein Absatz
- `<li>Text</li>` = ein Aufzählungspunkt
- `<strong>Text</strong>` = fett
- `<a href="...">Linktext</a>` = ein Link (die Adresse steht in `href="..."`)
- `<summary>Titel</summary>` = Titel eines klappbaren Abschnitts

Sonderzeichen: Das `&`-Zeichen wird im HTML als `&amp;` geschrieben, spitze Klammern im Text als `&lt;` und `&gt;`. Schweizer Rechtschreibung (ss statt ß) beibehalten.

### Navigation ändern

Die Navigationsliste (`<nav class="sitenav">...</nav>`) steht identisch in allen 12 HTML-Dateien. Wird ein Menüpunkt geändert oder ergänzt, muss der gleiche Block in allen Dateien angepasst werden. Am einfachsten mit «Suchen und Ersetzen» in einem Editor über den ganzen Ordner, oder als Auftrag an eine technische Person.

### Farben ändern

Alle Farben sind in `assets/style.css` ganz oben im Block `:root` definiert (z.B. `--band-klaeren` für die Phasenfarbe Klären, die im Seitenbanner und im Inhaltsverzeichnis verwendet wird). Eine Änderung dort wirkt auf die ganze Site. Kontrast beachten: WCAG AA ist das Mindestziel.

### Layout und Schrift

Das Layout folgt bewusst der Original-Google-Site: Kopfleiste mit Hamburger-Menü (Drawer), farbige Phasen-Banner mit Versaltitel, eine zentrierte Inhaltsspalte (660px), Klapp-Abschnitte mit Haarlinie, Inhaltsverzeichnis mit vollflächigen Farbbändern. Die Original-Schrift Lato wird verwendet, falls lokal installiert; sonst greift eine Systemschrift. Bewusst wird kein Google-Fonts-Request eingebaut (Datenschutz); für einen 1:1-Look könnte Lato später als Datei ins Repo gelegt und per `@font-face` eingebunden werden.

## Abbildungen

Abb. 1 (Modell Makroplanung) wurde als eigene SVG-Grafik neu gezeichnet (`assets/modell-makroplanung.svg`). Die übrigen Abbildungen (2 bis 9, siehe Abbildungsverzeichnis auf der Seite Literatur & Impressum) sind als beschriftete Platzhalter gesetzt, bis das Team Original-Dateien liefert oder Neuzeichnungen freigibt (Urheberrecht: Abbildungen aus Lehrmitteln und LP21/D-EDK nicht ungeklärt öffentlich publizieren).

Platzhalter ersetzen: Bilddatei nach `assets/` legen und in der jeweiligen HTML-Datei den Block `<div class="abb-box">...</div>` durch `<img src="assets/dateiname.png" alt="Beschreibung des Bildinhalts">` ersetzen. Alt-Text nicht vergessen (Barrierefreiheit).

## Abgleich mit der Live-Site

Die im Briefing markierten Unschärfen wurden am 2. August 2026 gegen die Live-Site geprüft und übernommen:

- Budget-Richtwerte Situationsanalyse: 7. Klassen 70.-, 8. Klassen 80.-, 9. Klassen 90.- und 100.- (bestätigt)
- Der letzte Abschnitt der Phase Klären heisst «Didaktische Analyse» (nicht «Bedeutungsanalyse»); das Inhaltsverzeichnis wurde entsprechend vereinheitlicht
- Die dritte Planungshilfe heisst «PHSG Gestalten» (nicht PHSZ)
- Literaturverzeichnis und Abbildungsverzeichnis wurden vollständig von der Live-Site übernommen

Offen bleibt: Die Positionen der Abbildungen 7 bis 9 im Seitenfluss der Original-Site sind aus der Text-Extraktion nicht ersichtlich; sie sind zurzeit nur im Abbildungsverzeichnis aufgeführt. Beim Team-Review klären.
