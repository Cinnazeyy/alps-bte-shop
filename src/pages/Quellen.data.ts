// Source, media and licence data for /quellen.

export const LICENSE_URLS = {
  ccby: 'https://creativecommons.org/licenses/by/4.0/legalcode.de',
  odbl: 'https://opendatacommons.org/licenses/odbl/1-0/',
  swisstopo: 'https://www.swisstopo.admin.ch/en/terms-of-use-free-geodata-and-geoservices',
  ofl: 'https://openfontlicense.org/open-font-license-official-text/',
  mit: 'https://opensource.org/license/mit',
  gpl3: 'https://www.gnu.org/licenses/gpl-3.0.html',
  isc: 'https://opensource.org/license/isc-license-txt',
  minecraft: 'https://www.minecraft.net/de-de/usage-guidelines',
  mcvanillalike: 'https://github.com/Decking-dsi/mc_vanilla_like',
} as const;
export type LicenseKey = keyof typeof LICENSE_URLS;

export const LICENSE_LIST: { key: LicenseKey; label: string }[] = [
  { key: 'swisstopo', label: 'Nutzungsbedingungen swisstopo (OGD)' },
  { key: 'ccby', label: 'CC BY 4.0' },
  { key: 'odbl', label: 'ODbL 1.0' },
  { key: 'mit', label: 'MIT License' },
  { key: 'gpl3', label: 'GNU GPL v3.0' },
  { key: 'isc', label: 'ISC License' },
  { key: 'ofl', label: 'SIL Open Font License 1.1' },
  { key: 'minecraft', label: 'Minecraft Usage Guidelines' },
  { key: 'mcvanillalike', label: 'mc_vanilla_like (MIT)' },
];

export const GEO_SOURCES: { source: string; use: string; license: string; key: LicenseKey; attribution: string }[] = [
  {
    source: 'swisstopo: swissALTI3D, swissBUILDINGS3D 3.0, swissTLM3D, swissBATHY3D',
    use: 'Gelände, Gebäude, Straßen/Gewässer, Seegründe (CH, LI)',
    license: 'OGD swisstopo',
    key: 'swisstopo',
    attribution: '© swisstopo',
  },
  {
    source: 'basemap.at',
    use: 'Gelände- und Höhenreferenz Österreich',
    license: 'CC BY 4.0',
    key: 'ccby',
    attribution: 'Datenquelle: basemap.at',
  },
  {
    source: 'Stadt Wien: Generalisiertes Dachmodell (LOD2.1)',
    use: 'Gebäudedächer in Wien',
    license: 'CC BY 4.0',
    key: 'ccby',
    attribution: '© Stadt Wien (data.wien.gv.at)',
  },
  {
    source: 'OpenStreetMap',
    use: 'Ergänzung, wo keine amtlichen Daten vorliegen',
    license: 'ODbL 1.0',
    key: 'odbl',
    attribution: '© OpenStreetMap contributors',
  },
];

const BUILD = '© Alps BTE / Builder:innen der Community; Nutzungsrechte vom Verein eingeräumt';
const TERRAIN = '© Alps BTE, eigene Screenshots des mit Alps BTE Terrain generierten Geländes; zugrunde liegende Geodaten siehe Tabelle oben (u. a. © swisstopo, © OpenStreetMap contributors)';

