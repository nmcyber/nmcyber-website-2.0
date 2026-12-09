import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { SERVICE_DIRECTORY } from '@/utils/constants';

export default function EnquiryLink({ serviceId, label }: { serviceId: string; label: string }) {
  return (
    <Button
      asChild
      variant={null}
      className="h-auto min-h-12 max-w-full whitespace-normal rounded-full bg-gradient-to-r from-[var(--button-gradient-start)] to-[#087396] has-[>svg]:px-6 py-3 text-center font-semibold text-white transition-none hover:shadow-[0_0_18px_-5px_var(--color-accent)] focus-visible:shadow-[0_0_18px_-5px_var(--color-accent)] motion-safe:transition-shadow motion-safe:duration-300 motion-safe:ease-in-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
    >
      <Link href={{ ...SERVICE_DIRECTORY.enquiryDestination, query: { service: serviceId } }}>
        {label}
        <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    </Button>
  );
}
