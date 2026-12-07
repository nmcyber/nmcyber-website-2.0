import { ChevronDown } from 'lucide-react';
import { faqTitle, sectionId } from './section-anchor';
import type { ServiceDetail } from './service-details';
import { focusStyle, headingStyle, paragraphStyle } from './styles';

export default function ServiceFaq({ faqs }: Pick<ServiceDetail, 'faqs'>) {
  const id = sectionId(faqTitle);
  return (
    <section className="block px-0 py-8 sm:px-0 sm:py-10" aria-labelledby={id}>
      <h2 id={id} tabIndex={-1} className={`${headingStyle} scroll-mt-28 ${focusStyle}`}>
        {faqTitle}
      </h2>
      <div className="mt-5 divide-y divide-accent/20">
        {faqs.map(({ question, answer }) => (
          <details key={question} className="group service-faq-item">
            <summary
              className={`flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold text-cyan-100 hover:text-white group-open:text-white motion-safe:transition-colors [&::-webkit-details-marker]:hidden ${focusStyle}`}
            >
              {question}
              <ChevronDown
                aria-hidden="true"
                className="size-4 shrink-0 text-accent group-open:rotate-180 motion-safe:transition-transform motion-safe:duration-200"
              />
            </summary>
            <p className={`pb-5 ${paragraphStyle}`}>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
