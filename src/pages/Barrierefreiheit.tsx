import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { PageHero } from '@/components/PageHero';
import { LegalLayout, type TocItem } from '@/components/LegalLayout';
import { ExternalLink } from '@/components/ExternalLink';
import { usePageTitle } from '@/hooks/usePageTitle';
import { EMAILS, LEGAL_DATE, LINKS, VEREIN } from '@/data/site';

const TOC: TocItem[] = [
  { id: 'geltungsbereich', label: 'Geltungsbereich' },
  { id: 'vereinbarkeit', label: 'Stand der Vereinbarkeit' },
  { id: 'nicht-barrierefrei', label: 'Nicht barrierefreie Inhalte' },
  { id: 'massnahmen', label: 'Umgesetzte Maßnahmen' },
  { id: 'erstellung', label: 'Erstellung dieser Erklärung' },
  { id: 'feedback', label: 'Feedback und Kontakt' },
  { id: 'durchsetzung', label: 'Durchsetzungsverfahren' },
  { id: 'bafg', label: 'Hinweis zum BaFG' },
  { id: 'produkt', label: 'Abgrenzung zum Produkt' },
];

function Sec({ id, n, title, children }: { id: string; n: number; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`}>
        {n}. {title}
      </h2>
      {children}
    </section>
  );
}

const feedbackMail = `mailto:${EMAILS.office}?subject=${encodeURIComponent('Barrierefreiheit')}`;

export default function Barrierefreiheit() {
  usePageTitle('Erklärung zur Barrierefreiheit');

  return (
    <>
      <PageHero
        title="Erklärung zur"
        highlight="Barrierefreiheit"
        lead="Eine Website für alle: Der Shop soll mit Tastatur, Screenreader, Vergrößerung oder auf dem Smartphone gleichermaßen gut nutzbar sein."
      />
      <LegalLayout toc={TOC} version="1.0">
        <Sec id="geltungsbereich" n={1} title="Geltungsbereich">
          <p>
            Der Verein {VEREIN.name} („{VEREIN.short}“) ist bemüht, seine Website im Einklang mit den Anforderungen an
            barrierefreie Informations- und Kommunikationstechnik zugänglich zu machen. Maßstab sind die{' '}
            <ExternalLink href="https://www.w3.org/TR/WCAG22/">
              Web Content Accessibility Guidelines (WCAG) 2.2
            </ExternalLink>{' '}
            auf Konformitätsstufe AA bzw. die harmonisierte europäische Norm EN 301 549.
          </p>
          <p>
            Diese Erklärung gilt für die Website und den Demo-Shop „Alps BTE Terrain“ mit allen Unterseiten, Formularen,
            Checkout und Kundenkonto. Sie orientiert sich am Aufbau der Mustererklärung zur Barrierefreiheit nach dem
            Web-Zugänglichkeits-Gesetz (WZG), obwohl der Verein keine öffentliche Stelle ist.
          </p>
        </Sec>

        <Sec id="vereinbarkeit" n={2} title="Stand der Vereinbarkeit mit den Anforderungen">
          <p>
            Diese Website ist mit WCAG 2.2 Level AA und EN 301 549 <strong>teilweise vereinbar</strong>. Die
            Kernfunktionen – Navigation, Produkt- und Preisinformationen, Rechtstexte, Formulare, Checkout und
            Cookie-Einstellungen – sind nach unserer Prüfung barrierefrei nutzbar. Die unten aufgeführten Inhalte
            erfüllen die Anforderungen nicht oder nicht vollständig.
          </p>
        </Sec>

        <Sec id="nicht-barrierefrei" n={3} title="Nicht barrierefreie Inhalte">
          <ul>
            <li>
              <strong>YouTube-Player:</strong> Das eingebettete Video läuft im Player von YouTube. Dessen Bedienelemente
              und Untertitel liegen außerhalb unseres Einflusses und sind nicht in allen Punkten vollständig zugänglich.
              Alternative: Das Video ist auch direkt auf{' '}
              <ExternalLink href={LINKS.youtubeWatch}>YouTube</ExternalLink> abrufbar, wo Untertitel und
              Player-Einstellungen zur Verfügung stehen.
            </li>
            <li>
              <strong>Screenshots von Community-Bauwerken:</strong> Die Bilder haben beschreibende Alternativtexte. Die
              vielen architektonischen Details eines Minecraft-Nachbaus lassen sich in einem Alternativtext aber nicht
              vollständig wiedergeben. Die Bilder sind Beispiele; für die Nutzung des Shops sind sie nicht notwendig.
            </li>
            <li>
              <strong>Demo-Formulare:</strong> Checkout, Konto und Kontaktformular sind Simulationen. Sie haben
              sichtbare Beschriftungen und Fehlermeldungen, wurden aber noch nicht mit allen Kombinationen aus
              Screenreader und Browser getestet.
            </li>
            <li>
              <strong>Komplexität der Rechtstexte:</strong> Datenschutzerklärung, Lizenzbedingungen und Impressum
              enthalten notwendigerweise Fachbegriffe. Wir haben sie gegliedert und mit Inhaltsverzeichnissen versehen,
              eine vereinfachte Fassung gibt es aber nicht.
            </li>
            <li>
              <strong>Keine Leichte Sprache und keine ÖGS-Videos:</strong> Inhalte in Leichter Sprache oder
              Gebärdensprachvideos (Österreichische Gebärdensprache) stehen derzeit nicht zur Verfügung.
            </li>
          </ul>
          <p>
            Hinweis: Der rote Balken hinter einzelnen Überschriftenwörtern ist rein dekorativ. Er trägt keine
            Information, die nicht auch im Text steht.
          </p>
        </Sec>

        <Sec id="massnahmen" n={4} title="Umgesetzte Maßnahmen">
          <ul>
            <li>Semantisches HTML mit Landmarks (Kopfbereich, Navigation, Hauptinhalt, Fußbereich) und genau einer H1 pro Seite mit logischer Überschriftenhierarchie.</li>
            <li>Skip-Link „Zum Inhalt springen“ als erstes fokussierbares Element.</li>
            <li>Vollständige Tastaturbedienung ohne Tastaturfallen; das mobile Menü schließt mit Escape.</li>
            <li>Gut sichtbarer Fokusrahmen, der nicht von fixierten Elementen verdeckt wird.</li>
            <li>Farbkontraste von mindestens 4,5 : 1 für Text und 3 : 1 für große Schrift und Bedienelemente; Informationen werden nie nur über Farbe vermittelt.</li>
            <li>Alternativtexte für alle inhaltlichen Bilder; dekorative Grafiken und Icons sind für Screenreader ausgeblendet.</li>
            <li>Formulare mit sichtbaren Beschriftungen, Pflichtfeld-Kennzeichnung, <code>autocomplete</code>-Attributen, verknüpften Hinweis- und Fehlertexten sowie einer Fehlerzusammenfassung.</li>
            <li>Statusmeldungen werden Screenreadern über Live-Regionen angesagt.</li>
            <li>Tabellen mit Beschriftung und Kopfzellen; lange Tabellen sind horizontal scrollbar und per Tastatur erreichbar.</li>
            <li>Bewegungen und Animationen werden reduziert, wenn im Betriebssystem „Bewegung reduzieren“ aktiviert ist.</li>
            <li>Kein Autoplay von Video oder Audio; das Video wird erst nach Klick geladen.</li>
            <li>Das Cookie-Banner blockiert die Seite nicht und ist vollständig per Tastatur bedienbar; „Alle ablehnen“ ist gleichwertig zu „Alle akzeptieren“.</li>
            <li>Die Seitensprache ist als Deutsch ausgezeichnet (<code>lang="de"</code>), jede Seite hat einen eindeutigen Titel.</li>
            <li>Responsives Layout ab 320 px Breite; Vergrößerung bis 400 % ohne Informationsverlust und ohne horizontales Scrollen des Seiteninhalts.</li>
            <li>Klickflächen von mindestens 24 × 24 px; FAQ und Kontakt sind auf jeder Seite an gleicher Stelle im Fußbereich erreichbar.</li>
          </ul>
        </Sec>

        <Sec id="erstellung" n={5} title="Erstellung dieser Erklärung">
          <p>Diese Erklärung wurde am {LEGAL_DATE} erstellt.</p>
          <p>Die Bewertung beruht auf folgender Methode:</p>
          <ul>
            <li>Selbstbewertung durch den Verein anhand der Erfolgskriterien von WCAG 2.2 Level AA,</li>
            <li>automatisierte Prüfungen mit axe DevTools, WAVE und Lighthouse,</li>
            <li>manuelle Prüfung der Tastaturbedienung (Tab, Umschalt+Tab, Enter, Leertaste, Escape),</li>
            <li>Stichproben mit Screenreader (NVDA unter Windows, VoiceOver unter macOS),</li>
            <li>Prüfung bei 200 % und 400 % Vergrößerung sowie bei 320 px Viewport-Breite.</li>
          </ul>
          <p>Die Erklärung wird bei wesentlichen Änderungen der Website, spätestens jedoch jährlich, überprüft.</p>
        </Sec>

        <Sec id="feedback" n={6} title="Feedback und Kontakt">
          <p>
            Ist dir eine Barriere aufgefallen, oder brauchst du einen Inhalt in einer anderen Form? Schreib uns an{' '}
            <a href={feedbackMail}>{EMAILS.office}</a> mit dem Betreff „Barrierefreiheit“ oder nutze unser{' '}
            <Link to="/kontakt">Kontaktformular</Link>. Bitte beschreibe kurz, auf welcher Seite das Problem auftritt
            und welche Hilfsmittel du verwendest.
          </p>
          <p>
            Wir bestätigen den Eingang deiner Nachricht in der Regel innerhalb von 14 Tagen und beantworten sie
            spätestens innerhalb von zwei Monaten.
          </p>
        </Sec>

        <Sec id="durchsetzung" n={7} title="Durchsetzungsverfahren">
          <p>
            Wenn du mit unserer Antwort nicht zufrieden bist oder innerhalb von zwei Monaten keine Antwort erhältst,
            stehen dir folgende Wege offen:
          </p>
          <ul>
            <li>
              <strong>Barrierefreiheitsgesetz (BaFG):</strong> Seit 28. Juni 2025 gelten in Österreich
              Barrierefreiheitsanforderungen für bestimmte Produkte und Dienstleistungen privater Anbieter, darunter
              Dienstleistungen im elektronischen Geschäftsverkehr. Zuständige Marktüberwachungsbehörde ist das{' '}
              <ExternalLink href="https://www.sozialministeriumservice.gv.at">Sozialministeriumservice</ExternalLink>,
              bei dem du Beschwerden über nicht barrierefreie Dienstleistungen einbringen kannst.
            </li>
            <li>
              <strong>Schlichtungsverfahren nach dem Behindertengleichstellungsgesetz (BGStG):</strong> Bei einer
              Diskriminierung aufgrund einer Behinderung kannst du beim Sozialministeriumservice ein kostenloses
              Schlichtungsverfahren beantragen. Es ist Voraussetzung für eine spätere Klage nach dem BGStG.
            </li>
          </ul>
          <p>
            Das Beschwerdeverfahren nach dem Web-Zugänglichkeits-Gesetz (Beschwerdestelle bei der FFG) gilt nur für
            öffentliche Stellen und ist auf den Verein nicht anwendbar.
          </p>
        </Sec>

        <Sec id="bafg" n={8} title="Hinweis zum Barrierefreiheitsgesetz">
          <p>
            Kleinstunternehmen – weniger als 10 Beschäftigte und höchstens 2 Mio. € Jahresumsatz oder Jahresbilanzsumme
            – sind von den Barrierefreiheitsanforderungen des BaFG für Dienstleistungen ausgenommen. Der Verein fällt
            nach unserer Einschätzung unter diese Ausnahme. Wir verpflichten uns trotzdem freiwillig zur Konformität mit
            WCAG 2.2 Level AA, weil eine barrierefreie Website für alle besser ist.
          </p>
        </Sec>

        <Sec id="produkt" n={9} title="Abgrenzung zum Produkt">
          <p>
            Diese Erklärung gilt für die Website und den Shop. Das verkaufte Produkt – eine Minecraft-Welt mit
            Server-Software – und das Spiel Minecraft selbst sind nicht Gegenstand dieser Erklärung. Für die
            Barrierefreiheit des Spiels ist dessen Hersteller zuständig; Minecraft ist nicht in allen Bereichen
            barrierefrei. Systemanforderungen und Hinweise zur Nutzung findest du auf der{' '}
            <Link to="/produkt">Produktseite</Link> und in den <Link to="/faq#technik">FAQ</Link>.
          </p>
        </Sec>
      </LegalLayout>
    </>
  );
}
