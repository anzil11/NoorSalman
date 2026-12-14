export type ProductCategoryId =
  | 'all'
  | 'flashlights-lighting'
  | 'fans-cooling'
  | 'kitchen-household'
  | 'batteries-power'
  | 'personal-auto';

export interface ProductCategory {
  id: ProductCategoryId;
  label: string;
  description: string;
}

export interface ProductItem {
  id: string;
  name: string;
  categoryId: Exclude<ProductCategoryId, 'all'>;
  categoryLabel: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  imageAlt: string;
  tradeNotes: string[];
  featuredOnHome?: boolean;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'all',
    label: 'All Products',
    description:
      'Complete 50-item trading portfolio covering portable lighting, rechargeable fans, kitchen & household utility goods, heavy-duty batteries, and personal & auto accessories.',
  },
  {
    id: 'flashlights-lighting',
    label: 'Flashlights & Lighting',
    description:
      'Tactical and classic aluminum flashlights, rechargeable camping lanterns, hanging pendant lights, LED bulbs (E27/B22), and desk study lamps.',
  },
  {
    id: 'fans-cooling',
    label: 'Rechargeable & Desk Fans',
    description:
      'Portable rechargeable mini fans, rotary desk circulators, clip-on cooling fans, misting tabletop units, and handheld personal fans.',
  },
  {
    id: 'kitchen-household',
    label: 'Kitchen & Household',
    description:
      'Stainless electric kettles, manual push & pull-cord vegetable choppers, automatic water dispensers, servingware, microfiber cloths, and packing tape.',
  },
  {
    id: 'batteries-power',
    label: 'Batteries & Power',
    description:
      'Extra heavy-duty AA and AAA retail display battery boxes in 40-piece and 60-piece commercial value packs.',
  },
  {
    id: 'personal-auto',
    label: 'Grooming, Travel & Auto',
    description:
      'Cordless metal and transparent-body hair trimmers, contoured travel neck pillows, electric neck massagers, and multi-pack car fragrances.',
  },
];

