import type { LucideIcon } from 'lucide-react';
import CardIcon from '@/components/shared/card-icon';
import { ctaHalo } from '@/components/shared/cta-styles';
import LayoutContainer from '@/components/shared/layout-container';
import { type Resource, resourceSections } from './resource-catalogue';

function ResourceCard({
  resource: { title, description, icon, action },
  actionIcon: ActionIcon,
}: {
  resource: Resource;
  actionIcon: LucideIcon;
}) {
  return (
    <article className="group flex flex-col gap-4 rounded-4xl border border-accent/25 bg-accent/[0.06] p-5 hover:border-accent/70 hover:shadow-[0_0_20px_-4px_var(--color-accent)] motion-safe:transition-[border-color,box-shadow] motion-safe:duration-300 motion-safe:ease-in-out sm:p-6">
      <div className="flex items-center gap-4">
        <CardIcon icon={icon} />
        <h3 className="font-[family-name:var(--font-poppins)] text-base font-bold tracking-tight text-cyan-100 sm:text-lg">
          {title}
        </h3>
      </div>
      <p className="text-base leading-relaxed text-cyan-200/80">{description}</p>
      <button
        type="button"
        disabled
        className={`mt-auto inline-flex min-h-11 items-center gap-2 self-start rounded-full border border-accent/25 bg-accent/[0.06] px-4 text-left text-sm font-semibold text-cyan-100/70 ${ctaHalo}`}
      >
        {action}
        <ActionIcon aria-hidden="true" className="size-4 shrink-0" />
      </button>
    </article>
  );
}

export default function ResourceDirectory() {
  return resourceSections.map(
    ({ headingId, title, description, columns, actionIcon, resources }) => (
      <section key={headingId} aria-labelledby={headingId} className="px-0">
        <LayoutContainer>
          <h2 id={headingId} className="gradient-heading2 text-center">
            {title}
          </h2>
          <p className="mt-3 text-center text-cyan-200/80">{description}</p>
          <div className={`mt-8 grid gap-5 ${columns}`}>
            {resources.map((resource) => (
              <ResourceCard key={resource.id} resource={resource} actionIcon={actionIcon} />
            ))}
          </div>
        </LayoutContainer>
      </section>
    )
  );
}
