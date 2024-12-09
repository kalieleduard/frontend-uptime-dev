export interface Asset {
    id: string;
    name: string;
    imageUrl: string;
    group: string;
    licensePlate: string;
    chassis: string;
    odometer: number;
    hourmeter: number;
    tags: string[];
}