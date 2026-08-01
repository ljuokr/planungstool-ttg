# Briefing für Claude Code: Planungstool TTG als eigene Website
Stand: 1. August 2026. Erstellt in einer Claude-Session mit Lukas. Dieses Dokument ist die vollständige Übergabe an Claude Code: Kontext, Auftrag, technische Vorgaben, Leitplanken, Startprompt und im Anhang die extrahierten Inhalte der bestehenden Site.
---
## 1. Ausgangslage und Ziel
Das Team hat auf Google Sites das **"PLANUNGSTOOL TTG"** gebaut (Autorenschaft: Andreas Stettler & Karin Hodel, Juli 2026). Es führt Studierende der PHBern IS1 durch die Makroplanung eines Unterrichtsvorhabens im Fach Textiles und Technisches Gestalten (TTG) und begleitet den Leistungsnachweis "Makroplanung TTG" (LNW-MaP-TTG). Kern ist ein Planungsmodell mit fünf Phasen: **Klären, Entscheiden, Entwerfen, Konkretisieren, Realisieren**. Die ersten drei Phasen sind inhaltlich ausgearbeitet, Konkretisieren und Realisieren sind bewusst nur Platzhalter (werden an der PHBern in anderen Lerngelegenheiten behandelt).
**Entscheid:** Die Site wird als eigenständige statische Website in einem Git-Repository nachgebaut und dort weiterentwickelt, insbesondere mit KI-Ergänzungen. Die Google Site bleibt vorerst unverändert online und ist die inhaltliche Referenz.
**Später vorgesehen (jetzt nur architektonisch vorbereiten, nicht bauen):** Ein Hybrid-Modell, bei dem einzelne interaktive Bausteine dieser neuen Site per iframe/Einbetten-Funktion zurück in die Google Site integriert werden.
## 2. Die bestehende Site (Quelle)
Basis-URL: `https://sites.google.com/view/planungstool-ttg-is1/`
| Seite | Pfad | Status |
|---|---|---|
| Home (Modell Makroplanung) | `/home` | Einstieg, Modellgrafik |
| Inhaltsverzeichnis | `/inhaltsverzeichnis` | Übersicht aller Abschnitte |
| Phase Klären | `/phase-klären` | ausgearbeitet |
| Phase Entscheiden | `/phase-entscheiden` | ausgearbeitet |
| Phase Entwerfen | `/phase-entwerfen` | ausgearbeitet |
| Phase Konkretisieren | `/phase-konkretisieren` | Platzhalter |
| Phase Realisieren | `/phase-realisieren` | Platzhalter |
| Einführung | `/einführung` | ausgearbeitet |
| Planungsprodukte | `/planungsprodukte` | ausgearbeitet |
| Lehrmittel & Planungshilfen | `/lehrmittel-planungshilfen` | Linksammlung |
| Planungshilfen (Unterseite) | `/lehrmittel-planungshilfen/planungshilfen` | Planungshilfen anderer PHs |
| Literatur & Impressum | `/literatur-impressum` | Literaturverzeichnis, Impressum |
Die Phasen-Seiten folgen einem einheitlichen Muster: prägnantes **Ziel**, ein **Überblick**, danach **klappbare Abschnitte** zu Unterthemen, jeweils mit einem Block "Mögliches Vorgehen".
**Abbildungen:** Die Site enthält gemäss Abbildungsverzeichnis 9 Abbildungen (u.a. Modell Makroplanung, zeitliche Horizonte der Planung, Kreisdarstellung übergeordnete Aufgabenstellung nach Berner & Rieder 2017, fachspezifische Methoden nach LP21, Designprozess nach LP21). Diese sind im Anhang NICHT enthalten (nur Text extrahierbar). Vorgehen: Die zentrale Modellgrafik Makroplanung als eigene SVG-Grafik neu zeichnen; für die übrigen Abbildungen beschriftete Platzhalter setzen, bis das Team Original-Dateien liefert oder Neuzeichnungen freigibt. Achtung Urheberrecht, siehe Abschnitt 5.
## 3. Auftrag
### Etappe 1: Nachbau als statische Website
1. Neues Repository einrichten, Deployment via GitHub Pages.
2. Alle Seiten aus Abschnitt 2 nachbauen. Inhalte wörtlich aus dem Anhang übernehmen; bei Unklarheiten oder Lücken die Live-Site als Quelle der Wahrheit konsultieren (Seiten sind öffentlich abrufbar).
3. Navigation und Seitenstruktur wie im Original (inkl. eingerückter Phasen-Punkte), klappbare Abschnitte als `<details>/<summary>` oder gleichwertig.
4. Design: schlicht, modern, gut lesbar, responsive, neutral gehalten (keine PHBern-Logos oder geschützten Erscheinungsbilder verwenden). Druckfreundliche Darstellung der Phasen-Seiten (Studierende drucken Leitfragen gerne aus).
5. Modellgrafik Makroplanung als SVG neu erstellen (fünf Phasen, iteratives Durchlaufen von Klären/Entscheiden/Entwerfen erkennbar).
6. README mit: Projektbeschrieb, lokale Vorschau, Deployment, und einer Anleitung "Texte ändern für Nicht-Techniker:innen".
### Etappe 2: KI-Ergänzungen (erst nach Freigabe von Etappe 1)
Priorisierte Liste aus der Vorarbeit:
1. **Prompt-Bibliothek pro Phase:** Auf jeder Phasen-Seite eine Box "Mit KI arbeiten" mit 2 bis 3 Prompts (Copy-Button), welche die Leitfragen der Phase in Dialogform bringen. Beispiele: Sokratischer Sparringpartner für die didaktische Analyse; Recherche-Prompt für die Sachanalyse mit Verifikationsauftrag; Prompt zum Ausformulieren überprüfbarer Lernziele aus LP21-Kompetenzen; Prompt für altersgerechte Formulierung von Dossier-Teilaufgaben; Ideengenerator für Aufgabenvarianten und Differenzierung.
2. **Interaktive Checklisten:** Die Checkliste der Phase Entwerfen und die Klärungspunkte-Listen als abhakbare Checklisten, Stand lokal im Browser gespeichert (localStorage, kein Server).
3. **Seite "KI im Planungsprozess":** Deklarationsregeln für den Leistungsnachweis, typische Schwächen von KI (erfundene Literatur, fachlich falsche Verfahrensangaben), Datenschutz (keine echten Klassendaten in KI-Tools), Ausblick: KI im TTG-Unterricht mit Schüler:innen im Designprozess.
4. **Planungscoach vorbereiten:** Einen ausformulierten System-Prompt für einen "TTG-Planungscoach" als Datei im Repo ablegen (`/ki/planungscoach-systemprompt.md`), der das Phasenmodell, die Leitfragen und die Planungsprodukte kennt und sokratisch coacht statt fertige Planungen zu liefern. Auf der KI-Seite verlinken (Nutzung via Claude Project / Custom GPT durch die Studierenden mit eigenem Konto).
5. **Nicht in dieser Etappe:** Ein direkt eingebetteter Chatbot. Der braucht ein Backend mit API-Schlüssel; API-Schlüssel dürfen nie im Frontend-Code einer statischen Site liegen.
### Nicht-Ziele (vorerst)
Kein Backend, keine Datenbank, kein Login, kein CMS, kein eingebetteter Chatbot. Die Phasen Konkretisieren und Realisieren bleiben Platzhalter mit den Original-Kurztexten.
## 4. Technische Vorgaben
- **Statische Site für GitHub Pages.** Zwei zulässige Varianten, zu Beginn eine wählen und die Wahl im README begründen: (A) reines HTML/CSS/JS ohne Build-Schritt (maximal einfach), oder (B) ein schlanker Static-Site-Generator mit Markdown-Inhalten (z.B. Eleventy oder Jekyll; Jekyll wird von GitHub Pages nativ gebaut), damit Nicht-Techniker:innen Texte direkt im GitHub-Webeditor als Markdown ändern können. Kein React, kein Framework-Overhead.
- **Ein gemeinsames Stylesheet**, semantisches HTML, saubere Dateistruktur (eine Datei bzw. ein Markdown-Dokument pro Seite).
- **Hybrid-Fähigkeit:** Interaktive KI-Bausteine (Etappe 2) zusätzlich als eigenständige, schlanke Unterseiten ohne Site-Navigation bereitstellen (z.B. unter `/embed/...`), damit sie später per iframe in Google Sites eingebettet werden können. GitHub Pages setzt keine Frame-Sperren, das funktioniert.
- **Barrierefreiheit:** Kontraste, Tastaturbedienung, sinnvolle Überschriftenhierarchie, Alt-Texte (Bildungsinstitution als Kontext).
- **Sprache:** Deutsch mit Schweizer Rechtschreibung (kein "ß", immer "ss"). Keine langen Gedankenstriche (– oder —) verwenden, weder in Inhalten noch in UI-Texten.
- **localStorage** für Checklisten-Stand ist erlaubt (echte Website, kein Server nötig).
## 5. Leitplanken
- **Didaktische Integrität:** Alle KI-Funktionen coachen und geben Feedback, sie liefern keine fertigen Planungen. Die Studierenden sollen Planungskompetenz selbst aufbauen; das ist Prüfungskontext (Leistungsnachweis).
- **Datenschutz:** Die Situationsanalyse enthält Angaben zu realen Klassen. Nirgends dazu auffordern, echte Klassendaten in KI-Tools einzugeben; in der Prompt-Bibliothek explizit darauf hinweisen (anonymisieren bzw. fiktive Angaben verwenden).
- **Sicherheit:** Bei KI-gestützter Sachrecherche (Maschinen, Werkzeuge, Verfahren) immer den Hinweis mitgeben, dass sicherheitsrelevante Angaben verifiziert und praktisch erprobt werden müssen. Die praktische Erprobung ist im Original ein Kernprinzip und darf nicht als durch KI ersetzbar dargestellt werden.
- **Urheberrecht:** Die Texte stammen vom Team selbst und dürfen übernommen werden. Abbildungen aus Lehrmitteln und aus dem LP21 (D-EDK) nicht ungeklärt auf der neuen, öffentlichen Site publizieren; im Zweifel Platzhalter setzen und im Abbildungsverzeichnis die Quelle nennen. Das Literaturverzeichnis vollständig übernehmen.
- **Quelle der Wahrheit:** Die Live-Site. Der Anhang ist eine automatisierte Text-Extraktion vom 1. August 2026 und kann Details (Formatierungen, einzelne Zahlen, Tabellen) verloren haben. Bei Unstimmigkeiten die Live-Seite prüfen. Bekannte Unschärfen: Budget-Richtwerte in der Situationsanalyse (Zahlenreihe pro Klassenstufe gegenprüfen); Bezeichnung der Planungshilfe "PHSG"/"PHSZ" auf der Unterseite Planungshilfen gegenprüfen.
## 6. Startprompt für Claude Code
Diesen Prompt in Claude Code einfügen (Datei vorher als `BRIEFING-planungstool-ttg.md` ins Repo bzw. den Projektordner legen):
```text
Lies zuerst die Datei BRIEFING-planungstool-ttg.md vollständig und halte dich an
Auftrag, Vorgaben und Leitplanken. Setze dann Etappe 1 um:
1. Richte in diesem Ordner eine statische Website gemäss Abschnitt 4 ein.
   Wähle Variante A oder B, begründe die Wahl kurz im README.
2. Baue alle 12 Seiten gemäss Abschnitt 2 nach. Übernimm die Inhalte wörtlich
   aus dem Anhang des Briefings. Klappbare Abschnitte als <details>/<summary>.
   Bei Unklarheiten die Live-Site konsultieren:
   https://sites.google.com/view/planungstool-ttg-is1/home
3. Zeichne die Modellgrafik Makroplanung als SVG neu (fünf Phasen: Klären,
   Entscheiden, Entwerfen, Konkretisieren, Realisieren; die ersten drei als
   iterative Schleife erkennbar). Setze für alle übrigen Abbildungen
   beschriftete Platzhalter mit Quellenangabe.
4. Erstelle das README inkl. Anleitung "Texte ändern für Nicht-Techniker:innen".
5. Bereite das GitHub-Pages-Deployment vor und dokumentiere die nötigen
   Schritte (Repo-Einstellungen), die ich manuell machen muss.
Sprache: Deutsch, Schweizer Rechtschreibung (kein ß), keine langen
Gedankenstriche. Beginne NICHT mit Etappe 2 (KI-Ergänzungen); die folgt
nach meiner Freigabe.
```
## 7. Vorgehen und Meilensteine
1. **M1:** Etappe 1 fertig, Site läuft lokal und auf GitHub Pages. Review durch das Team (inhaltlicher Abgleich mit der Google Site, Abbildungen klären).
2. **M2:** Etappe 2 (KI-Ergänzungen 1 bis 4). Review mit Fokus auf Didaktik und Datenschutz.
3. **M3 (offen):** Hybrid-Einbettung ausgewählter Bausteine zurück in die Google Site; allenfalls später ein Planungscoach mit Backend.
---
## Anhang: Extrahierte Inhalte der bestehenden Site
Automatisierte Text-Extraktion vom 1. August 2026. Struktur und Wortlaut so originalgetreu wie möglich; Abbildungen fehlen (nur als Verweis notiert). Die Hauptnavigation ist auf allen Seiten identisch (Home, Inhaltsverzeichnis, Phase Klären, Phase Entscheiden, Phase Entwerfen, Phase Konkretisieren, Phase Realisieren, Einführung, Planungsprodukte, Lehrmittel & Planungshilfen, Literatur & Impressum) und wird pro Seite nicht wiederholt.

Hinweis: Der vollständige Anhang (A.1 bis A.12) liegt in der Original-Übergabe vor und wurde beim Nachbau vollständig in die HTML-Seiten übernommen. Am 2. August 2026 wurden die bekannten Unschärfen gegen die Live-Site geprüft: Budget-Richtwerte bestätigt (70.-/80.-/90.- und 100.-), Abschnitt heisst «Didaktische Analyse», Planungshilfe heisst «PHSG Gestalten»; Literatur- und Abbildungsverzeichnis vollständig von der Live-Site übernommen.
