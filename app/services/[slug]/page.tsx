import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SERVICE_DIRECTORY } from '@/utils/constants';
import ServiceArticle from '../_components/service-article';
import { serviceDetails } from '../_data/service-details';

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
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: 'website', siteName: 'NMCYBER', locale: 'en_AU' },
    twitter: { card: 'summary', title, description },
  };
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const { service, detail } = getService(slug);

  return <ServiceArticle serviceId={service.id} detail={detail} />;
}
