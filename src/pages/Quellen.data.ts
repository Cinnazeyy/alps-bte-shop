// Source, media and licence data for /quellen (see briefing 05 + 08).

export const LICENSE_URLS = {
  ccby: 'https://creativecommons.org/licenses/by/4.0/legalcode.de',
  odbl: 'https://opendatacommons.org/licenses/odbl/1-0/',
  swisstopo: 'https://www.swisstopo.admin.ch/en/terms-of-use-free-geodata-and-geoservices',
  ofl: 'https://openfontlicense.org/open-font-license-official-text/',
  mit: 'https://opensource.org/license/mit',
  gpl3: 'https://www.gnu.org/licenses/gpl-3.0.html',
  isc: 'https://opensource.org/license/isc-license-txt',
  cc0: 'https://creativecommons.org/publicdomain/zero/1.0/legalcode.de',
  apache2: 'https://www.apache.org/licenses/LICENSE-2.0',
  minecraft: 'https://www.minecraft.net/de-de/usage-guidelines',
  youtube: 'https://www.youtube.com/t/terms',
} as const;
export type LicenseKey = keyof typeof LICENSE_URLS;

export interface GeoSource {
  provider: string;
  dataset: string;
  href: string;
  use: string;
  license: string;
  licenseKey: LicenseKey;
  attribution: string;
  changes: string;
}

const CHANGED = 'Daten verändert: bearbeitet, vereinfacht, projiziert und in Minecraft-Blöcke umgewandelt.';

export const GEO_SOURCES: GeoSource[] = [
  {
    provider: 'swisstopo',
    dataset: 'swissALTI3D',
    href: 'https://www.swisstopo.admin.ch/de/geodata',
    use: 'Geländehöhen (Terrain) in der Schweiz und Liechtenstein',
    license: 'OGD swisstopo',
    licenseKey: 'swisstopo',
    attribution: '© swisstopo – swissALTI3D',
    changes: CHANGED,
  },
  {
    provider: 'swisstopo',
    dataset: 'swissBUILDINGS3D 3.0',
    href: 'https://www.swisstopo.admin.ch/de/geodata',
    use: 'Gebäudehüllen und Dachformen',
    license: 'OGD swisstopo',
    licenseKey: 'swisstopo',
    attribution: '© swisstopo – swissBUILDINGS3D 3.0',
    changes: CHANGED,
  },
  {
    provider: 'swisstopo',
    dataset: 'swissTLM3D',
    href: 'https://www.swisstopo.admin.ch/de/geodata',
    use: 'Straßen, Bahnen, Gewässer, Brücken',
    license: 'OGD swisstopo',
    licenseKey: 'swisstopo',
    attribution: '© swisstopo – swissTLM3D',
    changes: CHANGED,
  },
  {
    provider: 'swisstopo',
    dataset: 'swissBATHY3D',
    href: 'https://www.swisstopo.admin.ch/de/geodata',
    use: 'Seegründe (Bathymetrie)',
    license: 'OGD swisstopo',
    licenseKey: 'swisstopo',
    attribution: '© swisstopo – swissBATHY3D',
    changes: CHANGED,
  },
  {
    provider: 'basemap.at',
    dataset: 'basemap.at – Verwaltungsgrundkarte Österreich (Basiskarte, Orthofoto, Gelände-/Höhenreferenz)',
    href: 'https://basemap.at',
    use: 'Gelände- und Höhenreferenz sowie Basiskarte für Österreich',
    license: 'CC BY 4.0',
    licenseKey: 'ccby',
    attribution: 'Datenquelle: basemap.at (CC BY 4.0)',
    changes: CHANGED,
  },
  {
    provider: 'Stadt Wien',
    dataset: 'Generalisiertes Dachmodell (LOD2.1), data.wien.gv.at',
    href: 'https://www.wien.gv.at/stadtplanung/generalisiertes-dachmodell',
    use: 'Gebäudedächer in Wien',
    license: 'CC BY 4.0',
    licenseKey: 'ccby',
    attribution: '© Stadt Wien – data.wien.gv.at (CC BY 4.0)',
    changes: CHANGED,
  },
  {
    provider: 'OpenStreetMap',
    dataset: 'OpenStreetMap-Datenbank',
    href: 'https://www.openstreetmap.org/copyright',
    use: 'Straßen, Wege und Gebäudeumrisse als Ergänzung, wo keine amtlichen Daten vorliegen',
    license: 'ODbL 1.0',
    licenseKey: 'odbl',
    attribution: '© OpenStreetMap contributors (ODbL 1.0)',
    changes: CHANGED,
  },
];

export interface MediaItem {
  medium: string;
  type: string;
  where: string;
  author: string;
  license: string;
  licenseKey?: LicenseKey;
  changes: string;
}

const BUILD_AUTHOR = 'Alps BTE / jeweilige Builder:innen der Community';
const BUILD_LICENSE =
  '© Alps BTE und Builder:innen; Nutzungsrechte durch den Verein eingeräumt. Minecraft-Inhalte nach den Minecraft Usage Guidelines.';

