import type { Metadata } from 'next';
import Link from 'next/link';
import { WEBSITE_TERMS } from '@/utils/constants';

export const metadata: Metadata = {
  title: 'Website Terms & Policies | NMCYBER',
  description: WEBSITE_TERMS.intro,
};

export default function TermsAndPoliciesPage() {
  return (
    <main className="relative py-16 sm:py-24">
      <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
        <article className="rounded-2xl border border-accent/25 bg-accent/[0.06] p-6 backdrop-blur-md sm:p-10">
          <header className="border-b border-accent/20 pb-6 sm:pb-8">
            <h1 className="gradient-heading1 font-[poppins] text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              {WEBSITE_TERMS.title}
            </h1>
            <p className="mt-3 text-xs font-medium uppercase tracking-wider text-cyan-200/60">
              Last updated: {WEBSITE_TERMS.lastUpdated}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-cyan-100/90 sm:text-base">
              {WEBSITE_TERMS.intro}
            </p>
          </header>

          <ol className="mt-8 space-y-8">
            {WEBSITE_TERMS.sections.map((section, index) => (
              <li key={section.heading} className="space-y-3">
                <h2 className="font-[poppins] text-lg font-bold tracking-tight text-cyan-100 sm:text-xl">
                  {index + 1}. {section.heading}
                </h2>
                <div className="space-y-3">
                  {section.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-sm leading-relaxed text-cyan-200/80 sm:text-base"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </li>
            ))}
          </ol>

          <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-accent/20 pt-6 text-sm text-cyan-200/80">
            <p>
              Questions? Email{' '}
              <a
                href={`mailto:${WEBSITE_TERMS.contactEmail}`}
                className="font-medium text-accent underline underline-offset-2 transition-colors hover:text-cyan-100"
              >
                {WEBSITE_TERMS.contactEmail}
              </a>
            </p>
            <Link
              href="/"
              className="font-medium text-cyan-100 underline underline-offset-2 transition-colors hover:text-accent"
            >
              Back to home
            </Link>
          </footer>
        </article>
      </div>
    </main>
  );
}
