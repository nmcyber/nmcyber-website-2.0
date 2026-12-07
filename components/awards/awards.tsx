import { ExternalLink, FileText } from 'lucide-react';
import Image from 'next/image';
import { SectionLabel } from '@/components/shared/section-label';
import { AWARD_PROGRAMME, AWARD_WINNERS } from './awards-data';

const awardTransition = 'motion-safe:duration-250 motion-safe:ease-in-out';

const awardHover =
  `[--award-halo:0_0_22px_-6px_rgb(247_195_95/45%)] pointer-fine:hover:border-[rgb(250_213_137/75%)] pointer-fine:hover:shadow-(--award-halo) motion-safe:transition-[border-color,box-shadow] ${awardTransition}`;

const finalistSeals = [
  { year: 2026, file: 'belmont-sba-2026-finalist.webp' },
  { year: 2025, file: 'belmont-sba-2025-finalist.webp' },
  { year: 2024, file: 'belmont-sba-2024-finalist.webp' },
];

export default function Awards() {
  return (
    <section id="awards" aria-labelledby="awards-title" className="scroll-mt-8 px-4">
      <div className="mx-auto w-full max-w-[64rem]">
        <header className="mb-7 border-b border-amber-200/20 pb-7 text-center sm:mb-9 sm:pb-9">
          <SectionLabel centered tone="gold" className="before:w-9 after:w-9 sm:mb-5">
            Awards &amp; Recognition
          </SectionLabel>
          <h2
            id="awards-title"
            className="mx-auto max-w-[26ch] text-balance font-plus-jakarta-sans text-[2rem] font-semibold leading-[1.07] tracking-tight text-foreground sm:text-5xl"
          >
            Recognised for our work in Western Australia
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-balance text-sm leading-relaxed text-slate-300 sm:mt-4 sm:text-base">
            NMCYBER won awards at the {AWARD_PROGRAMME} in 2024 and 2026.
          </p>
        </header>
        <div className="grid items-start gap-7 md:grid-cols-[minmax(0,0.68fr)_minmax(0,1fr)] md:gap-9 lg:gap-14">
          <AwardPortrait />

          <div className="min-w-0 space-y-6 lg:space-y-10">
            {/* biome-ignore lint/a11y/noRedundantRoles lint/a11y/useSemanticElements: Safari can drop list semantics when Tailwind resets list markers. */}
            <ul role="list" aria-label="Award wins" className="grid gap-3 lg:gap-4">
              {AWARD_WINNERS.map((award) => (
                <li
                  key={award.year}
                  className="motion-safe:supports-[animation-timeline:view()]:award-reveal focus-within:animate-none!"
                >
                  <WinningAward award={award} />
                </li>
              ))}
            </ul>

            <AwardFinalists />
          </div>
        </div>
      </div>
    </section>
  );
}

function AwardPortrait() {
  return (
    <figure className="motion-safe:supports-[animation-timeline:view()]:award-reveal grid grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)] items-center gap-4 md:block">
      <div
        className={`group/portrait rounded-3xl border border-amber-200/30 bg-slate-950/50 overflow-hidden ${awardHover}`}
      >
        <Image
          src="/images/awards/technology-and-cyber-security-award.webp"
          alt="Dr Nickson M. Karie holding the award beside the presenter"
          width={1080}
          height={1350}
          quality={90}
          sizes="(min-width: 1024px) 390px, (min-width: 768px) 38vw, 60vw"
          className="h-auto w-full rounded-xl motion-safe:transition-transform motion-safe:duration-250 motion-safe:ease-in-out motion-safe:pointer-fine:group-hover/portrait:scale-[1.02]"
        />
      </div>
      <figcaption className="border-t border-amber-200/30 pt-2.5 lg:px-4 text-xs leading-relaxed text-slate-300 sm:text-sm md:mt-3 md:border-0 md:pt-0">
        <strong className="block font-semibold text-foreground md:inline">
          Dr Nickson M. Karie
        </strong>{' '}
        accepting the 2026 Technology &amp; Cyber Security Award on behalf of NMCYBER.
      </figcaption>
    </figure>
  );
}

type Winner = (typeof AWARD_WINNERS)[number];

function WinningAward({ award }: { award: Winner }) {
  const { year, title, source } = award;
  const isPdf = source.endsWith('.pdf');
  const SourceIcon = isPdf ? FileText : ExternalLink;

  return (
    <a
      href={source}
      className={`group/winner bg-[linear-gradient(145deg,rgb(250_220_158/8%),rgb(255_255_255/3%))] ${awardHover} focus-visible:border-amber-200 focus-visible:shadow-(--award-halo) grid grid-cols-[28%_1fr_auto] items-center gap-3 sm:gap-5 rounded-3xl border border-amber-200/25 p-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200 sm:p-6`}
    >
      <AwardSeal
        src={`/images/awards/belmont-sba-${year}-winner.webp`}
        alt=""
        sizes="(min-width: 1024px) 154px, (min-width: 768px) 15vw, 25vw"
        className="h-auto w-full rounded-lg"
      />
      <span>
        <span className="block text-xs font-semibold uppercase tracking-wider text-amber-200">
          Winner · {year}
        </span>
        <span className="font-plus-jakarta-sans mt-1 block text-balance text-base font-semibold leading-tight tracking-tight text-foreground sm:text-xl lg:text-2xl">
          {title}
          {isPdf && <span className="ml-2 text-xs font-medium text-amber-200">(PDF)</span>}
        </span>
      </span>
      <SourceIcon
        aria-hidden="true"
        className={`size-4 text-amber-100 pointer-fine:group-hover/winner:text-[rgb(250_213_137)] motion-safe:transition-colors sm:size-6 ${awardTransition}`}
      />
    </a>
  );
}

function AwardFinalists() {
  return (
    <div>
      <h3 className="font-plus-jakarta-sans flex items-center gap-3 text-sm font-semibold text-slate-200 after:h-px after:grow after:bg-gradient-to-r after:from-amber-200/35 after:to-transparent">
        Belmont award finalists
      </h3>
      {/* biome-ignore lint/a11y/noRedundantRoles lint/a11y/useSemanticElements: Safari can drop list semantics when Tailwind resets list markers. */}
      <ul role="list" className="mt-4 grid grid-cols-3 gap-3 sm:gap-5">
        {finalistSeals.map(({ year, file }) => (
          <li
            key={year}
            className="flex min-w-0 flex-col items-center gap-2 motion-safe:supports-[animation-timeline:view()]:award-reveal"
          >
            <AwardSeal
              src={`/images/awards/${file}`}
              alt=""
              sizes="(min-width: 480px) 142px, 29vw"
              className={`h-auto w-full rounded-xl border border-amber-200/25 bg-white bg-clip-padding ${awardHover}`}
            />
            <span className="text-xs font-medium tracking-wide tabular-nums text-amber-100/80">
              {year}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

type AwardSealProps = {
  src: string;
  alt: string;
  sizes: string;
  className: string;
};

function AwardSeal(props: AwardSealProps) {
  return <Image {...props} width={2811} height={1831} quality={90} />;
}
