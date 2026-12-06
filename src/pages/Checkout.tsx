import { Check, Copy, Download, KeyRound } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent, type InputHTMLAttributes, type MouseEvent, type ReactNode } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Button } from '@/components/Button';
import { DemoNotice } from '@/components/DemoNotice';
import { PageHero } from '@/components/PageHero';
import { EMAILS, VEREIN } from '@/data/site';
import { usePageTitle } from '@/hooks/usePageTitle';
import { PLAN_INFO, copyText, demoKey, eur2, getPlan, priceText, vatSplit, type PlanInfo } from './Preise.data';
import styles from './Checkout.module.scss';

const STEPS = ['Plan wählen', 'Konto & Rechnungsadresse', 'Zahlung', 'Prüfen & Bestellen'] as const;
type Step = 1 | 2 | 3 | 4 | 5; // 5 = confirmation

const COUNTRIES = [
  { code: 'AT', name: 'Österreich' },
  { code: 'CH', name: 'Schweiz' },
  { code: 'LI', name: 'Liechtenstein' },
  { code: 'DE', name: 'Deutschland' },
] as const;

const PAYMENTS = [
  { id: 'card', label: 'Kreditkarte (Visa/Mastercard)' },
  { id: 'paypal', label: 'PayPal' },
  { id: 'sepa', label: 'SEPA-Überweisung' },
] as const;
type PaymentId = (typeof PAYMENTS)[number]['id'] | '';

interface Address {
  email: string;
  firstName: string;
  lastName: string;
  company: string;
  vatId: string;
  street: string;
  zip: string;
  city: string;
  country: string;
}
interface Consents {
  agb: boolean;
  privacy: boolean;
  fagg: boolean;
  newsletter: boolean;
}
type FieldError = { id: string; msg: string };

const EMPTY_ADDRESS: Address = {
  email: '',
  firstName: '',
  lastName: '',
  company: '',
  vatId: '',
  street: '',
  zip: '',
  city: '',
  country: 'AT',
};

const FAGG_DIGITAL =
  'Ich stimme ausdrücklich zu, dass ihr vor Ablauf der 14-tägigen Widerrufsfrist mit der Ausführung des Vertrags beginnt, und nehme zur Kenntnis, dass ich dadurch mein Widerrufsrecht verliere.';
const FAGG_SERVICE =
  'Ich verlange ausdrücklich, dass ihr vor Ablauf der 14-tägigen Widerrufsfrist mit der Bereitstellung des API-Zugangs beginnt, und nehme zur Kenntnis, dass ich bei einem Widerruf ein anteiliges Entgelt für die bis dahin erbrachte Leistung zahle und mein Widerrufsrecht mit vollständiger Vertragserfüllung verliere.';

const randomOrderNo = () => {
  const n = new Uint16Array(1);
  crypto.getRandomValues(n);
  return `DEMO-2026-${String((n[0] % 9999) + 1).padStart(4, '0')}`;
};

function validate(step: Step, plan: PlanInfo, a: Address, pay: PaymentId, c: Consents): FieldError[] {
  const e: FieldError[] = [];
  if (step === 2) {
    if (!a.email.trim()) e.push({ id: 'co-email', msg: 'Gib deine E-Mail-Adresse ein.' });
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(a.email.trim()))
      e.push({ id: 'co-email', msg: 'Gib eine gültige E-Mail-Adresse ein, z. B. name@beispiel.at.' });
    if (!a.firstName.trim()) e.push({ id: 'co-first', msg: 'Gib deinen Vornamen ein.' });
    if (!a.lastName.trim()) e.push({ id: 'co-last', msg: 'Gib deinen Nachnamen ein.' });
    if (!a.street.trim()) e.push({ id: 'co-street', msg: 'Gib Straße und Hausnummer ein.' });
    const zipLen = a.country === 'DE' ? 5 : 4;
    if (!a.zip.trim()) e.push({ id: 'co-zip', msg: 'Gib deine Postleitzahl ein.' });
    else if (!new RegExp(`^\\d{${zipLen}}$`).test(a.zip.trim()))
      e.push({ id: 'co-zip', msg: `Die Postleitzahl muss aus ${zipLen} Ziffern bestehen.` });
    if (!a.city.trim()) e.push({ id: 'co-city', msg: 'Gib deinen Ort ein.' });
  }
  if (step === 3 && plan.price > 0 && !pay) e.push({ id: 'pay-card', msg: 'Wähle eine Zahlungsart.' });
  if (step === 4) {
    if (!c.agb) e.push({ id: 'co-agb', msg: 'Bitte akzeptiere die Lizenz- und Nutzungsbedingungen (AGB).' });
    if (!c.privacy) e.push({ id: 'co-privacy', msg: 'Bitte bestätige, dass du die Datenschutzerklärung gelesen hast.' });
    if (plan.kind !== 'free' && !c.fagg)
      e.push({ id: 'co-fagg', msg: 'Bitte bestätige die Zustimmung zum sofortigen Leistungsbeginn.' });
  }
  return e;
}

