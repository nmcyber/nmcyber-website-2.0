import Image from 'next/image';
import { cn } from '@/lib/utils';
import { MAX_PARTNER_LOGO_HEIGHT, PARTNER_LOGOS, type PartnerLogo } from '@/utils/constants';

interface PartnerLogosProps {
  className?: string;
  logoClassName?: string;
  logos?: PartnerLogo[];
  prioritizeFirst?: boolean;
}

export default function PartnerLogos({
  className,
  logoClassName,
  logos = PARTNER_LOGOS,
  prioritizeFirst = false,
}: PartnerLogosProps) {
  return (
    <div
      className={cn(
        'mx-auto flex max-w-full flex-wrap items-center justify-center gap-8 sm:gap-12 lg:gap-16',
        className
      )}
    >
      {logos.map((logo, index) => {
        const isPriority = prioritizeFirst && index === 0;

        return (
          <div key={logo.src} className="shrink-0">
            <Image
              src={logo.src}
              alt={logo.alt}
              width={logo.width}
              height={logo.height}
              priority={isPriority}
              loading={isPriority ? undefined : 'lazy'}
              className={cn(
                'h-auto w-auto max-w-[120px] object-contain sm:max-w-none',
                logoClassName
              )}
              style={{
                maxHeight: `${Math.min(logo.height, MAX_PARTNER_LOGO_HEIGHT)}px`,
              }}
            />
          </div>
        );
      })}
    </div>
  );
}
