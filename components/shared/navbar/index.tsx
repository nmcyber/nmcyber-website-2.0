'use client';

import { Menu, Phone } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import LayoutContainer from '@/components/shared/layout-container';
import { CONTACT_CTA_LINK } from '@/utils/constants';
import DesktopNavigation from './desktop-navigation';
import LaunchpadNavLink from './launchpad-nav-link';
import MobileNavigation from './mobile-navigation';
import { headerStyles, menuIconButton } from './navigation-styles';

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
          className={`${headerStyles.backdrop} ${isScrolled ? 'bg-[#122134d9]' : 'bg-transparent'}`}
        />
        <LayoutContainer className="flex h-full justify-between md:max-lg:grid md:max-lg:grid-cols-[1fr_auto_1fr]">
          <Link href="/" className={headerStyles.brand}>
            <Image
              src="/images/NMCyber.svg"
              alt=""
              width={40}
              height={40}
              className="size-7 shrink-0 md:size-10"
            />
            <span>
              NM
              <span className={headerStyles.brandAccent}>Cyber</span>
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
              className={headerStyles.contact}
            >
              <Phone aria-hidden="true" className="size-5 shrink-0 sm:size-4 translate-y-[.5px]" />
              <span className="hidden sm:block">{CONTACT_CTA_LINK.text}</span>
            </Link>

            <button
              type="button"
              className={`${menuIconButton} lg:hidden`}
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
