export const COMPANY = {
  name: 'Gulf Resource Trading Co. L.L.C.',
  shortName: 'Gulf Resource',
  tagline: 'Al Jubail, Saudi Arabia • Vision 2030 Partner',
  location: 'Al Jubail, Kingdom of Saudi Arabia',
  address:
    '17, Tammah Compound, Besides Telemoney, Al Dabab Dist., Al Jubail - 35712, Saudi Arabia.',
  shortAddress: 'Al Dabab Dist., Al Jubail - 35712',
  buildingInfo: '17, Tammah Compound, Besides Telemoney',
  phoneDisplay: '+966 53 205 4807',
  phoneHref: 'tel:+966532054807',
  whatsappHref: 'https://wa.me/966532054807',
  salesEmail: 'sales@gulfrst.com',
  projectEmail: 'project@gulfrst.com',
  mapsHref: 'https://maps.google.com/?q=Al+Jubail+35712+Saudi+Arabia',
  footerSummary:
    'Reliable Saudi supplier of laboratory equipment, scientific instruments, industrial consumables, spare parts, and specialised chemicals aligned with Vision 2030.',
} as const;

export const ASSETS = {
  logo: '/images/brand/gulf-resource-logo.png',
  heroIndustrialLab:
    '/images/hero/hero-industrial-lab.png',
  aboutFacility:
    '/images/hero/about-facility.png',
  catLabEquipment:
    '/images/categories/laboratory-equipment.png',
  catLabInstruments:
    '/images/categories/laboratory-tools-instruments.png',
  catLabConsumables:
    '/images/categories/laboratory-consumables.png',
  catIndustrialChemicals:
    '/images/categories/industrial-lab-chemicals.png',
  catSpareParts:
    '/images/categories/industrial-equipment-spare-parts.png',
  catValvesPipes:
    '/images/categories/industrial-valves-fittings-pipes.png',
  catSafetyMaterials:
    '/images/categories/industrial-safety-materials.png',
  catElectricalMaterials:
    '/images/categories/industrial-electrical-materials.png',
} as const;

