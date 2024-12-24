export interface Dealership {
    id: string;
    name: string;
    address: string;
    distance?: number;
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
    id: string;
    name: string;
    scheduleDates?: Date[];
}