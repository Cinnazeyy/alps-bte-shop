// Rechte-Matrix for the licence page. Values follow PLANS in @/data/site.

export const MATRIX_PLANS = ['Demo', 'World Pack', 'Explorer', 'Builder', 'Studio'] as const;

type Row = { right: string; values: [string, string, string, string, string] };

export const PLAN_MATRIX: Row[] = [
  { right: 'Preis', values: ['0 €', '39 € einmalig', '9,90 €/Monat', '24,90 €/Monat', '79 €/Monat'] },
  { right: 'Gebiet', values: ['Wien 10 × 10 km', 'AT, CH, LI', 'AT, CH, LI', 'AT, CH, LI', 'AT, CH, LI'] },
  { right: 'Private Nutzung, Welt bebauen, Mitspieler:innen', values: ['Ja', 'Ja', 'Ja', 'Ja', 'Ja'] },
  { right: 'Kommerzielle Nutzung', values: ['Nein', 'Nein', 'Nein', 'Ja, klein¹', 'Ja²'] },
  { right: 'Anzahl Server', values: ['1', '1', '1', '3', '10'] },
  {
    right: 'API-Quote pro Monat',
    values: ['1.000 Requests', '100.000 / 5 GB (12 Monate)', '100.000 / 5 GB', '500.000 / 25 GB', '2 Mio. / 100 GB'],
  },
  { right: 'Screenshots/Videos veröffentlichen³', values: ['Ja', 'Ja', 'Ja', 'Ja, auch monetarisiert', 'Ja, auch monetarisiert'] },
  { right: 'Weitergabe von Welt, Installer oder API-Key', values: ['Nein', 'Nein', 'Nein', 'Nein', 'Nur mit B2B-Vertrag'] },
  { right: 'Updates', values: ['–', '12 Monate', 'laufend', 'laufend', 'laufend'] },
];
