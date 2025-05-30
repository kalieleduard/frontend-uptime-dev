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
    cnpj?: string;
    cell?: string;
    areaCode?: string;
    representative?: string;
}

export interface DealershipConsultant {
    id: string | null;
    name: string;
    scheduleDates?: Date[];
}