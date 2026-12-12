export const BUSINESS = {
  legalName: 'V-Will Engineering Private Limited',
  shortName: 'V-Will Engineering',
  tagline: 'Built on Experience. Engineered for Excellence.',
  domain: 'www.vwillengineering.com',
  url: 'https://www.vwillengineering.com',
  email: 'vwillengineering@gmail.com',
  phoneDisplay: '+91 89712 12228',
  phoneHref: 'tel:+918971212228',
  whatsappHref:
    'https://wa.me/918971212228?text=Hello%20V-Will%20Engineering%2C%20I%20would%20like%20to%20discuss%20a%20commercial%20project%20requirement%20in%20Tamil%20Nadu.',
  locationSummary: 'Chennai, Tamil Nadu',
  experienceStatement: '43+ years of combined engineering experience',
  experienceShort: '43+ Years',
  projectCount: '179+',
  serviceCount: '11',
  logoOriginalPath: '/assets/aistudio/image_2cc38c01.png',
  heroImagePath: '/src/assets/images/hero_commercial_building_1797072580351.jpg',
};

export interface ServiceItem {
  id: string;
  slug: string;
  index: string;
  name: string;
  tamilName: string;
  shortBenefit: string;
  category: 'Construction' | 'Renovation' | 'Flooring' | 'Waterproofing' | 'Infrastructure';
  imagePath?: string;
  diagramType?: 'joint-filling' | 'granite-tiles' | 'plumbing' | 'road-work' | 'false-ceiling';
  imageAlt: string;
  whoNeedsIt: string;
  summary: string;
  typicalApplications: string[];
  scopeOfWork: string[];
  costFactors: string[];
  faqs: { q: string; a: string }[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'commercial-construction',
    slug: 'commercial-construction',
    index: '01',
    name: 'Commercial Construction',
    tamilName: 'வணிக கட்டிட கட்டுமானம்',
    shortBenefit: 'End-to-end civil structure and building works for offices, retail, factories and warehouses.',
    category: 'Construction',
    imagePath: '/src/assets/images/service_commercial_construction_1797072580306.jpg',
    imageAlt: 'Illustrative reinforced concrete commercial building frame under organised civil construction',
    whoNeedsIt:
      'Business owners, commercial plot owners, industrial promoters and institutional heads planning a new commercial or industrial building in Tamil Nadu.',
    summary:
      'We execute structured commercial building works from foundation and RCC framing through masonry, plastering and coordinated finishing stages with clear stage-wise supervision.',
    typicalApplications: [
      'Commercial office and retail complexes',
      'Industrial sheds, factories and logistics warehouses',
      'Showrooms, clinics and institutional blocks',
      'Commercial floor additions and structural extensions',
    ],
    scopeOfWork: [
      'Site preparation, excavation and foundation works',
      'Reinforced concrete (RCC) columns, beams and slab works',
      'Blockwork, brickwork, plastering and elevation readiness',
      'Coordination with waterproofing, plumbing, flooring and interiors',
    ],
    costFactors: [
      'Total built-up area (sq. ft.) and number of floors',
      'Soil condition, foundation depth and structural drawing specification',
      'Material grade choices and finishing level',
      'Site access, district logistics and project schedule',
    ],
    faqs: [
      {
        q: 'Do you handle both structure and finishing works for a commercial building?',
        a: 'Yes. Because V-Will Engineering covers 11 service categories including waterproofing, flooring, plumbing, interiors and pavers, our team can coordinate civil construction and finishing under one point of contact.',
      },
      {
        q: 'How do you estimate commercial construction cost?',
        a: 'Cost depends on built-up area, structural drawings, soil conditions and finish specifications. We review your drawings or inspect the site before sharing a clear scope-based estimate.',
      },
    ],
  },
  {
    id: 'renovation',
    slug: 'renovation',
    index: '02',
    name: 'Renovation',
    tamilName: 'கட்டிட புதுப்பித்தல்',
    shortBenefit: 'Upgrade ageing offices, shops, factories and commercial floors with planned disruption control.',
    category: 'Renovation',
    imagePath: '/src/assets/images/service_renovation_interiors_1797072583642.jpg',
    imageAlt: 'Illustrative renovated modern commercial office interior with clean flooring and lighting',
    whoNeedsIt:
      'Commercial building owners and tenants upgrading older properties, modifying layouts for new business use, or repairing wear and seepage damage.',
    summary:
      'We inspect existing building conditions first, then plan phased civil, structural, waterproofing, flooring and interior renovation so your property becomes safe, modern and functional again.',
    typicalApplications: [
      'Commercial office and showroom modernisation',
      'Old retail or warehouse layout conversion',
      'Structural repair, replastering and facade refreshment',
      'Multi-floor commercial building upgrades prior to leasing',
    ],
    scopeOfWork: [
      'Existing site condition review and phased work plan',
      'Controlled dismantling, civil modifications and wall re-alignment',
      'Plumbing, electrical coordination, plastering and painting readiness',
      'New flooring, false ceiling and interior finishing integration',
    ],
    costFactors: [
      'Age and structural condition of the existing building',
      'Extent of dismantling, civil repair and concealed utility replacement',
      'Whether the building is occupied and requires phased or night-shift work',
      'Selected finishing materials and total renovation area',
    ],
    faqs: [
      {
        q: 'Can renovation be planned while part of the commercial building stays operational?',
        a: 'Yes, where site safety permits, we plan zone-by-zone execution so your team knows exact timelines and access boundaries in advance.',
      },
      {
        q: 'Why is a site visit important before a renovation estimate?',
        a: 'Hidden plumbing wear, terrace dampness or uneven sub-floors cannot be priced accurately on a phone call. A site assessment prevents unexpected mid-project surprises.',
      },
    ],
  },
  {
    id: 'waterproofing',
    slug: 'waterproofing',
    index: '03',
    name: 'Waterproofing',
    tamilName: 'நீர் கசிவு தடுப்பு (Waterproofing)',
    shortBenefit: 'Stop roof leakage, wall dampness and basement seepage with root-cause civil treatment.',
    category: 'Waterproofing',
    imagePath: '/src/assets/images/service_waterproofing_1797072579621.jpg',
    imageAlt: 'Illustrative commercial rooftop terrace treated with smooth white elastomeric waterproofing membrane',
    whoNeedsIt:
      'Commercial property owners, factory managers and facility heads facing terrace leakage, ceiling damp patches, wet-area seepage or water tank leaks.',
    summary:
      'Instead of temporary surface coats, we trace moisture entry points, prepare the concrete substrate properly, and apply suitable chemical or membrane waterproofing systems built for Tamil Nadu heat and monsoon cycles.',
    typicalApplications: [
      'Commercial terrace and flat RCC roof waterproofing',
      'Basement, lift pit and underground sump protection',
      'Overhead water tank and wet-area waterproofing',
      'External wall crack sealing and monsoon dampness control',
    ],
    scopeOfWork: [
      'Moisture path inspection, slope check and crack identification',
      'Mechanical surface cleaning, loose layer removal and crack grouting',
      'Elastomeric, acrylic, PU or crystalline waterproofing system application',
      'Parapet junction sealing, drainage outlet detailing and water ponding check',
    ],
    costFactors: [
      'Total area to be treated (sq. ft.) and location (roof, tank, basement or wall)',
      'Condition of existing screed, tiles or previous failed coatings',
      'Choice of waterproofing chemistry and protective screed requirement',
      'Accessibility and working height at the site',
    ],
    faqs: [
      {
        q: 'Will waterproofing stop leakage permanently without breaking terrace tiles?',
        a: 'It depends on how trapped moisture has damaged the underlying screed. During site assessment, our engineers tell you honestly whether non-invasive treatment works or if screed repair is required.',
      },
      {
        q: 'Can waterproofing be carried out before monsoon season?',
        a: 'Yes. Dry weather provides the strongest bonding and curing conditions, so planning terrace waterproofing ahead of heavy rain is strongly recommended.',
      },
    ],
  },
  {
    id: 'epoxy-coating',
    slug: 'epoxy-coating',
    index: '04',
    name: 'Epoxy Coating',
    tamilName: 'தொழிற்சாலை எபாக்சி ஃப்ளோரிங்',
    shortBenefit: 'Dust-free, chemical-resistant, heavy-duty floors for factories, warehouses and workshops.',
    category: 'Flooring',
    imagePath: '/src/assets/images/service_epoxy_flooring_1797072582023.jpg',
    imageAlt: 'Illustrative seamless green and grey industrial epoxy warehouse floor with crisp aisle markings',
    whoNeedsIt:
      'Factory owners, warehouse operators, pharma/food units, automotive workshops and commercial parking managers needing durable, easy-to-clean industrial floors.',
    summary:
      'We prepare concrete slabs mechanically, repair cracks and joints, and install multi-coat or self-leveling epoxy flooring systems tailored to forklift traffic, abrasion and hygiene requirements.',
    typicalApplications: [
      'Manufacturing shop floors and assembly bays',
      'Logistics warehouses and storage aisles',
      'Commercial workshops, service bays and parking decks',
      'Clean operational zones, labs and packing areas',
    ],
    scopeOfWork: [
      'Concrete moisture check, diamond grinding / mechanical scarification',
      'Floor crack filling, undulating patch repair and joint preparation',
      'Epoxy primer, intermediate screed coat and self-leveling or roll-coat top finish',
      'Safety bay markings, pedestrian walkways and curing handover',
    ],
    costFactors: [
      'Required thickness (500 micron roll-coat vs 1mm–3mm self-leveling system)',
      'Existing concrete slab flatness, oil contamination and crack repair volume',
      'Total floor area and safety line-marking scope',
      'Special performance needs such as anti-skid or chemical resistance',
    ],
    faqs: [
      {
        q: 'How long does an epoxy floor take before forklifts can move on it?',
        a: 'Foot traffic is typically possible after initial cure, while heavy trolley or forklift loads require full chemical curing. Exact turnaround depends on thickness and floor area and is confirmed before work starts.',
      },
      {
        q: 'Can you apply epoxy over an old dusted concrete factory floor?',
        a: 'Yes, provided the slab is structurally sound and properly ground, cleaned and primed. Surface preparation is the key step we never skip.',
      },
    ],
  },
  {
    id: 'interior-works',
    slug: 'interior-works',
    index: '05',
    name: 'Interior Work',
    tamilName: 'வணிக உள் வடிவமைப்பு பணிகள்',
    shortBenefit: 'Functional, durable commercial office, retail and workspace interiors built to schedule.',
    category: 'Renovation',
    imagePath: '/src/assets/images/service_renovation_interiors_1797072583642.jpg',
    imageAlt: 'Illustrative modern commercial office interior with glass cabins, modular ceiling and granite floors',
    whoNeedsIt:
      'Office owners, commercial tenants, showrooms, clinics and institutions needing practical, well-finished working spaces.',
    summary:
      'We deliver commercial interior execution covering partitions, workstations, reception zones, storage, wall panelling and lighting coordination—built for daily heavy commercial use.',
    typicalApplications: [
      'Corporate offices, cabins and conference rooms',
      'Retail showrooms and customer reception lounges',
      'Clinics, training centres and institutional interiors',
      'Complete warm-shell commercial fit-outs',
    ],
    scopeOfWork: [
      'Space layout coordination with civil, electrical and HVAC points',
      'Gypsum, aluminium and toughened-glass partition installation',
      'Commercial carpentry, storage cabinetry and reception counters',
      'Wall finishes, acoustic treatments and final cleaning handover',
    ],
    costFactors: [
      'Carpet area and layout complexity (open plan vs partitioned cabins)',
      'Material specifications (glass, laminates, veneers, hardware grade)',
      'Scope of electrical, HVAC and ceiling integration',
      'Handover timeline and site working hour permissions',
    ],
    faqs: [
      {
        q: 'Do you execute interiors from architect drawings as well as turnkey scopes?',
        a: 'Yes. We work smoothly with your architect or consultant drawings, or help structure practical commercial specifications during scope review.',
      },
    ],
  },
  {
    id: 'construction-joint-filling',
    slug: 'construction-joint-filling',
    index: '06',
    name: 'Construction Joint Filling',
    tamilName: 'கட்டுமான இணைப்பு சீலிங் பணிகள்',
    shortBenefit: 'Seal expansion and control joints to stop slab edge chipping and water entry.',
    category: 'Waterproofing',
    diagramType: 'joint-filling',
    imageAlt: 'Technical cross-section diagram of concrete slab expansion joint with backer rod and elastomeric sealant',
    whoNeedsIt:
      'Warehouse owners, factory facilities, commercial complexes and concrete yard operators experiencing cracked slab edges or leaking expansion joints.',
    summary:
      'Concrete slabs expand and contract with temperature and load. We clean, prime and fill expansion and construction joints using elastomeric polysulphide, PU or epoxy joint systems that flex without tearing.',
    typicalApplications: [
      'Industrial warehouse concrete floor control joints',
      'Building terrace and podium expansion joints',
      'External concrete yards and loading dock aprons',
      'Precast panel and structural movement joints',
    ],
    scopeOfWork: [
      'Saw-cutting, debris removal and joint edge cleaning',
      'Backing rod installation to achieve proper width-to-depth ratio',
      'Primer application along joint faces for strong adhesion',
      'Precision gunning and tooling of PU, polysulphide or semi-rigid epoxy sealant',
    ],
    costFactors: [
      'Total running length (running metres) and joint width/depth',
      'Type of sealant required (flexible movement vs forklift load-bearing)',
      'Condition of damaged concrete joint edges needing nosing repair',
      'Site height or operational access restrictions',
    ],
    faqs: [
      {
        q: 'Why do warehouse floor joints break under forklifts?',
        a: 'Unfilled or brittle joints leave concrete edges unsupported. Installing proper semi-rigid joint fillers protects slab edges from spalling under hard trolley wheels.',
      },
    ],
  },
  {
    id: 'granite-tiles-work',
    slug: 'granite-tiles-work',
    index: '07',
    name: 'Granite & Tiles Work',
    tamilName: 'கிரானைட் & டைல்ஸ் பணிகள்',
    shortBenefit: 'Precision-levelled granite, vitrified tile and heavy-duty cladding for commercial areas.',
    category: 'Flooring',
    diagramType: 'granite-tiles',
    imageAlt: 'Architectural detail diagram of commercial granite slab and vitrified tile levelling with epoxy grout',
    whoNeedsIt:
      'Commercial complexes, offices, showrooms, institutions and building owners needing clean, long-lasting stone and tile finishes.',
    summary:
      'We execute laser-checked floor levelling, granite staircase fabrication, lobby cladding and commercial vitrified tiling using proper adhesives, spacers and stain-resistant grouting.',
    typicalApplications: [
      'Commercial lobbies, corridors and high-footfall office floors',
      'Granite staircases, lift facia and reception counters',
      'Commercial washroom wall and anti-skid floor tiling',
      'Showroom display floors and external stone cladding',
    ],
    scopeOfWork: [
      'Sub-floor levelling, slope checking and surface preparation',
      'Precision cutting, alignment and adhesive/mortar laying',
      'Granite edge polishing, nosing and staircase skirting',
      'Epoxy or cementitious grouting and post-laying protection',
    ],
    costFactors: [
      'Stone or tile size, thickness and laying pattern',
      'Sub-floor preparation and screed levelling needs',
      'Adhesive and epoxy grout specification',
      'Labour scope only vs full supply-and-install requirement',
    ],
    faqs: [
      {
        q: 'How do you prevent hollow sounds and tile popping in commercial floors?',
        a: 'Proper sub-floor cleaning, full-bed notched trowel adhesive coverage and perimeter movement joints prevent air voids and thermal tenting.',
      },
    ],
  },
  {
    id: 'plumbing',
    slug: 'plumbing',
    index: '08',
    name: 'Plumbing',
    tamilName: 'வணிக பிளம்பிங் பணிகள்',
    shortBenefit: 'Reliable commercial water supply, drainage, pipeline and sanitary engineering.',
    category: 'Infrastructure',
    diagramType: 'plumbing',
    imageAlt: 'Technical schematic diagram of commercial water supply risers, pressure testing and drainage network',
    whoNeedsIt:
      'Commercial buildings, factories, offices, institutional blocks and renovation sites requiring dependable, pressure-tested water and drainage networks.',
    summary:
      'We plan and install commercial supply lines, concealed piping, sanitary fixtures, stormwater and sewage drainage systems with methodical pressure testing prior to wall or floor closure.',
    typicalApplications: [
      'Multi-floor commercial washroom and pantry plumbing',
      'Overhead tank, sump and booster pump line connections',
      'Commercial drainage, inspection chambers and rainwater down-takes',
      'Replacement of corroded or leaking lines during building renovation',
    ],
    scopeOfWork: [
      'Pipeline routing for CPVC, UPVC, SWR and GI/HDPE lines',
      'Valve, manifold, pump and sanitary fixture installation',
      'Hydrostatic pressure testing and leak verification before concealing',
      'Drainage slope alignment and inspection chamber integration',
    ],
    costFactors: [
      'Number of washrooms, floors and total pipeline run length',
      'Pipe material class, pump capacity and sanitary fixture brand',
      'New construction installation vs breaking/replacing concealed lines',
      'External drainage chamber and municipal connection distance',
    ],
    faqs: [
      {
        q: 'Do you test concealed plumbing lines before tiling or plastering?',
        a: 'Yes. Pressure checking lines before closing walls or floors is a standard quality checkpoint to avoid hidden seepage later.',
      },
    ],
  },
  {
    id: 'road-works',
    slug: 'road-works',
    index: '09',
    name: 'Road Work',
    tamilName: 'சாலை மற்றும் வளாக பாதை பணிகள்',
    shortBenefit: 'Durable internal concrete and bitumen roads for industrial parks, campuses and layouts.',
    category: 'Infrastructure',
    diagramType: 'road-work',
    imageAlt: 'Civil engineering cross-section diagram of compacted subgrade, GSB, WMM and commercial road surface layers',
    whoNeedsIt:
      'Factory campuses, logistics parks, commercial complexes, institutions and developers building or repairing internal access roads and loading yards.',
    summary:
      'Long-lasting roads start beneath the surface. We build properly graded and compacted sub-bases, stormwater camber and durable concrete (CC) or bituminous wearing surfaces designed for commercial vehicle axle loads.',
    typicalApplications: [
      'Factory and warehouse internal heavy-vehicle approach roads',
      'Commercial complex driveways and parking aprons',
      'Institutional campus roads and drainage shoulders',
      'Resurfacing and strengthening of damaged internal roads',
    ],
    scopeOfWork: [
      'Earthwork grading, sub-grade compaction and level surveying',
      'Granular Sub-Base (GSB) and Wet Mix Macadam (WMM) laying',
      'Rigid concrete road (PQC/CC) or bituminous surface execution',
      'Side drainage, shoulder finishing and kerb integration',
    ],
    costFactors: [
      'Expected vehicle load (passenger cars vs heavy commercial trucks)',
      'Road length, width and soil bearing condition',
      'Choice of rigid concrete pavement vs bitumen surface',
      'Stormwater drain and utility duct crossing requirements',
    ],
    faqs: [
      {
        q: 'Should an industrial loading yard use concrete or bitumen road work?',
        a: 'For frequent heavy-truck turning, stationary container loads or oil spill zones, concrete roads generally last longer. We advise based on your vehicle traffic and budget.',
      },
    ],
  },
  {
    id: 'paver-kerb-stone',
    slug: 'paver-kerb-stone',
    index: '10',
    name: 'Paver & Kerb Stone Laying',
    tamilName: 'பேவர் பிளாக் & கெர்ப் ஸ்டோன் பணிகள்',
    shortBenefit: 'Levelled interlocking pavers and precast kerbs for parking, walkways and driveways.',
    category: 'Infrastructure',
    imagePath: '/src/assets/images/service_road_paver_infra_1797072583035.jpg',
    imageAlt: 'Illustrative finished commercial campus driveway with interlocking grey paver blocks and concrete kerb stones',
    whoNeedsIt:
      'Commercial buildings, showrooms, warehouses, petrol bunks, schools and office campuses needing tidy, heavy-duty external paving.',
    summary:
      'We prevent sinking and uneven pavers by compacting the base layer properly, setting firm concrete kerb edge restraints, and locking high-strength pavers with plate-compacted joint sand.',
    typicalApplications: [
      'Commercial building frontage and customer parking bays',
      'Heavy-duty warehouse yards and container turning areas',
      'Campus walkways, landscaping borders and road medians',
      'Precast concrete kerb stone edging and rainwater channels',
    ],
    scopeOfWork: [
      'Base excavation, aggregate spreading and mechanical compaction',
      'Precast kerb stone alignment with concrete haunching for edge lock',
      'Bedding sand screeding and interlocking paver laying to slope',
      'Plate vibratory compaction and fine joint sand filling',
    ],
    costFactors: [
      'Paver thickness and grade (60mm light traffic vs 80mm–100mm heavy commercial)',
      'Existing ground condition and base preparation depth',
      'Total square-foot area and linear kerb stone length',
      'Pattern complexity and drainage grating integration',
    ],
    faqs: [
      {
        q: 'Why do paver blocks sink after rain in many commercial yards?',
        a: 'Sinking happens when the sub-base is poorly compacted or edge kerb stones are missing. Proper base compaction, drainage slope and concrete-backed kerbs keep pavers level.',
      },
    ],
  },
  {
    id: 'false-ceiling',
    slug: 'false-ceiling',
    index: '11',
    name: 'False Ceiling',
    tamilName: 'வணிக ஃபால்ஸ் சீலிங் பணிகள்',
    shortBenefit: 'Clean gypsum, grid and acoustic ceilings that conceal services and improve lighting.',
    category: 'Renovation',
    diagramType: 'false-ceiling',
    imageAlt: 'Architectural cross-section diagram of suspended commercial false ceiling grid, acoustic panels and LED recess',
    whoNeedsIt:
      'Offices, commercial showrooms, hospitals, institutions and renovated commercial floors seeking neat overhead finishes and better AC efficiency.',
    summary:
      'We install precision-levelled gypsum board, modular mineral-fibre grid and acoustic metal ceilings coordinated cleanly with LED lighting, AC diffusers and sprinkler points.',
    typicalApplications: [
      'Corporate offices, meeting rooms and reception halls',
      'Retail stores, clinics and commercial showrooms',
      'Modular grid ceilings for easy above-ceiling cable/AC access',
      'Acoustic ceiling treatments for conference and training spaces',
    ],
    scopeOfWork: [
      'Laser-levelled framing layout and GI suspension grid installation',
      'Gypsum board, calcium silicate or modular acoustic tile fixing',
      'Cut-outs and reinforcement for lights, AC vents and access traps',
      'Joint taping, putty finishing and painting-ready handover',
    ],
    costFactors: [
      'Ceiling system type (modular 2x2 grid vs seamless gypsum vs acoustic)',
      'Ceiling height, slab soffit condition and scaffolding needs',
      'Cove lighting profiles, bulkhead drops and acoustic insulation',
      'Total area and coordination with electrical/HVAC contractors',
    ],
    faqs: [
      {
        q: 'Which false ceiling is better for a commercial office—grid or gypsum?',
        a: 'Modular 2x2 grid ceilings allow quick maintenance access to AC ducts and wiring, while gypsum ceilings give a smooth modern finish for receptions and executive cabins. Many offices combine both.',
      },
    ],
  },
];

