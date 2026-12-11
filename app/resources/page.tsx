import ResourceDirectory from '@/components/resources/resource-directory';
import ResourcesContactCTA from '@/components/resources/resources-contact-cta';
import ResourcesHero from '@/components/resources/resources-hero';

export default function ResourcePage() {
  return (
    <>
      <ResourcesHero />
      <ResourceDirectory />
      <ResourcesContactCTA />
    </>
  );
}
