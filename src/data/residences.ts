import type { Residence } from "@/types/residence";

/**
 * Structured fictional demonstration residence catalog for AUREL ESTATES.
 * All properties, architectural areas, locations, and availability statuses
 * are fictional demonstration concepts created to illustrate the brand showcase.
 */
export const residences: Residence[] = [
  {
    slug: "solara",
    name: "The Solara Residence",
    subtitle: "Cantilevered Tropical Modern Sanctuary",
    location: "Coimbatore",
    precinct: "Coimbatore — Foothills Corridor",
    propertyType: "Contemporary luxury villa",
    concept: "Tropical modern architecture.",
    introduction:
      "Defined by sweeping limestone roof planes and warm Burmese teak soffits, The Solara Residence balances deep solar shading with expansive garden and pool horizons.",
    overview:
      "Conceived as a fictional four-bedroom residence along Coimbatore's Western Ghats foothills, Solara organizes daily living around a double-height travertine pavilion that slides fully open to a black-basalt lap pool. Cross-ventilation corridors and deep cantilevered eaves shelter interiors from midday glare while welcoming late afternoon light.",
    bedrooms: 4,
    bathrooms: 5,
    builtUpAreaSqFt: 4200,
    plotAreaSqFt: 6000,
    availabilityStatus: "Conceptual Showcase",
    featured: true,
    isDemoContent: true,
    heroImage: {
      id: "solara-hero",
      src: "/images/residences/solara-exterior.jpg",
      alt: "The Solara Residence cantilevered limestone and teak villa exterior beside lap pool",
      caption: "South elevation with cantilevered teak soffits and black-basalt lap pool (Conceptual render)",
      category: "architecture",
      aspect: "landscape",
    },
    architectureGallery: [
      {
        id: "solara-arch-1",
        src: "/images/residences/solara-exterior.jpg",
        alt: "Cantilevered stone and timber upper terrace overlooking lawn and pool",
        caption: "Dual cantilevered roof planes calibrated for passive tropical shading",
        category: "architecture",
        aspect: "landscape",
      },
      {
        id: "solara-arch-2",
        src: "/images/lifestyle/lifestyle-terrace.jpg",
        alt: "Shaded outdoor teak pergola veranda with travertine table and garden view",
        caption: "Covered garden loggia bridging the living hall and outer lawn",
        category: "courtyard",
        aspect: "wide",
      },
      {
        id: "solara-arch-3",
        src: "/images/architecture/showcase-01.jpg",
        alt: "Elevated dusk view of interlocking stone and teak pavilions set in misted foliage",
        caption: "Three-quarter dusk orientation revealing interlocking pavilion volumes",
        category: "architecture",
        aspect: "wide",
      },
    ],
    interiorGallery: [
      {
        id: "solara-int-1",
        src: "/images/residences/solara-living.jpg",
        alt: "Double-height travertine living pavilion with fluted teak ceiling and open sliders",
        caption: "Double-height central living gallery opening onto the pool deck",
        category: "interior",
        aspect: "landscape",
      },
      {
        id: "solara-int-2",
        src: "/images/residences/solara-bedroom.jpg",
        alt: "Primary suite with fluted teak headboard wall and balcony greenery",
        caption: "Upper primary bedroom wing with fluted teak joinery and shaded terrace",
        category: "interior",
        aspect: "landscape",
      },
      {
        id: "solara-int-3",
        src: "/images/architecture/philosophy-materials.jpg",
        alt: "Junction of honed limestone, brushed bronze reveal, and fluted teak timber",
        caption: "Signature tactile material language — limestone, bronze, and seasoned teak",
        category: "detail",
        aspect: "portrait",
      },
    ],
    highlights: [
      "4.2m cantilevered upper volume casting continuous afternoon shade across the pool terrace",
      "Double-height central living pavilion with pocketed dark-bronze glazing",
      "Natural travertine flooring paired with acoustic fluted Burmese teak soffits",
      "Passive cross-ventilation orientation tuned to seasonal Coimbatore hill breezes",
      "Black-basalt lap pool integrated flush with the main travertine deck",
    ],
    amenities: [
      {
        label: "Basalt Lap Pool",
        detail: "Conceptual 15m stone-lined perimeter pool",
        icon: "waves",
      },
      {
        label: "Shaded Garden Loggia",
        detail: "Deep pergola terrace opening to native planting",
        icon: "trees",
      },
      {
        label: "Passive Solar Overhangs",
        detail: "Calibrated deep eaves minimizing heat gain",
        icon: "sun",
      },
      {
        label: "Cross-Breeze Spine",
        detail: "Dual-aspect openings across living & gallery zones",
        icon: "wind",
      },
      {
        label: "Natural Stone Finishes",
        detail: "Honed travertine, split basalt, and solid teak",
        icon: "layers",
      },
      {
        label: "Private Walled Enclave",
        detail: "Layered landscape buffer for quiet privacy",
        icon: "shield",
      },
    ],
    floorPlan: {
      available: false,
      assetUrl: null,
      placeholderNote:
        "Placeholder: Architectural CAD floor plans are not yet published for this conceptual residence.",
      conceptualZones: [
        {
          level: "Ground Pavilion (Demo Zoning)",
          areaEstimate: "~2,450 sq ft",
          rooms: [
            "Arrival Court & Foyer",
            "Double-Height Living Pavilion",
            "Open Dining & Conceptual Kitchen Wing",
            "Guest Suite I",
            "Pool Deck & Shaded Loggia",
          ],
        },
        {
          level: "Upper Canopy Level (Demo Zoning)",
          areaEstimate: "~1,750 sq ft",
          rooms: [
            "Primary Cantilevered Suite & Terrace",
            "Bedrooms II & III with Garden Views",
            "Study Lounge overlooking Living Atrium",
          ],
        },
      ],
    },
    locationContext: {
      heading: "Western Foothills Corridor · Coimbatore (Conceptual Setting)",
      summary:
        "Envisioned for the serene western foothills belt of Coimbatore, Tamil Nadu—celebrated for cooler evening air, mature canopy trees, and unhurried residential scale.",
      notes: [
        "Fictional conceptual site — no real-world plot number or street address is assigned.",
        "Oriented away from peak western sun while welcoming morning garden light.",
        "Framed around native tropical botanical planting suited to Coimbatore's climate.",
      ],
    },
  },
  {
    slug: "verdant",
    name: "The Verdant House",
    subtitle: "Inward-Looking Courtyard Garden Villa",
    location: "Coimbatore",
    precinct: "Coimbatore — Garden Precinct",
    propertyType: "Garden residence",
    concept: "Nature-inspired private living.",
    introduction:
      "Built around a sunken rain-washed courtyard and sculptural frangipani tree, The Verdant House dissolves the boundary between quiet shelter and living botanical sanctuary.",
    overview:
      "Designed as an intimate three-bedroom garden residence concept, Verdant wraps low stone-and-timber pavilions around a central planted water court. A shaded stone colonnade leads guests across floating travertine slabs into calm, naturally cooled interiors shaded by dense tropical foliage.",
    bedrooms: 3,
    bathrooms: 4,
    builtUpAreaSqFt: 3100,
    plotAreaSqFt: 4800,
    availabilityStatus: "Design Study",
    featured: true,
    isDemoContent: true,
    heroImage: {
      id: "verdant-hero",
      src: "/images/architecture/showcase-02.jpg",
      alt: "The Verdant House shaded natural stone colonnade and fern courtyard arrival path",
      caption: "Arrival colonnade and stone stepping slabs amidst lush tropical ferns (Conceptual render)",
      category: "architecture",
      aspect: "wide",
    },
    architectureGallery: [
      {
        id: "verdant-arch-1",
        src: "/images/architecture/showcase-02.jpg",
        alt: "Natural stone colonnade leading past ferns toward timber entrance canopy",
        caption: "Shaded stone colonnade welcoming quiet entry through planted beds",
        category: "architecture",
        aspect: "wide",
      },
      {
        id: "verdant-arch-2",
        src: "/images/architecture/philosophy-nature.jpg",
        alt: "Sunken tropical courtyard with frangipani tree and basalt stepping slabs over water",
        caption: "Central sunken water court with frangipani canopy and moss-lined stone",
        category: "courtyard",
        aspect: "portrait",
      },
      {
        id: "verdant-arch-3",
        src: "/images/lifestyle/lifestyle-courtyard.jpg",
        alt: "Open-air courtyard dining veranda framed by stone walls and evening greenery",
        caption: "Courtyard-facing dining veranda opening onto evening palms",
        category: "courtyard",
        aspect: "portrait",
      },
    ],
    interiorGallery: [
      {
        id: "verdant-int-1",
        src: "/images/architecture/philosophy-light.jpg",
        alt: "Louvered gallery corridor filtering afternoon sun across travertine stone",
        caption: "Daylit gallery spine linking sleeping wings along the garden edge",
        category: "interior",
        aspect: "portrait",
      },
      {
        id: "verdant-int-2",
        src: "/images/architecture/showcase-04.jpg",
        alt: "Open living space overlooking twilight garden and courtyard water",
        caption: "Garden-facing salon with full-height retractable bronze glazing",
        category: "interior",
        aspect: "wide",
      },
      {
        id: "verdant-int-3",
        src: "/images/architecture/philosophy-materials.jpg",
        alt: "Tactile stone, fluted wood, and brushed bronze surface study",
        caption: "Natural lime plaster, dressed limestone, and hand-rubbed teak details",
        category: "detail",
        aspect: "portrait",
      },
    ],
    highlights: [
      "Central sunken courtyard acting as a microclimate thermal lung for every room",
      "Rhythmic dressed-stone colonnade sheltering a rain-protected arrival walk",
      "Overhead teak sky-louvers casting evolving daylight geometry across travertine floors",
      "Three private garden-facing bedroom suites separated for acoustic tranquility",
      "Native fern, heliconia, and frangipani landscaping designed for effortless maturity",
    ],
    amenities: [
      {
        label: "Sunken Water Court",
        detail: "Evaporative cooling basin at the heart of the plan",
        icon: "waves",
      },
      {
        label: "Botanical Sanctuary",
        detail: "Multi-layered native tropical courtyard garden",
        icon: "trees",
      },
      {
        label: "Louvered Sky Gallery",
        detail: "Filtered zenithal light along interior corridors",
        icon: "sun",
      },
      {
        label: "Natural Stack Cooling",
        detail: "Open court geometry drawing warm air upward",
        icon: "wind",
      },
      {
        label: "Artisan Stonework",
        detail: "Split basalt stepping slabs and travertine plinths",
        icon: "layers",
      },
      {
        label: "Intimate Perimeter",
        detail: "Single-family private walled garden footprint",
        icon: "shield",
      },
    ],
    floorPlan: {
      available: false,
      assetUrl: null,
      placeholderNote:
        "Placeholder: Architectural CAD floor plans are not yet published for this conceptual residence.",
      conceptualZones: [
        {
          level: "Courtyard Ground Plan (Demo Zoning)",
          areaEstimate: "~2,300 sq ft",
          rooms: [
            "Stone Colonnade Arrival",
            "Sunken Frangipani Water Court",
            "Open Courtyard Dining & Veranda",
            "Garden Living Salon",
            "Ground Garden Suite",
          ],
        },
        {
          level: "Private Canopy Wing (Demo Zoning)",
          areaEstimate: "~800 sq ft",
          rooms: [
            "Primary Quiet Suite",
            "Reading Terrace & Garden Overlook",
            "Guest Bedroom Suite III",
          ],
        },
      ],
    },
    locationContext: {
      heading: "Garden Precinct · Coimbatore (Conceptual Setting)",
      summary:
        "Conceived for a leafy residential enclave in Coimbatore where mature canopy trees and quiet lanes reward inward-focused courtyard architecture.",
      notes: [
        "Fictional conceptual site — no real-world parcel or street address is assigned.",
        "Planned to preserve perimeter tree lines while enclosing a serene inner garden.",
        "Elevated stone plinths mitigate seasonal monsoon runoff gracefully.",
      ],
    },
  },
  {
    slug: "signature",
    name: "The Aurel Signature",
    subtitle: "Flagship Pavilion Over Mirror Water",
    location: "Coimbatore",
    precinct: "Coimbatore — Botanical Ridge",
    propertyType: "Premium private villa",
    concept: "Contemporary architectural elegance.",
    introduction:
      "The architectural flagship of AUREL ESTATES—an expansive five-bedroom twilight pavilion suspended above a mirror-black infinity basin with commanding spatial presence.",
    overview:
      "Envisioned on a generous 9,600 sq ft conceptual estate plot, The Aurel Signature brings together monumental travertine walls, razor-thin dark bronze overhangs, and seamless indoor-outdoor entertaining pavilions. Warm architectural lighting transforms the villa at dusk into a glowing lantern reflected across calm still water.",
    bedrooms: 5,
    bathrooms: 6,
    builtUpAreaSqFt: 6500,
    plotAreaSqFt: 9600,
    availabilityStatus: "Private Preview (Demo)",
    featured: true,
    isDemoContent: true,
    heroImage: {
      id: "signature-hero",
      src: "/images/architecture/showcase-03.jpg",
      alt: "The Aurel Signature cantilevered twilight glass pavilion reflected in black basalt infinity pool",
      caption: "Twilight reflection over the cantilevered basalt infinity basin (Conceptual render)",
      category: "architecture",
      aspect: "wide",
    },
    architectureGallery: [
      {
        id: "signature-arch-1",
        src: "/images/architecture/showcase-03.jpg",
        alt: "Low-angle twilight view across dark infinity pool toward illuminated timber-and-stone pavilion",
        caption: "Floating living terrace cantilevered seamlessly over dark basalt water",
        category: "architecture",
        aspect: "wide",
      },
      {
        id: "signature-arch-2",
        src: "/images/hero/hero-poster.jpg",
        alt: "Two-storey dusk view of flagship stone and teak villa reflected in pool",
        caption: "Dual-level dusk elevation highlighting upper primary suite overhang",
        category: "architecture",
        aspect: "wide",
      },
      {
        id: "signature-arch-3",
        src: "/images/architecture/showcase-01.jpg",
        alt: "Aerial dusk perspective of multi-pavilion stone villa estate set against misty hills",
        caption: "Estate-scale masterplan nestled beneath ridge treeline",
        category: "architecture",
        aspect: "wide",
      },
    ],
    interiorGallery: [
      {
        id: "signature-int-1",
        src: "/images/architecture/showcase-04.jpg",
        alt: "Double-height glass living pavilion opening to twilight pool and tropical trees",
        caption: "Main entertaining pavilion opening completely to the twilight water terrace",
        category: "interior",
        aspect: "wide",
      },
      {
        id: "signature-int-2",
        src: "/images/lifestyle/lifestyle-courtyard.jpg",
        alt: "Formal teak courtyard dining space illuminated by warm bronze pendant at dusk",
        caption: "Formal courtyard dining loggia anchored by monolithic teak carpentry",
        category: "interior",
        aspect: "portrait",
      },
      {
        id: "signature-int-3",
        src: "/images/residences/solara-bedroom.jpg",
        alt: "Architectural timber-walled suite opening to planted balcony veranda",
        caption: "Material and timber-wall bedroom study in warm late afternoon light",
        category: "interior",
        aspect: "landscape",
      },
    ],
    highlights: [
      "Monumental cantilevered limestone terrace hovering dramatically above infinity edge water",
      "Five bespoke bedroom suites arranged across dual wings for multi-generational privacy",
      "Full-height architectural glazing framed in custom slimline dark-bronze mullions",
      "Warm architectural cove and grazing stone illumination engineered for twilight calm",
      "Seamless flow between formal courtyard dining, gallery lounge, and outer veranda",
    ],
    amenities: [
      {
        label: "Infinity Mirror Pool",
        detail: "Full-span basalt infinity pool & reflection edge",
        icon: "waves",
      },
      {
        label: "Estate Grounds",
        detail: "9,600 sq ft conceptual tropical landscape plot",
        icon: "trees",
      },
      {
        label: "Twilight Lighting Design",
        detail: "Warm recessed architectural grazing illumination",
        icon: "sun",
      },
      {
        label: "Pavilion Crossflow",
        detail: "Column-free retractable spans for open breeze",
        icon: "wind",
      },
      {
        label: "Flagship Materiality",
        detail: "Honed travertine, split basalt, bronze & teak",
        icon: "layers",
      },
      {
        label: "Private Estate Scale",
        detail: "Dedicated guest wing & private arrival forecourt",
        icon: "shield",
      },
    ],
    floorPlan: {
      available: false,
      assetUrl: null,
      placeholderNote:
        "Placeholder: Architectural CAD floor plans are not yet published for this conceptual residence.",
      conceptualZones: [
        {
          level: "Pavilion & Pool Deck Level (Demo Zoning)",
          areaEstimate: "~4,100 sq ft",
          rooms: [
            "Monumental Arrival Court & Water Bridge",
            "Grand Double-Height Living Pavilion",
            "Courtyard Dining Loggia & Culinary Studio",
            "Two Private Ground Guest Suites",
            "Cantilevered Pool Deck & Fire Lounge",
          ],
        },
        {
          level: "Upper Ridge Wing (Demo Zoning)",
          areaEstimate: "~2,400 sq ft",
          rooms: [
            "Signature Primary Wing & Private Horizon Deck",
            "Family Library / Architectural Gallery",
            "Suites IV & V with Elevated Canopy Views",
          ],
        },
      ],
    },
    locationContext: {
      heading: "Botanical Ridge · Coimbatore (Conceptual Setting)",
      summary:
        "Imagined atop gentle terrain in Coimbatore overlooking mature palm and rain-tree canopies toward distant Western Ghats mist.",
      notes: [
        "Fictional conceptual site — no real-world land parcel or street address is assigned.",
        "Sited to capture long sunset twilight reflections across the water axis.",
        "Low-profile stepped geometry follows natural contours gracefully.",
      ],
    },
  },
];
