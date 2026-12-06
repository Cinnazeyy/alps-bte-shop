import { Copy, Download, Eye, FileDown, RefreshCw, Trash2, Undo2, XCircle } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/Button';
import { DemoNotice } from '@/components/DemoNotice';
import { PageHero } from '@/components/PageHero';
import { EMAILS } from '@/data/site';
import { usePageTitle } from '@/hooks/usePageTitle';
import { copyText, demoKey, eur2, getPlan } from './Preise.data';
import styles from './Konto.module.scss';

const PLAN = getPlan('builder')!;
const RENEWAL = '06.01.2027';
const PERIOD = '06.11.–06.12.2026';
const CONTRACT_NO = 'DEMO-2026-0001';

const INVOICES = [
  { no: 'DEMO-R-2026-0002', date: '06.12.2026', amount: PLAN.price, status: 'Bezahlt' },
  { no: 'DEMO-R-2026-0001', date: '06.11.2026', amount: PLAN.price, status: 'Bezahlt' },
];

type DialogKind = 'cancel' | 'rotate' | 'withdraw' | 'delete';

/** Native modal <dialog>: focus moves into it, Esc closes, focus returns to the trigger. */
function ConfirmDialog({
  open,
  title,
  confirmLabel,
  onConfirm,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  confirmLabel: string;
  onConfirm: () => void;
  onClose: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const returnTo = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      returnTo.current = document.activeElement as HTMLElement | null;
      d.showModal();
      d.querySelector<HTMLElement>('[data-initial-focus]')?.focus();
    } else if (!open && d.open) {
      d.close();
    }
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-labelledby="dlg-title"
      onClose={() => {
        onClose();
        returnTo.current?.focus();
      }}
    >
      <h2 id="dlg-title" className={styles.dialogTitle}>
        {title}
      </h2>
      <div className={styles.dialogBody}>{children}</div>
      <div className={styles.dialogActions}>
        <Button variant="outline" onClick={onClose} data-initial-focus="">
          Abbrechen
        </Button>
        <Button variant="primary" onClick={onConfirm}>
          {confirmLabel}
        </Button>
      </div>
    </dialog>
  );
}

function Usage({ id, label, value, max, text }: { id: string; label: string; value: number; max: number; text: string }) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div className={styles.usage}>
      <div className={styles.usageHead}>
        <span id={id} className={styles.usageLabel}>
          {label}
        </span>
        <span className={styles.usageValue}>
          {text} ({Math.round(pct)} %)
        </span>
      </div>
      <div
        className={styles.bar}
        role="meter"
        aria-labelledby={id}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-valuetext={`${text}, ${Math.round(pct)} Prozent`}
      >
        <span style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function Status({ children }: { children: ReactNode }) {
  return (
    <p role="status" aria-live="polite" className={styles.status}>
      {children}
    </p>
  );
}

