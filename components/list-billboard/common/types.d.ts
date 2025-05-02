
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
    sale_type: string
}