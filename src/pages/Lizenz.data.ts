// Rights overview for the single licence (Einmalkauf) on the licence page.

type Row = { use: string; scope: string };

export const RIGHTS: Row[] = [
  { use: 'Private, nicht-kommerzielle Nutzung', scope: 'Ja – zeitlich unbefristet' },
  { use: 'Betrieb auf einem eigenen oder gemieteten Server', scope: 'Ja – ein (1) Server' },
  { use: 'Mit Freund:innen auf diesem Server spielen und bauen', scope: 'Ja' },
  { use: 'Screenshots und Videos deiner Welt veröffentlichen', scope: 'Ja – mit Quellenangabe der Geodaten¹' },
  { use: 'Konfiguration des Servers anpassen', scope: 'Ja' },
  { use: 'Kommerzielle Nutzung', scope: 'Nein – nur nach gesonderter Vereinbarung' },
  { use: 'Weiterverkauf, Weitergabe oder Unterlizenzierung', scope: 'Nein' },
  { use: 'API-Key teilen oder veröffentlichen', scope: 'Nein' },
  { use: 'Daten oder Welt als Dataset weiterverbreiten', scope: 'Nein' },
  { use: 'Copyright-, Lizenz- oder Quellenhinweise entfernen', scope: 'Nein' },
];
