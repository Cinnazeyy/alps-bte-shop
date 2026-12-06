// Central facts about the operator and the shop. Pages import from here —
// never hard-code addresses, emails or prices elsewhere.

export const VEREIN = {
  name: 'Alps BuildTheEarth – Virtueller Nachbau von Österreich, Schweiz und Liechtenstein',
  short: 'Alps BTE',
  legalForm: 'Verein (nach dem Vereinsgesetz 2002)',
  zvr: '1028245614',
  seat: 'Wien',
  authority: 'Landespolizeidirektion Wien (Vereinsbehörde)',
  representative: 'Leon Louis Johannes Graber',
  representativeRole: 'Obmann',
  address: {
    // Zustellanschrift laut Vereinsregister (dort: c/o Nikola Luca Satrapa – Name ohne Zustimmung nicht veröffentlicht)
    co: 'Verein Alps BTE',
    street: 'Montleartstraße 1B/5/22',
    zip: '1140',
    city: 'Wien',
    country: 'Österreich',
  },
  purpose:
    'Förderung von Kunst und Kultur durch den digitalen Nachbau von Städten und Landschaften in Österreich, der Schweiz und Liechtenstein; die Tätigkeit des Vereins ist nicht auf Gewinn gerichtet.',
  founded: '2020', // community project since 2020
} as const;

export const EMAILS = {
  office: 'office@alps-bte.com',
  press: 'press@alps-bte.com',
  privacy: 'office@alps-bte.com',
} as const;

export const LINKS = {
  discord: 'https://discord.gg/vgkspay',
  bte: 'https://buildtheearth.net/teams/alps',
  website: 'https://alps-bte.com',
  youtubeEmbed: 'https://www.youtube-nocookie.com/embed/MdFMsJ9pNls',
  youtubeWatch: 'https://www.youtube.com/watch?v=MdFMsJ9pNls',
  odr: 'https://ec.europa.eu/consumers/odr',
} as const;

/**
 * Business model: exactly ONE offer – a one-time purchase (Einmalkauf), no subscriptions, no free tier.
 * EUR price incl. 20 % Austrian USt. (EU customers; OSS threshold of 10.000 € not exceeded → Austrian rate).
 * CHF price for customers in Switzerland/Liechtenstein: final price, no Swiss MWST charged
 * (worldwide turnover below the CHF 100.000 registration threshold – zu prüfen).
 */
export const PRODUCT = {
  name: 'Alps BTE Terrain',
  priceEUR: 15,
  priceCHF: 15,
  priceLabel: '15 € bzw. 15 CHF',
  vatNote:
    'Einmalzahlung. 15 € inkl. 20 % USt. für Kund:innen in der EU; 15 CHF Endpreis für Kund:innen in der Schweiz und in Liechtenstein (keine Schweizer MWST ausgewiesen). Keine Versandkosten, kein Abo.',
  includes: [
    'Installer für Windows, macOS und Linux (lädt Paper/FAWE von den offiziellen Quellen)',
    'Vorkonfigurierter Server mit TerraPlusMinus-Plugin und leerer Welt',
    'Persönlicher API-Key – unbefristet, für die Dauer des Angebots, mit Fair-Use-Kontingent',
    'Updates für 12 Monate',
    'E-Mail-Support',
  ],
  license: 'Private, nicht-kommerzielle Nutzung auf einem eigenen Server; kommerzielle Nutzung nur nach Anfrage.',
  fairUse: '5 GB bzw. 100.000 Requests pro Monat (Fair Use)',
} as const;

/** Formats a euro amount the Austrian way: 12,50 €. */
export const eur = (n: number) =>
  n.toLocaleString('de-AT', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }) + ' €';

/** "Stand" date used on all legal pages. */
export const LEGAL_DATE = '6. Dezember 2026';

export const DISCLAIMERS = {
  minecraft:
    'Kein offizielles Minecraft-Produkt. Nicht von Mojang oder Microsoft genehmigt oder mit ihnen verbunden.',
  bte: 'Alps BTE ist ein regionales Team des BuildTheEarth-Projekts. Kein offizieller BuildTheEarth-Shop.',
  build: 'Beispiel aus dem Alps-BTE-Community-Server – nicht im Produkt enthalten.',
  geodata:
    'Datenquellen: © swisstopo · © basemap.at (CC BY 4.0) · © Stadt Wien – data.wien.gv.at (CC BY 4.0) · © OpenStreetMap contributors (ODbL)',
  demo:
    'Demo im Rahmen der Lehrveranstaltung „Daten- und Informatikrecht“ (TU Wien). Es werden keine echten Daten übermittelt, keine Zahlungen ausgeführt und keine API-Keys erzeugt.',
} as const;

/** Main navigation (header). */
export const NAV = [
  { label: 'Produkt', path: '/produkt' },
  { label: 'API', path: '/api' },
  { label: 'Preise', path: '/preise' },
  { label: 'Über uns', path: '/ueber-uns' },
  { label: 'Lizenz', path: '/lizenz' },
  { label: 'Datenquellen', path: '/quellen' },
  { label: 'FAQ', path: '/faq' },
  { label: 'Kontakt', path: '/kontakt' },
] as const;
