'use client';

import {
  ClipboardCheck,
  ExternalLink,
  FileSearch,
  GraduationCap,
  Play,
  ShieldCheck,
  Users,
} from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { ABOUT_US } from '@/utils/constants';
import { BlurElement } from '../shared/blur-element';

type ConnectionId = (typeof ABOUT_US.connections.items)[number]['id'];

const PILLAR_ICONS = [ShieldCheck, ClipboardCheck, FileSearch, Users] as const;

function getYouTubeId(url: string): string | null {
  const match = url.match(/embed\/([^?&]+)/);
  return match ? match[1] : null;
}

const VIDEO_ID = getYouTubeId(ABOUT_US.video.url);
const THUMBNAIL_URL = VIDEO_ID ? `https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg` : null;
const AUTOPLAY_URL = ABOUT_US.video.url.includes('?')
  ? `${ABOUT_US.video.url}&autoplay=1`
  : `${ABOUT_US.video.url}?autoplay=1`;

export default function WhoWeAre() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeConnection, setActiveConnection] = useState<ConnectionId>('policy');

  const currentConnection =
    ABOUT_US.connections.items.find((item) => item.id === activeConnection) ??
    ABOUT_US.connections.items[0];

  return (
    <section id="who-we-are" className="relative overflow-hidden py-16 sm:py-24">
      <div className="mx-auto w-full max-w-7xl space-y-16 px-4 sm:space-y-24 sm:px-6 lg:px-8">
        {/* ROW 1: Hero + Zero-Bloat Video Facade */}
        <div className="space-y-8 sm:space-y-10">
          <div className="max-w-4xl space-y-3 text-left">
            <div className="flex items-center gap-3">
              <div className="h-px w-10 bg-accent/60" />
              <span className="font-plus-jakarta-sans text-sm font-bold uppercase leading-[14px] tracking-wider text-accent/80">
                {ABOUT_US.subtitle}
              </span>
            </div>
            <h1 className="max-w-[24ch] bg-gradient-to-b from-white via-white to-white/70 bg-clip-text py-1 text-left font-[Poppins] text-2xl font-bold leading-[1.2] tracking-tight text-transparent sm:text-4xl lg:text-5xl">
              {ABOUT_US.title}
            </h1>
          </div>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="text-left lg:col-span-6">
              <p className="text-base font-normal leading-[1.85] text-muted-foreground sm:text-xl">
                {ABOUT_US.intro}
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-black/60 shadow-2xl transition-colors duration-300 hover:border-accent/50">
                {isPlaying ? (
                  <iframe
                    src={AUTOPLAY_URL}
                    title={ABOUT_US.video.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setIsPlaying(true)}
                    aria-label={`Play video: ${ABOUT_US.video.title}`}
                    className="group relative flex h-full w-full cursor-pointer items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {THUMBNAIL_URL && (
                      <div
                        aria-hidden="true"
                        style={{ backgroundImage: `url(${THUMBNAIL_URL})` }}
                        className="absolute inset-0 bg-cover bg-center opacity-70 transition-transform duration-500 motion-safe:group-hover:scale-105"
                      />
                    )}

                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20"
                    />

                    <div className="relative flex items-center justify-center">
                      <span
                        aria-hidden="true"
                        className="absolute h-20 w-20 rounded-full border border-accent/40 opacity-30 motion-safe:animate-ping"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute h-16 w-16 rounded-full border border-accent/50 transition-transform duration-300 motion-safe:group-hover:scale-110"
                      />
                      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-accent text-background shadow-lg transition-transform duration-300 motion-safe:group-hover:scale-105">
                        <Play className="ml-0.5 h-6 w-6 fill-current" />
                      </span>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-left">
                      <span className="rounded-md border border-white/10 bg-black/70 px-3 py-1.5 text-xs font-medium tracking-wide text-white/90 backdrop-blur-sm">
                        {ABOUT_US.video.title}
                      </span>
                    </div>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* ROW 2: Leadership & Practical Focus */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-5 text-left lg:col-span-6">
            <h2 className="font-[Poppins] text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {ABOUT_US.leadership.heading}
            </h2>
            <p className="text-base font-normal leading-[1.85] text-muted-foreground sm:text-lg">
              {ABOUT_US.leadership.paragraph1}
            </p>
            <p className="text-base font-normal leading-[1.85] text-muted-foreground sm:text-lg">
              {ABOUT_US.leadership.paragraph2}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
            {ABOUT_US.leadership.pillars.map((pillar, index) => {
              const Icon = PILLAR_ICONS[index];
              return (
                <div
                  key={pillar.title}
                  className="rounded-xl border border-white/10 bg-white/[0.02] p-5 text-left backdrop-blur-sm transition-colors duration-300 hover:border-accent/40"
                >
                  <Icon className="h-5 w-5 text-accent" />
                  <h3 className="mt-3 text-sm font-semibold uppercase tracking-wider text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {pillar.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* ROWS 3 & 4: Unified Bento Grid (Symmetrical Gaps) */}
        <div className="space-y-6 lg:space-y-8">
          {/* Why the Work Connects + Our Approach to People */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="flex flex-col justify-between rounded-xl border border-accent/30 bg-accent/[0.03] p-6 text-left backdrop-blur-sm sm:p-8 lg:col-span-7">
              <div className="space-y-5">
                <h2 className="font-[Poppins] text-xl font-semibold text-foreground sm:text-2xl">
                  {ABOUT_US.connections.heading}
                </h2>

                <fieldset
                  aria-label="Explore how cybersecurity work connects"
                  className="grid grid-cols-1 gap-2 rounded-lg border border-white/10 bg-black/40 p-1.5 sm:grid-cols-3"
                >
                  {ABOUT_US.connections.items.map((item) => {
                    const isActive = item.id === activeConnection;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => setActiveConnection(item.id)}
                        className={`cursor-pointer rounded-md px-3 py-2 text-center text-xs font-semibold transition-colors sm:text-sm ${
                          isActive
                            ? 'bg-accent text-background'
                            : 'text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </fieldset>

                <div className="rounded-lg border border-accent/20 bg-black/30 p-4 sm:p-5">
                  <p className="text-base font-medium leading-relaxed text-foreground sm:text-lg">
                    {currentConnection.finding}
                  </p>
                </div>
              </div>

              <p className="mt-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {ABOUT_US.connections.closing}
              </p>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.02] p-6 text-left backdrop-blur-sm sm:p-8 lg:col-span-5">
              <div className="space-y-4">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
                  <Users className="h-5 w-5" />
                </div>
                <h2 className="font-[Poppins] text-xl font-semibold text-foreground sm:text-2xl">
                  {ABOUT_US.peopleApproach.heading}
                </h2>
                <p className="text-base leading-[1.85] text-muted-foreground">
                  {ABOUT_US.peopleApproach.description}
                </p>
              </div>
            </div>
          </div>

          {/* CyberSec LaunchPad + Who We Work With */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="flex flex-col justify-between rounded-xl border border-accent/30 bg-accent/[0.04] p-6 text-left backdrop-blur-sm sm:p-8 lg:col-span-6">
              <div className="space-y-4">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <h2 className="font-[Poppins] text-xl font-semibold text-foreground sm:text-2xl">
                  {ABOUT_US.launchpad.heading}
                </h2>
                <p className="text-base leading-[1.85] text-muted-foreground">
                  {ABOUT_US.launchpad.description}
                </p>
              </div>

              <div className="pt-6">
                <a
                  href={ABOUT_US.launchpad.ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-accent transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span>{ABOUT_US.launchpad.ctaLabel}</span>
                  <ExternalLink className="h-4 w-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.02] p-6 text-left backdrop-blur-sm sm:p-8 lg:col-span-6">
              <div className="space-y-4">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-accent">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h2 className="font-[Poppins] text-xl font-semibold text-foreground sm:text-2xl">
                  {ABOUT_US.audience.heading}
                </h2>
                <p className="text-base leading-[1.85] text-muted-foreground">
                  {ABOUT_US.audience.description}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ROW 5: Closing Hairline Spotlight */}
        <div className="relative mx-auto max-w-4xl py-8 text-center sm:py-10">
          <div
            aria-hidden="true"
            className="mx-auto mb-8 h-px w-full bg-gradient-to-r from-transparent via-accent/40 to-transparent"
          />

          <h2 className="font-[Poppins] text-xl font-semibold leading-relaxed tracking-tight text-foreground sm:text-2xl md:text-3xl">
            {ABOUT_US.closingBanner.heading}
          </h2>
          <p className="mt-3 text-base text-muted-foreground sm:text-lg">
            {ABOUT_US.closingBanner.description}
          </p>

          <div
            aria-hidden="true"
            className="mx-auto mt-8 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent"
          />
        </div>
      </div>

      {/* Background Elements */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <Image
          src="/images/hero-bg.svg"
          alt=""
          fill
          style={{
            objectFit: 'contain',
            objectPosition: 'center top',
          }}
          quality={75}
          loading="lazy"
        />
        <div className="absolute bottom-0 left-0 h-[90dvh] w-2/10">
          <Image
            src="/images/binary.svg"
            alt=""
            fill
            style={{ objectFit: 'contain' }}
            loading="lazy"
          />
        </div>
      </div>

      <BlurElement
        position="top"
        positionValue="10%"
        zIndex={-5}
        opacity={0.6}
        size="200px"
        blur="60px"
        className="left-[10%] top-[40%]"
      />
      <BlurElement
        position="top"
        positionValue="10%"
        zIndex={-5}
        opacity={0.4}
        size="300px"
        blur="80px"
        className="right-[40%] top-[0%]"
      />
    </section>
  );
}
