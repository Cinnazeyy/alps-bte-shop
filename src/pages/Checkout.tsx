import { useEffect, useRef, useState, type FormEvent, type MouseEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/Button';
import { DemoNotice } from '@/components/DemoNotice';
import { PageHero } from '@/components/PageHero';
import { EMAILS, PRODUCT, VEREIN, eur } from '@/data/site';
import { usePageTitle } from '@/hooks/usePageTitle';
import styles from './Checkout.module.scss';

const COUNTRIES = ['Österreich', 'Deutschland', 'Anderes EU-Land'] as const;
/** One-time price for everyone. The Verein is a Kleinunternehmer, so no USt. is calculated. */
const TOTAL = eur(PRODUCT.priceEUR);

/** Fake API key, random, generated locally, never sent anywhere. */
function demoKey() {
  const bytes = new Uint8Array(12);
  crypto.getRandomValues(bytes);
  return 'demo_key_' + Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

const PAYMENTS = [
  { id: 'card', label: 'Kreditkarte' },
  { id: 'paypal', label: 'PayPal' },
  { id: 'sepa', label: 'SEPA-Überweisung' },
] as const;

const FAGG =
  'Ich stimme ausdrücklich zu, dass ihr vor Ablauf der 14-tägigen Widerrufsfrist mit der Ausführung des Vertrags beginnt, und nehme zur Kenntnis, dass ich dadurch mein Widerrufsrecht verliere.';

interface Form {
  email: string;
  name: string;
  company: string;
  street: string;
  zip: string;
  city: string;
  country: string;
  payment: string;
  agb: boolean;
  privacy: boolean;
  fagg: boolean;
  newsletter: boolean;
}
type FieldError = { id: string; msg: string };

function validate(f: Form): FieldError[] {
  const e: FieldError[] = [];
  if (!f.email.trim()) e.push({ id: 'co-email', msg: 'Gib deine E-Mail-Adresse ein.' });
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim()))
    e.push({ id: 'co-email', msg: 'Gib eine gültige E-Mail-Adresse ein, z. B. name@beispiel.at.' });
  if (!f.name.trim()) e.push({ id: 'co-name', msg: 'Gib deinen Namen ein.' });
  if (!f.street.trim()) e.push({ id: 'co-street', msg: 'Gib Straße und Hausnummer ein.' });
  if (!f.zip.trim()) e.push({ id: 'co-zip', msg: 'Gib deine Postleitzahl ein.' });
  if (!f.city.trim()) e.push({ id: 'co-city', msg: 'Gib deinen Ort ein.' });
  if (!f.payment) e.push({ id: 'pay-card', msg: 'Wähle eine Zahlungsart.' });
  if (!f.agb) e.push({ id: 'co-agb', msg: 'Bitte akzeptiere die Lizenz- und Nutzungsbedingungen (AGB).' });
  if (!f.privacy) e.push({ id: 'co-privacy', msg: 'Bitte bestätige, dass du die Datenschutzerklärung gelesen hast.' });
  if (!f.fagg)
    e.push({ id: 'co-fagg', msg: 'Bitte bestätige die Zustimmung zum sofortigen Leistungsbeginn.' });
  return e;
}

/** Billing address lines for the order overview and the confirmation. */
function BillingAddress({ form }: { form: Form }) {
  const company = form.company.trim();
  return (
    <address>
      {company && (
        <>
          {company}
          <br />
        </>
      )}
      {form.name.trim()}
      <br />
      {form.street.trim()}
      <br />
      {form.zip.trim()} {form.city.trim()}
      <br />
      {form.country}
    </address>
  );
}

/** Checkbox row with inline error wired via aria-describedby. */
function CheckBox(props: {
  id: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  error?: string;
  optional?: boolean;
  children: ReactNode;
}) {
  const { id, checked, onChange, error, optional, children } = props;
  return (
    <div>
      <div className="check">
        <input
          type="checkbox"
          id={id}
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          required={!optional}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
        />
        <label htmlFor={id}>
          {children}
          {optional ? <span className={styles.optional}> (optional)</span> : <span aria-hidden="true"> *</span>}
        </label>
      </div>
      {error && (
        <p id={`${id}-error`} className={`field-error ${styles.indent}`}>
          {error}
        </p>
      )}
    </div>
  );
}

/** Link inside the form that opens in a new tab so entered data is kept. */
function TabLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} target="_blank" rel="noopener">
      {children}
      <span className="visually-hidden"> (öffnet in neuem Tab)</span>
    </Link>
  );
}

