/**
 * Product catalogue.
 * Names for Granites / Marbles come from the supplied catalogue document.
 * ⚠️  Kota (Blue/Brown), Kadapa (Black/Grey) and Quartz entries are generic
 *     placeholders – replace with the real range. Finishes / applications are
 *     category-level defaults until per-product data is available.
 */

export type CategoryId = 'marbles' | 'granites' | 'kota-stones' | 'quartz' | 'kadapa-stones'
export type Pattern = 'veined' | 'speckled' | 'grain' | 'sparkle' | 'slate'

export interface Category {
  id: CategoryId
  name: string
  short: string
  description: string
  pattern: Pattern
  finishes: string[]
  applications: string[]
}

export const CATEGORIES: Category[] = [
  {
    id: 'marbles',
    name: 'Marbles',
    short: 'Timeless veining for refined interiors.',
    description:
      'From pure whites to rich greens, browns, pinks and onyx — marbles that bring a sense of calm luxury to floors, walls and feature spaces.',
    pattern: 'veined',
    finishes: ['Polished', 'Honed', 'Textured'],
    applications: ['Flooring', 'Wall cladding', 'Staircases', 'Countertops'],
  },
  {
    id: 'granites',
    name: 'Granites',
    short: 'High-strength stone built to last.',
    description:
      'Dense, durable granites in a wide spectrum of colours — ideal for kitchen countertops, flooring, staircases and heavy-use commercial areas.',
    pattern: 'speckled',
    finishes: ['Polished', 'Honed', 'Textured'],
    applications: ['Kitchen countertops', 'Flooring', 'Staircases', 'Exterior cladding'],
  },
  {
    id: 'kota-stones',
    name: 'Kota Stones',
    short: 'Natural, durable and cost-effective.',
    description:
      'Natural, cost-effective and highly durable — perfect for outdoor spaces, pathways, and industrial use.',
    pattern: 'grain',
    finishes: ['Polished', 'Honed', 'Lapatra'],
    applications: ['Flooring', 'Outdoor spaces', 'Pathways', 'Industrial use'],
  },
  {
    id: 'quartz',
    name: 'Quartz',
    short: 'Engineered surfaces for modern living.',
    description:
      'Quartz surfaces for kitchen countertops, interiors and other architectural requirements in residential and commercial spaces.',
    pattern: 'sparkle',
    finishes: ['Polished'],
    applications: ['Kitchen countertops', 'Interiors', 'Vanity tops'],
  },
  {
    id: 'kadapa-stones',
    name: 'Kadapa Stones',
    short: 'Earthy slate character for floors & facades.',
    description:
      'Kadapa stone for flooring, residential, commercial and construction applications — a dependable, earthy choice with a distinctive slate look.',
    pattern: 'slate',
    finishes: ['Natural', 'Polished'],
    applications: ['Flooring', 'Wall cladding', 'Outdoor spaces'],
  },
]

export const categoryById = (id: CategoryId) => CATEGORIES.find((c) => c.id === id)!

export interface Product {
  slug: string
  name: string
  category: CategoryId
  colour: string
  finishes: string[]
  applications: string[]
  description: string
}

/** Colour families + the swatch palette used to render each stone. */
export const PALETTE: Record<string, { base: string; vein: string }> = {
  White: { base: '#f1eee7', vein: '#8d877b' },
  Black: { base: '#19191a', vein: '#7a7a7a' },
  Brown: { base: '#6a4a35', vein: '#d2b085' },
  Green: { base: '#2f5a3f', vein: '#c3d3b0' },
  Red: { base: '#842a2a', vein: '#e0a9a0' },
  Pink: { base: '#e0b4ad', vein: '#fff2ee' },
  Yellow: { base: '#e5cd8a', vein: '#a37f35' },
  Beige: { base: '#dccfb4', vein: '#a38d68' },
  Grey: { base: '#8b8d90', vein: '#e0e1e3' },
  Blue: { base: '#4a6a8a', vein: '#c9d7e6' },
  Multi: { base: '#7a3b3b', vein: '#dcb77f' },
}

