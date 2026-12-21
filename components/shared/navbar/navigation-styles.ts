import { ctaHalo } from '@/components/shared/cta-styles';

const focusOutline = 'focus-visible:outline-2 focus-visible:outline-cyan-100';
const focusInside = `${focusOutline} focus-visible:-outline-offset-2`;
const focusOutside = `${focusOutline} focus-visible:outline-offset-2`;
const colorTransition = 'motion-safe:transition-colors motion-safe:ease-in-out';
const navItemInteraction = `${focusInside} ${colorTransition} motion-safe:duration-400`;
const mobileItemInteraction = `${navItemInteraction} hover:bg-white/5`;

const desktopGradient = [
  'before:pointer-events-none before:absolute before:inset-0 before:-z-10',
  'before:bg-linear-to-t before:from-accent/20 before:to-transparent',
  'before:opacity-0 group-hover:before:opacity-100 group-has-[:focus-visible]:before:opacity-100',
  'motion-safe:before:transition-opacity motion-safe:before:duration-350 motion-safe:before:ease-in-out',
].join(' ');

const desktopUnderline = [
  'after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-1',
  'after:bg-accent',
  'after:opacity-0 group-hover:after:opacity-100 group-has-[:focus-visible]:after:opacity-100',
  'motion-safe:after:transition-opacity motion-safe:after:duration-350 motion-safe:after:ease-in-out',
].join(' ');

export const inactiveNavItem = 'text-muted-foreground hover:text-white';
export const menuIconButton =
  'grid size-12 place-items-center rounded-lg text-white transition-colors hover:bg-white/10';

export const headerStyles = {
  backdrop: [
    'pointer-events-none absolute inset-0 -z-10 backdrop-blur-sm',
    `${colorTransition} motion-safe:duration-400`,
  ].join(' '),
  brand: [
    'group/brand flex min-h-12 shrink-0 items-center gap-2 self-center justify-self-start',
    'rounded-md px-2 font-bold leading-none md:px-0',
    focusOutside,
  ].join(' '),
  brandAccent: [
    'text-accent group-hover/brand:text-[color-mix(in_oklab,var(--color-accent)_80%,white)]',
    `${colorTransition} motion-safe:duration-200`,
  ].join(' '),
  contact: [
    'inline-flex size-12 shrink-0 items-center justify-center rounded-lg text-white',
    focusOutside,
    'sm:h-12 sm:w-auto sm:gap-2.5 sm:pr-6 sm:pl-5',
    'sm:rounded-full sm:border sm:border-accent/40 sm:bg-accent/10',
    'sm:font-[Poppins] sm:text-sm sm:font-semibold sm:text-cyan-100',
    'sm:cta-halo',
  ].join(' '),
};

export const desktopNavStyles = {
  link: [
    'nav-link relative isolate flex h-full items-center px-3 lg:px-4 xl:px-6',
    'font-medium text-[13px] lg:text-sm xl:text-base',
    navItemInteraction,
    desktopGradient,
    desktopUnderline,
  ].join(' '),
  dropdown: [
    'invisible absolute top-full left-0 z-50 w-max min-w-60 space-y-0.5 p-2 whitespace-normal',
    'rounded-b-2xl bg-[#122134]/92 opacity-0 shadow-lg backdrop-blur-sm',
    'motion-safe:transition-[opacity,visibility] motion-safe:duration-350 motion-safe:ease-in-out',
  ].join(' '),
  reveal: [
    'group-hover:visible group-hover:opacity-100',
    'group-has-[:focus-visible]:visible group-has-[:focus-visible]:opacity-100',
  ].join(' '),
  dropdownLink: [
    'flex min-h-11 items-center gap-3 rounded-lg px-3 py-2.5',
    'font-[Poppins] text-sm leading-snug font-medium hover:bg-white/6',
    focusInside,
    `${colorTransition} motion-safe:duration-350`,
  ].join(' '),
};

export const mobileNavStyles = {
  dialog: [
    'fixed inset-0 z-50 m-0 h-full max-h-none w-full max-w-none lg:hidden',
    'overflow-y-auto overscroll-contain bg-transparent text-inherit backdrop:bg-transparent',
  ].join(' '),
  backdrop: [
    'fixed inset-0 h-full w-full',
    'bg-additional-blury-blue backdrop-blur-[3px] motion-safe:animate-mobile-backdrop-in',
  ].join(' '),
  panel: [
    'relative z-10 flex min-h-full w-[calc(100%_-_58px)] max-w-[400px] flex-col',
    'bg-background/95 motion-safe:animate-mobile-menu-in',
  ].join(' '),
  divider: 'mx-5 border-t border-zinc-200/20',
  sectionTitle: 'mb-4 px-5 font-[Poppins] font-semibold text-white',
  contactLink: 'flex h-12 items-center gap-2 px-5 text-muted-foreground',
  link: [
    'flex min-h-12 w-full items-center justify-between rounded px-5 py-2',
    'font-[Poppins] text-sm font-semibold',
    mobileItemInteraction,
  ].join(' '),
  submenu: [
    'overflow-hidden',
    'motion-safe:transition-[max-height,opacity] motion-safe:duration-300 motion-safe:ease-in-out',
  ].join(' '),
  submenuLink: [
    'flex min-h-12 items-center gap-2 px-4 py-2 font-[Poppins] text-sm leading-relaxed',
    'before:size-1.5 before:shrink-0 before:rounded-full before:bg-accent before:opacity-80',
    mobileItemInteraction,
  ].join(' '),
};

export const launchpadStyles = {
  link: [
    'flex items-center rounded-xl border border-white/2 bg-accent/[0.06]',
    'font-[Poppins] font-semibold text-white',
    ctaHalo,
  ].join(' '),
  mobile: 'w-full justify-between px-3 h-13 text-sm',
  desktop: 'nav-link gap-2.5 pl-1.5 pr-2.5 py-1.5 text-[13px] lg:text-sm',
};
