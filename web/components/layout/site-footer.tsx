import Image from "next/image";
import Link from "next/link";
import { SiteNavLink } from "@/components/ui/site-nav-link";
import type { SiteDictionary } from "@/lib/i18n/site-dictionaries";
import { FOOTER_NAV, ROUTES } from "@/lib/site-routes";

export function SiteFooter({ dict }: { dict: SiteDictionary }) {
  return (
    <footer className="relative z-10 border-t border-divider px-4 py-10 md:px-12 xl:px-[90px]">
      <div className="flex flex-col items-center gap-6 design:flex-row design:justify-between">
        <div className="flex flex-col items-center gap-6 lg:flex-row lg:gap-10 design:gap-20">
          <Link
            href={ROUTES.home}
            aria-label={dict.logoAlt}
            className="shrink-0 rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <Image src="/assets/saa/logo-footer.png" alt={dict.logoAlt} width={69} height={64} />
          </Link>
          <nav aria-label={dict.footerNavLabel} className="flex flex-wrap justify-center gap-x-4 gap-y-2 lg:flex-nowrap design:gap-x-12">
            {FOOTER_NAV.map((item) => (
              <SiteNavLink key={item.href} href={item.href} size="md">
                {dict.nav[item.key]}
              </SiteNavLink>
            ))}
          </nav>
        </div>
        <p className="text-center whitespace-nowrap font-alt text-base leading-6 font-bold text-white">{dict.copyright}</p>
      </div>
    </footer>
  );
}
