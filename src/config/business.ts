export const BUSINESS_CONFIG = {
  name: 'Viveks Interior Designer',
  brandLines: ['VIVEKS', 'INTERIOR DESIGNER'] as const,
  category: 'Interior Designer',
  primaryTagline: 'Transforming Spaces. Elevating Lifestyles.',
  secondaryTagline: 'Thoughtfully Designed. Beautifully Crafted. Inspired by You.',
  phoneDisplay: '+91 90004 27133',
  phoneRaw: '+919000427133',
  whatsappDigits: '919000427133',
  whatsappEnabled: true, // Owner should confirm WhatsApp availability before publishing
  locationShort: 'Malkajgiri, Hyderabad, Telangana, India',
  addressLines: [
    'Padmavathi Arcade, Plot Number S1,',
    'Near Bank of India, Chandragiri Colony,',
    'Kripa Complex, Safilguda, Malkajgiri,',
    'Hyderabad, Secunderabad, Telangana 500056.',
  ],
  fullAddress:
    'Viveks Interior Designer, Padmavathi Arcade, Plot Number S1, near Bank of India, Chandragiri Colony, Kripa Complex, Safilguda, Malkajgiri, Hyderabad, Secunderabad, Telangana 500056.',
  coordinates: {
    lat: 17.4652951,
    lng: 78.5397148,
  },
  reportedRating: {
    value: 4.2,
    reviewCount: 5,
    verified: false, // Owner should verify live values against Google Business Profile before publishing
  },
  links: {
    googleProfile:
      'https://www.google.co.in/maps/place/Viveks+Interior+Designer/@17.4652951,78.5397148,17z/data=!4m17!1m10!3m9!1s0x3bcb9b169190dcd9:0x2c60363198f8a6c4!2sViveks+Interior+Designer!8m2!3d17.4652951!4d78.5397148!10e5!14m1!1BCgIgAQ!16s%2Fg%2F11nvlt9lly!3m5!1s0x3bcb9b169190dcd9:0x2c60363198f8a6c4!8m2!3d17.4652951!4d78.5397148!16s%2Fg%2F11nvlt9lly',
    mapsSearch:
      'https://www.google.com/maps/search/?api=1&query=Viveks+Interior+Designer+Safilguda+Malkajgiri+Hyderabad+500056',
    mapsDirections:
      'https://www.google.com/maps/dir/?api=1&destination=Viveks+Interior+Designer+Safilguda+Malkajgiri+Hyderabad+500056',
    googleReviews:
      'https://www.google.co.in/maps/place/Viveks+Interior+Designer/@17.4652951,78.5397148,17z/data=!4m17!1m10!3m9!1s0x3bcb9b169190dcd9:0x2c60363198f8a6c4!2sViveks+Interior+Designer!8m2!3d17.4652951!4d78.5397148!10e5!14m1!1BCgIgAQ!16s%2Fg%2F11nvlt9lly!3m5!1s0x3bcb9b169190dcd9:0x2c60363198f8a6c4!8m2!3d17.4652951!4d78.5397148!16s%2Fg%2F11nvlt9lly',
    leaveReview:
      'https://www.google.co.in/maps/place/Viveks+Interior+Designer/@17.4652951,78.5397148,17z/data=!4m17!1m10!3m9!1s0x3bcb9b169190dcd9:0x2c60363198f8a6c4!2sViveks+Interior+Designer!8m2!3d17.4652951!4d78.5397148!10e5!14m1!1BCgIgAQ!16s%2Fg%2F11nvlt9lly!3m5!1s0x3bcb9b169190dcd9:0x2c60363198f8a6c4!8m2!3d17.4652951!4d78.5397148!16s%2Fg%2F11nvlt9lly',
  },
  // Populate only with genuinely verified, owner-approved Google Business Profile reviews.
  verifiedReviews: [] as Array<{
    id: string;
    author: string;
    rating: number;
    text: string;
    dateLabel: string;
  }>,
  socialLinks: [] as Array<{ label: string; url: string }>,
};

