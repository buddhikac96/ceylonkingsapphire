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

  name: 'Ceylon King Sapphire',
  tagline: 'Natural Ceylon sapphires and precious gemstones, straight from Sri Lanka.',
  description:
    'Natural Ceylon sapphires and precious gemstones from the renowned gemstone regions of Sri Lanka — selected for colour, clarity, character and authenticity, and sold direct by the family that sources them.',

  /** The human being. Anonymity is fatal in this category — fill this in. */
  owner: {
    name: 'Nuwan Madhawa',
    role: 'Founder, Ceylon King Sapphire',
    /** Short line shown under the portrait, beneath the name. */
    town: 'Pelmadulla',
    location: 'Pelmadulla, Ratnapura, Sri Lanka',
    /** Portrait shown on /about. A real face, not a stock photo. */
    portrait: '/img/owner.jpg', // TODO: real photograph
  },

  /** Digits only, country code first, no +, no spaces. Used to build wa.me links. */
  whatsappNumber: '94777337350',
  /** Human-readable version shown on the page. */
  whatsappDisplay: '+94 77 733 7350',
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
    line1: 'Pelmadulla', // TODO: street address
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
