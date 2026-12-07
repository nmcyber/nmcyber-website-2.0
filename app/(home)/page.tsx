import Awards from '@/components/awards/awards';
import ContactForm from '@/components/landing/contact-form';
import FreeResources from '@/components/landing/free-resources';
import Hero from '@/components/landing/hero';
import Products from '@/components/landing/products-alt';
import Testimonials from '@/components/landing/testimonials';
import WhyHumanCentric from '@/components/landing/why-human-centric';
import StructuredData from '@/components/structured-data';
import WhyNMCyber from '@/components/why-nmcyber/why-nmcyber';
import { generateCompanyStructuredData } from '@/utils/structured-data';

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
