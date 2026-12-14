import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import GuideEmailForm from '@/components/resources/guide-email-form';
import { ctaHalo } from '@/components/shared/cta-styles';
import LayoutContainer from '@/components/shared/layout-container';

type GuideLink = { href: string; label: string };

export type GuideDetailContent = {
  hero: { eyebrow: string; heading: string; introduction: string };
  contents: { heading: string; items: readonly string[] };
  form: { heading: string; submitLabel: string };
  guidance: { heading: string; body: ReactNode; note?: string };
  followUp: {
    heading: string;
    description: string;
    primaryLink: GuideLink;
    secondaryLink?: GuideLink;
  };
};

function GuideHero({ eyebrow, heading, introduction }: GuideDetailContent['hero']) {
  return (
    <header className="relative isolate flex flex-col items-center border-b border-accent/25 py-9 text-center sm:py-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_65%,rgba(18,167,204,0.12),transparent_64%)]"
      />
      <Link
        href="/resources"
        className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm text-cyan-200 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-100"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        All resources
      </Link>
      <div className="my-6 flex items-center justify-center gap-3">
        <span
          aria-hidden="true"
          className="h-px w-8 shrink-0 bg-gradient-to-r from-transparent to-accent"
        />
        <span className="text-xs font-bold tracking-[0.16em] text-cyan-200">{eyebrow}</span>
        <span
          aria-hidden="true"
          className="h-px w-8 shrink-0 bg-gradient-to-l from-transparent to-accent"
        />
      </div>
      <h1 className="gradient-heading1 page-hero-heading max-w-[23ch] text-balance pb-2 text-4xl leading-[1.08] forced-colors:[-webkit-text-fill-color:CanvasText] sm:text-5xl lg:text-6xl">
        {heading}
      </h1>
      <p className="mt-6 max-w-prose text-base leading-relaxed text-cyan-50/80 sm:text-lg">
        {introduction}
      </p>
      <p className="mt-4 text-sm font-medium text-cyan-200">PDF · Free · Delivered by email</p>
    </header>
  );
}

export default function GuideDetailPage({ content }: { content: GuideDetailContent }) {
  const { hero, contents, form, guidance, followUp } = content;
  return (
    <LayoutContainer className="[&_:is(a,button,input)]:scroll-mt-24">
      <GuideHero {...hero} />

      <div className="grid grid-cols-1 items-start my-12 gap-6 lg:grid-cols-[minmax(0,1fr)_450px] lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-0">
        <section aria-labelledby="guide-contents" className="items-start p-0 lg:p-8">
          <h2 id="guide-contents" className="font-plus-jakarta-sans text-3xl font-bold text-white">
            {contents.heading}
          </h2>
          <ul className="mt-5 list-disc space-y-3 marker:text-transparent text-base leading-relaxed text-slate-300">
            {contents.items.map((item) => (
              <li key={item} className="relative pl-7">
                <Check
                  aria-hidden="true"
                  className="absolute top-1.5 left-0 size-4 text-cyan-300"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
        <div className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <GuideEmailForm {...form} />
        </div>
        <section
          aria-labelledby="guide-guidance"
          className="items-start border-t border-accent/25 p-0 pt-8 lg:col-start-1 lg:row-start-2 lg:p-8"
        >
          <h2 id="guide-guidance" className="font-plus-jakarta-sans text-2xl font-bold text-white">
            {guidance.heading}
          </h2>
          <p className="mt-4 max-w-prose text-base leading-relaxed text-slate-300 [&_strong]:font-semibold [&_strong]:text-white">
            {guidance.body}
          </p>
          {guidance.note && (
            <aside
              aria-label="General guidance"
              className="mt-4 rounded-r-xl border-l-4 border-accent/50 bg-accent/5 px-4 py-3"
            >
              <p className="text-sm leading-relaxed text-slate-300">{guidance.note}</p>
            </aside>
          )}
        </section>
      </div>

      <section
        aria-labelledby="guide-follow-up"
        className="flex flex-col items-start gap-5 rounded-3xl border border-accent/25 bg-accent/[0.04] p-5 sm:p-8 lg:flex-row lg:items-center lg:justify-between"
      >
        <div>
          <h2
            id="guide-follow-up"
            className="font-plus-jakarta-sans text-2xl font-semibold text-cyan-100"
          >
            {followUp.heading}
          </h2>
          <p className="mt-2 max-w-prose text-base leading-relaxed text-slate-200">
            {followUp.description}
          </p>
          {followUp.secondaryLink && (
            <Link
              href={followUp.secondaryLink.href}
              className="mt-3 inline-flex min-h-11 items-center rounded-sm text-sm font-semibold text-cyan-200 underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-100"
            >
              {followUp.secondaryLink.label}
            </Link>
          )}
        </div>
        <Link
          href={followUp.primaryLink.href}
          className={`inline-flex min-h-11 max-w-full shrink-0 items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 text-sm font-semibold text-cyan-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-100 ${ctaHalo}`}
        >
          <span>{followUp.primaryLink.label}</span>
          <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
        </Link>
      </section>
    </LayoutContainer>
  );
}
