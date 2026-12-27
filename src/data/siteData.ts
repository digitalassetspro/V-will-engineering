export type Lang = 'en' | 'ta';

export const BUSINESS = {
  legalName: 'V-Will Engineering Private Limited',
  shortName: 'V-Will Engineering',
  tagline: 'Built on Experience. Engineered for Excellence.',
  taglineTa: 'அனுபவத்தால் கட்டமைக்கப்பட்டது. தரத்திற்காக வடிவமைக்கப்பட்டது.',
  domain: 'www.vwillengineering.com',
  url: 'https://www.vwillengineering.com',
  email: 'murugesan@v-will.in',
  phoneDisplay: '+91 89711 22228',
  phoneHref: 'tel:+918971122228',
  whatsappNumber: '918971122228',
  whatsappHref:
    'https://wa.me/918971122228?text=Hello%20V-Will%20Engineering%2C%20I%20would%20like%20to%20discuss%20a%20commercial%20project%20requirement.',
  locationSummary: 'Chennai · Serving South India',
  locationSummaryTa: 'சென்னை · தென்னிந்தியா முழுவதும் சேவை',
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
  shortBenefitTa: string;
  category: 'Construction' | 'Renovation' | 'Flooring' | 'Waterproofing' | 'Infrastructure';
  categoryTa: string;
  imagePath?: string;
  diagramType?: 'joint-filling' | 'granite-tiles' | 'plumbing' | 'road-work' | 'false-ceiling';
  imageAlt: string;
  whoNeedsIt: string;
  whoNeedsItTa: string;
  summary: string;
  summaryTa: string;
  typicalApplications: string[];
  typicalApplicationsTa: string[];
  scopeOfWork: string[];
  scopeOfWorkTa: string[];
  costFactors: string[];
  costFactorsTa: string[];
  faqs: { q: string; qTa: string; a: string; aTa: string }[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'commercial-construction',
    slug: 'commercial-construction',
    index: '01',
    name: 'Commercial Construction',
    tamilName: 'வணிக கட்டிட கட்டுமானம்',
    shortBenefit:
      'End-to-end civil structure and building works for offices, retail, factories and warehouses.',
    shortBenefitTa:
      'அலுவலகங்கள், வணிக வளாகங்கள், தொழிற்சாலைகள் மற்றும் கிடங்குகளுக்கான முழுமையான கட்டுமானப் பணிகள்.',
    category: 'Construction',
    categoryTa: 'கட்டுமானம்',
    imagePath: '/src/assets/images/service_commercial_construction_1797072580306.jpg',
    imageAlt:
      'Illustrative reinforced concrete commercial building frame under organised civil construction',
    whoNeedsIt:
      'Business owners, commercial plot owners, industrial promoters and institutional heads planning a new commercial or industrial building in South India.',
    whoNeedsItTa:
      'தென்னிந்தியாவில் புதிய வணிக அல்லது தொழிற்சாலை கட்டிடம் கட்டத் திட்டமிடும் தொழில் அதிபர்கள், நில உரிமையாளர்கள் மற்றும் நிறுவனத் தலைவர்கள்.',
    summary:
      'We execute structured commercial building works from foundation and RCC framing through masonry, plastering and coordinated finishing stages with clear stage-wise supervision.',
    summaryTa:
      'அடித்தளம் மற்றும் ஆர்சிசி கட்டமைப்பு முதல் செங்கல் வேலை, பூச்சு மற்றும் இறுதி நிலைப் பணிகள் வரை தெளிவான கட்டம் வாரியான மேற்பார்வையுடன் செயல்படுத்துகிறோம்.',
    typicalApplications: [
      'Commercial office and retail complexes',
      'Industrial sheds, factories and logistics warehouses',
      'Showrooms, clinics and institutional blocks',
      'Commercial floor additions and structural extensions',
    ],
    typicalApplicationsTa: [
      'வணிக அலுவலகங்கள் மற்றும் விற்பனை வளாகங்கள்',
      'தொழிற்சாலைகள், ஷெட்கள் மற்றும் தளவாட கிடங்குகள்',
      'ஷோரூம்கள், மருத்துவமனைகள் மற்றும் கல்வி நிலையங்கள்',
      'கூடுதல் தளங்கள் மற்றும் கட்டமைப்பு விரிவாக்கங்கள்',
    ],
    scopeOfWork: [
      'Site preparation, excavation and foundation works',
      'Reinforced concrete (RCC) columns, beams and slab works',
      'Blockwork, brickwork, plastering and elevation readiness',
      'Coordination with waterproofing, plumbing, flooring and interiors',
    ],
    scopeOfWorkTa: [
      'நிலத் தயாரிப்பு, அகழ்வு மற்றும் அடித்தளப் பணிகள்',
      'ஆர்சிசி தூண்கள், பீம்கள் மற்றும் கூரை தளப் பணிகள்',
      'பிளாக்/செங்கல் கட்டுமானம், பூச்சு மற்றும் முகப்புத் தயாரிப்பு',
      'நீர் கசிவு தடுப்பு, பிளம்பிங், தரை மற்றும் உள் வடிவமைப்பு ஒருங்கிணைப்பு',
    ],
    costFactors: [
      'Total built-up area (sq. ft.) and number of floors',
      'Soil condition, foundation depth and structural drawing specification',
      'Material grade choices and finishing level',
      'Site access, South India regional logistics and project schedule',
    ],
    costFactorsTa: [
      'மொத்த கட்டுமானப் பரப்பளவு (சதுர அடி) மற்றும் தளங்களின் எண்ணிக்கை',
      'மண் தரம், அடித்தள ஆழம் மற்றும் பொறியியல் வரைபட விவரங்கள்',
      'பொருட்களின் தரம் மற்றும் இறுதிப் பூச்சு நிலை',
      'தள அணுகல், பிராந்திய தளவாடங்கள் மற்றும் கால அட்டவணை',
    ],
    faqs: [
      {
        q: 'Do you handle both structure and finishing works for a commercial building?',
        qTa: 'வணிக கட்டிடத்தின் கட்டமைப்பு மற்றும் இறுதி நிலைப் பணிகள் இரண்டையும் நீங்களே செய்கிறீர்களா?',
        a: 'Yes. Because V-Will Engineering covers 11 service categories including waterproofing, flooring, plumbing, interiors and pavers, our team can coordinate civil construction and finishing under one point of contact.',
        aTa: 'ஆம். நீர் கசிவு தடுப்பு, தரைப் பணிகள், பிளம்பிங், உள் வடிவமைப்பு மற்றும் பேவர் உள்ளிட்ட 11 சேவைப் பிரிவுகளையும் ஒரே குழு ஒருங்கிணைப்பதால் ஒற்றை பொறுப்புடன் செயல்படுகிறோம்.',
      },
      {
        q: 'How do you estimate commercial construction cost?',
        qTa: 'வணிக கட்டுமானச் செலவை எவ்வாறு மதிப்பிடுகிறீர்கள்?',
        a: 'Cost depends on built-up area, structural drawings, soil conditions and finish specifications. We review your drawings or inspect the site before sharing a clear scope-based estimate.',
        aTa: 'கட்டுமானப் பரப்பளவு, வரைபடம், மண் தரம் மற்றும் பொருள் தரத்தைப் பொறுத்து மதிப்பீடு மாறுபடும். வரைபடம் அல்லது நேரடி தள ஆய்வுக்குப் பிறகே தெளிவான மதிப்பீட்டை வழங்குகிறோம்.',
      },
    ],
  },
  {
    id: 'renovation',
    slug: 'renovation',
    index: '02',
    name: 'Renovation',
    tamilName: 'கட்டிட புதுப்பித்தல்',
    shortBenefit:
      'Upgrade ageing offices, shops, factories and commercial floors with planned disruption control.',
    shortBenefitTa:
      'பழைய அலுவலகங்கள், கடைகள், தொழிற்சாலைகள் மற்றும் வணிக தளங்களைத் திட்டமிட்டபடி நவீனப்படுத்துதல்.',
    category: 'Renovation',
    categoryTa: 'புதுப்பித்தல்',
    imagePath: '/src/assets/images/service_renovation_interiors_1797072583642.jpg',
    imageAlt:
      'Illustrative renovated modern commercial office interior with clean flooring and lighting',
    whoNeedsIt:
      'Commercial building owners and tenants upgrading older properties, modifying layouts for new business use, or repairing wear and seepage damage.',
    whoNeedsItTa:
      'பழைய வணிக சொத்துக்களை மேம்படுத்தும் உரிமையாளர்கள், புதிய பயன்பாட்டிற்கு ஏற்ப வடிவமைப்பை மாற்றும் நிறுவனங்கள் மற்றும் சேதங்களை சரிசெய்ய விரும்புவோர்.',
    summary:
      'We inspect existing building conditions first, then plan phased civil, structural, waterproofing, flooring and interior renovation so your property becomes safe, modern and functional again.',
    summaryTa:
      'தற்போதைய கட்டிட நிலையை முதலில் ஆய்வு செய்து, கட்டம் வாரியான சிவில், நீர் கசிவு தடுப்பு, தரை மற்றும் உள் வடிவமைப்பு புதுப்பித்தலைத் திட்டமிடுகிறோம்.',
    typicalApplications: [
      'Commercial office and showroom modernisation',
      'Old retail or warehouse layout conversion',
      'Structural repair, replastering and facade refreshment',
      'Multi-floor commercial building upgrades prior to leasing',
    ],
    typicalApplicationsTa: [
      'வணிக அலுவலகம் மற்றும் ஷோரூம் நவீனமயமாக்கல்',
      'பழைய கடை அல்லது கிடங்கு அமைப்பு மாற்றம்',
      'கட்டமைப்பு பழுதுபார்ப்பு, மறுபூச்சு மற்றும் முகப்பு மேம்பாடு',
      'வாடகைக்கு விடும் முன் பல மாடி கட்டிடத் தரம் உயர்த்தல்',
    ],
    scopeOfWork: [
      'Existing site condition review and phased work plan',
      'Controlled dismantling, civil modifications and wall re-alignment',
      'Plumbing, electrical coordination, plastering and painting readiness',
      'New flooring, false ceiling and interior finishing integration',
    ],
    scopeOfWorkTa: [
      'தள நிலை ஆய்வு மற்றும் கட்டம் வாரியான செயல் திட்டம்',
      'பாதுகாப்பான பிரிப்பு, சுவர் மாற்றங்கள் மற்றும் சிவில் பணிகள்',
      'பிளம்பிங், மின்சார ஒருங்கிணைப்பு மற்றும் பூச்சுப் பணிகள்',
      'புதிய தரை, ஃபால்ஸ் சீலிங் மற்றும் உள் அலங்கார இணைப்பு',
    ],
    costFactors: [
      'Age and structural condition of the existing building',
      'Extent of dismantling, civil repair and concealed utility replacement',
      'Whether the building is occupied and requires phased or night-shift work',
      'Selected finishing materials and total renovation area',
    ],
    costFactorsTa: [
      'தற்போதைய கட்டிடத்தின் வயது மற்றும் கட்டமைப்பு உறுதி',
      'பிரிப்பு மற்றும் மறைமுக குழாய்/கம்பி மாற்றங்களின் அளவு',
      'கட்டிடம் பயன்பாட்டில் இருந்தால் கட்டம் வாரியாக அல்லது இரவு நேரப் பணித் தேவை',
      'தேர்ந்தெடுக்கப்படும் பொருட்கள் மற்றும் மொத்த புதுப்பிப்புப் பரப்பளவு',
    ],
    faqs: [
      {
        q: 'Can renovation be planned while part of the commercial building stays operational?',
        qTa: 'வணிக கட்டிடம் செயல்பாட்டில் இருக்கும்போதே ஒரு பகுதியை மட்டும் புதுப்பிக்க முடியுமா?',
        a: 'Yes, where site safety permits, we plan zone-by-zone execution so your team knows exact timelines and access boundaries in advance.',
        aTa: 'ஆம், பாதுகாப்பு விதிமுறைகளுக்கு உட்பட்டு பகுதி வாரியாகப் பணிகளைப் பிரித்து, உங்கள் வணிகத்திற்கு இடையூறு குறையுமாறு செயல்படுத்துகிறோம்.',
      },
      {
        q: 'Why is a site visit important before a renovation estimate?',
        qTa: 'புதுப்பித்தல் மதிப்பீட்டிற்கு முன் தள ஆய்வு ஏன் அவசியம்?',
        a: 'Hidden plumbing wear, terrace dampness or uneven sub-floors cannot be priced accurately on a phone call. A site assessment prevents unexpected mid-project surprises.',
        aTa: 'மறைந்திருக்கும் குழாய் தேய்மானம், கூரை ஈரப்பதம் அல்லது தரை ஏற்றத்தாழ்வை தொலைபேசியில் துல்லியமாக கணிக்க முடியாது. நேரடி ஆய்வு தேவையற்ற செலவுகளைத் தவிர்க்கும்.',
      },
    ],
  },
  {
    id: 'waterproofing',
    slug: 'waterproofing',
    index: '03',
    name: 'Waterproofing',
    tamilName: 'நீர் கசிவு தடுப்பு',
    shortBenefit:
      'Stop roof leakage, wall dampness and basement seepage with root-cause civil treatment.',
    shortBenefitTa:
      'கூரை நீர் கசிவு, சுவர் ஈரப்பதம் மற்றும் அடித்தளக் கசிவை மூல காரணத்துடன் தடுத்தல்.',
    category: 'Waterproofing',
    categoryTa: 'நீர் கசிவு தடுப்பு',
    imagePath: '/src/assets/images/service_waterproofing_1797072579621.jpg',
    imageAlt:
      'Illustrative commercial rooftop terrace treated with smooth white elastomeric waterproofing membrane',
    whoNeedsIt:
      'Commercial property owners, factory managers and facility heads facing terrace leakage, ceiling damp patches, wet-area seepage or water tank leaks.',
    whoNeedsItTa:
      'மொட்டை மாடி கசிவு, கூரை ஈரத் திட்டுகள், கழிவறை கசிவு அல்லது தண்ணீர் தொட்டி கசிவால் பாதிக்கப்பட்ட வணிக மற்றும் தொழிற்சாலை நிர்வாகிகள்.',
    summary:
      'Instead of temporary surface coats, we trace moisture entry points, prepare the concrete substrate properly, and apply suitable chemical or membrane waterproofing systems built for South Indian heat and monsoon cycles.',
    summaryTa:
      'தற்காலிக பூச்சுகளுக்குப் பதிலாக, நீர் புகும் இடத்தைக் கண்டறிந்து கான்கிரீட் தளத்தை முறையாகத் தயாரித்து, தென்னிந்திய வெப்பம் மற்றும் பருவமழைக்கு ஏற்ப நிரந்தர சிகிச்சை அளிக்கிறோம்.',
    typicalApplications: [
      'Commercial terrace and flat RCC roof waterproofing',
      'Basement, lift pit and underground sump protection',
      'Overhead water tank and wet-area waterproofing',
      'External wall crack sealing and monsoon dampness control',
    ],
    typicalApplicationsTa: [
      'வணிக மொட்டை மாடி மற்றும் ஆர்சிசி கூரை நீர் கசிவு தடுப்பு',
      'அடித்தளம், லிஃப்ட் குழி மற்றும் கீழ்நிலைத் தொட்டி பாதுகாப்பு',
      'மேல்நிலைத் தண்ணீர் தொட்டி மற்றும் ஈரப் பகுதி சீலிங்',
      'வெளிப்புறச் சுவர் விரிசல் அடைப்பு மற்றும் மழைக்கால ஈரப் பாதுகாப்பு',
    ],
    scopeOfWork: [
      'Moisture path inspection, slope check and crack identification',
      'Mechanical surface cleaning, loose layer removal and crack grouting',
      'Elastomeric, acrylic, PU or crystalline waterproofing system application',
      'Parapet junction sealing, drainage outlet detailing and water ponding check',
    ],
    scopeOfWorkTa: [
      'ஈரப்பத வழி ஆய்வு, சரிவுச் சோதனை மற்றும் விரிசல் கண்டறிதல்',
      'இயந்திர சுத்திகரிப்பு, பழைய அடுக்கு நீக்கம் மற்றும் கிரவுட்டிங்',
      'எலாஸ்டோமெரிக், அக்ரிலிக், பியு அல்லது கிரிஸ்டலைன் பாதுகாப்புப் பூச்சு',
      'கைப்பிடிச் சுவர் இணைப்பு சீலிங் மற்றும் நீர் தேக்கச் சோதனை',
    ],
    costFactors: [
      'Total area to be treated (sq. ft.) and location (roof, tank, basement or wall)',
      'Condition of existing screed, tiles or previous failed coatings',
      'Choice of waterproofing chemistry and protective screed requirement',
      'Accessibility and working height at the site',
    ],
    costFactorsTa: [
      'சிகிச்சை செய்ய வேண்டிய மொத்த பரப்பளவு மற்றும் பகுதி (கூரை/தொட்டி/அடித்தளம்)',
      'தற்போதைய தளம் அல்லது பழைய தோல்வியுற்ற பூச்சின் நிலை',
      'ரசாயன பூச்சு வகை மற்றும் மேல் பாதுகாப்பு அடுக்கு தேவை',
      'வேலை செய்யும் உயரம் மற்றும் தள அணுகல்',
    ],
    faqs: [
      {
        q: 'Will waterproofing stop leakage permanently without breaking terrace tiles?',
        qTa: 'மொட்டை மாடி ஓடுகளை உடைக்காமல் நீர் கசிவை நிரந்தரமாகத் தடுக்க முடியுமா?',
        a: 'It depends on how trapped moisture has damaged the underlying screed. During site assessment, our engineers tell you honestly whether non-invasive treatment works or if screed repair is required.',
        aTa: 'ஓடுகளுக்கு அடியில் தேங்கியுள்ள ஈரத்தின் அளவைப் பொறுத்தது. நேரடி தள ஆய்விற்குப் பிறகு உடைக்காமல் சரிசெய்யலாமா அல்லது அடித்தளம் சரிசெய்ய வேண்டுமா என்பதைத் தெளிவாகக் கூறுவோம்.',
      },
      {
        q: 'Can waterproofing be carried out before monsoon season?',
        qTa: 'பருவமழை தொடங்குவதற்கு முன்பே வாட்டர்ப்ரூஃபிங் செய்யலாமா?',
        a: 'Yes. Dry weather provides the strongest bonding and curing conditions, so planning terrace waterproofing ahead of heavy rain is strongly recommended.',
        aTa: 'ஆம். வறண்ட வானிலை பூச்சு வலுவாக ஒட்டுவதற்கு மிகச் சிறந்தது. கனமழைக்கு முன்பே செய்வது மிகவும் பரிந்துரைக்கப்படுகிறது.',
      },
    ],
  },
  {
    id: 'epoxy-coating',
    slug: 'epoxy-coating',
    index: '04',
    name: 'Epoxy Coating',
    tamilName: 'தொழிற்சாலை எபாக்சி ஃப்ளோரிங்',
    shortBenefit:
      'Dust-free, chemical-resistant, heavy-duty floors for factories, warehouses and workshops.',
    shortBenefitTa:
      'தொழிற்சாலைகள், கிடங்குகள் மற்றும் பணிமனைகளுக்கான தூசியற்ற, உறுதியான எபாக்சி தரைப் பூச்சு.',
    category: 'Flooring',
    categoryTa: 'தரைப் பணிகள்',
    imagePath: '/src/assets/images/service_epoxy_flooring_1797072582023.jpg',
    imageAlt:
      'Illustrative seamless green and grey industrial epoxy warehouse floor with crisp aisle markings',
    whoNeedsIt:
      'Factory owners, warehouse operators, pharma/food units, automotive workshops and commercial parking managers needing durable, easy-to-clean industrial floors.',
    whoNeedsItTa:
      'தூய்மையான மற்றும் கனரக வாகனம் தாங்கும் தரை தேவைப்படும் தொழிற்சாலைகள், கிடங்குகள், மருந்து/உணவு நிறுவனங்கள் மற்றும் வாகனப் பணிமனைகள்.',
    summary:
      'We prepare concrete slabs mechanically, repair cracks and joints, and install multi-coat or self-leveling epoxy flooring systems tailored to forklift traffic, abrasion and hygiene requirements.',
    summaryTa:
      'கான்கிரீட் தரையை இயந்திரம் மூலம் தேய்த்து சமன் செய்து, விரிசல்களை அடைத்து, ஃபோர்க்லிஃப்ட் இயக்கம் மற்றும் சுகாதாரத் தேவைகளுக்கு ஏற்ப எபாக்சி தரை அமைக்கிறோம்.',
    typicalApplications: [
      'Manufacturing shop floors and assembly bays',
      'Logistics warehouses and storage aisles',
      'Commercial workshops, service bays and parking decks',
      'Clean operational zones, labs and packing areas',
    ],
    typicalApplicationsTa: [
      'உற்பத்தித் தளங்கள் மற்றும் அசெம்பிளி பகுதிகள்',
      'தளவாட கிடங்குகள் மற்றும் சேமிப்பு பாதைகள்',
      'வணிக பணிமனைகள், சர்வீஸ் மையங்கள் மற்றும் பார்க்கிங்',
      'ஆய்வகங்கள் மற்றும் பேக்கிங் பகுதிகள்',
    ],
    scopeOfWork: [
      'Concrete moisture check, diamond grinding / mechanical scarification',
      'Floor crack filling, undulating patch repair and joint preparation',
      'Epoxy primer, intermediate screed coat and self-leveling or roll-coat top finish',
      'Safety bay markings, pedestrian walkways and curing handover',
    ],
    scopeOfWorkTa: [
      'ஈரப்பத சோதனை மற்றும் டயமண்ட் கிரைண்டிங் மேற்பரப்பு தயாரிப்பு',
      'தரை விரிசல் அடைப்பு மற்றும் இணைப்புத் தயாரிப்பு',
      'எபாக்சி பிரைமர், இடைநிலை அடுக்கு மற்றும் செல்ஃப்-லெவலிங் மேல் பூச்சு',
      'பாதுகாப்புக் கோடுகள் வரைதல் மற்றும் பயன்பாட்டிற்கு ஒப்படைத்தல்',
    ],
    costFactors: [
      'Required thickness (500 micron roll-coat vs 1mm–3mm self-leveling system)',
      'Existing concrete slab flatness, oil contamination and crack repair volume',
      'Total floor area and safety line-marking scope',
      'Special performance needs such as anti-skid or chemical resistance',
    ],
    costFactorsTa: [
      'தேவைப்படும் தடிமன் (500 மைக்ரான் அல்லது 1–3 மிமீ செல்ஃப்-லெவலிங்)',
      'தற்போதைய கான்கிரீட் தரையின் சமநிலை, எண்ணெய் கறை மற்றும் விரிசல் அளவு',
      'மொத்த தரைப் பரப்பளவு மற்றும் பாதுகாப்புக் கோடு வேலைகள்',
      'வழுக்காத தன்மை அல்லது ரசாயன எதிர்ப்புத் தேவைகள்',
    ],
    faqs: [
      {
        q: 'How long does an epoxy floor take before forklifts can move on it?',
        qTa: 'எபாக்சி பூச்சு போட்ட எவ்வளவு நேரத்தில் ஃபோர்க்லிஃப்ட் வாகனங்களை இயக்கலாம்?',
        a: 'Foot traffic is typically possible after initial cure, while heavy trolley or forklift loads require full chemical curing. Exact turnaround depends on thickness and floor area and is confirmed before work starts.',
        aTa: 'ஆரம்ப உலர்வுக்குப் பிறகு நடக்கலாம்; ஆனால் கனரக வாகன இயக்கத்திற்கு முழு ரசாயன உலர்வு அவசியம். பணி தொடங்கும் முன்பே துல்லியமான நேரத்தை உறுதிசெய்கிறோம்.',
      },
      {
        q: 'Can you apply epoxy over an old dusted concrete factory floor?',
        qTa: 'பழைய தூசி படிந்த தொழிற்சாலை கான்கிரீட் தரையின் மீது எபாக்சி போட முடியுமா?',
        a: 'Yes, provided the slab is structurally sound and properly ground, cleaned and primed. Surface preparation is the key step we never skip.',
        aTa: 'ஆம், கான்கிரீட் தரை உறுதியாக இருந்து, முறையாக கிரைண்டிங் செய்து பிரைமர் பூசினால் சிறப்பாக ஒட்டும்.',
      },
    ],
  },
  {
    id: 'interior-works',
    slug: 'interior-works',
    index: '05',
    name: 'Interior Work',
    tamilName: 'வணிக உள் வடிவமைப்பு பணிகள்',
    shortBenefit:
      'Functional, durable commercial office, retail and workspace interiors built to schedule.',
    shortBenefitTa:
      'அலுவலகங்கள், ஷோரூம்கள் மற்றும் பணி இடங்களுக்கான உறுதியான, குறித்த நேரத்தில் முடிக்கும் உள் வடிவமைப்பு.',
    category: 'Renovation',
    categoryTa: 'புதுப்பித்தல்',
    imagePath: '/src/assets/images/service_renovation_interiors_1797072583642.jpg',
    imageAlt:
      'Illustrative modern commercial office interior with glass partitions, modular ceiling and granite floors',
    whoNeedsIt:
      'Office owners, commercial tenants, showrooms, clinics and institutions needing practical, well-finished working spaces.',
    whoNeedsItTa:
      'நடைமுறைக்கு ஏற்ற மற்றும் நேர்த்தியான பணிச்சூழல் தேவைப்படும் அலுவலகங்கள், ஷோரூம்கள், மருத்துவமனைகள் மற்றும் கல்வி நிறுவனங்கள்.',
    summary:
      'We deliver commercial interior execution covering partitions, workstations, reception zones, storage, wall panelling and lighting coordination—built for daily heavy commercial use.',
    summaryTa:
      'தடுப்புகள், பணி மேசைகள், வரவேற்புப் பகுதிகள், சேமிப்பு அலமாரிகள், சுவர் பேனலிங் மற்றும் மின் விளக்கு ஒருங்கிணைப்புடன் கூடிய வணிக உள் கட்டமைப்புப் பணிகளைச் செய்கிறோம்.',
    typicalApplications: [
      'Corporate offices, cabins and conference rooms',
      'Retail showrooms and customer reception lounges',
      'Clinics, training centres and institutional interiors',
      'Complete warm-shell commercial fit-outs',
    ],
    typicalApplicationsTa: [
      'நிறுவன அலுவலகங்கள், கேபின்கள் மற்றும் கூட்ட அரங்குகள்',
      'சில்லறை ஷோரூம்கள் மற்றும் வாடிக்கையாளர் வரவேற்பறைகள்',
      'மருத்துவ மையங்கள் மற்றும் பயிற்சி நிறுவனங்கள்',
      'முழுமையான வணிக உள் கட்டமைப்புப் பணிகள்',
    ],
    scopeOfWork: [
      'Space layout coordination with civil, electrical and HVAC points',
      'Gypsum, aluminium and toughened-glass partition installation',
      'Commercial carpentry, storage cabinetry and reception counters',
      'Wall finishes, acoustic treatments and final cleaning handover',
    ],
    scopeOfWorkTa: [
      'சிவில், மின்சாரம் மற்றும் ஏசி அமைப்புகளுடன் இட வடிவமைப்பு ஒருங்கிணைப்பு',
      'ஜிப்சம், அலுமினியம் மற்றும் டஃபன்ட் கண்ணாடி தடுப்பு அமைத்தல்',
      'வணிக மரவேலைகள், சேமிப்பு அலமாரிகள் மற்றும் வரவேற்பு மேசைகள்',
      'சுவர் பூச்சுகள், ஒலி தடுப்பு மற்றும் சுத்தமான ஒப்படைப்பு',
    ],
    costFactors: [
      'Carpet area and layout complexity (open plan vs partitioned cabins)',
      'Material specifications (glass, laminates, veneers, hardware grade)',
      'Scope of electrical, HVAC and ceiling integration',
      'Handover timeline and site working hour permissions',
    ],
    costFactorsTa: [
      'பயன்பாட்டுப் பரப்பளவு மற்றும் அறைப் பிரிப்புகளின் எண்ணிக்கை',
      'கண்ணாடி, லேமினேட் மற்றும் வன்பொருள் தரத் தேர்வுகள்',
      'மின்சாரம், ஏசி மற்றும் சீலிங் பணிகளின் இணைப்பு அளவு',
      'முடிக்க வேண்டிய கால அளவு மற்றும் பணி நேர அனுமதிகள்',
    ],
    faqs: [
      {
        q: 'Do you execute interiors from architect drawings as well as turnkey scopes?',
        qTa: 'கட்டடக் கலைஞர் வரைபடங்களின்படி உள் வடிவமைப்பு பணிகளைச் செய்கிறீர்களா?',
        a: 'Yes. We work smoothly with your architect or consultant drawings, or help structure practical commercial specifications during scope review.',
        aTa: 'ஆம். உங்கள் ஆர்க்கிடெக்ட் வரைபடங்களின்படியோ அல்லது எங்கள் நடைமுறை வணிக விவரக்குறிப்புகளின்படியோ துல்லியமாகச் செயல்படுத்துகிறோம்.',
      },
    ],
  },
  {
    id: 'construction-joint-filling',
    slug: 'construction-joint-filling',
    index: '06',
    name: 'Construction Joint Filling',
    tamilName: 'கட்டுமான இணைப்பு சீலிங் பணிகள்',
    shortBenefit:
      'Seal expansion and control joints to stop slab edge chipping and water entry.',
    shortBenefitTa:
      'கான்கிரீட் தள விளிம்புகள் உடைவதையும் நீர் புகுவதையும் தடுக்க இணைப்புகளை முறையாக சீல் செய்தல்.',
    category: 'Waterproofing',
    categoryTa: 'நீர் கசிவு தடுப்பு',
    diagramType: 'joint-filling',
    imageAlt:
      'Technical cross-section diagram of concrete slab expansion joint with backer rod and elastomeric sealant',
    whoNeedsIt:
      'Warehouse owners, factory facilities, commercial complexes and concrete yard operators experiencing cracked slab edges or leaking expansion joints.',
    whoNeedsItTa:
      'தள விளிம்பு உடைதல் அல்லது விரிவாக்க இணைப்புகளில் நீர் கசிவைச் சந்திக்கும் கிடங்குகள், தொழிற்சாலைகள் மற்றும் வணிக வளாகங்கள்.',
    summary:
      'Concrete slabs expand and contract with temperature and load. We clean, prime and fill expansion and construction joints using elastomeric polysulphide, PU or epoxy joint systems that flex without tearing.',
    summaryTa:
      'வெப்பம் மற்றும் எடையால் கான்கிரீட் தளங்கள் விரிவடைந்து சுருங்கும். இணைப்புகளை சுத்தம் செய்து பிரைமர் பூசி, நெகிழ்வுத்தன்மை கொண்ட பியு, பாலிசல்பைட் அல்லது எபாக்சி சீலன்ட் மூலம் அடைக்கிறோம்.',
    typicalApplications: [
      'Industrial warehouse concrete floor control joints',
      'Building terrace and podium expansion joints',
      'External concrete yards and loading dock aprons',
      'Precast panel and structural movement joints',
    ],
    typicalApplicationsTa: [
      'தொழிற்சாலை மற்றும் கிடங்கு கான்கிரீட் தரை இணைப்புகள்',
      'கட்டிட மொட்டை மாடி மற்றும் போடியம் விரிவாக்க இணைப்புகள்',
      'வெளிப்புற கான்கிரீட் முற்றங்கள் மற்றும் லோடிங் பகுதிகள்',
      'கட்டமைப்பு அசைவு இணைப்புகள்',
    ],
    scopeOfWork: [
      'Saw-cutting, debris removal and joint edge cleaning',
      'Backing rod installation to achieve proper width-to-depth ratio',
      'Primer application along joint faces for strong adhesion',
      'Precision gunning and tooling of PU, polysulphide or semi-rigid epoxy sealant',
    ],
    scopeOfWorkTa: [
      'இணைப்பு வெட்டுதல், தூசி நீக்கம் மற்றும் விளிம்பு சுத்திகரிப்பு',
      'சரியான ஆழ விகிதத்திற்காக பேக்கர் ராட் பொருத்துதல்',
      'வலுவான பிடிப்பிற்காக இணைப்புப் பக்கங்களில் பிரைமர் பூசுதல்',
      'பியு, பாலிசல்பைட் அல்லது எபாக்சி சீலன்ட்டைத் துல்லியமாக நிரப்புதல்',
    ],
    costFactors: [
      'Total running length (running metres) and joint width/depth',
      'Type of sealant required (flexible movement vs forklift load-bearing)',
      'Condition of damaged concrete joint edges needing nosing repair',
      'Site height or operational access restrictions',
    ],
    costFactorsTa: [
      'மொத்த இணைப்பு நீளம் (ரன்னிங் மீட்டர்) மற்றும் அகலம்/ஆழம்',
      'தேவைப்படும் சீலன்ட் வகை (நெகிழ்வுத் தன்மை அல்லது கனரக தரைத் தாங்கி)',
      'உடைந்த விளிம்புகளைச் சரிசெய்யும் தேவை',
      'தள உயரம் மற்றும் பணி அணுகல் கட்டுப்பாடுகள்',
    ],
    faqs: [
      {
        q: 'Why do warehouse floor joints break under forklifts?',
        qTa: 'கிடங்கு தரை இணைப்புகள் ஃபோர்க்லிஃப்ட் இயக்கத்தால் ஏன் உடைகின்றன?',
        a: 'Unfilled or brittle joints leave concrete edges unsupported. Installing proper semi-rigid joint fillers protects slab edges from spalling under hard trolley wheels.',
        aTa: 'நிரப்பப்படாத அல்லது உறுதியற்ற இணைப்புகள் விளிம்புகளைப் பலவீனப்படுத்துகின்றன. சரியான எபாக்சி/பியு நிரப்பிகள் சக்கரங்களின் அழுத்தத்திலிருந்து விளிம்புகளைக் காக்கும்.',
      },
    ],
  },
  {
    id: 'granite-tiles-work',
    slug: 'granite-tiles-work',
    index: '07',
    name: 'Granite & Tiles Work',
    tamilName: 'கிரானைட் & டைல்ஸ் பணிகள்',
    shortBenefit:
      'Precision-levelled granite, vitrified tile and heavy-duty cladding for commercial areas.',
    shortBenefitTa:
      'வணிகப் பகுதிகளுக்கான துல்லிய சமநிலை கிரானைட், விட்ரிஃபைட் டைல்ஸ் மற்றும் சுவர் ஒட்டும் பணிகள்.',
    category: 'Flooring',
    categoryTa: 'தரைப் பணிகள்',
    diagramType: 'granite-tiles',
    imageAlt:
      'Architectural detail diagram of commercial granite slab and vitrified tile levelling with epoxy grout',
    whoNeedsIt:
      'Commercial complexes, offices, showrooms, institutions and building owners needing clean, long-lasting stone and tile finishes.',
    whoNeedsItTa:
      'நீடித்து உழைக்கும் மற்றும் நேர்த்தியான கல் மற்றும் டைல்ஸ் தரை தேவைப்படும் வணிக வளாகங்கள், அலுவலகங்கள் மற்றும் ஷோரூம்கள்.',
    summary:
      'We execute laser-checked floor levelling, granite staircase fabrication, lobby cladding and commercial vitrified tiling using proper adhesives, spacers and stain-resistant grouting.',
    summaryTa:
      'லேசர் மூலம் தரை சமநிலைச் சரிபார்ப்பு, கிரானைட் படிக்கட்டுகள், வரவேற்பறை சுவர் கற்கள் மற்றும் எபாக்சி கிரவுட்டிங் உடன் கூடிய வணிக டைல்ஸ் பதிப்பைச் செய்கிறோம்.',
    typicalApplications: [
      'Commercial lobbies, corridors and high-footfall office floors',
      'Granite staircases, lift facia and reception counters',
      'Commercial washroom wall and anti-skid floor tiling',
      'Showroom display floors and external stone cladding',
    ],
    typicalApplicationsTa: [
      'வணிக வரவேற்பறைகள், நடைபாதைகள் மற்றும் அலுவலகத் தளங்கள்',
      'கிரானைட் படிக்கட்டுகள், லிஃப்ட் முகப்புகள் மற்றும் கவுண்டர்கள்',
      'வணிக கழிவறைச் சுவர் மற்றும் வழுக்காத தரை டைல்ஸ்',
      'ஷோரூம் தளங்கள் மற்றும் வெளிப்புற கல் பதிப்பு',
    ],
    scopeOfWork: [
      'Sub-floor levelling, slope checking and surface preparation',
      'Precision cutting, alignment and adhesive/mortar laying',
      'Granite edge polishing, nosing and staircase skirting',
      'Epoxy or cementitious grouting and post-laying protection',
    ],
    scopeOfWorkTa: [
      'அடித்தள சமன்பாடு, சரிவு சோதனை மற்றும் மேற்பரப்பு தயாரிப்பு',
      'துல்லிய வெட்டுதல், சீரமைப்பு மற்றும் பிசின்/கலவைப் பதிப்பு',
      'கிரானைட் விளிம்பு மெருகூட்டல் மற்றும் படிக்கட்டு ஓரப் பூச்சு',
      'கறை தடுப்பு எபாக்சி கிரவுட்டிங் மற்றும் பாதுகாப்பு',
    ],
    costFactors: [
      'Stone or tile size, thickness and laying pattern',
      'Sub-floor preparation and screed levelling needs',
      'Adhesive and epoxy grout specification',
      'Labour scope only vs full supply-and-install requirement',
    ],
    costFactorsTa: [
      'கல் அல்லது டைல்ஸ் அளவு, தடிமன் மற்றும் வடிவமைப்பு',
      'அடித்தளம் சமப்படுத்தும் வேலைத் தேவை',
      'பிசின் மற்றும் எபாக்சி கிரவுட் தரம்',
      'வேலைக் கூலி மட்டும் அல்லது பொருட்களுடன் கூடிய முழு ஒப்பந்தம்',
    ],
    faqs: [
      {
        q: 'How do you prevent hollow sounds and tile popping in commercial floors?',
        qTa: 'வணிகத் தளங்களில் டைல்ஸ் பெயர்ந்து வருவதையும் காலியான சத்தத்தையும் எவ்வாறு தடுக்கிறீர்கள்?',
        a: 'Proper sub-floor cleaning, full-bed notched trowel adhesive coverage and perimeter movement joints prevent air voids and thermal tenting.',
        aTa: 'சரியான அடித்தள சுத்தம், முழுமையான பிசின் பரவல் மற்றும் விளிம்பு இடைவெளி பராமரிப்பு மூலம் காற்று இடைவெளி ஏற்படாமல் தடுக்கிறோம்.',
      },
    ],
  },
  {
    id: 'plumbing',
    slug: 'plumbing',
    index: '08',
    name: 'Plumbing',
    tamilName: 'வணிக பிளம்பிங் பணிகள்',
    shortBenefit:
      'Reliable commercial water supply, drainage, pipeline and sanitary engineering.',
    shortBenefitTa:
      'வணிக கட்டிடங்களுக்கான நம்பகமான குடிநீர் விநியோகம், வடிகால் மற்றும் சுகாதாரக் குழாய் அமைப்பு.',
    category: 'Infrastructure',
    categoryTa: 'உள்கட்டமைப்பு',
    diagramType: 'plumbing',
    imageAlt:
      'Technical schematic diagram of commercial water supply risers, pressure testing and drainage network',
    whoNeedsIt:
      'Commercial buildings, factories, offices, institutional blocks and renovation sites requiring dependable, pressure-tested water and drainage networks.',
    whoNeedsItTa:
      'அழுத்த சோதனை செய்யப்பட்ட உறுதியான குடிநீர் மற்றும் கழிவுநீர் குழாய் அமைப்புகள் தேவைப்படும் வணிக கட்டிடங்கள் மற்றும் தொழிற்சாலைகள்.',
    summary:
      'We plan and install commercial supply lines, concealed piping, sanitary fixtures, stormwater and sewage drainage systems with methodical pressure testing prior to wall or floor closure.',
    summaryTa:
      'வணிக நீர் விநியோகக் குழாய்கள், மறைமுக குழாய் இணைப்புகள், சுகாதார சாதனங்கள் மற்றும் மழைநீர்/கழிவுநீர் வடிகால்களைச் சுவர் மூடும் முன் அழுத்த சோதனை செய்து அமைக்கிறோம்.',
    typicalApplications: [
      'Multi-floor commercial washroom and pantry plumbing',
      'Overhead tank, sump and booster pump line connections',
      'Commercial drainage, inspection chambers and rainwater down-takes',
      'Replacement of corroded or leaking lines during building renovation',
    ],
    typicalApplicationsTa: [
      'பல மாடி வணிக கழிவறை மற்றும் சமையலறை குழாய் இணைப்புகள்',
      'மேல்நிலைத் தொட்டி, சம்ப் மற்றும் பூஸ்டர் பம்ப் இணைப்புகள்',
      'வணிக வடிகால், ஆய்வுத் தொட்டிகள் மற்றும் மழைநீர் குழாய்கள்',
      'பழைய துருப்பிடித்த அல்லது கசிவுள்ள குழாய்களை மாற்றுதல்',
    ],
    scopeOfWork: [
      'Pipeline routing for CPVC, UPVC, SWR and GI/HDPE lines',
      'Valve, manifold, pump and sanitary fixture installation',
      'Hydrostatic pressure testing and leak verification before concealing',
      'Drainage slope alignment and inspection chamber integration',
    ],
    scopeOfWorkTa: [
      'CPVC, UPVC, SWR மற்றும் HDPE குழாய் வழித்தட அமைப்பு',
      'வால்வு, பம்ப் மற்றும் சுகாதார சாதனங்கள் பொருத்துதல்',
      'சுவர்/தரை மூடும் முன் ஹைட்ரோஸ்டேடிக் அழுத்த சோதனை',
      'சரியான சரிவுடன் வடிகால் மற்றும் சேம்பர் இணைப்பு',
    ],
    costFactors: [
      'Number of washrooms, floors and total pipeline run length',
      'Pipe material class, pump capacity and sanitary fixture brand',
      'New construction installation vs breaking/replacing concealed lines',
      'External drainage chamber and municipal connection distance',
    ],
    costFactorsTa: [
      'கழிவறைகள், தளங்களின் எண்ணிக்கை மற்றும் மொத்த குழாய் நீளம்',
      'குழாய் தரம், பம்ப் திறன் மற்றும் சுகாதார சாதன பிராண்ட்',
      'புதிய கட்டிடப் பணியா அல்லது பழைய குழாய் மாற்றமா என்ற நிலை',
      'வெளிப்புற வடிகால் மற்றும் இணைப்புத் தூரம்',
    ],
    faqs: [
      {
        q: 'Do you test concealed plumbing lines before tiling or plastering?',
        qTa: 'டைல்ஸ் ஒட்டுவதற்கு முன் மறைமுக குழாய்களில் அழுத்த சோதனை செய்கிறீர்களா?',
        a: 'Yes. Pressure checking lines before closing walls or floors is a standard quality checkpoint to avoid hidden seepage later.',
        aTa: 'ஆம். சுவர் அல்லது தரையை மூடுவதற்கு முன் அழுத்த சோதனை செய்வது எதிர்கால கசிவுகளைத் தவிர்க்கும் எங்கள் கட்டாய தர நிலையாகும்.',
      },
    ],
  },
  {
    id: 'road-works',
    slug: 'road-works',
    index: '09',
    name: 'Road Work',
    tamilName: 'சாலை மற்றும் வளாக பாதை பணிகள்',
    shortBenefit:
      'Durable internal concrete and bitumen roads for industrial parks, campuses and layouts.',
    shortBenefitTa:
      'தொழிற்பேட்டைகள், வளாகங்கள் மற்றும் வணிக மையங்களுக்கான உறுதியான கான்கிரீட் மற்றும் தார் சாலைகள்.',
    category: 'Infrastructure',
    categoryTa: 'உள்கட்டமைப்பு',
    diagramType: 'road-work',
    imageAlt:
      'Civil engineering cross-section diagram of compacted subgrade, GSB, WMM and commercial road surface layers',
    whoNeedsIt:
      'Factory campuses, logistics parks, commercial complexes, institutions and developers building or repairing internal access roads and loading yards.',
    whoNeedsItTa:
      'உள் அணுகல் சாலைகள் மற்றும் சரக்கு வாகன முற்றங்களை அமைக்கும் அல்லது பழுதுபார்க்கும் தொழிற்சாலைகள், வணிக வளாகங்கள் மற்றும் நிறுவனங்கள்.',
    summary:
      'Long-lasting roads start beneath the surface. We build properly graded and compacted sub-bases, stormwater camber and durable concrete (CC) or bituminous wearing surfaces designed for commercial vehicle axle loads.',
    summaryTa:
      'நீடித்து உழைக்கும் சாலைகள் வலுவான அடித்தளத்தில் தொடங்குகின்றன. முறையாக சமப்படுத்தி அழுத்தப்பட்ட அடித்தளம், மழைநீர் சரிவு மற்றும் கனரக வாகன எடை தாங்கும் கான்கிரீட் அல்லது தார் சாலைகளை அமைக்கிறோம்.',
    typicalApplications: [
      'Factory and warehouse internal heavy-vehicle approach roads',
      'Commercial complex driveways and parking aprons',
      'Institutional campus roads and drainage shoulders',
      'Resurfacing and strengthening of damaged internal roads',
    ],
    typicalApplicationsTa: [
      'தொழிற்சாலை மற்றும் கிடங்கு கனரக வாகன உள் சாலைகள்',
      'வணிக வளாக வாகனப் பாதைகள் மற்றும் பார்க்கிங் பகுதிகள்',
      'கல்வி/நிறுவன வளாக சாலைகள் மற்றும் ஓர வடிகால்கள்',
      'சேதமடைந்த உள் சாலைகளை வலுப்படுத்தி புதுப்பித்தல்',
    ],
    scopeOfWork: [
      'Earthwork grading, sub-grade compaction and level surveying',
      'Granular Sub-Base (GSB) and Wet Mix Macadam (WMM) laying',
      'Rigid concrete road (PQC/CC) or bituminous surface execution',
      'Side drainage, shoulder finishing and kerb integration',
    ],
    scopeOfWorkTa: [
      'மண் வேலை, அடித்தள அழுத்தம் மற்றும் சமநிலை அளவீடு',
      'GSB மற்றும் WMM ஜல்லி அடுக்குகள் பரப்புதல்',
      'கான்கிரீட் சாலை (PQC/CC) அல்லது தார் மேல் அடுக்கு அமைத்தல்',
      'பக்கவாட்டு வடிகால் மற்றும் கெர்ப் ஸ்டோன் இணைப்பு',
    ],
    costFactors: [
      'Expected vehicle load (passenger cars vs heavy commercial trucks)',
      'Road length, width and soil bearing condition',
      'Choice of rigid concrete pavement vs bitumen surface',
      'Stormwater drain and utility duct crossing requirements',
    ],
    costFactorsTa: [
      'வாகன எடை அளவு (கார்கள் vs கனரக சரக்கு லாரிகள்)',
      'சாலையின் நீளம், அகலம் மற்றும் மண்ணின் தாங்கு திறன்',
      'கான்கிரீட் சாலை அல்லது தார் சாலைத் தேர்வு',
      'மழைநீர் வடிகால் மற்றும் குழாய் குறுக்கீட்டுத் தேவைகள்',
    ],
    faqs: [
      {
        q: 'Should an industrial loading yard use concrete or bitumen road work?',
        qTa: 'தொழிற்சாலை சரக்கு ஏற்றும் பகுதிக்கு கான்கிரீட் சாலை சிறந்ததா அல்லது தார் சாலை சிறந்ததா?',
        a: 'For frequent heavy-truck turning, stationary container loads or oil spill zones, concrete roads generally last longer. We advise based on your vehicle traffic and budget.',
        aTa: 'கனரக லாரிகள் திரும்பும் இடங்கள் மற்றும் கண்டெய்னர் நிறுத்தும் பகுதிகளுக்கு கான்கிரீட் சாலை நீண்ட காலம் உழைக்கும். போக்குவரத்து மற்றும் பட்ஜெட்டைப் பொறுத்து சரியான ஆலோசனை வழங்குகிறோம்.',
      },
    ],
  },
  {
    id: 'paver-kerb-stone',
    slug: 'paver-kerb-stone',
    index: '10',
    name: 'Paver & Kerb Stone Laying',
    tamilName: 'பேவர் பிளாக் & கெர்ப் ஸ்டோன் பணிகள்',
    shortBenefit:
      'Levelled interlocking pavers and precast kerbs for parking, walkways and driveways.',
    shortBenefitTa:
      'வாகன நிறுத்தம், நடைபாதைகள் மற்றும் வளாக முற்றங்களுக்கான உறுதியான பேவர் பிளாக் மற்றும் கெர்ப் ஸ்டோன்.',
    category: 'Infrastructure',
    categoryTa: 'உள்கட்டமைப்பு',
    imagePath: '/src/assets/images/service_road_paver_infra_1797072583035.jpg',
    imageAlt:
      'Illustrative finished commercial campus driveway with interlocking grey paver blocks and concrete kerb stones',
    whoNeedsIt:
      'Commercial buildings, showrooms, warehouses, petrol bunks, schools and office campuses needing tidy, heavy-duty external paving.',
    whoNeedsItTa:
      'சுத்தமான மற்றும் கனரக வாகனம் தாங்கும் வெளிப்புற தரைத் தளம் தேவைப்படும் வணிக வளாகங்கள், ஷோரூம்கள், கிடங்குகள் மற்றும் பெட்ரோல் பங்குகள்.',
    summary:
      'We prevent sinking and uneven pavers by compacting the base layer properly, setting firm concrete kerb edge restraints, and locking high-strength pavers with plate-compacted joint sand.',
    summaryTa:
      'அடித்தளத்தை முறையாக அழுத்தி, வலுவான கான்கிரீட் கெர்ப் ஸ்டோன் ஓரத் தடுப்பு அமைத்து, அதிர்வு இயந்திரம் மூலம் பேவர் பிளாக்குகளை உள்வாங்காமல் பதிக்கிறோம்.',
    typicalApplications: [
      'Commercial building frontage and customer parking bays',
      'Heavy-duty warehouse yards and container turning areas',
      'Campus walkways, landscaping borders and road medians',
      'Precast concrete kerb stone edging and rainwater channels',
    ],
    typicalApplicationsTa: [
      'வணிக கட்டிட முகப்பு மற்றும் வாடிக்கையாளர் பார்க்கிங் பகுதிகள்',
      'கனரக கிடங்கு முற்றங்கள் மற்றும் வாகனத் திருப்பும் இடங்கள்',
      'வளாக நடைபாதைகள் மற்றும் தோட்ட ஓர எல்லைகள்',
      'கான்கிரீட் கெர்ப் ஸ்டோன் ஓரக் கற்கள் மற்றும் மழைநீர் கால்வாய்கள்',
    ],
    scopeOfWork: [
      'Base excavation, aggregate spreading and mechanical compaction',
      'Precast kerb stone alignment with concrete haunching for edge lock',
      'Bedding sand screeding and interlocking paver laying to slope',
      'Plate vibratory compaction and fine joint sand filling',
    ],
    scopeOfWorkTa: [
      'அடித்தள அகழ்வு, ஜல்லி பரப்புதல் மற்றும் இயந்திர அழுத்தம்',
      'ஓரப் பிடிப்பிற்காக கான்கிரீட் ஆதரவுடன் கெர்ப் ஸ்டோன் அமைத்தல்',
      'மணல் படுக்கை சமன்பாடு மற்றும் சரிவுடன் பேவர் பிளாக் பதிப்பு',
      'பிளேட் காம்பேக்ஷன் மற்றும் இணைப்பு மணல் நிரப்புதல்',
    ],
    costFactors: [
      'Paver thickness and grade (60mm light traffic vs 80mm–100mm heavy commercial)',
      'Existing ground condition and base preparation depth',
      'Total square-foot area and linear kerb stone length',
      'Pattern complexity and drainage grating integration',
    ],
    costFactorsTa: [
      'பேவர் தடிமன் மற்றும் தரம் (60 மிமீ vs 80–100 மிமீ கனரக தரம்)',
      'தற்போதைய நிலத்தின் நிலை மற்றும் அடித்தள ஆழம்',
      'மொத்த சதுர அடி பரப்பளவு மற்றும் கெர்ப் ஸ்டோன் நீளம்',
      'வடிவமைப்பு மற்றும் மழைநீர் வடிகால் இணைப்புத் தேவை',
    ],
    faqs: [
      {
        q: 'Why do paver blocks sink after rain in many commercial yards?',
        qTa: 'மழைக்குப் பிறகு பல இடங்களில் பேவர் பிளாக்குகள் ஏன் உள்வாங்குகின்றன?',
        a: 'Sinking happens when the sub-base is poorly compacted or edge kerb stones are missing. Proper base compaction, drainage slope and concrete-backed kerbs keep pavers level.',
        aTa: 'அடித்தளம் சரியாக அழுத்தப்படாமல் இருந்தாலோ அல்லது ஓரக் கெர்ப் கற்கள் இல்லாமல் இருந்தாலோ உள்வாங்கும். வலுவான அடித்தளமும் கான்கிரீட் கெர்ப் தடுப்பும் தளத்தைச் சமமாக வைத்திருக்கும்.',
      },
    ],
  },
  {
    id: 'false-ceiling',
    slug: 'false-ceiling',
    index: '11',
    name: 'False Ceiling',
    tamilName: 'வணிக ஃபால்ஸ் சீலிங் பணிகள்',
    shortBenefit:
      'Clean gypsum, grid and acoustic ceilings that conceal services and improve lighting.',
    shortBenefitTa:
      'கம்பிகள் மற்றும் குழாய்களை மறைத்து சிறந்த வெளிச்சமும் குளிர்ச்சியும் தரும் ஜிப்சம் மற்றும் கிரிட் சீலிங்.',
    category: 'Renovation',
    categoryTa: 'புதுப்பித்தல்',
    diagramType: 'false-ceiling',
    imageAlt:
      'Architectural cross-section diagram of suspended commercial false ceiling grid, acoustic panels and LED recess',
    whoNeedsIt:
      'Offices, commercial showrooms, hospitals, institutions and renovated commercial floors seeking neat overhead finishes and better AC efficiency.',
    whoNeedsItTa:
      'நேர்த்தியான கூரை வடிவமைப்பும் சிறந்த ஏசி குளிர்ச்சியும் தேவைப்படும் அலுவலகங்கள், ஷோரூம்கள் மற்றும் மருத்துவமனைகள்.',
    summary:
      'We install precision-levelled gypsum board, modular mineral-fibre grid and acoustic metal ceilings coordinated cleanly with LED lighting, AC diffusers and sprinkler points.',
    summaryTa:
      'லேசர் சமன்பாட்டுடன் ஜிப்சம் போர்டு, மாடுலர் கிரிட் மற்றும் ஒலி தடுப்பு சீலிங்குகளை எல்இடி விளக்குகள் மற்றும் ஏசி அமைப்புகளுடன் துல்லியமாக இணைக்கிறோம்.',
    typicalApplications: [
      'Corporate offices, meeting rooms and reception halls',
      'Retail stores, clinics and commercial showrooms',
      'Modular grid ceilings for easy above-ceiling cable/AC access',
      'Acoustic ceiling treatments for conference and training spaces',
    ],
    typicalApplicationsTa: [
      'அலுவலகங்கள், கூட்ட அரங்குகள் மற்றும் வரவேற்பறைகள்',
      'விற்பனையகங்கள், மருத்துவமனைகள் மற்றும் ஷோரூம்கள்',
      'ஏசி மற்றும் கம்பிப் பராமரிப்புக்கு எளிதான 2x2 கிரிட் சீலிங்',
      'பயிற்சி மற்றும் ஆலோசனை அறைகளுக்கான ஒலி தடுப்பு சீலிங்',
    ],
    scopeOfWork: [
      'Laser-levelled framing layout and GI suspension grid installation',
      'Gypsum board, calcium silicate or modular acoustic tile fixing',
      'Cut-outs and reinforcement for lights, AC vents and access traps',
      'Joint taping, putty finishing and painting-ready handover',
    ],
    scopeOfWorkTa: [
      'லேசர் அளவீட்டு சட்ட அமைப்பு மற்றும் GI சஸ்பென்ஷன் கிரிட்',
      'ஜிப்சம் போர்டு அல்லது மாடுலர் அக்யூஸ்டிக் டைல்ஸ் பொருத்துதல்',
      'விளக்குகள், ஏசி வென்ட்கள் மற்றும் பராமரிப்பு வழிகள் அமைத்தல்',
      'இணைப்பு டேப்பிங், பட்டி பூச்சு மற்றும் வண்ணப் பூச்சுத் தயாரிப்பு',
    ],
    costFactors: [
      'Ceiling system type (modular 2x2 grid vs seamless gypsum vs acoustic)',
      'Ceiling height, slab soffit condition and scaffolding needs',
      'Cove lighting profiles, bulkhead drops and acoustic insulation',
      'Total area and coordination with electrical/HVAC contractors',
    ],
    costFactorsTa: [
      'சீலிங் வகை (2x2 கிரிட் vs ஜிப்சம் vs ஒலி தடுப்பு)',
      'கூரையின் உயரம் மற்றும் சாரக்கட்டு தேவை',
      'கோவ் லைட்டிங் வடிவமைப்பு மற்றும் ஒலி காப்பு அடுக்கு',
      'மொத்த பரப்பளவு மற்றும் மின்/ஏசி ஒருங்கிணைப்பு',
    ],
    faqs: [
      {
        q: 'Which false ceiling is better for a commercial office—grid or gypsum?',
        qTa: 'அலுவலகங்களுக்கு கிரிட் சீலிங் சிறந்ததா அல்லது ஜிப்சம் சீலிங் சிறந்ததா?',
        a: 'Modular 2x2 grid ceilings allow quick maintenance access to AC ducts and wiring, while gypsum ceilings give a smooth modern finish for receptions and executive cabins. Many offices combine both.',
        aTa: '2x2 கிரிட் சீலிங் ஏசி மற்றும் கம்பி பராமரிப்புக்கு எளிதானது; ஜிப்சம் சீலிங் வரவேற்பறைகளுக்கு நவீன தோற்றத்தைத் தரும். பல அலுவலகங்கள் இரண்டையும் இணைத்துப் பயன்படுத்துகின்றன.',
      },
    ],
  },
];

