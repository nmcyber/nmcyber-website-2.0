import ContactForm from '@/components/landing/contact-form';
import { SERVICE_DIRECTORY } from '@/utils/constants';

type ContactPageProps = {
  searchParams: Promise<{ service?: string | string[] }>;
};

export default async function ContactUsPage({ searchParams }: ContactPageProps) {
  const { service } = await searchParams;

  const selected = SERVICE_DIRECTORY.services.find(({ id }) => id === service);

  return <ContactForm initialService={selected?.enquiryOption} />;
}