/** Text input with label, hint and inline error wired via aria-describedby. */
function Field({
  id,
  label,
  hint,
  error,
  optional,
  ...input
}: { id: string; label: string; hint?: string; error?: string; optional?: boolean } & InputHTMLAttributes<HTMLInputElement>) {
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined;
  return (
    <div className="field">
      <label htmlFor={id}>
        {label}
        {optional ? <span className={styles.optional}> (optional)</span> : <span aria-hidden="true"> *</span>}
      </label>
      {hint && (
        <span id={`${id}-hint`} className="field-hint">
          {hint}
        </span>
      )}
      <input
        id={id}
        required={!optional}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        {...input}
      />
      {error && (
        <span id={`${id}-error`} className="field-error">
          {error}
        </span>
      )}
    </div>
  );
}

function CheckBox({
  id,
  checked,
  onChange,
  error,
  hint,
  children,
  required,
}: {
  id: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  error?: string;
  hint?: ReactNode;
  children: ReactNode;
  required?: boolean;
}) {
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined;
  return (
    <div className={styles.checkItem}>
      <div className="check">
        <input
          type="checkbox"
          id={id}
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
        />
        <label htmlFor={id}>
          {children}
          {required ? <span aria-hidden="true"> *</span> : <span className={styles.optional}> (optional)</span>}
        </label>
      </div>
      {hint && (
        <p id={`${id}-hint`} className={`field-hint ${styles.checkHint}`}>
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className={`field-error ${styles.checkHint}`}>
          {error}
        </p>
      )}
    </div>
  );
}

/** Link inside a form that opens in a new tab so the entered data is kept. */
function NewTabLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} target="_blank" rel="noopener">
      {children}
      <span className="visually-hidden"> (öffnet in neuem Tab)</span>
    </Link>
  );
}

