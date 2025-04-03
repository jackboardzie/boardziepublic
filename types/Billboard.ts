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