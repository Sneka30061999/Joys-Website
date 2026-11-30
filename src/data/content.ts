import teemage from '../assets/partners/teemage.webp'
import tvs from '../assets/partners/tvs-emerald.webp'
import pvk from '../assets/partners/pvk.webp'
import marbo from '../assets/partners/marbo.webp'
import sabari from '../assets/partners/sabari.webp'
import hcc from '../assets/partners/hcc.webp'
import spectrum from '../assets/partners/spectrum.webp'
import ellora from '../assets/partners/ellora.webp'
import cauvery from '../assets/partners/cauvery.webp'
import sanjana from '../assets/partners/sanjana.webp'

export interface Client {
  name: string
  logo?: string
}

/** Logos supplied in the zip. ⚠️ Confirm publishing permission for every name/logo. */
export const CLIENT_LOGOS: Client[] = [
  { name: 'Teemage Precast In', logo: teemage },
  { name: 'TVS Emerald', logo: tvs },
  { name: 'PVK Constructions', logo: pvk },
  { name: 'Marbo Furnishing LLP', logo: marbo },
  { name: 'Sabari Constructions', logo: sabari },
  { name: 'HCC', logo: hcc },
  { name: 'Spectrum Engineers', logo: spectrum },
  { name: 'Ellora Builders', logo: ellora },
  { name: 'Cauvery Buildtech', logo: cauvery },
  { name: 'Sanjana Constructions', logo: sanjana },
]

/** Clients without a logo yet – shown as elegant text chips. */
export const CLIENT_NAMES_ONLY = [
  'Sattva Engineering Construction Pvt Ltd',
  'Velu Builders Pvt Ltd',
  'Moghan Builders',
  'Joshuva Builders',
  'Elango Builders',
  'Saravana Builders',
  'Santhosh Construction',
  'Teemage Builders Pvt Ltd',
]

export interface Project {
  name: string
  location: string
  category: string
  client: string
  pattern: 'veined' | 'speckled' | 'grain' | 'slate'
  colour: string
  description: string
}

export const PROJECTS: Project[] = [
  {
    name: 'IIT Hyderabad',
    location: 'Hyderabad, Telangana',
    category: 'Educational Institution',
    client: 'Teemage',
    pattern: 'speckled',
    colour: 'Grey',
    description: 'Natural stone supplied for a premier national institute campus.',
  },
  {
    name: 'NIT Karaikal',
    location: 'Karaikal, Puducherry',
    category: 'Educational Institution',
    client: 'Teemage',
    pattern: 'grain',
    colour: 'Beige',
    description: 'Stone supply for an institutional campus development.',
  },
  {
    name: 'Vijayawada Airport',
    location: 'Vijayawada, Andhra Pradesh',
    category: 'Airport',
    client: 'Teemage',
    pattern: 'veined',
    colour: 'White',
    description: 'Large-format stone supply for a high-footfall public infrastructure project.',
  },
  {
    name: 'Chennai Silks',
    location: 'Chennai, Tamil Nadu',
    category: 'Commercial · Retail',
    client: 'Teemage',
    pattern: 'veined',
    colour: 'Beige',
    description: 'Stone supply for a landmark retail showroom.',
  },
  {
    name: 'TVS Emerald — Anna Nagar',
    location: 'Anna Nagar, Chennai',
    category: 'Residential · Real Estate',
    client: 'TVS Emerald',
    pattern: 'speckled',
    colour: 'Black',
    description: 'Natural stone supplied for a residential development in Anna Nagar.',
  },
  {
    name: 'TVS Emerald — Kovilambakkam',
    location: 'Kovilambakkam, Chennai',
    category: 'Residential · Real Estate',
    client: 'TVS Emerald',
    pattern: 'veined',
    colour: 'Brown',
    description: 'Natural stone supplied for a residential development in Kovilambakkam.',
  },
]

