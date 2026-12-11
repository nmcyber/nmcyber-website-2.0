import ResourceDirectory from '@/components/resources/resource-directory';
import ResourcesContactCTA from '@/components/resources/resources-contact-cta';
import PageHero from '@/components/shared/page-hero';
import { RESOURCES_PAGE } from '@/utils/constants';

export default function ResourcesPage() {
  return (
    <>
      <PageHero {...RESOURCES_PAGE.resourcesHero} />
      <ResourceDirectory />
      <ResourcesContactCTA />
    </>
  );
}
