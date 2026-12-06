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

export const SOCIALS = [
  { id: 'discord', label: 'Discord', href: 'https://discord.gg/vgkspay' },
  { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/c/AlpsBTE' },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/bte_alps' },
  { id: 'tiktok', label: 'TikTok', href: 'https://www.tiktok.com/@alps_bte' },
  { id: 'x', label: 'X / Twitter', href: 'https://twitter.com/AlpsBTE' },
  { id: 'reddit', label: 'Reddit', href: 'https://www.reddit.com/user/Alps_BTE' },
] as const;
export type SocialId = (typeof SOCIALS)[number]['id'] | 'planetminecraft';

/** Pricing (demo values from the briefing, 10_OPEN_QUESTIONS.md). All prices incl. 20 % USt. */
export const PLANS = [
  { id: 'demo', name: 'Demo', price: 0, interval: 'einmalig', priceLabel: '0 €' },
  { id: 'world', name: 'World Pack', price: 39, interval: 'einmalig', priceLabel: '39 €' },
  { id: 'explorer', name: 'Explorer', price: 9.9, interval: 'Monat', priceLabel: '9,90 €' },
  { id: 'builder', name: 'Builder', price: 24.9, interval: 'Monat', priceLabel: '24,90 €' },
  { id: 'studio', name: 'Studio', price: 79, interval: 'Monat', priceLabel: '79 €' },
] as const;
export type PlanId = (typeof PLANS)[number]['id'];

/** Formats a euro amount the Austrian way: 24,90 €. */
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
