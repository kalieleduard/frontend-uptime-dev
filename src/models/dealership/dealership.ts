export interface Dealership {
    id: string;
    name: string;
    address: string;
    distance?: number;
    geoLocation: {
        lat: number;
        lng: number;
    };
    city?: string;
    state?: string;
    neighborhood?: string;
}

export interface DealershipConsultant {
    id: string | null;
    name: string;
    scheduleDates?: Date[];
}