const REGIONS: [string, string][] = [
  ['wien', 'Wien'],
  ['graz', 'Graz'],
  ['salzburg', 'Salzburg'],
  ['oesterreich', 'Österreich (weitere Orte)'],
  ['basel', 'Basel'],
  ['luzern', 'Luzern'],
  ['schweiz', 'Schweiz (weitere Orte)'],
];

export const MEDIA: MediaItem[] = [
  {
    medium: 'Logo „Cube in Hexagon“',
    type: 'Grafik',
    where: '/img/logo/logo.webp',
    author: 'Alps BTE',
    license: '© Alps BTE, alle Rechte vorbehalten',
    changes: 'keine',
  },
  {
    medium: 'Favicon',
    type: 'Grafik',
    where: '/favicon.ico',
    author: 'Alps BTE',
    license: '© Alps BTE, alle Rechte vorbehalten',
    changes: 'keine',
  },
  {
    medium: 'Hexagon-Muster, roter Hervorhebungsbalken, Markengrafiken',
    type: 'Grafik (SVG/CSS)',
    where: 'im Code der Website erzeugt',
    author: 'Alps BTE',
    license: '© Alps BTE, eigene Gestaltung',
    changes: '–',
  },
  {
    medium: 'Startseiten-Hero (Stadt bei Sonnenuntergang)',
    type: 'Bild (Screenshot)',
    where: '/img/home/hero.webp',
    author: BUILD_AUTHOR,
    license: BUILD_LICENSE,
    licenseKey: 'minecraft',
    changes: 'für das Web komprimiert (WebP)',
  },
  {
    medium: 'Startseiten-Bilder 0–3',
    type: 'Bilder (Screenshots)',
    where: '/img/home/0.webp – 3.webp',
    author: BUILD_AUTHOR,
    license: BUILD_LICENSE,
    licenseKey: 'minecraft',
    changes: 'für das Web komprimiert (WebP)',
  },
  ...REGIONS.map(([dir, name]) => ({
    medium: `Galerie ${name}`,
    type: 'Bilder (Screenshots)',
    where: `/img/gallery/${dir}/0.webp – 8.webp`,
    author: BUILD_AUTHOR,
    license: BUILD_LICENSE,
    licenseKey: 'minecraft' as const,
    changes: 'für das Web komprimiert (WebP)',
  })),
  {
    medium: 'Video „Alps BTE“ (YouTube-ID MdFMsJ9pNls)',
    type: 'Video',
    where: 'eingebettet über youtube-nocookie.com, nicht heruntergeladen',
    author: 'Alps BTE (YouTube-Kanal)',
    license: 'Einbettung nach den YouTube-Nutzungsbedingungen; keine Weitergabe',
    licenseKey: 'youtube',
    changes: 'keine',
  },
  {
    medium: 'Schrift Inter (400, 700, 800)',
    type: 'Font',
    where: 'selbst gehostet über @fontsource/inter',
    author: 'Rasmus Andersson',
    license: 'SIL Open Font License 1.1',
    licenseKey: 'ofl',
    changes: 'keine',
  },
  {
    medium: 'Icons (Lucide)',
    type: 'Grafik (SVG)',
    where: 'inline-SVG über lucide-react',
    author: 'Lucide Contributors',
    license: 'ISC License',
    licenseKey: 'isc',
    changes: 'Farbe und Größe per CSS angepasst',
  },
  {
    medium: 'Social-Media-Icons (Discord, YouTube, Instagram, TikTok, X, Reddit, Patreon)',
    type: 'Grafik (SVG)',
    where: 'inline-SVG über simple-icons',
    author: 'Simple Icons Contributors',
    license: 'CC0 1.0 für die SVG-Daten; die Marken gehören ihren jeweiligen Inhabern und werden nur zur Kennzeichnung der Links verwendet',
    licenseKey: 'cc0',
    changes: 'einfarbig dargestellt',
  },
  {
    medium: 'Texte der Website',
    type: 'Text',
    where: 'alle Seiten',
    author: 'Alps BTE',
    license: '© Alps BTE, eigene Texte',
    changes: '–',
  },
  {
    medium: 'Audio',
    type: 'Audio',
    where: '–',
    author: '–',
    license: 'Auf dieser Website werden keine Audiodateien verwendet.',
    changes: '–',
  },
];

export interface OssItem {
  name: string;
  license: string;
  licenseKey: LicenseKey;
  holder: string;
  use: string;
  href: string;
}

