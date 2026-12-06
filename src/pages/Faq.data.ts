import type { AccordionItem } from '@/components/Accordion';
import { EMAILS } from '@/data/site';

export interface FaqCategory {
  id: 'produkt' | 'recht' | 'technik';
  eyebrow: string;
  title: string;
  highlight: string;
  items: AccordionItem[];
  links: { to: string; label: string }[];
}

export const FAQ: FaqCategory[] = [
  {
    id: 'produkt',
    eyebrow: 'Produkt',
    title: 'Fragen zum',
    highlight: 'Produkt',
    items: [
      {
        q: 'Brauche ich Minecraft Java Edition?',
        a: 'Ja. Das Spiel ist nicht enthalten. Du brauchst eine eigene, gültige Lizenz für Minecraft Java Edition, die du direkt bei Mojang/Microsoft erwirbst. Die Bedrock Edition (Konsole, Smartphone) wird nicht unterstützt.',
      },
      {
        q: 'Ist die Welt leer?',
        a: 'Ja. Es sind keine Bauwerke aus dem Alps-BTE-Community-Server enthalten. Die Landschaft – Gelände, Gebäudehüllen, Straßen und Gewässer – wird beim Erkunden aus offenen Geodaten generiert. Was du darauf baust, entscheidest du.',
      },
      {
        q: 'Welche Regionen sind abgedeckt?',
        a: 'Österreich, die Schweiz und Liechtenstein. Die kostenlose Demo ist auf eine kleine Region begrenzt (zum Beispiel einen Ausschnitt von Wien). Welche Datenquelle wo genutzt wird, steht auf der Seite „Datenquellen“.',
      },
      {
        q: 'Wie groß ist der Download?',
        a: 'Der Installer selbst ist klein. Die Welt wächst mit der Erkundung, weil Gebiete erst beim Betreten erzeugt werden. Plane mindestens etwa 2 GB freien Speicher ein, empfohlen sind 10 GB.',
      },
      {
        q: 'Kann ich mit Freund:innen spielen?',
        a: 'Ja – lokal, im LAN oder auf einem öffentlich erreichbaren Server. Für Spieler:innen außerhalb deines Netzwerks brauchst du eine Portfreigabe und etwas Netzwerkwissen. Wie viele Server du gleichzeitig betreiben darfst, hängt vom Plan ab (siehe „Preise“).',
      },
      {
        q: 'Welche Minecraft-Version wird unterstützt?',
        a: 'Minecraft Java Edition 1.21.x. Die genaue, getestete Version steht im README des Installers und auf der Produktseite unter „Systemanforderungen“.',
      },
      {
        q: 'Wie viel Arbeitsspeicher brauche ich?',
        a: 'Mindestens 4 GB RAM für den Server, empfohlen sind 8 GB. Dazu kommen Java 21, Windows 10/11, macOS 12+ oder Linux und eine Internetverbindung für die API.',
      },
      {
        q: 'Sind Bäume enthalten?',
        a: 'Nein. In Version 1 ist die Baumgenerierung deaktiviert, weil die verfügbaren Quellen zwischen den drei Ländern zu unterschiedlich sind. Eine einheitliche Lösung ist für später geplant.',
      },
      {
        q: 'Wie funktioniert die API?',
        a: 'Du authentifizierst dich mit deinem persönlichen API-Key (Bearer-Token) und rufst Kacheln für Terrain, Gebäude, Straßen, Wasser und Seegründe ab. Jeder Plan hat eine monatliche Quote für Requests und Datenvolumen. Endpunkte, Quoten und Fehlercodes erklärt die Seite „API“.',
      },
      {
        q: 'Was passiert bei Updates?',
        a: 'Beim World Pack sind Updates und API-Zugang 12 Monate inklusive, bei den API-Abos für die gesamte Laufzeit. Danach kannst du den API-Zugang optional verlängern; der Installer und deine bestehende Welt bleiben nutzbar.',
      },
      {
        q: 'Darf ich Terrain kommerziell nutzen?',
        a: 'Das hängt vom Plan ab. Demo, World Pack und Explorer sind für private, nicht kommerzielle Nutzung gedacht. Builder erlaubt eine kleine kommerzielle Nutzung, Studio die kommerzielle Nutzung; größere Projekte regeln wir individuell (B2B). Die genauen Grenzen stehen auf der Seite „Lizenz & AGB“.',
      },
      {
        q: 'Was ist mit den Bauwerken auf den Bildern?',
        a: 'Das sind Beispiele aus dem Alps-BTE-Community-Server, gebaut von der Community über mehrere Jahre. Sie sind nicht im Produkt enthalten und jedes dieser Bilder ist entsprechend gekennzeichnet.',
      },
    ],
    links: [
      { to: '/produkt', label: 'Produkt & Systemanforderungen' },
      { to: '/api', label: 'API-Dokumentation (Demo)' },
      { to: '/preise', label: 'Preise & Pläne' },
      { to: '/quellen', label: 'Datenquellen' },
    ],
  },
  {
    id: 'recht',
    eyebrow: 'Recht',
    title: 'Fragen zu',
    highlight: 'Lizenz & Recht',
    items: [
      {
        q: 'Welche Lizenz bekomme ich?',
        a: 'Ein einfaches, nicht exklusives und nicht übertragbares Nutzungsrecht an Installer, Welt-Konfiguration und API-Zugang im Rahmen deines Plans. Exklusive Rechte an den Geodaten erwirbst du nicht – diese bleiben bei den jeweiligen Datenanbietern. Details auf der Seite „Lizenz & AGB“.',
      },
      {
        q: 'Darf ich die Welt oder den Installer weiterverkaufen?',
        a: 'Nein. Du darfst Installer, Welt und Konfiguration nicht weiterverkaufen oder als eigenes Produkt verbreiten.',
      },
      {
        q: 'Darf ich meinen API-Key teilen?',
        a: 'Nein. API-Keys sind persönlich und nicht übertragbar. Du darfst sie weder weitergeben noch öffentlich zugänglich machen (z. B. in einem öffentlichen Repository). Wenn ein Key bekannt wird, rotiere ihn sofort im Konto.',
      },
      {
        q: 'Unter welchen Lizenzen stehen die Geodaten?',
        a: 'swisstopo-Daten unter den Open-Government-Data-Bedingungen von swisstopo, basemap.at und die Daten der Stadt Wien unter CC BY 4.0, OpenStreetMap unter der ODbL (mit Share-alike-Pflicht für abgeleitete Datenbanken). Die Namensnennungen musst du beibehalten. Alle Quellen listet die Seite „Datenquellen“.',
      },
      {
        q: 'Ist das ein offizielles Minecraft-Produkt?',
        a: 'Nein. Kein offizielles Minecraft-Produkt. Nicht von Mojang oder Microsoft genehmigt oder mit ihnen verbunden. Minecraft ist eine Marke von Mojang Synergies AB.',
      },
      {
        q: 'Ist das ein offizieller BuildTheEarth-Shop?',
        a: 'Nein. Alps BTE ist ein regionales Team des BuildTheEarth-Projekts; BuildTheEarth selbst ist ein Community-Projekt ohne eigene Rechtsform. Anbieter dieses Shops ist der österreichische Verein Alps BTE – mehr dazu unter „Über uns“ und im „Impressum“.',
      },
      {
        q: 'Wie widerrufe ich einen Kauf?',
        a: 'Als Verbraucher:in hast du grundsätzlich 14 Tage Widerrufsrecht. Bei digitalen Inhalten erlischt es, wenn du im Checkout ausdrücklich zustimmst, dass wir vor Ablauf der Frist liefern, und bestätigst, dass du dadurch dein Widerrufsrecht verlierst (§ 18 Abs 1 Z 11 FAGG). Den Widerruf erklärst du per E-Mail, über das Muster-Widerrufsformular oder die Widerrufsfunktion im Konto. Alles Weitere steht auf der Seite „Lizenz & AGB“ im Abschnitt Widerruf.',
      },
      {
        q: 'Wie kündige ich ein Abo?',
        a: 'API-Abos sind monatlich zum Ende des Abrechnungszeitraums kündbar – im Konto mit einem Klick oder per E-Mail. Nach Vertragsende wird der API-Key deaktiviert. Das World Pack ist eine Einmalzahlung und muss nicht gekündigt werden.',
      },
      {
        q: 'Was passiert mit meinen Daten?',
        a: 'Dein Minecraft-Server läuft bei dir – Spielerdaten erhalten wir nicht. Wir verarbeiten nur, was für Konto, Bestellung, Rechnung, API-Abrechnung und Support nötig ist. Zwecke, Rechtsgrundlagen, Speicherdauer und deine Rechte erklärt die „Datenschutzerklärung“. Im Demo-Shop werden keine Daten übermittelt.',
      },
      {
        q: 'Ist diese Website barrierefrei?',
        a: 'Wir orientieren uns an WCAG 2.2 Stufe AA: Tastaturbedienung, sichtbarer Fokus, ausreichende Kontraste, beschriftete Formulare und Alternativtexte. Bekannte Einschränkungen und wie du uns Barrieren meldest, steht in der „Erklärung zur Barrierefreiheit“.',
      },
    ],
    links: [
      { to: '/lizenz', label: 'Lizenz & AGB' },
      { to: '/lizenz#widerruf', label: 'Widerruf' },
      { to: '/quellen', label: 'Datenquellen & Lizenzen' },
      { to: '/datenschutz', label: 'Datenschutzerklärung' },
      { to: '/barrierefreiheit', label: 'Erklärung zur Barrierefreiheit' },
      { to: '/impressum', label: 'Impressum' },
    ],
  },
  {
    id: 'technik',
    eyebrow: 'Technik',
    title: 'Fragen zur',
    highlight: 'Technik',
    items: [
      {
        q: 'Der Installer funktioniert nicht. Was tun?',
        a: `Prüfe zuerst, ob Java 21 installiert ist und ob dein Betriebssystem unterstützt wird (Windows 10/11, macOS 12+, Linux). Häufige Ursachen sind außerdem eine Firewall, die den Download von Paper blockiert, oder zu wenig freier Speicher. Hilft das nicht, schreib uns an ${EMAILS.office} mit Betriebssystem und Fehlermeldung.`,
      },
      {
        q: 'Mein API-Key ist ungültig.',
        a: 'Prüfe im Konto, ob der Key aktiv ist und vollständig kopiert wurde. Nach einer Rotation ist der alte Key sofort ungültig. Fehler 401 bedeutet „Key fehlt oder ist ungültig“, 403 „Region oder Plan nicht freigeschaltet“, 429 „Quote überschritten“.',
      },
      {
        q: 'Der Server laggt.',
        a: 'Weise dem Server mehr Arbeitsspeicher zu (8 GB empfohlen), reduziere die Sichtweite und prüfe zusätzlich installierte Plugins. Das Generieren neuer Gebiete braucht anfangs mehr Leistung; bereits erkundete Bereiche laufen flüssiger. Bleibt das Problem, hilft dir unser Support.',
      },
      {
        q: 'Welche Plugins sind dabei?',
        a: 'TerraPlusMinus und Terra-- (beide MIT-Lizenz) für die Weltgenerierung aus Geodaten. Paper und FastAsyncWorldEdit (GPLv3) bündeln wir nicht mit, sondern der Installer lädt sie von den offiziellen Quellen. Die vollständige Liste mit Lizenzen steht auf der Seite „Datenquellen“ im Abschnitt Open Source.',
      },
      {
        q: 'Kann ich eigene Plugins hinzufügen?',
        a: 'Ja, auf eigene Verantwortung. Prüfe die Kompatibilität mit deiner Paper-Version und mit TerraPlusMinus und mach vorher ein Backup. Für Probleme durch Fremd-Plugins können wir keinen Support garantieren.',
      },
      {
        q: 'Wie mache ich ein Backup?',
        a: 'Stoppe den Server und kopiere regelmäßig den Weltordner sowie die Konfigurationsdateien an einen sicheren Ort. Für Backups deiner Welt und Serverdaten bist du selbst verantwortlich – wir haben keinen Zugriff auf deinen Server.',
      },
    ],
    links: [
      { to: '/produkt', label: 'Installation & Systemanforderungen' },
      { to: '/api', label: 'API-Fehlercodes' },
      { to: '/konto', label: 'Konto & API-Key (Demo)' },
      { to: '/quellen#open-source', label: 'Open-Source-Komponenten' },
    ],
  },
];
