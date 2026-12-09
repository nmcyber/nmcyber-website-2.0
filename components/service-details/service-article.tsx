import ContentSection from './content-section';
import EnquiryLink from './enquiry-link';
import SectionNavigation from './section-navigation';
import type { ServiceDetail } from './service-details';
import ServiceFaq from './service-faq';
import ServiceHeader from './service-header';
import { headingStyle, paragraphStyle } from './styles';

export default function ServiceArticle({
  serviceId,
  detail,
}: {
  serviceId: string;
  detail: ServiceDetail;
}) {
  const { sections, closing, related } = detail;
  return (
    <article data-service-detail className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-8 sm:pb-24">
      <ServiceHeader serviceId={serviceId} detail={detail} />
      <div className="grid gap-x-14 lg:grid-cols-[minmax(14rem,1fr)_minmax(0,2.6fr)]">
        <SectionNavigation sections={sections} related={related} />
        <div>
          {sections.map((section) => (
            <ContentSection key={section.title} section={section} />
          ))}
          <ServiceFaq faqs={detail.faqs} />
        </div>
      </div>
      <footer className="flex flex-col items-start gap-6 rounded-3xl border border-accent/30 bg-gradient-to-br from-accent/10 to-accent/[0.025] p-6 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className={headingStyle}>{closing.title}</h2>
          <p className={`mt-3 ${paragraphStyle}`}>{closing.body}</p>
        </div>
        <EnquiryLink serviceId={serviceId} label={closing.action} />
      </footer>
    </article>
  );
}
