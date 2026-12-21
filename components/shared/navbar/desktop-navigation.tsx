import { ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { type FocusEvent, type KeyboardEvent, useState } from 'react';
import { NAVIGATION_WITH_SUBMENUS } from '@/utils/constants';
import LaunchpadNavLink from './launchpad-nav-link';
import { desktopNavStyles, inactiveNavItem } from './navigation-styles';

export default function DesktopNavigation({ pathname }: { pathname: string }) {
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
              className={`${desktopNavStyles.link} ${isActive ? 'text-accent' : inactiveNavItem}`}
            >
              <span>{item.name}</span>
            </Link>

            {item.submenus.length > 0 && (
              <div
                inert={isDismissed}
                className={`${desktopNavStyles.dropdown} ${isDismissed ? '' : desktopNavStyles.reveal}`}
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
                    className={`${desktopNavStyles.dropdownLink} ${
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
