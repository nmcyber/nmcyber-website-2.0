import { cn } from '@/lib/utils';

const tones = {
  accent: 'text-accent/80 before:bg-accent/60 after:bg-accent/60',
  gold: 'text-amber-200 before:bg-amber-200/50 after:bg-amber-200/50',
};

export function SectionLabel({
  children,
  centered = false,
  tone = 'accent',
  className,
}: {
  children: string;
  centered?: boolean;
  tone?: keyof typeof tones;
  className?: string;
}) {
  return (
    <p
      className={cn(
        'mb-4 flex items-center gap-4 font-plus-jakarta-sans text-sm font-bold uppercase leading-[14px] before:h-px before:w-16 after:h-px after:w-16',
        tones[tone],
        centered ? 'justify-center' : 'justify-start',
        className
      )}
    >
      {children}
    </p>
  );
}
