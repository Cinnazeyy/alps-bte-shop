import { PageHero } from '@/components/PageHero';
import { usePageTitle } from '@/hooks/usePageTitle';

// TODO(stub): replaced by the page implementation.
export default function NotFound() {
  usePageTitle('Seite nicht gefunden');
  return <PageHero title='Seite nicht gefunden' />;
}