export default function Konto() {
  usePageTitle('Konto & API (Demo)');
  const [key, setKey] = useState(demoKey);
  const [reveal, setReveal] = useState(false);
  const [dialog, setDialog] = useState<DialogKind | null>(null);
  const [planMsg, setPlanMsg] = useState('');
  const [keyMsg, setKeyMsg] = useState('');
  const [invoiceMsg, setInvoiceMsg] = useState('');
  const [contractMsg, setContractMsg] = useState('');
  const [dataMsg, setDataMsg] = useState('');

  const close = () => setDialog(null);

  const confirm = () => {
    if (dialog === 'cancel')
      setPlanMsg(
        `Demo: nichts geändert. In der echten Version würde dein Abo zum ${RENEWAL} enden und du erhieltest eine Kündigungsbestätigung per E-Mail.`,
      );
    if (dialog === 'rotate') {
      setKey(demoKey());
      setReveal(false);
      setKeyMsg('Neuer Demo-Key erzeugt. Der bisherige Key wäre ab sofort ungültig.');
    }
    if (dialog === 'withdraw')
      setContractMsg(
        'Demo: Widerruf nicht übermittelt, nichts geändert. In der echten Version erhieltest du unverzüglich eine Eingangsbestätigung deines Widerrufs auf einem dauerhaften Datenträger (E-Mail).',
      );
    if (dialog === 'delete')
      setDataMsg(
        'Demo: Konto nicht gelöscht. In der echten Version würden wir deine Daten löschen, soweit keine gesetzliche Aufbewahrungspflicht (z. B. für Rechnungen) besteht, und dich innerhalb eines Monats informieren.',
      );
    close();
  };

  const masked = 'demo_key_' + '•'.repeat(12);

  return (
    <>
      <PageHero title="Konto &" highlight="API" lead="Dein Plan. Dein Key. Dein Verbrauch." />

      <section className="section" aria-label="Konto-Übersicht">
        <div className="container">
          <DemoNotice>
            Demo-Konto, keine Anmeldung. Es gibt keine echten Keys, keine echten Rechnungen und keine echten
            Vertragsänderungen – alle Aktionen zeigen nur eine Bestätigung.
          </DemoNotice>

          <div className={styles.grid}>
            {/* ---- Plan ---- */}
            <section className={styles.card} aria-labelledby="k-plan">
              <h2 id="k-plan" className={styles.cardTitle}>
                Dein Plan
              </h2>
              <dl className={styles.dl}>
                <div>
                  <dt>Plan</dt>
                  <dd>{PLAN.name}</dd>
                </div>
                <div>
                  <dt>Preis</dt>
                  <dd>{eur2(PLAN.price)} pro Monat (inkl. 20 % USt.)</dd>
                </div>
                <div>
                  <dt>Status</dt>
                  <dd>
                    <span className={styles.pill}>Aktiv</span>
                  </dd>
                </div>
                <div>
                  <dt>Nächste Verlängerung</dt>
                  <dd>
                    <time dateTime="2027-01-06">{RENEWAL}</time>
                  </dd>
                </div>
                <div>
                  <dt>Kündigung</dt>
                  <dd>monatlich zum Ende des Abrechnungszeitraums</dd>
                </div>
              </dl>
              <div className={styles.actions}>
                <Button to="/preise" variant="dark">
                  Plan wechseln
                </Button>
                <Button variant="outline" icon={<XCircle aria-hidden="true" />} onClick={() => setDialog('cancel')}>
                  Abo kündigen
                </Button>
              </div>
              <Status>{planMsg}</Status>
            </section>

            {/* ---- API key ---- */}
            <section className={styles.card} aria-labelledby="k-key">
              <h2 id="k-key" className={styles.cardTitle}>
                API-Key
              </h2>
              <p className={styles.keyLabel}>
                Dein API-Key (Demo)
              </p>
              <code className={styles.key}>
                {reveal ? (
                  key
                ) : (
                  <>
                    <span aria-hidden="true">{masked}</span>
                    <span className="visually-hidden">demo_key_ – Rest verborgen</span>
                  </>
                )}
              </code>
              <div className={styles.actions}>
                <Button
                  variant="outline"
                  icon={<Eye aria-hidden="true" />}
                  aria-pressed={reveal}
                  onClick={() => setReveal((r) => !r)}
                >
                  Key anzeigen
                </Button>
                <Button
                  variant="outline"
                  icon={<Copy aria-hidden="true" />}
                  onClick={async () =>
                    setKeyMsg(
                      (await copyText(key))
                        ? 'API-Key in die Zwischenablage kopiert.'
                        : 'Kopieren nicht möglich – bitte „Key anzeigen“ wählen und manuell markieren.',
                    )
                  }
                >
                  Kopieren
                </Button>
                <Button variant="outline" icon={<RefreshCw aria-hidden="true" />} onClick={() => setDialog('rotate')}>
                  Rotieren
                </Button>
              </div>
              <p className={styles.hint}>
                Teile deinen Key nicht. Bei Verdacht auf Missbrauch: rotieren. Wie du den Key verwendest, steht in der{' '}
                <Link to="/api">API-Dokumentation</Link>.
              </p>
              <Status>{keyMsg}</Status>
            </section>
          </div>

          {/* ---- Usage ---- */}
          <section className={`${styles.card} ${styles.block}`} aria-labelledby="k-usage">
            <div className={styles.cardHead}>
              <h2 id="k-usage" className={styles.cardTitle}>
                Verbrauch
              </h2>
              <p className={styles.period}>
                Zeitraum: <strong>{PERIOD}</strong>
              </p>
            </div>
            <div className={styles.usageGrid}>
              <Usage id="u-gb" label="Datenvolumen" value={12.4} max={25} text="12,4 GB von 25 GB" />
              <Usage id="u-req" label="API-Requests" value={312000} max={500000} text="312.000 von 500.000" />
            </div>
            <p className={styles.hint}>
              Bei Überschreitung wird gedrosselt; ein <Link to="/preise">Upgrade</Link> ist jederzeit möglich.
            </p>
          </section>

          {/* ---- Invoices ---- */}
          <section className={`${styles.card} ${styles.block}`} aria-labelledby="k-inv">
            <h2 id="k-inv" className={styles.cardTitle}>
              Rechnungen
            </h2>
            <div className="table-wrap" tabIndex={0} role="region" aria-label="Rechnungstabelle">
              <table className="table">
                <caption>Deine Rechnungen (Demo-Daten)</caption>
                <thead>
                  <tr>
                    <th scope="col">Rechnungsnr.</th>
                    <th scope="col">Datum</th>
                    <th scope="col">Leistung</th>
                    <th scope="col" className={styles.num}>
                      Betrag
                    </th>
                    <th scope="col">Status</th>
                    <th scope="col">Download</th>
                  </tr>
                </thead>
                <tbody>
                  {INVOICES.map((inv) => (
                    <tr key={inv.no}>
                      <th scope="row">{inv.no}</th>
                      <td>{inv.date}</td>
                      <td>{PLAN.name}-Abo, 1 Monat</td>
                      <td className={styles.num}>{eur2(inv.amount)}</td>
                      <td>{inv.status}</td>
                      <td>
                        <button
                          type="button"
                          className={styles.linkBtn}
                          onClick={() =>
                            setInvoiceMsg(`Demo: Rechnung ${inv.no} ist keine echte Datei und wird nicht heruntergeladen.`)
                          }
                        >
                          <Download aria-hidden="true" />
                          Download (Demo)<span className="visually-hidden">, Rechnung {inv.no}</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Status>{invoiceMsg}</Status>
          </section>

          <div className={styles.grid}>
            {/* ---- Withdrawal ---- */}
            <section className={styles.card} aria-labelledby="k-withdraw">
              <h2 id="k-withdraw" className={styles.cardTitle}>
                Vertrag widerrufen
              </h2>
              <p className={styles.text}>
                Wenn dir als Verbraucher:in ein Widerrufsrecht zusteht, kannst du deinen Vertrag hier online widerrufen.
                Bei digitalen Inhalten kann es nach § 18 FAGG erloschen sein, wenn du dem sofortigen Leistungsbeginn
                zugestimmt hast. Alle Details stehen in der <Link to="/lizenz#widerruf">Widerrufsbelehrung</Link>.
              </p>
              <div className={styles.actions}>
                <Button variant="dark" icon={<Undo2 aria-hidden="true" />} onClick={() => setDialog('withdraw')}>
                  Vertrag hier widerrufen
                </Button>
              </div>
              <Status>{contractMsg}</Status>
            </section>

            {/* ---- Data rights ---- */}
            <section className={styles.card} aria-labelledby="k-data">
              <h2 id="k-data" className={styles.cardTitle}>
                Deine Daten
              </h2>
              <p className={styles.text}>
                Du kannst eine Kopie deiner Daten anfordern (Auskunft und Datenübertragbarkeit, Art. 15 und 20 DSGVO) oder
                dein Konto löschen lassen (Art. 17 DSGVO). Mehr zu{' '}
                <Link to="/datenschutz#rechte">deinen Rechten</Link> – oder schreib an{' '}
                <a href={`mailto:${EMAILS.privacy}`}>{EMAILS.privacy}</a>.
              </p>
              <div className={styles.actions}>
                <Button
                  variant="outline"
                  icon={<FileDown aria-hidden="true" />}
                  onClick={() =>
                    setDataMsg(
                      'Demo: Es wurde kein Export erzeugt. In der echten Version erhieltest du deine Konto-, Bestell- und Nutzungsdaten als maschinenlesbare JSON-Datei.',
                    )
                  }
                >
                  Daten exportieren
                </Button>
                <Button variant="outline" icon={<Trash2 aria-hidden="true" />} onClick={() => setDialog('delete')}>
                  Konto löschen
                </Button>
              </div>
              <Status>{dataMsg}</Status>
            </section>
          </div>
        </div>
      </section>

      <ConfirmDialog
        open={dialog !== null}
        onClose={close}
        onConfirm={confirm}
        title={
          dialog === 'cancel'
            ? 'Abo wirklich kündigen?'
            : dialog === 'rotate'
              ? 'API-Key rotieren?'
              : dialog === 'withdraw'
                ? 'Vertrag widerrufen'
                : 'Konto wirklich löschen?'
        }
        confirmLabel={
          dialog === 'cancel'
            ? 'Kündigung bestätigen'
            : dialog === 'rotate'
              ? 'Neuen Key erzeugen'
              : dialog === 'withdraw'
                ? 'Widerruf bestätigen'
                : 'Konto löschen'
        }
      >
        {dialog === 'cancel' && (
          <p>
            Dein {PLAN.name}-Abo läuft bis zum Ende des Abrechnungszeitraums am {RENEWAL} weiter und endet dann. Danach
            funktioniert dein API-Key nicht mehr. Demo: Es wird nichts geändert.
          </p>
        )}
        {dialog === 'rotate' && (
          <p>
            Es wird ein neuer Key erzeugt. Der bisherige Key wird sofort ungültig – du musst den neuen Key in deinem
            Plugin eintragen. Demo: Der Key wird nur lokal in deinem Browser erzeugt.
          </p>
        )}
        {dialog === 'withdraw' && (
          <>
            <p>Mit dieser Erklärung widerrufst du folgenden Vertrag:</p>
            <dl className={styles.dl}>
              <div>
                <dt>Vertrag</dt>
                <dd>
                  {PLAN.name}-Abo, Bestellung {CONTRACT_NO}
                </dd>
              </div>
              <div>
                <dt>Name</dt>
                <dd>Demo-Konto</dd>
              </div>
              <div>
                <dt>Bestätigung an</dt>
                <dd>die E-Mail-Adresse deines Kontos</dd>
              </div>
            </dl>
            <p>Demo: Es wird kein Widerruf übermittelt.</p>
          </>
        )}
        {dialog === 'delete' && (
          <p>
            Dein Konto und deine API-Keys würden gelöscht. Rechnungen müssen wir aus steuerrechtlichen Gründen
            aufbewahren. Demo: Es wird nichts gelöscht.
          </p>
        )}
      </ConfirmDialog>
    </>
  );
}
