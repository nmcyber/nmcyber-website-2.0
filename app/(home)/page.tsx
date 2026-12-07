import ContactForm from '@/components/landing/contact-form';
import FreeResources from '@/components/landing/free-resources';
import Hero from '@/components/landing/hero';
import Products from '@/components/landing/products-alt';
import Testimonials from '@/components/landing/testimonials';
import WhyHumanCentric from '@/components/landing/why-human-centric';
import StructuredData from '@/components/structured-data';
import { generateCompanyStructuredData } from '@/utils/structured-data';
import Awards from './_components/awards';
import WhyNMCyber from './_components/why-nmcyber';

export default function Home() {
  const structuredData = generateCompanyStructuredData();

  return (
    <>
      <StructuredData data={structuredData} />
      <Hero />
      <WhyHumanCentric />
      <Products />
      <WhyNMCyber />
      <Awards />
      <FreeResources />
      <Testimonials />
      <ContactForm />
    </>
  );
}
