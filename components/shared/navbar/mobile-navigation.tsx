import { Mail, Phone, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { COMPANY_INFO, SOCIAL_LINKS } from '@/utils/constants';
import MobileMenuLinks from './mobile-menu-links';
import { menuIconButton, mobileNavStyles } from './navigation-styles';

const mobileMenuExit: KeyframeAnimationOptions = {
  duration: 240,
  easing: 'ease-in-out',
  fill: 'forwards',
};

export default function MobileNavigation({
  pathname,
  onClose,
}: {
  pathname: string;
  onClose: () => void;
}) {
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

  return (
    <dialog
      ref={dialogRef}
      aria-label="Main navigation menu"
      data-mobile-menu-overlay=""
      onCancel={(event) => {
        event.preventDefault();
        closeMobileMenu();
      }}
      className={mobileNavStyles.dialog}
    >
      <button
        ref={backdropRef}
        type="button"
        aria-label="Close mobile menu"
        tabIndex={-1}
        onClick={closeMobileMenu}
        className={mobileNavStyles.backdrop}
      />
      <div ref={panelRef} className={mobileNavStyles.panel}>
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
            className={menuIconButton}
            onClick={closeMobileMenu}
            aria-label="Close mobile navigation menu"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <hr className={mobileNavStyles.divider} />

        <MobileMenuLinks pathname={pathname} onNavigate={closeMobileMenu} />

        <hr className={mobileNavStyles.divider} />

        <div className="px-5 py-4">
          <h3 className={mobileNavStyles.sectionTitle}>Contact Us</h3>
          <ul className="space-y-1">
            <li>
              <a
                className={mobileNavStyles.contactLink}
                href={`tel:${COMPANY_INFO.phone.replace(/\s/g, '')}`}
              >
                <Phone aria-hidden="true" className="size-4" />
                <span className="font-[poppins] text-xs">{COMPANY_INFO.phone}</span>
              </a>
            </li>
            <li>
              <a className={mobileNavStyles.contactLink} href={`mailto:${COMPANY_INFO.email}`}>
                <Mail aria-hidden="true" className="size-4" />
                <span className="font-[poppins] text-xs">{COMPANY_INFO.email}</span>
              </a>
            </li>
          </ul>
        </div>

        <hr className={mobileNavStyles.divider} />

        <div className="px-5 py-4">
          <h3 className={mobileNavStyles.sectionTitle}>Follow Us</h3>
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
