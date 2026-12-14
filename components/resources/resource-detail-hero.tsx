import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export type ResourceDetailHeroProps = {
  eyebrow: string;
  heading: string;
  introduction: string;
  format?: string;
};

export default function ResourceDetailHero({
  eyebrow,
  heading,
  introduction,
  format,
}: ResourceDetailHeroProps) {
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
      {format && <p className="mt-4 text-sm font-medium text-cyan-200">{format}</p>}
    </header>
  );
}