export function detectColour(name: string): string {
  const n = name.toLowerCase()
  const rules: [string[], string][] = [
    [['multi', 'rainbow'], 'Multi'],
    [['pink', 'flamingo'], 'Pink'],
    [['chiffon', 'beige', 'botticino', 'toranto'], 'Beige'],
    [['golden', 'yellow'], 'Yellow'],
    [['black', 'jet', 'galaxy', 'pearl'], 'Black'],
    [['silver', 'steel', 'grey'], 'Grey'],
    [['blue'], 'Blue'],
    [['green'], 'Green'],
    [['red', 'ruby', 'rajshree'], 'Red'],
    [['brown', 'tan '], 'Brown'],
    [['white', 'meera', 'statuario', 'sangemarmar'], 'White'],
  ]
  for (const [keys, colour] of rules) if (keys.some((k) => n.includes(k))) return colour
  return 'Beige'
}

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

const GRANITES = [
  'Meera White Granite', 'Black Granite', 'Tiger Green Granite', 'Silver Paradise Granite',
  'Silver Black Granite', 'Ivory Brown Granite', 'Royal Brown Granite', 'Bose Brown Granite',
  'Steel Grey Granite', 'Silver Blue Granite', 'Paradise Brown Granite', 'Tan Brown Granite',
  'Kuppam Green Granite', 'Imperial Brown Granite', 'Rajshree Red Granite', 'Black Pearl Granite',
  'Jet Black Granite', 'Red Multi Granite', 'Cheetha Brown Granite', 'Himalayan Brown Granite',
  'Black Galaxy Granite', 'Ruby Red Granite',
]

const MARBLES = [
  'Toranto Marble Light', 'Morchana White Marble', 'Dharmeta White Marble', 'Green Marble',
  'Yellow Marble', 'Makrana White Marble', 'Banswara White Marble', 'Rajnagar White Marble',
  'Agaria White Marble', 'Morwad White Marble', 'Wonder White / White Sangemarmar', 'Black Marble',
  'Jet Black Marble', 'Udaipur Green Marble', 'Katni Green Marble', 'Kota Green / Rainforest Green',
  'Rainforest Brown', 'Toronto Brown', 'Imperial Brown Marble', 'Paradise Brown / Bose Brown / Royal Brown',
  'Tan Brown Marble', 'Himalayan Brown Marble', 'Pink Marble (Udaipur / Rajpura / Baroda Pink)',
  'Flamingo Pink Marble', 'Ivory Brown / Chiffon Beige', 'Botticino Beige (Indian)',
  'Golden Silk / Italian Yellow (Indian)', 'Statuario Marble', 'White Onyx', 'Green Onyx',
  'Black Onyx', 'Rainbow Onyx',
]

const KOTA = ['Kota Blue', 'Kota Brown']
const KADAPA = ['Kadapa Black', 'Kadapa Grey']
const QUARTZ = ['Quartz Slabs (range on request)']

function build(names: string[], category: CategoryId): Product[] {
  const cat = categoryById(category)
  return names.map((name) => {
    const colour = category === 'quartz' ? 'Assorted' : detectColour(name)
    const type = cat.name.replace(/s$/, '').toLowerCase()
    return {
      slug: slugify(name),
      name,
      category,
      colour,
      finishes: cat.finishes,
      applications: cat.applications,
      description: `${name} is a ${colour === 'Assorted' ? '' : colour.toLowerCase() + ' '}natural ${type} option suited to ${cat.applications
        .slice(0, 3)
        .join(', ')
        .toLowerCase()}. Share your required size, finish and quantity and our team will help you shortlist and price it for your project.`,
    }
  })
}

export const PRODUCTS: Product[] = [
  ...build(MARBLES, 'marbles'),
  ...build(GRANITES, 'granites'),
  ...build(KOTA, 'kota-stones'),
  ...build(QUARTZ, 'quartz'),
  ...build(KADAPA, 'kadapa-stones'),
]

export const productBySlug = (slug?: string) => PRODUCTS.find((p) => p.slug === slug)
