export interface Dealership {
    id: string;
    name: string;
    address: string;
    neighborhood?: string;
    distance?: number;
    city?: string;
    state?: string;
    regional?: string;
    geoLocation?: {
        lat: number;
        lng: number;
    };
}

export interface DealershipConsultant {
    id: string | null;
    name: string;
    scheduleDates?: Date[];
}