export interface ProblemTile {
  id: string;
  problemTitle: string;
  problemTitleTa: string;
  plainDescription: string;
  plainDescriptionTa: string;
  matchedServiceSlug: string;
  matchedServiceName: string;
  matchedServiceNameTa: string;
}

export const CUSTOMER_PROBLEMS: ProblemTile[] = [
  {
    id: 'new-building',
    problemTitle: 'Planning a new commercial building?',
    problemTitleTa: 'புதிய வணிக கட்டிடம் கட்டத் திட்டமிடுகிறீர்களா?',
    plainDescription:
      'Need one reliable team for civil structure, finishing and site coordination.',
    plainDescriptionTa:
      'கட்டமைப்பு, இறுதிப் பணிகள் மற்றும் தள ஒருங்கிணைப்பிற்கு ஒரே நம்பகமான குழு வேண்டுமா?',
    matchedServiceSlug: 'commercial-construction',
    matchedServiceName: 'Commercial Construction',
    matchedServiceNameTa: 'வணிக கட்டிட கட்டுமானம்',
  },
  {
    id: 'renovation-needed',
    problemTitle: 'Old commercial building needs renovation?',
    problemTitleTa: 'பழைய வணிக கட்டிடத்தைப் புதுப்பிக்க வேண்டுமா?',
    plainDescription:
      'Modernise layout, surfaces and utilities without losing control of schedule.',
    plainDescriptionTa:
      'கால அட்டவணை தவறாமல் கட்டிட அமைப்பு, தரை மற்றும் வசதிகளை நவீனப்படுத்துங்கள்.',
    matchedServiceSlug: 'renovation',
    matchedServiceName: 'Renovation',
    matchedServiceNameTa: 'கட்டிட புதுப்பித்தல்',
  },
  {
    id: 'water-leakage',
    problemTitle: 'Roof leakage or wall dampness?',
    problemTitleTa: 'கூரை நீர் கசிவு அல்லது சுவர் ஈரப்பதம் உள்ளதா?',
    plainDescription:
      'Stop recurring terrace seepage and moisture damage at the source.',
    plainDescriptionTa:
      'தொடர் கூரை கசிவு மற்றும் ஈரப் பாதிப்பை மூல காரணத்தோடு நிரந்தரமாகத் தடுங்கள்.',
    matchedServiceSlug: 'waterproofing',
    matchedServiceName: 'Waterproofing',
    matchedServiceNameTa: 'நீர் கசிவு தடுப்பு',
  },
  {
    id: 'damaged-floor',
    problemTitle: 'Dusting or damaged industrial floor?',
    problemTitleTa: 'தூசி படிந்த அல்லது சேதமடைந்த தொழிற்சாலை தரையா?',
    plainDescription:
      'Upgrade factory and warehouse concrete with seamless heavy-duty epoxy.',
    plainDescriptionTa:
      'தொழிற்சாலை மற்றும் கிடங்கு கான்கிரீட் தரையை உறுதியான எபாக்சி மூலம் மேம்படுத்துங்கள்.',
    matchedServiceSlug: 'epoxy-coating',
    matchedServiceName: 'Epoxy Coating',
    matchedServiceNameTa: 'எபாக்சி ஃப்ளோரிங்',
  },
  {
    id: 'interior-work',
    problemTitle: 'Need office or showroom interiors?',
    problemTitleTa: 'அலுவலகம் அல்லது ஷோரூம் உள் வடிவமைப்பு தேவையா?',
    plainDescription:
      'Functional partitions, cabins, false ceilings and durable workspace finishes.',
    plainDescriptionTa:
      'பயனுள்ள தடுப்புகள், அறைகள், ஃபால்ஸ் சீலிங் மற்றும் உறுதியான உள் அலங்காரம்.',
    matchedServiceSlug: 'interior-works',
    matchedServiceName: 'Interior Work',
    matchedServiceNameTa: 'வணிக உள் வடிவமைப்பு',
  },
  {
    id: 'civil-finishes',
    problemTitle: 'Road, paver, tile, plumbing or ceiling work?',
    problemTitleTa: 'சாலை, பேவர், டைல்ஸ், பிளம்பிங் அல்லது சீலிங் வேலையா?',
    plainDescription:
      'Coordinate specialist external and internal building works with one engineering team.',
    plainDescriptionTa:
      'வெளிப்புற மற்றும் உள்புற சிறப்புப் பணிகளை ஒரே பொறியியல் குழுவுடன் ஒருங்கிணைத்து முடியுங்கள்.',
    matchedServiceSlug: 'paver-kerb-stone',
    matchedServiceName: 'Specialist Engineering Services',
    matchedServiceNameTa: 'சிறப்பு பொறியியல் சேவைகள்',
  },
];

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  titleTa: string;
  category: 'Construction' | 'Renovation' | 'Flooring' | 'Waterproofing' | 'Infrastructure';
  categoryTa: string;
  region: string;
  regionTa: string;
  scopeSummary: string;
  scopeSummaryTa: string;
  documentationNote: string;
  imagePath: string;
  imageAlt: string;
  challenge: string;
  scope: string[];
  approach: string;
  outcome: string;
  relatedServiceSlug: string;
}

