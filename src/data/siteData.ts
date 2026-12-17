export const BUSINESS_INFO = {
  name: 'HMS INTERIORS',
  shortName: 'HMS Interiors',
  category: 'Interior Decorator',
  phoneDisplay: '+91 96002 95039',
  phoneHref: 'tel:+919600295039',
  address:
    '13/4, Rajendran Uma Complex, Periyasamy Street, Aruldospuram, Thathaneri, Madurai, Tamil Nadu 625018',
  city: 'Madurai, Tamil Nadu',
  googleRating: '5.0',
  googleReviewCount: 8,
  // Set a verified Google Maps / Business Profile review URL here when available
  googleReviewsUrl:
    'https://www.google.com/maps/search/?api=1&query=HMS+Interiors+13%2F4+Rajendran+Uma+Complex+Periyasamy+Street+Aruldospuram+Thathaneri+Madurai+Tamil+Nadu+625018',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=13%2F4,+Rajendran+Uma+Complex,+Periyasamy+Street,+Aruldospuram,+Thathaneri,+Madurai,+Tamil+Nadu+625018&output=embed',
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=13%2F4,+Rajendran+Uma+Complex,+Periyasamy+Street,+Aruldospuram,+Thathaneri,+Madurai,+Tamil+Nadu+625018',
  // Optional: set a business email here if you want mailto: to prefill a recipient address
  contactEmail: '',
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
] as const;

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  iconName:
    | 'home'
    | 'utensils'
    | 'bed'
    | 'tv'
    | 'archive'
    | 'lightbulb'
    | 'sofa'
    | 'building';
}

const base = import.meta.env.BASE_URL;

export const SERVICES: ServiceItem[] = [
  {
    id: 'residential-interiors',
    title: 'Residential Interiors',
    description:
      'Complete home interior planning and execution tailored around natural light, daily routines, and lasting material finishes.',
    image: `${base}images/bedroom-suite.jpg`,
    imageAlt: 'Residential bedroom interior design concept with warm wood and cove lighting',
    iconName: 'home',
  },
  {
    id: 'modular-kitchens',
    title: 'Modular Kitchens',
    description:
      'Ergonomic L-shaped, U-shaped, and parallel kitchens with durable cabinetry, clean storage zones, and under-cabinet task lighting.',
    image: `${base}images/modular-kitchen.jpg`,
    imageAlt: 'Champagne beige modular kitchen with marble backsplash and glass-front cabinets',
    iconName: 'utensils',
  },
  {
    id: 'bedroom-interiors',
    title: 'Bedroom Interiors',
    description:
      'Calm, restful bedroom suites pairing upholstered headboards, integrated study nooks, and warm architectural lighting.',
    image: `${base}images/bedroom-suite.jpg`,
    imageAlt: 'Master bedroom interior with backlit headboard wall and study desk',
    iconName: 'bed',
  },
  {
    id: 'tv-units',
    title: 'TV Units and Entertainment Walls',
    description:
      'Bespoke media walls with fluted paneling, concealed wiring, floating consoles, and backlit display shelving.',
    image: `${base}images/tv-feature-wall.jpg`,
    imageAlt: 'Marble and fluted wood TV feature wall with floating console',
    iconName: 'tv',
  },
  {
    id: 'wardrobes-storage',
    title: 'Wardrobes and Storage',
    description:
      'Floor-to-ceiling wardrobes, loft units, and tall display cabinets designed to maximize storage without crowding the room.',
    image: `${base}images/tv-entertainment-wall.jpg`,
    imageAlt: 'Custom cabinetry and backlit glass display storage unit',
    iconName: 'archive',
  },
  {
    id: 'false-ceilings',
    title: 'False Ceilings and Lighting',
    description:
      'Layered gypsum and wood-accent false ceilings with warm cove illumination and balanced recessed spotlighting.',
    image: `${base}images/false-ceiling.jpg`,
    imageAlt: 'Chevron wood and gypsum false ceiling with recessed LED lights and cove lighting',
    iconName: 'lightbulb',
  },
  {
    id: 'living-room',
    title: 'Living Room Interiors',
    description:
      'Welcoming living spaces composed with balanced seating layouts, feature walls, and refined textures for family gatherings.',
    image: `${base}images/tv-entertainment-wall.jpg`,
    imageAlt: 'Living room entertainment wall with warm wood slats and ivory cabinetry',
    iconName: 'sofa',
  },
  {
    id: 'commercial-interiors',
    title: 'Commercial Interiors',
    description:
      'Functional, well-finished offices, showrooms, and retail spaces crafted for a composed, professional impression.',
    image: `${base}images/false-ceiling.jpg`,
    imageAlt: 'Architectural ceiling and lighting detail suitable for refined commercial spaces',
    iconName: 'building',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  imageAlt: string;
  tag: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'bedroom-concept',
    title: 'Master Bedroom Suite',
    category: 'Bedroom & Wardrobe',
    caption:
      'Backlit arched headboard wall, chevron wood ceiling accent, integrated study corner, and full-height wardrobe.',
    image: `${base}images/bedroom-suite.jpg`,
    imageAlt: 'Master bedroom suite design concept with cove lighting and study nook',
    tag: 'Design Concept',
  },
  {
    id: 'kitchen-concept',
    title: 'Champagne Modular Kitchen',
    category: 'Modular Kitchen',
    caption:
      'U-shaped gloss cabinetry, dark stone countertop, veined marble backsplash, and lit glass-front upper storage.',
    image: `${base}images/modular-kitchen.jpg`,
    imageAlt: 'U-shaped modular kitchen design concept in champagne beige and dark stone',
    tag: 'Design Concept',
  },
  {
    id: 'ceiling-concept',
    title: 'Chevron Wood False Ceiling',
    category: 'Ceiling & Lighting',
    caption:
      'Recessed warm cove lighting framing a rich timber chevron center panel with balanced LED downlights.',
    image: `${base}images/false-ceiling.jpg`,
    imageAlt: 'False ceiling design concept with chevron wood center and warm cove lighting',
    tag: 'Design Concept',
  },
  {
    id: 'tv-unit-concept',
    title: 'Walnut & Ivory Media Wall',
    category: 'TV Unit & Storage',
    caption:
      'Two-tone entertainment console with backlit vertical slats, glass-door display cabinet, and ample base storage.',
    image: `${base}images/tv-entertainment-wall.jpg`,
    imageAlt: 'Walnut and ivory TV entertainment wall with backlit vertical slats',
    tag: 'Design Concept',
  },
  {
    id: 'tv-feature-wall-concept',
    title: 'Marble & Fluted TV Feature Wall',
    category: 'TV Feature Wall',
    caption:
      'Book-matched marble-finish panel paired with vertical fluted wood slats, backlit open niches, and a floating console.',
    image: `${base}images/tv-feature-wall.jpg`,
    imageAlt: 'Marble and fluted wood TV feature wall with floating lower console',
    tag: 'Design Concept',
  },
];