export interface ServiceCategory {
  slug: string;
  href: string;
  navLabel: string;
  title: string;
  selectValue: string;
  homeSummary: string;
  servicesSummary: string;
  image: string;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    slug: 'laboratory-equipment',
    href: '/services/laboratory-equipment',
    navLabel: 'Lab Equipment',
    title: 'Laboratory Equipment',
    selectValue: 'Laboratory Equipment',
    homeSummary:
      '3D printers, industrial ovens, muffle furnaces, benchtop freeze dryers, and planetary ball mills.',
    servicesSummary:
      '3D printers, industrial ovens, laser cutting machines, wood crushers, ribbon mixers, muffle furnaces, benchtop freeze dryers, and planetary ball mills.',
    image: ASSETS.catLabEquipment,
  },
  {
    slug: 'laboratory-tools-instruments',
    href: '/services/laboratory-tools-instruments',
    navLabel: 'Lab Tools & Instruments',
    title: 'Laboratory Tools & Instruments',
    selectValue: 'Laboratory Tools & Instruments',
    homeSummary:
      'Analytical balances, tensile testers, tube furnaces, microscopes, and pH/mV meters.',
    servicesSummary:
      'Load cells, steel & PTFE moulds, laboratory reactors, tube furnaces, tensile testing equipment, analytical balances, microscopes, and pH meters.',
    image: ASSETS.catLabInstruments,
  },
  {
    slug: 'laboratory-consumables',
    href: '/services/laboratory-consumables',
    navLabel: 'Lab Consumables',
    title: 'Laboratory Consumables',
    selectValue: 'Laboratory Consumables',
    homeSummary:
      'Glassware, pipettes, petri dishes, filaments, desiccators, and daily laboratory supplies.',
    servicesSummary:
      '3D printer filaments, beakers, pipettes, measuring cylinders, glass vials, laboratory coats, desiccators, flasks, Petri dishes, and gas sampling bags.',
    image: ASSETS.catLabConsumables,
  },
  {
    slug: 'industrial-lab-chemicals',
    href: '/services/industrial-lab-chemicals',
    navLabel: 'Industrial Lab Chemicals',
    title: 'Industrial Lab Chemicals',
    selectValue: 'Industrial Lab Chemicals',
    homeSummary:
      'Acids, solvents, alkalis, and speciality chemicals for manufacturing and large-scale production.',
    servicesSummary:
      'Acids, solvents, alkalis, and speciality industrial chemicals for manufacturing, processing, and large-scale production.',
    image: ASSETS.catIndustrialChemicals,
  },
  {
    slug: 'industrial-equipment-spare-parts',
    href: '/services/industrial-equipment-spare-parts',
    navLabel: 'Industrial Equipment Spare Parts',
    title: 'Industrial Equipment Spare Parts',
    selectValue: 'Industrial Equipment Spare Parts',
    homeSummary:
      'Industrial bearings, seals, O-rings, shafts, gears, motors, and hydraulic components.',
    servicesSummary:
      'Bearings, seals, O-rings, springs, shafts, gears, motors, couplings, mechanical & hydraulic components, and industrial filters.',
    image: ASSETS.catSpareParts,
  },
  {
    slug: 'industrial-valves-fittings-pipes',
    href: '/services/industrial-valves-fittings-pipes',
    navLabel: 'Industrial Valves, Fittings & Pipes',
    title: 'Industrial Valves, Fittings, Fasteners & Pipes',
    selectValue: 'Industrial Valves, Fittings, Fasteners & Pipes',
    homeSummary:
      'Valves, fittings, fasteners, industrial pipes, workplace safety gear, and electrical materials.',
    servicesSummary:
      'Ball, gate, globe, check, butterfly, and instrumentation valves, pipe fittings, flanges, gaskets, bolts, nuts, and industrial pipes.',
    image: ASSETS.catValvesPipes,
  },
  {
    slug: 'industrial-safety-materials',
    href: '/services/industrial-safety-materials',
    navLabel: 'Industrial Safety Materials',
    title: 'Industrial Safety Materials',
    selectValue: 'Industrial Safety Materials',
    homeSummary:
      'Personal protective equipment and industrial site safety gear for plant and laboratory teams.',
    servicesSummary:
      'Safety helmets, eyewear, gloves, footwear, reflective jackets, safety harnesses, respiratory protection, fire extinguishers, and first-aid kits.',
    image: ASSETS.catSafetyMaterials,
  },
  {
    slug: 'industrial-electrical-materials',
    href: '/services/industrial-electrical-materials',
    navLabel: 'Industrial Electrical Materials',
    title: 'Industrial Electrical Materials',
    selectValue: 'Industrial Electrical Materials',
    homeSummary:
      'Electrical testing instruments, cables, switches, panels, and power enclosures.',
    servicesSummary:
      'Digital multimeters, insulation testers, electrical cables, switches, circuit breakers, distribution boards, control panels, and enclosures.',
    image: ASSETS.catElectricalMaterials,
  },
];

export const HOME_CORE_SERVICES = [
  {
    title: 'Laboratory Equipment',
    description:
      '3D printers, industrial ovens, muffle furnaces, benchtop freeze dryers, and planetary ball mills.',
    href: '/services/laboratory-equipment',
    image: ASSETS.catLabEquipment,
    alt: 'Laboratory Equipment',
  },
  {
    title: 'Laboratory Tools & Instruments',
    description:
      'Analytical balances, tensile testers, tube furnaces, microscopes, and pH/mV meters.',
    href: '/services/laboratory-tools-instruments',
    image: ASSETS.catLabInstruments,
    alt: 'Laboratory Tools and Instruments',
  },
  {
    title: 'Laboratory Consumables',
    description:
      'Glassware, pipettes, petri dishes, filaments, desiccators, and daily laboratory supplies.',
    href: '/services/laboratory-consumables',
    image: ASSETS.catLabConsumables,
    alt: 'Laboratory Consumables',
  },
  {
    title: 'Industrial Lab Chemicals',
    description:
      'Acids, solvents, alkalis, and speciality chemicals for manufacturing and large-scale production.',
    href: '/services/industrial-lab-chemicals',
    image: ASSETS.catIndustrialChemicals,
    alt: 'Industrial Lab Chemicals',
  },
  {
    title: 'Industrial Spare Parts',
    description:
      'Industrial bearings, seals, O-rings, shafts, gears, motors, and hydraulic components.',
    href: '/services/industrial-equipment-spare-parts',
    image: ASSETS.catSpareParts,
    alt: 'Industrial Spare Parts',
  },
  {
    title: 'Industrial Materials Supply',
    description:
      'Valves, fittings, fasteners, industrial pipes, workplace safety gear, and electrical materials.',
    href: '/services/industrial-valves-fittings-pipes',
    image: ASSETS.catValvesPipes,
    alt: 'Industrial Materials Supply',
  },
];

