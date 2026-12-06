import { siDiscord, siInstagram, siReddit, siTiktok, siX, siYoutube, siPatreon } from 'simple-icons';
import { Pickaxe } from 'lucide-react';
import type { SocialId } from '@/data/site';

const ICONS: Partial<Record<SocialId | 'patreon', { path: string }>> = {
  discord: siDiscord,
  youtube: siYoutube,
  instagram: siInstagram,
  tiktok: siTiktok,
  x: siX,
  reddit: siReddit,
  patreon: siPatreon,
};

export function SocialIcon({ id, size = 20 }: { id: SocialId | 'patreon'; size?: number }) {
  const icon = ICONS[id];
  if (!icon) return <Pickaxe width={size} height={size} aria-hidden="true" />;
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d={icon.path} />
    </svg>
  );
}
