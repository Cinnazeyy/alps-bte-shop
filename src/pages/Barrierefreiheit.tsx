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
        lead="Der Shop soll mit Tastatur, Screenreader, Vergrößerung und am Smartphone gut nutzbar sein."
      />
      <LegalLayout toc={TOC} version="1.0">
        <Sec id="geltungsbereich" n={1} title="Geltungsbereich">
          <p>
            Der Verein {VEREIN.name} („{VEREIN.short}“) ist bemüht, seine Website nach den{' '}
            <ExternalLink href="https://www.w3.org/TR/WCAG22/">WCAG 2.2</ExternalLink> (Stufe AA) bzw. EN 301 549
            barrierefrei zu gestalten. Die Erklärung gilt für die Website und den Demo-Shop „Alps BTE Terrain“ mit allen
            Unterseiten, Formularen und dem Checkout – nicht für das Spiel Minecraft selbst. Sie folgt dem Aufbau der
            Mustererklärung nach dem Web-Zugänglichkeits-Gesetz (WZG).
          </p>
        </Sec>

        <Sec id="vereinbarkeit" n={2} title="Stand der Vereinbarkeit mit den Anforderungen">
          <p>
            Diese Website ist mit WCAG 2.2 Level AA und EN 301 549 <strong>teilweise vereinbar</strong>. Navigation,
            Produkt- und Preisinformationen, Rechtstexte, Formulare, Checkout und Cookie-Einstellungen sind barrierefrei
            nutzbar; Ausnahmen siehe unten.
          </p>
        </Sec>

        <Sec id="nicht-barrierefrei" n={3} title="Nicht barrierefreie Inhalte">
          <ul>
            <li>
              <strong>YouTube-Player:</strong> Bedienelemente und Untertitel liegen außerhalb unseres Einflusses.
              Alternative: das Video direkt auf <ExternalLink href={LINKS.youtubeWatch}>YouTube</ExternalLink>.
            </li>
            <li>
              <strong>Screenshots:</strong> Alternativtexte beschreiben die Bauwerke, können aber nicht alle Details
              wiedergeben. Die Bilder sind für die Nutzung des Shops nicht notwendig.
            </li>
            <li>
              <strong>Demo-Formulare</strong> (Checkout, Kontakt) wurden noch nicht mit allen Screenreader-Browser-
              Kombinationen getestet.
            </li>
            <li>
              <strong>Rechtstexte</strong> enthalten Fachbegriffe; es gibt keine Fassung in Leichter Sprache und keine
              ÖGS-Videos.
            </li>
          </ul>
        </Sec>

        <Sec id="massnahmen" n={4} title="Umgesetzte Maßnahmen">
          <ul>
            <li>Semantisches HTML mit Landmarks, eine H1 pro Seite, logische Überschriften, Skip-Link.</li>
            <li>Vollständige Tastaturbedienung ohne Tastaturfallen, gut sichtbarer Fokus.</li>
            <li>Kontraste ≥ 4,5 : 1 (Text) bzw. 3 : 1 (große Schrift, Bedienelemente); Information nie nur über Farbe.</li>
            <li>Alternativtexte für inhaltliche Bilder; dekorative Grafiken sind ausgeblendet.</li>
            <li>Formulare mit sichtbaren Labels, <code>autocomplete</code>, verknüpften Fehlertexten und Fehlerzusammenfassung; Statusmeldungen über Live-Regionen.</li>
            <li>Tabellen mit Beschriftung und Kopfzellen.</li>
            <li>Kein Autoplay; Video erst nach Klick; „Bewegung reduzieren“ wird beachtet.</li>
            <li>Cookie-Banner ohne Blockade; „Alle ablehnen“ gleichwertig zu „Alle akzeptieren“.</li>
            <li><code>lang="de"</code>, eindeutige Seitentitel, responsiv ab 320 px, Zoom bis 400 %, Klickflächen ≥ 24 × 24 px.</li>
          </ul>
        </Sec>

        <Sec id="erstellung" n={5} title="Erstellung dieser Erklärung">
          <p>
            Erstellt am {LEGAL_DATE} durch Selbstbewertung nach WCAG 2.2 AA: automatisierte Tests (axe DevTools, WAVE,
            Lighthouse), manuelle Tastaturprüfung, Stichproben mit NVDA und VoiceOver sowie Prüfung bei 200 %/400 % Zoom
            und 320 px Breite. Überprüfung bei wesentlichen Änderungen, mindestens jährlich.
          </p>
        </Sec>

        <Sec id="feedback" n={6} title="Feedback und Kontakt">
          <p>
            Barriere gefunden oder Inhalt in anderer Form benötigt? Schreib an{' '}
            <a href={feedbackMail}>{EMAILS.office}</a> (Betreff „Barrierefreiheit“) oder nutze das{' '}
            <Link to="/kontakt">Kontaktformular</Link>. Wir bestätigen den Eingang in der Regel binnen 14 Tagen und
            antworten spätestens nach zwei Monaten.
          </p>
        </Sec>

        <Sec id="durchsetzung" n={7} title="Durchsetzungsverfahren">
          <ul>
            <li>
              <strong>Barrierefreiheitsgesetz (BaFG):</strong> Seit 28. Juni 2025 gelten Anforderungen für Dienstleistungen
              im elektronischen Geschäftsverkehr. Beschwerden nimmt das{' '}
              <ExternalLink href="https://www.sozialministeriumservice.gv.at">Sozialministeriumservice</ExternalLink>{' '}
              als Marktüberwachungsbehörde entgegen.
            </li>
            <li>
              <strong>Schlichtung nach dem BGStG:</strong> Bei Diskriminierung aufgrund einer Behinderung kannst du beim
              Sozialministeriumservice ein kostenloses Schlichtungsverfahren beantragen (Voraussetzung für eine Klage).
            </li>
          </ul>
          <p>
            <strong>Hinweis:</strong> Kleinstunternehmen (unter 10 Beschäftigte und höchstens 2 Mio. € Umsatz oder
            Bilanzsumme) sind von den Dienstleistungsanforderungen des BaFG ausgenommen; das trifft auf den Verein
            voraussichtlich zu. Wir halten WCAG 2.2 AA trotzdem freiwillig ein. Das WZG-Beschwerdeverfahren (FFG) gilt
            nur für öffentliche Stellen.
          </p>
        </Sec>
      </LegalLayout>
    </>
  );
}
