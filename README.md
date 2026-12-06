# Alps BTE Terrain – Demo-Webshop

Mock-Webshop des Vereins **Alps BuildTheEarth – Virtueller Nachbau von Österreich, Schweiz und Liechtenstein**
(ZVR 1028245614) für das Praxisbeispiel der VU *Daten- und Informatikrecht* (TU Wien, WS 2026).

Statische Single-Page-App (React 19, React Router 7, Vite 8, SCSS-Module). **Kein Backend**: Checkout,
Kontaktformular und Cookie-Consent sind gemockt; es werden keine Daten übertragen, keine Zahlungen ausgeführt und keine
API-Keys erzeugt. Das Design basiert auf der bestehenden Vereins-Website (`website-rework`, gleiche Tokens/Komponenten).

## Abdeckung der Aufgaben

| Aufgabe | Umsetzung |
|---|---|
| 0 – Produkt/Unternehmen/Geschäftsmodell | `/ueber-uns`, `/produkt` (inkl. Preis), `/api` |
| 1 – Barrierefreiheit (WCAG 2.2 AA) | ganze Site; Erklärung unter `/barrierefreiheit` |
| 2 – Urheberrecht/Medien | Bilder (Screenshots), Grafiken (Logo, Markendarstellungen, Hexagon-SVG), Schrift (Inter, OFL), Icons (Lucide, ISC), Texte; Credits unter `/quellen` |
| 3 – Marke | `/ueber-uns#marken` (Wort-, Bild-, Farbmarke), `#nizza` (Klassen 9/35/41/42), Markenrecherche |
| 4 – Lizenz | `/lizenz` (Rechte-Matrix, verbleibende Rechte, Haftung, Widerruf) und `/widerruf` (Online-Widerrufsfunktion) |
| 5 – Datenschutz | `/datenschutz`, Cookie-Banner, `/cookies` |
| 6 – Gewerbe | `/kontakt`, `/impressum` (§ 5 ECG, §§ 24/25 MedienG) |

## Vor dem Public-Push

Das GitHub-Repo ist öffentlich (GitHub Pages Free). Damit werden auch alle Dateien im Repo öffentlich:

- **Adresse:** `src/data/site.ts` und `index.html` enthalten die Anschrift aus dem Vereinsregister.
  Der Verein ist an einer Privatadresse ansässig; der c/o-Name wird auf der Website bewusst nicht veröffentlicht.
  Vor dem Push prüfen, ob die Anschrift in dieser Form öffentlich sein soll.
- **Builder:innen-Rechte:** Die Screenshots in `public/img/` zeigen Community-Builds. Nur pushen,
  wenn die Rechte für die öffentliche Darstellung geklärt sind.
- **Keine Secrets:** keine echten API-Keys, Zahlungsdaten oder Zugangsdaten im Repo.
- **Impressum:** Telefonnummer/UID/USt.-Status vor echtem Betrieb klären.

## Entwicklung

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # → dist/ (lokale Vorschau, Base /)
npm run preview   # http://localhost:4173
```

Nach `npm run build:pages` (Base `/alps-bte-shop/`) für die lokale Vorschau wieder `npm run build` ausführen.

## Deployment (GitHub Pages, User-Profil)

Ziel-Repo: **`Cinnazeyy/alps-bte-shop`** (öffentliches Projekt-Repo, kein User-Page-Repo).
Die Seite läuft dann unter **https://cinnazeyy.github.io/alps-bte-shop/**.

### Einmalig auf GitHub

1. Auf GitHub ein **leeres öffentliches Repo** `alps-bte-shop` anlegen
   (ohne README, ohne .gitignore, ohne Lizenz).
2. Lokal verbinden und pushen:

```bash
bash scripts/push-to-github.sh
```

Das Skript setzt das Remote, prüft, ob das Repo existiert, und pusht `master`.
Alternativ manuell:

```bash
git remote add origin git@github.com:Cinnazeyy/alps-bte-shop.git
git branch -M master
git push -u origin master
```

3. Im Repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Der Workflow `.github/workflows/deploy-pages.yml` baut und deployt automatisch.
5. Nach dem ersten Lauf: `https://cinnazeyy.github.io/alps-bte-shop/` prüfen,
   danach Deep-Links wie `/lizenz`, `/checkout`, `/faq`.

### Wie das Routing funktioniert

- Der Workflow setzt `VITE_BASE=/alps-bte-shop/` automatisch.
- `BrowserRouter` nutzt `import.meta.env.BASE_URL` als `basename`.
- `npm run build` erzeugt nach dem Build automatisch `dist/404.html` (Kopie von `index.html`).
  GitHub Pages liefert diese bei Deep-Links aus; die SPA startet und rendert die passende Route.
- `public/.nojekyll` verhindert Jekyll-Verarbeitung.
- `public/sitemap.xml` und `public/robots.txt` sind auf die GitHub-Pages-URL gesetzt.

### Lokal für GitHub Pages bauen

```bash
npm run build:pages     # VITE_BASE=/alps-bte-shop/ + 404.html
```

### Wenn der Repo-Name anders ist

- Workflow: passt sich automatisch an den Repo-Namen an.
- Lokal: `VITE_BASE=/<repo>/ npm run build`.
- `public/sitemap.xml` und `public/robots.txt`: URL anpassen.

## Alternative: Cloudflare Pages

```bash
npm run build
npx wrangler login                     # einmalig
npx wrangler pages deploy dist --project-name alps-bte-shop --branch master
```

`public/_redirects` leitet alle Pfade auf `index.html` um (SPA-Routing, Deep-Links funktionieren).

## Struktur

- `src/data/site.ts` – zentrale Fakten (Verein, Adresse, E-Mails, Preise, Disclaimer)
- `src/components/` – Layout, Header/Footer, Cookie-Banner + Consent (`localStorage: alpsbte_consent_v2`), Demo-Hinweis,
  Rechtstext-Layout
- `src/pages/` – eine Datei pro Route
- `public/img/` – Logo und Screenshots aus dem Alps-BTE-Community-Server (© Alps BTE; nicht Teil des Produkts)

## Hinweise

Studienarbeit, keine Rechtsberatung. Der Mock geht von der **Kleinunternehmerregelung** des Vereins aus
(keine UID, keine USt.); vor einem echten Verkauf sind insbesondere Gewerbe-/Steuerstatus, Markenanmeldung,
Rechte der Builder:innen an den Screenshots und die Datenschutz-Prozesse zu prüfen.