export const PROJECT_PORTFOLIO: ProjectCaseStudy[] = [
  {
    slug: 'multi-storey-commercial-structure-scope',
    title: 'Multi-Storey Commercial Building Civil & Finishing Scope',
    titleTa: 'பல மாடி வணிக கட்டிட சிவில் மற்றும் இறுதி நிலைப் பணிகள்',
    category: 'Construction',
    categoryTa: 'கட்டுமானம்',
    region: 'Chennai & Coastal South India Belt',
    regionTa: 'சென்னை மற்றும் கடற்கரை தென்னிந்தியப் பகுதி',
    scopeSummary: 'RCC framing, masonry, waterproofing and coordinated building handover',
    scopeSummaryTa: 'ஆர்சிசி கட்டமைப்பு, செங்கல் கட்டுமானம், நீர் கசிவு தடுப்பு மற்றும் ஒருங்கிணைந்த ஒப்படைப்பு',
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
    titleTa: 'தொழிற்சாலை மற்றும் கிடங்கு கனரக எபாக்சி தரைப் பூச்சு',
    category: 'Flooring',
    categoryTa: 'தரைப் பணிகள்',
    region: 'Bengaluru, Coimbatore & Western Industrial Belt',
    regionTa: 'பெங்களூரு, கோயம்புத்தூர் மற்றும் மேற்குத் தொழில் மண்டலம்',
    scopeSummary: 'Concrete grinding, expansion joint filling and multi-coat epoxy floor system',
    scopeSummaryTa: 'கான்கிரீட் கிரைண்டிங், இணைப்பு சீலிங் மற்றும் பல அடுக்கு எபாக்சி தரை அமைப்பு',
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
    titleTa: 'வணிக மொட்டை மாடி எலாஸ்டோமெரிக் வாட்டர்ப்ரூஃபிங் மற்றும் சரிவுச் சீரமைப்பு',
    category: 'Waterproofing',
    categoryTa: 'நீர் கசிவு தடுப்பு',
    region: 'Chennai, Kochi & Coastal Corridors',
    regionTa: 'சென்னை, கொச்சி மற்றும் கடற்கரை பகுதிகள்',
    scopeSummary: 'Root-cause seepage inspection, crack grouting and UV-resistant membrane system',
    scopeSummaryTa: 'கசிவு மூல ஆய்வு, விரிசல் கிரவுட்டிங் மற்றும் வெப்பம் தடுக்கும் சவ்வு அமைப்பு',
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
    titleTa: 'வணிக அலுவலகத் தளம் புதுப்பித்தல், கிரானைட் & ஃபால்ஸ் சீலிங்',
    category: 'Renovation',
    categoryTa: 'புதுப்பித்தல்',
    region: 'Hyderabad, Trichy & Central South India',
    regionTa: 'ஹைதராபாத், திருச்சி மற்றும் மத்திய தென்னிந்தியா',
    scopeSummary: 'Civil layout upgrade, polished granite flooring, modular ceiling and interiors',
    scopeSummaryTa: 'வடிவமைப்பு மேம்பாடு, கிரானைட் தரை, மாடுலர் சீலிங் மற்றும் உள் அலங்காரம்',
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
    titleTa: 'வணிக வளாக அணுகல் சாலை, பேவர் பிளாக் & கெர்ப் ஸ்டோன் பணிகள்',
    category: 'Infrastructure',
    categoryTa: 'உள்கட்டமைப்பு',
    region: 'Madurai, Salem & South India Industrial Parks',
    regionTa: 'மதுரை, சேலம் மற்றும் தென்னிந்திய தொழிற்பேட்டைகள்',
    scopeSummary: 'Sub-base compaction, precast kerb restraint, interlocking pavers and approach road',
    scopeSummaryTa: 'அடித்தள அழுத்தம், கான்கிரீட் கெர்ப், பேவர் பிளாக் மற்றும் அணுகல் சாலை அமைப்பு',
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
    titleTa: '43+ ஆண்டுகள் ஒருங்கிணைந்த பொறியியல் அனுபவம்',
    description:
      'Practical field judgement built across 43+ years of combined engineering experience in commercial buildings, industrial floors and civil problem-solving.',
    descriptionTa:
      'வணிக கட்டிடங்கள், தொழிற்சாலை தரைகள் மற்றும் சிவில் பொறியியல் சிக்கல்களைத் தீர்ப்பதில் 43+ ஆண்டுகள் ஒருங்கிணைந்த கள அனுபவம்.',
  },
  {
    index: '02',
    title: 'Structured Engineering & Quality Supervision',
    titleTa: 'திட்டமிட்ட பொறியியல் மற்றும் தர மேற்பார்வை',
    description:
      'Clear material specifications, stage-wise site checks and transparent handover methods—never vague shortcuts or unverified promises.',
    descriptionTa:
      'தெளிவான பொருள் விவரக்குறிப்புகள், கட்டம் வாரியான தளச் சோதனைகள் மற்றும் வெளிப்படையான ஒப்படைப்பு முறைகள்.',
  },
  {
    index: '03',
    title: 'Skilled Multi-Trade Workforce',
    titleTa: 'திறமையான பல்துறை பணிக்குழு',
    description:
      'Dedicated civil, waterproofing, flooring, plumbing, road and interior execution crews trained for disciplined commercial work sites.',
    descriptionTa:
      'சிவில், வாட்டர்ப்ரூஃபிங், தரை, பிளம்பிங், சாலை மற்றும் உள் வடிவமைப்புப் பணிகளில் பயிற்சி பெற்ற தனித்துவமான குழுக்கள்.',
  },
  {
    index: '04',
    title: '11 Specialist Services Under One Team',
    titleTa: 'ஒரே குழுவிடம் 11 சிறப்புப் பொறியியல் சேவைகள்',
    description:
      'Avoid chasing separate contractors for construction, waterproofing, epoxy, tiles, plumbing and pavers. Coordinate multiple scopes through one accountable team.',
    descriptionTa:
      'ஒவ்வொரு வேலைக்கும் தனித்தனி ஒப்பந்ததாரர்களைத் தேடாமல், 11 சேவைகளையும் ஒரே பொறுப்புள்ள குழுவுடன் ஒருங்கிணைத்து முடிக்கலாம்.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Share Your Requirement',
    titleTa: 'உங்கள் தேவையைப் பகிருங்கள்',
    description:
      'Submit your Name, Phone Number, Email and City in our quick enquiry form or reach us directly on call/WhatsApp.',
    descriptionTa:
      'உங்கள் பெயர், தொலைபேசி எண், மின்னஞ்சல் மற்றும் நகரத்தைக் குறிப்பிட்டு படிவத்தைச் சமர்ப்பிக்கவும் அல்லது நேரடியாக அழைக்கவும்.',
  },
  {
    step: '02',
    title: 'Discuss With Our Engineering Team',
    titleTa: 'பொறியியல் குழுவுடன் ஆலோசிக்கவும்',
    description:
      'Our team connects with you promptly to understand project stage, scope, drawings and expected start timing.',
    descriptionTa:
      'திட்டத்தின் நிலை, வேலை அளவு, வரைபடங்கள் மற்றும் தொடங்கும் நேரத்தைப் புரிந்துகொள்ள எங்கள் குழு உங்களைத் தொடர்பு கொள்ளும்.',
  },
  {
    step: '03',
    title: 'Site Assessment & Scope Estimate',
    titleTa: 'தள ஆய்வு மற்றும் மதிப்பீடு',
    description:
      'Where required, we arrange a site review across South India to evaluate actual ground conditions and prepare a clear scope-based estimate.',
    descriptionTa:
      'தேவையான இடங்களில் தென்னிந்தியா முழுவதும் நேரடி தள ஆய்வு செய்து, உண்மை நிலவரத்தின் அடிப்படையில் தெளிவான மதிப்பீட்டைத் தயாரிக்கிறோம்.',
  },
  {
    step: '04',
    title: 'Execution Plan & Schedule',
    titleTa: 'செயல் திட்டம் மற்றும் கால அட்டவணை',
    description:
      'Once scope and specification are approved, we confirm material readiness, work schedule and site supervision plan.',
    descriptionTa:
      'வேலை அளவு மற்றும் விவரங்கள் உறுதியானவுடன், பொருள் தயாரிப்பு, கால அட்டவணை மற்றும் தள மேற்பார்வைத் திட்டத்தை உறுதிசெய்கிறோம்.',
  },
];

