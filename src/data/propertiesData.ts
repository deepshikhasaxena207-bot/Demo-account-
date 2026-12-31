export type TransactionType = 'Buy' | 'Rent';

export type PropertyType =
  | 'Luxury Villa'
  | 'Apartment'
  | 'Independent House'
  | 'Commercial Office'
  | 'Commercial Shop'
  | 'Residential Plot'
  | 'Agricultural Land';

export type PropertyCategoryKey =
  | 'all'
  | 'buy'
  | 'rent'
  | 'luxury'
  | 'commercial'
  | 'plots';

export interface PropertyListing {
  id: string;
  title: string;
  location: string;
  shortLocation: string;
  priceDisplay: string;
  priceNumeric: number;
  transaction: TransactionType;
  type: PropertyType;
  category: Exclude<PropertyCategoryKey, 'all'>;
  isLuxury?: boolean;
  bedrooms: number | null;
  bathrooms: number | null;
  areaDisplay: string;
  areaSqFt: number;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  nearbyFacilities: string[];
  images: string[];
  imagePosition?: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface PropertyCategoryCard {
  key: Exclude<PropertyCategoryKey, 'all'>;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  countLabel: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  highlights: string[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  city: string;
  quote: string;
  enquiryType: string;
}

export const BRAND_NAME = 'Aurelia Estates';
export const PHONE_NUMBER_RAW = '9045967475';
export const PHONE_DISPLAY = '+91 90459 67475';
export const TEL_HREF = 'tel:+919045967475';
export const WHATSAPP_BASE = 'https://wa.me/919045967475';
export const DEFAULT_WHATSAPP_TEXT =
  'Hello, I am interested in your property listings. Please share more details.';
export const DEFAULT_WHATSAPP_HREF = `${WHATSAPP_BASE}?text=${encodeURIComponent(DEFAULT_WHATSAPP_TEXT)}`;

// Illustrative placeholder office coordinates until business address is finalized
export const OFFICE_LOCATION = {
  label: 'Aurelia Estates Advisory Desk (Placeholder Location)',
  addressLine1: 'Central Business District, Sector 18',
  addressLine2: 'Noida, Uttar Pradesh 201301 (Demo Location)',
  coordinates: { lat: 28.5706, lng: 77.3261 },
  hours: 'Monday – Sunday, 9:30 AM – 7:30 PM',
};

export function buildWhatsAppLink(message: string): string {
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
}

export const HERO_IMAGE = './src/assets/images/hero_luxury_villa_1798709534572.jpg';

const IMG_VILLA = './src/assets/images/hero_luxury_villa_1798709534572.jpg';
const IMG_APARTMENT = './src/assets/images/prop_modern_apartment_1798709534437.jpg';
const IMG_HOUSE = './src/assets/images/prop_independent_house_1798709535617.jpg';
const IMG_OFFICE = './src/assets/images/prop_commercial_office_1798709535527.jpg';
const IMG_SHOP = './src/assets/images/prop_retail_shop_1798709537048.jpg';
const IMG_PLOT = './src/assets/images/prop_residential_plot_1798709537115.jpg';

export const DEMO_PROPERTIES: PropertyListing[] = [
  {
    id: 'prop-01',
    title: 'The Solitaire Courtyard Villa',
    location: 'Greenridge Enclave, Sector 44, Noida',
    shortLocation: 'Sector 44, Noida',
    priceDisplay: '₹4.85 Cr',
    priceNumeric: 48500000,
    transaction: 'Buy',
    type: 'Luxury Villa',
    category: 'luxury',
    isLuxury: true,
    bedrooms: 5,
    bathrooms: 6,
    areaDisplay: '5,200 sq ft',
    areaSqFt: 5200,
    shortDescription:
      'Architectural limestone villa featuring a private reflecting pool, double-height glass living room, and landscaped garden court.',
    fullDescription:
      'An illustrative demonstration listing showcasing a contemporary five-bedroom residence designed for natural daylight and privacy. Floor-to-ceiling glazing connects the double-height living salon to a landscaped lawn and lap pool. Includes a formal dining suite, private study, staff quarters, and covered parking for three vehicles.',
    features: [
      'Private reflecting pool & deck',
      'Double-height living room with garden view',
      'Italian travertine & timber flooring',
      'Private home office & terrace lounge',
      'Three-car covered driveway',
      'Gated perimeter with video entry',
    ],
    nearbyFacilities: [
      'International school — 1.2 km',
      'Multi-specialty hospital — 2.4 km',
      'City expressway access — 1.8 km',
      'Metro station — 2.1 km',
    ],
    images: [IMG_VILLA, IMG_HOUSE, IMG_APARTMENT],
    imagePosition: 'object-center',
    coordinates: { lat: 28.5542, lng: 77.3389 },
  },
  {
    id: 'prop-02',
    title: 'Skyline Residence 4BHK Apartment',
    location: 'Crown Towers, Sector 128, Expressway Corridor',
    shortLocation: 'Sector 128, Noida',
    priceDisplay: '₹2.65 Cr',
    priceNumeric: 26500000,
    transaction: 'Buy',
    type: 'Apartment',
    category: 'buy',
    isLuxury: true,
    bedrooms: 4,
    bathrooms: 4,
    areaDisplay: '3,150 sq ft',
    areaSqFt: 3150,
    shortDescription:
      'Corner high-rise residence with panoramic city views, expansive wrap-around balcony, and brushed brass interior finishes.',
    fullDescription:
      'An illustrative high-rise four-bedroom apartment positioned for sweeping skyline vistas and cross ventilation. Features a spacious living and dining lounge, modular kitchen with utility balcony, dedicated family room, and two basement parking bays within a serviced residential tower.',
    features: [
      'Panoramic skyline corner glazing',
      'Wrap-around sunlit balcony',
      'Modular kitchen with utility deck',
      'Two reserved basement parking bays',
      'Clubhouse, pool & fitness center',
      '24-hour power backup & concierge lobby',
    ],
    nearbyFacilities: [
      'Golf course & green belt — 0.8 km',
      'Business park corridor — 1.5 km',
      'Fine dining & retail plaza — 2.0 km',
      'Medical clinic — 1.4 km',
    ],
    images: [IMG_APARTMENT, IMG_VILLA, IMG_OFFICE],
    imagePosition: 'object-center',
    coordinates: { lat: 28.5269, lng: 77.3592 },
  },
  {
    id: 'prop-03',
    title: 'Oakwood Independent Family House',
    location: 'Maple Avenue, Sector 50, Noida',
    shortLocation: 'Sector 50, Noida',
    priceDisplay: '₹3.10 Cr',
    priceNumeric: 31000000,
    transaction: 'Buy',
    type: 'Independent House',
    category: 'buy',
    isLuxury: false,
    bedrooms: 4,
    bathrooms: 4,
    areaDisplay: '3,600 sq ft',
    areaSqFt: 3600,
    shortDescription:
      'Newly built two-storey independent home with private stone driveway, cantilevered balcony, and tranquil lawn garden.',
    fullDescription:
      'An illustrative freehold independent residence suited for multi-generational family living. Thoughtful planning separates entertaining spaces on the ground level from serene bedroom suites upstairs, complemented by a warm timber facade, landscaped setback lawn, and quiet residential street frontage.',
    features: [
      'Freehold independent corner plot home',
      'Private landscaped front lawn',
      'Cantilevered glass-rail balcony',
      'Spacious stone-paved driveway',
      'Solar water heating & rainwater harvesting',
      'Separate utility & store rooms',
    ],
    nearbyFacilities: [
      'Neighborhood park — 0.3 km',
      'Daily grocery & market — 0.7 km',
      'Public & private schools — 1.0 km',
      'Metro corridor — 1.6 km',
    ],
    images: [IMG_HOUSE, IMG_VILLA, IMG_PLOT],
    imagePosition: 'object-center',
    coordinates: { lat: 28.5724, lng: 77.3621 },
  },
  {
    id: 'prop-04',
    title: 'Apex Tower Grade-A Office Suite',
    location: 'Commercial Plaza, Sector 62, Noida',
    shortLocation: 'Sector 62, Noida',
    priceDisplay: '₹1.95 Cr',
    priceNumeric: 19500000,
    transaction: 'Buy',
    type: 'Commercial Office',
    category: 'commercial',
    bedrooms: null,
    bathrooms: 2,
    areaDisplay: '2,250 sq ft',
    areaSqFt: 2250,
    shortDescription:
      'Glass-curtain corporate office floor ideal for consulting firms, IT teams, or executive headquarters with dedicated reception.',
    fullDescription:
      'An illustrative Grade-A commercial office space in a prime institutional business district. Delivered in a warm-shell configuration with provisions for a reception foyer, two glass conference rooms, open workstation bays, executive cabins, and central climate control.',
    features: [
      'Reflective blue-glass curtain wall facade',
      'High-speed passenger & service elevators',
      'Central air-conditioning provision',
      'Dedicated visitor drop-off plaza',
      'Multi-level visitor & tenant parking',
      'Full DG backup & fire safety systems',
    ],
    nearbyFacilities: [
      'Expressway interchange — 0.9 km',
      'Metro station — 0.6 km',
      'Business hotels & cafes — 0.4 km',
      'Banking hub — 0.3 km',
    ],
    images: [IMG_OFFICE, IMG_SHOP, IMG_APARTMENT],
    imagePosition: 'object-center',
    coordinates: { lat: 28.6279, lng: 77.3649 },
  },
  {
    id: 'prop-05',
    title: 'Promenade Double-Height Retail Shop',
    location: 'High Street Galleria, Sector 18, Noida',
    shortLocation: 'Sector 18, Noida',
    priceDisplay: '₹85,000 / mo',
    priceNumeric: 85000,
    transaction: 'Rent',
    type: 'Commercial Shop',
    category: 'commercial',
    bedrooms: null,
    bathrooms: 1,
    areaDisplay: '980 sq ft',
    areaSqFt: 980,
    shortDescription:
      'Ground-floor corner showroom facing a wide pedestrian promenade with dramatic glass frontage and mezzanine potential.',
    fullDescription:
      'An illustrative high-visibility retail showroom designed for fashion boutiques, jewelry galleries, cafes, or flagship service studios. Features double-height floor-to-ceiling display glass, brass-trimmed architectural framing, heavy footfall promenade access, and convenient rear service entry.',
    features: [
      'Double-height frameless glass storefront',
      'High-footfall pedestrian walkway',
      'Mezzanine floor height clearance',
      'Signage visibility from main avenue',
      'Three-phase commercial power supply',
      'Customer parking bay nearby',
    ],
    nearbyFacilities: [
      'Metro interchange — 0.5 km',
      'Flagship shopping mall — 0.4 km',
      'Public parking structure — 0.2 km',
      'Corporate offices — 0.8 km',
    ],
    images: [IMG_SHOP, IMG_OFFICE],
    imagePosition: 'object-center',
    coordinates: { lat: 28.5701, lng: 77.3228 },
  },
  {
    id: 'prop-06',
    title: 'Cedar Greens Residential Corner Plot',
    location: 'Parkview Estate, Sector 150, Noida',
    shortLocation: 'Sector 150, Noida',
    priceDisplay: '₹1.48 Cr',
    priceNumeric: 14800000,
    transaction: 'Buy',
    type: 'Residential Plot',
    category: 'plots',
    bedrooms: null,
    bathrooms: null,
    areaDisplay: '300 sq yd',
    areaSqFt: 2700,
    shortDescription:
      'Level rectangular plot inside a low-density gated boulevard community surrounded by mature greenery and wide paved roads.',
    fullDescription:
      'An illustrative freehold residential land parcel within a planned low-density enclave. Ready for custom home construction with wide tree-lined internal roads, underground utility conduits, perimeter fencing, and generous community green parks.',
    features: [
      '300 sq yd rectangular corner parcel',
      '18-meter wide paved approach road',
      'Underground water, power & drainage',
      'Gated community perimeter security',
      'Park-facing orientation',
      'Clear road setback geometry',
    ],
    nearbyFacilities: [
      'Central community park — 0.1 km',
      'Regional expressway — 2.2 km',
      'Proposed sports complex — 1.5 km',
      'Schools & retail — 3.0 km',
    ],
    images: [IMG_PLOT, IMG_HOUSE, IMG_VILLA],
    imagePosition: 'object-center',
    coordinates: { lat: 28.4314, lng: 77.4841 },
  },
  {
    id: 'prop-07',
    title: 'Executive 3BHK Rental Residence',
    location: 'Harbor Heights, Sector 75, Noida',
    shortLocation: 'Sector 75, Noida',
    priceDisplay: '₹48,000 / mo',
    priceNumeric: 48000,
    transaction: 'Rent',
    type: 'Apartment',
    category: 'rent',
    bedrooms: 3,
    bathrooms: 3,
    areaDisplay: '1,920 sq ft',
    areaSqFt: 1920,
    shortDescription:
      'Move-in ready semi-furnished apartment with sunlit living area, modular wardrobes, and easy metro connectivity.',
    fullDescription:
      'An illustrative rental flat tailored for families and relocating executives seeking a refined, low-maintenance home. Includes fitted kitchen cabinetry, built-in wardrobes, split air-conditioning units, covered parking, and landscaped podium walkways.',
    features: [
      'Semi-furnished with modular wardrobes',
      'Two sunlit balconies with open views',
      'Air conditioning in living & bedrooms',
      'Covered stilt parking space',
      'Swimming pool & jogging track',
      'Gated security & intercom access',
    ],
    nearbyFacilities: [
      'Metro station — 0.8 km',
      'Supermarket & pharmacy — 0.3 km',
      'Daycare & primary school — 0.9 km',
      'Multispecialty clinic — 1.8 km',
    ],
    images: [IMG_APARTMENT, IMG_HOUSE],
    imagePosition: 'object-right',
    coordinates: { lat: 28.5739, lng: 77.3812 },
  },
  {
    id: 'prop-08',
    title: 'Meadow Crest Agricultural Land Parcel',
    location: 'Yamuna Greens Belt, Greater Noida East',
    shortLocation: 'Greater Noida East',
    priceDisplay: '₹92 Lac',
    priceNumeric: 9200000,
    transaction: 'Buy',
    type: 'Agricultural Land',
    category: 'plots',
    bedrooms: null,
    bathrooms: null,
    areaDisplay: '1.5 Acres',
    areaSqFt: 65340,
    shortDescription:
      'Fertile level agricultural tract with motorable link-road access, ideal for farmhouse retreats, orchards, or long-term land holding.',
    fullDescription:
      'An illustrative agricultural land offering situated along a serene green belt outside the dense urban core. Features level topsoil suitable for orchard cultivation or weekend retreat planning, accessible via an all-weather link road with nearby electrical feeder availability.',
    features: [
      'Contiguous 1.5-acre level parcel',
      'Direct motorable link-road frontage',
      'Groundwater borewell feasibility',
      'Natural tree-lined perimeter',
      'Suitable for organic farming or retreat',
      'Peaceful low-density surroundings',
    ],
    nearbyFacilities: [
      'State highway connector — 3.4 km',
      'Local grain & produce market — 4.5 km',
      'Fuel station & highway amenities — 3.8 km',
      'Upcoming logistics hub — 7.2 km',
    ],
    images: [IMG_PLOT, IMG_HOUSE],
    imagePosition: 'object-left',
    coordinates: { lat: 28.4581, lng: 77.5295 },
  },
  {
    id: 'prop-09',
    title: 'Belvedere Boutique Corporate Floor',
    location: 'Financial Square, Sector 142, Noida',
    shortLocation: 'Sector 142, Noida',
    priceDisplay: '₹1.35 Lac / mo',
    priceNumeric: 135000,
    transaction: 'Rent',
    type: 'Commercial Office',
    category: 'rent',
    bedrooms: null,
    bathrooms: 3,
    areaDisplay: '2,800 sq ft',
    areaSqFt: 2800,
    shortDescription:
      'Fitted plug-and-play commercial office ready for 28–35 team members with private boardroom and pantry zone.',
    fullDescription:
      'An illustrative turnkey commercial lease suited for growing agencies, financial advisors, or regional satellite offices. Features a glass-walled 10-seat boardroom, two executive cabins, 26 ergonomic workstation bays, reception lobby, and wet pantry.',
    features: [
      'Turnkey 28–35 seat office layout',
      'Glass-enclosed 10-seat boardroom',
      'Two director cabins & reception desk',
      'Dedicated server & dry pantry room',
      'Direct metro corridor accessibility',
      'Three reserved parking slots',
    ],
    nearbyFacilities: [
      'Expressway metro station — 0.5 km',
      'Corporate food court — 0.2 km',
      'ATM & bank branches — 0.3 km',
      'Business hotel — 1.2 km',
    ],
    images: [IMG_OFFICE, IMG_APARTMENT],
    imagePosition: 'object-top',
    coordinates: { lat: 28.4979, lng: 77.4112 },
  },
  {
    id: 'prop-10',
    title: 'Kensington Garden Duplex Villa',
    location: 'Royal Meadows, Sector 93B, Noida',
    shortLocation: 'Sector 93B, Noida',
    priceDisplay: '₹1.65 Lac / mo',
    priceNumeric: 165000,
    transaction: 'Rent',
    type: 'Luxury Villa',
    category: 'luxury',
    isLuxury: true,
    bedrooms: 4,
    bathrooms: 5,
    areaDisplay: '4,100 sq ft',
    areaSqFt: 4100,
    shortDescription:
      'Expansive furnished duplex villa for lease featuring a serene backyard garden, double-height dining room, and private terrace.',
    fullDescription:
      'An illustrative luxury rental villa offering executive privacy inside a manicured gated estate. Generous living rooms open directly onto a shaded stone patio and lawn, paired with a contemporary kitchen, family lounge upstairs, and dedicated servant accommodation.',
    features: [
      'Private garden & patio deck',
      'Furnished luxury living & dining salon',
      'En-suite dressing rooms in all bedrooms',
      'Dedicated home entertainment lounge',
      'Private covered garage for two cars',
      'Full-time estate security & maintenance',
    ],
    nearbyFacilities: [
      'Expressway entry — 0.9 km',
      'International school — 1.9 km',
      'Super-specialty hospital — 3.1 km',
      'Shopping promenade — 2.2 km',
    ],
    images: [IMG_VILLA, IMG_APARTMENT, IMG_HOUSE],
    imagePosition: 'object-center',
    coordinates: { lat: 28.5161, lng: 77.3834 },
  },
];

export const PROPERTY_CATEGORIES: PropertyCategoryCard[] = [
  {
    key: 'buy',
    title: 'Buy Property',
    subtitle: 'Independent houses, family flats, and freehold residences.',
    image: IMG_HOUSE,
    imageAlt: 'Contemporary independent residential house for purchase',
    countLabel: 'Residential Sale',
  },
  {
    key: 'rent',
    title: 'Rent Property',
    subtitle: 'Move-in ready homes, furnished villas, and leased offices.',
    image: IMG_APARTMENT,
    imageAlt: 'Modern furnished high-rise apartment interior for rent',
    countLabel: 'Lease Options',
  },
  {
    key: 'luxury',
    title: 'Luxury Homes',
    subtitle: 'Private pool villas and skyline residences curated for comfort.',
    image: IMG_VILLA,
    imageAlt: 'Luxury twilight architectural villa with reflecting pool',
    countLabel: 'Signature Collection',
  },
  {
    key: 'commercial',
    title: 'Commercial Properties',
    subtitle: 'High-street retail shops, showrooms, and Grade-A offices.',
    image: IMG_SHOP,
    imageAlt: 'Boutique double-height retail showroom storefront',
    countLabel: 'Shops & Offices',
  },
  {
    key: 'plots',
    title: 'Residential Plots',
    subtitle: 'Gated community land parcels and agricultural acreage.',
    image: IMG_PLOT,
    imageAlt: 'Aerial view of tree-lined gated residential plotted community',
    countLabel: 'Plots & Land',
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    number: '01',
    title: 'Property Buying Assistance',
    description:
      'Structured shortlisting, neighborhood comparisons, and site-visit coordination to help buyers evaluate residential and investment options with clarity.',
    highlights: ['Requirement discovery', 'Site visit scheduling', 'Price benchmarking'],
  },
  {
    number: '02',
    title: 'Property Selling Assistance',
    description:
      'Practical positioning, buyer screening, and presentation guidance designed to connect property owners with serious, qualified prospects.',
    highlights: ['Listing positioning', 'Enquiry screening', 'Negotiation support'],
  },
  {
    number: '03',
    title: 'Property Rental Services',
    description:
      'End-to-end rental coordination for families, professionals, and landlords covering furnished homes, independent floors, and commercial leases.',
    highlights: ['Tenant matching', 'Move-in timelines', 'Lease discussion guidance'],
  },
  {
    number: '04',
    title: 'Commercial Property Deals',
    description:
      'Dedicated advisory for high-street retail shops, showroom spaces, and corporate offices aligned with visibility, access, and business needs.',
    highlights: ['Retail & office fit', 'Footfall & access review', 'Lease or purchase'],
  },
  {
    number: '05',
    title: 'Residential Property Deals',
    description:
      'Balanced support across apartments, luxury villas, independent houses, and residential plots tailored to family space and commute goals.',
    highlights: ['Flats & villas', 'Independent houses', 'Plotted enclaves'],
  },
  {
    number: '06',
    title: 'Property Consultation',
    description:
      'Straightforward one-on-one phone or WhatsApp consultations to help clarify budgets, localities, documentation checklists, and next steps.',
    highlights: ['Direct phone advisory', 'Locality comparisons', 'Document review aid'],
  },
];

export const DEMO_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    name: 'Sample Client A.',
    role: 'Homebuyer Demonstration Profile',
    city: 'Noida',
    quote:
      'Clear communication from our first WhatsApp enquiry through shortlisting apartments and arranging weekend site visits. Every listing detail was walked through transparently.',
    enquiryType: 'Residential Purchase',
  },
  {
    id: 'test-2',
    name: 'Sample Client B.',
    role: 'Commercial Tenant Demonstration Profile',
    city: 'NCR Corridor',
    quote:
      'We needed a ground-floor showroom with strong frontage and straightforward lease terms. The shortlist saved weeks of back-and-forth across neighborhoods.',
    enquiryType: 'Commercial Lease',
  },
  {
    id: 'test-3',
    name: 'Sample Client C.',
    role: 'Property Owner Demonstration Profile',
    city: 'Greater Noida',
    quote:
      'Direct phone updates made selling our residential plot simple and well-organized. Prospective buyers were screened before every scheduled visit.',
    enquiryType: 'Plot Sale Assistance',
  },
];
