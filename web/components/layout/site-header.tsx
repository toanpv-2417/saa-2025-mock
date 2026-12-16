import Image from "next/image";
import Link from "next/link";
import { LanguageSwitcherDropdown } from "@/components/ui/language-switcher-dropdown";
import { SiteNavLink } from "@/components/ui/site-nav-link";
import { dictionaries } from "@/lib/i18n/dictionaries";
import type { SiteDictionary } from "@/lib/i18n/site-dictionaries";
import type { Locale } from "@/lib/i18n/types";
import { MAIN_NAV, ROUTES } from "@/lib/site-routes";
import type { SessionUser } from "@/types/auth";
import type { NotificationItem } from "@/types/saa";
import { HeaderAccountMenu } from "./header-account-menu";
import { HeaderMobileNavMenu } from "./header-mobile-nav-menu";
import { HeaderNotificationMenu } from "./header-notification-menu";

interface SiteHeaderProps {
  locale: Locale;
  dict: SiteDictionary;
  notifications: NotificationItem[];
  user: SessionUser;
}

export function SiteHeader({ locale, dict, notifications, user }: SiteHeaderProps) {
  const links = MAIN_NAV.map((item) => ({ href: item.href, label: dict.nav[item.key] }));
  return (
    <header className="fixed inset-x-0 top-0 z-20 flex h-20 items-center justify-between gap-2 bg-header-dark px-4 py-3 backdrop-blur-sm md:px-12 xl:px-36">
      <div className="flex items-center gap-2 lg:gap-16">
        <HeaderMobileNavMenu label={dict.openMenu} links={links} />
        <Link
          href={ROUTES.home}
          aria-label={dict.logoAlt}
          className="shrink-0 rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          <Image src="/login/logo.png" alt={dict.logoAlt} width={52} height={48} priority />
        </Link>
        <nav aria-label={dict.mainNavLabel} className="hidden items-center gap-6 lg:flex">
          {links.map((link) => (
            <SiteNavLink key={link.href} href={link.href} size="sm">
              {link.label}
            </SiteNavLink>
          ))}
        </nav>
      </div>
      <div className="flex items-center gap-1 sm:gap-4">
        <HeaderNotificationMenu label={dict.notifications} emptyText={dict.noNotifications} items={notifications} />
        <LanguageSwitcherDropdown current={locale} label={dictionaries[locale].languageLabel} />
        <HeaderAccountMenu user={user} label={dict.account} profileLabel={dict.profile} signOutLabel={dict.signOut} />
      </div>
    </header>
  );
}
