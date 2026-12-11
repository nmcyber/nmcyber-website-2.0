import type { LucideIcon } from 'lucide-react';

export default function CardIcon({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-accent/30 bg-accent/15 text-accent motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-in-out motion-safe:group-hover:scale-105">
      <Icon aria-hidden="true" className="size-5" />
    </span>
  );
}
