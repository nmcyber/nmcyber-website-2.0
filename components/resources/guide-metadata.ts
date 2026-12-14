import type { Metadata } from 'next';
import { COMPANY_INFO } from '@/utils/constants';

type GuideMetadata = {
  title: string;
  description: string;
  canonical: string;
  brand?: string;
};

const image = '/images/cybersecurity_desktop.png';

export function createGuideMetadata({
  title,
  description,
  canonical,
  brand = COMPANY_INFO.name,
}: GuideMetadata): Metadata {
  const brandedTitle = `${title} | ${brand}`;

  return {
    title: { absolute: brandedTitle },
    description,
    alternates: { canonical },
    // Keep guide detail pages out of search results until email delivery is available.
    robots: { index: false, follow: true },
    openGraph: {
      type: 'website',
      locale: 'en_AU',
      siteName: COMPANY_INFO.name,
      url: canonical,
      title: brandedTitle,
      description,
      images: [{ url: image, width: 409, height: 312 }],
    },
    twitter: {
      card: 'summary',
      title: brandedTitle,
      description,
      images: [image],
    },
  };
}
