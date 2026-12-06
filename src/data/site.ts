// Central facts about the operator and the shop. Pages import from here;
// never hard-code addresses, emails or prices elsewhere.

export const VEREIN = {
  name: 'Alps BuildTheEarth - Virtueller Nachbau von Österreich, Schweiz und Liechtenstein',
  short: 'Alps BTE',
  legalForm: 'Verein (nach dem Vereinsgesetz 2002)',
  zvr: '1028245614',
  seat: 'Wien',
  authority: 'Landespolizeidirektion Wien (Vereinsbehörde)',
  representative: 'Leon Louis Johannes Graber',
  representativeRole: 'Obmann',
  phone: '+43 677 63997339',
  phoneHref: '+4367763997339',
  address: {
    // Zustellanschrift laut Vereinsregister. Der Verein ist an einer Privatadresse
    // ansässig; der c/o-Name wird auf der Website nicht veröffentlicht.
    co: 'Verein Alps BTE',
    street: 'Montleartstraße 1B/5/22',
    zip: '1140',
    city: 'Wien',
    country: 'Österreich',
  },
  purpose:
    'Förderung von Kunst und Kultur durch den digitalen Nachbau von Städten und Landschaften in Österreich, der Schweiz und Liechtenstein; die Tätigkeit des Vereins ist nicht auf Gewinn gerichtet.',
  founded: '24.02.2026',
  projectSince: '2020',
  trade: 'Dienstleistungen in der automatischen Datenverarbeitung und Informationstechnik (freies Gewerbe; in Anmeldung)',
  tradeAuthority: 'Magistrat der Stadt Wien',
  vat: 'Kleinunternehmerregelung gemäß § 6 Abs 1 Z 27 UStG; Umsatzsteuer wird nicht ausgewiesen.',
  uid: 'keine UID (Kleinunternehmerregelung)',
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
  youtube: 'https://www.youtube.com/c/AlpsBTE',
  instagram: 'https://www.instagram.com/bte_alps',
  odr: 'https://ec.europa.eu/consumers/odr',
} as const;

/**
 * Business model: exactly ONE offer, a one-time purchase (Einmalkauf), no subscriptions, no free tier.
 * Price in EUR. The Verein is a Kleinunternehmer: no Austrian USt. is charged or shown.
 */
export const PRODUCT = {
  name: 'Alps BTE Terrain',
  priceEUR: 15,
  priceLabel: '15 €',
  vatNote:
    'Einmalzahlung, 15 €. Umsatzsteuer wird aufgrund der Kleinunternehmerregelung nicht ausgewiesen. Keine Versandkosten.',
  includes: [
    'Installer für Windows, macOS und Linux (lädt Paper/FAWE von den offiziellen Quellen)',
    'Vorkonfigurierter Server mit TerraPlusMinus-Plugin und leerer Welt',
    'Persönlicher API-Key mit Fair-Use-Kontingent, solange das Angebot besteht',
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
  bte: 'Alps BTE ist das offizielle BuildTheEarth-Team für Österreich, die Schweiz und Liechtenstein. BuildTheEarth ist ein Community-Projekt ohne eigene Rechtsform; Anbieter und Vertragspartner ist der Verein Alps BTE.',
  build: 'Beispiel aus dem Alps-BTE-Community-Server. Nicht im Produkt enthalten.',
  geodata:
    'Datenquellen: © swisstopo · © basemap.at (CC BY 4.0) · © Stadt Wien (data.wien.gv.at, CC BY 4.0) · © OpenStreetMap contributors (ODbL)',
  demo:
    'Es werden keine echten Daten übermittelt, keine Zahlungen ausgeführt und keine API-Keys erzeugt.',
} as const;

/** Main navigation (header). */
export const NAV = [
  { label: 'Produkt', path: '/produkt' },
  { label: 'API', path: '/api' },
  { label: 'Über uns', path: '/ueber-uns' },
  { label: 'Lizenz', path: '/lizenz' },
  { label: 'Datenquellen', path: '/quellen' },
  { label: 'FAQ', path: '/faq' },
  { label: 'Kontakt', path: '/kontakt' },
] as const;
