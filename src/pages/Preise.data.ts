// Plan details shared by Preise and Checkout (demo values). Base ids/prices come from PLANS in site.ts.
import { PLANS, type PlanId } from '@/data/site';

export interface PlanInfo {
  id: PlanId;
  name: string;
  price: number;
  /** Shown next to the price: "einmalig" / "pro Monat". */
  unit: string;
  features: string[];
  /** Contract duration / termination as shown in the order summary. */
  term: string;
  /** 'digital' = digital content (§ 18 Abs 1 Z 11 FAGG), 'service' = API subscription (§§ 16, 18 Abs 1 Z 1 FAGG). */
  kind: 'free' | 'digital' | 'service';
}

const MONTHLY = 'Monatlich, kündbar zum Ende des Abrechnungszeitraums';

const DETAILS: Record<PlanId, Omit<PlanInfo, 'id' | 'name' | 'price'>> = {
  demo: {
    unit: 'kostenlos',
    features: ['Ausschnitt Wien (10 × 10 km)', '1 Server', '1.000 API-Requests/Monat', 'Keine kommerzielle Nutzung'],
    term: 'Kostenlos, keine Laufzeit',
    kind: 'free',
  },
  world: {
    unit: 'einmalig',
    features: ['Installer + leere Welt', '12 Monate Explorer-API inklusive', '1 Server', 'E-Mail-Support'],
    term: 'Einmalzahlung; API-Zugang 12 Monate inklusive, keine automatische Verlängerung',
    kind: 'digital',
  },
  explorer: {
    unit: 'pro Monat',
    features: ['1 Server', '5 GB/Monat', '100.000 API-Requests/Monat', 'Community-Support'],
    term: MONTHLY,
    kind: 'service',
  },
  builder: {
    unit: 'pro Monat',
    features: ['3 Server', '25 GB/Monat, 500.000 Requests', 'Priority-Support', 'Kleine kommerzielle Nutzung'],
    term: MONTHLY,
    kind: 'service',
  },
  studio: {
    unit: 'pro Monat',
    features: ['10 Server', '100 GB/Monat, 2 Mio. Requests', 'Kommerzielle Nutzung, SLA 99,5 %', 'Zahlung auf Rechnung'],
    term: MONTHLY,
    kind: 'service',
  },
};

export const PLAN_INFO: PlanInfo[] = PLANS.map((p) => ({ id: p.id, name: p.name, price: p.price, ...DETAILS[p.id] }));

export const getPlan = (id: string | null | undefined): PlanInfo | undefined => PLAN_INFO.find((p) => p.id === id);

/** Always two decimals, Austrian format: 24,90 € */
export const eur2 = (n: number) =>
  n.toLocaleString('de-AT', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';

/** 20 % USt. contained in a gross price (rounded to cents). */
export const vatOf = (gross: number) => Math.round((gross - gross / 1.2) * 100) / 100;

/** Fake API key – random, generated locally, never sent anywhere. */
export function demoKey() {
  const bytes = new Uint8Array(12);
  crypto.getRandomValues(bytes);
  return 'demo_key_' + Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}
