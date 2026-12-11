import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { ctaHalo } from '@/components/shared/cta-styles';
import LayoutContainer from '@/components/shared/layout-container';
import { CONTACT_CTA_LINK, RESOURCE_FOLLOW_UP } from '@/utils/constants';

export default function ResourcesContactCTA() {
  const { title, description, action } = RESOURCE_FOLLOW_UP;

  return (
    <LayoutContainer>
      <section
        aria-labelledby="resource-follow-up-title"
        className="flex flex-col items-start gap-6 rounded-3xl border border-accent/25 bg-linear-to-br from-[#192b40] via-[#122134] to-[#101c2c] p-6 sm:flex-row sm:items-center sm:justify-between lg:p-8"
      >
        <div>
          <h2
            id="resource-follow-up-title"
            className="font-[family-name:var(--font-poppins)] text-2xl font-bold text-cyan-100"
          >
            {title}
          </h2>
          <p className="mt-2 text-base text-cyan-200/80">{description}</p>
        </div>
        <Link
          href={CONTACT_CTA_LINK.href}
          className={`inline-flex min-h-11 max-w-full scroll-mt-24 shrink-0 items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-4 text-sm font-semibold text-cyan-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-100 ${ctaHalo}`}
        >
          <span>{action}</span>
          <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
        </Link>
      </section>
    </LayoutContainer>
  );
}
