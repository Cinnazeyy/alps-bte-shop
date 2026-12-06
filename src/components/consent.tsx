import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

/** Consent categories. "essential" is always on and therefore not stored. */
export interface Consent {
  analytics: boolean;
  media: boolean;
  /** ISO timestamp of the decision. */
  date: string;
}

export const CONSENT_KEY = 'alpsbte_consent_v1';

interface Ctx {
  consent: Consent | null;
  /** true while the banner should be shown (no decision yet or reopened). */
  bannerOpen: boolean;
  save: (c: Omit<Consent, 'date'>) => void;
  acceptAll: () => void;
  rejectAll: () => void;
  openSettings: () => void;
  closeBanner: () => void;
  reset: () => void;
}

const ConsentCtx = createContext<Ctx | null>(null);

function read(): Consent | null {
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    return raw ? (JSON.parse(raw) as Consent) : null;
  } catch {
    return null;
  }
}

export function ConsentProvider({ children }: { children: ReactNode }) {
  const [consent, setConsent] = useState<Consent | null>(() => read());
  const [bannerOpen, setBannerOpen] = useState<boolean>(() => read() === null);

  const save = useCallback((c: Omit<Consent, 'date'>) => {
    const value: Consent = { ...c, date: new Date().toISOString() };
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify(value));
    } catch {
      /* storage unavailable – keep in memory only */
    }
    setConsent(value);
    setBannerOpen(false);
  }, []);

  const reset = useCallback(() => {
    try {
      localStorage.removeItem(CONSENT_KEY);
    } catch {
      /* ignore */
    }
    setConsent(null);
    setBannerOpen(true);
  }, []);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => e.key === CONSENT_KEY && setConsent(read());
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      consent,
      bannerOpen,
      save,
      acceptAll: () => save({ analytics: true, media: true }),
      rejectAll: () => save({ analytics: false, media: false }),
      openSettings: () => setBannerOpen(true),
      closeBanner: () => setBannerOpen(false),
      reset,
    }),
    [consent, bannerOpen, save, reset],
  );

  return <ConsentCtx.Provider value={value}>{children}</ConsentCtx.Provider>;
}

export function useConsent() {
  const c = useContext(ConsentCtx);
  if (!c) throw new Error('useConsent outside ConsentProvider');
  return c;
}
