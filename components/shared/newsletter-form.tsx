'use client';

import { Turnstile, type TurnstileInstance } from '@marsidev/react-turnstile';
import { ArrowRight, CheckCircle2, Loader2, Mail } from 'lucide-react';
import Link from 'next/link';
import { type FormEvent, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function NewsLetterForm() {
  const [email, setEmail] = useState('');
  const [token, setToken] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const turnstileRef = useRef<TurnstileInstance | null>(null);

  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? '';

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!token) {
      setStatus('error');
      setFeedback('Waiting for verification check to finish...');
      return;
    }

    setStatus('loading');
    setFeedback('');

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, token }),
      });

      const data = (await res.json()) as {
        success?: boolean;
        message?: string;
        error?: string;
      };

      if (!res.ok) {
        setStatus('error');
        setFeedback(data.error ?? 'Subscription failed.');
        turnstileRef.current?.reset();
        setToken(null);
        return;
      }

      setStatus('success');
      setFeedback(data.message ?? 'You are subscribed!');
      setEmail('');
      turnstileRef.current?.reset();
      setToken(null);
    } catch {
      setStatus('error');
      setFeedback('Network error. Please try again.');
    }
  }

  return (
    <div className="w-full space-y-2.5">
      <label
        htmlFor="newsletter-email"
        className="block pl-4 font-[poppins] text-xs font-semibold uppercase tracking-wider text-cyan-200/80"
      >
        Subscribe to our newsletter
      </label>

      <form
        onSubmit={handleSubmit}
        aria-label="Newsletter subscription"
        className="flex flex-col gap-2.5 sm:flex-row sm:items-center"
      >
        <div className="group flex h-11 flex-1 items-center rounded-xl border border-accent/25 bg-slate-950/70 px-3.5 backdrop-blur-md transition-all duration-200 focus-within:border-accent/60 focus-within:shadow-[0_0_24px_-6px_rgba(34,211,238,0.4)] hover:border-accent/40">
          <Mail className="h-4 w-4 shrink-0 text-accent/70 transition-colors group-focus-within:text-accent" />

          <Input
            id="newsletter-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={status === 'loading'}
            placeholder="Enter your email"
            className="h-full flex-1 border-0 bg-transparent px-2.5 font-[poppins] text-sm text-cyan-100 shadow-none placeholder:text-cyan-200/45 focus-visible:ring-0 focus-visible:ring-offset-0"
          />
        </div>

        <Button
          type="submit"
          disabled={status === 'loading' || !token}
          aria-label="Subscribe to newsletter"
          className="group !h-11 w-full shrink-0 gap-1.5 rounded-xl bg-gradient-to-r from-[var(--button-gradient-start)] to-[var(--button-gradient-end)] px-5 font-[poppins] text-sm font-semibold text-white shadow-[0_0_20px_-6px_rgba(34,211,238,0.45)] transition-all duration-200 hover:opacity-95 hover:shadow-[0_0_24px_-4px_rgba(34,211,238,0.6)] disabled:opacity-50 sm:w-auto"
        >
          {status === 'loading' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Subscribing...</span>
            </>
          ) : (
            <>
              <span>Subscribe</span>
              <ArrowRight
                className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </>
          )}
        </Button>
      </form>

      <p className="pl-4 font-[poppins] text-xs leading-relaxed text-cyan-200/60">
        By subscribing, you agree to receive cybersecurity updates and training news from NMCYBER.
        You can unsubscribe at any time. <br />
        See our{' '}
        <Link
          href="/terms-and-policies"
          className="underline decoration-cyan-200/40 underline-offset-2 transition-colors hover:text-cyan-100 text-white"
        >
          Website Terms
        </Link>
        .
      </p>

      {siteKey && (
        <Turnstile
          ref={turnstileRef}
          siteKey={siteKey}
          options={{ theme: 'dark', size: 'flexible', appearance: 'interaction-only' }}
          onSuccess={(newToken) => setToken(newToken)}
          onExpire={() => setToken(null)}
          onError={() => {
            setToken(null);
            setStatus('error');
            setFeedback('Verification failed to load. Please refresh or disable ad-blockers.');
          }}
        />
      )}

      {feedback && (
        <output
          className={`flex items-center gap-1.5 pl-4 font-[poppins] text-xs font-medium ${
            status === 'success' ? 'text-accent' : 'text-rose-400'
          }`}
        >
          {status === 'success' && <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />}
          <span>{feedback}</span>
        </output>
      )}
    </div>
  );
}