export const FEATURED_CATEGORIES = [
  {
    title: 'Thermal & Analytical Equipment',
    href: '/services/laboratory-equipment',
    image: ASSETS.catLabEquipment,
    alt: 'Representative Laboratory Equipment',
  },
  {
    title: 'Precision Lab Instruments',
    href: '/services/laboratory-tools-instruments',
    image: ASSETS.catLabInstruments,
    alt: 'Representative Precision Instruments',
  },
  {
    title: 'Valves, Fittings & Pipes',
    href: '/services/industrial-valves-fittings-pipes',
    image: ASSETS.catValvesPipes,
    alt: 'Industrial Valves and Pipes',
  },
  {
    title: 'Industrial Spare Parts',
    href: '/services/industrial-equipment-spare-parts',
    image: ASSETS.catSpareParts,
    alt: 'Industrial Spare Parts',
  },
  {
    title: 'Industrial Safety Materials',
    href: '/services/industrial-safety-materials',
    image: ASSETS.catSafetyMaterials,
    alt: 'Industrial Safety Materials',
  },
  {
    title: 'Electrical Components',
    href: '/services/industrial-electrical-materials',
    image: ASSETS.catElectricalMaterials,
    alt: 'Industrial Electrical Components',
  },
];

export interface ClientItem {
  name: string;
  alt: string;
  sector: string;
  logo: string;
  compactHeight?: boolean;
  featuredOnHome?: boolean;
}

export const CLIENTS: ClientItem[] = [
  {
    name: 'KFUPM',
    alt: 'KFUPM — King Fahd University of Petroleum & Minerals',
    sector: 'Academic & Research',
    logo: '/images/clients/kfupm.png',
    featuredOnHome: true,
  },
  {
    name: 'TASNEE',
    alt: 'TASNEE',
    sector: 'Petrochemicals',
    logo: '/images/clients/tasnee.png',
    compactHeight: true,
    featuredOnHome: true,
  },
  {
    name: 'Saudi Aramco',
    alt: 'Saudi Aramco',
    sector: 'Oil & Gas',
    logo: '/images/clients/saudi-aramco.png',
    featuredOnHome: true,
  },
  {
    name: "Ma'aden",
    alt: "Ma'aden",
    sector: 'Mining & Metals',
    logo: '/images/clients/maaden.png',
    compactHeight: true,
    featuredOnHome: true,
  },
  {
    name: 'Samsung',
    alt: 'Samsung',
    sector: 'Engineering & EPC',
    logo: '/images/clients/samsung.png',
    featuredOnHome: true,
  },
  {
    name: 'Al Faris',
    alt: 'Al Faris',
    sector: 'Industrial Services',
    logo: '/images/clients/al-faris.png',
    featuredOnHome: true,
  },
  {
    name: 'ALTEMA',
    alt: 'ALTEMA',
    sector: 'Industrial Contracting',
    logo: '/images/clients/altema.png',
    compactHeight: true,
  },
  {
    name: 'Al Rushaid Construction Co., Ltd.',
    alt: 'Al Rushaid Construction Co., Ltd.',
    sector: 'Construction & Energy',
    logo: '/images/clients/al-rushaid-construction.png',
  },
  {
    name: 'Aljabr Laundry',
    alt: 'Aljabr Laundry',
    sector: 'Commercial Operations',
    logo: '/images/clients/aljabr-laundry.png',
  },
  {
    name: 'SISCO',
    alt: 'SISCO',
    sector: 'Infrastructure & Water',
    logo: '/images/clients/sisco.png',
  },
  {
    name: 'DILOGUE',
    alt: 'DILOGUE',
    sector: 'Industrial Partner',
    logo: '/images/clients/dilogue.png',
    compactHeight: true,
  },
  {
    name: 'Saudi Arabia Sankyu',
    alt: 'Saudi Arabia Sankyu',
    sector: 'Plant Logistics',
    logo: '/images/clients/saudi-arabia-sankyu.png',
    compactHeight: true,
  },
  {
    name: 'RB Hilton',
    alt: 'RB Hilton',
    sector: 'Industrial Services',
    logo: '/images/clients/rb-hilton.png',
  },
  {
    name: 'Al Qaryan Group',
    alt: 'Al Qaryan Group',
    sector: 'Manufacturing & Metals',
    logo: '/images/clients/al-qaryan-group.png',
    featuredOnHome: true,
  },
  {
    name: 'Rezayat Group',
    alt: 'Rezayat Group',
    sector: 'Energy & Trading',
    logo: '/images/clients/rezayat-group.png',
    compactHeight: true,
    featuredOnHome: true,
  },
];