export const INDUSTRIES = [
  {
    id: 'residential',
    title: 'Residential Projects',
    icon: 'home',
    blurb: 'Stone that gives every home a distinctive, lasting character.',
    items: ['Homes', 'Villas', 'Apartments', 'Flooring', 'Kitchen countertops', 'Staircases', 'Wall applications'],
    colour: 'Beige',
    pattern: 'veined',
  },
  {
    id: 'commercial',
    title: 'Commercial Projects',
    icon: 'building',
    blurb: 'Durable, refined surfaces for spaces that welcome the public.',
    items: ['Offices', 'Retail establishments', 'Hotels', 'Commercial buildings'],
    colour: 'Black',
    pattern: 'speckled',
  },
  {
    id: 'construction',
    title: 'Construction & Real Estate',
    icon: 'hammer',
    blurb: 'Reliable bulk supply and requirement-based sourcing for builders.',
    items: ['Builders', 'Developers', 'Construction companies', 'Large-scale developments'],
    colour: 'Grey',
    pattern: 'grain',
  },
  {
    id: 'institutional',
    title: 'Institutional Projects',
    icon: 'landmark',
    blurb: 'Stone for campuses, terminals and public infrastructure built to endure.',
    items: ['Educational institutions', 'Airports', 'Public infrastructure', 'Other institutional developments'],
    colour: 'White',
    pattern: 'veined',
  },
] as const

export const FAQS = [
  {
    q: 'What types of stones are available at Joys Marbles & Granites?',
    a: 'Joys Marbles & Granites offers a range of natural stone products, including different types of marbles and granites, Kota stone and Kadapa stone, along with quartz. We cater to different residential, commercial and construction requirements, helping customers find suitable materials for their projects.',
  },
  {
    q: 'Where can I find marble and granite suppliers in Chennai?',
    a: 'Joys Marbles & Granites is a Chennai-based marble and granite supplier, established in 1998. We deal in different varieties of marble and granite for flooring, countertops, wall applications and other architectural requirements. Contact us to discuss your material preferences and request a quotation.',
  },
  {
    q: 'Do you offer different varieties of marble and granite?',
    a: 'Yes. We deal in different varieties of marble and granite to suit diverse design preferences and project requirements. Customers can contact us with their preferred colour, pattern, finish and application to enquire about suitable stone options.',
  },
  {
    q: 'Do you supply Kota stone and Kadapa stone?',
    a: 'Yes. Joys Marbles & Granites deals in Kota stone and Kadapa stone for various flooring, residential, commercial and construction applications. Contact our team with your required quantity and project details to enquire about sourcing and pricing.',
  },
  {
    q: 'Do you provide quartz for residential and commercial projects?',
    a: 'Yes. We deal in quartz for suitable residential and commercial applications. If you are looking for quartz for kitchen countertops, interiors or other architectural requirements, get in touch with us to discuss available options and pricing.',
  },
  {
    q: 'How can I get the price of marble, granite or other stones?',
    a: 'You can request a quotation by contacting Joys Marbles & Granites through our website enquiry form or WhatsApp. Share the stone category, preferred specifications, required quantity and project location. Our team will review your requirements and assist you with relevant pricing information.',
  },
  {
    q: 'Can I get specific types of stones sourced for my project?',
    a: 'Yes. We source stones from different parts of India based on customer and project requirements. Whether you are looking for a particular marble, granite, Kota stone, quartz or Kadapa stone, you can share your preferred specifications with us to explore suitable sourcing options.',
  },
  {
    q: 'Do you supply natural stones for large construction and commercial projects?',
    a: 'Yes. Joys Marbles & Granites caters to residential, commercial and larger construction-related requirements. Builders, real estate developers, architects and construction companies can contact us for marble, granite and other stone supply enquiries based on their project specifications and quantities.',
  },
  {
    q: 'Do you supply marble and granite outside Chennai?',
    a: 'Yes. Although Joys Marbles & Granites is based in Chennai, we consider enquiries from customers across Tamil Nadu and other parts of India. Supply arrangements can be discussed based on the stone required, quantity, project location and logistical feasibility.',
  },
  {
    q: 'How can I contact Joys Marbles & Granites for a stone enquiry?',
    a: 'You can reach Joys Marbles & Granites through our website, phone or WhatsApp. Whether you need marble, granite, quartz, Kota stone or Kadapa stone, share your product preferences and project requirements with us to request product information and pricing.',
  },
]
