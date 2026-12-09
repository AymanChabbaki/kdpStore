// Doodle Nook: site-wide settings. Change these, then run `npm run build`.
export default {
  name: 'Doodle Nook',
  tagline: 'Cozy books for curious minds',
  // Used for canonical URLs, the sitemap and social cards. No trailing slash.
  url: 'https://doodlenook.techermanos.org',
  description:
    'Doodle Nook is the home of Imad Coloring and Imad Bouttan books: cute coloring books for kids and adults, plus friendly guides and planners for personal growth, business and fitness. Available on Amazon worldwide.',
  language: 'en',
  locale: 'en_US',
  // Optional: your Amazon Associates tag (e.g. "doodlenook-20"). Leave empty for plain links.
  // Note: Associates tags only apply on the marketplace where you registered them.
  amazonTag: '',
  // Amazon marketplaces shown on each book page. The visitor's own country is highlighted automatically.
  marketplaces: [
    { code: 'US', domain: 'amazon.com', label: 'United States' },
    { code: 'GB', domain: 'amazon.co.uk', label: 'United Kingdom' },
    { code: 'CA', domain: 'amazon.ca', label: 'Canada' },
    { code: 'AU', domain: 'amazon.com.au', label: 'Australia' },
    { code: 'DE', domain: 'amazon.de', label: 'Germany' },
    { code: 'FR', domain: 'amazon.fr', label: 'France' },
    { code: 'ES', domain: 'amazon.es', label: 'Spain' },
    { code: 'IT', domain: 'amazon.it', label: 'Italy' },
  ],
  // Social profiles (Pinterest is great for coloring books). Empty ones are hidden.
  social: {
    pinterest: '',
    instagram: '',
    tiktok: '',
    facebook: '',
  },
  contactEmail: '',
  // Search engine verification codes (Google Search Console / Bing Webmaster Tools), optional.
  googleSiteVerification: '',
  bingSiteVerification: '',
  // Optional Google Analytics 4 measurement ID (G-XXXXXXX). Empty = no tracking script at all.
  gaMeasurementId: '',
};
