import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import GuideEmailForm from '@/components/resources/guide-email-form';
import { ctaHalo } from '@/components/shared/cta-styles';
import LayoutContainer from '@/components/shared/layout-container';
import { CONTACT_CTA_LINK } from '@/utils/constants';

export const metadata: Metadata = {
  title: 'Free Small Business Cybersecurity Checklist',
  description:
    'Request a free cybersecurity checklist for small businesses and sole traders. Review account protection, recovery preparation and useful incident records.',
  alternates: { canonical: '/resources/small-business-checklist' },
  robots: { index: false, follow: true },
};

function ChecklistHero() {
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
        <span className="text-xs font-bold tracking-[0.16em] text-cyan-200">FREE CHECKLIST</span>
        <span
          aria-hidden="true"
          className="h-px w-8 shrink-0 bg-gradient-to-l from-transparent to-accent"
        />
      </div>
      <h1 className="gradient-heading1 page-hero-heading max-w-[23ch] text-balance pb-2 text-4xl leading-[1.08] forced-colors:[-webkit-text-fill-color:CanvasText] sm:text-5xl lg:text-6xl">
        If your business relies on one laptop and one email account, start here.
      </h1>
      <p className="mt-6 max-w-prose text-base leading-relaxed text-cyan-50/80 sm:text-lg">
        Use the Small Business Cybersecurity Checklist to review everyday protection, prepare
        recovery routes and keep the information you would need during an incident.
      </p>
      <p className="mt-4 text-sm font-medium text-cyan-200">PDF · Free · Delivered by email</p>
    </header>
  );
}

export default function SmallBusinessChecklistPage() {
  return (
    <LayoutContainer>
      <ChecklistHero />

      <div className="grid items-start my-12 gap-6 lg:grid-cols-[minmax(0,1fr)_450px] lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-0">
        <section aria-labelledby="inside-checklist" className="items-start p-0 lg:p-8">
          <h2
            id="inside-checklist"
            className="font-plus-jakarta-sans text-3xl font-bold text-white"
          >
            Inside the checklist
          </h2>
          <ul className="mt-5 list-disc space-y-3 marker:text-transparent text-base leading-relaxed text-slate-300">
            {[
              'Account, device and payment protection checks.',
              'Account recovery and backup preparation.',
              'A guide to recording actions during an incident.',
              'Recovery follow-up and an emergency contact card.',
            ].map((item) => (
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
        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <GuideEmailForm
            heading="Get the checklist by email"
            submitLabel="Email me the checklist"
          />
        </div>
        <section
          aria-labelledby="use-checklist"
          className="items-start border-t border-accent/25 p-0 pt-8 lg:col-start-1 lg:row-start-2 lg:p-8"
        >
          <h2 id="use-checklist" className="font-plus-jakarta-sans text-2xl font-bold text-white">
            Make it useful today
          </h2>
          <p className="mt-4 max-w-prose text-base leading-relaxed text-slate-300">
            Start with the first page and verify the arrangements you already have.{' '}
            <strong className="font-semibold text-white">
              Choose one gap, assign it to a person and set a completion date.
            </strong>{' '}
            Keep a protected copy of the contact card available outside your everyday computer.
          </p>
          <aside
            aria-label="General guidance"
            className="mt-4 rounded-r-xl border-l-4 border-accent/50 bg-accent/5 px-4 py-3"
          >
            <p className="text-sm leading-relaxed text-slate-300">
              The checklist is general guidance. Your response to a real incident depends on what
              happened and the advice relevant to your business.
            </p>
          </aside>
        </section>
      </div>

      <section
        aria-labelledby="checklist-consultation"
        className="flex flex-col items-start gap-5 rounded-3xl border border-accent/25 bg-accent/[0.04] p-5 sm:p-8 lg:flex-row lg:items-center lg:justify-between"
      >
        <div>
          <h2
            id="checklist-consultation"
            className="font-plus-jakarta-sans text-2xl font-semibold text-cyan-100"
          >
            Want help turning the gaps into a plan?
          </h2>
          <p className="mt-2 max-w-prose text-base leading-relaxed text-slate-200">
            We can discuss a risk review or a practical staff session around the issues you
            identified.
          </p>
        </div>
        <Link
          href={CONTACT_CTA_LINK.href}
          className={`inline-flex min-h-11 max-w-full shrink-0 scroll-mt-24 items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 text-sm font-semibold text-cyan-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-100 ${ctaHalo}`}
        >
          <span>Discuss my next step</span>
          <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
        </Link>
      </section>
    </LayoutContainer>
  );
}