// Complete product catalog mapped 1-to-1 from verified Noor Salman Trading product sheets.
// Only visually confirmed model identifiers and pack counts are displayed; full wholesale terms are supplied upon inquiry.
export const PRODUCTS_CATALOG: ProductItem[] = [
  // Featured Showcase Entries (4 diverse divisions on Home)
  {
    id: 'expert-high-lumen-searchlight-torches-3pack',
    name: 'EXPERT High-Lumen Searchlight Torches (3-Pack)',
    categoryId: 'flashlights-lighting',
    categoryLabel: 'Flashlights & Lighting',
    shortDescription:
      'Heavy-duty anodized black searchlight torches featuring dual cyan control switches and battery level indicator bars.',
    fullDescription:
      'Commercial-grade EXPERT black tactical searchlights with wide reflector heads, textured grip barrels, dual tactile switches, and integrated battery status indicators. Supplied for wholesale and retail lighting distribution.',
    image: '/images/products/expert-high-lumen-searchlight-torches-3pack.png',
    imageAlt: 'Three EXPERT black aluminum high-lumen searchlight torches with cyan switches',
    tradeNotes: [
      'Wide parabolic reflector bezel with digital charge level bars',
      'Commercial wholesale case & pricing details available on request',
      'Part of the EXPERT portable lighting assortment',
    ],
    featuredOnHome: true,
  },
  {
    id: 'expert-japan-rechargeable-mini-fan-8inch-ex0264rtf',
    name: 'EXPERT JAPAN 8-Inch Rechargeable Mini Fan (EX-0264RTF)',
    categoryId: 'fans-cooling',
    categoryLabel: 'Rechargeable & Desk Fans',
    shortDescription:
      '8-inch 3-speed rechargeable desktop fan with 180-degree tilt rotation, built-in LED light, powerbank function, and retail box.',
    fullDescription:
      'Model EX-0264RTF combines a high-airflow 8-inch fan head with 3-speed controls, dedicated LED light toggle, 180-degree frame pivot, and USB powerbank output packaged in full retail presentation.',
    image: '/images/products/expert-japan-rechargeable-mini-fan-8inch-ex0264rtf.png',
    imageAlt: 'EXPERT JAPAN EX-0264RTF 8-inch white and blue rechargeable mini fan beside retail box',
    tradeNotes: [
      'Model EX-0264RTF — 8-inch frame with 180° convenient rotation',
      '3-speed fan control, integrated LED light & powerbank function',
      'Retail-packaged commercial trading line',
    ],
    featuredOnHome: true,
  },
  {
    id: 'expert-japan-stainless-electric-kettle',
    name: 'EXPERT JAPAN Stainless Steel Electric Kettle',
    categoryId: 'kitchen-household',
    categoryLabel: 'Kitchen & Household',
    shortDescription:
      'Brushed stainless steel cordless electric kettle with ergonomic matte black handle, precision pour spout, and red indicator switch.',
    fullDescription:
      'Everyday domestic and office electric kettle featuring a brushed stainless body, hinged locking lid, wide-grip black handle, and illuminated base status indicator for commercial retail buyers.',
    image: '/images/products/expert-japan-stainless-electric-kettle.png',
    imageAlt: 'EXPERT JAPAN brushed stainless steel electric kettle with black handle and base',
    tradeNotes: [
      'Brushed stainless steel finish with contrasting black trim',
      'Curated for domestic appliance retailers and hospitality trade',
      'Bulk order scope confirmed upon inquiry',
    ],
    featuredOnHome: true,
  },
  {
    id: 'expert-aa-heavy-duty-batteries-40pcs-ex0370',
    name: 'EXPERT AA Extra Heavy Duty Battery Pack (EX0370 — 40 PCS)',
    categoryId: 'batteries-power',
    categoryLabel: 'Batteries & Power',
    shortDescription:
      '40-piece AA extra heavy duty longer-lasting dry cell battery counter display tray for retail and everyday electronics.',
    fullDescription:
      'Model EX0370 delivers 40 AA extra heavy-duty cells organized in an open-front counter display tray suited for remotes, controllers, flashlights, trimmers, cameras, and household toys.',
    image: '/images/products/expert-aa-heavy-duty-batteries-40pcs-ex0370.png',
    imageAlt: 'EXPERT EX0370 40-piece AA extra heavy duty battery mega value pack display tray',
    tradeNotes: [
      'Model EX0370 — 40 pcs AA Mega Value Pack counter tray',
      'Shrink-wrapped cells arranged for direct retail shelf display',
      'Wholesale carton availability provided on inquiry',
    ],
    featuredOnHome: true,
  },

  // Remaining Flashlights & LED Lighting (23 items)
  {
    id: 'expert-japan-zoom-aluminum-flashlights-3pack',
    name: 'EXPERT JAPAN Zoomable Aluminum Flashlights (3-Pack)',
    categoryId: 'flashlights-lighting',
    categoryLabel: 'Flashlights & Lighting',
    shortDescription:
      'Three-piece gunmetal grey zoomable LED flashlights with convex lens heads and ribbed ergonomic barrels.',
    fullDescription:
      'Matched set of three gunmetal anodized aluminum flashlights equipped with convex focusing lenses, recessed side push buttons, and fluted grip handles.',
    image: '/images/products/expert-japan-zoom-aluminum-flashlights-3pack.png',
    imageAlt: 'Three gunmetal grey EXPERT JAPAN zoomable aluminum flashlights arranged diagonally',
    tradeNotes: [
      'Anodized gunmetal barrel with side power button',
      'Convex projector head for focused illumination',
      'Available for bulk commercial distribution',
    ],
  },
  {
    id: 'expert-japan-zoom-aluminum-flashlights-pair',
    name: 'EXPERT JAPAN Zoomable Aluminum Flashlights (Twin Pack)',
    categoryId: 'flashlights-lighting',
    categoryLabel: 'Flashlights & Lighting',
    shortDescription:
      'Matched pair of gunmetal grey zoom-lens LED flashlights engineered for utility and household emergency readiness.',
    fullDescription:
      'Twin configuration of the EXPERT JAPAN gunmetal convex-lens flashlight featuring durable metallic housing and easy single-thumb power operation.',
    image: '/images/products/expert-japan-zoom-aluminum-flashlights-pair.png',
    imageAlt: 'Two EXPERT JAPAN gunmetal grey zoomable LED flashlights',
    tradeNotes: [
      'Two-piece commercial utility configuration',
      'Convex optical lens assembly',
      'Pack details confirmed upon trade inquiry',
    ],
  },
  {
    id: 'expert-japan-zoom-aluminum-flashlight-single',
    name: 'EXPERT JAPAN Zoomable Aluminum Flashlight (Single)',
    categoryId: 'flashlights-lighting',
    categoryLabel: 'Flashlights & Lighting',
    shortDescription:
      'Single-unit gunmetal grey zoom-focus LED flashlight with ribbed metallic shaft and tactile side switch.',
    fullDescription:
      'Individual EXPERT JAPAN gunmetal aluminum torch offering sturdy construction, clean recessed switch layout, and wide-to-spot convex lens design.',
    image: '/images/products/expert-japan-zoom-aluminum-flashlight-single.png',
    imageAlt: 'Single EXPERT JAPAN gunmetal grey zoomable aluminum flashlight',
    tradeNotes: [
      'Single retail-ready aluminum torch',
      'Side push-button control on ribbed barrel',
      'Wholesale inquiry supported',
    ],
  },
  {
    id: 'expert-classic-aluminum-flashlights-twin',
    name: 'EXPERT Classic Aluminum Flashlights (2-Color Set)',
    categoryId: 'flashlights-lighting',
    categoryLabel: 'Flashlights & Lighting',
    shortDescription:
      'Gunmetal grey and matte black long-barrel aluminum flashlights with flared reflector heads.',
    fullDescription:
      'Dual-finish commercial torch offering pairing gunmetal grey and jet-black flared-head flashlights with grooved anti-slip grips.',
    image: '/images/products/expert-classic-aluminum-flashlights-twin.png',
    imageAlt: 'Gunmetal grey and black EXPERT long-barrel aluminum flashlights',
    tradeNotes: [
      'Dual color finishes: gunmetal grey and black',
      'Flared bezel design with grooved grip rings',
      'Commercial order terms provided on request',
    ],
  },
  {
    id: 'expert-classic-aluminum-flashlights-trio',
    name: 'EXPERT Classic Aluminum Flashlights (3-Color Trio)',
    categoryId: 'flashlights-lighting',
    categoryLabel: 'Flashlights & Lighting',
    shortDescription:
      'Three-finish aluminum flashlight range in matte black, brushed silver, and gunmetal grey.',
    fullDescription:
      'Expanded 3-color assortment of long-handle ribbed aluminum torches for hardware shops, supermarkets, and general trade buyers.',
    image: '/images/products/expert-classic-aluminum-flashlights-trio.png',
    imageAlt: 'Black, silver, and gunmetal grey EXPERT aluminum flashlights',
    tradeNotes: [
      'Three metallic finishes in one product line',
      'Machined grip knurling and side power button',
      'Suitable for retail and hardware trade',
    ],
  },
  {
    id: 'expert-ribbed-aluminum-flashlight-grey',
    name: 'EXPERT Heavy-Duty Ribbed Flashlight (Gunmetal Grey)',
    categoryId: 'flashlights-lighting',
    categoryLabel: 'Flashlights & Lighting',
    shortDescription:
      'Long-barrel gunmetal grey metallic torch with precision grip grooves and matte dark finish.',
    fullDescription:
      'Individual long-reach aluminum flashlight built for security, facility maintenance, and everyday household emergency kits.',
    image: '/images/products/expert-ribbed-aluminum-flashlight-grey.png',
    imageAlt: 'EXPERT gunmetal grey heavy-duty ribbed aluminum flashlight',
    tradeNotes: [
      'Extended textured handle with ring grooves',
      'Deep flared reflector head',
      'Available for wholesale distribution',
    ],
  },
  {
    id: 'tactical-led-flashlight-red-collar',
    name: 'Compact Tactical LED Flashlight (Red Heat-Sink Collar)',
    categoryId: 'flashlights-lighting',
    categoryLabel: 'Flashlights & Lighting',
    shortDescription:
      'Pocket-sized knurled black aluminum torch featuring metallic red cooling fins and an illuminated green power switch.',
    fullDescription:
      'Compact diamond-knurled aluminum flashlight with distinctive red heatsink collar rings, strike-style bezel, and green indicator push button.',
    image: '/images/products/tactical-led-flashlight-red-collar.png',
    imageAlt: 'Compact black knurled tactical flashlight with red collar fins and green power button',
    tradeNotes: [
      'Diamond-knurled grip with metallic red cooling collar',
      'Illuminated side power indicator button',
      'Ideal for hardware and outdoor retail channels',
    ],
  },
  {
    id: 'expert-cob-side-light-flashlight',
    name: 'EXPERT Dual-Beam Flashlight with COB Side Work Light',
    categoryId: 'flashlights-lighting',
    categoryLabel: 'Flashlights & Lighting',
    shortDescription:
      'Multi-purpose aluminum torch combining a main projection lens with an integrated yellow COB side flood bar.',
    fullDescription:
      'Versatile dual-purpose hand torch equipped with a red-rimmed front lens head and a side-mounted yellow COB work strip for area lighting.',
    image: '/images/products/expert-cob-side-light-flashlight.png',
    imageAlt: 'EXPERT black aluminum flashlight featuring front lens and side yellow COB strip light',
    tradeNotes: [
      'Front spot lens paired with side COB flood panel',
      'Compact textured metal housing',
      'Commercial availability provided upon inquiry',
    ],
  },
  {
    id: 'expert-knurled-tactical-flashlight',
    name: 'EXPERT Knurled Tactical Long-Handle Flashlight',
    categoryId: 'flashlights-lighting',
    categoryLabel: 'Flashlights & Lighting',
    shortDescription:
      'Slender black cross-knurled tactical torch with red anodized collar rings and raised side power switch.',
    fullDescription:
      'Elongated cross-knurled black flashlight built for balanced hand grip, accented with red metallic collar rings and central power button.',
    image: '/images/products/expert-knurled-tactical-flashlight.png',
    imageAlt: 'Slender black cross-knurled EXPERT tactical flashlight with red accent rings',
    tradeNotes: [
      'Full-length cross-knurled grip shaft',
      'Tactile power button below red collar',
      'Supply terms shared upon commercial inquiry',
    ],
  },
  {
    id: 'expert-spiral-led-emergency-flashlight',
    name: 'EXPERT Spiral LED Tube Emergency Flashlight',
    categoryId: 'flashlights-lighting',
    categoryLabel: 'Flashlights & Lighting',
    shortDescription:
      '2-in-1 emergency torch pairing a front flashlight head with a transparent yellow-spiral LED tube body and carabiner clip.',
    fullDescription:
      'Compact emergency and camping utility light featuring a blue-ring power switch, transparent ribbed light-tube handle, and orange spring carabiner clip.',
    image: '/images/products/expert-spiral-led-emergency-flashlight.png',
    imageAlt: 'EXPERT emergency flashlight with yellow spiral LED tube body and orange carabiner clip',
    tradeNotes: [
      'Dual-function front torch and side spiral ambient tube',
      'Integrated orange carabiner hang loop',
      'Built for travel, emergency, and camping assortments',
    ],
  },
  {
    id: 'hanging-dome-filament-light-usb',
    name: 'Hanging Dome Filament Pendant Light with USB Cable',
    categoryId: 'flashlights-lighting',
    categoryLabel: 'Flashlights & Lighting',
    shortDescription:
      'Matte black flared shade camping & patio lamp with warm filament-style bulb, wire hook, and included USB charging cable.',
    fullDescription:
      'Portable hanging dome lamp designed with a matte black metal-look shade, warm glowing globe bulb, stainless steel wire bail hook, and white USB cable.',
    image: '/images/products/hanging-dome-filament-light-usb.png',
    imageAlt: 'Matte black hanging dome pendant lamp with glowing warm filament bulb and USB cable',
    tradeNotes: [
      'Includes hanging wire hook and USB charging lead',
      'Warm ambient filament-style diffuser globe',
      'Packaged for outdoor & home decor retail',
    ],
  },
  {
    id: 'solar-rechargeable-vintage-camp-lantern',
    name: 'Solar Rechargeable Vintage Camp Lantern',
    categoryId: 'flashlights-lighting',
    categoryLabel: 'Flashlights & Lighting',
    shortDescription:
      'Classic matte black hurricane-style lantern with top-mounted solar charging panel, rotary dimmer knob, and wire bail.',
    fullDescription:
      'Traditional lantern silhouette updated with a top solar panel, warm frosted diffuser core, rotary intensity knob, and sturdy carry bail.',
    image: '/images/products/solar-rechargeable-vintage-camp-lantern.png',
    imageAlt: 'Black vintage solar rechargeable camp lantern with warm glowing core and carry handle',
    tradeNotes: [
      'Top solar panel with rotary dimmer switch',
      'Side wire carry handle and stable flat base',
      'Ideal for camping and emergency lighting supply',
    ],
  },
  {
    id: 'expert-japan-beige-vintage-hanging-lantern',
    name: 'EXPERT JAPAN Beige Vintage Hanging Lantern',
    categoryId: 'flashlights-lighting',
    categoryLabel: 'Flashlights & Lighting',
    shortDescription:
      'Sand-beige outdoor lantern featuring rotary knob, 4-LED charge level dots, USB port cover, and chrome wire guard.',
    fullDescription:
      'EXPERT JAPAN rechargeable vintage lantern in sand-beige with flared shade brim, transparent glass-style cage, 4 blue charge indicators, and triangular hanging loop.',
    image: '/images/products/expert-japan-beige-vintage-hanging-lantern.png',
    imageAlt: 'EXPERT JAPAN sand-beige hanging camp lantern with battery indicator dots and chrome guard',
    tradeNotes: [
      'Rotary dimmer dial and 4-LED battery status indicators',
      'Protective chrome cage and top hanging bail',
      'Wholesale inquiries welcomed',
    ],
  },
  {
    id: 'expert-japan-cream-tripod-ambient-lantern',
    name: 'EXPERT JAPAN Cream Tripod Ambient Lantern',
    categoryId: 'flashlights-lighting',
    categoryLabel: 'Flashlights & Lighting',
    shortDescription:
      'Modern cream dome camp light with leatherette carry strap, top power button, and dual chrome wire tripod legs.',
    fullDescription:
      'Minimalist portable ambient lantern combining a cream bell shade, brass-riveted EXPERT JAPAN badge, stitched carry strap, and wraparound wire stand.',
    image: '/images/products/expert-japan-cream-tripod-ambient-lantern.png',
    imageAlt: 'EXPERT JAPAN cream dome tripod lantern with stitched strap and wire legs',
    tradeNotes: [
      'Wraparound chrome wire stand and top push switch',
      'Textured carry strap for tent or hook mounting',
      'Curated seasonal & outdoor living product line',
    ],
  },
  {
    id: 'expert-japan-black-hanging-pendant-lantern',
    name: 'EXPERT JAPAN Matte Black Hanging Pendant Lantern',
    categoryId: 'flashlights-lighting',
    categoryLabel: 'Flashlights & Lighting',
    shortDescription:
      'Corded matte black industrial-style hanging lantern with vented hood, clear diffuser, and dark protective wire cage.',
    fullDescription:
      'Suspension pendant lantern from EXPERT JAPAN crafted with a tiered matte black shade, vertical heat-vent detailing, and matching dark protective guard.',
    image: '/images/products/expert-japan-black-hanging-pendant-lantern.png',
    imageAlt: 'EXPERT JAPAN matte black hanging pendant lantern with vented cap and wire cage',
    tradeNotes: [
      'Tiered matte black shade with hanging drop cord',
      'Protective cage around filament-style diffuser',
      'Commercial trading specs available on inquiry',
    ],
  },
  {
    id: 'expert-japan-usb-hanging-dome-light',
    name: 'EXPERT JAPAN USB Rechargeable Hanging Dome Light',
    categoryId: 'flashlights-lighting',
    categoryLabel: 'Flashlights & Lighting',
    shortDescription:
      'Compact white UFO-style camping and tent light with ribbed frosted diffuser, USB port cover, and steel hanging hook.',
    fullDescription:
      'Lightweight portable dome lantern featuring a white flared housing, grey sealed USB & power switch button, ribbed diffuser base, and fold-out steel hook.',
    image: '/images/products/expert-japan-usb-hanging-dome-light.png',
    imageAlt: 'EXPERT JAPAN white USB rechargeable hanging dome light with metal hook',
    tradeNotes: [
      'Fold-out metal suspension hook and sealed USB/power cover',
      '360-degree ribbed light diffuser',
      'Packed for hardware and camping distributors',
    ],
  },
  {
    id: 'expert-2in1-camping-lantern-fan-searchlight',
    name: 'EXPERT 2-in-1 Camping Lantern, Fan & Searchlight',
    categoryId: 'flashlights-lighting',
    categoryLabel: 'Flashlights & Lighting',
    shortDescription:
      'Multi-function mint & cream lantern unit with flip-up cooling fan, digital 100% battery display, and front searchlight reflector.',
    fullDescription:
      'All-in-one utility unit integrating a cylinder ambient lantern, fold-out personal fan head, digital charge-percentage LED screen, front spot reflector, and stainless wire handle.',
    image: '/images/products/expert-2in1-camping-lantern-fan-searchlight.png',
    imageAlt: 'EXPERT mint and cream multi-function camping lantern with folding fan and digital display',
    tradeNotes: [
      'Combines folding cooling fan, lantern, and front searchlight',
      'Digital percentage battery display on front control panel',
      'Versatile outdoor & emergency wholesale item',
    ],
  },
  {
    id: 'retractable-warm-string-lights-reel',
    name: 'Retractable Warm String Fairy Lights Reel',
    categoryId: 'flashlights-lighting',
    categoryLabel: 'Flashlights & Lighting',
    shortDescription:
      'Portable cream storage reel with carry handle, USB port, mode buttons, and coiled warm-white LED fairy string lights.',
    fullDescription:
      'Tangle-free retractable reel system housing warm golden LED copper string lights with built-in carry handle and dual tactile control buttons.',
    image: '/images/products/retractable-warm-string-lights-reel.png',
    imageAlt: 'Cream portable light reel with coiled illuminated warm gold LED string lights',
    tradeNotes: [
      'Tangle-free storage reel with integrated top handle',
      'Dedicated mode and power buttons with sealed USB slot',
      'Ideal for camping, patio, and seasonal retail',
    ],
  },
  {
    id: 'expert-japan-gooseneck-led-desk-lamp',
    name: 'EXPERT JAPAN Gooseneck LED Desk Study Lamp',
    categoryId: 'flashlights-lighting',
    categoryLabel: 'Flashlights & Lighting',
    shortDescription:
      'White and sky-blue flexible gooseneck LED study lamp featuring a leaf-shaped diffuser head and touch-sensor base.',
    fullDescription:
      'Minimalist desktop task lamp with a 360-degree bendable neck, broad anti-glare LED diffuser shade, and weighted conical base with touch power button.',
    image: '/images/products/expert-japan-gooseneck-led-desk-lamp.png',
    imageAlt: 'EXPERT JAPAN white and sky-blue flexible gooseneck LED desk lamp',
    tradeNotes: [
      'Flexible white gooseneck stem with sky-blue trim',
      'Touch-sensitive power switch on weighted base',
      'Suitable for stationery, home, and electronics stores',
    ],
  },
  {
    id: 'expert-japan-foldable-fan-blade-led-light',
    name: 'EXPERT JAPAN Foldable Fan-Blade E27 LED Ceiling Light',
    categoryId: 'flashlights-lighting',
    categoryLabel: 'Flashlights & Lighting',
    shortDescription:
      'Screw-in E27 ceiling fixture combining multi-petal foldable LED light panels with a central 3-blade ceiling fan.',
    fullDescription:
      'Hybrid E27 socket fixture featuring hinged bright LED light petals surrounding a compact integrated fan assembly for utility rooms, shops, and garages.',
    image: '/images/products/expert-japan-foldable-fan-blade-led-light.png',
    imageAlt: 'EXPERT JAPAN white E27 screw-in foldable LED light petals with integrated ceiling fan',
    tradeNotes: [
      'Standard E27 screw base installation',
      'Foldable wide-angle LED light panels plus central fan',
      'Wholesale carton details available on inquiry',
    ],
  },
  {
    id: 'expert-japan-led-bulb-cool-white-e27',
    name: 'EXPERT JAPAN LED Bulb (Cool Daylight, E27)',
    categoryId: 'flashlights-lighting',
    categoryLabel: 'Flashlights & Lighting',
    shortDescription:
      'Classic A-shape frosted polycarbonate LED bulb from EXPERT JAPAN fitted with standard E27 Edison screw base.',
    fullDescription:
      'Everyday residential and commercial cool-white LED lamp engineered with smooth heat-dissipating body and corrosion-resistant E27 screw cap.',
    image: '/images/products/expert-japan-led-bulb-cool-white-e27.png',
    imageAlt: 'EXPERT JAPAN white frosted E27 screw-base LED light bulb',
    tradeNotes: [
      'Standard E27 screw cap with frosted globe diffuser',
      'Core everyday electrical & hardware wholesale line',
      'Bulk packaging options shared upon inquiry',
    ],
  },
  {
    id: 'expert-japan-led-bulb-warm-yellow-e27',
    name: 'EXPERT JAPAN LED Bulb (Warm Glow, E27)',
    categoryId: 'flashlights-lighting',
    categoryLabel: 'Flashlights & Lighting',
    shortDescription:
      'Warm-toned frosted LED lamp with standard E27 screw fitting for cozy residential and hospitality lighting.',
    fullDescription:
      'Warm-ambient companion to the EXPERT JAPAN E27 LED range, offering soft amber illumination suited for living areas, dining spaces, and hotels.',
    image: '/images/products/expert-japan-led-bulb-warm-yellow-e27.png',
    imageAlt: 'EXPERT JAPAN warm yellow illuminated E27 screw-base LED bulb',
    tradeNotes: [
      'Warm amber frosted diffuser dome with E27 screw base',
      'Consistent color appearance across bulk lots',
      'Available for regional electrical trade buyers',
    ],
  },
  {
    id: 'expert-japan-led-bulbs-b22-5pack',
    name: 'EXPERT JAPAN B22 Bayonet LED Bulbs (5-Piece Set)',
    categoryId: 'flashlights-lighting',
    categoryLabel: 'Flashlights & Lighting',
    shortDescription:
      'Multi-pack assortment of 5 EXPERT JAPAN frosted LED lamps fitted with twin-pin B22 bayonet caps.',
    fullDescription:
      'Five-bulb commercial assortment of standard frosted dome LED lamps utilizing B22 bayonet push-and-twist bases for broad regional fixture compatibility.',
    image: '/images/products/expert-japan-led-bulbs-b22-5pack.png',
    imageAlt: 'Five EXPERT JAPAN frosted white B22 bayonet-base LED bulbs',
    tradeNotes: [
      'B22 twin-pin bayonet cap configuration',
      'Five-unit commercial pack format',
      'Wholesale order pricing provided on request',
    ],
  },

  // Rechargeable & Desk Fans (7 additional items — 8 total with EX-0264RTF)
  {
    id: 'expert-japan-rotary-desk-fan-yellow',
    name: 'EXPERT JAPAN Rotary Desk Circulator Fan (Yellow)',
    categoryId: 'fans-cooling',
    categoryLabel: 'Rechargeable & Desk Fans',
    shortDescription:
      'Contemporary matte yellow cylindrical tabletop air circulator featuring black spiral grille and rotary dial base control.',
    fullDescription:
      'Compact desktop circulator from EXPERT JAPAN showcasing a high-contrast mustard-yellow barrel housing, spiral airflow grille, and metallic-topped speed dial.',
    image: '/images/products/expert-japan-rotary-desk-fan-yellow.png',
    imageAlt: 'EXPERT JAPAN matte yellow cylindrical desk fan with black grille and rotary control',
    tradeNotes: [
      'Matte yellow barrel frame with rear cooling louvers',
      'Stepless-style rotary base control knob',
      'Modern desktop cooling category',
    ],
  },
  {
    id: 'metallic-navy-folding-desk-fan',
    name: 'Metallic Navy Folding Desk Circulator Fan',
    categoryId: 'fans-cooling',
    categoryLabel: 'Rechargeable & Desk Fans',
    shortDescription:
      'Sleek brushed slate-navy portable desk fan mounted on a folding U-bracket stand for adjustable tilt airflow.',
    fullDescription:
      'Minimalist metallic-finish desk circulator featuring a pivoting U-stand frame, radial safety grille, and clean office-ready silhouette.',
    image: '/images/products/metallic-navy-folding-desk-fan.png',
    imageAlt: 'Metallic slate-navy folding stand tabletop circulator fan',
    tradeNotes: [
      'Pivoting U-bracket stand for multi-angle desktop placement',
      'Dense radial guard and rear motor louvers',
      'Ideal for office & home retail channels',
    ],
  },
  {
    id: 'compact-desktop-misting-fan-pink',
    name: 'Compact Desktop Misting Fan (Coral Pink)',
    categoryId: 'fans-cooling',
    categoryLabel: 'Rechargeable & Desk Fans',
    shortDescription:
      'Dual-control coral pink personal misting fan mounted atop a ribbed transparent water tank base.',
    fullDescription:
      'Personal evaporative tabletop cooler combining a tilting pink fan head with dedicated fan and mist buttons above a clear fluted water reservoir.',
    image: '/images/products/compact-desktop-misting-fan-pink.png',
    imageAlt: 'Coral pink tabletop misting fan with dual buttons and clear fluted water base',
    tradeNotes: [
      'Independent fan and misting control buttons',
      'Visible ribbed water reservoir base',
      'High-demand seasonal summer appliance line',
    ],
  },
  {
    id: 'crescent-rainbow-desk-mini-fan',
    name: 'Crescent Rainbow-Frame Desk Mini Fan',
    categoryId: 'fans-cooling',
    categoryLabel: 'Rechargeable & Desk Fans',
    shortDescription:
      'Playful C-curve pastel rainbow stand supporting a tilting white & pink protective mini fan grille.',
    fullDescription:
      'Compact decorative tabletop cooling fan designed with a gradient crescent stand, sturdy twin feet, and 360-degree tiltable fan head.',
    image: '/images/products/crescent-rainbow-desk-mini-fan.png',
    imageAlt: 'Tabletop mini fan suspended in a gradient rainbow crescent stand',
    tradeNotes: [
      'Colorful crescent C-frame tabletop stand',
      'Pivoting fan grille for directional cooling',
      'Appealing gift & lifestyle retail item',
    ],
  },
  {
    id: 'clip-on-rechargeable-mini-fan-white-yellow',
    name: 'Clip-On Rechargeable Mini Fan (White & Yellow)',
    categoryId: 'fans-cooling',
    categoryLabel: 'Rechargeable & Desk Fans',
    shortDescription:
      'Clean white desktop and clip-mount portable fan highlighted with bright yellow impeller blades.',
    fullDescription:
      'Versatile dual-use cooling fan featuring a wide spring clip base that also rests flat on desks, paired with yellow airflow blades behind a white radial guard.',
    image: '/images/products/clip-on-rechargeable-mini-fan-white-yellow.png',
    imageAlt: 'White clip-on rechargeable mini fan with yellow blades',
    tradeNotes: [
      'Spring clip-on base doubles as freestanding desk base',
      'Tilting cradle for directed personal cooling',
      'Wholesale order inquiries welcomed',
    ],
  },
  {
    id: 'expert-handheld-standing-mini-fan-pink',
    name: 'EXPERT Handheld & Standing Mini Fan (Pink)',
    categoryId: 'fans-cooling',
    categoryLabel: 'Rechargeable & Desk Fans',
    shortDescription:
      'Bright pink handheld portable fan complete with removable round desk pedestal and pivoting cradle.',
    fullDescription:
      'EXPERT personal fan crafted for travel and desk use alike—featuring an ergonomic grip handle, front push button with 3 indicator dots, tilting yoke, and flat pedestal base.',
    image: '/images/products/expert-handheld-standing-mini-fan-pink.png',
    imageAlt: 'Pink EXPERT handheld mini fan standing inside its round desk pedestal base',
    tradeNotes: [
      '2-in-1 handheld grip and removable desktop stand',
      'Three LED indicator dots below single-button switch',
      'Lightweight everyday summer trading product',
    ],
  },
  {
    id: 'clip-on-led-cooling-fan-blue',
    name: 'Clip-On LED Cooling Fan (Blue & Black)',
    categoryId: 'fans-cooling',
    categoryLabel: 'Rechargeable & Desk Fans',
    shortDescription:
      'Rugged blue & black square-frame clamp fan equipped with dual top and bottom integrated LED light bars.',
    fullDescription:
      'Multi-purpose blue utility clip fan featuring an alligator-tooth clamp, tilting yoke, and twin frosted LED light strips built into the upper and lower bezel.',
    image: '/images/products/clip-on-led-cooling-fan-blue.png',
    imageAlt: 'Blue and black square-frame clip-on fan with integrated top and bottom LED bars',
    tradeNotes: [
      'Heavy-grip spring clamp with rubberized jaws',
      'Dual rim LED illumination strips',
      'Ideal for strollers, workshops, camping, and desks',
    ],
  },

  // Kitchen & Household Essentials (8 additional items — 9 total with Kettle)
  {
    id: 'expert-manual-push-chopper-red',
    name: 'EXPERT Manual Push Vegetable Chopper (Red)',
    categoryId: 'kitchen-household',
    categoryLabel: 'Kitchen & Household',
    shortDescription:
      'Spring-loaded red plunger vegetable & onion chopper with stainless curved blades and clear lock-handle bowl.',
    fullDescription:
      'EXPERT manual kitchen chopper driven by a top vertical push column with grey locking clip, transparent container bowl, and multi-blade stainless rotor.',
    image: '/images/products/expert-manual-push-chopper-red.png',
    imageAlt: 'EXPERT red manual push vegetable chopper with transparent bowl and blades',
    tradeNotes: [
      'Spring-return manual plunger with locking side clasp',
      'Transparent food-prep bowl with stainless blades',
      'High-turnover kitchenware essential',
    ],
  },
  {
    id: 'expert-manual-push-chopper-whisk-teal',
    name: 'EXPERT Manual Push Chopper & Whisker (Teal)',
    categoryId: 'kitchen-household',
    categoryLabel: 'Kitchen & Household',
    shortDescription:
      'Teal-and-cream manual plunger food chopper accompanied by a detachable plastic whisking paddle attachment.',
    fullDescription:
      'EXPERT push-style chopper offering locking lid dial, clear fluted container, stainless blades for vegetables, plus a dedicated teal paddle attachment for batters and sauces.',
    image: '/images/products/expert-manual-push-chopper-whisk-teal.png',
    imageAlt: 'EXPERT teal manual push chopper beside removable teal whisk attachment',
    tradeNotes: [
      'Includes chopping blade rotor and separate whisk paddle',
      'Lock-and-unlock safety dial on teal lid',
      'Non-electric kitchen utility staple',
    ],
  },
  {
    id: 'manual-pull-cord-vegetable-chopper',
    name: 'Manual Pull-Cord Vegetable Chopper & Mixer',
    categoryId: 'kitchen-household',
    categoryLabel: 'Kitchen & Household',
    shortDescription:
      'Compact charcoal & red pull-ring manual food processor complete with curved stainless blades and mixing paddle.',
    fullDescription:
      'Countertop pull-cord chopper featuring a dark grey dome lid, bold red D-ring pull handle, clear viewing bowl, multi-tier stainless blades, and interchangeable mixer attachment.',
    image: '/images/products/manual-pull-cord-vegetable-chopper.png',
    imageAlt: 'Charcoal and red pull-cord manual food chopper with blades and mixing paddle',
    tradeNotes: [
      'Includes both stainless cutting blades and mixing paddle',
      'Ergonomic red pull-cord handle for quick mincing',
      'Available for wholesale kitchenware supply',
    ],
  },
  {
    id: 'expert-japan-hand-crank-rotary-whisk',
    name: 'EXPERT JAPAN Hand-Crank Rotary Egg Beater',
    categoryId: 'kitchen-household',
    categoryLabel: 'Kitchen & Household',
    shortDescription:
      'Lime-green ergonomic trigger-squeeze kitchen whisk with geared steel shaft and dual twin-beater loops.',
    fullDescription:
      'Mechanical hand-action kitchen whisk from EXPERT JAPAN requiring zero electricity—powered by squeezing the contoured black grip lever to spin dual serrated stainless beaters.',
    image: '/images/products/expert-japan-hand-crank-rotary-whisk.png',
    imageAlt: 'EXPERT JAPAN lime-green trigger-action mechanical rotary kitchen whisk',
    tradeNotes: [
      'One-handed squeeze trigger rotary whisk mechanism',
      'Stainless steel shaft and dual beater blades',
      'Practical kitchen utensil line',
    ],
  },
  {
    id: 'automatic-water-bottle-dispenser-pump',
    name: 'Automatic Rechargeable Water Bottle Dispenser Pump',
    categoryId: 'kitchen-household',
    categoryLabel: 'Kitchen & Household',
    shortDescription:
      'Matte black bottle-top electric water pump with purple accent top ring and dual one-touch dispensing buttons.',
    fullDescription:
      'Countertop and office water jug dispenser pump built to sit securely atop standard water bottles, featuring a metallic spout and clean top-mounted dual push controls.',
    image: '/images/products/automatic-water-bottle-dispenser-pump.png',
    imageAlt: 'Matte black automatic water bottle dispenser pump pouring water into a glass',
    tradeNotes: [
      'Dual-button top control ring with stainless spout',
      'Fits standard commercial water bottles',
      'Ideal for home, office, and pantry distribution',
    ],
  },
  {
    id: 'embossed-stainless-serving-dish-cloche',
    name: 'Embossed Stainless Serving Dish with Domed Lid',
    categoryId: 'kitchen-household',
    categoryLabel: 'Kitchen & Household',
    shortDescription:
      'Ornate floral-embossed round metallic serving platter paired with matching high-domed cover and finial knob.',
    fullDescription:
      'Traditional Middle Eastern hospitality servingware featuring a wide patterned platter rim, finely embossed dome cover, and polished finial top handle.',
    image: '/images/products/embossed-stainless-serving-dish-cloche.png',
    imageAlt: 'Embossed silver round metallic serving platter and patterned domed cloche lid',
    tradeNotes: [
      'Intricate floral embossing across rim and dome cover',
      'Polished finial handle for easy table service',
      'Suited for hospitality, gifting, and tableware buyers',
    ],
  },
  {
    id: 'expert-microfiber-cloth-set-10pcs',
    name: 'EXPERT Microfiber Cleaning Cloth Set (10 pcs/Set — 35×35 cm)',
    categoryId: 'kitchen-household',
    categoryLabel: 'Kitchen & Household',
    shortDescription:
      '10-piece multi-color microfiber cleaning cloth bundle (35×35 cm) in yellow, blue, pink, and grey.',
    fullDescription:
      'EXPERT wrapped retail bundle containing 10 soft microfiber towels sized 35×35 cm across four assorted colors for color-coded kitchen, home, and automotive detailing.',
    image: '/images/products/expert-microfiber-cloth-set-10pcs.png',
    imageAlt: 'EXPERT 10-piece 35x35cm assorted microfiber cleaning cloth retail bundle',
    tradeNotes: [
      '10 pcs/Set retail sleeve — Size: 35×35 cm',
      'Four distinct colors: yellow, blue, pink, and grey',
      'High-volume cleaning & household staple',
    ],
  },
  {
    id: 'packaging-tape-rolls-cutter-set',
    name: 'BOPP Packaging Tape Rolls & Utility Cutter Set',
    categoryId: 'kitchen-household',
    categoryLabel: 'Kitchen & Household',
    shortDescription:
      'Shrink-wrapped 4-roll carton sealing tape pack (2 clear/amber & 2 tan rolls) bundled with a red retractable utility knife.',
    fullDescription:
      'Commercial stationery and shipping combo pairing four full-size BOPP carton sealing tape rolls alongside a snap-blade red utility cutter in sealed display wrap.',
    image: '/images/products/packaging-tape-rolls-cutter-set.png',
    imageAlt: 'Four rolls of BOPP packaging tape in yellow-clear and tan with red utility knife',
    tradeNotes: [
      'Includes 4 sealing tape rolls plus 1 utility cutter',
      'Retail-ready shrink-wrapped display pack',
      'Essential stationery, office, and warehouse item',
    ],
  },

  // Batteries & Power Packs (3 additional items — 4 total with EX0370)
  {
    id: 'expert-aaa-heavy-duty-batteries-60pcs-ex0387',
    name: 'EXPERT AAA Extra Heavy Duty Battery Pack (EX0387 — 60 PCS)',
    categoryId: 'batteries-power',
    categoryLabel: 'Batteries & Power',
    shortDescription:
      '60-piece AAA extra heavy-duty longer-lasting battery value pack tray packaged for counter and shelf display.',
    fullDescription:
      'Model EX0387 commercial battery display tray holding 60 AAA orange-and-black heavy-duty cells for TV remotes, flashlights, wireless mice, and household electronics.',
    image: '/images/products/expert-aaa-heavy-duty-batteries-60pcs-ex0387.png',
    imageAlt: 'EXPERT EX0387 60-piece AAA extra heavy duty battery value pack box',
    tradeNotes: [
      'Model EX0387 — 60 pcs AAA Value Pack display box',
      'Extra heavy duty longer-lasting dry cells',
      'Wholesale carton pricing confirmed upon inquiry',
    ],
  },
  {
    id: 'expert-aa-heavy-duty-batteries-60pcs-ex0394',
    name: 'EXPERT AA Extra Heavy Duty Battery Pack (EX0394 — 60 PCS)',
    categoryId: 'batteries-power',
    categoryLabel: 'Batteries & Power',
    shortDescription:
      '60-piece AA extra heavy-duty battery display pack engineered for broad retail and commercial turnover.',
    fullDescription:
      'Model EX0394 high-count 60-piece AA battery merchandising tray featuring bright orange-and-black display branding for convenience stores and supermarkets.',
    image: '/images/products/expert-aa-heavy-duty-batteries-60pcs-ex0394.png',
    imageAlt: 'EXPERT EX0394 60-piece AA extra heavy duty battery value pack tray',
    tradeNotes: [
      'Model EX0394 — 60 pcs AA Value Pack counter tray',
      'High-visibility red/black counter merchandising box',
      'Available in bulk master cartons',
    ],
  },
  {
    id: 'expert-aaa-heavy-duty-batteries-40pcs-ex2718',
    name: 'EXPERT AAA Extra Heavy Duty Battery Pack (EX2718 — 40 PCS)',
    categoryId: 'batteries-power',
    categoryLabel: 'Batteries & Power',
    shortDescription:
      '40-piece AAA extra heavy-duty mega value display box packaged in shrink-sealed sleeves.',
    fullDescription:
      'Model EX2718 pairs 40 AAA heavy-duty cells in compact open-top counter packaging ideal for pharmacies, mini-marts, and general hardware counters.',
    image: '/images/products/expert-aaa-heavy-duty-batteries-40pcs-ex2718.png',
    imageAlt: 'EXPERT EX2718 40-piece AAA extra heavy duty mega value pack battery box',
    tradeNotes: [
      'Model EX2718 — 40 pcs AAA Mega Value Pack tray',
      'Compact counter-ready display footprint',
      'Wholesale supply available across GCC & export channels',
    ],
  },

  // Grooming, Travel & Auto Care (5 items)
  {
    id: 'cordless-metal-hair-clipper',
    name: 'Cordless Metal Body Hair Clipper',
    categoryId: 'personal-auto',
    categoryLabel: 'Grooming, Travel & Auto',
    shortDescription:
      'Brushed silver all-metal finish barber clipper featuring an adjustable side taper lever and precision steel blades.',
    fullDescription:
      'Heavy-feel brushed stainless-look hair clipper designed with a classic ridged metallic body, side blade-taper lever, thumb power switch, and hanging loop.',
    image: '/images/products/cordless-metal-hair-clipper.png',
    imageAlt: 'Brushed silver cordless metal-body barber hair clipper with taper lever',
    tradeNotes: [
      'Brushed metallic body with side taper adjustment lever',
      'Recessed front display window and bottom hang loop',
      'Curated personal grooming wholesale item',
    ],
  },
  {
    id: 'transparent-cordless-hair-trimmers-4colors',
    name: 'Transparent Body Digital Hair Trimmers (4-Color Assortment)',
    categoryId: 'personal-auto',
    categoryLabel: 'Grooming, Travel & Auto',
    shortDescription:
      'Exposed-circuitry transparent barber clippers in blue, pink, yellow, and green with digital battery % LCD readouts.',
    fullDescription:
      'Eye-catching transparent-shell cordless trimmers showcasing internal PCB styling alongside a digital charge percentage screen and matching metallic taper levers.',
    image: '/images/products/transparent-cordless-hair-trimmers-4colors.png',
    imageAlt: 'Four transparent cordless digital hair trimmers in blue, pink, yellow, and green',
    tradeNotes: [
      'Four vibrant translucent colors: blue, pink, yellow, green',
      'Built-in digital battery percentage indicator screen',
      'Side taper lever and bottom hang ring',
    ],
  },
  {
    id: 'electric-massage-neck-pillow',
    name: 'Electric Shiatsu Neck Massager Travel Pillow',
    categoryId: 'personal-auto',
    categoryLabel: 'Grooming, Travel & Auto',
    shortDescription:
      'Soft pink and heather-grey contoured U-shaped travel pillow with integrated 3-button side massage controller and drawstring.',
    fullDescription:
      'Dual-tone plush neck support pillow engineered with motorized kneading massage nodes, easy-reach 3-button side control pad, charging port, and adjustable cord lock.',
    image: '/images/products/electric-massage-neck-pillow.png',
    imageAlt: 'Pink and grey U-shaped electric massage travel neck pillow with side control buttons',
    tradeNotes: [
      '3-button side controller (intensity, mode, power)',
      'Adjustable front drawstring toggle lock',
      'Designed for travel retail and wellness distributors',
    ],
  },
  {
    id: 'ergonomic-travel-neck-pillow-black',
    name: 'Ergonomic Plush Travel Neck Pillow (Black)',
    categoryId: 'personal-auto',
    categoryLabel: 'Grooming, Travel & Auto',
    shortDescription:
      'Matte black soft-touch U-shaped neck cushion featuring a snap-button front clasp and rear hanging strap.',
    fullDescription:
      'Classic contoured black travel neck pillow built for flights, road travel, and daily commuting—complete with snap closure tab and rear carry loop.',
    image: '/images/products/ergonomic-travel-neck-pillow-black.png',
    imageAlt: 'Matte black contoured U-shaped travel neck pillow with front snap clasp',
    tradeNotes: [
      'Front snap closure and integrated hang loop',
      'Smooth plush-finish black fabric exterior',
      'Wholesale travel accessory supply',
    ],
  },
  {
    id: 'expert-japan-bear-car-perfume-kjsa701',
    name: 'EXPERT JAPAN Bear Car Perfume Set (KJSA701 — 4 pcs/Set)',
    categoryId: 'personal-auto',
    categoryLabel: 'Grooming, Travel & Auto',
    shortDescription:
      'Assorted colorful bear-shaped gel air freshener bottles (Model KJSA701, 4 pcs in 1 set, 160g per bottle).',
    fullDescription:
      'EXPERT JAPAN Model KJSA701 automotive fragrance set packaged as 4 bear-shaped scented containers (160g weight per bottle) across lime, violet, pink, yellow, and sky-blue styles.',
    image: '/images/products/expert-japan-bear-car-perfume-kjsa701.png',
    imageAlt: 'EXPERT JAPAN KJSA701 bear-shaped car perfume bottles in assorted vibrant colors',
    tradeNotes: [
      'Model No: KJSA701 — 4 pcs in 1 Set',
      'Weight: 160g per bear-shaped bottle',
      'High-appeal automotive care & retail product',
    ],
  },
];
