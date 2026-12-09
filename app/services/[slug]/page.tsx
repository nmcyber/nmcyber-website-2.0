import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ServiceArticle from '@/components/service-details/service-article';
import { serviceDetails } from '@/components/service-details/service-details';
import { COMPANY_INFO, SERVICE_DIRECTORY } from '@/utils/constants';

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_DIRECTORY.services.map(({ slug }) => ({ slug }));
}

function getService(slug: string) {
  const service = SERVICE_DIRECTORY.services.find((entry) => entry.slug === slug);
  if (!service) notFound();
  return { service, detail: serviceDetails[service.slug] };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const { detail } = getService(slug);
  const url = `/services/${slug}`;
  const { seoTitle: title, description } = detail;
  const image = '/images/cybersecurity_desktop.png';
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: 'website',
      siteName: COMPANY_INFO.name,
      locale: 'en_AU',
      images: [{ url: image, width: 409, height: 312, alt: 'NMCYBER cybersecurity services' }],
    },
    twitter: { card: 'summary', title, description, images: [image] },
  };
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const { service, detail } = getService(slug);

  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Services',
        item: new URL('/services', COMPANY_INFO.website).href,
      },
      { '@type': 'ListItem', position: 2, name: service.name },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD is serialised and escaped below.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, '\\u003c') }}
      />
      <ServiceArticle serviceId={service.id} detail={detail} />
    </>
  );
}
