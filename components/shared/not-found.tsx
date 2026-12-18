'use client';

import { ArrowLeft, Home } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import BlurElement from './blur-element';

const SUGGESTED_LINKS = [
  { label: 'Services', href: '/services' },
  { label: 'About Us', href: '/about-us' },
  { label: 'Resources', href: '/resources' },
];

export default function NotFound() {
  const router = useRouter();

  const handleGoBack = () => {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      router.back();
    } else {
      router.push('/');
    }
  };

  return (
    <section className="relative flex min-h-[75dvh] items-center justify-center overflow-hidden px-4 py-16 sm:py-24">
      <div className="mx-auto w-full max-w-xl">
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-8 text-center backdrop-blur-md sm:p-12">
          {/* Pill */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-3.5 py-1">
            <span className="size-1.5 rounded-full bg-accent" />
            <span className="text-xs font-medium tracking-wider text-accent uppercase">
              Error 404
            </span>
          </div>

          {/* 404 & Copy */}
          <div className="font-[poppins] text-7xl font-extrabold tracking-tight text-white sm:text-8xl">
            404
          </div>
          <h1 className="gradient-heading1 mt-2 font-[poppins] text-2xl font-bold tracking-tight sm:text-3xl">
            Page not found
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-cyan-100/75 sm:text-base">
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-cyan-100/75 sm:text-base">
              {"Sorry, the page you're looking for doesn't exist or may have been moved."}
            </p>
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleGoBack}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-2.5 text-sm font-medium text-white backdrop-blur-md transition-all duration-200 hover:border-accent/50 hover:bg-accent/10 hover:text-accent sm:w-auto"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Go Back
            </button>

            <Link
              href="/"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-accent/50 bg-accent/15 px-6 py-2.5 text-sm font-semibold text-accent backdrop-blur-md transition-all duration-200 hover:bg-accent hover:text-slate-950 sm:w-auto"
            >
              <Home className="size-4" aria-hidden="true" />
              Back to Home
            </Link>
          </div>

          {/* Suggested Sections */}
          <div className="mt-8 border-t border-white/10 pt-6">
            <p className="mb-3 text-xs font-medium tracking-wider text-cyan-200/55 uppercase">
              Or try one of these pages
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {SUGGESTED_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-sm text-cyan-100/85 transition-colors duration-200 hover:border-accent/40 hover:bg-accent/10 hover:text-accent"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Ambient Glow */}
      <BlurElement
        position="top"
        positionValue="15%"
        zIndex={-5}
        opacity={0.2}
        size="280px"
        blur="80px"
        className="pointer-events-none left-[10%] top-[15%]"
      />
      <BlurElement
        position="right"
        positionValue="10%"
        zIndex={-5}
        opacity={0.15}
        size="220px"
        blur="80px"
        className="pointer-events-none right-[5%] bottom-[10%]"
      />
    </section>
  );
}
