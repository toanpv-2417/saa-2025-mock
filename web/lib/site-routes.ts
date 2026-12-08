export const ROUTES = {
  home: "/",
  awards: "/awards-information",
  kudos: "/sun-kudos",
  standards: "/standards",
  countdown: "/countdown",
  login: "/login",
} as const;

export type SiteNavKey = "about" | "awards" | "kudos" | "standards";

export const MAIN_NAV: { key: SiteNavKey; href: string }[] = [
  { key: "about", href: ROUTES.home },
  { key: "awards", href: ROUTES.awards },
  { key: "kudos", href: ROUTES.kudos },
];

export const FOOTER_NAV: { key: SiteNavKey; href: string }[] = [
  ...MAIN_NAV,
  { key: "standards", href: ROUTES.standards },
];

export function awardDetailHref(slug: string): string {
  return `${ROUTES.awards}#${slug}`;
}
