'use client';

import { Turnstile, type TurnstileInstance } from '@marsidev/react-turnstile';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { CONTACT_FORM, CONTACT_LINKS } from '@/utils/constants';
import type { Enquiry } from '@/utils/contact-enquiry';

import { EnquiryField } from './enquiry-field';

type ContactFormProps = { initialService?: string };

type EnquiryHeadingProps = { heading: 'h2' | 'h3' };

function EnquiryForm({
  initialService = '',
  heading: Heading,
}: ContactFormProps & EnquiryHeadingProps) {
  const [feedback, setFeedback] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [token, setToken] = useState<string | null>(null);
  const turnstile = useRef<TurnstileInstance>(null);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const pending = useRef(false);
  const submitButton = useRef<HTMLButtonElement>(null);
  const {
    register,
    resetField,
    handleSubmit,
    formState: { errors },
  } = useForm<Enquiry>({ defaultValues: { service: initialService } });

  useEffect(() => {
    resetField('service', { defaultValue: initialService });
  }, [initialService, resetField]);

  async function submitEnquiry(values: Enquiry) {
    if (pending.current) return;
    if (!token) {
      setErrorMessage(
        siteKey ? 'Please complete the human verification check.' : CONTACT_FORM.sendError
      );
      return;
    }

    pending.current = true;
    // Keep keyboard focus in the form when Enter submits from a field about to be disabled.
    if (submitButton.current?.form?.contains(document.activeElement)) {
      submitButton.current.focus();
    }
    setErrorMessage('');
    setFeedback('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, token }),
      });
      const result = (await response.json()) as { success?: boolean; error?: string };
      if (response.ok && result.success) {
        setFeedback('sent');
        return;
      }
      setErrorMessage(result.error ?? CONTACT_FORM.sendError);
    } catch {
      setErrorMessage(CONTACT_FORM.sendError);
    } finally {
      pending.current = false;
      setToken(null);
      turnstile.current?.reset();
      setFeedback((current) => (current === 'sending' ? 'idle' : current));
    }
  }

  if (feedback === 'sent') return <EnquiryConfirmation heading={Heading} />;
  const isSending = feedback === 'sending';

  return (
    <form
      noValidate
      aria-labelledby="enquiry-heading"
      onSubmit={(event) => {
        if (pending.current) {
          event.preventDefault();
          return;
        }
        return handleSubmit(submitEnquiry)(event);
      }}
      className="grid gap-5 sm:grid-cols-2"
    >
      <Heading
        id="enquiry-heading"
        className="border-b border-white/10 pb-5 font-plus-jakarta-sans text-2xl font-semibold tracking-tight text-white sm:col-span-2"
      >
        {CONTACT_FORM.heading}
      </Heading>
      {CONTACT_FORM.fields.map((field) => (
        <EnquiryField
          key={field.name}
          field={field}
          initialService={field.type === 'select' ? initialService : undefined}
          register={register}
          disabled={isSending}
          error={errors[field.name]?.message}
        />
      ))}
      {siteKey && (
        <div className="min-w-0 sm:col-span-2">
          <Turnstile
            ref={turnstile}
            siteKey={siteKey}
            options={{
              action: 'contact',
              theme: 'dark',
              size: 'flexible',
              appearance: 'interaction-only',
            }}
            onSuccess={setToken}
            onExpire={() => setToken(null)}
            onError={() => {
              setToken(null);
              setErrorMessage('Verification could not load. Please refresh or email us directly.');
            }}
          />
        </div>
      )}
      <p role="alert" className={errorMessage ? 'text-sm text-red-300 sm:col-span-2' : 'sr-only'}>
        {errorMessage}
      </p>
      <output className="sr-only">{isSending && CONTACT_FORM.sending}</output>
      <Button
        ref={submitButton}
        aria-disabled={isSending}
        type="submit"
        className="mt-1 min-h-12 rounded-full bg-accent hover:bg-accent hover:opacity-90 transition-opacity duration-200 ease-in-out motion-reduce:transition-none font-semibold text-[#101e30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 aria-disabled:cursor-wait has-[>svg]:px-6 sm:col-span-2 sm:justify-self-end"
      >
        {isSending ? CONTACT_FORM.sending : CONTACT_FORM.sendCta}
        <ArrowUpRight aria-hidden="true" size={16} />
      </Button>
    </form>
  );
}

