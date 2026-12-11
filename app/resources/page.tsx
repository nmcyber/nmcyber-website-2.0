import type { Metadata } from 'next';
import ResourceDirectory from '@/components/resources/resource-directory';
import ResourcesContactCTA from '@/components/resources/resources-contact-cta';
import PageHero from '@/components/shared/page-hero';
import { RESOURCES_PAGE } from '@/utils/constants';

const title = 'Free Cybersecurity Resources and Guides';
const description =
  'Explore free cybersecurity checklists, decision cards, lab templates and guides for businesses, leaders and cybersecurity learners.';
const canonical = '/resources';
const image = '/images/cybersecurity_desktop.png';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: {
    type: 'website',
    locale: 'en_AU',
    siteName: 'NMCYBER',
    url: canonical,
    title,
    description,
    images: [{ url: image, width: 409, height: 312 }],
  },
  twitter: {
    card: 'summary',
    title,
    description,
    images: [image],
  },
};

export default function ResourcesPage() {
  return (
    <>
      <PageHero {...RESOURCES_PAGE.resourcesHero} />
      <ResourceDirectory />
      <ResourcesContactCTA />
    </>
  );
}