export const IMAGES = {
  heroLiving: '/src/assets/images/hero_luxury_living_room_1797945103076.jpg',
  beforeRoom: '/src/assets/images/before_unfinished_room_1797945105162.jpg',
  afterRoom: '/src/assets/images/after_luxury_living_room_1797945106772.jpg',
  modularKitchen: '/src/assets/images/service_modular_kitchen_1797945102290.jpg',
  masterBedroom: '/src/assets/images/service_master_bedroom_1797945104290.jpg',
  diningOffice: '/src/assets/images/service_dining_office_1797945107501.jpg',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_CONFIG.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WHATSAPP_MESSAGE =
  'Hello Viveks Interior Designer, I would like to discuss an interior design project. Please provide more information.';

export const PHONE_LINK = `tel:${BUSINESS_CONFIG.phoneRaw}`;

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  image?: string;
  architecturalMotif: 'living' | 'kitchen' | 'bedroom' | 'ceiling' | 'tv' | 'wardrobe' | 'office' | 'home';
  whatsappPrompt: string;
  proposed: boolean;
}

export const PROPOSED_SERVICES: ServiceItem[] = [
  {
    id: 'living-room',
    index: '01',
    title: 'Living Room Interiors',
    description:
      'Elegant living spaces with contemporary layouts, stylish furniture, warm lighting and sophisticated finishes.',
    image: IMAGES.heroLiving,
    architecturalMotif: 'living',
    whatsappPrompt:
      'Hello Viveks Interior Designer, I would like to discuss Living Room Interior design possibilities for my home.',
    proposed: true,
  },
  {
    id: 'modular-kitchen',
    index: '02',
    title: 'Modular Kitchen Designs',
    description:
      'Functional kitchen concepts featuring smart storage, modern cabinets and premium countertop finishes.',
    image: IMAGES.modularKitchen,
    architecturalMotif: 'kitchen',
    whatsappPrompt:
      'Hello Viveks Interior Designer, I would like to enquire about Modular Kitchen design options and layouts.',
    proposed: true,
  },
  {
    id: 'bedroom-interiors',
    index: '03',
    title: 'Bedroom Interiors',
    description:
      'Comfortable, personalised bedroom concepts with elegant wardrobes, lighting and feature walls.',
    image: IMAGES.masterBedroom,
    architecturalMotif: 'bedroom',
    whatsappPrompt:
      'Hello Viveks Interior Designer, I would like to discuss Bedroom Interior design ideas for my project.',
    proposed: true,
  },
  {
    id: 'false-ceiling',
    index: '04',
    title: 'False Ceiling and Lighting',
    description:
      'Contemporary ceiling concepts with layered ambient lighting and decorative illumination.',
    image: IMAGES.afterRoom,
    architecturalMotif: 'ceiling',
    whatsappPrompt:
      'Hello Viveks Interior Designer, I am interested in False Ceiling and layered lighting design concepts.',
    proposed: true,
  },
  {
    id: 'tv-units',
    index: '05',
    title: 'TV Units and Wall Panelling',
    description:
      'Stylish entertainment units, decorative wall treatments and integrated storage concepts.',
    architecturalMotif: 'tv',
    whatsappPrompt:
      'Hello Viveks Interior Designer, I would like to enquire about TV Units and decorative Wall Panelling options.',
    proposed: true,
  },
  {
    id: 'wardrobes',
    index: '06',
    title: 'Wardrobes and Storage',
    description:
      'Space-efficient wardrobe designs and customised storage possibilities.',
    architecturalMotif: 'wardrobe',
    whatsappPrompt:
      'Hello Viveks Interior Designer, I would like to discuss custom Wardrobe and Storage design possibilities.',
    proposed: true,
  },
  {
    id: 'commercial-office',
    index: '07',
    title: 'Commercial and Office Interiors',
    description:
      'Professional workspace concepts balancing functionality, productivity and visual appeal.',
    image: IMAGES.diningOffice,
    architecturalMotif: 'office',
    whatsappPrompt:
      'Hello Viveks Interior Designer, I would like to discuss Commercial or Office Interior design concepts.',
    proposed: true,
  },
  {
    id: 'complete-home',
    index: '08',
    title: 'Complete Home Interiors',
    description:
      'Coordinated interior concepts covering multiple rooms and spaces.',
    architecturalMotif: 'home',
    whatsappPrompt:
      'Hello Viveks Interior Designer, I would like to discuss a Complete Home Interior design project.',
    proposed: true,
  },
];

