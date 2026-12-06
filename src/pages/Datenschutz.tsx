import { PageHero } from '@/components/PageHero';
import { usePageTitle } from '@/hooks/usePageTitle';

// TODO(stub): replaced by the page implementation.
export default function Datenschutz() {
  usePageTitle('Datenschutzerklärung');
  return <PageHero title='Datenschutzerklärung' />;
}
