'use client';

import { type FormEvent, useId, useRef, useState } from 'react';
import { ctaHalo } from '@/components/shared/cta-styles';

type GuideEmailFormProps = {
  heading: string;
  submitLabel: string;
};

const validationMessages = {
  missing: 'Enter your email address.',
  invalid: 'Enter a valid email address.',
};

type FormStatus = 'idle' | 'unavailable' | keyof typeof validationMessages;

export default function GuideEmailForm({ heading, submitLabel }: GuideEmailFormProps) {
  const id = useId();
  const emailInput = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<FormStatus>('idle');
  const error = status === 'missing' || status === 'invalid' ? validationMessages[status] : '';
  const unavailable = status === 'unavailable';

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const email = emailInput.current;
    if (!email) return;

    if (!email.validity.valid) {
      setStatus(email.validity.valueMissing ? 'missing' : 'invalid');
      email.focus();
      return;
    }

    setStatus('unavailable');
  }

  function clearFeedback() {
    setStatus('idle');
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      aria-labelledby={`${id}-heading`}
      aria-describedby={`${id}-delivery`}
      className="w-full min-w-0 space-y-5 rounded-2xl border border-slate-600/70 bg-linear-to-br from-[#192b40] via-[#122134] to-[#101c2c] p-5 hover:border-accent/40 hover:shadow-[0_0_30px_rgba(70,190,230,0.12)] motion-safe:transition-[border-color,box-shadow] sm:rounded-5xl sm:p-8"
    >
      <h2 id={`${id}-heading`} className="font-plus-jakarta-sans text-2xl font-semibold text-white">
        {heading}
      </h2>
      <p id={`${id}-delivery`} className="text-sm leading-relaxed text-slate-300">
        Enter your email address to request the guide.{' '}
        <span className="text-slate-500 text-xs">Cybersecurity updates are optional.</span>
      </p>
      <div className="space-y-2">
        <label htmlFor={`${id}-email`} className="block text-sm font-semibold text-white">
          Email address
        </label>
        <input
          ref={emailInput}
          id={`${id}-email`}
          type="email"
          autoComplete="email"
          required
          onChange={clearFeedback}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className="min-h-12 w-full rounded-lg border border-slate-400/80 bg-[#101e30] px-3.5 py-3 text-base text-white hover:border-accent/70 hover:shadow-[0_0_12px_rgba(70,190,230,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 aria-invalid:border-red-400 motion-safe:transition-[border-color,box-shadow] motion-safe:duration-200 motion-safe:ease-in-out"
        />
        <p id={`${id}-error`} role="alert" className={error ? 'text-sm text-red-300' : 'sr-only'}>
          {error}
        </p>
      </div>
      <label className="group flex min-h-11 cursor-pointer items-center gap-3 text-sm leading-relaxed text-slate-100">
        <input
          type="checkbox"
          onChange={clearFeedback}
          className="size-5 shrink-0 cursor-pointer rounded-sm accent-cyan-300 [color-scheme:dark] group-hover:shadow-[0_0_12px_rgba(70,190,230,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 motion-safe:transition-shadow motion-safe:duration-200 motion-safe:ease-in-out"
        />
        <span>
          I’d like to receive cybersecurity news
          <br /> and updates from NMCYBER.
        </span>
      </label>
      <button
        type="submit"
        className={`min-h-12 w-full cursor-pointer rounded-full border border-accent/40 bg-accent/10 px-5 text-sm font-semibold text-cyan-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-100 sm:w-auto ${ctaHalo}`}
      >
        {submitLabel}
      </button>
      {unavailable && (
        <output className="block text-sm text-cyan-100">
          Email delivery is currently unavailable. Please try again later.
        </output>
      )}
    </form>
  );
}
