import { useEffect } from 'react';

/** Sets a unique document title per page (WCAG 2.4.2). */
export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} – Alps BTE Terrain` : 'Alps BTE Terrain – Die echten Alpen in deiner Minecraft-Welt';
  }, [title]);
}