export const LEADERSHIP = [
  {
    initials: 'MS',
    name: 'M. Srikanth',
    role: 'Director',
    roleTa: 'இயக்குநர் (Director)',
    focus:
      'Commercial project direction, client accountability, technical scope review and delivery governance across South India.',
    focusTa:
      'தென்னிந்தியா முழுவதும் வணிகத் திட்ட வழிநடத்தல், வாடிக்கையாளர் பொறுப்புணர்வு மற்றும் தொழில்நுட்பத் தரக் கண்காணிப்பு.',
    photoStatus: 'Approved leadership portrait to be uploaded prior to production launch',
  },
  {
    initials: 'AM',
    name: 'A. Murugesan',
    role: 'Vice President',
    roleTa: 'துணைத் தலைவர் (Vice President)',
    focus:
      'Engineering operations, multi-service site supervision, quality controls and execution scheduling across specialist teams.',
    focusTa:
      'பொறியியல் செயல்பாடுகள், பல்துறை தள மேற்பார்வை, தரக் கட்டுப்பாடு மற்றும் சிறப்புக் குழுக்களின் கால அட்டவணை மேலாண்மை.',
    photoStatus: 'Approved leadership portrait to be uploaded prior to production launch',
  },
];

export interface RegionalCluster {
  id: string;
  name: string;
  nameTa: string;
  belt: string;
  beltTa: string;
  cities: string[];
  note: string;
  noteTa: string;
  mapCoords: { x: number; y: number };
}

