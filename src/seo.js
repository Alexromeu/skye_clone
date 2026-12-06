// Per-page SEO. Applied on every route change by <Seo /> (src/components/Seo.jsx).
// index.html carries the home page's tags as the fallback for crawlers that
// don't run JavaScript (link previews in Messages, Facebook, LinkedIn…).

export const SITE_URL = 'https://www.beplantedabroad.com';
export const SITE_NAME = 'Planted Abroad';
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

const DEFAULT = {
  title: 'Dallas Therapist for Couples, Grief & Life Transitions | Planted Abroad',
  description:
    'Skye Glover, LPC is a down-to-earth Dallas therapist offering online couples, grief and life transitions therapy in Texas and Idaho, plus therapy-ish support for expats.',
};

export const SEO = {
  '/': DEFAULT,
  '/about': {
    title: 'About Skye Glover, LPC | Dallas Therapist | Planted Abroad',
    description:
      'Meet Skye Glover, LPC: an honest, no-fluff therapist in Dallas, TX helping individuals and couples break old patterns, communicate with clarity and build relationships they feel at home in.',
  },
  '/specialties': {
    title: 'Therapy Services & Rates | Skye Glover, LPC | Planted Abroad',
    description:
      '1:1 therapy and therapy-ish, couples therapy-ish and group therapy-ish with Skye Glover, LPC. See what is included, session rates and how getting started works.',
  },
  '/services': {
    title: 'Couples Therapy in Dallas, TX & Online | Planted Abroad',
    description:
      'Couples therapy for partners who still love each other but are exhausted by how hard things feel. Rebuild trust, stop repeat fights and communicate again. Online across Texas and Idaho.',
  },
  '/lifetransitions': {
    title: 'Life Transitions Therapy in Dallas, TX & Online | Planted Abroad',
    description:
      'Real support for real life changes: breakups, burnout, career shifts, parenthood, relocation and identity changes. Down-to-earth online therapy in Texas and Idaho.',
  },
  '/new-page-1': {
    title: 'Grief & Loss Therapy in Dallas, TX & Online | Planted Abroad',
    description:
      'Grief therapy for the losses that changed your life: death of a loved one, anticipatory grief, divorce, infertility and other losses. Grounded, honest online support in Texas and Idaho.',
  },
  '/expats': {
    title: 'Therapy-ish for American Expats Living Abroad | Planted Abroad',
    description:
      'Clinically informed, non-diagnostic support for Americans building a life outside the U.S. Culture shock, loneliness, homesickness and relationships, from a licensed therapist who has lived abroad.',
  },
  '/course': {
    title: 'FAQs: Insurance, Rates & Sessions | Planted Abroad',
    description:
      'Rates, accepted insurance in Texas (Aetna, Cigna, Curative, Optum, United Healthcare, Quest), out-of-network benefits, cancellation policy, and how therapy and therapy-ish work.',
  },
  '/getstarted': {
    title: 'Request a Free Consultation | Planted Abroad',
    description:
      'No pressure and no commitment. Request a free consultation with Skye Glover, LPC to see if therapy or therapy-ish feels like the right support for you.',
  },
  '/usclients': {
    title: 'Online Therapy for Texas & Idaho Clients | Planted Abroad',
    description:
      'Down-to-earth online therapy for clients in Texas and Idaho, informed by attachment theory, DBT, ACT and the Gottman method. Insurance accepted for Texas individual therapy.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Planted Abroad',
    description: 'How the Planted Abroad website handles personal information and cookies.',
  },
  '/terms-and-conditions': {
    title: 'Terms and Conditions | Planted Abroad',
    description: 'The terms that apply to using the Planted Abroad website.',
  },
  '/cart': { ...DEFAULT, title: 'Cart | Planted Abroad', noindex: true },
};

// Old Squarespace slugs that show the same page as another URL.
export const CANONICAL_ALIASES = {
  '/home': '/',
  '/new-dropdown': '/services',
  '/resources': '/course',
};

export const NOT_FOUND_SEO = {
  title: 'Page not found | Planted Abroad',
  description: DEFAULT.description,
  noindex: true,
};

export function seoFor(pathname) {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  const canonicalPath = CANONICAL_ALIASES[path] ?? path;
  const entry = SEO[canonicalPath];
  if (!entry) return { ...NOT_FOUND_SEO, canonical: null };
  return { ...entry, canonical: `${SITE_URL}${canonicalPath === '/' ? '/' : canonicalPath}` };
}
