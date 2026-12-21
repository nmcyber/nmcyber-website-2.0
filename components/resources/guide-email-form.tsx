'use client';

import { Turnstile, type TurnstileInstance } from '@marsidev/react-turnstile';
import { type FormEvent, useId, useRef, useState } from 'react';
import { ctaHalo } from '@/components/shared/cta-styles';

type GuideEmailFormProps = {
  guideId: string;
  heading: string;
  submitLabel: string;
};

const deliveryError = 'Could not email the guide. Please try again.';
const deliverySuccess = 'Your guide has been sent. Check your inbox for the PDF.';
const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

type FormState =
  | { status: 'idle' | 'sending' }
  | { status: 'email-error' | 'feedback'; message: string };

export default function GuideEmailForm({ guideId, heading, submitLabel }: GuideEmailFormProps) {
  const id = useId();
  const emailInput = useRef<HTMLInputElement>(null);
  const turnstile = useRef<TurnstileInstance>(null);
  const [token, setToken] = useState<string | null>(null);
  const [formState, setFormState] = useState<FormState>({ status: 'idle' });

  const isSending = formState.status === 'sending';
  const emailError = formState.status === 'email-error' ? formState.message : '';
  const feedback = formState.status === 'feedback' ? formState.message : '';

  function handleVerificationError() {
    setToken(null);
    setFormState((current) =>
      current.status === 'sending'
        ? current
        : {
            status: 'feedback',
            message: 'Verification failed to load. Please refresh and try again.',
          }
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const emailField = emailInput.current;
    if (!emailField || isSending) return;

    if (!emailField.validity.valid) {
      setFormState({
        status: 'email-error',
        message: emailField.validity.valueMissing
          ? 'Enter your email address.'
          : 'Enter a valid email address.',
      });
      emailField.focus();
      return;
    }

    if (!token) {
      setFormState({ status: 'feedback', message: 'Complete the human verification check.' });
      return;
    }

    const optIn = new FormData(event.currentTarget).get('updates') === 'on';
    setFormState({ status: 'sending' });
    try {
      const message = await requestGuide(guideId, emailField.value, token, optIn);
      setFormState({ status: 'feedback', message });
    } catch {
      setFormState({ status: 'feedback', message: deliveryError });
    } finally {
      setToken(null);
      turnstile.current?.reset();
    }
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
          readOnly={isSending}
          onChange={() => setFormState({ status: 'idle' })}
          aria-invalid={Boolean(emailError)}
          aria-describedby={emailError ? `${id}-delivery ${id}-error` : `${id}-delivery`}
          className="min-h-12 w-full rounded-lg border border-slate-400/80 bg-[#101e30] px-3.5 py-3 text-base text-white hover:border-accent/70 hover:shadow-[0_0_12px_rgba(70,190,230,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 aria-invalid:border-red-400 motion-safe:transition-[border-color,box-shadow] motion-safe:duration-200 motion-safe:ease-in-out"
        />
        <p
          id={`${id}-error`}
          role="alert"
          className={emailError ? 'text-sm text-red-300' : 'sr-only'}
        >
          {emailError}
        </p>
      </div>
      <label className="flex min-h-11 items-center gap-3 text-sm leading-relaxed text-slate-100">
        <input
          type="checkbox"
          name="updates"
          disabled={isSending}
          className="size-5 shrink-0 accent-cyan-300 [color-scheme:dark] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
        />
        <span>I’d like to receive cybersecurity news and updates from NMCYBER.</span>
      </label>
      {turnstileSiteKey ? (
        <Turnstile
          ref={turnstile}
          siteKey={turnstileSiteKey}
          options={{
            action: 'resources',
            theme: 'dark',
            size: 'flexible',
            appearance: 'interaction-only',
          }}
          onSuccess={setToken}
          onExpire={() => setToken(null)}
          onError={handleVerificationError}
        />
      ) : (
        <output className="text-sm text-slate-300">
          Email delivery is currently unavailable. Please try again later.
        </output>
      )}
      <div>
        <button
          type="submit"
          disabled={!turnstileSiteKey || isSending}
          className={`min-h-12 w-full cursor-pointer rounded-full border border-accent/40 bg-accent/10 px-5 text-sm font-semibold text-cyan-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-100 sm:w-auto ${ctaHalo}`}
        >
          {isSending ? 'Sending…' : submitLabel}
        </button>
        <output className="mt-2 block text-sm text-cyan-100 empty:hidden">
          {isSending ? 'Sending your guide…' : feedback}
        </output>
      </div>
    </form>
  );
}

async function requestGuide(guideId: string, email: string, token: string, optIn: boolean) {
  const response = await fetch('/api/resources', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ guideId, email, token, optIn }),
  });

  const { error, subscription } = (await response.json()) as {
    error?: string;
    subscription?: 'subscribed' | 'failed' | 'welcome-failed';
  };
  const deliveryMessage = response.ok ? deliverySuccess : (error ?? deliveryError);
  const subscriptionMessage = subscription ? subscriptionMessages[subscription] : '';
  return [deliveryMessage, subscriptionMessage].filter(Boolean).join(' ');
}

const subscriptionMessages = {
  failed: 'We couldn’t subscribe you to updates. You can try again through the newsletter form.',
  'welcome-failed': 'You’re subscribed to updates, but we couldn’t send the welcome email.',
  subscribed: 'You’re subscribed to NMCYBER updates.',
};