export const SOUTH_INDIA_CLUSTERS: RegionalCluster[] = [
  {
    id: 'chennai',
    name: 'Chennai & Coastal Tamil Nadu',
    nameTa: 'சென்னை மற்றும் கடற்கரை தமிழ்நாடு',
    belt: 'Head Office Corridor',
    beltTa: 'தலைமை அலுவலக மண்டலம்',
    cities: ['Chennai', 'Sriperumbudur', 'Chengalpattu', 'Kanchipuram', 'Vellore'],
    note: 'Head office base in Chennai supporting commercial hubs, IT corridors, industrial estates and logistics parks.',
    noteTa: 'சென்னையில் உள்ள தலைமை அலுவலகம் வணிக மையங்கள், ஐடி பூங்காக்கள் மற்றும் தொழிற்பேட்டைகளுக்கு நேரடி சேவை வழங்குகிறது.',
    mapCoords: { x: 238, y: 204 },
  },
  {
    id: 'bengaluru',
    name: 'Bengaluru & Karnataka Corridor',
    nameTa: 'பெங்களூரு மற்றும் கர்நாடக மண்டலம்',
    belt: 'South-Central Tech & Industrial Belt',
    beltTa: 'தென்-மத்திய தொழில்நுட்ப மண்டலம்',
    cities: ['Bengaluru', 'Hosur', 'Mysuru', 'Tumakuru', 'Hubballi'],
    note: 'Commercial office fit-outs, tech parks, warehouses, epoxy shop floors and corporate renovations.',
    noteTa: 'வணிக அலுவலகங்கள், தொழில்நுட்பப் பூங்காக்கள், கிடங்குகள் மற்றும் தொழிற்சாலை எபாக்சி தரைப் பணிகள்.',
    mapCoords: { x: 146, y: 186 },
  },
  {
    id: 'hyderabad',
    name: 'Hyderabad & Telangana / AP Belt',
    nameTa: 'ஹைதராபாத் & தெலுங்கானா / ஆந்திர மண்டலம்',
    belt: 'Northern South India Corridor',
    beltTa: 'வடக்கு தென்னிந்திய மண்டலம்',
    cities: ['Hyderabad', 'Visakhapatnam', 'Vijayawada', 'Tirupati', 'Warangal'],
    note: 'Large-format commercial construction, pharma/industrial flooring, terrace waterproofing and campus roads.',
    noteTa: 'பெரிய வணிக கட்டிடங்கள், மருந்து/தொழிற்சாலை தரைப்பூச்சு, கூரை வாட்டர்ப்ரூஃபிங் மற்றும் வளாக சாலைகள்.',
    mapCoords: { x: 162, y: 66 },
  },
  {
    id: 'coimbatore',
    name: 'Coimbatore, Salem & Western Belt',
    nameTa: 'கோயம்புத்தூர், சேலம் & மேற்கு மண்டலம்',
    belt: 'Western Manufacturing Corridor',
    beltTa: 'மேற்கு உற்பத்தி மண்டலம்',
    cities: ['Coimbatore', 'Tiruppur', 'Erode', 'Salem', 'Trichy'],
    note: 'Engineering plants, textile facilities, commercial buildings, waterproofing and heavy-duty epoxy works.',
    noteTa: 'பொறியியல் ஆலைகள், ஜவுளி நிறுவனங்கள், வணிக கட்டிடங்கள் மற்றும் கனரக எபாக்சி தரைப் பணிகள்.',
    mapCoords: { x: 158, y: 274 },
  },
  {
    id: 'kochi',
    name: 'Kochi, Madurai & Southern Corridor',
    nameTa: 'கொச்சி, மதுரை & தெற்கு மண்டலம்',
    belt: 'Kerala & Southern Commercial Belt',
    beltTa: 'கேரளா & தெற்கு வணிக மண்டலம்',
    cities: ['Kochi', 'Thiruvananthapuram', 'Thrissur', 'Madurai', 'Tirunelveli'],
    note: 'High-rainfall elastomeric waterproofing, commercial complexes, granite flooring, interiors and civil works.',
    noteTa: 'அதிக மழைக்கேற்ற வாட்டர்ப்ரூஃபிங், வணிக வளாகங்கள், கிரானைட் மற்றும் உள் வடிவமைப்புப் பணிகள்.',
    mapCoords: { x: 120, y: 316 },
  },
];