export interface ProblemTile {
  id: string;
  problemTitle: string;
  plainDescription: string;
  matchedServiceSlug: string;
  matchedServiceName: string;
}

export const CUSTOMER_PROBLEMS: ProblemTile[] = [
  {
    id: 'new-building',
    problemTitle: 'Planning a new commercial building?',
    plainDescription: 'Need one reliable team for civil structure, finishing and site coordination.',
    matchedServiceSlug: 'commercial-construction',
    matchedServiceName: 'Commercial Construction',
  },
  {
    id: 'renovation-needed',
    problemTitle: 'Old commercial building needs renovation?',
    plainDescription: 'Modernise layout, surfaces and utilities without losing control of schedule.',
    matchedServiceSlug: 'renovation',
    matchedServiceName: 'Renovation',
  },
  {
    id: 'water-leakage',
    problemTitle: 'Roof leakage or wall dampness?',
    plainDescription: 'Stop recurring terrace seepage and moisture damage at the source.',
    matchedServiceSlug: 'waterproofing',
    matchedServiceName: 'Waterproofing',
  },
  {
    id: 'damaged-floor',
    problemTitle: 'Dusting or damaged industrial floor?',
    plainDescription: 'Upgrade factory and warehouse concrete with seamless heavy-duty epoxy.',
    matchedServiceSlug: 'epoxy-coating',
    matchedServiceName: 'Epoxy Coating',
  },
  {
    id: 'interior-work',
    problemTitle: 'Need office or showroom interiors?',
    plainDescription: 'Functional partitions, cabins, false ceilings and durable workspace finishes.',
    matchedServiceSlug: 'interior-works',
    matchedServiceName: 'Interior Work',
  },
  {
    id: 'civil-finishes',
    problemTitle: 'Road, paver, tile, plumbing or ceiling work?',
    plainDescription: 'Coordinate specialist external and internal building works with one engineering team.',
    matchedServiceSlug: 'paver-kerb-stone',
    matchedServiceName: 'Specialist Engineering Services',
  },
];

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  category: 'Construction' | 'Renovation' | 'Flooring' | 'Waterproofing' | 'Infrastructure';
  region: string;
  scopeSummary: string;
  documentationNote: string;
  imagePath: string;
  imageAlt: string;
  challenge: string;
  scope: string[];
  approach: string;
  outcome: string;
  relatedServiceSlug: string;
}