export type PortfolioCategory =
  | 'All Designs'
  | 'Living Rooms'
  | 'Kitchens'
  | 'Bedrooms'
  | 'Commercial Spaces'
  | 'Luxury Interiors';

export interface InspirationItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All Designs'>;
  subtitle: string;
  image: string;
  aspect: 'wide' | 'tall' | 'square';
  isConcept: boolean;
  materialNotes: string;
}

export const DESIGN_INSPIRATIONS: InspirationItem[] = [
  {
    id: 'insp-1',
    title: 'Fluted Walnut Lounge Concept',
    category: 'Living Rooms',
    subtitle: 'Conceptual Visualisation · Warm Ivory & Champagne Brass',
    image: IMAGES.heroLiving,
    aspect: 'wide',
    isConcept: true,
    materialNotes: 'Veined white marble flooring, vertical fluted walnut wall panelling, boucle curved seating, recessed cove lighting.',
  },
  {
    id: 'insp-2',
    title: 'Charcoal & Calacatta Kitchen Study',
    category: 'Kitchens',
    subtitle: 'Conceptual Visualisation · Matte Finish & Warm Timber',
    image: IMAGES.modularKitchen,
    aspect: 'square',
    isConcept: true,
    materialNotes: 'Matte charcoal cabinetry paired with natural walnut uppers, honed white marble backsplash, brushed champagne hardware.',
  },
  {
    id: 'insp-3',
    title: 'Serene Fluted Suite Concept',
    category: 'Bedrooms',
    subtitle: 'Conceptual Visualisation · Soft Beige & Ambient Glow',
    image: IMAGES.masterBedroom,
    aspect: 'tall',
    isConcept: true,
    materialNotes: 'Full-height timber slat headboard wall, warm indirect ceiling coves, tinted glass wardrobe enclosure.',
  },
  {
    id: 'insp-4',
    title: 'Contemporary Living & Cove Ceiling',
    category: 'Luxury Interiors',
    subtitle: 'Conceptual Visualisation · Layered Architectural Lighting',
    image: IMAGES.afterRoom,
    aspect: 'wide',
    isConcept: true,
    materialNotes: 'Multi-tier false ceiling with champagne LED strips, statement sputnik chandelier, integrated entertainment wall.',
  },
  {
    id: 'insp-5',
    title: 'Marble Dining & Backlit Display',
    category: 'Commercial Spaces',
    subtitle: 'Conceptual Visualisation · Client Lounge & Dining Suite',
    image: IMAGES.diningOffice,
    aspect: 'square',
    isConcept: true,
    materialNotes: 'Veined marble dining table on sculpted walnut pedestals, backlit fluted glass crockery showcase, herringbone oak.',
  },
];

export interface MaterialSample {
  id: string;
  name: string;
  category: string;
  finish: string;
  note: string;
  swatchStyle: string;
  accentColor: string;
}

