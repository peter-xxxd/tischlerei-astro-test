# Tischlerei Holzwerk – Website (Astro)

Das ist die Website der Tischlerei Holzwerk. Sie wird mit Astro gebaut und bei jedem Push auf `main` automatisch veröffentlicht (GitHub Pages, dauert ca. 1 bis 2 Minuten). Öffentlich: https://peter-xxxd.github.io/tischlerei-astro-test/

## Wo liegt was?

| Was | Wo |
|---|---|
| **Preise und Leistungen** | `src/content/leistungen/*.md`. Eine Datei pro Leistung. Der Preis steht oben im Kopfbereich als `preis: ab 2.400 €`, darunter die Beschreibung. `reihenfolge` bestimmt die Reihenfolge auf der Seite. |
| **Blogbeiträge** | `src/content/blog/*.md`. Kopfbereich: `title`, `date` (JJJJ-MM-TT), `draft`. Mit `draft: true` ist ein Beitrag ein Entwurf und wird nicht veröffentlicht. Zum Veröffentlichen auf `draft: false` setzen. |
| **Bilder** | `public/bilder/`. `werkstatt.jpg` ist das Titelbild der Startseite, `werkstatt-neu.jpg` liegt als Ersatz bereit. Eingebunden werden sie mit `${base}/bilder/<dateiname>`. |
| **Titelbild der Startseite** | `src/content/startseite/startseite.json` (Bildpfad + Beschreibung), wird in `src/pages/index.astro` gelesen |
| **Startseite (Text, Knopf)** | `src/pages/index.astro` |
| **Editor (Sveltia CMS)** | `public/admin/` (`index.html`, `config.yml`), erreichbar unter `/tischlerei-astro-test/admin/`. Schreibt direkt nach `main`. Neue Felder in den Inhaltsdateien auch in `config.yml` ergänzen. |
| **Über uns** | `src/pages/ueber-uns.astro` |
| **Aussehen (Farben, Schrift), Menü, Fußzeile** | `src/layouts/Base.astro` |

## Regeln

- Änderungen immer als Branch + Pull Request vorschlagen, nicht direkt auf `main` pushen. Erst nach dem Merge geht die Änderung live.
- Preise nur in `src/content/leistungen/` ändern, nirgendwo sonst.
- Die Fußzeile „Testseite … kein echter Betrieb“ und `noindex,nofollow` (in `Base.astro`) bleiben, es ist eine Testseite.
- Nur das ändern, was gewünscht ist. Keine Texte, Preise oder Bilder nebenbei anfassen.
- Lokal bauen: `npm install`, dann `npm run build`. Die Seite liegt unter dem Unterpfad `/tischlerei-astro-test/` (siehe `astro.config.mjs`).
