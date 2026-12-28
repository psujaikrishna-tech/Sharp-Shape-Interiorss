export interface BusinessInfo {
  name: string;
  category: string;
  rating: string;
  reviewCount: number;
  address: string;
  shortLocation: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappBase: string;
  hours: string;
  mapsUrl: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  icon: 'home' | 'kitchen' | 'living' | 'office';
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  badge?: string;
  quote: string;
}

export const BUSINESS: BusinessInfo = {
  name: 'Sharp & Shape Interiors',
  category: 'Interior Designer in Chennai, Tamil Nadu',
  rating: '4.5',
  reviewCount: 31,
  address:
    'Apt T1, 3rd Floor, Land Marvel, Chandini, 29/16, Mahatma Gandhi Rd, Shastri Nagar, Adyar, Chennai, Tamil Nadu 600020',
  shortLocation: 'Adyar, Chennai',
  phoneDisplay: '073388 89005',
  phoneHref: 'tel:+917338889005',
  whatsappBase: 'https://wa.me/917338889005',
  hours: 'Open 24 hours',
  mapsUrl: 'https://share.google/lgfaG0ApeFBINPaPJ',
};

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Full-Home Turnkey Interiors',
    description: '2BHK, 3BHK & Independent Villas',
    icon: 'home',
  },
  {
    number: '02',
    title: 'Modular Kitchens & Wardrobes',
    description: 'Precision space optimization & premium finishes',
    icon: 'kitchen',
  },
  {
    number: '03',
    title: 'Living Room & Custom TV Units',
    description: 'Lighting integration & bespoke woodwork',
    icon: 'living',
  },
  {
    number: '04',
    title: 'Commercial & Office Spaces',
    description: 'Functional, brand-aligned workspaces',
    icon: 'office',
  },
];

export const GOOGLE_REVIEWS: ReviewItem[] = [
  {
    id: 'thirumalai-v',
    author: 'Thirumalai V',
    rating: 5,
    badge: 'Local Guide',
    quote:
      'We got the interior work on our 3 BHK flat in AVM ASTA done by Sharp & Shape. Vishnu with whom we were dealing gave regular personal attention to ensure the project was well within control both from Cost as well as Time angle. The Quote was economical and there was no hidden cost when the project ended. Sharp & Shape ensured that all the available space was efficiently used up and the material used were as per specification and of high quality. I would highly recommend Sharp & Shape for any of your Home interior décor requirements. Please contact Vishnu in Sharp & Shape',
  },
  {
    id: 'nagesh-krishnamurthy',
    author: 'Nagesh Krishnamurthy',
    rating: 5,
    quote:
      'Hello my name is Nagesh. I purchased my apartment in J102 Casa grand zenith. We did interiors with Mr. Vishnu from Sharp&Shape interiors. We liked Mr Vishnu’s approach and we went with his word. The work has come out excellent. The quality is great. I would recommend Sharp&Shape to my friends. Thank you',
  },
  {
    id: 'madhan-gopal',
    author: 'Madhan Gopal',
    rating: 5,
    quote:
      "Hello, I'm Madhan Gopal. I purchased a 3BHK flat in the DAC Agaram Apartment. Mr. Vishnu (Sharp & Shape) approached for interior work. When I met him for the first time, he brought his sample material for his work...",
  },
];

export const PROPERTY_TYPES = ['2BHK', '3BHK', 'Villa', 'Commercial'] as const;

export function buildWhatsAppUrl(message?: string): string {
  if (!message) {
    return BUSINESS.whatsappBase;
  }
  return `${BUSINESS.whatsappBase}?text=${encodeURIComponent(message)}`;
}