export const HOME_CLIENTS_ORDER = [
  'Saudi Aramco',
  'KFUPM',
  'TASNEE',
  "Ma'aden",
  'Samsung',
  'Al Faris',
  'Al Qaryan Group',
  'Rezayat Group',
];

export const INDUSTRIES = [
  { name: 'Oil & Gas', icon: 'Droplets' },
  { name: 'Petrochemicals', icon: 'FlaskConical' },
  { name: 'Construction', icon: 'HardHat' },
  { name: 'Manufacturing', icon: 'Factory' },
  { name: 'Energy', icon: 'Zap' },
  { name: 'Water Treatment', icon: 'Waves' },
  { name: 'Infrastructure', icon: 'Building2' },
] as const;

export const WHY_CHOOSE_US = [
  {
    title: 'Reliable Sourcing',
    description:
      'Trusted global and regional supply networks for laboratory and plant requirements.',
    icon: 'BadgeCheck',
  },
  {
    title: 'Consistent Product Quality',
    description:
      'Materials and equipment selected to meet strict operational and testing standards.',
    icon: 'Award',
  },
  {
    title: 'Broad Product Portfolio',
    description:
      'Eight specialised divisions covering instruments, chemicals, spares, valves, safety, and electrical.',
    icon: 'Package',
  },
  {
    title: 'Timely Delivery',
    description:
      'Coordinated logistics from Al Jubail supporting project schedules across Saudi Arabia.',
    icon: 'Truck',
  },
  {
    title: 'Industrial Expertise',
    description:
      'Technical procurement guidance for academic labs, EPC contractors, and plant teams.',
    icon: 'Compass',
  },
  {
    title: 'Long-Term Partnerships',
    description:
      'Dedicated B2B account support built on transparency, responsiveness, and trust.',
    icon: 'Handshake',
  },
] as const;

export const OUR_APPROACH = [
  {
    step: 'STEP 01',
    title: 'Understand Customer Requirements',
    description:
      'Evaluate technical, operational, and scheduling needs for each project or lab.',
  },
  {
    step: 'STEP 02',
    title: 'Identify Suitable Products and Solutions',
    description:
      'Match equipment, instruments, and materials to exact application standards.',
  },
  {
    step: 'STEP 03',
    title: 'Source Quality Materials',
    description:
      'Procure dependable products from vetted manufacturers and industrial suppliers.',
  },
  {
    step: 'STEP 04',
    title: 'Support Delivery and Long-Term Partnerships',
    description:
      'Coordinate timely delivery and ongoing supply continuity across Saudi Arabia.',
  },
] as const;

