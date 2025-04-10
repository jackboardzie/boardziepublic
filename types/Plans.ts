export interface PlanTypes {
    _id: string;
    name: string;
    features: string[];
    priceMonthly: string;
    billQuarterly: string;
    priceId: string;
    link: string;
    recommended?: boolean;
}