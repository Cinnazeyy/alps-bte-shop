import { PageHero } from '@/components/PageHero';
import { usePageTitle } from '@/hooks/usePageTitle';

// TODO(stub): replaced by the page implementation.
export default function Cookies() {
  usePageTitle('Cookie-Einstellungen');
  return <PageHero title='Cookie-Einstellungen' />;
}