/**
 * Per Section 04.07 and Section 12 claim-control rules:
 * Never fabricate client names, fake project names, or invented before/after metrics.
 * These are structured engineering scope reference templates across our service categories,
 * explicitly labelled as illustrative scope references awaiting client-approved project register photography.
 */
export const PROJECT_PORTFOLIO: ProjectCaseStudy[] = [
  {
    slug: 'multi-storey-commercial-structure-scope',
    title: 'Multi-Storey Commercial Building Civil & Finishing Scope',
    category: 'Construction',
    region: 'Chennai & Surrounding Belt',
    scopeSummary: 'RCC framing, masonry, waterproofing and coordinated building handover',
    documentationNote: 'Representative Scope Reference · Verified client register photos available on request',
    imagePath: '/src/assets/images/service_commercial_construction_1797072580306.jpg',
    imageAlt: 'Illustrative commercial RCC building structure representing civil construction methodology',
    challenge:
      'Commercial property owners frequently lose time and budget when structural civil contractors, waterproofing teams and finishing trades operate without shared supervision.',
    scope: [
      'Foundation and multi-level RCC frame execution',
      'Terrace waterproofing and external wall protection',
      'Commercial plumbing risers, granite common areas and façade readiness',
    ],
    approach:
      'V-Will Engineering structures work into stage-wise milestones with dedicated site supervision, material checks and coordinated handoffs between civil and finishing trades.',
    outcome:
      'Single-point accountability from structure to finishing, reducing rework between trades and keeping project scope transparent for the owner.',
    relatedServiceSlug: 'commercial-construction',
  },
  {
    slug: 'industrial-warehouse-epoxy-floor-scope',
    title: 'Industrial Factory & Warehouse Heavy-Duty Epoxy Flooring',
    category: 'Flooring',
    region: 'Coimbatore / Western Industrial Belt',
    scopeSummary: 'Concrete grinding, expansion joint filling and multi-coat epoxy floor system',
    documentationNote: 'Representative Scope Reference · Verified client register photos available on request',
    imagePath: '/src/assets/images/service_epoxy_flooring_1797072582023.jpg',
    imageAlt: 'Illustrative seamless industrial warehouse epoxy floor with safety walkway markings',
    challenge:
      'Dusting concrete slabs, oil stains and chipped expansion joints slow down forklift movement and create maintenance issues inside busy production units.',
    scope: [
      'Mechanical diamond grinding and slab oil-degreasing',
      'Construction joint cleaning and semi-rigid epoxy joint filling',
      'Primer, self-leveling epoxy topcoat and high-visibility aisle markings',
    ],
    approach:
      'Work is sequenced bay-by-bay to minimise disruption to plant schedules, focusing heavily on substrate moisture check and mechanical profiling before coating.',
    outcome:
      'Smooth, dust-free, easy-to-clean industrial floor designed to withstand daily trolley and forklift traffic.',
    relatedServiceSlug: 'epoxy-coating',
  },
  {
    slug: 'commercial-terrace-waterproofing-scope',
    title: 'Commercial Terrace Elastomeric Waterproofing & Slope Correction',
    category: 'Waterproofing',
    region: 'Chennai & Coastal Corridors',
    scopeSummary: 'Root-cause seepage inspection, crack grouting and UV-resistant membrane system',
    documentationNote: 'Representative Scope Reference · Verified client register photos available on request',
    imagePath: '/src/assets/images/service_waterproofing_1797072579621.jpg',
    imageAlt: 'Illustrative flat commercial rooftop treated with white heat-reflective waterproofing membrane',
    challenge:
      'Standing rainwater, hairline slab cracks and open parapet junctions cause persistent ceiling dampness that damages commercial interiors and electrical fittings.',
    scope: [
      'Removal of loose coatings and opening/grouting of structural hairline cracks',
      'Drainage outlet collar sealing and fillet formation at parapet walls',
      'Multi-coat elastomeric heat-reflective waterproofing membrane application',
    ],
    approach:
      'Every terrace is checked for ponding areas and moisture entry paths before treatment so the waterproofing layer bonds cleanly to sound concrete.',
    outcome:
      'Protected commercial roof slab with improved rainwater run-off and reduced indoor heat gain.',
    relatedServiceSlug: 'waterproofing',
  },
  {
    slug: 'commercial-office-renovation-interiors-scope',
    title: 'Commercial Office Floor Renovation, Granite & False Ceiling',
    category: 'Renovation',
    region: 'Trichy / Central Tamil Nadu Belt',
    scopeSummary: 'Civil layout upgrade, polished granite flooring, modular ceiling and interiors',
    documentationNote: 'Representative Scope Reference · Verified client register photos available on request',
    imagePath: '/src/assets/images/service_renovation_interiors_1797072583642.jpg',
    imageAlt: 'Illustrative renovated commercial office interior with glass partitions and false ceiling',
    challenge:
      'Ageing commercial buildings often suffer from outdated layouts, uneven floors, visible service wiring and poor lighting that limit business usability.',
    scope: [
      'Controlled dismantling and civil partition modification',
      'Concealed plumbing/utility upgrades and granite/vitrified tile laying',
      'Gypsum and modular false ceiling with toughened-glass office cabins',
    ],
    approach:
      'Civil repairs, ceiling grids and interior carpentry are sequenced under one engineering supervisor so finishes align cleanly without last-minute chipping.',
    outcome:
      'Modern, durable commercial workspace delivered with clear handover documentation and coordinated service access.',
    relatedServiceSlug: 'renovation',
  },
  {
    slug: 'commercial-campus-road-paver-kerb-scope',
    title: 'Commercial Campus Access Road, Interlocking Paver & Kerb Laying',
    category: 'Infrastructure',
    region: 'Madurai / Salem / Industrial Campuses',
    scopeSummary: 'Sub-base compaction, precast kerb restraint, interlocking pavers and approach road',
    documentationNote: 'Representative Scope Reference · Verified client register photos available on request',
    imagePath: '/src/assets/images/service_road_paver_infra_1797072583035.jpg',
    imageAlt: 'Illustrative finished commercial campus interlocking paver driveway and asphalt approach road',
    challenge:
      'Poorly compacted yards lead to sinking paver blocks, waterlogging near building entrances and broken road edges under delivery vehicles.',
    scope: [
      'Site grading, aggregate sub-base laying and vibratory compaction',
      'Concrete-backed precast kerb stone edging and stormwater slope setting',
      'Heavy-duty interlocking concrete pavers and internal approach road paving',
    ],
    approach:
      'Strict attention to sub-base thickness, drainage camber and firm kerb restraint ensures the paved surface holds level through heavy monsoon rains.',
    outcome:
      'Clean, safe, low-maintenance commercial frontage and dependable vehicle circulation across the campus.',
    relatedServiceSlug: 'paver-kerb-stone',
  },
];

