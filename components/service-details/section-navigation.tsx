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
      className="mt-8 self-start rounded-2xl border border-accent/20 bg-accent/[0.04] p-5 lg:sticky lg:top-24 lg:mt-10"
    >
      <h2 className="font-plus-jakarta-sans font-semibold text-cyan-50">On this page</h2>
      <ul className="mt-2 space-y-1">
        {titles.map((title) => (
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
  );
}