export interface LabEquipmentItem {
  name: string;
  description: string;
  icon:
    | 'Box'
    | 'Flame'
    | 'Cog'
    | 'Recycle'
    | 'Blend'
    | 'Filter'
    | 'Settings'
    | 'Dna'
    | 'Wind'
    | 'Snowflake'
    | 'Thermometer'
    | 'Cylinder'
    | 'Sparkles'
    | 'Gauge'
    | 'RefreshCw'
    | 'CircleDot'
    | 'Activity';
}

export const LAB_EQUIPMENT_ITEMS: LabEquipmentItem[] = [
  {
    name: '3D Printers',
    description:
      'Industrial and academic additive manufacturing systems for rapid prototyping.',
    icon: 'Box',
  },
  {
    name: 'Industrial Ovens',
    description: 'High-capacity thermal curing, aging, and material testing ovens.',
    icon: 'Flame',
  },
  {
    name: 'Laser Cutting Machines',
    description: 'Precision CNC laser systems for laboratory specimen fabrication.',
    icon: 'Cog',
  },
  {
    name: 'Wood Crushers',
    description: 'Sample size-reduction crushers for biomass and material labs.',
    icon: 'Recycle',
  },
  {
    name: 'Ribbon Mixers',
    description: 'Uniform dry powder and granule blending for pilot-scale batches.',
    icon: 'Blend',
  },
  {
    name: 'Sieves',
    description: 'Precision stainless-steel test sieves for particle size distribution.',
    icon: 'Filter',
  },
  {
    name: 'Automatic Grinding Machines',
    description: 'Metallographic and mineralogical sample preparation grinders.',
    icon: 'Settings',
  },
  {
    name: 'Electrospinning Machines',
    description: 'Nanofiber fabrication systems for membrane and polymer research.',
    icon: 'Dna',
  },
  {
    name: 'Air Convection Drying Ovens',
    description: 'Forced-air circulation drying ovens with controlled temperature uniformity.',
    icon: 'Wind',
  },
  {
    name: 'Benchtop Freeze Dryers',
    description: 'Compact lyophilizers for biological, chemical, and food research.',
    icon: 'Snowflake',
  },
  {
    name: 'Muffle Furnaces',
    description: 'High-temperature ashing, sintering, and heat-treatment furnaces.',
    icon: 'Thermometer',
  },
  {
    name: 'Steel Tanks',
    description: 'Corrosion-resistant stainless steel storage and process vessels.',
    icon: 'Cylinder',
  },
  {
    name: 'Powder Measurement Kits',
    description: 'Flowability, bulk density, and tap density testing kits.',
    icon: 'Sparkles',
  },
  {
    name: 'Testo 350 Flue Analysers',
    description: 'Combustion gas and emissions monitoring analysers for industrial plants.',
    icon: 'Gauge',
  },
  {
    name: 'Table-top Planetary Ball Mills',
    description: 'High-energy fine grinding and mechanical alloying mills.',
    icon: 'RefreshCw',
  },
  {
    name: 'Commercial Stand Mixers',
    description:
      'Heavy-duty laboratory and pilot-plant mixing equipment for sample preparation.',
    icon: 'CircleDot',
  },
  {
    name: 'Rotating Beam Fatigue Testers',
    description: 'Cyclic bending fatigue evaluation for metallic and structural alloys.',
    icon: 'Activity',
  },
];

export type InstrumentFilter = 'all' | 'testing' | 'thermal' | 'analytical' | 'moulds';

export const INSTRUMENT_FILTERS: { id: InstrumentFilter; label: string }[] = [
  { id: 'all', label: 'All Instruments' },
  { id: 'testing', label: 'Testing & Mechanical' },
  { id: 'thermal', label: 'Thermal, Vacuum & Reactors' },
  { id: 'analytical', label: 'Analytical & Optical' },
  { id: 'moulds', label: 'Moulds, Frames & Support' },
];

