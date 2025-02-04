import { ScheduleCheckup } from "../fleetManager/checkup";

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
    plans: AssetPlan[];
    volksTotalPlan?: string;
    madeCheckups: ScheduleCheckup[];
    madeOilChangeCheckups?: ScheduleCheckup[];
    nextCheckup?: ScheduleCheckup;
    nextCheckups: ScheduleCheckup[];
    nextOilChangeCheckups?: ScheduleCheckup[];
    model: string;
    year: number;
    score?: number;
    groupName?: string;
    groups?: string[];
    warrantyStatus?: string;
    status?: string;
    geoLocation?: AssetGeoLocation;
    campaigns?: VehicleCampaigns;
    lastCheckup?: ScheduleCheckup;
}

export interface VehicleCampaigns {
    list: CampaignsDetails[];
    number: number;
}

export interface CampaignsDetails {
    number: string;
    name: string;
    validityFrom: string;
    validityUntil: string;
    classification: string;
    averagePrice: number;
    campaignYear: string;
    campaignStatus: string;
    dn: string;
    vehicle: string;
    repairDate: any;
    repairStatus: string;
}

export interface AssetPlan {
    id: string;
    name: string;
}

export interface AssetGeoLocation {
    lat: number;
    lng: number;
}