export default function Checkout() {
  usePageTitle('Checkout (Demo)');
  const [params, setParams] = useSearchParams();
  const [planId, setPlanId] = useState<string>(() => getPlan(params.get('plan'))?.id ?? 'world');
  const plan = getPlan(planId) ?? PLAN_INFO[1];
  const [step, setStep] = useState<Step>(1);
  const [addr, setAddr] = useState<Address>(EMPTY_ADDRESS);
  const [pay, setPay] = useState<PaymentId>('');
  const [consents, setConsents] = useState<Consents>({ agb: false, privacy: false, fagg: false, newsletter: false });
  const [showErrors, setShowErrors] = useState(false);
  const [errorTick, setErrorTick] = useState(0);
  const [order, setOrder] = useState<{ no: string; key: string; plan: PlanInfo; email: string } | null>(null);
  const [status, setStatus] = useState('');

  const headingRef = useRef<HTMLHeadingElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  const errors = showErrors ? validate(step, plan, addr, pay, consents) : [];
  const err = (id: string) => errors.find((e) => e.id === id)?.msg;

  // Move focus to the new step heading on every step change (not on first load).
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step]);

  useEffect(() => {
    if (errorTick) summaryRef.current?.focus();
  }, [errorTick]);

  const goTo = (s: Step) => {
    setShowErrors(false);
    setStatus('');
    setStep(s);
  };

  const choosePlan = (id: string) => {
    setPlanId(id);
    setParams({ plan: id }, { replace: true });
  };

  const setA = (k: keyof Address) => (e: { target: { value: string } }) => setAddr((a) => ({ ...a, [k]: e.target.value }));
  const setC = (k: keyof Consents) => (v: boolean) => setConsents((c) => ({ ...c, [k]: v }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault(); // Demo: nothing is ever sent.
    const found = validate(step, plan, addr, pay, consents);
    if (found.length) {
      setShowErrors(true);
      setErrorTick((t) => t + 1);
      return;
    }
    if (step === 4) {
      setOrder({ no: randomOrderNo(), key: demoKey(), plan, email: addr.email.trim() });
      goTo(5);
      return;
    }
    goTo((step + 1) as Step);
  };

  const focusField = (id: string) => (e: MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById(id);
    el?.focus();
    el?.scrollIntoView({ block: 'center' });
  };

  const { net, vat, gross } = vatSplit(plan.price);
  const country = COUNTRIES.find((c) => c.code === addr.country)?.name ?? addr.country;
  const payLabel = plan.price === 0 ? 'Keine Zahlung erforderlich' : PAYMENTS.find((p) => p.id === pay)?.label ?? '–';
  const zipLen = addr.country === 'DE' ? 5 : 4;

  const priceSummary = (
    <dl className={styles.summary}>
      <div>
        <dt>Produkt</dt>
        <dd>{plan.name}</dd>
      </div>
      <div>
        <dt>Laufzeit</dt>
        <dd>{plan.term}</dd>
      </div>
      <div>
        <dt>Nettobetrag</dt>
        <dd>{eur2(net)}</dd>
      </div>
      <div>
        <dt>enthaltene USt. (20 %)</dt>
        <dd>{eur2(vat)}</dd>
      </div>
      <div className={styles.total}>
        <dt>Gesamtbetrag</dt>
        <dd>
          {eur2(gross)}
          {plan.kind === 'service' ? ' pro Monat' : plan.price > 0 ? ' einmalig' : ''}
        </dd>
      </div>
    </dl>
  );

  return (
    <>
      <PageHero title="Checkout" lead="Vier Schritte bis zu deinem World Pack oder API-Abo – alles in diesem Demo-Shop simuliert." />

      <section className="section" aria-label="Bestellvorgang">
        <div className="container">
          <div className={styles.wrap}>
          <DemoNotice>
            Dieser Checkout ist eine Demo. Es werden keine Daten übertragen, keine Zahlungen ausgeführt und kein
            Vertrag geschlossen. Bitte gib keine echten Zahlungsdaten ein.
          </DemoNotice>

          <nav aria-label="Fortschritt der Bestellung" className={styles.stepperNav}>
            <ol className={styles.stepper}>
              {STEPS.map((label, i) => {
                const n = i + 1;
                const done = n < step;
                const current = n === step;
                return (
                  <li
                    key={label}
                    className={`${styles.stepItem} ${done ? styles.done : ''} ${current ? styles.current : ''}`}
                    aria-current={current ? 'step' : undefined}
                  >
                    <span className={styles.stepNum} aria-hidden="true">
                      {done ? <Check /> : n}
                    </span>
                    <span className={styles.stepLabel}>
                      <span className="visually-hidden">Schritt {n}: </span>
                      {label}
                      {done && <span className="visually-hidden"> (erledigt)</span>}
                    </span>
                  </li>
                );
              })}
            </ol>
          </nav>

          {step <= 4 ? (
            <form className={styles.form} onSubmit={onSubmit} noValidate aria-labelledby="step-heading">
              <p className={styles.stepCount}>
                Schritt {step} von {STEPS.length}
              </p>
              <h2 id="step-heading" ref={headingRef} tabIndex={-1} className={styles.stepHeading}>
                {STEPS[step - 1]}
              </h2>

              {errors.length > 0 && (
                <div className={`error-summary ${styles.errorSummary}`} ref={summaryRef} tabIndex={-1} aria-labelledby="err-title">
                  <h3 id="err-title">
                    {errors.length === 1 ? 'Bitte korrigiere 1 Angabe' : `Bitte korrigiere ${errors.length} Angaben`}
                  </h3>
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

              {step > 1 && step < 4 && (
                <p className={styles.required}>
                  Mit <span aria-hidden="true">*</span>
                  <span className="visually-hidden">Stern</span> markierte Felder sind Pflichtfelder.
                </p>
              )}

              {/* ---------- Step 1: Plan ---------- */}
              {step === 1 && (
                <div className={styles.cols}>
                  <fieldset className={styles.fieldset}>
                    <legend>Welchen Plan möchtest du?</legend>
                    <div className={styles.radioList}>
                      {PLAN_INFO.map((p) => (
                        <label key={p.id} className={`${styles.radioCard} ${planId === p.id ? styles.selected : ''}`}>
                          <input
                            type="radio"
                            name="plan"
                            value={p.id}
                            checked={planId === p.id}
                            onChange={() => choosePlan(p.id)}
                            aria-describedby={`plan-desc-${p.id}`}
                          />
                          <span className={styles.radioBody}>
                            <span className={styles.radioTitle}>
                              {p.name}
                              <span className={styles.radioPrice}>{priceText(p)}</span>
                            </span>
                            <span id={`plan-desc-${p.id}`} className={styles.radioDesc}>
                              {p.features.slice(0, 3).join(' · ')}
                            </span>
                          </span>
                        </label>
                      ))}
                    </div>
                    <p className="field-hint">
                      Alle Details im <Link to="/preise">Preisvergleich</Link>. Größere Projekte:{' '}
                      <Link to="/kontakt">B2B-Angebot anfragen</Link>.
                    </p>
                  </fieldset>
                  <aside className={styles.aside} aria-labelledby="sum1">
                    <h3 id="sum1">Preisübersicht</h3>
                    {priceSummary}
                    <p className="field-hint">Alle Preise in Euro inkl. 20 % USt. Keine Versandkosten (digitale Bereitstellung).</p>
                  </aside>
                </div>
              )}

              {/* ---------- Step 2: Account & billing address ---------- */}
              {step === 2 && (
                <div className={styles.stack}>
                  <p className={styles.note}>
                    Für digitale Produkte ist keine Lieferadresse erforderlich. Wir brauchen die Rechnungsadresse für die
                    Rechnung.
                  </p>
                  <fieldset className={styles.fieldset}>
                    <legend>Konto</legend>
                    <div className={styles.grid}>
                      <div className={styles.full}>
                        <Field
                          id="co-email"
                          label="E-Mail-Adresse"
                          type="email"
                          inputMode="email"
                          autoComplete="email"
                          spellCheck={false}
                          hint="An diese Adresse würden Bestellbestätigung und Rechnung gesendet (Demo: nichts wird gesendet)."
                          value={addr.email}
                          onChange={setA('email')}
                          error={err('co-email')}
                        />
                      </div>
                      <Field
                        id="co-first"
                        label="Vorname"
                        autoComplete="given-name"
                        value={addr.firstName}
                        onChange={setA('firstName')}
                        error={err('co-first')}
                      />
                      <Field
                        id="co-last"
                        label="Nachname"
                        autoComplete="family-name"
                        value={addr.lastName}
                        onChange={setA('lastName')}
                        error={err('co-last')}
                      />
                    </div>
                  </fieldset>

                  <fieldset className={styles.fieldset}>
                    <legend>Rechnungsadresse</legend>
                    <div className={styles.grid}>
                      <div className={styles.full}>
                        <Field
                          id="co-street"
                          label="Straße und Hausnummer"
                          autoComplete="billing street-address"
                          value={addr.street}
                          onChange={setA('street')}
                          error={err('co-street')}
                        />
                      </div>
                      <Field
                        id="co-zip"
                        label="PLZ"
                        inputMode="numeric"
                        autoComplete="billing postal-code"
                        maxLength={5}
                        hint={`${zipLen} Ziffern`}
                        value={addr.zip}
                        onChange={setA('zip')}
                        error={err('co-zip')}
                      />
                      <Field
                        id="co-city"
                        label="Ort"
                        autoComplete="billing address-level2"
                        value={addr.city}
                        onChange={setA('city')}
                        error={err('co-city')}
                      />
                      <div className={`field ${styles.full}`}>
                        <label htmlFor="co-country">
                          Land<span aria-hidden="true"> *</span>
                        </label>
                        <select
                          id="co-country"
                          autoComplete="billing country"
                          value={addr.country}
                          onChange={setA('country')}
                          required
                        >
                          {COUNTRIES.map((c) => (
                            <option key={c.code} value={c.code}>
                              {c.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </fieldset>

                  <fieldset className={styles.fieldset} aria-describedby="b2b-hint">
                    <legend>Für Unternehmen</legend>
                    <p className="field-hint" id="b2b-hint">
                      Nur ausfüllen, wenn du als Unternehmen bestellst. Für Unternehmer gilt das Widerrufsrecht nach FAGG
                      nicht.
                    </p>
                    <div className={styles.grid}>
                      <Field
                        id="co-company"
                        label="Firma"
                        optional
                        autoComplete="billing organization"
                        value={addr.company}
                        onChange={setA('company')}
                      />
                      <Field
                        id="co-vat"
                        label="UID-Nummer"
                        optional
                        autoComplete="off"
                        spellCheck={false}
                        hint="z. B. ATU12345678"
                        value={addr.vatId}
                        onChange={setA('vatId')}
                      />
                    </div>
                  </fieldset>
                </div>
              )}

              {/* ---------- Step 3: Payment ---------- */}
              {step === 3 && (
                <div className={styles.stack}>
                  {plan.price === 0 ? (
                    <p className={styles.note}>
                      Für die Demo ist keine Zahlung erforderlich. Du kannst direkt mit „Weiter“ fortfahren.
                    </p>
                  ) : (
                    <fieldset
                      className={styles.fieldset}
                      aria-describedby={err('pay-card') ? 'pay-error' : undefined}
                    >
                      <legend>
                        Zahlungsart<span aria-hidden="true"> *</span>
                      </legend>
                      <p className={styles.note}>
                        <strong>Demo:</strong> Es werden keine Zahlungsdaten übertragen. In der echten Version erfolgt die
                        Zahlung über einen PCI-DSS-konformen Zahlungsdienstleister; wir speichern keine Kartendaten.
                      </p>
                      {err('pay-card') && (
                        <p id="pay-error" className="field-error">
                          {err('pay-card')}
                        </p>
                      )}
                      <div className={styles.radioList}>
                        {PAYMENTS.map((p) => (
                          <div key={p.id} className={`${styles.radioCard} ${styles.payCard} ${pay === p.id ? styles.selected : ''}`}>
                            <label className={styles.payLabel}>
                              <input
                                type="radio"
                                name="payment"
                                id={`pay-${p.id}`}
                                value={p.id}
                                checked={pay === p.id}
                                onChange={() => setPay(p.id)}
                                aria-invalid={err('pay-card') ? true : undefined}
                              />
                              <span className={styles.radioTitle}>{p.label}</span>
                            </label>
                            {pay === p.id && p.id === 'card' && (
                              <div className={styles.payPanel}>
                                <p className={styles.warn}>
                                  <strong>Demo – bitte keine echten Kartendaten eingeben.</strong> Die Felder sind
                                  deaktiviert; es wird nichts geprüft oder gespeichert.
                                </p>
                                <div className={styles.grid}>
                                  <div className={`field ${styles.full}`}>
                                    <label htmlFor="cc-number">Kartennummer</label>
                                    <input id="cc-number" disabled inputMode="numeric" autoComplete="off" placeholder="•••• •••• •••• ••••" />
                                  </div>
                                  <div className="field">
                                    <label htmlFor="cc-exp">Gültig bis</label>
                                    <input id="cc-exp" disabled inputMode="numeric" autoComplete="off" placeholder="MM/JJ" />
                                  </div>
                                  <div className="field">
                                    <label htmlFor="cc-cvc">Prüfnummer</label>
                                    <input id="cc-cvc" disabled inputMode="numeric" autoComplete="off" placeholder="•••" />
                                  </div>
                                </div>
                              </div>
                            )}
                            {pay === p.id && p.id === 'paypal' && (
                              <p className={styles.payPanel}>
                                Nach der Bestellung würdest du zu PayPal weitergeleitet. Demo: keine Weiterleitung, keine
                                Datenübermittlung an PayPal.
                              </p>
                            )}
                            {pay === p.id && p.id === 'sepa' && (
                              <p className={styles.payPanel}>
                                Die Bankverbindung erhältst du mit der Bestellbestätigung. Demo: Es gibt keine echte
                                Bankverbindung – bitte nichts überweisen.
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    </fieldset>
                  )}
                </div>
              )}

              {/* ---------- Step 4: Review & order ---------- */}
              {step === 4 && (
                <div className={styles.stack}>
                  <div className={styles.reviewGrid}>
                    <section className={styles.reviewBox} aria-labelledby="rv-order">
                      <div className={styles.reviewHead}>
                        <h3 id="rv-order">Deine Bestellung</h3>
                        <button type="button" className={styles.change} onClick={() => goTo(1)}>
                          Ändern<span className="visually-hidden">: Plan</span>
                        </button>
                      </div>
                      {priceSummary}
                      <p className="field-hint">
                        Enthalten: {plan.features.join(' · ')}. Bereitstellung digital, keine Versandkosten.
                      </p>
                    </section>

                    <section className={styles.reviewBox} aria-labelledby="rv-addr">
                      <div className={styles.reviewHead}>
                        <h3 id="rv-addr">Konto &amp; Rechnungsadresse</h3>
                        <button type="button" className={styles.change} onClick={() => goTo(2)}>
                          Ändern<span className="visually-hidden">: Rechnungsadresse</span>
                        </button>
                      </div>
                      <address className={styles.address}>
                        {addr.firstName} {addr.lastName}
                        {addr.company && (
                          <>
                            <br />
                            {addr.company}
                            {addr.vatId && `, UID ${addr.vatId}`}
                          </>
                        )}
                        <br />
                        {addr.street}
                        <br />
                        {addr.zip} {addr.city}
                        <br />
                        {country}
                        <br />
                        {addr.email}
                      </address>
                    </section>

                    <section className={styles.reviewBox} aria-labelledby="rv-pay">
                      <div className={styles.reviewHead}>
                        <h3 id="rv-pay">Zahlungsart</h3>
                        <button type="button" className={styles.change} onClick={() => goTo(3)}>
                          Ändern<span className="visually-hidden">: Zahlungsart</span>
                        </button>
                      </div>
                      <p>{payLabel} (Demo)</p>
                    </section>

                    <section className={styles.reviewBox} aria-labelledby="rv-info">
                      <h3 id="rv-info">Informationen vor Vertragsabschluss</h3>
                      <ul className={styles.infoList}>
                        <li>
                          Verkäufer: {VEREIN.short} ({VEREIN.legalForm}, ZVR {VEREIN.zvr}), {VEREIN.address.street},{' '}
                          {VEREIN.address.zip} {VEREIN.address.city}, {EMAILS.office}
                        </li>
                        <li>
                          Systemanforderungen und Funktionsweise: <NewTabLink to="/produkt">Produktseite</NewTabLink>
                        </li>
                        <li>
                          Widerrufsrecht, Widerrufsbelehrung und Muster-Widerrufsformular:{' '}
                          <NewTabLink to="/lizenz#widerruf">Widerruf</NewTabLink>
                        </li>
                        <li>Kein offizielles Minecraft-Produkt. Nicht von Mojang oder Microsoft genehmigt.</li>
                      </ul>
                    </section>
                  </div>

                  <fieldset className={styles.fieldset}>
                    <legend>Zustimmungen</legend>
                    <div className={styles.checks}>
                      <CheckBox id="co-agb" required checked={consents.agb} onChange={setC('agb')} error={err('co-agb')}>
                        Ich akzeptiere die <NewTabLink to="/lizenz">Lizenz- und Nutzungsbedingungen sowie die AGB</NewTabLink>.
                      </CheckBox>
                      <CheckBox
                        id="co-privacy"
                        required
                        checked={consents.privacy}
                        onChange={setC('privacy')}
                        error={err('co-privacy')}
                      >
                        Ich habe die <NewTabLink to="/datenschutz">Datenschutzerklärung</NewTabLink> zur Kenntnis
                        genommen.
                      </CheckBox>
                      {plan.kind !== 'free' && (
                        <CheckBox
                          id="co-fagg"
                          required
                          checked={consents.fagg}
                          onChange={setC('fagg')}
                          error={err('co-fagg')}
                          hint={
                            <>
                              Erforderlich, damit wir {plan.kind === 'digital' ? 'Download und API-Zugang' : 'den API-Zugang'}{' '}
                              sofort bereitstellen können (§ 18 Abs 1 FAGG). Details in der{' '}
                              <NewTabLink to="/lizenz#widerruf">Widerrufsbelehrung</NewTabLink>.
                            </>
                          }
                        >
                          {plan.kind === 'digital' ? FAGG_DIGITAL : FAGG_SERVICE}
                        </CheckBox>
                      )}
                      <CheckBox
                        id="co-newsletter"
                        checked={consents.newsletter}
                        onChange={setC('newsletter')}
                        hint="Updates zu neuen Regionen, ca. einmal im Monat. Abmeldung jederzeit über den Link in jeder E-Mail. Demo: keine Anmeldung."
                      >
                        Ich möchte den Newsletter erhalten.
                      </CheckBox>
                    </div>
                  </fieldset>
                </div>
              )}

              <div className={styles.actions}>
                {step > 1 && (
                  <Button variant="outline" onClick={() => goTo((step - 1) as Step)}>
                    Zurück
                  </Button>
                )}
                <Button type="submit" variant={step === 4 ? 'primary' : 'dark'} size={step === 4 ? 'lg' : 'md'}>
                  {step < 4 ? 'Weiter' : plan.price > 0 ? 'Zahlungspflichtig bestellen' : 'Demo kostenlos anfordern'}
                </Button>
              </div>
              {step === 4 && (
                <p className="field-hint">
                  Demo: Mit dem Klick wird keine Zahlung ausgelöst und es werden keine Daten übertragen.
                  {plan.price > 0 && ` Gesamtbetrag: ${eur2(gross)}${plan.kind === 'service' ? ' pro Monat' : ''}.`}
                </p>
              )}
            </form>
          ) : (
            order && (
              <div className={`success-box ${styles.confirm}`}>
                <h2 id="step-heading" ref={headingRef} tabIndex={-1} className={styles.stepHeading}>
                  Danke für deine Bestellung!
                </h2>
                <dl className={styles.summary}>
                  <div>
                    <dt>Bestellnummer</dt>
                    <dd>
                      <strong>{order.no}</strong>
                    </dd>
                  </div>
                  <div>
                    <dt>Produkt</dt>
                    <dd>{order.plan.name}</dd>
                  </div>
                  <div>
                    <dt>Betrag</dt>
                    <dd>{priceText(order.plan)} (inkl. 20 % USt.)</dd>
                  </div>
                  <div>
                    <dt>API-Key (Demo)</dt>
                    <dd className={styles.keyRow}>
                      <code className={styles.key}>{order.key}</code>
                      <Button
                        variant="outline"
                        icon={<Copy aria-hidden="true" />}
                        onClick={async () =>
                          setStatus(
                            (await copyText(order.key))
                              ? 'API-Key in die Zwischenablage kopiert.'
                              : 'Kopieren nicht möglich – bitte den Key manuell markieren.',
                          )
                        }
                      >
                        Kopieren
                      </Button>
                    </dd>
                  </div>
                </dl>
                <p role="status" aria-live="polite" className={styles.status}>
                  {status}
                </p>
                <div className={styles.actions}>
                  {order.plan.kind !== 'service' && (
                    <Button to="/produkt" variant="primary" icon={<Download aria-hidden="true" />}>
                      Zum Download (Demo)
                    </Button>
                  )}
                  <Button to="/konto" variant="dark" icon={<KeyRound aria-hidden="true" />}>
                    Konto &amp; API öffnen
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setStatus('Demo: Es gibt keine echte Rechnung zum Herunterladen.')}
                  >
                    Rechnung herunterladen (Demo)
                  </Button>
                </div>
                <p className={styles.confirmNote}>
                  In der echten Version erhältst du an <strong>{order.email}</strong> eine Bestätigung auf einem
                  dauerhaften Datenträger (E-Mail mit PDF), inklusive Vertragsinhalt,{' '}
                  {order.plan.kind === 'free' ? '' : 'deiner Zustimmung zum sofortigen Leistungsbeginn, '}
                  Widerrufsbelehrung und Muster-Widerrufsformular. <strong>Demo: Es wurde nichts gesendet</strong>, keine
                  Zahlung ausgeführt und kein echter API-Key erzeugt.
                </p>
              </div>
            )
          )}
          </div>
        </div>
      </section>
    </>
  );
}
