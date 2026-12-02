/**
 * Central place for company details.
 * ⚠️  Phone, email, WhatsApp and address below are PLACEHOLDERS – replace with
 *     the verified company details before going live.
 */
export const SITE = {
  name: 'Joys Marbles & Granites',
  tagline: 'Elevating Iconic Architecture With Premium Stone.',
  established: 1998,
  phoneDisplay: '+91 94440 16276',
  phoneHref: '+919444016276',
  whatsapp: '919444016276', // country code + number, no "+" or spaces
  email: 'info@joysmarbles.com',
  address: '92, Poonamallee High Rd, Manavalanagar, Tamil Nadu 602002',
  hours: 'Mon – Sat · 9:30 AM – 6:30 PM',
  mapEmbed: 'https://www.google.com/maps?q=92,+Poonamallee+High+Rd,+Manavalanagar,+Tamil+Nadu+602002&output=embed',
  social: {
    instagram: '#',
    facebook: '#',
    linkedin: '#',
  },
} as const

export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/products', label: 'Our Collections' },
  { to: '/projects', label: 'Projects' },
  { to: '/industries', label: 'Industries' },
  { to: '/sourcing', label: 'Our Sourcing' },
  { to: '/contact', label: 'Contact' },
  { to: '/faqs', label: 'FAQs' },
] as const
