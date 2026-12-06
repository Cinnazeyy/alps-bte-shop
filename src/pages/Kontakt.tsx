import { useRef, useState, type ChangeEvent, type FormEvent, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, HelpCircle, Mail, MapPin, MessagesSquare, Newspaper, ShieldCheck } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { DemoNotice } from '@/components/DemoNotice';
import { ExternalLink } from '@/components/ExternalLink';
import { Button } from '@/components/Button';
import { usePageTitle } from '@/hooks/usePageTitle';
import { EMAILS, LINKS, VEREIN } from '@/data/site';
import styles from './Kontakt.module.scss';

const SUBJECTS = ['Support', 'Produkt', 'Lizenz & Recht', 'Datenschutz', 'Barrierefreiheit', 'Presse', 'Sonstiges'];

type FieldName = 'name' | 'email' | 'subject' | 'message' | 'privacy';
interface Values {
  name: string;
  email: string;
  subject: string;
  message: string;
  privacy: boolean;
  website: string; // honeypot
}
type Errors = Partial<Record<FieldName, string>>;

const EMPTY: Values = { name: '', email: '', subject: '', message: '', privacy: false, website: '' };
const ORDER: FieldName[] = ['name', 'email', 'subject', 'message', 'privacy'];
const fid = (f: FieldName) => `kontakt-${f}`;

function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = 'Bitte gib deinen Namen an.';
  if (!v.email.trim()) e.email = 'Bitte gib deine E-Mail-Adresse an.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim()))
    e.email = 'Bitte gib eine gültige E-Mail-Adresse an, zum Beispiel name@beispiel.at.';
  if (!v.subject) e.subject = 'Bitte wähle einen Betreff.';
  if (!v.message.trim()) e.message = 'Bitte schreib uns eine Nachricht.';
  else if (v.message.trim().length < 10) e.message = 'Die Nachricht ist zu kurz – bitte mindestens 10 Zeichen.';
  if (!v.privacy) e.privacy = 'Bitte bestätige, dass du die Datenschutzerklärung zur Kenntnis genommen hast.';
  return e;
}

