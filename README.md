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
| 4 – Lizenz | `/lizenz` (Rechte-Matrix, verbleibende Rechte, Haftung, Widerruf) |
| 5 – Datenschutz | `/datenschutz`, Cookie-Banner, `/cookies` |
| 6 – Gewerbe | `/kontakt`, `/impressum` (§ 5 ECG, §§ 24/25 MedienG) |

## Entwicklung

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # → dist/
npm run preview   # http://localhost:4173
```

## Deployment (Cloudflare Pages)

```bash
npm run build
npx wrangler login                     # einmalig
npx wrangler pages deploy dist --project-name alps-bte-shop --branch main
```

`public/_redirects` leitet alle Pfade auf `index.html` um (SPA-Routing, Deep-Links funktionieren).

## Struktur

- `src/data/site.ts` – zentrale Fakten (Verein, Adresse, E-Mails, Preise, Disclaimer)
- `src/components/` – Layout, Header/Footer, Cookie-Banner + Consent (`localStorage: alpsbte_consent_v1`), Demo-Hinweis,
  YouTube-2-Klick, Rechtstext-Layout
- `src/pages/` – eine Datei pro Route
- `public/img/` – Logo und Screenshots aus dem Alps-BTE-Community-Server (© Alps BTE; nicht Teil des Produkts)

## Hinweise

Studienarbeit, keine Rechtsberatung. Vor einem echten Verkauf sind insbesondere Gewerbe-/Steuerstatus, Markenanmeldung,
Rechte der Builder:innen an den Screenshots und die Datenschutz-Prozesse zu prüfen.
