import { Check } from 'lucide-react';
import { sectionId } from './section-anchor';
import type { ServiceSection } from './service-details';
import { focusStyle, headingStyle, paragraphStyle } from './styles';

function SectionCards({
  cards,
  ordered,
}: {
  cards: NonNullable<ServiceSection['cards']>;
  ordered?: boolean;
}) {
  const List = ordered ? 'ol' : 'ul';
  return (
    <List className="mt-6 grid gap-3 sm:grid-cols-2">
      {cards.map((card, index) => (
        <li key={card.title} className="rounded-2xl border border-accent/25 bg-accent/[0.055] p-5">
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
  );
}

export default function ContentSection({ section }: { section: ServiceSection }) {
  const { title, items, body, cards, ordered, formats } = section;
  const id = sectionId(title);
  return (
    <section
      aria-labelledby={id}
      className="block border-b border-accent/15 px-0 py-8 sm:px-0 sm:py-10"
    >
      <h2 id={id} tabIndex={-1} className={`${headingStyle} scroll-mt-28 ${focusStyle}`}>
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
      {cards && <SectionCards cards={cards} ordered={ordered} />}
    </section>
  );
}