export const MEDIA: { medium: string; type: string; rights: string; key?: LicenseKey }[] = [
  { medium: 'Logo „Flaggenwürfel“ (/img/logo/logo.png)', type: 'Grafik', rights: '© Alps BTE, eigene Gestaltung; Blocktexturen aus mc_vanilla_like (MIT)', key: 'mcvanillalike' },
  { medium: 'Favicon (/favicon.ico)', type: 'Grafik', rights: '© Alps BTE' },
  { medium: 'Hexagon-Muster, Hervorhebungsbalken, Markengrafiken', type: 'Grafik (SVG/CSS)', rights: '© Alps BTE, eigene Gestaltung' },
  { medium: 'Startseite und Seitenbanner: Doldenhorn (/img/terrain/doldenhorn.webp)', type: 'Bild (Screenshot)', rights: TERRAIN, key: 'minecraft' },
  { medium: 'Produktseite: Kranzberg, Vaduz, Waldhang, Waldlichtung (/img/terrain/kranzberg.webp, vaduz1.webp, wald3.webp, wald1.webp)', type: 'Bild (Screenshot)', rights: TERRAIN, key: 'minecraft' },
  { medium: 'API-Seite: Vaduz (/img/terrain/vaduz2.webp)', type: 'Bild (Screenshot)', rights: TERRAIN, key: 'minecraft' },
  { medium: 'Wiener Rathaus (/img/gallery/wien/0.webp)', type: 'Bild (Screenshot)', rights: BUILD, key: 'minecraft' },
  { medium: 'Kapellbrücke Luzern (/img/gallery/luzern/3.webp)', type: 'Bild (Screenshot)', rights: BUILD, key: 'minecraft' },
  { medium: 'Hallstatt (/img/gallery/oesterreich/1.webp)', type: 'Bild (Screenshot)', rights: BUILD, key: 'minecraft' },
  { medium: 'Schrift Inter (selbst gehostet)', type: 'Schrift', rights: '© Rasmus Andersson, SIL OFL 1.1', key: 'ofl' },
  { medium: 'Icons (lucide-react)', type: 'Grafik (SVG)', rights: '© Lucide Contributors, ISC', key: 'isc' },
  { medium: 'Texte aller Seiten', type: 'Text', rights: '© Alps BTE, eigene Texte' },
  { medium: 'Video und Audio', type: 'nicht vorhanden', rights: 'keine Video- oder Audiodateien verwendet' },
];

export const OSS: { name: string; license: string; holder: string; note: string; href: string }[] = [
  { name: 'TerraPlusMinus', license: 'MIT', holder: '© Build the Earth Germany; Fork und Erweiterungen © Alps BTE', note: 'Weltgenerierung; stark erweiterter Alps-BTE-Fork', href: 'https://github.com/AlpsBTE/TerraPlusMinus' },
  { name: 'Terra--', license: 'MIT', holder: '© SmylerMC', note: 'Projektion und Generierung', href: 'https://github.com/SmylerMC/terraminusminus' },
  { name: 'Paper', license: 'GPLv3', holder: '© PaperMC', note: 'Server; nicht mitgeliefert, Installer lädt von papermc.io', href: 'https://github.com/PaperMC/Paper' },
  { name: 'FastAsyncWorldEdit', license: 'GPLv3', holder: '© IntellectualSites', note: 'nicht mitgeliefert, offizielle Quelle', href: 'https://github.com/IntellectualSites/FastAsyncWorldEdit' },
  { name: 'bStats', license: 'MIT', holder: '© bStats', note: 'Plugin-Statistik; in der Server-Konfiguration deaktivierbar', href: 'https://github.com/Bastian/bStats-Metrics' },
  { name: 'PluginUpdater', license: 'GPLv3', holder: 'OakLoaf', note: 'Update-Check; zur Laufzeit geladen, nicht mitgeliefert', href: 'https://github.com/OakLoaf/PluginUpdater' },
  { name: 'React, React Router, Vite', license: 'MIT', holder: '© Meta, Remix Software, VoidZero und Mitwirkende', note: 'Website', href: 'https://github.com/facebook/react' },
  { name: 'lucide-react', license: 'ISC', holder: '© Lucide Contributors', note: 'Website-Icons', href: 'https://github.com/lucide-icons/lucide' },
  { name: '@fontsource/inter', license: 'SIL OFL 1.1', holder: '© Rasmus Andersson / Fontsource', note: 'Website-Schrift', href: 'https://github.com/fontsource/font-files' },
];
