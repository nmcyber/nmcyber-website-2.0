import { ArrowDown } from 'lucide-react';
import PageHero from '@/components/shared/page-hero';
import { Button } from '@/components/ui/button';
import { SERVICE_DIRECTORY, SERVICES_PAGE } from '@/utils/constants';

export default function ServicesHero() {
  const hero = SERVICES_PAGE.servicesHero;

  return (
    <PageHero {...hero}>
      <Button
        asChild
        variant={null}
        className="has-[>svg]:px-5 py-5 h-auto rounded-5xl bg-gradient-to-r from-[var(--button-gradient-start)] to-[#087396] font-[family-name:var(--font-poppins)] font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white transition-[--tw-gradient-from,--tw-gradient-to] duration-300 ease-in-out motion-reduce:transition-none hover:from-[var(--button-gradient-start-hover)] hover:to-[#076786]"
      >
        <a href={`#${SERVICE_DIRECTORY.id}`}>
          <span className="leading-4">{hero.action}</span>
          <ArrowDown aria-hidden="true" className="size-4" />
        </a>
      </Button>
    </PageHero>
  );
}
