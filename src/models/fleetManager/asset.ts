import { ScheduleCheckup } from "./checkup";

export interface Asset {
    id: string;
    name: string;
    model: string;
    chassis: string;
    year: number;
    licensePlate: string;
    odometer: number;
    hourmeter: number;
    plans: AssetPlan[];
    volksTotalPlan?: string;
    madeCheckups: ScheduleCheckup[];
    madeOilChangeCheckups?: ScheduleCheckup[];
    lastCheckup?: ScheduleCheckup;
    nextCheckups: ScheduleCheckup[];
    nextOilChangeCheckups?: ScheduleCheckup[];
    nextCheckup?: ScheduleCheckup;
    checkupActions?: number;
    score?: number;
    groupName?: string;
    groups?: string[];
    warrantyStatus?: string;
    status?: string;
    geoLocation?: AssetGeoLocation;
}

export interface AssetPlan {
    id: string;
    name: string;
}

export interface AssetGroup {
    id: string;
    name: string;
}

export interface AssetSummary {
    id: string;
    name: string;
    groupIds: string[];
}

export interface AssetGeoLocation {
    lat: number;
    long: number;
}