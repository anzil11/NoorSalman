export interface ContactFieldConfig {
  label: string;
  value: string;
  href?: string;
  isConfigured: boolean;
  configHint: string;
}

export interface CoreValueItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface ApproachStep {
  number: string;
  title: string;
  description: string;
}

export interface HighlightItem {
  id: string;
  title: string;
  description: string;
  iconName: 'shield' | 'handshake' | 'users' | 'globe';
}

export const COMPANY_INFO = {
  name: 'NOOR SALMAN TRADING',
  shortName: 'Noor Salman Trading',
  tagline: 'TRUST. QUALITY. GLOBAL TRADE.',
  heroHeadline: 'Commercial Hardware, Lighting & Home Essentials.',
  heroDescription:
    'Trusted wholesale and retail supply of EXPERT portable LED lighting, rechargeable fans, kitchen appliances, heavy-duty batteries, and personal utility goods from Doha, Qatar.',
  supportingStatement:
    'Noor Salman Trading supplies dependable portable lighting, rechargeable cooling, kitchen utility appliances, heavy-duty batteries, and daily essentials across wholesale and commercial retail channels.',
  heroImage: '/images/products/expert-high-lumen-searchlight-torches-3pack.png',
  aboutImage: '/images/products/expert-japan-rechargeable-mini-fan-8inch-ex0264rtf.png',
  warehouseImage: '/images/products/expert-aa-heavy-duty-batteries-40pcs-ex0370.png',

  // Optional background video path (e.g., '/videos/corporate-trade.mp4' placed in public/videos/).
  // When set, the hero plays a muted looping background video; otherwise it runs the full-bleed motion slider.
  heroVideoUrl: '',

  heroSlides: [
    {
      id: 'portable-lighting',
      index: '01',
      kicker: 'FLASHLIGHTS & LED LIGHTING',
      headline: 'High-Lumen Searchlights & Portable Illumination.',
      description:
        'Anodized aluminum torches, tactical zoom flashlights, solar camping lanterns, E27/B22 LED bulbs, and rechargeable study desk lamps built for everyday commercial demand.',
      image: '/images/products/expert-high-lumen-searchlight-torches-3pack.png',
      imageAlt: 'EXPERT high-lumen black aluminum searchlight torches with cyan control switches',
      productTitle: 'EXPERT High-Lumen Searchlight Torches (3-Pack)',
      divisionTag: 'Flashlights & LED Lighting · 24 Items',
      categoryUrl: '/products?category=flashlights-lighting',
      caption: 'Lighting & Torches',
      companions: [
        {
          image: '/images/products/expert-japan-beige-vintage-hanging-lantern.png',
          alt: 'EXPERT JAPAN sand-beige hanging camp lantern',
          label: 'Vintage Camp Lanterns',
        },
        {
          image: '/images/products/expert-japan-led-bulbs-b22-5pack.png',
          alt: 'EXPERT JAPAN frosted B22 bayonet LED bulbs pack',
          label: 'E27 & B22 LED Lamps',
        },
      ],
    },
    {
      id: 'cooling-and-power',
      index: '02',
      kicker: 'COOLING & HEAVY-DUTY POWER',
      headline: 'Rechargeable Fans & Extra Heavy-Duty Power Packs.',
      description:
        'Retail-boxed 8-inch rechargeable mini fans, 2-in-1 camping fan lanterns, misting desk coolers, and 40-to-60 piece AA/AAA battery display packs.',
      image: '/images/products/expert-japan-rechargeable-mini-fan-8inch-ex0264rtf.png',
      imageAlt: 'EXPERT JAPAN EX-0264RTF 8-inch rechargeable mini fan with retail box',
      productTitle: 'EXPERT JAPAN 8-Inch Rechargeable Mini Fan (EX-0264RTF)',
      divisionTag: 'Rechargeable & Desk Fans · 8 Items',
      categoryUrl: '/products?category=fans-cooling',
      caption: 'Fans & Batteries',
      companions: [
        {
          image: '/images/products/expert-aa-heavy-duty-batteries-40pcs-ex0370.png',
          alt: 'EXPERT EX0370 40-piece AA extra heavy duty battery box',
          label: 'AA & AAA Value Packs',
        },
        {
          image: '/images/products/expert-2in1-camping-lantern-fan-searchlight.png',
          alt: 'EXPERT 2-in-1 camping lantern, fan, and searchlight',
          label: '2-in-1 Utility Fans',
        },
      ],
    },
    {
      id: 'kitchen-and-household',
      index: '03',
      kicker: 'KITCHEN, HOME & DAILY GOODS',
      headline: 'Practical Home Appliances & Everyday Retail Utility.',
      description:
        'Brushed stainless steel cordless electric kettles, manual food choppers, automatic water dispensers, microfiber sets, grooming clippers, and travel accessories.',
      image: '/images/products/expert-japan-stainless-electric-kettle.png',
      imageAlt: 'EXPERT JAPAN brushed stainless steel cordless electric kettle',
      productTitle: 'EXPERT JAPAN Stainless Steel Electric Kettle',
      divisionTag: 'Kitchen & Household · 9 Items',
      categoryUrl: '/products?category=kitchen-household',
      caption: 'Home & Kitchen',
      companions: [
        {
          image: '/images/products/expert-manual-push-chopper-red.png',
          alt: 'EXPERT red manual push vegetable chopper',
          label: 'Manual Food Choppers',
        },
        {
          image: '/images/products/expert-microfiber-cloth-set-10pcs.png',
          alt: 'EXPERT 10-piece 35x35cm microfiber cleaning cloth pack',
          label: 'Microfiber & Household',
        },
      ],
    },
  ],

  productsShowcaseImage: {
    src: '/images/products/expert-japan-zoom-aluminum-flashlights-3pack.png',
    alt: 'EXPERT JAPAN zoomable black and gunmetal aluminum tactical flashlights 3-pack',
    label: 'EXPERT Hardware & Electronics Portfolio',
  },

  introShowcaseImages: [
    {
      src: '/images/products/expert-japan-stainless-electric-kettle.png',
      alt: 'EXPERT JAPAN stainless steel cordless electric kettle',
      label: 'EXPERT JAPAN Stainless Steel Kettle',
      division: 'Kitchen & Household',
      to: '/products?category=kitchen-household',
    },
    {
      src: '/images/products/automatic-water-bottle-dispenser-pump.png',
      alt: 'Automatic rechargeable water bottle dispenser pump',
      label: 'Automatic Water Dispenser',
      division: 'Kitchen & Household',
      to: '/products?category=kitchen-household',
    },
    {
      src: '/images/products/manual-pull-cord-vegetable-chopper.png',
      alt: 'Manual pull-cord vegetable chopper and mixer',
      label: 'Manual Food Choppers',
      division: 'Kitchen & Household',
      to: '/products?category=kitchen-household',
    },
    {
      src: '/images/products/expert-microfiber-cloth-set-10pcs.png',
      alt: 'EXPERT 10-piece microfiber cloth retail set',
      label: 'Microfiber & Household Care',
      division: 'Kitchen & Household',
      to: '/products?category=kitchen-household',
    },
  ],

  whyShowcaseImages: [
    {
      src: '/images/products/expert-aa-heavy-duty-batteries-40pcs-ex0370.png',
      alt: 'EXPERT EX0370 40-piece AA extra heavy duty battery pack',
      label: 'EXPERT EX0370 AA Power Display Box (40 Pcs)',
      division: 'Batteries & Power',
      to: '/products?category=batteries-power',
    },
    {
      src: '/images/products/expert-japan-led-bulb-cool-white-e27.png',
      alt: 'EXPERT JAPAN E27 cool white LED bulb',
      label: 'LED Lighting',
      division: 'Flashlights & Lighting',
      to: '/products?category=flashlights-lighting',
    },
    {
      src: '/images/products/solar-rechargeable-vintage-camp-lantern.png',
      alt: 'Solar rechargeable vintage camp lantern with matte cream finish',
      label: 'Solar & Rechargeable Camp Lantern',
      division: 'Flashlights & Lighting',
      to: '/products?category=flashlights-lighting',
    },
    {
      src: '/images/products/expert-japan-zoom-aluminum-flashlights-3pack.png',
      alt: 'EXPERT JAPAN zoomable aluminum flashlights 3-pack',
      label: 'Aluminum Torches',
      division: 'Flashlights & Lighting',
      to: '/products?category=flashlights-lighting',
    },
  ],

  aboutShowcaseImages: [
    {
      src: '/images/products/expert-japan-rechargeable-mini-fan-8inch-ex0264rtf.png',
      alt: 'EXPERT JAPAN EX-0264RTF 8-inch rechargeable mini fan with retail packaging',
      label: 'Portable Cooling',
      division: 'Rechargeable & Desk Fans',
      to: '/products?category=fans-cooling',
    },
    {
      src: '/images/products/expert-aa-heavy-duty-batteries-60pcs-ex0394.png',
      alt: 'EXPERT EX0394 60-piece AA battery display tray',
      label: 'Power Value Packs',
      division: 'Batteries & Power',
      to: '/products?category=batteries-power',
    },
    {
      src: '/images/products/cordless-metal-hair-clipper.png',
      alt: 'Cordless brushed metal body hair clipper',
      label: 'Personal Grooming',
      division: 'Grooming, Travel & Auto',
      to: '/products?category=personal-auto',
    },
    {
      src: '/images/products/expert-japan-cream-tripod-ambient-lantern.png',
      alt: 'EXPERT JAPAN cream tripod camping lantern',
      label: 'Ambient Lighting',
      division: 'Flashlights & Lighting',
      to: '/products?category=flashlights-lighting',
    },
  ],

  intro: {
    kicker: 'About Noor Salman Trading',
    headline: 'Retail-ready consumer hardware, lighting, and home essentials.',
    paragraphs: [
      'Operating from GWC Bu Sulba Logistics Village in Doha, Noor Salman Trading supplies commercial buyers and retail stores with fast-moving consumer hardware across lighting, cooling, kitchenware, and power accessories.',
      'From EXPERT high-lumen aluminum torches and 8-inch rechargeable mini fans to stainless steel kettles and multi-pack AA/AAA battery display trays, every product line is presented ready for shelf display and dependable wholesale fulfillment.',
    ],
  },

  highlights: [
    {
      id: 'quality',
      title: 'Portable Lighting & Torches',
      description:
        'Anodized searchlights, zoomable aluminum flashlights, solar camping lanterns, study lamps, and E27/B22 LED bulbs.',
      iconName: 'shield',
    },
    {
      id: 'partnerships',
      title: 'Rechargeable Cooling & Power',
      description:
        '8-inch rechargeable desk fans, misting coolers, 2-in-1 fan lanterns, and 40-to-60 piece AA/AAA heavy-duty battery boxes.',
      iconName: 'handshake',
    },
    {
      id: 'customer-focus',
      title: 'Kitchen & Household Utility',
      description:
        'Cordless stainless steel kettles, manual push & pull choppers, automatic water pumps, microfiber sets, and packing tape.',
      iconName: 'users',
    },
    {
      id: 'service',
      title: 'Grooming, Travel & Auto Care',
      description:
        'Cordless metal trimmers, contoured travel neck pillows, electric neck massagers, and twin-pack car air fresheners.',
      iconName: 'globe',
    },
  ] as HighlightItem[],

  whyChooseUs: [
    {
      number: '01',
      title: 'Shelf-Ready EXPERT Retail Packaging',
      description:
        'Selected items ship in color-coded EXPERT and EXPERT JAPAN display boxes, blister packs, and counter-ready multi-piece trays.',
    },
    {
      number: '02',
      title: 'Consistent Multi-Category Stock',
      description:
        'Five complementary hardware and household divisions under one supplier reduce sourcing complexity for supermarkets, hardware outlets, and traders.',
    },
    {
      number: '03',
      title: 'Doha Logistics & Order Coordination',
      description:
        'Coordinated from our hub at GWC Bu Sulba, Birkath Al Awamir with direct phone and email inquiry support for commercial buyers.',
    },
    {
      number: '04',
      title: 'Clear Model & Pack Identification',
      description:
        'Straightforward product references across torches, fans, kitchenware, and battery cartons enable accurate repeat ordering.',
    },
  ],

  commitmentBanner: {
    kicker: 'Wholesale & Retail Supply',
    headline: 'Dependable Consumer Goods Across Every Essential Category.',
    description:
      'Review our 50-item product portfolio and contact our Doha trading desk for carton quantities, availability, and wholesale inquiries.',
  },

  aboutPage: {
    heroHeadline: 'About Noor Salman Trading',
    heroDescription:
      'Doha-based commercial supplier of portable LED lighting, rechargeable fans, kitchen appliances, heavy-duty batteries, and daily utility goods.',
    overviewHeading: 'Practical product lines backed by organized Doha trade coordination.',
    overviewParagraphs: [
      'Noor Salman Trading connects retail outlets, hardware stores, and wholesale distributors with everyday utility goods built for strong shelf turnover and practical value.',
      'Our curated catalog spans five high-demand categories—LED flashlights and camping lanterns, rechargeable fans, kitchen and household tools, heavy-duty AA/AAA battery display boxes, and personal grooming and auto accessories.',
      'Operating out of GWC Bu Sulba in Birkath Al Awamir, Doha, we maintain direct communication, clear model referencing, and dependable order fulfillment for every business partner.',
    ],
    mission: {
      title: 'Our Mission',
      statement:
        'To deliver quality-focused trading solutions while building strong, reliable, and long-lasting business relationships.',
    },
    vision: {
      title: 'Our Vision',
      statement:
        'To establish a trusted presence in the trading industry through professionalism, quality, and continuous improvement.',
    },
    values: [
      {
        id: 'integrity',
        number: '01',
        title: 'Integrity',
        description:
          'Conducting every commercial discussion with transparency, fairness, and respect for our partners.',
      },
      {
        id: 'quality',
        number: '02',
        title: 'Quality',
        description:
          'Upholding high standards in product selection, handling, and presentation across all categories.',
      },
      {
        id: 'reliability',
        number: '03',
        title: 'Reliability',
        description:
          'Following through consistently on agreed terms, timelines, and commercial expectations.',
      },
      {
        id: 'commitment',
        number: '04',
        title: 'Customer Commitment',
        description:
          'Listening closely to client needs and delivering responsive, attentive trade support.',
      },
    ] as CoreValueItem[],
    approach: [
      {
        number: '01',
        title: 'Understanding Customer Requirements',
        description:
          'We begin every engagement by clarifying product scope, volume expectations, and commercial delivery priorities.',
      },
      {
        number: '02',
        title: 'Identifying Suitable Products',
        description:
          'We align commercial requirements with appropriate product offerings from dependable supply lines.',
      },
      {
        number: '03',
        title: 'Maintaining Quality Standards',
        description:
          'We emphasize careful inspection, clear product documentation, and consistent commercial presentation.',
      },
      {
        number: '04',
        title: 'Building Long-Term Partnerships',
        description:
          'We support recurring trade requirements with dependable service and continuous relationship care.',
      },
    ] as ApproachStep[],
  },

  // Editable configuration placeholders for verified company contact details.
  // Update these fields once verified corporate office details are confirmed.
  contact: {
    address: {
      label: 'Business Address',
      value: 'GWC Bu Sulba, B17-12, Birkath Al Awamir, Doha, Qatar',
      href: 'https://www.google.com/maps/search/?api=1&query=GWC+Bu+Sulba,+B17-12,+Birkath+Al+Awamir,+Doha,+Qatar',
      isConfigured: true,
      configHint: 'Verified business address',
    } as ContactFieldConfig,
    phone: {
      label: 'Phone Number',
      value: '+974 6000 2659',
      href: 'tel:+97460002659',
      isConfigured: true,
      configHint: 'Verified business telephone',
    } as ContactFieldConfig,
    email: {
      label: 'Email Address',
      value: 'info@noorsalmantrading.com',
      href: 'mailto:info@noorsalmantrading.com',
      isConfigured: true,
      configHint: 'Verified corporate email',
    } as ContactFieldConfig,
    hours: {
      label: 'Business Hours',
      value: 'By appointment and commercial inquiry',
      isConfigured: false,
      configHint: 'Set verified operating hours in src/data/company.ts if published',
    } as ContactFieldConfig,
    location: {
      isConfigured: true,
      label: 'Doha Office & Logistics Hub',
      placeholderTitle: 'Verified Office Location',
      placeholderDescription: 'GWC Bu Sulba, B17-12, Birkath Al Awamir, Doha, Qatar',
      googleMapsEmbedUrl:
        'https://maps.google.com/maps?q=GWC+Bu+Sulba,+Birkath+Al+Awamir,+Doha,+Qatar&output=embed',
      externalMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=GWC+Bu+Sulba,+B17-12,+Birkath+Al+Awamir,+Doha,+Qatar',
    },
    socialLinks: [] as { label: string; href: string }[],
  },
} as const;
