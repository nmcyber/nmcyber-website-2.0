import Image from 'next/image';
import type { ReactNode } from 'react';
import LayoutContainer from './layout-container';

interface PageHeroProps {
  subtitle: string;
  title: string;
  description: string;
  backgroundHero: string;
  backgroundBinary: string;
  children?: ReactNode;
}

export default function PageHero({
  subtitle,
  title,
  description,
  backgroundHero,
  backgroundBinary,
  children,
}: PageHeroProps) {
  return (
    <section id="hero" className="isolate overflow-hidden px-0">
      <LayoutContainer className="space-y-6 text-center sm:space-y-8">
        <div className="flex items-center justify-center gap-3">
          <span aria-hidden="true" className="h-px w-16 bg-accent/60" />
          <span className="font-plus-jakarta-sans text-sm font-bold uppercase leading-[14px] text-cyan-200">
            {subtitle}
          </span>
          <span aria-hidden="true" className="h-px w-16 bg-accent/60" />
        </div>
        <h1 className="gradient-heading1 page-hero-heading mx-auto max-w-[22ch] text-balance py-2">
          {title}
        </h1>
        <p className="mx-auto max-w-4xl text-lg leading-relaxed text-white/80 sm:text-xl">
          {description}
        </p>
        {children}
      </LayoutContainer>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <Image
          src={backgroundHero}
          alt=""
          fill
          className="hidden object-cover object-top opacity-60 md:block"
        />
        <div className="absolute inset-y-0 left-0 w-3/10">
          <Image src={backgroundBinary} alt="" fill className="object-contain opacity-40" />
        </div>
      </div>
    </section>
  );
}
