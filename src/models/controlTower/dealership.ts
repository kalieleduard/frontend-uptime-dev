export interface Dealership {
    id: string;
    name: string;
    address: string;
    neighborhood?: string;
    distance?: number;
    city?: string;
    state?: string;
    geoLocation: {
        lat: number;
        lng: number;
    };
}

export interface DealershipAddress {
    address: string;
    neighborhood: string;
    city: string;
    state: string;
}

export interface DealershipConsultant {
    id: string | null;
    name: string;
    scheduleDates?: Date[];
}