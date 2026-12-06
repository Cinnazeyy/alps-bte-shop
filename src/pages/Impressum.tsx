import { PageHero } from '@/components/PageHero';
import { usePageTitle } from '@/hooks/usePageTitle';

// TODO(stub): replaced by the page implementation.
export default function Impressum() {
  usePageTitle('Impressum');
  return <PageHero title='Impressum' />;
}
