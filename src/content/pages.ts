// Per-page title and description. Used in two places:
// - RouteMeta updates the document head as visitors move between pages.
// - vite.config.ts writes a static <route>.html for every page at build time,
//   so GitHub Pages answers /services, /careers etc. with HTTP 200 (not 404)
//   and crawlers see the right title and description without running JS.
// Plain data only: this file is also loaded by the Vite config in Node.

export const SITE = "https://www.meetkindcare.com";
export const BRAND = "KindCare Health Services";

export interface PageMeta {
  title: string;
  description: string;
}

export const PAGES: Record<string, PageMeta> = {
  "/": {
    title: `${BRAND} | DDD-Approved Supports in New Jersey`,
    description:
      "KindCare Health Services is a New Jersey DDD-approved provider of Community Based Supports, Individual Supports and Respite for adults with intellectual and developmental disabilities.",
  },
  "/services": {
    title: `DDD Services and Service Area | ${BRAND}`,
    description:
      "Community Based Supports, Individual Supports and Respite for adults 21+ in 11 New Jersey counties. How to start, what we need, and how Support Coordinators can refer.",
  },
  "/about": {
    title: `About Us | ${BRAND}`,
    description:
      "Our mission, what families can expect, and how KindCare keeps people safe: DDD requirements, staff screening, training, incident reporting and privacy.",
  },
  "/careers": {
    title: `Careers: Direct Support Professionals | ${BRAND}`,
    description:
      "Become a Direct Support Professional with KindCare. Pay up to $25 an hour, flexible shifts in 11 New Jersey counties. Apply online.",
  },
  "/faq": {
    title: `FAQ | ${BRAND}`,
    description:
      "Answers for families and Support Coordinators: who we serve, counties, how to choose KindCare, how long it takes to start, and referrals.",
  },
  "/contact": {
    title: `Contact Us | ${BRAND}`,
    description:
      "Call (551) 221-5439 or email info@meetkindcare.com. Families can request a call back; Support Coordinators can make a referral.",
  },
  "/legal": {
    title: `Compliance, Privacy and Safety | ${BRAND}`,
    description:
      "How KindCare meets DDD requirements, protects personal and health information under HIPAA, and keeps the people we support safe.",
  },
};

export const NOT_FOUND: PageMeta = {
  title: `Page not found | ${BRAND}`,
  description: PAGES["/"].description,
};

/** Absolute URL of a page, e.g. "/careers" -> "https://www.meetkindcare.com/careers". */
export const pageUrl = (pathname: string) =>
  SITE + (pathname === "/" ? "/" : pathname);