export const SOUTH_INDIA_CITIES_SUGGESTIONS = [
  'Chennai',
  'Bengaluru',
  'Hyderabad',
  'Coimbatore',
  'Kochi',
  'Madurai',
  'Trichy',
  'Salem',
  'Hosur',
  'Mysuru',
  'Visakhapatnam',
  'Vijayawada',
  'Tirupati',
  'Thiruvananthapuram',
  'Vellore',
  'Erode',
  'Tiruppur',
  'Puducherry',
];

export const HOMEPAGE_FAQS = [
  {
    q: 'What engineering services does V-Will Engineering provide?',
    qTa: 'V-Will Engineering என்னென்ன பொறியியல் சேவைகளை வழங்குகிறது?',
    a: 'V-Will Engineering Private Limited provides 11 commercial engineering services: Commercial Construction, Renovation, Waterproofing, Epoxy Coating, Interior Work, Construction Joint Filling, Granite & Tiles Work, Plumbing, Road Work, Paver & Kerb Stone Laying, and False Ceiling.',
    aTa: 'வணிக கட்டிட கட்டுமானம், புதுப்பித்தல், நீர் கசிவு தடுப்பு, எபாக்சி ஃப்ளோரிங், உள் வடிவமைப்பு, கட்டுமான இணைப்பு சீலிங், கிரானைட் & டைல்ஸ், பிளம்பிங், சாலைப் பணிகள், பேவர் & கெர்ப் ஸ்டோன் மற்றும் ஃபால்ஸ் சீலிங் ஆகிய 11 சேவைகளை வழங்குகிறோம்.',
  },
  {
    q: 'Which locations across South India do you serve?',
    qTa: 'தென்னிந்தியாவில் எந்தெந்த பகுதிகளில் சேவை வழங்குகிறீர்கள்?',
    a: 'Based in Chennai, we undertake commercial and industrial projects across major South India corridors including Tamil Nadu (Chennai, Coimbatore, Salem, Trichy, Madurai), Karnataka (Bengaluru, Mysuru, Hosur), Telangana & Andhra Pradesh (Hyderabad, Visakhapatnam, Vijayawada, Tirupati), and Kerala (Kochi, Thiruvananthapuram), subject to project scope and team availability.',
    aTa: 'சென்னையைத் தலைமையிடமாகக் கொண்டு, தமிழ்நாடு (சென்னை, கோவை, சேலம், திருச்சி, மதுரை), கர்நாடகா (பெங்களூரு, மைசூரு, ஓசூர்), தெலுங்கானா & ஆந்திரா (ஹைதராபாத், விசாகப்பட்டினம், திருப்பதி) மற்றும் கேரளா (கொச்சி, திருவனந்தபுரம்) உட்பட தென்னிந்தியா முழுவதும் திட்ட அளவைப் பொறுத்து சேவை வழங்குகிறோம்.',
  },
  {
    q: 'What types of properties do you work on?',
    qTa: 'எந்த வகையான சொத்துக்களில் பணியாற்றுகிறீர்கள்?',
    a: 'We focus on commercial and industrial properties including office buildings, retail complexes, factories, warehouses, workshops, clinics, institutional blocks and commercial campuses.',
    aTa: 'அலுவலகக் கட்டிடங்கள், வணிக வளாகங்கள், தொழிற்சாலைகள், கிடங்குகள், பணிமனைகள், மருத்துவமனைகள் மற்றும் கல்வி நிறுவன வளாகங்களில் கவனம் செலுத்துகிறோம்.',
  },
  {
    q: 'How does the enquiry and site assessment process work?',
    qTa: 'விசாரணை மற்றும் தள ஆய்வு செயல்முறை எவ்வாறு செயல்படுகிறது?',
    a: 'Submit your Name, Phone Number, Email and City using our master contact form. Our engineering team reviews your requirement, connects with you promptly, arranges a site review where required, and prepares an estimate based on actual area and ground conditions.',
    aTa: 'உங்கள் பெயர், தொலைபேசி எண், மின்னஞ்சல் மற்றும் நகரத்தைக் குறிப்பிட்டு படிவத்தைச் சமர்ப்பிக்கவும். எங்கள் பொறியியல் குழு உங்களைத் தொடர்பு கொண்டு, தேவையான தள ஆய்வுக்குப் பிறகு உண்மை நிலவரத்தின் அடிப்படையில் மதிப்பீட்டை வழங்கும்.',
  },
  {
    q: 'What does "43+ years of combined engineering experience" mean?',
    qTa: '"43+ ஆண்டுகள் ஒருங்கிணைந்த பொறியியல் அனுபவம்" என்றால் என்ன?',
    a: 'It represents the combined hands-on civil and commercial engineering field experience of our leadership and core technical team across 179+ completed projects.',
    aTa: '179+ நிறைவடைந்த திட்டங்களில் எங்கள் தலைமை மற்றும் தொழில்நுட்பக் குழுவின் ஒருங்கிணைந்த நேரடி சிவில் மற்றும் வணிக பொறியியல் கள அனுபவத்தைக் குறிக்கிறது.',
  },
  {
    q: 'Can one team coordinate multiple works like waterproofing, flooring and interiors together?',
    qTa: 'வாட்டர்ப்ரூஃபிங், தரை மற்றும் உள் வடிவமைப்பு போன்ற பல வேலைகளை ஒரே குழுவிடம் கொடுக்கலாமா?',
    a: 'Yes. Many commercial owners choose V-Will Engineering specifically to avoid managing multiple disconnected contractors. We review which of our 11 services apply to your building and plan a coordinated sequence.',
    aTa: 'ஆம். பல தனித்தனி ஒப்பந்ததாரர்களை நிர்வகிக்கும் சிரமத்தைத் தவிர்க்க பல வணிக உரிமையாளர்கள் V-Will Engineering-ஐத் தேர்ந்தெடுக்கிறார்கள். 11 சேவைகளையும் ஒரே வரிசையில் ஒருங்கிணைத்துச் செய்கிறோம்.',
  },
  {
    q: 'How can I contact V-Will Engineering quickly?',
    qTa: 'V-Will Engineering-ஐ விரைவாகத் தொடர்பு கொள்வது எப்படி?',
    a: 'You can submit the master contact form on this page with your Name, Phone Number, Email and City, call or WhatsApp +91 89711 22228 directly, or email murugesan@v-will.in.',
    aTa: 'இந்தப் பக்கத்தில் உள்ள படிவத்தில் உங்கள் பெயர், தொலைபேசி எண், மின்னஞ்சல் மற்றும் நகரத்தைச் சமர்ப்பிக்கலாம் அல்லது +91 89711 22228 என்ற எண்ணில் அழைக்கலாம் / வாட்ஸ்அப் செய்யலாம் அல்லது murugesan@v-will.in என்ற மின்னஞ்சலில் தொடர்பு கொள்ளலாம்.',
  },
];

