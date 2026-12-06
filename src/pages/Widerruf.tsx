import { useEffect, useRef, useState, type ChangeEvent, type FormEvent, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { PageHero } from '@/components/PageHero';
import { DemoNotice } from '@/components/DemoNotice';
import { Button } from '@/components/Button';
import { usePageTitle } from '@/hooks/usePageTitle';
import styles from './Widerruf.module.scss';

type FieldName = 'name' | 'email' | 'order' | 'message' | 'confirm';
interface Values {
  name: string;
  email: string;
  order: string;
  message: string;
  confirm: boolean;
}
type Errors = Partial<Record<FieldName, string>>;

const EMPTY: Values = { name: '', email: '', order: '', message: '', confirm: false };
const ERROR_ORDER: FieldName[] = ['name', 'email', 'confirm'];
const fid = (f: FieldName) => `widerruf-${f}`;

function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = 'Bitte gib deinen Namen an.';
  if (!v.email.trim()) e.email = 'Bitte gib deine E-Mail-Adresse an.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim()))
    e.email = 'Bitte gib eine gültige E-Mail-Adresse an, zum Beispiel name@beispiel.at.';
  if (!v.confirm) e.confirm = 'Bitte bestätige, dass du den Vertrag widerrufen möchtest.';
  return e;
}

export default function Widerruf() {
  usePageTitle('Widerruf');
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [sent, setSent] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (sent) successRef.current?.focus();
  }, [sent]);

  const update = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const next = { ...values, [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value } as Values;
    setValues(next);
    if (submitted) setErrors(validate(next)); // re-validate live after the first submit
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // Demo: nothing is transmitted.
    const errs = validate(values);
    setSubmitted(true);
    setErrors(errs);
    if (Object.keys(errs).length) {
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

  const errorIds = ERROR_ORDER.filter((f) => errors[f]);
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
      <PageHero
        title="Vertrag widerrufen"
        lead="Als Verbraucher:in hast du ein 14-tägiges Widerrufsrecht. Bei digitalen Inhalten kann es erlöschen, wenn du ausdrücklich dem sofortigen Beginn zugestimmt und den Verlust des Widerrufsrechts bestätigt hast."
      />

      <section className="section" aria-label="Widerruf">
        <div className="container container--narrow">
          <div className={styles.stack}>
            <DemoNotice>Es werden keine Daten übermittelt.</DemoNotice>

            <aside className={styles.note} aria-labelledby="widerruf-note-h">
              <h2 id="widerruf-note-h" className={styles.noteTitle}>
                Wichtig zu wissen
              </h2>
              <p>
                Du hast im Checkout bereits zugestimmt? Dann ist dein Widerrufsrecht möglicherweise erloschen. Du
                kannst uns trotzdem kontaktieren.
              </p>
              <p>
                Die vollständige Widerrufsbelehrung und das Muster-Widerrufsformular findest du unter{' '}
                <Link to="/lizenz#widerruf">Widerrufsbelehrung</Link>. Bei Fragen kannst du uns über die{' '}
                <Link to="/kontakt">Kontaktseite</Link> erreichen.
              </p>
            </aside>

            <div role="status" aria-live="polite">
              {sent && (
                <div className={`success-box ${styles.success}`}>
                  <h2 ref={successRef} tabIndex={-1} className={styles.successTitle}>
                    Widerruf eingegangen (Demo)
                  </h2>
                  <p>
                    Dein Widerruf wurde im Demo-Shop entgegengenommen. Es wurden keine Daten übermittelt.
                  </p>
                  <p>
                    In einem echten Shop würdest du eine Bestätigung per E-Mail erhalten. Da dies eine Demo ist,
                    wurde nichts gesendet und nichts gespeichert.
                  </p>
                </div>
              )}
            </div>

            {!sent && (
              <>
                <h2 id="widerruf-form-h" className={styles.formTitle}>
                  Widerruf erklären
                </h2>

                {submitted && errorIds.length > 0 && (
                  <div
                    className="error-summary"
                    ref={summaryRef}
                    tabIndex={-1}
                    role="alert"
                    aria-labelledby="widerruf-error-h"
                  >
                    <h3 id="widerruf-error-h">Bitte prüfe die markierten Felder ({errorIds.length}).</h3>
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

                <form className={styles.form} onSubmit={onSubmit} noValidate aria-labelledby="widerruf-form-h">
                  <p className="field-hint">
                    Mit <span aria-hidden="true">*</span> markierte Felder sind Pflichtfelder.
                  </p>

                  <div className="field">
                    <label htmlFor={fid('name')}>
                      Name <span aria-hidden="true">*</span>
                      <span className="visually-hidden"> (Pflichtfeld)</span>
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
                    {err('name')}
                  </div>

                  <div className="field">
                    <label htmlFor={fid('email')}>
                      E-Mail-Adresse <span aria-hidden="true">*</span>
                      <span className="visually-hidden"> (Pflichtfeld)</span>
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
                      aria-describedby={describe('email')}
                    />
                    {err('email')}
                  </div>

                  <div className="field">
                    <label htmlFor={fid('order')}>
                      Bestellnummer <span className={styles.optional}>(optional)</span>
                    </label>
                    <input
                      id={fid('order')}
                      name="order"
                      type="text"
                      autoComplete="off"
                      value={values.order}
                      onChange={update}
                      aria-describedby={`${fid('order')}-hint`}
                    />
                    <p id={`${fid('order')}-hint`} className="field-hint">
                      Falls du sie zur Hand hast – zum Beispiel DEMO-2026-0042.
                    </p>
                  </div>

                  <div className="field">
                    <label htmlFor={fid('message')}>
                      Nachricht <span className={styles.optional}>(optional)</span>
                    </label>
                    <textarea
                      id={fid('message')}
                      name="message"
                      autoComplete="off"
                      rows={5}
                      value={values.message}
                      onChange={update}
                      aria-describedby={`${fid('message')}-hint`}
                    />
                    <p id={`${fid('message')}-hint`} className="field-hint">
                      Zusätzliche Angaben, zum Beispiel das Kaufdatum.
                    </p>
                  </div>

                  <div>
                    <div className="check">
                      <input
                        id={fid('confirm')}
                        name="confirm"
                        type="checkbox"
                        required
                        checked={values.confirm}
                        onChange={update}
                        aria-invalid={errors.confirm ? true : undefined}
                        aria-describedby={describe('confirm')}
                      />
                      <label htmlFor={fid('confirm')}>
                        Ich widerrufe den Vertrag über den Kauf von Alps BTE Terrain.
                        <span aria-hidden="true"> *</span>
                        <span className="visually-hidden"> (Pflichtfeld)</span>
                      </label>
                    </div>
                    {errors.confirm && (
                      <p id={`${fid('confirm')}-error`} className={`field-error ${styles.checkError}`}>
                        {errors.confirm}
                      </p>
                    )}
                  </div>

                  <div className={styles.actions}>
                    <Button type="submit" size="lg">
                      Widerruf bestätigen
                    </Button>
                    <p className="field-hint">
                      Demo: Der Widerruf wird nur lokal bestätigt und nicht übermittelt.
                    </p>
                  </div>
                </form>
              </>
            )}

            <p className={styles.legalNote}>
              Hinweise zur Verarbeitung deiner Angaben findest du in der{' '}
              <Link to="/datenschutz#kontakt">Datenschutzerklärung</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
