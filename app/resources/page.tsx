import type { Metadata } from 'next';
import ResourceDirectory from '@/components/resources/resource-directory';
import PageHero from '@/components/shared/page-hero';
import { RESOURCES_PAGE } from '@/utils/constants';

const title = 'Free Online Cybersecurity Tools';
const description =
  'Explore practical cybersecurity checks, decision cards and templates for businesses and cybersecurity learners.';
const canonical = '/resources';
const image = '/images/cybersecurity_desktop.png';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  robots: { index: false, follow: true },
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
      <PageHero
        {...RESOURCES_PAGE.resourcesHero}
        backgroundBinary="/images/binary.svg"
        title="Start with something useful you can use today."
        description="Check a business gap, prepare a decision or make a piece of learning easier to explain. These tools give you a starting point and a clear next action."
      />
      <ResourceDirectory />
    </>
  );
}
