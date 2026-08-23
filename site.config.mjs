/**
 * Single source of truth for everything the owner needs to edit that is not a stone.
 *
 * PRE-LAUNCH: every value marked TODO must be replaced with the real thing.
 * `npm run check:launch` fails the build if any TODO is left behind.
 */
export const site = {
  /** Canonical origin, no trailing slash. Used for sitemap, canonical URLs, OG tags. */
  url: 'https://buddhikac96.github.io', // TODO: real domain, once one is bought

  /**
   * Sub-path the site is served from, no trailing slash.
   * GitHub Pages project sites live under /<repo>; set this to '' the day the
   * site moves to its own domain and every link corrects itself.
   */
  base: '/ceylonkingsapphire',

  name: 'Ceylon Gem Catalog', // TODO: the real brand name, matching Instagram
  tagline: 'Loose Ceylon gemstones, dug and cut where they were found.',
  description:
    'A small, hand-picked collection of loose Ceylon sapphires, spinels, moonstones and rarer Sri Lankan stones — sold direct from Ratnapura by the person who sourced them.',

  /** The human being. Anonymity is fatal in this category — fill this in. */
  owner: {
    name: 'Nuwan Perera', // TODO: real name
    role: 'Gem dealer, Ratnapura',
    location: 'Ratnapura, Sabaragamuwa Province, Sri Lanka',
    /** Portrait shown on /about. A real face, not a stock photo. */
    portrait: '/img/owner.jpg', // TODO: real photograph
  },

  /** Digits only, country code first, no +, no spaces. Used to build wa.me links. */
  whatsappNumber: '94771234567', // TODO: real WhatsApp business number
  /** Human-readable version shown on the page. */
  whatsappDisplay: '+94 77 123 4567', // TODO
  email: 'hello@ceylongemcatalog.example', // TODO
  instagram: 'ceylongemcatalog', // TODO: handle without @

  /**
   * The email fallback form on /contact.
   * - null  → Netlify Forms (works as-is on Netlify, no service to sign up for)
   * - a URL → posted to that endpoint instead (Formspree, Basin, your own), which
   *   is what you need on Vercel, since Netlify Forms only exists on Netlify.
   */
  formAction: null, // leave null on Netlify; set a URL anywhere else

  /** Shown on /contact and in the footer. Being findable is part of being trusted. */
  address: {
    line1: 'Gem Market Road', // TODO
    city: 'Ratnapura',
    country: 'Sri Lanka',
  },

  /** Policy numbers surfaced on /how-to-buy. Keep these and the page in sync. */
  policy: {
    returnDays: 7,
    shippingCarrier: 'FedEx International Priority',
    shippingDays: '3–5 business days',
    depositPercent: 100,
  },
};

export default site;
