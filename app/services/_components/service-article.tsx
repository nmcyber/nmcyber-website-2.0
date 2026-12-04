import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { SERVICE_DIRECTORY } from '@/utils/constants';
import type { ServiceDetail, ServiceSection } from '../_data/service-details';

const focusStyle =
  'rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent';
const headingStyle =
  'font-plus-jakarta-sans text-balance text-2xl font-bold tracking-tight text-cyan-50 sm:text-3xl';
const paragraphStyle = 'max-w-prose text-base leading-relaxed text-cyan-50/80 sm:text-lg';

function sectionId(title: string) {
  return title.toLowerCase().replaceAll(' ', '-');
}

function EnquiryLink({ serviceId, label }: { serviceId: string; label: string }) {
  return (
    <Button
      asChild
      variant={null}
      className="h-auto min-h-12 max-w-full whitespace-normal rounded-full bg-gradient-to-r from-[var(--button-gradient-start)] to-[#087396] has-[>svg]:px-6 py-3 text-center font-semibold text-white hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
    >
      <Link href={{ ...SERVICE_DIRECTORY.enquiryDestination, query: { service: serviceId } }}>
        {label}
        <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    </Button>
  );
}

function ContentSection({ section }: { section: ServiceSection }) {
  const { title, items, body, cards, ordered, formats } = section;
  const List = ordered ? 'ol' : 'ul';
  return (
    <section
      aria-labelledby={sectionId(title)}
      className="block border-b border-accent/15 px-0 py-8 sm:px-0 sm:py-10"
    >
      <h2 id={sectionId(title)} className={`${headingStyle} scroll-mt-28`}>
        {title}
      </h2>
      {items && (
        <ul className="mt-5 space-y-3">
          {items.map((item) => (
            <li key={item} className="flex items-start gap-3 leading-relaxed text-cyan-50/85">
              <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-accent" />
              {item}
            </li>
          ))}
        </ul>
      )}
      {body && <p className={`mt-4 ${paragraphStyle}`}>{body}</p>}
      {formats && (
        <ul aria-label="Training formats" className="mt-4 flex flex-wrap gap-2">
          {formats.map((format) => (
            <li
              key={format}
              className="rounded-full border border-accent/20 px-3 py-1 text-sm text-cyan-100"
            >
              {format}
            </li>
          ))}
        </ul>
      )}
      {cards && (
        <List className="mt-6 grid gap-3 sm:grid-cols-2">
          {cards.map((card, index) => (
            <li
              key={card.title}
              className="rounded-2xl border border-accent/25 bg-accent/[0.055] p-5"
            >
              <h3 className="font-plus-jakarta-sans text-lg font-semibold text-cyan-100">
                {ordered && (
                  <span aria-hidden="true" className="mr-2 text-accent">
                    {index + 1}.
                  </span>
                )}
                {card.title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-cyan-50/80">{card.body}</p>
            </li>
          ))}
        </List>
      )}
    </section>
  );
}

export default function ServiceArticle({
  serviceId,
  detail,
}: {
  serviceId: string;
  detail: ServiceDetail;
}) {
  const { sections, closing, related } = detail;
  return (
    <article className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-8 sm:pb-24">
      <header className="relative isolate border-b border-accent/25 py-9 sm:py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_65%,rgba(18,167,204,0.12),transparent_64%)]"
        />
        <Link
          href={`/services#${serviceId}`}
          className={`inline-flex min-h-11 items-center gap-2 text-sm text-cyan-200 hover:underline ${focusStyle}`}
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          All services
        </Link>
        <div className="mb-7 mt-7 flex items-center gap-3">
          <span aria-hidden="true" className="h-px w-9 shrink-0 bg-accent" />
          <span className="text-xs font-bold tracking-[0.16em] text-cyan-200">
            {detail.eyebrow}
          </span>
        </div>
        <h1 className="gradient-heading1 services-heading max-w-[23ch] text-balance text-4xl leading-[1.08] sm:text-5xl lg:text-6xl">
          {detail.title}
        </h1>
        <p className={`my-6 ${paragraphStyle}`}>{detail.intro}</p>
        <EnquiryLink serviceId={serviceId} label={detail.action} />
      </header>
      <div className="grid gap-x-14 lg:grid-cols-[minmax(14rem,1fr)_minmax(0,2.6fr)]">
        <nav
          aria-label="On this page"
          className="mt-8 self-start rounded-2xl border border-accent/20 bg-accent/[0.04] p-5 lg:sticky lg:top-24 lg:mt-10"
        >
          <h2 className="font-plus-jakarta-sans font-semibold text-cyan-50">On this page</h2>
          <ul className="mt-2 space-y-1">
            {[...sections.map(({ title }) => title), 'Frequently asked questions'].map((title) => (
              <li key={title}>
                <a
                  href={`#${sectionId(title)}`}
                  className={`block py-1.5 text-sm leading-relaxed text-cyan-100/85 hover:text-white hover:underline ${focusStyle}`}
                >
                  {title}
                </a>
              </li>
            ))}
          </ul>
          {related && (
            <Link
              className={`mt-3 flex items-center gap-2 border-t border-accent/20 pt-4 text-sm font-semibold text-accent hover:underline ${focusStyle}`}
              href={related.href}
            >
              {related.label}
              <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
            </Link>
          )}
        </nav>
        <div>
          {sections.map((section) => (
            <ContentSection key={section.title} section={section} />
          ))}
          <section
            className="block px-0 py-8 sm:px-0 sm:py-10"
            aria-labelledby="frequently-asked-questions"
          >
            <h2 id="frequently-asked-questions" className={`${headingStyle} scroll-mt-28`}>
              Frequently asked questions
            </h2>
            <div className="mt-5 divide-y divide-accent/20">
              {detail.faqs.map(({ question, answer }) => (
                <details key={question} className="group">
                  <summary
                    className={`flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold text-cyan-100 [&::-webkit-details-marker]:hidden ${focusStyle}`}
                  >
                    {question}
                    <ChevronDown
                      aria-hidden="true"
                      className="size-4 shrink-0 text-accent group-open:rotate-180"
                    />
                  </summary>
                  <p className={`pb-5 ${paragraphStyle}`}>{answer}</p>
                </details>
              ))}
            </div>
          </section>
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