export default function Kontakt() {
  usePageTitle('Kontakt');
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false); // validation attempted at least once
  const [sent, setSent] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);

  const update = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const next = {
      ...values,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    } as Values;
    setValues(next);
    if (sent) setSent(false);
    // Once the user tried to submit, re-validate live so fixed errors disappear.
    if (submitted) setErrors(validate(next));
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // Demo: nothing is ever transmitted.
    const errs = validate(values);
    setSubmitted(true);
    setErrors(errs);
    if (Object.keys(errs).length) {
      setSent(false);
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    // A real backend would silently discard requests with a filled honeypot (`website`).
    // In the demo nothing is sent in any case – we only show the status message.
    setValues(EMPTY);
    setSubmitted(false);
    setSent(true);
  };

  const focusField = (f: FieldName) => (ev: MouseEvent<HTMLAnchorElement>) => {
    ev.preventDefault();
    document.getElementById(fid(f))?.focus();
  };

  const errorIds = ORDER.filter((f) => errors[f]);
  const describe = (f: FieldName, hint?: boolean) =>
    [hint ? `${fid(f)}-hint` : '', errors[f] ? `${fid(f)}-error` : ''].filter(Boolean).join(' ') || undefined;

  return (
    <>
      <PageHero
        title="Rede mit"
        highlight="uns."
        lead="Fragen zum Produkt, zur Lizenz, zum Datenschutz oder zur Barrierefreiheit? Schreib uns – wir antworten in der Regel innerhalb von zwei Werktagen."
      />

      <section className="section" aria-labelledby="form-h">
        <div className={`container ${styles.grid}`}>
          <div className={styles.formCol}>
            <h2 id="form-h" className={styles.h2}>
              Kontaktformular
            </h2>
            <DemoNotice>
              Dieses Formular ist eine Demo im Rahmen der Lehrveranstaltung „Daten- und Informatikrecht“ (TU Wien). Deine Eingaben
              werden nur in deinem Browser geprüft und nicht übermittelt oder gespeichert.
            </DemoNotice>

            <div aria-live="polite" role="status" className={styles.live}>
              {sent && (
                <div className={`success-box ${styles.success}`}>
                  <CheckCircle2 aria-hidden="true" />
                  <div>
                    <p className={styles.successTitle}>Danke! Im Demo-Shop wird keine Nachricht übermittelt.</p>
                    <p>In der echten Version erhältst du eine Bestätigung per E-Mail.</p>
                  </div>
                </div>
              )}
            </div>

            {errorIds.length > 0 && submitted && (
              <div className="error-summary" ref={summaryRef} tabIndex={-1} role="alert" aria-labelledby="error-summary-h">
                <h3 id="error-summary-h">Bitte prüfe die markierten Felder ({errorIds.length}).</h3>
                <ul>
                  {errorIds.map((f) => (
                    <li key={f}>
                      <a href={`#${fid(f)}`} onClick={focusField(f)}>
                        {errors[f]}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <form className={styles.form} onSubmit={onSubmit} noValidate aria-labelledby="form-h">
              <p className={styles.required}>
                Pflichtfelder sind mit <span aria-hidden="true">*</span>
                <span className="visually-hidden">Sternchen</span> gekennzeichnet.
              </p>

              <div className={styles.row}>
                <div className="field">
                  <label htmlFor={fid('name')}>
                    Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id={fid('name')}
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={values.name}
                    onChange={update}
                    aria-invalid={errors.name ? true : undefined}
                    aria-describedby={describe('name')}
                  />
                  {errors.name && (
                    <p id={`${fid('name')}-error`} className="field-error">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor={fid('email')}>
                    E-Mail-Adresse <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id={fid('email')}
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    spellCheck={false}
                    required
                    value={values.email}
                    onChange={update}
                    aria-invalid={errors.email ? true : undefined}
                    aria-describedby={describe('email', true)}
                  />
                  <p id={`${fid('email')}-hint`} className="field-hint">
                    Nur für unsere Antwort. Kein Newsletter.
                  </p>
                  {errors.email && (
                    <p id={`${fid('email')}-error`} className="field-error">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="field">
                <label htmlFor={fid('subject')}>
                  Betreff <span aria-hidden="true">*</span>
                </label>
                <select
                  id={fid('subject')}
                  name="subject"
                  autoComplete="off"
                  required
                  value={values.subject}
                  onChange={update}
                  aria-invalid={errors.subject ? true : undefined}
                  aria-describedby={describe('subject')}
                >
                  <option value="">Bitte wählen …</option>
                  {SUBJECTS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                {errors.subject && (
                  <p id={`${fid('subject')}-error`} className="field-error">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="field">
                <label htmlFor={fid('message')}>
                  Nachricht <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id={fid('message')}
                  name="message"
                  autoComplete="off"
                  rows={7}
                  required
                  value={values.message}
                  onChange={update}
                  aria-invalid={errors.message ? true : undefined}
                  aria-describedby={describe('message', true)}
                />
                <p id={`${fid('message')}-hint`} className="field-hint">
                  Bitte keine sensiblen Daten wie Passwörter, API-Keys oder Zahlungsdaten senden.
                </p>
                {errors.message && (
                  <p id={`${fid('message')}-error`} className="field-error">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Honeypot: invisible for people and assistive technology, only bots fill it in. */}
              <div className={styles.hp} aria-hidden="true">
                <label htmlFor="kontakt-website">Website (bitte leer lassen)</label>
                <input
                  id="kontakt-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.website}
                  onChange={update}
                />
              </div>

              <div>
                <div className="check">
                  <input
                    id={fid('privacy')}
                    name="privacy"
                    type="checkbox"
                    required
                    checked={values.privacy}
                    onChange={update}
                    aria-invalid={errors.privacy ? true : undefined}
                    aria-describedby={describe('privacy', true)}
                  />
                  <label htmlFor={fid('privacy')}>
                    Ich habe die <Link to="/datenschutz#kontakt">Datenschutzerklärung</Link> zur Kenntnis genommen.{' '}
                    <span aria-hidden="true">*</span>
                  </label>
                </div>
                <p id={`${fid('privacy')}-hint`} className={`field-hint ${styles.checkHint}`}>
                  Wir verarbeiten deine Angaben nur zur Bearbeitung deiner Anfrage (Art 6 Abs 1 lit b bzw. f DSGVO). Eine
                  Einwilligung ist dafür nicht nötig.
                </p>
                {errors.privacy && (
                  <p id={`${fid('privacy')}-error`} className={`field-error ${styles.checkHint}`}>
                    {errors.privacy}
                  </p>
                )}
              </div>

              <div>
                <Button type="submit" size="lg" icon={<Mail aria-hidden="true" />}>
                  Nachricht senden (Demo)
                </Button>
              </div>
            </form>
          </div>

          {/* --------------------------------------------------------- contact data */}
          <aside className={styles.aside} aria-labelledby="kontaktdaten-h">
            <h2 id="kontaktdaten-h" className={styles.h2}>
              Kontaktdaten
            </h2>

            <div className={styles.block}>
              <h3>
                <MapPin aria-hidden="true" /> Anschrift
              </h3>
              <address>
                {VEREIN.name}
                <br />
                {VEREIN.address.co}
                <br />
                {VEREIN.address.street}
                <br />
                {VEREIN.address.zip} {VEREIN.address.city}
                <br />
                {VEREIN.address.country}
              </address>
              <p className={styles.small}>ZVR {VEREIN.zvr}</p>
            </div>

            <div className={styles.block}>
              <h3>
                <Mail aria-hidden="true" /> E-Mail
              </h3>
              <dl className={styles.mails}>
                <div>
                  <dt>Allgemein &amp; Support</dt>
                  <dd>
                    <a href={`mailto:${EMAILS.office}`}>{EMAILS.office}</a>
                  </dd>
                </div>
                <div>
                  <dt>
                    <Newspaper aria-hidden="true" /> Presse
                  </dt>
                  <dd>
                    <a href={`mailto:${EMAILS.press}`}>{EMAILS.press}</a>
                  </dd>
                </div>
                <div>
                  <dt>
                    <ShieldCheck aria-hidden="true" /> Datenschutz
                  </dt>
                  <dd>
                    <a href={`mailto:${EMAILS.privacy}?subject=Datenschutz`}>{EMAILS.privacy}</a>
                    <span className={styles.small}> (Betreff „Datenschutz“)</span>
                  </dd>
                </div>
              </dl>
            </div>

            <div className={styles.block}>
              <h3>
                <Clock aria-hidden="true" /> Erreichbarkeit
              </h3>
              <p>Support: Montag bis Freitag, 10:00–17:00 Uhr (MEZ).</p>
              <p>Wir antworten in der Regel innerhalb von zwei Werktagen.</p>
            </div>

            <div className={styles.block}>
              <h3>
                <MessagesSquare aria-hidden="true" /> Community
              </h3>
              <p>
                Fragen an die Community und Austausch mit anderen Builder:innen auf unserem{' '}
                <ExternalLink href={LINKS.discord}>Discord-Server</ExternalLink>. Discord ist ein externer Dienst mit eigener
                Datenschutzerklärung.
              </p>
            </div>

            <div className={styles.block}>
              <h3>
                <HelpCircle aria-hidden="true" /> Schneller zur Antwort
              </h3>
              <ul className={styles.links}>
                <li>
                  <Link to="/faq">Häufige Fragen (FAQ)</Link>
                </li>
                <li>
                  <Link to="/impressum">Impressum</Link>
                </li>
                <li>
                  <Link to="/barrierefreiheit">Barriere melden</Link>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* ------------------------------------------------------------- privacy */}
      <section className="section section--gray" aria-labelledby="privacy-h">
        <div className="container container--narrow">
          <h2 id="privacy-h" className={styles.h2}>
            Was mit deinen Angaben passiert
          </h2>
          <dl className={styles.privacy}>
            <div>
              <dt>Daten</dt>
              <dd>Name, E-Mail-Adresse, Betreff und Nachricht.</dd>
            </div>
            <div>
              <dt>Zweck</dt>
              <dd>Ausschließlich die Bearbeitung und Beantwortung deiner Anfrage.</dd>
            </div>
            <div>
              <dt>Rechtsgrundlage</dt>
              <dd>
                Art 6 Abs 1 lit b DSGVO, wenn deine Anfrage einen (künftigen) Vertrag betrifft, sonst Art 6 Abs 1 lit f DSGVO
                (berechtigtes Interesse an der Beantwortung).
              </dd>
            </div>
            <div>
              <dt>Empfänger</dt>
              <dd>Unser E-Mail-Provider als Auftragsverarbeiter.</dd>
            </div>
            <div>
              <dt>Speicherdauer</dt>
              <dd>6 Monate, sofern keine gesetzlichen Aufbewahrungspflichten entgegenstehen.</dd>
            </div>
            <div>
              <dt>Im Demo-Shop</dt>
              <dd>Es wird nichts übermittelt oder gespeichert – die Prüfung erfolgt nur in deinem Browser.</dd>
            </div>
          </dl>
          <p className={styles.small}>
            Mehr dazu und zu deinen Rechten (Auskunft, Berichtigung, Löschung, Widerspruch, Beschwerde bei der
            Datenschutzbehörde) in der <Link to="/datenschutz#kontakt">Datenschutzerklärung</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