export interface InstrumentItem {
  name: string;
  category: Exclude<InstrumentFilter, 'all'>;
}

export const LAB_INSTRUMENTS: InstrumentItem[] = [
  { name: 'Acrylic Frames', category: 'moulds' },
  { name: 'Load Cells', category: 'testing' },
  { name: 'Steel Moulds', category: 'moulds' },
  { name: 'PTFE Moulds', category: 'moulds' },
  { name: 'Flexure & Compression Devices', category: 'testing' },
  { name: 'Laboratory Reactors', category: 'thermal' },
  { name: 'Tube Furnaces', category: 'thermal' },
  { name: 'Nitrogen Tanks', category: 'thermal' },
  { name: 'Jade Polishing Machines', category: 'testing' },
  { name: 'Vacuum Degassing Mixers', category: 'thermal' },
  { name: 'Vacuum Sealing Assemblies', category: 'thermal' },
  { name: 'Tensile Testing Equipment', category: 'testing' },
  { name: 'Mass Flow Meters', category: 'analytical' },
  { name: 'Analytical Balances', category: 'analytical' },
  { name: 'Differential Pressure Meters', category: 'analytical' },
  { name: 'Thermostatic Water Baths', category: 'thermal' },
  { name: 'Air Entrainment Meters', category: 'testing' },
  { name: 'Flow Tables', category: 'testing' },
  { name: 'Microscopes', category: 'analytical' },
  { name: 'Digital Microscope Cameras', category: 'analytical' },
  { name: 'Pneumatic Compressors', category: 'moulds' },
  { name: 'Magnetic Hotplate Stirrers', category: 'thermal' },
  { name: 'Ultrasonic Cleaners', category: 'moulds' },
  { name: 'pH Meters', category: 'analytical' },
  { name: 'Syringe Pumps', category: 'analytical' },
  { name: 'Multimeters', category: 'analytical' },
  { name: 'Dehumidifiers', category: 'moulds' },
];

export const LAB_CONSUMABLES: string[] = [
  '3D Printer Filaments',
  'Tweezers',
  'Beakers',
  'Pipettes',
  'Glass Measuring Cylinders',
  'Squeeze Bottles',
  'Conical Tubes',
  'Mortar and Pestle',
  'Glass Vials',
  'Magnetic Stirring Bars',
  'Micro Steel Fibre',
  'Thermocouple Thermometers',
  'Diamond Compounds',
  'Polishing Pads',
  'Laboratory Coats',
  'Digital Verniers',
  'Glass Powder, Beads and Grit',
  'Glass Desiccators',
  'Flasks and Burettes',
  'Spatulas',
  'Laboratory Thermometers',
  'Glass Wool',
  'Microscope Slides and Coverslips',
  'Petri Dishes',
  'Parafilm',
  'Weighing Paper',
  'pH Test Strips',
  'Gas Sampling Bags',
];

export const INDUSTRIAL_CHEMICALS = [
  {
    name: 'Acids',
    description:
      'Laboratory and industrial mineral and organic acids for analytical testing, surface preparation, and process applications.',
    icon: 'FlaskConical',
  },
  {
    name: 'Solvents',
    description:
      'Laboratory and industrial process solvents packaged for safe plant, analytical, and research handling.',
    icon: 'Droplets',
  },
  {
    name: 'Alkalis',
    description:
      'Caustic and alkaline reagents for pH control, water treatment, titration, and industrial processing.',
    icon: 'TestTube2',
  },
  {
    name: 'Speciality Industrial Chemicals',
    description:
      'Speciality chemical supplies supporting manufacturing, petrochemical processing, and large-scale production.',
    icon: 'Factory',
  },
] as const;

export interface ProductCardItem {
  name: string;
  image: string;
  subCategory?: string;
}