export default function Checkout() {
  usePageTitle('Checkout (Demo)');
  const [form, setForm] = useState<Form>({
    email: '',
    name: '',
    company: '',
    street: '',
    zip: '',
    city: '',
    country: COUNTRIES[0],
    payment: '',
    agb: false,
    privacy: false,
    fagg: false,
    newsletter: false,
  });
  const [showErrors, setShowErrors] = useState(false);
  const [errorTick, setErrorTick] = useState(0);
  const [order, setOrder] = useState<{ no: string; key: string; total: string; email: string } | null>(null);

  const summaryRef = useRef<HTMLDivElement>(null);
  const confirmRef = useRef<HTMLHeadingElement>(null);

  const errors = showErrors ? validate(form) : [];
  const err = (id: string) => errors.find((e) => e.id === id)?.msg;
  const hasBillingAddress = Boolean(
    form.name.trim() && form.street.trim() && form.zip.trim() && form.city.trim(),
  );

  useEffect(() => {
    if (errorTick) summaryRef.current?.focus();
  }, [errorTick]);
  useEffect(() => {
    if (order) confirmRef.current?.focus();
  }, [order]);

  const set = <K extends keyof Form>(k: K, v: Form[K]) => setForm((f) => ({ ...f, [k]: v }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault(); // Demo: nothing is ever sent.
    if (validate(form).length) {
      setShowErrors(true);
      setErrorTick((t) => t + 1);
      return;
    }
    const n = new Uint16Array(1);
    crypto.getRandomValues(n);
    setOrder({
      no: `DEMO-2026-${String((n[0] % 9999) + 1).padStart(4, '0')}`,
      key: demoKey(),
      total: TOTAL,
      email: form.email.trim(),
    });
  };

  const focusField = (id: string) => (e: MouseEvent) => {
    e.preventDefault();
    document.getElementById(id)?.focus();
  };

  const emailDesc = ['co-email-hint', err('co-email') && 'co-email-error'].filter(Boolean).join(' ');

  return (
    <>
      <PageHero title="Checkout" lead={`${PRODUCT.name}: Einmalkauf. Alles in diesem Demo-Shop ist simuliert.`} />

      <section className="section" aria-label="Bestellung">
        <div className="container container--narrow">
          <DemoNotice>
            Dieser Checkout ist eine Demo. Es werden keine Daten übertragen, keine Zahlungen ausgeführt und kein
            Vertrag geschlossen.
          </DemoNotice>

          <div aria-live="polite">
            {order && (
              <div className={`success-box ${styles.confirm}`}>
                <h2 ref={confirmRef} tabIndex={-1} className={styles.h2}>
                  Danke für deine Bestellung!
                </h2>
                <dl className={styles.summary}>
                  <div>
                    <dt>Bestellnummer (Demo)</dt>
                    <dd>{order.no}</dd>
                  </div>
                  <div>
                    <dt>Produkt</dt>
                    <dd>{PRODUCT.name}</dd>
                  </div>
                  <div>
                    <dt>Betrag</dt>
                    <dd>{order.total} einmalig</dd>
                  </div>
                  <div>
                    <dt>API-Key (Demo)</dt>
                    <dd>
                      <code className={styles.key}>{order.key}</code>
                    </dd>
                  </div>
                </dl>
                <p className={styles.small}>{PRODUCT.vatNote}</p>
                {hasBillingAddress && (
                  <div className={styles.address}>
                    <h3 className={styles.addressTitle}>Rechnungsadresse</h3>
                    <BillingAddress form={form} />
                  </div>
                )}
                <p>
                  Installer und Anleitung findest du auf der <Link to="/produkt">Produktseite</Link>.
                </p>
                <p className={styles.small}>
                  In der echten Version erhältst du an <strong>{order.email}</strong> eine Bestätigung per E-Mail
                  (dauerhafter Datenträger) mit Vertragsinhalt, API-Key, Widerrufsbelehrung und
                  Muster-Widerrufsformular. <strong>Demo: Es wurde nichts gesendet</strong> und keine Zahlung ausgeführt.
                </p>
                <p className={styles.small}>
                  <strong>Widerruf:</strong> Für die Erklärung eines Widerrufs steht dir unsere{' '}
                  <Link to="/widerruf">Online-Widerrufsfunktion</Link> zur Verfügung.
                </p>
              </div>
            )}
          </div>

          {!order && (
            <form className={styles.form} onSubmit={onSubmit} noValidate aria-label="Bestellformular">
              {errors.length > 0 && (
                <div className="error-summary" ref={summaryRef} tabIndex={-1} aria-labelledby="err-title">
                  <h2 id="err-title">
                    {errors.length === 1 ? 'Bitte korrigiere 1 Angabe' : `Bitte korrigiere ${errors.length} Angaben`}
                  </h2>
                  <ul>
                    {errors.map((e) => (
                      <li key={e.id}>
                        <a href={`#${e.id}`} onClick={focusField(e.id)}>
                          {e.msg}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <p className="field-hint">
                Mit <span aria-hidden="true">*</span>
                <span className="visually-hidden">Stern</span> markierte Felder sind Pflichtfelder.
              </p>

              <div className="field">
                <label htmlFor="co-email">
                  E-Mail-Adresse<span aria-hidden="true"> *</span>
                </label>
                <span id="co-email-hint" className="field-hint">
                  Für Bestellbestätigung und API-Key (Demo: nichts wird gesendet).
                </span>
                <input
                  id="co-email"
                  type="email"
                  autoComplete="email"
                  spellCheck={false}
                  required
                  value={form.email}
                  onChange={(e) => set('email', e.target.value)}
                  aria-invalid={err('co-email') ? true : undefined}
                  aria-describedby={emailDesc}
                />
                {err('co-email') && (
                  <span id="co-email-error" className="field-error">
                    {err('co-email')}
                  </span>
                )}
              </div>

              <fieldset className={styles.fieldset}>
                <legend>Rechnungsadresse</legend>

                <div className="field">
                  <label htmlFor="co-name">
                    Name<span aria-hidden="true"> *</span>
                  </label>
                  <input
                    id="co-name"
                    autoComplete="name"
                    required
                    value={form.name}
                    onChange={(e) => set('name', e.target.value)}
                    aria-invalid={err('co-name') ? true : undefined}
                    aria-describedby={err('co-name') ? 'co-name-error' : undefined}
                  />
                  {err('co-name') && (
                    <span id="co-name-error" className="field-error">
                      {err('co-name')}
                    </span>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="co-company">
                    Firma <span className={styles.optional}>(optional)</span>
                  </label>
                  <input
                    id="co-company"
                    autoComplete="organization"
                    value={form.company}
                    onChange={(e) => set('company', e.target.value)}
                  />
                </div>

                <div className="field">
                  <label htmlFor="co-street">
                    Straße und Hausnummer<span aria-hidden="true"> *</span>
                  </label>
                  <input
                    id="co-street"
                    autoComplete="street-address"
                    required
                    value={form.street}
                    onChange={(e) => set('street', e.target.value)}
                    aria-invalid={err('co-street') ? true : undefined}
                    aria-describedby={err('co-street') ? 'co-street-error' : undefined}
                  />
                  {err('co-street') && (
                    <span id="co-street-error" className="field-error">
                      {err('co-street')}
                    </span>
                  )}
                </div>

                <div className={styles.addressRow}>
                  <div className="field">
                    <label htmlFor="co-zip">
                      Postleitzahl<span aria-hidden="true"> *</span>
                    </label>
                    <input
                      id="co-zip"
                      autoComplete="postal-code"
                      required
                      value={form.zip}
                      onChange={(e) => set('zip', e.target.value)}
                      aria-invalid={err('co-zip') ? true : undefined}
                      aria-describedby={err('co-zip') ? 'co-zip-error' : undefined}
                    />
                    {err('co-zip') && (
                      <span id="co-zip-error" className="field-error">
                        {err('co-zip')}
                      </span>
                    )}
                  </div>

                  <div className="field">
                    <label htmlFor="co-city">
                      Ort<span aria-hidden="true"> *</span>
                    </label>
                    <input
                      id="co-city"
                      autoComplete="address-level2"
                      required
                      value={form.city}
                      onChange={(e) => set('city', e.target.value)}
                      aria-invalid={err('co-city') ? true : undefined}
                      aria-describedby={err('co-city') ? 'co-city-error' : undefined}
                    />
                    {err('co-city') && (
                      <span id="co-city-error" className="field-error">
                        {err('co-city')}
                      </span>
                    )}
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="co-country">
                    Land<span aria-hidden="true"> *</span>
                  </label>
                  <select
                    id="co-country"
                    autoComplete="country-name"
                    required
                    value={form.country}
                    onChange={(e) => set('country', e.target.value)}
                    aria-describedby="co-country-hint"
                  >
                    {COUNTRIES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                  <span id="co-country-hint" className="field-hint">
                    Für die Rechnungsadresse. Demo-Verkauf: Österreich, Deutschland und andere EU-Länder;
                    Schweiz/Liechtenstein sind nicht enthalten. Preis: {TOTAL} einmalig.
                  </span>
                </div>
              </fieldset>

              <fieldset
                className={styles.fieldset}
                aria-describedby={['pay-hint', err('pay-card') && 'pay-error'].filter(Boolean).join(' ')}
              >
                <legend>
                  Zahlungsart<span aria-hidden="true"> *</span>
                </legend>
                <p id="pay-hint" className="field-hint">
                  Dies ist eine Demo ohne Zahlungsdaten. Es werden keine Karten- oder Kontodaten abgefragt oder übertragen.
                </p>
                {err('pay-card') && (
                  <p id="pay-error" className="field-error">
                    {err('pay-card')}
                  </p>
                )}
                {PAYMENTS.map((p) => (
                  <div className="check" key={p.id}>
                    <input
                      type="radio"
                      name="payment"
                      id={`pay-${p.id}`}
                      value={p.id}
                      checked={form.payment === p.id}
                      onChange={() => set('payment', p.id)}
                      aria-invalid={err('pay-card') ? true : undefined}
                    />
                    <label htmlFor={`pay-${p.id}`}>{p.label}</label>
                  </div>
                ))}
              </fieldset>

              <section className={styles.box} aria-labelledby="sum-title">
                <h2 id="sum-title" className={styles.boxTitle}>
                  Deine Bestellung
                </h2>
                <dl className={styles.summary}>
                  <div>
                    <dt>Produkt</dt>
                    <dd>{PRODUCT.name}</dd>
                  </div>
                  <div>
                    <dt>Art</dt>
                    <dd>Einmalkauf</dd>
                  </div>
                  <div className={styles.total}>
                    <dt>Gesamtpreis</dt>
                    <dd>{TOTAL} einmalig</dd>
                  </div>
                </dl>
                <p className={styles.small}>{PRODUCT.vatNote}</p>
                {hasBillingAddress && (
                  <div className={styles.address}>
                    <h3 className={styles.addressTitle}>Rechnungsadresse</h3>
                    <BillingAddress form={form} />
                  </div>
                )}
                <p className={styles.small}>
                  Verkäufer: {VEREIN.short} (ZVR {VEREIN.zvr}), {VEREIN.address.co}, {VEREIN.address.street},{' '}
                  {VEREIN.address.zip} {VEREIN.address.city}, {VEREIN.address.country}. E-Mail:{' '}
                  <a href={`mailto:${EMAILS.office}`}>{EMAILS.office}</a>. Telefon:{' '}
                  <a href={`tel:${VEREIN.phoneHref}`}>{VEREIN.phone}</a>. Digitale Bereitstellung, keine Versandkosten.
                </p>
              </section>

              <fieldset className={styles.fieldset}>
                <legend>Zustimmungen</legend>
                <CheckBox id="co-agb" checked={form.agb} onChange={(v) => set('agb', v)} error={err('co-agb')}>
                  Ich akzeptiere die <TabLink to="/lizenz">Lizenz- und Nutzungsbedingungen (AGB)</TabLink>.
                </CheckBox>
                <CheckBox
                  id="co-privacy"
                  checked={form.privacy}
                  onChange={(v) => set('privacy', v)}
                  error={err('co-privacy')}
                >
                  Ich habe die <TabLink to="/datenschutz">Datenschutzerklärung</TabLink> zur Kenntnis genommen.
                </CheckBox>
                <CheckBox id="co-fagg" checked={form.fagg} onChange={(v) => set('fagg', v)} error={err('co-fagg')}>
                  {FAGG}{' '}
                  <span className={styles.ref}>
                    (§ 18 Abs 1 Z 11 FAGG; <TabLink to="/lizenz#widerruf">Widerrufsbelehrung</TabLink>)
                  </span>{' '}
                  Du kannst den Widerruf auch über unsere{' '}
                  <TabLink to="/widerruf">Online-Widerrufsfunktion</TabLink> erklären.
                </CheckBox>
                <CheckBox
                  id="co-newsletter"
                  optional
                  checked={form.newsletter}
                  onChange={(v) => set('newsletter', v)}
                >
                  Ich möchte den Newsletter erhalten (jederzeit abbestellbar).
                </CheckBox>
              </fieldset>

              <div>
                <Button type="submit" variant="primary" size="lg">
                  Zahlungspflichtig bestellen
                </Button>
                <p className={`field-hint ${styles.after}`}>
                  Demo: Es wird keine Zahlung ausgelöst und es werden keine Daten übertragen.
                </p>
              </div>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
