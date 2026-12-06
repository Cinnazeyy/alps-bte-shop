// Tables for the licence page (Rechte-Matrix). Values follow PLANS in
// @/data/site and 10_OPEN_QUESTIONS.md / Copy Deck E.3.

export const MATRIX_PLANS = ['Demo', 'World Pack', 'Explorer', 'Builder', 'Studio'] as const;

/** Rows: [right, Demo, World Pack, Explorer, Builder, Studio] */
export const PLAN_MATRIX: { right: string; values: [string, string, string, string, string] }[] = [
  { right: 'Preis / Laufzeit', values: ['0 €', '39 € einmalig', '9,90 €/Monat', '24,90 €/Monat', '79 €/Monat'] },
  { right: 'Gebiet', values: ['Wien 10 × 10 km', 'AT, CH, LI', 'AT, CH, LI', 'AT, CH, LI', 'AT, CH, LI'] },
  { right: 'Private Nutzung', values: ['Ja', 'Ja', 'Ja', 'Ja', 'Ja'] },
  { right: 'Kommerzielle Nutzung', values: ['Nein', 'Nein', 'Nein', 'Ja, in kleinem Umfang¹', 'Ja²'] },
  { right: 'Anzahl Server', values: ['1', '1', '1', '3', '10'] },
  {
    right: 'API-Quote pro Monat',
    values: ['1.000 Requests', '100.000 Requests / 5 GB (12 Monate)', '100.000 Requests / 5 GB', '500.000 Requests / 25 GB', '2.000.000 Requests / 100 GB'],
  },
  { right: 'Mitspieler:innen auf deinem Server', values: ['Ja', 'Ja', 'Ja', 'Ja', 'Ja'] },
  { right: 'Welt bebauen und verändern (Bearbeitung)', values: ['Ja', 'Ja', 'Ja', 'Ja', 'Ja'] },
  { right: 'Server-Konfiguration anpassen', values: ['Ja', 'Ja', 'Ja', 'Ja', 'Ja'] },
  {
    right: 'Screenshots und Videos deiner Welt veröffentlichen',
    values: ['Ja, mit Quellenhinweis³', 'Ja, mit Quellenhinweis³', 'Ja, mit Quellenhinweis³', 'Ja, auch monetarisiert³', 'Ja, auch monetarisiert³'],
  },
  {
    right: 'Weitergabe von Welt-Dateien, Installer oder API-Key an Dritte',
    values: ['Nein', 'Nein', 'Nein', 'Nein', 'Nein (nur B2B-Vereinbarung)'],
  },
  { right: 'Übertragung des Vertrags an andere Personen', values: ['Nein', 'Nein', 'Nein', 'Nein', 'Nein'] },
  { right: 'Updates', values: ['–', '12 Monate', 'laufend', 'laufend', 'laufend'] },
  { right: 'Support', values: ['Community', 'E-Mail', 'Community', 'Priority', 'Priority + SLA 99,5 %'] },
];

/** Who holds which rights (05_DATA_SOURCES_LICENSES.md §3). */
export const COMPONENT_MATRIX: { component: string; holder: string; may: string; mayNot: string }[] = [
  {
    component: 'Welt, Installer, Konfiguration',
    holder: '© Alps BTE',
    may: 'Auf eigenen Servern im Rahmen deines Plans nutzen, bebauen und anpassen',
    mayNot: 'Weiterverkaufen, öffentlich verbreiten oder als eigenes Produkt ausgeben',
  },
  {
    component: 'Terrain API',
    holder: '© Alps BTE',
    may: 'Im Rahmen der Quote deines Plans abrufen; Key jederzeit neu erzeugen',
    mayNot: 'Key teilen oder weiterverkaufen, Quoten umgehen, API scrapen',
  },
  {
    component: 'TerraPlusMinus',
    holder: '© Build the Earth Germany, MIT; Anpassungen © Alps BTE',
    may: 'Nutzen, ändern und unter MIT weitergeben',
    mayNot: 'Copyright- und Lizenzhinweis entfernen',
  },
  {
    component: 'Terra--',
    holder: '© SmylerMC, MIT',
    may: 'Nutzen, ändern und unter MIT weitergeben',
    mayNot: 'Copyright- und Lizenzhinweis entfernen',
  },
  {
    component: 'Paper, FastAsyncWorldEdit',
    holder: '© PaperMC bzw. IntellectualSites, GPLv3',
    may: 'Alle Rechte nach der GPLv3 (nutzen, Quellcode einsehen und ändern, weitergeben)',
    mayNot: 'GPL-Rechte anderer einschränken; als proprietäre Software weitergeben',
  },
  {
    component: 'Geodaten swisstopo, basemap.at, Stadt Wien',
    holder: 'Jeweiliger Anbieter; OGD swisstopo bzw. CC BY 4.0',
    may: 'Zur Weltgenerierung nutzen, auch kommerziell',
    mayNot: 'Namensnennung entfernen; zusätzliche Einschränkungen behaupten',
  },
  {
    component: 'OpenStreetMap-Daten',
    holder: '© OpenStreetMap contributors, ODbL 1.0',
    may: 'Mit Namensnennung nutzen; abgeleitete Datenbanken unter ODbL weitergeben',
    mayNot: 'Share-alike umgehen; exklusive Rechte behaupten',
  },
  {
    component: 'Marke, Logo, Texte, Bilder des Shops',
    holder: '© Alps BTE bzw. jeweilige Urheber:innen',
    may: 'So, wie sie im Shop bereitgestellt werden, ansehen',
    mayNot: 'Marke für eigene Produkte nutzen; Texte oder Bilder weiterverwerten',
  },
  {
    component: 'Minecraft',
    holder: '© Mojang AB / Microsoft',
    may: 'Mit deiner eigenen Minecraft-Lizenz und nach der Minecraft-EULA nutzen',
    mayNot: 'Spieldateien weitergeben; offiziellen Anschein erwecken',
  },
];
