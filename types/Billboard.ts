export interface Billboard {
  _id: string;
  name: string;
  mediaType: string[];
  financeOptions: string[];
  status: string;
  location: {
    country: string;
    state: string;
    city: string;
    address: string;
    latitude: number;
    longitude: number;
  };
  price: number;
  isForRent: boolean;
  isForSale: boolean;
}

interface Location {
  type: "Point"; // Fixed to "Point" as per your schema
  coordinates: [number, number]; // [longitude, latitude]
  country: string;
  state: string;
  city: string;
  address?: string;
  latitude: number;
  longitude: number;
}

interface Size {
  width?: number;
  height?: number;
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
  mediaType?: Array<"Billboard" | "Street Furniture" | "Mobile Billboard" | "Wallscape" | "Transit Display" | "Mall Display" | "Digital Billboard" | "Other" | "Vinyl Billboard" | "Bus Shelter" | "Digital Poster" | "Digital Bulletin" | "Vinyl Bulletin" | "Static" | "Static Poster" | "Street Poster">;
  visibilityDirection?: string;
  view?: string;
  size?: Size;
  dailyCirculation?: number;
  listingType: Array<"Rent" | "Sell">;
  illuminated: boolean;
  images: {
    url: string;
    name: string;
    _id: string;
  }; // Array of image URLs
  attachments: {
    url: string;
    name: string;
    _id: string;
  }; // Array of file URLs (e.g., sales sheets, floor plans)
  owner: {
    _id: string;
    name: string;
    email: string;
  }; // ObjectId of the User (as a string)
  createdAt: Date;
  status: "Available" | "Booked" | "Sold";
  likeCount: number;
  likedByUsers?: string[]; // Array of ObjectIds of users who liked the billboard
  billingStatus: "active" | "inactive" | "not_paid";
  subscriptionId?: string; // Stripe subscription ID
  currentPlan?: CurrentPlan;
  updatedAt?: Date; // Timestamp for updatedAt (generated automatically)
}