export const WHY_CHOOSE_PILLARS = [
  {
    index: '01',
    title: '43+ Years of Combined Engineering Experience',
    description:
      'Practical field judgement built across 43+ years of combined engineering experience in commercial buildings, industrial floors and civil problem-solving.',
  },
  {
    index: '02',
    title: 'Structured Engineering & Quality Supervision',
    description:
      'Clear material specifications, stage-wise site checks and transparent handover methods—never vague shortcuts or unverified promises.',
  },
  {
    index: '03',
    title: 'Skilled Multi-Trade Workforce',
    description:
      'Dedicated civil, waterproofing, flooring, plumbing, road and interior execution crews trained for disciplined commercial work sites.',
  },
  {
    index: '04',
    title: '11 Specialist Services Under One Team',
    description:
      'Avoid chasing separate contractors for construction, waterproofing, epoxy, tiles, plumbing and pavers. Coordinate multiple scopes through one accountable team.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Share Your Requirement',
    description:
      'Tell us the service you need, your project location in Tamil Nadu and a quick summary of your building or site.',
  },
  {
    step: '02',
    title: 'Discuss With Our Engineering Team',
    description:
      'Our team connects with you by phone or WhatsApp to understand project stage, scope, drawings and expected start timing.',
  },
  {
    step: '03',
    title: 'Site Assessment & Scope Estimate',
    description:
      'Where required, we arrange a site review to evaluate actual ground conditions and prepare a clear scope-based estimate.',
  },
  {
    step: '04',
    title: 'Execution Plan & Schedule',
    description:
      'Once scope and specification are approved, we confirm material readiness, work schedule and site supervision plan.',
  },
];