export const MATERIAL_SAMPLES: MaterialSample[] = [
  {
    id: 'natural-wood',
    name: 'Natural Wood',
    category: 'Timber Veneers',
    finish: 'Quarter-Cut Oak & Fluted Walnut',
    note: 'Adds architectural warmth to wall panelling, wardrobes and bespoke cabinetry.',
    swatchStyle: 'wood',
    accentColor: '#624936',
  },
  {
    id: 'marble',
    name: 'Marble',
    category: 'Natural Stone',
    finish: 'Honed Calacatta & Warm Beige Veining',
    note: 'Refined stone surfaces suited for expansive flooring, islands and coffee tables.',
    swatchStyle: 'marble',
    accentColor: '#EAE4DA',
  },
  {
    id: 'granite',
    name: 'Granite',
    category: 'Durable Surfaces',
    finish: 'Flamed Charcoal & Fine Mineral Grain',
    note: 'Resilient stone option ideal for heavy-use kitchen counters and thresholds.',
    swatchStyle: 'granite',
    accentColor: '#2A2927',
  },
  {
    id: 'laminates',
    name: 'Laminates',
    category: 'Cabinetry Finishes',
    finish: 'Ultra-Matte Soft-Touch Charcoal & Taupe',
    note: 'Versatile, easy-care surface finishes for modular kitchens and wardrobes.',
    swatchStyle: 'laminate',
    accentColor: '#3B3530',
  },
  {
    id: 'decorative-glass',
    name: 'Decorative Glass',
    category: 'Architectural Glazing',
    finish: 'Fluted Ribbed & Smoked Bronze Glass',
    note: 'Creates light diffusion and depth inside wardrobe shutters and display cabinets.',
    swatchStyle: 'glass',
    accentColor: '#8B7B6B',
  },
  {
    id: 'metal-finishes',
    name: 'Metal Finishes',
    category: 'Hardware & Inlays',
    finish: 'Brushed Champagne Gold & Aged Brass',
    note: 'Delicate metallic trims for ceiling inlays, lighting fixtures and cabinet handles.',
    swatchStyle: 'metal',
    accentColor: '#C6A477',
  },
  {
    id: 'fabrics',
    name: 'Fabrics',
    category: 'Upholstery & Drapes',
    finish: 'Warm Ivory Boucle & Raw Linen',
    note: 'Tactile weaves designed for sofas, headboards and floor-to-ceiling sheer curtains.',
    swatchStyle: 'fabric',
    accentColor: '#D8CBB8',
  },
  {
    id: 'wall-textures',
    name: 'Wall Textures',
    category: 'Plasters & Paints',
    finish: 'Mineral Limewash & Subtle Suede Finish',
    note: 'Hand-applied tonal finishes that catch natural sunlight across feature walls.',
    swatchStyle: 'plaster',
    accentColor: '#B8A894',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Consultation',
    description:
      'Understand your ideas, lifestyle preferences, functional requirements and estimated budget.',
  },
  {
    number: '02',
    title: 'Space Planning',
    description:
      'Explore practical room layouts, circulation flow, storage zoning and design possibilities.',
  },
  {
    number: '03',
    title: 'Design Visualisation',
    description:
      'Present conceptual moods, material combinations, lighting ideas and possible furniture arrangements.',
  },
  {
    number: '04',
    title: 'Design Execution',
    description:
      'Develop an agreed implementation plan, subject to the actual services confirmed with you.',
  },
  {
    number: '05',
    title: 'Final Reveal',
    description:
      'Walk through the finished design concept, lighting harmony and curated interior details.',
  },
];

export const ROOM_MATERIAL_PALETTES = {
  oak: {
    id: 'oak',
    name: 'Natural Oak',
    swatch: '#B9926A',
    woodColor: '#B9926A',
    wallColor: '#EFE9DE',
    floorColor: '#E5DDD0',
    sofaColor: '#F2ECE1',
    accentColor: '#C6A477',
    cabinetColor: '#9E7852',
  },
  walnut: {
    id: 'walnut',
    name: 'Walnut Wood',
    swatch: '#624936',
    woodColor: '#5B402E',
    wallColor: '#EAE3D8',
    floorColor: '#F0ECE4',
    sofaColor: '#F4EFE6',
    accentColor: '#C6A477',
    cabinetColor: '#4A3324',
  },
  marble: {
    id: 'marble',
    name: 'White Marble',
    swatch: '#EDEAE4',
    woodColor: '#7C6552',
    wallColor: '#F6F4EF',
    floorColor: '#F2EFEA',
    sofaColor: '#E6DDD0',
    accentColor: '#C9A875',
    cabinetColor: '#C8BFB2',
  },
  beige: {
    id: 'beige',
    name: 'Warm Beige',
    swatch: '#D8CBB8',
    woodColor: '#9A846D',
    wallColor: '#E2D6C5',
    floorColor: '#D6C9B6',
    sofaColor: '#F5EFE4',
    accentColor: '#B59262',
    cabinetColor: '#A8947D',
  },
  charcoal: {
    id: 'charcoal',
    name: 'Matte Charcoal',
    swatch: '#262422',
    woodColor: '#4D3B2D',
    wallColor: '#363330',
    floorColor: '#433F3B',
    sofaColor: '#DDD2C2',
    accentColor: '#C6A477',
    cabinetColor: '#23211F',
  },
} as const;

export type RoomMaterialKey = keyof typeof ROOM_MATERIAL_PALETTES;
