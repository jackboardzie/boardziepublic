
export interface FormDataTypes {
    _id: any;
    contact_info?: {
        user_first_name: string;
        user_last_name: string;
        user_email: string;
        user_password: string;
        user_phone: string;
        user_company?: string;
        user_website_url?: string;
    },
    listing_location: LocationTypes,
    property: {
        price: number;
        distressed: string
        title: string;
        description: string;
        finance_options: FinanceOptionEnum[];
    },
    details: {
        media_type: MediaTypeEnum[];
        visibility_direction?: string;
        view?: string;
        size: {
            width: string;
            height: string;
        };
        daily_circulation?: number;
        images?: {
            url: string | File
            name: string
        }[];
        attachments?: {
            url: string | File,
            name: string
        }[];
        illuminated: string
        video_url?: {
            url: string | File,
            name: string
        }[]
    };
    listingType: "rent" | "sale"

}

export enum FinanceOptionEnum {
    CASH = "Cash",
    NEW_LOAN = "New Loan",
    SELLER_FINANCING = "Seller Financing",
    ASSUMABLE_LOAN = "Assumable Loan"
}

export interface LocationTypes {
    type: 'Point';
    coordinates: number[];
    country: string;
    state: string;
    city: string;
    address: string;
    latitude: number;
    longitude: number;
}


export enum MediaTypeEnum {
    BILLBOARD = "Billboard",
    STREET_FURNITURE = "Street Furniture",
    MOBILE_BILLBOARD = "Mobile Billboard",
    WALLSCAPE = "Wallscape",
    TRANSIT_DISPLAY = "Transit Display",
    MALL_DISPLAY = "Mall Display",
    DIGITAL_BILLBOARD = "Digital Billboard",
    OTHER = "Other",
    VINYL_BILLBOARD = "Vinyl Billboard",
    BUS_SHELTER = "Bus Shelter",
    DIGITAL_POSTER = "Digital Poster",
    DIGITAL_BULLETIN = "Digital Bulletin",
    VINYL_BULLETIN = "Vinyl Bulletin",
    STATIC = "Static",
    STATIC_POSTER = "Static Poster",
    STREET_POSTER = "Street Poster",
    PERMENANT_BULLETIN = "Permanent Bulletin",
    JUNIOR_BULLETIN = "Junior Bulletin",
    ROTARY_BULLETIN = "Rotary Bulletin",
    POSTER = "Poster",
    JUNIOR_POSTER = "Junior Poster"
}
