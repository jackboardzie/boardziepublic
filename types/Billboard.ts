interface FileItem {
  _id?: string;
  url: string;
  name: string;
}

interface Location {
  type: "Point"; // Fixed to "Point" as per your schema
  coordinates: [number, number]; // [longitude, latitude]
  country: string;
  state?: string;
  city?: string;
  roadway?: string;
  address?: string;
  latitude: number;
  longitude: number;
  nearestZip?: number;
  geoId?: number;
  zcta?: boolean;
  parentZcta?: number;
  countyFips?: number;
  countyName?: string;
  countyWeights?: string;
  timezone?: string;
}

interface Size {
  width?: string;   // e.g.  10'6\"
  height?: string;  // e.g.  36'0\"
}

interface CurrentPlan {
  planId: string; // Plan ID (refers to a "Plan" document)
  duration: "quarterly"; // Hardcoded based on your schema
  startDate: Date;
  endDate: Date;
}

export interface BillboardExtendTypes {
  _id: string;
  title: string;
  description: string;

  location: Location;

  price: number;
  distressed?: boolean;
  financeOptions?: Array<"Cash" | "New Loan" | "Seller Financing" | "Assumable Loan">;
  mediaType?: Array<
    | "Billboard"
    | "Street Furniture"
    | "Mobile Billboard"
    | "Wallscape"
    | "Transit Display"
    | "Mall Display"
    | "Digital Billboard"
    | "Other"
    | "Vinyl Billboard"
    | "Bus Shelter"
    | "Digital Poster"
    | "Digital Bulletin"
    | "Vinyl Bulletin"
    | "Static"
    | "Static Poster"
    | "Street Poster"
    | "Permanent Bulletin"
    | "Junior Bulletin"
    | "Rotary Bulletin"
    | "Poster"
    | "Junior Poster"
  >;
  visibilityDirection?: string;
  view?: string;

  areaStats: AreaStats;

  size?: Size;

  dailyCirculation?: number;
  listingType: "Rent" | "Sale";
  illuminated: boolean;
  images: FileItem[]; // Array of image URLs
  attachments: FileItem[];
  videoUrl: FileItem[];

  uploadedBy: "User" | "Admin";

  owner: {
    _id: string;
    name: string;
    email: string;
    userAvatar: string;
    lastSeen: Date;
    companyName: string | null | undefined
    role: "admin" | "user" | undefined
  }; // ObjectId of the User (as a string)

  createdAt: Date;
  updatedAt?: Date; // Timestamp for updatedAt (generated automatically)

  status: "Available" | "Booked" | "Sold";
  likeCount: number;
  likedByUsers?: string[]; // Array of ObjectIds of users who liked the billboard
  viewsCount?: number;

  billingStatus: "active" | "inactive" | "not_paid";
  subscriptionId?: string; // Stripe subscription ID
  currentPlan?: CurrentPlan;
}

// demographics & area stats
export interface AreaStats {
  incomeHouseholdMedian?: number;
  ageMedian?: number;
  avgEducationLevelClgOrAbove?: number;
  raceWhite?: number;
  raceBlack?: number;
  raceAsian?: number;
  raceHisp?: number;
  homeOwnership?: number;
  familySize?: number;
  density?: number;
  areaDevelopment?: "Urban" | "Suburban" | "Rural";
  lifeStyleSegment?: string;
  market?: string;
  population?: number;
  malePercent?: number;
  femalePercent?: number;
  marriedPercent?: number;
  homeValueMedian?: number;
  rentMedian?: number;
  laborForceParticipation?: number;
  unemploymentRate?: number;
  raceNative?: number;
  racePacific?: number;
  raceOther?: number;
  raceMultiple?: number;
}