export const LEADERSHIP = [
  {
    initials: 'MS',
    name: 'M. Srikanth',
    role: 'Director',
    focus: 'Commercial project direction, client accountability, technical scope review and delivery governance across Tamil Nadu.',
    photoStatus: 'Approved leadership portrait to be uploaded prior to production launch',
  },
  {
    initials: 'AM',
    name: 'A. Murugesan',
    role: 'Vice President',
    focus: 'Engineering operations, multi-service site supervision, quality controls and execution scheduling across specialist teams.',
    photoStatus: 'Approved leadership portrait to be uploaded prior to production launch',
  },
];

export interface RegionalCluster {
  id: string;
  name: string;
  belt: string;
  districts: string[];
  note: string;
  mapCoords: { x: number; y: number };
}

export const TAMIL_NADU_CLUSTERS: RegionalCluster[] = [
  {
    id: 'chennai',
    name: 'Chennai & Surrounding Belt',
    belt: 'North-East Corridor',
    districts: ['Chennai', 'Chengalpattu', 'Kanchipuram', 'Tiruvallur', 'Vellore'],
    note: 'Head office base in Chennai supporting commercial hubs, IT corridors, industrial estates and warehouses.',
    mapCoords: { x: 248, y: 66 },
  },
  {
    id: 'coimbatore',
    name: 'Coimbatore & Western Belt',
    belt: 'Western Industrial Corridor',
    districts: ['Coimbatore', 'Tiruppur', 'Erode', 'Pollachi'],
    note: 'Manufacturing units, textile & engineering factories, commercial complexes and industrial epoxy/civil projects.',
    mapCoords: { x: 86, y: 204 },
  },
  {
    id: 'salem',
    name: 'Salem, Erode & North-West Belt',
    belt: 'North-West Corridor',
    districts: ['Salem', 'Hosur / Krishnagiri', 'Namakkal', 'Dharmapuri'],
    note: 'Industrial parks, logistics facilities, commercial buildings and specialist infrastructure works.',
    mapCoords: { x: 144, y: 140 },
  },
  {
    id: 'trichy',
    name: 'Trichy & Central Belt',
    belt: 'Central Tamil Nadu',
    districts: ['Trichy (Tiruchirappalli)', 'Thanjavur', 'Karur', 'Pudukkottai'],
    note: 'Commercial properties, institutional buildings, renovation, waterproofing and external paving scopes.',
    mapCoords: { x: 175, y: 218 },
  },
  {
    id: 'madurai',
    name: 'Madurai & Southern Belt',
    belt: 'Southern Tamil Nadu',
    districts: ['Madurai', 'Tirunelveli', 'Thoothukudi', 'Dindigul', 'Virudhunagar'],
    note: 'Commercial construction, warehousing, waterproofing and specialist civil works subject to scope and schedule.',
    mapCoords: { x: 152, y: 310 },
  },
];

