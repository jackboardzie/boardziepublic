
export interface PlansTypes {
    id: string;
    name: string;
    priceMonthly: number;
    billQuarterly: number;
    features: string[];
    buttonPath: string;
}

export interface WhyListTypes {
    title: string;
    benefits: string[];
    contactInfo: {
        line1: string;
        line2: string;
        line3: string;
        contactNumber: {
            name: string;
            value: string;
        };
    };
}