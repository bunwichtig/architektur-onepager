# Bauplanung Wismar – Website-Vorlage (Version 2)

Mehrseitige Website-Vorlage für ein Planungsbüro in Wismar: Sanierung, Neubau, Landschaftsgestaltung für Privatleute. **Musterseite: alle Namen und Daten sind Platzhalter.**

Live: <https://bunwichtig.github.io/architektur-onepager/> · Version 1 (Archiv): [`/v1/`](https://bunwichtig.github.io/architektur-onepager/v1/) und Branch `archiv-v1`

## Was Version 2 besser macht

| | Version 1 | Version 2 |
|---|---|---|
| Seiten | per JavaScript zusammengesetzt | fertiges HTML, funktioniert auch ohne JavaScript |
| Sprachen | Deutsch und Englisch auf derselben Adresse | eigene Adressen (`/` und `/en/`) mit `hreflang`, besser für Google |
| Projekte | eine Seite `projekt.html?id=…` | jede Projektseite hat eine eigene Adresse, z. B. `/projekte/giebelhaus-altstadt/` |
| Bilder | eine Größe | AVIF, WebP und JPEG in drei Größen, ohne Metadaten |
| Bildnachweise | per JavaScript ans Bild gesetzt | fest im HTML als `<figcaption>` |
| Musterseite / Google | Hinweise von Hand in jeder Datei | ein Schalter: `"demo": true` in `src/_data/site.json` |
| Sitemap | von Hand | automatisch, mit beiden Sprachen |
| Strukturierte Daten | Unternehmen, FAQ | zusätzlich Leistungen und Brotkrumen-Navigation je Projekt |
| Testupload | Fotos teilweise mit GPS-Daten gespeichert | Fotos werden immer ohne Metadaten neu gespeichert |

## Aufbau

```
src/                  Quelle (hier wird gearbeitet)
  _data/site.json     Name, Kontaktdaten, Design, Musterseite ja/nein
  _data/t.js          alle Texte, Deutsch und Englisch
  _data/routes.json   Adressen der Seiten je Sprache
  _data/designs.json  die sieben Designvarianten
  _data/credits.json  Bildnachweise (Urheber, Lizenz, Quelle)
  projekte/*.md       Projekte (ein Markdown-Datei je Projekt)
  pages/*.njk         Seitenvorlagen (jede wird für beide Sprachen erzeugt)
  assets/             CSS, JavaScript, Schriften, Fotos
  admin/              Redaktionssystem (Decap CMS)
v1/                   Archiv von Version 1 (wird nicht verändert)
index.html, en/, …    erzeugte Website (nicht von Hand bearbeiten)
```

Gebaut wird mit [Eleventy](https://www.11ty.dev/). GitHub Pages liefert den Branch `main` aus. Deshalb liegt die erzeugte Website im Repository. Eine GitHub Action (`.github/workflows/build.yml`) baut sie nach jeder Änderung in `src/` neu, zum Beispiel nach dem Speichern im Redaktionssystem.

## Lokal arbeiten

```
npm install
npm start          # Vorschau unter http://localhost:8080/architektur-onepager/
npm run build      # Website erzeugen
```

## Häufige Änderungen

- **Kontaktdaten, Name, Design:** `src/_data/site.json`
- **Texte:** `src/_data/t.js`
- **Neues Projekt:** Datei in `src/projekte/` anlegen (Vorlage: eine vorhandene kopieren) oder im Redaktionssystem
- **Neues Design:** Eintrag in `src/_data/designs.json` (wählt Anordnung von Startbild und Projekten) und ein Block `html[data-design="…"]` in `src/assets/css/site.css`
- **Bildnachweis für ein fremdes Foto:** Eintrag in `src/_data/credits.json`

## Redaktionssystem und Testmodus

- **Testmodus** (`/verwaltung/`, nur solange `demo: true`): Projekte hochladen und Anfragen ansehen, alles bleibt im eigenen Browser.
- **Redaktionssystem** (`/admin/`): speichert Projekte und Bilder direkt im Repository, danach baut die Action die Seite neu. Für die Anmeldung über GitHub braucht es einen kleinen Anmeldedienst (OAuth), z. B. einen kostenlosen Cloudflare Worker. Dessen Adresse kommt in `site.json` unter `cms.authUrl`. Lokal ohne Anmeldung: `npm run cms` und `npm start`.

## Kontaktformular

Ohne Formulardienst speichert die Musterseite Anfragen nur im Browser. Für den echten Betrieb bei z. B. Formspree ein Formular anlegen und die Adresse in `site.json` unter `formEndpoint` eintragen. Zusätzlich gibt es den Knopf „Lieber mit E-Mail-Programm“.

## Vor dem echten Start

1. `src/_data/site.json`: echte Daten eintragen, `"demo": false` setzen. Damit verschwinden der Musterseiten-Hinweis, die Sperre für Google, die Designauswahl und der Testmodus.
2. Beispielprojekte und Beispielfotos durch eigene ersetzen, Einträge in `credits.json` entfernen.
3. Impressum und Datenschutz (`src/_includes/partials/*-de.njk`, `src/pages/imprint.njk`, `src/pages/privacy.njk`) vervollständigen und rechtlich prüfen lassen.
4. Eigene Domain: `url` und `pathPrefix` (dann `"/"`) in `site.json` anpassen.
5. „Architektin“ ist eine geschützte Berufsbezeichnung und wird nicht verwendet. Bauanträge brauchen je nach Vorhaben eine bauvorlageberechtigte Person.

## Lizenzen

Schriften: SIL Open Font License (Lizenztexte in `src/assets/fonts/`). Fotos: siehe Seite Bildnachweise (CC BY / CC BY-SA, bearbeitete Fassungen unter derselben Lizenz).