export const OSS_PRODUCT: OssItem[] = [
  {
    name: 'TerraPlusMinus',
    license: 'MIT',
    licenseKey: 'mit',
    holder: '© 2022–2026 Build the Earth Germany',
    use: 'Plugin zur Weltgenerierung; von Alps BTE für die Terrain-API angepasst. Copyright- und Lizenzhinweis bleiben erhalten.',
    href: 'https://github.com/BTE-Germany/TerraPlusMinus',
  },
  {
    name: 'Terra--',
    license: 'MIT',
    licenseKey: 'mit',
    holder: '© SmylerMC und Mitwirkende',
    use: 'Bibliothek für Projektion und Weltgenerierung, von TerraPlusMinus verwendet.',
    href: 'https://github.com/SmylerMC/terraminusminus',
  },
  {
    name: 'Paper',
    license: 'GPLv3',
    licenseKey: 'gpl3',
    holder: '© PaperMC und Mitwirkende',
    use: 'Minecraft-Server-Software. Nicht im World Pack enthalten: Der Installer lädt Paper direkt von papermc.io.',
    href: 'https://github.com/PaperMC/Paper',
  },
  {
    name: 'FastAsyncWorldEdit (FAWE)',
    license: 'GPLv3',
    licenseKey: 'gpl3',
    holder: '© IntellectualSites und Mitwirkende',
    use: 'Für Gebäudehüllen benötigt. Nicht im World Pack enthalten: Download aus der offiziellen Quelle.',
    href: 'https://github.com/IntellectualSites/FastAsyncWorldEdit',
  },
  {
    name: 'bStats (Metrics)',
    license: 'MIT',
    licenseKey: 'mit',
    holder: '© bStats-Projekt',
    use: 'Plugin-Statistik in TerraPlusMinus; im World Pack standardmäßig deaktiviert.',
    href: 'https://github.com/Bastian/bStats-Metrics',
  },
  {
    name: 'PluginUpdater',
    license: 'GPLv3 (laut Repository)',
    licenseKey: 'gpl3',
    holder: 'OakLoaf / Lush Plugins',
    use: 'Update-Prüfung in TerraPlusMinus; wird von Paper beim Start als Bibliothek aus dem Maven-Repository geladen, nicht mitgeliefert.',
    href: 'https://github.com/OakLoaf/PluginUpdater',
  },
];

export const OSS_WEBSITE: OssItem[] = [
  { name: 'React, React DOM', license: 'MIT', licenseKey: 'mit', holder: '© Meta Platforms, Inc. und Mitwirkende', use: 'UI-Bibliothek', href: 'https://github.com/facebook/react' },
  { name: 'React Router', license: 'MIT', licenseKey: 'mit', holder: '© Remix Software Inc. und Mitwirkende', use: 'Seitennavigation', href: 'https://github.com/remix-run/react-router' },
  { name: 'lucide-react', license: 'ISC', licenseKey: 'isc', holder: '© Lucide Contributors', use: 'Icons', href: 'https://github.com/lucide-icons/lucide' },
  { name: 'simple-icons', license: 'CC0 1.0', licenseKey: 'cc0', holder: 'Simple Icons Contributors', use: 'Social-Media-Icons', href: 'https://github.com/simple-icons/simple-icons' },
  { name: '@fontsource/inter', license: 'SIL OFL 1.1 (Schrift)', licenseKey: 'ofl', holder: 'Schrift © Rasmus Andersson; Paket © Fontsource', use: 'Selbst gehostete Schrift Inter', href: 'https://github.com/fontsource/font-files' },
  { name: 'Vite', license: 'MIT', licenseKey: 'mit', holder: '© VoidZero Inc. und Vite-Mitwirkende', use: 'Build-Werkzeug (nicht im ausgelieferten Code)', href: 'https://github.com/vitejs/vite' },
  { name: 'Sass', license: 'MIT', licenseKey: 'mit', holder: '© Google LLC und Mitwirkende', use: 'CSS-Präprozessor (nur beim Build)', href: 'https://github.com/sass/dart-sass' },
  { name: 'TypeScript', license: 'Apache 2.0', licenseKey: 'apache2', holder: '© Microsoft Corporation', use: 'Typprüfung (nur beim Build)', href: 'https://github.com/microsoft/TypeScript' },
];

export const LICENSE_LIST: { key: LicenseKey; label: string }[] = [
  { key: 'ccby', label: 'Creative Commons Namensnennung 4.0 (CC BY 4.0)' },
  { key: 'odbl', label: 'Open Database License 1.0 (ODbL)' },
  { key: 'swisstopo', label: 'Nutzungsbedingungen swisstopo (OGD)' },
  { key: 'ofl', label: 'SIL Open Font License 1.1' },
  { key: 'mit', label: 'MIT License' },
  { key: 'gpl3', label: 'GNU General Public License v3.0' },
  { key: 'isc', label: 'ISC License' },
  { key: 'cc0', label: 'CC0 1.0 Universal (Public Domain Dedication)' },
  { key: 'apache2', label: 'Apache License 2.0' },
  { key: 'minecraft', label: 'Minecraft Usage Guidelines (Mojang)' },
  { key: 'youtube', label: 'Nutzungsbedingungen von YouTube' },
];