/**
 * Exact 1:1 bilingual English <-> Tamil UI dictionary so every heading, CTA,
 * proof line, and form label conveys identical meaning without any mismatch.
 */
export const UI_COPY = {
  en: {
    navHome: 'Home',
    navAbout: 'About',
    navServices: 'Services',
    navProjects: 'Projects',
    navLocations: 'Locations',
    navContact: 'Contact',
    navCta: 'Submit An Enquiry',
    heroEyebrow: '43+ Years of Combined Engineering Experience',
    heroH1: "Bangalore's Commercial Construction & Engineering Works",
    heroSub:
      'Construction, renovation, waterproofing, epoxy coating and specialist engineering services across South India — delivered by one accountable team.',
    heroProof1: '179+ Completed Projects',
    heroProof2: '11 Service Categories',
    heroProof3: 'South India Coverage',
    heroPrimaryCta: 'Submit An Enquiry',
    heroSecondaryCta: 'Talk to Our Team',
    heroVisualLabel: 'Commercial & Industrial Civil Engineering · South India',
    heroVisualCaption:
      'Illustrative commercial architecture visual · Actual V-Will site photography slot',
    stat1Label: 'Years Combined Experience',
    stat1Desc: 'Combined hands-on engineering experience across leadership & technical teams.',
    stat2Label: 'Completed Projects',
    stat2Desc: 'Commercial buildings, factories, warehouses and specialist civil works.',
    stat3Label: 'Service Categories',
    stat3Desc: 'From new commercial construction to waterproofing, epoxy and pavers.',
    stat4Title: 'South India',
    stat4Label: 'Regional Coverage',
    stat4Desc: 'Chennai head office serving major commercial & industrial hubs across South India.',
    probEyebrow: 'Start With Your Building Requirement',
    probH2: 'Facing Problems in Your Commercial Building?',
    probSub:
      'Planning a new building, renovating an existing property, dealing with leakage or upgrading your factory floor? Tell us what work you need. Our team can discuss the suitable next step.',
    matchedPrefix: 'Matched Service:',
    servEyebrow: '11 Specialist Service Categories',
    servH2: 'What Work Do You Need? We Have the Right Engineering Service.',
    servSub:
      'Select any service below to see typical applications, execution scope, cost factors and common questions—or coordinate multiple services with one team.',
    servMultiCta: 'Need Multiple Services? Discuss Combined Scope',
    viewService: 'View Service',
    enquireBtn: 'Enquire',
    whyEyebrow: 'Contractor Selection Criteria',
    whyH2: 'Before You Choose a Contractor, Check These 4 Things.',
    whySub:
      'Your commercial property is a valuable investment. Check experience, capability and work quality before choosing a contractor.',
    whyCta: 'Submit An Enquiry',
    projEyebrow: 'Scope & Execution Evidence',
    projH2: 'See the Work. Understand the Experience.',
    projSub:
      'Explore representative commercial engineering scopes across South India. Click any card to review the engineering challenge, scope checklist and execution approach.',
    projCaption: 'Illustrative Scope Visual · Real Site Photos Shared in Consultation',
    projAction: 'View Case Scope',
    projDisclaimer:
      'To protect client confidentiality, verified client-approved project photos from our 179+ completed works are presented during project consultations.',
    projMoreLink: 'Open Full Portfolio Page →',
    procEyebrow: 'Clear Next Steps After You Contact Us',
    procH2: 'Getting Your Project Started Is Simple.',
    procSub:
      'No confusion, no guesswork quotes. Here is how our engineering team handles every genuine enquiry.',
    procNoteLabel: 'Honest scheduling note:',
    procNoteText:
      'Site assessment timing, final quotation, start date and execution schedule depend on actual project scope, site readiness, location across South India and current team capacity.',
    leadEyebrow: 'Accountable Leadership',
    leadH2: 'Experienced Leadership Behind Every Project.',
    leadSub:
      'V-Will Engineering Private Limited is guided by hands-on leadership committed to practical engineering decisions, transparent scope discussions and dependable site execution across South India.',
    emblemEyebrow: 'V-Will Brand Mark Architecture',
    emblemH3: 'Our Official Engineering Emblem',
    emblemProfileLink: 'Read Full Company Profile & Standards',
    locEyebrow: 'Serviceable Regions',
    locH2: 'Commercial Engineering Services Across South India.',
    locSub:
      'From our Chennai headquarters, we execute commercial and industrial works across key South India corridors. Select your region below or enter your city in the master contact form.',
    urgH2: "Don't Let Pending Building Work Become a Bigger Problem.",
    urgSub:
      'Planning a new project or facing an existing building issue? Discuss the scope early so you can understand the next steps, material lead times and realistic schedule.',
    refEyebrow: 'Verified Client Feedback Policy',
    refH2: 'Direct References From Real Commercial Work—Never Invented Reviews.',
    refSub:
      'We publish named client testimonials only after formal written client approval. During project discussions, our team shares relevant completed project references matching your building type and city in South India.',
    faqEyebrow: 'Common Project Questions',
    faqH2: 'Clear Answers Before You Enquire.',
    ctaEyebrow: "Let's Discuss Your Project",
    ctaH2: 'Your Project Starts with a Clear Discussion.',
    ctaSub:
      'Share your Name, Phone Number, Email and City in our master contact form. Our engineering team will connect with you promptly.',
    directBoxTitle: 'Prefer Calling or WhatsApp Directly?',
    directBoxWa: 'Message on WhatsApp',
    directBoxNote:
      'Head Office: Chennai · Serving commercial & industrial clients across South India (owners, directors, facility managers, developers and architects).',
    formEyebrow: 'Master Project Contact Form',
    formTitle: 'Tell Us About Your Project',
    formNameLabel: 'Name',
    formNamePlaceholder: 'Enter your full name',
    formPhoneLabel: 'Phone Number',
    formPhonePlaceholder: '10-digit mobile number',
    formEmailLabel: 'Email',
    formEmailPlaceholder: 'you@company.com',
    formCityLabel: 'City',
    formCityPlaceholder: 'e.g., Chennai, Bengaluru, Hyderabad, Coimbatore, Kochi',
    formConsent:
      'I agree to let V-Will Engineering Private Limited contact me by phone, WhatsApp, or email regarding this project enquiry, in line with the',
    formPrivacyLink: 'Privacy Policy',
    formSubmit: 'Submit An Enquiry',
    formSubmitting: 'Submitting Enquiry...',
    formHelper: 'Quick 30-second enquiry · Direct response from our South India engineering desk.',
    formSuccessEyebrow: 'Enquiry Received · Reference',
    formSuccessTitle: 'Thanks for Reaching Out!',
    formSuccessBody:
      'Your enquiry has been recorded. Our engineering team will contact you shortly on your phone or email—or you can continue directly on WhatsApp now.',
    formSuccessSummaryTitle: 'Enquiry Summary',
    formSuccessWaCta: 'Continue on WhatsApp',
    formSuccessCallCta: 'Call',
    formSuccessReset: 'Submit Another Enquiry',
    mobileCall: 'Call Team',
    mobileWa: 'WhatsApp',
  },
  ta: {
    navHome: 'முகப்பு',
    navAbout: 'எங்களைப் பற்றி',
    navServices: 'சேவைகள்',
    navProjects: 'திட்டங்கள்',
    navLocations: 'பகுதிகள்',
    navContact: 'தொடர்பு',
    navCta: 'விசாரணை சமர்ப்பிக்கவும்',
    heroEyebrow: '43+ ஆண்டுகள் ஒருங்கிணைந்த பொறியியல் அனுபவம்',
    heroH1: 'பெங்களூரின் வணிக கட்டுமானம் மற்றும் பொறியியல் பணிகள்',
    heroSub:
      'தென்னிந்தியா முழுவதும் வணிக கட்டிட கட்டுமானம், புதுப்பித்தல், வாட்டர்ப்ரூஃபிங், எபாக்சி ஃப்ளோரிங் மற்றும் சிறப்பு பொறியியல் சேவைகள் – ஒரே நம்பகமான குழுவிடம்.',
    heroProof1: '179+ நிறைவடைந்த திட்டங்கள்',
    heroProof2: '11 சேவைப் பிரிவுகள்',
    heroProof3: 'தென்னிந்தியா முழுவதும் சேவை',
    heroPrimaryCta: 'விசாரணை சமர்ப்பிக்கவும்',
    heroSecondaryCta: 'எங்கள் குழுவுடன் பேசவும்',
    heroVisualLabel: 'வணிக மற்றும் தொழிற்சாலை சிவில் பொறியியல் · தென்னிந்தியா',
    heroVisualCaption:
      'மாதிரி வணிக கட்டிடக் காட்சி · நேரடி V-Will திட்டப் புகைப்படங்கள் ஆலோசனையின் போது பகிரப்படும்',
    stat1Label: 'ஆண்டுகள் ஒருங்கிணைந்த அனுபவம்',
    stat1Desc: 'தலைமை மற்றும் தொழில்நுட்பக் குழுக்களின் ஒருங்கிணைந்த நேரடி கள அனுபவம்.',
    stat2Label: 'நிறைவடைந்த திட்டங்கள்',
    stat2Desc: 'வணிக கட்டிடங்கள், தொழிற்சாலைகள், கிடங்குகள் மற்றும் சிறப்பு சிவில் பணிகள்.',
    stat3Label: 'சேவைப் பிரிவுகள்',
    stat3Desc: 'புதிய வணிக கட்டுமானம் முதல் வாட்டர்ப்ரூஃபிங், எபாக்சி மற்றும் பேவர் பணிகள் வரை.',
    stat4Title: 'தென்னிந்தியா',
    stat4Label: 'பிராந்திய சேவைப் பரப்பு',
    stat4Desc: 'சென்னை தலைமை அலுவலகம் மூலம் தென்னிந்தியாவின் முக்கிய வணிக மையங்களில் சேவை.',
    probEyebrow: 'உங்கள் கட்டிடத் தேவையுடன் தொடங்குங்கள்',
    probH2: 'உங்கள் வணிக கட்டிடத்தில் பணிகள் அல்லது சிக்கல்கள் உள்ளதா?',
    probSub:
      'புதிய கட்டிடம் கட்ட வேண்டுமா, பழைய சொத்தைப் புதுப்பிக்க வேண்டுமா, நீர் கசிவு உள்ளதா அல்லது தொழிற்சாலை தரையை மேம்படுத்த வேண்டுமா? உங்கள் தேவையைப் பகிருங்கள்.',
    matchedPrefix: 'பொருத்தமான சேவை:',
    servEyebrow: '11 சிறப்புப் பொறியியல் சேவைப் பிரிவுகள்',
    servH2: 'உங்களுக்கு என்ன வேலை தேவை? சரியான பொறியியல் தீர்வு எங்களிடம் உள்ளது.',
    servSub:
      'பயன்பாடுகள், வேலை அளவு, செலவுக் காரணிகள் மற்றும் கேள்விகளைப் பார்க்க கீழே உள்ள சேவையைத் தேர்ந்தெடுக்கவும் அல்லது பல சேவைகளை ஒரே குழுவுடன் ஒருங்கிணைக்கவும்.',
    servMultiCta: 'பல சேவைகள் தேவையா? ஒருங்கிணைந்த ஆலோசனை பெறுங்கள்',
    viewService: 'சேவையைப் பார்க்க',
    enquireBtn: 'விசாரிக்க',
    whyEyebrow: 'ஒப்பந்ததாரர் தேர்வு அளவுகோல்கள்',
    whyH2: 'ஒப்பந்ததாரரைத் தேர்ந்தெடுக்கும் முன் இந்த 4 விஷயங்களைச் சரிபார்க்கவும்.',
    whySub:
      'உங்கள் வணிக சொத்து மதிப்புமிக்க முதலீடு. ஒப்பந்ததாரரைத் தேர்ந்தெடுக்கும் முன் அனுபவம், திறன் மற்றும் வேலைத் தரத்தை உறுதிசெய்யுங்கள்.',
    whyCta: 'விசாரணை சமர்ப்பிக்கவும்',
    projEyebrow: 'வேலை அளவு மற்றும் செயல்பாட்டு ஆதாரம்',
    projH2: 'பணிகளைப் பாருங்கள். அனுபவத்தைப் புரிந்துகொள்ளுங்கள்.',
    projSub:
      'தென்னிந்தியா முழுவதும் உள்ள எங்கள் பிரதிநிதித்துவ வணிக பொறியியல் பணிகளைப் பாருங்கள். பொறியியல் சவால் மற்றும் செயல்முறையைப் பார்க்க கார்டை அழுத்தவும்.',
    projCaption: 'மாதிரிப் பணி வடிவமைப்பு · நேரடி தளப் புகைப்படங்கள் ஆலோசனையில் பகிரப்படும்',
    projAction: 'விரிவான திட்டம் பார்க்க',
    projDisclaimer:
      'வாடிக்கையாளர் ரகசியத்தன்மையைப் பாதுகாக்க, எங்கள் 179+ திட்டங்களின் அங்கீகரிக்கப்பட்ட புகைப்படங்கள் நேரடி ஆலோசனையின் போது காட்டப்படும்.',
    projMoreLink: 'முழு திட்டப் பக்கத்தைத் திறக்க →',
    procEyebrow: 'தொடர்பு கொண்ட பிறகான தெளிவான படிகள்',
    procH2: 'உங்கள் திட்டத்தைத் தொடங்குவது மிகவும் எளிது.',
    procSub:
      'குழப்பமோ யூக மதிப்பீடுகளோ இல்லை. ஒவ்வொரு விசாரணையையும் எங்கள் பொறியியல் குழு கையாளும் முறை இதோ.',
    procNoteLabel: 'வெளிப்படையான கால அட்டவணைக் குறிப்பு:',
    procNoteText:
      'தள ஆய்வு நேரம், இறுதி மதிப்பீடு, தொடங்கும் தேதி மற்றும் பணி அட்டவணை ஆகியவை உண்மையான வேலை அளவு, தளத் தயார்நிலை, தென்னிந்திய நகரம் மற்றும் குழு இருப்பைப் பொறுத்து அமையும்.',
    leadEyebrow: 'பொறுப்புள்ள தலைமை',
    leadH2: 'ஒவ்வொரு திட்டத்திற்கும் பின்னால் உள்ள அனுபவமிக்க தலைமை.',
    leadSub:
      'தென்னிந்தியா முழுவதும் நடைமுறைப் பொறியியல் முடிவுகள், வெளிப்படையான ஆலோசனை மற்றும் நம்பகமான செயல்பாட்டிற்கு V-Will Engineering தலைமை உறுதியாக உள்ளது.',
    emblemEyebrow: 'V-Will சின்னத்தின் வடிவமைப்பு',
    emblemH3: 'எங்கள் அதிகாரப்பூர்வ பொறியியல் சின்னம்',
    emblemProfileLink: 'நிறுவன விவரம் & தரங்களைப் படிக்க',
    locEyebrow: 'சேவை வழங்கும் பகுதிகள்',
    locH2: 'தென்னிந்தியா முழுவதும் வணிக பொறியியல் சேவைகள்.',
    locSub:
      'சென்னை தலைமை அலுவலகத்தில் இருந்து தென்னிந்தியாவின் முக்கிய வணிக மற்றும் தொழில் மண்டலங்களில் பணியாற்றுகிறோம். கீழே உங்கள் பகுதியைத் தேர்ந்தெடுக்கவும்.',
    urgH2: 'நிலுவையில் உள்ள கட்டிடப் பணிகளைப் பெரிய சிக்கலாக மாற்றாதீர்கள்.',
    urgSub:
      'புதிய திட்டம் அல்லது கட்டிடப் பழுதுபார்ப்பு எதுவானாலும், சரியான அடுத்த படி மற்றும் கால அளவை அறிய முன்கூட்டியே ஆலோசிக்கவும்.',
    refEyebrow: 'உண்மையான வாடிக்கையாளர் சான்றுக் கொள்கை',
    refH2: 'உண்மையான வணிகப் பணிகளிலிருந்து நேரடி சான்றுகள் – போலியான விமர்சனங்கள் இல்லை.',
    refSub:
      'வாடிக்கையாளரின் எழுத்துப்பூர்வ அனுமதிக்குப் பிறகே பெயருடன் கூடிய கருத்துகளை வெளியிடுகிறோம். ஆலோசனையின் போது உங்கள் கட்டிட வகைக்கு ஏற்ப முந்தைய திட்டத் தகவல்களைப் பகிர்கிறோம்.',
    faqEyebrow: 'பொதுவான திட்டக் கேள்விகள்',
    faqH2: 'விசாரிக்கும் முன் தெளிவான பதில்கள்.',
    ctaEyebrow: 'உங்கள் திட்டத்தைப் பற்றி ஆலோசிப்போம்',
    ctaH2: 'உங்கள் திட்டம் தெளிவான ஆலோசனையுடன் தொடங்குகிறது.',
    ctaSub:
      'எங்கள் தொடர்பு படிவத்தில் உங்கள் பெயர், தொலைபேசி எண், மின்னஞ்சல் மற்றும் நகரத்தைப் பகிருங்கள். எங்கள் பொறியியல் குழு உடனடியாகத் தொடர்பு கொள்ளும்.',
    directBoxTitle: 'நேரடியாக அழைக்கவோ வாட்ஸ்அப் செய்யவோ விருப்பமா?',
    directBoxWa: 'வாட்ஸ்அப்பில் செய்தி அனுப்பவும்',
    directBoxNote:
      'தலைமை அலுவலகம்: சென்னை · தென்னிந்தியா முழுவதும் உள்ள வணிக மற்றும் தொழிற்சாலை உரிமையாளர்கள், இயக்குநர்கள் மற்றும் மேலாளர்களுக்குச் சேவை.',
    formEyebrow: 'முதன்மை திட்டத் தொடர்பு படிவம்',
    formTitle: 'உங்கள் திட்டத்தைப் பகிருங்கள்',
    formNameLabel: 'பெயர்',
    formNamePlaceholder: 'உங்கள் முழுப் பெயரை உள்ளிடவும்',
    formPhoneLabel: 'தொலைபேசி எண்',
    formPhonePlaceholder: '10 இலக்க மொபைல் எண்',
    formEmailLabel: 'மின்னஞ்சல்',
    formEmailPlaceholder: 'you@company.com',
    formCityLabel: 'நகரம்',
    formCityPlaceholder: 'எ.கா., சென்னை, பெங்களூரு, ஹைதராபாத், கோயம்புத்தூர், கொச்சி',
    formConsent:
      'இந்தத் திட்ட விசாரணை தொடர்பாக V-Will Engineering Private Limited என்னை தொலைபேசி, வாட்ஸ்அப் அல்லது மின்னஞ்சல் மூலம் தொடர்பு கொள்ள சம்மதிக்கிறேன் —',
    formPrivacyLink: 'தனியுரிமைக் கொள்கை',
    formSubmit: 'விசாரணை சமர்ப்பிக்கவும்',
    formSubmitting: 'சமர்ப்பிக்கப்படுகிறது...',
    formHelper: '30 வினாடி விசாரணை · எங்கள் தென்னிந்தியப் பொறியியல் குழுவிடமிருந்து விரைவான பதில்.',
    formSuccessEyebrow: 'விசாரணை பெறப்பட்டது · குறிப்பு எண்',
    formSuccessTitle: 'தொடர்பு கொண்டமைக்கு நன்றி!',
    formSuccessBody:
      'உங்கள் விசாரணை பதிவு செய்யப்பட்டுள்ளது. எங்கள் பொறியியல் குழு விரைவில் உங்கள் தொலைபேசி அல்லது மின்னஞ்சலில் தொடர்பு கொள்ளும் — அல்லது இப்போதே வாட்ஸ்அப்பில் தொடரலாம்.',
    formSuccessSummaryTitle: 'விசாரணைச் சுருக்கம்',
    formSuccessWaCta: 'வாட்ஸ்அப்பில் தொடரவும்',
    formSuccessCallCta: 'அழைக்க',
    formSuccessReset: 'மற்றொரு விசாரணை சமர்ப்பிக்க',
    mobileCall: 'அழைக்க',
    mobileWa: 'வாட்ஸ்அப்',
  },
} as const;
