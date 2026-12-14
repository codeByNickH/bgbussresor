/**
 * All company details live here. Update this file and the whole site follows.
 * Values marked as placeholder should be replaced with the real ones.
 */
export const site = {
  name: 'BG Bussresor',
  legalName: 'BG AB', // PLACEHOLDER
  tagline: 'Skräddarsydda bussresor för skolor, lag, föreningar och företag',
  description:
    'BG Bussresor ordnar skräddarsydda bussresor för skolor, idrottslag, föreningar och företag. Vi planerar, kör och tar hand om detaljerna.',
  url: 'https://codebynickh.github.io/bgbussresor/', // PLACEHOLDER
  email: 'info@bgbussresor.se', // PLACEHOLDER
  phone: '070-324 88 25', // PLACEHOLDER
  phoneHref: '+46703248825', // PLACEHOLDER
  orgNumber: '556123-4567', // PLACEHOLDER
  founded: 1998, // PLACEHOLDER
  address: {
    street: 'Bussvägen 1', // PLACEHOLDER
    postalCode: '123 45', // PLACEHOLDER
    city: 'Bollnäs', // PLACEHOLDER
    country: 'Sverige',
  },
  hours: 'Mån–fre 08:00–17:00', // PLACEHOLDER
  stats: [
    { value: '28 år', label: 'på vägen' },
    { value: '50 000+', label: 'resenärer' },
    { value: '4,9/5', label: 'i kundbetyg' },
  ],
} as const;

export const baseUrl = `${import.meta.env.BASE_URL.replace(/\/+$/, '')}/`;
export const withBase = (path: string) =>
  `${baseUrl}${path.replace(/^\/+/, '')}`;

export const nav = [
  { href: '/', label: 'Hem' },
  { href: '/#resor', label: 'Resor' },
  { href: '/om-oss', label: 'Om oss' },
  { href: '/kontakt', label: 'Kontakt' },
] as const;

export const fullAddress = `${site.address.street}, ${site.address.postalCode} ${site.address.city}`;

export const mailtoHref = `mailto:${site.email}`;
export const telHref = `tel:${site.phoneHref}`;
