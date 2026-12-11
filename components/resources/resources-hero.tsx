import PageHero from '@/components/shared/page-hero';
import { RESOURCES_PAGE } from '@/utils/constants';

export default function ResourcesHero() {
  return <PageHero {...RESOURCES_PAGE.resourcesHero} />;
}
