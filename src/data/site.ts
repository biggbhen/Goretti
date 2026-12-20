// All of the creator's details live here. Replace the [placeholders] with real content.

export const site = {
  name: '[Her name]',
  tagline: 'Content that makes people stop scrolling.',
  intro:
    "I create marketing and promotional content that helps brands get seen, trusted and remembered.",
  email: 'hello@example.com',
  city: '[city]',
  // Paste a form endpoint (e.g. from Formspree) here in step 4. While empty, the form opens an email instead.
  formEndpoint: '',
  mediaKitUrl: '', // e.g. '/media-kit.pdf'
};

export const socials = [
  { name: 'Instagram', handle: '@[handle]', url: 'https://instagram.com/' },
  { name: 'TikTok', handle: '@[handle]', url: 'https://tiktok.com/' },
  { name: 'YouTube', handle: '@[handle]', url: 'https://youtube.com/' },
  { name: 'X', handle: '@[handle]', url: 'https://x.com/' },
];

export const stats = [
  { value: '[X]K', label: 'Followers' },
  { value: '[X]M', label: 'Monthly views' },
  { value: '[X]%', label: 'Engagement rate' },
];

export const services = [
  {
    slug: 'marketing',
    title: 'Marketing content',
    short: "Videos made for your brand's own pages and ads.",
    detail:
      "Short-form videos and reels made for your brand's own pages and ads, delivered with usage rights.",
    price: 'Ask for rates',
  },
  {
    slug: 'promotional',
    title: 'Promotional content',
    short: 'Sponsored posts that put your product in front of my audience.',
    detail:
      'Sponsored posts, stories and reels on my channels to launch or push a product.',
    price: 'Ask for rates',
  },
  {
    slug: 'collabs',
    title: 'Brand collabs',
    short: 'Longer partnerships, campaigns and ambassador deals.',
    detail: 'Ambassador deals, campaigns, events and giveaways, built around your goals.',
    price: 'Custom quote',
  },
];

// Put video files in public/videos and poster images in public/posters, then point to them here.
// Leave video/poster empty to show a placeholder tile.
export const work = [
  { brand: '[Brand one]', category: 'marketing', result: '[120K] views', video: '', poster: '' },
  { brand: '[Brand two]', category: 'promotional', result: '[8K] likes', video: '', poster: '' },
  { brand: '[Brand three]', category: 'collabs', result: '[3-month] campaign', video: '', poster: '' },
  { brand: '[Brand four]', category: 'marketing', result: '[45K] views', video: '', poster: '' },
  { brand: '[Brand five]', category: 'promotional', result: '[2K] link clicks', video: '', poster: '' },
  { brand: '[Brand six]', category: 'collabs', result: '[Launch event]', video: '', poster: '' },
];

export const brands = ['[Brand one]', '[Brand two]', '[Brand three]', '[Brand four]', '[Brand five]'];

export const budgets = ['Under ₦500k', '₦500k – ₦1m', '₦1m – ₦3m', '₦3m+', 'Other currency / not sure'];
