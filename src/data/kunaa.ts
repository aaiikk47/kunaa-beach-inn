export interface KunaaRoom {
  id: 'double' | 'twin' | 'balcony';
  name: string;
  size: string;
  beds: string;
  nightly: number;
  otaNightly: number;
  note: string;
  image: string;
  alt: string;
}

export interface IslandSlip {
  title: string;
  detail: string;
  image: string;
  alt: string;
}

export interface VaavuExcursion {
  id: string;
  name: string;
  pricePerGuest: number;
  priceLabel: string;
  description: string;
}

export interface GuestLetter {
  id: string;
  author: string;
  origin: string;
  quote: string;
}

export interface KunaaFaq {
  question: string;
  answer: string;
}

export const KUNAA_INFO = {
  name: 'Kunaa Beach Inn',
  addressLine1: 'Hiyalee Gulshan, Banafsaa Magu',
  addressLine2: 'Fulidhoo 08090, Vaavu Atoll, Maldives',
  phonePrimary: '+960 780-0090',
  phoneSecondary: '+960 766-0241',
  whatsappDigits: '9607800090',
  email: 'kunaabeachinn70@gmail.com',
  instagram: 'https://www.instagram.com/kunaa_beach_inn',
  instagramHandle: '@kunaa_beach_inn',
  registration: 'Ministry of Tourism Reg. GH-1167 · 6 Rooms',
};

export const KUNAA_ROOMS: KunaaRoom[] = [
  {
    id: 'double',
    name: 'Deluxe Double Room',
    size: '11 m² · 1 large double bed',
    beds: 'Sleeps 2 adults + 1 child',
    nightly: 69,
    otaNightly: 80,
    note: 'Carved timber headboard, woven rattan pendant lamps, sliding barn ensuite door, safe, kettle, and daily breakfast included.',
    image: '/images/double-room-sliding-door-93dbac.jpg',
    alt: 'Deluxe Double Room at Kunaa Beach Inn with carved wood headboard and sliding barn bathroom door',
  },
  {
    id: 'twin',
    name: 'Deluxe Twin Room',
    size: '11 m² · 2 single beds',
    beds: 'Comfy beds rated 9.6 on Booking.com',
    nightly: 75,
    otaNightly: 87,
    note: 'Bright coastal room with twin beds, crisp linens, AC, hairdryer, electric kettle, and daily 3-option Kunaa Café breakfast.',
    image: '/images/deluxe-twin-room-beds-bee354.jpg',
    alt: 'Deluxe Twin Room with two single beds inside Kunaa Beach Inn Fulidhoo',
  },
  {
    id: 'balcony',
    name: 'Twin Room with Balcony',
    size: '11 m² · Private outdoor balcony',
    beds: '2 single beds + terrace seating',
    nightly: 75,
    otaNightly: 88,
    note: 'Private breezy terrace overlooking Fulidhoo palms, rattan pendant light, AC, modern rain-shower bath, and breakfast included.',
    image: '/images/balcony-room-pendant-light-c738f5.jpg',
    alt: 'Guest bedroom with woven pendant light and glass balcony door at Kunaa Beach Inn',
  },
];

export const ISLAND_SLIPS: IslandSlip[] = [
  {
    title: 'Wild stingrays at the shoreline',
    detail: 'Fifty metres from our door, wild stingrays and nurse sharks glide straight into Fulidhoo’s clear turquoise shallows. Bayezid walks guests down to the jetty for unforgettable encounters.',
    image: '/images/fulidhoo-lagoon-stingrays-aerial-594c09.jpg',
    alt: 'Four wild stingrays gliding in clear shallow turquoise water along Fulidhoo shoreline',
  },
  {
    title: 'Free snorkel gear and fishing',
    detail: 'Borrow snorkeling masks, fins, fishing rods, and beach umbrellas free throughout your stay. Join a 1-hour island line-fishing lesson and Kunaa Café will grill your catch for dinner.',
    image: '/images/fulidhoo-turquoise-beach-be7a77.jpg',
    alt: 'Fulidhoo white-sand Bikini Beach and turquoise lagoon one minute from Kunaa Beach Inn',
  },
  {
    title: 'Kunaa Café breakfast and curries',
    detail: 'Every room includes a 3-option daily breakfast with fresh juice and pancakes at Kunaa Café, plus beloved island dinners of grilled reef fish, breadfruit curry, kothuroshi, and live music nights.',
    image: '/images/island-dining-spread-70483e.jpg',
    alt: 'Island dining spread beneath tropical palms at Kunaa Beach Inn Fulidhoo',
  },
  {
    title: 'Jetty welcome by Bayezid',
    detail: 'No guessing where to go when your boat docks. Our manager Bayezid greets every scheduled speedboat and public ferry at Fulidhoo harbour, handles luggage, and arranges your entire Vaavu schedule.',
    image: '/images/kunaa-reception-pendants-644a5a.jpg',
    alt: 'Ground-floor reception lobby at Kunaa Beach Inn with hanging woven wooden orb lights',
  },
];

