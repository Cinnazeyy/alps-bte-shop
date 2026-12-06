// Plan details shared by Preise, Checkout and Konto (demo values, see
// briefing 02/10/11 – E.2, E.3). Base prices/ids come from PLANS in site.ts.
import { PLANS, type PlanId } from '@/data/site';

export interface PlanInfo {
  id: PlanId;
  name: string;
  price: number;
  /** Short price suffix shown next to the amount. */
  unit: string;
  tagline: string;
  features: string[];
  cta: string;
  /** Contract duration / termination as shown in the order summary. */
  term: string;
  /** 'digital' = download/digital content (§ 18 Abs 1 Z 11 FAGG), 'service' = ongoing API subscription. */
  kind: 'free' | 'digital' | 'service';
  popular?: boolean;
}

const DETAILS: Record<PlanId, Omit<PlanInfo, 'id' | 'name' | 'price'>> = {
  demo: {
    unit: 'kostenlos',
    tagline: 'Zum Ausprobieren – ein kleiner Ausschnitt von Wien.',
    features: [
      'Begrenzte Region (Wien, 10 × 10 km)',
      '1.000 API-Requests/Monat',
      '1 Server',
      'Keine kommerzielle Nutzung',
      'Community-Support',
    ],
    cta: 'Demo starten',
    term: 'Kostenlos, keine Laufzeit',
    kind: 'free',
  },
  world: {
    unit: 'einmalig',
    tagline: 'Installer und leere Welt – inklusive 12 Monate Explorer-API.',
    features: [
      'Installer + leere Welt',
      '12 Monate Explorer-API (5 GB/Monat)',
      '1 Server',
      'Updates für 12 Monate',
      'E-Mail-Support',
    ],
    cta: 'World Pack kaufen',
    term: 'Einmalzahlung; API-Zugang 12 Monate inklusive, danach optional kostenpflichtig – keine automatische Verlängerung',
    kind: 'digital',
  },
  explorer: {
    unit: 'pro Monat',
    tagline: 'Für deinen privaten Server.',
    features: ['1 Server', '5 GB/Monat', '100.000 Requests/Monat', 'Community-Support'],
    cta: 'Explorer wählen',
    term: 'Monatlich, kündbar zum Ende des Abrechnungszeitraums',
    kind: 'service',
  },
  builder: {
    unit: 'pro Monat',
    tagline: 'Für Communities mit mehreren Servern.',
    features: [
      '3 Server',
      '25 GB/Monat',
      '500.000 Requests/Monat',
      'Priority-Support',
      'Kleine kommerzielle Nutzung',
    ],
    cta: 'Builder wählen',
    term: 'Monatlich, kündbar zum Ende des Abrechnungszeitraums',
    kind: 'service',
    popular: true,
  },
  studio: {
    unit: 'pro Monat',
    tagline: 'Für Schulen, Tourismus und Agenturen.',
    features: [
      '10 Server',
      '100 GB/Monat',
      '2.000.000 Requests/Monat',
      'Kommerzielle Nutzung',
      'SLA 99,5 %',
      'Zahlung auf Rechnung',
    ],
    cta: 'Studio wählen',
    term: 'Monatlich, kündbar zum Ende des Abrechnungszeitraums',
    kind: 'service',
  },
};

export const PLAN_INFO: PlanInfo[] = PLANS.map((p) => ({ id: p.id, name: p.name, price: p.price, ...DETAILS[p.id] }));

export const getPlan = (id: string | null | undefined): PlanInfo | undefined => PLAN_INFO.find((p) => p.id === id);

/** Always two decimals, Austrian format: 24,90 € */
export const eur2 = (n: number) =>
  n.toLocaleString('de-AT', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';

/** "9,90 € pro Monat" / "39,00 € einmalig" / "0,00 €" */
export const priceText = (p: PlanInfo) => (p.price === 0 ? eur2(0) : `${eur2(p.price)} ${p.unit}`);

/** 20 % USt. contained in a gross price (rounded to cents). */
export const vatSplit = (gross: number) => {
  const net = Math.round((gross / 1.2) * 100) / 100;
  return { net, vat: Math.round((gross - net) * 100) / 100, gross };
};

/** Fake API key – random, generated locally, never sent anywhere. */
export function demoKey() {
  const bytes = new Uint8Array(12);
  crypto.getRandomValues(bytes);
  return 'demo_key_' + Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

/** Copies text to the clipboard; resolves to false if the browser refuses. */
export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
