import type { LucideIcon } from 'lucide-react';
import Link from 'next/link';
import CardIcon from '@/components/shared/card-icon';
import { ctaHalo } from '@/components/shared/cta-styles';
import LayoutContainer from '@/components/shared/layout-container';
import { type Resource, resourceSections } from './resource-catalogue';

function ResourceCard({
  resource: { id, title, description, icon, action, href },
  actionIcon: ActionIcon,
  availabilityId,
}: {
  resource: Resource;
  actionIcon: LucideIcon;
  availabilityId: string;
}) {
  const titleId = `resource-${id}-title`;
  const actionId = `resource-${id}-action`;
  const actionProps = {
    'aria-labelledby': `${actionId} ${titleId}`,
    'aria-describedby': availabilityId,
    className: `mt-auto inline-flex min-h-11 items-center gap-2 self-start rounded-full border border-accent/25 bg-accent/[0.06] px-4 text-left text-sm font-semibold text-cyan-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-100 disabled:text-cyan-100/70 ${ctaHalo}`,
  };
  const actionContent = (
    <>
      <span id={actionId}>{action}</span>
      <ActionIcon aria-hidden="true" className="size-4 shrink-0" />
    </>
  );

  return (
    <article className="group flex flex-col gap-4 rounded-4xl border border-accent/25 bg-accent/[0.06] p-5 hover:border-accent/70 hover:shadow-[0_0_20px_-4px_var(--color-accent)] motion-safe:transition-[border-color,box-shadow] motion-safe:duration-300 motion-safe:ease-in-out sm:p-6">
      <div className="flex items-center gap-4">
        <CardIcon icon={icon} />
        <h3
          id={titleId}
          className="min-w-0 [overflow-wrap:anywhere] font-[family-name:var(--font-poppins)] text-base font-bold tracking-tight text-cyan-100 sm:text-lg"
        >
          {title}
        </h3>
      </div>
      <p className="text-base leading-relaxed text-cyan-200/80">{description}</p>
      {href ? (
        <Link href={href} {...actionProps}>
          {actionContent}
        </Link>
      ) : (
        <button type="button" disabled {...actionProps}>
          {actionContent}
        </button>
      )}
    </article>
  );
}

export default function ResourceDirectory() {
  return resourceSections.map(
    ({ headingId, title, description, columns, actionIcon, resources }) => {
      const availabilityId = `${headingId}-availability`;

      return (
        <section key={headingId} aria-labelledby={headingId} className="px-0">
          <LayoutContainer>
            <h2
              id={headingId}
              className="gradient-heading2 text-center forced-colors:[-webkit-text-fill-color:CanvasText]"
            >
              {title}
            </h2>
            <p id={availabilityId} className="mt-3 text-center text-cyan-200/80">
              {description}
            </p>
            <ul className={`mt-8 grid list-disc gap-5 ${columns}`}>
              {resources.map((resource) => (
                <li key={resource.id} className="grid min-w-0">
                  <ResourceCard
                    resource={resource}
                    actionIcon={actionIcon}
                    availabilityId={availabilityId}
                  />
                </li>
              ))}
            </ul>
          </LayoutContainer>
        </section>
      );
    }
  );
}