function EnquiryConfirmation({ heading: Heading }: EnquiryHeadingProps) {
  const NextHeading = Heading === 'h2' ? 'h3' : 'h4';
  const successHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    successHeading.current?.focus();
  }, []);

  return (
    <div className="space-y-5">
      <div className="space-y-3 border-b border-white/10 pb-5">
        <CheckCircle2 aria-hidden="true" className="size-8 text-sky-300" />
        <Heading
          ref={successHeading}
          tabIndex={-1}
          className="text-balance font-plus-jakarta-sans text-2xl font-bold tracking-tight text-white sm:text-3xl"
        >
          {CONTACT_FORM.success.heading}
        </Heading>
        <p className="text-base leading-relaxed text-slate-300">{CONTACT_FORM.success.thanks}</p>
      </div>
      <div className="space-y-3 text-base leading-relaxed text-slate-300">
        <NextHeading className="text-lg font-semibold text-white">
          {CONTACT_FORM.success.nextHeading}
        </NextHeading>
        <p>{CONTACT_FORM.success.review}</p>
        <p className="mt-6">{CONTACT_FORM.success.proposal}</p>
      </div>
    </div>
  );
}

function ContactDetails({ heading: Heading }: { heading: 'h1' | 'h2' }) {
  return (
    <div className="flex flex-col items-stretch lg:items-start lg:relative lg:isolate overflow-hidden px-1 lg:self-stretch lg:pt-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 hidden h-[42%] bg-[url('/images/Looper2.svg')] bg-cover bg-center opacity-60 lg:block"
      />
      <Heading
        id="contact-heading"
        className="text-balance text-center lg:text-start font-plus-jakarta-sans text-[clamp(2.5rem,4.6vw,3.625rem)] leading-[1.04] font-bold tracking-[-0.055em] text-white"
      >
        {Heading === 'h1' ? 'Contact NMCyber' : CONTACT_FORM.title}
      </Heading>
      <p className="text-balance lg:text-start text-center mt-6 text-base leading-relaxed text-slate-300 sm:text-lg">
        {CONTACT_FORM.description}
      </p>
      <address className="mt-5 grid sm:w-sm sm:self-center lg:min-w-auto lg:self-stretch divide-y divide-white/10 border-y border-white/10 not-italic lg:mt-9">
        {CONTACT_LINKS.map(({ Icon, text, href }) => (
          <a
            key={href}
            href={href}
            className="group flex min-h-14 items-center gap-3 rounded-sm py-2 font-medium text-slate-100 hover:text-sky-200 focus-visible:outline-2 focus-visible:outline-accent motion-safe:transition-colors motion-safe:duration-300 motion-safe:ease-in-out"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-accent/30 bg-accent/10 text-sky-300 group-hover:shadow-[0_0_14px_var(--tw-shadow-color)] group-hover:shadow-accent/30 motion-safe:transition-shadow motion-safe:duration-300 motion-safe:ease-in-out">
              <Icon aria-hidden="true" size={17} />
            </span>
            {text}
            <ArrowUpRight
              aria-hidden="true"
              size={15}
              className="ml-auto mr-2 text-slate-400 group-hover:text-sky-200 motion-safe:transition-colors motion-safe:duration-300 motion-safe:ease-in-out"
            />
          </a>
        ))}
      </address>
    </div>
  );
}

export default function ContactForm({ initialService }: ContactFormProps) {
  const isContactPage = usePathname() === '/contact-us';
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 [&_:focus]:scroll-mt-20"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-7 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.25fr)] lg:items-start lg:gap-14 xl:gap-20">
        <ContactDetails heading={isContactPage ? 'h1' : 'h2'} />
        <div className="min-w-0 rounded-2xl border border-slate-600/70 bg-linear-to-br from-[#192b40] via-[#122134] to-[#101c2c] p-5 hover:border-accent/40 hover:shadow-[0_0_30px_rgba(70,190,230,0.12)] motion-safe:transition-[border-color,box-shadow] sm:rounded-3xl sm:p-8 lg:p-9">
          <EnquiryForm initialService={initialService} heading={isContactPage ? 'h2' : 'h3'} />
        </div>
      </div>
    </section>
  );
}
