import { ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { NAVIGATION_WITH_SUBMENUS } from '@/utils/constants';
import LaunchpadNavLink from './launchpad-nav-link';
import { inactiveNavItem, mobileNavStyles } from './navigation-styles';

export default function MobileMenuLinks({
  pathname,
  onNavigate,
}: {
  pathname: string;
  onNavigate: () => void;
}) {
  const [expandedMenus, setExpandedMenus] = useState<Set<string>>(new Set());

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
    <div className="flex flex-col px-5 py-4">
      {NAVIGATION_WITH_SUBMENUS.map((item) => {
        const isExpanded = expandedMenus.has(item.name);
        const hasSubmenus = item.submenus.length > 0;
        const mobileSubmenus = item.mobileOverviewLabel
          ? [{ name: item.mobileOverviewLabel, href: item.href }, ...item.submenus]
          : item.submenus;

        const itemClassName = `${mobileNavStyles.link} ${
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
                <Link href={item.href} className={itemClassName} onClick={onNavigate}>
                  {item.name}
                </Link>
              )}
            </div>

            {hasSubmenus && (
              <div
                inert={!isExpanded}
                className={`${mobileNavStyles.submenu} ${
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
                      className={`${mobileNavStyles.submenuLink} ${
                        submenu.href !== item.href && pathname === submenu.href
                          ? 'text-accent'
                          : inactiveNavItem
                      }`}
                      onClick={onNavigate}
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
        <LaunchpadNavLink placement="mobile" onClick={onNavigate} />
      </div>
    </div>
  );
}