export const TAMIL_NADU_DISTRICTS = [
  'Chennai',
  'Chengalpattu',
  'Kanchipuram',
  'Tiruvallur',
  'Coimbatore',
  'Tiruppur',
  'Erode',
  'Salem',
  'Trichy (Tiruchirappalli)',
  'Madurai',
  'Hosur / Krishnagiri',
  'Vellore',
  'Thanjavur',
  'Tirunelveli',
  'Thoothukudi',
  'Dindigul',
  'Karur',
  'Namakkal',
  'Cuddalore',
  'Other District in Tamil Nadu',
];

export const BUDGET_BANDS = [
  'Below ₹5 lakh',
  '₹5–10 lakh',
  '₹10–25 lakh',
  '₹25–50 lakh',
  '₹50 lakh–₹1 crore',
  'Above ₹1 crore',
  'Not decided',
];

export const TIMELINE_OPTIONS = [
  'Immediately',
  'Within 30 days',
  'Within 1–3 months',
  'Planning for later',
  'Just researching',
];

export const PROJECT_TYPES = [
  'Commercial Building / Office',
  'Factory / Manufacturing Plant',
  'Warehouse / Logistics Unit',
  'Retail Showroom / Complex',
  'Hospital / School / Institution',
  'Commercial Layout / Campus Infrastructure',
  'Other Commercial Property',
];

