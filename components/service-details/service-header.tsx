import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import EnquiryLink from './enquiry-link';
import type { ServiceDetail } from './service-details';
import { focusStyle, paragraphStyle } from './styles';

export default function ServiceHeader({
  serviceId,
  detail,
}: {
  serviceId: string;
  detail: ServiceDetail;
}) {
  return (
    <header className="relative isolate border-b border-accent/25 py-9 sm:py-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_65%,rgba(18,167,204,0.12),transparent_64%)]"
      />
      <Link
        href={`/services#${serviceId}`}
        className={`inline-flex min-h-11 items-center gap-2 text-sm text-cyan-200 hover:underline ${focusStyle}`}
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        All services
      </Link>
      <div className="mb-7 mt-7 flex items-center gap-3">
        <span aria-hidden="true" className="h-px w-9 shrink-0 bg-accent" />
        <span className="text-xs font-bold tracking-[0.16em] text-cyan-200">{detail.eyebrow}</span>
      </div>
      <h1 className="gradient-heading1 services-heading max-w-[23ch] text-balance text-4xl leading-[1.08] sm:text-5xl lg:text-6xl">
        {detail.title}
      </h1>
      <p className={`my-6 ${paragraphStyle}`}>{detail.intro}</p>
      <EnquiryLink serviceId={serviceId} label={detail.action} />
    </header>
  );
}