export const SPARE_PARTS_ITEMS: ProductCardItem[] = [
  {
    name: 'Bearings',
    image:
      '/images/products/spare-parts/bearings.png',
  },
  {
    name: 'Seals',
    image:
      '/images/products/spare-parts/seals.png',
  },
  {
    name: 'O-Rings',
    image:
      '/images/products/spare-parts/o-rings.png',
  },
  {
    name: 'Springs',
    image:
      '/images/products/spare-parts/springs.png',
  },
  {
    name: 'Shafts',
    image:
      '/images/products/spare-parts/shafts.png',
  },
  {
    name: 'Gears',
    image:
      '/images/products/spare-parts/gears.png',
  },
  {
    name: 'Motors',
    image:
      '/images/products/spare-parts/motors.png',
  },
  {
    name: 'Couplings',
    image:
      '/images/products/spare-parts/couplings.png',
  },
  {
    name: 'Mechanical Components',
    image:
      '/images/products/spare-parts/mechanical-components.png',
  },
  {
    name: 'Hydraulic Components',
    image:
      '/images/products/spare-parts/hydraulic-components.png',
  },
  {
    name: 'Industrial Filters',
    image:
      '/images/products/spare-parts/industrial-filters.png',
  },
  {
    name: 'Related Spare Parts',
    image:
      '/images/products/spare-parts/related-spare-parts.png',
  },
];

export const VALVES_GROUPS: {
  title: string;
  enquiryLabel: string;
  items: ProductCardItem[];
}[] = [
  {
    title: 'Valves',
    enquiryLabel: 'Enquire About Valves',
    items: [
      {
        name: 'Ball Valves',
        image:
          '/images/products/valves-fittings-pipes/ball-valves.png',
      },
      {
        name: 'Gate Valves',
        image:
          '/images/products/valves-fittings-pipes/gate-valves.png',
      },
      {
        name: 'Globe Valves',
        image:
          '/images/products/valves-fittings-pipes/globe-valves.png',
      },
      {
        name: 'Check Valves',
        image:
          '/images/products/valves-fittings-pipes/check-valves.png',
      },
      {
        name: 'Butterfly Valves',
        image:
          '/images/products/valves-fittings-pipes/butterfly-valves.png',
      },
      {
        name: 'Instrumentation Valves',
        image:
          '/images/products/valves-fittings-pipes/instrumentation-valves.png',
      },
    ],
  },
  {
    title: 'Fittings',
    enquiryLabel: 'Enquire About Fittings',
    items: [
      {
        name: 'Pipe Fittings',
        image:
          '/images/products/valves-fittings-pipes/pipe-fittings.png',
      },
      {
        name: 'Elbows',
        image:
          '/images/products/valves-fittings-pipes/elbows.png',
      },
      {
        name: 'Tees',
        image:
          '/images/products/valves-fittings-pipes/tees.png',
      },
      {
        name: 'Reducers',
        image:
          '/images/products/valves-fittings-pipes/reducers.png',
      },
      {
        name: 'Connectors',
        image:
          '/images/products/valves-fittings-pipes/connectors.png',
      },
    ],
  },
  {
    title: 'Flanges & Accessories',
    enquiryLabel: 'Enquire About Flanges & Gaskets',
    items: [
      {
        name: 'Flanges',
        image:
          '/images/products/valves-fittings-pipes/flanges.png',
      },
      {
        name: 'Gaskets',
        image:
          '/images/products/valves-fittings-pipes/gaskets.png',
      },
    ],
  },
  {
    title: 'Fasteners',
    enquiryLabel: 'Enquire About Fasteners',
    items: [
      {
        name: 'Bolts & Nuts',
        image:
          '/images/products/valves-fittings-pipes/bolts-and-nuts.png',
      },
      {
        name: 'Threaded Rods',
        image:
          '/images/products/valves-fittings-pipes/threaded-rods.png',
      },
    ],
  },
  {
    title: 'Pipes',
    enquiryLabel: 'Enquire About Pipes',
    items: [
      {
        name: 'Industrial Pipes',
        image:
          '/images/products/valves-fittings-pipes/industrial-pipes.png',
      },
    ],
  },
];

