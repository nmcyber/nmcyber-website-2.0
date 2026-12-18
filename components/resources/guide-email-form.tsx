'use client';

import { Turnstile, type TurnstileInstance } from '@marsidev/react-turnstile';
import { type FormEvent, useId, useRef, useState } from 'react';
import { ctaHalo } from '@/components/shared/cta-styles';

type GuideEmailFormProps = {
  guideId: string;
  heading: string;
  submitLabel: string;
};

const validationMessages = {
  missing: 'Enter your email address.',
  invalid: 'Enter a valid email address.',
};

type FormStatus = 'idle' | 'sending' | 'success' | 'failed' | keyof typeof validationMessages;

export default function GuideEmailForm({ guideId, heading, submitLabel }: GuideEmailFormProps) {
  const id = useId();
  const emailInput = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<FormStatus>('idle');
  const error = status === 'missing' || status === 'invalid' ? validationMessages[status] : '';
  const turnstile = useRef<TurnstileInstance>(null);
  const [token, setToken] = useState<string | null>(null);
  const [feedback, setFeedback] = useState('');
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const sending = status === 'sending';

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;

    const email = emailInput.current;
    if (!email) return;

    if (!email.validity.valid) {
      setStatus(email.validity.valueMissing ? 'missing' : 'invalid');
      email.focus();
      return;
    }

    if (!token) {
      setStatus('failed');
      setFeedback('Complete the human verification check.');
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch('/api/resources', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.value, guideId, token }),
      });
      if (!response.ok) {
        const result = (await response.json()) as { error?: string };
        setStatus('failed');
        setFeedback(result.error ?? 'Could not email the guide. Please try again.');
        return;
      }

      setStatus('success');
      setFeedback('Your guide has been sent. Check your inbox for the PDF.');
    } catch {
      setStatus('failed');
      setFeedback('Could not email the guide. Please try again.');
    } finally {
      setToken(null);
      turnstile.current?.reset();
    }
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
        Enter your email address to receive the guide as a PDF attachment.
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
          readOnly={sending}
          onChange={clearFeedback}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-delivery ${id}-error` : `${id}-delivery`}
          className="min-h-12 w-full rounded-lg border border-slate-400/80 bg-[#101e30] px-3.5 py-3 text-base text-white hover:border-accent/70 hover:shadow-[0_0_12px_rgba(70,190,230,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 aria-invalid:border-red-400 motion-safe:transition-[border-color,box-shadow] motion-safe:duration-200 motion-safe:ease-in-out"
        />
        <p id={`${id}-error`} role="alert" className={error ? 'text-sm text-red-300' : 'sr-only'}>
          {error}
        </p>
      </div>
      {siteKey ? (
        <Turnstile
          ref={turnstile}
          siteKey={siteKey}
          options={{ theme: 'dark', size: 'flexible', appearance: 'interaction-only' }}
          onSuccess={setToken}
          onExpire={() => setToken(null)}
          onError={() => {
            setToken(null);
            if (!sending) {
              setStatus('failed');
              setFeedback('Verification failed to load. Please refresh and try again.');
            }
          }}
        />
      ) : (
        <output className="text-sm text-slate-300">
          Email delivery is currently unavailable. Please try again later.
        </output>
      )}
      <div>
        <button
          type="submit"
          disabled={!siteKey || sending}
          className={`min-h-12 w-full cursor-pointer rounded-full border border-accent/40 bg-accent/10 px-5 text-sm font-semibold text-cyan-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-100 sm:w-auto ${ctaHalo}`}
        >
          {sending ? 'Sending…' : submitLabel}
        </button>
        <output className="mt-2 block text-sm text-cyan-100 empty:hidden">
          {sending ? 'Sending your guide…' : null}
          {status === 'success' || status === 'failed' ? feedback : null}
        </output>
      </div>
    </form>
  );
}
