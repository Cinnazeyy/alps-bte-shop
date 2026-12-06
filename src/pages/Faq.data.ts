import type { AccordionItem } from '@/components/Accordion';
import { DISCLAIMERS, EMAILS } from '@/data/site';

export interface FaqCategory {
  id: 'produkt' | 'recht' | 'technik';
  title: string;
  highlight: string;
  items: AccordionItem[];
}

export const FAQ: FaqCategory[] = [
  {
    id: 'produkt',
    title: 'Fragen zum',
    highlight: 'Produkt',
    items: [
      {
        q: 'Brauche ich Minecraft Java Edition?',
        a: 'Ja. Das Spiel ist nicht enthalten; du brauchst eine eigene, gültige Lizenz für Minecraft Java Edition von Mojang/Microsoft. Die Bedrock Edition wird nicht unterstützt.',
      },
      {
        q: 'Ist die Welt leer? Was ist mit den Bauwerken auf den Bildern?',
        a: 'Die Welt ist leer: Gelände, Gebäudehüllen, Straßen und Gewässer werden beim Erkunden aus offenen Geodaten erzeugt. Die Bauwerke auf den Bildern sind Beispiele aus dem Alps-BTE-Community-Server und nicht im Produkt enthalten.',
      },
      {
        q: 'Welche Regionen sind abgedeckt?',
        a: 'Österreich, die Schweiz und Liechtenstein. Die kostenlose Demo ist auf eine kleine Region begrenzt. Welche Datenquelle wo genutzt wird, steht auf der Seite „Datenquellen“.',
      },
      {
        q: 'Ist das ein offizielles Minecraft- oder BuildTheEarth-Produkt?',
        a: `Nein. ${DISCLAIMERS.minecraft} ${DISCLAIMERS.bte} Anbieter ist der österreichische Verein Alps BTE (siehe „Impressum“).`,
      },
    ],
  },
  {
    id: 'recht',
    title: 'Fragen zu',
    highlight: 'Lizenz & Recht',
    items: [
      {
        q: 'Darf ich Terrain kommerziell nutzen?',
        a: 'Das hängt vom Plan ab: Demo, World Pack und Explorer sind nur für private, nicht kommerzielle Nutzung. Builder erlaubt eine kleine, Studio die kommerzielle Nutzung; größere Projekte regeln wir individuell. Die genauen Grenzen stehen unter „Lizenz & AGB“.',
      },
      {
        q: 'Darf ich die Welt oder den Installer weiterverkaufen?',
        a: 'Nein. Du erhältst ein einfaches, nicht übertragbares Nutzungsrecht. Installer, Welt und Konfiguration darfst du weder weiterverkaufen noch als eigenes Produkt verbreiten; API-Keys sind persönlich.',
      },
      {
        q: 'Wie widerrufe ich einen Kauf?',
        a: `Als Verbraucher:in hast du grundsätzlich 14 Tage Widerrufsrecht. Bei digitalen Inhalten erlischt es, wenn du im Checkout ausdrücklich der Lieferung vor Fristablauf zustimmst und bestätigst, dass du dadurch dein Widerrufsrecht verlierst (§ 18 Abs 1 Z 11 FAGG). Den Widerruf erklärst du per E-Mail an ${EMAILS.office} oder per Post, zum Beispiel mit dem Muster-Widerrufsformular unter „Lizenz & AGB“.`,
      },
      {
        q: 'Wie kündige ich ein Abo?',
        a: `API-Abos sind monatlich zum Ende des Abrechnungszeitraums kündbar – per E-Mail an ${EMAILS.office}. Danach wird der API-Key deaktiviert. Das World Pack ist eine Einmalzahlung und muss nicht gekündigt werden.`,
      },
      {
        q: 'Unter welchen Lizenzen stehen die Geodaten?',
        a: 'swisstopo-Daten unter den Open-Government-Data-Bedingungen von swisstopo, basemap.at und Stadt Wien unter CC BY 4.0, OpenStreetMap unter der ODbL. Die Namensnennungen musst du beibehalten. Alle Quellen listet die Seite „Datenquellen“.',
      },
      {
        q: 'Was passiert mit meinen Daten?',
        a: 'Dein Minecraft-Server läuft bei dir – Spielerdaten erhalten wir nicht. Wir verarbeiten nur, was für Bestellung, Rechnung, API-Abrechnung und Support nötig ist; Details in der „Datenschutzerklärung“. Im Demo-Shop werden keine Daten übermittelt.',
      },
    ],
  },
  {
    id: 'technik',
    title: 'Fragen zur',
    highlight: 'Technik',
    items: [
      {
        q: 'Welche Systemvoraussetzungen gibt es?',
        a: 'Minecraft Java Edition 1.21.x, Java 21, Windows 10/11, macOS 12+ oder Linux, mindestens 4 GB RAM für den Server (empfohlen 8 GB), etwa 2 GB freier Speicher (empfohlen 10 GB) und eine Internetverbindung für die API.',
      },
      {
        q: 'Wie funktioniert die API?',
        a: 'Du authentifizierst dich mit deinem persönlichen API-Key und rufst Kacheln für Terrain, Gebäude, Straßen, Wasser und Seegründe ab. Der Key wird auf der Bestellbestätigung angezeigt und per E-Mail zugeschickt. Jeder Plan hat eine monatliche Quote; Details auf der Seite „API“.',
      },
    ],
  },
];
