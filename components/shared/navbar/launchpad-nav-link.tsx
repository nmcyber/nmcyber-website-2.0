import { ArrowUpRight, GraduationCap } from 'lucide-react';
import Link from 'next/link';
import { LAUNCHPAD_URL } from '@/utils/constants';
import { launchpadStyles } from './navigation-styles';

export default function LaunchpadNavLink({
  placement,
  onClick,
}: {
  placement: 'desktop' | 'mobile';
  onClick?: () => void;
}) {
  const isMobile = placement === 'mobile';

  return (
    <Link
      href={LAUNCHPAD_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={`${launchpadStyles.link} ${launchpadStyles[placement]}`}
    >
      <span className={isMobile ? 'flex items-center gap-2.5' : 'contents'}>
        <span className="size-7 rounded-lg bg-accent/10 border border-accent/30 grid place-items-center shrink-0">
          <GraduationCap aria-hidden="true" className="size-4 text-accent" />
        </span>
        <span>Cybersec LaunchPad</span>
      </span>
      <ArrowUpRight aria-hidden="true" className="size-4 text-accent shrink-0" />
    </Link>
  );
}