export const GALLERY_MOMENTS = [
  {
    image: '/images/fulidhoo-beach-stingrays-c20f66.jpg',
    alt: 'Fulidhoo white-sand beach with palm trees and stingrays gliding in shallow water',
    caption: 'Bikini Beach & stingray shallows · 1-min walk',
  },
  {
    image: '/images/room-swan-towels-ensuite-e87395.jpg',
    alt: 'Kunaa guest bedroom with folded swan towel art and open barn door to modern bathroom',
    caption: 'Spotless modern interiors · 9.4 Cleanliness',
  },
  {
    image: '/images/private-balcony-terrace-cd72d6.jpg',
    alt: 'Private shaded balcony terrace at Kunaa Beach Inn',
    caption: 'Private balcony dining & palm breeze',
  },
  {
    image: '/images/kunaa-facade-patio-81c447.jpg',
    alt: 'Three-story white facade of Kunaa Beach Inn along sandy Fulidhoo lane',
    caption: 'Banafsaa Magu · 3-story 6-room island inn',
  },
];

export const VAAVU_EXCURSIONS: VaavuExcursion[] = [
  {
    id: 'stingrays',
    name: 'Shoreline stingrays & 1-hr line fishing',
    pricePerGuest: 0,
    priceLabel: 'Complimentary',
    description: 'Includes free snorkeling masks, fins, rods, and umbrellas for guests.',
  },
  {
    id: 'shark-point',
    name: 'Nurse Shark Point & reef snorkel',
    pricePerGuest: 45,
    priceLabel: '+US$45 / guest',
    description: 'Guided Vaavu boat trip to swim with docile nurse sharks and coral walls.',
  },
  {
    id: 'sandbank',
    name: 'Sandbank picnic & dolphin cruise',
    pricePerGuest: 55,
    priceLabel: '+US$55 / guest',
    description: 'Untouched white-sand bar, turquoise lagoon swim, and spinner dolphin watch.',
  },
  {
    id: 'alimatha',
    name: 'Alimatha & Fotteyo marine trip',
    pricePerGuest: 65,
    priceLabel: '+US$65 / guest',
    description: 'Explore Vaavu Atoll’s iconic channels and evening marine life.',
  },
];

export const GUEST_LETTERS: GuestLetter[] = [
  {
    id: 'maria',
    author: 'Maria · Greece',
    origin: 'Booking.com 10/10',
    quote: 'The room was clean and the aesthetic was amazing. The photos are a very accurate match with the reality and the location was very convenient. The best part of our stay there was the staff. Bayezid, who handled everything for us, went above and beyond to help us with everything we could possibly need.',
  },
  {
    id: 'miet',
    author: 'Miet Mouha',
    origin: 'Google Maps 5/5',
    quote: 'Your stay at Kunaa starts the moment you arrive at the jetty. Even though the hotel is only a short walk away, the friendly Bayezid comes to meet you and takes care of your luggage. Breakfast is well organized with three options at the cozy café, and we often came back for lunch, dinner, and live music.',
  },
  {
    id: 'moni',
    author: 'Moni',
    origin: 'Google Maps 5/5',
    quote: 'The owners even got up especially to make breakfast before our early morning ferry at 6am. The manager took us to feed the stingrays which was an amazing experience. The food in their cafe is absolutely divine: grilled fish, kothuroshi, fish curry, veg curry, and dhal.',
  },
  {
    id: 'arnold',
    author: 'Arnold · UAE',
    origin: 'Booking.com 9.0/10',
    quote: 'The room was clean, comfortable and cleaned daily. A huge thank you to Bayezid who took good care of us, took us to catch the public ferry and organised our trips. Breakfast was plentiful and delicious. The guesthouse is a 1 minute walk from Bikini Beach and a great sunrise spot.',
  },
];

export const KUNAA_FAQS: KunaaFaq[] = [
  {
    question: 'How do we reach Fulidhoo from Velana Airport?',
    answer: 'Fulidhoo sits 56 km south of Malé in Vaavu Atoll. Take a scheduled shared speedboat (about 60 to 90 minutes directly from Malé/MLE) or the budget public ferry on operating days. Message us your flight time and Bayezid reserves your seats and meets you at the jetty.',
  },
  {
    question: 'Is breakfast included in every direct booking?',
    answer: 'Yes. Every room rate includes a daily three-option breakfast served fresh at Kunaa Café (local Maldivian dishes, pancakes, eggs, seasonal fruit, and fresh juice). Early breakfast can also be arranged before morning boats.',
  },
  {
    question: 'Do we need to bring snorkeling masks or fishing gear?',
    answer: 'No. Kunaa Beach Inn lends snorkeling masks, fins, fishing rods, and beach umbrellas completely free to guests, and our team teaches 1-hour line fishing right off the island.',
  },
  {
    question: 'How close is Bikini Beach and the stingray spot?',
    answer: 'Fulidhoo Bikini Beach and the sunrise shore are roughly 50 metres away, about a one-minute walk down Banafsaa Magu. The jetty where stingrays and nurse sharks gather is also just minutes on foot.',
  },
  {
    question: 'What payment methods are accepted on Fulidhoo?',
    answer: 'Please note that Kunaa Beach Inn accepts cash payments (USD or MVR) at check-in, and no credit card prepayment is required to hold a direct reservation.',
  },
  {
    question: 'Are rooms compact and is there an elevator?',
    answer: 'Our boutique 3-story building has six spotless 11 m² rooms accessed by stairs, each fitted with AC, woven lighting, safe, kettle, hairdryer, and private modern ensuite bathroom. Ground-floor rooms can be requested when booking direct.',
  },
];