export const SAFETY_ITEMS: ProductCardItem[] = [
  {
    name: 'Safety Helmets',
    image:
      '/images/products/safety/safety-helmets.png',
  },
  {
    name: 'Protective Eyewear',
    image:
      '/images/products/safety/protective-eyewear.png',
  },
  {
    name: 'Face Shields',
    image:
      '/images/products/safety/face-shields.png',
  },
  {
    name: 'Gloves',
    image:
      '/images/products/safety/gloves.png',
  },
  {
    name: 'Safety Footwear',
    image:
      '/images/products/safety/safety-footwear.png',
  },
  {
    name: 'Reflective Jackets',
    image:
      '/images/products/safety/reflective-jackets.png',
  },
  {
    name: 'Safety Harnesses',
    image:
      '/images/products/safety/safety-harnesses.png',
  },
  {
    name: 'Hearing Protection',
    image:
      '/images/products/safety/hearing-protection.png',
  },
  {
    name: 'Respiratory Protection',
    image:
      '/images/products/safety/respiratory-protection.png',
  },
  {
    name: 'Welding Helmets',
    image:
      '/images/products/safety/welding-helmets.png',
  },
  {
    name: 'Fire Extinguishers',
    image:
      '/images/products/safety/fire-extinguishers.png',
  },
  {
    name: 'First-Aid Kits',
    image:
      '/images/products/safety/first-aid-kits.png',
  },
  {
    name: 'Traffic Cones',
    image:
      '/images/products/safety/traffic-cones-and-site-markers.png',
  },
  {
    name: 'Warning Tapes',
    image:
      '/images/products/safety/warning-tapes.png',
  },
  {
    name: 'Safety Accessories',
    image:
      '/images/products/safety/safety-accessories.png',
  },
];

export const ELECTRICAL_ITEMS: ProductCardItem[] = [
  {
    name: 'Digital Multimeters',
    subCategory: 'Testing & Measuring',
    image:
      '/images/products/electrical/digital-multimeters.png',
  },
  {
    name: 'Insulation Testers',
    subCategory: 'Testing & Measuring',
    image:
      '/images/products/electrical/insulation-testers.png',
  },
  {
    name: 'Electrical Measuring Instruments',
    subCategory: 'Testing & Measuring',
    image:
      '/images/products/electrical/electrical-measuring-instruments.png',
  },
  {
    name: 'Electrical Cables',
    subCategory: 'Cables & Accessories',
    image:
      '/images/products/electrical/electrical-cables.png',
  },
  {
    name: 'Cable Accessories',
    subCategory: 'Cables & Accessories',
    image:
      '/images/products/electrical/cable-accessories.png',
  },
  {
    name: 'Industrial Switches',
    subCategory: 'Switches & Protection',
    image:
      '/images/products/electrical/industrial-switches-sockets.png',
  },
  {
    name: 'Industrial Sockets',
    subCategory: 'Switches & Protection',
    image:
      '/images/products/electrical/industrial-switches-sockets.png',
  },
  {
    name: 'Circuit Breakers',
    subCategory: 'Switches & Protection',
    image:
      '/images/products/electrical/circuit-breakers.png',
  },
  {
    name: 'Electrical Panels',
    subCategory: 'Panels & Enclosures',
    image:
      '/images/products/electrical/electrical-control-panels.png',
  },
  {
    name: 'Distribution Boards',
    subCategory: 'Panels & Enclosures',
    image:
      '/images/products/electrical/distribution-boards.png',
  },
  {
    name: 'Control Panels',
    subCategory: 'Panels & Enclosures',
    image:
      '/images/products/electrical/electrical-control-panels.png',
  },
  {
    name: 'Electrical Enclosures',
    subCategory: 'Panels & Enclosures',
    image:
      '/images/products/electrical/electrical-enclosures.png',
  },
  {
    name: 'Related Electrical Components',
    subCategory: 'Industrial Components',
    image:
      '/images/products/electrical/related-electrical-components.png',
  },
];

export function buildQuoteHref(category: string, product?: string): string {
  const params = new URLSearchParams();
  params.set('category', category);
  if (product) params.set('product', product);
  return `/contact-us?${params.toString()}#quote-form`;
}
