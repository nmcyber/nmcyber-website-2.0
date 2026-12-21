'use client';
import { ArrowUpRight, ExternalLink, GraduationCap, Mail, Menu, Phone, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  type FocusEvent,
  type KeyboardEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { ctaHalo } from '@/components/shared/cta-styles';
import LayoutContainer from '@/components/shared/layout-container';
import {
  COMPANY_INFO,
  CONTACT_CTA_LINK,
  LAUNCHPAD_URL,
  NAVIGATION_WITH_SUBMENUS,
  SOCIAL_LINKS,
} from '@/utils/constants';

const navItemFocus =
  'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-cyan-100';
const navItemTransition = 'motion-safe:transition-colors motion-safe:ease-in-out';
const navItemInteraction = `${navItemFocus} ${navItemTransition} motion-safe:duration-400`;
const navItemWithFlatHover = `${navItemInteraction} hover:bg-white/5`;
const inactiveNavItem = 'text-muted-foreground hover:text-white';
const desktopNavGradient =
  'before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:bg-linear-to-t before:from-accent/20 before:to-transparent before:opacity-0 group-hover:before:opacity-100 group-has-[:focus-visible]:before:opacity-100 motion-safe:before:transition-opacity motion-safe:before:duration-350 motion-safe:before:ease-in-out';
const desktopNavUnderline =
  'after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-1 after:bg-accent after:opacity-0 group-hover:after:opacity-100 group-has-[:focus-visible]:after:opacity-100 motion-safe:after:transition-opacity motion-safe:after:duration-350 motion-safe:after:ease-in-out';
const desktopNavLink = `nav-link relative isolate flex h-full items-center px-3 font-medium text-[13px] lg:px-4 lg:text-sm xl:px-6 xl:text-base ${navItemInteraction} ${desktopNavGradient} ${desktopNavUnderline}`;
const desktopDropdownPanel =
  'invisible absolute top-full left-0 z-50 w-max min-w-60 space-y-0.5 rounded-b-2xl bg-[#122134]/92 p-2 whitespace-normal opacity-0 shadow-lg backdrop-blur-sm motion-safe:transition-[opacity,visibility] motion-safe:duration-350 motion-safe:ease-in-out';
const desktopDropdownReveal =
  'group-hover:visible group-hover:opacity-100 group-has-[:focus-visible]:visible group-has-[:focus-visible]:opacity-100';
const desktopDropdownLink = `flex min-h-11 items-center gap-3 rounded-lg px-3 py-2.5 font-[Poppins] text-sm leading-snug font-medium hover:bg-white/6 ${navItemFocus} ${navItemTransition} motion-safe:duration-350`;

const mobileMenuDivider = 'border-t border-zinc-200/20 mx-5';
const mobileMenuSectionTitle = 'px-5 text-white font-[Poppins] font-semibold mb-4';
const mobileContactLink = 'h-12 px-5 flex items-center gap-2 text-muted-foreground';
const mobileMenuExit: KeyframeAnimationOptions = {
  duration: 240,
  easing: 'ease-in-out',
  fill: 'forwards',
};

function LaunchpadNavLink({
  placement,
  onClick,
}: {
  placement: 'desktop' | 'mobile';
  onClick?: () => void;
}) {
  const isMobile = placement === 'mobile';
  const placementClasses = isMobile
    ? 'w-full justify-between px-3 h-13 text-sm'
    : 'nav-link gap-2.5 pl-1.5 pr-2.5 py-1.5 text-[13px] lg:text-sm';

  return (
    <Link
      href={LAUNCHPAD_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={`flex items-center rounded-xl border border-white/2 bg-accent/[0.06] font-[Poppins] font-semibold text-white ${placementClasses} ${ctaHalo}`}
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

function DesktopNavigation({ pathname }: { pathname: string }) {
  const [dismissedDropdown, setDismissedDropdown] = useState<string | null>(null);

  return (
    <div className="hidden h-full lg:flex">
      {NAVIGATION_WITH_SUBMENUS.map((item) => {
        const isActive = pathname === item.href;
        const isDismissed = dismissedDropdown === item.name;
        const dismissDropdown = (event: KeyboardEvent<HTMLAnchorElement>) => {
          if (event.key !== 'Escape' || isDismissed || item.submenus.length === 0) return;

          event.currentTarget.closest('[data-desktop-nav-item]')?.querySelector('a')?.focus();
          setDismissedDropdown(item.name);
        };
        const resetDropdownOnBlur = (event: FocusEvent<HTMLAnchorElement>) => {
          const group = event.currentTarget.closest('[data-desktop-nav-item]');
          if (isDismissed && !group?.contains(event.relatedTarget)) setDismissedDropdown(null);
        };

        return (
          <div key={item.name} data-desktop-nav-item="" className="relative group">
            <Link
              href={item.href}
              aria-current={isActive ? 'page' : undefined}
              onKeyDown={dismissDropdown}
              onBlur={resetDropdownOnBlur}
              onMouseEnter={() => {
                if (isDismissed) setDismissedDropdown(null);
              }}
              className={`${desktopNavLink} ${isActive ? 'text-accent' : inactiveNavItem}`}
            >
              <span>{item.name}</span>
            </Link>

            {item.submenus.length > 0 && (
              <div
                inert={isDismissed}
                className={`${desktopDropdownPanel} ${isDismissed ? '' : desktopDropdownReveal}`}
              >
                {item.submenus.map((submenu) => (
                  <Link
                    key={submenu.name}
                    href={submenu.href}
                    target={submenu.external ? '_blank' : undefined}
                    rel={submenu.external ? 'noopener noreferrer' : undefined}
                    aria-current={pathname === submenu.href && !isActive ? 'page' : undefined}
                    onKeyDown={dismissDropdown}
                    onBlur={resetDropdownOnBlur}
                    className={`${desktopDropdownLink} ${
                      pathname === submenu.href ? 'text-accent' : 'text-white/70 hover:text-white'
                    }`}
                  >
                    <span>{submenu.name}</span>
                    {submenu.external && (
                      <ExternalLink aria-hidden="true" className="ml-auto size-3.5 shrink-0" />
                    )}
                  </Link>
                ))}
              </div>
            )}
          </div>
        );
      })}
      <div className="ml-3 self-center lg:ml-4">
        <LaunchpadNavLink placement="desktop" />
      </div>
    </div>
  );
}

function MobileNavigation({ pathname, onClose }: { pathname: string; onClose: () => void }) {
  const [expandedMenus, setExpandedMenus] = useState<Set<string>>(new Set());

  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const backdropRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closingAnimation = useRef<Animation | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const desktopViewport = window.matchMedia('(min-width: 64rem)');
    const closeOnDesktop = ({ matches }: MediaQueryListEvent) => {
      if (!matches) return;

      dialog.close();
      onClose();
    };

    dialog.showModal();
    closeButtonRef.current?.focus();
    desktopViewport.addEventListener('change', closeOnDesktop);

    return () => {
      desktopViewport.removeEventListener('change', closeOnDesktop);
      dialog.close();
    };
  }, [onClose]);

  const closeMobileMenu = () => {
    if (closingAnimation.current) return;

    const finishClosing = () => {
      closingAnimation.current = null;
      dialogRef.current?.close();
      onClose();
    };

    const panel = panelRef.current;
    if (!panel || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finishClosing();
      return;
    }

    const backdrop = backdropRef.current;

    if (backdrop) {
      const style = getComputedStyle(backdrop);
      backdrop.animate([{ opacity: style.opacity }, { opacity: 0 }], mobileMenuExit);
    }

    const animation = panel.animate(
      [{ transform: getComputedStyle(panel).transform }, { transform: 'translateX(-100%)' }],
      mobileMenuExit
    );

    closingAnimation.current = animation;
    animation.onfinish = finishClosing;
  };

  const toggleSubmenu = (menuName: string) => {
    setExpandedMenus((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(menuName)) {
        newSet.delete(menuName);
      } else {
        newSet.add(menuName);
      }
      return newSet;
    });
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label="Main navigation menu"
      data-mobile-menu-overlay=""
      onCancel={(event) => {
        event.preventDefault();
        closeMobileMenu();
      }}
      className="fixed inset-0 z-50 m-0 h-full max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-transparent text-inherit backdrop:bg-transparent lg:hidden"
    >
      <button
        ref={backdropRef}
        type="button"
        aria-label="Close mobile menu"
        tabIndex={-1}
        onClick={closeMobileMenu}
        className="fixed inset-0 h-full w-full bg-additional-blury-blue backdrop-blur-[3px] motion-safe:animate-mobile-backdrop-in"
      />
      <div
        ref={panelRef}
        className="bg-background/95 w-[calc(100%_-_58px)] max-w-[400px] min-h-full flex flex-col relative z-10 motion-safe:animate-mobile-menu-in"
      >
        <div className="flex items-center justify-between px-5 py-3">
          <Link
            href="/"
            onClick={closeMobileMenu}
            className="flex items-center justify-center px-5 h-12"
          >
            <Image
              src="/images/NMCyber.svg"
              alt="NMCyber logo"
              className="size-6"
              width={60}
              height={60}
              quality={90}
            />
          </Link>
          <button
            ref={closeButtonRef}
            type="button"
            className="size-12 grid place-items-center text-white hover:bg-white/10 rounded-lg transition-colors"
            onClick={closeMobileMenu}
            aria-label="Close mobile navigation menu"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <hr className={mobileMenuDivider} />

        <div className="flex flex-col px-5 py-4">
          {NAVIGATION_WITH_SUBMENUS.map((item) => {
            const isExpanded = expandedMenus.has(item.name);
            const hasSubmenus = item.submenus.length > 0;
            const mobileSubmenus = item.mobileOverviewLabel
              ? [{ name: item.mobileOverviewLabel, href: item.href }, ...item.submenus]
              : item.submenus;

            const itemClassName = `flex min-h-12 w-full items-center justify-between rounded px-5 py-2 font-[Poppins] text-sm font-semibold ${navItemWithFlatHover} ${
              pathname === item.href ? 'text-accent' : inactiveNavItem
            }`;

            return (
              <div key={item.name}>
                <div className="flex items-center">
                  {hasSubmenus ? (
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => toggleSubmenu(item.name)}
                      className={itemClassName}
                    >
                      {item.name}
                    </button>
                  ) : (
                    <Link href={item.href} className={itemClassName} onClick={closeMobileMenu}>
                      {item.name}
                    </Link>
                  )}
                </div>

                {hasSubmenus && (
                  <div
                    inert={!isExpanded}
                    className={`overflow-hidden motion-safe:transition-[max-height,opacity] motion-safe:duration-300 motion-safe:ease-in-out ${
                      isExpanded ? 'max-h-[32rem] opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div>
                      {mobileSubmenus.map((submenu) => (
                        <Link
                          key={submenu.name}
                          href={submenu.href}
                          target={submenu.external ? '_blank' : undefined}
                          rel={submenu.external ? 'noopener noreferrer' : undefined}
                          aria-current={pathname === submenu.href ? 'page' : undefined}
                          className={`flex min-h-12 items-center gap-2 px-4 py-2 font-[Poppins] text-sm leading-relaxed before:size-1.5 before:shrink-0 before:rounded-full before:bg-accent before:opacity-80 ${navItemWithFlatHover} ${
                            submenu.href !== item.href && pathname === submenu.href
                              ? 'text-accent'
                              : inactiveNavItem
                          }`}
                          onClick={closeMobileMenu}
                        >
                          {submenu.name}
                          {submenu.external && (
                            <ExternalLink
                              aria-hidden="true"
                              className="size-3.5 shrink-0 self-center"
                            />
                          )}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
          <div className="mt-3 flex items-center">
            <LaunchpadNavLink placement="mobile" onClick={closeMobileMenu} />
          </div>
        </div>

        <hr className={mobileMenuDivider} />

        <div className="px-5 py-4">
          <h3 className={mobileMenuSectionTitle}>Contact Us</h3>
          <ul className="space-y-1">
            <li>
              <a
                className={mobileContactLink}
                href={`tel:${COMPANY_INFO.phone.replace(/\s/g, '')}`}
              >
                <Phone aria-hidden="true" className="size-4" />
                <span className="font-[poppins] text-xs">{COMPANY_INFO.phone}</span>
              </a>
            </li>
            <li>
              <a className={mobileContactLink} href={`mailto:${COMPANY_INFO.email}`}>
                <Mail aria-hidden="true" className="size-4" />
                <span className="font-[poppins] text-xs">{COMPANY_INFO.email}</span>
              </a>
            </li>
          </ul>
        </div>

        <hr className={mobileMenuDivider} />

        <div className="px-5 py-4">
          <h3 className={mobileMenuSectionTitle}>Follow Us</h3>
          <div className="px-5 flex gap-2">
            {SOCIAL_LINKS.map((social) => {
              const Icon = social.icon;
              return (
                <Link
                  key={social.href}
                  href={social.href}
                  aria-label={social.label}
                  className={`size-12 bg-secondary rounded-lg grid place-items-center transition-colors ${social.className}`}
                  onClick={closeMobileMenu}
                >
                  <Icon aria-hidden="true" className="w-4 aspect-square text-white" />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </dialog>
  );
}

export default function NavBar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const closeMobileMenu = useCallback(() => setIsMobileMenuOpen(false), []);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 8);

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  return (
    <>
      <nav aria-label="Main navigation" className="fixed top-0 z-30 h-18 w-full sm:text-nowrap">
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 -z-10 backdrop-blur-sm motion-safe:transition-colors motion-safe:duration-400 motion-safe:ease-in-out ${
            isScrolled ? 'bg-[#122134d9]' : 'bg-transparent'
          }`}
        />
        <LayoutContainer className="flex h-full justify-between md:max-lg:grid md:max-lg:grid-cols-[1fr_auto_1fr]">
          <Link
            href="/"
            className="group/brand flex min-h-12 shrink-0 items-center gap-2 self-center justify-self-start rounded-md px-2 font-bold leading-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-100 md:px-0"
          >
            <Image
              src="/images/NMCyber.svg"
              alt=""
              width={40}
              height={40}
              className="size-7 shrink-0 md:size-10"
            />
            <span>
              NM
              <span className="text-accent group-hover/brand:text-[color-mix(in_oklab,var(--color-accent)_80%,white)] motion-safe:transition-colors motion-safe:duration-200 motion-safe:ease-in-out">
                Cyber
              </span>
            </span>
          </Link>

          <DesktopNavigation pathname={pathname} />

          <div
            className={`hidden self-center md:max-lg:block ${isMobileMenuOpen ? 'invisible' : ''}`}
          >
            <LaunchpadNavLink placement="desktop" />
          </div>

          <div className="flex items-center gap-2 justify-self-end">
            <Link
              href={CONTACT_CTA_LINK.href}
              aria-label={CONTACT_CTA_LINK.text}
              className="
                inline-flex size-12 shrink-0 items-center justify-center rounded-lg text-white
                focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-100
                sm:h-12 sm:w-auto sm:gap-2.5 sm:rounded-full sm:border sm:border-accent/40 sm:bg-accent/10
                sm:pr-6 sm:pl-5 sm:font-[Poppins] sm:text-sm sm:font-semibold sm:text-cyan-100
                sm:cta-halo
              "
            >
              <Phone aria-hidden="true" className="size-5 shrink-0 sm:size-4 translate-y-[.5px]" />
              <span className="hidden sm:block">{CONTACT_CTA_LINK.text}</span>
            </Link>

            <button
              type="button"
              className="grid place-items-center lg:hidden size-12 text-white hover:bg-white/10 rounded-lg transition-colors"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-expanded={isMobileMenuOpen}
              aria-label="Toggle mobile menu"
            >
              <Menu className="size-6" aria-hidden="true" />
            </button>
          </div>
        </LayoutContainer>
      </nav>
      {isMobileMenuOpen && <MobileNavigation pathname={pathname} onClose={closeMobileMenu} />}
    </>
  );
}