export const CUSTOMER_ROLES = [
  'Business / Property Owner',
  'Director / Partner',
  'Facility / Project Manager',
  'Developer / Builder',
  'Architect / Consultant',
  'Authorised Representative',
];

export const HOMEPAGE_FAQS = [
  {
    q: 'What engineering services does V-Will Engineering provide?',
    a: 'V-Will Engineering Private Limited provides 11 commercial engineering services: Commercial Construction, Renovation, Waterproofing, Epoxy Coating, Interior Work, Construction Joint Filling, Granite & Tiles Work, Plumbing, Road Work, Paver & Kerb Stone Laying, and False Ceiling.',
  },
  {
    q: 'Which locations in Tamil Nadu do you serve?',
    a: 'Based in Chennai, we undertake commercial and industrial projects across major Tamil Nadu corridors including Chennai and surrounding districts, Coimbatore and the western belt, Salem–Erode–Hosur, Trichy and central districts, and Madurai and southern districts. Other districts across Tamil Nadu are considered subject to project scope and team availability.',
  },
  {
    q: 'What types of properties do you work on?',
    a: 'We focus on commercial and industrial properties including office buildings, retail complexes, factories, warehouses, workshops, clinics, institutional blocks and commercial campuses.',
  },
  {
    q: 'How does the quotation and site assessment process work?',
    a: 'Start by sharing your required service, project location and basic scope through the enquiry form, phone or WhatsApp. Our team discusses your need, arranges a site assessment where required, and prepares an estimate based on actual area, site condition and material specification. We do not issue guesswork instant quotes without understanding site reality.',
  },
  {
    q: 'What does "43+ years of combined engineering experience" mean?',
    a: 'It represents the combined hands-on civil and commercial engineering field experience of our leadership and core technical team across 179+ completed projects.',
  },
  {
    q: 'Can one team coordinate multiple works like waterproofing, flooring and interiors together?',
    a: 'Yes. Many commercial owners choose V-Will Engineering specifically to avoid managing multiple disconnected contractors. We review which of our 11 services apply to your building and plan a coordinated sequence.',
  },
  {
    q: 'How can I contact V-Will Engineering quickly?',
    a: 'You can submit the 2-step project enquiry form on this page, call +91 89712 12228 directly, message us on WhatsApp, or email vwillengineering@gmail.com.',
  },
];

export const TAMIL_SUPPORT_COPY = {
  eyebrow: '43+ ஆண்டுகள் ஒருங்கிணைந்த பொறியியல் அனுபவம்',
  heroSub:
    'தமிழ்நாடு முழுவதும் வணிக கட்டிட கட்டுமானம், புதுப்பித்தல், வாட்டர்ப்ரூஃபிங், எபாக்சி ஃப்ளோரிங் மற்றும் 11 சிறப்பு பொறியியல் சேவைகள் – ஒரே நம்பகமான குழு.',
  problemNote:
    'புதிய வணிக கட்டிடம், புதுப்பித்தல், கூரை நீர் கசிவு அல்லது தொழிற்சாலை தரை வேலை தேவையா? உங்கள் திட்ட விவரங்களைப் பகிருங்கள்.',
  formNote:
    'உங்கள் பெயர், மொபைல் எண், தேவைப்படும் சேவை மற்றும் மாவட்டத்தை மட்டும் முதலில் பகிருங்கள். எங்கள் பொறியியல் குழு உங்களைத் தொடர்பு கொள்ளும்.',
};
