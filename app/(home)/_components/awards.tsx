import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import { SectionLabel } from '@/components/shared/section-label';
import styles from './awards.module.css';

const winners = [
  {
    year: 2026,
    title: 'Technology & Cyber Security Award',
    source: 'https://belmontbec.com/awards/',
  },
  {
    year: 2024,
    title: 'Home Based Business Award',
    source: 'https://tcfwa.com/awards-2024/',
  },
];

const finalistSeals = [
  { year: 2026, file: 'belmont-sba-2026-finalist.webp' },
  { year: 2025, file: 'belmont-sba-2025-finalist.webp' },
  { year: 2024, file: 'belmont-sba-2024-finalist.webp' },
];

export default function Awards() {
  return (
    <section id="awards" aria-labelledby="awards-title" className="scroll-mt-8 px-4">
      <div className="mx-auto w-full max-w-[64rem]">
        <header className="mb-7 border-b border-amber-200/20 pb-6 sm:mb-9 sm:pb-8">
          <SectionLabel className="justify-center text-amber-200 before:w-9 before:bg-amber-200/50 after:w-9 after:bg-amber-200/50 md:justify-start">
            Awards &amp; Recognition
          </SectionLabel>
          <div className="grid items-end gap-3 text-center md:grid-cols-[1.55fr_1fr] md:gap-12 md:text-left">
            <h2
              id="awards-title"
              className="font-plus-jakarta-sans text-balance text-[2rem] font-semibold leading-[1.07] tracking-tight text-foreground sm:text-5xl"
            >
              Recognised for our work in Western Australia
            </h2>
            <p className="mx-auto max-w-lg text-pretty text-sm leading-relaxed text-slate-300 sm:text-base">
              NMCYBER received honours at the Belmont &amp; Western Australian Small Business Awards
              in 2024 and 2026.
            </p>
          </div>
        </header>
        <div className="grid items-start gap-7 md:grid-cols-[minmax(0,0.68fr)_minmax(0,1fr)] md:gap-9 lg:gap-14">
          <figure
            className={`${styles.reveal} grid grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)] items-center gap-4 md:block`}
          >
            <div
              className={`${styles.portrait} rounded-2xl border border-amber-200/30 bg-slate-950/50 p-1.5`}
            >
              <Image
                src="/images/awards/technology-and-cyber-security-award.webp"
                alt="Dr Nickson M. Karie holding the award beside the presenter"
                width={1080}
                height={1350}
                quality={90}
                sizes="(min-width: 1024px) 390px, (min-width: 768px) 38vw, 60vw"
                className="h-auto w-full rounded-xl"
              />
            </div>
            <figcaption className="border-t border-amber-200/30 pt-2.5 text-xs leading-relaxed text-slate-300 sm:text-sm md:mt-3 md:border-0 md:pt-0">
              <strong className="block font-semibold text-foreground md:inline">
                Dr Nickson M. Karie
              </strong>{' '}
              accepting the 2026 award on behalf of NMCYBER.
            </figcaption>
          </figure>

          <div className="min-w-0 space-y-6 lg:space-y-10">
            <ul aria-label="Award wins" className="grid gap-3 lg:gap-4">
              {winners.map(({ year, title, source }) => (
                <li key={year} className={styles.reveal}>
                  <a
                    href={source}
                    className={`${styles.winner} grid grid-cols-[28%_1fr_auto] items-center gap-3 sm:gap-5 rounded-2xl border border-amber-200/25 p-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200 sm:p-4`}
                  >
                    <Image
                      src={`/images/awards/belmont-sba-${year}-winner.webp`}
                      alt=""
                      width={2811}
                      height={1831}
                      quality={90}
                      sizes="(min-width: 1024px) 154px, (min-width: 768px) 15vw, 25vw"
                      className="h-auto w-full rounded-lg"
                    />
                    <span>
                      <span className="block text-xs font-semibold uppercase tracking-wider text-amber-200">
                        Winner · {year}
                      </span>
                      <span className="font-plus-jakarta-sans mt-1 block text-base font-semibold leading-tight tracking-tight text-foreground sm:text-xl lg:text-2xl">
                        {title}
                      </span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className={`${styles.arrow} size-4 text-amber-200 sm:size-5`}
                    />
                  </a>
                </li>
              ))}
            </ul>

            <div>
              <h3 className="font-plus-jakarta-sans flex items-center gap-3 text-sm font-semibold text-slate-200 after:h-px after:grow after:bg-gradient-to-r after:from-amber-200/35 after:to-transparent">
                Belmont award finalists
              </h3>
              <ul className="mt-4 grid max-w-[29rem] grid-cols-3 gap-3 sm:gap-5">
                {finalistSeals.map(({ year, file }) => (
                  <li key={year} className={styles.reveal}>
                    <Image
                      src={`/images/awards/${file}`}
                      alt={`Belmont & Western Australian Small Business Awards finalist, ${year}`}
                      width={2811}
                      height={1831}
                      quality={90}
                      sizes="(min-width: 480px) 142px, 29vw"
                      className="h-auto w-full rounded-md bg-white"
                    />
                    <span
                      aria-hidden="true"
                      className="mt-1.5 block text-center text-xs tabular-nums text-slate-300"
                    >
                      {year}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
