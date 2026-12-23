export type AvailabilityStatus = "Conceptual Showcase" | "Design Study" | "Private Preview (Demo)";

export interface GalleryMediaItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: "architecture" | "interior" | "courtyard" | "detail";
  aspect: "landscape" | "portrait" | "wide";
}

export interface FloorPlanZone {
  level: string;
  areaEstimate: string;
  rooms: string[];
}

export interface FloorPlanAsset {
  available: boolean;
  assetUrl: string | null;
  placeholderNote: string;
  conceptualZones: FloorPlanZone[];
}

export interface Residence {
  slug: string;
  name: string;
  subtitle: string;
  location: string;
  precinct: string;
  propertyType: string;
  concept: string;
  introduction: string;
  overview: string;
  bedrooms: number;
  bathrooms: number;
  builtUpAreaSqFt: number;
  plotAreaSqFt: number;
  availabilityStatus: AvailabilityStatus;
  featured: boolean;
  isDemoContent: true;
  heroImage: GalleryMediaItem;
  architectureGallery: GalleryMediaItem[];
  interiorGallery: GalleryMediaItem[];
  highlights: string[];
  amenities: {
    label: string;
    detail: string;
    icon: "waves" | "trees" | "sun" | "wind" | "layers" | "shield";
  }[];
  floorPlan: FloorPlanAsset;
  locationContext: {
    heading: string;
    summary: string;
    notes: string[];
  };
}

export interface FilterState {
  category: string;
  bedrooms: string;
  location: string;
  sortBy: "featured" | "bedrooms-desc" | "area-desc" | "name-asc";
}

export interface EnquiryPayload {
  name: string;
  email: string;
  phone: string;
  property: string;
  preferredContact: "Email" | "Phone" | "WhatsApp";
  message: string;
  consent: boolean;
  honeypot?: string;
  formRenderedAt?: number;
}

export interface EnquirySubmissionResult {
  status: "submitted" | "demo" | "error";
  provider: "supabase" | "endpoint" | "none";
  message: string;
  referenceId?: string;
}
