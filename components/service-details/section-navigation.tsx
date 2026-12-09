import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { faqTitle, sectionId } from './section-anchor';
import type { ServiceDetail } from './service-details';
import { focusStyle } from './styles';

export default function SectionNavigation({
  sections,
  related,
}: Pick<ServiceDetail, 'sections' | 'related'>) {
  const titles = [...sections.map(({ title }) => title), faqTitle];
  return (
    <nav
      aria-label="On this page"
      className="my-8 self-start rounded-2xl border border-accent/20 bg-accent/[0.04] px-5 pt-5 lg:sticky lg:top-24 lg:mt-10 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto"
    >
      <h2 className="font-plus-jakarta-sans font-semibold text-cyan-50 text-lg mb-4 lg:text-base">
        On this page
      </h2>
      <ul className="mt-3 space-y-1">
        {titles.map((title) => (
          <li key={title}>
            <a
              href={`#${sectionId(title)}`}
              className={`block min-h-12 lg:min-h-auto content-center py-2 lg:py-1.5 text-sm leading-relaxed text-cyan-100/85 underline decoration-transparent underline-offset-4 hover:text-white hover:decoration-accent/75 focus-visible:decoration-accent motion-safe:transition-colors motion-safe:duration-200 motion-safe:ease-in-out ${focusStyle}`}
            >
              {title}
            </a>
          </li>
        ))}
      </ul>
      {related && (
        <Link
          className={`mt-3 flex items-center gap-2 border-t border-accent/20 pt-4 pb-5 text-sm font-semibold text-accent underline decoration-transparent underline-offset-4 hover:decoration-current motion-safe:transition-colors motion-safe:duration-200 motion-safe:ease-in-out ${focusStyle}`}
          href={related.href}
        >
          {related.label}
          <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
        </Link>
      )}
    </nav>
  );
}
