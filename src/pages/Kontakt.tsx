import { useRef, useState, type ChangeEvent, type FormEvent, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { DemoNotice } from '@/components/DemoNotice';
import { Button } from '@/components/Button';
import { usePageTitle } from '@/hooks/usePageTitle';
import { EMAILS, VEREIN } from '@/data/site';
import styles from './Kontakt.module.scss';

const SUBJECTS = ['Support', 'Produkt', 'Lizenz & Recht', 'Datenschutz', 'Barrierefreiheit', 'Presse', 'Sonstiges'];

type FieldName = 'name' | 'email' | 'subject' | 'message' | 'privacy';
interface Values {
  name: string;
  email: string;
  subject: string;
  message: string;
  privacy: boolean;
}
type Errors = Partial<Record<FieldName, string>>;

const EMPTY: Values = { name: '', email: '', subject: '', message: '', privacy: false };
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
  if (!v.privacy) e.privacy = 'Bitte bestätige, dass du die Datenschutzerklärung zur Kenntnis genommen hast.';
  return e;
}

export default function Kontakt() {
  usePageTitle('Kontakt');
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [sent, setSent] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);

  const update = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const next = { ...values, [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value } as Values;
    setValues(next);
    if (sent) setSent(false);
    if (submitted) setErrors(validate(next)); // re-validate live after the first submit
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // Demo: nothing is transmitted.
    const errs = validate(values);
    setSubmitted(true);
    setErrors(errs);
    if (Object.keys(errs).length) {
      setSent(false);
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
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
  const err = (f: FieldName) =>
    errors[f] && (
      <p id={`${fid(f)}-error`} className="field-error">
        {errors[f]}
      </p>
    );

  return (
    <>
      <PageHero title="Kontakt" lead="Fragen zu Produkt, Lizenz, Datenschutz oder Barrierefreiheit? Schreib uns." />

      <section className="section" aria-labelledby="form-h">
        <div className={`container ${styles.grid}`}>
          <div className={styles.formCol}>
            <h2 id="form-h" className={styles.h2}>
              Kontaktformular
            </h2>
            <DemoNotice>Dieses Formular wird nur in deinem Browser geprüft; es wird nichts übermittelt oder gespeichert.</DemoNotice>

            <div aria-live="polite" role="status">
              {sent && (
                <p className="success-box">
                  <strong>Danke!</strong> Im Demo-Shop wird keine Nachricht übermittelt.
                </p>
              )}
            </div>

            {submitted && errorIds.length > 0 && (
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
              <p className={styles.required}>Alle Felder sind Pflichtfelder.</p>

              <div className="field">
                <label htmlFor={fid('name')}>Name</label>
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
                {err('name')}
              </div>

              <div className="field">
                <label htmlFor={fid('email')}>E-Mail-Adresse</label>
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
                  aria-describedby={describe('email')}
                />
                {err('email')}
              </div>

              <div className="field">
                <label htmlFor={fid('subject')}>Betreff</label>
                <select
                  id={fid('subject')}
                  name="subject"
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
                {err('subject')}
              </div>

              <div className="field">
                <label htmlFor={fid('message')}>Nachricht</label>
                <textarea
                  id={fid('message')}
                  name="message"
                  autoComplete="off"
                  rows={6}
                  required
                  value={values.message}
                  onChange={update}
                  aria-invalid={errors.message ? true : undefined}
                  aria-describedby={describe('message', true)}
                />
                <p id={`${fid('message')}-hint`} className="field-hint">
                  Bitte keine Passwörter, API-Keys oder Zahlungsdaten senden.
                </p>
                {err('message')}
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
                  <label htmlFor={fid('privacy')}>Ich habe die Datenschutzerklärung zur Kenntnis genommen.</label>
                </div>
                <p id={`${fid('privacy')}-hint`} className={`field-hint ${styles.checkHint}`}>
                  Wir verarbeiten deine Angaben nur zur Bearbeitung deiner Anfrage (Art 6 Abs 1 lit b bzw. f DSGVO). Mehr
                  dazu in der <Link to="/datenschutz#kontakt">Datenschutzerklärung</Link>.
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

          <aside className={styles.aside} aria-labelledby="kontaktdaten-h">
            <h2 id="kontaktdaten-h" className={styles.h2}>
              Kontaktdaten
            </h2>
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
            <small>Anschrift laut Vereinsregister.</small>
            <dl className={styles.mails}>
              <div>
                <dt>Telefon</dt>
                <dd>
                  <a href={`tel:${VEREIN.phoneHref}`}>{VEREIN.phone}</a>
                </dd>
              </div>
              <div>
                <dt>Allgemein &amp; Support</dt>
                <dd>
                  <a href={`mailto:${EMAILS.office}`}>{EMAILS.office}</a>
                </dd>
              </div>
              <div>
                <dt>Presse</dt>
                <dd>
                  <a href={`mailto:${EMAILS.press}`}>{EMAILS.press}</a>
                </dd>
              </div>
            </dl>
            <p>
              ZVR {VEREIN.zvr} · Alle Pflichtangaben im <Link to="/impressum">Impressum</Link>.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
